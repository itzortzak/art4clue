# ARTCLUE — Project status / Κατάσταση έργου

## 1. Verified baseline — 2026-12-09

- Public repository `itzortzak/art4clue`, default branch `main`, baseline commit [484bb71](https://github.com/itzortzak/art4clue/commit/484bb7130a9b25d6e9b5506de41291a956cca348). At inspection there were two commits, one branch and no GitHub releases.
- Web preview 0.3.0. Parsed the public data: 20 main cases, 200 thematic levels across 10 routes, 660 questions, 20 distinct Met object IDs and 220 other catalogue entries.
- GitHub reports success for [baseline validation](https://github.com/itzortzak/art4clue/actions/runs/48123155236) and [Pages deployment](https://github.com/itzortzak/art4clue/actions/runs/48123830746). End-user functionality of [the published site](https://itzortzak.github.io/art4clue/) requires a separate check.
- The validation workflow covers two Node tests and syntax checks. The application already contains local progress, a gallery, a bilingual interface, a zoom dialog, a service worker, and a web manifest.
- The 660 question records contain 500 distinct combinations of English prompt and ordered English options. This is a structural measure. The repetition and difficulty labels require editorial review in each route.
- The current Met Dendur catalogue gives completion by 10 CE. Older educational material uses other dating. The Augustan dating is shared by the museum and the scholarly literature. See [EDITORIAL_NOTES.md](EDITORIAL_NOTES.md).

## Release preparation

| Stage | Status |
| --- | --- |
| 1 — Repository baseline | Verified and recorded |
| 2–4 — Scientific, bilingual and artwork editing | Twenty catalogue records and local images reviewed. Dendur and Villers corrections completed. Revised the applied questions of all twenty levels in each of Architecture Through the Ages, Women Artists, The Grand Tour and Neoclassicism, and Gods, Heroes and Symbols. Remaining question and language review tracked in editorial notes. |
| 5–6 — Learning design and interface | Targeted improvements in navigation, focus, artwork details and earned achievements from local progress. Full gameplay and design review pending. |
| 7–9 — Technical, accessibility and QA | Five local tests and syntax checks passed. Seven tests passed in the latest application commit’s GitHub Actions run. The browser suite passed in three engines including offline reload. Axe scans passed on the home screen in both themes, the artwork viewer, quiz and results. Full manual accessibility assessment is pending. See [QA_REPORT.md](QA_REPORT.md). |
| 10 — Documentation and citation | Updated preview usage, citation, changelog, artwork documentation and privacy policy. |
| 11 — Public distribution boundary | All 440 web entries are playable. Entries 21–40 in each series are practice rounds using questions from the existing public bank. Android content stays outside this repository. |
| 12 — Release, Pages and DOI | Preview deployed and smoke-tested. v1.0.0 gates pending. No ARTCLUE Zenodo DOI located in the public search. |

Continue on `release/v1.0.0-preparation`. Keep each change tied to evidence and record fresh test results before publishing.

## Next executable step

Open `content.json` on this branch and start with the 20 source entries whose `routeIds` contain `classical-body`. Revise the source entries directly so their practice rounds inherit the improvements. Review the visual evidence in each linked museum object and replace generic applied questions before checking the other two answers. Follow the remaining route counts in `EDITORIAL_NOTES.md`. Finish source and bilingual review, higher-resolution image validation and manual accessibility checks before tagging or merging for release.

## Zenodo after approval of archival terms

Confirm the public distribution terms for the software and original texts, and confirm whether an existing Zenodo record already identifies ARTCLUE. Confirm repository integration under the account owner, using [Zenodo’s repository guide](https://help.zenodo.org/docs/vcs/enable-repository/). A linked archive is triggered by a GitHub Release. Verify the resulting archive and version-specific DOI before recording it in the citation metadata. No other ARTCLUE artifact should be included in the public archive.
