"""Normalize item-level rights evidence into immutable JSONL records."""

from __future__ import annotations

import hashlib
import json
import os
import shutil
import tempfile
import time
import ctypes
import errno
from datetime import datetime
from pathlib import Path
from typing import Any, Callable
from urllib.parse import quote, urlencode, urlparse
from urllib.request import Request, urlopen

CC0_URL = "https://creativecommons.org/publicdomain/zero/1.0/"
CLEVELAND_INSTITUTION = "Cleveland Museum of Art"
MET_INSTITUTION = "The Metropolitan Museum of Art"
CLEVELAND_API_BASE = "https://openaccess-api.clevelandart.org/api/artworks"
MET_API_BASE = "https://collectionapi.metmuseum.org/public/collection/v1"
MET_SEARCH_BASE = "https://collectionapi.metmuseum.org/public/collection/v1.1/search"


def _canonical_utc_timestamp(value: Any, *, field: str) -> str:
    if not isinstance(value, str):
        raise ValueError(f"{field} must be a canonical UTC RFC 3339 timestamp")
    try:
        parsed = datetime.strptime(value, "%Y-%m-%dT%H:%M:%SZ")
    except ValueError as exc:
        raise ValueError(
            f"{field} must be a canonical UTC RFC 3339 timestamp"
        ) from exc
    if parsed.strftime("%Y-%m-%dT%H:%M:%SZ") != value:
        raise ValueError(f"{field} must be a canonical UTC RFC 3339 timestamp")
    return value


def _stable_record_id(value: Any, *, institution: str) -> str:
    if isinstance(value, bool) or not isinstance(value, (int, str)):
        raise ValueError(f"{institution} record has no stable ID")
    record_id = str(value)
    if not record_id or record_id != record_id.strip():
        raise ValueError(f"{institution} record has no stable ID")
    return record_id


def stable_json_line(value: dict[str, Any]) -> str:
    """Return one canonical UTF-8 JSONL record."""

    return json.dumps(
        value,
        allow_nan=False,
        ensure_ascii=False,
        sort_keys=True,
        separators=(",", ":"),
    ) + "\n"


def _evidence_envelope(
    institution: str,
    record_id: str,
    raw_record: dict[str, Any],
) -> dict[str, Any]:
    return {
        "source_institution": institution,
        "source_record_id": record_id,
        "raw_record": raw_record,
    }


def _evidence_sha256(evidence: dict[str, Any]) -> str:
    return hashlib.sha256(stable_json_line(evidence).encode("utf-8")).hexdigest()


def _validate_evidence_raw_identity(
    institution: str,
    record_id: str,
    raw_record: dict[str, Any],
) -> None:
    if institution == CLEVELAND_INSTITUTION:
        if "share_license_status" not in raw_record or "objectID" in raw_record:
            raise ValueError("evidence raw record does not match Cleveland institution")
        raw_record_id = str(raw_record.get("id") or "")
    elif institution == MET_INSTITUTION:
        if "isPublicDomain" not in raw_record or "id" in raw_record:
            raise ValueError("evidence raw record does not match Met institution")
        raw_record_id = str(raw_record.get("objectID") or "")
    else:
        raise ValueError(f"unsupported evidence institution: {institution}")

    if raw_record_id != record_id:
        raise ValueError("evidence raw record identity does not match envelope identity")


def _cleveland_asset_url(record: dict[str, Any]) -> str:
    images = record.get("images") or {}
    for key in ("full", "print", "web"):
        image = images.get(key)
        if isinstance(image, dict) and image.get("url"):
            asset_url = str(image["url"])
            parsed = urlparse(asset_url)
            if (
                parsed.scheme != "https"
                or parsed.hostname != "openaccess-cdn.clevelandart.org"
                or parsed.username is not None
                or parsed.password is not None
                or parsed.port not in (None, 443)
                or not parsed.path.startswith("/")
            ):
                raise ValueError(
                    "Cleveland record image is not on the approved Cleveland HTTPS CDN"
                )
            return asset_url
    raise ValueError("Cleveland record has no eligible image URL")


def _cleveland_creator(record: dict[str, Any]) -> str:
    creators = record.get("creators") or []
    if not creators:
        return ""
    first = creators[0]
    if isinstance(first, dict):
        return str(first.get("description") or "")
    return str(first)


def normalize_cleveland(
    record: dict[str, Any],
    *,
    retrieved_at: str,
) -> dict[str, Any]:
    """Normalize one Cleveland Museum record after a strict CC0 gate."""

    retrieved_at = _canonical_utc_timestamp(
        retrieved_at, field="retrieved_at"
    )
    if record.get("share_license_status") != "CC0":
        raise ValueError("Cleveland record lacks item-level CC0 image status")
    if record.get("department") != "Photography" or record.get("type") != "Photograph":
        raise ValueError("Cleveland record is not an item-level photograph")

    record_id = _stable_record_id(
        record.get("id"), institution="Cleveland"
    )

    evidence = _evidence_envelope(CLEVELAND_INSTITUTION, record_id, record)
    source_url = str(
        record.get("url")
        or f"https://www.clevelandart.org/art/{record_id}"
    )
    parsed_source_url = urlparse(source_url)
    if (
        parsed_source_url.scheme != "https"
        or parsed_source_url.hostname not in {"clevelandart.org", "www.clevelandart.org"}
        or parsed_source_url.username is not None
        or parsed_source_url.password is not None
        or parsed_source_url.port not in (None, 443)
        or not parsed_source_url.path.startswith("/art/")
    ):
        raise ValueError("Cleveland record lacks an official Cleveland record URL")
    return {
        "source_institution": CLEVELAND_INSTITUTION,
        "source_collection_or_unit": "Open Access",
        "source_record_id": record_id,
        "source_record_url": source_url,
        "asset_url": _cleveland_asset_url(record),
        "retrieved_at_utc": retrieved_at,
        "title": str(record.get("title") or ""),
        "creator": _cleveland_creator(record),
        "creation_date": str(record.get("creation_date") or ""),
        "medium_or_technique": str(record.get("technique") or ""),
        "object_type": str(record.get("type") or ""),
        "department": str(record.get("department") or ""),
        "license_or_status": "CC0-1.0",
        "license_url": CC0_URL,
        "rights_statement_verbatim": "CC0",
        "rights_evidence_url": f"{CLEVELAND_API_BASE}/{record_id}",
        "upstream_record_canonical_sha256": _evidence_sha256(evidence),
        "eligibility_field": "share_license_status",
        "eligibility_value": "CC0",
        "rights_checked_at_utc": retrieved_at,
        "attribution_required": False,
        "attribution_text": "",
        "non_copyright_flags": [],
        "human_review_status": "pending",
        "exclusion_reason": "",
        "takedown_or_revalidation_status": "current",
    }


def normalize_met(
    record: dict[str, Any],
    *,
    retrieved_at: str,
) -> dict[str, Any]:
    """Normalize one Met photograph after strict item-level public-domain gates."""

    retrieved_at = _canonical_utc_timestamp(
        retrieved_at, field="retrieved_at"
    )
    if record.get("isPublicDomain") is not True:
        raise ValueError("Met record lacks item-level public-domain image status")
    if record.get("department") != "Photographs" or record.get("objectName") != "Photograph":
        raise ValueError("Met record is not an item-level photograph")

    record_id = _stable_record_id(record.get("objectID"), institution="Met")

    asset_url = str(record.get("primaryImage") or "")
    parsed = urlparse(asset_url)
    if (
        parsed.scheme != "https"
        or parsed.hostname != "images.metmuseum.org"
        or parsed.username is not None
        or parsed.password is not None
        or parsed.port not in (None, 443)
        or not parsed.path.startswith("/CRDImages/")
    ):
        raise ValueError("Met record image is not on the approved Met HTTPS image host")

    source_url = str(
        record.get("objectURL")
        or f"https://www.metmuseum.org/art/collection/search/{record_id}"
    )
    parsed_source_url = urlparse(source_url)
    if (
        parsed_source_url.scheme != "https"
        or parsed_source_url.hostname != "www.metmuseum.org"
        or parsed_source_url.username is not None
        or parsed_source_url.password is not None
        or parsed_source_url.port not in (None, 443)
        or parsed_source_url.path != f"/art/collection/search/{record_id}"
    ):
        raise ValueError("Met record lacks an official Met record URL")

    evidence = _evidence_envelope(MET_INSTITUTION, record_id, record)
    return {
        "source_institution": MET_INSTITUTION,
        "source_collection_or_unit": "Open Access / Photographs",
        "source_record_id": record_id,
        "source_record_url": source_url,
        "asset_url": asset_url,
        "retrieved_at_utc": retrieved_at,
        "title": str(record.get("title") or ""),
        "creator": str(record.get("artistDisplayName") or ""),
        "creation_date": str(record.get("objectDate") or ""),
        "medium_or_technique": str(record.get("medium") or ""),
        "object_type": str(record.get("objectName") or ""),
        "department": str(record.get("department") or ""),
        "license_or_status": "CC0-1.0",
        "license_url": CC0_URL,
        "rights_statement_verbatim": "isPublicDomain=true",
        "rights_evidence_url": f"{MET_API_BASE}/objects/{record_id}",
        "upstream_record_canonical_sha256": _evidence_sha256(evidence),
        "eligibility_field": "isPublicDomain",
        "eligibility_value": True,
        "rights_checked_at_utc": retrieved_at,
        "attribution_required": False,
        "attribution_text": "",
        "non_copyright_flags": [],
        "human_review_status": "pending",
        "exclusion_reason": "",
        "takedown_or_revalidation_status": "current",
    }


def fetch_cleveland_page(
    *,
    page: int,
    limit: int,
    retrieved_at: str,
    opener: Callable[..., Any] = urlopen,
) -> tuple[
    list[dict[str, Any]],
    list[dict[str, str]],
    list[dict[str, Any]],
]:
    """Fetch and normalize one strictly gated Cleveland Open Access page."""

    if page < 1:
        raise ValueError("page must be at least 1")
    if limit < 1 or limit > 1000:
        raise ValueError("limit must be between 1 and 1000")

    query = urlencode(
        {
            "cc0": 1,
            "has_image": 1,
            "department": "Photography",
            "type": "Photograph",
            "limit": limit,
            "skip": (page - 1) * limit,
        }
    )
    request = Request(
        f"https://openaccess-api.clevelandart.org/api/artworks/?{query}",
        headers={"User-Agent": "i41-license-clean-corpus-audit/0.1"},
    )
    with opener(request, timeout=30) as response:
        payload = json.load(response)

    accepted: list[dict[str, Any]] = []
    rejected: list[dict[str, str]] = []
    raw_records = list(payload.get("data", []))
    evidence = [
        _evidence_envelope(
            CLEVELAND_INSTITUTION,
            str(record.get("id") or ""),
            record,
        )
        for record in raw_records
    ]
    for record in raw_records:
        try:
            accepted.append(
                normalize_cleveland(record, retrieved_at=retrieved_at)
            )
        except ValueError as exc:
            rejected.append(
                {
                    "source_institution": CLEVELAND_INSTITUTION,
                    "source_record_id": str(record.get("id") or ""),
                    "reason": str(exc),
                }
            )
    return accepted, rejected, evidence


def fetch_met_page(
    *,
    page: int,
    limit: int,
    retrieved_at: str,
    opener: Callable[..., Any] = urlopen,
    sleep: Callable[[float], Any] = time.sleep,
    request_delay: float = 0.1,
) -> tuple[
    list[dict[str, Any]],
    list[dict[str, str]],
    list[dict[str, Any]],
]:
    """Fetch one Met Photography search page and recheck every object locally."""

    if page < 1:
        raise ValueError("page must be at least 1")
    if limit < 1 or limit > 100:
        raise ValueError("limit must be between 1 and 100")

    query = urlencode(
        {
            "departmentId": 19,
            "hasImages": "true",
            "limit": limit,
            "offset": (page - 1) * limit,
        }
    )
    search_request = Request(
        f"{MET_SEARCH_BASE}?{query}",
        headers={"User-Agent": "i41-license-clean-corpus-audit/0.1"},
    )
    with opener(search_request, timeout=30) as response:
        search_payload = json.load(response)

    accepted: list[dict[str, Any]] = []
    rejected: list[dict[str, str]] = []
    evidence: list[dict[str, Any]] = []
    for object_id in search_payload.get("objectIDs") or []:
        object_request = Request(
            f"{MET_API_BASE}/objects/{object_id}",
            headers={"User-Agent": "i41-license-clean-corpus-audit/0.1"},
        )
        record: dict[str, Any] | None = None
        for attempt in range(5):
            try:
                with opener(object_request, timeout=30) as response:
                    record = json.load(response)
                break
            except OSError:
                if attempt == 4:
                    raise
                sleep(float(2**attempt))
        if record is None:
            raise RuntimeError(f"Met object request returned no record: {object_id}")
        if request_delay > 0:
            sleep(request_delay)
        evidence_record = _evidence_envelope(
            MET_INSTITUTION,
            str(record.get("objectID") or object_id),
            record,
        )
        evidence.append(evidence_record)
        try:
            accepted.append(normalize_met(record, retrieved_at=retrieved_at))
        except ValueError as exc:
            rejected.append(
                {
                    "source_institution": MET_INSTITUTION,
                    "source_record_id": str(record.get("objectID") or object_id),
                    "reason": str(exc),
                }
            )
    return accepted, rejected, evidence


def _normalize_evidence_record(
    institution: str,
    raw_record: dict[str, Any],
    *,
    retrieved_at: str,
) -> dict[str, Any]:
    if institution == CLEVELAND_INSTITUTION:
        return normalize_cleveland(raw_record, retrieved_at=retrieved_at)
    if institution == MET_INSTITUTION:
        return normalize_met(raw_record, retrieved_at=retrieved_at)
    raise ValueError(f"unsupported evidence institution: {institution}")


def _rejection_reason(
    institution: str,
    raw_record: dict[str, Any],
) -> str:
    try:
        _normalize_evidence_record(
            institution,
            raw_record,
            retrieved_at="1970-01-01T00:00:00Z",
        )
    except ValueError as exc:
        return str(exc)
    raise ValueError("rejected evidence is eligible under its item-level source gate")


def _official_comparison_record(
    institution: str,
    record: dict[str, Any],
) -> dict[str, Any]:
    comparable = dict(record)
    if institution == MET_INSTITUTION and isinstance(record.get("measurements"), list):
        comparable["measurements"] = sorted(
            record["measurements"], key=stable_json_line
        )
    return comparable


def _verify_official_evidence(evidence: list[dict[str, Any]]) -> None:
    """Re-fetch every record from its official API before publication."""

    for item in evidence:
        institution = item["source_institution"]
        record_id = item["source_record_id"]
        if institution == CLEVELAND_INSTITUTION:
            url = f"{CLEVELAND_API_BASE}/{quote(record_id, safe='')}"
        elif institution == MET_INSTITUTION:
            url = f"{MET_API_BASE}/objects/{quote(record_id, safe='')}"
        else:
            raise ValueError(f"unsupported evidence institution: {institution}")
        request = Request(
            url,
            headers={"User-Agent": "i41-license-clean-corpus-audit/0.1"},
        )
        payload: Any = None
        for attempt in range(5):
            try:
                with urlopen(request, timeout=30) as response:
                    payload = json.load(response)
                break
            except OSError:
                if attempt == 4:
                    raise
                time.sleep(float(2**attempt))
        if institution == CLEVELAND_INSTITUTION:
            official_record = payload.get("data") if isinstance(payload, dict) else None
        else:
            official_record = payload
        if not isinstance(official_record, dict):
            raise ValueError("official API returned no canonical source record")
        if stable_json_line(
            _official_comparison_record(institution, official_record)
        ) != stable_json_line(
            _official_comparison_record(institution, item["raw_record"])
        ):
            raise ValueError("preserved evidence does not match the official API record")


def _rename_noreplace(source: Path, target: Path) -> None:
    """Atomically publish a directory without replacing an existing target."""

    libc = ctypes.CDLL(None, use_errno=True)
    renameat2 = getattr(libc, "renameat2", None)
    if renameat2 is None:
        raise RuntimeError("atomic no-replace rename is unavailable")
    renameat2.argtypes = [
        ctypes.c_int,
        ctypes.c_char_p,
        ctypes.c_int,
        ctypes.c_char_p,
        ctypes.c_uint,
    ]
    renameat2.restype = ctypes.c_int
    result = renameat2(
        -100,
        os.fsencode(source),
        -100,
        os.fsencode(target),
        1,
    )
    if result == 0:
        return
    error = ctypes.get_errno()
    if error in (errno.EEXIST, errno.ENOTEMPTY):
        raise FileExistsError(
            error,
            os.strerror(error),
            str(target),
        )
    if error in (errno.ENOSYS, errno.EINVAL, errno.EOPNOTSUPP):
        raise RuntimeError("atomic no-replace rename is unavailable")
    raise OSError(error, os.strerror(error), str(target))


def write_manifest_bundle(
    output_dir: Path,
    *,
    accepted: list[dict[str, Any]],
    rejected: list[dict[str, str]],
    generated_at: str,
    evidence: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    """Write canonical audit files and hash the exact accepted manifest."""

    generated_at = _canonical_utc_timestamp(
        generated_at, field="generated_at"
    )

    canonical_accepted = sorted(accepted, key=stable_json_line)
    canonical_rejected = sorted(rejected, key=stable_json_line)
    canonical_evidence = sorted(evidence or [], key=stable_json_line)

    evidence_by_hash: dict[str, dict[str, Any]] = {}
    evidence_by_identity: dict[tuple[str, str], dict[str, Any]] = {}
    for item in canonical_evidence:
        if set(item) != {"source_institution", "source_record_id", "raw_record"}:
            raise ValueError("evidence envelope must contain exactly the canonical fields")
        source_institution = item.get("source_institution")
        source_record_id = item.get("source_record_id")
        raw_record = item.get("raw_record")
        if (
            not isinstance(source_institution, str)
            or not source_institution
            or source_institution != source_institution.strip()
        ):
            raise ValueError(
                "evidence source_institution is empty or has surrounding whitespace"
            )
        if (
            not isinstance(source_record_id, str)
            or not source_record_id
            or source_record_id != source_record_id.strip()
        ):
            raise ValueError(
                "evidence source_record_id is empty or has surrounding whitespace"
            )
        if not isinstance(raw_record, dict):
            raise ValueError("evidence envelope lacks a raw_record object")
        _validate_evidence_raw_identity(
            source_institution,
            source_record_id,
            raw_record,
        )
        identity = (source_institution, source_record_id)
        if identity in evidence_by_identity:
            raise ValueError(f"duplicate evidence identity: {identity!r}")
        evidence_by_identity[identity] = item
        evidence_hash = _evidence_sha256(item)
        if evidence_hash in evidence_by_hash:
            raise ValueError("duplicate canonical evidence hash")
        evidence_by_hash[evidence_hash] = item

    _verify_official_evidence(canonical_evidence)

    accepted_identities: set[tuple[str, str]] = set()
    used_evidence_hashes: set[str] = set()
    for item in canonical_accepted:
        source_institution = item.get("source_institution")
        if (
            not isinstance(source_institution, str)
            or not source_institution
            or source_institution != source_institution.strip()
        ):
            raise ValueError(
                "accepted source_institution is empty or has surrounding whitespace"
            )
        source_record_id = item.get("source_record_id")
        if (
            not isinstance(source_record_id, str)
            or not source_record_id
            or source_record_id != source_record_id.strip()
        ):
            raise ValueError(
                "accepted source_record_id is empty or has surrounding whitespace"
            )
        identity = (source_institution, source_record_id)
        if identity in accepted_identities:
            raise ValueError(
                f"duplicate source identity in accepted manifest: {identity!r}"
            )
        accepted_identities.add(identity)

        upstream_hash = item.get("upstream_record_canonical_sha256")
        if (
            not isinstance(upstream_hash, str)
            or len(upstream_hash) != 64
            or any(character not in "0123456789abcdef" for character in upstream_hash)
        ):
            raise ValueError(
                "accepted manifest record lacks a valid lowercase SHA-256 evidence hash"
            )
        evidence_item = evidence_by_hash.get(upstream_hash)
        if evidence_item is None:
            raise ValueError(
                "accepted manifest record has no matching canonical upstream evidence"
            )
        evidence_identity = (
            evidence_item["source_institution"],
            evidence_item["source_record_id"],
        )
        if evidence_identity != identity:
            raise ValueError(
                "accepted manifest record evidence identity does not match source identity"
            )
        if upstream_hash in used_evidence_hashes:
            raise ValueError("canonical upstream evidence is reused by accepted records")
        used_evidence_hashes.add(upstream_hash)

        retrieved_at = item.get("retrieved_at_utc")
        if (
            not isinstance(retrieved_at, str)
            or not retrieved_at
            or retrieved_at != retrieved_at.strip()
        ):
            raise ValueError("accepted record lacks a valid retrieved_at_utc")
        try:
            expected = _normalize_evidence_record(
                source_institution,
                evidence_item["raw_record"],
                retrieved_at=retrieved_at,
            )
        except ValueError as exc:
            raise ValueError(
                "accepted record evidence is not eligible under its item-level source gate"
            ) from exc
        if item != expected:
            raise ValueError("accepted record does not match normalized evidence")

    rejected_identities: set[tuple[str, str]] = set()
    for item in canonical_rejected:
        if set(item) != {"source_institution", "source_record_id", "reason"}:
            raise ValueError("rejected record must contain exactly the canonical fields")
        source_institution = item.get("source_institution")
        source_record_id = item.get("source_record_id")
        reason = item.get("reason")
        if (
            not isinstance(source_institution, str)
            or not source_institution
            or source_institution != source_institution.strip()
        ):
            raise ValueError(
                "rejected source_institution is empty or has surrounding whitespace"
            )
        if (
            not isinstance(source_record_id, str)
            or not source_record_id
            or source_record_id != source_record_id.strip()
        ):
            raise ValueError(
                "rejected source_record_id is empty or has surrounding whitespace"
            )
        if not isinstance(reason, str) or not reason or reason != reason.strip():
            raise ValueError("rejected record lacks a canonical rejection reason")
        identity = (source_institution, source_record_id)
        if identity in rejected_identities:
            raise ValueError(f"duplicate rejected identity: {identity!r}")
        if identity in accepted_identities:
            raise ValueError("source identity appears in both accepted and rejected records")
        rejected_identities.add(identity)
        evidence_item = evidence_by_identity.get(identity)
        if evidence_item is None:
            raise ValueError("rejected record has no matching canonical upstream evidence")
        expected_reason = _rejection_reason(
            source_institution,
            evidence_item["raw_record"],
        )
        if reason != expected_reason:
            raise ValueError("rejected record rejection reason does not match evidence")

    if accepted_identities | rejected_identities != set(evidence_by_identity):
        raise ValueError("accepted and rejected records must partition all evidence")
    manifest_bytes = "".join(
        stable_json_line(item) for item in canonical_accepted
    ).encode("utf-8")
    rejected_bytes = "".join(
        stable_json_line(item) for item in canonical_rejected
    ).encode("utf-8")
    evidence_bytes = "".join(
        stable_json_line(item) for item in canonical_evidence
    ).encode("utf-8")
    summary = {
        "generated_at_utc": generated_at,
        "accepted_count": len(canonical_accepted),
        "rejected_count": len(canonical_rejected),
        "evidence_count": len(canonical_evidence),
        "manifest_sha256": hashlib.sha256(manifest_bytes).hexdigest(),
        "rejected_sha256": hashlib.sha256(rejected_bytes).hexdigest(),
        "evidence_sha256": hashlib.sha256(evidence_bytes).hexdigest(),
    }
    summary_bytes = (
        json.dumps(
            summary,
            allow_nan=False,
            ensure_ascii=False,
            sort_keys=True,
            indent=2,
        )
        + "\n"
    ).encode("utf-8")

    output_dir.parent.mkdir(parents=True, exist_ok=True)
    lock_path = output_dir.with_name(f".{output_dir.name}.lock")
    try:
        lock_fd = os.open(lock_path, os.O_CREAT | os.O_EXCL | os.O_WRONLY, 0o600)
    except FileExistsError as exc:
        raise FileExistsError(
            f"immutable manifest release is already being written: {output_dir}"
        ) from exc

    staging_dir: Path | None = None
    try:
        os.close(lock_fd)
        if output_dir.exists():
            raise FileExistsError(
                f"immutable manifest release already exists: {output_dir}"
            )
        staging_dir = Path(
            tempfile.mkdtemp(prefix=f".{output_dir.name}.", dir=output_dir.parent)
        )
        staging_dir.joinpath("manifest.jsonl").write_bytes(manifest_bytes)
        staging_dir.joinpath("rejected.jsonl").write_bytes(rejected_bytes)
        staging_dir.joinpath("evidence.jsonl").write_bytes(evidence_bytes)
        staging_dir.joinpath("summary.json").write_bytes(summary_bytes)
        _rename_noreplace(staging_dir, output_dir)
        staging_dir = None
    finally:
        if staging_dir is not None:
            shutil.rmtree(staging_dir, ignore_errors=True)
        lock_path.unlink(missing_ok=True)

    return summary
