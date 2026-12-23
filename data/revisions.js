"use strict";
var REVISIONS = [
 {
  "kind": "correction",
  "ids": [
   "peds-stroke"
  ],
  "title": "Facial palsy sign was reversed",
  "was": "Forehead involved in stroke and spared in Bell palsy",
  "now": "Forehead spared in stroke (UMN); weak in Bell palsy (LMN)",
  "src": "Standard neuroanatomy"
 },
 {
  "kind": "correction",
  "ids": [
   "rsi-airway"
  ],
  "title": "Push-dose epinephrine was ten times too high",
  "was": "10 mcg/kg for peri-intubation hypotension",
  "now": "1 mcg/kg (max 10 mcg), per local protocol; 10 mcg/kg is the arrest dose",
  "src": "Consistent with the app’s epinephrine monograph; no library source states a push-dose regimen, so confirm locally"
 },
 {
  "kind": "update",
  "ids": [
   "rsi-airway"
  ],
  "title": "Atropine single-dose maximum",
  "was": "600 mcg",
  "now": "500 mcg",
  "src": "Harriet Lane Handbook, 24th ed. (2026), Table 1.1"
 },
 {
  "kind": "update",
  "ids": [
   "dka",
   "insulin"
  ],
  "title": "DKA potassium threshold for holding insulin",
  "was": "<3.5 mmol/L in the pathway but <3.3 on the drug page",
  "now": "<3.0 mmol/L in both, replace first at up to 0.5 mmol/kg/h; local variation noted",
  "src": "ISPAD 2022 (library copy); the 2026 chapter is confirmed on PubMed but its full text was not available to check"
 },
 {
  "kind": "update",
  "ids": [
   "dka"
  ],
  "title": "First DKA fluid bolus",
  "was": "Over 30–60 min",
  "now": "Over 20–30 min",
  "src": "ISPAD 2022"
 },
 {
  "kind": "update",
  "ids": [
   "euglycemic-dka-hhs"
  ],
  "title": "Bicarbonate cut-off for DKA",
  "was": "<15 mmol/L",
  "now": "<18 mmol/L, matching the main DKA pathway",
  "src": "ISPAD 2022"
 },
 {
  "kind": "update",
  "ids": [
   "pards"
  ],
  "title": "pARDS severity bands",
  "was": "Four 2015-style bands (OI 4/8/16, OSI 5/7.5/12.3)",
  "now": "Two bands: mild/moderate OI <16 or OSI <12; severe OI ≥16 or OSI ≥12",
  "src": "PALICC-2, 2023"
 },
 {
  "kind": "update",
  "ids": [
   "pards"
  ],
  "title": "pARDS ventilation targets",
  "was": "VT 3–8 mL/kg, SpO₂ 88–97%",
  "now": "VT 6–8 mL/kg (4–6 if pressure-limited); SpO₂ 92–97% unless severe",
  "src": "PALICC-2, 2023"
 },
 {
  "kind": "correction",
  "ids": [
   "pards"
  ],
  "title": "Prone positioning strength of advice",
  "was": "Listed as a standard step for OI ≥16",
  "now": "May be considered in refractory hypoxaemia; insufficient evidence for or against",
  "src": "PALICC-2, 2023"
 },
 {
  "kind": "correction",
  "ids": [
   "cardiac-arrest"
  ],
  "title": "Epinephrine timing in VF / pulseless VT",
  "was": "After the 3rd shock",
  "now": "After the 2nd shock (AHA/AAP); ERC difference stated",
  "src": "AHA/AAP PALS 2025, Figure 2"
 },
 {
  "kind": "update",
  "ids": [
   "cardiac-arrest",
   "amiodarone"
  ],
  "title": "Repeat amiodarone",
  "was": "One repeat after the 5th shock",
  "now": "Up to 3 doses in total, later doses max 150 mg; lidocaine is an equal alternative",
  "src": "AHA/AAP PALS 2025"
 },
 {
  "kind": "update",
  "ids": [
   "septic-shock"
  ],
  "title": "Sepsis airway and oxygen advice",
  "was": "Not covered",
  "now": "Avoid etomidate; conservative SpO₂ 88–92% after resuscitation, with exclusions",
  "src": "Surviving Sepsis Campaign Children 2026"
 },
 {
  "kind": "correction",
  "ids": [
   "meningitis",
   "meningococcal",
   "ceftriaxone"
  ],
  "title": "Ceftriaxone dose disagreed between pages",
  "was": "100 mg/kg (max 4 g) on one page, 50 mg/kg on another",
  "now": "50 mg/kg every 12 h (100 mg/kg/day; max 2 g per dose, 4 g per day) everywhere",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "correction",
  "ids": [
   "febrile-infant"
  ],
  "title": "Antibiotics by age band",
  "was": "Ceftriaxone offered from the first week",
  "now": "Ampicillin + gentamicin or ceftazidime at 8–21 days; ceftriaxone only from 22 days with conditions",
  "src": "Harriet Lane Handbook, 24th ed. (2026), febrile infant pathway; AAP 2021"
 },
 {
  "kind": "correction",
  "ids": [
   "resp-failure"
  ],
  "title": "Oxygen target in cyanotic heart disease",
  "was": "Grouped with chronic hypercapnia at 88–92%",
  "now": "Separate lesion-specific target",
  "src": "Consistent with the app’s single-ventricle pathway"
 },
 {
  "kind": "update",
  "ids": [
   "resp-failure"
  ],
  "title": "High-flow rate above 10 kg",
  "was": "2 L/kg/min to 20 kg, conflicting with the calculator",
  "now": "2 L/kg/min for 10 kg then +0.5 L/kg/min, same as the calculator",
  "src": "PARIS trial scheme"
 },
 {
  "kind": "update",
  "ids": [
   "status-epilepticus",
   "encephalopathy-coma"
  ],
  "title": "10% dextrose volume",
  "was": "2 mL/kg here, 5 mL/kg elsewhere",
  "now": "2–5 mL/kg (0.2–0.5 g/kg), recheck in 15 min",
  "src": "Harriet Lane Handbook, 24th ed. (2026) lists 0.5–1 g/kg"
 },
 {
  "kind": "update",
  "ids": [
   "kawasaki"
  ],
  "title": "Kawasaki aspirin, infliximab and IVIG resistance",
  "was": "Aspirin 80–100 mg/kg/day; infliximab 5 mg/kg",
  "now": "Aspirin 30–50 mg/kg/day or 80–100 by centre; infliximab 10 mg/kg; resistance defined at ≥36 h",
  "src": "AHA Scientific Statement 2024 (Jone et al.)"
 },
 {
  "kind": "correction",
  "ids": [
   "misc-pathway",
   "misc-crit"
  ],
  "title": "MIS-C organ systems",
  "was": "Nine systems including renal, neurologic, respiratory and coagulopathy",
  "now": "Five systems, as in the 2023 definition",
  "src": "CSTE/CDC 2023"
 },
 {
  "kind": "correction",
  "ids": [
   "brain-death-pathway",
   "brain-death-crit"
  ],
  "title": "Interval between brain death examinations",
  "was": "24 h / 12 h attributed to the 2023 consensus",
  "now": "Attributed correctly to the SCOT protocol and the 2011 guideline",
  "src": "SCOT national protocol, Table 5"
 },
 {
  "kind": "update",
  "ids": [
   "tension-pneumothorax"
  ],
  "title": "Needle decompression site",
  "was": "4th–5th space called preferred",
  "now": "Both sites given equally; sources differ",
  "src": "PFCCS; Paediatric critical care manual"
 },
 {
  "kind": "update",
  "ids": [
   "scorpion-envenomation"
  ],
  "title": "Prazosin interval",
  "was": "Every 6 h",
  "now": "Repeat at 3 h by response, then 6-hourly",
  "src": "Paediatric critical care manual (library)"
 },
 {
  "kind": "reference",
  "ids": [
   "gbs-weakness",
   "septic-shock",
   "meningococcal",
   "cardiac-arrest",
   "aspiration-pneumonitis"
  ],
  "title": "Outdated or garbled references replaced",
  "was": "NICE NG51, ERC 2021, IDSA/ATS 2007, a merged Guillain-Barré title",
  "now": "NICE NG254 (2025), ERC 2025, ATS/IDSA 2019, Leonhard 2019",
  "src": "PubMed and NICE"
 }
];
