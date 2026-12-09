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
- Browser tests cover three viewport sizes and navigation, language switching, keyboard access, image zoom, quiz scoring, persistence and locked cases. A local Chromium launch was blocked by the desktop sandbox. The [initial PR run](https://github.com/itzortzak/art4clue/actions/runs/48256284333) failed to provision the browsers on Ubuntu 26.04. A [run on Ubuntu 24.04](https://github.com/itzortzak/art4clue/actions/runs/48256430152) passed online checks across all three engines at all three viewport sizes. Chromium passed offline reload. WebKit failed at the reload step when Playwright emulated offline mode. The [follow-up run](https://github.com/itzortzak/art4clue/actions/runs/48257052830) passed the viewports, quiz, persistence, locked case and offline reload in Chromium, Firefox and WebKit. Offline reload was exercised by having the test server fail incoming requests. The [subsequent run](https://github.com/itzortzak/art4clue/actions/runs/48257625448) passed all three browsers and the Chromium axe scans of five screen and theme combinations. A [further run](https://github.com/itzortzak/art4clue/actions/runs/48258176507) passed the six Node tests and all browser jobs, including the route access filters and language switching during a quiz. The [latest application run](https://github.com/itzortzak/art4clue/actions/runs/48258773728) passed seven Node tests, the three browser jobs across 320×700, 768×1024 and 1440×900, offline reload in each browser, and five Chromium axe scans. It verifies achievement calculations and confirms that the first perfect-score achievement persists after reload.
- Complete content review, assistive-technology testing and a WCAG 2.2 AA conformance determination remain pending. A passing schema or browser test cannot certify these items.

## Manual release checks remaining

- Complete the bilingual, artwork-specific editorial sweep and check the plausibility of incorrect options.
- Check keyboard focus, screen-reader announcements and reading order in the catalogue, all quiz states and the image viewer. Include zoom and reflow at the 320 CSS pixel equivalent, portrait and landscape, and text-spacing overrides. Repeat the representative checks on a physical touch device.
- Verify installation from the deployed site and reopening without a connection on the intended platforms. The Playwright suite verifies offline reload using cached assets.
- Verify final GitHub Pages checks on the actual release commit after the content, rights and accessibility gates have been closed.

## Open-level preview update

The tests now validate all 440 entries, including the 220 practice rounds and correct answers after reordering. Browser regression tests open the final thematic level and complete a practice round end to end.
