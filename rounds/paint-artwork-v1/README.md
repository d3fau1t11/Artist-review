# Paint Artwork Review v1 (AR-003)

[Open the Amharic and English questionnaire](https://d3fau1t11.github.io/Artist-review/?round=paint-artwork-v1)

The three drawings are native Microsoft Paint saves from the G2 cottage, vintage pickup and ginger cat missions. The questionnaire asks for 18 independent visual judgments about visible parts, overall form, outline closure, plausible proportions, distinctive features and line quality. Each answer can be Yes, No or Hard to tell. Drawing notes and artistic advice are optional. The release contains the original PNGs and does not show automated scores or expected answers.

## Return

The artist selects a language, reviews the three drawings, enters a name or agreed pseudonym, confirms that the judgments are their own and downloads one file. The artist privately returns `artist-review-paint-artwork-v1.json` to the owner, who supplies it to Codex.

The form retains the existing `artist-review-return-v1` envelope and has its own protocol, `paint-artwork-visual-review-v1`, and immutable study digest. Extract the review and optional feedback to a new private directory outside both repositories.

```powershell
py -3.14 tools/unpack_review.py <return-file> <new-private-directory> --study rounds/paint-artwork-v1/study.json
```

The owner confirms the agreed reviewer identity and that the file came from the artist. The extractor validates the identity fields, date, dataset, attestation and coverage and rejects duplicate JSON keys. The G4 geometry benchmark uses a different protocol and dataset digest. These responses document artistic quality on the Paint samples and are outside G4 calibration and holdout.

[Study](study.json) · [G2 provenance](https://github.com/d3fau1t11/Image-Harness/tree/5858e594ff06acb1cb0a4555bf9ee0fc0d4f23a5/docs/development/evidence/G2/artworks)
