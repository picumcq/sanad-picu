"use strict";
/* Post Cardiac Surgery. Lesson points come from the author's own post-operative teaching notes and the papers named under each page. */
(function () {
  var SY = "surgery";
  SYSTEMS.splice(SYSTEMS.findIndex(function (s) { return s.id === "cardiovascular"; }) + 1, 0, { id: SY, name: "Post Cardiac Surgery", icon: "" });
  var REF = {
    pals: "Marino BS, Tabbutt S, MacLaren G, et al. Cardiopulmonary resuscitation in infants and children with cardiac disease. Circulation. 2018;137(22):e691-782.",
    prima: "Hoffman TM, Wernovsky G, Atz AM, et al. Milrinone in preventing low cardiac output syndrome. Circulation. 2003;107(7):996-1002. DOI: 10.1161/01.CIR.0000051365.81920.28",
    wern: "Wernovsky G, Wypij D, Jonas RA, et al. Postoperative course after the arterial switch operation. Circulation. 1995;92(8):2226-35.",
    ph: "Hansmann G, Idorn L, Melicoff E, et al. EPPVDN consensus on pediatric pulmonary hypertension. J Heart Lung Transplant. 2026. DOI: 10.1016/j.healun.2026.01.013. PMID: 43018529\nHansmann G, Koestenberger M, Alastalo TP, et al. 2019 consensus on paediatric pulmonary hypertension (EPPVDN). J Heart Lung Transplant. 2019;38(9):879-901. DOI: 10.1016/j.healun.2019.06.022",
    block: "Romer AJ, Tabbutt S, Etheridge SP, et al. Atrioventricular block after congenital heart surgery. J Thorac Cardiovasc Surg. 2019;157(3):1168-77. DOI: 10.1016/j.jtcvs.2018.09.142\nKruse K, Matsubara M, Schaeffer T, et al. Postoperative atrioventricular block. Eur J Cardiothorac Surg. 2025;67(3):ezaf059. DOI: 10.1093/ejcts/ezaf059",
    jet: "Sasikumar N, Kumar RK, Balaji S. Junctional ectopic tachycardia in children. Ann Pediatr Cardiol. 2021;14(3):372-81. DOI: 10.4103/apc.apc_35_21",
    ohye: "Ohye RG, Sleeper LA, Mahony L, et al. Comparison of shunt types in the Norwood procedure. N Engl J Med. 2010;362:1980-92.",
    clar: "Wessel DL, Berger F, Li JS, et al. Clopidogrel in infants with systemic-to-pulmonary-artery shunts. N Engl J Med. 2013;368(25):2377-84. DOI: 10.1056/NEJMoa1114588",
    vc: "Henry BM, Hsieh WC, Sanna B, et al. Vocal cord paralysis after surgical closure of a patent ductus arteriosus. Pediatr Cardiol. 2019;40(1):116-25. DOI: 10.1007/s00246-018-1967-8",
    jag: "Jaggers J, Winlaw D, Fuller S, et al. 2025 American Association for Thoracic Surgery Congenital Cardiac Surgery Working Group- Expert consensus document on the management of patients with pulmonary atresia with intact ventricular septum. J Thorac Cardiovasc Surg. 2025;170(2):336-352. DOI: 10.1016/j.jtcvs.2025.03.034. PMID: 40320005.",
    kisk: "Kiskaddon AL, Goldenberg NA, Betensky M, et al. Antithrombotic strategies and outcomes in neonates and infants with cardiac shunts: a systematic review and meta-analysis. Res Pract Thromb Haemost. 2025;9(6):103161. DOI: 10.1016/j.rpth.2025.103161. PMID: 41050633.",
    wang: "Wang Z, Kai M, Li S. Long-term outcomes after the arterial switch operation. Cardiol Young. 2024;34(8):1670-1682. DOI: 10.1017/S1047951124000453. PMID: 38629195.",
    man: "Manual of Pediatric Cardiac Care, 2nd ed.\nCritical Heart Disease in Infants and Children, 3rd ed.",
    note: "Bedside targets without a cited paper are practice-based. Use the targets your surgeon writes for this child."
  };
  function src() { return Array.prototype.slice.call(arguments).map(function (k) { return REF[k]; }).concat([REF.man, REF.note]).join("\n"); }
  Object.assign(LIMITS, {
    miloLoad: ["Milrinone load, high-risk repair", "75 mcg/kg IV over 60 min", "Watch BP; many units give none", "PRIMACORP 2003"],
    hepSh: ["Heparin, blocked shunt", "100 units/kg IV", "5,000 units", "Dose: perioperative critical care reference in the shunt teaching note. Cap: Harriet Lane 2026 adult bolus"],
    vol5: ["Volume after heart surgery", "5–10 mL/kg IV in small aliquots", "Stop if CVP or LAP rises with no gain", "Practice-based"],
    inoS: ["Inhaled nitric oxide", "20 ppm (not per kg)", "20 ppm", "EPPVDN 2019; Harriet Lane 2026"]
  });
  // one page per operation: o = {see, alt, test, do, call, pit, n, m, w, a, src, lim, plan}
  function lesson(id, title, o) {
    addPath(id, SY, title, o.lim, { presentation: o.see, differentials: o.alt, investigations: o.test, treatment: o.do, escalation: o.call, pitfalls: o.pit, sources: src.apply(null, o.src), extra: [["op", "The operation", o.op]].concat(o.extra || []) }, { n: o.n, m: o.m, w: o.w, a: o.a }, { also: o.also });
  }
  var LOW = "• Residual lesion: shunt, gradient, valve leak, coronary problem\n• Rhythm: JET, heart block, lost atrial kick\n• Tamponade or bleeding\n• Pulmonary hypertensive crisis\n• Stunned heart after bypass, worst at 6–18 h";

  addPath("postop-approach", SY, "General Approach & Preparation", "milr miloLoad epiInf norInf vaso vol5 inoS cagl", {
    presentation: "Every child arrives with four loads: **the lesion before**, **what the operation changed**, **the bypass injury**, and **anything left behind**. Name all four before you touch a drug.\nExpect the worst 6–18 h after bypass: about a quarter of young children drop their output then.",
    differentials: "Low output, in this order:\n| Ask | Look for | Do |\n| 1. Residual lesion? | Shunt, gradient, valve, coronary | Early echo; catheter lab or OR |\n| 2. Rhythm? | JET, block, slow junctional | 12-lead and atrial ECG; pace, cool, treat |\n| 3. Empty? | Low filling pressure, bleeding | 5–10 mL/kg, replace losses |\n| 4. Tamponade? | CVP up, narrow pulse, drains stop | Echo, clear drains, reopen |\n| 5. Weak pump? | Poor function, ischemia | Milrinone, low-dose epinephrine, calcium |\n| 6. High resistance? | Cool and mottled, or right heart failing | Vasodilator, or the PH bundle |\n| 7. High demand? | Fever, pain, hard breathing | Cool to normal, sedate, ventilate |\n| 8. Still failing? | Lactate climbs | ECMO, decided before arrest |",
    investigations: "On arrival: gas with lactate, ionized calcium, potassium, magnesium, glucose, full blood count, platelets, fibrinogen, coagulation, chest film, 12-lead ECG and an atrial ECG from the wires.\nThen gas and lactate every 1–2 h for 12 h, every 4 h after.\nEcho early for any surprise, before adding a second drug.",
    treatment: "1. Before arrival, complete the **Prepare** list below: bed, ventilator, pacing box, drugs, blood, people.\n2. On arrival, connect ventilation and the arterial line first. One person speaks: hands-off handover, no tasks during the talk.\n3. Within 5 min: chest movement, end-tidal CO₂, BP waveform, rhythm, SpO₂, drains open and on suction, pacing works.\n4. Write this child's targets on the board: SpO₂, BP, CVP or LAP, Hb, temperature, and who to call.\n5. Keep vasoactive drugs unchanged for the first hour unless the numbers force you.\n6. Restrict fluid to about half of maintenance on day 0 and count every flush.\n7. Volume only in **5–10 mL/kg** aliquots, watching CVP or LAP as it runs.\n8. Correct ionized calcium, potassium (4 or more) and magnesium early. They prevent arrhythmia.\n9. Low output: ask the eight questions under **Differentials**, in order, before raising epinephrine.\n10. Plan extubation from the first hour: within 6 h for simple repairs, Glenn, Fontan and TOF if stable.",
    escalation: "Call the surgeon for:\n- Drains above 5 mL/kg/h for 2 h, or that stop suddenly while CVP rises\n- New ST change or ventricular ectopy\n- Loss of a shunt murmur\n- Lactate up by 1 mmol/L/h or more\n- Pacing that fails to capture\nCall the ECMO team when lactate climbs on two vasoactive drugs, not at arrest.\nIn arrest: early chest opening and ECMO-CPR; see **Cardiac Arrest after Heart Surgery**.",
    pitfalls: "• Reading a high CVP as 'full'. It may be a stiff ventricle, tamponade, PH or lost atrial kick.\n• Weaning support at 4 h because the numbers look good, before the 6–18 h low point.\n• Adding epinephrine by habit. It feeds JET and oxygen demand.\n• Trusting SpO₂ in a shunted or single-ventricle heart.\n• Handover while lines are being moved.",
    sources: src("prima", "wern", "pals") + "\nBurkhardt BEU, Hummel J, Rücker G, Stiller B. Inotropes for the prevention of low cardiac output syndrome. Cochrane Database Syst Rev. 2024;11:CD013707. DOI: 10.1002/14651858.CD013707.pub2\nCholette JM, Willems A, Valentine SL, et al. TAXI: RBC transfusion in heart disease. Pediatr Crit Care Med. 2018;19(9S). DOI: 10.1097/PCC.0000000000001603\nMahle WT, Nicolson SC, Hollenbeck-Pringle D, et al. Early extubation following infant heart surgery. Pediatr Crit Care Med. 2016;17(10):939-47. DOI: 10.1097/PCC.0000000000000918\nHill KD, Kannankeril PJ, Jacobs JP, et al. Methylprednisolone for heart surgery in infants. N Engl J Med. 2022;387(23):2138-49. DOI: 10.1056/NEJMoa2212667\nSchlapbach LJ, Gibbons KS, Horton SB, et al. NITRIC trial. JAMA. 2022. DOI: 10.1001/jama.2022.9376\nAgus MSD, Steil GM, Wypij D, et al. Tight glycemic control after pediatric cardiac surgery. N Engl J Med. 2012;367(13):1208-19. DOI: 10.1056/NEJMoa1206044",
    extra: [
      ["prepare", "Prepare before arrival", "### Bed and machines\n• Ventilator set, tested, with nitric oxide ready if PH is likely. Bag, mask, suction, a spare tube.\n• Monitor channels for arterial line, CVP, LAP or PA, two NIRS sites, core and skin temperature, end-tidal CO₂.\n• Pacing box with a new battery, both cables, and a spare box. Defibrillator with the right paddles, internal paddles if the chest is open.\n• Drain suction at −5 to −20 cmH₂O. Warmer and cooling blanket. Chest-opening set for a high-risk child.\n### Drugs, drawn up and labeled\n• Epinephrine push and infusion, milrinone, norepinephrine or vasopressin, calcium gluconate, a sedative, a relaxant, 5% albumin or saline 10 mL/kg.\n• Esmolol for coarctation. Heparin 100 units/kg for a shunt.\n### Blood\n• Red cells, platelets, plasma and fibrinogen source confirmed. Irradiated if 22q11 is known or possible.\n### People\n• Know the plan: read the echo and the operation the day before. Name who leads, who writes, who does the airway, who does lines.\n• ECMO team told about: Norwood, ALCAPA, neonatal Ebstein, poor function off bypass."],
      ["handover", "Ten things to hear", "1. Diagnosis, operation, and anything unexpected\n2. Bypass, cross-clamp and circulatory arrest times\n3. Echo at the end: residual shunt, gradient, leak, function\n4. Rhythm coming off bypass; which wires, what settings\n5. Vasoactive drugs and the last change\n6. Bleeding, products, protamine, clotting tests\n7. Lines and drains, and where the tips are\n8. Airway, lungs, nitric oxide, pulmonary pressure\n9. Targets for this lesion: SpO₂, BP, CVP or LAP, Hb\n10. What would make the surgeon want a call"],
      ["signals", "Read the monitor", "| Signal | Tells you | Trap |\n| Arterial wave | Stroke volume, swing | Narrow pulse pressure = low output or tamponade |\n| CVP | Right filling, atrial waves | High is not always full; cannon waves = lost AV synchrony |\n| LAP | Left filling, mitral leak | LAP up and BP down = pump, valve or tamponade |\n| ScvO₂ | Delivery against demand | Compare with SaO₂; a gap above 30% is worrying |\n| NIRS | Regional flow | Falls before lactate rises |\n| Lactate | Whole-body flow | The slope matters more than the number |\n| Atrial ECG | P and QRS relation | Separates JET, SVT and block in seconds |"],
      ["lung", "Ventilate the physiology", "| Heart | Do | Avoid |\n| Stiff or failing right ventricle (TOF) | Lowest mean pressure, early extubation | High PEEP |\n| Weak left ventricle | Positive pressure helps | Early extubation that unmasks failure |\n| PH risk | pH 7.40 or above, PaCO₂ 35–40, full lungs | Collapse and overdistension |\n| Glenn | PaCO₂ about 45, low PEEP, head up | Hyperventilation |\n| Fontan | Breathing alone, short inspiration, low PEEP | High mean pressure |\n| Norwood or shunt | Use FiO₂ and CO₂ to balance flow | High FiO₂ when SpO₂ is already high |"],
      ["evidence", "What trials changed", "• Milrinone at 75 mcg/kg then 0.75 mcg/kg/min cut low output from 25.9% to 11.7% after two-ventricle repair. Levosimendan does as well in the 2024 Cochrane network.\n• Methylprednisolone in the pump (STRESS) and nitric oxide in the oxygenator (NITRIC): no benefit. Not routine.\n• Tight glucose control: no benefit, more risk. Avoid low glucose.\n• Red cells: stable two-ventricle repair, hold above Hb 70 g/L; single ventricle, hold above 90 g/L."]
    ]
  }, {
    n: "Low output peaks at 6–18 h. Urine below 1 mL/kg/h, capillary refill above 3 s, narrow pulse pressure.\nVIS = dopamine + dobutamine + 100 × epinephrine + 10 × milrinone + 10,000 × vasopressin (units/kg/min) + 100 × norepinephrine. Above 20 in 24 h goes with bad outcome.\nAKI in 54% of newborns; chylothorax in about 4%.",
    m: "Continuous: ECG, arterial line, CVP, SpO₂, NIRS, core-to-toe temperature.\nHourly: drains in mL/kg, urine, lactate trend, pacing capture.\nDaily: pacing thresholds, weight, chest film, line review, feeding plan.",
    w: "Bypass wakes inflammation: capillaries leak, vessels dilate, platelets fail.\nThe clamp leaves the muscle stunned in both squeeze and relaxation.\nThe lung lining makes less nitric oxide, so any stress can close the pulmonary vessels.",
    a: "Day 1: negative balance if stable, sedation down, chest drains reviewed, feed started when lactate is normal.\nFailed plan twice: repeat the echo or go to the catheter lab. Do not add a third drug first.\nTell the family what tonight usually looks like."
  });

  addPath("postop-bleeding", SY, "Bleeding & Tamponade after Surgery", "prot plt ffp cryo rbc txa cagl vol5", {
    presentation: "**Bleeding:** drains above 5 mL/kg/h, falling BP and Hb.\n**Tamponade:** drains slow or stop while CVP or LAP rises, pulse pressure narrows, heart rate climbs and lactate rises. The classic signs are often missing: clot may press on one chamber only.",
    differentials: "| | Surgical bleeding | Coagulopathy |\n| Clotting tests | Normal | Abnormal |\n| Site | Drain, one place | Everywhere: lines, wound, tube |\n| Pattern | Sudden or steady | Improves with products and warmth |\n• Low output without tamponade: stunned heart, PH, JET, residual lesion.",
    investigations: "Hourly drain volume in mL/kg. Hb, platelets, fibrinogen, aPTT, ACT, ionized calcium, temperature.\nTEG or ROTEM to choose the product.\nEcho for a collection, but a clot behind the atrium is easily missed. A normal view does not exclude it.",
    treatment: "1. Tell the surgeon at once, and look at the drains: kinked, clotted, off suction? Clear them.\n2. Warm to 36.5 °C or above, correct acidosis, give **calcium gluconate 60 mg/kg IV (max 3 g)** if ionized calcium is low.\n3. ACT or aPTT still long: **protamine 1 mg/kg IV (max 50 mg)** slowly, or by heparin level.\n4. Platelets below 100 with bleeding: **platelets 10 mL/kg**. They may not work even when the count is normal.\n5. Fibrinogen below 1.5–2 g/L: **cryoprecipitate 5–10 mL/kg** or fibrinogen concentrate.\n6. aPTT long after heparin is reversed: **plasma 10–15 mL/kg**.\n7. Replace red cells mL for mL while bleeding is brisk.\n8. **Tamponade:** 5–10 mL/kg volume and an inotrope buy minutes only. Lower the airway pressure. Open the chest.\n9. Arrest or near arrest: reopen at the bedside. Do not wait for the OR.",
    escalation: "Re-explore for: above 10 mL/kg in any hour, above 5 mL/kg/h for 3 h, bleeding with normal tests, or any suspicion of tamponade.\nEach center sets its own numbers. Agree them at handover.",
    pitfalls: "• Being pleased that the drains have stopped.\n• Six units of products at 4 am before calling the surgeon.\n• Raising PEEP in tamponade.\n• Heavy vasoconstrictor that raises the pressure and hides the clot.",
    sources: src("pals") + "\nTAXI-CAB: Pediatr Crit Care Med. 2022;23(13 Suppl 1).", extra: [["steps", "Tamponade: first five minutes", "1. Call the surgeon and ask for the chest set.\n2. FiO₂ 1.0, PEEP down to 5, short inspiratory time.\n3. Strip or suction the drains with a sterile catheter.\n4. Volume 5–10 mL/kg, epinephrine at the bedside.\n5. Echo while you do this, never instead of this.\n6. No better: open the sternum, remove clot with a finger and suction, control the bleeding point.\n7. Leave the chest open if the heart does not tolerate closure."]]
  }, {
    n: "Usual: below 3 mL/kg/h in the first hours, falling every hour.\nWorry: above 5 mL/kg/h, or total above 20 mL/kg in 4 h.\nBlood volume is 70–80 mL/kg: 10 mL/kg is one eighth of it.",
    m: "Drain volume, color and clots every 15–30 min in the first 2 h.\nCVP, LAP and pulse pressure on one trend screen.\nHb and ionized calcium every hour while giving products.",
    w: "The fresh heart sits in a stiff space. A small clot over the right atrium stops filling while the rest of the pericardium looks clean.\nPositive pressure hides pulsus paradoxus.\nBypass uses up platelets and fibrinogen and leaves heparin behind.",
    a: "After control: chest film, repeat echo, restart the low-output plan.\nStart aspirin or heparin for shunts only when drains stay below 2–3 mL/kg/h for 4 h or more, with the surgeon.\nWatch for a late effusion at days 5–14."
  }, { also: [] });

  addPath("postop-pacing", SY, "Heart Block & Temporary Pacing", "atro epiInf cagl mag", {
    presentation: "New slow rhythm or lost P–QRS link after VSD, AVSD, TOF, subaortic, mitral or switch surgery. Low output with cannon waves on CVP.\nOften the first sign is a pacing spike without a QRS.",
    differentials: "• Slow junctional rhythm or sinus node injury (sinus venosus ASD, Glenn, Fontan): pace the atrium only\n• JET: ventricles faster than atria\n• Blocked atrial ectopics\n• High potassium, digoxin, amiodarone, beta-blocker, hypoxia",
    investigations: "12-lead ECG and an atrial wire ECG. Potassium, magnesium, calcium, gas, drug list.\nEvery shift: underlying rhythm, capture threshold, sensing threshold.",
    treatment: "1. No output: CPR, and turn the box to maximum output in an asynchronous mode (DOO or VOO).\n2. No pacing wires: **epinephrine infusion 0.05–0.3 mcg/kg/min**, transcutaneous pacing with sedation, then a transvenous wire.\n3. Block with working wires: DDD, or DVI if atrial sensing is poor. Rate 120–150/min in infants, 80–120/min in children.\n4. Slow sinus or junctional rhythm with normal conduction: AAI, so that the QRS stays narrow.\n5. AV delay 100–150 ms. Shorten it if the PR eats into filling; judge by the arterial pressure.\n6. Set output at **2–3 × the capture threshold**.\n7. Correct potassium, magnesium and calcium. Stop drugs that slow the node.\n8. Decide on a permanent pacemaker at about day 10–12, not before.",
    escalation: "Threshold doubles in 24 h, or above 10 mA: tell surgery and cardiology, and place a second route before it fails.\nPacing-dependent with no escape rhythm: PICU, spare box and cables at the bed, transcutaneous pads on.",
    pitfalls: "• Testing the underlying rhythm by switching off. Lower the rate slowly instead.\n• VVI pacing in a stiff heart: output falls without the atrial kick.\n• Pulling wires while thresholds rise.\n• Trusting the monitor's heart rate: it counts spikes. Watch the arterial wave.",
    sources: src("block"), extra: [["box", "Pacing box problems", "| You see | Cause | Do |\n| Spike, no QRS | Failure to capture | Raise mA, check cables, swap polarity of the two wires, correct K⁺ and acidosis, use a skin electrode as positive |\n| No spike | Failure to pace: oversensing, battery, loose cable | Set asynchronous, change battery, cable, box |\n| Spikes on top of beats | Failure to sense | Lower the mV number (more sensitive) |\n| Fast paced rhythm | Tracking atrial tachycardia, or pacemaker loop | Lower the upper rate, or go to DVI or VVI |\n### Find the thresholds\n• **Capture:** pace 10–20/min above the child's rate, lower mA until a QRS drops. That mA is the threshold; set 2–3 times higher.\n• **Sensing:** set the rate below the child's, raise the mV number until the sense light stops. Set half of that value."]]
  }, {
    n: "High-grade block in 2.7% of operations; 1% need a permanent pacemaker.\n94% of blocks that recover do so by day 10; 90% by day 12 in the second series.\nHighest risk: ccTGA 27%, Konno 20%, mitral replacement 16%.",
    m: "Arterial pressure wave with every paced beat.\nThresholds once a shift, written on the chart.\nDaily look at the wire sites, and a rhythm strip after every change.",
    w: "The conduction bundle runs along the edge of a perimembranous VSD. A stitch may cut it, or only bruise it.\nSwelling settles in days, which is why waiting works.\nScar around the wire tip raises the threshold after days 4–5.",
    a: "Conduction returns: keep the wires at least 48 h, record a 24 h ECG.\nDischarge plan after any block: ECG follow-up, since late block can return.\nRemove wires with platelets above 50–100 and watch 4 h for tamponade."
  }, { also: ["cardiovascular"] });

  addPath("postop-arrest", SY, "Cardiac Arrest after Heart Surgery", "epiArrest hepSh amio cagl bicT rbc", {
    presentation: "Usually foreseen: rising lactate, rising vasoactive score, falling diastolic pressure or NIRS, new ectopy.\nHigh-risk moments: 6–18 h after bypass, suction, sedation, extubation, turning, line removal.",
    differentials: "Think by operation:\n| Operation | First cause to exclude |\n| Shunt, Norwood | Blocked shunt, coronary steal |\n| Switch, ALCAPA, Ross, Williams | Coronary ischemia |\n| AVSD, TAPVR, truncus | PH crisis |\n| Any, first 24 h | Tamponade, bleeding |\n| VSD, TOF, ccTGA | Block with failed pacing, JET |\n• And always: blocked tube, pneumothorax, high potassium.",
    investigations: "During CPR: arterial line, end-tidal CO₂, rhythm, tube check, gas with potassium and calcium, echo in the pulse check only.",
    treatment: "1. Start compressions and call the surgeon and the ECMO team in the same minute.\n2. Use the arterial line: diastolic **25 mmHg or above in infants, 30 or above in children**.\n3. VF or pulseless VT: **shock 2 J/kg**, then 4 J/kg. Asystole or slow rhythm with wires: pace.\n4. **Epinephrine 0.01 mg/kg IV (max 1 mg)** every 3–5 min. In a fresh suture line some surgeons start with a tenth of that dose; agree it in advance.\n5. Chest open or recent sternotomy: open the chest early, within about 5 min, relieve tamponade and compress the heart directly.\n6. Shunt in place and SpO₂ fell first: **heparin 100 units/kg IV (max 5,000 units)**, raise the systemic pressure, take the clip off if one was placed.\n7. PH crisis: 100% oxygen, nitric oxide 20 ppm, correct acidosis.\n8. No return of flow by 5–10 min: ECMO-CPR.",
    escalation: "Decide ECMO in the first 5–10 min; aim for flow within 30–60 min.\nFontan and Glenn: compressions produce poor flow and high venous pressure. Go to ECMO sooner.",
    pitfalls: "• Waiting for the OR to open the chest.\n• Hyperventilation: worse in Glenn, Fontan and low output.\n• Large epinephrine doses on fresh aortic sutures after return of flow.\n• No plan before a risky sedation.",
    sources: src("pals") + "\nTopjian AA, Raymond TT, Atkins D, et al. Pediatric basic and advanced life support. Circulation. 2020;142(16 Suppl 2):S469-523. DOI: 10.1161/CIR.0000000000000901\nSperotto F, et al. ECMO for failure to wean from bypass. Crit Care Explor. 2020. DOI: 10.1097/CCE.0000000000000183"
  }, {
    n: "Arrest happens in about 7 per 1,000 admissions with heart disease, ten times the rate of other children.\nDiastolic target: 25 mmHg in infants, 30 in children.\nECMO to leave bypass: 55% hospital mortality.",
    m: "During CPR: diastolic pressure and end-tidal CO₂ every cycle.\nAfter: temperature 36–37.5 °C, glucose, lactate, EEG.\nLook for the cause again within the first hour.",
    w: "In these hearts the coronary or the shunt often fails first, and compressions cannot fix that.\nA patient with a passive lung circulation needs venous return and low chest pressure, both lost in CPR.",
    a: "Echo at once, then catheter lab or OR if a lesion is found.\nHead imaging or ultrasound before and after ECMO.\nTeam talk the same day: could we have moved to ECMO an hour earlier?"
  });
  // existing chapters move here, right after the general pages
  ["postop-lcos", "postop-jet", "chylothorax"].forEach(function (id) { var i = PATHWAYS.findIndex(function (p) { return p.id === id; }), p = PATHWAYS.splice(i, 1)[0]; p.system = SY; PATHWAYS.push(p); });
  PATHWAYS.forEach(function (p) { if (p.id === "postop-lcos") p.title = "Low Cardiac Output Syndrome"; if (p.id === "postop-jet") p.title = "JET & Post-operative Arrhythmias"; if (["cardiac-tamponade", "ph-crisis", "duct-dependent"].indexOf(p.id) > -1) p.also = [SY]; });

  var L = lesson;
  L("op-pda", "PDA Ligation or Device", { src: ["vc"], lim: "milr epiInf dobut furo",
    op: "• Left chest opening with a clip, tie or division, or a catheter device.\n• Before: aorta-to-lung flow all through the cycle, full left heart, low diastolic pressure.",
    see: "Preterm: stable at first, then hypotension and oxygen failure **6–12 h** later (post-ligation syndrome).\nHoarse or weak cry, stridor, poor feeding: left recurrent laryngeal nerve.",
    alt: "• Wrong vessel tied: no leg pulses (aorta), one pale lung (left PA), collapsed left lung (bronchus)\n• Pneumothorax, chylothorax, bleeding\n• Sepsis, adrenal insufficiency in the preterm",
    test: "On arrival: femoral pulses, arm and leg BP, right-hand and foot SpO₂, chest film.\nEcho at 1 h: left ventricular output. Below about 200 mL/kg/min predicts trouble.",
    do: "1. Feel both femoral pulses at once and chart it.\n2. Avoid large volumes; the left ventricle now faces a high afterload.\n3. Falling output at 6–12 h: **milrinone 0.25–0.5 mcg/kg/min**, without a load in a preterm.\n4. Low diastolic pressure: epinephrine 0.02–0.05 mcg/kg/min; hydrocortisone if refractory.\n5. Keep PEEP up: lost lung volume is common after a left thoracotomy.\n6. Give pain relief: a regional block helps breathing.",
    call: "Absent leg pulses: call the surgeon now.\nStridor or aspiration: laryngoscopy before you blame prematurity.\nOxygen failure with low BP: echo for left ventricular failure.",
    pit: "• Treating the 8 h collapse with fluid.\n• Missing aortic ligation because the arm BP is fine.\n• Feeding before the voice is checked.",
    n: "Vocal cord palsy 7.9% overall, 11.2% in preterms.\nPost-ligation syndrome: 6–12 h, mostly below 1 kg and under 28 days.\nWide pulse pressure should vanish at once after closure.",
    m: "Four-limb BP and foot SpO₂ hourly for 4 h.\nLactate, urine, and echo again at 6–12 h in preterms.\nChest film for the clip, lung and effusion.",
    w: "The duct was an escape route. When it closes, preload falls and afterload jumps in the same minute, and the preterm muscle cannot follow.",
    a: "Speech and language assessment before oral feeding if the cry is weak.\nDevice: echo for left PA and aortic narrowing at 24 h." });
  L("op-asd", "ASD & Partial Anomalous Veins", { src: ["jet"], lim: "cagl kcl mag vol5",
    op: "• Patch or stitch on bypass, or a device for a secundum defect.\n• Sinus venosus: a baffle sends the right lung veins to the left atrium; the Warden operation moves the SVC.",
    see: "Usually the easiest night. Extubate in the OR or within hours.\nWarnings: seizure or weak limb on waking (air), slow junctional rhythm, swollen face, new cyanosis.",
    alt: "• New cyanosis: IVC directed to the left atrium by mistake\n• Swollen head and arms: SVC narrowing\n• Pulmonary edema on one side: narrowed vein\n• Late fever, chest pain and effusion: post-pericardiotomy syndrome",
    test: "ECG and rhythm, neurological check on waking.\nBubble study through a **leg** vein if cyanosed.\nEcho before discharge: effusion and flow in the veins and SVC.",
    do: "1. Wake and examine all limbs.\n2. Slow junctional rhythm: pace the atrium (AAI).\n3. Avoid high volumes: the small left ventricle has not worked fully before.\n4. Remove drains and lines early; walk on day 1.",
    call: "Focal signs: CT and neurology at once; ask about air and hyperbaric oxygen.\nCyanosis: echo today.\nDevice: new murmur, arrhythmia or chest pain means it may have moved.",
    pit: "• Sending a child home without a plan for late effusion at 1–3 weeks.\n• Calling low SpO₂ atelectasis without a bubble study.",
    n: "Shunt size depends on hole size and how stiff each ventricle is.\nLate effusion in up to one in ten.\nSinus node trouble follows sinus venosus repair most.",
    m: "Rhythm strip each shift. Upper body swelling.\nLeft atrial pressure or edema after closing a large defect in an older child.",
    w: "The left atrium was opened, so air can reach the brain. The sinus node sits next to the SVC cut.",
    a: "Echo at 1–2 weeks for effusion.\nAspirin for about 6 months after a device or patch, by unit policy." });
  L("op-vsd", "VSD Closure", { src: ["block", "jet", "ph"], lim: "milr inoS amio mag cagl",
    op: "• Patch on bypass through the right atrium. The stitch line runs beside the conduction bundle.\n• Muscular defects may need a device or a band first.",
    see: "Expect a smooth course in a small early repair.\nHigh risk: late repair, big defect, trisomy 21, weight below 4 kg: PH and JET.",
    alt: LOW, test: "ECG, atrial ECG, echo for a leak at the patch edge, tricuspid function and right ventricular pressure.\nSaturation step-up between SVC and PA if a line is present: Qp:Qs above 1.5 matters.",
    do: "1. Check the wires: capture and sensing, first hour.\n2. Large or late defect: PH precautions for 24 h, nitric oxide at hand.\n3. **Milrinone 0.25–0.75 mcg/kg/min** if output is low.\n4. JET: warm drugs down, magnesium, cool, pace, amiodarone. See its page.\n5. Block: AV-sequential pacing, wait to day 10–12.\n6. Extubate early if PA pressure is low.",
    call: "Leak with Qp:Qs above 1.5, or low output that does not fit: talk to the surgeon.\nFever with a new murmur later: endocarditis.",
    pit: "• Blaming the lungs for failure to wean when a leak remains.\n• Permanent pacemaker in week one.",
    n: "High-grade block 2.7–3.4%; permanent pacemaker 1–1.9%.\nJET comes within 72 h.\nMean PA pressure should be below half of systemic.",
    m: "Rhythm, lactate, PA or right ventricular pressure by echo.\nA loud new murmur daily.",
    w: "Before repair the left ventricle was overfilled and had an easy exit to the lungs. After closure it must push everything into the body.\nOver-circulated lungs learned to constrict.",
    a: "Diuretic for 2–4 weeks if the heart was large.\nECG at follow-up; late block can happen." });
  L("op-avsd", "AVSD Repair", { src: ["ph", "block"], lim: "milr epiInf inoS ketA dex fentInf",
    op: "• One or two patches; the common valve is split and the cleft closed.\n• Best at 3–6 months. Often trisomy 21.",
    see: "SpO₂ and BP fall together with suction: PH crisis.\nLAP rises with a new systolic murmur: the left AV valve leaks.",
    alt: "| | PH crisis | Left AV valve leak | Tamponade |\n| CVP | High | Late rise | High |\n| LAP | Low | **High** | High |\n| SpO₂ | Falls | Falls late, wet lungs | Late |\n| Trigger | Suction, pain, acidosis | Volume, high BP | Drains stop |",
    test: "Echo in the first hours: valve leak, residual VSD, right ventricular pressure.\nAtrial ECG. Watch LAP if a line is in.",
    do: "1. Sedate well for the first night. Pre-oxygenate and give a bolus before suction.\n2. Avoid large boluses: they stretch the fresh valve ring.\n3. **Milrinone 0.5–0.75 mcg/kg/min** with low afterload; add low-dose epinephrine if weak.\n4. Keep pH 7.40 or above and lungs open. Nitric oxide 20 ppm for crises.\n5. Keep AV synchrony by pacing if needed.\n6. Trisomy 21: smaller airway, slow heart rate with dexmedetomidine, higher sedation need.",
    call: "Severe valve leak or residual VSD: back to the OR early gives the best result.\nCrises that nitric oxide does not stop: ECMO.",
    pit: "• 20 mL/kg boluses for low BP.\n• High systolic pressure: it drives the leak.\n• Missing a narrow valve after cleft closure (high LAP, no murmur).",
    n: "Keep LAP below 8–12 mmHg.\nRepair after 6 months brings more fixed PH.\nReoperation for the left valve in about one in ten.",
    m: "LAP and CVP on the same scale; new murmur every shift.\nPA pressure against systemic during care.",
    w: "The new left valve is made from tissue that never was a mitral valve. Volume and pressure pull it apart.\nTrisomy 21 lungs have fewer, more reactive vessels.",
    a: "ACE inhibitor when stable if the valve leaks.\nSleep and airway review before discharge in trisomy 21." });
  L("op-tapvr", "TAPVR Repair", { src: ["ph"], lim: "inoS milr epiInf fentInf roc",
    op: "• The vein confluence is joined to the left atrium. A vertical vein may be left open as a relief valve.\n• Obstructed type is a true surgical emergency: no prostaglandin, no delay.",
    see: "Small stiff left heart plus reactive lungs.\nPH crises in the first 48 h, or pulmonary edema when lung resistance falls too fast.",
    alt: "• PH that stays: **narrowed anastomosis or veins until imaging proves otherwise**\n• Small left ventricle with high LAP\n• Low output, sepsis",
    test: "Echo: anastomosis gradient, vein flow pattern, right ventricular pressure.\nCT or catheter if echo is not clear.",
    do: "1. Deep sedation, often with a relaxant, for 24–48 h.\n2. Nitric oxide ready; ventilate to pH 7.40–7.50.\n3. Give volume in 5 mL/kg steps. LAP of 8–10 may be the limit.\n4. Keep the heart rate up, 140–170/min; stroke volume is fixed.\n5. Milrinone with low-dose epinephrine.\n6. Wean nitric oxide slowly. Watch LAP as it falls.",
    call: "PH beyond 48 h: image the veins.\nLow output or crises on full treatment: early ECMO.",
    pit: "• Nitric oxide with obstructed veins: more flow, more edema.\n• Slow heart rate from sedation.",
    n: "Vein narrowing appears in 10–15%, mostly in the first 6 months.\nLeft atrial pressure target 6–10 mmHg.",
    m: "LAP, lactate, chest film for edema.\nEcho of vein flow before extubation and before discharge.",
    w: "The left heart grew small because little blood reached it. The lung vessels grew thick muscle because their exit was blocked.",
    a: "Monthly echo for 6 months.\nRecurrent narrowing: early referral for sutureless repair." });
  L("op-truncus", "Truncus Arteriosus & AP Window", { src: ["ph", "pals"], lim: "cagl inoS milr epiInf rbc",
    op: "• **Truncus:** PAs taken off the trunk, VSD closed to the truncal valve, conduit from right ventricle to PA.\n• **AP window:** patch between aorta and PA, close to the coronary openings.",
    see: "PH crises, right ventricular failure, low calcium.\nAP window: ST change or poor left function means a coronary is caught.",
    alt: "• Conduit or branch PA narrowing\n• Truncal valve leak: wide pulse pressure, low diastolic\n• Coronary injury\n• Low calcium in 22q11 looks like low output",
    test: "Ionized calcium at arrival and every 1–2 h.\n12-lead ECG and troponin trend in the first 24 h.\nEcho: conduit, truncal valve, residual VSD. Send 22q11 test.",
    do: "1. Keep ionized calcium above 1.2 mmol/L, by infusion if needed.\n2. **Irradiated, CMV-safe blood** until 22q11 is excluded.\n3. PH bundle for 48 h.\n4. Protect diastolic pressure: reduce afterload with care.\n5. Accept SpO₂ in the 80s if a small atrial hole was left and lactate falls.\n6. AP window: serial ECG and an early echo of wall motion.",
    call: "New ST change: coronary imaging now.\nSevere truncal leak with low output: surgeon.\nRefractory PH or right failure: ECMO.",
    pit: "• Ordinary blood in an infant with 22q11: graft-versus-host disease.\n• Vasodilator with a leaking truncal valve and diastolic of 25.",
    n: "22q11 deletion in about one third of truncus.\nQp:Qs above 1.5 after AP window closure needs review.\nConduit always needs changing with growth.",
    m: "Ionized calcium, diastolic pressure, ST segments.\nAbsolute lymphocyte count and thymus on the chest film.",
    w: "One outlet fed three circulations at systemic pressure, so lung vessels thicken in weeks. The right ventricle was cut and now meets high resistance.",
    a: "Immunology and genetics referral, no live vaccines until cleared.\nPlan conduit follow-up." });
  L("op-coarctation", "Coarctation & Interrupted Arch", { src: ["pals"], lim: "esmo labeI nica nitro cagl pge",
    op: "• **Coarctation:** resection and end-to-end join through the left chest, or arch repair on bypass.\n• **Interrupted arch:** arch rebuilt on bypass with VSD closure. Type B goes with 22q11.",
    see: "**High BP** after repair: first 24 h from catecholamines, days 2–4 from renin.\nBelly pain, vomiting or blood in stool on days 2–8: post-coarctectomy syndrome.",
    alt: "• Pain or agitation as the reason for high BP\n• Residual narrowing: arm above leg by 20 mmHg\n• Left lung overinflated or collapsed: bronchus squeezed by a tight arch\n• Leg weakness: spinal cord ischemia",
    test: "Right arm and leg BP on arrival. Leg movement as soon as awake.\nEcho or CT for a gradient. Creatinine, lactate, abdominal film if pain.",
    do: "1. Treat pain first.\n2. **Esmolol infusion** in the first 24 h, or labetalol. Target systolic below the 95th centile for age, set with the surgeon.\n3. Add nicardipine or sodium nitroprusside if needed, after the beta-blocker.\n4. Day 2: change to an oral ACE inhibitor or beta-blocker, with creatinine watched.\n5. Hold feeds until BP is controlled; start slowly.\n6. Interrupted arch: ionized calcium and irradiated blood.",
    call: "Leg weakness: raise the mean pressure, drain CSF if advised, urgent MRI.\nGradient above 20 mmHg: imaging and a repair plan.\nPersistent left lung change after arch repair: bronchoscopy.",
    pit: "• Measuring BP in the left arm: the subclavian may be part of the repair.\n• Vasodilator alone: reflex tachycardia stresses the suture line.\n• Full feeds on day 1 with high BP.",
    n: "Spinal cord injury below 1%.\nResidual gradient above 20 mmHg matters.\nNerves at risk: left recurrent laryngeal and phrenic. Chylothorax possible.",
    m: "BP every 5 min while changing infusions.\nAbdominal girth, stools, urine.\nLeg power and sensation each shift for 24 h.",
    w: "Years or weeks of low flow to the kidney set renin high, and baroreceptors reset. When flow returns, the gut arteries meet a pressure they have never seen and go into spasm.",
    a: "Ambulatory BP and an MRI of the arch later in life.\nTurner test in girls; look for a bicuspid valve." });
  L("op-lvoto", "Aortic Stenosis: Valve, Below and Above", { src: ["pals", "block"], lim: "esmo norInf cagl vol5 milr",
    op: "| Level | Operation | Own risk |\n| Valve | Balloon, repair, Ross | Leak, coronary problem after Ross |\n| Below | Membrane cut, muscle cut, Konno | New VSD, mitral injury, heart block |\n| Above (Williams) | Patch widening | Coronary ischemia, sudden arrest |",
    see: "A thick, stiff left ventricle: needs filling, a slow regular rate and a good diastolic pressure.\nWilliams: calm child who arrests with sedation.",
    alt: "• Residual gradient • Aortic leak (low diastolic, bounding pulse) • Coronary ischemia • New VSD after muscle cut: harsh murmur and rising LAP • Bleeding from the aortic stitch line",
    test: "12-lead ECG on arrival, at 6 h and daily; troponin trend after Ross or supravalvar repair.\nEcho: gradient, leak, septum, mitral valve.",
    do: "1. Avoid tachycardia. Treat pain; consider esmolol if the heart is squeezing hard.\n2. Keep preload: small volume steps before inotropes. High-dose epinephrine worsens muscular obstruction.\n3. Low pressure with a good heart: **norepinephrine** to protect coronary flow.\n4. Control systolic BP for the suture line.\n5. Block after muscle cut: pace, wait to day 10–12.\n6. **Williams:** keep diastolic up, treat every sedation, suction and extubation as a coronary event, with the ECMO team told first.",
    call: "ST change, ventricular ectopy or rising troponin: coronary imaging.\nNew harsh murmur: echo today.\nMechanical valve: anticoagulation plan before the first evening.",
    pit: "• Inotrope for a small, hard-squeezing ventricle.\n• Ketamine or propofol bolus alone in Williams.\n• Missing high calcium in Williams.",
    n: "Heart block after Konno about 20%.\nDiastolic below 30–35 mmHg in a thick heart is dangerous.\nSubaortic membrane often grows back.",
    m: "Continuous ST monitoring.\nDaily listen for a new murmur.\nBP target written by the surgeon.",
    w: "Thick muscle has long coronary paths and high needs. It fills only in long diastole, so tachycardia cuts supply and raises demand together.",
    a: "INR teaching for mechanical valves.\nEndocarditis prophylaxis advice.\nWilliams: anesthetic alert in the record." });
  L("op-tof", "Tetralogy of Fallot Repair", { src: ["jet"], lim: "milr amio mag cagl vol5",
    op: "• VSD patch, muscle cut below the valve, and often a patch across the valve ring.\n• A small atrial hole may be left as a relief valve.",
    see: "**Stiff right ventricle:** high CVP, low output, big liver, effusions, ascites, clear lungs.\nJET in about one in five.",
    alt: "| | Stiff RV | JET | Residual VSD | Residual outflow gradient |\n| CVP | High | High, cannon waves | High | High |\n| SpO₂ | May be 85–92 with an atrial hole | Normal | High | Normal or low |\n| Clue | Forward PA flow in diastole | V faster than A | Murmur, oxygen step-up | Loud ejection murmur |",
    test: "Atrial ECG. Echo: diastolic forward flow in the PA, right ventricular pressure, VSD, outflow gradient.\nRight ventricular pressure above two thirds of systemic needs review.",
    do: "1. Accept CVP **10–14 mmHg**. The stiff ventricle needs it.\n2. Lowest mean airway pressure: PEEP 4–5, short inspiration, early extubation.\n3. Keep the atrial kick: sinus rhythm or atrial pacing.\n4. **Milrinone 0.25–0.75 mcg/kg/min**; keep epinephrine low.\n5. JET: stop fuel, magnesium, cool to 34–35.5 °C, pace above it, amiodarone.\n6. Drain a tense abdomen: it helps kidney and lungs.\n7. SpO₂ 85–90% through the atrial hole with falling lactate is fine. Leave it.",
    call: "Residual VSD in a stiff right heart is badly tolerated: surgeon early.\nLow output that stays: repeat echo, catheter lab, ECMO.",
    pit: "• Diuresing a CVP of 13 at 6 h.\n• PEEP of 10 for a SpO₂ of 88.\n• Beta-agonist nebulizers during JET.",
    n: "JET about 22%.\nStiff physiology lasts 2–4 days.\nExpect a free pulmonary leak after a patch across the ring.",
    m: "CVP wave shape, liver size, drain and ascites volume.\nMg²⁺ high-normal, K⁺ 4–5, ionized Ca²⁺ above 1.1.\nLactate every 2 h.",
    w: "The right ventricle was thick and has been cut, patched and stunned. It fills only under pressure. With each breath out the atrium pushes blood straight through to the lung artery: spontaneous breathing is its best friend.",
    a: "Diuretics from day 2–3 when output is steady.\n22q11 test if not done.\nLater: valve replacement for the leak." });
  L("op-paivs", "Pulmonary Atresia, Intact Septum", { src: ["jag", "ohye"], lim: "pge milr norInf hepSh cagl",
    op: "• Valve opened by wire or surgery, with or without a shunt or duct stent.\n• Final route is two, one-and-a-half or one ventricle, by right heart size.",
    see: "Cyanosis from too little lung flow, or shock with high SpO₂ from a circular shunt.\nST change after the right ventricle is opened: coronaries depended on its pressure.",
    alt: "• Coronary ischemia • Circular shunt: aorta, shunt, PA, leaking valves, right atrium, left heart, aorta again • Blocked shunt • Muscular outflow spasm",
    test: "Ask one question before opening: **are the coronaries right-ventricle dependent?** Read the angiogram.\nECG serially, echo for circular flow, diastolic pressure, lactate, NIRS.",
    do: "1. Keep prostaglandin running until another flow source is proven.\n2. Balance flow: SpO₂ 75–85%, diastolic above 30 mmHg, lactate falling.\n3. Circular shunt: raise lung resistance (FiO₂ down, PaCO₂ up), lower systemic resistance, then close or narrow the duct or shunt.\n4. Muscular outflow spasm: volume, slow the heart, stop inotropes.\n5. Keep the right ventricle full in coronary dependence. Avoid diuresis and low CVP.",
    call: "ST change or low output after decompression: surgeon and cardiologist in minutes.\nHigh SpO₂, low diastolic, acidosis: control the duct or shunt now.",
    pit: "• Celebrating SpO₂ of 95%.\n• Opening the right ventricle without knowing the coronaries.",
    n: "Target SpO₂ 75–85%, Qp:Qs near 1.\nRight-ventricle-dependent coronaries in roughly one in ten.",
    m: "Diastolic pressure and ST segments continuously.\nLactate and NIRS every 1–2 h.",
    w: "A blind right ventricle builds very high pressure and pushes blood backwards into the coronaries. Let the pressure out, and that muscle has no supply.",
    a: "Try off prostaglandin with a plan and 24–48 h of monitoring.\nInterstage home monitoring if a shunt or stent remains." });
  L("op-btt", "BTT Shunt", { src: ["kisk", "clar", "ohye"], lim: "hepSh hep norInf epiInf milr rbc asp",
    op: "• A Gore-Tex tube of 3.5–5 mm from the subclavian or innominate artery to a branch PA.\n• Blood runs through it in systole **and** diastole, so diastolic pressure is low.",
    see: "| | Too much lung flow | Too little lung flow |\n| SpO₂ | High, above 85–90% | Low, below 70% |\n| Diastolic BP | Low, below 30 | Normal or high |\n| Lactate | Rises | Late rise |\n| Lungs | Wet, big heart | Dark, clear |\n| Murmur | Loud | **Soft or gone** |",
    alt: "• Sudden desaturation: shunt clot or kink, blocked tube, pneumothorax\n• Slow desaturation: low BP, low Hb, lung disease, narrow PA\n• Shock with high SpO₂: overflow",
    test: "Listen to the shunt on arrival and every hour. Echo with color for shunt and PA flow.\nGas, lactate, Hb, coagulation, ECG for ischemia.\nQp:Qs = (SaO₂ − SvO₂) ÷ (pulmonary vein SaO₂ − PA SaO₂). Use 95–99% for the vein and the arterial value for the PA.",
    do: "1. First 5–10 min: tube, chest movement, **diastolic pressure**, murmur, drains.\n2. No arterial line or cuff on the shunt side: it reads low.\n3. Heparin when bleeding settles, usually **10 units/kg/h** by protocol, then aspirin 3–5 mg/kg/day.\n- Shunts blocked in 8% overall in a 2025 review. No regimen was clearly best.\n4. **Overflow:** FiO₂ to 0.21, PaCO₂ 45–50, Hb above 130 g/L, milrinone to lower systemic resistance, and tell the surgeon that a clip may be needed.\n5. **Underflow:** check the tube and lungs, raise the BP with volume and norepinephrine, FiO₂ up, consider nitric oxide.\n6. **Sudden loss of murmur and SpO₂:** hand-ventilate, **heparin 100 units/kg IV (max 5,000 units)**, 10 mL/kg volume, raise BP, call for catheter lab, OR or ECMO. See the steps below.\n7. Feed only when lactate, diastolic pressure and NIRS are good.",
    call: "Lost murmur: this is a minutes emergency.\nDiastolic below 25–30 mmHg with ST change or rising lactate: surgeon now.",
    pit: "• Chasing SpO₂ of 95%.\n• Dehydration, diuretics and a high hematocrit: clot.\n• Treating a clot as bronchospasm.\n• Adding clopidogrel by routine: the trial showed no gain.",
    n: "Target SpO₂ 75–85%, diastolic above 30 mmHg.\nClopidogrel added to aspirin: 19.1% against 20.5% events, no difference.\nHb usually 130–150 g/L while the lungs depend on the shunt.",
    m: "Murmur, SpO₂ and diastolic pressure hourly.\nLactate every 2–4 h; cerebral and renal NIRS.\nHydration: never let the child run dry.",
    w: "Flow follows tube width, tube length and the pressure difference. Lung resistance falls in the first days, so the same tube carries more each day.\nThe coronaries fill in diastole, exactly when the shunt steals.",
    a: "Teach parents: fever, vomiting, poor feeding or blue spells need same-day review.\nHome SpO₂ and weight until the next stage.",
    extra: [["clot", "Blocked shunt, minute by minute", "1. Confirm the tube and both lungs: 30 seconds.\n2. Listen: no murmur. FiO₂ 1.0.\n3. Heparin 100 units/kg IV push.\n4. Raise systemic pressure: volume 10 mL/kg, norepinephrine or epinephrine. A higher pressure can reopen flow.\n5. Relax and sedate to cut oxygen use.\n6. Prostaglandin 0.05–0.1 mcg/kg/min if the duct may still open.\n7. Echo while the catheter lab, OR or ECMO is called. Do not wait for the echo to give heparin.\n8. Arrest: open chest massage, ECMO-CPR."]] });
  L("op-norwood", "Norwood (Stage 1) & Hybrid", { src: ["ohye", "pals"], lim: "milr epiInf norInf hepSh inoS cagl",
    op: "• The main PA becomes the aorta, the arch is widened, the atrial wall is removed, and the lungs get a BTT shunt or a right ventricle-to-PA tube (Sano).\n• **Hybrid:** bands on both PAs and a stent in the duct.",
    see: "One ventricle feeds both circulations. The chest is often open.\nHighest arrest risk of any operation: the first 24–48 h.",
    alt: "| | Balanced | Lungs steal | Lungs starve |\n| SpO₂ | 75–85% | Above 85–90% | Below 70% |\n| SaO₂ − SvO₂ | 25–30 | Wide, above 35–40 | 25–30 |\n| Diastolic | Above 30 | Low | Fine |\n| Lactate | Falls | Rises | Rises late |",
    test: "SvO₂ from the SVC line, two-site NIRS, lactate every 1–2 h.\nEcho: arch, ventricle, tricuspid leak, shunt flow, atrial hole.\nArm and leg BP.",
    do: "1. Read **lactate, NIRS, SvO₂ and diastolic pressure** before SpO₂.\n2. **Milrinone 0.5–0.75 mcg/kg/min** to open the body circulation, with low-dose epinephrine.\n3. Lungs steal: FiO₂ to 0.21, PaCO₂ 45–50, Hb 130–150 g/L. Then look for an arch narrowing, then clip the shunt.\n4. Lungs starve: check the tube and lungs, raise BP, FiO₂ up, nitric oxide, image the shunt.\n5. Keep heart rate 140–170/min and a warm periphery.\n6. Sedate deeply for 24 h; minimal handling.\n7. Close the chest when lactate and balance allow, often day 2–4.\n8. Sudden desaturation and no murmur: blocked shunt. Heparin 100 units/kg, raise BP, ECMO.",
    call: "Lactate rising on two drugs: ECMO before arrest.\nTricuspid leak, arch gradient or poor function: catheter lab or OR.",
    pit: "• SpO₂ of 92% read as good news.\n• Pure oxygen for transport.\n• Fast feeding: necrotizing enterocolitis.\n• Norepinephrine as the first drug: it pushes flow to the lungs.",
    n: "Qp:Qs near 1 gives the best delivery; delivery falls before SpO₂ warns you.\nSurvival without transplant at 12 months: 74% with Sano, 64% with BTT; equal by 3–6 years.\nBTT has lower diastolic pressure than Sano.",
    m: "SaO₂ minus SvO₂ every 2–4 h.\nCerebral and renal NIRS trend; urine; abdomen.\nArm–leg gradient daily.",
    w: "Total output is fixed, and it splits by resistance. Oxygen and low CO₂ open the lungs and take blood from the brain, gut and coronaries.",
    a: "Interstage program: home SpO₂, daily weight, early call line.\nStage 2 at 3–6 months." });
  L("op-glenn", "Bidirectional Glenn", { src: ["pals"], lim: "inoS milr nitro vol5",
    op: "• The SVC is joined to the right PA and the shunt removed. Upper-body blood flows to both lungs without a pump.",
    see: "SpO₂ 75–85%. Early high BP, slow heart rate and irritability for up to 72 h.\nSwollen face and neck: high SVC pressure.",
    alt: "Low SpO₂:\n| Cause | SVC pressure | Clue |\n| Hyperventilation | Low | PaCO₂ below 35 |\n| Narrow join or clot | **High** | Swollen face |\n| High lung resistance, collapse, effusion | High | Chest film |\n| Vein collaterals to the lower body | Low | Contrast study |\n| Low output, low Hb | Low | Low SvO₂ |",
    test: "SVC pressure (equals PA) and atrial pressure. Transpulmonary gradient = SVC − atrial; above 10 is high.\nChest film, echo of the join, gas, Hb.",
    do: "1. Head up 30–45°, head in the midline.\n2. Extubate in the OR or within hours.\n3. If ventilated: PEEP 3–5, short inspiration, **PaCO₂ 45–50**. A little CO₂ opens the brain vessels and sends more blood to the lungs.\n4. Low SpO₂: fix ventilation first, then lungs and effusions, Hb 90–100 g/L or above, then nitric oxide 20 ppm, then catheter lab.\n5. High BP: treat pain, then a vasodilator. It protects brain flow; do not over-treat.\n6. Remove neck lines early to avoid clot.\n7. Aspirin or heparin by protocol.",
    call: "SVC pressure above 18–20 mmHg or gradient above 10–12: urgent imaging.\nSpO₂ below 70% after these steps: catheter for narrowing or collaterals.",
    pit: "• Raising the ventilator rate for low SpO₂: it gets worse.\n• Head-down position.\n• Long lines in the SVC.\n• Large fluid boluses for a normal gradient.",
    n: "SVC pressure usually 10–15 mmHg; atrial 4–8.\nSpO₂ 75–85%.\nBest age 3–6 months: lung resistance must be low.",
    m: "SVC pressure, SpO₂, face and fontanelle.\nHeart rate and BP for 72 h.\nDrain fluid: milky means chyle.",
    w: "Brain blood flow becomes lung blood flow. What opens brain vessels (CO₂) raises SpO₂; what closes them (hyperventilation) lowers it.\nThe ventricle is freed from the shunt's volume load.",
    a: "Diuretic and low-fat feed if effusions.\nKeep upper-body veins for the Fontan: avoid central lines there." });
  L("op-fontan", "Fontan Completion", { src: ["pals"], lim: "vol5 milr inoS hep asp furo",
    op: "• The IVC is also led to the PAs, inside or outside the heart. A small hole to the atrium (fenestration) may be left as a relief valve.",
    see: "| CVP | Atrial pressure | Meaning | Do |\n| Low | Low | Dry | Volume |\n| **High** | Low | Lungs or the tube: high gradient | Drain, open the lungs, nitric oxide, image |\n| High | **High** | Ventricle, valve or rhythm | Milrinone, pace, treat rhythm |\n| High | High, equal, drains stopped | Tamponade | Reopen |",
    alt: LOW + "\n• Clot in the tube or PA\n• Effusions and ascites that hold the blood volume",
    test: "CVP and atrial pressure together: gradient = CVP − atrial, normal up to 6–8 mmHg.\nEcho for tube, PA and fenestration flow. Chest film. Atrial ECG.",
    do: "1. Extubate in the OR or within 6 h. Each negative breath pulls blood through the lungs.\n2. If ventilated: low PEEP 3–5, short inspiration, slow rate, PaCO₂ 35–45.\n3. Volume to keep CVP **12–15 mmHg** while output is good. Losses into drains are large.\n4. High gradient: drain effusions, open collapsed lung, nitric oxide 20 ppm.\n5. Keep sinus rhythm: atrial pacing, treat fast rhythm at once.\n6. Milrinone for the ventricle and lungs.\n7. Anticoagulate by protocol when bleeding stops.\n8. Raise the legs; early walking.",
    call: "High CVP with low output for more than an hour: echo, then catheter.\nEffusion beyond 2 weeks: chylothorax pathway and lymph imaging.\nLow output that stays: take-down or ECMO, discussed early.",
    pit: "• Diuresis on day 0 for a CVP of 14.\n• High PEEP for basal collapse.\n• Ignoring a junctional rhythm at a normal rate.",
    n: "SpO₂ 85–95%, lower with a fenestration.\nGradient above 8–10 mmHg is high.\nDrains above 5 mL/kg/h need volume replacement.",
    m: "CVP and atrial pressure hourly.\nDrain volume, albumin, liver edge.\nAtrial ECG for lost synchrony.",
    w: "No pump pushes blood into the lungs. Output is set by the pressure difference across the lungs, so airway pressure, collapse and rhythm matter more than inotropes.",
    a: "Low-fat feed, diuretic and sildenafil in many centers for long effusions.\nLong-term: liver, protein loss, plastic bronchitis, clot." });
  L("op-switch", "Arterial Switch (d-TGA)", { src: ["wang", "wern"], lim: "milr epiInf cagl vol5",
    op: "• The great arteries are cut and switched. The coronaries are moved as buttons: the weak point of the operation.",
    see: "Output falls at 6–18 h as expected.\n**Not expected:** new ST change, ventricular ectopy, wall-motion change, LAP rising with lactate. That is a coronary until proven otherwise.",
    alt: "• Coronary kink, stretch or clot\n• Left ventricle out of training (late switch, intact septum)\n• Volume overload\n• Bleeding from many suture lines, tamponade\n• Narrow PA branches",
    test: "12-lead ECG on arrival, 6 h, 12 h, 24 h, compared side by side. Troponin trend.\nEcho: function, wall motion, coronary flow.",
    do: "1. Keep LAP low, 5–8 mmHg. Volume in 5 mL/kg steps only.\n2. **Milrinone 0.5–0.75 mcg/kg/min**, low-dose epinephrine if needed.\n3. Mean BP just enough for age: high afterload stretches the ventricle and the stitches.\n4. Nitroglycerin is used in some centers for coronary flow.\n5. Correct calcium, potassium, magnesium.\n6. Plan staff, blood tests and echo for hours 6–18.",
    call: "Any ischemia sign: echo and surgeon at once, then angiography or revision.\nLow output at the low point despite support: ECMO before arrest. The left ventricle recovers in days.",
    pit: "• Volume for low BP with LAP of 14.\n• Norepinephrine on an ischemic ventricle.\n• Calling ectopy an electrolyte problem and waiting.",
    n: "One in four newborns fell below 2 L/min/m² at the low point.\nIntact septum: switch within 2–4 weeks, before the left ventricle weakens.",
    m: "LAP, ST segments, lactate every 1–2 h.\nCompare ECGs, not reports.",
    w: "The left ventricle worked at lung pressure until yesterday. Today it faces the body, with moved coronaries.\nA stretched ventricle presses on them.",
    a: "Stop lines and extubate at 24–72 h.\nLater: coronary narrowing, neo-aortic root, branch PAs." });
  L("op-cctga", "Congenitally Corrected TGA", { src: ["block"], lim: "milr furo epiInf atro",
    op: "• **Classic repair:** fixes the VSD or stenosis; the right ventricle still serves the body.\n• **Double switch, or atrial switch with Rastelli:** the left ventricle serves the body.",
    see: "Heart block, more than after any other repair.\nClassic: systemic right ventricle fails, its tricuspid valve leaks. Double switch: baffle narrowing.",
    alt: "• Complete block • SVC baffle: swollen face • Pulmonary venous baffle: wet lungs • Untrained left ventricle • Residual VSD",
    test: "Rhythm and thresholds each shift. Echo of baffles, both ventricles, AV valve.",
    do: "1. Keep wires until conduction is clearly stable, and the spare box at the bed.\n2. Pace both chambers in order.\n3. Lower afterload: milrinone, then an ACE inhibitor.\n4. Avoid large volumes.\n5. Atrial arrhythmia: cardiovert early; the systemic ventricle needs the kick.",
    call: "Block that stays: permanent pacing, resynchronization considered.\nBaffle signs: imaging today.",
    pit: "• Early wire removal.\n• Ventricular-only pacing.\n• Reading the ECG as an old infarct: septal Q waves are reversed.",
    n: "AV block 27% in a large series.\nWithout surgery about 2% each year develop block.",
    m: "Every shift: pacing thresholds, QRS width, a new AV valve murmur, upper body swelling.",
    w: "The conduction bundle runs an unusual long path in front of the outflow. It is fragile even before the surgeon arrives.",
    a: "Lifelong rhythm follow-up. ACE inhibitor or beta-blocker by the heart failure team." });
  L("op-mitral", "Mitral Valve Surgery", { src: ["ph"], lim: "milr inoS furo hep amio",
    op: "• Balloon, repair or replacement through the left atrium. Causes: parachute valve, ring, Shone, cleft, rheumatic, infection.",
    see: "**After leak repair:** a ventricle that looked strong fails, because its easy exit is gone.\n**After stenosis relief:** a small stiff ventricle that needs a slow rate, and reactive lungs.",
    alt: "• Residual leak or gradient • Clotted prosthesis • PH crisis • Circumflex artery injury • Outflow obstruction from the repair",
    test: "Echo with mean gradient and leak; note the heart rate. LAP trace: tall v wave means leak. ECG.",
    do: "1. Leak repair: afterload down early with milrinone, then an ACE inhibitor.\n2. Stenosis: heart rate low-normal, sinus rhythm, avoid volume.\n3. PH bundle for 24–48 h.\n4. Diuretic for LAP above 12–15.\n5. Prosthesis: heparin when drains slow, then warfarin with the target set by valve type.",
    call: "LAP rising with PH: echo for a residual lesion.\nMuffled click, new gradient or shock: valve clot. Echo or fluoroscopy now.",
    pit: "• Trusting the ejection fraction before repair.\n• Tachycardia after stenosis relief.\n• A day without anticoagulation.",
    n: "Heart block after replacement about 16%.\nMean gradient above 5–8 mmHg at a normal rate is significant in a child.",
    m: "LAP and heart rate hourly, valve clicks each shift, INR or anti-Xa by protocol.",
    w: "A leaking valve lets the ventricle empty into a low-pressure atrium. That flatters its function. Closing the leak shows the truth.",
    a: "Before discharge: INR teaching, dental care and endocarditis prophylaxis advice." });
  L("op-alcapa", "ALCAPA Repair", { src: ["pals"], lim: "milr epiInf levo amio mag furo",
    op: "• The left coronary artery is moved from the PA to the aorta.",
    see: "An infant of 2–3 months, sweating and crying with feeds, with 'dilated cardiomyopathy'. ECG: deep Q in I and aVL.\nAfter surgery: a big, stunned, irritable ventricle with a leaking mitral valve.",
    alt: "• Myocarditis, true cardiomyopathy\n• After repair: coronary kink, clot, or scar that will not recover",
    test: "ECG, troponin, echo: coronary origin, dilated right coronary, bright papillary muscles.\nCT if in doubt.",
    do: "1. Low afterload and low volume: LAP target 8–12 mmHg.\n2. **Milrinone 0.5–0.75 mcg/kg/min**, with the smallest dose of epinephrine. Levosimendan is an option.\n3. Keep the rate moderate: 120–150/min. High catecholamine use costs muscle.\n4. Magnesium and potassium high-normal; amiodarone for ventricular rhythm.\n5. Sedate, ventilate, keep normal temperature. Rest the heart.",
    call: "Poor output on milrinone and low-dose epinephrine: **ECMO or a ventricular assist device early**. This muscle recovers.\nLeft atrium distends on VA ECMO: vent it.",
    pit: "• Pushing epinephrine for days.\n• Repairing the valve too early: the leak often improves by itself.\n• Large volumes.",
    n: "Function usually improves over 3–12 months.\nUntreated, about nine in ten infants die in the first year.",
    m: "Continuous ST and rhythm, LAP, lactate, troponin.\nEcho every day in the first week.",
    w: "When lung resistance falls after birth, the left coronary loses its pressure and then flows backwards into the PA. The muscle is asleep more than dead.",
    a: "ACE inhibitor and beta-blocker as function recovers.\nExtubate only when the ventricle can bear more afterload." });
  L("op-ebstein", "Ebstein Anomaly", { src: ["pals"], lim: "inoS milr pge adeno1 amio vol5",
    op: "• Newborn: right ventricle excluded (Starnes) with a shunt, or valve repair. Older child: cone reconstruction.",
    see: "Wall-to-wall heart, small lungs, cyanosis.\nLow output that gets worse with fluid.",
    alt: "• Functional or true pulmonary atresia\n• Circular shunt: duct, PA, leaking valves, atrium, left heart\n• SVT through an accessory pathway\n• Small lungs",
    test: "Echo: left ventricle size, forward PA flow, duct direction. ECG for a delta wave.",
    do: "1. Open the lungs and lower their resistance: oxygen, nitric oxide 20 ppm, pH above 7.40.\n2. Volume 5 mL/kg at a time, watching the **left** ventricle on echo. If it shrinks, stop.\n3. Milrinone; low mean airway pressure.\n4. Forward flow appears: wean prostaglandin with care, and close the duct if a circular shunt is present.\n5. SVT: adenosine, cardioversion, amiodarone.\n6. Leave the chest open if the heart is squeezed.",
    call: "Circular shunt with acidosis: close the duct or shunt today.\nLow output on support: ECMO or surgical exclusion.",
    pit: "• Boluses for low BP.\n• Prostaglandin forever: it feeds the circular shunt.\n• Digoxin or verapamil with a delta wave.",
    n: "Accessory pathway in about one in five.\nHighest-risk newborn group in many series.",
    m: "Left ventricular size on daily echo, SpO₂ difference, rhythm.",
    w: "The leaking right side swells and pushes the septum on the left ventricle. More fluid means more swelling and less left output.",
    a: "Rhythm mapping before or during later surgery.\nWatch for block and SVT after cone repair." });
  L("op-rings", "Vascular Rings & PA Sling", { src: ["vc"], lim: "dexE epiN gluc",
    op: "• **Ring:** the smaller arch or the ligament is divided through the left chest.\n• **Sling:** the left PA is moved to the main PA on bypass; complete tracheal rings need a slide repair.",
    see: "Stridor or wheeze that goes on after surgery. Usually soft airway, not failure.",
    alt: "• Tracheomalacia, bronchomalacia • Residual squeeze • Vocal cord palsy • Tight tracheal repair, granulation • Chylothorax",
    test: "Bronchoscopy decides. CT if a residual ring is possible. Look at the cords before feeding.",
    do: "1. Plan extubation with ENT, by day, with a smaller tube and epinephrine nebulizer ready.\n2. Dexamethasone **0.5 mg/kg IV (max 10 mg)** from 6–12 h before if the airway is at risk.\n3. CPAP 5–10 cmH₂O splints a soft airway.\n4. Humidify, physiotherapy, gentle suction to a measured depth only.\n5. Slide tracheoplasty: neck flexed as the surgeon asks, minimal cuff, no blind suction.",
    call: "Failed extubation: bronchoscopy before the next try.\nSevere malacia: aortopexy or tracheostomy discussion.\nAir leak after tracheoplasty: surgeon at once.",
    pit: "• Salbutamol for malacia: it may soften the airway more.\n• Deep suction on a fresh tracheal suture line.",
    n: "Malacia improves over 6–24 months.\nComplete tracheal rings in about half of slings.",
    m: "Work of breathing, voice quality, safe swallow, and drain fluid color each shift.",
    w: "The cartilage grew under pressure and stayed soft. Removing the ring takes the pressure away but does not give the cartilage back.",
    a: "Airway plan and basic life support for parents.\nSwallow assessment." });
  // the shunt tool
  addCalc({ id: "qpqs", group: "cardiovascular", name: "Qp:Qs and Transpulmonary Gradient", blurb: "Balance of lung and body flow, for shunts and single ventricles.",
    fields: [field("sa", "Arterial SaO₂ (%)", { def: 80 }), field("sv", "Mixed venous or SVC SvO₂ (%)", { def: 55 }), field("pv", "Pulmonary vein SaO₂ (%)", { def: 98, hint: "95–99 if the lungs are healthy" }), field("pa", "Pulmonary artery SaO₂ (%)", { hint: "Empty for a shunt or Norwood: the arterial value is used" }), field("cvp", "CVP, SVC or PA mean (mmHg)", { hint: "Optional" }), field("la", "Atrial pressure (mmHg)", { hint: "Optional" })],
    compute: function (v) {
      if (v.sa == null || v.sv == null || v.pv == null) return null; var pa = v.pa == null ? v.sa : v.pa; if ([v.sa, v.sv, v.pv, pa].some(function (x) { return x <= 0 || x > 100; }) || v.pv <= pa || v.sa <= v.sv) return { headline: ["Check", "Values do not fit"], lines: ["The vein must be above the PA, and arterial above venous."] };
      var q = (v.sa - v.sv) / (v.pv - pa), L = [q > 1.5 ? "Too much lung flow. Lower FiO₂, allow PaCO₂ 45–50, lower systemic resistance." : q < 0.7 ? "Too little lung flow. Check the shunt, lungs and blood pressure." : "Near balance.", "Oxygen gap SaO₂ − SvO₂: " + r1(v.sa - v.sv, 0) + "%" + (v.sa - v.sv > 30 ? ". Above 30%: delivery is low." : ".")];
      if (v.cvp != null && v.la != null) L.push("Transpulmonary gradient: " + r1(v.cvp - v.la, 0) + " mmHg" + (v.cvp - v.la > 8 ? ". High: lung resistance or a narrowing." : "."));
      return { headline: ["Qp:Qs", q.toFixed(1)], lines: L };
    }, formula: "Qp:Qs = (SaO₂ − SvO₂) ÷ (pulmonary vein SaO₂ − pulmonary artery SaO₂). Gradient = CVP − atrial pressure.", source: "Critical Heart Disease in Infants and Children, 3rd ed.\nBarnea-type model of the single ventricle, as taught for the Norwood circulation." });
})();
