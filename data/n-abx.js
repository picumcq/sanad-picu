"use strict";
/* Antimicrobials. Doses: Harriet Lane Handbook 2026 formulary unless the page says otherwise. */
(function () {
  var S = "Doses: Harriet Lane Handbook, 24th ed., 2026, formulary.";
  function abx(id, name, o) {
    DRUGS.push({ id: id, name: name, category: "Antimicrobials", highAlert: !!o.alert });
    DRUG_CONTENT[id] = { infusion: o.dose, preparation: o.prep, renal: o.renal, contraindications: o.avoid, sideEffects: o.side, source: (o.src || S) };
    DOSING[id] = { bolus: o.b };
  }
  var PEN = "• Severe immediate hypersensitivity to penicillin.\n", CEPH = "• Severe immediate hypersensitivity to a cephalosporin; caution after penicillin anaphylaxis.\n";
  abx("ampicillin", "Ampicillin", {
    b: [{ name: "Severe infection, every 6 h", unit: "mg", d: 75, lo: 50, hi: 100, max: 3000 }, { name: "Mild to moderate, every 6 h", unit: "mg", d: 50, lo: 25, hi: 50, max: 2000 }],
    dose: "• Severe infection: 300–400 mg/kg/day in 4–6 doses, limit 12 g/day.\n• Mild to moderate: 100–200 mg/kg/day in 4 doses, limit 8 g/day.\n### Newborn\n>> Age | Usual | GBS meningitis\n> 34 weeks or less, day 0–7 | 50 mg/kg every 12 h | 100 mg/kg every 8 h\n> 34 weeks or less, day 8–28 | 75 mg/kg every 12 h | 75 mg/kg every 6 h\n> Over 34 weeks, to day 28 | 50 mg/kg every 8 h | By day of life, as above",
    prep: "• Slow IV injection or a 15–30 min infusion.\n• Use promptly after reconstitution. Less stable in dextrose than in saline.",
    renal: "• Extend the interval in renal impairment. No adjustment for hepatic disease alone.",
    avoid: PEN + "• Infectious mononucleosis: maculopapular rash is common.", side: "• Rash, diarrhea, C. difficile.\n• Seizures with toxic levels in renal failure.\n• Covers Listeria, enterococcus and group B streptococcus. Many E. coli and Klebsiella are resistant." });
  abx("ampicillin-sulbactam", "Ampicillin–Sulbactam", {
    b: [{ name: "As ampicillin, every 6 h", unit: "mg", d: 50, lo: 25, hi: 100, max: 2000 }],
    dose: "• Dose expressed as **ampicillin**: 100–200 mg/kg/day in 4 doses.\n• Severe infection: 200–400 mg/kg/day in 4–6 doses, limit 8 g/day of ampicillin.",
    prep: "• 15–30 min infusion. Check whether the label states total drug or ampicillin.", renal: "• Extend the interval in renal impairment.",
    avoid: PEN + "• Previous cholestatic jaundice with this drug.", side: "• Diarrhea, rash, elevated liver enzymes.\n• Indications: aspiration pneumonia, deep neck and dental infection, some Acinetobacter." });
  abx("cefazolin", "Cefazolin", {
    b: [{ name: "Usual dose, every 8 h", unit: "mg", d: 33, lo: 25, hi: 50, max: 2000 }],
    dose: "• Usual: 25–100 mg/kg/day in 3–4 doses, limit 6 g/day.\n• Severe infection: 100–150 mg/kg/day in 3 doses, limit 12 g/day.\n• First choice for methicillin-sensitive Staphylococcus aureus outside the central nervous system, and for most surgical prophylaxis.",
    prep: "• Slow IV injection or a 10–60 min infusion.", renal: "• Reduce the dose or extend the interval in renal impairment.",
    avoid: CEPH + "• Do not use for meningitis: poor CSF penetration.", side: "• Rash, phlebitis, diarrhea. Seizures with accumulation." });
  abx("oxacillin", "Oxacillin", {
    b: [{ name: "Severe infection, every 6 h", unit: "mg", d: 50, lo: 25, hi: 50, max: 2000 }],
    dose: "• 100–200 mg/kg/day in 4–6 doses, limit 12 g/day. Use the upper range for endocarditis, osteoarticular and central nervous system infection.\n• Flucloxacillin or cloxacillin replaces it in many hospitals; use their own doses.",
    prep: "• Infuse over 15–60 min. Causes phlebitis; central access is preferred for prolonged courses.", renal: "• Usually no adjustment.",
    avoid: PEN, side: "• Elevated liver enzymes, interstitial nephritis, leukopenia after 2–3 weeks. Check CBC and liver function tests weekly." });
  abx("cefotaxime", "Cefotaxime", {
    b: [{ name: "Usual dose, every 6–8 h", unit: "mg", d: 50, max: 2000 }],
    dose: "• Usual: 150–200 mg/kg/day in 3–4 doses.\n• Meningitis: 200 mg/kg/day in 4 doses, up to 300 mg/kg/day for resistant pneumococcus. Limit 12 g/day.\n### Newborn\n>> Day of life | Usual | Meningitis\n> [0-0.0219] 0–7 | 50 mg/kg every 12 h | 50 mg/kg every 8–12 h\n> [0.0219-0.0767] Over 7 | 50 mg/kg every 8 h | 50 mg/kg every 6–8 h",
    prep: "• Slow IV injection over 3–5 min or a 15–30 min infusion. Rapid central injection has caused arrhythmia.", renal: "• Reduce the dose in severe renal impairment.",
    avoid: CEPH, side: "• Rash, diarrhea, neutropenia with prolonged courses.\n• Preferred over ceftriaxone in newborns with jaundice or calcium infusions." });
  abx("ceftazidime", "Ceftazidime", {
    b: [{ name: "Usual dose, every 8 h", unit: "mg", d: 50, lo: 33, hi: 50, max: 2000 }, { name: "Serious Pseudomonas, every 8 h", unit: "mg", d: 67, lo: 67, hi: 100, max: 4000 }],
    dose: "• Usual: 100–150 mg/kg/day in 3 doses, limit 6 g/day.\n• Meningitis: 150–200 mg/kg/day, limit 6 g/day.\n• Serious Pseudomonas: 200–300 mg/kg/day, limit 12 g/day.\n### Newborn\n>> Day of life | Dose\n> [0-0.0219] 0–7 | 50 mg/kg every 12 h (every 8–12 h in meningitis)\n> [0.0219-0.0767] Over 7 | 50 mg/kg every 8 h",
    prep: "• 15–30 min infusion. CO₂ is released on reconstitution: vent the vial.", renal: "• Reduce the dose in renal impairment to prevent encephalopathy.",
    avoid: CEPH, side: "• Nonconvulsive seizures with accumulation. Limited activity against staphylococcus and pneumococcus." });
  abx("cefepime", "Cefepime", {
    b: [{ name: "Serious infection, every 8 h", unit: "mg", d: 50, max: 2000 }],
    dose: "• Serious infection, meningitis, febrile neutropenia or Pseudomonas: 50 mg/kg every 8 h, limit 2 g per dose and 6 g/day.\n• Other infections: 50 mg/kg every 12 h, limit 4 g/day.\n### Newborn\n>> Gestation | Dose\n> Under 36 weeks | 30 mg/kg every 12 h\n> 36 weeks and over | 50 mg/kg every 12 h\n> Meningitis or Pseudomonas, over 2 kg | 50 mg/kg every 8 h",
    prep: "• 30 min infusion. For resistant organisms some units infuse over 3–4 h.", renal: "• Reduce early in renal impairment.\n• New encephalopathy, myoclonus or coma on cefepime: consider neurotoxicity and obtain an EEG.",
    avoid: CEPH, side: "• Encephalopathy, nonconvulsive status epilepticus, rash, neutropenia." });
  abx("ceftazidime-avibactam", "Ceftazidime–Avibactam", {
    b: [{ name: "6 months and over, every 8 h", unit: "mg", d: 50, max: 2000, note: "Dose expressed as ceftazidime." }],
    dose: "• Dose expressed as **ceftazidime**, every 8 h over 2–3 h.\n---\n>> Age | Dose\n> [0-0.25] Under 3 months | 30 mg/kg\n> [0.25-0.5] 3 to under 6 months | 40 mg/kg\n> [0.5-] 6 months and over | 50 mg/kg, limit 2 g\n• For carbapenem-resistant Enterobacterales. NDM producers also need aztreonam. Consult infectious diseases.",
    prep: "• Infuse over 2–3 h.", renal: "• Reduce the dose in renal impairment.", avoid: CEPH, side: "• Diarrhea, vomiting, positive Coombs test, seizures with accumulation." });
  abx("pip-tazo", "Piperacillin–Tazobactam", {
    b: [{ name: "Over 9 months, every 6 h", unit: "mg", d: 100, max: 4000, note: "Dose expressed as piperacillin." }, { name: "2–9 months, every 6 h", unit: "mg", d: 80, max: 4000, note: "Dose expressed as piperacillin." }],
    dose: "• Dose expressed as **piperacillin**.\n---\n>> Age | Dose\n> [0.1667-0.75] 2–9 months | 80 mg/kg every 6 h\n> [0.75-] Over 9 months | 100 mg/kg every 6 h ;; Limit 4 g per dose and 16 g/day\n### Newborn\n>> Weight and age | Dose\n> Up to 2 kg, day 0–7 | 100 mg/kg every 8 h\n> Over 2 kg | 80 mg/kg every 6 h",
    prep: "• 30 min infusion, or 3–4 h for resistant organisms.\n• Each gram contains about 2.8 mmol of sodium.", renal: "• Reduce the dose in renal impairment.\n• Combination with vancomycin increases the risk of AKI. Review the combination daily.",
    avoid: PEN + "• Do not use for meningitis.", side: "• Thrombocytopenia, diarrhea, hypokalemia, drug fever with prolonged courses." });
  abx("imipenem", "Imipenem–Cilastatin", {
    b: [{ name: "Over 3 months, every 6 h", unit: "mg", d: 15, lo: 15, hi: 25, max: 1000 }],
    dose: "• Over 3 months: 60–100 mg/kg/day in 4 doses, limit 4 g/day.\n• Meropenem is preferred for central nervous system infection or epilepsy.",
    prep: "• 30–60 min infusion. Reduce the rate for nausea.", renal: "• Reduce the dose; seizure risk increases with accumulation.", avoid: "• Serious beta-lactam anaphylaxis.\n• Central nervous system infection or epilepsy.\n• Valproate: reduced levels and seizure recurrence.", side: "• Seizures, vomiting, rash." });
  abx("gentamicin", "Gentamicin", {
    alert: true, b: [{ name: "Child, every 8 h", unit: "mg", d: 2.5, adult: true, note: "Initial dose. Then level-guided." }],
    dose: "• Child: 2.5 mg/kg every 8 h (7.5 mg/kg/day). Many units use once-daily dosing: follow local protocol and levels.\n### Newborn, by postconceptional age\n>> Weeks | Day of life | Dose | Interval\n> 29 or less | 0–7 | 5 mg/kg | 48 h\n> 29 or less | 8–28 | 4 mg/kg | 36 h\n> 29 or less | Over 28 | 4 mg/kg | 24 h\n> 30–34 | 0–7 | 4.5 mg/kg | 36 h\n> 30–34 | Over 7 | 4 mg/kg | 24 h\n> 35 or more | All | 4 mg/kg | 24 h (36 h during therapeutic hypothermia)",
    prep: "• 30 min infusion. Do not mix with penicillins in the same line.", renal: "• Extend the interval, rather than only reducing the dose. Check a level before the next dose if creatinine rises.\n• Reassess the indication after 48 h.",
    avoid: "• Myasthenia gravis.\n• Mitochondrial 12S rRNA mutation in the family: permanent deafness after a single dose.", side: "• Nephrotoxicity, cochlear and vestibular toxicity, prolonged neuromuscular blockade.\n• Toxicity increases with furosemide, vancomycin and amphotericin." });
  abx("amikacin", "Amikacin", {
    alert: true, b: [{ name: "Child, every 8 h", unit: "mg", d: 7.5, lo: 5, hi: 7.5, max: 500, note: "Initial dose. Then level-guided." }],
    dose: "• Child: 15–22.5 mg/kg/day in 3 doses. For once-daily dosing follow local protocol.\n### Newborn, by postconceptional age\n>> Weeks | Day of life | Dose | Interval\n> 29 or less | 0–7 | 18 mg/kg | 48 h\n> 29 or less | 8–28 | 15 mg/kg | 36 h\n> 29 or less | Over 28 | 15 mg/kg | 24 h\n> 30–34 | 0–7 | 18 mg/kg | 36 h\n> 30–34 | Over 7 | 15 mg/kg | 24 h\n> 35 or more | All | 15 mg/kg | 24 h (36 h during therapeutic hypothermia)",
    prep: "• 30–60 min infusion.", renal: "• Extend the interval guided by levels.", avoid: "• As for gentamicin.", side: "• Nephrotoxicity, ototoxicity. Often active when gentamicin is not." });
  abx("clindamycin", "Clindamycin", {
    b: [{ name: "Severe infection, every 8 h", unit: "mg", d: 13, lo: 7, hi: 13, max: 900 }],
    dose: "• Over 1 month: 20–40 mg/kg/day in 3–4 doses, limit 2.7 g/day.\n• Add it to a beta-lactam in toxic shock syndrome or necrotizing infection to suppress toxin production.\n### Newborn, by postmenstrual age\n>> Weeks | Dose\n> 32 or less | 5 mg/kg every 8 h\n> 33–40 | 7 mg/kg every 8 h\n> Over 40 | 9 mg/kg every 8 h",
    prep: "• Infuse over 10–60 min, never as a bolus: risk of hypotension and cardiac arrest.", renal: "• No adjustment except in severe renal or hepatic disease.", avoid: "• Do not use for meningitis.", side: "• C. difficile colitis, rash, esophagitis with capsules. Can prolong neuromuscular blockade." });
  abx("metronidazole", "Metronidazole", {
    b: [{ name: "Usual dose, every 6 h", unit: "mg", d: 7.5, max: 500 }],
    dose: "• IV: 22.5–40 mg/kg/day in 3–4 doses, limit 4 g/day.\n### Newborn: 15 mg/kg once, then by postmenstrual age\n>> Weeks | Dose\n> 24–25 | 7.5 mg/kg every 24 h\n> 26–27 | 10 mg/kg every 24 h\n> 28–33 | 7.5 mg/kg every 12 h\n> 34–40 | 7.5 mg/kg every 8 h\n> Over 40 | 7.5 mg/kg every 6 h",
    prep: "• 30–60 min infusion. Oral bioavailability is nearly complete: early oral switch.", renal: "• Reduce the dose in severe hepatic disease.", avoid: "• Alcohol-containing medicines.\n• Potentiates warfarin and phenytoin.", side: "• Nausea, neuropathy and cerebellar toxicity with prolonged courses.", src: S + "\nCap of 500 mg per dose: Red Book 2024, surgical prophylaxis and C. difficile tables." });
  abx("linezolid", "Linezolid", {
    b: [{ name: "Under 12 years, every 8 h", unit: "mg", d: 10, max: 600, note: "From 12 years: 600 mg every 12 h." }],
    dose: "• Under 12 years: 10 mg/kg every 8 h, limit 600 mg per dose.\n• 12 years and over: 600 mg every 12 h.\n• Same dose IV or orally.",
    prep: "• Infuse over 30–120 min.", renal: "• No adjustment. Thrombocytopenia is more common in renal failure.", avoid: "• Serotonergic drugs, including fentanyl infusions and SSRIs: monitor for serotonin syndrome.\n• Not as monotherapy for bacteremia of unknown source.", side: "• Thrombocytopenia after 10–14 days, lactic acidosis, optic and peripheral neuropathy. CBC weekly." });
  abx("teicoplanin", "Teicoplanin", {
    b: [{ name: "Loading, every 12 h for 3 doses", unit: "mg", d: 10, adult: true }, { name: "Maintenance, every 24 h", unit: "mg", d: 10, lo: 6, hi: 10, adult: true }],
    dose: "• Load 10 mg/kg every 12 h for 3 doses, then 6–10 mg/kg once daily by trough level.\n• Levels vary widely in children in intensive care.", prep: "• Slow injection over 3–5 min or a 30 min infusion.", renal: "• Give the full loading dose, then extend the interval guided by levels.", avoid: "• Previous severe hypersensitivity. Cross-reaction with vancomycin is uncommon but possible.", side: "• Rash, fever, thrombocytopenia, elevated creatinine. Fewer infusion reactions than vancomycin.",
    src: "Pediatric Nephrology, 8th ed. (loading and maintenance).\nTherapeutic Drug Monitoring 2026, standard regimen in 63 level checks. PMID: 42208049.\nBr J Clin Pharmacol 2026, systematic review of paediatric kinetics. PMID: 41145240." });
  abx("colistin", "Colistin (colistimethate)", {
    alert: true, b: [{ name: "Every 8 h, as colistin base", unit: "mg", d: 1.67, lo: 0.8, hi: 1.7, adult: true, note: "Units differ by country. See the note below." }],
    dose: "• 2.5–5 mg/kg/day of **colistin base** in 3 doses.\n• 1 mg of base = 2.7 mg of colistimethate sodium = about 30,000 units. Specify the unit on every order.\n• Loading doses are used in critical illness but are not standardized: decide with infectious diseases.",
    prep: "• Infuse over 30–60 min.", renal: "• Reduce the dose. Check creatinine daily.", avoid: "• Myasthenia gravis.\n• Avoid concurrent nephrotoxins where possible.", side: "• Nephrotoxicity, paresthesia, muscle weakness, apnea.\n• Reserve for organisms without alternative options.",
    src: "Red Book 2024, antibacterial dose tables.\nPaediatric colistin prescribing survey, South Africa, 2025. PMID: 40936586." });
  abx("ciprofloxacin", "Ciprofloxacin", {
    b: [{ name: "IV, every 8–12 h", unit: "mg", d: 10, max: 400 }],
    dose: "• IV: 10 mg/kg every 8–12 h, limit 400 mg per dose.\n• Orally: 30–40 mg/kg/day in 2 doses, limit 1.5 g/day.", prep: "• Infuse over 60 min into a large vein.", renal: "• Extend the interval in renal impairment.", avoid: "• Long QT, myasthenia gravis.\n• Tizanidine. Separate enteral calcium, iron and feeds from oral doses.", side: "• Long QT, tendinopathy, arthralgia, seizures, hypoglycemia or hyperglycemia, C. difficile." });
  abx("levofloxacin", "Levofloxacin", {
    b: [{ name: "Under 5 years, every 12 h", unit: "mg", d: 10, max: 250 }, { name: "5 years and over, every 24 h", unit: "mg", d: 10, max: 750 }],
    dose: ">> Age | Dose, IV or PO | Limit a day\n> [0.5-5] 6 months to under 5 years | 10 mg/kg every 12 h | 500 mg\n> [5-] 5 years and over | 10 mg/kg once daily | 750 mg", prep: "• Infuse over 60–90 min.", renal: "• Extend the interval in renal impairment.", avoid: "• As for ciprofloxacin.", side: "• As for ciprofloxacin. More active against pneumococcus and Mycoplasma, less active against Pseudomonas." });
  abx("azithromycin", "Azithromycin", {
    b: [{ name: "First day", unit: "mg", d: 10, max: 500 }, { name: "Days 2–5", unit: "mg", d: 5, max: 250 }],
    dose: ">> Child | Dose, once daily\n> Usual course | Day 1: 10 mg/kg ;; Days 2–5: 5 mg/kg\n> [0-0.5] Pertussis, under 6 months | 10 mg/kg for 5 days", prep: "• IV over 60 min or longer, at 1–2 mg/mL. Never as a bolus.", renal: "• No adjustment in most children.", avoid: "• Long QT or other QT-prolonging drugs.\n• Monitor for vomiting in newborns: macrolides are associated with infantile hypertrophic pyloric stenosis.", side: "• Vomiting, diarrhea, QT prolongation, ototoxicity with prolonged courses." });
  abx("co-trimoxazole", "Trimethoprim–Sulfamethoxazole", {
    b: [{ name: "Pneumocystis, every 6 h, as trimethoprim", unit: "mg", d: 5, lo: 3.75, hi: 5, adult: true, note: "Dose expressed as trimethoprim." }],
    dose: "• Dose expressed as **trimethoprim**.\n• Pneumocystis: 15–20 mg/kg/day in 3–4 doses for 21 days. Add corticosteroid if PaO₂ is below 70 mmHg.\n• Other infection: 8–12 mg/kg/day in 2 doses, limit 160 mg per dose orally.",
    prep: "• Dilute adequately in 5% dextrose and infuse over 60–90 min. Include the large volume in fluid balance.", renal: "• Reduce in renal impairment. Creatinine can rise without a true fall in GFR.", avoid: "• Under 2 months (jaundice), G6PD deficiency, sulfonamide allergy, porphyria.", side: "• Hyperkalemia, leukopenia, rash including Stevens–Johnson, hyponatremia." });
  abx("aciclovir", "Acyclovir", {
    b: [{ name: "Under 3 months, every 8 h", unit: "mg", d: 20, adult: true }, { name: "Encephalitis, 3 months to 12 years, every 8 h", unit: "mg", d: 15, lo: 10, hi: 15, adult: true }, { name: "12 years and over, every 8 h", unit: "mg", d: 10, adult: true }],
    dose: ">> Age | Dose\n> Below 34 weeks postmenstrual | 20 mg/kg every 12 h\n> [0-0.25] Under 3 months | 20 mg/kg every 8 h\n> [0.25-12] 3 months to 12 years, encephalitis | 10–15 mg/kg every 8 h\n> [12-] 12 years and over | 10 mg/kg every 8 h\n• Encephalitis: 14–21 days, with a negative CSF PCR before stopping in newborns. In obesity use ideal weight.",
    prep: "• Infuse over 60 min or longer, 7 mg/mL or less, with adequate hydration.", renal: "• Extend the interval. Check creatinine every 1–2 days.", avoid: "• Hypovolemia: correct first.", side: "• Crystal nephropathy, encephalopathy and myoclonus with accumulation, extravasation injury." , src: S + "\nRed Book 2024 (newborn dose)."});
  abx("fluconazole", "Fluconazole", {
    b: [{ name: "Invasive infection, every 24 h", unit: "mg", d: 12, lo: 6, hi: 12, max: 800 }],
    dose: "• Invasive candida or cryptococcus: 12 mg/kg once daily, limit 800 mg.\n### Newborn\n• Load 12–25 mg/kg, then 6–12 mg/kg. 26–29 weeks postmenstrual and day 0–14: every 72 h. Otherwise every 24 h.", prep: "• IV over 1–2 h. Same dose orally.", renal: "• Full first dose, then halve the dose or extend the interval.", avoid: "• Long QT. Candida krusei and many C. glabrata or C. auris: use an echinocandin.", side: "• Elevated liver enzymes, long QT, increased levels of tacrolimus, phenytoin, midazolam and fentanyl." });
  abx("micafungin", "Micafungin", {
    b: [{ name: "1 month and over, every 24 h", unit: "mg", d: 2, lo: 2, hi: 4, max: 100 }],
    dose: ">> Child | Dose, once daily\n> Newborn below 1 kg | 10 mg/kg\n> [0-0.0833] Newborn from 1 kg | 7–10 mg/kg\n> [0.0833-] 1 month and over | 2–4 mg/kg, limit 100 mg\n> Aspergillus, esophagitis or endocarditis | 4 mg/kg, limit 150 mg/day\n• Caspofungin instead: 70 mg/m² once, then 50 mg/m² a day, limit 70 mg.", prep: "• Infuse over 60 min through a dedicated line.", renal: "• No adjustment for renal impairment or CKRT.", avoid: "• Poor penetration into urine, eye and CNS.", side: "• Elevated liver enzymes, histamine reaction with rapid infusion, hypokalemia." });
  abx("ambisome", "Amphotericin B, liposomal", {
    alert: true, b: [{ name: "Every 24 h", unit: "mg", d: 3, lo: 3, hi: 5, adult: true, note: "Liposomal product only." }],
    dose: "• 3–5 mg/kg once daily. Higher doses for mold or central nervous system infection with specialist advice.\n• Conventional (deoxycholate) amphotericin is dosed at about a fifth of this. Confusion can be fatal: verify the formulation.", prep: "• 5% dextrose only. Infuse over 2 h. Flush with dextrose, not saline.", renal: "• No dose adjustment. Saline loading before the dose reduces nephrotoxicity.", avoid: "• Avoid concurrent nephrotoxins where possible.", side: "• Hypokalemia, hypomagnesemia, nephrotoxicity, fever and rigors, chest pain with the infusion. Check electrolytes daily." });
  var N = "Harriet Lane Handbook, 24th ed., 2026, formulary: ampicillin, gentamicin, amikacin, cefotaxime, cefepime, meropenem, vancomycin, metronidazole, clindamycin and acyclovir neonatal tables.";
  addCalc({ id: "neo-abx", group: "infusions", name: "Newborn Antibiotic Doses", blurb: "Dose and interval by weight, gestation and day of life, up to 28 days.",
    fields: [field("w", "Weight (kg)", { prefill: "weight" }), field("ga", "Gestation at birth (weeks)", { def: 40 }), field("d", "Age (days)", { def: 3 }), pick("m", "Meningitis?", [["n", "No"], ["y", "Yes, or not excluded"]])],
    compute: function (v) {
      if (!(v.w > 0) || v.ga == null || v.d == null) return null;
      if (v.ga < 22 || v.ga > 44 || v.d < 0 || v.d > 28) return { headline: ["Check", "22–44 weeks, day 0–28"], lines: ["This table covers the first 28 days only. Beyond this, use the drug pages."] };
      var p = v.ga + v.d / 7, w = Math.floor(p), m = v.m === "y", L = [];
      function add(n, per, h) { L.push("**" + n + "**: " + Dose.num(per * v.w) + " mg every " + h + " h (" + per + " mg/kg)"); }
      var e = v.d <= 7;
      if (m) add("Ampicillin", e ? 100 : 75, e ? 8 : 6); else if (v.ga <= 34) add("Ampicillin", e ? 50 : 75, 12); else add("Ampicillin", 50, 8);
      if (w <= 29) add("Gentamicin", e ? 5 : 4, e ? 48 : 36); else if (w <= 34) add("Gentamicin", e ? 4.5 : 4, e ? 36 : 24); else add("Gentamicin", 4, 24);
      if (w <= 29) add("Amikacin", e ? 18 : 15, e ? 48 : 36); else if (w <= 34) add("Amikacin", e ? 18 : 15, e ? 36 : 24); else add("Amikacin", 15, 24);
      add("Cefotaxime", 50, m ? (e ? 8 : 6) : e ? 12 : 8);
      if (!m) add("Cefepime", v.ga < 36 ? 30 : 50, 12);
      if (m) add("Meropenem", 40, v.w <= 2 && v.d <= 14 ? 12 : 8); else add("Meropenem", v.w > 2 && v.d > 14 ? 30 : 20, v.w <= 2 && v.d <= 14 ? 12 : 8);
      add("Vancomycin", m ? 15 : 10, w <= 29 ? (v.d <= 14 ? 18 : 12) : w <= 36 ? (v.d <= 14 ? 12 : 8) : w <= 44 ? (e ? 12 : 8) : 6);
      if (w >= 24) add("Metronidazole, after 15 mg/kg once", w <= 25 ? 7.5 : w <= 27 ? 10 : 7.5, w <= 27 ? 24 : w <= 33 ? 12 : w <= 40 ? 8 : 6);
      if (!m) add("Clindamycin", w <= 32 ? 5 : w <= 40 ? 7 : 9, 8);
      add("Acyclovir", 20, w < 34 ? 12 : 8);
      L.push("Gentamicin and amikacin: every 36 h at 35 weeks or more during cooling for hypoxic-ischemic injury. Below 30 weeks, asphyxia, PDA or renal impairment require the longest interval.", "Initial doses for normal renal function. Then level-guided dosing per the neonatal formulary.");
      return { headline: ["Postmenstrual age", w + " weeks " + Math.floor((p - w) * 7 + 1e-6) + " days"], lines: L };
    }, formula: "Postmenstrual age = gestation at birth + age. Each drug then follows its own weight, gestation or day-of-life band.", source: N });
  addCalc({ id: "oseltamivir", group: "infusions", name: "Oseltamivir Dose", blurb: "Influenza treatment, twice daily for 5 days, by weight and age.",
    fields: [field("w", "Weight (kg)", { prefill: "weight" }), pick("a", "Age", [["c", "1 year or over"], ["i", "Term infant to under 1 year"], ["n", "38–40 weeks postmenstrual"], ["p", "Under 38 weeks postmenstrual"]])],
    compute: function (v) { if (!(v.w > 0)) return null; var k = { i: 3, n: 1.5, p: 1 }[v.a], d = k ? k * v.w : v.w <= 15 ? 30 : v.w <= 23 ? 45 : v.w <= 40 ? 60 : 75;
      return { headline: ["Dose, twice daily", Dose.num(d) + " mg"], lines: [k ? k + " mg/kg per dose." : "Weight-band dose.", "Reduce the frequency in renal impairment. Longer courses are common in severe or immunocompromised cases."] }; },
    formula: ">> Child | Dose\n> [0-1] Under 1 year | 1, 1.5 or 3 mg/kg by maturity\n> [1- 0-15.01kg] From 1 year, to 15 kg | 30 mg\n> [1- 15.01-23.01kg] To 23 kg | 45 mg\n> [1- 23.01-40.01kg] To 40 kg | 60 mg\n> [1- 40.01-kg] Above 40 kg | 75 mg", source: "Harriet Lane Handbook, 24th ed., 2026, formulary." });
  Object.assign(LIMITS, {
    amik: ["Amikacin, child", "7.5 mg/kg IV every 8 h, then by level", "By level", HL, { minAge: 0.08 }],
    linez: ["Linezolid, under 12 years", "10 mg/kg IV/PO every 8 h", "600 mg", HL, { maxAge: 12 }],
    cefaz: ["Cefazolin", "33 mg/kg IV every 8 h", "2 g", HL],
    cotri: ["Co-trimoxazole, Pneumocystis (as trimethoprim)", "5 mg/kg IV every 6 h", "Consult pharmacy above 40 kg", HL]
  });
  PATH_LIMITS["febrile-neutropenia"] += " amik"; PATH_LIMITS["toxic-shock"] += " linez";
})();
