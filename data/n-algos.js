"use strict";
/* Bedside algorithms and lesion summaries for Post Cardiac Surgery. Original flowcharts: the steps follow the references named under each one.
   Lines: "* " start, "> " action, "! " danger, "= " goal, "? question || Yes label || do ;; do || No label", "% question || label | do ;; do || label | do". */
var ALGOS = (function () {
  var MAN = "Manual of Pediatric Cardiac Care, 2nd ed. (Springer, 2024), Vol. ", CHD = "Critical Heart Disease in Infants and Children, 3rd ed. (Elsevier, 2019), ch. ";
  return [
    { ids: ["postop-lcos"], title: "Low cardiac output after cardiac surgery", src: MAN + "II, pp. 117–122; " + CHD + "39 (ECMO). Drug doses: the sources of this page.", t: `
* Cool skin, urine below 1 mL/kg/h, narrow pulse pressure, rising lactate
> Correct first: oxygenation, airway and ventilation, ionized calcium, potassium, magnesium, glucose, acidosis
? Rising CVP or LAP with falling drain output? || Yes || **Tamponade until excluded** ;; Clear the drains, urgent surgical review, chest re-exploration || No
? Tachyarrhythmia, bradyarrhythmia, or loss of AV synchrony? || Yes || 12-lead and atrial ECG ;; JET: cooling, magnesium, amiodarone ;; AV block or bradycardia: pace || No
? Echo: residual shunt, gradient, valve or coronary lesion? || Yes || Surgical review and catheterization today ;; Residual lesions do not respond to drugs || No
% Filling pressure || Low | 5–10 mL/kg, then reassess ;; Assess for bleeding || Appropriate for the lesion | Continue || High | Withhold fluid ;; Diuretic if BP allows
% Blood pressure || Hypotension, ventricular dysfunction | Epinephrine 0.02–0.05 mcg/kg/min || Hypotension, vasodilated, preserved function | Norepinephrine or vasopressin || Normal or high BP, cool extremities | Milrinone 0.33–0.75 mcg/kg/min
> Reduce oxygen demand: normothermia, analgesia, ventilation, neuromuscular blockade if severe
? Lactate still rising on two drugs? || Yes || Immediate ECMO team activation, before arrest ;; Consider opening the sternum || No
= Warm extremities, adequate urine output, falling lactate. Wean one agent at a time` },
    { ids: ["postop-jet"], title: "Tachyarrhythmia after cardiac surgery", src: MAN + "II, pp. 131–133; Sasikumar 2021 (DOI 10.4103/apc.apc_35_21). Amiodarone and magnesium: the sources of this page.", t: `
* Tachycardia with falling cardiac output
? No pulse, or wide complex with collapse? || Yes || No pulse: CPR, shock 2 J/kg, then 4 J/kg ;; Wide complex with a pulse: synchronized cardioversion 0.5–1 J/kg || No
> 12-lead ECG, then an **atrial wire ECG**
% P wave to QRS relationship || Atrial rate slower, AV dissociation | **JET**: steps below || 1:1 association | Sinus: treat pain, fever, hypovolemia ;; Abrupt onset: SVT chapter || Atrial rate faster than QRS | Flutter or atrial tachycardia ;; Overdrive pace or cardiovert
> **JET 1.** Reduce catecholamine drive: epinephrine or dopamine running, wean it. Treat pain, fever and hypovolemia. Start dexmedetomidine
> **JET 2.** Potassium 4–5 mmol/L, magnesium high-normal, ionized calcium normal
> **JET 3.** Cool to 35–36 °C, prevent shivering. Some units go to 34 °C
? Persistent tachycardia with low output? || Yes || **Amiodarone 5 mg/kg IV (max 300 mg)** over 30–60 min ;; Then 5–15 mcg/kg/min || No
? Rate below about 170? || Yes || Atrial pacing 10/min above the JET rate to restore AV synchrony || No
!! Uncontrolled with rising lactate: ECMO. JET is self-limiting within days
= Rate controlled for 24 h: rewarm gradually, then wean the drug` },
    { ids: ["postop-pacing"], title: "Bradycardia or loss of capture", src: "Romer 2019; Kruse 2025 (both under Sources); " + MAN + "II, p. 133.", t: `
* Bradycardia, or pacing spikes without an arterial pulse
> Oxygen and ventilation first: hypoxia is the most common cause in children
? Loss of cardiac output? || Yes || CPR ;; Pacemaker to maximum output, asynchronous (DOO or VOO) || No
? Pacing wires in place? || No wires || **Epinephrine infusion 0.05–0.3 mcg/kg/min** ;; Pads: transcutaneous pacing with sedation ;; Then transvenous pacing || Wires in place
% Pacemaker findings || Spike, no QRS | Raise mA, check cables, reverse polarity ;; Correct potassium and acidosis || No spike | Asynchronous mode ;; Replace battery, cable, generator || Undersensing | Lower the mV setting
% Conduction || Block | DDD, or DVI if sensing is poor || Sinus bradycardia, normal QRS | AAI
> Output at 2–3 × threshold, tested every shift
? Threshold above 10 mA, or doubled within a day? || Yes || Establish alternative pacing access || No
? AV conduction recovered by day 10–12? || Yes || Retain the wires for another 48 h ;; 24 h ECG || No
= Permanent pacemaker` },
    { ids: ["postop-bleeding"], title: "Excessive or abruptly reduced chest drainage", src: MAN + "II, pp. 101–103; " + CHD + "10 (tamponade). Thresholds differ between centers.", t: `
* Drains above 4–5 mL/kg/h, or a sudden stop
? Drains stopped while CVP or LAP rises and BP falls? || Yes: tamponade || Urgent surgical review ;; Clear the drains, reduce PEEP ;; 5–10 mL/kg as a temporizing measure ;; **Chest re-exploration** || No: bleeding
> Notify the surgeon. Warm to 36.5 °C or above. Correct calcium. Replace blood loss mL for mL
> Send Hb, platelets, fibrinogen, PT, aPTT, ACT, and TEG or ROTEM
% Abnormal test || Prolonged ACT or aPTT | **Protamine 0.5–1 mg/kg IV (max 50 mg)** slowly ;; Not routine with a shunt, Glenn, Fontan or ECMO || Platelets below 100 | Platelets 10–15 mL/kg || Fibrinogen below 1.5–2 g/L | Cryoprecipitate 5–10 mL/kg || Prolonged PT and aPTT | Plasma 10–15 mL/kg
? Persistent bleeding with normal coagulation? || Yes || **Surgical bleeding: re-exploration** || No
? Above 10 mL/kg in one hour, or 5 mL/kg/h for 3 h? || Yes || Re-explore regardless of coagulation results || No
= Drainage below 3 mL/kg/h and decreasing` },
    { ids: ["postop-arrest"], title: "Cardiac arrest after cardiac surgery", src: "AHA statement on CPR in heart disease 2018 (under Sources); " + CHD + "31.", t: `
* Pulseless, or loss of the arterial waveform
> Start compressions. Call the **surgeon and the ECMO team** simultaneously
? VF or pulseless VT? || Yes || Shock 2 J/kg, then 4 J/kg || No
? Bradycardia or asystole, pacing wires in place? || Yes || Pace at maximum output || No
> **Epinephrine 0.01 mg/kg IV (max 1 mg)** every 3–5 min. Fresh suture line: reduced dose if agreed in advance
> Tube position, bilateral ventilation, potassium. Diastolic 25 mmHg or above in infants, 30 or above in children
% Type of operation || Shunt or Norwood | No murmur: **heparin 100 units/kg IV (max 5,000 units)** ;; Increase BP || PH risk | Oxygen, nitric oxide 20 ppm, correct acidosis || Coronary transfer | Suspect coronary ischemia: surgeon, catheterization || Glenn or Fontan | Low intrathoracic pressure ;; Earlier ECMO
? Recent sternotomy? || Yes || **Resternotomy within about 5 min** ;; Evacuate thrombus, internal cardiac massage || No
!! No ROSC by 5–10 min: ECMO-CPR
= ROSC: immediate echo, identify the cause` },
    { ids: ["ph-crisis"], title: "Pulmonary hypertensive crisis", src: "EPPVDN consensus 2026; AHA/ATS 2015 (under Sources); " + MAN + "II, pp. 89–95.", t: `
* Simultaneous fall in SpO₂ and BP, rising CVP, often after suction or pain
> Stop all handling. Manual ventilation with 100% oxygen. Check tube position and bilateral ventilation
> Opioid bolus, sedation, **neuromuscular blocker**
> pH 7.40 or above, PaCO₂ 35–40. Normothermia. Normal calcium
? Nitric oxide running? || Not yet || **Nitric oxide 20 ppm** || Yes
> Maintain BP for coronary perfusion: norepinephrine or vasopressin
? Improvement within minutes? || No || Echo: residual lesion, pulmonary vein stenosis, tamponade? ;; Add an inhaled prostacyclin; milrinone if BP allows ;; **ECMO team now** || Yes
> Minimal stimulation for 12–24 h. Sedation and preoxygenation before suction
= Wean oxygen first, then nitric oxide stepwise to 1 ppm. Sildenafil to prevent rebound` },
    { ids: ["op-avsd", "op-truncus", "op-vsd"], title: "Simultaneous hypoxemia and hypotension", src: MAN + "II, pp. 89–91 and 197–198; " + CHD + "50 and 54.", t: `
* Sudden fall in SpO₂ and BP after a repair with PH risk
> 100% oxygen, manual ventilation, check tube and lungs within 30 seconds
% Filling pressures || CVP high, LAP low | **PH crisis** ;; Sedation, neuromuscular blockade, pH 7.40 or above, nitric oxide 20 ppm || Late CVP rise, LAP high, new murmur | **Valve regurgitation, residual shunt or LV dysfunction** ;; No volume, reduce afterload, echo || Both high, drainage ceased | **Tamponade** ;; Chest re-exploration || Both low | Bleeding or hypovolemia: 5–10 mL/kg
? No LAP line? || Yes || Urgent echo: septum, valve, effusion || No
? Second crisis on nitric oxide? || Yes || Assess for a residual lesion ;; ECMO team || No
= Stable for 24 h before weaning sedation` },
    { ids: ["acute-liver-failure"], title: "Acute liver failure: grading, referral, bridging", src: "NASPGHAN position paper 2022, King's College criteria 1989 and 2013, ASFA 2023 (under Sources). The PLEX thresholds are a teaching choice.", t: `
* INR 1.5 or more with encephalopathy, or 2.0 or more without, not corrected by vitamin K
> **Now:** glucose, paracetamol level, ammonia, blood gas and lactate. Call the transplant center the same day
? Paracetamol, or cause undetermined? || Yes || Start NAC now ;; Discontinue with the center if another cause is confirmed || No
% Encephalopathy grade || None or I | Low-stimulation environment, no sedation ;; Glucose every 1–2 h ;; Regrade every 1–2 h || II | PICU, ammonia ;; Discuss transfer ;; Discuss PLEX || III or IV | **Intubate** ;; Sodium 145–150, CO₂ 35–40 ;; Treat ICP
? Ammonia above 150 µmol/L and rising, or AKI? || Yes || Early CKRT || No
? **King's College criteria met,** or progressive encephalopathy, or Wilson disease? || Yes || Transplant decision today ;; Document INR and grade, obtain samples ;; **PLEX: plasma, daily for 3 days** || No: reassess daily
! Pupil change or posturing: 3% saline or mannitol now, call the center
= Awake, stable glucose, INR falling **without** plasma, or bridged to transplant` },
    { ids: ["anaphylaxis"], title: "Anaphylaxis: stepwise management", src: "Resuscitation Council UK pack, January 2026; WAO 2020; AHA 2025 (under Sources).", t: `
* Acute airway, respiratory or circulatory compromise, with or without rash
> Remove the trigger. Call for help. Supine with legs elevated; sitting if in respiratory distress
! **Epinephrine 0.01 mg/kg IM (max 0.5 mg)**, anterolateral mid-thigh, immediately
> Oxygen 15 L/min. Monitor, BP every 1–2 min
? Pulseless? || Yes || CPR ;; **Epinephrine 0.01 mg/kg IV/IO (max 1 mg)** every 3–5 min ;; Rapid fluid bolus, ECMO team || No
? Improved at 5 min? || No: dose 2 || Same IM dose, opposite thigh ;; IV or IO ;; Hypotension: rapid fluid 10 mL/kg || Yes: observe
% Persistent feature || Stridor | Nebulized epinephrine ;; Airway team, early intubation || Wheeze | Salbutamol with ipratropium ;; IM dose first || Hypotension | Fluid 10 mL/kg again ;; Echo
? No improvement after **2 IM doses**? || Yes: refractory || **Epinephrine infusion 0.1 mcg/kg/min** ;; IM every 5 min until infusing ;; PICU || No
? Persistent hypotension on the infusion? || Yes || Norepinephrine, then vasopressin ;; Beta-blocker: glucagon ;; ECMO early || No
= No stridor or wheeze, normal BP. Tryptase at 1–2 h, observe 2, 6 or 12 h, autoinjector and plan` },
    { ids: ["resp-failure"], title: "Escalation of respiratory support", src: "Royal Children's Hospital Melbourne guideline 2025, Milési 2014, PALS 2025 (under Sources), and the steps of this page.", t: `
* Low SpO₂ or respiratory distress
! Apnea, gasping or decreasing consciousness: bag-mask ventilation with 100% oxygen, intubate
% Severity || Mild | Nasal cannula, lowest effective flow || Moderate | Mask 6–10 L/min ;; Or high flow 2 L/kg/min || Severe | Non-rebreather 15 L/min immediately ;; Then high flow or CPAP
> Reassess at 15 and 60 min: respiratory rate, work of breathing, heart rate, FiO₂
? FiO₂ still above 40–60%, or no reduction in work of breathing on high flow? || Yes || CPAP 5–8 cmH₂O or BiPAP ;; Blood gas ;; PICU || No: continue, then wean
? Fatigue, pH below 7.25 and falling, or apnea? || Yes || **Intubate.** Do not wait for failure on 100% oxygen || No
= Target SpO₂ on FiO₂ below 40%, no distress. Reduce the FiO₂ first, then the flow or pressure` },
    { ids: ["mediastinal-mass"], title: "Mediastinal mass: safe diagnostic pathway", src: "Hack 2008 (also in Fuhrman and Zimmerman 2022), Tan 2022, McLeod 2019 (under Sources). The sequence is a teaching layout.", t: `
* Widened mediastinum, orthopnea, or facial and neck edema
! Avoid supine positioning and sedation. **Lower-limb IV** with facial edema
> Upright position, oxygen. Call oncology, anesthesia, ENT or thoracic surgeon, PICU, ECMO
> CBC with smear and flow cytometry, LDH, uric acid, AFP, β-hCG. Upright chest radiograph and echo
? Syncope, hypotension or effusion? || Yes || Fluid 10 mL/kg by lower-limb IV ;; Drain tamponade upright under local anesthesia || No
% Risk || **High:** stridor, orthopnea, SVC syndrome, trachea 70% or less, effusion | Local anesthesia only ;; PICU, airway team at the bedside || **Low:** none of these | Remain upright and awake ;; Least invasive source first
? Diagnosis from blood, pleural fluid, marrow or lymph node? || Yes || Tumor lysis plan ;; Same-day treatment || No: continue
? Critical airway compromise before biopsy? || Yes || Corticosteroid now with oncology ;; Biopsy within 5 days || No: core needle biopsy, awake
? General anesthesia cannot be avoided? || Yes || Maintain spontaneous breathing, no neuromuscular blocker ;; Rigid bronchoscope ready ;; **ECMO in the room** || No
!! **Acute airway or circulatory collapse:** lateral or prone position; if intubated, advance the tube; rigid bronchoscope; ECMO
= Tissue obtained, treatment started, PICU for 24 h, tumor lysis tests every 4–6 h` },
    { ids: ["cord-compression"], title: "Suspected spinal cord compression", src: "Rogers' Textbook ch. 115, Fuhrman and Zimmerman ch. 92, De Martino 2019 (under Sources). MRI times are usual practice.", t: `
* Back pain with malignancy, or lower-limb weakness, a sensory level or urinary retention
> Spinal immobilization, log roll. Power, sensory level, reflexes, anal tone, bladder scan. Document the time
? Motor deficit or bladder dysfunction? || Yes || **Dexamethasone 1–2 mg/kg IV immediately** ;; Do not await MRI ;; Possible lymphoma: laboratory tests first, oncology advice || No: MRI within 24 h
> Chest radiograph before any sedation to exclude a mediastinal mass
> **MRI of the whole spine.** Not possible: CT myelogram
% MRI findings || Tumor compression | Continue below || Abscess | Urgent surgery ;; Vancomycin with ceftriaxone || Hematoma | Correct coagulopathy, urgent surgery || No compression | Myelitis, Guillain–Barré, spinal cord infarction
% Definitive treatment || Leukemia, lymphoma, neuroblastoma, germ cell | **Chemotherapy** today ;; Tumor lysis plan || No diagnosis, bony compression or instability, rapid or complete deficit | **Surgery** today || Known radiosensitive tumor, or relapse | **Radiotherapy**
> Dexamethasone load given: continue 0.25–0.5 mg/kg IV every 6 h. BP normal to slightly elevated. Bladder catheterization
? Loss of one power grade? || Yes || Immediate surgical and oncology review ;; Modify treatment ;; Repeat MRI || No
= Stable or improving power, corticosteroid taper, bladder and skin care, rehabilitation` },
    { ids: ["clabsi"], title: "Fever with a central line", src: "IDSA 2009 and SHEA 2022 (under Sources).", t: `
* Fever, chills or shock in a child with a central line
? Septic shock? || Yes || Septic shock protocol ;; Antibiotics within 1 h ;; Remove short-term catheter || No
> **Paired cultures** before antibiotics: catheter and peripheral, same time, same volume
> Examine the exit site, tunnel, limb, and other potential sources
> Vancomycin plus cefepime. Shock, neutropenia or multidrug-resistant organism: meropenem. Candida likely: add micafungin
? Tunnel infection, septic thrombophlebitis, or shock with no other source? || Yes || **Remove the catheter today** || No
% Culture at 24–48 h || Both negative | Stop antibiotics ;; Other cause || S. aureus, Candida, Pseudomonas | **Remove catheter** ;; Echo, targeted therapy || Other Gram-negative or enterococcus | Remove short-term catheter ;; Tunneled: salvage possible with a lock || Coagulase-negative staphylococci, both samples | Removed: 5–7 days ;; Retained: 10–14 days with a lock
> Daily cultures. **Day 1 = first negative**
? Still positive at 72 h? || Yes || Remove the catheter ;; Echo and ultrasound for thrombosis ;; 4–6 weeks || No
= Negative cultures, targeted monotherapy, documented stop date` },
    { ids: ["vap"], title: "Suspected VAP: treat, de-escalate, stop", src: "IDSA and ATS 2016 (adults), SHEA 2022, CDC 2026 (under Sources).", t: `
* Ventilated more than 2 days with increasing FiO₂, fever or increased secretions
> Suction, tube position, PEEP, repositioning. Radiograph or ultrasound today
? New persistent infiltrate? || No || Stable oxygenation, purulent secretions and fever: **tracheitis** ;; Clinically stable child: no antibiotic ;; Critically ill child: about 5 days || Yes
? Explained by atelectasis, fluid overload or PARDS? || Yes || Treat the cause ;; Repeat radiograph in 24 h || No
> Aspirate, blood cultures, CBC, CRP. **Before** the antibiotic
% Risk || No risk of a multidrug-resistant organism | Cefepime **or** piperacillin-tazobactam || MRSA colonization or high prevalence | Add vancomycin || Antibiotics in 90 days, 5 days or more in hospital, PARDS, dialysis, shock | Meropenem ;; Add amikacin in shock
% At 48–72 h || Improving, culture negative | **Discontinue** || Improving, pathogen identified | Targeted monotherapy ;; **7 days** in total || Not improving | Review agent and dose ;; Effusion, abscess, other cause ;; Bronchoscopy
= Oxygenation improved, antibiotics stopped at day 7, daily extubation readiness test` },
    { ids: ["cauti"], title: "Fever with a urinary catheter", src: "SHEA 2022, IDSA 2009 and 2025, CDC 2026 (under Sources).", t: `
* Fever, flank or suprapubic pain, or sepsis with an indwelling urinary catheter
? Isolated cloudy or malodorous urine, or a positive culture in a clinically stable child? || Yes || No antibiotic ;; Remove the catheter if possible || No
> Exclude pulmonary, catheter-related, wound and abdominal sources first
? Catheter still indicated? || No || **Remove** ;; Clean-catch or intermittent catheter sample || Yes: replace, then sample from the new catheter
> Urine from the sampling port, never the bag. Blood culture if critically ill
% Severity || Stable | Ceftriaxone ;; Prolonged PICU stay: cefepime || Septic shock | Meropenem ;; One dose of amikacin
? Obstruction on ultrasound? || Yes || **Urgent drainage** || No
% Culture at 48 h || No pyuria, or low colony count | Stop ;; Other cause || One or two organisms | De-escalate, oral when absorbing ;; **7 days**, 10–14 if delayed response || Yeast only | Remove catheter ;; Treat only newborn, neutropenia, procedure, sepsis
= Catheter removed, afebrile, voiding within 6 h` },
    { ids: ["ssi"], title: "Suspected surgical site infection", src: "IDSA 2014 and SHEA 2022 (under Sources).", t: `
* Fever, or wound erythema, pain or discharge after surgery. **Remove the dressing, inspect, mark the margin**
! Pain beyond the erythema, gray or bullous skin, crepitus, or shock: **immediate surgical exploration**, three antibiotics
% Postoperative day || 0–2 | Normal wound: other cause ;; Severe pain or thin turbid discharge: Gram stain, surgeon || 3 and later | Assess for purulence, induration, dehiscence
? Purulence, or a collection on ultrasound? || Yes || **Open and drain** ;; Send pus for culture || No: reassess in 12–24 h
% Extent || Small, drained, clinically stable child | No antibiotic ;; Daily inspection || Fever, or erythema over 5 cm | Clean surgery: cefazolin, or vancomycin for MRSA ;; Abdomen or groin: piperacillin-tazobactam || Cardiac, neurosurgical or implant | Vancomycin and cefepime ;; Surgeon and infectious diseases
? Improved at 48 h? || No || Deep collection: imaging ;; Further drainage ;; Review organism and dose || Yes
= Clean wound, targeted antibiotic, short course, stop date` },
    { ids: ["c-difficile"], title: "Diarrhea after antibiotics", src: "IDSA and SHEA 2018 (children) and SHEA 2023 (under Sources).", t: `
* 3 or more new unformed stools in 24 h
? Explained by laxatives, new feeds or viral infection? || Yes || Address the cause ;; Reassess in 24 h || No
? Under 1 year? || Yes || **Do not test** ;; Seek another cause || No
? 1 to 2 years? || Yes || Exclude other causes first || No
> Single room, gown and gloves, **soap and water**. Send one unformed stool sample
! Shock, ileus or a tense abdomen: treat before the result, surgeon, abdominal radiograph, bladder pressure
? Toxin positive, or PCR positive with compatible findings? || No || No treatment ;; Do not repeat within 7 days || Yes
> Stop the causative antibiotic. Avoid loperamide
% Severity || Mild | Vancomycin orally 10 mg/kg (max 125 mg) every 6 h ;; or metronidazole orally || Severe | Vancomycin orally 10 mg/kg (max 500 mg) every 6 h || Fulminant | Vancomycin by tube, and by rectum with ileus ;; Metronidazole IV ;; PICU and surgeon
? Improved in 3–5 days? || No || Assess colonic drug delivery ;; CT, GI, infectious diseases || Yes
= 10-day course complete, no repeat test, isolation until 48 h of normal stool` },
    { ids: ["analgesia"], title: "Pain: score, treat, repeat", src: "PANDEM 2022; Harriet Lane 2026; ESPNIC 2016 (under Sources). The sequence is a teaching layout.", t: `
* Ventilated, postoperative, injured, or agitated child
> Score: NIPS, FLACC, COMFORT-B or self-report
? Score below 4? || Yes || Regular acetaminophen, nonpharmacologic measures ;; Repeat every 4 h || No
? Correctable cause: tube, bladder, position, ischemia, compartment syndrome? || Yes || **Correct it first** || No
> **Acetaminophen 15 mg/kg (max 1 g)** every 6 h ± NSAID if kidneys, platelets and perfusion allow
! [0-0.5] **Under 6 months: reduced opioid dose,** with continuous cardiorespiratory monitoring
% [0-0.5] First opioid bolus under 6 months, no infusion running || Moderate or severe | **Morphine 0.025–0.05 mg/kg IV (max 2 mg)** || Shock, pulmonary hypertension or renal failure | **Fentanyl 0.5 mcg/kg IV** slowly, instead of morphine
% [0.5-] First opioid bolus from 6 months, no infusion running || Moderate, 4–6 | **Morphine 0.05 mg/kg IV (max 10 mg)** ;; Or an enteral opioid if feeds are tolerated || Severe, 7–10 | **Morphine 0.1 mg/kg IV (max 10 mg)** || Shock, asthma, pulmonary hypertension or renal failure | **Fentanyl 1 mcg/kg IV (max 100 mcg)** slowly, instead of morphine
> Repeat the score 15–30 min after IV, 60 min after enteral
? Score below 4? || Yes || No new infusion. Score every 4 h, bolus if pain recurs || No
% Opioid infusion running? || No | Repeat the bolus to effect ;; Continuous pain: **start** morphine 10–30 mcg/kg/h, or fentanyl 1–3 mcg/kg/h ;; Understands the button, usually from 6 years: PCA || Yes | Bolus equal to 1 h of the infusion ;; 3 or more boluses in 4 h: increase the infusion by 10–20%
? Still 4 or more? || Yes || Add a second mechanism: regional, ketamine, gabapentin ;; Senior or pain service review || No
! Bradypnea or apnea: stop the opioid, ventilate, **naloxone**
= Score below 4. Convert to enteral as soon as feeds are tolerated. **After 5 days: weaning plan**` },
    { ids: ["sedation-delirium"], title: "Sedation to a written target", src: "PANDEM 2022; ESPNIC 2016 (under Sources). The sequence is a teaching layout.", t: `
* Ventilated child, or child on noninvasive support, not tolerating care
! Exclude first: tube displacement, obstruction, pneumothorax, hypoxemia, hypoglycemia, seizure
? Pain score 4 or more? || Yes || **Analgesia first** ;; Then score sedation || No
> Write today's target. Default SBS 0 to −1. Score now
% Sedative infusion running? || No, on target | No sedative. Score every 4 h || No, above target | **Start dexmedetomidine 0.2–1 mcg/kg/h** ;; Bradycardia, AV block or shock: choose another agent || Yes | Record the drug, the rate and the boluses in the last 4 h ;; Continue with that drug
> Score every 4 h and after every change
% Score with the infusion running || Below target | Reduce that infusion by 10–20%, or pause || On target | No change. Assess extubation || Above target | **One bolus: midazolam 0.05 mg/kg IV (max 2 mg)**, repeat after 5 min
? 3 or more boluses in 4 h? || Yes || Increase the running infusion by 10–20%, within its range ;; Already at the maximum: **start a second agent** || No
% If a second agent is required, one at a time || Feeds tolerated | Enteral clonidine or lorazepam || Bronchospasm or opioid tolerance | Start ketamine 0.1–0.5 mg/kg/h || Neither suitable | Start midazolam 0.05–0.12 mg/kg/h
? Agitated despite adequate doses? || Yes || Score WAT-1 and CAPD ;; Treat withdrawal or delirium first. No further benzodiazepine for delirium || No
? Deep sedation still indicated this morning? || No || Return to SBS 0 to −1 || Yes
> Extubation within 48 h: dexmedetomidine, if running, continues through extubation. On midazolam: change to dexmedetomidine or a short propofol bridge
= Calm, arousable, breathing. **Day 5: weaning plan**` },
    { ids: ["neuromuscular-blockade"], title: "Neuromuscular blockade: start, titrate, stop", src: "PANDEM 2022; Fuhrman 6th ed., ch. 131 (under Sources). The sequence is a teaching layout.", t: `
* Asynchrony, ICP crisis or dangerous movement despite optimal sedation
? Airway secured, ventilator alarms active? || No || **Do not give the drug** || Yes
? SBS −2 to −3 reached? || No || Start, or increase, an opioid **and** a midazolam infusion first ;; Dexmedetomidine alone is insufficient || Yes
> Baseline pupils and train-of-four
% Drug || Renal or hepatic failure, asthma | **Cisatracurium 0.15 mg/kg IV** || Rapid onset | **Rocuronium 0.6 mg/kg IV** || Hemodynamic instability | **Vecuronium 0.1 mg/kg IV (max 10 mg)** ;; Or cisatracurium
? Repeated doses required? || No || Intermittent bolus only || Yes
> **Start the infusion** of the same drug: cisatracurium 2–4 mcg/kg/min, rocuronium 0.3–0.6 mg/kg/h, or vecuronium 0.05–0.1 mg/kg/h
% Train-of-four on the infusion || 0 of 4 | Check electrodes ;; Pause or reduce 10–15% || 1–2 of 4 | Target: continue || 3–4 of 4 | Goal met: no change ;; Not met: bolus, increase 10–15%
! Tachycardia, hypertension or lacrimation: **assume awareness**, give an analgesic and sedative bolus
> Every 24 h, if safe: pause until movement returns. Continue only if still indicated
? Four equal twitches and spontaneous movement? || No || Continue full sedation ;; Exclude residual block, electrolytes, myopathy || Yes
= Reduce sedation, resume the scores. Blocked for days: expect opioid tolerance` },
    { ids: ["withdrawal-weaning"], title: "From infusion to enteral, and off", src: "PANDEM 2022; Tobias 2000; Siddappa 2003; Rogers 5th ed., ch. 14 (under Sources). The sequence is a teaching layout.", t: `
* Opioid, benzodiazepine or alpha2-agonist infusion, patient improving
% Days of infusion || Below 3 | Halve, then stop || 3–5 | 20% of the starting rate daily || Above 5 | **Convert to enteral**
> Total of 24 h: infusion plus boluses. QTc before methadone
% Convert || Opioid | **Methadone every 8 h** || Midazolam | **Lorazepam every 6 h** || Dexmedetomidine | **Clonidine every 6 h**
> Infusion: 50% after enteral dose 2, 25% after dose 3, **stop after dose 4**
> Same enteral dose for 24–48 h, rescue doses, WAT-1 every 12 h
? WAT-1 3 or more? || Yes || Exclude pain, sepsis, hypoxemia, hypoglycemia ;; **Rescue dose**, repeat the score after 1 h ;; Still positive: previous dose, hold 24–48 h || No
? SBS −2 or below, or bradypnea? || Yes || Hold the next dose ;; Methadone accumulation: monitored bed, naloxone || No
> Reduce one class by 10–20% of the **original** dose. Alternate the days
> Opioid and benzodiazepine stopped: taper clonidine over 7–10 days
= Off all drugs, WAT-1 below 3 for 72 h. **Written plan at transfer**` },
    { ids: ["delirium"], title: "Delirium: screen, cause, bundle", src: "PANDEM 2022; ESPNIC 2016 (under Sources). The sequence is a teaching layout.", t: `
* Every PICU patient, twice daily
? Responds to voice? || No || Cannot be assessed ;; Reduce sedation if not indicated, repeat || Yes
> CAPD, or psCAM-ICU (6 months to 5 years), or pCAM-ICU (from 5 years)
? CAPD 9 or more, or CAM positive? || No || Continue the bundle, repeat in 12 h || Yes
! Life-threatening causes first: hypoxemia, shock, hypoglycemia, sepsis, seizure, raised ICP
? Pain score 4 or more, or WAT-1 3 or more? || Yes || Treat pain, then withdrawal ;; Repeat the screen || No
? Receiving a benzodiazepine or an anticholinergic? || Yes || Benzodiazepine: reduce and stop, taper after 5 days or more ;; Anticholinergic: stop or replace || No
> Sedation still required: dexmedetomidine 0.2–1 mcg/kg/h
> Bundle: light and dark cycle, parent, glasses and hearing aids, mobility, devices out
? Severe, refractory and dangerous after 24–48 h? || No || Continue, rescreen every 12 h || Yes
> ECG, potassium, magnesium. Psychiatry or senior approval
> Low-dose quetiapine or risperidone. **QTc 500 ms or more: stop**
= Screen negative for 24–48 h: stop the antipsychotic before transfer` },
    { ids: ["procedural-sedation"], title: "Procedural sedation: from request to discharge", src: "AAP/AAPD 2019, reaffirmed 2025; Korean guideline 2026; Harriet Lane 2026 (under Sources). The sequence is a teaching layout.", t: `
* Procedure requested in a spontaneously breathing child
? Achievable with distraction, sucrose, topical or local anesthesia? || Yes || No sedative || No
? ASA III–V, difficult airway, OSA, mediastinal mass, or unstable? || Yes || **Anesthesiology first** ;; Controlled environment or secured airway || No
? Fasted: clear liquids 2 h, human milk 4 h, formula or light meal 6 h? || No || Elective: delay ;; Urgent: weigh the risk, lightest effective sedation || Yes
> Consent, SOAPME, second clinician, SpO₂, ECG, BP, **capnography**. Rescue drugs drawn up. Time-out
% Goal || Painful | **Ketamine 1 mg/kg IV (max 150 mg)** ;; Or midazolam, then fentanyl ;; Plus local anesthesia || Painless, still | **Dexmedetomidine 2–3 mcg/kg IN (max 200 mcg)** ;; Or propofol by a credentialed team || Anxiolysis | **Midazolam 0.2 mg/kg IN (max 10 mg)** or 0.5 mg/kg PO (max 20 mg)
> Wait for the peak, score depth (UMSS), then repeat a smaller dose if required
? Capnogram lost, SpO₂ below 90% or apnea? || Yes || **Stop.** 100% oxygen, jaw thrust ;; Chest effort present: CPAP, treat as obstruction or laryngospasm ;; No effort: bag-mask ventilation, reversal || No
? Maximum planned dose reached, conditions inadequate? || Yes || Stop, recover, involve anesthesiology || No
! Procedure ends: **stimulus gone, highest risk of apnea.** Remain at the bedside
> Observations every 5 min until awakening, then every 10–15 min
= Aldrete 9 or more, awake 20 min unstimulated, room-air SpO₂ and consciousness at baseline` },
    { ids: ["thyroid-storm"], title: "Thyroid storm: treatment sequence", src: "Rogers' Textbook ch. 109, European guideline 2022, Japanese guideline 2016 (under Sources).", t: `
* Hyperpyrexia, marked tachycardia and altered mental status with goiter or known Graves disease
> TSH, free T4 and T3, cortisol, CBC, liver function tests, cultures. **Do not wait for them**
> Active cooling, paracetamol, cautious fluid. Avoid aspirin
> **Hydrocortisone 2 mg/kg IV (max 100 mg)**
% Ventricular function on echo || Preserved | Propranolol 0.5 mg/kg PO (max 40 mg) every 6 h || Reduced or uncertain | Esmolol 50 mcg/kg/min, small increments || Shock | No beta-blocker ;; Cardiology, vasoactive, ECMO team
> **Methimazole** orally, by enteral tube or rectally
! Wait **1–2 h**. Only then iodine: SSKI 5 drops, infant 2 drops, every 6–8 h
> Treat the precipitant. Antibiotics until infection is excluded
? Heart rate, temperature and mental status improved at 24–48 h? || No || **Plasma exchange** ;; Cholestyramine ;; Early surgery, ECMO || Yes
= Normal heart rate for age, normal mental status, methimazole continued with endocrinology` },
    { ids: ["hypothyroid-infant"], title: "Suspected congenital hypothyroidism", src: "AAP 2023, European consensus 2021, Rogers' Textbook ch. 109 (under Sources).", t: `
* Positive screen, or hypothermia, lethargy, edema or prolonged jaundice
> Same-day venous TSH and free T4
? Below 35.5 °C, bradycardia, apnea, hyponatremia or coma? || Yes: crisis || Airway, early ventilation ;; Cortisol sample, then **hydrocortisone 2 mg/kg IV (max 100 mg)** ;; Glucose, gradual rewarming, antibiotics ;; **Levothyroxine IV** with endocrinology || No
% Result || TSH high, free T4 low | **Start today** ;; 10–15 mcg/kg PO (max 50 mcg) || TSH above 20 mU/L in week 2, free T4 normal | Start || TSH 6–20 mU/L after day 21, free T4 normal | Start, or repeat in 1–2 weeks || TSH not elevated, free T4 low | **Central:** assess cortisol first ;; Hydrocortisone before levothyroxine
? Preterm, ill, or twin of an affected infant with a normal screen? || Yes || Second sample at 10–14 days || No
> Family education. Separate from soy, iron and calcium. Thyroid imaging and hearing assessment later
> TSH and free T4 at 1–2 weeks, then every 2 weeks until TSH is normal
= TSH normal, free T4 in the upper half for age` },
    { ids: ["abdominal-compartment"], title: "Tense abdomen: assessment to decompression", src: "Consensus 2013 (pediatric definitions and accepted statements) and Rogers' Textbook, chapter 100. The sequence is a teaching layout.", t: `
* Tense abdomen, or shock, oliguria or rising ventilator pressure in a child at risk
> **Bladder pressure:** flat, end of expiration, 30–60 s after the saline
% Reading || 10 mmHg or less | Repeat every 4–6 h while at risk ;; Assess for another cause || Above 10, no organ dysfunction | **Intra-abdominal hypertension** ;; Bowel decompression, abdominal wall compliance, position, fluid balance ;; Repeat within hours || Above 10, new organ dysfunction | **Compartment syndrome** ;; Immediate surgical consultation
? Hemorrhage, bowel necrosis or perforation? || Yes || Immediate surgery ;; Concurrent resuscitation || No
> Concurrently: bowel decompression, sedation, trial of neuromuscular blockade, maintain MAP, avoid boluses
? Free fluid on ultrasound? || Yes || Percutaneous drainage, monitor BP ;; Repeat measurement || No
? Organ function recovering and pressure falling? || Yes || Continue monitoring ;; Zero or negative balance || No
! **Decompressive laparotomy.** No absolute pressure threshold. In the PICU if unstable for transfer
= Open abdomen, pressure monitoring under the dressing, early closure` },
    { ids: ["chylothorax"], title: "Chylothorax by drain volume", src: "Chylothorax Work Group algorithm, version 2.0, March 28, 2024; Johns Hopkins All Children's Hospital pathway, June 2025; Lion 2022 (under Sources).", t: `
* Within 30 days of surgery: milky effluent, or above 20 mL/kg/day from 24 h after the chest is closed
> Send pleural fluid. **Any one criterion:** triglyceride above 110 mg/dL, lymphocytes above 80%, chylomicrons, or triglyceride above serum
> Ultrasound of the head and jugular veins for thrombosis. Echo of the SVC and pressures
? Enteral feeding possible? || Yes || Fat-modified (MCT) diet for 24–72 h, then reassess || No: NPO, reassess daily
% Drain volume on the diet || Below 10 mL/kg/day | Continue the diet ;; Remove drain below 5 mL/kg/day || 10–20 mL/kg/day | Continue for 4–5 days in total, then escalate || Above 20 mL/kg/day | **Escalate now**
> **Escalation:** NPO with parenteral nutrition. Adjunctive therapy, octreotide first. Replace albumin; check IgG and antithrombin
? Below 10 mL/kg/day on any day? || Yes || Resume the MCT diet || No
? Above 10 mL/kg/day after 7 days NPO? || Yes: refractory || Count all NPO days since diagnosis ;; Echo and catheterization ;; Lymphatic imaging, embolization or duct surgery at a lymphatic center || No
= Below 10 mL/kg/day: complete the MCT diet, 2–6 weeks by anatomy and center` },
    { ids: ["op-btt"], title: "BTT shunt: SpO₂ out of target", src: MAN + "II, pp. 165–169 (over- and under-shunting guides).", t: `
* SpO₂ below 70% or above 85–90%
? Abrupt fall and **absent murmur**? || Yes: shunt occlusion || FiO₂ 1.0, manual ventilation ;; **Heparin 100 units/kg IV (max 5,000 units)** ;; Volume 10 mL/kg, raise the BP ;; OR, catheter lab or ECMO || No
% Direction || Pulmonary undercirculation, below 70% | Airway, lungs, radiograph for pneumothorax ;; Increase BP: 5 mL/kg steps, norepinephrine ;; Increase FiO₂, pH 7.40–7.45, PEEP 5 or less ;; Nitric oxide 20 ppm ;; Echo today || Pulmonary overcirculation, above 85–90% | FiO₂ to 0.21, no alkalosis ;; Ventilated: PaCO₂ 45–50, higher PEEP ;; Start milrinone, diuretic ;; Withhold feeds: NEC risk ;; Echo for a patent duct or collaterals
? Diastolic below 25–30 mmHg, or lactate rising? || Yes || Urgent surgery: clip or revise the shunt || No
? More than 20–30 mL/kg given? || Yes || Reconsider the diagnosis || No
= SpO₂ 75–85%, diastolic above 30 mmHg, lactate falling` },
    { ids: ["op-norwood"], title: "Norwood: balancing Qp and Qs", src: MAN + "II, pp. 174–175; " + CHD + "66.", t: `
* Review lactate, NIRS, SvO₂ and diastolic pressure, then SpO₂
? Sudden fall in SpO₂, no murmur? || Yes || Shunt occlusion: **heparin 100 units/kg IV (max 5,000 units)**, increase BP, ECMO || No
% Pattern (gap = SpO₂ − SvO₂) || SpO₂ above 85%, gap above 35, low diastolic | **Pulmonary overcirculation** ;; FiO₂ to 0.21 ;; Ventilated: PaCO₂ 45–50, reduce the rate, not the tidal volume ;; Milrinone 0.5–0.75 mcg/kg/min: start, or increase if running || SpO₂ 75–85%, gap 25–30 | **Balanced** ;; No change || SpO₂ below 70% | **Pulmonary undercirculation** ;; Airway, lungs, radiograph ;; Increase BP and FiO₂, nitric oxide || SpO₂ 75–80%, gap above 35 | **Low total output** ;; Ventricular function, valve regurgitation, rhythm, tamponade
? Persistent pulmonary overcirculation? || Yes || Exclude arch obstruction: four-limb BP, echo ;; Then clip or revise the shunt || No
! Lactate rising on two drugs: ECMO before arrest
= Lactate falling, diastolic above 30 mmHg, warm extremities` },
    { ids: ["op-glenn"], title: "Low SpO₂ after a Glenn", src: CHD + "31 (ventilation after a Glenn, table 31.4); " + MAN + "II, pp. 93 and 200.", t: `
* SpO₂ below 75%
> Head elevation 30–45°, midline. Airway, lungs and radiograph
? Ventilated with PaCO₂ below 40? || Yes || **Reduce the ventilator rate: PaCO₂ 45–50** ;; Reduce mean airway pressure, PEEP 3–5 || No
? Hb below 90–100 g/L, or low output? || Yes || Red blood cells; support the ventricle || No
% SVC pressure and gradient (SVC − atrium) || SVC high, gradient above 10 | Treat atelectasis or effusion ;; Nitric oxide 20 ppm ;; Echo: anastomotic stenosis or thrombus || SVC high, gradient normal | Ventricle, valve or rhythm ;; Milrinone, pace || SVC low | Venovenous collaterals or hypovolemia ;; Volume, contrast study
? SVC above 18–20 mmHg, or SpO₂ persistently below 70%? || Yes || Same-day catheterization || No
= SpO₂ 75–85%, breathing spontaneously` },
    { ids: ["op-fontan"], title: "Low cardiac output after a Fontan", src: MAN + "II, pp. 199–200; " + CHD + "63.", t: `
* Cool, oliguria, lactate rising
> Rhythm first: loss of atrial contraction requires pacing or cardioversion
% CVP and atrial pressure || Both low | **Hypovolemia** ;; 5–10 mL/kg; replace drain losses || CVP high, atrium low: gradient above 8–10 | **High PVR or conduit obstruction** ;; Drain effusions, lung recruitment ;; Extubate, or reduce mean airway pressure ;; Nitric oxide 20 ppm ;; Image for thrombus or stenosis || Both high | **Ventricular or valve dysfunction** ;; Milrinone, echo || Both high and equal, drainage ceased | **Tamponade** ;; Chest re-exploration
? Low SpO₂ with adequate output? || Yes || Fenestration shunting ;; Acceptable; minimal response to oxygen || No
? No improvement within one hour? || Yes || Echo, then catheterization ;; Exclude obstruction || No
!! Do not defer beyond 24 h: early decision on take-down or ECMO
= Warm, CVP 12–15 mmHg, gradient below 8` },
    { ids: ["op-switch", "op-alcapa"], title: "New ST change or ventricular ectopy", src: MAN + "II, pp. 198–199; " + CHD + "57.", t: `
* New ST change, ventricular ectopy, or LAP rising with lactate
! Coronary problem until proven otherwise. Call the surgeon
> Compare 12-lead ECG with the postoperative baseline. Troponin. Echo for wall motion and coronary flow
? LAP above 12 mmHg? || Yes || **No further volume**: ventricular distension distorts the coronaries ;; Milrinone; diuretic || No
> Optimize coronary perfusion: maintain diastolic pressure, avoid tachycardia, normal Hb and calcium
? Persistent wall motion abnormality or ST change? || Yes || Immediate angiography or revision ;; Open the chest if compression is suspected || No: potassium, magnesium, repeat the ECG in 1 h
! Low output on support: ECMO before arrest
= ST segments at baseline, LAP 5–10 mmHg` },
    { ids: ["op-lvoto"], title: "Hypotension with left ventricular hypertrophy", src: CHD + "51; AHA statement on CPR in heart disease 2018 (under Sources).", t: `
* Hypotension or low output after left ventricular outflow surgery
! Williams syndrome, supravalvar repair or Ross procedure: exclude **coronary ischemia** first. 12-lead ECG, notify surgeon and ECMO team
? New ST change or ectopy? || Yes || Norepinephrine to maintain diastolic BP ;; Immediate coronary imaging or revision || No
? Tachycardia, or loss of atrial contraction? || Yes || Treat pain and fever; restore sinus rhythm or pace both chambers || No
% Echo || Small, hyperdynamic ventricle | Volume in 5 mL/kg increments ;; Inotrope running: stop it ;; Esmolol if obstruction persists || Preserved function, vasodilation | Norepinephrine || Reduced contractility | Milrinone if BP allows, low-dose epinephrine || New VSD, valve regurgitation or gradient | Surgical review
? AV block after myectomy or Konno procedure? || Yes || Dual-chamber pacing, await recovery to day 10–12 || No
= Slow regular rhythm, diastolic above 35 mmHg` },
    { ids: ["op-coarctation"], title: "Hypertension after coarctation repair", src: CHD + "15 and 19 (post-coarctectomy syndrome, drugs) and 45; " + MAN + "II, p. 201.", t: `
* Right arm systolic above the target
> Measure right arm and leg BP. Treat pain, agitation and urinary retention first
? Lower-limb weakness? || Yes || Spinal cord ischemia: increase MAP, surgeon, urgent MRI || No
? Arm-leg gradient above 20 mmHg? || Yes || Residual obstruction: echo or CT before further drugs || No
% Timing || First 24 h: catecholamines | **Esmolol infusion** ;; Then nicardipine or nitroprusside || Days 2–4: renin | ACE inhibitor orally, monitor creatinine ;; Or a beta-blocker
? Abdominal pain, vomiting, distension or bloody stool? || Yes || **Post-coarctectomy syndrome** ;; NPO, control the BP, abdominal radiograph, surgeon || No
> Gradual enteral feeding from 24–48 h once BP is controlled
= BP below the 95th percentile, or the surgeon’s target` },
    { ids: ["op-tof"], title: "High CVP and low output after TOF repair", src: MAN + "II, p. 197; " + CHD + "13 (breathing and the stiff right ventricle) and 59.", t: `
* CVP above 14 mmHg, cool extremities, oliguria
? Drainage ceased? || Yes || Tamponade: chest re-exploration || No
? Atrial ECG: JET or AV block? || Yes || JET: cooling, magnesium, amiodarone ;; AV block: dual-chamber pacing || No
% Echo || Residual VSD | Early surgery: poorly tolerated || Outflow gradient, or RV pressure above two thirds of systemic | Surgery or catheterization || Antegrade PA flow in diastole | **Restrictive RV physiology**: continue below
> Keep the CVP 10–14 mmHg. Do not diurese in the first hours
> Reduce mean airway pressure, PEEP 4–5. Early extubation if stable
> Milrinone 0.25–0.75 mcg/kg/min, low-dose epinephrine. Drain tense ascites
? SpO₂ 85–90% with lactate falling? || Yes || Interatrial right-to-left shunting: acceptable || No
= Restrictive physiology usually resolves in 2–4 days` },
    { ids: ["op-tapvr"], title: "Persistent PH after TAPVR repair", src: MAN + "II, p. 198; " + CHD + "39 and 48.", t: `
* Low SpO₂, hypotension or high PA pressure after repair
> Treat the crisis: oxygen, sedation, neuromuscular blockade, pH 7.40 or above, nitric oxide 20 ppm
? Worsening pulmonary edema on nitric oxide? || Yes || **Pulmonary venous obstruction or small left heart** ;; Reduce nitric oxide ;; Urgent echo of the pulmonary veins || No
% Left atrial pressure || Low | 5 mL/kg increments || High, 10 mmHg or more | No further volume ;; Heart rate 140–170/min, milrinone, low-dose epinephrine
? PH beyond 48 h? || Yes || **CT or catheterization of the pulmonary veins**, even with a normal echo || No
!! Refractory crises: early ECMO
= Wean nitric oxide gradually, monitoring LAP` },
    { ids: ["op-paivs", "op-ebstein"], title: "Shock with preserved SpO₂: circular shunt", src: "AATS consensus on pulmonary atresia with intact septum 2025 (DOI 10.1016/j.jtcvs.2025.03.034); practice-based steps are marked on the page.", t: `
* SpO₂ above 85–90%, low diastolic BP, lactate rising
> Color Doppler echo: duct, shunt, pulmonary valve, tricuspid valve
? Flow from duct or shunt → PA → right ventricle → right atrium? || Yes: circular shunt || Prostaglandin running: reduce or stop, with cardiology ;; **Close or clip the duct or shunt today** || No
% Mechanism || Pulmonary overcirculation | FiO₂ to 0.21, PaCO₂ 45–50 ;; Reduce SVR || ST change after RV decompression | RV-dependent coronary circulation ;; Maintain RV preload, immediate surgical review || Infundibular spasm | Volume, rate control ;; Inotrope running: stop it
? Left ventricle small and compressed? || Yes || Avoid boluses ;; Open chest, drain effusions || No
! Acidosis on support: ECMO or surgery, not more drugs
= Lactate falling, diastolic above 30 mmHg` },
    { ids: ["postop-approach"], title: "Failure to wean after cardiac surgery", src: MAN + "II, pp. 177–180 (diaphragm ultrasound algorithm); " + CHD + "14 (nerve injury).", t: `
* Failed extubation, or cannot be weaned
> Echo first: residual lesion or ventricular dysfunction? Then lungs, sedation, muscle strength
? Stridor, weak cry, or choking with feeds? || Yes || Laryngoscopy of the vocal cords ;; NPO until swallow assessment || No
? Elevated hemidiaphragm, or paradoxical breathing? || Yes || **Diaphragm ultrasound during spontaneous breathing** ;; Excursion below 4 mm, absent, or paradoxical || No: airway malacia, effusion, infection
> Paralysis: support, nutrition and weaning trial for 1 week, then repeat ultrasound
% Still failing at 1 week || Below 4 months, or single ventricle | **Plication** || 4 months or older | One more week, then plication
= Spontaneous breathing with full enteral feeds` }
  ];
})();
(function () {
  var byId = {}; ALGOS.forEach(function (a) { a.ids.forEach(function (i) { byId[i] = a; }); });
  Object.keys(byId).forEach(function (i) { var c = PATHWAY_CONTENT[i]; c.extra = [["algo", "Algorithm", byId[i]]].concat(c.extra || []); });
  // What the defect is, before the operation. General teaching from the lesion chapters of the two textbooks.
  var D = {
    "op-pda": ["Persistent patency of the ductus arteriosus between aorta and pulmonary artery. Left-to-right shunt in systole and diastole.", "Preterm birth. In term infants often isolated, or with a VSD or coarctation. Essential for survival in duct-dependent lesions.", "Bounding pulses, wide pulse pressure, continuous murmur. Preterm: ventilator dependence, pulmonary hemorrhage, NEC and AKI."],
    "op-asd": ["Defect in the atrial septum: secundum (middle), primum (low, part of AVSD), sinus venosus (high). Partial anomalous veins drain part of a lung to the right side.", "Sinus venosus defects are usually associated with an anomalous right upper vein.", "Usually asymptomatic. Fixed split second heart sound, right heart dilatation, arrhythmia or PH later."],
    "op-vsd": ["Defect in the ventricular septum: perimembranous (most common), inlet, outlet, or muscular.", "Isolated, or part of TOF, truncus, coarctation, AVSD, transposition. Outlet type can cause aortic valve prolapse and regurgitation.", "As pulmonary vascular resistance falls at 4–8 weeks: tachypnea, diaphoresis with feeds, growth failure. A small defect causes only a loud murmur."],
    "op-avsd": ["Failure of endocardial cushion fusion: primum ASD, inlet VSD and a common AV valve. The partial form has no VSD but a cleft left valve.", "Trisomy 21. Also TOF, or one hypoplastic ventricle (unbalanced).", "Heart failure in the first months, early PH. Left superior QRS axis on ECG."],
    "op-tapvr": ["No pulmonary vein drains to the left atrium. Types: supracardiac, cardiac, infracardiac, mixed. All pulmonary venous return enters the right side, and survival depends on an atrial communication.", "Infracardiac type is usually obstructed. Heterotaxy.", "Obstructed: cyanosis and shock on day 1, diffuse pulmonary opacification, small heart, no response to oxygen. Unobstructed: mild cyanosis and failure over weeks."],
    "op-truncus": ["**Truncus:** a single great vessel with one valve and a VSD supplies the systemic, pulmonary and coronary circulations. **AP window:** a communication between aorta and pulmonary artery with two normal valves.", "Truncus: 22q11 deletion, interrupted arch, truncal valve regurgitation, coronary anomalies. AP window: interrupted arch, coronary from the PA.", "Heart failure in the first weeks as pulmonary vascular resistance falls. Bounding pulses, mild cyanosis in truncus. Early PH."],
    "op-coarctation": ["**Coarctation:** narrowing adjacent to the duct. **Interrupted arch:** complete discontinuity. Type A after the left subclavian, B between left carotid and subclavian, C before the left carotid.", "Bicuspid aortic valve, VSD, mitral disease, Turner syndrome. Type B interruption: 22q11 deletion.", "Newborn: shock at ductal closure, weak femoral pulses, lower postductal SpO₂. Older child: upper-limb hypertension, weak femoral pulses."],
    "op-lvoto": ["Obstruction at the valve, below it (membrane, muscle or tunnel) or above it.", "Valvar: bicuspid valve, coarctation. Subvalvar: VSD, interrupted arch. Supravalvar: Williams syndrome, with branch pulmonary artery and coronary ostial stenosis.", "Critical neonatal stenosis: shock at ductal closure. Older: murmur, syncope or chest pain with effort."],
    "op-tof": ["Anterior deviation of the outlet septum. VSD and overriding aorta. Right ventricular outflow obstruction with right ventricular hypertrophy.", "22q11 deletion, trisomy 21, right aortic arch, coronary across the outflow, absent pulmonary valve.", "Cyanosis proportional to outflow obstruction, ejection murmur, hypercyanotic spells. Spell management: knees to chest, oxygen, morphine, volume, a vasoconstrictor, beta-blocker."],
    "op-paivs": ["Pulmonary valve atresia without a VSD. The right ventricle and tricuspid valve are hypoplastic, and suprasystemic pressure may cause ventriculocoronary connections.", "Tricuspid regurgitation, coronary fistulas, coronary ostial stenosis or atresia.", "Cyanosis in the first hours or days as the duct closes. Requires prostaglandin."],
    "op-btt": ["Palliative procedure: a graft that provides a controlled pulmonary blood flow until later repair.", "Indicated in pulmonary atresia, severe TOF, tricuspid atresia, and as part of the Norwood.", "Preoperative cyanosis or duct dependence. The alternative is ductal stenting."],
    "op-norwood": ["Left heart inadequate for the systemic circulation: hypoplastic left heart syndrome and variants. The right ventricle supports both circulations through the duct.", "Restrictive atrial septum (an emergency at birth), tricuspid regurgitation, hypoplastic aorta, genetic syndromes.", "Initially well, then shock with poor pulses at ductal closure, often on days 2–7. Survival depends on prostaglandin and an unrestrictive atrial communication."],
    "op-glenn": ["Stage 2 palliation for single-ventricle physiology. It removes the volume load of the shunt.", "Hypoplastic left heart, tricuspid atresia, double-inlet ventricle, unbalanced AVSD.", "Before it: progressive cyanosis as the child outgrows the shunt. Catheterization or CT assesses pulmonary pressure and arteries."],
    "op-fontan": ["Stage 3: systemic venous return flows passively to the lungs, and the single ventricle supports the systemic circulation.", "Requires low pulmonary vascular resistance, preserved ventricular function, a competent AV valve and sinus rhythm.", "Before it: exertional cyanosis, collaterals. SpO₂ rises into the 90s, or stays lower with a fenestration."],
    "op-switch": ["The aorta leaves the right ventricle and the pulmonary artery the left. Parallel circulations: survival depends on mixing.", "Intact ventricular septum, or a VSD, sometimes with left ventricular outflow obstruction. Coronary anatomy determines surgical risk.", "Severe cyanosis on day 1, unresponsive to oxygen, without respiratory distress. Prostaglandin, and balloon septostomy if mixing is poor."],
    "op-cctga": ["Atrioventricular and ventriculoarterial discordance: physiologically corrected flow, with a systemic **right** ventricle.", "VSD, pulmonary stenosis, tricuspid regurgitation, AV block.", "May be asymptomatic for years. Otherwise determined by associated lesions: failure, cyanosis or bradycardia."],
    "op-mitral": ["**Stenosis:** supravalvar ring, parachute valve, commissural fusion. **Regurgitation:** cleft, prolapse, annular dilatation, rheumatic, endocarditis.", "Shone complex: serial left-sided obstructions. AVSD. ALCAPA. Rheumatic disease in the older child.", "Tachypnea, pulmonary edema, growth failure, recurrent respiratory infections, PH."],
    "op-alcapa": ["Anomalous origin of the left coronary artery from the pulmonary artery. As pulmonary pressure falls, flow reverses and causes left ventricular ischemia.", "Usually isolated. Mitral regurgitation from papillary muscle ischemia.", "At 2–3 months: diaphoresis and crying with feeds, severe cardiomegaly, deep Q waves in I and aVL. Later: exertional syncope."],
    "op-ebstein": ["Apical displacement of the tricuspid leaflets, atrialization of the right ventricle, and tricuspid regurgitation.", "ASD, accessory pathway (WPW), pulmonary stenosis or atresia.", "Newborn: cyanosis, massive cardiomegaly, pulmonary hypoplasia. Older: SVT, exercise intolerance, murmur."],
    "op-rings": ["**Ring:** arch vessels encircle the trachea and esophagus, such as a double arch, or a right arch with a left ligament. **Sling:** the left pulmonary artery passes behind the trachea.", "22q11 deletion with a right arch. Complete tracheal rings with a sling.", "Stridor from birth, worse with feeds or crying; dysphagia for solids; recurrent respiratory infections."]
  };
  var points = function (t) { var L = t.split(/(?<=\.) (?=[A-Z*])/); return L.length < 2 ? " " + t : L.map(function (x) { return "\n- " + x.replace(/\.$/, ""); }).join(""); };
  Object.keys(D).forEach(function (i) { var c = PATHWAY_CONTENT[i], d = D[i].map(points), at = c.extra.findIndex(function (x) { return x[0] === "op"; }); c.extra.splice(at, 0, ["defect", "Cardiac defect", "• **Definition:**" + d[0] + "\n• **Associations:**" + d[1] + "\n• **Preoperative presentation:**" + d[2]]); });
  var STAGES = "### Source of pulmonary blood flow\n>> Stage | Source\n> 1: Norwood or shunt | Systemic artery or ventricle through a conduit\n> 2: Glenn | SVC flow, passive\n> 3: Fontan | SVC and IVC flow, passive\n### Expected SpO₂\n>> Stage | SpO₂\n> 1 | 75–85%\n> 2 | 75–85%\n> 3 | 85–95% ;; lower with a fenestration\n### Main complications\n>> Stage | Complications\n> 1 | Unbalanced circulation, shunt thrombosis, coronary steal, sudden arrest\n> 2 | High SVC pressure, hypertension, venous collaterals, hypocapnia\n> 3 | Low output, effusions, chylothorax, arrhythmia, thrombosis\n### Ventilation\n>> Stage | Target\n> 1 | Balance with FiO₂ and PaCO₂ ;; Lowest effective FiO₂\n> 2 | PaCO₂ 45–50, low mean airway pressure ;; Early extubation\n> 3 | Spontaneous breathing, low mean airway pressure, no atelectasis\n### Long term\n• Elevated central venous pressure: liver disease, protein-losing enteropathy, plastic bronchitis, arrhythmia, thrombosis.";
  ["op-norwood", "op-glenn", "op-fontan"].forEach(function (i) { var x = PATHWAY_CONTENT[i].extra; x.splice(x.findIndex(function (y) { return y[0] === "op"; }) + 1, 0, ["stages", "Stages side by side", STAGES]); });
  PATHWAY_CONTENT["postop-approach"].extra.push(["nerves", "Nerve injuries", ">> Nerve | Findings and assessment\n> Recurrent laryngeal: PDA, arch, rings | Weak cry, stridor, choking ;; Laryngoscopy before oral feeds\n> Phrenic: shunt, Glenn, Fontan, arch | Failed weaning, elevated hemidiaphragm ;; Ultrasound during spontaneous breathing: normal is 4 mm or more\n> Spinal cord: coarctation | Paraplegia on emergence ;; Increase MAP, MRI, surgeon\n• Positive pressure masks diaphragm paralysis. Image during spontaneous breathing.\n• Vocal cord paralysis can follow PDA surgery, especially in preterm infants."]);
  if (PATHWAY_CONTENT["postop-approach"].sources.indexOf("Henry BM") < 0) PATHWAY_CONTENT["postop-approach"].sources = PATHWAY_CONTENT["op-pda"].sources.split("\n").filter(function (l) { return l.indexOf("Henry BM") === 0; }).join("\n") + "\n" + PATHWAY_CONTENT["postop-approach"].sources;
  PATHWAY_CONTENT.chylothorax.extra.push(["addon", "Adjunctive therapy", "• Start with high volume or while NPO. Replace losses first.\n### Replace\n>> Product | Indication and dose\n> Albumin 25% | Keep serum albumin above 30 g/L (3 g/dL) ;; 0.5–1 g/kg (max 25 g) every 6 h for 24 h\n> IVIG | IgG below 4 g/L (400 mg/dL), or below 6 g/L if infected or immunosuppressed ;; 400 mg/kg IV\n> Antithrombin | Level below 60–80%, especially on heparin ;; Units = (120 − level) × kg ÷ 1.4 ;; Not more than twice a week\n> Plasma | Alternative to antithrombin ;; 10 mL/kg or more\n### Reduce lymph flow\n>> Drug | Dose and evidence\n> Octreotide | After 2–6 days of high volume ;; 3 mcg/kg/h IV, or 40 mcg/kg/day subcutaneous in 3 doses\n> Propranolol, enteral | 0.5–2 mg/kg/day in 3 doses ;; Monitor BP, heart rate, glucose\n> Midodrine, enteral | 0.1 mg/kg (max 10 mg) every 8 h ;; Case reports only\n> Sildenafil, enteral | 2–4 mg/kg/day in 3 doses ;; **Not above 1 mg/kg a dose** ;; Case reports only\n> Corticosteroid | No established agent, dose or timing\n• High thrombotic risk, and antithrombin can be low."],
    ["feeds", "Feeds and nutrition", ">> Age | Feed\n> [0-1] Under 1 year | Defatted human milk with an MCT formula, plus vitamins A, D, E and K ;; Or an MCT infant formula, plus vitamin D 400 units a day\n> [1-14] 1–13 years | MCT enteral formula ;; Milk protein allergy: amino acid formula, very low fat\n> Eats orally | Start with 10 g a day or less of long-chain fat\n### Essential fatty acids\n• Deficiency can appear in 1–3 weeks: dry scaly skin, sparse hair, impaired wound healing. Add walnut oil.\n• Long restriction: fatty acid profile. A triene to tetraene ratio above 0.4 confirms it.\n### Parenteral nutrition\n>> Component | Target\n> Protein, preterm | 3.5–4 g/kg/day\n> Protein, 0–2 years | 3–4 g/kg/day\n> Fat | Still needed: at least 0.5 g/kg/day of soybean oil, or 2–2.5 g/kg/day of mixed oil\n> Laboratory | Daily chemistry, magnesium and phosphate until stable ;; Triglycerides 1–2 times a week\n### Duration of the diet\n>> Source | Duration\n> Work Group 2024 | 2 weeks from the first day below 10 mL/kg/day ;; Not tested in Fontan patients\n> Johns Hopkins All Children's 2025 | **6 weeks** after a Glenn or other SVC connection ;; 4 weeks for the rest\n• Select with the surgeon and dietitian. The short course is untested after a Fontan, so the longer course is more conservative."]);
  var CITE = "Yelbuz TM, Bin-Moallim MA, Husain WJM, et al, eds. Manual of Pediatric Cardiac Care. 2nd ed. Springer Singapore; 2024. Volumes I and II.\nUngerleider RM, Meliones JN, McMillan KN, et al, eds. Critical Heart Disease in Infants and Children. 3rd ed. Elsevier; 2019.";
  PATHWAYS.forEach(function (p) { var c = PATHWAY_CONTENT[p.id]; if (!c) return; if (p.system === "surgery" || byId[p.id]) c.sources = c.sources.replace("Manual of Pediatric Cardiac Care, 2nd ed.\nCritical Heart Disease in Infants and Children, 3rd ed.", CITE); if (c.sources.indexOf("Ungerleider") < 0 && byId[p.id]) c.sources += "\n" + CITE; });
})();
