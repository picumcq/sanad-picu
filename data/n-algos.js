"use strict";
/* Bedside algorithms and lesion summaries for Post Cardiac Surgery. Original flowcharts: the steps follow the references named under each one.
   Lines: "* " start, "> " action, "! " danger, "= " goal, "? question || Yes label || do ;; do || No label", "% question || label | do ;; do || label | do". */
var ALGOS = (function () {
  var MAN = "Manual of Pediatric Cardiac Care, 2nd ed. (Springer, 2024), Vol. ", CHD = "Critical Heart Disease in Infants and Children, 3rd ed. (Elsevier, 2019), ch. ";
  return [
    { ids: ["postop-lcos"], title: "Low output after heart surgery", src: MAN + "II, pp. 117–122; " + CHD + "39 (ECMO). Drug doses: the sources of this page.", t: `
* Cool skin, urine below 1 mL/kg/h, narrow pulse, lactate rising
> Fix first: oxygen, tube and lungs, ionized calcium, potassium, magnesium, glucose, acidosis
? CVP or LAP rising and drains slowing? || Yes || **Tamponade until disproved** ;; Clear the drains, call the surgeon, open the chest || No
? Rhythm too fast, too slow, or atria and ventricles not linked? || Yes || 12-lead and atrial ECG ;; JET: cool, magnesium, amiodarone ;; Block or slow rhythm: pace || No
? Echo: a leak, gradient, valve or coronary problem? || Yes || Surgeon and catheter lab today ;; Drugs do not fix a residual lesion || No
% Filling pressure || Low | 5–10 mL/kg, then look again ;; Search for bleeding || Right for the lesion | Go on || High | Stop fluid ;; Diuretic if BP allows
% Blood pressure || Low, weak heart | Epinephrine 0.02–0.05 mcg/kg/min || Low, warm, strong heart | Norepinephrine or vasopressin || Normal or high, cool skin | Milrinone 0.33–0.75 mcg/kg/min
> Cut demand: no fever, no pain, ventilate, relax if severe
? Lactate still rising on two drugs? || Yes || ECMO team now, before arrest ;; Think of opening the sternum || No
= Warm, passing urine, lactate falling. Wean one drug at a time` },
    { ids: ["postop-jet"], title: "Fast rhythm after heart surgery", src: MAN + "II, pp. 131–133; Sasikumar 2021 (DOI 10.4103/apc.apc_35_21). Amiodarone and magnesium: the sources of this page.", t: `
* Fast rhythm, output falling
? No pulse, or wide complex with collapse? || Yes || No pulse: CPR, shock 2 J/kg, then 4 J/kg ;; Pulse and wide complex: synchronized shock 0.5–1 J/kg || No
> 12-lead ECG, then an **atrial wire ECG**
% What do the P waves show? || P slower than QRS, not linked | **JET**: follow the steps below || P linked, one for one | Sinus: treat pain, fever, low volume ;; Sudden start: SVT, use its page || P faster than QRS | Flutter or atrial tachycardia ;; Overdrive pace or cardiovert
> **JET 1.** Stop the fuel: less epinephrine and dopamine, treat pain, fever and low volume, dexmedetomidine
> **JET 2.** Potassium 4–5 mmol/L, magnesium high-normal, ionized calcium normal
> **JET 3.** Cool to 35–36 °C, no shivering. Some units go to 34 °C
? Still fast with low output? || Yes || **Amiodarone 5 mg/kg IV (max 300 mg)** over 30–60 min ;; Then 5–15 mcg/kg/min || No
? Rate below about 170? || Yes || Pace the atrium 10/min above it: the atrial kick returns || No
! Not controlled and lactate rising: ECMO. JET burns out in days
= Rate slow for 24 h: rewarm slowly, then wean the drug` },
    { ids: ["postop-pacing"], title: "Slow rhythm or no capture", src: "Romer 2019; Kruse 2025 (both under Sources); " + MAN + "II, p. 133.", t: `
* Slow heart, or spikes without a pulse wave
> Oxygen and ventilation first: hypoxia is the commonest cause in a child
? Output gone? || Yes || CPR ;; Box to maximum output, asynchronous (DOO or VOO) || No
? Pacing wires in place? || No wires || **Epinephrine infusion 0.05–0.3 mcg/kg/min** ;; Pads: transcutaneous pacing with sedation ;; Then a transvenous wire || Wires in place
% What does the box show? || Spike, no QRS | Raise mA, check cables, swap polarity ;; Correct potassium and acidosis || No spike | Asynchronous mode ;; New battery, cable, box || Spikes on beats | Lower the mV number
% Conduction || Block | DDD, or DVI if sensing is poor || Slow sinus, normal QRS | AAI
> Output at 2–3 × threshold, tested every shift
? Threshold above 10 mA, or doubled in a day? || Yes || Prepare a second route now || No
? Conduction back by day 10–12? || Yes || Keep the wires 48 h more ;; 24 h ECG || No
= Permanent pacemaker` },
    { ids: ["postop-bleeding"], title: "Drains too fast, or suddenly quiet", src: MAN + "II, pp. 101–103; " + CHD + "10 (tamponade). Thresholds differ between centers.", t: `
* Drains above 4–5 mL/kg/h, or a sudden stop
? Drains stopped while CVP or LAP rises and BP falls? || Yes: tamponade || Call the surgeon ;; Clear the drains, PEEP down ;; 5–10 mL/kg buys minutes ;; **Open the chest** || No: bleeding
> Tell the surgeon. Warm to 36.5 °C or above. Calcium. Replace blood mL for mL
> Send Hb, platelets, fibrinogen, PT, aPTT, ACT, and TEG or ROTEM
% Which test is wrong? || ACT or aPTT long | **Protamine 0.5–1 mg/kg IV (max 50 mg)** slowly ;; Not by routine with a shunt, Glenn, Fontan or ECMO || Platelets below 100 | Platelets 10–15 mL/kg || Fibrinogen below 1.5–2 g/L | Cryoprecipitate 5–10 mL/kg || PT and aPTT both long | Plasma 10–15 mL/kg
? Tests normal and still bleeding? || Yes || **Surgical bleeding: re-explore** || No
? Above 10 mL/kg in one hour, or 5 mL/kg/h for 3 h? || Yes || Re-explore whatever the tests say || No
= Below 3 mL/kg/h and falling` },
    { ids: ["postop-arrest"], title: "Arrest after heart surgery", src: "AHA statement on CPR in heart disease 2018 (under Sources); " + CHD + "31.", t: `
* No pulse, or a flat arterial wave
> Compress. Call the **surgeon and the ECMO team** in the same minute
? VF or pulseless VT? || Yes || Shock 2 J/kg, then 4 J/kg || No
? Slow or no rhythm, wires in place? || Yes || Pace at maximum output || No
> **Epinephrine 0.01 mg/kg IV (max 1 mg)** every 3–5 min. Fresh suture line: smaller dose if agreed before
> Tube, both lungs, potassium. Diastolic 25 mmHg or above in infants, 30 or above in children
% Which operation? || Shunt or Norwood | No murmur: **heparin 100 units/kg IV (max 5,000 units)** ;; Raise BP || PH risk | Oxygen, nitric oxide 20 ppm, correct acidosis || Coronary moved | Think coronary: surgeon, catheter lab || Glenn or Fontan | Low chest pressure ;; ECMO sooner
? Recent sternotomy? || Yes || **Open the chest within about 5 min** ;; Remove clot, compress the heart by hand || No
! No return of flow by 5–10 min: ECMO-CPR
= Flow back: echo at once, find the cause` },
    { ids: ["ph-crisis"], title: "Pulmonary hypertensive crisis", src: "EPPVDN consensus 2026; AHA/ATS 2015 (under Sources); " + MAN + "II, pp. 89–95.", t: `
* SpO₂ and BP fall together, CVP rises, often after suction or pain
> Stop all touching. Hand-ventilate with 100% oxygen. Check the tube and both lungs
> Opioid bolus, sedation, **neuromuscular blocker**
> pH 7.40 or above, PaCO₂ 35–40. Warm. Calcium normal
? Nitric oxide running? || Not yet || **Nitric oxide 20 ppm** || Yes
> Hold the BP for the coronary arteries: norepinephrine or vasopressin
? Better in minutes? || No || Echo: residual lesion, vein stenosis, tamponade? ;; Add an inhaled prostacyclin; milrinone if BP allows ;; **ECMO team now** || Yes
> Calm for 12–24 h. Sedate and give oxygen before suction
= Wean oxygen first, then nitric oxide in steps to 1 ppm. Sildenafil against rebound` },
    { ids: ["op-avsd", "op-truncus", "op-vsd"], title: "SpO₂ and BP fall together", src: MAN + "II, pp. 89–91 and 197–198; " + CHD + "50 and 54.", t: `
* Sudden fall in SpO₂ and BP after a repair with PH risk
> 100% oxygen, hand-ventilate, tube and lungs, 30 seconds
% Read the two pressures || CVP high, LAP low | **PH crisis** ;; Sedate, relax, pH 7.40 or above, nitric oxide 20 ppm || CVP late, LAP high, new murmur | **Valve leak, residual hole or weak left heart** ;; No volume, lower the afterload, echo || Both high, drains stopped | **Tamponade** ;; Open the chest || Both low | Bleeding or dry: 5–10 mL/kg
? No LAP line? || Yes || Echo now: septum, valve, collection || No
? Second crisis on nitric oxide? || Yes || Look for a residual lesion ;; ECMO team || No
= Quiet 24 h before you lighten sedation` },
    { ids: ["acute-liver-failure"], title: "Liver failure: grade, center, bridge", src: "NASPGHAN position paper 2022, King's College criteria 1989 and 2013, ASFA 2023 (under Sources). The PLEX triggers are our teaching choice.", t: `
* INR 1.5 or more with encephalopathy, or 2.0 or more without, not corrected by vitamin K
> **Now:** glucose, paracetamol level, ammonia, gas and lactate. Call the transplant center the same day
? Paracetamol, or cause not known yet? || Yes || Start NAC now ;; Stop it later with the center if another cause is proven || No
% Encephalopathy grade || None or I | Quiet room, no sedation ;; Glucose every 1–2 h ;; Grade every 1–2 h || II | PICU, ammonia ;; Transfer talk now ;; Ask about PLEX || III or IV | **Intubate** ;; Sodium 145–150, CO₂ 35–40 ;; Treat ICP
? Ammonia above 150 µmol/L and climbing, or kidneys failing? || Yes || CKRT early || No
? **King's College criteria met,** or grade climbing, or Wilson disease? || Yes || Transplant decision today ;; Write down INR and grade, take the blood tests ;; **PLEX: plasma, daily for 3 days** || No: work them out again tomorrow
! Pupil change or posturing: 3% saline or mannitol now, call the center
= Awake, glucose stable, INR falling **without** plasma. Or on the way to a graft` },
    { ids: ["anaphylaxis"], title: "Anaphylaxis, minute by minute", src: "Resuscitation Council UK pack, January 2026; WAO 2020; AHA 2025 (under Sources).", t: `
* Sudden airway, breathing or BP trouble, with or without a rash
> Stop the trigger. Call for help. Lie flat, legs up; sit if breathing is hard
! **Epinephrine 0.01 mg/kg IM (max 0.5 mg)**, outer mid-thigh, now
> Oxygen 15 L/min. Monitor, BP every 1–2 min
? No pulse? || Yes || CPR ;; **Epinephrine 0.01 mg/kg IV/IO (max 1 mg)** every 3–5 min ;; Fluid as fast as it goes, ECMO team || No
? Better at 5 min? || No: dose 2 || Same IM dose, other thigh ;; IV or IO ;; Low BP: fluid 10 mL/kg fast || Yes: observe
% What is still wrong? || Stridor | Nebulized epinephrine ;; Airway team, intubate early || Wheeze | Salbutamol with ipratropium ;; IM dose first || Low BP | Fluid 10 mL/kg again ;; Echo
? No better after **2 IM doses**? || Yes: refractory || **Epinephrine infusion 0.1 mcg/kg/min** ;; IM every 5 min until it runs ;; PICU || No
? Still low on the infusion? || Yes || Norepinephrine, then vasopressin ;; Beta-blocker: glucagon ;; ECMO early || No
= Clear voice, no wheeze, normal BP. Tryptase at 1–2 h, observe 2, 6 or 12 h, autoinjector and plan` },
    { ids: ["resp-failure"], title: "Oxygen to ventilator", src: "Royal Children's Hospital Melbourne guideline 2025, Milési 2014, PALS 2025 (under Sources), and the steps of this page.", t: `
* Low SpO₂ or hard breathing
! Apnea, gasping or falling consciousness: bag with 100% oxygen, intubate
% How bad? || Mild, calm | Nasal cannula, lowest flow that works || Moderate | Mask 6–10 L/min ;; Or high flow 2 L/kg/min || Severe | Non-rebreather 15 L/min now ;; Then high flow or CPAP
> Look at 15 min, then at 60 min: rate, effort, heart rate, FiO₂
? FiO₂ still above 40–60%, or effort no better on high flow? || Yes || CPAP 5–8 cmH₂O or BiPAP ;; Gas ;; PICU || No: stay, then step down
? Tiring, pH below 7.25 and falling, or apnea? || Yes || **Intubate.** Do not wait for 100% to fail || No
= Target SpO₂ on FiO₂ below 40%, calm. Lower the FiO₂ first, then the flow or pressure` },
    { ids: ["mediastinal-mass"], title: "Mass in the chest: keep the child alive to the diagnosis", src: "Hack 2008 (also in Fuhrman and Zimmerman 2022), Tan 2022, McLeod 2019 (under Sources). The order of steps is our teaching layout.", t: `
* Wide mediastinum, or a child who cannot lie flat, or a swollen face and neck
! Do not lay flat. Do not sedate. **Leg IV** if the face is swollen
> Sit up, oxygen. Call oncology, anesthesia, ENT or thoracic surgeon, PICU, ECMO
> Bloods with film and flow cytometry, LDH, uric acid, AFP, β-hCG. Chest film and echo sitting
? Faint, low BP or effusion? || Yes || Fluid 10 mL/kg by the leg ;; Drain a tamponade sitting, local anesthetic || No
% Risk || **High:** stridor, cannot lie flat, SVC signs, trachea 70% or less, effusion | Local anesthetic only ;; PICU, airway team beside the child || **Low:** none of these | Still sitting and awake ;; Same easy steps first
? Diagnosis from blood, pleural fluid, marrow or node? || Yes || Tumor lysis plan ;; Treatment the same day || No: go on
? Airway failing before the biopsy? || Yes || Steroid now with oncology ;; Biopsy within 5 days || No: needle core, awake
? General anesthesia cannot be avoided? || Yes || Child keeps breathing alone, no relaxant ;; Rigid bronchoscope open ;; **ECMO in the room** || No
! **Sudden loss:** turn to the side or prone, tube deeper, rigid bronchoscope, ECMO
= Tissue in hand, treatment started, PICU for 24 h, lysis bloods every 4–6 h` },
    { ids: ["cord-compression"], title: "Back pain and weak legs", src: "Rogers' Textbook ch. 115, Fuhrman and Zimmerman ch. 92, De Martino 2019 (under Sources). MRI times are usual practice.", t: `
* Back pain in a child with cancer, or a child with weak legs, a feeling level or a bladder that fails
> Spine still, log roll. Power, feeling level, reflexes, anal tone, bladder scan. Write the time
? Weak, or bladder signs? || Yes || **Dexamethasone 1–2 mg/kg IV now** ;; Do not wait for the MRI ;; Lymphoma possible: bloods first, oncology on the phone || No: MRI within 24 h
> Chest film before any sedation: is there a mediastinal mass?
> **MRI of the whole spine.** Not possible: CT myelogram
% MRI shows || Tumor on the cord | Go on below || Abscess | Surgeon now ;; Vancomycin with ceftriaxone || Blood | Fix the clotting, surgeon now || No compression | Myelitis, Guillain–Barré, infarct
% Which treatment? || Leukemia, lymphoma, neuroblastoma, germ cell | **Chemotherapy** today ;; Tumor lysis plan || No diagnosis, bone or unstable spine, fast or complete loss | **Surgery** today || Known tumor that answers, or relapse | **Radiotherapy**
> Dexamethasone 0.25–0.5 mg/kg IV every 6 h. BP normal or a little high. Bladder empty
? One power grade lower? || Yes || Call the surgeon and oncology now ;; Change the treatment ;; Scan again || No
= Power steady or better, steroid taper, bladder and skin plan, rehabilitation` },
    { ids: ["clabsi"], title: "Fever with a central line", src: "IDSA 2009 and SHEA 2022 (under Sources).", t: `
* Fever, chills or shock in a child with a central line
? Septic shock? || Yes || Sepsis steps now ;; Antibiotics within 1 h ;; Short-term line out || No
> **Paired cultures** before antibiotics: line and vein, same time, same volume
> Look at the site, the tunnel, the limb, and every other source
> Vancomycin plus cefepime. Shock, neutropenia or resistant germ: meropenem. Candida likely: add micafungin
? Pus in the tunnel, infected clot, or shock with no other source? || Yes || **Line out today** || No
% Culture at 24–48 h || Both negative | Stop antibiotics ;; Other cause || S. aureus, Candida, Pseudomonas | **Line out** ;; Echo, right drug || Other Gram-negative or enterococcus | Short-term line out ;; Tunneled: may keep, with a lock || Coagulase-negative staph, both samples | Line out: 5–7 days ;; Kept: 10–14 days with a lock
> Culture every day. **Day 1 = first negative**
? Still positive at 72 h? || Yes || Line out ;; Echo and ultrasound for a clot ;; 4–6 weeks || No
= Negative cultures, one narrow drug, stop date on the chart` },
    { ids: ["vap"], title: "Is it VAP? Treat, narrow, stop", src: "IDSA and ATS 2016 (adults), SHEA 2022, CDC 2026 (under Sources).", t: `
* On the ventilator more than 2 days: oxygen need up, or fever, or more secretions
> Suction, tube depth, PEEP, turn. Film or ultrasound today
? New shadow that stays? || No || Oxygen steady, pus and fever: **tracheitis** ;; Well child: no antibiotic ;; Sick child: about 5 days || Yes
? Collapse, fluid or PARDS explains it? || Yes || Treat that ;; New film in 24 h || No
> Aspirate, blood cultures, CBC, CRP. **Before** the antibiotic
% Risk || No risk of a resistant germ | Cefepime **or** piperacillin-tazobactam || MRSA in child or unit | Add vancomycin || Antibiotics in 90 days, 5 days or more in hospital, PARDS, dialysis, shock | Meropenem ;; Amikacin too in shock
% At 48–72 h || Better, culture negative | **Stop** || Better, one germ | One narrow drug ;; **7 days** in all || Not better | Wrong drug or dose? ;; Effusion, abscess, other cause ;; Bronchoscopy
= Oxygen need down, antibiotic stopped at day 7, extubation test every morning` },
    { ids: ["cauti"], title: "Fever with a urinary catheter", src: "SHEA 2022, IDSA 2009 and 2025, CDC 2026 (under Sources).", t: `
* Fever, flank or bladder pain, or sepsis with a urinary catheter in
? Only cloudy, smelly urine, or a positive culture in a well child? || Yes || No antibiotic ;; Catheter out if you can || No
> Look at the lungs, the lines, the wound and the belly first
? Is the catheter still needed? || No || **Take it out** ;; Clean catch or in-out sample || Yes: change it, then sample the new one
> Urine from the port, never the bag. Blood culture if sick
% How sick? || Stable | Ceftriaxone ;; In PICU for days: cefepime || Septic shock | Meropenem ;; One dose of amikacin
? Blocked kidney on ultrasound? || Yes || **Drain it today** || No
% Culture at 48 h || No pus cells, or low count | Stop ;; Other cause || One or two germs | Narrow, oral when absorbing ;; **7 days**, 10–14 if slow || Yeast only | Catheter out ;; Treat only newborn, neutropenia, procedure, sepsis
= Catheter out, afebrile, urine passed within 6 h` },
    { ids: ["ssi"], title: "The wound that gets worse", src: "IDSA 2014 and SHEA 2022 (under Sources).", t: `
* Fever, or a red, painful or wet wound after surgery. **Dressing off, look, mark the edge**
! Pain beyond the redness, gray or blistered skin, gas, or shock: **surgeon and theatre now**, three antibiotics
% Day after surgery || 0–2 | Wound looks normal: other cause ;; Severe pain or thin dirty fluid: Gram stain, surgeon || 3 and later | Look for pus, swelling, opening
? Pus, or a collection on ultrasound? || Yes || **Open and drain** ;; Pus for culture || No: look again in 12–24 h
% How far? || Small, drained, well child | No antibiotic ;; Look every day || Fever, or redness over 5 cm | Clean surgery: cefazolin, or vancomycin for MRSA ;; Belly or groin: piperacillin-tazobactam || Heart, brain or implant | Vancomycin and cefepime ;; Surgeon and infectious diseases
? Better at 48 h? || No || Deep collection: scan ;; Open wider ;; Germ and dose right? || Yes
= Clean wound, narrow drug, short course, stop date` },
    { ids: ["c-difficile"], title: "Loose stools after antibiotics", src: "IDSA and SHEA 2018 (children) and SHEA 2023 (under Sources).", t: `
* 3 or more new loose stools in 24 h
? Laxative, new feeds or a virus explains it? || Yes || Stop or treat that ;; Look again in 24 h || No
? Under 1 year? || Yes || **Do not test** ;; Find the real cause || No
? 1 to 2 years? || Yes || Rule out other causes first || No
> Own room, gown and gloves, **soap and water**. Then send one loose stool
! Shock, ileus or a tense belly: treat before the result, surgeon, belly film, bladder pressure
? Toxin positive, or gene positive with a clear picture? || No || No treatment ;; Do not repeat within 7 days || Yes
> Stop the antibiotic that caused it. No loperamide
% How bad? || Mild | Vancomycin by mouth 10 mg/kg (max 125 mg) every 6 h ;; or metronidazole by mouth || Severe | Vancomycin by mouth 10 mg/kg (max 500 mg) every 6 h || Fulminant | Vancomycin by tube, and by rectum with ileus ;; Metronidazole IV ;; PICU and surgeon
? Better in 3–5 days? || No || Is the drug reaching the colon? ;; CT, GI, infectious diseases || Yes
= 10 days done, no repeat test, isolation until 48 h of normal stool` },
    { ids: ["thyroid-storm"], title: "Thyroid storm in order", src: "Rogers' Textbook ch. 109, European guideline 2022, Japanese guideline 2016 (under Sources).", t: `
* High fever, racing heart and confusion, with a goiter or known Graves
> TSH, free T4 and T3, cortisol, CBC, liver tests, cultures. **Do not wait for them**
> Cool, paracetamol, careful fluid. No aspirin
> **Hydrocortisone 2 mg/kg IV (max 100 mg)**
% Heart on echo || Strong | Propranolol 0.5 mg/kg PO (max 40 mg) every 6 h || Weak or not sure | Esmolol 50 mcg/kg/min, small steps || Shock | No beta-blocker ;; Cardiology, vasoactive, ECMO team
> **Methimazole** by mouth, tube or rectum
! Wait **1–2 h**. Only then iodine: SSKI 5 drops, infant 2 drops, every 6–8 h
> Treat the trigger. Antibiotics until infection is ruled out
? Pulse, fever and mind better at 24–48 h? || No || **Plasma exchange** ;; Cholestyramine ;; Early surgery, ECMO || Yes
= Pulse normal for age, clear mind, methimazole goes on with endocrinology` },
    { ids: ["hypothyroid-infant"], title: "Positive screen, or a cold slow baby", src: "AAP 2023, European consensus 2021, Rogers' Textbook ch. 109 (under Sources).", t: `
* Positive screen, or a cold, slow, puffy or long-jaundiced baby
> TSH and free T4 from a vein, today
? Below 35.5 °C, slow heart, apnea, low Na⁺ or coma? || Yes: crisis || Airway, ventilate early ;; Cortisol sample, then **hydrocortisone 2 mg/kg IV (max 100 mg)** ;; Glucose, warm slowly, antibiotics ;; **Levothyroxine IV** with endocrinology || No
% Result || TSH high, free T4 low | **Start today** ;; 10–15 mcg/kg PO (max 50 mcg) || TSH above 20 mU/L in week 2, free T4 normal | Start || TSH 6–20 mU/L after day 21, free T4 normal | Start, or repeat in 1–2 weeks || TSH not high, free T4 low | **Pituitary:** cortisol first ;; Hydrocortisone before levothyroxine
? Preterm, sick, or twin of an affected baby with a normal screen? || Yes || Second sample at 10–14 days || No
> Teach the dose. No soy, iron or calcium with it. Scan and hearing test later
> TSH and free T4 at 1–2 weeks, then every 2 weeks until TSH is normal
= TSH normal, free T4 in the upper half for age` },
    { ids: ["abdominal-compartment"], title: "Tense belly to decompression", src: "Consensus 2013 (pediatric definitions and accepted statements) and Rogers' Textbook, chapter 100. The order of steps is our teaching layout.", t: `
* Tense belly, or shock, oliguria or rising ventilator pressure in a child at risk
> **Bladder pressure:** flat, end of expiration, 30–60 s after the saline
% Reading || 10 mmHg or less | Repeat every 4–6 h while at risk ;; Look for another cause || Above 10, organs well | **Abdominal hypertension** ;; Bowel, wall, position, fluid balance ;; Repeat within hours || Above 10, new failing organ | **Compartment syndrome** ;; Call surgery now
? Bleeding, dead bowel or perforation? || Yes || Theatre now ;; Resuscitate on the way || No
> Together: empty the bowel, sedate and try paralysis, hold the MAP, stop boluses
? Free fluid on ultrasound? || Yes || Catheter drain, by BP ;; Measure again || No
? Organs recovering and pressure falling? || Yes || Keep measuring ;; Zero or negative balance || No
! **Decompressive laparotomy.** Do not wait for a certain number. In the PICU if too sick to move
= Open abdomen, pressure checked under the dressing, early closure` },
    { ids: ["chylothorax"], title: "Chylothorax by drain volume", src: "Chylothorax Work Group algorithm, version 2.0, March 28, 2024; Johns Hopkins All Children's Hospital pathway, June 2025; Lion 2022 (under Sources).", t: `
* Within 30 days of surgery: milky drain, or above 20 mL/kg/day from 24 h after the chest is closed
> Send fluid. **One is enough:** triglyceride above 110 mg/dL, lymphocytes above 80%, chylomicrons, or triglyceride above serum
> Ultrasound of the head and neck veins for clot. Echo of the SVC and pressures
? Can the child be fed? || Yes || Fat-modified (MCT) diet for 24–72 h, then judge || No: nil by mouth, ask again daily
% Drain volume on the diet || Below 10 mL/kg/day | Stay on the diet ;; Drain out below 5 mL/kg/day || 10–20 mL/kg/day | Give it 4–5 days in all, then step up || Above 20 mL/kg/day | **Step up now**
> **Step up:** nil by mouth with parenteral nutrition. Add-on treatment, octreotide first. Replace albumin; check IgG and antithrombin
? Below 10 mL/kg/day on any day? || Yes || Back to the MCT diet || No
? Above 10 mL/kg/day after 7 days nil by mouth? || Yes: refractory || Count every nil-by-mouth day since diagnosis ;; Echo and catheter ;; Lymph imaging, embolization or duct surgery at a lymphatic center || No
= Below 10 mL/kg/day: finish the MCT diet, 2–6 weeks by anatomy and center` },
    { ids: ["op-btt"], title: "BTT shunt: SpO₂ wrong", src: MAN + "II, pp. 165–169 (over- and under-shunting guides).", t: `
* SpO₂ below 70% or above 85–90%
? Sudden fall and **no murmur**? || Yes: blocked || FiO₂ 1.0, hand-ventilate ;; **Heparin 100 units/kg IV (max 5,000 units)** ;; Volume 10 mL/kg, raise the BP ;; OR, catheter lab or ECMO || No
% Which way? || Too little lung flow, below 70% | Tube, lungs, pneumothorax film ;; Raise the BP: 5 mL/kg steps, norepinephrine ;; FiO₂ up, pH 7.40–7.45, PEEP 5 or less ;; Nitric oxide 20 ppm ;; Echo today || Too much lung flow, above 85–90% | FiO₂ to 0.21, no alkalosis ;; PaCO₂ 45–50, PEEP up ;; Milrinone; diuretic ;; Hold feeds: gut risk ;; Echo for an open duct or collaterals
? Diastolic below 25–30 mmHg, or lactate rising? || Yes || Surgeon now: clip or change the shunt || No
? More than 20–30 mL/kg given? || Yes || The diagnosis is wrong: look again || No
= SpO₂ 75–85%, diastolic above 30 mmHg, lactate falling` },
    { ids: ["op-norwood"], title: "Norwood: balance the two circulations", src: MAN + "II, pp. 174–175; " + CHD + "66.", t: `
* Read lactate, NIRS, SvO₂ and diastolic pressure. Then SpO₂
? Sudden fall in SpO₂, no murmur? || Yes || Blocked shunt: **heparin 100 units/kg IV (max 5,000 units)**, raise the BP, ECMO || No
% Pattern (gap = SpO₂ − SvO₂) || SpO₂ above 85%, gap above 35, diastolic low | **Lungs steal** ;; FiO₂ to 0.21 ;; PaCO₂ 45–50: lower the rate, not the breath size ;; Milrinone up || SpO₂ 75–85%, gap 25–30 | **Balanced** ;; Leave it alone || SpO₂ below 70% | **Lungs starve** ;; Tube, lungs, film ;; Raise the BP, FiO₂ up, nitric oxide || SpO₂ 75–80%, gap above 35 | **Low total output** ;; Function, valve leak, rhythm, tamponade
? Lungs still steal? || Yes || Arch narrowing? Arm and leg BP, echo ;; Then clip or change the shunt || No
! Lactate rising on two drugs: ECMO before arrest
= Lactate falling, diastolic above 30 mmHg, warm feet` },
    { ids: ["op-glenn"], title: "Low SpO₂ after a Glenn", src: CHD + "31 (ventilation after a Glenn, table 31.4); " + MAN + "II, pp. 93 and 200.", t: `
* SpO₂ below 75%
> Head up 30–45°, head in the midline. Tube, lungs and film
? PaCO₂ below 40? || Yes || **Slow the ventilator: PaCO₂ 45–50** ;; Mean pressure down, PEEP 3–5 || No
? Hb below 90–100 g/L, or low output? || Yes || Red cells; support the ventricle || No
% SVC pressure and gradient (SVC − atrium) || SVC high, gradient above 10 | Collapse or effusion: treat it ;; Nitric oxide 20 ppm ;; Echo: narrow join or clot || SVC high, gradient normal | Ventricle, valve or rhythm ;; Milrinone, pace || SVC low | Vein collaterals or dry ;; Volume, contrast study
? SVC above 18–20 mmHg, or SpO₂ below 70% after this? || Yes || Catheter lab today || No
= SpO₂ 75–85%, breathing alone` },
    { ids: ["op-fontan"], title: "Low output after a Fontan", src: MAN + "II, pp. 199–200; " + CHD + "63.", t: `
* Cool, low urine, lactate rising
> Rhythm first: no atrial kick means pace or cardiovert
% CVP and atrial pressure || Both low | **Dry** ;; 5–10 mL/kg; replace drain losses || CVP high, atrium low: gradient above 8–10 | **Lungs or the tube** ;; Drain effusions, open the lungs ;; Extubate, or mean pressure down ;; Nitric oxide 20 ppm ;; Image for clot or narrowing || Both high | **Ventricle or valve** ;; Milrinone, echo || Both high and equal, drains stopped | **Tamponade** ;; Open the chest
? SpO₂ low but output good? || Yes || Flow through the fenestration ;; Accept it; more oxygen helps little || No
? No better in an hour? || Yes || Echo, then catheter lab ;; Exclude obstruction || No
! Do not wait past 24 h: take-down or ECMO is decided early
= Warm, CVP 12–15 mmHg, gradient below 8` },
    { ids: ["op-switch", "op-alcapa"], title: "ST change or new ectopy", src: MAN + "II, pp. 198–199; " + CHD + "57.", t: `
* New ST change, ventricular ectopy, or LAP rising with lactate
! Coronary problem until proven otherwise. Call the surgeon
> 12-lead ECG beside the arrival ECG. Troponin. Echo for wall motion and coronary flow
? LAP above 12 mmHg? || Yes || **Stop volume**: a stretched ventricle bends the coronaries ;; Milrinone; diuretic || No
> Protect supply: diastolic pressure up, heart rate not fast, Hb and calcium normal
? Wall motion or ST change stays? || Yes || Angiography or revision now ;; Open the chest if it is tight || No: potassium, magnesium, repeat the ECG in 1 h
! Low output on support: ECMO before arrest
= ST back to the arrival ECG, LAP 5–10 mmHg` },
    { ids: ["op-lvoto"], title: "Low BP with a thick left ventricle", src: CHD + "51; AHA statement on CPR in heart disease 2018 (under Sources).", t: `
* BP or output falls after surgery on the left outflow
! Williams or supravalvar repair, or after a Ross: think **coronary** first. 12-lead ECG, surgeon, ECMO team told
? New ST change or ectopy? || Yes || Norepinephrine: hold the diastolic BP ;; Coronary imaging or revision now || No
? Heart fast, or no atrial kick? || Yes || Treat pain and fever; restore sinus rhythm or pace both chambers || No
% Echo || Small ventricle, squeezing hard | Volume in 5 mL/kg steps ;; Stop inotropes; esmolol if obstruction stays || Good heart, low resistance | Norepinephrine || Poor squeeze | Milrinone if BP allows, low-dose epinephrine || New hole, valve leak or gradient | Surgeon
? Block after a muscle cut or Konno? || Yes || Pace both chambers, wait to day 10–12 || No
= Slow regular rhythm, diastolic above 35 mmHg` },
    { ids: ["op-coarctation"], title: "High BP after coarctation repair", src: CHD + "15 and 19 (post-coarctectomy syndrome, drugs) and 45; " + MAN + "II, p. 201.", t: `
* Right arm systolic above the target
> Right arm and a leg. Pain, agitation, full bladder first
? Legs weak? || Yes || Spinal cord: raise the mean BP, surgeon, urgent MRI || No
? Arm above leg by more than 20 mmHg? || Yes || Residual narrowing: echo or CT before more drugs || No
% When? || First 24 h: catecholamines | **Esmolol infusion** ;; Then nicardipine or nitroprusside || Days 2–4: renin | ACE inhibitor by mouth, watch creatinine ;; Or a beta-blocker
? Belly pain, vomiting, distension or blood in stool? || Yes || **Post-coarctectomy syndrome** ;; Nil by mouth, control the BP, abdominal film, surgeon || No
> Feed slowly from 24–48 h with BP controlled
= BP below the 95th centile, or the surgeon’s target` },
    { ids: ["op-tof"], title: "High CVP, low output after TOF", src: MAN + "II, p. 197; " + CHD + "13 (breathing and the stiff right ventricle) and 59.", t: `
* CVP above 14 mmHg, cool, low urine
? Drains stopped? || Yes || Tamponade: open the chest || No
? Atrial ECG: JET or block? || Yes || JET: cool, magnesium, amiodarone ;; Block: pace both chambers || No
% Echo || Residual VSD | Surgeon early: badly tolerated || Outflow gradient, or RV above two thirds of systemic | Surgeon or catheter lab || Forward PA flow in diastole | **Stiff right ventricle**: go on below
> Keep the CVP 10–14 mmHg. Do not diurese in the first hours
> Mean airway pressure down, PEEP 4–5. Extubate early if stable
> Milrinone 0.25–0.75 mcg/kg/min, epinephrine low. Drain a tense abdomen
? SpO₂ 85–90% with lactate falling? || Yes || Flow through the atrial hole: leave it || No
= Usually opens up in 2–4 days` },
    { ids: ["op-tapvr"], title: "PH that stays after TAPVR repair", src: MAN + "II, p. 198; " + CHD + "39 and 48.", t: `
* Low SpO₂, low BP or high PA pressure after repair
> Treat the crisis: oxygen, sedate, relax, pH 7.40 or above, nitric oxide 20 ppm
? Lungs wetter on nitric oxide? || Yes || **Blocked veins or a small left heart** ;; Turn nitric oxide down ;; Echo of the veins now || No
% Left atrial pressure || Low | 5 mL/kg steps || High, 10 mmHg or more | Stop volume ;; Rate 140–170/min, milrinone, low-dose epinephrine
? PH beyond 48 h? || Yes || **CT or catheter of the veins**, even if the echo looks good || No
! Crises on full treatment: ECMO early
= Wean nitric oxide slowly, watching LAP` },
    { ids: ["op-paivs", "op-ebstein"], title: "Shock with a good SpO₂", src: "AATS consensus on pulmonary atresia with intact septum 2025 (DOI 10.1016/j.jtcvs.2025.03.034); practice-based steps are marked on the page.", t: `
* SpO₂ above 85–90%, low diastolic BP, lactate rising
> Echo with color: duct, shunt, pulmonary valve, tricuspid valve
? Blood goes duct or shunt → PA → right ventricle → right atrium? || Yes: circular shunt || Prostaglandin off or down, with cardiology ;; **Close or clip the duct or shunt today** || No
% Then || Simple overflow to the lungs | FiO₂ to 0.21, PaCO₂ 45–50 ;; Lower the systemic resistance || ST change after the right ventricle was opened | Coronaries lived on its pressure ;; Keep it full, surgeon in minutes || Muscular outflow spasm | Volume, slow the heart ;; Stop inotropes
? Left ventricle small and squeezed? || Yes || No boluses ;; Chest open, drain effusions || No
! Acidosis on support: ECMO or surgery, not more drugs
= Lactate falling, diastolic above 30 mmHg` },
    { ids: ["postop-approach"], title: "Fails to come off the ventilator", src: MAN + "II, pp. 177–180 (diaphragm ultrasound algorithm); " + CHD + "14 (nerve injury).", t: `
* Failed extubation, or cannot be weaned
> Echo first: residual lesion or weak ventricle? Then the lungs, sedation, muscle strength
? Stridor, weak cry, or choking on feeds? || Yes || Scope the vocal cords ;; Nil by mouth until the swallow is checked || No
? One diaphragm high, or belly and chest out of step? || Yes || **Diaphragm ultrasound, breathing alone** ;; Moves less than 4 mm, not at all, or the wrong way || No: airway malacia, effusion, infection
> Palsy: support, feed and try to wean for 1 week, then scan again
% Still failing at 1 week || Below 4 months, or single ventricle | **Plication** || 4 months or older | One more week, then plication
= Breathing alone with full feeds` }
  ];
})();
(function () {
  var byId = {}; ALGOS.forEach(function (a) { a.ids.forEach(function (i) { byId[i] = a; }); });
  Object.keys(byId).forEach(function (i) { var c = PATHWAY_CONTENT[i]; c.extra = [["algo", "Algorithm", byId[i]]].concat(c.extra || []); });
  // What the defect is, before the operation. General teaching from the lesion chapters of the two textbooks.
  var D = {
    "op-pda": ["The fetal vessel between aorta and lung artery stays open. Blood runs to the lungs in systole and diastole.", "Preterm birth. In a term infant often alone, or with a VSD or coarctation. In duct-dependent hearts it keeps the child alive.", "Bounding pulses, wide pulse pressure, continuous murmur. Preterm: ventilator need, lung bleeding, gut and kidney injury."],
    "op-asd": ["A hole between the atria: secundum (middle), primum (low, part of AVSD), sinus venosus (high). Partial anomalous veins drain part of a lung to the right side.", "Sinus venosus defects usually come with an anomalous right upper vein.", "Mostly silent. Fixed split second sound, large right heart, arrhythmia or PH later."],
    "op-vsd": ["A hole between the ventricles: perimembranous (commonest), inlet, outlet, or muscular.", "Alone, or within TOF, truncus, coarctation, AVSD, transposition. Outlet type can drag the aortic valve and make it leak.", "As lung resistance falls at 4–8 weeks: fast breathing, sweating with feeds, poor growth. A small one is only a loud murmur."],
    "op-avsd": ["The center of the heart did not close: a low atrial hole, an inlet VSD and one common valve. The partial form has no VSD but a cleft left valve.", "Trisomy 21. Also TOF, or one small ventricle (unbalanced).", "Heart failure in the first months, early PH. The ECG axis points up and left."],
    "op-tapvr": ["No lung vein reaches the left atrium. Types: supracardiac, cardiac, infracardiac, mixed. All blood returns to the right side, and life depends on an atrial hole.", "Infracardiac type is usually obstructed. Heterotaxy.", "Obstructed: blue and in shock on day 1, white-out lungs, small heart, no gain from oxygen. Unobstructed: mild cyanosis and failure over weeks."],
    "op-truncus": ["**Truncus:** one great vessel, one valve and a VSD feed the body, lungs and coronaries. **AP window:** a hole between aorta and lung artery with two normal valves.", "Truncus: 22q11 deletion, interrupted arch, leaking truncal valve, unusual coronaries. AP window: interrupted arch, coronary from the PA.", "Heart failure in the first weeks as lung resistance falls. Bounding pulses, mild cyanosis in truncus. PH comes early."],
    "op-coarctation": ["**Coarctation:** a narrowing near the duct. **Interrupted arch:** a gap. Type A after the left subclavian, B between left carotid and subclavian, C before the left carotid.", "Two-leaflet aortic valve, VSD, mitral disease, Turner syndrome. Type B interruption: 22q11 deletion.", "Newborn: shock when the duct closes, weak leg pulses, lower foot SpO₂. Older child: high arm BP, weak femoral pulses."],
    "op-lvoto": ["Obstruction at the valve, below it (membrane, muscle or tunnel) or above it.", "Valve: two leaflets, coarctation. Below: VSD, interrupted arch. Above: Williams syndrome, with narrow lung arteries and coronary openings.", "Critical newborn valve: shock when the duct closes. Older: murmur, fainting or chest pain with effort."],
    "op-tof": ["One shift of the outlet septum gives four findings: VSD, narrow right outflow, overriding aorta, thick right ventricle.", "22q11 deletion, trisomy 21, right aortic arch, coronary across the outflow, absent pulmonary valve.", "Cyanosis by how tight the outflow is, ejection murmur, spells. A spell: knees to chest, oxygen, morphine, volume, a vasoconstrictor, beta-blocker."],
    "op-paivs": ["The pulmonary valve is closed and there is no VSD. The right ventricle and tricuspid valve are small, and high pressure may link the cavity to the coronaries.", "Tricuspid leak, coronary fistulas, narrow or missing coronary openings.", "Cyanosis in the first hours or days as the duct closes. Needs prostaglandin."],
    "op-btt": ["Not a defect but a bridge: a tube that gives a fixed lung flow while the child grows.", "Used in pulmonary atresia, tight TOF, tricuspid atresia, and as part of the Norwood.", "The child is blue or duct-dependent before it. The alternative is a stent in the duct."],
    "op-norwood": ["Left heart too small to feed the body: hypoplastic left heart syndrome and its variants. The right ventricle does all the work, through the duct.", "Tight atrial septum (an emergency at birth), tricuspid leak, small aorta, genetic syndromes.", "Well at birth, then gray, cold and pulseless as the duct closes, often on days 2–7. Prostaglandin and an atrial opening keep the child alive."],
    "op-glenn": ["Stage 2 for any heart with one useful ventricle. It ends the volume load of the shunt.", "Hypoplastic left heart, tricuspid atresia, double-inlet ventricle, unbalanced AVSD.", "Before it: growing cyanosis as the child outgrows the shunt. A catheter or CT checks lung pressure and arteries."],
    "op-fontan": ["Stage 3: body veins go straight to the lungs, and the only pump works for the body.", "Good results need low lung resistance, a good ventricle, a tight AV valve and sinus rhythm.", "Before it: cyanosis on effort, collaterals. SpO₂ rises into the 90s, or stays lower with a fenestration."],
    "op-switch": ["The aorta leaves the right ventricle and the lung artery the left. Two separate circles: life depends on mixing.", "Intact septum in about half, VSD in the rest; some with a narrow left outflow. Coronary pattern decides the risk.", "Deep cyanosis on day 1 that oxygen does not change, in a comfortable baby. Prostaglandin, and balloon septostomy if mixing is poor."],
    "op-cctga": ["Both connections are switched, so the blood goes the right way, but the **right** ventricle pumps to the body.", "VSD, pulmonary stenosis, a leaking tricuspid valve, heart block.", "May be silent for years. Otherwise by its companions: failure, cyanosis or a slow heart."],
    "op-mitral": ["**Stenosis:** ring above the valve, parachute valve, fused leaflets. **Leak:** cleft, prolapse, dilated ring, rheumatic, infection.", "Shone complex: left-sided narrowings in a row. AVSD. ALCAPA. Rheumatic disease in the older child.", "Fast breathing, wet lungs, poor growth, repeated chest infections, PH."],
    "op-alcapa": ["The left coronary artery comes from the lung artery. When lung pressure falls it runs backwards and starves the left ventricle.", "Usually alone. Mitral leak from a sick papillary muscle.", "At 2–3 months: sweating and crying with feeds, a very large heart, deep Q in I and aVL. Later: collapse on effort."],
    "op-ebstein": ["The tricuspid leaflets are stuck low in the right ventricle. Part of the ventricle acts as atrium, and the valve leaks.", "Atrial hole, accessory pathway (WPW), pulmonary stenosis or atresia.", "Newborn: blue, huge heart, small lungs. Older: SVT, less exercise, murmur."],
    "op-rings": ["**Ring:** arch vessels circle the windpipe and gullet, such as a double arch, or a right arch with a left ligament. **Sling:** the left lung artery passes behind the trachea.", "22q11 deletion with a right arch. Complete tracheal rings with a sling.", "Noisy breathing from birth, worse with feeds or crying; choking on solids; repeated chest infections."]
  };
  Object.keys(D).forEach(function (i) { var c = PATHWAY_CONTENT[i], d = D[i], at = c.extra.findIndex(function (x) { return x[0] === "op"; }); c.extra.splice(at, 0, ["defect", "The defect", "• **What it is:** " + d[0] + "\n• **Goes with:** " + d[1] + "\n• **Before surgery:** " + d[2]]); });
  var STAGES = "### Lung blood comes from\n>> Stage | Source\n> 1: Norwood or shunt | Tube from an artery or the ventricle\n> 2: Glenn | Upper body veins, no pump\n> 3: Fontan | All body veins, no pump\n### Usual SpO₂\n>> Stage | SpO₂\n> 1 | 75–85%\n> 2 | 75–85%\n> 3 | 85–95% ;; lower with a fenestration\n### What goes wrong\n>> Stage | Threats\n> 1 | Unbalanced flow, shunt clot, coronary steal, sudden arrest\n> 2 | High SVC pressure, high BP, vein collaterals, low CO₂\n> 3 | Low output, effusions, chyle, arrhythmia, clot\n### Ventilate\n>> Stage | Aim\n> 1 | Balance with FiO₂ and PaCO₂ ;; Lowest FiO₂ that works\n> 2 | PaCO₂ 45–50, low mean pressure ;; Extubate early\n> 3 | Breathing alone, low mean pressure, no collapse\n### For life\n• High vein pressure: liver disease, protein-losing gut, plastic bronchitis, arrhythmia, clot.";
  ["op-norwood", "op-glenn", "op-fontan"].forEach(function (i) { var x = PATHWAY_CONTENT[i].extra; x.splice(x.findIndex(function (y) { return y[0] === "op"; }) + 1, 0, ["stages", "Stages side by side", STAGES]); });
  PATHWAY_CONTENT["postop-approach"].extra.push(["nerves", "Nerve injuries", ">> Nerve | Think of it, then act\n> Recurrent laryngeal: PDA, arch, rings | Weak cry, stridor, choking ;; Scope the cords before oral feeds\n> Phrenic: shunt, Glenn, Fontan, arch | Failed weaning, one high diaphragm ;; Ultrasound while breathing alone: normal is 4 mm or more\n> Spinal cord: coarctation | Legs do not move on waking ;; Raise the mean BP, MRI, surgeon\n• A high diaphragm hides on positive pressure. Scan or film it with the child breathing alone.\n• Vocal cord palsy can follow PDA surgery, most of all in preterms."]);
  if (PATHWAY_CONTENT["postop-approach"].sources.indexOf("Henry BM") < 0) PATHWAY_CONTENT["postop-approach"].sources = PATHWAY_CONTENT["op-pda"].sources.split("\n").filter(function (l) { return l.indexOf("Henry BM") === 0; }).join("\n") + "\n" + PATHWAY_CONTENT["postop-approach"].sources;
  PATHWAY_CONTENT.chylothorax.extra.push(["addon", "Add-on treatment", "• Start with high volume or while nil by mouth. Replace losses first.\n### Replace\n>> What | When and how much\n> Albumin 25% | Keep serum albumin above 30 g/L (3 g/dL) ;; 0.5–1 g/kg (max 25 g) every 6 h for 24 h\n> IVIG | IgG below 4 g/L (400 mg/dL), or below 6 g/L if infected or immunosuppressed ;; 400 mg/kg IV\n> Antithrombin | Level below 60–80%, above all on heparin ;; Units = (120 − level) × kg ÷ 1.4 ;; Not more than twice a week\n> Plasma | Cheaper than antithrombin ;; 10 mL/kg or more\n### Slow the leak\n>> Drug | Dose and evidence\n> Octreotide | After 2–6 days of high volume ;; 3 mcg/kg/h IV, or 40 mcg/kg/day under the skin in 3 doses\n> Propranolol, enteral | 0.5–2 mg/kg/day in 3 doses ;; 25 treated against 25 not: those who responded lost their drains sooner ;; Watch BP, heart rate, glucose\n> Midodrine, enteral | 0.1 mg/kg (max 10 mg) every 8 h ;; Case reports only\n> Sildenafil, enteral | 2–4 mg/kg/day in 3 doses ;; **Not above 1 mg/kg a dose** ;; Case reports only\n> Steroid | No agreed drug, dose or timing\n• Clot risk is high, and antithrombin can be low."],
    ["feeds", "Feeds and nutrition", ">> Age | Feed\n> [0-1] Under 1 year | Defatted human milk with an MCT formula, plus vitamins A, D, E and K ;; Or an MCT infant formula, plus vitamin D 400 units a day\n> [1-14] 1–13 years | MCT enteral formula ;; Milk protein allergy: amino acid formula, very low fat\n> Eats by mouth | Start with 10 g a day or less of long-chain fat\n### Essential fatty acids\n• Deficiency can appear in 1–3 weeks: dry scaly skin, sparse hair, slow wounds. Add walnut oil.\n• Long restriction: fatty acid profile. A triene to tetraene ratio above 0.4 confirms it.\n### Parenteral nutrition\n>> Part | Aim\n> Protein, preterm | 3.5–4 g/kg/day\n> Protein, 0–2 years | 3–4 g/kg/day\n> Fat | Still needed: at least 0.5 g/kg/day of soybean oil, or 2–2.5 g/kg/day of mixed oil\n> Labs | Daily chemistry, magnesium and phosphate until stable ;; Triglycerides 1–2 times a week\n### How long on the diet\n>> Source | Duration\n> Work Group 2024 | 2 weeks from the first day below 10 mL/kg/day ;; Not tested in Fontan patients\n> Johns Hopkins All Children's 2025 | **6 weeks** after a Glenn or other SVC connection ;; 4 weeks for the rest\n• Choose one with your surgeon and dietitian. After a Fontan the short course is untested, so the longer one is the cautious choice."]);
  var CITE = "Yelbuz TM, Bin-Moallim MA, Husain WJM, et al, eds. Manual of Pediatric Cardiac Care. 2nd ed. Springer Singapore; 2024. Volumes I and II.\nUngerleider RM, Meliones JN, McMillan KN, et al, eds. Critical Heart Disease in Infants and Children. 3rd ed. Elsevier; 2019.";
  PATHWAYS.forEach(function (p) { var c = PATHWAY_CONTENT[p.id]; if (!c) return; if (p.system === "surgery" || byId[p.id]) c.sources = c.sources.replace("Manual of Pediatric Cardiac Care, 2nd ed.\nCritical Heart Disease in Infants and Children, 3rd ed.", CITE); if (c.sources.indexOf("Ungerleider") < 0 && byId[p.id]) c.sources += "\n" + CITE; });
})();
