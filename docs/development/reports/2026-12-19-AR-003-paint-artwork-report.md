# AR-003 Paint Artwork Review v1 release report

2026-12-19 · `d3fau1t11` using Codex · Shared `main` started clean at `b19d7f2f8483e8ee6d2dfd0ae53a500da74c3c0b`, equal to `origin/main` after fetch. [Image Harness #10](https://github.com/d3fau1t11/Image-Harness/issues/10) · [Release source](../../../rounds/paint-artwork-v1/) · [Handoff](../handoffs/2026-12-19-AR-003-paint-artwork-handoff.md)

AR-003 includes three byte-identical native Paint images and 18 questions, with the subject intentions and each question in both languages. Visual labels and optional notes use the existing return envelope. The distinct protocol and digest prevent those artistic labels from entering the frozen geometry benchmark. AR-001 and AR-002 studies and source images retain their released content.

## Verification

- `py -3.14 -m unittest discover -s tests -v` passed six tests. `node --check review.js` and `git diff --check` passed.
- A headless Microsoft Edge session at 360 × 800 verified both languages on every drawing, all image loads, progress, Back navigation, persisted answers and Unicode notes, required answers and attestations, and one correctly named JSON export. The prior rounds loaded with their original 56 and 12 judgments and empty state in the same browser session.
- The standalone extractor accepted the fictional browser test export against the AR-003 study. The installed Image Harness geometry loader rejected it for incompatible dataset identity. No human response was supplied.
- The new study's three image digests match both prior independent Paint saves per artwork. Their save, reopen and repeat pixel differences were all zero. No new artwork execution was needed for this consultation.

The owner controls distribution and return. See the handoff for the private return path and G4 boundary.
