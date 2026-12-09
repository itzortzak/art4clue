# ARTCLUE — QA report

## Verified baseline

- GitHub Actions reported success for preview commit 484bb71 in [validation run 48123155236](https://github.com/itzortzak/art4clue/actions/runs/48123155236) and [Pages run 48123830746](https://github.com/itzortzak/art4clue/actions/runs/48123830746).
- A local copy of that commit passed the two original Node tests on Node v24.22.3.

## Preparation branch

- Node v24.22.3 passed all five tests for catalogue/route integrity, bilingual answers, artwork assets and metadata, saved-game logic and manifest references.
- `node --check` passed for `app.js`, `sw.js` and `browser-test.mjs`.
- A before/after comparison found all 220 locked entries identical; they contain only access, ID, number, route IDs and bilingual titles.
- A visual contact sheet was used to identify the subjects of the 20 WebP images. All decode and are 599–625 pixels on the longest side.
- Browser tests cover three viewport sizes and navigation, language switching, keyboard access, image zoom, quiz scoring, persistence and locked cases. A local Chromium launch was blocked by the desktop sandbox. See the latest GitHub Actions runs for execution in the browser matrix.
- Complete content review, assistive-technology testing and a WCAG 2.2 AA conformance determination remain pending. A passing schema or browser test cannot certify these items.
