"use strict";
/* Version 1.37: tables added to older chapters. */
(function () {
  function add(id, x) { PATHWAY_CONTENT[id].extra = (PATHWAY_CONTENT[id].extra || []).concat(x); }
  Object.assign(LIMITS, { htsInf: ["3% saline infusion, raised ICP", "0.1–1 mL/kg/h", "Na⁺ below 160 mmol/L", "Brain Trauma Foundation 2019"] });
  PATH_LIMITS["severe-tbi"] += " htsInf";
  add("severe-tbi", [
    ["tbiladder", "ICP treatment by tier", `**Treat ICP of 20 mmHg or more for longer than 5 min;** treat sooner above 25 mmHg.
---
>> Tier | Treatment
> **Baseline, all patients** | Head 30°, midline ;; Analgesia and sedation ;; PaCO₂ about 35 mmHg, temperature below 38 °C, euvolemia ;; Hemoglobin above 70 g/L, coagulopathy corrected
> **First tier** | Drain CSF if a ventricular catheter is present ;; **3% saline 2–5 mL/kg IV (max 250 mL)** over 10–20 min, or **mannitol 0.25–1 g/kg IV (max 100 g)** ;; Additional analgesia and sedation ;; Neuromuscular blockade with EEG ;; Further hyperosmolar therapy: 3% saline infusion **0.1–1 mL/kg/h**
> **Second tier, with neurosurgery** | Repeat CT for a surgical lesion ;; Decompressive craniectomy ;; Barbiturate infusion with EEG and vasoactive support ;; Moderate hypothermia, 32–34 °C ;; Hyperventilation to PaCO₂ 28–34 mmHg, only with neuromonitoring for ischemia
---
• **Herniation at any tier:** 100% oxygen, hyperosmolar bolus, hyperventilation until the pupil responds, open the ventricular drain, emergency CT.
• Keep Na⁺ below 160 mmol/L and osmolality below 360 mOsm/kg.
• Barbiturate: withdraw over 24–96 h once ICP has been below 20 mmHg for 24 h.
• Rewarm no faster than 1 °C every 6 h.`],
    ["cppage", "Perfusion pressure and BP by age", `>> Age | CPP | Lowest acceptable systolic BP
> [0-1] Under 1 year | At least 40 mmHg | 70 mmHg
> [1-6] 1–5 years | At least 40 mmHg | 70 + 2 × age
> [6-10] 6–9 years | Above 50 mmHg | 70 + 2 × age
> [10-12] 10–11 years | Above 50 mmHg | 90 mmHg
> [12-] From 12 years | 50–60 mmHg | 90 mmHg
---
• CPP = MAP − ICP, with both transducers at the same level.
• Never below 40 mmHg at any age.
• Low CPP: correct ICP, then volume, then vasoactive infusion.`, [["#/calc/cpp-calc", "calc", "CPP calculator", "MAP minus ICP"]]]
  ]);
  PATHWAY_CONTENT["severe-tbi"].sources += "\nTraumatic Brain Injury; Neurologic Monitoring. In: Fuhrman & Zimmerman's Pediatric Critical Care, 6th ed. Elsevier; 2022 (tiers and CPP by age).";
  add("severe-pancreatitis", [
    ["apgrade", "Severity and place of care", `>> Grade | Definition | Place
> **Mild** | No organ failure, no local or systemic complication | Ward, early feeding
> **Moderately severe** | Organ failure resolving within 48 h, or a local complication | Intermediate care
> **Severe** | Organ failure beyond 48 h | PICU
---
### Three or more in the first 48 h: anticipate severe disease
• Age under 7 years, or weight under 23 kg
• Leukocytes above 18.5 × 10⁹/L, or LDH above 2,000 U/L on admission
• Ca²⁺, total, below 2.08 mmol/L (8.3 mg/dL)
• Albumin below 26 g/L
• Fluid sequestration above 75 mL/kg in 48 h
• BUN rise above 1.8 mmol/L (5 mg/dL)`],
    ["apcomp", "Collections and necrosis", `>> Finding | Action
> **Acute collection, first 4 weeks** | Observe with ultrasound. No drainage unless infected with deterioration, or compressing
> **Pseudocyst or walled-off necrosis, after 4 weeks** | Drain only if symptomatic or infected. Endoscopic or percutaneous route before surgery
> **Fever or gas in a collection** | Suspect infected necrosis ;; **Meropenem 20 mg/kg IV every 8 h (max 1 g)** ;; Delay intervention beyond 4 weeks if the patient is stable
> **Tense abdomen, oliguria** | Bladder pressure. Abdominal compartment syndrome is an indication for early surgery
> **Triglycerides above 11 mmol/L (1,000 mg/dL)** | No lipid infusion, no dietary fat ;; Insulin infusion with endocrinology ;; Plasma exchange for shock or organ failure`]
  ]);
  PATHWAY_CONTENT["severe-pancreatitis"].sources += "\nAbu-El-Haija M, Kumar S, Szabo F, et al. Classification of Acute Pancreatitis in the Pediatric Population: Clinical Report From the NASPGHAN Pancreas Committee. J Pediatr Gastroenterol Nutr. 2017;64(6):984-990. DOI: 10.1097/MPG.0000000000001583. PMID: 28333771.\nDeBanto JR, Goday PS, Pedroso MRA, et al. Acute pancreatitis in children. Am J Gastroenterol. 2002;97(7):1726-1731. DOI: 10.1111/j.1572-0241.2002.05833.x. PMID: 12135026.\nValaiyapathi B, Ashraf AP. Hospital Management of Severe Hypertriglyceridemia in Children. Curr Pediatr Rev. 2017;13(4):225-231. DOI: 10.2174/1573400514666180117092707. PMID: 29345595.";
  add("cart-crs-icans", [
    ["crsgrade", "Grading CRS and ICANS", `**CRS.** Fever of 38 °C or above plus the worse of:
>> Grade | Hypotension | Hypoxemia
> **1** | None | None
> **2** | No vasopressor needed | Low-flow cannula, up to 6 L/min
> **3** | One vasopressor, with or without vasopressin | High-flow cannula, or any mask
> **4** | Several vasopressors, vasopressin not counted | CPAP, BiPAP or ventilation
---
**ICANS.** ICE score above 12 years, CAPD up to 12 years. The worst feature decides.
>> Grade | Score | Other features
> **1** | ICE 7–9, CAPD below 9 | Awakens spontaneously
> **2** | ICE 3–6, CAPD below 9 | Awakens to voice
> **3** | ICE 0–2, CAPD 9 or more | Awakens only to touch ;; Seizure that resolves rapidly ;; Focal edema on imaging
> **4** | Cannot be tested | Not rousable ;; Seizure over 5 min or repetitive ;; Hemiparesis or paraparesis ;; Diffuse edema, posturing, papilledema, Cushing triad
---
• After antipyretics, tocilizumab or a corticosteroid, fever is no longer needed to grade CRS.`]
  ]);
  add("sickle-cell", [
    ["ssexch", "Transfusion: simple or exchange", `>> Situation | Choice
> **Acute stroke** | Exchange, emergency. HbS below 30%, final hemoglobin 100 g/L
> **Stroke, hemoglobin below 80 g/L or exchange delayed** | Simple transfusion first, then exchange
> **Acute chest syndrome, multilobar or worsening** | Simple transfusion to hemoglobin 100 g/L
> **Acute chest syndrome, rapid progression** | Exchange
> **Multiorgan failure** | Exchange
---
• Final hemoglobin never above 110 g/L: viscosity rises and oxygen delivery falls.
• HbS-negative units. Avoid hypotension during withdrawal.
• Under 10 kg: manual exchange may be needed instead of apheresis.
• **Hemoglobin fall and pain 10–14 days after transfusion:** suspect a delayed hemolytic reaction. Call hematology before any further unit.`]
  ]);
  PATHWAY_CONTENT["sickle-cell"].sources += "\nHemoglobinopathies. In: Fuhrman & Zimmerman's Pediatric Critical Care, 6th ed. Elsevier; 2022 (indications and method of transfusion).";
  // Journal references for the electrolyte chapters, each checked on PubMed.
  var PALS = "Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.";
  ["hypocalcemia", "magnesium-disorders"].forEach(function (id) { PATHWAY_CONTENT[id].sources = PATHWAY_CONTENT[id].sources.replace("AHA/AAP PALS 2025.", PALS); });
  function cite(id, t) { PATHWAY_CONTENT[id].sources = t + "\n" + PATHWAY_CONTENT[id].sources; }
  PATHWAY_CONTENT["cerebral-salt-wasting"].sources = PATHWAY_CONTENT["cerebral-salt-wasting"].sources.replace(/^Taplin.*\n/, "");
  cite("cerebral-salt-wasting", "Taplin CE, Cowell CT, Silink M, Ambler GR. Fludrocortisone therapy in cerebral salt wasting. Pediatrics. 2006;118(6):e1904-e1908. DOI: 10.1542/peds.2006-0702. PMID: 17101713.");
  cite("hypokalemia", "Bamgbola OF. Review of the Pathophysiologic and Clinical Aspects of Hypokalemia in Children and Young Adults: an Update. Curr Treat Options Pediatr. 2022;8(3):96-114. DOI: 10.1007/s40746-022-00240-3. PMID: 37521171.");
  cite("hypocalcemia", "Humphrey E, Clardy C. A Framework for Approaching Refractory Hypocalcemia in Children. Pediatr Ann. 2019;48(5):e208-e211. DOI: 10.3928/19382359-20190423-01. PMID: 31067338.");
  cite("hypercalcemia", "Korkmaz HA. Clinical insight into hypercalcemia in children. Endokrynol Pol. 2025;76(4):374-384. DOI: 10.5603/ep.105609. PMID: 40728426.");
  cite("hypernatremia", "Saba L, Hanna C, Creo AL. Updates in hyponatremia and hypernatremia. Curr Opin Pediatr. 2024;36(2):219-227. DOI: 10.1097/MOP.0000000000001324. PMID: 38174733.");
  cite("hyponatremia-siadh", "Mazzolai M, Apicella A, Marzuillo P, et al. Severe hyponatremia in children: a review of the literature through instructive cases. Minerva Pediatr (Torino). 2022;74(1):61-69. DOI: 10.23736/S2724-5276.21.05856-4. PMID: 33820399.");
  cite("metabolic-alkalosis", "Andrews MG, Johnson PN, Lammers EM, et al. Acetazolamide in critically ill neonates and children with metabolic alkalosis. Ann Pharmacother. 2013;47(9):1130-1135. DOI: 10.1177/1060028013500468. PMID: 24259727.");
})();
