# Independent clinical review process

Automated tests prove that the arithmetic is right and that the pages agree with each other. They cannot prove that a recommendation is right for a patient. This process covers that part. It is kept in the repository and never shown in the app.

## Who

- **Author:** the owner of the app. Decides every clinical question.
- **Independent reviewers:** two clinicians who did not write the item, at least one PICU physician. A clinical pharmacist joins for every drug, infusion or prescription change.
- A reviewer never approves their own change. Software, including an AI assistant, does not count as a reviewer.

## When

| Trigger | Review before publishing |
| --- | --- |
| New or changed dose, maximum, concentration or prescription formula | Two reviewers, one pharmacist |
| Cardiac arrest sequence | Two reviewers and a simulated arrest on a phone |
| New chapter, or a changed algorithm step | One PICU physician |
| New guideline for a chapter | Within 60 days of its publication |
| Error reported from the bedside | The same day: correct or remove the item, publish, then review |
| Everything else | Each chapter once a year, oldest guideline first |

## How

1. Run `node tools/test.js`. A failure stops the review.
2. The reviewer opens the cited source, not the chapter, and writes down the expected dose or step. Then compares it with the app.
3. Calculators: work out three patients by hand: a newborn, a 12 kg child and a 70 kg adolescent. Add one with a missing value and one with a wrong unit.
4. Check that no drug or device is increased, reduced or continued before it was started.
5. Check that expert practice is labeled as practice, not as a guideline recommendation.
6. Classify each finding:

| Severity | Meaning | Action |
| --- | --- | --- |
| 1 | Could cause serious harm | Do not publish. If live, remove today |
| 2 | Could cause harm or delay | Correct before publishing |
| 3 | Unclear or outdated | Correct in the next version |
| 4 | Wording or layout | Optional |

7. Disagreement goes to the author with both sources attached.
8. Add a test for every severity 1 or 2 error, so it cannot return.

## Record

One row for each reviewed item, in the unit's own governance file: item, version, date, sources opened, findings with severity, decision, reviewers. Names stay in that file and out of the app and this repository. No patient information.

## Order for the first round

1. Emergency sheet, arrest module and `data/dosing.js`.
2. Prescriptions: CKRT, DKA, electrolyte replacement, exchange transfusion, plasma exchange, peritoneal dialysis, ECMO, HFOV, weaning and sedation plans.
3. High-alert drugs: the regimens added in `data/n-safe.js`, then `data/n-drugx.js`.
4. Differences accepted in `tools/consistency-ok.json`.
5. Chapters whose newest guideline is older than five years, or that rest on textbooks. The chapter header shows which.
