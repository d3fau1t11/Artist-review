"""Exercise the return format with a fictional source, never with human evidence."""

import copy
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from tools import unpack_review as reader


class ReturnTests(unittest.TestCase):
    def setUp(self):
        self.study = {
            "protocol": "fixture",
            "digest": "0" * 64,
            "cases": [{"id": "example", "criteria": [{"id": "placement"}]}],
        }
        self.package = {
            "schema": "artist-review-return-v1",
            "g4_review": {
                "schema_version": 1,
                "protocol": "fixture",
                "dataset_sha256": "0" * 64,
                "source": "human",
                "reviewer": "fictional test",
                "reviewed_on": "2026-12-11",
                "independent_visual_review": True,
                "judgments": {"example": {"placement": "uncertain"}},
            },
            "artist_feedback": {
                "language": "am",
                "drawing_notes": {"example": "ሙከራ"},
                "practice_advice": "fixture",
                "other_observations": "",
            },
        }

    def test_extracts_the_exact_review_and_unicode_advice(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "study.json").write_text(json.dumps(self.study))
            source = root / "return.json"
            source.write_text(json.dumps(self.package))
            output = root / "new"
            with patch.object(reader, "ROOT", root):
                reader.unpack(source, output)
                self.assertEqual(
                    json.loads((output / "g4-review.json").read_bytes()),
                    self.package["g4_review"],
                )
                self.assertEqual(
                    json.loads((output / "artist-feedback.json").read_bytes()),
                    self.package["artist_feedback"],
                )
                with self.assertRaises(FileExistsError):
                    reader.unpack(source, output)

    def test_followup_requires_its_matching_study(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "study.json").write_text(json.dumps(self.study))
            followup = root / "second.json"
            followup.write_text(json.dumps({**self.study, "digest": "1" * 64}))
            self.package["g4_review"]["dataset_sha256"] = "1" * 64
            source = root / "return.json"
            source.write_text(json.dumps(self.package))
            output = root / "extracted"
            with patch.object(reader, "ROOT", root):
                with self.assertRaises(ValueError):
                    reader.unpack(source, output)
                self.assertFalse(output.exists())
                reader.unpack(source, output, study_path=followup)
            self.assertEqual(
                json.loads((output / "g4-review.json").read_bytes()),
                self.package["g4_review"],
            )

    def test_rejects_incomplete_wrong_source_and_unattested_reviews(self):
        for change in (
            {"source": "machine"},
            {"dataset_sha256": "1" * 64},
            {"independent_visual_review": False},
            {"reviewer": "X" + " " * 80},
            {"judgments": {}},
            {"judgments": {"example": {"placement": "maybe"}}},
        ):
            sample = copy.deepcopy(self.package)
            sample["g4_review"].update(change)
            with self.subTest(change=change), self.assertRaises(ValueError):
                reader.validate(sample, self.study)

    def test_rejects_unknown_feedback_case_and_duplicate_keys(self):
        self.package["artist_feedback"]["drawing_notes"] = {"unknown": "text"}
        with self.assertRaises(ValueError):
            reader.validate(self.package, self.study)
        with self.assertRaises(ValueError):
            json.loads('{"x": 0, "x": 1}', object_pairs_hook=reader.unique)
