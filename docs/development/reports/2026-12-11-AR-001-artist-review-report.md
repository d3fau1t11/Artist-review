# AR-001 artist questionnaire release

**AR-001 delivery — PASS.** Developer 2 (`d3fau1t11`) used Codex on 2026-12-11 to publish the artist-facing Drawing Foundations questionnaire on GitHub Pages. Human comparison for Image Harness G4 awaits the artist's returned file. [Open the questionnaire](https://d3fau1t11.github.io/Artist-review/) · [Issue #1](https://github.com/d3fau1t11/Artist-review/issues/1)

## Delivered

Each screen pairs one original drawing with its target guide. An artist can switch between Amharic and English, inspect the marks, and choose Yes, No or Hard to tell. Nothing is preselected. The browser saves progress on that device. The final page asks for a name, initials or nickname and an independent-review confirmation before download.

There are 16 frozen images and 56 questions covering path coverage, ink inside the target band, corners and endpoints, stroke width, enclosure and proportions. The reviewer can also leave a note about a drawing and answer two optional questions about practice, line quality, balance and expression. The optional responses have their own fields. Machine predictions and split membership are absent from the questionnaire. [Frozen G4 source](https://github.com/d3fau1t11/Image-Harness/tree/97aa3a1ee3be536093ac4029e2495edf8cf9d34d/docs/development/evidence/G4) · [Study and hashes](../../../study.json)

The artist downloads one `artist-review.json` file and sends it to the owner. On the owner's computer, the extractor checks the protocol, manifest digest, review coverage, choices, date and attestation. It preserves the G4 review and the optional advice in two files in a new directory. Python 3.10 or newer is sufficient for extraction. The artist only needs a browser. [Return procedure](../../../README.md#process-a-returned-file) · [Extractor](../../../tools/unpack_review.py)

## Publication and verification

| Check | Result |
|---|---|
| Starting state | The public repo's shared `main` held a single `.gitattributes` file at [`36ea68d9b3423b4172894d95d2606c7e4a62b8ce`](https://github.com/d3fau1t11/Artist-review/commit/36ea68d9b3423b4172894d95d2606c7e4a62b8ce). GitHub Pages was disabled. |
| Source fidelity | Checked all 16 PNGs against the pinned G4 manifest and original blind packet. Each guide was rendered from the frozen centerline, tolerance band, vertices and optional interior probe. The release uses the canonical manifest digest `38fde3bf44aa23e93dc96097f1713d03c9beaadd8177ece931ed95d28c410750`. |
| Local browser | Chromium on Windows loaded the Ethiopic font and both languages, checked desktop and 390 px phone layouts, loaded all source images and guides, and started with blank answers. |
| Fictional export | A round with a different digest exercised all 56 choices, validation, back navigation, language switching, draft restoration after reload, optional notes, reviewer confirmation and the single JSON download. The extractor preserved both objects. The actual G4 benchmark read all 56 fictional entries for the test identity and rejected that artifact for the real release. |
| Local checks | All three Python tests passed. They cover round-trip extraction, Unicode feedback, overwrite protection, missing judgments, wrong identity, attestation and malformed input. JavaScript syntax, Prettier, Ruff lint and format, and staged whitespace checks passed. |
| GitHub Pages | GitHub built and deployed the root of shared `main` at [`ce7f474360cdd399dd764fd84c261d18a22116f8`](https://github.com/d3fau1t11/Artist-review/commit/ce7f474360cdd399dd764fd84c261d18a22116f8). The public homepage returned HTTP 200 and matched the local HTML SHA-256. [Build and deploy jobs](https://github.com/d3fau1t11/Artist-review/actions/runs/48822712412) |
| Public browser check | An anonymous Chromium session opened the live URL in Amharic, switched to English and checked a 390 px phone viewport. All 16 hosted drawings matched their source hashes. All six hosted guides and the published study metadata matched the release. The browser recorded zero page errors or outgoing form submissions. |

## Scope and next action

The public site holds the questions and artwork. The artist's answers are stored locally until the artist downloads and shares them. No human annotations have been received. Agreement with the critic can be measured when the owner supplies the file. Browsers with storage disabled require the artist to keep the page open. Phone layout was checked in Chromium at a narrow viewport.

The work includes the HTML, CSS, two language dictionaries, browser state and export, source images and guides, licensed local font, frozen study metadata, extractor, tests, and continuity records. The original implementation prompt and future consultation workflow are recorded in this repository. [Prompt](../prompts/2026-12-11-AR-001-prompt.md) · [Workflow](../../../AGENTS.md) · [Handoff](../handoffs/2026-12-11-AR-001-artist-review-handoff.md)
