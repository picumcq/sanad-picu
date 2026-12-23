# Sanad PICU

Pediatric intensive care at the bedside: 144 pathways, 165 drugs, 155 calculators, 22 scores, an arrest timer and a weight-based emergency sheet. Installs on a phone and works offline.

Live: https://sanadpicu.pages.dev/ (mirror: https://picumcq.github.io/sanad-picu/)

**Clinical sign-off is pending.** This is decision support for trained clinicians, not a substitute for a formulary or local protocol. The app lists what was checked, what changed and what still needs review on the page `#/evidence`, which is not linked from the menus.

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
| Figures | `js/art.js` (anatomy) and `js/figures.js` (diagrams) |

Before publishing:

```
node tools/test.js
node tools/stamp.js
```

`stamp.js` rebuilds `sw.js`, so installed copies pick up the new version.

## Privacy

Weight and age stay in the browser and are forgotten after four hours. Nothing is sent anywhere.
