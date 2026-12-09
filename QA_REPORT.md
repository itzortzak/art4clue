# ARTCLUE — QA report

## Verified baseline

- GitHub Actions reported success for preview commit 484bb71 in [validation run 48123155236](https://github.com/itzortzak/art4clue/actions/runs/48123155236) and [Pages run 48123830746](https://github.com/itzortzak/art4clue/actions/runs/48123830746).
- A local copy of that commit passed the two original Node tests on Node v24.22.3.

## Preparation branch

- Node v24.22.3 passed all five tests for catalogue/route integrity, bilingual answers, artwork assets and metadata, saved-game logic and manifest references.
- `node --check` passed for `app.js`, `sw.js` and `browser-test.mjs`.
- A pattern scan of the public app text and dataset found no common private-key or API-token formats. This was a file-content scan of the public distribution.
- A before/after comparison found all 220 locked entries identical; they contain only access, ID, number, route IDs and bilingual titles.
- A visual contact sheet was used to identify the subjects of the 20 WebP images. All decode and are 599–625 pixels on the longest side.
- The public Pages preview rendered in a browser. The daily case opened and the zoom reached 150%.
- Browser tests cover three viewport sizes and navigation, language switching, keyboard access, image zoom, quiz scoring, persistence and locked cases. A local Chromium launch was blocked by the desktop sandbox. The [initial PR run](https://github.com/itzortzak/art4clue/actions/runs/48256284333) failed to provision the browsers on Ubuntu 26.04. A [run on Ubuntu 24.04](https://github.com/itzortzak/art4clue/actions/runs/48256430152) passed online checks across all three engines at all three viewport sizes. Chromium passed offline reload. WebKit failed at the reload step when Playwright emulated offline mode. The [follow-up run](https://github.com/itzortzak/art4clue/actions/runs/48257052830) passed the viewports, quiz, persistence, locked case and offline reload in Chromium, Firefox and WebKit. Offline reload was exercised by having the test server fail incoming requests. The [subsequent run](https://github.com/itzortzak/art4clue/actions/runs/48257625448) passed all three browsers and the Chromium axe scans of five screen and theme combinations.
- Complete content review, assistive-technology testing and a WCAG 2.2 AA conformance determination remain pending. A passing schema or browser test cannot certify these items.
