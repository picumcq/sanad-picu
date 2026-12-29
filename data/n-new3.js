"use strict";
/* Version 1.37, third group: bedside procedures, ultrasound, donor care and end of life. */
(function () {
  var SCCM = "Comprehensive Critical Care: Pediatric, 3rd ed. SCCM; 2025.", HLH = "Harriet Lane Handbook, 24th ed., 2026.", FZB = "Fuhrman and Zimmerman's Pediatric Critical Care, 6th ed., 2022.";
  SYSTEMS.push({ id: "care", name: "Procedures & Care", icon: "🩺" });
  Object.assign(LIMITS, {
    ddVaso: ["Vasopressin, donor diabetes insipidus", "0.5 milliunits/kg/h IV", "Titrate to urine 2–4 mL/kg/h", "Fuhrman and Zimmerman 6th ed., Table 20.2"],
    ddT4: ["Levothyroxine, donor", "1–5 mcg/kg IV once, then 0.8–1.4 mcg/kg/h", "20 mcg", "Fuhrman and Zimmerman 6th ed., Table 20.2; infusion max 20 mcg/h"],
    ddMp: ["Methylprednisolone, donor", "20–30 mg/kg IV once daily", "2 g", "Fuhrman and Zimmerman 6th ed., Table 20.2; cap usual practice"],
    eolMo: ["Morphine, dyspnea or pain at end of life", "0.05–0.1 mg/kg IV, repeat every 10–15 min to comfort", "No ceiling when titrated to symptoms", "AAP 2017 principle; dose Harriet Lane 2026"],
    eolMi: ["Midazolam, agitation at end of life", "0.05–0.1 mg/kg IV, repeat every 10–15 min to comfort", "No ceiling when titrated to symptoms", "AAP 2017 principle; dose Harriet Lane 2026"]
  });
  var size = [["#/calc/tube-line-sizes", "ruler", "Equipment sizes", "Catheter, drain and tube sizes for this patient"]];

  addPath("central-line", "care", "Central Venous Catheter Insertion", "psfIV pskIV pslid", {
    presentation: `**Indications:**
- Vasoactive or irritant infusions, unreliable peripheral access
- Central venous monitoring, dialysis or plasma exchange
- Parenteral nutrition above 12.5% dextrose
**Do not delay resuscitation for a central line:** start vasoactive drugs by a peripheral or intraosseous route.
**Relative contraindications at a site:** infection, thrombosis, distorted anatomy, planned cavopulmonary surgery (preserve the neck veins).`,
    differentials: `>> Site | For and against
> **Right internal jugular** | Straight route, best for ultrasound ;; Avoid with raised ICP if positioning is not tolerated, and in single-ventricle palliation
> **Femoral** | Safest in coagulopathy or respiratory failure, no pneumothorax ;; Thrombosis; soiling
> **Subclavian** | Comfortable, lower infection risk ;; Pneumothorax; not compressible, avoid in coagulopathy and dialysis candidates
> **Brachiocephalic, ultrasound** | Large target in small infants ;; Experienced operator`,
    investigations: `Platelets, PT and aPTT when bleeding risk is suspected. Usual threshold: platelets above 20–50 × 10⁹/L for a compressible site.
**Ultrasound before draping:** patency, size, relation to the artery, lung sliding.
After: radiograph for tip position and pneumothorax, or ultrasound.`,
    treatment: `1. **Prepare:** consent, time-out, ultrasound with sterile cover, catheter size and depth, monitoring, an assistant for the airway.
2. **Analgesia and sedation:** lidocaine at the site; ketamine or fentanyl by the sedation chapter.
3. **Full barrier precautions:** cap, mask, sterile gown and gloves, full-body drape, 2% chlorhexidine in alcohol, 30 s and dry.
4. **Position:**
>> Site | Position
> Internal jugular | Head down 15–20°, shoulder roll, head turned slightly
> Femoral | Hip slightly flexed and externally rotated, roll under the pelvis; puncture 1–2 cm below the inguinal ligament
> Subclavian | Head down, neutral head, arm adducted
5. **Real-time ultrasound puncture.** Follow the needle tip.
6. **Guidewire without resistance, ECG on.** Ectopy: withdraw the wire 1–2 cm. **Never release the wire.**
7. **Confirm the wire is in the vein before dilating:** ultrasound in two planes, or transduce pressure.
8. **Small skin incision, dilate only the skin and tissue,** not the vein. Insert the catheter, remove the wire, aspirate and flush every lumen.
9. **Tip:** upper body at the junction of the superior vena cava and right atrium; femoral between L2 and L5, away from the renal veins.
10. **Secure, sterile transparent dressing.** Document site, depth, attempts, wire removed, tip position.
11. **Every day:** can it be removed? Maintenance bundle in the CLABSI chapter.`,
    escalation: `• Three failed attempts, or 20–30 min: change operator or site.
• **Arterial puncture by needle:** remove, press 10 min. **Artery dilated or cannulated: leave the catheter in place, call vascular surgery.**
• Sudden hypotension: tension pneumothorax, tamponade, hemothorax, arrhythmia, air embolism.
• Air embolism: left lateral, head down, 100% oxygen, aspirate the catheter.`,
    pitfalls: `• Dilating before confirming venous position.
• Catheter tip inside the right atrium in a neonate: perforation and tamponade.
• Neck vein lines in a child awaiting Glenn or Fontan.
• Dialysis catheter too small for the prescribed flow.
• Lost guidewire.`,
    sources: `${SCCM} (Central venous access: technique and tip position.)
Singh Y, Tissot C, Fraga MV, et al. International evidence-based guidelines on Point of Care Ultrasound (POCUS) for critically ill neonates and children issued by the POCUS Working Group of the European Society of Paediatric and Neonatal Intensive Care (ESPNIC). Crit Care. 2020;24(1):65. DOI: 10.1186/s13054-020-2787-9. PMID: 32093763.
${HLH}`, extra: [["cvsize", "Size and depth", "**Catheter diameter below one third of the vein diameter** on ultrasound.\n• Right internal jugular depth, first estimate: up to 100 cm tall, height ÷ 10 − 1 cm; above 100 cm, height ÷ 10 − 2 cm.\n• Confirm the tip by imaging. The estimate is not the final position.", size]]
  }, { n: `Tip: superior vena cava and right atrial junction.
Femoral tip: L2–L5.
Attempts: three per operator.`, m: `ECG, SpO₂ and BP throughout. Limb perfusion hourly for 6 h after a femoral line.
Radiograph before hypertonic or vasoactive infusion unless urgent.`, w: `Children have small, mobile, collapsible veins that overlie the artery, so blind puncture fails or enters the artery more often than in adults.`, a: `Review need daily and remove early.
Swollen limb or lost lumen: Doppler ultrasound for thrombosis.` });

  addAlgo("central-line", "Safe central line insertion", `
* Central access required
? Shock without access? || Yes || **Intraosseous or peripheral vasoactive drug first** || No
% Site || Coagulopathy or respiratory failure | Femoral || Single-ventricle pathway | Femoral, preserve neck veins || Otherwise | Right internal jugular, ultrasound
> Consent, time-out, size and depth, analgesia, full barrier, chlorhexidine
> Real-time ultrasound puncture, guidewire with ECG on
? Wire confirmed in the vein? || No || **Do not dilate.** Remove, press 10 min || Yes
> Dilate, catheter, **wire out**, aspirate and flush every lumen
? Artery dilated or cannulated? || Yes || Leave in place, vascular surgery || No
? Sudden hypotension or desaturation? || Yes || Pneumothorax, tamponade, hemothorax or air embolism: ultrasound now || No
> Radiograph or ultrasound: tip and lung
= Documented tip, sterile dressing, daily review of need`);

  addPath("lumbar-puncture", "care", "Lumbar Puncture", "psfIV pskIV pslid", {
    presentation: `**Indications:** suspected meningitis or encephalitis, subarachnoid hemorrhage with normal CT, inflammatory or metabolic disease, opening pressure, intrathecal treatment.
**Never delay antibiotics or acyclovir for the procedure.**
**Post-procedure headache:** within 72 h, worse upright.`,
    differentials: `>> Reason | Do first
> **Raised ICP:** GCS below 13 or falling, abnormal pupils, Cushing response, papilledema, focal deficit | Treat ICP, imaging
> **Cardiorespiratory instability** | Stabilize
> **Recent prolonged seizure** | Wait until recovery of consciousness
> **Platelets below 50 × 10⁹/L**, INR above 1.4 or anticoagulant | Correct, discuss
> **Infection at the site, spinal mass or cord compression** | Alternative diagnosis route
• A normal CT does not exclude raised ICP.`,
    investigations: `**Send:** tube 1 culture and Gram stain, tube 2 glucose and protein, tube 3 cell count, tube 4 PCR, and store one tube.
Paired serum glucose **before** the procedure.
Add by indication: lactate, HSV and enterovirus PCR, oligoclonal bands, autoimmune antibodies, amino acids, cytology.
Normal values by age are in the Meningitis chapter and CSF calculator.`,
    treatment: `1. **Check:** neurologic examination, contraindications, platelets if a bleeding risk exists. Consent, time-out.
2. **Analgesia:** topical anesthetic 30–60 min before, sucrose in an infant, lidocaine 1% to the skin and interspinous tissue. Sedation by the sedation chapter.
3. **Position:**
- Lateral with hips and knees flexed, shoulders and hips aligned; or sitting
- **Do not flex the neck of an infant:** airway obstruction
- SpO₂ and ECG on
4. **Level: L3–L4 or L4–L5,** at the line joining the iliac crests. Newborn: L4–L5. Ultrasound helps in infants and obesity.
5. **Full asepsis:** mask, sterile gloves, chlorhexidine, drape.
6. **Needle with stylet,** atraumatic tip if available:
>> Age | Needle
> [0-2] Under 2 years | 22 G, 38 mm (1.5 inch)
> [2-12] 2–12 years | 22 G, 64 mm (2.5 inch)
> [12-] Over 12 years | 20–22 G, 90 mm (3.5 inch)
7. **Insert in the midline, bevel parallel to the fibers, aimed at the umbilicus.** Advance until loss of resistance, remove the stylet and look for CSF.
8. **Opening pressure** first, lateral, legs extended: normal up to 28 cmH₂O in a child.
9. **Collect by drip, 8–10 drops per tube.** Do not aspirate.
10. **Replace the stylet before withdrawing.** Sterile dressing.
11. **Afterwards:** mobilize as able; bed rest does not prevent headache.`,
    escalation: `• **Deterioration during or after: stop.** Head 30°, 3% saline or mannitol, CT, neurosurgery.
• New leg weakness, back pain or retention: spinal hematoma, urgent MRI.
• Two failed attempts: change operator, ultrasound or fluoroscopy.
• Persistent headache beyond 72 h: hydration, analgesia, caffeine; epidural blood patch by anesthesia.`,
    pitfalls: `• Lumbar puncture in shock or falling consciousness.
• Hyperflexion of a sick infant.
• Interpreting a traumatic tap by a correction formula: treat if in doubt.
• Needle without a stylet: epidermoid tumor.
• Serum glucose taken after the procedure.`,
    sources: `${HLH} (Procedures: lumbar puncture.)
${SCCM}
Baxter B, Evans J, Morris R, et al. Neonatal lumbar puncture: are clinical landmarks accurate? Arch Dis Child Fetal Neonatal Ed. 2016;101(5):F448-F450. DOI: 10.1136/archdischild-2015-308894. PMID: 26785857.\nNeedle length by age and the platelet threshold follow Harriet Lane; opening pressure limit is the accepted pediatric upper normal.`, extra: []
  }, { n: `Level L3–L4 or L4–L5. Platelets above 50 × 10⁹/L.
Opening pressure: up to 28 cmH₂O normal in children, lateral position.
Volume: 8–10 drops, about 0.5 mL, per tube.`, m: `SpO₂, heart rate and color throughout, particularly in infants.
Neurologic observations hourly for 4 h.`, w: `The cord ends at L1–L2 in children and at L3 in newborns, so puncture below L3 avoids it.
Rapid pressure loss below an obstructed or swollen brain allows herniation`, a: `Follow Gram stain and cell count the same hour. Adjust antimicrobials.` });

  addAlgo("lumbar-puncture", "Is lumbar puncture safe now?", `
* CSF needed
? Infection suspected? || Yes || **Antibiotics and acyclovir first** if any delay || No
? Shock, respiratory failure or recent prolonged seizure? || Yes || Defer, stabilize || No
? GCS below 13 or falling, focal signs, papilledema or abnormal pupils? || Yes || **Defer.** Treat ICP, imaging ;; Normal CT does not exclude raised ICP || No
? Platelets below 50 × 10⁹/L, coagulopathy or site infection? || Yes || Correct or defer || No
> Serum glucose, topical and local anesthetic, SpO₂ and ECG
> L3–L4 or L4–L5, stylet needle, midline toward the umbilicus. No neck flexion in an infant
> Opening pressure, then 4 tubes of 8–10 drops. Replace the stylet
? Two failed attempts? || Yes || Change operator, ultrasound || No
? Deterioration? || Yes || Stop. Head 30°, hyperosmolar therapy, CT || No
= Samples sent, observations hourly for 4 h`);

  addPath("chest-drain", "care", "Chest Drain Insertion & Care", "psfIV pskIV pslid", {
    presentation: `**Indications:** pneumothorax with symptoms or on positive pressure ventilation, moderate or large effusion, empyema, hemothorax, chylothorax, after needle decompression.
**Tension pneumothorax: decompress first,** see that chapter.
**Caution:** coagulopathy, adhesions, diaphragmatic hernia, bulla mistaken for pneumothorax.`,
    differentials: `### Drain type
>> Collection | Drain
> **Air, or thin fluid** | Small-bore Seldinger or pigtail, 6–12 Fr
> **Empyema** | Small-bore with fibrinolytic
> **Hemothorax, thick clot, large air leak** | Larger surgical drain, blunt dissection
---
### The drain has stopped
>> Sign | Cause and action
> **No oscillation** | Kink, clot, or lung fully expanded: check tubing, radiograph
> **Continuous bubbling** | Air leak, or a side hole outside the chest: clamp briefly at the skin to locate
> **Sudden rise in blood** | Vessel injury: crossmatch, surgery`,
    investigations: `**Ultrasound:** confirm and mark the collection, diaphragm and safe depth, in the position of insertion.
Platelets above 50 × 10⁹/L and INR below 1.5 for an elective drain.
Pleural fluid: appearance, pH, glucose, LDH, protein, cell count, culture and PCR; triglyceride if milky.
Radiograph after insertion and after removal.`,
    treatment: `1. **Consent, time-out, correct side** confirmed on imaging. Assistant for the airway, analgesia and sedation, lidocaine down to the pleura (**max 4 mg/kg**).
2. **Position:** arm above the head, slightly rotated.
3. **Site: 4th–5th intercostal space, anterior to the mid-axillary line,** within the safe triangle, or as marked by ultrasound.
- **Never below the nipple line without ultrasound**
4. **Enter above the rib.** The vessels run below the rib above.
5. **Seldinger:** aspirate air or fluid, guidewire, dilate with a depth guard, advance the drain until all side holes are inside.
- Direct **anteriorly and apically for air, posteriorly and basally for fluid.**
- Blunt dissection technique for a large drain. **No trocar.**
6. **Connect to an underwater seal** below chest level. Suction −10 to −20 cmH₂O only for a persistent leak or incomplete expansion.
7. **Large effusion: limit to 10–20 mL/kg (max 1,000 mL) in the first hour,** then clamp for 1 h, to prevent re-expansion pulmonary edema.
8. **Secure with a suture and two-point dressing.** No purse-string.
9. **Regular analgesia,** physiotherapy, mobilize.
10. **Never clamp a bubbling drain.**
11. **Remove when:**
- No air leak for 24 h, output below about 1–2 mL/kg/day of clear fluid, lung expanded
- Pull at end-expiration or on positive pressure breath, seal, radiograph`,
    escalation: `• Blood above 20 mL/kg at insertion or above 3 mL/kg/h: surgery, massive transfusion.
• Persistent large air leak beyond 48–72 h: thoracic surgery.
• Cough, chest pain and hypoxemia during drainage: stop, re-expansion edema.
• Accidental removal: occlusive dressing, observe for tension, replace if required.`,
    pitfalls: `• Drain placed through the diaphragm, liver or spleen without ultrasound.
• Side hole outside the pleura: surgical emphysema.
• Bottle lifted above the chest.
• Clamping during transport.
• Inadequate analgesia: atelectasis.`,
    sources: `${SCCM} (Thoracentesis and thoracostomy tube.)
${FZB}
${HLH}
Drainage limit in the first hour and removal criteria are usual practice.`, extra: [["cdsize", "Drain size for this patient", "Choose by the collection first, then by size.", size]]
  }, { n: `Safe triangle: lateral pectoralis, lateral latissimus dorsi, nipple line.
Suction −10 to −20 cmH₂O.
First hour: 10–20 mL/kg at most.`, m: `Hourly: oscillation, bubbling, volume, color, pain score, SpO₂.
Radiograph after insertion, change in condition, and removal.`, w: `The pleural pressure is negative
The underwater seal acts as a one-way valve
Positive pressure ventilation converts a small leak into tension if the drain is clamped`, a: `Follow-up radiograph in 2–6 weeks.
No air travel until resolution is confirmed.` });

  addAlgo("chest-drain", "Pleural air or fluid", `
* Pneumothorax or pleural effusion
? Tension: hypotension, absent air entry? || Yes || **Needle decompression now**, then drain || No
> Ultrasound: side, depth, diaphragm. Platelets, INR
% Collection || Air, thin fluid | Small-bore Seldinger, 6–12 Fr || Empyema | Small-bore, then alteplase || Blood or large leak | Larger drain, blunt dissection
> Analgesia, asepsis, **4th–5th space, above the rib**, within the safe triangle
> Air: anterior and apical. Fluid: posterior and basal. Underwater seal
? Large effusion? || Yes || 10–20 mL/kg (max 1,000 mL) in the first hour, then clamp 1 h || No
! Never clamp a bubbling drain
? No oscillation, or worse? || Yes || Kink, clot or displacement: ultrasound, radiograph || No
? Blood above 3 mL/kg/h, or air leak beyond 48–72 h? || Yes || Thoracic surgery || No
= Lung expanded, no leak for 24 h, low output: remove, radiograph`);

  addPath("pocus", "care", "Bedside Ultrasound in Shock & Hypoxemia", "bolus10 norInf epiInf", {
    presentation: `**Use when** the answer changes the next 10 minutes: undifferentiated shock, cardiac arrest, sudden hypoxemia, difficult access, oliguria.
**Focused questions only.** It does not replace formal echocardiography, particularly in congenital heart disease.
**In cardiac arrest:** record during compressions, interpret in the rhythm check, no pause above 10 s.`,
    differentials: `>> Shock | Heart, IVC and lung
> **Hypovolemic** | Small, hyperdynamic ventricle ;; Collapsed IVC ;; A-lines
> **Distributive** | Hyperdynamic ;; Small or normal IVC ;; A-lines, or focal B-lines in pneumonia
> **Cardiogenic** | Reduced contractility, dilated ;; Distended IVC ;; Diffuse bilateral B-lines
> **Tamponade** | Effusion, right-sided diastolic collapse ;; Distended IVC without variation
> **Pulmonary embolism or PH** | Dilated right ventricle, septal flattening ;; Distended IVC ;; A-lines
> **Tension pneumothorax** | Displaced heart ;; Distended IVC ;; **No lung sliding, no lung pulse**`,
    investigations: `>> Sign | Meaning
> **Sliding with A-lines** | Normally aerated lung
> **No sliding** | Pneumothorax, apnea, main bronchus intubation, pleurodesis
> **Lung point** | Confirms pneumothorax
> **B-lines, 3 or more in a space** | Interstitial edema, bronchiolitis, pneumonia
> **Consolidation with air bronchograms** | Pneumonia; static bronchograms suggest atelectasis
> **Anechoic space above the diaphragm** | Effusion; septations suggest empyema`,
    treatment: `1. **State the question** aloud, choose the probe: linear for lung, vessels and small infants; phased array for the heart; curved for the abdomen.
2. **Shock sequence, under 3 min:**
>> Step | View and question
> **1. Pericardium** | Subcostal: effusion with collapse?
> **2. Left ventricle** | Parasternal and subcostal: function poor, normal or hyperdynamic?
> **3. Right ventricle** | Apical: larger than the left, septum flat?
> **4. IVC** | Subcostal: collapsed or distended?
> **5. Lungs** | Both anterior chests: sliding, B-lines, effusion?
> **6. Abdomen** | Right and left upper quadrant, pelvis: free fluid?
3. **Act on the pattern,** then repeat after each intervention.
4. **Fluid decision:** collapsed IVC and hyperdynamic ventricle support fluid. B-lines, distended IVC or poor function: stop fluid, vasoactive drug.
5. **Sudden hypoxemia on the ventilator:** sliding on both sides? Unilateral absence: withdraw the tube if deep, otherwise pneumothorax.
6. **Tube confirmation:** bilateral sliding and diaphragm movement add to, and never replace, CO₂ detection.
7. **Raised ICP screen:**
- Optic nerve sheath, 3 mm behind the globe: above 4 mm under 1 year or above 4.5–5 mm in an older child suggests raised ICP
- Supportive only
8. **Bladder:** depth × width × height × 0.5 for volume; empty bladder with oliguria is not obstruction.
9. **Save images and document** the question, views, answer and limits.`,
    escalation: `• Formal echo the same day for: any abnormal finding, known or suspected congenital disease, neonate, or discordance with the examination.
• Tamponade or tension pneumothorax with collapse: drain without waiting for formal imaging.
• Free fluid after trauma in an unstable child: operating room.
• Uncertain image: say so, call a second operator.`,
    pitfalls: `• Treating the IVC as a number: positive pressure, high PEEP and right heart disease distend it.
• Absent sliding equated with pneumothorax: check tube depth.
• Negative trauma scan taken as exclusion of solid organ injury in children.
• Prolonging the pulse check during CPR.
• Missing coarctation, obstructed veins or coronary anomaly on a focused scan.`,
    sources: `Singh Y, Tissot C, Fraga MV, et al. International evidence-based guidelines on Point of Care Ultrasound (POCUS) for critically ill neonates and children issued by the POCUS Working Group of the European Society of Paediatric and Neonatal Intensive Care (ESPNIC). Crit Care. 2020;24(1):65. DOI: 10.1186/s13054-020-2787-9. PMID: 32093763.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.
${SCCM}
Di Sarno L, Caroselli A, Pansini V, et al. Lung ultrasound in children: principles, techniques, and clinical applications. Diagnostics (Basel). 2026;16(19):3079. DOI: 10.3390/diagnostics16193079. PMID: 42882234.
Ammirabile A, Buonsenso D, Di Mauro A. Lung ultrasound in pediatrics and neonatology: an update. Healthcare (Basel). 2021;9(8):1015. DOI: 10.3390/healthcare9081015. PMID: 34442152.
Colares PFB, Mafort TT, Sanches FM, et al. Thoracic ultrasound: a review of the state-of-the-art. J Bras Pneumol. 2024;50(4):e20230395. DOI: 10.36416/1806-3756/e20230395. PMID: 39356907.
Gaspar HA, Morhy SS. The role of focused echocardiography in pediatric intensive care: a critical appraisal. Biomed Res Int. 2015;2015:596451. DOI: 10.1155/2015/596451. PMID: 26605333.
Di Nicolò P, Tavazzi G, Nannoni L, et al. Inferior vena cava ultrasonography for volume status evaluation: an intriguing promise never fulfilled. J Clin Med. 2023;12(6):2217. DOI: 10.3390/jcm12062217. PMID: 36983218.
Toquica Gahona CC, Watts A, Patel KV. Transthoracic M-mode echocardiography demonstrating cardiac tamponade. Cureus. 2021;13(12):e20106. DOI: 10.7759/cureus.20106. PMID: 34993044. (Images; adult patient.)
Hamed M, Karuppaswamy V. Hemopericardium following norovirus gastroenteritis in a child: an uncommon presentation. Cureus. 2025;17(10):e93767. DOI: 10.7759/cureus.93767. PMID: 41189868. (Images.)
Optic nerve sheath limits vary between studies.`, extra: []
  }, { n: `IVC: judge collapse and distension, not one diameter.
B-lines: 3 or more in one intercostal space are abnormal.
Pause for imaging in CPR: under 10 s.`, m: `Repeat after each fluid bolus or change in vasoactive drug.
Compare with lactate, perfusion and liver edge.`, w: `Air reflects ultrasound, so normal lung shows only artifact. Fluid in the interstitium creates vertical artifacts, the B-lines.`, a: `Image review with cardiology or radiology. Credentialing by the unit program.` }, { also: ["cardiovascular"] });

  addAlgo("pocus", "Focused scan in shock", `
* Undifferentiated shock or sudden hypoxemia. State the question
> Subcostal view first
? Pericardial effusion with collapse? || Yes || **Drain now** || No
? Lung sliding absent on one side? || Yes || Tube too deep: withdraw ;; Otherwise **pneumothorax:** decompress if unstable || No
% Left ventricle || Poor | Stop fluid, inotrope, ECG, troponin, formal echo || Hyperdynamic | Hypovolemia or vasodilation: check IVC || Normal | Look at the right ventricle
? Right ventricle dilated, septum flat? || Yes || Pulmonary embolism or pulmonary hypertension pathway || No
% IVC and lungs || Collapsed, A-lines | Fluid 10 mL/kg (max 500 mL), rescan || Distended or diffuse B-lines | No fluid, vasoactive drug
? Trauma or abdominal distension? || Yes || Free fluid: surgery ;; Negative scan does not exclude injury || No
= Repeat after each intervention. Formal echo the same day if abnormal`);

  addPath("organ-donor", "care", "Care of the Potential Organ Donor", "ddVaso ddT4 ddMp norInf", {
    presentation: `**Begins only after death by neurologic criteria is declared** by the national protocol
Or after a decision to withdraw treatment, where donation after circulatory death is permitted
**Clinical and donation roles stay separate:** the treating team declares death; the donation coordinator (SCOT in Saudi Arabia) discusses donation.
**Expect:** catecholamine surge, then vasodilation; diabetes insipidus; hypothermia; loss of anterior pituitary function; pulmonary edema; coagulopathy.`,
    differentials: `| Problem | Cause | First action |
| Hypotension | Vasodilation, polyuria, ventricular dysfunction | Volume, vasopressin, echo |
| Polyuria above 4 mL/kg/h | Diabetes insipidus, glucose, mannitol | Vasopressin, replace water |
| Na⁺ above 155 mmol/L | Untreated diabetes insipidus | Enteral or IV water |
| Hypoxemia | Edema, atelectasis, aspiration | Recruitment, PEEP 8–10 |
| Arrhythmia | K⁺, Mg²⁺, hypothermia, surge | Correct, short-acting drugs |
| Hypothermia | Loss of regulation | Active warming |`,
    investigations: `Blood group, virology and tissue typing by the donation program.
Every 2–4 h: blood gas, lactate, Na⁺, K⁺, glucose, ionized Ca²⁺.
Every 6–12 h: CBC, coagulation, creatinine, liver function, troponin.
Echo after stabilization and repeated. Chest radiograph, bronchoscopy if lungs are considered.
Cultures of blood, urine and respiratory secretions.`,
    treatment: `1. **Notify the donation program early.** Report every possible donor. Continue full intensive care.
2. **Family care continues,** with one named clinician, privacy, spiritual support and time.
3. **Targets:**
>> Domain | Target
> **MAP** | Normal for age, minimum vasoactive drug
> **Urine output** | 1–3 mL/kg/h
> **Na⁺** | 135–150 mmol/L
> **Glucose** | 4–10 mmol/L (70–180 mg/dL)
> **PaCO₂, SpO₂** | 35–40 mmHg, above 95%
> **Temperature** | 36–37.5 °C
> **Hemoglobin** | Above 70–90 g/L by the program
4. **Circulation:** restore volume with balanced crystalloid **10 mL/kg IV (max 500 mL)**, then **vasopressin**, then norepinephrine or dopamine by echo.
5. **Diabetes insipidus:** **vasopressin 0.5 milliunits/kg/h IV**, titrated to urine 2–4 mL/kg/h. Replace excess urine with hypotonic fluid without dextrose.
6. **Lung protection:** tidal volume 6–8 mL/kg, PEEP 8–10 cmH₂O, recruitment after every disconnection, head elevation, suction.
7. **Hormone therapy** if unstable, by the program:
>> Hormone | Dose
> **Methylprednisolone** | 20–30 mg/kg IV (max 2 g)
> **Levothyroxine** | 1–5 mcg/kg IV (max 20 mcg), then 0.8–1.4 mcg/kg/h (max 20 mcg/h) ;; Correct K⁺ and glucose first
8. **Active warming,** treat infection, blood products for bleeding, platelets above 75 × 10⁹/L before recovery.
9. **Maintain dignity,** eye care, positioning and parental presence.`,
    escalation: `• Escalating vasoactive support or falling function: repeat echo in 6–12 h; function often recovers.
• Cardiac arrest: CPR by the program and family agreement.
• Coroner or police case: inform the authority early; donation is often still possible.
• Family declines: withdraw organ support respectfully, continue bereavement care.`,
    pitfalls: `• Raising donation in the conversation in which death is explained.
• Reducing care after declaration.
• Dextrose fluid to replace urine: hyperglycemia and more polyuria.
• Judging the heart on one early echo during the catecholamine surge.
• Not reporting because a child seems unsuitable: the program decides.`,
    sources: `Kotloff RM, Blosser S, Fulda GJ, et al. Management of the Potential Organ Donor in the ICU: Society of Critical Care Medicine/American College of Chest Physicians/Association of Organ Procurement Organizations Consensus Statement. Crit Care Med. 2015;43(6):1291-1325. DOI: 10.1097/CCM.0000000000000958. PMID: 25978154.
Beckman EJ. Management of the Pediatric Organ Donor. J Pediatr Pharmacol Ther. 2019;24(4):276-289. DOI: 10.5863/1551-6776-24.4.276. PMID: 31337990.
${FZB} (Chapter 20, Table 20.2.)
Follow the national program (SCOT) for consent, declaration and allocation.`, extra: []
  }, { n: `Vasopressin 0.5 milliunits/kg/h. Urine 1–3 mL/kg/h. Na⁺ below 155 mmol/L.
Lung: tidal volume 6–8 mL/kg, PEEP 8–10 cmH₂O.`, m: `Arterial and central venous pressure, core temperature, hourly urine.
Electrolytes and glucose every 2–4 h.`, w: `Brainstem death removes sympathetic tone, vasopressin, thyroid and cortisol drive, and temperature control.
Each is replaceable, which is why active management restores organ function`, a: `Bereavement follow-up, outcome letter from the program, staff debrief.` });

  addAlgo("organ-donor", "After death by neurologic criteria", `
* Death declared by the national protocol and explained to the family
> **Notify the donation program.** Donation is discussed separately by the coordinator
? Family agrees? || No || Withdraw organ support with dignity, bereavement care || Yes
> Arterial line, core temperature, active warming to 36–37.5 °C
? Hypotension? || Yes || Crystalloid 10 mL/kg IV (max 500 mL) ;; Vasopressin, then norepinephrine by echo || No
? Urine above 4 mL/kg/h? || Yes || **Vasopressin 0.5 milliunits/kg/h IV**, replace water ;; Na⁺ below 155 mmol/L || No
> Lung protection: 6–8 mL/kg, PEEP 8–10 cmH₂O, recruitment
? Unstable on vasoactive drugs? || Yes || Methylprednisolone 20–30 mg/kg IV (max 2 g) ;; Levothyroxine 1–5 mcg/kg IV (max 20 mcg), by the program || No
> Echo repeated in 6–12 h: function often recovers
= Targets reached, transfer to the operating room, family supported throughout`);

  addPath("end-of-life", "care", "End-of-Life Care & Withdrawal of Life Support", "eolMo eolMi psgly dexExt", {
    presentation: `**Consider a goals-of-care meeting when:**
- Treatment no longer achieves its aim
- Two or more organ failures progress
- Severe irreversible brain injury
- The burden exceeds the benefit
**Early palliative care** runs beside full treatment: symptom control, family support, clear information.
**Decisions are shared** between senior clinicians and parents, within national law, hospital policy and religious guidance.`,
    differentials: `>> Question | Confirm
> **Is the prognosis certain enough?** | Diagnosis, confounders removed, second senior opinion
> **Is anything reversible?** | Sedation, metabolic cause, untreated pain
> **What matters to the family?** | Hopes, faith, siblings, place of care
> **Is there agreement in the team?** | Nursing and all specialties heard
> **Is donation or an autopsy relevant?** | Program or authority informed
• **Disagreement:** time, second opinion, ethics committee, religious advisor. Continue current treatment meanwhile.`,
    investigations: `Stop monitoring, blood tests and imaging that no longer guide care.
Record: diagnosis, prognosis, who attended, what was decided, **which treatments stop, which continue, and resuscitation status.**
Review active infusions: neuromuscular blockade must have worn off (train-of-four 4 of 4) before ventilator withdrawal.`,
    treatment: `1. **Family meeting:**
- Private room, senior physician and bedside nurse, interpreter
- Ask what they understand, give a clear warning, use the word "die", then **silence**
- One clear recommendation
2. **Write the plan** and inform the whole team. Name a lead for each shift.
3. **Prepare the family:** what they will see, breathing pattern, color change, and that the time to death is uncertain, minutes to days.
4. **Prepare the room:** quiet, monitors off or silenced, parents may hold the child, siblings, memory making, prayer or religious rites, position facing Qibla if wished.
5. **Symptom control before withdrawal,** titrated to signs of distress:
>> Symptom | Treatment
> **Pain or dyspnea** | Morphine **0.05–0.1 mg/kg IV**, repeat every 10–15 min, then infusion ;; On an opioid infusion already: bolus equal to 1–2 h of the infusion
> **Agitation** | Midazolam **0.05–0.1 mg/kg IV**, repeat every 10–15 min
> **Secretions** | Glycopyrrolate **0.004–0.01 mg/kg IV (max 0.2 mg)**, reposition
> **Stridor expected** | Dexamethasone **0.5 mg/kg IV (max 10 mg)** 6 h before
6. **Intention is relief of suffering, never to hasten death.** Document the sign treated with each dose.
7. **Sequence of withdrawal:** stop feeds and fluids if burdensome, stop vasoactive drugs, reduce FiO₂ to 0.21, then ventilation:
- **Extubation** if comfort can be assured, or **reduction of support** over 10–30 min with the tube in place.
8. **Stay present.** Reassess every 5–10 min. Physician immediately available.
9. **After death:** confirm, time, allow unhurried time, wash and dress with the family, respect religious practice and prompt burial where required.
10. **Complete:** certificate, authority notification when required, primary physician informed, bereavement contact, team debrief.`,
    escalation: `• Distress despite three boluses: double the bolus, increase the infusion, palliative care or anesthesia at the bedside.
• Conflict within the team or with the family: ethics committee before any withdrawal.
• Suspected abuse or unexplained death: authority informed before devices are removed.
• Survival after withdrawal: palliative plan, ward or home.`,
    pitfalls: `• Phrases such as "nothing more can be done". Care continues; its aim changes.
• Withdrawing ventilation while neuromuscular blockade persists.
• Escalating doses without documented distress.
• Asking parents to decide alone.
• Leaving the bedside after extubation.`,
    sources: `Derrington S, Broden Arciprete EG, Lin MC, et al. Society of Critical Care Medicine 2026 Guidelines on the Care and Management of Pediatric and Neonatal Intensive Care Patients at the End of Life. Pediatr Crit Care Med. 2026;27(4):518-536. DOI: 10.1097/PCC.0000000000003914. PMID: 41860325. (Abstract read.)
Weise KL, Okun AL, Carter BS, et al. Guidance on Forgoing Life-Sustaining Medical Treatment. Pediatrics. 2017;140(3):e20171905. DOI: 10.1542/peds.2017-1905. PMID: 28847979.
Cremer R, de Saint Blanquat L, Birsan S, et al. Withholding and withdrawing treatment in pediatric intensive care. Update of the GFRUP recommendations. Arch Pediatr. 2021;28(4):325-337. DOI: 10.1016/j.arcped.2021.03.004. PMID: 33875345.
${SCCM} (Ethics and end-of-life care.)
${FZB}
National law, hospital policy and religious guidance take precedence.`, extra: []
  }, { n: `Reassess comfort every 5–10 min.
Repeat a bolus every 10–15 min until settled.
Train-of-four 4 of 4 before ventilator withdrawal.`, m: `Signs of distress: tachypnea, retraction, grimace, moaning, restlessness. Not heart rate or SpO₂ alone.`, w: `Opioids titrated to distress relieve air hunger without shortening life when dosed to symptoms. This is the principle of double effect.`, a: `Bereavement call in 2–6 weeks, meeting to discuss findings and genetics.
Support for siblings and staff.` });

  addAlgo("end-of-life", "From goals of care to a peaceful death", `
* Treatment no longer achieves its aim, or burden exceeds benefit
> Confirm prognosis with a second senior opinion. Remove confounders
> **Family meeting:** understanding, honest prognosis, one clear recommendation
? Agreement? || No || Time, second opinion, ethics committee, religious advisor ;; Continue current treatment || Yes
> Written plan: what stops, what continues, resuscitation status
? Donation or legal notification relevant? || Yes || Inform the program or authority first || No
? Neuromuscular blocker given? || Yes || **Wait for train-of-four 4 of 4** || No
> Prepare the family and room, monitors silenced, parents hold the child
> **Morphine 0.05–0.1 mg/kg IV** for dyspnea or pain, **midazolam 0.05–0.1 mg/kg IV** for agitation
> Stop vasoactive drugs, FiO₂ to 0.21, then ventilation
? Distress? || Yes || Repeat every 10–15 min, double if three boluses fail ;; Document the sign treated || No
= Family supported, unhurried time after death, bereavement follow-up`);
})();
