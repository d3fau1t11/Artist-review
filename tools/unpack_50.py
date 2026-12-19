"""Validate AR-004 privately and extract one requested partition, never the others."""

import argparse
import hashlib
import json
from pathlib import Path
from tempfile import TemporaryDirectory

from unpack_review import unique, validate

ROUND = "ea234c24071cf2eb302392089d5a53f9839d107d57794926d5333087b278aeef"
SIZES = {"calibration": 40, "demo-extension": 10}


def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"), object_pairs_hook=unique)


def study(path, expected):
    obj = read(path)
    claimed = obj.pop("digest")
    data = json.dumps(obj, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode()
    if claimed != expected or hashlib.sha256(data).hexdigest() != claimed:
        raise ValueError("study identity mismatch")
    obj["digest"] = claimed
    return obj


def extract(root, source, split, out):
    private = root / "AR004"
    blind = study(private / "study-50.json", ROUND)
    mapping = read(private / "mapping-50.json")
    index = read(root / "collection-170.json")
    response = read(source)
    review, notes = validate(response, blind)
    cases = {c["id"]: c for c in blind["cases"]}
    expected = {(x["partition"], x["id"]): x["png_sha256"] for x in index["items"] if x["partition"] in SIZES}
    if len(cases) != 50 or mapping.keys() != cases.keys() or set(map(tuple, mapping.values())) != set(expected):
        raise ValueError("incomplete private mapping")
    for key, original in mapping.items():
        if expected[tuple(original)] != cases[key]["png_sha256"]:
            raise ValueError("mapping or image mismatch")
    data = index["partitions"][split]
    path = root / split / "study.json"
    original = study(path, data["dataset_sha256"])
    keys = {k: sid for k, (group, sid) in mapping.items() if group == split}
    if len(keys) != SIZES[split]:
        raise ValueError("incorrect partition size")
    originals = {c["id"]: c for c in original["cases"]}
    for k, sid in keys.items():
        for field in ("png_sha256", "intent", "criteria", "width", "height"):
            if cases[k][field] != originals[sid][field]:
                raise ValueError("stimulus mismatch")
    result = dict(review, protocol=original["protocol"], dataset_sha256=original["digest"],
                  judgments={sid: review["judgments"][k] for k, sid in keys.items()})
    advice = dict(notes, drawing_notes={keys[k]: v for k, v in notes["drawing_notes"].items() if k in keys},
                  practice_advice="", other_observations="")
    validate(dict(response, g4_review=result, artist_feedback=advice), original)
    if out.exists():
        raise FileExistsError("use an unused private output directory")
    with TemporaryDirectory(dir=out.parent) as tmp:
        stage = Path(tmp) / "result"
        stage.mkdir()
        files = {"g4-review.json": result, "artist-feedback.json": advice,
                 "provenance.json": {"round": ROUND, "partition": split,
                                     "return_sha256": hashlib.sha256(source.read_bytes()).hexdigest()}}
        for name, obj in files.items():
            (stage / name).write_text(json.dumps(obj, ensure_ascii=False, indent=2), encoding="utf-8")
        stage.rename(out)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("private_root", type=Path)
    parser.add_argument("returned_json", type=Path)
    parser.add_argument("partition", choices=SIZES)
    parser.add_argument("new_directory", type=Path)
    args = parser.parse_args()
    try:
        extract(args.private_root, args.returned_json, args.partition, args.new_directory)
    except (ValueError, KeyError, TypeError, OSError, AttributeError) as error:
        parser.exit(2, f"Cannot extract review: {error}\n")
    print("Validated and extracted one partition. General advice stays in the private original.")
