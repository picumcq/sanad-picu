"use strict";
/* Algorithms for the remaining chapters, part 1: respiratory, cardiovascular, neurology. Each one restates the steps, doses and limits of its own page in decision order.
   Line format: see n-algos.js. Doses must match the page; tools/test.js checks it. */
function addAlgo(id, title, t) {
  var c = PATHWAY_CONTENT[id]; if (!c) throw Error("algorithm without a page: " + id);
  c.extra = (c.extra || []).concat([["algo", "Algorithm", { ids: [id], title: title, src: "the treatment, escalation and sources of this page. The sequence is a teaching layout.", t: t }]]); // js/app.js places it after the treatment card
}
(function () {
  /* ================= RESPIRATORY ================= */
  addAlgo("bronchiolitis", "Bronchiolitis: stepwise respiratory support", `
* Infant with coryza, cough, tachypnea, crackles or wheeze
! Apnea, exhaustion or altered consciousness: bag-mask ventilation, PICU
> Minimal handling, head elevation. Nasal suction only if secretions obstruct
? SpO₂ below target? || Yes || Target 92% or above: under 6 weeks, or cardiac, pulmonary or other comorbidity ;; Healthy, from 6 weeks: oxygen if persistently below 90% || No
? Respiratory rate above 60, or feeding below 50–75% of usual? || Yes || Nasogastric feeds, or IV fluid at two-thirds maintenance ;; Monitor sodium || No
? Increasing work of breathing or oxygen requirement? || No || Continue supportive care ;; No routine bronchodilator, corticosteroid or antibiotic || Yes
> **HFNC 2 L/kg/min.** Reassess within 60 min
? Apnea, rising CO₂, or SpO₂ below 92% on HFNC? || Yes || **CPAP 5–7 cmH₂O** in PICU or intermediate care || No
? Recurrent apnea, exhaustion, or pH below 7.25 on CPAP? || Yes || Intubate ;; Long expiratory time, permissive hypercapnia || No
= Wean support as oxygen and work of breathing improve. Deterioration after day 5: reassess for bacterial superinfection`);

  addAlgo("status-asthmaticus", "Status asthmaticus: escalation of therapy", `
* Severe wheeze, accessory muscle use, unable to speak or feed
! Silent chest, somnolence, cyanosis or rising PaCO₂: prepare for intubation, senior operator
> Oxygen to SpO₂ 94–98%. Salbutamol and ipratropium nebulized every 20 min, 3 doses
> **Corticosteroid early:** prednisolone 1–2 mg/kg PO (max 60 mg), or methylprednisolone 2 mg/kg IV (max 80 mg)
? Improved after 1 h? || Yes || Space salbutamol, continue corticosteroid || No
> Continuous salbutamol 0.5 mg/kg/h (max 30 mg/h). **Magnesium sulfate 25–75 mg/kg IV (max 2 g)** over 20 min
? Inadequate response? || No || Continue, reassess every 30–60 min || Yes
> **PICU.** Salbutamol 15 mcg/kg IV (max 250 mcg) over 10 min, then 1–2 mcg/kg/min. ECG and K⁺
% Persistent severe obstruction || Fatigue, protected airway | BiPAP while infusions continue || Refractory | Aminophylline, if not on theophylline ;; Discuss ketamine infusion
? Exhaustion, falling GCS or refractory hypoxemia? || Yes || **Ketamine 1–2 mg/kg IV**, cuffed tube ;; Low rate, long expiratory time, permissive hypercapnia || No
! Hypotension after intubation: disconnect to allow exhalation, fluid 10 mL/kg (max 500 mL), exclude pneumothorax
= Wean the IV infusion first, then space the nebulizers. Refractory: early ECMO referral`);

  addAlgo("pards", "PARDS: stepwise ventilation and escalation", `
* Acute hypoxemia with new parenchymal infiltrate, within 7 days of an insult
> Treat the cause. Calculate OI or OSI
? Invasively ventilated? || No || High flow or noninvasive support with early reassessment ;; Worsening oxygenation or work of breathing: intubate || Yes
> **Tidal volume 6–8 mL/kg** predicted weight, plateau 28 cmH₂O or less, driving pressure 15 or less
> Titrate PEEP by the PEEP–FiO₂ table, usually 10–15 cmH₂O in moderate to severe disease
? Plateau or driving pressure above the limit? || Yes || Tidal volume 4–6 mL/kg ;; Accept hypercapnia to pH 7.20 ;; Plateau to 32 only with reduced chest wall compliance || No
% SpO₂ target || Mild or moderate | 92–97% || Severe, PEEP optimized | Accept below 92%, not below 88%
> Fluid balance neutral to negative once resuscitated. Enteral nutrition, head elevation 30°
? Sudden desaturation or hypotension? || Yes || Tube displacement, obstruction, pneumothorax, equipment ;; Before any increase in pressure || No
? OI 16 or above despite optimization? || Yes || Deep sedation, then neuromuscular blockade ;; Consider prone positioning ;; Echo: iNO only for documented pulmonary hypertension ;; **Notify the ECMO center** || No
? OI above 40, pH below 7.15 with refractory hypoxemia, or severe air leak? || Yes || **ECMO referral:** VV, or VA with cardiac failure || No
= Reduce FiO₂, then PEEP. Daily extubation readiness assessment`);

  addAlgo("upper-airway", "Stridor: croup or epiglottitis", `
* Acute stridor. Calm, upright, held by the parent. No throat examination
! Exhaustion, cyanosis or silent stridor: anesthesia and ENT immediately, bag-mask ventilation
% Pattern || Barking cough, coryza, hoarse voice | **Croup:** continue below || Toxic, drooling, tripod position | **Epiglottitis:** straight to the operating room ;; Inhalational induction, tracheostomy backup || Toxic, purulent secretions, no response to epinephrine | **Bacterial tracheitis:** see that chapter
> Croup: **dexamethasone 0.6 mg/kg PO/IV (max 16 mg)**
? Stridor at rest, or marked retractions? || No || Observe. Discharge when no stridor at rest || Yes
> **Nebulized epinephrine 1 mg/mL, 0.5 mL/kg (max 5 mL)**, driven by oxygen
> Observe for at least 2–3 h: symptoms can recur when the effect ends
? Repeat dose needed within 2 h, or fatigue? || Yes || PICU ;; Controlled intubation in the operating room, smaller tube || No
> Epiglottitis, airway secured: ceftriaxone 50 mg/kg IV daily (max 2 g)
= Extubate when an air leak returns`);

  addAlgo("foreign-body", "Suspected foreign body aspiration", `
* Sudden choking, or unexplained unilateral wheeze or air trapping
% Cough || Effective | Encourage coughing. **No physical intervention** || [0-1] Ineffective, conscious infant | 5 back blows, 5 chest thrusts, repeat || [1-] Ineffective, conscious child | 5 back blows, 5 abdominal thrusts, repeat || Unconscious | **CPR** ;; Remove only a visible object
! No blind finger sweep
? Obstruction relieved, or partial from the start? || No || Direct laryngoscopy, Magill forceps ;; Front-of-neck access if oxygenation is impossible || Yes
> NPO, calm, upright, parent present, continuous monitoring
? Hypoxemia, stridor at rest or altered consciousness? || Yes || **Operating room immediately** with ENT and anesthesia || No
> Chest radiograph if stable. **A normal radiograph does not exclude a foreign body**
> Rigid bronchoscopy under general anesthesia
? Significant edema, or multiple passes? || Yes || Dexamethasone 0.6 mg/kg IV (max 16 mg) ;; PICU or intermediate care || No
= Symptoms persist: repeat bronchoscopy for a retained fragment`);

  addAlgo("pneumonia-empyema", "Pneumonia with pleural effusion", `
* Pneumonia with persistent fever, respiratory distress or reduced air entry
> Oxygen to SpO₂ 92% or above, cultures, **ceftriaxone 50 mg/kg IV daily (max 2 g)**
? S. aureus, MRSA or necrotizing disease suspected? || Yes || Add clindamycin 13 mg/kg IV q8h (max 900 mg), or vancomycin || No
> **Chest ultrasound:** size, septations, consolidation
? Effusion under 10 mm and improving? || Yes || Antibiotics, no drain. Repeat the ultrasound if not improving || No
? Septated, loculated or frank pus? || No || Small-bore drain, 12 Fr or less ;; Send fluid: Gram stain, culture, PCR, pH, glucose, LDH || Yes
> **Drain plus intrapleural alteplase 4 mg in 40 mL 0.9% saline**, clamp 1 h, daily for 3 days
? Improved 48–72 h after drainage? || No || Repeat imaging, check the drain, review antibiotics ;; **VATS or decortication** || Yes
! Mediastinal shift, sepsis or respiratory failure at any time: PICU, urgent drainage
= Remove the drain when output is minimal. Oral antibiotics after 24–48 h without fever, total 2–4 weeks`);

  addAlgo("rsi-airway", "Rapid sequence intubation", `
* Decision to intubate. Assign roles, state the backup plan
? Anticipated difficult airway? || Yes || **Do not give a neuromuscular blocker in the PICU** ;; Operating room, anesthesia and ENT || No
> Preoxygenate 3 min with 100% oxygen, position, suction, capnography, two tube sizes
? Shock or risk of cardiovascular collapse? || Yes || Fluid 10 mL/kg (max 500 mL), vasoactive infusion running ;; Push-dose epinephrine 1 mcg/kg IV (max 10 mcg) prepared || No
% Induction || Unstable, or asthma | **Ketamine 1–2 mg/kg IV (max 150 mg)**, reduced dose in shock || Stable, euvolemic | **Fentanyl 1–2 mcg/kg IV (max 100 mcg)** plus propofol 1–2 mg/kg IV
> **Rocuronium 1.2 mg/kg IV (max 100 mg).** Laryngoscopy at 45–60 s
? Sustained CO₂ waveform? || Yes || Secure, record depth, radiograph, sedation infusion || No
! No CO₂: remove the tube and ventilate by bag-mask
? Failed attempt, or desaturation? || Yes || Stop, reoxygenate ;; Change operator, blade, position or tube ;; After 2 attempts: supraglottic airway, call ENT || No
! Cannot intubate, cannot oxygenate: supraglottic airway, then front-of-neck access
= Blood gas at 15–30 min. Collapse after intubation: DOPES`);

  addAlgo("pertussis", "Pertussis in the young infant", `
* Paroxysmal cough, apnea, cyanosis or marked lymphocytosis
> Droplet precautions, continuous monitoring, minimal handling. PCR and CBC
> **Azithromycin 10 mg/kg (max 500 mg) once daily for 5 days** under 6 months
? Apnea, oxygen requirement, or age under 3 months? || Yes || PICU or intermediate care. HFNC or CPAP || No
? Recurrent apnea, exhaustion or refractory hypoxemia? || Yes || Intubate. Avoid hypoxemia, acidosis and agitation || No
% Leukocytes, × 10⁹/L || 30 or more, rising | Severe disease: PICU, repeat the count frequently || Above 50, rising | **Plan exchange transfusion** with hematology || Above 70–100 | **Exchange now**, early ECMO discussion
> Echo: pulmonary hypertension
? Pulmonary hypertension or shock? || Yes || Leukoreduction without delay ;; Consider iNO ;; **Early ECMO referral** || No
= Prophylaxis for close contacts. Apnea-free before discharge`);

  addAlgo("tension-pneumothorax", "Tension pneumothorax and drain failure", `
* Sudden hypoxemia, hypotension, unilateral absent air entry, high airway pressures
! **Clinical diagnosis. Decompress before any radiograph**
> 100% oxygen. Ventilated: disconnect and hand-ventilate
? Chest drain already in place? || Yes || Unkink, check connections and water seal ;; Not functioning with tension signs: decompress as new, replace the drain || No
> **Needle decompression:** 4th–5th intercostal space, anterior axillary line, or 2nd space, midclavicular line. Trained operator: finger thoracostomy
> **Chest drain immediately.** Size about 4 × tube internal diameter
? Improved? || No || Repeat decompression, consider the other side ;; Hemothorax, tamponade, tube displacement || Yes
> Radiograph, analgesia, confirm oscillation and bubbling
? Lung not re-expanded, or continuous air leak? || Yes || Check the side holes, reduce mean airway pressure ;; Leak beyond 48 h: thoracic surgery || No
= No bubbling and lung expanded: plan removal`);

  addAlgo("bacterial-tracheitis", "Bacterial tracheitis", `
* Toxic child, stridor, high fever, no response to nebulized epinephrine
! Do not distress the child. Anesthesia, ENT and PICU at the bedside
> Oxygen as tolerated, upright position, with the parent
? Impending obstruction? || Yes || Operating room immediately || No
> **Operating room:** inhalational induction, rigid bronchoscopy, debridement of pseudomembranes, cultures
> Intubate, tube 0.5–1 size smaller. Tracheostomy equipment open in the room
> **Vancomycin 15 mg/kg IV q6h (max 2.5 g per dose, then by level) plus ceftriaxone 50 mg/kg IV (max 2 g)** daily
> PICU: humidification, frequent suction
? Sudden rise in pressure or fall in SpO₂? || Yes || **Pseudomembrane obstruction:** suction, change the tube ;; Repeat bronchoscopy || No
? Shock or erythroderma? || Yes || Toxic shock pathway: add an antitoxin antibiotic || No
= Extubate when secretions are thin and an air leak is present`);

  addAlgo("aspiration-pneumonitis", "Witnessed or suspected aspiration", `
* Aspiration event with cough, hypoxemia or wheeze
> Stop feeds, suction the oropharynx, head elevation 30–45°, oxygen
? Solid material, or persistent focal obstruction? || Yes || Bronchoscopy || No
? Increasing oxygen requirement or work of breathing? || Yes || HFNC or CPAP, PICU ;; Failure: intubate, lung-protective ventilation || No
> Bronchodilator for bronchospasm. **No corticosteroid. No prophylactic antibiotic**
? High-risk content: bowel obstruction, acid suppression, known colonization? || Yes || Start antibiotics || No
% At 48 h || Improving | Continue supportive care || Fever, purulent secretions, new or progressive infiltrate | **Treat as bacterial pneumonia** ;; Tracheal culture, then narrow
? No improvement by 48–72 h of antibiotics? || Yes || Repeat imaging: abscess, empyema, foreign body || No
= Swallow assessment and feeding plan before feeds resume`);

  addAlgo("vent-cmv", "First ventilator settings", `
* Tube position confirmed by CO₂ waveform
> FiO₂ 1.0, PEEP 5 cmH₂O, rate and inspiratory time for age
% Mode || PRVC | Set tidal volume 5–8 mL/kg ideal weight || Pressure control | 10–15 cmH₂O above PEEP, then adjust by 2 to the same volume
% Physiology || Healthy lung | PEEP 5 || Low compliance, PARDS | PEEP 8–15, volume 4–6 mL/kg || Obstruction, asthma | Low rate, long expiratory time
> Reduce FiO₂ rapidly to SpO₂ 92–97%. Blood gas at 15–30 min
? Plateau above 28 cmH₂O, or driving pressure above 15? || Yes || Reduce tidal volume, reassess PEEP, accept hypercapnia || No
% Blood gas || High PaCO₂ | Increase the rate first, then volume within limits ;; Obstruction: do not increase the rate || Low SpO₂ | Recruit with PEEP, then FiO₂ || Low PaCO₂ | Reduce the rate or volume
? FiO₂ above 0.6 after PEEP is set, or OI above 16? || Yes || PARDS pathway || No
= Change one setting, reassess at 15–20 min. Daily extubation readiness`);

  addAlgo("vent-trouble", "Sudden deterioration on the ventilator", `
* Desaturation, high-pressure alarm, hypotension or loss of CO₂ waveform
> **Disconnect. Hand-ventilate with 100% oxygen**
? CO₂ waveform present? || No || **Tube displaced until proven otherwise:** remove it, bag-mask ventilate ;; No pulse: CPR || Yes
? Manual ventilation easy and patient improves? || Yes || Ventilator, circuit or settings: check before reconnecting || No
? Suction catheter passes? || No || Kink, biting or plug: reposition, suction, **change the tube** || Yes
% Examination || Unilateral absent air entry, hypotension | **Needle decompression**, then drain || Prolonged expiration, hypotension | Disconnect 20–30 s, then reduce the rate || Tube too deep | Withdraw to the correct mark || Asynchrony | Pain, hypoxemia, flow, timing: correct before sedation
! SpO₂ below 80% or bradycardia: impending arrest. Most experienced airway operator
= Reconnect when manual compliance is satisfactory. Recheck every setting`);

  addAlgo("hfov", "HFOV: start, adjust, stop", `
* Refractory hypoxemia or hypercapnia on conventional ventilation within safe limits
> Correct preload, arterial line, deep sedation with or without neuromuscular blockade. Suction, exclude pneumothorax
> Mean pressure 3–5 cmH₂O above conventional (newborn 1–3), FiO₂ 1.0, frequency by weight, inspiratory time 33%
> Amplitude to adequate chest wiggle. Radiograph and blood gas within 1 h
? Hypotension? || Yes || Volume, vasoactive drug, reduce mean pressure ;; Exclude pneumothorax || No
% Low SpO₂ || Under-recruited | Mean pressure +1–2 every 5–10 min until FiO₂ is 0.6 or below || Overdistended | Reduce mean pressure
% High PaCO₂ || First | Increase amplitude || Then | Reduce frequency by 1 Hz ;; Partial cuff leak || Loss of wiggle | Obstruction, displacement or pneumothorax
? pH below 7.15–7.20 at full amplitude and lowest frequency, or FiO₂ above 0.6 after 4–6 h? || Yes || **ECMO referral** || No
= FiO₂ 0.4–0.5, then lower mean pressure. At 15–20 cmH₂O (newborn 8–10) return to conventional ventilation`);

  /* ================= CARDIOVASCULAR ================= */
  addAlgo("undifferentiated-shock", "Undifferentiated shock: identify the type while treating", `
* Tachycardia, abnormal perfusion, altered consciousness, oliguria or hyperlactatemia
> High-flow oxygen, two IV or IO lines, glucose, ionized calcium, lactate, blood gas
! Exclude at once: tension pneumothorax, tamponade, arrhythmia, hemorrhage, anaphylaxis
? Hepatomegaly, gallop, crackles or cardiomegaly? || Yes || **Cardiogenic:** small volumes only if hypovolemic, early echo, inotrope ;; Newborn: prostaglandin || No
> Balanced crystalloid 10–20 mL/kg (max 1,000 mL). Reassess liver, lungs and perfusion after each bolus
% Likely type || Fever or immunocompromise | **Septic:** antibiotics within 1 h || Losses or trauma | **Hypovolemic:** replace losses, blood for hemorrhage || Urticaria, wheeze, exposure | **Anaphylactic:** epinephrine IM || Raised JVP, no response to fluid | **Obstructive:** echo, relieve the cause
? Shock persists after fluid? || No || Continue, treat the cause || Yes
% Vasoactive, peripheral or IO || Cold extremities | **Epinephrine 0.05–0.3 mcg/kg/min** || Warm, wide pulse pressure | **Norepinephrine 0.05–0.3 mcg/kg/min**
> Echo, arterial and central lines. Cautious induction if intubation is required
? Rising lactate on escalating support? || Yes || Adrenal insufficiency, missed source, tamponade ;; **ECMO discussion** || No
= Normal mental state, capillary refill, urine output and lactate`);

  addAlgo("septic-shock", "Septic shock: first hour and beyond", `
* Suspected infection with abnormal perfusion
> Oxygen, two IV or IO lines, lactate, glucose, blood culture
> **Antibiotics within 1 h.** Do not delay for cultures
> **Balanced crystalloid 10–20 mL/kg (max 1,000 mL)**, reassess after each bolus, up to 40–60 mL/kg in the first hour
! Hepatomegaly, crackles or rising oxygen requirement: stop fluid
? Shock persists? || No || Monitor, repeat lactate, source control || Yes
% Start a vasoactive infusion peripherally. Either agent is acceptable first; choose by physiology || Myocardial dysfunction, low output | **Epinephrine 0.05–0.3 mcg/kg/min** || Low systemic vascular resistance | **Norepinephrine 0.05–0.3 mcg/kg/min**
> Arterial line, echo, correct glucose, calcium and potassium. Source control
? Shock persists on high-dose catecholamine? || Yes || Reassess volume, echo, source, calcium ;; **Add vasopressin, or titrate the catecholamine further:** neither is preferred ;; Adrenal insufficiency suspected or documented: **hydrocortisone 2 mg/kg IV (max 100 mg)** || No
? Echo: cardiac dysfunction persists? || Yes || Milrinone: **no recommendation for or against.** Individual decision, adequate blood pressure, no loading dose || No
? Respiratory failure or altered consciousness? || Yes || Intubate with vasoactive running. **No etomidate** || No
? Worsening lactate or multiorgan failure? || Yes || **ECMO center** ;; Repeat the search for an undrained source || No
= Narrow antibiotics by culture, remove fluid, wean vasoactive drugs`);

  addAlgo("cardiogenic-shock", "Cardiogenic shock and myocarditis", `
* Shock with hepatomegaly, gallop, cardiomegaly or deterioration after fluid
> Oxygen, 12-lead ECG, echo, troponin, lactate. **Cardiology and PICU now**
? Tachyarrhythmia or AV block? || Yes || Treat the rhythm first || No
? Tamponade? || Yes || Immediate drainage || No
? Convincing hypovolemia? || Yes || 5–10 mL/kg (max 500 mL) once, reassess || No
% Blood pressure || Adequate | **Milrinone 0.33–0.75 mcg/kg/min**, no loading dose || Low | **Epinephrine 0.02–0.1 mcg/kg/min** ;; Vasodilated: norepinephrine
? Pulmonary edema? || Yes || Noninvasive ventilation ;; Furosemide 0.5–1 mg/kg IV (max 40 mg) once perfusion allows || No
! Intubation can precipitate arrest: vasoactive running, ECMO team aware
? Rising lactate, refractory arrhythmia or escalating support? || Yes || **VA-ECMO before arrest** || No
= Lactate falling: add oral heart failure therapy, wean one drug at a time`);

  addAlgo("svt", "Supraventricular tachycardia", `
* Narrow QRS, abrupt onset, fixed rate, absent or abnormal P waves
? Pulse present? || No || Cardiac arrest pathway || Yes
? Hypotension, altered consciousness or poor perfusion? || Yes || **Synchronized cardioversion 0.5–1 J/kg, then 2 J/kg** ;; Adenosine first only if access is immediate || No
> 12-lead ECG. Vagal maneuver: ice to the face in an infant, modified Valsalva in a child
? Converted? || Yes || 12-lead ECG, observe || No
> **Adenosine 0.1 mg/kg IV (max 6 mg)**, rapid flush, record the strip
> No response: **0.2 mg/kg IV (max 12 mg)**, then a third dose of 0.3 mg/kg IV (max 12 mg)
? Still in SVT, or immediate recurrence? || Yes || **Synchronized cardioversion** if adenosine fails ;; Electrophysiology advice: **procainamide 15 mg/kg IV** over 30–60 min ;; If not available, **amiodarone 5 mg/kg IV (max 300 mg)** over 30–60 min. Not both || No
! Irregular wide-complex rhythm (pre-excited atrial fibrillation): no adenosine, no AV nodal blocker
= Correct electrolytes. Cardiology: prophylaxis, assessment for WPW`);

  addAlgo("bradycardia-block", "Bradycardia with a pulse", `
* Heart rate low for age
? Poor perfusion, hypotension or altered consciousness? || No || 12-lead ECG, observe, find the cause || Yes
> **Open the airway, 100% oxygen, effective ventilation.** Monitor, IV or IO
? Rate below 60 with poor perfusion despite ventilation? || Yes || **Start CPR** || No
> **Epinephrine 0.01 mg/kg IV/IO (max 1 mg)** every 3–5 min
? Vagal cause or primary AV block? || Yes || **Atropine 0.02 mg/kg IV (min 0.1 mg, max 0.5 mg)** || No
% Cause || Hyperkalemia | Calcium, insulin with glucose || Beta-blocker, calcium blocker, digoxin | Specific antidote || Raised ICP | Hyperosmolar therapy, neurosurgery || Hypothermia | Rewarm
? Complete AV block or no response? || Yes || Epinephrine infusion ;; **Pace:** epicardial wires after surgery, otherwise transcutaneous then transvenous || No
? Refractory? || Yes || ECMO in a cardiac center || No
= AV block for 7–10 days after surgery, or symptomatic congenital block: permanent pacemaker`);

  addAlgo("cardiac-arrest", "Pediatric cardiac arrest", `
* Unresponsive, not breathing normally, no pulse within 10 s
> **CPR 100–120/min**, 100% oxygen, attach monitor. Assign leader and timekeeper
% Rhythm || VF or pulseless VT | **Shock 2 J/kg**, CPR 2 min || Asystole or PEA | **Epinephrine 0.01 mg/kg IV/IO (max 1 mg)** immediately, then every 3–5 min
> CPR 2 min. IV or IO access. Rhythm check, change compressor
? Shockable again? || Yes || **4 J/kg**, then epinephrine every 3–5 min ;; Later shocks 4 J/kg or more, up to 10 J/kg || No
? Refractory after the 3rd shock? || Yes || **Amiodarone 5 mg/kg IV/IO (max 300 mg)**, or lidocaine 1 mg/kg IV/IO (max 100 mg) || No
> Advanced airway, capnography. Ventilate 20–30/min, continuous compressions
> **Reversible causes every cycle:** hypoxia, hypovolemia, hypo/hyperkalemia and metabolic, hypothermia, tension pneumothorax, tamponade, thrombosis, toxins
? In-hospital arrest with a reversible cause, no early ROSC? || Yes || **Activate ECPR** ;; After cardiac surgery: resternotomy within 5 min || No
? ROSC? || No || Continue. Team decision, usually after 20–30 min, longer in hypothermia or toxins || Yes
= Post-ROSC care`);

  addAlgo("post-rosc", "After return of circulation", `
* ROSC. Palpable pulse, rising EtCO₂
> Confirm the tube. **SpO₂ 94–98%, PaCO₂ 35–45 mmHg**
> 12-lead ECG, echo, blood gas, lactate, glucose, electrolytes, chest radiograph
? MAP below the 10th percentile for age? || Yes || Fluid 10 mL/kg (max 500 mL) if not overloaded ;; Epinephrine or norepinephrine by echo || No
> Temperature: continuous core monitoring, **prevent fever** for at least 24–72 h
> Normal glucose. Correct K⁺, Mg²⁺, Ca²⁺
? Seizure or unexplained coma? || Yes || EEG, treat clinical and electrographic seizures || No
% Cause || Cardiac | Cardiology, coronary or electrical cause || Respiratory | Ventilation strategy || Unclear | Toxicology, metabolic, imaging
? Recurrent instability with a reversible cause? || Yes || ECMO || No
! No neurologic prognosis before 72 h, or while sedation, hypothermia or metabolic derangement persists
= Neurologic examination, EEG and MRI. Family meeting, rehabilitation`);

  addAlgo("duct-dependent", "Newborn with cyanosis or shock", `
* Newborn, usually first 4 weeks: cyanosis, or shock with weak femoral pulses
> ABCDE, glucose, pre- and postductal SpO₂, four-limb BP, blood gas. Antibiotics: sepsis coexists or mimics
? Duct-dependent lesion possible? || No || Sepsis or respiratory pathway || Yes
> **Prostaglandin E1 before echo.** Do not wait for confirmation
% Duct || Closing, closed or shock | **0.05–0.1 mcg/kg/min** ;; Up to 0.2 if needed || Known open | 0.01–0.05 mcg/kg/min
! Apnea: intubation equipment ready, intubate for transport or a high dose
? Perfusion and SpO₂ improved? || No || Check line and dose, increase within the range ;; Echo: obstructed TAPVC, restrictive atrial septum ;; TGA: balloon septostomy || Yes
> Wean to the lowest effective dose. Correct acidosis, calcium and glucose
? Single ventricle or systemic duct dependence? || Yes || SpO₂ 75–85%. Avoid hyperoxia and hyperventilation || No
= Transfer to a cardiac surgical center with prostaglandin running`);

  addAlgo("kawasaki", "Kawasaki disease", `
* Fever for 5 days or more with principal features, or unexplained prolonged fever in an infant
? Shock or ventricular dysfunction? || Yes || PICU, cautious fluid, vasoactive drug ;; Treat for sepsis in parallel || No
> Echo, ECG, CBC, CRP, ESR, ALT, albumin, urinalysis
? Four or more features, or incomplete with supportive laboratory or echo findings? || No || Repeat examination and laboratory tests || Yes
> **IVIG 2 g/kg (max 100 g) over 10–12 h.** Aspirin 30–50 or 80–100 mg/kg/day in 4 doses
? Age 6 months or less, or coronary z-score 2.5 or more? || Yes || **Add a second drug:** corticosteroid or infliximab, with cardiology || No
? Fever 36 h or more after the end of IVIG? || Yes || Second IVIG 2 g/kg (max 100 g), infliximab 10 mg/kg, or corticosteroid ;; Ferritin: exclude macrophage activation || No
> Afebrile 48–72 h: aspirin 3–5 mg/kg/day
% Echo at 2–3 days and 1 week || Normal | Aspirin for 6–8 weeks || Aneurysm | Continue antiplatelet, cardiology || Large or giant | Add anticoagulation
= No live vaccine for 11 months after IVIG`);

  addAlgo("cardiac-tamponade", "Cardiac tamponade", `
* Tachycardia, narrow pulse pressure, raised JVP or CVP, pulsus paradoxus, falling drain output
> Call cardiology, surgery and PICU. Oxygen, **maintain spontaneous breathing**
> Bedside echo. Do not delay drainage for other imaging
! Avoid diuretic, vasodilator, high airway pressure and deep induction
? Arrest or peri-arrest? || Yes || After cardiac surgery: **resternotomy now** ;; Other: immediate pericardiocentesis during CPR || No
> Bridge: 10 mL/kg (max 500 mL) crystalloid or blood
% Effusion || Free fluid | **Echo-guided pericardiocentesis**, pigtail drain || Clot, loculated or postoperative | **Surgical drainage**
? Hemodynamics restored? || No || Clot, other side, ventricular dysfunction, wrong diagnosis ;; Surgery || Yes
> Send fluid: cell count, culture, cytology. Treat the cause
= Repeat echo. Recurrence: prolonged drainage or pericardial window`);

  addAlgo("pulmonary-embolism", "Pulmonary embolism by risk", `
* Sudden dyspnea, hypoxemia, chest pain, syncope or shock, with a risk factor
> Oxygen, ECG, echo, troponin. PE response team
? Cardiac arrest? || Yes || CPR, **alteplase 0.5 mg/kg (max 50 mg) over 2 min**, ECPR || No
? Major bleeding or contraindication to anticoagulation? || Yes || Hematology, surgery and interventional radiology || No
> **Start anticoagulation on suspicion.** CT angiography when stable
% Risk || High: shock | Heparin infusion ;; **Alteplase 0.5 mg/kg/h for 6 h, total 3 mg/kg (max 100 mg)**, or surgical embolectomy || Intermediate: RV dysfunction or troponin, normal BP | Heparin, monitor 48–72 h ;; Deterioration: catheter treatment || Low | Enoxaparin every 12 h
! Large fluid boluses worsen RV failure. Norepinephrine or epinephrine early
> During alteplase: halve heparin, platelets 100 × 10⁹/L or more, fibrinogen 1 g/L or more
? Major bleeding? || Yes || Stop, protamine for heparin, hematology || No
= Stable: oral anticoagulant. Provoked 3 months, unprovoked 6–12 months`);

  addAlgo("hypertensive-emergency", "Severe hypertension", `
* BP far above the 95th percentile. Repeat with the correct cuff, all four limbs
> Treat pain, agitation, urinary retention. Check for raised ICP
! Raised ICP with bradycardia: hypertension preserves perfusion. **Do not lower it first**
? Encephalopathy, seizure, visual loss, heart failure or AKI? || No || **Urgency:** oral drug, reduction over days, nephrology || Yes
> **Emergency:** PICU, arterial line, IV infusion
% First drug || Most patients | **Nicardipine 0.5–1 mcg/kg/min**, max 5 mcg/kg/min || No asthma or heart failure | Labetalol 0.2–1 mg/kg IV (max 40 mg), then 0.4–1 mg/kg/h || Coarctation or aortic disease | Esmolol 500 mcg/kg over 1 min, then 50–250 mcg/kg/min || No infusion available | Hydralazine 0.1–0.2 mg/kg IV (max 20 mg)
> **First 8 h: 25% of the planned reduction at most.** Normal by 24–48 h
? Pheochromocytoma possible? || Yes || Alpha-blockade before any beta-blocker || No
? Fluid overload? || Yes || Furosemide 0.5–1 mg/kg IV (max 40 mg), early dialysis || No
? Falling consciousness or urine output? || Yes || Reduction too rapid: allow BP to rise ;; CT || No
= Two IV drugs fail: reassess for renal artery stenosis or coarctation. Overlap with oral drugs`);

  addAlgo("ecg", "ECG: from rhythm to action", `
* ECG obtained. Assess the patient before the tracing
? Pulse? || No || Cardiac arrest pathway || Yes
% Rate || Fast | Measure the QRS || Slow | P waves related to QRS? ;; No: AV block || Normal for age | Go to intervals
? Tachycardia with QRS above 90 ms? || Yes || **Ventricular tachycardia until proven otherwise** ;; Unstable: synchronized shock || No
% Narrow tachycardia || Variable rate, normal P waves | Sinus: treat the cause || Fixed rate, no normal P waves | SVT pathway || Saw-tooth or irregular | Atrial flutter or fibrillation: cardiology
> Measure PR, QRS and QTc against age
% Interval || QTc above 500 ms | Stop QT-prolonging drugs, K⁺, Mg²⁺, Ca²⁺ ;; Cardiology || Short PR, delta wave | WPW: no AV nodal blocker in atrial fibrillation || Wide QRS, peaked T | **Hyperkalemia or sodium-channel block:** treat now
? ST elevation? || Yes || Contiguous leads: coronary cause ;; Diffuse: myocarditis or pericarditis. Troponin, echo || No
= Compare with the previous ECG. Document rate, rhythm, axis, intervals and conclusion`);

  addAlgo("arterial-line", "Unexpected arterial pressure", `
* Arterial pressure changes, or does not match the patient
> **Assess the patient first:** pulse, perfusion, cuff pressure
? Pulse absent? || Yes || Start CPR || No
> Level at the heart, zero, fast-flush test
% Flush response || 1–2 oscillations | Reliable: interpret || None, slow return | **Overdamped:** air, clot, kink, loose connection ;; Aspirate, do not flush a clot || Many oscillations | **Underdamped:** systolic overestimated, use the MAP
? Limb pale, cold or cyanotic? || Yes || **Remove the line**, warm the limb, vascular surgery || No
% True low pressure || Narrow pulse pressure | Low output, tamponade, hypovolemia || Wide pulse pressure, low diastolic | Vasodilation, aortic runoff || Marked respiratory variation | Hypovolemia, tamponade, air trapping
! Diastolic below 25 mmHg (infant) or 30 mmHg (child) with bradycardia: prepare for arrest
= Treat the cause, then titrate to MAP`);

  /* ================= NEUROLOGY ================= */
  addAlgo("severe-tbi", "Severe TBI: tiered ICP management", `
* Head injury with GCS 8 or less
> Cervical spine protection, neuroprotective intubation, SpO₂ and BP preserved
! **One episode of hypotension or hypoxemia is harmful.** SBP above 70 + 2 × age
? Unequal pupils, posturing or Cushing response? || Yes || **3% saline 2–5 mL/kg IV (max 250 mL)** or mannitol 0.25–1 g/kg IV (max 100 g) ;; Brief hyperventilation as a bridge ;; CT and neurosurgery || No
> CT. Evacuable hematoma: operating room. ICP monitor
> **Baseline:** head 30° midline, analgesia and sedation, PaCO₂ 35–40 mmHg, normothermia, Na⁺ 135–145, seizure prophylaxis 7 days
? ICP above 20 mmHg for more than 5 min? || No || Continue. CPP for age || Yes
> **First tier:** check position, sedation, CO₂, temperature. Drain CSF. 3% saline or mannitol bolus
? Still raised? || No || Continue, wean slowly || Yes
> **First tier, next:** additional analgesia and sedation, neuromuscular blockade with EEG, 3% saline infusion
? Refractory? || Yes || **Second tier.** Repeat CT for a surgical lesion ;; Then by patient: decompressive craniectomy, barbiturate, hypothermia, or monitored hyperventilation || No
= ICP controlled: withdraw one therapy at a time, most hazardous first`);

  addAlgo("status-epilepticus", "Status epilepticus by the clock", `
* Seizure lasting 5 min, or recurrent without recovery
> Airway, oxygen, monitor, glucose, IV or IO
? Glucose low? || Yes || 10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL) || No
> **5 min: one benzodiazepine.** Lorazepam 0.1 mg/kg IV (max 4 mg), or midazolam 0.2 mg/kg IM or intranasal (max 10 mg). Repeat once after 5–10 min
? Still seizing at 20 min? || No || Find the cause, maintenance drug || Yes
% One second-line drug || Any age | **Levetiracetam 60 mg/kg IV (max 4500 mg)** || No sodium-channel toxicity or PRES | **Fosphenytoin 20 mg PE/kg IV (max 1500 mg PE)** || [2-] Above 2 years, no liver or mitochondrial disease | **Valproate 20–40 mg/kg IV (max 3000 mg)**
! Hypoventilation or apnea at any stage: intubate
? Still seizing at 40 min? || No || EEG if not awake by 30–60 min || Yes
> **Refractory:** intubate, midazolam infusion, continuous EEG
> In parallel: Na⁺, Ca²⁺, antimicrobials, CT, drug levels, toxicology
? Above 24 h on infusion, or recurrence on weaning? || Yes || Super-refractory status chapter || No
= Seizure-free on EEG 24–48 h: wean the infusion with maintenance drugs at therapeutic levels`);

  addAlgo("encephalopathy-coma", "Coma of unknown cause", `
* GCS reduced without explanation
> Airway, oxygen, circulation. GCS and pupils before sedation. **Glucose now**
? Glucose low? || Yes || 10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL), then infusion || No
? Bradypnea with miosis? || Yes || Naloxone 1–5 mcg/kg IV (max 100 mcg), titrated ;; Apnea: 100 mcg/kg IV (max 2 mg) || No
? Unequal pupils, posturing, Cushing response? || Yes || Head 30°, **3% saline 2–5 mL/kg IV (max 250 mL)** ;; Intubate, CT, neurosurgery || No
> Blood gas, Na⁺, Ca²⁺, liver function, **ammonia**, lactate, toxicology, cultures
? Fever, or infection possible? || Yes || Antibiotics and acyclovir immediately ;; Lumbar puncture when safe || No
% Pattern || Focal signs | CT or MRI with vessels || Fluctuating, subtle movements | EEG: nonconvulsive status || Raised ammonia | Stop protein, IV glucose, metabolic team || Toxidrome or access to drugs | Antidote, poison center
? GCS 8 or less? || Yes || Intubate, neuroprotective care || No
= No diagnosis: MRI, EEG, autoimmune and metabolic panels`);

  addAlgo("meningitis", "Suspected meningitis or encephalitis", `
* Fever with altered consciousness, neck stiffness, bulging fontanelle, seizure or petechiae
> ABCDE, glucose, blood culture. Shock: 0.9% saline 10 mL/kg (max 500 mL), reassess
> **Antibiotics within 1 h.** Never delayed for CT or lumbar puncture
% Age || [0-0.25] Under 3 months | Cefotaxime 50 mg/kg IV (max 2 g) plus ampicillin 75–100 mg/kg IV (max 3 g) || [0.25-] Over 3 months | Ceftriaxone 50 mg/kg IV (max 2 g) q12h plus vancomycin
? Pneumococcus or Hib likely, before or with the first dose? || Yes || Dexamethasone 0.15 mg/kg IV q6h (max 10 mg) || No
? Encephalopathy, focal seizure, vesicles, or HSV possible? || Yes || **Acyclovir IV q8h**, dose by age. Hydration || No
? Shock, GCS falling, focal signs, coagulopathy or respiratory failure? || Yes || **Defer lumbar puncture.** Stabilize, imaging || No
> Lumbar puncture: cells, glucose with paired serum, protein, culture, PCR
? Raised ICP or status epilepticus? || Yes || PICU, neuroprotective care || No
> Droplet precautions 24 h, public health, contact prophylaxis
= Narrow by culture and PCR. Persistent fever or new deficit: MRI. Hearing test`);

  addAlgo("peds-stroke", "Acute focal deficit: stroke", `
* Sudden hemiparesis, aphasia, ataxia, visual loss, or new focal seizure with deficit
> Time last known well. ABCDE, glucose, SpO₂, temperature. **Stroke team now**
> MRI with vessel imaging. If delayed: CT and CT angiography
? Sickle cell disease? || Yes || **Transfuse without waiting for MRI** ;; Hb below 100 g/L: simple transfusion, then exchange ;; Above 100 g/L: exchange || No
% Imaging || Arterial ischemia | Continue below || Hemorrhage | Neurosurgery, correct coagulopathy, head 30° ;; Urgent vessel imaging || Venous sinus thrombosis | Anticoagulate in most cases, treat the infection, monitor vision || Normal | Migraine, postictal deficit, functional
? Large-vessel occlusion? || Yes || **Thrombectomy center immediately** ;; From 6 years: within 6 h, or up to 24 h with salvageable tissue ;; Under 6 years: an option in a center with pediatric experience || No
> Stroke neurologist decides on **IV alteplase**: within 4.5 h of onset, from 28 days, disabling deficit, hemorrhage excluded
> Hemorrhage excluded: **aspirin 3–5 mg/kg PO (max 300 mg)**, unless dissection or cardioembolism requires anticoagulation
! Avoid hypotension, especially in moyamoya. Treat temperature above 38 °C
? Falling GCS or large MCA infarction? || Yes || PICU, ICP management, neurosurgery || No
= Swallow screen, echo, thrombophilia and arteriopathy work-up, early rehabilitation`);

  addAlgo("gbs-weakness", "Acute flaccid weakness", `
* Progressive symmetrical weakness with reduced reflexes
! Sensory level or sphincter disturbance: **urgent spinal MRI**
> FVC every 4–6 h, cough, swallow, ECG and BP. Potassium, CK, glucose
? FVC below 20 mL/kg, weak cough, bulbar failure or hypoxemia? || Yes || **Elective intubation.** No succinylcholine || No
? Rapid progression, or autonomic instability? || Yes || PICU ;; Short-acting drugs only for BP || No
> Lumbar puncture and nerve conduction. Early results may be normal
% Disease-modifying treatment, one only || First line | **IVIG 2 g/kg in total (max 100 g)** over 2–5 days || Alternative | Plasma exchange || Not indicated | Corticosteroid ;; Exchange followed by IVIG
> Thromboprophylaxis, pain control, eye, bowel, bladder and skin care
? Worse again within 8 weeks? || Yes || Treatment-related fluctuation: neurology, consider repeat treatment || No
= Ventilated beyond 2 weeks: tracheostomy discussion. Early rehabilitation`);

  addAlgo("brain-death-pathway", "Determination of death by neurologic criteria", `
* Coma, absent brainstem reflexes and apnea, with a known irreversible cause
? Confounder present: hypothermia, hypotension, sedation, blockade, metabolic? || Yes || **Do not proceed.** Correct, wait, reassess || No
> First examination by two trained physicians: coma, then every brainstem reflex
? Any reflex present? || Yes || **Stop.** Continue intensive care || No
> One confirmatory test: EEG for 30 min, or cerebral blood flow study
? Test confirms? || No || Do not declare. Repeat later || Yes
% Observation interval || 37 weeks to 30 days | 24 h || 31 days to 18 years | 12 h || Above 18 years | 6 h
> Second examination, identical steps
? Apnea test safe? || No || Cerebral blood flow study instead || Yes
> Apnea test, once, after the second examination
? Respiratory effort, or test aborted? || Yes || Do not declare. Blood flow study or senior review || No
= Complete Form 3. The treating physician informs the family. Donation is a separate conversation`);

  addAlgo("vp-shunt-emergencies", "Suspected shunt malfunction or infection", `
* Shunt in place with headache, vomiting, somnolence, seizure, fever or bulging fontanelle
> ABCDE. Compare with previous malfunctions. **Neurosurgery now**
? GCS 8 or less, pupillary change or bradycardia? || Yes || **3% saline 2–5 mL/kg IV (max 250 mL)** or mannitol 0.25–1 g/kg IV (max 100 g) ;; Intubate, emergency tap or external drain || No
> CT or rapid MRI, compared with previous. Shunt series
! **Unchanged ventricles do not exclude malfunction**
? Fever, abdominal signs, wound changes, or surgery within 6 months? || Yes || Shunt tap by neurosurgery, blood culture ;; **Vancomycin 20 mg/kg IV q6h (max 2.5 g) plus cefepime 50 mg/kg IV q8h (max 2 g)** || No
% Conclusion || Malfunction | Urgent revision. NPO, crossmatch || Infection | Remove hardware, external drain, antibiotics || Neither, still symptomatic | Admit, repeat examination and imaging
? Sudden deterioration while waiting? || Yes || Treat as herniation, operating room || No
= Repeated malfunction: consider alternative CSF diversion`);

  addAlgo("pres", "PRES", `
* Headache, seizure, visual disturbance or encephalopathy with hypertension, renal disease or a calcineurin inhibitor
> ABCDE, glucose, BP in all limbs, Mg²⁺, creatinine
? Seizing? || Yes || Benzodiazepine, then **levetiracetam 60 mg/kg IV (max 4500 mg)** ;; Avoid phenytoin || No
? Severe hypertension? || Yes || Arterial line. **Nicardipine 0.5–5 mcg/kg/min**, or labetalol 0.4–1 mg/kg/h ;; Reduce MAP by 20–25% in the first hours || No
! A precipitous fall causes infarction
> MRI. If unavailable: CT to exclude hemorrhage
% Trigger || Calcineurin inhibitor or chemotherapy | Withhold or substitute with the primary team || Renal failure | Fluid removal, dialysis || Sepsis or autoimmune | Treat the cause
? Hemorrhage, infarction, coma or status epilepticus? || Yes || PICU, neurosurgery, continuous EEG || No
= BP normal by 24–48 h, oral drugs. Repeat MRI if recovery is incomplete. Short antiseizure course`);

  addAlgo("status-dystonicus", "Status dystonicus", `
* Frequent or continuous severe dystonic spasms
> Airway, IV access, temperature, CK, K⁺, creatinine, urine for myoglobin
? Airway compromise, exhaustion, hyperthermia or rhabdomyolysis? || Yes || **Intubate**, deep sedation ;; Non-depolarizing blocker, no succinylcholine || No
> **Trigger:** infection, pain, constipation, reflux, urinary retention, missed or new drug
? Baclofen interrupted, or pump failure? || Yes || Restart baclofen urgently, pump service || No
> Restore sleep: enteral clonidine 1–5 mcg/kg, 3 times daily, more often in PICU
? Inadequate? || Yes || Clonidine 0.25–2 mcg/kg/h IV, or dexmedetomidine ;; Chloral hydrate 30 mg/kg (max 1,000 mg) || No
? Still severe? || Yes || Midazolam 0.03–0.1 mg/kg/h. Ventilated: propofol 0.3–3 mg/kg/h, shortest time || No
> Neurology: trihexyphenidyl, baclofen, gabapentin, tetrabenazine. High fluid intake, treat hyperkalemia
? Refractory? || Yes || **Early referral:** deep brain stimulation or intrathecal baclofen || No
= Wean IV sedation first, then adjust the enteral drugs`);

  addAlgo("botulism", "Suspected botulism", `
* Infant: constipation, weak cry, poor feeding, ptosis, descending weakness. Child: bulbar palsy after food or a wound
! **Treat on clinical suspicion. Do not wait for the toxin assay**
> Continuous monitoring, gag, cough, secretions. Exclude sepsis, metabolic disease and SMA
? Bulbar failure, weak cough or falling tidal volume? || Yes || **Elective intubation** || No
> Call the public health or reference center. Stool or serum for toxin
% Type || Infant | **Botulism immune globulin 50 mg/kg IV once** ;; No antibiotics || Foodborne | Equine antitoxin through the reference service || Wound | Antitoxin, then debridement and antibiotics
! No aminoglycoside and no magnesium
> Nasogastric feeds, bowel care, eye protection, thromboprophylaxis, physiotherapy
? Ventilated beyond 2 weeks? || Yes || Tracheostomy discussion || No
= Extubate when cough, gag and head control return`);

  addAlgo("super-refractory-se", "Super-refractory status, NORSE and FIRES", `
* Seizures beyond 24 h of anesthetic infusion, or recurring on withdrawal
> Continuous EEG. Confirm infusion delivery and drug levels
% Infusion running || Midazolam | At an effective rate with boluses: **add ketamine** ;; Do not increase midazolam alone || Another anesthetic | Confirm the rate and EEG effect, then add a second agent with neurology
> Two or three maintenance drugs at therapeutic levels
? Infant or unknown cause? || Yes || Pyridoxine 50–100 mg IV, monitored ;; Then pyridoxal phosphate and folinic acid || No
> MRI, CSF, autoimmune and infectious panels. Acyclovir and antibiotics until results
? Structural or focal lesion? || Yes || Epilepsy surgery review || No
? No cause by 72 h? || Yes || **Immunotherapy:** methylprednisolone 20–30 mg/kg/day (max 1 g), or IVIG 2 g/kg (max 100 g), or plasma exchange || No
? No response by day 7? || Yes || **Ketogenic diet**, after excluding a fat-oxidation defect ;; Propofol running: stop it first ;; Cryptogenic: anakinra or tocilizumab ;; Antibody proven: rituximab || No
> Every 24–48 h: attempt to wean one infusion under EEG
! Monitor for propofol infusion syndrome, infection, ileus and hypotension
= Accept brief infrequent seizures rather than prolonged coma. Weekly multidisciplinary review`);
})();
