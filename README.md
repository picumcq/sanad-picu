# Sanad PICU

Pediatric intensive care at the bedside: 191 pathways, 165 drugs, 167 calculators, 32 scores, an arrest timer, daily boards, a visual atlas and a weight-based emergency sheet. Installs on a phone and works offline.

Live: https://sanadpicu.pages.dev/ (mirror: https://picumcq.github.io/sanad-picu/)

This is decision support for trained clinicians, not a substitute for a formulary or local protocol. The app lists what was checked and what changed on the page `#/evidence`, which is not linked from the menus.

## Editing

No build step. Open `index.html` through any local web server.

| To change | Edit |
| --- | --- |
| The app name | `js/config.js`, then `<title>` and meta tags in `index.html`, and `manifest.webmanifest` |
| Pathway text | `data/p-*.js`, `data/p2-*.js` and `data/n-*.js`. Under a step, `- ` is a point, `>> A \| B` a table heading and `> [age range] A \| B` a table row |
| Drug text | `data/d-*.js` |
| Dose arithmetic for drugs and the emergency sheet | `data/dosing.js` |
| Doses and maximums shown in every pathway | `data/limits.js` |
| Monitor, key numbers, why, next steps | `data/depth-a.js`, `data/depth-b.js` |
| Scores and calculators | `data/s-*.js`, `data/c-lib-*.js` |
| The change log shown in the app | `data/revisions.js` |
| Extra regimens, input ranges, electrolyte and exchange prescriptions | `data/n-safe.js` |
| Indication, monitoring, interactions, newborn, CKRT and ECMO for each drug | `data/n-drugx.js` |
| Guideline grades and educational cases | `data/n-evid.js`, `data/n-cases.js` |
| Arrest decisions | `js/arrestcore.js` (rules), `js/codeblue.js` (page) |
| Rounding, fluid and cardiac boards | `js/boardcore.js` (arithmetic), `js/boards.js` (page) |
| SBAR handover | `js/handover.js` |
| Volume, strength and route of every dose | `data/n-volume.js` |
| Grades beside the steps | `data/n-evid.js` (statements), `data/n-evtag.js` (which step) |
| Abbreviations and older names in the search | `data/n-abbr.js` |
| Atlas categories, comparison and self-test | `js/atlas.js` |
| Figures | `js/art.js` (anatomy) and `js/figures.js` (diagrams). `js/figlink.js` says which chapters show each figure |

Before publishing:

```
node tools/test.js
node tools/stamp.js
```

`test.js` also runs `verify.js` (every calculator recalculated independently, at its limits, with missing values and wrong units) and `consistency.js` (doses compared between chapters, limits, emergency sheet and drug pages). The human part is described in `tools/CLINICAL-REVIEW.md`.

`stamp.js` rebuilds `sw.js`, so installed copies pick up the new version.

## Privacy

Weight and age stay in the browser. After 60 minutes they are set aside until a clinician confirms the same patient, and after twelve they are deleted. Arrest records are kept for 24 hours and boards for 48 hours, without a name. Nothing is sent anywhere.
