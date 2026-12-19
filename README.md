# Artist Review

[Open the artist questionnaire](https://d3fau1t11.github.io/Artist-review/)

[Open the 12-drawing follow-up on stroke thickness and rectangle proportions](https://d3fau1t11.github.io/Artist-review/?round=width-proportion)

The artist compares 16 drawings with their guides in Amharic or English, answers 56 visual questions, and can add drawing notes and advice on practice and expressive quality. A draft stays in the current browser. At the end, the artist enters a name or initials, confirms an independent review, and downloads **artist-review.json** to return to the person who sent the link. All site assets are served from this repository.

## Process a returned file

Keep the original response private. From this checkout, run the following with Python 3.10 or newer. Choose a new output folder outside the public site.

```text
python tools/unpack_review.py PATH_TO_RETURNED_JSON NEW_PRIVATE_DIRECTORY
```

Use the extracted `g4-review.json` with Image Harness `vision benchmark --manifest MANIFEST --review REVIEW`. The extractor preserves the original G4 object. `artist-feedback.json` contains the chosen language, optional case notes and two optional open-ended answers. Those observations can inform future exercises.

For the follow-up the artist returns **artist-review-width-proportion.json**. Extract it into a new private directory using its own study, then use the [matching Image Harness manifest](https://github.com/d3fau1t11/Image-Harness/blob/232a0f6dd9eddad5b04db13ec3e93a78c664f301/docs/development/evidence/G4/width-proportion/manifest.json).

```text
python tools/unpack_review.py PATH_TO_FOLLOWUP_JSON NEW_PRIVATE_DIRECTORY --study rounds/width-proportion/study.json
```

## Provenance and hosting

The source is the [frozen Image Harness G4 release](https://github.com/d3fau1t11/Image-Harness/tree/97aa3a1ee3be536093ac4029e2495edf8cf9d34d/docs/development/evidence/G4). All 16 PNGs retain their original hashes. The six target guides use the original path samples, permitted bands, vertices and interior probes. The canonical source manifest digest is `38fde3bf44aa23e93dc96097f1713d03c9beaadd8177ece931ed95d28c410750`. The artist-facing data omits automated results and split membership. Image Harness publishes the geometric artwork under MIT. Noto Sans Ethiopic is served locally under the [SIL Open Font License](assets/fonts/OFL.txt).

GitHub Pages serves the root of `main`. The site uses static HTML, CSS and JavaScript. To preview locally, serve the repository with `python -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`.

[Future artist-question workflow](AGENTS.md) · [AR-001 issue](https://github.com/d3fau1t11/Artist-review/issues/1)

[Project status](docs/PROJECT_STATUS.md) · [Release report](docs/development/reports/2026-12-11-AR-001-artist-review-report.md) · [Handoff](docs/development/handoffs/2026-12-11-AR-001-artist-review-handoff.md)

[Follow-up verification](docs/development/reports/2026-12-11-AR-002-focused-review-report.md) · [Current return handoff](docs/development/handoffs/2026-12-11-AR-002-focused-review-handoff.md)

## AR-003 — Paint Artwork Review v1

Three native Paint drawings and 18 independent visual judgments in Amharic and English. The owner forwards the questionnaire and receives one private JSON file. [Release and return instructions](rounds/paint-artwork-v1/README.md)
