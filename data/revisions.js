"use strict";
var REVISIONS = [
 {"kind": "update", "ids": ["postop-airway", "postop-thoracic", "postop-abdominal", "postop-spine", "postop-liver", "postop-kidney"], "title": "Six post-operative chapters", "was": "One table row for each operation", "now": "ENT and airway, thoracic, abdominal and gastrointestinal, spinal, liver transplantation and kidney transplantation: handover, admission checklist, expected course, goals, analgesia, fluid, drains, complications, red flags, extubation and discharge criteria, graded references", "src": "Named under each chapter"},
 {"kind": "update", "ids": ["postop-general", "postop-neurosurgery", "tracheostomy-care"], "title": "One structure for every post-operative chapter", "was": "Different headings in each chapter", "now": "The same eleven headings in the same order", "src": "Existing sources of each chapter"},
 {"kind": "correction", "ids": ["septic-shock"], "title": "Second vasoactive option in septic shock", "was": "Vasopressin or milrinone as equal second agents", "now": "Vasopressin or further titration of the catecholamine: conditional recommendation. Milrinone or another inodilator: no recommendation, individual decision for persistent cardiac dysfunction", "src": "SSC Children 2026, statements 33 and 34"},
 {"kind": "correction", "ids": ["septic-shock", "undifferentiated-shock", "map-calc"], "title": "MAP percentiles", "was": "5th to 50th percentile written as a target", "now": "Reference values. The goal is individual, by perfusion. After cardiac arrest the 10th percentile remains a recommended limit", "src": "SSC Children 2026, statement 26; AHA/AAP PALS 2025"},
 {"kind": "correction", "ids": ["dka", "picu-nutrition", "severe-tbi", "status-epilepticus", "cardiac-arrest"], "title": "Strength and certainty separated", "was": "Evidence letters and levels were shown as strong or conditional recommendations", "now": "Strength, certainty, year and statement number are listed apart, with a link beside each graded step. Guidelines that grade evidence only are labeled so", "src": "Original texts of SSC 2026, PALS 2025, PALICC-2, ISPAD 2026, PANDEM 2022, SCCM/ASPEN 2017"},
 {"kind": "correction", "ids": ["renal-angina"], "title": "Fluid balance record", "was": "Urine above the total output was accepted, and a blank counted as 0", "now": "The balance is withheld until the record is consistent and complete. The baseline weight is confirmed before any percentage", "src": "Pediatric ADQI consensus 2024 for the formula; safety rule of the app"},
 {"kind": "update", "ids": ["epinephrine-bolus", "midazolam", "septic-shock"], "title": "Doses with volume, concentration and route", "was": "Many chapters listed the mass only", "now": "Mass, volume, strength and route together, from the strength on the drug page", "src": "Harriet Lane Handbook 2026 products and usual dilutions, marked as such"},
 {"kind": "update", "ids": ["septic-shock"], "title": "Patient confirmation every 60 minutes", "was": "The weight was used for 4 hours", "now": "After 60 minutes the app asks whether it is the same patient before the numbers are used again. A running arrest is not interrupted", "src": "Safety setting chosen by the owner"},
 {"kind": "correction", "ids": ["cardiac-arrest"], "title": "Arrest module follows the rhythm", "was": "A shock button was offered in PEA and asystole, and the weight could change during the event", "now": "Actions follow VF, pulseless VT, PEA or asystole. An entry that does not fit is recorded only after a warning. The weight is locked, and a running event is recovered after a refresh", "src": "AHA/AAP PALS 2025, full text"},
 {"kind": "correction", "ids": ["septic-shock", "undifferentiated-shock"], "title": "First vasoactive agent in septic shock", "was": "Epinephrine for cold shock and norepinephrine for warm shock, written as a rule", "now": "Evidence is insufficient to prefer either as the first agent. The choice by physiology is labeled as practice", "src": "SSC Children 2026, recommendation 31; AHA/AAP PALS 2025"},
 {"kind": "update", "ids": ["svt"], "title": "Refractory SVT", "was": "Amiodarone or procainamide after adenosine", "now": "Rapid synchronized cardioversion if adenosine fails; procainamide before amiodarone; amiodarone over at least 30 min", "src": "GFRUP guideline, Ann Intensive Care 2026"},
 {"kind": "update", "ids": ["peds-stroke"], "title": "Reperfusion in children", "was": "No routine thrombolysis; thrombectomy in selected children", "now": "Alteplase may be considered within 4.5 h from 28 days, and thrombectomy by age and time window, decided by the stroke team", "src": "AHA/ASA 2026, read in published summaries"},
 {"kind": "update", "ids": ["ckrt"], "title": "CKRT prescription", "was": "One effluent figure", "now": "Prescribed, total and estimated delivered dose are separate from patient fluid removal. Downtime, set volume, citrate solution and machine balance are entered. In sepsis, hemofiltration above 35 mL/kg/h is suggested", "src": "SSC Children 2026, recommendation 50; manufacturer data; KDIGO 2012"},
 {"kind": "correction", "ids": ["dka", "hfov", "ckrt"], "title": "No example laboratory values", "was": "Some calculators opened with example results", "now": "Patient measurements start empty, impossible values are refused, and starting values are marked until confirmed", "src": "Safety review, December 2026"},
 {"kind": "update", "ids": ["hypokalemia", "phosphate-disorders", "magnesium-disorders", "hypocalcemia", "neonatal-jaundice"], "title": "New prescriptions", "was": "Doses in text only", "now": "Electrolyte replacement, and exchange transfusion with red blood cells, plasma and cycles", "src": "Harriet Lane Handbook 2026"},
 {"kind": "update", "ids": ["anaphylaxis", "dka", "septic-shock", "status-asthmaticus"], "title": "Pitfalls and next steps moved", "was": "Listed under Sources", "now": "Pitfalls are highlighted under the algorithm in Act, with next steps and related pages at the end. Sources holds references only", "src": "Layout only, all chapters"},
 {"kind": "update", "ids": ["septic-shock", "burns", "hypertensive-emergency", "necrotizing-enterocolitis", "cart-crs-icans"], "title": "Long paragraphs became points", "was": "Paragraphs of four to six lines in older chapters; British abbreviations", "now": "A short heading with points under it in every chapter, and American terms throughout", "src": "Wording only. Doses unchanged"},
 {"kind": "correction", "ids": ["hypoglycemia", "status-epilepticus", "analgesia", "burns", "severe-pancreatitis", "surgical-abdomen", "sickle-cell"], "title": "Doses in the youngest", "was": "10% dextrose 5 mL/kg at every age; morphine 0.1 mg/kg without a reduction in five chapters", "now": "10% dextrose 2 mL/kg in the first 28 days and morphine 0.025–0.05 mg/kg under 6 months, applied wherever the age is entered", "src": "Harriet Lane Handbook 2026"},
 {"kind": "correction", "ids": ["rsi-airway"], "title": "Atropine before intubation", "was": "Minimum dose 0.1 mg", "now": "0.02 mg/kg with no minimum; the 0.1 mg minimum remains for bradycardia", "src": "AHA/AAP PALS 2025 (PMID 41122885)"},
 {"kind": "correction", "ids": ["hyperammonemia", "hyponatremia-siadh"], "title": "Thresholds made consistent", "was": "Ammonia thresholds for newborn and child exchanged between sections; 3% saline 2–3 mL/kg without a maximum", "now": "Treat above 150 µmol/L in a neonate and 100 in a child; one set of dialysis thresholds. 3% saline 3–5 mL/kg (max 150 mL)", "src": "PMID 32269302, 30982989; Harriet Lane 2026; Pediatric Nephrology 8th ed."},
 {"kind": "update", "ids": ["phoenix", "pews", "psofa", "pelod2"], "title": "Scores start empty", "was": "Items were pre-filled with 0", "now": "Only the age band is filled. One button scores unmeasured items as 0", "src": "Safety"},
 {"kind": "update", "ids": ["tma", "neonatal-seizures", "vent-weaning", "picu-nutrition", "myasthenic-crisis", "wide-complex", "hsct-complications", "pulmonary-hemorrhage", "endocarditis", "spinal-cord-injury", "sjs-ten-dress", "strangulation", "other-poisonings", "central-line", "lumbar-puncture", "chest-drain", "pocus", "organ-donor", "end-of-life"], "title": "Nineteen new chapters", "was": "Not covered", "now": "Each has an algorithm, doses with limits, and sources", "src": "Listed in each chapter"},
 {"kind": "update", "ids": ["severe-tbi", "severe-pancreatitis", "cart-crs-icans", "sickle-cell"], "title": "Older chapters expanded", "was": "Steps only", "now": "ICP tiers and perfusion pressure by age, pancreatitis severity and collections, CRS and ICANS grades, simple or exchange transfusion", "src": "PMID 30829890, 30830015, 28333771, 29280782, 12135026, 30592986; Fuhrman & Zimmerman 6th ed."},
 {"kind": "correction", "ids": ["analgesia", "sedation-delirium", "neuromuscular-blockade", "delirium", "super-refractory-se", "pards", "op-norwood", "op-glenn", "op-btt", "op-paivs", "op-lvoto", "postop-jet", "metabolic-alkalosis"], "title": "Start before adjust", "was": "Some steps increased or reduced an infusion or ventilator setting without asking whether it was running", "now": "Each algorithm first asks what is running: if none, start with the dose; if running, adjust. Analgesia also states 50% of the opioid dose under 3 months", "src": "PANDEM 2022 (PMID 35119438) and the sources of each chapter"},
 {"kind": "update", "ids": ["septic-shock", "status-epilepticus", "dka", "poisoned-child", "trauma-survey", "postop-general"], "title": "An algorithm on every chapter", "was": "42 of 166 chapters had an algorithm", "now": "All 166 chapters have one, directly after the treatment steps. Doses, maxima and thresholds are those of the same chapter, and doses are calculated for the patient when a weight is entered", "src": "The sources of each chapter; the sequence is a teaching layout"},
 {"kind": "correction", "ids": ["burns"], "title": "Burn dressing", "was": "Cover with cling radiograph", "now": "Cover with cling wrap (polyvinyl chloride) or a clean, dry dressing", "src": "Wording error introduced in 1.33.0"},
 {"kind": "correction", "ids": ["rsi-airway", "suxamethonium", "status-epilepticus", "bronchiolitis", "pulmonary-embolism", "hfov"], "title": "Terminology", "was": "Suxamethonium and succinylcholine both used; study remarks inside treatment steps", "now": "Succinylcholine throughout. Study remarks removed from the steps; references remain under Sources", "src": "Editorial"},
 {"kind": "update", "ids": ["analgesia", "sedation-delirium", "neuromuscular-blockade", "withdrawal-weaning", "delirium", "wean-plan", "sbs", "rass", "sos", "pcam", "nips"], "title": "Sedation chapter divided into five", "was": "One combined chapter: sedation, analgesia, withdrawal and delirium", "now": "Five chapters: analgesia, sedation, neuromuscular blockade, withdrawal and weaning, delirium. Each has its scores and algorithm. New tools: a printable weaning plan (IV to enteral, overlap, taper), SBS, RASS, SOS, pCAM-ICU with psCAM-ICU, and NIPS", "src": "PANDEM 2022 (PMID 35119438); PMID 27084344, 14617122, 10890677, 32461740, 26565631, 20959783"},
 {"kind": "correction", "ids": ["wat1"], "title": "WAT-1 item wording", "was": "Any tremor; one yawn or sneeze; “difficult to rouse” counted", "now": "Moderate or severe tremor; 2 or more yawns or sneezes; SBS +1 or above, or awake and distressed", "src": "Franck 2008 (PMID 18838937)"},
 {"kind": "correction", "ids": ["comfortb", "sedation-delirium"], "title": "COMFORT-B bands and daily interruption", "was": "11–22 called adequate in one place, above 17 undersedation in another; daily sedation interruption advised", "now": "10 or below oversedation, 23 or above undersedation, 11–22 nursing judgment. Daily interruption added to a protocol is not suggested", "src": "Ista 2005 (PMID 15636661); PANDEM 2022 (PMID 35119438)"},
 {"kind": "update", "ids": ["procedural-sedation", "sedation-plan", "umss", "aldrete"], "title": "New chapter: procedural sedation (conscious sedation)", "was": "Named in other chapters only", "now": "Patient selection, fasting, SOAPME, drug and dose by procedure, monitoring, laryngospasm, reversal and discharge, with an algorithm and capnogram drawings. New tools: a printable sedation plan, UMSS and modified Aldrete scores", "src": "AAP/AAPD 2019, reaffirmed 2025 (PMID 31138666); PMID 42552890, 41960732, 31792941"},
 {"kind": "correction", "ids": ["ketamine"], "title": "Ketamine for procedures", "was": "1.5 mg/kg IV; 4–5 mg/kg IM", "now": "1 mg/kg IV over 60 s, then 0.5 mg/kg; 4 mg/kg IM. The RSI dose is unchanged", "src": "Harriet Lane 2026; Fuhrman 6th ed."},
 {"kind": "update", "ids": [], "title": "Medical terminology across the app", "was": "Everyday wording in many chapters, tools, drug pages and figure labels", "now": "Standard medical terms throughout. No dose or limit changed", "src": "Wording only"},
 {"kind": "update", "ids": [], "title": "Arrest page: event buttons at the top", "was": "New event and Stop event at the bottom of the page", "now": "Directly under the total time, above the metronome", "src": "Layout only"},
 {"kind": "update", "ids": [], "title": "Arrest page rebuilt", "was": "A timer with a short event list", "now": "Metronome 100–120 a minute, timers for rhythm check, shock and epinephrine, drug doses for the weight, events that can be corrected, and a one-page printed record with blank name lines", "src": "PALS 2025. Nothing is sent or stored outside this device"},
 {"kind": "update", "ids": ["acute-liver-failure", "plasma-exchange", "kings-college"], "title": "Liver failure: coma grade, King’s College criteria, PLEX", "was": "Grades and criteria named only", "now": "Grade tables for child and infant, the criteria with a tool, when to ask for plasma exchange, and an algorithm", "src": "PMID 2490426, 22906509, 33633079, 38873972; ASFA 2023"},
 {"kind": "update", "ids": ["resp-failure", "fio2-device"], "title": "Oxygen: what each device gives", "was": "No FiO₂ by device", "now": "FiO₂ for each interface, the nasal cannula litre by litre for the weight, drawings, and a tool", "src": "RCH Melbourne 2025; PMID 11513761, 8776266, 8130865"},
 {"kind": "update", "ids": ["anaphylaxis"], "title": "New chapter: anaphylaxis and anaphylactic shock", "was": "One line in the drug limits", "now": "A full chapter with an algorithm, refractory shock, airway, arrest, and going home", "src": "RCUK 2026; WAO 2020 (PMID 33204386); AHA 2025 (PMID 41122889)"},
 {"kind": "update", "ids": ["mediastinal-mass", "cord-compression"], "title": "Mediastinal mass and cord compression: two chapters", "was": "One joint page", "now": "Each has its own algorithm, risk table, tissue steps, anesthesia and rescue plan, treatment choice and neuro chart", "src": "PMID 18547295, 34714957, 18970930, 31300063; Rogers’ and Fuhrman textbooks"},
 {"kind": "correction", "ids": ["mediastinal-mass"], "title": "Steroid before a biopsy", "was": "Dexamethasone 0.5–1 mg/kg, usual practice", "now": "Prednisolone 60 mg/m²/day for at most 5 days, only with oncology and after the easy samples", "src": "Anaesthesia 2008 (PMID 18547295)"},
 {"kind": "update", "ids": ["clabsi", "vap", "cauti", "ssi", "c-difficile"], "title": "New chapters: hospital-acquired infections", "was": "Not covered", "now": "Five chapters: treat, choose the drug, when to stop, take it out or keep it, the daily bundle, and what counts for reporting", "src": "SHEA 2022–2023 updates; IDSA 2009–2025; CDC NHSN January 2026"},
 {"kind": "update", "ids": ["thyroid-storm", "burch-wartofsky"], "title": "Thyroid storm rewritten", "was": "Text only", "now": "Algorithm, order of the drugs, what to expect in 72 hours, newborn of a mother with Graves, and the score as a tool", "src": "Rogers’ Textbook 5th ed.; PMID 34981748, 27746415"},
 {"kind": "update", "ids": ["hypothyroid-infant"], "title": "New chapter: hypothyroidism in the newborn and myxedema crisis", "was": "A dose table on the drug page", "now": "Reading the screen, first dose, crisis steps, NPO, and low thyroid tests in a critically ill child. The drug table now starts at birth", "src": "AAP 2023 (PMID 36827523); European consensus 2021 (PMID 33272083)"},
 {"kind": "correction", "ids": [], "title": "Action only: study results and outcome figures removed", "was": "Study sizes, survival and death rates, and trial tables in many chapters, drugs and tools", "now": "Removed from the pages, with six drawings that did not change a decision. References stay under Sources. No dose or limit changed", "src": "Layout and wording"},
 {"kind": "update", "ids": ["abdominal-compartment", "iap"], "title": "New chapter: abdominal compartment syndrome", "was": "One line in the burns, pancreatitis and dialysis pages", "now": "A full chapter with an algorithm, eight drawings and a bladder pressure tool. It uses the pediatric definition: above 10 mmHg with a new failing organ", "src": "WSACS 2013 (PMID 23673399); Open Med 2025 (PMID 40688036)"},
 {"kind": "update", "ids": ["dka", "ckrt", "plex", "pd-fill"], "title": "Prescriptions: easy to find, and printed on one page", "was": "Spread over the tool groups, with no print button", "now": "Twenty prescription tools sit together at the top of Tools and at the top of their chapters. Each prints on one page with the values entered, the orders, and lines for the name, prescriber and second check. DKA and plasma exchange now give an order table; DKA writes no order when the gas does not fit DKA", "src": "Layout only: the doses and formulas did not change"},
 {"kind": "update", "ids": ["aki-crrt", "renal-angina"], "title": "AKI: newborn staging and the renal angina index", "was": "One staging table for all ages", "now": "Separate newborn stages (stage 3 from 221 µmol/L, urine measured over 24 h), and a new tool that shows who is likely to have severe AKI on day 3", "src": "Pediatrics 2015 (PMID 26169430); Kidney Int 2014 (PMID 24048379); Lancet Child Adolesc Health 2018 (PMID 30035208)"},
 {"kind": "update", "ids": ["ckrt"], "title": "CKRT: when to stop, and fluid balance", "was": "Try stopping at urine 0.5–1 mL/kg/h", "now": "Above 0.5 mL/kg/h over the last 6 h. A slightly negative balance in the first days went with a better outcome", "src": "Pediatr Nephrol 2023 (PMID 36315275); Crit Care Med 2025 (PMID 40099924)"},
 {"kind": "update", "ids": ["peritoneal-dialysis"], "title": "Peritoneal dialysis chapter revised", "was": "Text and tables, no drawings", "now": "Twelve drawings: set-up, cycle, glucose, solutes, sodium, entry site, and six bedside problems. Survival against hemodialysis, and newer cardiac surgery studies. New sections: is it removing enough, pressure in the abdomen, after cardiac surgery, newborn and preterm, drugs and feeding", "src": "Crossover trial 2023 (PMID 36929384); JAMA Pediatr 2017 (PMID 28241247); WSACS 2013 (PMID 23673399)"},
 {"kind": "update", "ids": ["pd-fill", "pd-abx"], "title": "Peritoneal dialysis tools", "was": "Prescription only", "now": "The prescription draws the first cycles, checks the drains of a running PD, says when the goal is more than PD can give, and estimates clearance. New tool: milligrams of antibiotic for the PD bag", "src": "ISPD 2020 (PMID 33523772); J Am Soc Nephrol 1996 (PMID 8959629); ISPD 2012 (PMID 22851742)"},
 {"kind": "update", "ids": ["ckrt"], "title": "CKRT: replacement before the filter, after it, or both", "was": "The calculator allowed one place only, and left out the volume of citrate and calcium", "now": "Choose both and set the share of each, or type your own mL/h and have them checked. The answer lists the rates for the machine, draws the circuit, and compares all before, yours and all after", "src": "Crit Care 2016 (PMID 27719682); Blood Purif 2005 (PMID 15711037)"},
 {"kind": "update", "ids": ["ckrt"], "title": "CKRT chapter revised", "was": "Seven sections; citrate inside the settings table", "now": "New sections: before, after or both; dose and fluid removal; anticoagulation; which bag; small child and connection; special cases; drugs and feeding. Eight new drawings", "src": "WE-ROCK registry 2024–2026, Cochrane 2021, pediatric series"},
 {"kind": "correction", "ids": ["ckrt", "hyperammonemia"], "title": "Two CKRT targets", "was": "Circuit ionized calcium 0.25–0.4 mmol/L; ammonia above 400–500 µmol/L, or 250 with encephalopathy", "now": "Circuit ionized calcium 0.3–0.4. Ammonia: above 150 µmol/L with coma, above 400 in spite of drugs, or above 300 and rising fast", "src": "Pediatr Nephrol 2026 (PMID 42418001); Nat Rev Nephrol 2020 (PMID 32269302)"},
 {"kind": "update", "ids": ["plasma-exchange", "plex", "plex-course"], "title": "New chapter: plasma exchange (PLEX)", "was": "Named in other chapters only", "now": "Which disease and how many sessions, centrifuge or membrane, albumin or plasma, citrate and calcium, drug timing, 11 drawings of the circuit and its problems, and two calculators", "src": "ASFA 2023, ELSO Red Book 2022, SSC children 2026, pediatric series"},
 {"kind": "update", "ids": ["status-epilepticus"], "title": "Valproate in status epilepticus", "was": "40 mg/kg IV (max 3000 mg) in the treatment table", "now": "20–40 mg/kg IV (max 3000 mg), the same in the table, the figure, the limits and the drug page", "src": "Harriet Lane Handbook 2026"},
 {"kind": "update", "ids": ["status-epilepticus", "super-refractory-se"], "title": "Status epilepticus clock: SRSE added", "was": "Stopped at the refractory stage", "now": "Adds the super-refractory stage from 24 h, with the steps of its chapter.", "src": "NORSE/FIRES consensus 2022. No dose changed"},
 {"kind": "update", "ids": ["cardiac-arrest", "undifferentiated-shock", "svt", "hyperkalemia", "rsi-airway"], "title": "All other drawings redrawn in one style", "was": "Older drawings with their own colors, and simple rhythm strips", "now": "21 figures redrawn with the shared colors: rhythm strips, capnography, arterial traces for each type of shock, atrial wire recording in JET, VV and VA blood paths, anatomy. The two JET figures are now one. QTc and bilirubin charts use the same colors", "src": "No dose or limit changed. Simulated traces; not patient recordings"},
 {"kind": "update", "ids": ["arterial-line", "ecg"], "title": "Arterial line and ECG cards redrawn", "was": "Dark arterial panels and smooth, symmetrical ECG waves", "now": "Radial shape with a steep upstroke, systolic decline, sharp dicrotic notch and diastolic run-off, each part named on the normal card; ECG with asymmetric T, notched wide beats, baseline drift and breathing. Measured numbers under each trace. Same look as the ventilator, ECMO, CKRT and HFOV", "src": "Simulated from the intervals and pressures shown; not patient recordings"},
 {"kind": "update", "ids": ["vent-trouble", "vent-cmv"], "title": "Ventilator curves and loops redrawn", "was": "Dark panels with the normal breath to the left of the sick one", "now": "Strips like the bedside screen: the normal breath first, then the child’s own, with the measured numbers below. Loops have their natural shape. Peak and volume numbers follow the new model", "src": "Simulated lung with flow-dependent resistance, tissue relaxation, circuit, PEEP valve and heartbeat; not patient recordings"},
 {"kind": "update", "ids": ["hfov"], "title": "HFOV cards redrawn", "was": "Dark panels with before and after side by side", "now": "Same look as the ECMO and CKRT alarms: before and now on one axis, a clean circuit, the numbers that changed, and a real chest radiograph with the ribs counted", "src": "3100B Operator’s Manual, ch. 3; the author’s HFOV guide"},
 {"kind": "update", "ids": ["ecmo-vv", "ecmo-va", "ckrt", "ecmo-press", "ckrt-press"], "title": "ECMO and CKRT alarms", "was": "One troubleshooting table on each page and a simple circuit sketch", "now": "25 alarms, each with the place on the circuit and the pressure line before and now, first-minute steps, pressure pattern tables, when to clamp, four causes of a flat trace, leg checks, TMP and filter drop, filtration fraction, and two pressure tools", "src": "ELSO circuit guideline 2022 (PMID 35089258); PMID 30247216, 31517695, 18203074, 36877009, 30985609, 28093811; the author’s guides to ECMO and CKRT alarms"},
 {"kind": "correction", "ids": ["ecmo-vv", "ecmo-va"], "title": "Pump stop and oxygenator limit", "was": "Clamp the return line at every pump stop, on VV and VA alike; oxygenator failing at PaO₂ below 200", "now": "Clamp is required on VA, not on VV; act when PaO₂ after the oxygenator is below 300 on 100% oxygen", "src": "ELSO circuit guideline 2022 (PMID 35089258)"},
 {"kind": "correction", "ids": ["ckrt"], "title": "Blood leak alarm", "was": "Taken as a torn membrane every time", "now": "Send a red blood cell count first: myoglobin, free hemoglobin, bilirubin or hydroxocobalamin can color the effluent", "src": "Clin Kidney J 2017 (PMID 28616214)"},
 {"kind": "correction", "ids": ["hfov"], "title": "HFOV circuit, wiggle and chest radiograph redrawn", "was": "Simple sketches; bias flow was drawn at the far end of the circuit from the piston", "now": "Detailed circuit in the true order: piston, bias flow, child, valve. Chest radiographs with each posterior rib numbered", "src": "3100B Operator’s Manual, ch. 3; the author’s HFOV guide"},
 {"kind": "update", "ids": ["hfov"], "title": "HFOV graphs", "was": "One drawing of the pressure swing", "now": "18 graphs: how it works, amplitude, Hz, inspiratory time, cuff leak, blocked tube, mean pressure, staircase, BP, wiggle, radiograph, pneumothorax and going back", "src": "Fuhrman and Zimmerman, 6th ed., ch. 54; Ann Intensive Care 2019 (PMID 30659380); the author’s HFOV guide"},
 {"kind": "correction", "ids": ["ecmo-vv", "ecmo-va", "ckrt", "postop-pacing", "status-epilepticus", "meningitis", "vent-trouble", "hfov"], "title": "Tables cut off on phones", "was": "On 24 pages the last column, often what to do, was off the edge of the screen", "now": "Each row is a card on a phone, with every column in view", "src": "Page check"},
 {"kind": "correction", "ids": ["ecg"], "title": "Numbers over the text on ECG cards", "was": "On cards without numbered signs, red numbers sat on the first letters", "now": "Fixed, and every page checked for text under or over other text at phone and desktop width", "src": "Page check"},
 {"kind": "update", "ids": ["ecg"], "title": "ECG chapter", "was": "A few strips on separate pages", "now": "Seven steps, limits for the age and sex of the child, 37 drawn patterns with numbered signs and what to do, and a table to name the rhythm", "src": "Eur Heart J 2001 (PMID 11286528); PALS 2025; ACC/AHA AF guideline 2023; the author’s ECG atlas"},
 {"kind": "update", "ids": ["arterial-line"], "title": "Arterial line waveforms", "was": "Not covered", "now": "19 traces: is the line true, breathing, vessels and pump, valves, rhythm and CPR; a bedside check of the line", "src": "Fuhrman and Zimmerman, 6th ed.; Circulation 2018 (PMID 29279413); the author’s arterial line atlas"},
 {"kind": "update", "ids": ["vent-cmv"], "title": "Ventilator settings: choose PC or PRVC", "was": "Volume-based settings only", "now": "Pick the mode first; then the disease, and only its settings show. SIMV pressure support by age", "src": "Fuhrman and Zimmerman, 6th ed., ch. 54; PC start is usual practice"},
 {"kind": "correction", "ids": ["vent-trouble", "vent-cmv"], "title": "Ventilator curves and loops redrawn", "was": "Each loop had its own scale, so a poorly compliant lungs did not look flatter; axes had no numbers; the leak loop curled back up and the obstruction loop started in the wrong place", "now": "39 curves and loops with numbered axes, normal beside abnormal, and what to do", "src": "Equation of motion, one-compartment lung model; the author’s ventilator graphics atlas"},
 {"kind": "update", "ids": ["fluids"], "title": "Maintenance fluid tool", "was": "Maintenance rate only", "now": "Adds maintenance + deficit over 24 or 48 h, 1.5 × and 2 × rates, and insensible water loss in mL/h; maintenance held at 120 mL/h", "src": "Harriet Lane 2026, ch. 11; Rogers Textbook, 5th ed."},
 {"kind": "correction", "ids": ["chylothorax"], "title": "Chylothorax: diet length, add-on drugs, feeds", "was": "2 weeks of diet for all; triglyceride cut-off 100 in one place and 110 in another", "now": "2–6 weeks by anatomy, as the 2-week study left out Fontan patients; cut-off 110 mg/dL; add-on treatment and nutrition tables", "src": "Johns Hopkins All Children's pathway, June 2025; Ann Thorac Surg 2024 (PMID 37308065)"},
 {"kind": "update", "ids": ["postop-lcos", "postop-jet", "postop-pacing", "postop-bleeding", "postop-arrest", "op-btt", "op-norwood", "op-glenn", "op-fontan", "op-switch", "op-coarctation", "op-tof", "op-tapvr"], "title": "Algorithms for cardiac surgery", "was": "Steps and tables only", "now": "A bedside flowchart on each page, what each defect is, pictures, single-ventricle stages side by side and nerve injuries", "src": "Manual of Pediatric Cardiac Care, 2nd ed. 2024; Critical Heart Disease in Infants and Children, 3rd ed. 2019"},
 {"kind": "update", "ids": ["chylothorax"], "title": "Chylothorax by drain volume", "was": "Step up when output stays high; diet 6 weeks", "now": "Step up above 20 mL/kg/day, or above 10 after 4–5 days on the diet; refractory after 7 days NPO; diet 2 weeks", "src": "Chylothorax Work Group algorithm 2.0, 2024; Winder, Ann Thorac Surg 2023"},
 {"kind": "update", "ids": ["qtc"], "title": "Corrected QT", "was": "Three tools that asked for milliseconds and heart rate", "now": "One tool: count the small boxes for QT and RR on a drawn ECG strip, and get Bazett, Fridericia, Framingham and Hodges", "src": "J Pediatr 2015 (PMID 25648293); BMC Pediatr 2020 (PMID 33317470); AHA/ACCF 2009 and 2010"},
 {"kind": "update", "ids": ["hlh2004", "hlh-mas"], "title": "HLH criteria", "was": "Five of eight, with low NK activity", "now": "Five of seven; NK activity removed, fever 38.5 °C and spleen 2 cm defined", "src": "Blood 2024 (PMID 39046779)"},
 {"kind": "update", "ids": ["isth-dic", "dic"], "title": "ISTH DIC score", "was": "D-dimer rise left as moderate or strong", "now": "Above 3 times the upper limit is 2 points, above 7 times is 3", "src": "J Thromb Haemost 2025 (PMID 40216223), table read in Diagnostics 2026 (PMID 43174541)"},
 {"kind": "update", "ids": ["pulmonary-embolism", "alteplase"], "title": "Thrombolysis and risk groups in PE", "was": "No alteplase dose; shock with a normal BP was not named", "now": "0.5 mg/kg over 2 min in arrest; 0.5 mg/kg/h for 6 h in high-risk PE; heparin halved; normal BP with shock counts as high risk", "src": "Ross, Chest 2022 (DOI 10.1016/j.chest.2021.09.019)"},
 {"kind": "correction", "ids": ["ph-crisis", "sildenafil"], "title": "Sildenafil ceiling in infants", "was": "Up to 1–2 mg/kg a dose, up to 3 in newborns", "now": "Not above 1 mg/kg a dose; IV infusion and prostacyclin starting doses added", "src": "EPPVDN 2026, full text (PMID 43018529)"},
 {"kind": "update", "ids": ["peds-stroke"], "title": "Stroke: aspirin, sickle cell, bleeding, venous clot", "was": "Aspirin from 1 mg/kg; exchange transfusion first for all sickle cell strokes", "now": "Aspirin 3–5 mg/kg; hemoglobin below 100 g/L gets a simple transfusion immediately, then exchange; glucose goal, craniectomy timing and venous sinus clot added", "src": "AHA/ASA 2019, full text (DOI 10.1161/STR.0000000000000183)"},
 {"kind": "correction", "ids": ["transfusion"], "title": "Red cell limits in special groups", "was": "80–100 g/L for heart disease, severe hypoxemia, shock and bleeding", "now": "A limit for each group; no number is agreed for severe hypoxemia, unstable shock or active bleeding", "src": "TAXI 2018, full text (PMID 30180125)"},
 {"kind": "update", "ids": ["status-dystonicus"], "title": "Sedation steps in status dystonicus", "was": "No doses", "now": "Clonidine, chloral hydrate, midazolam and propofol doses, clearer severity grades, no succinylcholine", "src": "Allen 2014, full text (DOI 10.1111/dmcn.12339)"},
 {"kind": "update", "ids": ["rox", "bronchiolitis", "resp-failure"], "title": "ROX index", "was": "Adult limits only", "now": "Limits from pediatric studies by age and time, with ROX-HR and a clear warning on accuracy", "src": "Six pediatric studies, listed in the tool"},
 {"kind": "update", "ids": ["egfr-u25", "aki-crrt"], "title": "CKiD U25 eGFR", "was": "Bedside CKiD only", "now": "New tool for ages 1–25, with creatinine, cystatin C or both", "src": "Kidney Int 2021 (PMID 33301749)"},
 {"kind": "update", "ids": ["dka", "insulin"], "title": "Potassium limit for holding insulin in DKA", "was": "Below 3.0 mmol/L", "now": "Below 3.5 at arrival, below 3.0 during treatment; potassium up to 0.5 mmol/kg/h, max 40 mmol/h", "src": "ISPAD 2026, full text (PMID 43131056)"},
 {"kind": "update", "ids": ["dka", "dka-cerebral-edema"], "title": "Corrected sodium in DKA", "was": "Should rise; a fall was called a warning of cerebral edema", "now": "Should stay normal or fall slowly; a large prospective study found no link with brain injury", "src": "ISPAD 2026, full text (PMID 43131056)"},
 {"kind": "update", "ids": ["dka-cerebral-edema"], "title": "Fluids during cerebral edema", "was": "Cut the rate by one third", "now": "Keep a normal blood pressure, without excess fluid", "src": "ISPAD 2026, full text (PMID 43131056)"},
 {"kind": "update", "ids": ["dka", "insulin"], "title": "DKA insulin, dextrose and SC change", "was": "Drug page started at 0.05 units/kg/h; dextrose at 14–17 mmol/L; basal insulin 1–2 h before stopping", "now": "0.1 usual, 0.05 if mild to moderate or under 5 years; dextrose at 17; basal at least 4 h before stopping. Mild DKA without a drip added", "src": "ISPAD 2026, full text (PMID 43131056)"},
 {"kind": "update", "ids": ["euglycemic-dka-hhs"], "title": "HHS and hyperosmolar DKA", "was": "Boluses of 10 mL/kg; HHS flag at pH above 7.25", "now": "20 mL/kg over 20–30 min, urine replaced, targets per hour, flag at pH above 7.30; hyperosmolar DKA has its own column", "src": "ISPAD 2026, full text (PMID 43131056)"},
 {"kind": "update", "ids": ["pulmonary-embolism"], "title": "Length and drug after PE", "was": "3 months for a provoked PE", "now": "Adds 6–12 months for unprovoked PE, and that a DOAC is suggested once stable", "src": "ASH/ISTH 2024 (PMID 40423983)"},
 {"kind": "update", "ids": ["postop-general", "postop-neurosurgery", "tracheostomy-care"], "title": "Post-operative Care section", "was": "Only cardiac surgery was covered", "now": "Three chapters: general surgery, neurosurgery with drains and sodium disorders, and tracheostomy with the surgical approaches and the emergency steps", "src": "Named under each page; points without a published source are labeled usual practice"},
 {"kind": "update", "ids": ["rsi-airway"], "title": "Paralytic agents", "was": "Rocuronium and suxamethonium only", "now": "Adds vecuronium, cisatracurium and atracurium, onset and duration, which one to choose, and reversal", "src": "Harriet Lane Handbook 2026, Table 1.2; FDA labels"},
 {"kind": "correction", "ids": ["rsi-airway"], "title": "Suxamethonium age limit", "was": "2 mg/kg under 1 year, then 1 mg/kg", "now": "2 mg/kg under 2 years, then 1 mg/kg, the same as the drug page", "src": "Harriet Lane Handbook 2026, Table 1.2"},
 {"kind": "update", "ids": ["neonatal-jaundice", "bind-m"], "title": "Newborn jaundice", "was": "Not covered", "now": "A chapter, an hour-by-hour bilirubin chart with next steps, and the BIND-M score", "src": "AAP 2022 (PMID 35927462), hourly lines compared with PediTools; Am Fam Physician 2023; J Perinatol 2012 for birth before 35 weeks"},
 {"kind": "update", "ids": ["peritoneal-dialysis"], "title": "Peritoneal dialysis", "was": "Five lines inside the kidney injury page", "now": "A chapter: when, catheter sizes, how to start, a first-day card, changes, troubleshooting, peritonitis and stopping", "src": "ISPD 2020 pediatric AKI guideline (PMID 33523772); Pediatric Nephrology, 8th ed."},
 {"kind": "update", "ids": ["pneumonia-empyema"], "title": "Fibrinolytics and pleural fluid", "was": "Alteplase dose left to the local protocol; no fluid values", "now": "Alteplase and urokinase regimens, normal values, Light's criteria, how to read the result, and a calculator", "src": "IDSA/PIDS 2011 Table 9; JAMA Pediatr 2020; Harriet Lane Handbook 2026"},
 {"kind": "correction", "ids": ["pards-sev", "pards"], "title": "PARDS tool, non-invasive support", "was": "S/F 264 or less, called possible PARDS on a full face mask; high flow not classified", "now": "S/F 250 or less. Full face mask meets the PARDS criterion; nasal CPAP or high flow means possible PARDS", "src": "PALICC-2, 2023; cut-offs read as reproduced in open-access papers"},
 {"kind": "correction", "ids": ["hyponatremia-siadh"], "title": "Urate in salt wasting and SIADH", "was": "Low urate after correction pointed to SIADH", "now": "Low urate that persists after correction points to salt wasting; in SIADH it returns to normal", "src": "Maesaka, Nephron 1999 (abstract)"},
 {"kind": "update", "ids": ["postop-approach", "op-norwood", "op-tof"], "title": "Post Cardiac Surgery section", "was": "Two pages inside Cardiovascular", "now": "A section of its own: arrival, bleeding, pacing, arrest and 20 operations", "src": "Critical Heart Disease in Infants and Children, 3rd ed.; targets that are common practice are labeled so"},
 {"kind": "update", "ids": ["ecmo-vv", "ecmo-va"], "title": "ECMO split into VV and VA", "was": "One page for referral only", "now": "Two chapters with settings, targets and troubleshooting", "src": "ELSO Red Book; J Thorac Dis 2019;11(Suppl 14):S1698-S1707"},
 {"kind": "update", "ids": ["vent-cmv", "vent-trouble", "hfov"], "title": "Ventilation chapters", "was": "Settings were spread over disease pages", "now": "Starting settings by disease, troubleshooting and HFOV", "src": "PALICC-2 2023; HFOV frequency by weight is general teaching"},
 {"kind": "update", "ids": ["ckrt", "aki-crrt"], "title": "Kidney injury and CKRT", "was": "One combined page", "now": "Separate chapters, with a CKRT calculator and a guide to choose the mode", "src": "KDIGO 2012; Pediatric Critical Care Medicine, Springer"},
 {"kind": "update", "ids": ["brain-death-pathway"], "title": "Brain death examination", "was": "Summary of intervals", "now": "Every test in the order of the Saudi protocol, with drawings", "src": "SCOT Directory, Appendix B, pages 167–180"},
 {"kind": "update", "ids": ["super-refractory-se", "status-epilepticus"], "title": "Super-refractory status epilepticus", "was": "One line", "now": "A chapter with infusion doses, targets and weaning", "src": "Harriet Lane Handbook 2026"},
 {"kind": "update", "ids": ["meningitis"], "title": "CSF values", "was": "No normal values", "now": "Normal ranges by age, patterns, and a calculator", "src": "Harriet Lane Handbook 2026"},
 {"kind": "update", "ids": ["preterm-picu"], "title": "Preterm and newborn", "was": "Weight and age only", "now": "Weeks at birth can be entered; a newborn page and dose tool were added", "src": "European RDS guideline 2025 update (PMID 41802129); Harriet Lane Handbook 2026"},
 {"kind": "correction", "ids": ["leukostasis"], "title": "Hydroxyurea in leukostasis", "was": "20–30 mg/kg once daily", "now": "50–60 mg/kg/day in 2–3 doses, set by oncology", "src": "J Clin Med 2024 (PMC11728391), adult AML data; ERN PaedCan AML document"},
 {"kind": "update", "ids": ["transfusion", "dic", "trauma-survey"], "title": "Blood product volumes and maximums", "was": "Plasma 10–15, platelets 10–15 mL/kg, no source for the limits", "now": "Plasma 15–20 mL/kg; platelets 10–20 mL/kg or 1 pack from 15 kg; cryoprecipitate up to 2 pools; red blood cells 1 unit at a time if not bleeding", "src": "BSH guideline 2016 (PMID 27861734); TAXI 2018 and TAXI-CAB 2022 for when to give"},
 {"kind": "update", "ids": ["severe-tbi", "dka"], "title": "Maximums for 3% saline and mannitol", "was": "250 mL and 100 g, marked as usual practice", "now": "Same limits, now sourced; some hospitals stop mannitol at 50 g", "src": "TREKK pediatric DKA algorithm 2023"},
 {"kind": "update", "ids": ["rsi-airway"], "title": "Push-dose epinephrine", "was": "1 mcg/kg, max 10 mcg, no source", "now": "Same dose, now sourced; the evidence is expert practice, not trials", "src": "Resuscitation Plus 2022 (PMID 35072126)"},
 {
  "kind": "correction",
  "ids": [
   "pertussis"
  ],
  "title": "Azithromycin course under 6 months",
  "was": "10 mg/kg on day 1 then 5 mg/kg for every age",
  "now": "Under 6 months: 10 mg/kg daily for all 5 days. From 6 months: 10 mg/kg (max 500 mg), then 5 mg/kg (max 250 mg)",
  "src": "Harriet Lane Handbook, 24th ed. (2026); Red Book 2024"
 },
 {
  "kind": "correction",
  "ids": [
   "hyperammonemia"
  ],
  "title": "Ammonia scavenger limits",
  "was": "250 mg/kg of each, max 12 g; arginine 200 mg/kg for all",
  "now": "250 mg/kg up to 20 kg and 5.5 g/m² of each above 20 kg; arginine 600 mg/kg in citrullinemia or argininosuccinic aciduria",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "correction",
  "ids": [
   "meningitis",
   "vp-shunt-emergencies"
  ],
  "title": "Vancomycin in meningitis",
  "was": "Missing from meningitis; 15 mg/kg, max 1 g in shunt infection",
  "now": "20 mg/kg every 6 h, then by level",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "correction",
  "ids": [
   "serotonin-nms"
  ],
  "title": "Cyproheptadine maximum",
  "was": "Loading dose up to 12 mg",
  "now": "0.25 mg/kg/day; max 12 mg/day at 2–6 years, 16 mg/day at 7–14 years",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "correction",
  "ids": [
   "hypertensive-emergency",
   "pres"
  ],
  "title": "Labetalol infusion start",
  "was": "0.25–3 mg/kg/h",
  "now": "0.4–1 mg/kg/h, max 3 mg/kg/h",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "update",
  "ids": [
   "hyperkalemia",
   "tumor-lysis",
   "malignant-hyperthermia",
   "insulin"
  ],
  "title": "Insulin maximum in hyperkalemia",
  "was": "10 units, or no maximum",
  "now": "0.1 units/kg, max 5 units, with dextrose 0.5 g/kg",
  "src": "Harriet Lane Handbook, 24th ed. (2026), Table 1.1"
 },
 {
  "kind": "update",
  "ids": [
   "tumor-lysis",
   "malignant-hyperthermia"
  ],
  "title": "Calcium gluconate made the same everywhere",
  "was": "0.5 mL/kg, max 20 mL",
  "now": "60 mg/kg (0.6 mL/kg of 10%), max 3 g",
  "src": "Harriet Lane Handbook, 24th ed. (2026), Table 1.1"
 },
 {
  "kind": "update",
  "ids": [
   "pulmonary-embolism"
  ],
  "title": "Heparin and enoxaparin by age",
  "was": "Heparin load max 5000 units; enoxaparin 1.5 mg/kg under 2 months, 1 mg/kg above",
  "now": "Heparin load max 8000 units; enoxaparin 1.7, 1.3 and 1 mg/kg by age, then by anti-Xa",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "update",
  "ids": [
   "svt",
   "adenosine"
  ],
  "title": "Third adenosine dose added",
  "was": "Two doses only",
  "now": "0.3 mg/kg, max 12 mg, if still in SVT",
  "src": "Harriet Lane Handbook, 24th ed. (2026), Table 1.1"
 },
 {
  "kind": "update",
  "ids": [
   "postop-jet",
   "svt",
   "amiodarone"
  ],
  "title": "Amiodarone infusion range added",
  "was": "Per local protocol",
  "now": "5–15 mcg/kg/min; total max 15 mg/kg/day or 2.2 g/day",
  "src": "Harriet Lane Handbook, 24th ed. (2026), Table 1.1"
 },
 {
  "kind": "update",
  "ids": [
   "status-asthmaticus"
  ],
  "title": "Asthma doses and steroid limits",
  "was": "Prednisolone max 40 mg; no continuous nebulizer dose",
  "now": "Prednisolone max 60 mg; methylprednisolone 2 mg/kg load, max 80 mg; continuous salbutamol 0.5 mg/kg/h, max 30 mg/h",
  "src": "Harriet Lane Handbook, 24th ed. (2026), asthma table"
 },
 {
  "kind": "update",
  "ids": [
   "thyroid-storm"
  ],
  "title": "Methimazole in storm",
  "was": "0.5–1 mg/kg/day, max 40 mg/day",
  "now": "0.4–0.7 mg/kg (max 30 mg) every 6–8 h in storm",
  "src": "Rogers’ Handbook of Pediatric Intensive Care, 6th ed."
 },
 {
  "kind": "update",
  "ids": [
   "febrile-neutropenia",
   "toxic-shock",
   "bacterial-tracheitis",
   "vancomycin"
  ],
  "title": "Vancomycin and piperacillin-tazobactam limits",
  "was": "Vancomycin max 1 g; piperacillin 80 mg/kg for all",
  "now": "Vancomycin max 2.5 g per dose, by level; piperacillin 100 mg/kg every 6 h above 9 months, max 4 g",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "update",
  "ids": [
   "pneumonia-empyema"
  ],
  "title": "Clindamycin made the same everywhere",
  "was": "10 mg/kg, max 600 mg",
  "now": "13 mg/kg every 8 h, max 900 mg",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "update",
  "ids": [
   "status-epilepticus",
   "encephalopathy-coma",
   "heat-stroke",
   "acute-liver-failure",
   "poisoned-child",
   "transport",
   "dengue-malaria",
   "dextrose"
  ],
  "title": "Dextrose bolus made the same everywhere",
  "was": "2–5 mL/kg, several pages without a maximum",
  "now": "10% dextrose 5 mL/kg (0.5 g/kg), max 250 mL",
  "src": "Harriet Lane Handbook, 24th ed. (2026), Table 1.1"
 },
 {
  "kind": "update",
  "ids": [
   "duct-dependent"
  ],
  "title": "Alprostadil starting dose by duct state",
  "was": "0.01–0.05 mcg/kg/min for all",
  "now": "0.05–0.1 mcg/kg/min when closing or closed; 0.01–0.05 when open",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "update",
  "ids": [
   "meningitis"
  ],
  "title": "Acyclovir by age",
  "was": "10 mg/kg for all",
  "now": "20 mg/kg under 3 months, 10–15 mg/kg to 12 years, 10 mg/kg above",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "update",
  "ids": [
   "encephalopathy-coma",
   "poisoned-child"
  ],
  "title": "Titrated naloxone dose",
  "was": "10 mcg/kg",
  "now": "1–5 mcg/kg, max 100 mcg; full dose 0.1 mg/kg, max 2 mg, for apnea or arrest",
  "src": "Harriet Lane Handbook, 24th ed. (2026), Table 1.1"
 },
 {
  "kind": "correction",
  "ids": [
   "peds-stroke"
  ],
  "title": "Facial palsy sign was reversed",
  "was": "Forehead involved in stroke and spared in Bell palsy",
  "now": "Forehead spared in stroke (UMN); weak in Bell palsy (LMN)",
  "src": "Standard neuroanatomy"
 },
 {
  "kind": "correction",
  "ids": [
   "rsi-airway"
  ],
  "title": "Push-dose epinephrine was ten times too high",
  "was": "10 mcg/kg for peri-intubation hypotension",
  "now": "1 mcg/kg (max 10 mcg), per local protocol; 10 mcg/kg is the arrest dose",
  "src": "Consistent with the app’s epinephrine monograph; no library source states a push-dose regimen, so confirm locally"
 },
 {
  "kind": "update",
  "ids": [
   "rsi-airway"
  ],
  "title": "Atropine single-dose maximum",
  "was": "600 mcg",
  "now": "500 mcg",
  "src": "Harriet Lane Handbook, 24th ed. (2026), Table 1.1"
 },
 {
  "kind": "update",
  "ids": [
   "dka",
   "insulin"
  ],
  "title": "DKA potassium threshold for holding insulin",
  "was": "<3.5 mmol/L in the pathway but <3.3 on the drug page",
  "now": "<3.0 mmol/L in both, replace first at up to 0.5 mmol/kg/h; local variation noted",
  "src": "ISPAD 2022 (library copy); the 2026 chapter is confirmed on PubMed but its full text was not available to check"
 },
 {
  "kind": "update",
  "ids": [
   "dka"
  ],
  "title": "First DKA fluid bolus",
  "was": "Over 30–60 min",
  "now": "Over 20–30 min",
  "src": "ISPAD 2022"
 },
 {
  "kind": "update",
  "ids": [
   "euglycemic-dka-hhs"
  ],
  "title": "Bicarbonate cut-off for DKA",
  "was": "<15 mmol/L",
  "now": "<18 mmol/L, matching the main DKA pathway",
  "src": "ISPAD 2022"
 },
 {
  "kind": "update",
  "ids": [
   "pards"
  ],
  "title": "pARDS severity bands",
  "was": "Four 2015-style bands (OI 4/8/16, OSI 5/7.5/12.3)",
  "now": "Two bands: mild/moderate OI <16 or OSI <12; severe OI ≥16 or OSI ≥12",
  "src": "PALICC-2, 2023"
 },
 {
  "kind": "update",
  "ids": [
   "pards"
  ],
  "title": "pARDS ventilation targets",
  "was": "VT 3–8 mL/kg, SpO₂ 88–97%",
  "now": "VT 6–8 mL/kg (4–6 if pressure-limited); SpO₂ 92–97% unless severe",
  "src": "PALICC-2, 2023"
 },
 {
  "kind": "correction",
  "ids": [
   "pards"
  ],
  "title": "Prone positioning strength of advice",
  "was": "Listed as a standard step for OI ≥16",
  "now": "May be considered in refractory hypoxemia; insufficient evidence for or against",
  "src": "PALICC-2, 2023"
 },
 {
  "kind": "correction",
  "ids": [
   "cardiac-arrest"
  ],
  "title": "Epinephrine timing in VF / pulseless VT",
  "was": "After the 3rd shock",
  "now": "After the 2nd shock (AHA/AAP); ERC difference stated",
  "src": "AHA/AAP PALS 2025, Figure 2"
 },
 {
  "kind": "update",
  "ids": [
   "cardiac-arrest",
   "amiodarone"
  ],
  "title": "Repeat amiodarone",
  "was": "One repeat after the 5th shock",
  "now": "Up to 3 doses in total, later doses max 150 mg; lidocaine is an equal alternative",
  "src": "AHA/AAP PALS 2025"
 },
 {
  "kind": "update",
  "ids": [
   "septic-shock"
  ],
  "title": "Sepsis airway and oxygen advice",
  "was": "Not covered",
  "now": "Avoid etomidate; conservative SpO₂ 88–92% after resuscitation, with exclusions",
  "src": "Surviving Sepsis Campaign Children 2026"
 },
 {
  "kind": "correction",
  "ids": [
   "meningitis",
   "meningococcal",
   "ceftriaxone"
  ],
  "title": "Ceftriaxone dose disagreed between pages",
  "was": "100 mg/kg (max 4 g) on one page, 50 mg/kg on another",
  "now": "50 mg/kg every 12 h (100 mg/kg/day; max 2 g per dose, 4 g per day) everywhere",
  "src": "Harriet Lane Handbook, 24th ed. (2026)"
 },
 {
  "kind": "correction",
  "ids": [
   "febrile-infant"
  ],
  "title": "Antibiotics by age band",
  "was": "Ceftriaxone offered from the first week",
  "now": "Ampicillin + gentamicin or ceftazidime at 8–21 days; ceftriaxone only from 22 days with conditions",
  "src": "Harriet Lane Handbook, 24th ed. (2026), febrile infant pathway; AAP 2021"
 },
 {
  "kind": "correction",
  "ids": [
   "resp-failure"
  ],
  "title": "Oxygen target in cyanotic heart disease",
  "was": "Grouped with chronic hypercapnia at 88–92%",
  "now": "Separate lesion-specific target",
  "src": "Consistent with the app’s single-ventricle pathway"
 },
 {
  "kind": "update",
  "ids": [
   "resp-failure"
  ],
  "title": "High-flow rate above 10 kg",
  "was": "2 L/kg/min to 20 kg, conflicting with the calculator",
  "now": "2 L/kg/min for 10 kg then +0.5 L/kg/min, same as the calculator",
  "src": "PARIS trial scheme"
 },
 {
  "kind": "update",
  "ids": [
   "status-epilepticus",
   "encephalopathy-coma"
  ],
  "title": "10% dextrose volume",
  "was": "2 mL/kg here, 5 mL/kg elsewhere",
  "now": "2–5 mL/kg (0.2–0.5 g/kg), recheck in 15 min",
  "src": "Harriet Lane Handbook, 24th ed. (2026) lists 0.5–1 g/kg"
 },
 {
  "kind": "update",
  "ids": [
   "kawasaki"
  ],
  "title": "Kawasaki aspirin, infliximab and IVIG resistance",
  "was": "Aspirin 80–100 mg/kg/day; infliximab 5 mg/kg",
  "now": "Aspirin 30–50 mg/kg/day or 80–100 by center; infliximab 10 mg/kg; resistance defined at ≥36 h",
  "src": "AHA Scientific Statement 2024 (Jone et al.)"
 },
 {
  "kind": "correction",
  "ids": [
   "misc-pathway",
   "misc-crit"
  ],
  "title": "MIS-C organ systems",
  "was": "Nine systems including renal, neurologic, respiratory and coagulopathy",
  "now": "Five systems, as in the 2023 definition",
  "src": "CSTE/CDC 2023"
 },
 {
  "kind": "correction",
  "ids": [
   "brain-death-pathway",
   "brain-death-crit"
  ],
  "title": "Interval between brain death examinations",
  "was": "24 h / 12 h attributed to the 2023 consensus",
  "now": "Attributed correctly to the SCOT protocol and the 2011 guideline",
  "src": "SCOT national protocol, Table 5"
 },
 {
  "kind": "update",
  "ids": [
   "tension-pneumothorax"
  ],
  "title": "Needle decompression site",
  "was": "4th–5th space called preferred",
  "now": "Both sites given equally; sources differ",
  "src": "PFCCS; Pediatric critical care manual"
 },
 {
  "kind": "update",
  "ids": [
   "scorpion-envenomation"
  ],
  "title": "Prazosin interval",
  "was": "Every 6 h",
  "now": "Repeat at 3 h by response, then 6-hourly",
  "src": "Pediatric critical care manual (library)"
 },
 {
  "kind": "reference",
  "ids": [
   "gbs-weakness",
   "septic-shock",
   "meningococcal",
   "cardiac-arrest",
   "aspiration-pneumonitis"
  ],
  "title": "Outdated or garbled references replaced",
  "was": "NICE NG51, ERC 2021, IDSA/ATS 2007, a merged Guillain-Barré title",
  "now": "NICE NG254 (2025), ERC 2025, ATS/IDSA 2019, Leonhard 2019",
  "src": "PubMed and NICE"
 },
 {
  "kind": "correction",
  "ids": [
   "ckrt"
  ],
  "title": "Heparin on the CKRT page",
  "was": "The dose table showed the clot-treatment infusion, 20–28 units/kg/h",
  "now": "Circuit heparin, 10–20 units/kg/h, adjusted to ACT 180–220 s or aPTT about 1.5 × normal",
  "src": "Target: Pediatric Nephrology 8th ed. Rate: usual practice"
 },
 {
  "kind": "update",
  "ids": ["vent-cmv"],
  "title": "Settings and normal ranges for the child entered",
  "was": "Per-kg volumes and rates by age group to look up",
  "now": "Volume in mL, set rate, inspiratory time, heart rate, breathing, BP and MAP filled from weight and age",
  "src": "Harriet Lane Handbook 2026; Haque and Zaritsky 2007; Fuhrman and Zimmerman 6th ed. Table 54.1"
 },
 {
  "kind": "update",
  "ids": ["poisoned-child", "high-risk-poisonings", "paracetamol-poisoning", "salicylate-poisoning", "toxic-alcohols", "tca-poisoning", "cardiac-drug-poisoning", "opioid-sedative-poisoning", "iron-poisoning", "caustic-battery", "agitated-toxidrome", "local-anaesthetic-toxicity", "picu-drug-emergencies"],
  "title": "Toxicology rebuilt, one page for each poison",
  "was": "One page held paracetamol, salicylate, TCA, iron, CO and cardiac drugs",
  "now": "Toxidrome grid, antidotes by weight, 11 new pages and 6 calculators",
  "src": "AHA 2025 antidote table; Harriet Lane 2026; SCCM Comprehensive 3rd ed.; EXTRIP; RCH Melbourne; ESPGHAN 2021; ASRA 2020"
 },
 {
  "kind": "correction",
  "ids": ["organophosphate-poisoning"],
  "title": "Atropine and pralidoxime in organophosphate poisoning",
  "was": "Atropine 0.05–0.1 mg/kg, end point heart rate above 80. Pralidoxime 25–30 mg/kg",
  "now": "Atropine from 0.02–0.05 mg/kg, doubled every 5 min to a dry chest. Pralidoxime 20–50 mg/kg over 15–30 min",
  "src": "AHA 2025; SCCM Comprehensive 3rd ed.; Fuhrman and Zimmerman 6th ed."
 },
 {
  "kind": "correction",
  "ids": ["salicylate-poisoning"],
  "title": "Urine pH target in salicylate poisoning",
  "was": "7.5–8.5",
  "now": "7.5–8.0, with serum pH no higher than 7.55",
  "src": "Harriet Lane 2026 for serum pH; urine range is usual practice"
 },
 {
  "kind": "correction",
  "ids": ["serotonin-nms"],
  "title": "Dantrolene dose shown too low by the weight calculator",
  "was": "Above 4 kg, the computed dose on this page stopped at 10 mg. The total of 10 mg/kg was read as a fixed 10 mg",
  "now": "The full 1–2.5 mg/kg is shown, for example 20–50 mg at 20 kg",
  "src": "Fault in our calculator, not a change in the reference"
 },
 {
  "kind": "correction",
  "ids": [
   "thyroid-storm"
  ],
  "title": "Methimazole dose in thyroid storm",
  "was": "0.4–0.7 mg/kg every 6–8 h. Propylthiouracil allowed on specialist advice",
  "now": "0.4–0.7 mg/kg per DAY in 3 doses, max 30 mg/day; up to 1 mg/kg/day in severe disease with endocrinology. No propylthiouracil",
  "src": "European Thyroid Association 2022; Harriet Lane 2026"
 },
 {
  "kind": "correction",
  "ids": [
   "hyperammonemia"
  ],
  "title": "Levocarnitine limit",
  "was": "3 g/day for every route",
  "now": "300 mg/kg per day in total; the 3 g limit is for a day of oral treatment",
  "src": "FDA label"
 },
 {
  "kind": "update",
  "ids": [
   "pneumonia-empyema"
  ],
  "title": "First treatment for empyema",
  "was": "Fibrinolysis or VATS by local expertise",
  "now": "Small drain plus alteplase first; surgery if that fails or is unsuitable",
  "src": "IDSA/PIDS 2026, from its published summary"
 },
 {
  "kind": "update",
  "ids": [
   "pertussis"
  ],
  "title": "Macrolide-resistant pertussis",
  "was": "Macrolide only",
  "now": "Second choices by age when a macrolide fails, and leukocytes of 30 and rising count as severe",
  "src": "Expert consensus 2024"
 },
 {
  "kind": "update",
  "ids": [
   "hlh-mas"
  ],
  "title": "When to start treatment in HLH and MAS",
  "was": "Wait for the specialist work-up",
  "now": "Steroid, anakinra and/or IVIG early if the child is getting worse fast",
  "src": "EULAR/ACR 2022; Critical Care Medicine 2022"
 },
 {
  "kind": "update",
  "ids": [
   "necrotizing-enterocolitis"
  ],
  "title": "First operation in extremely low birth weight",
  "was": "Surgery or drain",
  "now": "Laparotomy is probably better when NEC is likely",
  "src": "Randomized trial, Annals of Surgery 2021"
 },
 {
  "kind": "update",
  "ids": [
   "scorpion-envenomation",
   "snake-bite",
   "tetanus"
  ],
  "title": "Strength of evidence in toxin disease",
  "was": "Antivenom, premedication and magnesium stated without their limits",
  "now": "Each step says how strong the proof is",
  "src": "BMJ 2022; Lancet Infectious Diseases 2025; trials and reviews 2020–2025"
 },
 {
  "kind": "update",
  "ids": [
   "chylothorax",
   "postop-lcos"
  ],
  "title": "Octreotide and levosimendan rates",
  "was": "Rates left to the unit",
  "now": "Starting rate, steps and top rate",
  "src": "J Paediatr Child Health 2018; Cochrane 2024; Critical Care 2019"
 },
 {
  "kind": "update",
  "ids": [
   "meningitis",
   "transfusion",
   "status-epilepticus"
  ],
  "title": "Crowded steps are now tables",
  "was": "Ages and doses inside long sentences",
  "now": "More than 80 steps across the pathways have a small table or short points; the row for this child is marked",
  "src": "Layout only: every computed dose was compared before and after"
 },
 {
  "kind": "reference",
  "ids": [
   "transport",
   "hypertensive-emergency",
   "vp-shunt-emergencies"
  ],
  "title": "Older pathways",
  "was": "Newest source before 2018",
  "now": "28 pathways have newer guidelines, trials or reviews. Several were read as abstracts only",
  "src": "PubMed, December 2026"
 }
];
