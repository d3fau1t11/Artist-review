"""Protect the frozen artwork round and the separation from earlier studies."""

import json
import unittest
from hashlib import sha256
from pathlib import Path

from tools.unpack_review import validate


ROOT = Path(__file__).resolve().parents[1] / "rounds" / "paint-artwork-v1"
CRITERIA = {
    "visible-parts", "intended-form", "closed-outlines",
    "plausible-proportions", "distinctive-features", "line-quality",
}


class ArtworkStudyTests(unittest.TestCase):
    def test_frozen_identity_and_bilingual_coverage(self):
        study = json.loads((ROOT / "study.json").read_bytes())
        identity = study.pop("digest")
        canonical = json.dumps(
            study, ensure_ascii=False, sort_keys=True, separators=(",", ":")
        ).encode()
        self.assertEqual(identity, sha256(canonical).hexdigest())
        self.assertEqual(study["protocol"], "paint-artwork-visual-review-v1")
        self.assertEqual(
            set(case["id"] for case in study["cases"]),
            {"cottage-hillside", "vintage-pickup", "ginger-cat"},
        )
        self.assertEqual(len(study["cases"]), 3)
        for case in study["cases"]:
            with self.subTest(case=case["id"]):
                image = (ROOT / "drawings" / (case["id"] + ".png")).read_bytes()
                self.assertEqual(sha256(image).hexdigest(), case["png_sha256"])
                self.assertEqual(
                    set(case), {"id", "title", "intent", "width", "height", "criteria", "png_sha256"}
                )
                self.assertEqual({rule["id"] for rule in case["criteria"]}, CRITERIA)
                self.assertEqual(len(case["criteria"]), len(CRITERIA))
                for text in [case["title"], case["intent"], *(r["question"] for r in case["criteria"])]:
                    self.assertEqual(set(text), {"en", "am"})
                    self.assertTrue(text["en"].strip())
                    self.assertTrue(any("\u1200" <= letter <= "\u137f" for letter in text["am"]))

    def test_artwork_return_cannot_be_extracted_against_foundations(self):
        study = json.loads((ROOT / "study.json").read_bytes())
        package = {
            "schema": "artist-review-return-v1",
            "g4_review": {
                "schema_version": 1,
                "protocol": study["protocol"],
                "dataset_sha256": study["digest"],
                "source": "human",
                "reviewer": "Fictional test",
                "reviewed_on": "2026-12-19",
                "independent_visual_review": True,
                "judgments": {
                    case["id"]: {rule["id"]: "uncertain" for rule in case["criteria"]}
                    for case in study["cases"]
                },
            },
            "artist_feedback": {
                "language": "en", "drawing_notes": {},
                "practice_advice": "", "other_observations": "",
            },
        }
        validate(package, study)
        old_study = json.loads((ROOT.parents[1] / "study.json").read_bytes())
        with self.assertRaisesRegex(ValueError, "incorrect review identity"):
            validate(package, old_study)
