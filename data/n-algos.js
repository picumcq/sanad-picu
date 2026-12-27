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
  PATHWAY_CONTENT["postop-approach"].extra.push(["nerves", "Nerve injuries", ">> Nerve | Think of it, then act\n> Recurrent laryngeal: PDA, arch, rings | Weak cry, stridor, choking ;; Scope the cords before oral feeds\n> Phrenic: shunt, Glenn, Fontan, arch | Failed weaning, one high diaphragm ;; Ultrasound while breathing alone: normal is 4 mm or more\n> Spinal cord: coarctation | Legs do not move on waking ;; Raise the mean BP, MRI, surgeon\n• A high diaphragm hides on positive pressure. Scan or film it with the child breathing alone.\n• Vocal cord palsy after PDA surgery: 7.9% overall, 11.2% in preterms (Henry 2019)."]);
  if (PATHWAY_CONTENT["postop-approach"].sources.indexOf("Henry BM") < 0) PATHWAY_CONTENT["postop-approach"].sources = PATHWAY_CONTENT["op-pda"].sources.split("\n").filter(function (l) { return l.indexOf("Henry BM") === 0; }).join("\n") + "\n" + PATHWAY_CONTENT["postop-approach"].sources;
  PATHWAY_CONTENT.chylothorax.extra.push(["addon", "Add-on treatment", "• Start with high volume or while nil by mouth. Replace losses first.\n### Replace\n>> What | When and how much\n> Albumin 25% | Keep serum albumin above 30 g/L (3 g/dL) ;; 0.5–1 g/kg (max 25 g) every 6 h for 24 h\n> IVIG | IgG below 4 g/L (400 mg/dL), or below 6 g/L if infected or immunosuppressed ;; 400 mg/kg IV\n> Antithrombin | Level below 60–80%, above all on heparin ;; Units = (120 − level) × kg ÷ 1.4 ;; Not more than twice a week\n> Plasma | Cheaper than antithrombin ;; 10 mL/kg or more\n### Slow the leak\n>> Drug | Dose and evidence\n> Octreotide | After 2–6 days of high volume ;; 3 mcg/kg/h IV, or 40 mcg/kg/day under the skin in 3 doses\n> Propranolol, enteral | 0.5–2 mg/kg/day in 3 doses ;; 25 treated against 25 not: those who responded lost their drains sooner ;; Watch BP, heart rate, glucose\n> Midodrine, enteral | 0.1 mg/kg (max 10 mg) every 8 h ;; Case reports only\n> Sildenafil, enteral | 2–4 mg/kg/day in 3 doses ;; **Not above 1 mg/kg a dose** ;; Case reports only\n> Steroid | No agreed drug, dose or timing\n• Clot risk: 7 of 10 children with chylothorax had a thrombosis in one small study, and their antithrombin was low."],
    ["feeds", "Feeds and nutrition", ">> Age | Feed\n> [0-1] Under 1 year | Defatted human milk with an MCT formula, plus vitamins A, D, E and K ;; Or an MCT infant formula, plus vitamin D 400 units a day\n> [1-14] 1–13 years | MCT enteral formula ;; Milk protein allergy: amino acid formula, very low fat\n> Eats by mouth | Start with 10 g a day or less of long-chain fat\n### Essential fatty acids\n• Deficiency can appear in 1–3 weeks: dry scaly skin, sparse hair, slow wounds. Add walnut oil.\n• Long restriction: fatty acid profile. A triene to tetraene ratio above 0.4 confirms it.\n### Parenteral nutrition\n>> Part | Aim\n> Protein, preterm | 3.5–4 g/kg/day\n> Protein, 0–2 years | 3–4 g/kg/day\n> Fat | Still needed: at least 0.5 g/kg/day of soybean oil, or 2–2.5 g/kg/day of mixed oil\n> Labs | Daily chemistry, magnesium and phosphate until stable ;; Triglycerides 1–2 times a week\n### How long on the diet\n>> Source | Duration\n> Work Group 2024 | 2 weeks from the first day below 10 mL/kg/day ;; The study behind it left out Fontan patients\n> Johns Hopkins All Children's 2025 | **6 weeks** after a Glenn or other SVC connection ;; 4 weeks for the rest\n• Choose one with your surgeon and dietitian. After a Fontan the short course is untested, so the longer one is the cautious choice."]);
  var CITE = "Yelbuz TM, Bin-Moallim MA, Husain WJM, et al, eds. Manual of Pediatric Cardiac Care. 2nd ed. Springer Singapore; 2024. Volumes I and II.\nUngerleider RM, Meliones JN, McMillan KN, et al, eds. Critical Heart Disease in Infants and Children. 3rd ed. Elsevier; 2019.";
  PATHWAYS.forEach(function (p) { var c = PATHWAY_CONTENT[p.id]; if (!c) return; if (p.system === "surgery" || byId[p.id]) c.sources = c.sources.replace("Manual of Pediatric Cardiac Care, 2nd ed.\nCritical Heart Disease in Infants and Children, 3rd ed.", CITE); if (c.sources.indexOf("Ungerleider") < 0 && byId[p.id]) c.sources += "\n" + CITE; });
})();
