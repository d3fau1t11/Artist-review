"""Extract an artist's single return file for the Image Harness G4 benchmark."""

import argparse
import json
from datetime import date
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
VERDICTS = ("meets", "misses", "uncertain")


def unique(items):
    result = {}
    for key, value in items:
        if key in result:
            raise ValueError("duplicate JSON key")
        result[key] = value
    return result


def validate(package, study):
    if not isinstance(package, dict) or set(package) != {
        "schema",
        "g4_review",
        "artist_feedback",
    }:
        raise ValueError("expected one Artist Review return file")
    if package["schema"] != "artist-review-return-v1":
        raise ValueError("unsupported return format")
    review = package["g4_review"]
    fields = {
        "schema_version",
        "protocol",
        "dataset_sha256",
        "source",
        "reviewer",
        "reviewed_on",
        "independent_visual_review",
        "judgments",
    }
    if not isinstance(review, dict) or set(review) != fields:
        raise ValueError("incorrect G4 review fields")
    if (
        type(review["schema_version"]) is not int
        or review["schema_version"] != 1
        or review["protocol"] != study["protocol"]
        or review["dataset_sha256"] != study["digest"]
        or review["source"] != "human"
        or review["independent_visual_review"] is not True
    ):
        raise ValueError("incorrect review identity or attestation")
    if (
        not isinstance(review["reviewer"], str)
        or not review["reviewer"].strip()
        or len(review["reviewer"]) > 80
    ):
        raise ValueError("missing reviewer name or initials")
    if (
        not isinstance(review["reviewed_on"], str)
        or date.fromisoformat(review["reviewed_on"]).isoformat()
        != review["reviewed_on"]
    ):
        raise ValueError("invalid review date")
    cases = {s["id"]: {c["id"] for c in s["criteria"]} for s in study["cases"]}
    judgments = review["judgments"]
    if not isinstance(judgments, dict) or judgments.keys() != cases.keys():
        raise ValueError("return must cover every drawing in this study")
    for case, rules in cases.items():
        row = judgments[case]
        if (
            not isinstance(row, dict)
            or row.keys() != rules
            or any(v not in VERDICTS for v in row.values())
        ):
            raise ValueError("missing or invalid judgment for " + case)
    feedback = package["artist_feedback"]
    if (
        not isinstance(feedback, dict)
        or set(feedback)
        != {"language", "drawing_notes", "practice_advice", "other_observations"}
        or feedback["language"] not in ("am", "en")
    ):
        raise ValueError("invalid artist feedback")
    notes = feedback["drawing_notes"]
    if not isinstance(notes, dict) or not notes.keys() <= cases.keys():
        raise ValueError("unknown drawing in artist notes")
    if any(
        not isinstance(text, str) or len(text) > 2000
        for text in [
            *notes.values(),
            feedback["practice_advice"],
            feedback["other_observations"],
        ]
    ):
        raise ValueError("invalid note text")
    return review, feedback


def unpack(source: Path, output: Path, *, study_path: Path | None = None) -> None:
    package = json.loads(
        source.read_text(encoding="utf-8-sig"), object_pairs_hook=unique
    )
    study = json.loads((study_path or ROOT / "study.json").read_text(encoding="utf-8"))
    review, feedback = validate(package, study)
    if output.exists():
        raise FileExistsError("choose a new output directory")
    with TemporaryDirectory(dir=output.parent) as temp:
        staging = Path(temp) / "return"
        staging.mkdir()
        for name, data in (
            ("g4-review.json", review),
            ("artist-feedback.json", feedback),
        ):
            (staging / name).write_text(
                json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
            )
        staging.rename(output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("return_file", type=Path)
    parser.add_argument("new_directory", type=Path)
    parser.add_argument("--study", type=Path, help="study.json for a follow-up round")
    args = parser.parse_args()
    try:
        unpack(args.return_file, args.new_directory, study_path=args.study)
    except (OSError, ValueError) as error:
        parser.exit(2, f"Cannot unpack review: {error}\n")
    print("Extracted g4-review.json and artist-feedback.json.")
