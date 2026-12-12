"""Deterministic, asset-free synthetic old-photo degradations."""

from __future__ import annotations

import hashlib
import io
import json
import random
import shutil
import tempfile
from dataclasses import dataclass
from pathlib import Path
from typing import Any

from PIL import Image, ImageDraw, ImageEnhance

from .manifest import _rename_noreplace

GENERATOR_VERSION = "i41-procedural-old-photo-v1"


@dataclass(frozen=True)
class DegradationResult:
    """One degraded image, its local-damage mask, and reproducible recipe."""

    damaged: Image.Image
    mask: Image.Image
    recipe: dict[str, Any]


def _pixel_sha256(image: Image.Image) -> str:
    payload = (
        f"{image.mode}:{image.width}x{image.height}:".encode("ascii")
        + image.tobytes()
    )
    return hashlib.sha256(payload).hexdigest()


def generate_old_photo_damage(
    source: Image.Image,
    *,
    seed: int,
    scratch_count: int = 12,
) -> DegradationResult:
    """Apply deterministic fading and procedural scratches without external assets."""

    if isinstance(seed, bool) or not isinstance(seed, int):
        raise ValueError("seed must be an integer and not a boolean")
    if isinstance(scratch_count, bool) or not isinstance(scratch_count, int):
        raise ValueError("scratch_count must be an integer")
    if scratch_count < 1:
        raise ValueError("scratch_count must be at least 1")
    if source.width < 8 or source.height < 8:
        raise ValueError("source image must be at least 8 by 8 pixels")

    clean = source.convert("RGB").copy()
    rng = random.Random(seed)

    color_factor = round(rng.uniform(0.62, 0.88), 8)
    contrast_factor = round(rng.uniform(0.72, 0.92), 8)
    brightness_factor = round(rng.uniform(0.94, 1.04), 8)
    warm_strength = round(rng.uniform(0.05, 0.14), 8)

    faded = ImageEnhance.Color(clean).enhance(color_factor)
    faded = ImageEnhance.Contrast(faded).enhance(contrast_factor)
    faded = ImageEnhance.Brightness(faded).enhance(brightness_factor)
    warm_layer = Image.new("RGB", clean.size, (184, 145, 96))
    faded = Image.blend(faded, warm_layer, warm_strength)

    mask = Image.new("L", clean.size, 0)
    mask_draw = ImageDraw.Draw(mask)
    overlay = Image.new("RGB", clean.size, (238, 230, 204))
    scratch_records: list[dict[str, Any]] = []

    for _ in range(scratch_count):
        mostly_vertical = rng.random() < 0.7
        width = rng.randint(1, 2)
        opacity = rng.randint(145, 225)
        steps = rng.randint(3, 7)

        if mostly_vertical:
            x = rng.randint(0, clean.width - 1)
            y = rng.randint(0, max(0, clean.height // 4))
            target = rng.randint(max(y + 1, clean.height // 2), clean.height - 1)
            points = [(x, y)]
            for step in range(1, steps + 1):
                progress = step / steps
                points.append(
                    (
                        max(0, min(clean.width - 1, x + rng.randint(-3, 3))),
                        round(y + ((target - y) * progress)),
                    )
                )
        else:
            x = rng.randint(0, max(0, clean.width // 4))
            y = rng.randint(0, clean.height - 1)
            target = rng.randint(max(x + 1, clean.width // 2), clean.width - 1)
            points = [(x, y)]
            for step in range(1, steps + 1):
                progress = step / steps
                points.append(
                    (
                        round(x + ((target - x) * progress)),
                        max(0, min(clean.height - 1, y + rng.randint(-3, 3))),
                    )
                )

        mask_draw.line(points, fill=opacity, width=width, joint="curve")
        scratch_records.append(
            {
                "orientation": "vertical" if mostly_vertical else "horizontal",
                "width": width,
                "opacity": opacity,
                "points": [[point[0], point[1]] for point in points],
            }
        )

    damaged = Image.composite(overlay, faded, mask)
    recipe: dict[str, Any] = {
        "generator": GENERATOR_VERSION,
        "seed": seed,
        "procedural_only": True,
        "external_assets": [],
        "source": {
            "mode": clean.mode,
            "width": clean.width,
            "height": clean.height,
            "pixel_sha256": _pixel_sha256(clean),
        },
        "operations": [
            {
                "name": "fade_and_warm_cast",
                "color_factor": color_factor,
                "contrast_factor": contrast_factor,
                "brightness_factor": brightness_factor,
                "warm_strength": warm_strength,
                "warm_rgb": [184, 145, 96],
            },
            {
                "name": "scratches",
                "count": scratch_count,
                "overlay_rgb": [238, 230, 204],
                "items": scratch_records,
            },
        ],
    }
    return DegradationResult(damaged=damaged, mask=mask, recipe=recipe)


def _png_bytes(image: Image.Image) -> bytes:
    buffer = io.BytesIO()
    image.save(buffer, format="PNG", optimize=False, compress_level=9)
    return buffer.getvalue()


def _validate_recipe(recipe: dict[str, Any]) -> None:
    json.dumps(recipe, allow_nan=False)
    if set(recipe) != {
        "generator",
        "seed",
        "procedural_only",
        "external_assets",
        "source",
        "operations",
    }:
        raise ValueError("recipe does not have the canonical envelope")
    if recipe["generator"] != GENERATOR_VERSION:
        raise ValueError("recipe generator does not match this implementation")
    seed = recipe["seed"]
    if isinstance(seed, bool) or not isinstance(seed, int):
        raise ValueError("recipe seed must be an integer and not a boolean")
    if recipe["procedural_only"] is not True or recipe["external_assets"] != []:
        raise ValueError("recipe must be procedural-only with no external assets")
    source = recipe["source"]
    if not isinstance(source, dict) or set(source) != {
        "mode",
        "width",
        "height",
        "pixel_sha256",
    }:
        raise ValueError("recipe source does not have the canonical envelope")
    source_hash = source["pixel_sha256"]
    if (
        not isinstance(source_hash, str)
        or len(source_hash) != 64
        or any(character not in "0123456789abcdef" for character in source_hash)
    ):
        raise ValueError("recipe source pixel hash is invalid")
    if not isinstance(recipe["operations"], list):
        raise ValueError("recipe operations must be a list")


def write_degradation_bundle(
    output_dir: Path,
    source: Image.Image,
    result: DegradationResult,
) -> dict[str, Any]:
    """Write exact synthetic artifacts with content hashes."""

    _validate_recipe(result.recipe)
    clean = source.convert("RGB").copy()
    recipe_source = result.recipe["source"]
    if (
        recipe_source["mode"] != clean.mode
        or recipe_source["width"] != clean.width
        or recipe_source["height"] != clean.height
        or recipe_source["pixel_sha256"] != _pixel_sha256(clean)
    ):
        raise ValueError("source image does not match the degradation recipe")
    try:
        scratch_operation = result.recipe["operations"][1]
        if scratch_operation["name"] != "scratches":
            raise ValueError
        scratch_count = scratch_operation["count"]
    except (IndexError, KeyError, TypeError, ValueError) as exc:
        raise ValueError("recipe does not contain a canonical scratch operation") from exc
    expected = generate_old_photo_damage(
        clean,
        seed=result.recipe["seed"],
        scratch_count=scratch_count,
    )
    if (
        expected.recipe != result.recipe
        or expected.damaged.mode != result.damaged.mode
        or expected.damaged.size != result.damaged.size
        or expected.damaged.tobytes() != result.damaged.tobytes()
        or expected.mask.mode != result.mask.mode
        or expected.mask.size != result.mask.size
        or expected.mask.tobytes() != result.mask.tobytes()
    ):
        raise ValueError("degradation artifacts do not reproduce from the recipe")
    if result.damaged.mode != "RGB" or result.mask.mode != "L":
        raise ValueError("degradation result has invalid image modes")
    if result.damaged.size != result.mask.size:
        raise ValueError("degradation result image and mask sizes differ")
    clean_bytes = _png_bytes(clean)
    damaged_bytes = _png_bytes(result.damaged)
    mask_bytes = _png_bytes(result.mask)
    preview = Image.new("RGB", (clean.width * 2, clean.height))
    preview.paste(clean, (0, 0))
    preview.paste(result.damaged, (clean.width, 0))
    preview_draw = ImageDraw.Draw(preview)
    preview_draw.text((10, 10), "CLEAN", fill=(255, 255, 255))
    preview_draw.text(
        (clean.width + 10, 10),
        "SYNTHETIC DAMAGE",
        fill=(255, 255, 255),
    )
    preview_bytes = _png_bytes(preview)
    recipe_bytes = (
        json.dumps(
            result.recipe,
            allow_nan=False,
            ensure_ascii=False,
            sort_keys=True,
            separators=(",", ":"),
        )
        + "\n"
    ).encode("utf-8")

    summary = {
        "generator": GENERATOR_VERSION,
        "source_pixel_sha256": result.recipe["source"]["pixel_sha256"],
        "clean_png_sha256": hashlib.sha256(clean_bytes).hexdigest(),
        "damaged_png_sha256": hashlib.sha256(damaged_bytes).hexdigest(),
        "mask_png_sha256": hashlib.sha256(mask_bytes).hexdigest(),
        "preview_png_sha256": hashlib.sha256(preview_bytes).hexdigest(),
        "recipe_sha256": hashlib.sha256(recipe_bytes).hexdigest(),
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
    staging_dir = Path(
        tempfile.mkdtemp(
            prefix=f".{output_dir.name}.staging-",
            dir=output_dir.parent,
        )
    )
    try:
        (staging_dir / "clean.png").write_bytes(clean_bytes)
        (staging_dir / "damaged.png").write_bytes(damaged_bytes)
        (staging_dir / "damage-mask.png").write_bytes(mask_bytes)
        (staging_dir / "preview.png").write_bytes(preview_bytes)
        (staging_dir / "recipe.json").write_bytes(recipe_bytes)
        (staging_dir / "summary.json").write_bytes(summary_bytes)
        _rename_noreplace(staging_dir, output_dir)
    finally:
        if staging_dir.exists():
            shutil.rmtree(staging_dir)
    return summary
