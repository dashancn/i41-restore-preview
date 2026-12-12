import hashlib
import io
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import clean_model_lab.manifest as manifest_module
from clean_model_lab.manifest import (
    fetch_cleveland_page,
    fetch_met_page,
    normalize_cleveland,
    normalize_met,
    stable_json_line,
    write_manifest_bundle,
)


class ClevelandManifestTests(unittest.TestCase):
    RETRIEVED_AT = "2026-12-12T12:00:00Z"

    def setUp(self):
        self.official_verification = patch.object(
            manifest_module, "_verify_official_evidence", return_value=None
        )
        self.official_verification.start()
        self.addCleanup(self.official_verification.stop)

    @staticmethod
    def valid_cleveland_raw(record_id: str) -> dict:
        return {
            "id": record_id,
            "title": f"Photo {record_id}",
            "share_license_status": "CC0",
            "department": "Photography",
            "type": "Photograph",
            "images": {
                "full": {
                    "url": f"https://openaccess-cdn.clevelandart.org/{record_id}.jpg"
                }
            },
        }

    @classmethod
    def evidence_record(
        cls,
        record_id: str,
        raw_record: dict | None = None,
        institution: str = "Cleveland Museum of Art",
    ):
        return {
            "source_institution": institution,
            "source_record_id": record_id,
            "raw_record": raw_record or cls.valid_cleveland_raw(record_id),
        }

    @classmethod
    def manifest_record(cls, record_id: str, evidence: dict, **extra):
        institution = evidence["source_institution"]
        if institution == "Cleveland Museum of Art":
            item = normalize_cleveland(
                evidence["raw_record"], retrieved_at=cls.RETRIEVED_AT
            )
        elif institution == "The Metropolitan Museum of Art":
            item = normalize_met(evidence["raw_record"], retrieved_at=cls.RETRIEVED_AT)
        else:
            item = {}
        item.update(
            {
                "source_institution": institution,
                "source_record_id": record_id,
                "upstream_record_canonical_sha256": hashlib.sha256(
                    stable_json_line(evidence).encode("utf-8")
                ).hexdigest(),
                **extra,
            }
        )
        return item

    @staticmethod
    def rejected_record(record_id: str, evidence: dict) -> dict:
        raw_record = evidence["raw_record"]
        try:
            if evidence["source_institution"] == "Cleveland Museum of Art":
                normalize_cleveland(raw_record, retrieved_at="1970-01-01T00:00:00Z")
            else:
                normalize_met(raw_record, retrieved_at="1970-01-01T00:00:00Z")
        except ValueError as exc:
            return {
                "source_institution": evidence["source_institution"],
                "source_record_id": record_id,
                "reason": str(exc),
            }
        raise AssertionError("test evidence is eligible and cannot be rejected")

    def test_accepts_only_item_level_cc0_image(self):
        record = {
            "id": 123,
            "title": "Portrait",
            "creators": [{"description": "Example Maker"}],
            "creation_date": "1901",
            "department": "Photography",
            "type": "Photograph",
            "url": "https://www.clevelandart.org/art/collection/search/123",
            "share_license_status": "CC0",
            "images": {
                "full": {"url": "https://openaccess-cdn.clevelandart.org/123.jpg"},
            },
        }

        item = normalize_cleveland(record, retrieved_at="2026-12-12T12:00:00Z")

        self.assertEqual(item["source_institution"], "Cleveland Museum of Art")
        self.assertEqual(item["source_record_id"], "123")
        self.assertEqual(item["asset_url"], "https://openaccess-cdn.clevelandart.org/123.jpg")
        self.assertEqual(item["license_or_status"], "CC0-1.0")
        self.assertEqual(item["eligibility_field"], "share_license_status")
        self.assertEqual(item["eligibility_value"], "CC0")
        self.assertFalse(item["attribution_required"])
        self.assertEqual(
            item["rights_evidence_url"],
            "https://openaccess-api.clevelandart.org/api/artworks/123",
        )
        self.assertEqual(len(item["upstream_record_canonical_sha256"]), 64)

    def test_rejects_asset_url_outside_approved_https_cdn(self):
        record = {
            "id": 126,
            "share_license_status": "CC0",
            "department": "Photography",
            "type": "Photograph",
            "images": {"full": {"url": "javascript:bad"}},
        }

        with self.assertRaisesRegex(ValueError, "approved Cleveland HTTPS CDN"):
            normalize_cleveland(record, retrieved_at="2026-12-12T12:00:00Z")

    def test_rejects_non_cc0_record_even_when_image_is_reachable(self):
        record = {
            "id": 124,
            "share_license_status": "Copyrighted",
            "department": "Photography",
            "type": "Photograph",
            "images": {"full": {"url": "https://example.invalid/reachable.jpg"}},
        }

        with self.assertRaisesRegex(ValueError, "item-level CC0"):
            normalize_cleveland(record, retrieved_at="2026-12-12T12:00:00Z")

    def test_rejects_non_photographic_cc0_record(self):
        record = {
            "id": 125,
            "share_license_status": "CC0",
            "department": "American Painting and Sculpture",
            "type": "Painting",
            "images": {"full": {"url": "https://example.invalid/painting.tif"}},
        }

        with self.assertRaisesRegex(ValueError, "photograph"):
            normalize_cleveland(record, retrieved_at="2026-12-12T12:00:00Z")

    def test_stable_json_line_is_canonical(self):
        line = stable_json_line({"z": 1, "a": "中文"})

        self.assertEqual(line, json.dumps({"a": "中文", "z": 1}, ensure_ascii=False, sort_keys=True, separators=(",", ":")) + "\n")

    def test_stable_json_line_rejects_non_finite_numbers(self):
        for value in (float("nan"), float("inf"), float("-inf")):
            with self.subTest(value=value):
                with self.assertRaisesRegex(ValueError, "JSON compliant"):
                    stable_json_line({"nested": {"value": value}})

    def test_rejects_non_canonical_timestamps(self):
        record = self.valid_cleveland_raw("1")
        for timestamp in (
            "not-a-timestamp",
            "2026-12-12T12:00:00+00:00",
            "2026-12-12T12:00:00.000Z",
            "2026-13-12T12:00:00Z",
        ):
            with self.subTest(timestamp=timestamp):
                with self.assertRaisesRegex(ValueError, "RFC 3339"):
                    normalize_cleveland(record, retrieved_at=timestamp)

    def test_rejects_unofficial_cleveland_record_url(self):
        record = dict(
            self.valid_cleveland_raw("1"),
            url="https://attacker.example/fake-record",
        )
        with self.assertRaisesRegex(ValueError, "official Cleveland record URL"):
            normalize_cleveland(record, retrieved_at=self.RETRIEVED_AT)

    def test_fetch_page_uses_server_and_item_level_gates(self):
        payload = {
            "data": [
                {
                    "id": 123,
                    "share_license_status": "CC0",
                    "department": "Photography",
                    "type": "Photograph",
                    "images": {"web": {"url": "https://openaccess-cdn.clevelandart.org/123.jpg"}},
                },
                {
                    "id": 124,
                    "share_license_status": "Copyrighted",
                    "images": {"web": {"url": "https://example.invalid/124.jpg"}},
                },
            ]
        }
        requested = []

        def opener(request, timeout):
            requested.append((request.full_url, timeout, request.headers.get("User-agent")))
            return io.BytesIO(json.dumps(payload).encode("utf-8"))

        accepted, rejected, evidence = fetch_cleveland_page(
            page=2,
            limit=50,
            retrieved_at="2026-12-12T12:00:00Z",
            opener=opener,
        )

        self.assertIn("cc0=1", requested[0][0])
        self.assertIn("has_image=1", requested[0][0])
        self.assertIn("department=Photography", requested[0][0])
        self.assertIn("type=Photograph", requested[0][0])
        self.assertIn("skip=50", requested[0][0])
        self.assertEqual(requested[0][1], 30)
        self.assertEqual(len(accepted), 1)
        self.assertEqual(
            [record["raw_record"]["id"] for record in evidence], [123, 124]
        )
        self.assertEqual(
            rejected,
            [
                {
                    "source_institution": "Cleveland Museum of Art",
                    "source_record_id": "124",
                    "reason": "Cleveland record lacks item-level CC0 image status",
                }
            ],
        )

    def test_cleveland_fetch_output_writes_a_complete_evidence_bundle(self):
        payload = {
            "data": [
                {
                    "id": 123,
                    "share_license_status": "CC0",
                    "department": "Photography",
                    "type": "Photograph",
                    "images": {
                        "web": {
                            "url": "https://openaccess-cdn.clevelandart.org/123.jpg"
                        }
                    },
                }
            ]
        }

        def opener(request, timeout):
            return io.BytesIO(json.dumps(payload).encode("utf-8"))

        accepted, rejected, evidence = fetch_cleveland_page(
            page=1,
            limit=1,
            retrieved_at="2026-12-12T12:00:00Z",
            opener=opener,
        )
        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            summary = write_manifest_bundle(
                output_dir,
                accepted=accepted,
                rejected=rejected,
                evidence=evidence,
                generated_at="2026-12-12T12:00:00Z",
            )

        self.assertEqual(summary["accepted_count"], 1)
        self.assertEqual(summary["evidence_count"], 1)

    def test_write_bundle_sorts_records_independently_of_caller_order(self):
        evidence = [self.evidence_record("2"), self.evidence_record("1")]
        accepted = [
            self.manifest_record("2", evidence[0]),
            self.manifest_record("1", evidence[1]),
        ]

        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            write_manifest_bundle(
                output_dir,
                accepted=accepted,
                rejected=[],
                evidence=evidence,
                generated_at="2026-12-12T12:00:00Z",
            )
            lines = output_dir.joinpath("manifest.jsonl").read_text(
                encoding="utf-8"
            ).splitlines()

        self.assertEqual(
            [json.loads(line)["source_record_id"] for line in lines], ["1", "2"]
        )

    def test_write_bundle_rejects_duplicate_source_identity(self):
        evidence = self.evidence_record("1")
        accepted = [
            self.manifest_record("1", evidence),
            self.manifest_record("1", evidence, title="conflicting duplicate"),
        ]

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "duplicate source identity"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=accepted,
                    rejected=[],
                    evidence=[evidence],
                    generated_at="2026-12-12T12:00:00Z",
                )

    def test_write_bundle_refuses_to_replace_existing_release(self):
        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            output_dir.mkdir()
            sentinel = output_dir / "sentinel.txt"
            sentinel.write_text("preserve", encoding="utf-8")

            evidence = self.evidence_record("1")
            with self.assertRaisesRegex(FileExistsError, "immutable"):
                write_manifest_bundle(
                    output_dir,
                    accepted=[self.manifest_record("1", evidence)],
                    rejected=[],
                    evidence=[evidence],
                    generated_at="2026-12-12T12:00:00Z",
                )

            self.assertEqual(sentinel.read_text(encoding="utf-8"), "preserve")
            self.assertFalse(output_dir.joinpath("manifest.jsonl").exists())

    def test_write_bundle_hashes_canonical_upstream_evidence(self):
        evidence = [self.evidence_record("2"), self.evidence_record("1")]
        accepted = [
            self.manifest_record("2", evidence[0]),
            self.manifest_record("1", evidence[1]),
        ]

        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            summary = write_manifest_bundle(
                output_dir,
                accepted=accepted,
                rejected=[],
                evidence=evidence,
                generated_at="2026-12-12T12:00:00Z",
            )
            evidence_bytes = output_dir.joinpath("evidence.jsonl").read_bytes()

        self.assertEqual(
            [json.loads(line)["source_record_id"] for line in evidence_bytes.splitlines()],
            ["1", "2"],
        )
        self.assertEqual(
            summary["evidence_sha256"],
            hashlib.sha256(evidence_bytes).hexdigest(),
        )

    def test_write_bundle_rejects_accepted_record_without_evidence_hash(self):
        accepted = [
            {
                "source_institution": "Cleveland Museum of Art",
                "source_record_id": "1",
            }
        ]

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "evidence hash"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=accepted,
                    rejected=[],
                    evidence=[],
                    generated_at="2026-12-12T12:00:00Z",
                )

    def test_write_bundle_rejects_accepted_record_without_institution(self):
        evidence = self.evidence_record("1")
        evidence_hash = hashlib.sha256(
            stable_json_line(evidence).encode("utf-8")
        ).hexdigest()
        accepted = [
            {
                "source_record_id": "1",
                "upstream_record_canonical_sha256": evidence_hash,
            }
        ]

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "source_institution"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=accepted,
                    rejected=[],
                    evidence=[evidence],
                    generated_at="2026-12-12T12:00:00Z",
                )

    def test_write_bundle_rejects_accepted_record_without_record_id(self):
        evidence = self.evidence_record("1")
        evidence_hash = hashlib.sha256(
            stable_json_line(evidence).encode("utf-8")
        ).hexdigest()
        accepted = [
            {
                "source_institution": "Cleveland Museum of Art",
                "upstream_record_canonical_sha256": evidence_hash,
            }
        ]

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "source_record_id"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=accepted,
                    rejected=[],
                    evidence=[evidence],
                    generated_at="2026-12-12T12:00:00Z",
                )

    def test_write_bundle_rejects_whitespace_identity_variants(self):
        first_evidence = self.evidence_record("1")
        second_evidence = {
            "source_institution": " Cleveland Museum of Art ",
            "source_record_id": "1 ",
            "raw_record": {"id": 2, "share_license_status": "CC0"},
        }
        accepted = [
            self.manifest_record("1", first_evidence),
            {
                "source_institution": " Cleveland Museum of Art ",
                "source_record_id": "1 ",
                "upstream_record_canonical_sha256": hashlib.sha256(
                    stable_json_line(second_evidence).encode("utf-8")
                ).hexdigest(),
            },
        ]

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "surrounding whitespace"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=accepted,
                    rejected=[],
                    evidence=[first_evidence, second_evidence],
                    generated_at="2026-12-12T12:00:00Z",
                )

    def test_write_bundle_rejects_evidence_for_different_identity(self):
        evidence = self.evidence_record("real-1")
        accepted = [self.manifest_record("forged-999", evidence)]

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "evidence identity"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=accepted,
                    rejected=[],
                    evidence=[evidence],
                    generated_at="2026-12-12T12:00:00Z",
                )

    def test_write_bundle_rejects_envelope_id_that_disagrees_with_raw_record(self):
        evidence = self.evidence_record(
            "forged-999", self.valid_cleveland_raw("real-1")
        )
        accepted = [self.manifest_record("forged-999", evidence)]

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "raw record identity"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=accepted,
                    rejected=[],
                    evidence=[evidence],
                    generated_at="2026-12-12T12:00:00Z",
                )

    def test_write_bundle_rejects_cross_institution_raw_record(self):
        evidence = self.evidence_record(
            "1", {"objectID": 1, "isPublicDomain": True}
        )
        accepted = [
            {
                "source_institution": "Cleveland Museum of Art",
                "source_record_id": "1",
                "upstream_record_canonical_sha256": hashlib.sha256(
                    stable_json_line(evidence).encode("utf-8")
                ).hexdigest(),
            }
        ]

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "institution"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=accepted,
                    rejected=[],
                    evidence=[evidence],
                    generated_at="2026-12-12T12:00:00Z",
                )

    def test_write_bundle_rejects_missing_upstream_evidence(self):
        accepted = [
            {
                "source_institution": "Cleveland Museum of Art",
                "source_record_id": "1",
                "upstream_record_canonical_sha256": "0" * 64,
            }
        ]

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "upstream evidence"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=accepted,
                    rejected=[],
                    evidence=[self.evidence_record("1")],
                    generated_at="2026-12-12T12:00:00Z",
                )

    def test_write_bundle_rejects_raw_rights_that_fail_item_gate(self):
        valid_raw = self.valid_cleveland_raw("1")
        accepted = normalize_cleveland(valid_raw, retrieved_at=self.RETRIEVED_AT)
        invalid_raw = dict(valid_raw, share_license_status="Copyrighted")
        evidence = self.evidence_record("1", invalid_raw)
        accepted["upstream_record_canonical_sha256"] = hashlib.sha256(
            stable_json_line(evidence).encode("utf-8")
        ).hexdigest()

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "not eligible"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=[accepted],
                    rejected=[],
                    evidence=[evidence],
                    generated_at=self.RETRIEVED_AT,
                )

    def test_write_bundle_rejects_accepted_fields_forged_against_evidence(self):
        evidence = self.evidence_record("1")
        accepted = self.manifest_record("1", evidence)
        accepted["asset_url"] = "https://evil.example/x.jpg"

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "normalized evidence"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=[accepted],
                    rejected=[],
                    evidence=[evidence],
                    generated_at=self.RETRIEVED_AT,
                )

    def test_write_bundle_rejects_duplicate_rejected_identity(self):
        raw = dict(self.valid_cleveland_raw("1"), share_license_status="Copyrighted")
        evidence = self.evidence_record("1", raw)
        rejected = self.rejected_record("1", evidence)

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "duplicate rejected identity"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=[],
                    rejected=[rejected, rejected],
                    evidence=[evidence],
                    generated_at=self.RETRIEVED_AT,
                )

    def test_write_bundle_rejects_accepted_rejected_overlap(self):
        evidence = self.evidence_record("1")
        accepted = self.manifest_record("1", evidence)
        rejected = {
            "source_institution": evidence["source_institution"],
            "source_record_id": "1",
            "reason": "forged",
        }

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "accepted and rejected"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=[accepted],
                    rejected=[rejected],
                    evidence=[evidence],
                    generated_at=self.RETRIEVED_AT,
                )

    def test_write_bundle_rejects_orphan_evidence(self):
        evidence = self.evidence_record("1")

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "partition all evidence"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=[],
                    rejected=[],
                    evidence=[evidence],
                    generated_at=self.RETRIEVED_AT,
                )

    def test_write_bundle_rejects_forged_rejection_reason(self):
        raw = dict(self.valid_cleveland_raw("1"), share_license_status="Copyrighted")
        evidence = self.evidence_record("1", raw)
        rejected = self.rejected_record("1", evidence)
        rejected["reason"] = "forged"

        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "rejection reason"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=[],
                    rejected=[rejected],
                    evidence=[evidence],
                    generated_at=self.RETRIEVED_AT,
                )

    def test_write_bundle_rejects_invalid_generated_timestamp(self):
        evidence = self.evidence_record("1")
        with tempfile.TemporaryDirectory() as directory:
            with self.assertRaisesRegex(ValueError, "RFC 3339"):
                write_manifest_bundle(
                    Path(directory, "bundle"),
                    accepted=[self.manifest_record("1", evidence)],
                    rejected=[],
                    evidence=[evidence],
                    generated_at="also-not-a-timestamp",
                )

    def test_official_evidence_verifier_rejects_synthetic_raw_record(self):
        evidence = self.evidence_record("forged-1")
        official_raw = self.valid_cleveland_raw("forged-1")
        official_raw["title"] = "Official title differs"

        def opener(request, timeout):
            self.assertEqual(timeout, 30)
            self.assertEqual(
                request.full_url,
                "https://openaccess-api.clevelandart.org/api/artworks/forged-1",
            )
            return io.BytesIO(json.dumps({"data": official_raw}).encode("utf-8"))

        self.official_verification.stop()
        with patch.object(manifest_module, "urlopen", opener):
            with tempfile.TemporaryDirectory() as directory:
                with self.assertRaisesRegex(ValueError, "official API"):
                    write_manifest_bundle(
                        Path(directory, "bundle"),
                        accepted=[self.manifest_record("forged-1", evidence)],
                        rejected=[],
                        evidence=[evidence],
                        generated_at=self.RETRIEVED_AT,
                    )

    def test_atomic_no_replace_refuses_existing_target(self):
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory, "source")
            target = Path(directory, "target")
            source.mkdir()
            target.mkdir()
            target.joinpath("sentinel").write_text("preserve", encoding="utf-8")

            with self.assertRaises(FileExistsError):
                manifest_module._rename_noreplace(source, target)

            self.assertTrue(source.is_dir())
            self.assertEqual(
                target.joinpath("sentinel").read_text(encoding="utf-8"), "preserve"
            )

    def test_write_bundle_hashes_the_exact_manifest(self):
        accepted_evidence = self.evidence_record("123")
        rejected_raw = dict(
            self.valid_cleveland_raw("124"), share_license_status="Copyrighted"
        )
        rejected_evidence = self.evidence_record("124", rejected_raw)
        accepted = [self.manifest_record("123", accepted_evidence)]
        rejected = [self.rejected_record("124", rejected_evidence)]

        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            summary = write_manifest_bundle(
                output_dir,
                accepted=accepted,
                rejected=rejected,
                evidence=[accepted_evidence, rejected_evidence],
                generated_at="2026-12-12T12:00:00Z",
            )
            manifest = output_dir.joinpath("manifest.jsonl").read_text(
                encoding="utf-8"
            )
            stored_summary = json.loads(
                output_dir.joinpath("summary.json").read_text(encoding="utf-8")
            )

        self.assertEqual(manifest, stable_json_line(accepted[0]))
        self.assertEqual(summary, stored_summary)
        self.assertEqual(summary["accepted_count"], 1)
        self.assertEqual(summary["rejected_count"], 1)
        self.assertEqual(len(summary["manifest_sha256"]), 64)
        self.assertEqual(len(summary["rejected_sha256"]), 64)


class MetManifestTests(unittest.TestCase):
    def test_accepts_only_public_domain_photograph_with_official_image(self):
        record = {
            "objectID": 259595,
            "department": "Photographs",
            "objectName": "Photograph",
            "isPublicDomain": True,
            "primaryImage": "https://images.metmuseum.org/CRDImages/ph/original/DP116702.jpg",
            "objectURL": "https://www.metmuseum.org/art/collection/search/259595",
            "title": "Example Photograph",
            "artistDisplayName": "Example Maker",
            "objectDate": "1901",
            "medium": "Gelatin silver print",
        }

        item = normalize_met(record, retrieved_at="2026-12-12T12:00:00Z")

        self.assertEqual(item["source_institution"], "The Metropolitan Museum of Art")
        self.assertEqual(item["source_record_id"], "259595")
        self.assertEqual(item["eligibility_field"], "isPublicDomain")
        self.assertEqual(item["eligibility_value"], True)
        self.assertEqual(
            item["rights_evidence_url"],
            "https://collectionapi.metmuseum.org/public/collection/v1/objects/259595",
        )
        self.assertEqual(len(item["upstream_record_canonical_sha256"]), 64)

    def test_fetch_met_page_applies_search_and_item_level_gates(self):
        responses = [
            {"total": 2, "objectIDs": [1, 2]},
            {
                "objectID": 1,
                "department": "Photographs",
                "objectName": "Photograph",
                "isPublicDomain": True,
                "primaryImage": "https://images.metmuseum.org/CRDImages/ph/original/a.jpg",
            },
            {
                "objectID": 2,
                "department": "Photographs",
                "objectName": "Photograph",
                "isPublicDomain": False,
                "primaryImage": "https://images.metmuseum.org/CRDImages/ph/original/b.jpg",
            },
        ]
        requested = []

        def opener(request, timeout):
            requested.append((request.full_url, timeout, request.headers.get("User-agent")))
            return io.BytesIO(json.dumps(responses[len(requested) - 1]).encode("utf-8"))

        accepted, rejected, evidence = fetch_met_page(
            page=2,
            limit=2,
            retrieved_at="2026-12-12T12:00:00Z",
            opener=opener,
        )

        self.assertIn("departmentId=19", requested[0][0])
        self.assertIn("hasImages=true", requested[0][0])
        self.assertIn("offset=2", requested[0][0])
        self.assertEqual(
            [item["raw_record"]["objectID"] for item in evidence], [1, 2]
        )
        self.assertEqual(len(accepted), 1)
        self.assertEqual(rejected[0]["source_record_id"], "2")

    def test_fetch_met_page_retries_transient_object_failure(self):
        attempts = {"object": 0}
        sleeps = []

        def opener(request, timeout):
            if "/search?" in request.full_url:
                return io.BytesIO(json.dumps({"objectIDs": [1]}).encode("utf-8"))
            attempts["object"] += 1
            if attempts["object"] == 1:
                raise OSError("transient")
            record = {
                "objectID": 1,
                "department": "Photographs",
                "objectName": "Photograph",
                "isPublicDomain": True,
                "primaryImage": "https://images.metmuseum.org/CRDImages/ph/original/a.jpg",
            }
            return io.BytesIO(json.dumps(record).encode("utf-8"))

        accepted, rejected, evidence = fetch_met_page(
            page=1,
            limit=1,
            retrieved_at="2026-12-12T12:00:00Z",
            opener=opener,
            sleep=sleeps.append,
            request_delay=0,
        )

        self.assertEqual(attempts["object"], 2)
        self.assertEqual(sleeps, [1.0])
        self.assertEqual(len(accepted), 1)
        self.assertEqual(rejected, [])
        self.assertEqual(len(evidence), 1)

    def test_rejects_met_image_outside_official_host(self):
        record = {
            "objectID": 1,
            "department": "Photographs",
            "objectName": "Photograph",
            "isPublicDomain": True,
            "primaryImage": "https://example.invalid/CRDImages/ph/original/a.jpg",
        }

        with self.assertRaisesRegex(ValueError, "approved Met HTTPS image host"):
            normalize_met(record, retrieved_at="2026-12-12T12:00:00Z")

    def test_official_met_verifier_accepts_measurement_reordering(self):
        raw = {
            "objectID": 1,
            "measurements": [
                {"elementName": "Image", "elementMeasurements": {"Height": 1}},
                {"elementName": "Sheet", "elementMeasurements": {"Height": 2}},
            ],
        }
        evidence = {
            "source_institution": "The Metropolitan Museum of Art",
            "source_record_id": "1",
            "raw_record": raw,
        }
        official = dict(raw, measurements=list(reversed(raw["measurements"])))

        def opener(request, timeout):
            return io.BytesIO(json.dumps(official).encode("utf-8"))

        with patch.object(manifest_module, "urlopen", opener):
            manifest_module._verify_official_evidence([evidence])

    def test_rejects_unofficial_met_record_url(self):
        record = {
            "objectID": 1,
            "department": "Photographs",
            "objectName": "Photograph",
            "isPublicDomain": True,
            "primaryImage": "https://images.metmuseum.org/CRDImages/ph/original/a.jpg",
            "objectURL": "https://attacker.example/fake-record",
        }

        with self.assertRaisesRegex(ValueError, "official Met record URL"):
            normalize_met(record, retrieved_at="2026-12-12T12:00:00Z")

    def test_rejects_met_record_without_public_domain_status(self):
        record = {
            "objectID": 1,
            "department": "Photographs",
            "objectName": "Photograph",
            "isPublicDomain": False,
            "primaryImage": "https://images.metmuseum.org/CRDImages/ph/original/a.jpg",
        }

        with self.assertRaisesRegex(ValueError, "public-domain"):
            normalize_met(record, retrieved_at="2026-12-12T12:00:00Z")


if __name__ == "__main__":
    unittest.main()
