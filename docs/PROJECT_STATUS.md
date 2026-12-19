# Artist Review project status

| Work | Status on 2026-12-13 |
|---|---|
| AR-001, Drawing Foundations | **COMPLETE (round 1 returned).** Developer 2 published the Amharic and English questionnaire from shared `main`, and the validated 56-judgment artist return was benchmarked in Image Harness (`20/28` calibration, `21/27` held-out). [Questionnaire](https://d3fau1t11.github.io/Artist-review/) · [Report](development/reports/2026-12-11-AR-001-artist-review-report.md) · [Handoff](development/handoffs/2026-12-11-AR-001-artist-review-handoff.md) |
| Pages deployment | GitHub built and deployed the root questionnaire (`ce7f474`) and `AR-002` static files (`4f18a65`) from shared `main`. [Deployment](https://github.com/d3fau1t11/Artist-review/actions/runs/48873715332) |
| Image Harness G4 / G4.2 | G4 remains **PARTIAL** on Round 1 human evidence; `G4.2` added continuous numerical/geometric diagnostics (`foundations-geometry-v2`) inside Image Harness (`385dea4`). G2 has since passed. G5 closure depends on G4. |
| AR-002, stroke thickness and rectangle proportions | **NOT SENT — SET ASIDE.** Prepared at `e75fca0`/`4f18a65`, but **never sent to the artist**. Because pixel stroke-width and aspect-ratio checks are numerical/geometric engineering measurements rather than artistic judgments, this round is held aside. Existing files and extractor tests remain preserved; do not forward or request responses without an explicit future owner decision. [Verification report](development/reports/2026-12-11-AR-002-focused-review-report.md) · [Handoff](development/handoffs/2026-12-11-AR-002-focused-review-handoff.md) |

The owner forwards questionnaires only for genuine artistic judgment and receives one private response file from the artist. Technical and geometric evaluation stays in Image Harness. [Artist consultations](../AGENTS.md) · [Next development step](development/NEXT_TASK.md) · [AR-001 issue](https://github.com/d3fau1t11/Artist-review/issues/1)

## AR-003 — Paint Artwork Review v1 (2026-12-19)

Three verified G2 Paint drawings, with six visual questions per drawing and an optional advice section. 2026-12-19 · AR-003 returned and extracted privately by d3fau1t11 using Codex on main from 1e1a6ba. All 18 judgments and optional feedback matched the original after extraction. Six tests passed with py -3.14 -m unittest discover -s tests. [G4-VIS aggregate](https://github.com/d3fau1t11/Image-Harness/blob/b246755/docs/development/evidence/G4/artwork-pilot/aggregate.json) · [Issue #10](https://github.com/d3fau1t11/Image-Harness/issues/10). Preserve all released studies and keep AR-002 aside. No further outreach or release authorized. Await the artwork protocol decision before any future collection. [Release and return instructions](../rounds/paint-artwork-v1/README.md) · [Handoff](development/handoffs/2026-12-19-AR-003-paint-artwork-handoff.md)

## AR-004 · 50 Paint drawings

The bilingual review covers 40 calibration works and ten public demonstration
cases. The artist returns one private JSON file through the owner.
[Review and return instructions](../rounds/paint-50/README.md).
