# AR-001 handoff — Drawing Foundations artist review

Developer 2 (`d3fau1t11`) used Codex on 2026-12-11 to publish the G4 artist questionnaire in the separate Artist-review repository. The owner can forward the public link now. [Questionnaire](https://d3fau1t11.github.io/Artist-review/) · [Report and checks](../reports/2026-12-11-AR-001-artist-review-report.md) · [Issue #1](https://github.com/d3fau1t11/Artist-review/issues/1)

| Checkpoint | Shared main |
|---|---|
| Start | [`36ea68d9b3423b4172894d95d2606c7e4a62b8ce`](https://github.com/d3fau1t11/Artist-review/commit/36ea68d9b3423b4172894d95d2606c7e4a62b8ce) |
| Final website and return-tool implementation | [`ce7f474360cdd399dd764fd84c261d18a22116f8`](https://github.com/d3fau1t11/Artist-review/commit/ce7f474360cdd399dd764fd84c261d18a22116f8) · [Pages deployment](https://github.com/d3fau1t11/Artist-review/actions/runs/48822712412) |
| Published handoff and latest deployment | The final release comment links this document at its immutable revision. [Publication record](https://github.com/d3fau1t11/Artist-review/issues/1) |

The website lives in `index.html`, `style.css`, `words.js`, `review.js`, `study.json` and `assets/`. The owner-side return tool and tests live under `tools/` and `tests/`. The artist can switch languages at any time and send one file. The source PNGs and thresholds belong to the pinned G4 release. Drafts are stored under a key containing its digest. Optional advice has a separate field in the downloaded package. [Frozen Image Harness revision](https://github.com/d3fau1t11/Image-Harness/commit/97aa3a1ee3be536093ac4029e2495edf8cf9d34d)

All three extractor tests passed. The complete delivery path was exercised with a fictional dataset identity, including the actual Image Harness benchmark. Its test file belongs outside the real-release evidence. The published release has zero human judgments so far. [Verification report](../reports/2026-12-11-AR-001-artist-review-report.md)

## Resume when the artist replies

1. Keep the original `artist-review.json` privately with its provenance. Use the artist's initials or chosen nickname as provided. Keep personal details and free-text advice out of the public site.
2. From Artist-review, run `python tools/unpack_review.py "PATH_TO_RETURNED_JSON" "NEW_PRIVATE_DIRECTORY"`. The parent directory must exist. A successful extraction creates `g4-review.json` and `artist-feedback.json`.
3. In Image Harness, run `image-harness vision benchmark --manifest docs/development/evidence/G4/manifest.json --review "PATH_TO_EXTRACTED_G4_REVIEW"`. Preserve the original baseline and record the new receipt separately.
4. Inspect the held-out confusion counts, abstentions, denominators, precision and recall. Record undefined values where support is missing. Use the optional advice to inform future exercises. Update G4's report, gate table and handoff from the observed results. [Image Harness G4 issue](https://github.com/d3fau1t11/Image-Harness/issues/10) · [Benchmark guide](https://github.com/d3fau1t11/Image-Harness/blob/97aa3a1ee3be536093ac4029e2495edf8cf9d34d/docs/vision-supervision.md)

For another consultation, put the bilingual questionnaire at a stable address in this repository and pass the public link through the owner. [Repository instructions](../../../AGENTS.md) · [Continuity pointer](../NEXT_TASK.md)
