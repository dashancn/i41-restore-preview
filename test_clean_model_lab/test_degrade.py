import hashlib
import json
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from PIL import Image, ImageDraw, ImageEnhance

from clean_model_lab.degrade import (
    DegradationResult,
    generate_old_photo_damage,
    write_degradation_bundle,
)


class ProceduralDamageTests(unittest.TestCase):
    @staticmethod
    def source_image() -> Image.Image:
        image = Image.new("RGB", (64, 48))
        image.putdata(
            [
                (40 + (x * 2), 55 + y, 70 + ((x + y) % 50))
                for y in range(image.height)
                for x in range(image.width)
            ]
        )
        return image

    def test_generator_is_deterministic_and_does_not_mutate_source(self):
        source = self.source_image()
        original = source.tobytes()

        first = generate_old_photo_damage(source, seed=20261212, scratch_count=8)
        second = generate_old_photo_damage(source, seed=20261212, scratch_count=8)

        self.assertEqual(source.tobytes(), original)
        self.assertEqual(first.damaged.tobytes(), second.damaged.tobytes())
        self.assertEqual(first.mask.tobytes(), second.mask.tobytes())
        self.assertEqual(first.recipe, second.recipe)

    def test_generator_records_procedural_provenance_and_local_damage_mask(self):
        source = self.source_image()

        result = generate_old_photo_damage(source, seed=7, scratch_count=6)

        self.assertEqual(result.damaged.size, source.size)
        self.assertEqual(result.damaged.mode, "RGB")
        self.assertEqual(result.mask.mode, "L")
        mask_bbox = result.mask.getbbox()
        if mask_bbox is None:
            self.fail("procedural scratch mask is empty")
        self.assertGreater(mask_bbox[2] - mask_bbox[0], 0)
        self.assertEqual(result.recipe["generator"], "i41-procedural-old-photo-v1")
        self.assertEqual(result.recipe["seed"], 7)
        self.assertTrue(result.recipe["procedural_only"])
        self.assertEqual(result.recipe["external_assets"], [])
        self.assertEqual(result.recipe["operations"][1]["name"], "scratches")

        source_bytes = source.tobytes()
        damaged_bytes = result.damaged.tobytes()
        self.assertTrue(
            all(
                mask == 0
                or source_bytes[index * 3 : (index + 1) * 3]
                != damaged_bytes[index * 3 : (index + 1) * 3]
                for index, mask in enumerate(result.mask.tobytes())
            )
        )

    def test_recorded_recipe_parameters_replay_pixels_exactly(self):
        source = self.source_image()
        result = generate_old_photo_damage(source, seed=1153, scratch_count=6)
        fade, scratches = result.recipe["operations"]

        replayed = ImageEnhance.Color(source).enhance(fade["color_factor"])
        replayed = ImageEnhance.Contrast(replayed).enhance(
            fade["contrast_factor"]
        )
        replayed = ImageEnhance.Brightness(replayed).enhance(
            fade["brightness_factor"]
        )
        replayed = Image.blend(
            replayed,
            Image.new("RGB", source.size, tuple(fade["warm_rgb"])),
            fade["warm_strength"],
        )
        replayed_mask = Image.new("L", source.size, 0)
        replayed_draw = ImageDraw.Draw(replayed_mask)
        for item in scratches["items"]:
            replayed_draw.line(
                [tuple(point) for point in item["points"]],
                fill=item["opacity"],
                width=item["width"],
                joint="curve",
            )
        replayed = Image.composite(
            Image.new("RGB", source.size, tuple(scratches["overlay_rgb"])),
            replayed,
            replayed_mask,
        )

        self.assertEqual(replayed_mask.tobytes(), result.mask.tobytes())
        self.assertEqual(replayed.tobytes(), result.damaged.tobytes())

    def test_rejects_invalid_scratch_count(self):
        with self.assertRaisesRegex(ValueError, "scratch_count"):
            generate_old_photo_damage(self.source_image(), seed=1, scratch_count=0)

    def test_rejects_non_integer_or_boolean_seed(self):
        for seed in (float("nan"), float("inf"), float("-inf"), 1.5, True):
            with self.subTest(seed=seed):
                with self.assertRaisesRegex(ValueError, "seed"):
                    generate_old_photo_damage(self.source_image(), seed=seed)

    def test_bundle_rejects_non_finite_recipe_values(self):
        valid = generate_old_photo_damage(self.source_image(), seed=1)
        recipe = dict(valid.recipe)
        recipe["operations"] = [*valid.recipe["operations"], {"value": float("nan")}]
        forged = DegradationResult(valid.damaged, valid.mask, recipe)

        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            with self.assertRaisesRegex(ValueError, "JSON compliant"):
                write_degradation_bundle(output_dir, self.source_image(), forged)
            self.assertFalse(output_dir.joinpath("recipe.json").exists())

    def test_bundle_rejects_recipe_from_different_result(self):
        source = self.source_image()
        pixels = generate_old_photo_damage(source, seed=1, scratch_count=5)
        different_recipe = generate_old_photo_damage(
            source, seed=2, scratch_count=5
        ).recipe
        forged = DegradationResult(pixels.damaged, pixels.mask, different_recipe)

        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            with self.assertRaisesRegex(ValueError, "reproduce"):
                write_degradation_bundle(output_dir, source, forged)
            self.assertFalse(output_dir.exists())

    def test_checked_in_pilot_is_byte_exact_writer_output(self):
        repo = Path(__file__).resolve().parents[1]
        pilot = repo / "clean-model-lab" / "pilots" / "degradation-v1"
        source = Image.open(pilot / "clean.png").convert("RGB")
        recipe = json.loads((pilot / "recipe.json").read_text(encoding="utf-8"))
        scratch_count = recipe["operations"][1]["count"]
        result = generate_old_photo_damage(
            source,
            seed=recipe["seed"],
            scratch_count=scratch_count,
        )

        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            write_degradation_bundle(output_dir, source, result)
            for filename in (
                "clean.png",
                "damaged.png",
                "damage-mask.png",
                "preview.png",
                "recipe.json",
                "summary.json",
            ):
                self.assertEqual(
                    output_dir.joinpath(filename).read_bytes(),
                    pilot.joinpath(filename).read_bytes(),
                    filename,
                )

    def test_bundle_contains_hashes_for_exact_artifacts(self):
        result = generate_old_photo_damage(
            self.source_image(), seed=11, scratch_count=5
        )

        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            summary = write_degradation_bundle(
                output_dir, self.source_image(), result
            )
            stored = json.loads(
                (output_dir / "summary.json").read_text(encoding="utf-8")
            )
            recipe_bytes = (output_dir / "recipe.json").read_bytes()

            self.assertEqual(summary, stored)
            self.assertEqual(
                summary["recipe_sha256"], hashlib.sha256(recipe_bytes).hexdigest()
            )
            for filename in (
                "clean.png",
                "damaged.png",
                "damage-mask.png",
                "preview.png",
                "recipe.json",
            ):
                self.assertTrue((output_dir / filename).is_file())
            self.assertEqual(
                summary["clean_png_sha256"],
                hashlib.sha256((output_dir / "clean.png").read_bytes()).hexdigest(),
            )
            self.assertEqual(
                summary["preview_png_sha256"],
                hashlib.sha256((output_dir / "preview.png").read_bytes()).hexdigest(),
            )
            self.assertEqual(len(summary["damaged_png_sha256"]), 64)
            self.assertEqual(len(summary["mask_png_sha256"]), 64)

    def test_bundle_refuses_existing_target_without_contamination(self):
        source = self.source_image()
        result = generate_old_photo_damage(source, seed=11, scratch_count=5)

        with tempfile.TemporaryDirectory() as directory:
            output_dir = Path(directory, "bundle")
            output_dir.mkdir()
            sentinel = output_dir / "sentinel.txt"
            sentinel.write_text("preserve", encoding="utf-8")

            with self.assertRaises(FileExistsError):
                write_degradation_bundle(output_dir, source, result)

            self.assertEqual(sentinel.read_text(encoding="utf-8"), "preserve")
            self.assertEqual(list(output_dir.iterdir()), [sentinel])

    def test_bundle_write_failure_leaves_no_partial_release(self):
        source = self.source_image()
        result = generate_old_photo_damage(source, seed=11, scratch_count=5)
        real_write_bytes = Path.write_bytes
        writes = 0

        def fail_third_write(path: Path, payload: bytes) -> int:
            nonlocal writes
            writes += 1
            if writes == 3:
                raise OSError("simulated write failure")
            return real_write_bytes(path, payload)

        with tempfile.TemporaryDirectory() as directory:
            parent = Path(directory)
            output_dir = parent / "bundle"
            with mock.patch.object(Path, "write_bytes", fail_third_write):
                with self.assertRaisesRegex(OSError, "simulated"):
                    write_degradation_bundle(output_dir, source, result)

            self.assertFalse(output_dir.exists())
            self.assertEqual(list(parent.iterdir()), [])


if __name__ == "__main__":
    unittest.main()
