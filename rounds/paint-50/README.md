# AR-004 · 50 Paint drawings

[Open the bilingual questionnaire](https://d3fau1t11.github.io/Artist-review/rounds/paint-50/).

The artist can switch between Amharic and English, review at their own pace
and download one artist-review-50.json. They return the file privately to
the person who shared the link. Progress stays in the browser. A draft can
also be exported and restored.

The study presents 40 calibration works and ten demonstration works in a
fixed mixed order with opaque identifiers. All seven original bilingual
questions per drawing and all original image bytes are preserved. The
demonstration judgments are supplemental. The holdout remains sealed.
Optional advice is separate from judgments.

Study digest ea234c24071cf2eb302392089d5a53f9839d107d57794926d5333087b278aeef.

For private extraction use py -3.14 tools/unpack_50.py ROOT RETURN.json
calibration NEW_PRIVATE_DIR. ROOT is the local collection containing
AR004/study-50.json and AR004/mapping-50.json. Use demo-extension for
the supplemental partition. Preserve the original return with the general
advice and keep all answers private. Follow the approved independent
evaluation sequence before exposing judgments to the critic.
