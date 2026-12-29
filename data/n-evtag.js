"use strict";
/* Grades shown beside the step they belong to: [where, words of the step, start of the guideline statement in n-evid.js]. */
(function () {
  var t = EVID.addTags, T = "treatment", X = "escalation", A = "algo";
  t("septic-shock", [
    [T, "Measure lactate early", "Measure blood lactate"], [T, "Antibiotics within **1 hour**", "Antimicrobials as soon as possible"], [T, "2. Fluid boluses", "Balanced or buffered"], [T, "Up to **40–60 mL/kg", "Where intensive care"],
    [T, "3. Fluid-refractory shock", "Start the vasoactive infusion through"], [T, "4. **Epinephrine or norepinephrine", "Epinephrine or norepinephrine first"], [T, "- Titrate to capillary refill", "MAP target at the 5th"],
    [T, "> Vasopressin |", "On high-dose catecholamines"], [T, "> Milrinone or another", "Adding an inodilator"], [T, "> Angiotensin II", "Adding angiotensin II"], [T, "- Not indicated when fluid", "No hydrocortisone if fluid"],
    [X, "avoid etomidate", "Avoid etomidate"], [X, "**SpO₂ target of 88–92%**", "Intubated, after resuscitation"], [X, "early ECMO center discussion", "VA ECMO as rescue"],
    [A, "neither is preferred", "On high-dose catecholamines"], [A, "no loading dose", "Adding an inodilator"], [A, "choose by physiology", "Epinephrine or norepinephrine first"]]);
  t("undifferentiated-shock", [[T, "2. Fluid bolus", "Balanced or buffered"], [T, "3. If fluid-refractory", "Start the vasoactive infusion through"], [T, "In septic shock neither", "Epinephrine or norepinephrine first"]]);
  t("meningococcal", [[T, "2. **Ceftriaxone 50 mg/kg", "Antimicrobials as soon as possible"], [T, "**Balanced crystalloid 10 mL/kg", "Reassess after every bolus"]]);
  t("toxic-shock", [[T, "1. ABCDE", "Balanced or buffered"], [T, "3. Empiric cover", "Antimicrobials as soon as possible"]]);
  t("cardiac-arrest", [[T, "2. Non-shockable", "Nonshockable rhythm"], [T, "4. Give **epinephrine", "Shockable rhythm"], [T, "5. Refractory VF", "Shock-refractory VF"], [X, "In-house cardiac arrests", "ECPR for in-hospital"], [X, "A single low end-tidal", "End-tidal CO₂"]]);
  t("post-rosc", [[T, "3. After cardiac arrest, maintain", "Maintain systolic"], [T, "- Prevent fever", "Avoid central temperature"], [T, "- Target normothermia", "Targeted temperature management"], [T, "6. Treat clinical", "Treat clinical seizures"]]);
  t("pards", [[T, "> Tidal volume |", "Tidal volume 6–8"], [T, "> Plateau |", "Plateau pressure 28"], [T, "> Driving pressure |", "Driving pressure limited"], [T, "2. PEEP", "PEEP at or above"], [T, "- **SpO₂ 92–97%**", "Mild to moderate disease"], [T, "- In severe pARDS", "Severe disease after"], [T, "- Permissive hypercapnia", "Permissive hypercapnia"], [T, "5. Prone positioning", "Prone positioning"], [T, "6. Neuromuscular blockade", "Minimal effective"], [T, "8. HFOV is not routine", "HFOV in place"], [T, "9. Early enteral", "Enteral nutrition within"], [X, "**OI > 40**", "ECMO evaluation"]]);
  t("hfov", [[T, "7. Recruit", "If used, find optimal"]]);
  t("dka", [[T, "- **0.9% sodium chloride 10–20", "Start volume expansion"], [T, "2. Replace deficit", "Replace the deficit"], [T, "3. Start insulin only", "Insulin only after"], [T, "- **No insulin bolus**", "No insulin bolus"], [T, "> 3.0–3.4 at arrival", "Withhold insulin"], [T, "> 3.5–5.4", "Potassium 40 mmol/L"], [T, "5. Add dextrose", "Add dextrose"], [T, "7. No bicarbonate", "No routine bicarbonate"]]);
  t("dka-cerebral-edema", [[T, "1. Stop and treat", "Treat as soon as"], [T, "3. Hyperosmolar", "Mannitol 0.5–1"], [T, "- Avoid hyperventilation", "If intubated"]]);
  t("euglycemic-dka-hhs", [[T, "- Deficit 12–15%", "HHS: initial isotonic"], [T, "- Start when glucose falls", "HHS: start insulin"]]);
  t("analgesia", [[T, "4. **Add an NSAID**", "Add an NSAID"], [T, "5. **Moderate to severe pain", "IV opioids as"]]);
  t("sedation-delirium", [[T, "2. **Score**", "Assess sedation with"], [T, "3. **Write today", "Set a target sedation"], [T, "5. **No sedative running", "An alpha₂-agonist"], [T, "> **Short bridge", "Propofol infusion below"], [T, "10. **Every morning", "Minimize benzodiazepine"]]);
  t("neuromuscular-blockade", [[T, "3. **Deep sedation", "Adequate sedation"], [T, "6. **Titrate to 1–2", "Train-of-four together"], [T, "8. **Care bundle", "Eyelid closure"]]);
  t("withdrawal-weaning", [[T, "8. **WAT-1 at least", "Assess withdrawal with"], [T, "6. **Taper by", "Use a standardized"]]);
  t("delirium", [[T, "1. **Screen every patient**", "Screen routinely"], [T, "> **Benzodiazepine**", "Minimize benzodiazepine"], [T, "5. **Start the nonpharm", "Sleep hygiene"], [T, "9. **Severe, refractory", "Haloperidol or an"]]);
  t("vent-weaning", [[T, "1. **Screen daily**", "Protocolized screening"], [T, "3. **Spontaneous breathing trial", "Trial of 30 min"], [T, "> **Standard risk** | CPAP", "Standard risk"], [T, "> **High risk** | **CPAP", "High risk of failure"], [T, "6. **High risk of airway", "Dexamethasone at least"], [T, "> High risk, or distress", "High risk: noninvasive"], [T, "> [0-1] Under 1 year", "Under 1 year"]]);
  t("severe-tbi", [[T, "- **3% hypertonic saline", "3% saline bolus"], [T, "- **mannitol 0.25–1", "Mannitol: too few"], [T, "6. Seizure prophylaxis", "Levetiracetam or fos"]]);
  t("status-epilepticus", [[T, "> Lorazepam |", "IV lorazepam or"], [T, "> Midazolam |", "Without IV access"], [T, "> Fosphenytoin |", "Fosphenytoin over"], [T, "5. Third line", "Third-line treatment"]]);
  t("picu-nutrition", [[T, "1. **Start enteral", "Start enteral nutrition"], [T, "3. **Energy target", "Indirect calorimetry"], [T, "- Reach at least", "At least two-thirds"], [T, "4. **Protein, minimum", "Protein of at least"], [T, "- Not in the first 24 h", "No parenteral"], [T, "- Well nourished", "Supplemental parenteral"]]);
  t("svt", [[T, "6. Adenosine fails", "Adenosine first when"], [T, "> Procainamide, first", "Refractory or recurrent"], [T, "> Amiodarone, second", "No IV amiodarone"], [T, "8. Tachycardia-induced", "With tachycardia-induced"], [X, "Cardiogenic shock from SVT", "Cardiogenic shock"]]);
  t("super-refractory-se", [[T, "- Ketogenic diet, and", "Start within 1 week"], [T, "- No propofol with", "Caution with propofol"], [T, "- All fluids and drugs", "Review all drugs"]]);
  t("peds-stroke", [[T, "3. **IV alteplase", "IV alteplase may"], [T, "- From 6 years", "Thrombectomy from 6"], [T, "- 28 days to 6 years", "Thrombectomy from 28"]]);
  t("ckrt", [[T, "- Sepsis or septic shock: hemo", "If kidney replacement"]]);
  /* Post-operative Care */
  t("postop-general", [["fluids", "> **Maintenance** |", "Isotonic maintenance"], ["pain", "> **Add**, if", "Add an NSAID"]]);
  t("tracheostomy-care", [["emergency", "2. **Pass a suction", "Oxygen to the face"]]);
  t("postop-airway", [["pain", "• With ibuprofen", "Ibuprofen, paracetamol"], ["pain", "• **No codeine", "No codeine after"], [T, "6. **Severe obstructive", "Overnight inpatient"], ["pain", "• Opioid or benzodiazepine for 3–5", "Assess withdrawal"]]);
  t("postop-thoracic", [["pain", "> **Open thoracotomy** |", "Open thoracotomy"], ["pain", "> **Thoracoscopy** |", "Thoracoscopy"], ["fluids", "> **Esophageal repair** |", "Esophageal atresia: feeding"], ["fluids", "• **Isotonic maintenance", "Isotonic maintenance"]]);
  t("postop-abdominal", [["fluids", "> **Stable, anastomosis", "Enteral feeds within"], ["fluids", "> **Necrotizing enterocolitis surgery", "Necrotizing enterocolitis"], ["fluids", "• Target urine Na⁺", "Stoma: urine sodium"], ["pain", "• Paracetamol **scheduled**", "Scheduled paracetamol"], ["pain", "• **Opioid at the lowest", "Opioid-limiting"], [T, "7. **Antibiotic:**", "Stop antibiotics"]]);
  t("postop-spine", [[X, "3. **Raise MAP now", "Loss of neuromonitoring"], [X, "6. **Surgical options", "Avoid postoperative"], ["pain", "> **NSAID, from day 1** |", "Paracetamol and an NSAID"], ["fluids", "• **Isotonic maintenance", "Isotonic maintenance"]]);
  t("postop-liver", [["graftrx", "Only after the surgeon confirms", "Unfractionated heparin"], [T, "2. **Doppler ultrasound on", "Routine bedside"], [T, "5. **Coagulation", "Avoid aggressive"], [T, "8. **Early extubation", "Extubation in the"]]);
  t("postop-kidney", [["fluids", "> **2. Urine, graft", "Replace urine"], [X, "4. **Well filled", "Urine below 1.5"], ["graftrx", "> **Pneumocystis** |", "Co-trimoxazole prophylaxis"], ["graftrx", "> **CMV, unless", "CMV prophylaxis"]]);
})();
