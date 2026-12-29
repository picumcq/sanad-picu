"use strict";
/* What the guideline itself says about each key step, with its own number and grade. Read in the guideline text, except where marked.
   Codes: s strong, c conditional, n insufficient evidence or no recommendation, g good practice statement, e expert opinion or consensus,
   u the guideline grades the evidence but not the strength, q strength not read in the original text.
   Strength and certainty are separate: a strong recommendation can rest on very low certainty. */
var EVID = (function () {
  var R = {
    ssc: ["SSC Children 2026", "2026", "Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844."],
    pals: ["AHA/AAP PALS 2025", "2025", "Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 AHA and AAP Guidelines. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885."],
    palicc: ["PALICC-2, 2023", "2023", "Emeriaud G, López-Fernández YM, Iyer NP, et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023;24(2):143-168. DOI: 10.1097/PCC.0000000000003147. PMID: 36661420."],
    ispad: ["ISPAD 2026", "2026", "Glaser N, Novoa-Medina Y, Alonso GT, et al. ISPAD Clinical Practice Consensus Guidelines 2026: Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State. Horm Res Paediatr. 2026. DOI: 10.1159/hrp/adaag078. PMID: 43131056."],
    pandem: ["SCCM PANDEM 2022", "2022", "Smith HAB, Besunder JB, Betters KA, et al. 2022 SCCM Clinical Practice Guidelines on Prevention and Management of Pain, Agitation, Neuromuscular Blockade, and Delirium in Critically Ill Pediatric Patients. Pediatr Crit Care Med. 2022;23(2):e74-e110. DOI: 10.1097/PCC.0000000000002873. PMID: 35119438."],
    ert: ["PALISI ventilator liberation 2023", "2023", "Abu-Sultaneh S, Iyer NP, Fernández A, et al. Executive Summary: International Clinical Practice Guidelines for Pediatric Ventilator Liberation. Am J Respir Crit Care Med. 2023;207(1):17-28. DOI: 10.1164/rccm.202204-0795SO. PMID: 36583619."],
    btf: ["BTF pediatric TBI, 3rd ed., 2019", "2019", "Kochanek PM, Tasker RC, Carney N, et al. Guidelines for the Management of Pediatric Severe Traumatic Brain Injury, Third Edition. Pediatr Crit Care Med. 2019;20(3S Suppl 1):S1-S82. DOI: 10.1097/PCC.0000000000001735. PMID: 30829890. Levels read in Fuhrman and Zimmerman’s Pediatric Critical Care, 6th ed."],
    aes: ["AES status epilepticus 2016", "2016", "Glauser T, Shinnar S, Gloss D, et al. Evidence-Based Guideline: Treatment of Convulsive Status Epilepticus in Children and Adults. Epilepsy Curr. 2016;16(1):48-61. DOI: 10.5698/1535-7597-16.1.48. PMID: 26900382."],
    aspen: ["SCCM/ASPEN nutrition 2017", "2017", "Mehta NM, Skillman HE, Irving SY, et al. Guidelines for the Provision and Assessment of Nutrition Support Therapy in the Pediatric Critically Ill Patient. JPEN J Parenter Enteral Nutr. 2017;41(5):706-742. PMID: 28686844."]
  };
  var sepsis = ["ssc", [
    ["s", "Antimicrobials as soon as possible in septic shock, ideally within 1 h of recognition", "6. Strong, very low certainty"],
    ["c", "Without shock: rapid evaluation, then antimicrobials ideally within 3 h if sepsis is still likely", "7. Conditional, very low"],
    ["s", "Measure blood lactate in the initial evaluation", "3. Strong, very low"],
    ["c", "Where intensive care is available: up to 40–60 mL/kg in boluses of 10–20 mL/kg over the first hour", "19. Conditional, low"],
    ["g", "Reassess after every bolus. Stop when shock resolves or fluid overload develops", "22. Good practice statement"],
    ["g", "Guide resuscitation by serial heart rate, blood pressure, capillary refill, extremity temperature, pulse quality, consciousness and urine output", "25. Good practice statement"],
    ["c", "Cardiac and lung ultrasound to guide resuscitation, where training and resources allow", "29. Conditional, low"],
    ["n", "Start of the vasoactive infusion before or after 40 mL/kg of fluid", "30. No recommendation"],
    ["c", "Balanced or buffered crystalloid over 0.9% saline", "24. Conditional, very low"],
    ["n", "**Epinephrine or norepinephrine first:** insufficient evidence to prefer either. Choose by physiology, local system and clinician preference", "31. No recommendation"],
    ["e", "In practice, panel members generally used epinephrine for myocardial dysfunction with low cardiac output, and norepinephrine to raise systemic vascular resistance", "31. Panel practice, not a recommendation"],
    ["c", "Start the vasoactive infusion through a peripheral vein instead of waiting for central access", "32. Conditional, very low"],
    ["c", "On high-dose catecholamines: either add vasopressin or titrate the catecholamine further. Neither is preferred", "33. Conditional, low"],
    ["n", "Adding an inodilator, such as milrinone, for cardiac dysfunction that persists on the initial vasoactive drug", "34. No recommendation"],
    ["n", "Adding angiotensin II for persistent hypoperfusion", "35. No recommendation"],
    ["n", "Adding methylene blue for persistent hypoperfusion", "36. No recommendation"],
    ["n", "MAP target at the 5th or at the 50th percentile for age. Percentiles are reference values, not an established target", "26. No recommendation"],
    ["c", "ScvO₂ 70% or more when central venous access is available", "27. Conditional, very low"],
    ["c", "No hydrocortisone if fluid and vasoactive therapy restore stability", "40. Conditional, low"],
    ["n", "Hydrocortisone when shock persists despite fluid and vasoactive therapy. Stress doses are still given for suspected or documented adrenal insufficiency", "41. No recommendation"],
    ["c", "Avoid etomidate for intubation", "38. Conditional, low"],
    ["c", "Intubated, after resuscitation: SpO₂ 88–92% over a target above 94%. Uncertain in severe anemia, hemoglobinopathy, cyanotic heart disease, low output or neurologic dysfunction", "39. Conditional, moderate"],
    ["c", "If kidney replacement is required: hemofiltration above 35 mL/kg/h over standard volume. Studied with CVVH only", "50. Conditional, low"],
    ["c", "VA ECMO as rescue only when shock is refractory to all other treatments", "54. Conditional, very low"]
  ]];
  var palsArrest = ["pals", [
    ["c", "Nonshockable rhythm: first epinephrine as early as possible", "Class 2a, C-LD"],
    ["c", "Shockable rhythm: epinephrine after 2 defibrillation attempts, or sooner only when rapid defibrillation is not possible", "Class 2b, C-LD"],
    ["c", "Repeat epinephrine every 3–5 min until ROSC", "Class 2b, C-LD"],
    ["c", "Shock-refractory VF or pulseless VT: amiodarone or lidocaine", "Class 2b, C-LD"],
    ["s", "Early IV or IO access", "Class 1, C-LD"],
    ["c", "No routine sodium bicarbonate. Exceptions: hyperkalemia, sodium-channel blocker toxicity", "Class 3, no benefit, B-NR"],
    ["c", "No routine calcium. Exceptions: hypocalcemia, hyperkalemia, calcium-channel blocker toxicity", "Class 3, no benefit, B-NR"],
    ["c", "With an arterial line: diastolic pressure of 25 mmHg or more in infants, 30 mmHg or more from 1 year", "Class 2b, C-LD"],
    ["c", "End-tidal CO₂ to monitor CPR quality. No single value decides termination", "Class 2b, B-NR"],
    ["c", "ECPR for in-hospital arrest refractory to CPR, in selected patients at centers with a protocol", "Class 2b, C-LD"]
  ]];
  var pain = ["pandem", [
    ["s", "Assess pain with FLACC or COMFORT-B when the patient cannot self-report", "Strong, moderate"],
    ["s", "IV opioids as the primary analgesic for moderate to severe pain", "Strong, moderate"],
    ["s", "Add an NSAID to improve early postoperative analgesia", "Strong, moderate"],
    ["c", "Add paracetamol (acetaminophen) after surgery", "Conditional, low"]
  ]], sed = ["pandem", [
    ["s", "Assess sedation with COMFORT-B or the State Behavioral Scale", "Strong, moderate"],
    ["c", "Set a target sedation depth at least once daily", "Conditional, low"],
    ["c", "Protocolized sedation during mechanical ventilation", "Conditional, low"],
    ["c", "An alpha₂-agonist as the primary sedative class", "Conditional, low"],
    ["s", "Dexmedetomidine after cardiac surgery when early extubation is expected", "Strong, moderate"],
    ["c", "Propofol infusion below 4 mg/kg/h and under 48 h as an alternative", "Conditional, low"],
    ["s", "Minimize benzodiazepine-based sedation to reduce delirium", "Strong, moderate"]
  ]];
  var E = {
    "septic-shock": sepsis, "undifferentiated-shock": ["ssc", sepsis[1].filter(function (x) { return /^(19|22|24|31|32)\b/.test(x[2]); })], "meningococcal": ["ssc", sepsis[1].slice(0, 9)], "toxic-shock": ["ssc", sepsis[1].slice(0, 10)],
    "cardiac-arrest": palsArrest,
    "post-rosc": ["pals", [
      ["s", "Maintain systolic and mean arterial pressure above the 10th percentile for age", "Class 1, B-NR"], ["s", "Continuous arterial pressure monitoring, where resources allow", "Class 1, C-EO"],
      ["s", "Continuous central temperature monitoring while comatose", "Class 1, A"], ["s", "Avoid central temperature above 37.5 °C while comatose", "Class 1, B-NR"],
      ["c", "Targeted temperature management for 5 days: 32–34 °C then 36–37.5 °C, or 36–37.5 °C throughout", "Class 2a, B-R"], ["s", "Continuous EEG with persistent encephalopathy, where available", "Class 1, C-LD"], ["s", "Treat clinical seizures", "Class 1, C-LD"]]],
    "pards": ["palicc", [
      ["c", "Tidal volume 6–8 mL/kg. Below 6 if needed for pressure limits, below 4 with caution", "3.2. Conditional, very low"], ["c", "Plateau pressure 28 cmH₂O or less", "3.3.1. Conditional, very low"], ["c", "Driving pressure limited to 15 cmH₂O", "3.3.2. Conditional, very low"],
      ["s", "PEEP at or above the ARDSNet lower PEEP / higher FiO₂ table", "3.4.2. Strong, moderate"], ["n", "HFOV in place of conventional ventilation", "3.8.1. No recommendation, low"], ["n", "Prone positioning: data insufficient to support or refute", "4.3. No recommendation, low"],
      ["c", "Mild to moderate disease: SpO₂ 92–97%", "3.9.1. Conditional, low"], ["c", "Severe disease after PEEP optimization: SpO₂ below 92% is acceptable to limit FiO₂", "3.9.2. Conditional, low"], ["g", "Avoid sustained SpO₂ below 88% or above 97% on oxygen", "3.9.3. Good practice statement"], ["c", "Permissive hypercapnia, pH no lower than 7.20", "3.10.1. Conditional, very low"],
      ["c", "No routine inhaled nitric oxide, surfactant or corticosteroids; selective use only", "4.1, 4.2, 4.6. Conditional, low"], ["c", "Minimal effective neuromuscular blockade if sedation alone does not allow protective ventilation", "5.3.1. Conditional, very low"], ["c", "Enteral nutrition within 72 h", "5.4.1. Conditional, very low"], ["c", "ECMO evaluation when protective ventilation gives inadequate gas exchange and the cause is reversible", "8.1.1. Conditional, very low"]]],
    "hfov": ["palicc", [["n", "HFOV in place of conventional ventilation in pARDS", "3.8.1. No recommendation, low"], ["g", "If used, find optimal lung volume by stepwise increase and decrease of mean airway pressure, with continuous monitoring", "3.8.2. Good practice statement"]]],
    "dka": ["ispad", [
      ["u", "Start volume expansion immediately: 0.9% saline 10–20 mL/kg over 20–30 min; 20 mL/kg if perfusion is poor", "Evidence A"], ["u", "Replace the deficit over 24–48 h with maintenance, sodium content 0.45–0.9%", "Evidence A"], ["u", "Assumed deficit: 5% mild, 7% moderate, 10% severe", "Evidence B"],
      ["u", "Insulin only after initial fluid, more than 1 h after starting IV fluid", "Evidence B"], ["u", "No insulin bolus", "Evidence B"], ["u", "Insulin 0.1 units/kg/h; 0.05 in mild to moderate DKA and in young children", "Evidence B"], ["e", "Potassium 40 mmol/L in the infusate unless there is kidney failure", "Evidence E, expert consensus"],
      ["e", "Withhold insulin if K⁺ is below 3.5 mmol/L at presentation, or falls below 3.0 during treatment", "Evidence E, expert consensus"], ["u", "Add dextrose when glucose falls below 300 mg/dL (17 mmol/L)", "Evidence B"], ["u", "No routine bicarbonate", "Evidence A"], ["u", "Continue insulin until ketoacidosis resolves, whatever the glucose", "Evidence A"]]],
    "dka-cerebral-edema": ["ispad", [["u", "Mannitol 0.5–1 g/kg, or 3% saline 2.5–5 mL/kg, over 10–15 min. Repeat after about 30 min if no effect", "Evidence B"], ["u", "Treat as soon as cerebral injury is suspected", "Evidence C"], ["u", "If intubated, keep PaCO₂ near the value predicted for the acidosis", "Evidence B"]]],
    "euglycemic-dka-hhs": ["ispad", [["e", "HHS: initial isotonic bolus of 20 mL/kg or more, deficit 12–15% over 24–48 h", "Evidence E, expert consensus"], ["u", "HHS: start insulin when glucose falls by less than 3 mmol/L (50 mg/dL) per hour with fluid alone, at 0.025–0.05 units/kg/h", "Evidence C"], ["u", "DKA can be present with normal glucose", "Evidence B"]]],
    "analgesia": pain, "sedation-delirium": sed,
    "neuromuscular-blockade": ["pandem", [["c", "Train-of-four together with clinical assessment", "Conditional, low"], ["c", "Lowest effective dose", "Conditional, low"], ["c", "Adequate sedation and analgesia before and throughout blockade", "Conditional, low"], ["s", "Eyelid closure and eye lubrication", "Strong, moderate"]]],
    "withdrawal-weaning": ["pandem", [["s", "Assess withdrawal with WAT-1 or SOS", "Strong, moderate"], ["c", "Screen after 3–5 days when high opioid or benzodiazepine doses are used", "Conditional, moderate"], ["c", "Treat opioid withdrawal with opioid replacement", "Conditional, low"], ["c", "Use a standardized weaning protocol", "Conditional"]]],
    "delirium": ["pandem", [["s", "Screen with CAPD, or psCAM-ICU or pCAM-ICU", "Strong, high"], ["s", "Screen routinely from admission to discharge", "Strong, high"], ["c", "Sleep hygiene, family participation, early mobility", "Conditional, low"], ["s", "Minimize benzodiazepine-based sedation", "Strong, moderate"], ["c", "Haloperidol or an atypical antipsychotic for severe manifestations of refractory delirium", "Conditional, moderate"], ["s", "Baseline ECG, then electrolytes and QTc, on antipsychotics", "Strong, moderate"]]],
    "vent-weaning": ["ert", [["c", "Protocolized screening and an extubation readiness bundle with a spontaneous breathing trial", "1–3. Conditional, certainty not graded (CORE statement)"], ["c", "Standard risk: pressure support with CPAP, or CPAP alone, during the trial", "4. Conditional, very low"], ["c", "High risk of failure: CPAP without pressure support", "5. Conditional, very low"], ["c", "Trial of 30 min, or 60–120 min in higher risk", "6. Conditional, very low"], ["c", "Air leak test with a cuffed tube", "8. Conditional, very low"], ["c", "Dexamethasone at least 6 h before extubation at high risk of upper airway obstruction", "9. Conditional, very low"], ["c", "High risk: noninvasive support immediately after extubation", "10. Conditional, very low"], ["c", "Under 1 year: CPAP over high-flow cannula", "12. Conditional, low"]]],
    "severe-tbi": ["btf", [["u", "3% saline bolus for intracranial hypertension", "Level II"], ["u", "No routine prophylactic hypothermia to improve outcome", "Level II"], ["u", "Hypothermia as second-tier treatment for refractory intracranial hypertension", "Level III"], ["u", "Levetiracetam or fosphenytoin to prevent early seizures", "Level III"], ["u", "23.4% saline for refractory intracranial hypertension", "Level III"], ["n", "Mannitol: too few studied patients for a recommendation", "No recommendation"]]],
    "status-epilepticus": ["aes", [["u", "IV lorazepam or IV diazepam as initial treatment in children", "Level A"], ["u", "Without IV access: midazolam IM, intranasal or buccal, or rectal diazepam", "Level B"], ["u", "Fosphenytoin over phenytoin when both are available, for tolerability", "Level A"], ["n", "Third-line treatment in children: no data on efficacy", "No recommendation, Level C"]]],
    "picu-nutrition": ["aspen", [
      ["s", "Detailed nutrition assessment within 48 h of admission", "1A. Strong, very low"], ["c", "Indirect calorimetry to determine energy requirement", "2A. Conditional, low"], ["c", "Without calorimetry: Schofield or FAO/WHO/UNU equation, no stress factor. No Harris-Benedict, no recommended daily allowances", "2B. Conditional, very low"],
      ["c", "At least two-thirds of the energy goal by the end of the first week", "2C. Conditional, low"], ["s", "Protein of at least 1.5 g/kg/day", "3A. Strong, moderate"], ["c", "Provide protein early", "3B. Conditional, moderate"], ["s", "Enteral nutrition as the preferred route, also on vasoactive drugs", "4A. Strong, low"],
      ["c", "Start enteral nutrition within 24–48 h in eligible patients", "6B. Conditional, low"], ["c", "Gastric route first; postpyloric if not tolerated or at high risk of aspiration", "6A. Conditional, low"], ["s", "No parenteral nutrition in the first 24 h", "7A. Strong, moderate"], ["c", "Supplemental parenteral nutrition delayed to 1 week when well nourished and at low risk", "7B. Conditional, low"]]]
  };
  R.svt = ["GFRUP SVT in PICU 2026", "2026", "Breinig S, Amadieu R, Béranger A, et al. Clinical practice guidelines: management of non-post-operative supraventricular tachycardia in neonates and children hospitalized in a PICU. Ann Intensive Care. 2026;16:100160. DOI: 10.1016/j.aicoj.2026.100160. PMID: 42861350."];
  E.svt = ["svt", [["e", "Adenosine first when conversion is chosen. If it fails, rapid synchronized cardioversion", "R14. Expert opinion"], ["e", "Atrial flutter: synchronized cardioversion first", "R15. Expert opinion"], ["c", "Refractory or recurrent: IV procainamide. Amiodarone if it is not available. No calcium-channel blockers", "R17. Conditional (GRADE 2+)"], ["c", "Without tachycardia-induced cardiomyopathy: conversion to sinus rhythm rather than rate control", "R12. Conditional (GRADE 2+)"], ["e", "With tachycardia-induced cardiomyopathy: slow the rate first", "R13. Expert opinion"], ["s", "No IV amiodarone as a direct bolus or in less than 30 min", "R19. Strong (GRADE 1−)"], ["e", "Cardiogenic shock: inotropic support before rhythm treatment, no vasopressor, early contact with an ECMO center", "R6–R8. Expert opinion"], ["c", "Echocardiography in the initial evaluation", "R2. Conditional (GRADE 2+)"]]];
  R.kdt = ["Ketogenic diet in SRSE 2026", "2026", "Blackford R, Whiteley VJ, Hardy I, et al. Ketogenic diet therapy for children with super-refractory status epilepticus in intensive care: International clinical practice recommendations. Epilepsia Open. 2026;11(4):1354-1369. DOI: 10.1002/epi4.70284. PMID: 42132666."];
  E["super-refractory-se"] = ["kdt", [["e", "Start within 1 week of super-refractory status when IV antiseizure drugs cannot be weaned", "Literature and 79% survey agreement"], ["e", "Review all drugs and fluids for carbohydrate content before starting", "88% agreement"], ["e", "Blood glucose at least every 4–6 h during initiation", "89% agreement"], ["e", "Caution with propofol: increased risk of propofol infusion syndrome", "Literature review"]]];
  R.stroke = ["AHA/ASA stroke 2026", "2026", "Prabhakaran S, Gonzalez NR, Zachrison KS, et al. 2026 Guideline for the Early Management of Patients With Acute Ischemic Stroke. Stroke. 2026;57(8):e316-e436. DOI: 10.1161/STR.0000000000000513. PMID: 41582814. Pediatric recommendations read in published summaries, without their class."];
  E["peds-stroke"] = ["stroke", [["q", "IV alteplase may be considered within 4.5 h, from 28 days to 18 years, with a disabling deficit", "Class not read in the original text"], ["q", "Thrombectomy from 6 years for large-vessel occlusion within 6 h, or up to 24 h with salvageable tissue", "Class not read in the original text"], ["q", "Thrombectomy from 28 days to 6 years: a reasonable option with pediatric experience", "Class not read in the original text"], ["q", "MRI with MR angiography first; CT if MRI is not available in time", "Class not read in the original text"]]];
  E.ckrt = ["ssc", [sepsis[1].find(function (x) { return /^50/.test(x[2]); }), ["n", "Plasma exchange for thrombocytopenia-associated multiple organ failure", "51. No recommendation"]]];
  var NAME = { s: "Strong", c: "Conditional", n: "No recommendation", g: "Good practice", e: "Expert opinion", u: "Evidence level", q: "Not verified" };
  var MEAN = {
    s: "Applies to most patients in this situation.", c: "Different choices suit different patients. Individualize.", n: "Evidence is insufficient to recommend for or against. Individual decision of the treating physician.",
    g: "Benefit is judged evident without a formal evidence review.", e: "Opinion or practice of the guideline panel, not a graded recommendation.", u: "This guideline grades the evidence behind the statement. It does not grade the strength of the recommendation.", q: "Read in published summaries of the guideline. Confirm the class in the original text."
  };
  var CLS = { "1": "Strong (Class 1)", "2a": "Moderate (Class 2a)", "2b": "Weak (Class 2b)", "3, no benefit": "Moderate, no benefit (Class 3)" }, LOE = { "A": "High (Level A)", "B-R": "Moderate, randomized (Level B-R)", "B-NR": "Moderate, nonrandomized (Level B-NR)", "C-LD": "Limited data (Level C-LD)", "C-EO": "Expert opinion (Level C-EO)" };
  var EVD = { "Evidence A": "Level A, highest of the ISPAD scale", "Evidence B": "Level B", "Evidence C": "Level C", "Evidence E, expert consensus": "Level E, expert consensus", "Level A": "Level A, established", "Level B": "Level B, probable", "Level II": "Level II, moderate quality", "Level III": "Level III, low quality" };
  // Number, strength and certainty of one row, each in its own words.
  function read(x) {
    var t = x[2], m = t.match(/^((?:R?\d[\d.,–R ]*[A-C]?|R\d+(?:–R\d+)?))\. (?=[A-Z])/), no = m ? m[1].trim() : "", b = m ? t.slice(m[0].length) : t, q;
    if ((q = b.match(/^Class (1|2a|2b|3, no benefit), (.+)$/))) return { no: no, str: CLS[q[1]], cer: LOE[q[2]] };
    if (EVD[b]) return { no: no, str: x[0] === "e" ? "Expert consensus" : "Not graded by this guideline", cer: EVD[b] };
    q = b.match(/^(Strong|Conditional|No recommendation)(?: \(([^)]+)\))?(?:, (.+))?$/);
    if (q) return { no: no, str: q[1] + (q[2] ? " (" + q[2] + ")" : ""), cer: q[3] ? q[3].replace(/ certainty$/, "").replace(/^./, function (c) { return c.toUpperCase(); }) : x[0] === "n" ? "Insufficient" : q[2] === "GRADE 1−" ? "High overall level of proof" : q[2] ? "Moderate, low or very low" : "Not stated" };
    return { no: no, str: x[0] === "g" ? "Good practice statement, ungraded" : x[0] === "q" ? "Not read in the original text" : NAME[x[0]], cer: x[0] === "e" ? (/^Expert opinion$/.test(b) ? "None beyond expert opinion" : b) : x[0] === "q" ? "Not read in the original text" : "Not graded" };
  }

  /* ---------- Grades beside the step they belong to ----------
     chapter, field, start of the step, start of the statement. A step or a statement that is not found stops the load, so a tag cannot drift. */
  var TAGS = [], key = function (n) { return String.fromCharCode(97 + Math.floor(n / 26), 97 + n % 26); };
  function tag(id, where, step, says) {
    var e = E[id], row = e[1].find(function (x) { return x[1].replace(/\*/g, "").indexOf(says) === 0; }), c = PATHWAY_CONTENT[id], al = where === "algo" ? c.extra.find(function (x) { return x[0] === "algo"; })[2] : null, L = (al ? al.t : c[where]).split("\n"), hit = L.filter(function (l) { return l.indexOf(step) > -1; });
    if (!row || hit.length !== 1) throw new Error("evidence tag: " + id + " / " + step + " / " + says + " (" + hit.length + ")");
    var k = key(TAGS.length), t = L.map(function (l) { if (l !== hit[0]) return l; if (!al) return l.replace(/\s*$/, " {ev:" + k + "}"); var i = l.indexOf(step) + step.length; return l.slice(0, i) + " {ev:" + k + "}" + l.slice(i); }).join("\n");
    TAGS.push({ k: k, id: id, ref: R[e[0]], row: row }); if (al) al.t = t; else c[where] = t;
  }
  function tags(id, l) { l.forEach(function (x) { tag(id, x[0], x[1], x[2]); }); }
  return { refs: R, rows: E, names: NAME, mean: MEAN, read: read, tags: TAGS, addTags: tags, tag: function (k) { return TAGS.find(function (t) { return t.k === k; }); }, by: function (id) { var x = E[id]; return x ? { ref: R[x[0]], rows: x[1] } : null; } };
})();
