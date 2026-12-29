"use strict";
/* Post-operative Care, second part: one structure for every operation. Handover, admission checklist, expected course, goals, analgesia, fluid, drains,
   complications, red flags, extubation and discharge, references. js/app.js (OPSEC) sets the order and the headings for every page marked std. */
// o: hand, check, inv, mon, course, why, goals, pain, fluid, dev, comp, flags, leave, pit, src, more:[[id,title,text]]
function OPLEAD(t) { return t.replace(/^(?![•\d#>\-\s])(.+)\n(?=>> )/gm, "$1\n---\n"); }
function addOp(id, title, limits, o, more) {
  // Two columns fit a phone: recognition first, then the action.
  o.comp = o.comp.split("\n").map(function (l) { var p = l.split(" | "); if (p.length !== 3) return l; return /^>> /.test(l) ? p[0] + " | " + p[1] + " and " + p[2].toLowerCase() : p[0] + " | " + p[1] + " ;; **Action:** " + p[2].replace(/\*\*/g, ""); }).join("\n");
  // A lead sentence stands alone; the table after it keeps the full width.
  Object.keys(o).forEach(function (k) { if (typeof o[k] === "string") o[k] = OPLEAD(o[k]); }); (o.more || []).forEach(function (x) { x[2] = OPLEAD(x[2]); });
  addPath(id, "postop", title, limits, {
    std: 1, presentation: o.course, differentials: o.comp, investigations: o.inv, treatment: o.check, escalation: o.flags, pitfalls: o.pit, sources: o.src,
    extra: [["handover", "Handover", o.hand], ["pain", "Analgesia", o.pain], ["fluids", "Fluids", o.fluid], ["lines", "Drains", o.dev]].concat(o.more || [])
  }, { n: o.goals, m: o.mon, w: o.why, a: o.leave }, more);
}
var OPR = {
  aao: "Mitchell RB, Archer SM, Ishman SL, et al. Clinical practice guideline: tonsillectomy in children (update). Otolaryngol Head Neck Surg. 2019;160(1_suppl):S1-S42. DOI: 10.1177/0194599818801757. PMID: 30798778 (action statements read in the abstract).",
  ert: "Abu-Sultaneh S, Iyer NP, Fernández A, et al. Executive summary: international clinical practice guidelines for pediatric ventilator liberation. Am J Respir Crit Care Med. 2023;207(1):17-28. DOI: 10.1164/rccm.202204-0795SO. PMID: 36583619.",
  fluid: "Feld LG, Neuspiel DR, Foster BA, et al. Clinical practice guideline: maintenance intravenous fluids in children. Pediatrics. 2018;142(6):e20183083. DOI: 10.1542/peds.2018-3083. PMID: 30478247.",
  padis: "Smith HAB, Besunder JB, Betters KA, et al. 2022 SCCM guidelines on pain, agitation, neuromuscular blockade and delirium in critically ill pediatric patients. Pediatr Crit Care Med. 2022;23(2):e74-e110. DOI: 10.1097/PCC.0000000000002873. PMID: 35119438.",
  drain: "The Royal Children’s Hospital Melbourne. Chest drain management (nursing guideline, 2022): https://www.rch.org.au/rchcpg/hospital_clinical_guideline_index/Chest_drain_management/",
  hand: "Weigl M, Heinrich M, Rivas J, et al. Handover of children from the operating room to the PICU. Eur J Pediatr. 2023;182(12):5637-5647. DOI: 10.1007/s00431-023-05241-4. PMID: 37819421 (abstract).",
  fz: "Pediatric Critical Care, 6th ed. (Fuhrman and Zimmerman), 2022, "
};
Object.assign(LIMITS, {
  opTxaN: ["Tranexamic acid, nebulized, tonsillar hemorrhage", "250–500 mg nebulized, up to 3 doses, not per kg", "500 mg", "Three-dose protocol: Lavin 2026. Amount for each dose: usual practice"],
  opMor: ["Morphine, reduced dose in severe sleep apnea", "0.05 mg/kg IV, titrate", "5 mg", "Usual practice: half the standard dose"],
  opDia: ["Diazepam, paraspinal muscle spasm", "0.05–0.1 mg/kg IV or PO every 6 h", "5 mg", "Children’s Mercy spinal fusion pathway 2026"],
  opHep: ["Heparin, prophylaxis after liver transplantation", "10 units/kg/h, no load to start, then by aPTT 40–60 s", "By aPTT; stop above 120 s", "PICU protocol, Taher 2026. No agreed international regimen"],
  opGan: ["Ganciclovir, CMV prevention after transplantation", "5 mg/kg IV every 12 h for 5–7 days, then 5 mg/kg once daily", "By renal function", "Harriet Lane 2026"],
  opTac: ["Tacrolimus, kidney transplantation, starting dose", "0.15 mg/kg PO every 12 h", "5 mg", "NHSGGC renal transplant protocol 2025. Transplant team only, then by trough level"],
  opAsp: ["Aspirin, kidney transplantation", "37.5 mg PO daily under 25 kg, 75 mg from 25 kg", "75 mg", "NHSGGC renal transplant protocol 2025, by the transplant team"],
  opFur: ["Furosemide, new kidney graft, first dose", "0.1–0.25 mg/kg IV", "10 mg", "NHSGGC 2025. The 10 mg ceiling is usual practice"]
});

(function () {
  /* ================= 1. ENT AND AIRWAY ================= */
  addOp("postop-airway", "Post-operative Care: ENT and Airway Surgery", "para ibuP opMor dexExt epiN dex fentInf opTxaN txa bolus10 rbcMH furo ondP naloT ppi", {
    hand: `Complete monitoring first. **Do not release the airway team until the rescue plan is read back.**
>> Team | Information
> **Anesthesia** | Mask ventilation and laryngoscopic view, **before and after** the operation ;; Tube: size, cuff, oral or nasal, depth, leak pressure ;; Last opioid, sedative, neuromuscular blocker, dexamethasone and antibiotic, with times
> **Surgeon** | Procedure: single-stage or double-stage, graft site ;; **Can the child be intubated from above?** ;; Suction catheter size and maximum depth ;; Neck position, drains, gastric tube policy ;; Planned bronchoscopy and extubation dates
> **PICU** | Read-back of the rescue plan: first and second step, operator, device ;; Airway sign above the bed ;; Contact numbers for ENT and anesthesia`,
    check: `1. **Confirm the airway:** continuous capnography, bilateral air entry, tube depth, fixation.
2. **Rescue equipment at the bedside:**
- Same size tube and one half size smaller, videolaryngoscope, introducer, supraglottic airway, suction
- Tracheostomy present: same size and one size smaller
3. **Position:** head elevation 30–45°, head midline. After open airway reconstruction: **no neck extension or rotation**, log roll.
4. **Reconstruction with a tube as the stent:** define the sedation target with ENT. Start dexmedetomidine 0.2–1 mcg/kg/h IV with an opioid.
- Neuromuscular blockade only if movement threatens the tube or the graft, or at the surgeon’s request
5. **Suction** with two people, to the measured depth only. Humidify all gas.
6. **Severe obstructive sleep apnea, or age under 3 years, after tonsillectomy:** continuous SpO₂ and respiratory rate overnight, CPAP ready.
7. **Stridor after extubation:** nebulized epinephrine 1 mg/mL, 0.5 mL/kg (max 5 mL), and dexamethasone 0.5 mg/kg IV (max 10 mg).
8. **Examine the neck and chest:** hematoma, subcutaneous emphysema, pneumothorax after costal cartilage harvest.`,
    inv: `• **Chest radiograph on arrival** after airway reconstruction: tube position, pneumothorax, pneumomediastinum, atelectasis. Daily while intubated.
• Blood gas if intubated, somnolent or in respiratory distress.
• CBC, coagulation and cross-match with any hemorrhage.`,
    mon: `• **Continuous:** SpO₂, respiratory rate, and capnography while intubated.
• **Every hour:** tube depth, neck circumference and drain, stridor, work of breathing.
• **After tonsillectomy:** repeated swallowing, hematemesis, tachycardia.
• **Every 8 h:** cuff pressure.`,
    course: `>> Operation | Expected course
> **Adenotonsillectomy** | Extubated, oxygen requirement resolving within 24 h ;; Slough separates at day 5–10: second period of hemorrhage risk
> **Supraglottoplasty** | Extubated, or one night intubated ;; Residual stridor and dysphagia for days
> **Single-stage laryngotracheal reconstruction** | Nasotracheal tube as the stent for 7–14 days ;; Bronchoscopy about day 7 for an anterior graft, day 10 for a posterior graft, day 10–14 for both
> **Double-stage reconstruction** | Tracheostomy with a suprastomal stent or T-tube. Decannulation at a later admission
> **Mandibular distraction** | Intubated until the tongue base obstruction improves, by the surgeon’s plan
> **Choanal atresia repair** | Nasal breathing depends on patent nasal stents
> **Deep neck abscess drainage** | Edema can progress during the first 24–48 h
> **New tracheostomy** | See Tracheostomy Care`,
    why: `**Mucosal edema** is maximal in the first 24 h, and small-diameter airways lose a large proportion of their cross-section.
**Relief of chronic obstruction** can cause negative-pressure pulmonary edema within hours.
**Chronic nocturnal hypoxemia** increases opioid sensitivity.`,
    goals: `>> Parameter | Goal
> **SpO₂** | 94% or more with the lowest effective FiO₂
> **PaCO₂** | 35–45 mmHg, or the preoperative baseline in chronic obstruction
> **Ventilation** | Spontaneous breathing with pressure support where the plan allows ;; Tidal volume 6–8 mL/kg
> **Cuff pressure** | 20 cmH₂O or less, or cuff deflated over a graft
> **Tube depth** | Unchanged from the documented mark at the nostril or lip
> **Blood pressure** | Normal for age. Treat pain and agitation first: hypertension promotes surgical bleeding
> **Hemoglobin** | Above 7 g/dL when stable. Transfuse by hemodynamics during active bleeding`,
    pain: `### Adenotonsillectomy
• Paracetamol 15 mg/kg PO or IV every 6 h (max 1 g), **scheduled**.
• With ibuprofen 10 mg/kg PO every 6–8 h (max 400 mg), from 6 months.
• Rescue: morphine 0.05 mg/kg IV (max 5 mg) with continuous SpO₂.
• **No codeine under 12 years.** Avoid tramadol.
### Airway reconstruction with the tube in place
>> Strategy | Practice
> **Awake or lightly sedated** | Older, cooperative child ;; Dexmedetomidine 0.2–1 mcg/kg/h, scheduled paracetamol, communication board
> **Sedated** | Infant or uncooperative child ;; Add fentanyl 1–3 mcg/kg/h ;; Define the target score every day
> **Neuromuscular blockade** | Shortest possible duration, with train-of-four monitoring and eye care
• Opioid or benzodiazepine for 3–5 days or more: screen for withdrawal with WAT-1.
• NSAID after grafting: only if the surgeon agrees.`,
    fluid: `• **Isotonic maintenance fluid** with glucose until oral or enteral intake is adequate.
• **Airway reconstruction:** gastric tube on free drainage at first. Start enteral feeds by day 2, post-pyloric where possible.
• **Acid suppression after reconstruction:** pantoprazole IV once daily (10 mg to 15 kg, 20 mg to 40 kg, 40 mg above), then enteral.
• **Bowel regimen** from the first day of opioid treatment.
• **Swallow assessment before oral feeding** after supraglottoplasty, laryngeal cleft repair or reconstruction.
• **Negative-pressure pulmonary edema:** CPAP or PEEP is the treatment. Furosemide 0.5–1 mg/kg IV (max 40 mg) only if not hypovolemic.
• **Tonsillectomy with poor oral intake:** treat pain, then assess hydration and glucose.`,
    dev: `>> Device | Care
> **Nasotracheal tube as a stent** | Never change or reposition without ENT ;; Protect the nostril, support the circuit weight ;; No in-line suction if the surgeon restricts it
> **Suprastomal stent or T-tube** | **Prevents intubation from above.** Record on the airway sign
> **Neck drain** | Hourly volume and appearance. Air indicates a tracheal leak
> **Gastric tube** | Reinsert only after discussion with the surgeon following laryngeal cleft or tracheoesophageal surgery
> **Costal donor site** | Dressing, drain if present, pneumothorax surveillance
> **Nasal stents** | Suction to the measured length. Obstruction causes respiratory failure in a newborn
> **Distractor pins** | Record the daily advancement, inspect for infection`,
    comp: `>> Complication | Recognition | First action
> **Post-tonsillectomy hemorrhage** | Repeated swallowing, hematemesis, tachycardia | See Red flags
> **Airway edema** | Biphasic stridor, retractions after extubation | Nebulized epinephrine, dexamethasone, CPAP
> **Unplanned extubation after reconstruction** | Loss of the CO₂ waveform, audible voice | See Red flags
> **Tube obstruction** | Rising peak pressure, poor chest rise | Suction to depth, then ENT endoscopy
> **Neck hematoma** | Swelling, dysphonia, stridor | **Open the wound at the bedside**, then the operating room
> **Air leak, graft dehiscence** | Subcutaneous emphysema, air in the drain, fever | Lowest effective airway pressure, ENT, bronchoscopy
> **Pneumothorax** | Desaturation after costal cartilage harvest | Drain if large or symptomatic
> **Negative-pressure pulmonary edema** | Pink frothy secretions within hours | CPAP or PEEP
> **Mediastinitis** | Fever, chest pain, wide mediastinum after deep neck infection | CT, broad-spectrum antibiotics, surgery
> **Opioid-induced respiratory depression** | Bradypnea, somnolence | Naloxone 1–5 mcg/kg IV (max 100 mcg), titrated`,
    flags: `### Contact ENT and anesthesia immediately
• Any fresh oral or nasal blood after tonsillectomy, even if it has stopped.
• Stridor at rest, or stridor that recurs after nebulized epinephrine.
• Neck swelling, subcutaneous emphysema or air in the neck drain.
• Tube displacement from the documented mark.
• Suction catheter that does not pass, or bright blood on suction.
### Post-tonsillectomy hemorrhage
1. **Upright, head forward.** Suction the mouth, not the tonsillar fossa. High-flow oxygen.
2. **ENT, anesthesia and the operating room.** Two IV lines, CBC, coagulation, cross-match.
3. Mild active bleeding or clot: tranexamic acid 250–500 mg nebulized (max 500 mg) if ENT agrees. Do not delay surgery.
4. Severe bleeding: tranexamic acid 15 mg/kg IV (max 1 g).
5. Shock: red blood cells 20 mL/kg (max 4 adult units a round). Crystalloid 5–10 mL/kg IV (max 500 mL) only until blood arrives.
6. **Intubation: full stomach and obscured view.** Senior operator, two suction units, smaller cuffed tube.
### Unplanned extubation after reconstruction
1. Call ENT and anesthesia. 100% oxygen, head midline.
2. **Breathing effectively:** high-flow oxygen, nebulized epinephrine, prepare. Do not reintubate by reflex.
3. **Failing:** lowest effective mask pressure, one attempt by the most experienced operator, videolaryngoscope, same or smaller tube, **no force through the graft**.
4. **Double-stage:** ventilate through the tracheostomy. Oral intubation is not possible with a stent in place.`,
    leave: `### Extubation after reconstruction
• Bronchoscopy confirms an intact graft without obstructing granulation tissue.
• Dexamethasone 0.5 mg/kg IV every 6 h (max 10 mg), first dose **at least 6 h before**.
• Minimal sedation, effective cough, FiO₂ 40% or less, afebrile.
• ENT and anesthesia present, in the operating room or the PICU, in daytime.
• Afterward: humidified high-flow oxygen, nebulized epinephrine ready, nothing by mouth until the swallow assessment.
### PICU discharge
• No stridor at rest and no nebulized epinephrine for 24 h after reconstruction, or 4–6 h after other operations.
• Stable SpO₂ asleep, on no more than baseline support.
• No bleeding. Oral analgesia effective. Withdrawal score below threshold.
• Written airway plan and equipment travel with the child.`,
    pit: `• Oral intubation attempted with a suprastomal stent in place.
• Suctioning beyond the surgeon’s depth over a fresh graft.
• Standard opioid dose in severe obstructive sleep apnea.
• A clot in the tonsillar fossa regarded as resolved bleeding.
• Deep sedation continued because the plan for the day was not defined.
• Perioperative antibiotics for routine tonsillectomy.
• Feeding before swallow assessment after supraglottic surgery.`,
    src: [OPR.aao, OPR.ert, "Aldamluji N, Burgess A, Pogatzki-Zahn E, et al. PROSPECT guideline for tonsillectomy. Anaesthesia. 2021;76(7):947-961. DOI: 10.1111/anae.15299. PMID: 33201518 (abstract).",
      "Ann & Robert H. Lurie Children’s Hospital of Chicago. Single-stage laryngotracheal reconstruction algorithm (2021): https://aspo.memberclicks.net/assets/docs/single-stage-ltr-algorithm.pdf",
      "Society for Pediatric Anesthesia. Laryngotracheal reconstruction case guide (2023): https://www2.pedsanesthesia.org/case-guides/LaryngotrachealReconstruction-SPACaseGuide9.18.23.pdf",
      "Lavin J, Billings K, Smith A, et al. Clinical care guideline implementation of nebulized tranexamic acid in post-tonsillectomy hemorrhage. Laryngoscope. 2026;136(10):4519-4524. DOI: 10.1002/lary.70641. PMID: 42212485.",
      "Leff R, Homme JJ. Horrific hemorrhage: post tonsillectomy bleeding management. Emerg Med Clin North Am. 2025;43(4):785-799. DOI: 10.1016/j.emc.2025.06.006. PMID: 41106881 (abstract).",
      "Li L, Strum D, Pestieau SR, et al. Sedation withdrawal following single stage laryngotracheal reconstruction. Int J Pediatr Otorhinolaryngol. 2020;129:109758. DOI: 10.1016/j.ijporl.2019.109758. PMID: 31704579 (abstract).",
      OPR.padis, OPR.hand, OPR.fz + "chapter 47: diseases of the upper respiratory tract.",
      "SpO₂ and hemoglobin goals, the reduced morphine dose, the hemorrhage sequence and the discharge times are usual practice."].join("\n")
  });

  /* ================= 2. THORACIC ================= */
  addOp("postop-thoracic", "Post-operative Care: Thoracic Surgery", "para ibuP ketoP morph fentInf anKet dex naloT bolus10 rbcMH furo dexExt ino ppi", {
    hand: `>> Team | Information
> **Anesthesia** | One-lung ventilation: side, duration, lowest SpO₂ ;; Tube size, depth and position relative to any tracheal repair ;; Regional technique: catheter level, last bolus, infusion ;; Fluids, blood loss, last opioid and neuromuscular blocker
> **Surgeon** | Operation and side, resected segments ;; Air leak at closure ;; Each drain: site, suction or water seal, expected output ;; Esophageal repair: tension, trans-anastomotic tube depth, fistula level ;; Phrenic or recurrent laryngeal nerve at risk
> **PICU** | Read-back: airway pressure limit, noninvasive ventilation allowed or not, suction depth, neck position ;; Who may reposition the gastric tube`,
    check: `1. **Airway and breathing:** bilateral air entry, tracheal position, SpO₂, capnography, peak and plateau pressure.
2. **Chest drains:** open, below chest level, oscillating, air leak graded, output recorded at time zero. **Never clamp a bubbling drain.**
3. **Circulation:** arterial pressure, perfusion, hemoglobin. Tachycardia with drain output indicates hemothorax until excluded.
4. **Analgesia first:** regional catheter effective? A child who cannot cough develops atelectasis.
5. **Position:** head elevation 30–45°.
- Esophageal or tracheal repair: neck neutral, **no extension**
- Pneumonectomy: avoid positioning with the operated side uppermost unless the surgeon agrees
6. **Suction depth** written on the bed sign after esophageal or tracheal repair: not beyond the tube tip.
7. **Trans-anastomotic tube:** record the depth. **Never reposition or replace it without the surgeon.**
8. **Chest physiotherapy and mobilization** from day 1, once analgesia is effective. Pectus bar: no chest percussion or rotation.`,
    inv: `• **Chest radiograph on arrival:** tube, drains, lung expansion, mediastinal position. Then daily while a drain or tube is present, and with any deterioration.
• Blood gas with lactate, CBC, electrolytes and glucose. Coagulation after major blood loss.
• **Lung ultrasound** for effusion, pneumothorax and diaphragm movement.
• **Contrast esophagram** at about day 5–7 after esophageal repair, before the drain is removed.`,
    mon: `• **Continuous:** SpO₂, ECG, respiratory rate, arterial pressure after major resection.
• **Hourly:** drain volume, color, oscillation and air leak.
• **Hourly with a regional catheter:** motor block, sensory level, blood pressure.
• **After diaphragmatic hernia repair:** preductal and postductal SpO₂.`,
    course: `>> Operation | Expected course
> **Lobectomy or segmentectomy** | Extubated in the operating room. Air leak for 1–3 days, drain out by day 2–4
> **Pneumonectomy** | Gradual filling of the operated space over days. Mediastinum central
> **Decortication or thoracoscopic debridement** | Fever can persist for several days. Drain until output falls
> **Pectus bar insertion** | **Severe pain** for days. Small residual pneumothorax is frequent
> **Esophageal atresia and fistula repair** | Extubation usually at 48–72 h, later with a tense anastomosis ;; Tube feeds from day 1–2, contrast study at day 5–7
> **Diaphragmatic hernia repair** | Transient fall in compliance. Pulmonary hypertension can recur
> **Mediastinal mass resection** | Residual tracheomalacia, nerve injury, chyle leak`,
    why: `**Thoracotomy** reduces functional residual capacity and cough, causing atelectasis and shunt.
**Lung resection** passes the full cardiac output through a smaller vascular bed: excess fluid produces pulmonary edema.
**Tracheomalacia** accompanies esophageal atresia and causes expiratory obstruction after extubation.`,
    goals: `>> Parameter | Goal
> **SpO₂** | 92–97%
> **Tidal volume** | 6–8 mL/kg. After major resection 4–6 mL/kg
> **Plateau pressure** | 28 cmH₂O or less, driving pressure 15 or less
> **PEEP** | 5 cmH₂O to start. Lowest effective level with a bronchial leak
> **PaCO₂** | 35–45 mmHg. Permissive hypercapnia with a large air leak
> **Fresh esophageal or tracheal repair** | Lowest effective peak pressure. Noninvasive pressure only if the surgeon agrees
> **Diaphragmatic hernia** | Preductal SpO₂ 80–95%, PaCO₂ 50–70 mmHg, pH above 7.20
> **Circulation** | Normal MAP for age, urine 0.5–1 mL/kg/h
> **Hemoglobin** | Above 7 g/dL when stable`,
    pain: `**Regional analgesia plus scheduled non-opioids. Opioid is the rescue.**
>> Operation | Regional technique
> **Open thoracotomy** | Thoracic epidural or paravertebral block
> **Thoracoscopy** | Paravertebral or erector spinae plane block
> **Pectus bar** | Epidural, paravertebral or intercostal cryoablation, by the center
### For every child
• Paracetamol 15 mg/kg IV or PO every 6 h (max 1 g).
• NSAID from 6 months, without bleeding or kidney injury, if the surgeon agrees: ketorolac 0.5 mg/kg IV every 6–8 h (max 30 mg), or ibuprofen 10 mg/kg PO every 6–8 h (max 400 mg).
### Pain that limits cough or breathing
• Check the regional block level first.
• Morphine 0.1 mg/kg IV, titrated (max 10 mg), or patient-controlled analgesia.
• Refractory: ketamine 0.1–0.3 mg/kg/h, with the pain service.
### Esophageal repair in the newborn
• Scheduled paracetamol by gestational age, and an opioid infusion at a neonatal dose while intubated.
• Neuromuscular blockade only for an anastomosis under tension, at the surgeon’s request.`,
    fluid: `• **Isotonic maintenance fluid** with glucose. After lung resection avoid a positive balance beyond the first 24 h.
• **Hypoperfusion:** exclude hemothorax and tension pneumothorax, then crystalloid 5–10 mL/kg IV (max 500 mL).
• **Pulmonary edema after resection:** PEEP, stop boluses, furosemide 0.5–1 mg/kg IV (max 40 mg).
• **Drain losses:** replace blood with blood. Milky fluid: see Chylothorax.
• **Electrolytes:** daily K⁺ and Mg²⁺. Supraventricular arrhythmia can follow pneumonectomy or mediastinal surgery.
### Feeding
>> Operation | Plan
> **Lung or chest wall** | Oral intake when awake
> **Esophageal repair** | Trans-anastomotic tube feeds from 24–48 h, continuous at first ;; Oral feeds after the contrast study ;; Acid suppression from day 0
> **Fundoplication or gastric pull-up** | By the surgeon. Keep the stomach decompressed`,
    dev: `### Chest drain
>> Item | Practice
> **Water seal** | 2 cm. Bottle below chest level at all times
> **Suction, if ordered** | Newborn −5 cmH₂O, child −10 to −20 cmH₂O
> **Pneumonectomy space** | Balanced drainage or no drain. **No suction**
> **Output to report** | Above **5 mL/kg in 1 h**, or above **3 mL/kg/h for 3 h**, or abrupt cessation
> **Continuous bubbling** | Check connections, then a large lung or bronchial leak
> **Remove when** | No air leak for 24 h, minimal clear output, lung expanded ;; Esophageal repair: after a contrast study without leak
> **After removal** | Radiograph within 2–4 h
### Other devices
• **Trans-anastomotic tube:** fixed at the documented depth. Dislodged: stop feeds, call the surgeon, do not replace.
• **Epidural or paravertebral catheter:** site inspection each shift, anticoagulant timing recorded.
• **Pectus bar:** external compressions remain possible with greater force. Defibrillator pads front to back.`,
    comp: `>> Complication | Recognition | First action
> **Tension pneumothorax** | Hypotension, absent breath sounds, high pressure | **Decompress before imaging**
> **Hemothorax** | Drain output or drain cessation with tachycardia | Surgeon, red blood cells, operating room
> **Bronchial stump leak** | Large persistent air leak, falling fluid level | Affected side down, low airway pressure, surgeon
> **Anastomotic leak, esophageal** | Saliva in the drain, fever, pneumothorax | Stop feeds, antibiotics, keep the drain
> **Recurrent fistula** | Cough with feeds, gaseous distension, recurrent pneumonia | Stop oral feeds, bronchoscopy
> **Tracheomalacia** | Expiratory stridor, cyanotic episodes | CPAP if the surgeon agrees, bronchoscopy
> **Atelectasis** | Oxygen requirement, volume loss | Analgesia, physiotherapy, recruitment, bronchoscopy
> **Phrenic nerve palsy** | Paradoxical movement, failed weaning | Ultrasound, noninvasive support, plication
> **Chylothorax** | Milky drainage after feeds | See Chylothorax
> **Lobar torsion** | Fever, rapid opacification, bloody secretions | Urgent CT, surgeon
> **Bar displacement, cardiac injury** | New pain, arrhythmia, tamponade | Echocardiography, surgeon`,
    flags: `### Contact the surgeon immediately
• Drain output above 5 mL/kg in 1 h, or above 3 mL/kg/h for 3 h.
• Abrupt cessation of drainage with tachycardia or hypotension.
• New large or increasing air leak, or subcutaneous emphysema that extends.
• Saliva, bile or milk in a chest drain.
• Dislodged trans-anastomotic tube, or a tube change required near a tracheal repair.
• Mediastinal shift after pneumonectomy.
• New arrhythmia or chest pain after pectus bar insertion.
### Sudden deterioration with a chest drain
1. 100% oxygen. Disconnect the ventilator and hand ventilate gently.
2. **Drain open?** Release clamps and kinks, check the water seal.
3. Absent breath sounds with hypotension: decompress immediately.
4. Tube position by capnography and ultrasound. Main bronchus intubation is frequent after one-lung ventilation.
5. Blood gas, hemoglobin, echocardiography. Surgeon to the bedside.
### Reintubation after esophageal atresia repair
• Most experienced operator with a videolaryngoscope. Lowest effective mask pressure.
• Tube tip away from the fistula repair. Confirm by bronchoscopy if ventilation is difficult.`,
    leave: `### Extubation
• **Lung resection and pectus surgery:** in the operating room or on arrival, with effective regional analgesia.
• **Esophageal repair:** about 48–72 h without tension. Agree in advance on corticosteroid and the maximum respiratory support.
• Effective cough, FiO₂ 40% or less, pain controlled, drain functioning.
• **High risk:** direct extubation to CPAP or bilevel support. Esophageal repair: only if the surgeon agrees.
### PICU discharge
• Room air or stable low-flow oxygen for 12–24 h.
• Drain on water seal, or stable air leak with a ward-competent team.
• Pain controlled without continuous sedative infusion. Regional catheter under the pain service.
• No escalation of support after physiotherapy or mobilization.`,
    pit: `• Clamping a bubbling drain for transport.
• Replacing a dislodged trans-anastomotic tube at the bedside.
• Mask or noninvasive pressure over a fresh esophageal anastomosis without the surgeon.
• Suction applied to a pneumonectomy space.
• Liberal fluid after lung resection.
• Escalating opioid while the regional block has failed.
• Persistent wheeze after esophageal atresia repair treated as asthma.`,
    src: ["Lemoine A, Alber A, Joshi GP, et al. Pain management after open thoracotomy 2025: PROSPECT recommendations. Anaesthesia. 2026;81(4):541-555. DOI: 10.1111/anae.70123. PMID: 41521792 (abstract, adults mainly).",
      "Feray S, Lubach J, Joshi GP, et al. PROSPECT guidelines for video-assisted thoracoscopic surgery. Anaesthesia. 2022;77(3):311-325. DOI: 10.1111/anae.15609. PMID: 34739134 (abstract, adults mainly).",
      "Dingemann C, Eaton S, Aksnes G, et al. ERNICA consensus conference on esophageal atresia and tracheoesophageal fistula: diagnostics, preoperative, operative and postoperative management. Eur J Pediatr Surg. 2020;30(4):326-336. DOI: 10.1055/s-0039-1693116. PMID: 31266084 (abstract).",
      "UNC Newborn Critical Care Center. Esophageal atresia and tracheoesophageal fistula guideline (2025): https://www.mombaby.org/wp-content/uploads/2025/12/EA-TEF-Guideline.pdf",
      "Snoek KG, Reiss IK, Greenough A, et al. Standardized postnatal management of infants with congenital diaphragmatic hernia in Europe: the CDH EURO Consortium consensus, 2015 update. Neonatology. 2016;110(1):66-74. DOI: 10.1159/000444210. PMID: 27077664 (abstract).",
      "Puligandla P, Skarsgard E, Baird R, et al. Diagnosis and management of congenital diaphragmatic hernia: a 2023 update from the Canadian CDH Collaborative. Arch Dis Child Fetal Neonatal Ed. 2024;109(3):239-252. DOI: 10.1136/archdischild-2023-325865. PMID: 37879884 (abstract; its recommendations were not read).",
      "Dunning J, Burdett C, Child A, et al. The pectus care guidelines. Eur J Cardiothorac Surg. 2024;66(1):ezae166. DOI: 10.1093/ejcts/ezae166. PMID: 38964837 (abstract).",
      OPR.drain, OPR.ert, OPR.fluid,
      "Ventilation limits: PALICC-2, 2023, in the PARDS chapter. Tidal volume after resection, the course by operation, drain days, pneumonectomy care and discharge criteria are usual practice."].join("\n")
  });

  /* ================= 3. ABDOMINAL ================= */
  addOp("postop-abdominal", "Post-operative Care: Abdominal and Gastrointestinal Surgery", "para ibuP ketoP morph fentInf naloT ondP bolus10 norInf rbcMH piptazA metro kcl acsFill ppi", {
    hand: `>> Team | Information
> **Anesthesia** | Fluid, blood products, vasoactive infusions and urine output ;; Lowest temperature, last lactate and glucose ;; Epidural or block, last opioid and antibiotic
> **Surgeon** | Operation, bowel resected, **length and segment remaining**, ileocecal valve ;; Anastomosis or stoma, contamination, bowel viability ;; Closure: primary, under tension, silo or open abdomen ;; Drains, gastric tube policy, feeding plan ;; Planned second look
> **PICU** | Read-back: antibiotic stop date, feeding start, bladder pressure limit, what may enter the rectum or stoma`,
    check: `1. **Perfusion:** capillary refill, MAP, lactate, urine output. Capillary leak and ongoing losses continue for 24–48 h.
2. **Abdomen:** girth, tension, wound, stoma color, drain fluid. Record a baseline examination with the surgeon.
3. **Gastric tube on free drainage,** aspirate every 4 h. Record color and volume.
4. **Bladder pressure** on arrival and every 4–6 h after closure under tension, silo reduction or massive resuscitation.
5. **Normothermia:** warm actively below 36.5 °C in a newborn, below 36 °C in a child.
6. **Glucose** hourly at first in infants.
7. **Antibiotic:** stop within 24 h if uncontaminated. Peritonitis or perforation: therapeutic course.
8. **Early enteral nutrition plan** and central access if prolonged intestinal failure is expected.`,
    inv: `• **On arrival:** blood gas with lactate, CBC, electrolytes, glucose, creatinine. Coagulation after sepsis, liver surgery or major blood loss.
• **Every 6–12 h on day 1:** Na⁺, K⁺, lactate, hemoglobin.
• **Abdominal radiograph** for distension. **Ultrasound or CT with contrast** for a suspected leak or collection, usually from day 5.
• **Stoma in an infant:** urine Na⁺ weekly, and with poor weight gain.`,
    mon: `• **Hourly:** heart rate, blood pressure, urine, gastric and drain losses.
• **Every 4 h:** girth, abdominal tension, stoma color.
• **Every 4–6 h if at risk:** bladder pressure, saline 1 mL/kg (min 3 mL, max 25 mL) for each reading.
• **Every 12 h:** cumulative fluid balance and weight in infants.`,
    course: `>> Operation | Expected course
> **Bowel resection with anastomosis** | Ileus 2–3 days. Feeds from 24–48 h when stable
> **Necrotizing enterocolitis** | Shock and capillary leak for 24–72 h. Feeds within 7 days without active disease or obstruction
> **Gastroschisis** | Silo reduction over days. Prolonged dysmotility, parenteral nutrition for weeks
> **Omphalocele** | Pulmonary hypoplasia and hypertension determine the course
> **Hirschsprung pull-through** | Feeds within 24–48 h. Frequent stools and perianal dermatitis
> **Perforated appendicitis** | Fever up to 3–5 days. Collection from day 5–7
> **Liver resection, portoenterostomy** | Transient rise in transaminases and INR, falling by day 3
> **Splenectomy** | Thrombocytosis within days, thrombosis risk`,
    why: `**Bowel manipulation and sepsis** cause capillary leak, sequestration of fluid in the bowel wall and ileus.
**Closure under tension** raises intra-abdominal pressure, which reduces venous return, renal perfusion and lung compliance.
**A proximal stoma** loses sodium and bicarbonate: total body sodium falls before serum Na⁺.`,
    goals: `>> Parameter | Goal
> **MAP** | Normal for age, with falling lactate
> **Intra-abdominal pressure** | Below 10 mmHg. Above 10 mmHg with new organ dysfunction defines compartment syndrome
> **Urine** | 0.5–1 mL/kg/h, newborn 1–2 mL/kg/h
> **SpO₂** | 92–97%
> **Ventilation** | Tidal volume 6–8 mL/kg, PEEP matched to abdominal distension, head elevation 30°
> **Glucose, newborn** | 3.3–7 mmol/L (60–126 mg/dL)
> **Hemoglobin, term newborn** | 9 g/dL or more, or 11 g/dL or more if intubated, on oxygen, or in the first week
> **Hemoglobin, child** | Above 7 g/dL when stable`,
    pain: `### All ages
• Paracetamol **scheduled**: 15 mg/kg IV or PO every 6 h (max 1 g). Newborn: dose by gestational age. Reduce or avoid after major liver resection.
• **Regional technique:** epidural, transversus abdominis plane or wound catheter.
• **Opioid at the lowest effective dose:** morphine 0.1 mg/kg IV, titrated (max 10 mg), or fentanyl 1–3 mcg/kg/h if ventilated.
• **NSAID** from 6 months only with normal renal function, no bleeding, and surgical agreement after an anastomosis: ibuprofen 10 mg/kg PO every 6–8 h (max 400 mg).
• Oral sucrose for minor procedures in the newborn.
### Escalating pain
• Pain that increases after the first 24 h indicates leak, ischemia, obstruction or compartment syndrome until excluded.
### Nausea
• Ondansetron 0.1 mg/kg IV every 8 h (max 4 mg). **Bilious vomiting is obstruction until excluded.**`,
    fluid: `• **Resuscitation:** balanced crystalloid 5–10 mL/kg IV (max 500 mL), reassess after each bolus.
• **No sustained response:** norepinephrine 0.05–0.1 mcg/kg/min, and search for bleeding, sepsis or abdominal compartment syndrome.
• **Maintenance:** isotonic with glucose. After 48 h aim for a neutral or negative balance.
### Replace losses every 4 h
>> Loss | Fluid
> **Gastric** | 0.9% saline mL for mL, with KCl 10–20 mmol/L once urine output and K⁺ are known
> **Bile, small bowel or stoma above 20 mL/kg/day** | 0.9% saline or balanced crystalloid mL for mL ;; Check HCO₃⁻, K⁺, Mg²⁺
> **Ascites or protein-rich drain fluid** | Balanced crystalloid. Albumin by serum albumin and perfusion
### Sodium with a stoma
• Target urine Na⁺ above 30 mmol/L and higher than urine K⁺. Below that: enteral sodium supplementation.
### Nutrition
>> Situation | Plan
> **Stable, anastomosis or stoma** | Enteral feeds within 24–48 h. Do not wait for bowel sounds. Breast milk first
> **Necrotizing enterocolitis surgery** | Within 7 days if no active disease or obstruction
> **Shock, ischemia, tense abdomen** | Defer enteral feeds
> **Expected intestinal failure** | Parenteral nutrition early, refeed the mucous fistula when the surgeon agrees`,
    dev: `>> Device | Care
> **Gastric tube** | Free drainage and regular aspiration ;; After esophageal, gastric or duodenal repair: **no blind reinsertion**
> **Abdominal drain** | Hourly volume at first. Report blood, bile, enteric fluid or urine
> **Stoma** | Pink and moist: viable. Dusky, black or retracted: surgeon. Measure output every 4–6 h
> **Silo** | Midline suspension, bowel pink. Reduce by the surgeon’s schedule with bladder pressure and ventilator pressures
> **Open abdomen, negative-pressure dressing** | Volume and color hourly. Deep sedation only as required. Plan closure
> **Rectal tube after pull-through** | **Nothing per rectum without the surgeon**
> **Gastrostomy or jejunostomy** | Record length and balloon volume. Early dislodgement: do not reinsert blindly
> **Urinary catheter** | Hourly output and bladder pressure. Remove when neither is required`,
    comp: `>> Complication | Recognition | First action
> **Hemorrhage** | Tachycardia, distension, falling hemoglobin | Surgeon, red blood cells, operating room
> **Abdominal compartment syndrome** | Oliguria, rising airway pressure, tense abdomen | See that chapter. Decompression
> **Anastomotic leak** | Day 3–7: fever, tachycardia, ileus, enteric drainage | Stop feeds, antibiotics, imaging, surgeon
> **Bowel ischemia, volvulus** | Rising lactate, bloody stool, dusky stoma | Immediate laparotomy
> **Collection or abscess** | Fever from day 5 | Ultrasound or CT, drainage, culture
> **Early obstruction** | Bilious output that returns after feeding | Decompression, contrast study
> **Hirschsprung-associated enterocolitis** | Explosive foul stool, distension, lethargy, shock | IV fluid, broad-spectrum antibiotics, rectal washout **by the surgical team**
> **High stoma output** | Above 20 mL/kg/day, acidosis, poor weight gain | Replace losses, reduce feed osmolality
> **Bile leak** | Bile in the drain or jaundice | Surgeon, ultrasound, drainage
> **Portal or splenic vein thrombosis** | Pain or fever after splenectomy | Doppler ultrasound, anticoagulation plan
> **Wound dehiscence** | Serosanguineous discharge | Moist sterile dressing, surgeon`,
    flags: `### Contact the surgeon immediately
• Bile, enteric content, blood or urine in a drain.
• Tense abdomen with oliguria, or bladder pressure above 10 mmHg with new organ dysfunction.
• Dusky, black, retracted or bleeding stoma.
• Rising lactate or vasoactive requirement without another cause.
• Bilious or feculent gastric output that returns after improvement.
• Abdominal pain that escalates despite adequate analgesia.
• Evisceration, or loss of silo integrity.
### Unexplained shock after abdominal surgery
1. Oxygen, 5–10 mL/kg IV (max 500 mL), blood gas, hemoglobin, cross-match.
2. **Bleeding?** Red blood cells 20 mL/kg (max 4 adult units a round), operating room.
3. **Tense abdomen?** Bladder pressure, gastric decompression, surgeon for decompression.
4. **Sepsis or leak?** Cultures, then piperacillin-tazobactam 100 mg/kg IV every 8 h (max 3 g), adjusted to local resistance.
5. **None of these:** echocardiography, adrenal insufficiency, ischemic bowel. Early return to the operating room.`,
    leave: `### Extubation
• Hemodynamically stable with falling lactate, normothermic, no planned return to the operating room within 24 h.
• Bladder pressure below 10 mmHg, and abdominal distension that does not limit ventilation.
• Pain controlled with effective cough. Stomach decompressed.
• Omphalocele or diaphragmatic involvement: extubate to CPAP.
### PICU discharge
• No vasoactive infusion for 12–24 h. Lactate normal.
• Losses predictable and replaced on a ward schedule.
• Enteral or parenteral nutrition plan established.
• Antibiotic stop date, drain plan and stoma teaching documented.`,
    pit: `• Repeated boluses for oliguria caused by raised intra-abdominal pressure.
• Rectal thermometer, suppository or enema after pull-through surgery.
• Feeds withheld until bowel sounds return.
• Prophylactic antibiotics continued without a stop date.
• Normal serum Na⁺ accepted as normal sodium balance with a stoma.
• Fever after day 5 attributed to the original peritonitis without imaging.
• Blind replacement of a gastric tube after esophageal or gastric surgery.`,
    src: ["Brindle ME, McDiarmid C, Short K, et al. Consensus guidelines for perioperative care in neonatal intestinal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations. World J Surg. 2020;44(8):2482-2492. DOI: 10.1007/s00268-020-05530-1. PMID: 32385680.",
      "Hulscher J, Irvine W, Conforti A, et al. ERNICA evidence-based guideline on surgical aspects of necrotizing enterocolitis in premature neonates. Neonatology. 2025;122(3):376-384. DOI: 10.1159/000542540. PMID: 39925108.",
      "Rossi D, Irvine W, Granström AL, et al. Updated ERNICA guidelines for the management of rectosigmoid Hirschsprung’s disease 2025. J Pediatr Gastroenterol Nutr. 2026;83(1):185-207. DOI: 10.1002/jpn3.70442. PMID: 42057764.",
      "Irvine W, Kamp LMV, Spivack O, et al. ERNICA evidence based guideline on omphalocele. Orphanet J Rare Dis. 2026;21(1). DOI: 10.1186/s13023-026-04293-7. PMID: 41794806.",
      "Kirkpatrick AW, Roberts DJ, De Waele J, et al. Intra-abdominal hypertension and the abdominal compartment syndrome: updated consensus definitions and clinical practice guidelines from the WSACS. Intensive Care Med. 2013;39(7):1190-1206. DOI: 10.1007/s00134-013-2906-z. PMID: 23673399.",
      OPR.fluid, OPR.fz + "chapters 95 and 98: acute abdomen, intraabdominal hypertension.",
      "Replacement fluid by type of loss, the 20 mL/kg/day stoma threshold, the course by operation, monitoring intervals and discharge criteria are usual practice."].join("\n")
  });
})();

(function () {
  /* ================= 4. SPINE ================= */
  addOp("postop-spine", "Post-operative Care: Spinal Surgery and Scoliosis", "para ketoP ibuP morph opDia anKet dex naloT ondP bolus10 norInf rbc rbcBig rbcMH txa cefazP", {
    hand: `>> Team | Information
> **Anesthesia** | Intraoperative MAP range and vasoactive drugs ;; Blood loss, cell salvage, products, last hemoglobin and fibrinogen ;; Intrathecal or epidural opioid: **drug, dose, time** ;; Tranexamic acid, last neuromuscular blocker and antibiotic
> **Surgeon** | Levels fused, anterior or posterior approach, osteotomy ;; **Neuromonitoring: any signal loss and recovery** ;; Dural tear, implant concerns ;; MAP target and duration, positioning, brace, drain type
> **PICU** | Joint **bedside motor examination** with the surgeon before further sedation ;; Preoperative deficit, home respiratory support, cardiac function ;; Read-back of the plan for a new deficit`,
    check: `1. **Motor and sensory examination of all limbs** on arrival, compared with the preoperative baseline.
2. **Invasive arterial pressure** at the level of the heart. Hypotension threatens spinal cord perfusion.
3. **Bleeding:** drain, dressing, hemoglobin, fibrinogen, platelets, ionized calcium. Occult loss into the wound or retroperitoneum.
4. **Respiratory reserve:** vital capacity before surgery, cough, home noninvasive ventilation. Set up the child’s own mask.
5. **Pain plan** with the pain service. Record the time at which intrathecal morphine monitoring ends.
6. **Log roll** every 2 h with two or more people. Head elevation up to 30° if the surgeon agrees.
7. **Pressure areas, eyes and brachial plexus:** inspect after prolonged prone positioning.
8. **Antibiotic** stops within 24 h. Active warming to 36 °C or more.`,
    inv: `• **On arrival:** blood gas with lactate, hemoglobin, platelets, coagulation, fibrinogen, ionized Ca²⁺, Na⁺, glucose.
• **Hemoglobin and Na⁺** again at 4–6 h and on the next morning. Repeat on day 2 if hemoglobin is below 9 g/dL.
• **Chest radiograph** after an anterior or thoracoscopic approach, central line or hypoxemia.
• **Creatine kinase** with dark urine, hyperkalemia or muscular dystrophy.
• **New deficit:** emergency MRI. CT if implant position is in question.`,
    mon: `• **Motor and sensory examination every hour for 24 h, including overnight,** then every 4 h until discharge.
• **Continuous:** arterial pressure, ECG, SpO₂. Capnography or respiratory rate for 24 h after intrathecal morphine.
• **Hourly:** drain, urine, pain, sedation.
• **Every 4 h:** abdominal distension, airway clearance.`,
    course: `>> Setting | Expected course
> **Adolescent idiopathic scoliosis** | Extubated, ward or intermediate care in many centers. Sitting on day 1
> **Neuromuscular scoliosis** | PICU 1–3 days. Greater blood loss, respiratory support, slower feeds
> **Anterior or combined approach** | Chest drain, atelectasis, more pain
> **Growing rods, tethering** | Shorter stay. Pneumothorax after a thoracoscopic approach
> **Spinal cord tumor, tethered cord** | Supine positioning if the dura was opened. Bladder function
• **Expected on day 1:** hemoglobin fall of 1–3 g/dL, facial edema, low-grade fever, reduced urine output from ADH release.`,
    why: `**The thoracic spinal cord** has a limited collateral blood supply. Distraction together with hypotension or anemia can cause ischemia hours after normal neuromonitoring.
**Lengthening of the spine** narrows the angle between the aorta and the superior mesenteric artery and can compress the duodenum.
**Neuromuscular disease** combines a weak cough, restrictive lung disease and, in muscular dystrophy, cardiomyopathy.`,
    goals: `>> Parameter | Goal
> **MAP, no deficit** | Normal for age and never below the 5th percentile. Adolescent: 65 mmHg or more for the first 24 h, or the surgeon’s target
> [0-6] **MAP, new deficit or signal loss, under 6 years** | **70–80 mmHg**
> [6-] **MAP, new deficit or signal loss, from 6 years** | **80–100 mmHg**, about 120% of baseline
> **Hemoglobin** | Transfuse below 8 g/dL or with instability. New deficit: below 10 g/dL
> **Platelets, fibrinogen** | Above 100 × 10⁹/L and above 1.5–2 g/L while bleeding
> **SpO₂** | 94% or more. Weaning of oxygen after airway clearance, not before
> **PaCO₂** | 35–45 mmHg, or the baseline value in chronic hypoventilation
> **Urine** | 0.5–1 mL/kg/h. Oliguria with good perfusion: check Na⁺ before fluid
> **Temperature** | 36–37.5 °C`,
    pain: `**Multimodal and scheduled. Maintain a child who can be examined neurologically.**
>> Component | Treatment
> **Paracetamol** | 15 mg/kg IV every 6 h (max 1 g), then PO
> **NSAID, from day 1** | Ketorolac 0.5 mg/kg IV every 6–8 h (max 30 mg), up to 48 h, then ibuprofen 10 mg/kg PO every 6–8 h (max 400 mg) ;; Only with normal renal function, bleeding controlled and surgical agreement
> **Opioid** | Patient-controlled or nurse-controlled analgesia, or morphine 0.1 mg/kg IV, titrated (max 10 mg) ;; After intrathecal morphine: **no background infusion for 24 h**
> **Muscle spasm** | Diazepam 0.05–0.1 mg/kg IV or PO every 6 h (max 5 mg), if not oversedated
> **Opioid-tolerant or refractory** | Ketamine 0.1–0.3 mg/kg/h
> **Ventilated or agitated** | Dexmedetomidine 0.2–1 mcg/kg/h
• **Change to enteral analgesia** on day 1–2.
• **Epidural catheter:** a dense or ascending motor block is a cord or hematoma emergency. Stop the infusion and image.
• **Oversedation:** naloxone 1–5 mcg/kg IV (max 100 mcg), titrated.
• **Muscular dystrophy or denervation:** no succinylcholine, no volatile anesthetic.`,
    fluid: `• **Isotonic maintenance fluid** with glucose. **No hypotonic fluid:** ADH release makes hyponatremia frequent.
• **Hypotension:** examine for bleeding first.
- Crystalloid 5–10 mL/kg IV (max 500 mL), or blood if hemoglobin is low
- Persistent: norepinephrine 0.05–0.1 mcg/kg/min. Exclude spinal shock, adrenal insufficiency and cardiomyopathy
• **Na⁺ below 135 mmol/L with euvolemia:** restrict free water. Seizure: see Hyponatremia.
• **Potassium:** rising K⁺ with dark urine suggests rhabdomyolysis.
### Nutrition and bowel
• Clear fluids when awake, advance by tolerance. Gastrostomy feeds: slow continuous rate, full volume over 1–2 days.
• Bowel regimen from day 0. Mobilize early.
• **Ileus:** reduce opioid, correct K⁺ and Mg²⁺, gastric decompression.
• **Bilious vomiting with a distended stomach, day 3–10:** superior mesenteric artery syndrome.
- Contrast study or CT, gastric decompression, left lateral or prone position
- Nasojejunal feeding beyond the obstruction, or parenteral nutrition`,
    dev: `>> Device | Care
> **Wound drain** | Hourly on day 0. Report above 5 mL/kg in 1 h, or above 3 mL/kg/h for 3 h ;; Usually removed on day 2 by the surgeon
> **Clear or increasing drain output** | Possible CSF leak. Take the drain off suction, call the surgeon
> **Negative-pressure dressing** | Seal and volume each shift
> **Chest drain, anterior approach** | See Thoracic Surgery
> **Arterial and central lines** | Remove once hemodynamically stable, usually day 1
> **Urinary catheter** | Remove on day 1–2. No void within 6 h: bladder scan. New retention can be a neurologic sign
> **Epidural or intrathecal catheter** | Pain service only. Record anticoagulant timing
> **Halo traction** | Weights free, pin sites clean, neurologic examination every hour after any change`,
    comp: `>> Complication | Recognition | First action
> **Delayed spinal cord ischemia** | New weakness or sensory level, usually within 24 h, often with hypotension | **See Red flags**
> **Epidural hematoma** | Back pain, ascending weakness, retention | Emergency MRI, evacuation
> **Implant malposition** | Radicular pain, single-root weakness | CT, surgeon
> **Ongoing hemorrhage** | Tachycardia, drain output, falling hemoglobin | Red blood cells, fibrinogen, tranexamic acid if the surgeon agrees
> **Respiratory failure** | Weak cough, atelectasis, hypercapnia | Noninvasive ventilation, assisted cough every 4 h
> **CSF leak** | Clear wound or drain fluid, postural headache | Supine, drain off suction, surgeon
> **Hyponatremia** | Headache, vomiting, seizure | Na⁺, restrict free water
> **Superior mesenteric artery syndrome** | Bilious vomiting from day 3 | Gastric decompression, imaging
> **Pancreatitis** | Epigastric pain, vomiting | Lipase, fluid, enteral feeding by tolerance
> **Rhabdomyolysis** | Dark urine, hyperkalemia, raised creatine kinase | See Rhabdomyolysis
> **Visual loss** | Painless loss on emergence | Ophthalmology, correct MAP and anemia
> **Deep surgical site infection** | Wound drainage, fever from day 5 | Culture, surgeon, antibiotics`,
    flags: `### Contact the spine surgeon immediately
• **Any new weakness, numbness, sensory level, or loss of bladder or bowel function.**
• MAP below target for more than 5–10 min despite treatment.
• Severe radicular pain, or pain out of proportion.
• Drain above 5 mL/kg in 1 h, clear fluid, or sudden cessation.
• Bilious vomiting with abdominal distension.
### New neurologic deficit
1. **Surgeon and MRI at once.** Document power by myotome, sensory level and perianal sensation.
2. **Lay flat.** Stop local anesthetic through any epidural or regional catheter.
3. **Raise MAP now:** under 6 years 70–80 mmHg, from 6 years 80–100 mmHg.
- Hypovolemia: crystalloid 5–10 mL/kg IV (max 500 mL), or red blood cells
- Then norepinephrine 0.05–0.1 mcg/kg/min, titrated to MAP
4. **Optimize delivery:** hemoglobin 10 g/dL or more, SpO₂ 95% or more, normal PaCO₂, pH, glucose and temperature.
5. **Emergency MRI,** with CT if an implant is suspect. A dense or progressive deficit goes to the operating room without waiting.
6. **Surgical options:** hematoma evacuation, reduction of correction, implant removal.
7. **Corticosteroid is not routine.** Joint decision of surgeon and intensivist.
8. Keep the MAP target for the period agreed with the surgeon. Examine every 15–30 min, then every hour.`,
    leave: `### Extubation
• Usually in the operating room or on the day of surgery.
• **Delay for:** massive transfusion with coagulopathy, FiO₂ above 40%, marked facial or tongue edema without a leak, ongoing shock.
• **Neuromuscular disease or preoperative noninvasive ventilation:** extubate directly to noninvasive ventilation, then assisted cough every 4 h.
• Examine limb power before and after extubation.
### PICU discharge
• Neurologic examination unchanged for 24 h, and no longer required every hour.
• No vasoactive infusion for 6 h or more. Hemoglobin stable on two samples.
• Oxygen or home noninvasive support at baseline. Airway clearance every 4 h or less often.
• Pain controlled with enteral analgesia or patient-controlled analgesia.
• Feeds started without vomiting.`,
    pit: `• Weakness attributed to residual anesthesia or the epidural.
• No overnight neurologic examination because the child is asleep.
• Hypotension treated with opioid reduction only, without hemoglobin or drain review.
• Benzodiazepine added to intrathecal opioid without continuous monitoring.
• Hypotonic fluid for oliguria.
• Oxygen alone for hypoventilation in neuromuscular disease.
• Repeated antiemetics for bilious vomiting after spinal lengthening.`,
    src: ["Fletcher ND, Harris H, Fabregas J, et al. Delayed-onset neurologic changes following posterior spinal fusion: a case series. J Bone Joint Surg Am. 2025;107(7):e24. DOI: 10.2106/JBJS.24.00164. PMID: 39951514 (abstract).",
      "Children’s Hospital of Philadelphia. Clinical pathways: intraoperative loss of neuromonitoring signals; neuromuscular scoliosis spinal fusion, PICU and postoperative phase: https://www.chop.edu/clinical-pathway/intraoperative-loss-of-neuromonitoring-signals",
      "Children’s Mercy Kansas City. Neuromuscular spinal fusion enhanced recovery pathway, PICU algorithm (updated 2026): https://www.childrensmercy.org/health-care-providers/evidence-based-practice/cpgs-cpms-and-eras-pathways/neuromuscular-spinal-fusion-eras/",
      "Bristol-Myers Squibb Children’s Hospital, Rutgers. Neuromuscular scoliosis clinical care pathway (2023): https://rwjms.rutgers.edu/sites/default/files/2024-04/nmpsif_clinical_care_pathway_2023.pdf",
      "Waelkens P, Alsabbagh E, Sauter A, et al. Pain management after complex spine surgery: PROSPECT recommendations. Eur J Anaesthesiol. 2021;38(9):985-994. DOI: 10.1097/EJA.0000000000001448. PMID: 34397527 (abstract, adults mainly).",
      "Fletcher ND, Glotzbecker MP, Marks M, et al. Consensus-based best practice guidelines for postoperative care following posterior spinal fusion for adolescent idiopathic scoliosis. Spine. 2017;42(9):E547-E554. DOI: 10.1097/BRS.0000000000001865. PMID: 28441684 (abstract).",
      "Badin D, Leland CR, Matsumoto H, et al. Best practice guidelines for surgical site infection in high-risk pediatric spine surgery. J Pediatr Orthop. 2022;42(10):e1008-e1017. DOI: 10.1097/BPO.0000000000002255. PMID: 36037438 (abstract).",
      "Lamport L, DiMauro JP, Johnson S, et al. Low body mass index and superior mesenteric artery syndrome following scoliosis corrective surgery. Spine Deform. 2024;12(6):1529-1543. DOI: 10.1007/s43390-024-00929-5. PMID: 39046665 (abstract).",
      OPR.padis, OPR.fluid,
      "The adolescent MAP of 65 mmHg without a deficit, fibrinogen limits, drain limits and the frequency of examination after a new deficit are usual practice. The surgeon’s target takes precedence."].join("\n")
  });

  /* ================= 5. LIVER TRANSPLANTATION ================= */
  addOp("postop-liver", "Post-operative Care: Liver Transplantation", "opHep opGan fentInf dex naloT ondP bolus10 norInf rbc rbcBig rbcMH plt pltBig ffp cryo vitk cagl d10 furo ppi nica labe", {
    hand: `>> Team | Information
> **Anesthesia** | Blood loss and products, last hemoglobin, INR, fibrinogen, platelets ;; Reperfusion syndrome, vasoactive drugs, urine output ;; Last lactate, glucose, K⁺, Ca²⁺ ;; Methylprednisolone and other induction drugs given, with times
> **Surgeon** | Graft: whole, split, reduced or living donor. **Graft-to-recipient weight ratio** ;; Cold and warm ischemia times ;; Arterial, portal and hepatic venous anastomoses, conduits, intraoperative Doppler ;; Biliary reconstruction, drains, closure under tension or patch
> **Hepatology** | Indication, ABO group, CMV and EBV status of donor and recipient ;; Immunosuppression and anticoagulation plan, first dose times
> **PICU** | Read-back: hemoglobin range, products only by agreement, Doppler times, who to call for a flow change`,
    check: `1. **Graft function:** consciousness, lactate, glucose, INR trend, bile color if a biliary drain is present.
2. **Doppler ultrasound on arrival** or within the first hours: hepatic artery, portal vein, hepatic veins.
3. **Hemodynamics:** arterial and central venous pressure, perfusion, urine. Treat hypovolemia, avoid venous congestion of the graft.
4. **Bleeding:** drains, girth, hemoglobin every 4–6 h.
5. **Coagulation: do not correct an isolated INR.** Correct active bleeding only.
6. **Bladder pressure** every 4–6 h with a large graft or tense closure.
7. **Immunosuppression, thromboprophylaxis and antimicrobials** prescribed with exact times and confirmed with the transplant team.
8. **Early extubation** if awake, stable and without a planned second look.
9. **Head elevation 30°,** gastric tube on drainage, protective precautions and strict hand hygiene.`,
    inv: `• **Every 4–6 h for 24–48 h:** blood gas with lactate, glucose, Na⁺, K⁺, ionized Ca²⁺, hemoglobin.
• **Every 6–12 h:** INR, fibrinogen, platelets, AST, ALT, bilirubin, creatinine, Mg²⁺, phosphate.
• **Doppler ultrasound:** on arrival, then daily for about 5–7 days. **Immediately** with any unexplained change.
• **Tacrolimus trough** daily. aPTT or anti-Xa with heparin.
• **CT or conventional angiography** if Doppler flow is absent or uncertain.
• **Liver biopsy** for rising enzymes after vascular and biliary causes are excluded.`,
    mon: `• **Continuous:** arterial pressure, ECG, SpO₂, central venous pressure as a trend.
• **Hourly:** consciousness, urine, drain volume and color, glucose until stable.
• **Every 4 h:** abdominal girth and tension.
• **Every shift:** wound, lines, drug interactions with tacrolimus.`,
    course: `>> Period | Expected with a functioning graft
> **Hours 0–12** | Awakening, lactate falling, glucose stable or high
> **Day 1–2** | AST and ALT peak, then decline from 24–36 h ;; INR falls without plasma ;; Capillary leak, right pleural effusion
> **Day 2–3** | Diuresis. Fluid removal starts
> **Day 3–7** | Bilirubin falls. Enteral feeds established. Biliary leak usually appears now
> **Day 5–14** | Period of risk for acute cellular rejection and arterial thrombosis
• GGT can rise for 7–10 days during bile duct recovery.`,
    why: `**The bile ducts depend on the hepatic artery alone.** Arterial thrombosis therefore causes bile duct necrosis even when the portal vein is patent.
**Procoagulant factors recover before antithrombin, protein C and protein S:** the child can bleed and thrombose with the same raised INR.
**A high hematocrit and venous congestion** reduce flow through small anastomoses.`,
    goals: `>> Parameter | Goal
> **MAP** | Normal for age. Avoid hypotension: arterial flow to the graft is pressure dependent
> **Central venous pressure** | Lowest value with adequate perfusion
> **Lactate** | Falling on every sample, normal by 24 h
> **Hemoglobin** | **8–10 g/dL** (hematocrit 25–30%). Avoid hemoconcentration
> **INR** | Falling spontaneously. No plasma without bleeding
> **Platelets** | No transfusion above 20 × 10⁹/L without bleeding or a procedure
> **Glucose** | 5–10 mmol/L (90–180 mg/dL)
> **Intra-abdominal pressure** | Below 10 mmHg
> **SpO₂** | 94% or more. Known hepatopulmonary syndrome: individual target
> **Ventilation** | Tidal volume 6–8 mL/kg, lowest effective PEEP, normal PaCO₂
> **Urine** | 1 mL/kg/h or more`,
    pain: `• **Short-acting opioid, low initial dose:** fentanyl infusion from 0.5–1 mcg/kg/h (max 5 mcg/kg/h), titrated. Clearance changes as the graft recovers.
• **Paracetamol** only if the transplant team agrees, at the reduced daily limit they set.
• **No NSAID:** renal injury and bleeding with tacrolimus.
• **Regional catheter:** only with acceptable coagulation and an anticoagulation plan.
• **Sedation if ventilated:** dexmedetomidine 0.2–1 mcg/kg/h, light target. Avoid benzodiazepine infusion.
• **Failure to awaken within hours** of stopping sedation: evaluate the graft, glucose, ammonia, Na⁺ and brain imaging. Do not attribute it to drugs alone.
• **Tremor, headache, seizure, visual change:** tacrolimus neurotoxicity or PRES. Check the level, Mg²⁺ and blood pressure.`,
    fluid: `• **Maintenance:** isotonic with glucose, total intake about two thirds of maintenance after the first 24 h.
• **Hypovolemia:** balanced crystalloid or albumin 5%, 5–10 mL/kg IV (max 500 mL), reassess after each.
• **Persistent vasodilation:** norepinephrine 0.05–0.1 mcg/kg/min. Search for sepsis, bleeding or graft failure.
• **Drain losses:** replace part of large ascitic loss with albumin 5% or balanced crystalloid, by perfusion.
• **Diuresis from day 2–3:** furosemide 0.5–1 mg/kg IV (max 40 mg).
### Electrolytes
>> Finding | Action
> **Glucose below 3.3 mmol/L (60 mg/dL)** | 10% dextrose 5 mL/kg IV (max 250 mL). Graft failure until excluded
> **Hyperglycemia** | Corticosteroid and tacrolimus effect. Reduce glucose rate, then insulin
> **Low ionized Ca²⁺** | Citrate load: calcium gluconate 10% 60 mg/kg IV (max 3 g)
> **Rising K⁺** | Graft necrosis, renal injury, tacrolimus
> **Low Mg²⁺ or phosphate** | Replace: seizure risk, liver regeneration
### Nutrition
• Enteral feeds from day 1–3 when the surgeon agrees. Roux-en-Y anastomosis: start slowly.
• Avoid prolonged fasting. Protein is **not** restricted with a functioning graft.`,
    dev: `>> Device | Care
> **Abdominal drains** | Hourly volume, color, and hemoglobin of bloody fluid ;; **Bile:** leak ;; High ascitic output: portal or hepatic venous obstruction
> **Biliary drain or stent** | Dark golden bile indicates function. Pale or absent bile: graft dysfunction or obstruction
> **Arterial line** | Not femoral if an aortic conduit was used
> **Central line** | Remove early: thrombosis and infection
> **Gastric tube** | Free drainage. No blind reinsertion after gastric or duodenal surgery
> **Abdominal patch or open abdomen** | Bladder pressure, planned closure with Doppler afterward
> **Pleural drain** | Only for a symptomatic effusion`,
    comp: `>> Complication | Recognition | First action
> **Hepatic artery thrombosis** | Rising AST and ALT, lactate or fever, or no sign at all. Absent arterial signal | **Emergency re-exploration or angiography**
> **Portal vein thrombosis** | Ascites, variceal bleeding, rising INR | Doppler, emergency thrombectomy
> **Hepatic venous outflow obstruction** | High ascitic output, tense liver, dampened venous waveform | Doppler, angioplasty or surgery
> **Primary nonfunction** | No awakening, rising lactate and INR, hypoglycemia, shock | Urgent retransplantation listing
> **Hemorrhage** | Drain blood, tense abdomen, falling hemoglobin | Correct coagulation, operating room
> **Bile leak** | Bile in the drain, fever | Surgeon, ultrasound, drainage or revision
> **Abdominal compartment syndrome** | Oliguria, high airway pressure | Open the closure, patch
> **Acute cellular rejection** | From day 5–7: rising GGT and bilirubin, fever | Exclude vascular cause, biopsy, methylprednisolone by the transplant team
> **Sepsis** | Fever or hypothermia, instability | Cultures, broad-spectrum antibiotics within 1 h, imaging
> **Bowel perforation** | Distension, enteric drain fluid, after portoenterostomy | Laparotomy
> **Acute kidney injury** | Oliguria, rising creatinine | Perfusion, tacrolimus level, abdominal pressure
> **Right phrenic nerve palsy** | Failed weaning, raised hemidiaphragm | Ultrasound, noninvasive support`,
    flags: `### Contact the transplant surgeon immediately, at any hour
• **Absent or reduced arterial or portal signal** on Doppler.
• AST or ALT that rises again after the initial decline.
• Lactate that rises, or does not fall within 6–12 h.
• Glucose below 4 mmol/L, or INR that rises without bleeding.
• New somnolence or failure to awaken.
• Bile, enteric fluid or fresh blood in a drain.
• Tense abdomen with oliguria.
### Suspected graft vascular thrombosis
1. **Surgeon, hepatology and interventional radiology at once.** Do not wait for the next laboratory result.
2. **Repeat Doppler immediately.** Absent or uncertain flow: angiography or direct exploration.
3. Correct hypotension: 5–10 mL/kg IV (max 500 mL), then norepinephrine 0.05–0.1 mcg/kg/min.
4. **Stop plasma, platelets and antifibrinolytic** unless there is life-threatening bleeding. Hematocrit no higher than 30%.
5. **Heparin** by the surgeon’s decision: before, during or after thrombectomy.
6. Glucose, blood cultures, broad-spectrum antibiotics. Nothing by mouth.
7. Graft failure: relist for urgent retransplantation, manage as Acute Liver Failure.`,
    leave: `### Extubation
• Operating room or first 24 h: awake, hemodynamically stable on minimal support, normothermic, lactate falling.
• Doppler flow confirmed. Abdominal pressure acceptable. No planned return to the operating room.
• **Expect delay with:** massive transfusion, open abdomen, preoperative encephalopathy, large graft, pulmonary edema.
### PICU discharge
• Stable Doppler flow. AST, ALT, INR and lactate improving for 24–48 h.
• No vasoactive infusion. Drain output decreasing and clear.
• Enteral feeds and enteral immunosuppression tolerated, trough level in range.
• Antithrombotic plan documented: heparin to aspirin transition, date and responsible team.
• Infection prophylaxis, isolation and drug interaction list handed over.`,
    pit: `• Plasma or platelets given for a laboratory value alone.
• Hemoglobin above 10 g/dL after generous transfusion.
• Normal enzymes regarded as proof of a patent hepatic artery.
• A missed or delayed Doppler examination during the night.
• Azole antifungal, macrolide or nicardipine started without a tacrolimus level plan.
• Large fluid boluses that congest the graft.
• NSAID for pain or fever.`,
    src: ["Perito ER, Chen JK, Danziger-Isakov LA, et al. AASLD AST NASPGHAN practice guideline on pediatric liver transplantation: posttransplant management. Liver Transpl. 2026;32(11):1554-1595. DOI: 10.1097/LVT.0000000000000939. PMID: 42329162 (abstract; its recommendations were not read. Consult the full text).",
      "Taher KW, Alhawas R, Ansary S, et al. Heparin continuous infusion for thromboprophylaxis in pediatric liver transplant recipients. Front Pediatr. 2026;14:1916517. DOI: 10.3389/fped.2026.1916517. PMID: 42620896.",
      "Voulgarelis S, Vitola B, Lerret SM, et al. Perioperative anticoagulation practices for pediatric liver transplantation. Pediatr Transplant. 2018;22(4):e13193. DOI: 10.1111/petr.13193. PMID: 29663585 (abstract).",
      "Li W, Bokkers RPH, Wildhaber BE, et al. Management of hepatic artery thrombosis and stenosis after pediatric liver transplantation. Liver Transpl. 2025;31(12):1533-1544. DOI: 10.1097/LVT.0000000000000671. PMID: 40586698 (abstract).",
      "Maue DK, Martinez M, Alcamo A, et al. Critical care and mechanical ventilation practices surrounding liver transplantation in children. Pediatr Crit Care Med. 2023;24(2):102-111. DOI: 10.1097/PCC.0000000000003101. PMID: 36278882 (abstract).",
      "Fullington NM, Cauley RP, Potanos KM, et al. Immediate extubation after pediatric liver transplantation. Liver Transpl. 2015;21(1):57-62. DOI: 10.1002/lt.24036. PMID: 25368908 (abstract).",
      OPR.fz + "chapter 97: hepatic transplantation.", "Rogers’ Handbook of Pediatric Intensive Care, 6th ed. (2022), chapter 79: acute liver failure and liver transplantation.",
      "Hemoglobin, platelet and glucose ranges, daily Doppler for 5–7 days, fluid restriction and discharge criteria are usual practice. The protocol of the transplant center takes precedence."].join("\n"),
    more: [["graftrx", "Immunosuppression, thromboprophylaxis and antimicrobials", `**The transplant team prescribes. The PICU ensures exact times, levels and interactions.**
### Immunosuppression
>> Drug | PICU points
> **Methylprednisolone, then prednisolone** | Hyperglycemia, hypertension. Never omit a dose
> **Basiliximab** | Day 0 and day 4. Used to delay tacrolimus or spare corticosteroid
> **Tacrolimus** | Enteral, every 12 h. Trough before the morning dose, target by center and by time after transplantation ;; Nephrotoxicity, hypertension, hypomagnesemia, neurotoxicity
> **Mycophenolate** | Leukopenia, diarrhea
### Tacrolimus interactions
>> Effect | Drugs
> **Level rises** | Fluconazole, voriconazole, erythromycin, clarithromycin, nicardipine, diltiazem. Diarrhea also raises the level
> **Level falls** | Phenytoin, phenobarbital, carbamazepine, rifampicin
### Heparin infusion
Only after the surgeon confirms hemostasis. **Start 10 units/kg/h, no load.** aPTT every 4 h until 40–60 s, then daily.
>> aPTT, seconds | Action
> Below 40 | 50 units/kg IV, raise the rate by 10%
> **40–60** | No change
> 61–85 | Lower the rate by 10%
> 86–120 | Stop for 1 h, restart 15% lower
> Above 120 | Stop, notify the physician
• Platelets daily. Bleeding: stop and call the surgeon.
• **Aspirin** replaces heparin once enteral intake is tolerated, by the transplant protocol.
### Infection prevention
>> Target | Usual regimen
> **Surgical site** | Broad-spectrum antibiotic for 24–48 h
> **CMV, by donor and recipient status** | Ganciclovir 5 mg/kg IV every 12 h for 5–7 days, then 5 mg/kg once daily, or enteral valganciclovir. Adjust for renal function
> **Pneumocystis** | Co-trimoxazole, started once stable
> **Candida** | Nystatin or fluconazole. Fluconazole raises tacrolimus
> **EBV** | Regular PCR, not prophylaxis`]]
  });

  /* ================= 6. KIDNEY TRANSPLANTATION ================= */
  addOp("postop-kidney", "Post-operative Care: Kidney Transplantation", "opTac opAsp opFur para morph fentInf naloT ondP bolus10 norInf rbc5 labe nica cagl insK opGan", {
    hand: `>> Team | Information
> **Anesthesia** | Intraoperative blood pressure, CVP, fluid volume and type, urine after reperfusion ;; Mannitol, furosemide, vasoactive drugs ;; Block or epidural, last opioid ;; K⁺, hemoglobin, transfusion
> **Surgeon** | Donor: living or deceased, age, size ;; Cold and warm ischemia times, number of arteries ;; Site: iliac vessels, or aorta and vena cava ;; Ureteric stent internal or external, drain, bladder capacity
> **Nephrology** | Cause of kidney failure, **risk of recurrence** ;; **Native urine output,** usual blood pressure and drugs ;; Dialysis access, dry weight, CMV and EBV status ;; Immunosuppression, thrombosis risk
> **PICU** | Read-back: **low and high blood pressure limits,** urine volume that triggers a call, fluid replacement rule, Doppler time`,
    check: `1. **Graft perfusion first:** MAP or systolic target, capillary refill, urine volume **now**.
2. **Bladder catheter patent.** A blocked catheter is the first cause of sudden anuria to exclude.
3. **Doppler ultrasound within the first hour** if not completed in the operating room.
4. **Fluid prescription in two parts:** insensible loss, plus urine replaced every hour. See Fluids.
5. **Airway:** most children are extubated. A small child with an adult graft and pulmonary edema can remain ventilated.
6. **Medications at exact times:** tacrolimus, mycophenolate, corticosteroid, basiliximab, antithrombotic, antimicrobials.
7. **Protect dialysis access.** No blood pressure cuff, cannula or venipuncture on a fistula arm.
8. **No femoral line on the graft side.** Avoid nephrotoxins and iodinated contrast.
9. **Long-acting antihypertensives:** review each one with nephrology before the next dose.`,
    inv: `• **Every 3–4 h:** blood gas with Na⁺, K⁺, ionized Ca²⁺, glucose, lactate.
• **Every 4–6 h for 24 h:** creatinine, urea, hemoglobin, HCO₃⁻, Mg²⁺, phosphate. Then every 12 h, then daily.
• **Doppler ultrasound:** first hour, and **immediately** with a fall in urine output, hematuria, graft pain or a creatinine rise.
• **Tacrolimus trough** daily from the first morning after the starting dose.
• **Urine protein-to-creatinine ratio daily** when the cause was focal segmental glomerulosclerosis.
• **Urine culture** at baseline and with fever.`,
    mon: `• **Continuous:** arterial pressure for 48–72 h, ECG, SpO₂. CVP as a trend.
• **Hourly:** urine from the graft and native kidneys, drain, cumulative balance, core-to-peripheral temperature difference.
• **Every 4 h:** graft tenderness, abdominal girth, lung examination.
• **Every 12 h:** weight in small children.`,
    course: `>> Pattern | Meaning
> **Immediate function** | Polyuria within hours. Creatinine falls every day
> **Slow function** | Urine present, creatinine falls slowly
> **Delayed function** | Dialysis required in the first week. Acute tubular necrosis is the usual cause
• **Polyuria** can exceed 10 mL/kg/h in a small child with an adult kidney.
• Native urine output continues and can mask graft anuria.
• Extubation in the operating room or within hours is usual above about 10–15 kg.`,
    why: `**An adult kidney in a small child** requires a large share of the cardiac output. Graft flow depends directly on MAP and circulating volume because autoregulation is impaired after ischemia.
**A denervated tubule recovering from ischemia** loses Na⁺, K⁺, Mg²⁺, phosphate and water.
**Rapid clearance of urea** together with hypotonic replacement lowers plasma osmolality and causes cerebral edema.`,
    goals: `>> Parameter | Goal
> **Systolic pressure** | Above the 50th percentile for the **donor’s** age. Adult donor: about 120/70 mmHg if the child tolerates it
> **MAP, small child with an adult graft** | About 65–70 mmHg, or the MAP at which the surgeon saw good graft perfusion
> **Upper limit** | 90th–95th percentile tolerated early. Treat above that, or with symptoms
> **CVP** | 6–8 mmHg (8–10 cmH₂O) as a trend. Not a target for repeated boluses
> **Urine** | Above 1.5 mL/kg/h
> **Core-to-peripheral temperature gap** | Below 2 °C
> **SpO₂** | 94% or more, no pulmonary edema
> **Na⁺ change** | No more than 0.5 mmol/L per hour
> **Hemoglobin** | Transfuse only for active bleeding, or below 8 g/dL and falling, **after nephrology agrees**`,
    pain: `• **Regional block** at closure (transversus abdominis plane), or epidural by center.
• **Paracetamol** 15 mg/kg IV every 6 h (max 1 g), scheduled.
• **Opioid by graft function:**
>> Graft | Choice
> **Functioning** | Morphine 0.1 mg/kg IV, titrated (max 10 mg), or patient-controlled analgesia
> **Delayed function** | Fentanyl infusion 0.5–1 mcg/kg/h (max 5 mcg/kg/h). Avoid morphine: active metabolites accumulate
• **No NSAID at any time.**
• **Pain over the graft** is a sign, not only a symptom: hematoma, urine leak, obstruction, thrombosis or rejection.
• **Bladder spasm:** check catheter patency first, then antispasmodic by urology.
• Laxative from day 1: constipation compresses a small pelvis.`,
    fluid: `### Hourly prescription, first 24 h
>> Part | Volume and fluid
> **1. Insensible loss** | **300–400 mL/m²/day.** Count infusions and flushes in this volume
> **2. Urine, graft plus native** | **mL for mL, every hour**
> **3. Drain** | Replace only high losses, with 0.9% saline or albumin, after discussion
### Urine replacement fluid
>> Situation | Fluid
> **Start** | Balanced crystalloid, or 0.9% saline with glucose 5%
> **Serum Na⁺ rises** | 0.45% saline with glucose 5%
> **Urine above 150 mL/h** | Guide sodium content by urine Na⁺
> **Urine above 200 mL/h or hyperglycemia** | Lower the glucose concentration
• **Do not add K⁺ by default.** Replace by level once urine is established.
• **After 24 h:** replace a decreasing share of urine as oral intake rises and creatinine falls. Agree the steps with nephrology.
• **Hypovolemia:** 0.9% saline, balanced crystalloid or albumin 5%, 5–10 mL/kg IV (max 500 mL), reassess after each.
• **Not fluid responsive and MAP below target:** norepinephrine 0.05–0.1 mcg/kg/min. No dopamine for renal protection.
### Electrolytes
>> Finding | Action
> **K⁺ above 6 mmol/L** | Calcium gluconate 10% 60 mg/kg IV (max 3 g), insulin with dextrose, dialysis with delayed function
> **Phosphate below 0.7 mmol/L** | Replace
> **Mg²⁺ below 0.45 mmol/L, or symptoms** | Replace
> **HCO₃⁻ falling with large saline volumes** | Change to balanced crystalloid or add bicarbonate`,
    dev: `>> Device | Care
> **Bladder catheter** | Hourly volume. **Accidental removal: urology now,** the ureteric anastomosis is under tension ;; Usual removal day 5–7
> **External ureteric stent** | Measure separately. Flush only by protocol: 0.9% saline 5 mL every 6 h ;; Usual removal day 5
> **Internal stent** | Remains for 4–8 weeks. Record the removal date
> **Perigraft drain** | Sudden increase: test creatinine. **Above serum creatinine: urine leak** ;; Usual removal at 48–72 h when output is minimal
> **Arterial line** | 48–72 h. Not in a fistula limb
> **Peritoneal dialysis catheter** | Capped. Drain if distended or painful. Cloudy fluid: peritonitis
> **Hemodialysis catheter** | Dialysis use only, locked`,
    comp: `>> Complication | Recognition | First action
> **Arterial thrombosis** | **Sudden anuria,** soft painless graft, rising K⁺ | Doppler, operating room within minutes
> **Venous thrombosis** | Swollen tender graft, gross hematuria, falling urine | Doppler, operating room
> **Hypovolemia** | Cool extremities, falling CVP and urine | Bolus, then reassess
> **Acute tubular necrosis** | Oliguria, preserved Doppler flow with high resistance | Avoid overload and nephrotoxins, dialysis if required
> **Urine leak** | Pain, distension, drain creatinine above serum | Bladder drainage, urology
> **Ureteric obstruction** | Hydronephrosis, clots | Flush the catheter, urology
> **Hemorrhage** | Flank swelling, falling hemoglobin | Surgeon, red blood cells
> **Abdominal compartment syndrome** | Large graft in a small child, high airway pressure | Bladder pressure, reopen the closure
> **Pulmonary edema** | Hypoxemia after large volume | PEEP, stop boluses, furosemide
> **Hypertension, PRES** | Headache, seizure, visual change | See below, tacrolimus level
> **Rejection** | Creatinine rise, fever, tenderness. Hyperacute: within minutes to hours | Nephrology, biopsy, donor-specific antibodies
> **Recurrent focal segmental glomerulosclerosis** | Nephrotic-range proteinuria within days | Plasma exchange by nephrology`,
    flags: `### Contact the transplant surgeon and nephrologist immediately
• Urine below **1.5 mL/kg/h**, or **half of the previous hour**. Sudden anuria is thrombosis until excluded.
• Gross hematuria with graft swelling or pain.
• Blood pressure outside the agreed limits.
• Dislodged or blocked bladder catheter that does not clear with one flush.
• Abdominal distension with vomiting, or a sudden change in drain output.
• K⁺ above 6 mmol/L, Na⁺ below 130 mmol/L, seizure or new headache.
### Falling urine output
1. **Catheter:** palpate or scan the bladder, flush once with sterile technique.
2. **Call at the same time. Emergency Doppler** if output stopped suddenly or does not recover within 30–60 min.
3. **Hypovolemic or below the pressure target:** 5–10 mL/kg IV (max 500 mL), reassess, norepinephrine if not fluid responsive.
4. **Well filled with flow confirmed:** furosemide 0.1–0.25 mg/kg IV (max 10 mg) after discussion with nephrology. A living-donor graft can respond with massive diuresis.
5. **Absent or reversed diastolic flow, or no flow:** operating room.
6. **Flow present, persistent oliguria:** delayed graft function. Change to insensible loss plus urine output, treat K⁺, plan dialysis with **slow fluid removal**.
### Severe hypertension
1. Treat pain, agitation, bladder distension and fluid overload first.
2. Labetalol 0.2–1 mg/kg IV (max 40 mg), if no asthma or heart failure.
3. Nicardipine 0.5–1 mcg/kg/min: **raises tacrolimus**. Request an additional level.
4. No ACE inhibitor or angiotensin receptor blocker in the first weeks. Avoid a rapid fall: the graft can thrombose.`,
    leave: `### Extubation
• Operating room for most. Otherwise when pulmonary edema has resolved, MAP is on target and the abdomen is soft.
• Full reversal of neuromuscular blockade confirmed by train-of-four, especially with delayed graft function.
### PICU discharge
• Blood pressure within the agreed limits without infusion.
• Urine output predictable. Replacement needed no more often than every 4 h.
• Na⁺, K⁺ and phosphate stable on two samples. Creatinine falling, or dialysis plan established.
• Doppler flow confirmed within the previous 24 h.
• Oral intake established and enteral immunosuppression tolerated.
• Dates documented: catheter, drain, stent, next tacrolimus level.`,
    pit: `• Normal total urine output from native kidneys while the graft is anuric.
• Furosemide before catheter patency, volume status and flow are established.
• CVP used as the only guide to boluses.
• Hypotonic replacement of massive polyuria without frequent Na⁺ measurement.
• Rapid lowering of blood pressure to the recipient’s normal value.
• Transfusion without discussion: new HLA antibodies.
• NSAID, aminoglycoside or contrast in the first days.`,
    src: ["Kidney Disease: Improving Global Outcomes (KDIGO) Transplant Work Group. KDIGO clinical practice guideline for the care of kidney transplant recipients. Am J Transplant. 2009;9 Suppl 3:S1-155. DOI: 10.1111/j.1600-6143.2009.02834.x. PMID: 19845597.",
      "NHS Greater Glasgow and Clyde, Royal Hospital for Children. Renal transplantation (paediatric): management of, version 2.1.2 (2025): https://clinicalguidelines.scot.nhs.uk/nhsggc-guidelines/nhsggc-guidelines/kidney-diseases/renal-transplantation-paediatric-management-of/",
      "Voet M, Cornelissen EAM, van der Jagt MFP, et al. Perioperative anesthesia care for the pediatric patient undergoing a kidney transplantation: an educational review. Paediatr Anaesth. 2021;31(11):1150-1160. DOI: 10.1111/pan.14271. PMID: 34379843.",
      "Voet M, Nusmeier A, Lerou J, et al. Cardiac output-guided hemodynamic therapy for adult living donor kidney transplantation in children under 20 kg. Paediatr Anaesth. 2019;29(9):950-958. DOI: 10.1111/pan.13705. PMID: 31309649.",
      "Bapistella S, Zirngibl M, Buder K, et al. Prophylactic antithrombotic management in adult and pediatric kidney transplantation: systematic review and meta-analysis. Pediatr Transplant. 2021;25(4):e14021. DOI: 10.1111/petr.14021. PMID: 33826219 (abstract).",
      OPR.fz + "chapter 76: pediatric renal transplantation.", "Pediatric Nephrology, 8th ed. (2022), chapter 80: renal transplantation, surgical and perioperative management.",
      "CVP is converted from 8–10 cmH₂O. The MAP of 65–70 mmHg, the time limit for Doppler after a fall in urine output, the K⁺ limit and discharge criteria are usual practice. The protocol of the transplant center takes precedence."].join("\n"),
    more: [["graftrx", "Immunosuppression, thromboprophylaxis and antimicrobials", `**The transplant team prescribes. One published pediatric protocol is shown as an example.**
### Immunosuppression
>> Drug | Example regimen
> **Basiliximab** | In the operating room and on day 4
> **Corticosteroid** | Methylprednisolone in the operating room, then prednisolone 60 mg/m² (max 60 mg) on day 1 with a daily taper
> **Tacrolimus** | 0.15 mg/kg PO every 12 h (max 5 mg) to start. Trough 8–12 ng/mL in the first 2 months
> **Mycophenolate mofetil** | 600 mg/m² PO every 12 h (max 1 g)
• Trough sample **before** the morning dose. Prescribe by brand and formulation.
• **Level rises:** azoles, erythromycin, clarithromycin, nicardipine, diltiazem, diarrhea. **Level falls:** phenytoin, phenobarbital, rifampicin.
### Thromboprophylaxis
>> Risk | Example regimen
> **Standard** | Aspirin 37.5 mg PO daily under 25 kg, 75 mg from 25 kg
> **High** | Low molecular weight heparin by the transplant team, started within hours if bleeding is controlled
• **High risk:** age under 5 years, donor under 5 years, nephrotic syndrome, known thrombophilia, previous graft thrombosis, multiple arteries, perioperative hypotension.
### Infection prevention
>> Target | Usual regimen
> **Surgical site** | First-generation or third-generation cephalosporin for 24–48 h
> **Pneumocystis** | Co-trimoxazole for 3–6 months
> **CMV, unless both are seronegative** | Valganciclovir for at least 3 months, or ganciclovir 5 mg/kg IV every 12 h then daily if enteral intake is not possible. Adjust for eGFR
> **Candida** | Nystatin or clotrimazole for 1–3 months`]]
  });
})();

/* ================= The three first chapters, on the same headings ================= */
(function () {
  var G = PATHWAY_CONTENT["postop-general"], N = PATHWAY_CONTENT["postop-neurosurgery"], T = PATHWAY_CONTENT["tracheostomy-care"], D = DEPTH;
  function has(c, k) { return c.extra.some(function (x) { return x[0] === k; }); }
  function add(c, l) { l.forEach(function (x) { x[2] = OPLEAD(x[2]); if (has(c, x[0])) throw Error("section twice: " + x[0]); }); c.extra = l.concat(c.extra); c.std = 1; }
  function swap(o, k, a, b) { if (String(o[k]).indexOf(a) < 0) throw Error("postop text not found: " + a); o[k] = o[k].split(a).join(b); }
  function part(c, k) { return c.extra.filter(function (x) { return x[0] === k; })[0]; }

  /* ---------- General ---------- */
  G.std = 1;
  G.presentation = `### Who needs the PICU
• Long operation, large blood loss, or fluid shifts.
• Airway surgery, or a difficult airway.
• Cardiac, pulmonary, neuromuscular or metabolic disease.
• Severe sleep apnea, or a syndrome with airway narrowing.
• Young infant at risk of apnea: born at term and under **46 weeks** postmenstrual age, or born preterm and under **54 weeks**.
### Expected course
>> Period | Usual findings
> **Hours 0–6** | Awakening, rewarming, pain. Residual opioid and neuromuscular blocker effect
> **Day 1** | Low-grade fever, reduced urine output from ADH release, capillary leak, ileus
> **Day 2–3** | Fluid mobilization and diuresis, falling analgesic requirement
> **From day 3** | Enteral intake established. New fever or tachycardia requires a cause
### Not expected
• Progressive tachycardia, cool extremities, a tense abdomen, or pain out of proportion.`;
  D["postop-general"].n = `>> Parameter | Goal
> **MAP and heart rate** | Normal for age, capillary refill 2 s or less
> **SpO₂** | 94% or more with the lowest effective FiO₂
> **PaCO₂** | 35–45 mmHg, or the preoperative baseline
> **Ventilation** | Tidal volume 6–8 mL/kg, plateau 28 cmH₂O or less, head elevation 30°
> **Lactate** | Falling
> **Urine** | 0.5–1 mL/kg/h, higher in infants
> **Temperature** | 36–37.5 °C
> **Hemoglobin** | Above 7 g/dL when stable. Active bleeding: by hemodynamics
> **Glucose** | 4–10 mmol/L (72–180 mg/dL)
> **Infant at risk of apnea** | Monitor until **12 h** pass without apnea`;
  D["postop-general"].a = `### Extubation
• Normothermic, awake, hemodynamically stable, with adequate strength and cough.
• Full reversal of neuromuscular blockade. FiO₂ 40% or less.
• No planned return to the operating room within 24 h.
• **Risk of airway edema:** dexamethasone 0.5 mg/kg IV every 6 h (max 10 mg), first dose at least 6 h before.
### PICU discharge
• No vasoactive infusion, and respiratory support that the ward can provide.
• Bleeding excluded: stable hemoglobin, decreasing drain output.
• Pain controlled with ward-level analgesia. After naloxone: observe for at least 1 h without recurrence.
• Daily review completed: airway, lines, drains, catheter and antibiotics no longer required are removed.
• Written plan: diet, activity, wound care, medications, suture removal, follow-up and escalation criteria.
• Opioid for 5 days or more: taper plan.`;
  swap(part(G, "pain"), 2, "### Pain\nUse an age-appropriate scale", "### Pain\nAnalgesia first, then sedation only if still required. Use an age-appropriate scale");
  swap(part(G, "pain"), 2, "### Epidural or nerve block", "### Sedation\n• Extubated: treat pain, hypoxemia, urinary retention and anxiety before any sedative.\n• Ventilated: define a target score every day. Start dexmedetomidine 0.2–1 mcg/kg/h once analgesia is adequate.\n### Epidural or nerve block");
  PATH_LIMITS["postop-general"] += " dex dexExt";
  part(G, "ops")[2] = `Each operation below has its own chapter with the same headings.
>> Operation | Chapter
> **Airway, tonsils, neck** | ENT and Airway Surgery
> **New tracheostomy** | Tracheostomy Care
> **Lung, chest wall, esophagus, diaphragm** | Thoracic Surgery
> **Bowel, abdominal wall, liver resection** | Abdominal and Gastrointestinal Surgery
> **Scoliosis, spine** | Spinal Surgery and Scoliosis
> **Brain, shunt, skull** | Neurosurgery
> **Liver or kidney graft** | Liver Transplantation, Kidney Transplantation
> **Heart and great vessels** | Post Cardiac Surgery section
### Other operations
>> Operation | Monitor for
> **Kidney or bladder** | Catheter clot obstruction ;; Post-obstructive diuresis
> **Limb or cast** | Pain, pulse, perfusion, motor and sensory function. Early cast splitting
> **Large soft tissue or tumor resection** | Bleeding, fluid shifts, tumor lysis, catecholamine crisis with neuroblastoma or pheochromocytoma`;

  /* ---------- Neurosurgery ---------- */
  add(N, [["handover", "Handover", `**Examine the child together at the bedside before further sedation.**
>> Team | Information
> **Anesthesia** | Preoperative GCS, pupils and limb power ;; Airway, last opioid, sedative and neuromuscular blocker ;; Mannitol or hypertonic saline, last Na⁺ and glucose ;; Blood loss, products, blood pressure range
> **Surgeon** | Structures involved, expected deficits ;; **Drain: type, level, output limit** ;; Corticosteroid, antiseizure medication ;; Blood pressure target, positioning, dural closure
> **PICU** | Read-back: findings that require immediate CT ;; Sodium plan, imaging date, contact number`],
    ["pain", "Analgesia", `**A comfortable child who can be examined.**
>> Step | Treatment
> **Scheduled** | Paracetamol 15 mg/kg IV or PO every 6 h (max 1 g)
> **Rescue** | Morphine 0.05 mg/kg IV (max 5 mg), then neurologic examination and SpO₂
> **Agitation or ventilation** | Dexmedetomidine 0.2–1 mcg/kg/h: arousable for examination
> **NSAID** | Only if the surgeon agrees
> **Nausea** | Ondansetron 0.1 mg/kg IV every 8 h (max 4 mg)
• **Before each dose:** GCS and pupils. New or progressive headache is not treated as pain alone.
• **Interrupt sedation** at least daily, and at any change, unless ICP is uncontrolled.
• **Midazolam infusion:** seizure or refractory ICP only.`],
    ["fluids", "Fluids", `• **0.9% saline,** with glucose if required, at full maintenance. **No hypotonic fluid.** Avoid balanced solutions with a low sodium content in cerebral edema.
• **Hypotension** lowers cerebral perfusion: 0.9% saline 5–10 mL/kg IV (max 500 mL), then a vasoactive drug. Examine the wound and drain for bleeding.
• **Na⁺** every 6 h for 48 h. Target 140–150 mmol/L with cerebral edema.
• **Urine above 4 mL/kg/h, or below 0.5 mL/kg/h:** serum Na⁺ and urine osmolality now. See Sodium and water disorders.
• **Glucose** 4–10 mmol/L (72–180 mg/dL).
• **CSF losses:** count as output, replace with 0.9% saline when the surgeon requests.
• **Feeding:** after posterior fossa surgery only after swallow assessment. Laxative to avoid straining.`],
    ["lines", "Drains", `>> Device | Care
> **External ventricular drain** | Zero at the tragus, relevel after each movement. See External ventricular drain
> **Subdural or subgaleal drain** | Hourly volume. Suction only if ordered: CSF overdrainage
> **Lumbar drain** | Hourly limit from the surgeon. Clamp before any change of position
> **ICP monitor** | Waveform, calibration, dressing. ICP above 20 mmHg for 5 min: act
> **New shunt** | Flat or graded elevation by the surgeon. No pressure on the valve
> **Wound** | Inspect for CSF: clear fluid, halo on the dressing
> **Arterial line** | Transducer at the tragus when cerebral perfusion pressure is calculated`]]);
  N.presentation = N.presentation.replace("### Expected recovery", "### Expected course");
  D["postop-neurosurgery"].n = `>> Parameter | Goal
> **MAP** | Within 20% of the preoperative value, or normal for age. Surgeon’s target takes precedence
> **Cerebral perfusion pressure, with ICP monitoring** | 40–50 mmHg or more, by age. ICP below 20 mmHg
> **SpO₂** | 94% or more
> **PaCO₂** | 35–40 mmHg
> **Na⁺** | 135–145 mmol/L. Cerebral edema: 140–150 mmol/L
> **Glucose** | 4–10 mmol/L (72–180 mg/dL)
> **Temperature** | 36–37.5 °C. Treat fever actively
> **Hemoglobin** | Above 7 g/dL when stable, higher with bleeding or raised ICP
` + "\n" + D["postop-neurosurgery"].n.split("\n").map(function (l) { return /^(•|>|#)/.test(l) ? l : "• " + l; }).join("\n");
  D["postop-neurosurgery"].a = `### Extubation
• GCS at baseline or improving, obeying commands or purposeful for age.
• Effective cough, gag and swallow. **Posterior fossa surgery:** test before removing the tube.
• ICP controlled, no planned imaging under anesthesia.
• Syndromic craniosynostosis: with the airway team, in daytime.
### PICU discharge
• Neurologic examination at baseline or stable for 24 h, required no more often than every 4 h.
• No seizure for 24 h on enteral treatment.
• Na⁺ stable on two samples, no vasopressin infusion.
• Drain removed, or a ward trained in its management.
• Wound dry. Swallow assessment completed.
### Then
` + D["postop-neurosurgery"].a.split("\n").map(function (l) { return /^(•|>|#|-)/.test(l) ? l : "• " + l; }).join("\n");

  /* ---------- Tracheostomy ---------- */
  add(T, [["handover", "Handover", `**The person who placed the tube stays until the emergency plan is read back.**
>> Team | Information
> **Anesthesia** | Mask ventilation and laryngoscopic view ;; Last sedative, opioid and neuromuscular blocker ;; Pneumothorax or bleeding during the procedure
> **Surgeon** | Technique: open, matured, starplasty or percutaneous ;; Tube: brand, size, length, cuff ;; **Stay sutures: left and right** ;; **Can the child be intubated from above?** ;; Date and person for the first change
> **PICU** | Read-back: suction depth, first and second emergency step ;; Airway sign and kit in place`],
    ["pain", "Analgesia", `• **Paracetamol** 15 mg/kg IV or enteral every 6 h (max 1 g), scheduled for 48–72 h.
• **Opioid:** morphine 0.1 mg/kg IV, titrated (max 10 mg), or fentanyl 1–3 mcg/kg/h if ventilated.
• **First week:** dexmedetomidine 0.2–1 mcg/kg/h to limit head movement. Define the target score every day.
• **Neuromuscular blockade** only for a very unstable tract or airway, for the shortest time.
• **Agitation is a sign of tube obstruction** until the tube is checked. Do not sedate first.
• After the first tube change: wean sedation, screen for withdrawal after 3–5 days of opioid or benzodiazepine.`],
    ["fluids", "Fluids", `• **Isotonic maintenance fluid** until enteral feeds are established, usually within 24 h.
• **Enteral tube feeds** at the preoperative regimen, head elevation 30–45°. Pause for the tube change.
• **Hydration and humidification** determine secretion viscosity. Avoid diuretic excess and anticholinergic drugs without an indication.
• **Oral feeding** only after swallow assessment.
• **Electrolytes** with long-term diuretic treatment: K⁺, Na⁺ and HCO₃⁻. Metabolic alkalosis suppresses ventilatory drive.`],
    ["lines", "Drains", `>> Device | Care
> **Tracheostomy tube** | Size, length and suction depth on the bed sign. See Tube and cuff
> **Cuff** | 20 cmH₂O or less, checked every 8 h. Deflate when not required
> **Stay sutures** | Taped left and right. Remove after the first or second change
> **Ties** | One finger beneath. Two people for each change
> **Humidifier** | Heated circuit in the first week
> **Speaking valve** | **Never with an inflated cuff**
> **Emergency kit** | At the bedside and with every transport`]]);
  D["tracheostomy-care"].n = `>> Parameter | Goal
> **SpO₂ and PaCO₂** | Individual target, set before the operation
> **Capnography** | Continuous waveform while ventilated
> **Ventilator leak** | Below 20–30%. A sudden change indicates displacement
> **Cuff pressure** | 20 cmH₂O or less
> **Suction** | 80–120 mmHg for 5–10 s, to the tube tip only
> **Blood pressure** | Normal for age. New hypotension after bag ventilation: pneumothorax
> **First tube change** | Day 3–7, then every 1–2 weeks
> **Tubes at the bedside** | Same size and one size smaller`;
  D["tracheostomy-care"].a = `### Weaning of respiratory support
• Sedation is stopped after the first tube change. Then lower ventilator support in steps, with daily trials off the ventilator if the lung disease allows.
### PICU discharge
• First tube change completed without difficulty.
• Stable ventilator settings on a device that the ward can manage, for several days.
• Suction no more often than every 2–4 h. No obstruction in the previous 48 h.
• Emergency kit, airway sign and trained staff on the ward.
### Then
` + D["tracheostomy-care"].a.split("\n").map(function (l) { return "• " + l; }).join("\n");
  [["postop-general", G], ["postop-neurosurgery", N], ["tracheostomy-care", T]].forEach(function (x) { ["handover", "pain", "fluids", "lines"].forEach(function (k) { if (!has(x[1], k)) throw Error(x[0] + " without " + k); }); });
})();

/* ================= Algorithms ================= */
(function () {
  addAlgo("postop-airway", "Respiratory distress after airway surgery", `
* Stridor, desaturation or loss of the CO₂ waveform after ENT or airway surgery
> 100% oxygen, head midline, call **ENT and anesthesia**. Read the airway sign
? Fresh oral blood? || Yes || Upright, suction the mouth, operating room ;; **Tranexamic acid 250–500 mg nebulized (max 500 mg)** if ENT agrees ;; Shock: red blood cells 20 mL/kg (max 4 units) || No
? Neck swelling? || Yes || **Hematoma: open the wound at the bedside** ;; Crepitus: lowest effective airway pressure || No
? Intubated? || Yes || Suction to the measured depth, check depth and CO₂ ;; Obstructed or displaced: rescue plan || No
> **Epinephrine 1 mg/mL, 0.5 mL/kg nebulized (max 5 mL)** and dexamethasone 0.5 mg/kg IV (max 10 mg)
? Pink frothy secretions or bilateral infiltrates? || Yes || Negative-pressure pulmonary edema: CPAP || No
% Failing || Single-stage reconstruction | Most experienced operator, videolaryngoscope, same or smaller tube, no force || Stent in place | **Ventilate through the tracheostomy** || Tracheostomy | See Tracheostomy Care
! Bradypnea with somnolence: naloxone 1–5 mcg/kg IV (max 100 mcg), titrated
= Stridor resolved for 24 h after reconstruction, or 4–6 h after other operations, before PICU discharge`);

  addAlgo("postop-thoracic", "Sudden deterioration after thoracic surgery", `
* Hypoxemia, hypotension or rising airway pressure after thoracic surgery
> 100% oxygen. Hand ventilate gently. Drain unclamped, unkinked, below the chest
? Absent breath sounds with hypotension? || Yes || **Tension pneumothorax: decompress before imaging** || No
? Drain above 5 mL/kg in 1 h, or sudden cessation with tachycardia? || Yes || **Hemothorax:** surgeon, red blood cells 20 mL/kg (max 4 units), operating room || No
? Tube displaced or obstructed? || Yes || Capnography, depth, suction to the tube tip only || No
% Large air leak || After lung resection | Affected side down, low PEEP and tidal volume, bronchoscopy || After esophageal repair | Saliva in the drain: **anastomotic leak.** Stop feeds, antibiotics
? Weak cough from pain? || Yes || Check the regional block, scheduled paracetamol 15 mg/kg (max 1 g), physiotherapy || No
? Failed weaning? || Yes || Diaphragm ultrasound for phrenic nerve palsy ;; Bronchoscopy for tracheomalacia || No
! Reintubation after esophageal atresia repair: most experienced operator, lowest mask pressure. Never replace the trans-anastomotic tube
= Air leak absent for 24 h, lung expanded, minimal output: drain removal with the surgeon`);

  addAlgo("postop-abdominal", "Deterioration after abdominal surgery", `
* Tachycardia, hypotension, oliguria or rising lactate after abdominal surgery
> Perfusion, abdomen, stoma, drains, hemoglobin, blood gas. **Notify the surgeon early**
? Hemorrhage? || Yes || **Red blood cells 20 mL/kg (max 4 units)** with plasma and platelets, operating room || No
> Balanced crystalloid 5–10 mL/kg IV (max 500 mL), reassess after each
? Tense abdomen? || Yes || **Bladder pressure.** Above 10 mmHg with new organ dysfunction: decompression with the surgeon || No
? Dusky stoma, bloody stool or lactate rising without cause? || Yes || **Bowel ischemia: immediate laparotomy** || No
? Bile, enteric fluid or pus in a drain, or fever from day 3? || Yes || Stop feeds, cultures, piperacillin-tazobactam 100 mg/kg IV (max 3 g), imaging || No
? Hypotension persists? || Yes || Norepinephrine 0.05–0.1 mcg/kg/min ;; Echocardiography, adrenal insufficiency || No
? After Hirschsprung surgery: explosive stool, distension, lethargy? || Yes || **Enterocolitis:** IV fluid, broad-spectrum antibiotics, washout by the surgical team || No
! Nothing per rectum after pull-through without the surgeon
= Lactate falling, neutral balance after 48 h, enteral feeds within 24–48 h if stable`);

  addAlgo("postop-spine", "New neurologic deficit after spinal surgery", `
* New weakness, sensory level or sphincter dysfunction after spinal surgery
> **Spine surgeon now.** Lay flat. Power by myotome, sensory level, perianal sensation
? Local anesthetic running through an epidural or regional catheter? || Yes || Stop it. Do not wait for recovery before imaging || No
% MAP target || [0-6] Under 6 years | **70–80 mmHg** || [6-] From 6 years | **80–100 mmHg**, about 120% of baseline
? MAP below target? || Yes || Crystalloid 5–10 mL/kg IV (max 500 mL) or blood ;; **Norepinephrine 0.05–0.1 mcg/kg/min**, titrate || No
? Hemoglobin below 10 g/dL? || Yes || Red blood cells || No
> SpO₂ 95% or more, normal PaCO₂, pH, glucose and temperature
> **Emergency MRI.** CT if an implant is suspect
? Dense or progressive deficit? || Yes || **Operating room without waiting for MRI** || No
% Cause || Epidural hematoma | Evacuation || Implant or overcorrection | Revision or removal || Ischemia, no compression | Maintain the MAP target, discuss implant removal
! Corticosteroid is not routine. Joint decision with the surgeon
= Examine every 15–30 min, then hourly. Keep the MAP target for the agreed period`);

  addAlgo("postop-liver", "Graft dysfunction after liver transplantation", `
* Rising AST, ALT, lactate or INR, hypoglycemia, or failure to awaken
> **Transplant surgeon now.** Glucose, blood gas, INR, hemoglobin, tacrolimus level
> **Doppler ultrasound immediately**
? Arterial or portal flow absent, reduced or uncertain? || Yes || **Angiography or re-exploration** ;; Stop plasma and platelets unless bleeding. Heparin by the surgeon || No
? Hemorrhage or tense abdomen? || Yes || Red blood cells, correct coagulation, bladder pressure, operating room || No
? High ascitic output with a dampened venous waveform? || Yes || Hepatic venous outflow obstruction: angioplasty or surgery || No
? No awakening, shock and rising INR with patent vessels, first 48 h? || Yes || **Primary nonfunction: urgent retransplantation listing** || No
? Bile in the drain, or dilated ducts? || Yes || Drainage or surgical revision || No
? Fever or instability? || Yes || Cultures, broad-spectrum antibiotics within 1 h, abdominal imaging || No
? GGT and bilirubin rising from day 5? || Yes || Biopsy for rejection, treatment by the transplant team || No
! Do not give plasma for an isolated INR. Hemoglobin 8–10 g/dL
= Lactate and INR falling without plasma, daily Doppler with stable flow`);

  addAlgo("postop-kidney", "Falling urine output after kidney transplantation", `
* Urine below 1.5 mL/kg/h, or half of the previous hour
> **Call the surgeon and nephrologist now.** Subtract native urine output
? Bladder catheter blocked? || Yes || Flush once with sterile technique. Not cleared or dislodged: urology || No
? Sudden anuria, hematuria, or graft swelling or pain? || Yes || **Emergency Doppler. No flow: operating room** || No
? Hypovolemia, or pressure below target? || Yes || 5–10 mL/kg IV (max 500 mL), reassess ;; Not fluid responsive: norepinephrine 0.05–0.1 mcg/kg/min || No
> Doppler if urine has not recovered within 30–60 min
% Doppler || Hydronephrosis or collection | Urology: obstruction or urine leak || Flow present | Acute tubular necrosis, drug toxicity or rejection || Absent flow | **Operating room**
? Well filled with flow confirmed? || Yes || Furosemide 0.1–0.25 mg/kg IV (max 10 mg) after discussion || No
? K⁺ above 6 mmol/L, or pulmonary edema? || Yes || Treat K⁺, PEEP, dialysis with slow fluid removal || No
! No NSAID, aminoglycoside or contrast. Replace insensible loss plus urine output only
= Tacrolimus level, donor-specific antibodies and biopsy if function does not recover`);
})();
