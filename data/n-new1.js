"use strict";
/* Version 1.37, six priority chapters. addPath is in n-core.js, addAlgo in n-algos2.js. */
(function () {
  var SCCM = "Comprehensive Critical Care: Pediatric, 3rd ed. SCCM; 2025.", HLH = "Harriet Lane Handbook, 24th ed., 2026.", FZB = "Fuhrman and Zimmerman's Pediatric Critical Care, 6th ed., 2022.", PAL = "Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines. Circulation. 2025;152(suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368.";
  Object.assign(LIMITS, {
    ecu: ["Eculizumab, 40 kg or more", "900 mg IV weekly for 4 doses, then 1,200 mg in week 5 and every 2 weeks", "By weight band: see the table", "HUS International consensus 2016; product dosing"],
    tmaMp: ["Methylprednisolone, immune TTP", "1–2 mg/kg/day IV", "80 mg/day", "ISTH 2020 and 2025 recommend a corticosteroid; dose is usual practice"],
    tmaFfp: ["Plasma infusion, congenital TTP or exchange delayed", "10–15 mL/kg IV", "Watch for fluid overload", "ISTH 2025; volume is usual practice"],
    pbNeo: ["Phenobarbital, neonatal seizure", "20 mg/kg IV over 15–20 min, then 5–10 mg/kg", "40 mg/kg in total", "ILAE 2023; Harriet Lane 2026 gives 15–20 mg/kg and 30 mg/kg in total", { maxAge: 0.25 }],
    levNeo: ["Levetiracetam, neonatal seizure", "40 mg/kg IV over 15 min, then 20 mg/kg", "60 mg/kg in total", "ILAE 2023", { maxAge: 0.25 }],
    phtNeo: ["Fosphenytoin, neonatal seizure", "20 mg PE/kg IV over 30 min", "Not in cardiac disease or with lidocaine", "ILAE 2023; Harriet Lane 2026", { maxAge: 0.25 }],
    caNeo: ["Calcium gluconate 10%, hypocalcemic seizure", "100 mg/kg IV over 10 min, which is 1 mL for each kg", "3 g", "Harriet Lane 2026: 100–200 mg/kg for tetany", { maxAge: 0.25 }],
    pyrid: ["Pyridostigmine PO", "0.5–1 mg/kg 3–4 times daily", "450 mg/day", "O'Connell 2020"],
    mgIg: ["Immunoglobulin (IVIG), myasthenic crisis", "2 g/kg IV in total over 2–5 days", "100 g", "International consensus 2021; SCCM 2025"],
    adeWct: ["Adenosine, regular monomorphic wide complex", "0.1 mg/kg rapid IV", "6 mg", "AHA/AAP PALS 2025"],
    lidWct: ["Lidocaine, ventricular tachycardia", "1 mg/kg IV, then 20–50 mcg/kg/min", "100 mg", "Harriet Lane 2026"],
    mgTdp: ["Magnesium sulfate, torsades", "25–50 mg/kg IV", "2 g", "AHA/AAP PALS 2025; Harriet Lane 2026"],
    dexExt: ["Dexamethasone, before extubation", "0.5 mg/kg IV every 6 h, first dose at least 6 h before", "10 mg", "PALISI 2023 for timing; dose usual practice"]
  });

  addPath("tma", "renal", "Thrombotic Microangiopathy: HUS, Atypical HUS & TTP", "ecu tmaMp tmaFfp", {
    presentation: `• **Triad:**
- Microangiopathic hemolytic anemia with schistocytes, thrombocytopenia, and organ injury
- Coagulation is near normal and the direct antiglobulin test is negative
• **STEC-HUS:** bloody diarrhea, then pallor, oliguria and hypertension within about a week.
• **Atypical HUS (complement-mediated):** any age, often without diarrhea; marked hypertension, relapse, or an affected relative.
• **TTP:**
- Very low platelets with fluctuating neurologic signs and mild kidney injury
- Severe neonatal jaundice with recurrent thrombocytopenia suggests the congenital form`,
    differentials: `| Feature | STEC-HUS | Atypical HUS | TTP |
| Kidney injury | Severe | Severe, with hypertension | Mild or absent |
| Neurologic signs | Some patients | Some patients | Prominent, fluctuating |
| Key test | Stool Shiga toxin | Exclusion; C3, anti-factor H antibody | ADAMTS13 below 10% |
| Specific treatment | None: supportive | Complement C5 inhibitor | Plasma exchange, corticosteroid |
• **Also exclude:**
- DIC, lupus, malignant hypertension
- Pneumococcal HUS: pneumonia or empyema, positive antiglobulin test
- Cobalamin C defect in an infant
- Calcineurin inhibitor, stem cell transplant`,
    investigations: `**Before any plasma or exchange:** ADAMTS13 activity and inhibitor, C3, C4, anti-factor H antibody.
CBC with smear, reticulocytes, LDH, haptoglobin, bilirubin, direct antiglobulin test, PT, aPTT, fibrinogen, creatinine, K⁺, urinalysis with protein.
Stool culture and Shiga toxin PCR. Blood culture and pneumococcal testing with pneumonia.
Homocysteine and methylmalonic acid in infants. Troponin, ECG and echo. Neuroimaging for any neurologic sign.`,
    treatment: `1. **Confirm the pattern and take the samples above first.** Do not wait for results before treating suspected TTP or atypical HUS.
2. **Supportive care for every patient:**
- Red blood cells for symptomatic anemia or hemoglobin below 70 g/L, slowly.
- **No platelets** unless there is life-threatening bleeding or an invasive procedure.
- No NSAID, no antimotility drug, no nephrotoxin.
- Hypertension: nicardipine infusion, then an enteral calcium-channel blocker.
3. **STEC-HUS:**
- Hypovolemic or euvolemic: early isotonic fluid, 0.9% saline **10 mL/kg IV (max 500 mL)**, reassess for overload each time.
- Oliguric: insensible losses plus urine output.
- **No antibiotic for the STEC infection itself.**
- Dialysis for overload, hyperkalemia, acidosis or uremia.
4. **Atypical HUS likely: complement blockade within 24 h.** Eculizumab IV by weight:
>> Weight | Eculizumab IV
> [5-10kg] 5 to under 10 kg | 300 mg once, then 300 mg in week 2 and every 3 weeks
> [10-20kg] 10 to under 20 kg | 600 mg once, then 300 mg in week 2 and every 2 weeks
> [20-30kg] 20 to under 30 kg | 600 mg weekly for 2, then 600 mg in week 3 and every 2 weeks
> [30-40kg] 30 to under 40 kg | 600 mg weekly for 2, then 900 mg in week 3 and every 2 weeks
> [40-kg] 40 kg or more | 900 mg weekly for 4, then 1,200 mg in week 5 and every 2 weeks
- **Meningococcal vaccines (ACWY and B) and antibiotic prophylaxis from the first dose.**
- Not available: daily plasma exchange until it is.
- Give a supplemental dose after plasma exchange or plasma infusion.
5. **TTP suspected: start plasma exchange the same day,** 1–1.5 plasma volumes daily with plasma replacement, until platelets exceed 150 × 10⁹/L for 2 days.
- Exchange delayed: plasma **10–15 mL/kg IV**.
- Immune TTP: methylprednisolone **1–2 mg/kg/day IV (max 80 mg/day)**, and rituximab with hematology.
- Caplacizumab from 12 years and 40 kg, with hematology.
- Congenital TTP: recombinant ADAMTS13 or plasma infusion, not exchange.
6. **Pneumococcal HUS:** treat the infection, washed red blood cells, avoid plasma where possible.`,
    escalation: `• **PICU:** neurologic signs, anuria, severe hypertension, pulmonary edema, cardiac involvement, or plasma exchange.
• Same-day nephrology and hematology in every case.
• New seizure, falling GCS or focal deficit: imaging, EEG, and urgent review of specific treatment.
• Platelets below 30 × 10⁹/L with neurologic signs and near-normal creatinine: treat as TTP until ADAMTS13 returns.`,
    pitfalls: `• Drawing ADAMTS13 after plasma has been given.
• Transfusing platelets for the number alone.
• Assuming that diarrhea proves STEC: it also triggers atypical HUS.
• Waiting for genetic results before complement blockade.
• Starting eculizumab without meningococcal prophylaxis.`,
    sources: `Loirat C, Fakhouri F, Ariceta G, et al. An international consensus approach to the management of atypical hemolytic uremic syndrome in children. Pediatr Nephrol. 2016;31(1):15-39. DOI: 10.1007/s00467-015-3076-8. PMID: 25859752.
Zheng XL, Al-Housni Z, Cataland SR, et al. 2025 focused update of the 2020 ISTH guidelines for management of thrombotic thrombocytopenic purpura. J Thromb Haemost. 2025;23(11):3711-3732. DOI: 10.1016/j.jtha.2025.06.002. PMID: 40533296.
Fakhouri F, Zuber J, Frémeaux-Bacchi V, et al. Haemolytic uraemic syndrome. Lancet. 2017;390(10095):681-696. DOI: 10.1016/S0140-6736(17)30062-4. PMID: 28242109.
${SCCM}
${FZB}`, extra: []
  }, { n: `ADAMTS13 below 10%: TTP. Above 10% with Shiga toxin: STEC-HUS. Above 10% without toxin or secondary cause: atypical HUS.
TTP response: platelets above 150 × 10⁹/L, LDH near normal.
Eculizumab effect: platelets rise within days; kidney recovery takes weeks.`, m: `Hourly urine output, fluid balance and weight twice daily. BP hourly.
CBC, LDH, creatinine and K⁺ every 6–12 h, then daily.
Hourly neurologic observations with any neurologic sign.`, w: `Endothelial injury activates platelets in small vessels. Red blood cells fragment as they pass the thrombi.
STEC: Shiga toxin injures the endothelium. Atypical HUS: uncontrolled alternative complement pathway. TTP: uncleaved von Willebrand factor multimers.`, a: `Nephrology follow-up of BP, urine protein and creatinine.
Genetic complement testing in atypical HUS; do not stop the inhibitor without the specialist.
Notify public health of STEC infection.` }, { also: ["hemeonc"] });

  addAlgo("tma", "Schistocytes, low platelets and organ injury", `
* Microangiopathic hemolysis with thrombocytopenia
> PT, aPTT, fibrinogen, direct antiglobulin test
? Prolonged coagulation, or positive antiglobulin test? || Yes || DIC chapter, or pneumococcal HUS ;; Autoimmune hemolysis || No
> **Samples before plasma:** ADAMTS13, C3, C4, anti-factor H, stool Shiga toxin
! No platelets unless life-threatening bleeding or a procedure
? Platelets below 30 × 10⁹/L, neurologic signs, near-normal creatinine? || Yes || **Treat as TTP now:** daily plasma exchange ;; Methylprednisolone 1–2 mg/kg/day IV (max 80 mg/day), hematology || No
? Bloody diarrhea or Shiga toxin positive? || Yes || **STEC-HUS:** early isotonic fluid if not overloaded ;; No antibiotic for STEC || No
? Infant, relapse, family history, or toxin negative? || Yes || **Atypical HUS:** eculizumab within 24 h, dose by weight ;; Meningococcal vaccine and antibiotic prophylaxis || No
? Overload, hyperkalemia, acidosis or uremia? || Yes || Dialysis || No
> ADAMTS13 result: below 10% continue TTP treatment, above 10% stop exchange and reconsider
= Platelets and LDH normalizing, urine output returning, BP controlled`);

  addPath("neonatal-seizures", "neurology", "Neonatal Seizures", "pbNeo levNeo phtNeo caNeo d10", {
    presentation: `• Clonic or tonic movements, often focal or migrating; also apnea, ocular deviation, or autonomic change with a stereotyped pattern.
• Many are **electrographic only**, particularly after the first drug.
• Not seizures: jitteriness stops with gentle restraint and has no ocular deviation; benign sleep myoclonus occurs only in sleep.
• Onset helps: first 24 h suggests hypoxic-ischemic encephalopathy; days 2–7 stroke, hemorrhage, infection, metabolic or genetic cause.`,
    differentials: `• **Correct immediately:** hypoglycemia, hypocalcemia, hypomagnesemia, hyponatremia
• Hypoxic-ischemic encephalopathy
• Arterial ischemic stroke, venous sinus thrombosis, intracranial hemorrhage
• Bacterial meningitis, herpes simplex encephalitis
• Inborn error: hyperammonemia, nonketotic hyperglycinemia, pyridoxine-dependent epilepsy
• Genetic channelopathy (KCNQ2, SCN2A), brain malformation, neonatal drug withdrawal`,
    investigations: `**At the bedside:** glucose, blood gas with ionized calcium, Na⁺, lactate.
Mg²⁺, ammonia, liver function, CBC, blood culture. Lumbar puncture with HSV PCR once stable.
**Continuous EEG,** or amplitude-integrated EEG if unavailable.
Cranial ultrasound the same day, then MRI with diffusion and venography.
Unexplained or refractory: plasma and CSF amino acids, urine organic acids, alpha-aminoadipic semialdehyde, epilepsy gene panel.`,
    treatment: `1. **Airway, breathing, circulation.** Glucose at once: below 2.6 mmol/L (47 mg/dL), **10% dextrose 2 mL/kg IV**, then an infusion.
2. **Correct the reversible causes:**
>> Finding | Give
> Ionized Ca²⁺ below 1.0 mmol/L | Calcium gluconate 10% **100 mg/kg IV (1 mL/kg)** over 10 min, ECG
> Mg²⁺ below 0.5 mmol/L | Magnesium sulfate **25–50 mg/kg IV** over 20–30 min
> Na⁺ below 125 mmol/L | 3% saline **3 mL/kg IV** over 15 min
3. **First line: phenobarbital 20 mg/kg IV over 15–20 min.** Persisting: a further **5–10 mg/kg IV**, up to 40 mg/kg in total.
4. **Second line, one drug:**
>> Situation | Drug
> Cardiac disease or hypotension | **Levetiracetam 40 mg/kg IV** over 15 min ;; then 20 mg/kg IV if required
> No cardiac disease, or a channelopathy suspected | **Fosphenytoin 20 mg PE/kg IV** over 30 min
5. **Third line:**
- Midazolam infusion **0.05–0.15 mg/kg IV**, then 0.06 mg/kg/h, titrated to EEG, with ventilation
- Lidocaine only with neurology, never after phenytoin or in cardiac disease
6. **Unresponsive to two drugs:** pyridoxine **100 mg IV** with EEG and cardiorespiratory monitoring; apnea can follow.
7. **Infection possible:** ampicillin and gentamicin or cefotaxime, plus **acyclovir 20 mg/kg IV every 8 h**.
8. **Hypoxic-ischemic encephalopathy from 36 weeks, within 6 h of birth:** therapeutic hypothermia at a cooling center.
9. **Stop the drug before discharge** once acute provoked seizures have ceased and there is no epilepsy syndrome.`,
    escalation: `• **NICU or PICU** for every neonate with a confirmed seizure, with neonatology and neurology.
• Apnea, or more than one antiseizure drug: secure the airway.
• Seizures continuing after two drugs: metabolic consultation the same day.
• Family history of neonatal seizures: sodium-channel drug (phenytoin or carbamazepine) early, with neurology.`,
    pitfalls: `• Judging the response clinically: the movements stop while electrographic seizures continue.
• Loading a second drug before correcting glucose and calcium.
• Fosphenytoin in a neonate with cardiac disease.
• Omitting acyclovir when the cause is not known.
• Discharging on phenobarbital without an indication.`,
    sources: `Pressler RM, Abend NS, Auvin S, et al. Treatment of seizures in the neonate: Guidelines and consensus-based recommendations-Special report from the ILAE Task Force on Neonatal Seizures. Epilepsia. 2023;64(10):2550-2570. DOI: 10.1111/epi.17745. PMID: 37655702.
${HLH} (Calcium gluconate, magnesium, phenobarbital, fosphenytoin; screening for hypoglycemia.)
${SCCM}
Midazolam infusion range and the second doses are usual neonatal practice: confirm with your neonatal formulary.`, extra: []
  }, { n: `Newborn: first 28 days, or to 44 weeks postmenstrual age.
Phenobarbital target level 20–40 mg/L.
Treat a seizure burden above 30–60 seconds an hour on EEG.`, m: `Continuous EEG until 24 h without seizures.
Respiratory rate, SpO₂ and BP during each load. Glucose hourly at first.
Drug levels in hepatic or renal impairment or during cooling.`, w: `GABA is less inhibitory in the newborn brain because intracellular chloride is high, so benzodiazepine and phenobarbital response is limited.`, a: `MRI before discharge. Neurodevelopmental follow-up.
Written plan for drug withdrawal.` });

  addAlgo("neonatal-seizures", "Seizure in the first 28 days", `
* Suspected seizure in a neonate
> Airway, oxygen, IV access. **Glucose, ionized Ca²⁺ and Na⁺ now**
? Glucose below 2.6 mmol/L? || Yes || **10% dextrose 2 mL/kg IV**, then infusion || No
? Ca²⁺ or Mg²⁺ low? || Yes || Calcium gluconate 10% 100 mg/kg IV over 10 min ;; Magnesium sulfate 25–50 mg/kg IV || No
> EEG as soon as available. Do not delay treatment of a clinical seizure
> **Phenobarbital 20 mg/kg IV over 15–20 min**
? Seizure persists, clinical or EEG? || No || Find the cause, stop the drug before discharge || Yes
> Phenobarbital 5–10 mg/kg IV, total 40 mg/kg at most
% Still persisting: second drug || Cardiac disease or hypotension | **Levetiracetam 40 mg/kg IV** || Otherwise | **Fosphenytoin 20 mg PE/kg IV** or levetiracetam
? Two drugs failed? || Yes || **Pyridoxine 100 mg IV**, monitored ;; Midazolam infusion, ventilate, metabolic consultation || No
? Infection not excluded? || Yes || Antibiotics and **acyclovir 20 mg/kg IV every 8 h** || No
= EEG free of seizures for 24 h, MRI, plan to stop the drug`);

  addPath("vent-weaning", "respiratory", "Ventilator Weaning & Extubation Readiness", "dexExt epiN", {
    presentation: `• Consider every ventilated child for liberation **every day**, from the first day the cause improves.
• Eligible when all are present:
- Cause improving, spontaneous effort
- FiO₂ 0.5 or less, PEEP 5–8 cmH₂O
- Stable hemodynamics on no more than low-dose vasoactive support
- No planned procedure in the next 12–24 h
• High risk of failure:
- Ventilation beyond 7–14 days, previous extubation failure
- Neuromuscular disease, encephalopathy
- Chronic lung or cardiac disease
- Upper airway abnormality`,
    differentials: `>> Domain | Look for
> **Lung** | Atelectasis, secretions, bronchospasm, effusion, edema
> **Heart** | Ventricular dysfunction, residual lesion, fluid overload
> **Muscle** | ICU-acquired weakness, diaphragm paralysis, low phosphate or Mg²⁺, residual neuromuscular blockade
> **Brain** | Sedation, withdrawal, delirium, encephalopathy
> **Load** | Fever, overfeeding, metabolic acidosis, abdominal distension
> **Tube** | Small or obstructed tube`,
    investigations: `Blood gas on current support. Chest radiograph within 24 h.
K⁺, phosphate, Mg²⁺, hemoglobin. Fluid balance.
**Cuff leak** with a cuffed tube: deflate and listen; no leak at 20–25 cmH₂O suggests post-extubation obstruction.
**Maximal inspiratory pressure** in suspected weakness: weaker than −20 to −30 cmH₂O predicts failure.
Echo or diaphragm ultrasound after a failed trial.`,
    treatment: `1. **Screen daily** with the criteria under Recognition. Use a written unit bundle.
2. **Reduce sedation first:** SBS 0 to −1, cough on suction, secretions manageable.
3. **Spontaneous breathing trial, 30 min;** 60–120 min if the risk of failure is high:
>> Risk | Settings
> **Standard risk** | CPAP 5 cmH₂O, with or without pressure support
> **High risk** | **CPAP 5 cmH₂O alone.** Pressure support hides the load
4. If pressure support is used, set it for the tube:
>> Tube, internal diameter | Pressure support
> 3–3.5 mm | 10 cmH₂O
> 4–4.5 mm | 8 cmH₂O
> 5 mm or larger | 6 cmH₂O
5. **Stop the trial for:** apnea, exhaled volume below 5 mL/kg, tachypnea for age, increased work of breathing, SpO₂ below target, or hemodynamic instability.
6. **High risk of airway edema or no cuff leak:** dexamethasone **0.5 mg/kg IV (max 10 mg)** every 6 h, first dose **at least 6 h before** extubation.
7. **Before extubation:** feeds held and stomach emptied, suction, reintubation equipment and a smaller tube at the bedside, daytime with staff who can reintubate.
8. **After extubation:**
>> Situation | Support
> Standard risk | Conventional oxygen
> High risk, or distress on oxygen | **CPAP, BiPAP or HFNC immediately**
> [0-1] Under 1 year | **CPAP rather than HFNC**
9. **Post-extubation stridor:** nebulized epinephrine 1 mg/mL **0.5 mL/kg (max 5 mL)**, dexamethasone if not given, CPAP. No improvement: laryngoscopy.
10. **Failed trial:** resume full support, treat the cause, repeat in 24 h.`,
    escalation: `• Reintubate early for exhaustion, apnea, rising PaCO₂ with acidosis, or persistent obstruction. Do not prolong failing noninvasive support.
• Two failed extubations: bronchoscopy, echo, diaphragm assessment, neuromuscular review.
• Expected prolonged ventilation: multidisciplinary tracheostomy discussion.
• Difficult airway: extubate in the operating room or with ENT and anesthesia present.`,
    pitfalls: `• Waiting for a gradual reduction in rate instead of testing readiness.
• Passing a trial on high pressure support through a small tube.
• Giving the first corticosteroid dose at extubation.
• Extubating a deeply sedated child because the blood gas is normal.
• Using HFNC as rescue for a child who requires reintubation.`,
    sources: `Abu-Sultaneh S, Iyer NP, Fernández A, et al. Executive Summary: International Clinical Practice Guidelines for Pediatric Ventilator Liberation, A Pediatric Acute Lung Injury and Sepsis Investigators (PALISI) Network Document. Am J Respir Crit Care Med. 2023;207(1):17-28. DOI: 10.1164/rccm.202204-0795SO. PMID: 36583619.
Zhuang Y, Zhu X. Integrated lung-diaphragm ultrasound in pediatric weaning assessment: a mini review. Front Pediatr. 2026;14:1904927. DOI: 10.3389/fped.2026.1904927. PMID: 42564184.
Xue Y, Zhang Z, Sheng CQ, et al. The predictive value of diaphragm ultrasound for weaning outcomes in critically ill children. BMC Pulm Med. 2019;19(1):270. DOI: 10.1186/s12890-019-1034-0. PMID: 31888586. (Probe positions and measurement.)
${FZB} (Extubation readiness trial parameters.)
${SCCM}`, extra: []
  }, { n: `Trial: CPAP 5 cmH₂O for 30 min; high risk 60–120 min.
Exhaled tidal volume at least 5 mL/kg ideal weight.
Extubation failure: reintubation within 48–72 h.`, m: `During the trial: respiratory rate, exhaled volume, SpO₂, EtCO₂, heart rate and work of breathing every 5 min.
After extubation: observations every 15 min for 1 h, blood gas at 1–2 h in high risk.`, w: `Positive pressure unloads both the respiratory muscles and the left ventricle. Extubation returns both loads at once.`, a: `Swallow assessment before oral feeds after prolonged intubation.
Continue the sedation weaning plan.` });

  addAlgo("vent-weaning", "Daily extubation readiness", `
* Invasively ventilated child, cause improving
? FiO₂ 0.5 or less, PEEP 5–8, breathing spontaneously, hemodynamically stable? || No || Continue, screen again tomorrow || Yes
? SBS 0 to −1, effective cough, secretions manageable? || No || Reduce sedation, treat secretions || Yes
% Breathing trial || Standard risk | CPAP 5 cmH₂O, with or without pressure support, **30 min** || High risk | **CPAP 5 cmH₂O alone, 60–120 min**
? Apnea, volume below 5 mL/kg, distress or low SpO₂? || Yes || Full support, find the cause ;; Repeat in 24 h || No
? No cuff leak, or high risk of edema? || Yes || **Dexamethasone 0.5 mg/kg IV (max 10 mg)** every 6 h ;; First dose at least 6 h before extubation || No
> Empty the stomach, suction, reintubation equipment ready. **Extubate**
% After extubation || Standard risk | Oxygen, observe || High risk or distress | CPAP, BiPAP or HFNC at once ;; Under 1 year: CPAP first
? Stridor? || Yes || Nebulized epinephrine 0.5 mL/kg (max 5 mL) ;; Persisting: laryngoscopy || No
? Exhaustion, apnea or rising PaCO₂? || Yes || **Reintubate early**, find the cause || No
= Stable at 48 h. Swallow assessment, sedation weaning plan`);

  addPath("picu-nutrition", "gi", "Nutrition in the PICU", "thia phos", {
    presentation: `• Screen every child within **48 h** of admission: weight, length or height, head circumference under 3 years, z-scores.
• **High risk:**
- BMI or weight-for-length z-score below −2 or above +2
- Poor intake for more than 5 days
- Chronic disease, burns, prolonged ventilation
- Cardiac or intestinal failure
• Barriers to feeding: repeated fasting for procedures, vasoactive drugs, ileus, high respiratory support, diarrhea.`,
    differentials: `>> Sign | Consider
> **Vomiting, large residuals** | Gastroparesis, tube position, opioid, raised ICP
> **Distension, pain** | Ileus, obstruction, ischemia, abdominal compartment syndrome
> **Bloody stool, shock** | Necrotizing enterocolitis, ischemia: stop feeds, surgery
> **Diarrhea** | Osmotic medicines (sorbitol), infection, *C. difficile*, rapid advancement
> **Milky pleural fluid** | Chylothorax
> **Falling phosphate, K⁺ or Mg²⁺** | Refeeding syndrome`,
    investigations: `Weight and height with z-scores, repeated weekly.
Glucose, Na⁺, K⁺, Mg²⁺, phosphate, Ca²⁺ daily at the start; triglycerides on parenteral lipid or propofol.
**Indirect calorimetry** where available, once stable and with FiO₂ below 0.6 and no tube leak.
Prealbumin and albumin reflect inflammation: do not use them to set targets.`,
    treatment: `1. **Start enteral nutrition within 24–48 h** once resuscitated. Gastric route first; postpyloric if gastric feeding fails or aspiration risk is high.
2. **Stable or falling vasoactive support is not a contraindication.** Delay in uncontrolled shock, bowel ischemia, obstruction or perforation.
3. **Energy target:** indirect calorimetry, otherwise the **Schofield** equation **without** a stress factor.
- Acute phase: do not exceed resting expenditure.
- Reach at least **two-thirds of the target by day 7**.
4. **Protein, minimum 1.5 g/kg/day:**
>> Age | Protein a day
> [0-2] Under 2 years | 2–3 g/kg/day
> [2-13] 2–13 years | 1.5–2 g/kg/day
> [13-] 13–18 years | 1.5 g/kg/day
5. **Advance by protocol.** Continuous: start **0.5–1 mL/kg/h**, increase by the same amount every 4–6 h. Bolus feeds are equally acceptable.
6. **Do not measure gastric residual volume routinely.** Vomiting, distension or pain is the reason to pause.
7. **Intolerance:** correct K⁺ and Mg²⁺, reduce opioid, laxative, prokinetic, then postpyloric tube.
8. **Parenteral nutrition:**
- Not in the first 24 h.
- Well nourished with some enteral intake: withhold supplemental parenteral nutrition until about day 7.
- Severely malnourished, neonate, or no enteral route expected: start earlier with the nutrition team.
9. **Malnourished or fasted more than 5 days:** thiamine first, 40–50% of target, refeeding chapter.
10. **Fluid-restricted:** concentrate the feed to 1 kcal/mL or more rather than reduce it.`,
    escalation: `• Dietitian on the first working day for every child expected to stay beyond 48 h.
• No enteral nutrition by day 3: named plan with the nutrition team.
• Triglycerides above 4.5 mmol/L (400 mg/dL): reduce lipid or propofol.
• New distension, bloody stool or rising lactate on feeds: stop, abdominal radiograph, surgical review.`,
    pitfalls: `• Adding stress factors: overfeeding raises CO₂ production and delays weaning.
• Omitting the energy from propofol, dextrose infusions and citrate.
• Stopping feeds for hours before minor procedures.
• Early full parenteral nutrition in a well-nourished child.
• Targets set on an estimated or edematous weight.`,
    sources: `Mehta NM, Skillman HE, Irving SY, et al. Guidelines for the Provision and Assessment of Nutrition Support Therapy in the Pediatric Critically Ill Patient: Society of Critical Care Medicine and American Society for Parenteral and Enteral Nutrition. JPEN J Parenter Enteral Nutr. 2017;41(5):706-742. DOI: 10.1177/0148607117711387. PMID: 28686844.
${SCCM} (Protein by age; Schofield equations.)
Feed volumes and increments in step 5 are usual practice.`, extra: [["feedtools", "Feeding calculators", "**Calculate, then prescribe.**\n• Energy by Schofield, protein target, feed rate and energy density are in Tools.\n• Count propofol: 1.1 kcal/mL. Dextrose: 3.4 kcal/g.\n• Recalculate weekly and after extubation: activity and needs increase in recovery.", [["#/calc/schofield", "calc", "Schofield energy", "Resting energy by age, sex, weight and height"], ["#/calc/protein-target", "calc", "Protein target", "Grams a day"], ["#/calc/feed-rate", "calc", "Feed rate", "mL/h for the energy target"], ["#/calc/feed-density", "calc", "Feed density", "Concentrate a feed"], ["#/calc/gir", "calc", "Glucose infusion rate", "mg/kg/min"]]]]
  }, { n: `Enteral start: within 24–48 h. Two-thirds of energy by day 7. Protein at least 1.5 g/kg/day.
Parenteral, usual start: glucose 4–6 mg/kg/min, amino acids 1–1.5 g/kg/day, lipid 1 g/kg/day.
Upper glucose load: 12 mg/kg/min in an infant, 5–8 in an older child.`, m: `Daily: energy and protein delivered against target, abdomen, stool, glucose.
Electrolytes daily until stable, then twice weekly. Triglycerides weekly on lipid.
Weight weekly.`, w: `Critical illness causes protein breakdown that energy alone does not prevent.
In the acute phase, endogenous glucose production continues despite feeding, so full energy at once is overfeeding`, a: `Increase energy by 30–50% in recovery and rehabilitation.
Swallow assessment before oral feeds after intubation.` }, {});

  addAlgo("picu-nutrition", "Feeding plan from day 1", `
* Admission expected to exceed 24–48 h
> Weight, height, z-scores. K⁺, Mg²⁺, phosphate, glucose
? Malnourished, or fasted for more than 5 days? || Yes || Thiamine first, 40–50% of target ;; Refeeding chapter || No
? Uncontrolled shock, bowel ischemia, obstruction or perforation? || Yes || No enteral feeds, reassess every 12 h || No
> **Gastric feeds within 24–48 h:** 0.5–1 mL/kg/h, same increment every 4–6 h
> Targets: resting energy without stress factor, **protein at least 1.5 g/kg/day**
? Vomiting, distension or pain? || Yes || Examine: ischemia or obstruction? ;; Electrolytes, less opioid, laxative, prokinetic, postpyloric tube || No
? Two-thirds of energy by day 7? || Yes || Continue, reassess weekly || No
% Parenteral nutrition || Well nourished, partial feeds | Supplement from about day 7 || Neonate, severe malnutrition or no enteral route | Earlier, with the nutrition team
! Count propofol, dextrose and citrate energy. Triglycerides on lipid
= Target reached, z-scores stable, energy increased in recovery`);

  addPath("myasthenic-crisis", "neurology", "Myasthenic Crisis", "mgIg pyrid atro sux", {
    presentation: `• **Fatigable weakness** that worsens through the day: ptosis, diplopia, nasal speech, dysphagia, weak neck flexion.
• **Crisis:**
- Respiratory failure from diaphragm or bulbar weakness
- Accessory muscle use can be absent
- Anxiety, a weak voice and pooled saliva are early signs
• Triggers: infection, surgery, missed pyridostigmine, rapid corticosteroid change, or a drug from the list below.
• **Newborn of an affected mother:** hypotonia, weak cry and suck within 72 h of birth.`,
    differentials: `| Feature | Myasthenic crisis | Cholinergic crisis |
| Pupils | Normal or large | Small |
| Secretions | Pooled, not swallowed | Excessive: saliva, bronchorrhea, tears |
| Abdomen | Normal | Cramps, diarrhea |
| Fasciculation | Absent | Present |
| Action | Immunotherapy | Stop pyridostigmine, atropine |
• **Also:** Guillain-Barré syndrome, botulism, organophosphate poisoning, congenital myasthenic syndrome, brainstem lesion, thyrotoxicosis, periodic paralysis.`,
    investigations: `**Bedside every 2–4 h:** FVC, maximal inspiratory pressure, neck flexion, swallow.
Blood gas: a normal PaCO₂ in a tiring child is a warning, and hypercapnia is late.
Acetylcholine receptor and MuSK antibodies. Repetitive nerve stimulation. TSH.
Infection screen, K⁺, Mg²⁺, phosphate. CT of the chest for thymoma once stable.
Ice test for ptosis; edrophonium is no longer routine.`,
    treatment: `1. **Airway first.** Upright, suction, NPO with bulbar signs. BiPAP early if secretions are controlled.
2. **Intubate electively** for FVC below **20 mL/kg**, inspiratory pressure weaker than −20 cmH₂O, bulbar failure, or rising PaCO₂.
- Rocuronium in a **reduced dose, 0.3–0.6 mg/kg IV**, with sugammadex available: sensitivity is increased.
- Succinylcholine: resistant and unpredictable. Avoid.
3. **Stop pyridostigmine while intubated:** it increases secretions. Restart at half dose before extubation.
4. **Definitive treatment, one of:**
>> Option | Details
> **Plasma exchange** | 5 exchanges over 7–14 days ;; **Faster onset, preferred in crisis** and in MuSK disease
> **IVIG** | **2 g/kg IV in total (max 100 g)** over 2–5 days ;; When access or size prevents exchange
5. **Corticosteroid:** start or increase only after exchange or IVIG has begun and with the airway protected. It can worsen weakness in the first 2 weeks.
6. **Treat the trigger.** Choose antibiotics from the safe list.
7. **Remove hazardous drugs:**
>> Avoid | Safer alternative
> Aminoglycoside, fluoroquinolone, macrolide | Penicillin or cephalosporin
> **IV magnesium** | Enteral replacement; IV only for torsades with ventilation available
> Beta-blocker, procainamide, quinidine | Specialist advice
8. **Cholinergic crisis:** stop pyridostigmine, **atropine 0.02 mg/kg IV (max 0.5 mg)**, ventilate.
9. **Neonatal transient form:** ventilation, tube feeds, pyridostigmine **1 mg/kg PO** every 4 h before feeds; IVIG if severe.`,
    escalation: `• **PICU** for any bulbar or respiratory sign, or FVC falling by more than 30%.
• Same-day neurology and plasma exchange team.
• No improvement 10–14 days after treatment: give the other therapy, review diagnosis.
• Ventilation beyond 2 weeks: tracheostomy discussion.`,
    pitfalls: `• Reassurance from a normal SpO₂ or PaCO₂.
• Increasing pyridostigmine in a child who is already cholinergic.
• High-dose corticosteroid before airway protection.
• IV magnesium for asthma or arrhythmia in a child with myasthenia.
• Immunoglobulin directly followed by exchange, which removes it.`,
    sources: `Narayanaswami P, Sanders DB, Wolfe G, et al. International Consensus Guidance for Management of Myasthenia Gravis: 2020 Update. Neurology. 2021;96(3):114-122. DOI: 10.1212/WNL.0000000000011124. PMID: 33144515.
O'Connell K, Ramdas S, Palace J. Management of Juvenile Myasthenia Gravis. Front Neurol. 2020;11:743. DOI: 10.3389/fneur.2020.00743. PMID: 32793107.
${SCCM}
Rogers’ Handbook of Pediatric Intensive Care, 6th ed., 2022.
${HLH} (Pyridostigmine.)
The reduced rocuronium dose is usual anesthetic practice.`, extra: []
  }, { n: `Intubate: FVC below 20 mL/kg, inspiratory pressure weaker than −20 cmH₂O.
Pyridostigmine PO: 0.5–1 mg/kg 3–4 times daily, max 450 mg/day.
Onset: exchange 1–3 days, IVIG 4–5 days.`, m: `FVC, inspiratory pressure and swallow every 2–4 h until improving.
Train-of-four before extubation if a blocker was used.
BP and ionized calcium during exchange.`, w: `Antibodies block or destroy the postsynaptic acetylcholine receptor.
Fewer working receptors explain fatigue with use, sensitivity to rocuronium and resistance to succinylcholine`, a: `Extubate to BiPAP. Restart pyridostigmine first.
Written list of drugs to avoid for the family.
Long-term immunotherapy and thymectomy with neurology.` });

  addAlgo("myasthenic-crisis", "Myasthenia with worsening weakness", `
* Known or suspected myasthenia with bulbar or respiratory weakness
> Upright, suction, NPO. FVC and maximal inspiratory pressure
? FVC below 20 mL/kg, bulbar failure or rising PaCO₂? || Yes || **Intubate electively**, reduced-dose rocuronium ;; Stop pyridostigmine while ventilated || No
? Small pupils, excessive secretions, cramps, fasciculation? || Yes || **Cholinergic crisis:** stop pyridostigmine ;; Atropine 0.02 mg/kg IV (max 0.5 mg) || No
> Remove hazardous drugs: aminoglycoside, fluoroquinolone, macrolide, magnesium, beta-blocker
> Treat the trigger. Infection screen
% Definitive treatment, one only || Exchange possible | **Plasma exchange**, 5 sessions: faster onset || Not possible | **IVIG 2 g/kg IV in total (max 100 g)** over 2–5 days
? Corticosteroid not yet started? || Yes || Start only after the above, airway protected || No
? FVC and strength improving? || No || At 10–14 days: other therapy, review diagnosis || Yes
= Pyridostigmine restarted at half dose, extubate to BiPAP`);

  addPath("wide-complex", "cardiovascular", "Wide-Complex Tachycardia, Long QT & Torsades", "mgTdp adeWct amio lidWct procain", {
    presentation: `• Tachycardia with **QRS above 0.09 s**. Treat as ventricular tachycardia until proven otherwise.
• **Torsades de pointes:** polymorphic complexes that twist around the baseline, usually after a pause, with a long QT.
• **Congenital long QT:** syncope or seizure with exercise, emotion or a loud noise; family history of sudden death.
• **Bidirectional or polymorphic tachycardia on exertion with a normal QT:** catecholaminergic polymorphic ventricular tachycardia.`,
    differentials: `>> Tracing | Cause
> **Regular, monomorphic** | Ventricular tachycardia ;; SVT with aberrancy or bundle branch block ;; Antidromic WPW
> **Irregular, very fast** | Pre-excited atrial fibrillation: **no AV nodal blocker**
> **Polymorphic, long QT** | Torsades: drugs, low K⁺ or Mg²⁺ or Ca²⁺, congenital
> **Polymorphic, normal QT** | Ischemia, myocarditis, catecholaminergic
> **Sine wave, very wide** | **Hyperkalemia or sodium-channel blocker**
• For ventricular tachycardia: AV dissociation, fusion or capture beats, extreme axis, QRS different from the sinus tracing.`,
    investigations: `12-lead ECG, compared with a previous one. Continuous rhythm strip during every intervention.
K⁺, Mg²⁺, ionized Ca²⁺, blood gas, glucose, troponin, drug levels and toxicology.
Echo: function, cardiomyopathy, mass, effusion. After surgery: atrial wire ECG.
QTc by Bazett in sinus rhythm; repeat after correction and in first-degree relatives.`,
    treatment: `1. **No pulse:** cardiac arrest pathway. **Defibrillate 2 J/kg, then 4 J/kg.**
2. **Pulse with hypotension, altered consciousness or shock:** **synchronized cardioversion 0.5–1 J/kg, then 2 J/kg.** Cautious sedation if it causes no delay.
- Polymorphic and unable to synchronize: unsynchronized shock 2 J/kg.
3. **Correct now:** K⁺ to 4.5–5 mmol/L, Mg²⁺, Ca²⁺, acidosis, hypoxemia, catheter in the ventricle.
4. **Very wide QRS: consider hyperkalemia or sodium-channel blocker.**
- Calcium gluconate 10% **60 mg/kg IV (max 3 g)**, or sodium bicarbonate **1–2 mmol/kg IV (max 150 mmol)**
5. **Stable:** 12-lead ECG and **expert consultation before an antiarrhythmic**.
>> Rhythm | First treatment
> Regular and monomorphic | **Adenosine 0.1 mg/kg IV (max 6 mg)** with a running strip: diagnostic or therapeutic
> Ventricular tachycardia, reduced function | **Amiodarone 5 mg/kg IV (max 300 mg)** over 20–60 min
> Ventricular tachycardia, normal function | **Procainamide 15 mg/kg IV** over 30–60 min ;; Or **lidocaine 1 mg/kg IV (max 100 mg)**, then 20–50 mcg/kg/min
- **One drug only.** Not amiodarone with procainamide.
6. **Torsades or QTc above 500 ms with ectopy:**
- **Magnesium sulfate 25–50 mg/kg IV (max 2 g)**, bolus if pulseless, otherwise over 10–20 min, even if Mg²⁺ is normal.
- Stop every QT-prolonging drug.
- Acquired and pause-dependent: overdrive pacing, or isoproterenol 0.05–0.1 mcg/kg/min.
- **Congenital long QT: beta-blocker, no isoproterenol.** Lidocaine for recurrent episodes.
- **No amiodarone, procainamide or sotalol.**
7. **Catecholaminergic tachycardia:** deep sedation, beta-blocker, avoid epinephrine where possible, flecainide with electrophysiology.
8. **Electrical storm:** sedation, intubation, esmolol, early ECMO.`,
    escalation: `• Cardiology or electrophysiology for **every** wide-complex tachycardia.
• Recurrent arrhythmia despite one drug, or ventricular dysfunction: PICU, ECMO center.
• Syncope with a long QT: admit, beta-blocker, no discharge before cardiology review.
• Resuscitated arrest without a cause: defibrillator discussion, family screening.`,
    pitfalls: `• Calling it SVT because the child looks well.
• Verapamil or adenosine for an irregular wide-complex rhythm.
• Amiodarone for torsades.
• Treating the tracing in hyperkalemia with an antiarrhythmic.
• Ondansetron, macrolide or methadone in a child with a long QT.`,
    sources: `${PAL} (Wide-complex tachycardia with a pulse.) PMID: 41122885.
${SCCM}
${HLH} (Lidocaine, magnesium, isoproterenol, procainamide.)
${FZB}`, extra: [["qtdrugs", "QT-prolonging drugs in the PICU", ">> Group | Drugs\n> **Antiarrhythmic** | Amiodarone, sotalol, procainamide\n> **Antiemetic** | Ondansetron, droperidol, metoclopramide\n> **Antimicrobial** | Azithromycin, erythromycin, fluoroquinolone, fluconazole, voriconazole, pentamidine\n> **Sedative and opioid** | Methadone, haloperidol, quetiapine, risperidone, chloral hydrate\n> **Other** | Octreotide, tacrolimus, arsenic\n---\n• Check the QTc before the first dose, after 24–48 h, and after adding a second drug.\n• **QTc 500 ms or more, or a rise of 60 ms: stop** and correct K⁺, Mg²⁺ and Ca²⁺.", [["#/calc/qtc", "calc", "QTc calculator", "From small-square counts"]]]]
  }, { n: `Wide: QRS above 0.09 s. Long QTc: above 460 ms; high risk from 500 ms.
Synchronized shock 0.5–1 J/kg, then 2 J/kg. Pulseless: 2 J/kg, then 4 J/kg.
K⁺ target 4.5–5 mmol/L.`, m: `Continuous ECG with defibrillator pads on.
QRS width and BP every 5 min during an antiarrhythmic: stop if QRS widens by half or BP falls.
QTc every 6–12 h, K⁺ and Mg²⁺ every 4–6 h.`, w: `Conduction outside the His-Purkinje system widens the QRS.
A long repolarization allows early afterdepolarizations, which start torsades
A slow rate and pauses lengthen repolarization further`, a: `Genetic testing and ECG of relatives.
Written list of drugs to avoid. Exercise advice by electrophysiology.` });

  addAlgo("wide-complex", "Tachycardia with a wide QRS", `
* Tachycardia, QRS above 0.09 s
? Pulse? || No || **Defibrillate 2 J/kg, then 4 J/kg**, cardiac arrest pathway || Yes
? Hypotension, altered consciousness or shock? || Yes || **Synchronized cardioversion 0.5–1 J/kg, then 2 J/kg** || No
> 12-lead ECG, K⁺, Mg²⁺, ionized Ca²⁺, blood gas. Call electrophysiology
? Sine wave or very wide QRS? || Yes || Hyperkalemia: calcium gluconate 10% 60 mg/kg IV (max 3 g) ;; Sodium-channel blocker: sodium bicarbonate 1–2 mmol/kg IV (max 150 mmol) || No
? Polymorphic with a long QT? || Yes || **Magnesium sulfate 25–50 mg/kg IV (max 2 g)** ;; Stop QT drugs, K⁺ 4.5–5 mmol/L ;; No amiodarone or procainamide || No
? Irregular? || Yes || Pre-excited atrial fibrillation: no AV nodal blocker, cardioversion || No
> Regular and monomorphic: **adenosine 0.1 mg/kg IV (max 6 mg)**, record the strip
% Persists: one drug with the expert || Reduced function | Amiodarone 5 mg/kg IV (max 300 mg) over 20–60 min || Normal function | Procainamide 15 mg/kg IV over 30–60 min, or lidocaine 1 mg/kg IV (max 100 mg)
? Recurrent or deteriorating? || Yes || Sedate, intubate, esmolol, **ECMO** || No
= Sinus rhythm, repeat 12-lead ECG and QTc, cause treated`);
})();
