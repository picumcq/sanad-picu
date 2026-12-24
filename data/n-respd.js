"use strict";
/* Respiratory drug pages. Doses come from RESP (n-resp.js), so the page and the calculator can never disagree. */
(function () {
  var HL = "Harriet Lane Handbook, 2026: ", UP = "Practical points without a listed source are usual practice.";
  // id, name, rows of RESP shown, dosing, preparation, kidney and liver, cautions, adverse effects, source, options
  function add(id, name, rows, t, src, o) {
    o = o || {}; DRUGS.push({ id: id, name: name, category: "Respiratory", highAlert: !!o.alert, near: !o.any });
    DOSING[id] = { resp: rows }; var b = function (x) { return x.map(function (l) { return /^[|#>-]/.test(l) ? l : "• " + l; }).join("\n"); };
    DRUG_CONTENT[id] = { infusion: b(t[0]), preparation: b(t[1]), renal: b(t[2]), contraindications: b(t[3]), sideEffects: b(t[4]), source: src + "\n" + UP };
    rows.forEach(function (r) { RESP.pages[r] = id; });
  }
  add("ipratropium", "Ipratropium (nebulized)", ["Ipratropium nebulizer"], [
    [">> Child | Nebulized | Inhaler, 17 mcg a puff", "> [0-12] Severe asthma, under 12 years | 250–500 mcg | 4–8 puffs", "> [12-] Severe asthma, from 12 years | 500 mcg | 8 puffs", "- Nebulized: every 20 min for 3 doses, then every 2–4 h if needed. Inhaler: every 20 min for up to 3 h.", "- Not acute: infants 125–250 mcg every 8 h; older children 250–500 mcg every 6–8 h."],
    ["Common vial: 500 mcg in 2.5 mL (0.02%).", "Can share the chamber with salbutamol.", "Use a mouthpiece or a close mask to keep the mist out of the eyes."],
    ["No change for kidney or liver disease."], ["Allergy to ipratropium or atropine.", "Care with narrow-angle glaucoma and urinary retention."], ["Dry mouth, cough, headache.", "One large pupil if mist reaches an eye. Rule out raised ICP first."]], HL + "Table 1.6 and ipratropium entry.");
  add("levalbuterol", "Levalbuterol (nebulized)", ["Levalbuterol nebulizer"], [
    [">> Age | Start | Up to", "> [0-5] To 4 years | 0.31 mg every 4–6 h | 1.25 mg", "> [5-12] 5–11 years | 0.31 mg every 8 h | 0.63 mg", "> [12-] From 12 years | 0.63 mg every 6–8 h | 1.25 mg", "These are not acute doses. An acute attack needs more, more often."],
    ["Ready-made: 0.31, 0.63 or 1.25 mg in 3 mL.", "Concentrate 1.25 mg in 0.5 mL must be diluted."],
    ["No change for kidney or liver disease."], ["Care with fast arrhythmia and low potassium."], ["Fast heart, tremor, headache, nausea.", "Potassium falls, as with salbutamol.", "At 1.25 mg the heart rate rises as much as with salbutamol 2.5 mg."]], HL + "levalbuterol entry.");
  add("terbutaline", "Terbutaline (SC / IV)", ["Terbutaline SC", "Terbutaline IV"], [
    [">> Route | Dose", "> SC | 0.01 mg/kg, max 0.25 mg, every 20 min for 3 doses ;; Then every 2–6 h", "> IV load, over 30 min | 4–10 mcg/kg, max 1 mg", "> IV infusion | Start 0.2–0.4 mcg/kg/min ;; Add 0.1–0.2 every 30 min. Usual range to 5; up to 10 is reported"],
    ["Ampoule 1 mg/mL. SC undiluted.", "For infusion, dilute to your unit's standard strength and use a pump."],
    ["Lower the dose in kidney impairment."], ["Do not run with IV salbutamol: same receptor, added toxicity.", "Care with arrhythmia, cardiomyopathy and low potassium."], ["Fast heart, arrhythmia, tremor, ischemia.", "Low potassium, high glucose, high lactate.", "Too much can tighten the airway. Stop if wheeze worsens after a dose."]], HL + "Table 1.6 and terbutaline entry.", { alert: 1 });
  add("aminophylline", "Aminophylline (IV)", ["Aminophylline IV"], [
    ["Load 6 mg/kg over 20 min. Skip it if the child already takes theophylline.", "---", ">> Age | Infusion", "> [0-0.0767] Newborn | 0.2 mg/kg/h", "> [0.115-0.5] 6 weeks–6 months | 0.5 mg/kg/h", "> [0.5-1] 6–12 months | 0.6–0.7 mg/kg/h", "> [1-9] 1–9 years | 1–1.2 mg/kg/h", "> [9-12.01] 9–12 years | 0.9 mg/kg/h", "> [12.01-] Over 12 years | 0.7 mg/kg/h", "Aim for a theophylline level of 10–20 mg/L in asthma, 6–13 mg/L in newborn apnea."],
    ["25 mg/mL, which is 79% theophylline. Dilute before giving.", "Level 30 min after the load, then 12–24 h into the infusion."],
    ["Lower the dose in liver disease, heart failure, long fever, and in young infants with poor kidneys."], ["Care with seizures and arrhythmia.", "Macrolides and ciprofloxacin raise the level. Phenytoin, phenobarbital and rifampicin lower it."], ["Vomiting, restlessness, headache, fast heart.", "Seizures can come with no earlier warning sign."]], HL + "Table 1.6 and aminophylline entry.", { alert: 1 });
  add("heliox", "Heliox (helium–oxygen)", ["Heliox"], [
    ["70:30 or 80:20 helium to oxygen, by tight non-rebreather mask or ventilator.", "Expect a response within minutes. Stop if there is none."],
    ["Oxygen flowmeters read low with heliox. Use a heliox meter or a correction factor.", "The ventilator must be able to run heliox, or its volumes will be wrong."],
    ["No change."], ["A child who needs more than about 40% oxygen.", "It buys time. It does not treat the cause."], ["Low oxygen, because the mixture limits how much you can give.", "Heat loss in small infants."]], HL + "Table 1.6.");
  add("acetylcysteine-neb", "Acetylcysteine, NAC (nebulized)", ["Acetylcysteine (NAC) nebulizer"], [
    [">> Age | 20% solution | or 10% solution", "> Infant | 1–2 mL, diluted | 2–4 mL", "> Child | 3–5 mL, diluted | 6–10 mL", "> Adolescent | 5–10 mL | 5–10 mL", "Give 3–4 times a day.", "Paracetamol poisoning uses a different dose, by mouth or IV. See the paracetamol pathway."],
    ["20% is 200 mg/mL. In infants and children add the same volume of 0.9% saline or sterile water, to make 10%.", "Salbutamol 10–15 min before. Physiotherapy and suction after.", "It smells of sulfur."],
    ["No kidney change. Clearance is slower in severe liver disease."], ["Asthma or active wheeze: may tighten the airway.", "A child who cannot cough needs suction ready, as loosened mucus can block the airway.", "Without cystic fibrosis, AARC 2015 does not recommend routine use for airway clearance."], ["Bronchospasm, sore mouth, runny nose, nausea and vomiting.", "Drowsiness. Rarely blood in sputum."]], HL + "acetylcysteine entry.\nStrickland SL, Rubin BK, Haas CF, et al. AARC clinical practice guideline: effectiveness of pharmacologic airway clearance therapies in hospitalized patients. Respir Care. 2015;60(7):1071-1077. DOI: 10.4187/respcare.04165. PMID: 26113566.");
  add("dornase", "Dornase alfa (Pulmozyme)", ["Dornase alfa (Pulmozyme)"], [
    ["Cystic fibrosis, from 3 months: 2.5 mg nebulized once a day. Data under 5 years are limited.", "From 5 years some need 2.5 mg twice a day.", "Not per kg. No set dose under 3 months."],
    ["2.5 mL ampoule of 1 mg/mL. Do not dilute or mix with another drug.", "Keep in the fridge, away from light.", "Salbutamol before may help. Physiotherapy is part of the treatment."],
    ["No change for kidney or liver disease."], ["Allergy to dornase alfa or to products made in hamster (CHO) cells.", "Without cystic fibrosis it is off-label, and AARC 2015 advises against it in hospital.", "In the PICU, one trial after heart surgery cut ventilation by about 1 day. Other evidence is weak."], ["Voice change, sore throat, laryngitis. These settle without a dose change.", "Sudden mucus release can block a small tube: suction ready."]], HL + "dornase alfa entry.\nPulmozyme (dornase alfa) prescribing information, Genentech.\nStrickland SL, Rubin BK, Haas CF, et al. AARC clinical practice guideline. Respir Care. 2015;60(7):1071-1077. DOI: 10.4187/respcare.04165. PMID: 26113566.\nden Hollander B, Linssen RSN, Cortjens B, et al. Use of dornase alfa in the paediatric intensive care unit. Eur J Hosp Pharm. 2022;29(3):123-128. DOI: 10.1136/ejhpharm-2020-002507. PMID: 33122405.");
  add("saline-neb", "Hypertonic Saline, Nebulized (3% and 7%)", ["3% saline nebulizer", "7% saline nebulizer"], [
    ["Bronchiolitis, admitted, to 18 months: 4 mL of 3% every 2 h for 3 doses, every 4 h for 5 doses, then every 6 h.", "Cystic fibrosis, from 2 years: 4 mL of 7% once or twice a day. Use 3–5% if 7% is not tolerated."],
    ["Ready-made vials. Salbutamol first.", "First 7% dose under observation."],
    ["No change."], ["Bronchiolitis in the emergency department.", "Major hemoptysis.", "The benefit in bronchiolitis is debated, and the bronchiolitis pathway does not use it routinely."], ["Bronchospasm, cough, sore throat.", "Hemoptysis in cystic fibrosis."]], HL + "sodium chloride, inhaled preparations.");
  add("glycopyrrolate", "Glycopyrrolate (secretions)", ["Glycopyrrolate IV or IM"], [
    ["IV or IM: 4–10 mcg/kg 3–4 times a day. Max 0.2 mg a dose, 0.8 mg a day.", "By mouth: 40–100 mcg/kg 3–4 times a day.", "Long-term drooling, 3–16 years: start 20 mcg/kg 3 times a day and step up every 5–7 days."],
    ["Injection 0.2 mg/mL. Oral liquid 1 mg in 5 mL.", "By mouth, give 1 h before or 2 h after food."],
    ["Care in kidney and liver disease: it lasts longer."], ["Thick sputum or a small tube: it dries plugs.", "Glaucoma, ileus, urinary retention, ulcerative colitis."], ["Fast heart, dry mouth, constipation, urine retention.", "Less sweating, so fever can climb."]], HL + "glycopyrrolate entry.");
  add("epinephrine-neb", "Nebulized Epinephrine (croup, stridor)", ["Epinephrine nebulizer, 1 mg/mL", "Racemic epinephrine 2.25%"], [
    [">> Solution | Dose", "> 1 mg/mL | 0.5 mL/kg, max 5 mL ;; Harriet Lane stops at 2.5 mL up to 4 years", "> [0-4] Racemic 2.25%, under 4 years | 0.05–0.1 mL/kg, max 0.5 mL", "> [4-] Racemic 2.25%, from 4 years | 0.5 mL", "Give a steroid too: this only buys about 2 h."],
    ["1 mg/mL: add 3 mL of 0.9% saline.", "Racemic: make up to 3 mL with 0.9% saline, over 15 min."],
    ["No change."], ["Care with outflow tract obstruction and fast arrhythmia.", "Do not let repeat doses delay the airway in a tiring child."], ["Fast heart, pallor, headache, nausea.", "Stridor can return as it wears off. Watch for 2–4 h."]], HL + "croup section, epinephrine and racemic epinephrine entries.\nManual of Pediatric Cardiac Care, 2nd ed.: 5 mL maximum.");
  add("dexamethasone", "Dexamethasone (airway and asthma)", ["Dexamethasone, croup or asthma", "Dexamethasone, around extubation"], [
    [">> Use | Dose", "> Croup | 0.6 mg/kg once, max 16 mg", "> Asthma | 0.6 mg/kg once a day for 1–2 days, max 16 mg", "> Around extubation | 0.5 mg/kg every 6 h, up to 6 doses, max 10 mg ;; Start 6–12 h before", "Meningitis and brain swelling use other doses. See those pathways."],
    ["Injection 4 or 10 mg/mL. The injection can be given by mouth.", "Give IV over a few minutes: a fast push causes perineal burning."],
    ["No change for kidney or liver disease."], ["Untreated serious infection. Weigh it in shock or sepsis.", "Care with diabetes."], ["High glucose, high BP, agitation.", "Beyond 2 days in asthma, metabolic effects rise."]], HL + "Table 1.6 and dexamethasone entry.");
  add("budesonide", "Budesonide (nebulized)", ["Budesonide nebulizer, croup"], [
    ["Croup: 2 mg once, when dexamethasone cannot be given.", "Asthma control, 1–8 years: 0.5 mg a day in 1–2 doses, max 1 mg a day. Not for an acute attack."],
    ["Vials 0.25, 0.5 and 1 mg in 2 mL. Shake first.", "Jet nebulizer, not ultrasonic. Rinse the mouth and wipe the face after."],
    ["No kidney change. Levels rise in severe liver disease."], ["Azoles, erythromycin and protease inhibitors raise the level."], ["Oral thrush, hoarse voice, cough.", "Adrenal suppression with long, high doses."]], HL + "croup section and budesonide entry.");
  add("methylprednisolone", "Methylprednisolone (IV, asthma)", ["Methylprednisolone IV"], [
    ["Load 2 mg/kg IV, max 80 mg.", "Then 2 mg/kg/day in doses every 6–12 h. Max 60 mg/day under 12 years, 80 mg/day from 12.", "Change to oral prednisolone once the gut works.", "Pulse doses for immune disease are different."],
    ["Sodium succinate form only for IV. The acetate form is never IV."],
    ["No fixed change for kidney or liver disease."], ["Untreated serious infection.", "With muscle relaxants it adds to ICU weakness."], ["High glucose, high BP, low potassium, mood change.", "Weakness and infection with longer use."]], HL + "Table 1.6 and methylprednisolone entry.");
  add("prednisolone", "Prednisolone (oral, asthma)", ["Prednisolone PO"], [
    ["2 mg/kg/day for 5–7 days, max 60 mg/day.", "Taper if the course is 7 days or more, or if the child relapsed recently."],
    ["Liquids come in several strengths. Check the bottle.", "Give with food, in the morning if once a day."],
    ["No fixed change for kidney or liver disease."], ["Untreated serious infection.", "Vomits the dose twice: use dexamethasone or an IV steroid."], ["High glucose, mood change, stomach upset, high BP."]], HL + "Table 1.6 and prednisolone entry.");
  add("tobramycin-neb", "Tobramycin (nebulized)", ["Tobramycin nebulizer"], [
    ["Cystic fibrosis, from 6 years: 300 mg every 12 h, 28 days on and 28 off.", "First Pseudomonas growth: 300 mg every 12 h for 28 days, then repeat cultures.", "Powder inhaler and the 170 mg eFlow product have their own doses."],
    ["Ready-made vial. Do not mix.", "Order: bronchodilator, physiotherapy, other inhaled drugs, then tobramycin last."],
    ["Care with existing kidney disease. Little is absorbed, but check a level if the kidneys are poor."], ["Allergy to an aminoglycoside.", "Not with other drugs toxic to kidney, nerve or ear.", "Care with hearing loss and muscle disease."], ["Voice change, cough, bronchospasm, sore throat.", "Tinnitus. Hearing loss is reported."]], HL + "tobramycin entry, inhalation.");
  add("aztreonam-neb", "Aztreonam (nebulized)", ["Aztreonam nebulizer"], [
    ["Cystic fibrosis, from 7 years: 75 mg 3 times a day, at least 4 h apart, 28 days on and 28 off.", "Data from 3 months to under 7 years are limited."],
    ["Altera nebulizer only. Mix with its own diluent just before use.", "Order: bronchodilator, physiotherapy, other inhaled drugs, then aztreonam last.", "Fridge, or up to 28 days at room temperature. Away from light."],
    ["No change for the inhaled form."], ["Allergy to aztreonam. Cross-reaction with other beta-lactams is low."], ["Cough, blocked nose, wheeze, sore throat, fever.", "Bronchospasm."]], HL + "aztreonam entry, inhalation.");
  add("nitric-oxide", "Inhaled Nitric Oxide", ["Inhaled nitric oxide"], [
    ["Start at 20 ppm. Not per kg. Max 40 ppm, though more than 20 rarely helps.", "Wean in steps to 5 ppm, then 1 ppm at a time.", "A dose of sildenafil can ease the last step."],
    ["Needs its own delivery system with NO, NO₂ and oxygen alarms.", "Hand ventilation must also carry nitric oxide. Keep a spare cylinder at the bed."],
    ["No change."], ["Newborns whose body flow depends on right-to-left flow through the duct.", "Methemoglobin reductase deficiency.", "Left heart failure: lungs may flood."], ["Methemoglobin: check at 4 h, then daily.", "NO₂ injures the lung: keep below 2 ppm.", "Sudden stop: rebound pulmonary hypertension."]], "Manual of Pediatric Cardiac Care, 2nd ed.: dose and maximum.\n" + HL + "pulmonary hypertension section (weaning, rebound, methemoglobin).\nINOmax (nitric oxide) prescribing information: contraindications.", { any: 1 });
  add("sildenafil", "Sildenafil (pulmonary hypertension)", ["Sildenafil PO"], [
    [">> Age | PO, each dose", "> [0-1] Under 1 year | Start 0.3–0.5 mg/kg, 4 times a day ;; Then 0.5–1 mg/kg. **Never above 1 mg/kg**", "> [1-] From 1 year | Start 0.3–0.5 mg/kg, 3 times a day ;; Then 0.5–1 mg/kg, or by weight below", "---", ">> Weight, 1–17 years | Dose, 3 times a day", "> [8-20.01kg] 8–20 kg | 10 mg", "> [20.01-45.01kg] Over 20–45 kg | 20 mg", "> [45.01-kg] Over 45 kg | 20 mg, up to 40 mg", "Newborn: specialist decision. Higher doses are reported, but above 1 mg/kg a dose more infants died.", "IV, with the PH team: 2–4 mg/kg/day as an infusion, usually no bolus.", "To help stop nitric oxide: a single dose of about 0.4 mg/kg (0.3 mg/kg in newborns)."],
    ["Oral liquid 2.5 or 10 mg/mL. Injection 0.8 mg/mL."],
    ["Clearance falls in severe kidney or liver disease. Start low."], ["Nitrates: never together.", "Sepsis, low BP, sickle cell disease.", "Azoles, erythromycin and clarithromycin raise the level. Bosentan and rifampicin lower it."], ["Low BP, flushing, headache, vomiting, diarrhea.", "Long-term high doses raised mortality at 1–17 years.", "Vision and hearing changes. Care in preterm eye disease."]], HL + "sildenafil entry.\nHansmann G et al. EPPVDN 2026 consensus on pulmonary hypertension in children. J Heart Lung Transplant. 2026. PMID: 43018529 (Table 3: start, maintenance, IV).", { any: 1 });
  add("caffeine", "Caffeine Citrate (preterm apnea)", ["Caffeine citrate, preterm apnea"], [
    ["Load 20 mg/kg once. Harriet Lane allows 20–25 mg/kg.", "From 24 h later: 5–10 mg/kg once a day.", "Doses are caffeine citrate. 20 mg of citrate is 10 mg of caffeine base."],
    ["20 mg/mL, IV or by mouth.", "Load over 30 min, daily dose over 10 min."],
    ["Care in kidney and liver disease: follow levels.", "Trough 5–25 mg/L. Toxic above 50 mg/L."], ["Symptomatic arrhythmia.", "Never caffeine benzoate in newborns: it is linked to kernicterus."], ["Fast heart, jitteriness, poor feeding, reflux.", "Hold the dose if the heart rate stays above 180."]], HL + "caffeine citrate entry.", { any: 1 });
  RESP.pages["Salbutamol nebulizer"] = RESP.pages["Salbutamol, continuous"] = RESP.pages["Salbutamol inhaler with spacer"] = "salbutamol"; RESP.pages["Magnesium sulfate IV"] = "magnesium";
})();

/* ---------- Pleural fluid and intrapleural fibrinolytics (pneumonia-empyema) ---------- */
(function () {
  Object.assign(LIMITS, {
    tpaPl: ["Alteplase into the pleura", "4 mg in 40 mL 0.9% saline, clamp 1 h, once a day for 3 days", "4 mg a dose", "St Peter 2009 and IDSA/PIDS 2011, Table 9. Same dose at every weight"],
    tpaPlW: ["Alteplase into the pleura, by weight", "0.1 mg/kg in 10–30 mL 0.9% saline, clamp 45–60 min, every 8 h for 9 doses", "3 mg", "IDSA/PIDS 2011, Table 9 (Hawkins 2004). An alternative, not an addition"]
  });
  PATH_LIMITS["pneumonia-empyema"] += " tpaPl tpaPlW";
  var c = PATHWAY_CONTENT["pneumonia-empyema"];
  c.extra = [
    ["lytic", "Fibrinolytics", `Given through the chest drain for a loculated effusion or empyema. Choose **one** regimen:
>> Agent | Regimen
> **Alteplase (tPA)**, fixed dose | **4 mg** in 40 mL 0.9% saline ;; Clamp 1 h ;; Every 24 h, 3 doses
> **Alteplase (tPA)**, by weight | **0.1 mg/kg (max 3 mg)** in 10–30 mL 0.9% saline ;; Clamp 45–60 min ;; Every 8 h, 9 doses
> **Urokinase** | Under 1 year: **10,000 units** in 10 mL 0.9% saline ;; 1 year and over: **40,000 units** in 40 mL ;; Clamp 4 h ;; Every 12 h, 6 doses
The large alteplase trial enrolled children from 6 months. Below that, agree the dose with surgery or pulmonology.
1. Drain in place and open, position seen on imaging. Give analgesia first: it can hurt.
2. Instill through the drain, clamp for the time above, and let the child move.
3. Stay close. Open the clamp at once for distress, falling SpO₂ or severe pain.
4. Unclamp to suction, −20 cmH₂O for alteplase and −10 to −20 cmH₂O for urokinase. Record output and color.
5. Repeat the ultrasound at the end of the course. Moderate or large effusion with ongoing respiratory compromise after 2–3 days: VATS. About 1 child in 6 needs it.
---
>> Do not give with | Examples
> Air leak | Bronchopleural fistula, drain still bubbling
> Clamping not tolerated | Unstable, or worse each time the drain is closed
> Bleeding or high risk of it | Recent surgery or stroke, uncorrected coagulopathy
**DNase (dornase alfa):** 5 mg after each alteplase dose gave no benefit in a trial of 97 children. Not routine.`],
    ["fluid", "Pleural fluid", `Take blood protein, LDH and glucose at the same time. Collect the pH sample without air, in a heparinized syringe.
---
>> Test | Normal | Transudate | Exudate
> Protein g/dL | 1–2 | <3 | ≥3
> LDH IU/L | Under half of blood | <200 | ≥200
> Glucose mg/dL | Same as blood | ≥60 | <60
> pH | 7.60–7.64 | ≥7.2 | <7.2
> White cells ×10³/µL | 1.7 | <10 | >50
Glucose 60 mg/dL is 3.3 mmol/L. An exudate need not meet every line.
Normal volume is a few mL: 0.26 mL for each kg, with 75% macrophages and 23% lymphocytes (healthy adults).
**Light's criteria:** exudate if **any one** is met. None met: transudate.
>> Test | Exudate
> Protein, fluid ÷ serum | Above **0.5**
> LDH, fluid ÷ serum | Above **0.6**
> Fluid LDH | Above **2/3** of the lab's upper limit for serum
• Built in adults and not validated in children.
• After diuretics or in heart failure a transudate can look like an exudate. Serum albumin minus fluid albumin above **1.2 g/dL (12 g/L)** favors a transudate.`],
    ["read", "Read the result", `>> Finding | Think of
> Pus, or organisms on Gram stain | **Empyema.** Drain it
> pH below 7.2, glucose below 2.2 mmol/L (40 mg/dL) or LDH above 1,000 IU/L | **Complicated** parapneumonic effusion
> Exudate, pH 7.2 or more, normal glucose, no organisms | **Simple** parapneumonic effusion. Size and the child decide on a drain
> Transudate | Heart failure, nephrotic syndrome, low albumin, liver disease
> Mostly neutrophils | Bacterial infection
> Mostly lymphocytes | TB, lymphoma, chylothorax ;; Send cytology, TB culture and PCR
> ADA above 40 U/L | TB possible: sensitivity 89%, specificity only 58% in children. Empyema raises it too
> Triglycerides above 110 mg/dL (1.24 mmol/L) | **Chylothorax.** Below 50 mg/dL makes it unlikely
> Hematocrit above half of the blood value | **Hemothorax**
> High amylase | Pancreatitis or esophageal rupture
• A sterile culture is common after antibiotics. Send pneumococcal PCR or antigen.
• Numbers never outrank the child: a large effusion with distress needs a drain whatever the chemistry.`]
  ];
  c.sources += `
Livingston MH, Mahant S, Connolly B, et al. Intrapleural tissue plasminogen activator and dornase alfa vs tissue plasminogen activator alone in children with pleural empyema. JAMA Pediatr. 2020;174(4):332-340. DOI: 10.1001/jamapediatrics.2019.5863. PMID: 32011642.
St Peter SD, Tsao K, Spilde TL, et al. Thoracoscopic decortication vs tube thoracostomy with fibrinolysis for empyema in children. J Pediatr Surg. 2009;44(1):106-111. DOI: 10.1016/j.jpedsurg.2008.10.018. PMID: 19159726.
Sonnappa S, Cohen G, Owens CM, et al. Comparison of urokinase and video-assisted thoracoscopic surgery for treatment of childhood empyema. Am J Respir Crit Care Med. 2006;174(2):221-227. DOI: 10.1164/rccm.200601-027OC. PMID: 16675783 (abstract read).
Light RW, Macgregor MI, Luchsinger PC, Ball WC Jr. Pleural effusions: the diagnostic separation of transudates and exudates. Ann Intern Med. 1972;77(4):507-513. DOI: 10.7326/0003-4819-77-4-507. PMID: 4642731 (criteria read in StatPearls, Pleural Effusion, NBK448189).
Harriet Lane Handbook, 24th ed. (2026), eTable 29.1: transudate and exudate values.
Noppen M. Normal volume and cellular contents of pleural fluid. Paediatr Respir Rev. 2004;5 Suppl A:S201-S203. DOI: 10.1016/s1526-0542(04)90038-3. PMID: 14980271 (abstract read).
Normal pH, protein and LDH: reference ranges printed in Cureus. 2022. DOI: 10.7759/cureus.26618. PMID: 35949758.
Segura RM. Useful clinical biological markers in diagnosis of pleural effusions in children. Paediatr Respir Rev. 2004;5 Suppl A:S205-S212. DOI: 10.1016/s1526-0542(04)90039-5. PMID: 14980272 (abstract read).
McGraw MD, Robison K, Kupfer O, et al. The use of Light's criteria in hospitalized children with a pleural effusion of unknown etiology. Pediatr Pulmonol. 2018;53(8):1101-1106. DOI: 10.1002/ppul.24065. PMID: 29806196 (abstract read).
Na F, Wang Y, Yang H, et al. Performance of adenosine deaminase in detecting paediatric pleural tuberculosis. Ann Med. 2022;54(1):3129-3135. DOI: 10.1080/07853890.2022.2140452. PMID: 36345981 (abstract read).
Pediatric Critical Care, 6th ed. (Fuhrman and Zimmerman), 2022: triglycerides and amylase.
Pediatric Critical Care: Text and Study Guide, 2nd ed., 2021: when not to give fibrinolytics.
Bedside steps and bleeding cautions without a listed source are usual practice.`;

  addCalc({ id: "pleural", group: "respiratory", name: "Pleural Fluid (Light's Criteria)", blurb: "Transudate or exudate, and whether it looks complicated.",
    fields: [field("fp", "Fluid protein (g/dL)"), field("sp", "Serum protein (g/dL)"), field("fl", "Fluid LDH (IU/L)"), field("sl", "Serum LDH (IU/L)"), field("ul", "Lab upper limit for serum LDH (IU/L)"), field("ph", "Fluid pH, if measured"), field("gl", "Fluid glucose (mmol/L), if measured")],
    compute: function (v) {
      var L = [], met = 0, n = 0, bad = [];
      function test(ok, yes, no) { n++; if (ok) met++; L.push((ok ? "Met: " : "Not met: ") + (ok ? yes : no)); }
      if (v.fp > 0 && v.sp > 0) { var a = v.fp / v.sp; test(a > 0.5, "protein ratio " + a.toFixed(2) + ", above 0.5.", "protein ratio " + a.toFixed(2) + ", limit 0.5."); }
      if (v.fl > 0 && v.sl > 0) { var b = v.fl / v.sl; test(b > 0.6, "LDH ratio " + b.toFixed(2) + ", above 0.6.", "LDH ratio " + b.toFixed(2) + ", limit 0.6."); }
      if (v.fl > 0 && v.ul > 0) { var t = v.ul * 2 / 3; test(v.fl > t, "fluid LDH above " + r1(t, 0) + ", 2/3 of the upper limit.", "fluid LDH is not above " + r1(t, 0) + ", 2/3 of the upper limit."); }
      if (!n) return null;
      if (v.ph > 0 && v.ph < 7.2) bad.push("pH below 7.2"); if (v.gl != null && v.gl >= 0 && v.gl < 2.2) bad.push("glucose below 2.2 mmol/L"); if (v.fl > 1000) bad.push("LDH above 1,000 IU/L");
      var h = met ? "Exudate" : n === 3 ? "Transudate" : "Not enough values to call it a transudate";
      if (bad.length) L.push("Suggests a complicated effusion or empyema: " + bad.join(", ") + ".");
      if (h === "Transudate") L.push("Think of heart failure, nephrotic syndrome, low albumin or liver disease.");
      if (met) L.push("After diuretics, a serum albumin more than 1.2 g/dL above the fluid albumin favors a transudate.");
      L.push("Pus or organisms on Gram stain is empyema whatever these numbers show.");
      return { headline: ["Light's criteria", h], lines: L };
    },
    formula: "Exudate if any one is met:\n>> Test | Limit\n> Protein, fluid ÷ serum | Above 0.5\n> LDH, fluid ÷ serum | Above 0.6\n> Fluid LDH | Above 2/3 of the upper limit for serum\nBuilt in adults and not validated in children.",
    source: "Light RW, et al. Ann Intern Med. 1972. DOI: 10.7326/0003-4819-77-4-507. PMID: 4642731.\nMcGraw MD, et al. Pediatr Pulmonol. 2018. DOI: 10.1002/ppul.24065. PMID: 29806196.\nHarriet Lane Handbook, 24th ed. (2026), eTable 29.1." });
})();
