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
    [">> Child | Nebulized | Inhaler, 17 mcg a puff", "> [0-12] Severe asthma, under 12 years | 250–500 mcg | 4–8 puffs", "> [12-] Severe asthma, from 12 years | 500 mcg | 8 puffs", "- Nebulized: every 20 min for 3 doses, then every 2–4 h if needed. Inhaler: every 20 min for up to 3 h.", "- Maintenance: infants 125–250 mcg every 8 h; older children 250–500 mcg every 6–8 h."],
    ["Common vial: 500 mcg in 2.5 mL (0.02%).", "Compatible with salbutamol in the same nebulizer.", "Use a mouthpiece or a tight-fitting mask to avoid ocular exposure."],
    ["No adjustment in renal or hepatic impairment."], ["Allergy to ipratropium or atropine.", "Caution with narrow-angle glaucoma and urinary retention."], ["Dry mouth, cough, headache.", "Unilateral mydriasis after ocular exposure. Exclude raised ICP first."]], HL + "Table 1.6 and ipratropium entry.");
  add("levalbuterol", "Levalbuterol (nebulized)", ["Levalbuterol nebulizer"], [
    [">> Age | Start | Up to", "> [0-5] To 4 years | 0.31 mg every 4–6 h | 1.25 mg", "> [5-12] 5–11 years | 0.31 mg every 8 h | 0.63 mg", "> [12-] From 12 years | 0.63 mg every 6–8 h | 1.25 mg", "Maintenance doses. Acute exacerbations require higher and more frequent dosing."],
    ["Ready-made: 0.31, 0.63 or 1.25 mg in 3 mL.", "Concentrate 1.25 mg in 0.5 mL must be diluted."],
    ["No adjustment in renal or hepatic impairment."], ["Caution with tachyarrhythmia and hypokalemia."], ["Tachycardia, tremor, headache, nausea.", "Hypokalemia, as with salbutamol.", "At 1.25 mg the increase in heart rate is similar to salbutamol 2.5 mg."]], HL + "levalbuterol entry.");
  add("terbutaline", "Terbutaline (SC / IV)", ["Terbutaline SC", "Terbutaline IV"], [
    [">> Route | Dose", "> SC | 0.01 mg/kg, max 0.25 mg, every 20 min for 3 doses ;; Then every 2–6 h", "> IV load, over 30 min | 4–10 mcg/kg, max 1 mg", "> IV infusion | Start 0.2–0.4 mcg/kg/min ;; Add 0.1–0.2 every 30 min. Usual range to 5; up to 10 is reported"],
    ["Ampoule 1 mg/mL. SC undiluted.", "For infusion, dilute to your unit's standard strength and use a pump."],
    ["Lower the dose in kidney impairment."], ["Do not combine with IV salbutamol: same receptor, additive toxicity.", "Caution with arrhythmia, cardiomyopathy and hypokalemia."], ["Tachycardia, arrhythmia, tremor, ischemia.", "Hypokalemia, hyperglycemia, hyperlactatemia.", "Paradoxical bronchospasm. Stop if wheeze worsens after a dose."]], HL + "Table 1.6 and terbutaline entry.", { alert: 1 });
  add("aminophylline", "Aminophylline (IV)", ["Aminophylline IV"], [
    ["Load 6 mg/kg over 20 min. Omit if already receiving theophylline.", "---", ">> Age | Infusion", "> [0-0.0767] Newborn | 0.2 mg/kg/h", "> [0.115-0.5] 6 weeks–6 months | 0.5 mg/kg/h", "> [0.5-1] 6–12 months | 0.6–0.7 mg/kg/h", "> [1-9] 1–9 years | 1–1.2 mg/kg/h", "> [9-12.01] 9–12 years | 0.9 mg/kg/h", "> [12.01-] Over 12 years | 0.7 mg/kg/h", "Aim for a theophylline level of 10–20 mg/L in asthma, 6–13 mg/L in newborn apnea."],
    ["25 mg/mL, which is 79% theophylline. Dilute before giving.", "Level 30 min after the load, then 12–24 h into the infusion."],
    ["Lower the dose in liver disease, heart failure, prolonged fever, and in young infants with renal impairment."], ["Caution with seizures and arrhythmia.", "Macrolides and ciprofloxacin raise the level. Phenytoin, phenobarbital and rifampicin lower it."], ["Vomiting, restlessness, headache, tachycardia.", "Seizures can occur without preceding signs of toxicity."]], HL + "Table 1.6 and aminophylline entry.", { alert: 1 });
  add("heliox", "Heliox (helium–oxygen)", ["Heliox"], [
    ["70:30 or 80:20 helium to oxygen, by tight-fitting non-rebreather mask or ventilator.", "Expect a response within minutes. Stop if there is none."],
    ["Oxygen flowmeters underestimate heliox flow. Use a heliox meter or a correction factor.", "Requires a heliox-compatible ventilator; otherwise measured volumes are inaccurate."],
    ["No change."], ["A child who needs more than about 40% oxygen.", "Temporizing measure only; it does not treat the cause."], ["Hypoxemia, because the mixture limits the deliverable FiO₂.", "Hypothermia in small infants."]], HL + "Table 1.6.");
  add("acetylcysteine-neb", "Acetylcysteine, NAC (nebulized)", ["Acetylcysteine (NAC) nebulizer"], [
    [">> Age | 20% solution | or 10% solution", "> Infant | 1–2 mL, diluted | 2–4 mL", "> Child | 3–5 mL, diluted | 6–10 mL", "> Adolescent | 5–10 mL | 5–10 mL", "Give 3–4 times daily.", "Paracetamol poisoning uses a different dose, orally or IV. See the paracetamol pathway."],
    ["20% is 200 mg/mL. In infants and children add the same volume of 0.9% saline or sterile water, to make 10%.", "Salbutamol 10–15 min before. Physiotherapy and suction after.", "Sulfur odor."],
    ["No renal adjustment. Reduced clearance in severe hepatic impairment."], ["Asthma or active wheeze: risk of bronchospasm.", "Impaired cough: have suction available, as mobilized secretions can obstruct the airway.", "Without cystic fibrosis, AARC 2015 does not recommend routine use for airway clearance."], ["Bronchospasm, stomatitis, rhinorrhea, nausea and vomiting.", "Drowsiness. Rarely hemoptysis."]], HL + "acetylcysteine entry.\nStrickland SL, Rubin BK, Haas CF, et al. AARC clinical practice guideline: effectiveness of pharmacologic airway clearance therapies in hospitalized patients. Respir Care. 2015;60(7):1071-1077. DOI: 10.4187/respcare.04165. PMID: 26113566.");
  add("dornase", "Dornase alfa (Pulmozyme)", ["Dornase alfa (Pulmozyme)"], [
    ["Cystic fibrosis, from 3 months: 2.5 mg nebulized once daily. Data under 5 years are limited.", "From 5 years some patients require 2.5 mg twice daily.", "Not per kg. No set dose under 3 months."],
    ["2.5 mL ampoule of 1 mg/mL. Do not dilute or mix with another drug.", "Refrigerate and protect from light.", "Salbutamol before may help. Physiotherapy is part of the treatment."],
    ["No adjustment in renal or hepatic impairment."], ["Allergy to dornase alfa or to products made in hamster (CHO) cells.", "Without cystic fibrosis it is off-label, and AARC 2015 advises against it in hospital.", "Limited evidence in the PICU."], ["Voice change, sore throat, laryngitis. These resolve without dose adjustment.", "Rapid mucus mobilization can obstruct a small endotracheal tube: have suction available."]], HL + "dornase alfa entry.\nPulmozyme (dornase alfa) prescribing information, Genentech.\nStrickland SL, Rubin BK, Haas CF, et al. AARC clinical practice guideline. Respir Care. 2015;60(7):1071-1077. DOI: 10.4187/respcare.04165. PMID: 26113566.\nden Hollander B, Linssen RSN, Cortjens B, et al. Use of dornase alfa in the paediatric intensive care unit. Eur J Hosp Pharm. 2022;29(3):123-128. DOI: 10.1136/ejhpharm-2020-002507. PMID: 33122405.");
  add("saline-neb", "Hypertonic Saline, Nebulized (3% and 7%)", ["3% saline nebulizer", "7% saline nebulizer"], [
    ["Bronchiolitis, inpatients to 18 months: 4 mL of 3% every 2 h for 3 doses, every 4 h for 5 doses, then every 6 h.", "Cystic fibrosis, from 2 years: 4 mL of 7% once or twice daily. Use 3–5% if 7% is not tolerated."],
    ["Ready-made vials. Salbutamol first.", "First 7% dose under observation."],
    ["No change."], ["Bronchiolitis in the emergency department.", "Major hemoptysis.", "The benefit in bronchiolitis is uncertain, and the bronchiolitis pathway does not use it routinely."], ["Bronchospasm, cough, sore throat.", "Hemoptysis in cystic fibrosis."]], HL + "sodium chloride, inhaled preparations.");
  add("glycopyrrolate", "Glycopyrrolate (secretions)", ["Glycopyrrolate IV or IM"], [
    ["IV or IM: 4–10 mcg/kg 3–4 times daily. Max 0.2 mg a dose, 0.8 mg a day.", "Orally: 40–100 mcg/kg 3–4 times daily.", "Long-term drooling, 3–16 years: start 20 mcg/kg 3 times daily and increase every 5–7 days."],
    ["Injection 0.2 mg/mL. Oral liquid 1 mg in 5 mL.", "Orally, give 1 h before or 2 h after food."],
    ["Caution in renal and hepatic impairment: prolonged effect."], ["Thick secretions or a small endotracheal tube: risk of mucus plugging.", "Glaucoma, ileus, urinary retention, ulcerative colitis."], ["Tachycardia, dry mouth, constipation, urine retention.", "Reduced sweating with risk of hyperthermia."]], HL + "glycopyrrolate entry.");
  add("epinephrine-neb", "Nebulized Epinephrine (croup, stridor)", ["Epinephrine nebulizer, 1 mg/mL", "Racemic epinephrine 2.25%"], [
    [">> Solution | Dose", "> 1 mg/mL | 0.5 mL/kg, max 5 mL ;; Harriet Lane maximum 2.5 mL up to 4 years", "> [0-4] Racemic 2.25%, under 4 years | 0.05–0.1 mL/kg, max 0.5 mL", "> [4-] Racemic 2.25%, from 4 years | 0.5 mL", "Give a corticosteroid as well: the effect lasts only about 2 h."],
    ["1 mg/mL: add 3 mL of 0.9% saline.", "Racemic: make up to 3 mL with 0.9% saline, over 15 min."],
    ["No change."], ["Caution with outflow tract obstruction and fast arrhythmia.", "Repeat doses must not delay intubation in respiratory fatigue."], ["Tachycardia, pallor, headache, nausea.", "Stridor can recur as the effect wears off. Monitor for 2–4 h."]], HL + "croup section, epinephrine and racemic epinephrine entries.\nManual of Pediatric Cardiac Care, 2nd ed.: 5 mL maximum.");
  add("dexamethasone", "Dexamethasone (airway and asthma)", ["Dexamethasone, croup or asthma", "Dexamethasone, around extubation"], [
    [">> Use | Dose", "> Croup | 0.6 mg/kg once, max 16 mg", "> Asthma | 0.6 mg/kg once daily for 1–2 days, max 16 mg", "> Around extubation | 0.5 mg/kg every 6 h, up to 6 doses, max 10 mg ;; Start 6–12 h before", "Meningitis and cerebral edema use other doses. See those pathways."],
    ["Injection 4 or 10 mg/mL. The injection can be given orally.", "Give IV over a few minutes: rapid injection causes perineal burning."],
    ["No adjustment in renal or hepatic impairment."], ["Untreated serious infection. Assess risk and benefit in shock or sepsis.", "Caution with diabetes."], ["Hyperglycemia, hypertension, agitation.", "Beyond 2 days in asthma, metabolic effects rise."]], HL + "Table 1.6 and dexamethasone entry.");
  add("budesonide", "Budesonide (nebulized)", ["Budesonide nebulizer, croup"], [
    ["Croup: 2 mg once, when dexamethasone cannot be given.", "Asthma control, 1–8 years: 0.5 mg a day in 1–2 doses, max 1 mg a day. Not for an acute attack."],
    ["Vials 0.25, 0.5 and 1 mg in 2 mL. Shake first.", "Jet nebulizer, not ultrasonic. Rinse the mouth and wipe the face afterward."],
    ["No renal adjustment. Increased levels in severe hepatic impairment."], ["Azoles, erythromycin and protease inhibitors raise the level."], ["Oral thrush, hoarseness, cough.", "Adrenal suppression with long, high doses."]], HL + "croup section and budesonide entry.");
  add("methylprednisolone", "Methylprednisolone (IV, asthma)", ["Methylprednisolone IV"], [
    ["Load 2 mg/kg IV, max 80 mg.", "Then 2 mg/kg/day in doses every 6–12 h. Max 60 mg/day under 12 years, 80 mg/day from 12.", "Change to oral prednisolone once enteral absorption is established.", "Pulse dosing for immune-mediated disease differs."],
    ["Sodium succinate form only for IV. The acetate form is never IV."],
    ["No fixed adjustment in renal or hepatic impairment."], ["Untreated serious infection.", "With neuromuscular blockers, increased risk of ICU-acquired weakness."], ["Hyperglycemia, hypertension, hypokalemia, mood change.", "Myopathy and infection with prolonged use."]], HL + "Table 1.6 and methylprednisolone entry.");
  add("prednisolone", "Prednisolone (oral, asthma)", ["Prednisolone PO"], [
    ["2 mg/kg/day for 5–7 days, max 60 mg/day.", "Taper if the course is 7 days or more, or after a recent relapse."],
    ["Liquids come in several strengths. Verify the concentration.", "Give with food, in the morning if once daily."],
    ["No fixed adjustment in renal or hepatic impairment."], ["Untreated serious infection.", "Repeated vomiting of the dose: use dexamethasone or an IV steroid."], ["Hyperglycemia, mood change, gastrointestinal upset, hypertension."]], HL + "Table 1.6 and prednisolone entry.");
  add("tobramycin-neb", "Tobramycin (nebulized)", ["Tobramycin nebulizer"], [
    ["Cystic fibrosis, from 6 years: 300 mg every 12 h, 28 days on and 28 off.", "First Pseudomonas growth: 300 mg every 12 h for 28 days, then repeat cultures.", "Powder inhaler and the 170 mg eFlow product have their own doses."],
    ["Ready-made vial. Do not mix.", "Order: bronchodilator, physiotherapy, other inhaled drugs, then tobramycin last."],
    ["Caution with existing kidney disease. Minimal systemic absorption, but check a level in renal impairment."], ["Allergy to an aminoglycoside.", "Avoid with other nephrotoxic, neurotoxic or ototoxic drugs.", "Caution with hearing loss and neuromuscular disease."], ["Voice change, cough, bronchospasm, sore throat.", "Tinnitus. Hearing loss is reported."]], HL + "tobramycin entry, inhalation.");
  add("aztreonam-neb", "Aztreonam (nebulized)", ["Aztreonam nebulizer"], [
    ["Cystic fibrosis, from 7 years: 75 mg 3 times daily, at least 4 h apart, 28 days on and 28 off.", "Data from 3 months to under 7 years are limited."],
    ["Altera nebulizer only. Mix with its own diluent just before use.", "Order: bronchodilator, physiotherapy, other inhaled drugs, then aztreonam last.", "Refrigerate, or up to 28 days at room temperature. Protect from light."],
    ["No change for the inhaled form."], ["Allergy to aztreonam. Cross-reaction with other beta-lactams is low."], ["Cough, nasal congestion, wheeze, sore throat, fever.", "Bronchospasm."]], HL + "aztreonam entry, inhalation.");
  add("nitric-oxide", "Inhaled Nitric Oxide", ["Inhaled nitric oxide"], [
    ["Start at 20 ppm. Not per kg. Max 40 ppm, though more than 20 ppm rarely adds benefit.", "Wean in steps to 5 ppm, then 1 ppm at a time.", "A dose of sildenafil can facilitate final weaning."],
    ["Needs its own delivery system with NO, NO₂ and oxygen alarms.", "Hand ventilation must also carry nitric oxide. Keep a spare cylinder at the bedside."],
    ["No change."], ["Neonates with systemic blood flow dependent on right-to-left ductal shunting.", "Methemoglobin reductase deficiency.", "Left heart failure: risk of pulmonary edema."], ["Methemoglobin: check at 4 h, then daily.", "NO₂ causes lung injury: keep below 2 ppm.", "Abrupt withdrawal: rebound pulmonary hypertension."]], "Manual of Pediatric Cardiac Care, 2nd ed.: dose and maximum.\n" + HL + "pulmonary hypertension section (weaning, rebound, methemoglobin).\nINOmax (nitric oxide) prescribing information: contraindications.", { any: 1 });
  add("sildenafil", "Sildenafil (pulmonary hypertension)", ["Sildenafil PO"], [
    [">> Age | PO, each dose", "> [0-1] Under 1 year | Start 0.3–0.5 mg/kg, 4 times daily ;; Then 0.5–1 mg/kg. **Never above 1 mg/kg**", "> [1-] From 1 year | Start 0.3–0.5 mg/kg, 3 times daily ;; Then 0.5–1 mg/kg, or by weight below", "---", ">> Weight, 1–17 years | Dose, 3 times daily", "> [8-20.01kg] 8–20 kg | 10 mg", "> [20.01-45.01kg] Over 20–45 kg | 20 mg", "> [45.01-kg] Over 45 kg | 20 mg, up to 40 mg", "Newborn: specialist decision. Do not exceed 1 mg/kg a dose: safety concern in infants.", "IV, with the PH team: 2–4 mg/kg/day as an infusion, usually no bolus.", "To facilitate nitric oxide withdrawal: a single dose of about 0.4 mg/kg (0.3 mg/kg in newborns)."],
    ["Oral liquid 2.5 or 10 mg/mL. Injection 0.8 mg/mL."],
    ["Reduced clearance in severe renal or hepatic impairment. Start at a low dose."], ["Contraindicated with nitrates.", "Sepsis, hypotension, sickle cell disease.", "Azoles, erythromycin and clarithromycin raise the level. Bosentan and rifampicin lower it."], ["Hypotension, flushing, headache, vomiting, diarrhea.", "Avoid long-term high doses at 1–17 years: safety warning.", "Vision and hearing changes. Caution in retinopathy of prematurity."]], HL + "sildenafil entry.\nHansmann G et al. EPPVDN 2026 consensus on pulmonary hypertension in children. J Heart Lung Transplant. 2026. PMID: 43018529 (Table 3: start, maintenance, IV).", { any: 1 });
  add("caffeine", "Caffeine Citrate (preterm apnea)", ["Caffeine citrate, preterm apnea"], [
    ["Load 20 mg/kg once. Harriet Lane allows 20–25 mg/kg.", "From 24 h later: 5–10 mg/kg once daily.", "Doses are caffeine citrate. 20 mg of citrate is 10 mg of caffeine base."],
    ["20 mg/mL, IV or orally.", "Load over 30 min, daily dose over 10 min."],
    ["Caution in renal and hepatic impairment: follow levels.", "Trough 5–25 mg/L. Toxic above 50 mg/L."], ["Symptomatic arrhythmia.", "Never caffeine benzoate in newborns: risk of kernicterus."], ["Tachycardia, jitteriness, poor feeding, reflux.", "Hold the dose if the heart rate remains above 180."]], HL + "caffeine citrate entry.", { any: 1 });
  RESP.pages["Salbutamol nebulizer"] = RESP.pages["Salbutamol, continuous"] = RESP.pages["Salbutamol inhaler with spacer"] = "salbutamol"; RESP.pages["Magnesium sulfate IV"] = "magnesium";
})();

/* ---------- Pleural fluid and intrapleural fibrinolytics (pneumonia-empyema) ---------- */
(function () {
  Object.assign(LIMITS, {
    tpaPl: ["Alteplase into the pleura", "4 mg in 40 mL 0.9% saline, clamp 1 h, once daily for 3 days", "4 mg a dose", "St Peter 2009 and IDSA/PIDS 2011, Table 9. Same dose at every weight"],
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
**Under 6 months:** agree on the dose with surgery or pulmonology.
1. Drain in place and open, position confirmed on imaging. Give analgesia first: instillation can be painful.
2. Instill through the drain and clamp for the time above. Mobility is permitted.
3. Close observation. Release the clamp immediately for distress, falling SpO₂ or severe pain.
4. Unclamp to suction, −20 cmH₂O for alteplase and −10 to −20 cmH₂O for urokinase. Record output and color.
5. Repeat the ultrasound at the end of the course. Moderate or large effusion with ongoing respiratory compromise after 2–3 days: VATS.
---
>> Contraindication | Examples
> Air leak | Bronchopleural fistula, persistent bubbling of the drain
> Clamping not tolerated | Hemodynamic instability, or deterioration with each clamping
> Bleeding or high bleeding risk | Recent surgery or stroke, uncorrected coagulopathy
**DNase (dornase alfa):** not routine with alteplase.`],
    ["fluid", "Pleural fluid", `Obtain simultaneous serum protein, LDH and glucose. Collect the pH sample anaerobically, in a heparinized syringe.
---
>> Test | Normal | Transudate | Exudate
> Protein g/dL | 1–2 | <3 | ≥3
> LDH IU/L | Under half of blood | <200 | ≥200
> Glucose mg/dL | Same as blood | ≥60 | <60
> pH | 7.60–7.64 | ≥7.2 | <7.2
> Leukocytes ×10³/µL | 1.7 | <10 | >50
Glucose 60 mg/dL is 3.3 mmol/L. An exudate need not meet every line.
Normal volume is a few mL: 0.26 mL for each kg, with 75% macrophages and 23% lymphocytes (healthy adults).
**Light's criteria:** exudate if **any one** is met. None met: transudate.
>> Test | Exudate
> Protein, fluid ÷ serum | Above **0.5**
> LDH, fluid ÷ serum | Above **0.6**
> Fluid LDH | Above **2/3** of the laboratory's upper limit for serum
• Derived in adults and not validated in children.
• After diuretics or in heart failure a transudate can be misclassified as an exudate.
• Serum albumin minus fluid albumin above **1.2 g/dL (12 g/L)** favors a transudate`],
    ["read", "Interpretation", `>> Finding | Consider
> Frank pus, or organisms on Gram stain | **Empyema.** Drain it
> pH below 7.2, glucose below 2.2 mmol/L (40 mg/dL) or LDH above 1,000 IU/L | **Complicated** parapneumonic effusion
> Exudate, pH 7.2 or more, normal glucose, no organisms | **Simple** parapneumonic effusion. Drainage depends on size and clinical status
> Transudate | Heart failure, nephrotic syndrome, hypoalbuminemia, liver disease
> Mostly neutrophils | Bacterial infection
> Mostly lymphocytes | TB, lymphoma, chylothorax ;; Send cytology, TB culture and PCR
> ADA above 40 U/L | Suggests TB, not diagnostic: also elevated in empyema
> Triglycerides above 110 mg/dL (1.24 mmol/L) | **Chylothorax.** Below 50 mg/dL makes it unlikely
> Hematocrit above half of the blood value | **Hemothorax**
> High amylase | Pancreatitis or esophageal rupture
• A sterile culture is common after antibiotics. Send pneumococcal PCR or antigen.
• Clinical status takes precedence: a large effusion with respiratory distress requires drainage regardless of biochemistry.`]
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
Pediatric Critical Care: Text and Study Guide, 2nd ed., 2021: contraindications to fibrinolytics.
Bedside steps and bleeding cautions without a listed source are usual practice.`;

  addCalc({ id: "pleural", group: "respiratory", name: "Pleural Fluid (Light's Criteria)", blurb: "Transudate or exudate, and features of a complicated effusion.",
    fields: [field("fp", "Fluid protein (g/dL)"), field("sp", "Serum protein (g/dL)"), field("fl", "Fluid LDH (IU/L)"), field("sl", "Serum LDH (IU/L)"), field("ul", "Lab upper limit for serum LDH (IU/L)"), field("ph", "Fluid pH, if measured"), field("gl", "Fluid glucose (mmol/L), if measured")],
    compute: function (v) {
      var L = [], met = 0, n = 0, bad = [];
      function test(ok, yes, no) { n++; if (ok) met++; L.push((ok ? "Met: " : "Not met: ") + (ok ? yes : no)); }
      if (v.fp > 0 && v.sp > 0) { var a = v.fp / v.sp; test(a > 0.5, "protein ratio " + a.toFixed(2) + ", above 0.5.", "protein ratio " + a.toFixed(2) + ", limit 0.5."); }
      if (v.fl > 0 && v.sl > 0) { var b = v.fl / v.sl; test(b > 0.6, "LDH ratio " + b.toFixed(2) + ", above 0.6.", "LDH ratio " + b.toFixed(2) + ", limit 0.6."); }
      if (v.fl > 0 && v.ul > 0) { var t = v.ul * 2 / 3; test(v.fl > t, "fluid LDH above " + r1(t, 0) + ", 2/3 of the upper limit.", "fluid LDH is not above " + r1(t, 0) + ", 2/3 of the upper limit."); }
      if (!n) return null;
      if (v.ph > 0 && v.ph < 7.2) bad.push("pH below 7.2"); if (v.gl != null && v.gl >= 0 && v.gl < 2.2) bad.push("glucose below 2.2 mmol/L"); if (v.fl > 1000) bad.push("LDH above 1,000 IU/L");
      var h = met ? "Exudate" : n === 3 ? "Transudate" : "Insufficient values to classify as a transudate";
      if (bad.length) L.push("Suggests a complicated effusion or empyema: " + bad.join(", ") + ".");
      if (h === "Transudate") L.push("Consider heart failure, nephrotic syndrome, hypoalbuminemia or liver disease.");
      if (met) L.push("After diuretics, a serum albumin more than 1.2 g/dL above the fluid albumin favors a transudate.");
      L.push("Frank pus or organisms on Gram stain indicates empyema regardless of these values.");
      return { headline: ["Light's criteria", h], lines: L };
    },
    formula: "Exudate if any one is met:\n>> Test | Limit\n> Protein, fluid ÷ serum | Above 0.5\n> LDH, fluid ÷ serum | Above 0.6\n> Fluid LDH | Above 2/3 of the upper limit for serum\nDerived in adults and not validated in children.",
    source: "Light RW, et al. Ann Intern Med. 1972. DOI: 10.7326/0003-4819-77-4-507. PMID: 4642731.\nMcGraw MD, et al. Pediatr Pulmonol. 2018. DOI: 10.1002/ppul.24065. PMID: 29806196.\nHarriet Lane Handbook, 24th ed. (2026), eTable 29.1." });
})();
