"use strict";
/* Toxicology, by poison. Wording is original; doses come from the sources listed on each page. */
(function () {
  var T = "toxicology";
  var AHA = "2025 American Heart Association guidelines, Special Circumstances, Table 4: antidote doses. Circulation. 2025;152(suppl 2):S578-S672. DOI: 10.1161/CIR.0000000000001380.",
    LAV = "Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association focused update on poisoning. Circulation. 2023;148(16):e149-e184. DOI: 10.1161/CIR.0000000000001161. PMID: 37721023.",
    HL26 = "Harriet Lane Handbook, 2026: toxicology chapter and formulary.", SC = "SCCM Comprehensive Critical Care: Pediatric, 3rd ed. 2025, Toxidromes.",
    DART = "Dart RC, Mullins ME, Matoushek T, et al. Management of acetaminophen poisoning in the US and Canada: a consensus statement. JAMA Netw Open. 2023;6(8):e2327739. DOI: 10.1001/jamanetworkopen.2023.27739. PMID: 37552484.",
    CHIEW = "Chiew AL, Reith D, Pomerleau A, et al. Updated guidelines for the management of paracetamol poisoning in Australia and New Zealand. Med J Aust. 2020;212(4):175-183. DOI: 10.5694/mja2.50428. PMID: 31786822.",
    RCHP = "Royal Children's Hospital Melbourne. Clinical practice guideline: paracetamol poisoning.", RCHI = "Royal Children's Hospital Melbourne. Clinical practice guideline: iron poisoning.",
    XP = "EXTRIP workgroup, paracetamol. Clin Toxicol. 2014;52:856-867. PMID: 25133498.", XS = "EXTRIP workgroup, salicylate. Ann Emerg Med. 2015;66:165-181. PMID: 25986310.",
    XM = "EXTRIP workgroup, methanol. Crit Care Med. 2015;43:461-472. PMID: 25493973.", XE = "EXTRIP workgroup, ethylene glycol. Crit Care. 2023;27:56. PMID: 36765419.",
    XD = "EXTRIP workgroup, digoxin. Clin Toxicol. 2016;54:103-114. PMID: 26795743.", XB = "EXTRIP workgroup, baclofen. Kidney Int. 2021;100:720-736. PMID: 34358487.",
    ASRA = "American Society of Regional Anesthesia. Local anesthetic systemic toxicity checklist: 2020 version. Reg Anesth Pain Med. 2021;46:81-82. DOI: 10.1136/rapm-2020-101986. PMID: 33148630.";
  function s() { return [].slice.call(arguments).join("\n"); }

  Object.assign(LIMITS, {
    atrOP: ["Atropine, organophosphate", "0.02–0.05 mg/kg IV, double every 5 min until the chest is dry", "2 mg", "Start 0.02: AHA 2025, SCCM Comprehensive 3rd ed. Start 0.05: Fuhrman 6th ed., Harriet Lane 2026. The cap is for the first dose only"],
    prali: ["Pralidoxime", "20–50 mg/kg IV over 15–30 min, then 10–20 mg/kg/h", "2 g", "AHA 2025; infusion no more than 500 mg/h, SCCM Comprehensive 3rd ed."],
    bicT: ["Sodium bicarbonate, wide QRS", "1–2 mmol/kg IV, repeat to pH 7.45–7.55", "150 mmol", "Harriet Lane 2026. Cap: adult bolus 50–150 mmol, AHA 2025"],
    lipid: ["Lipid emulsion 20%", "1.5 mL/kg IV over 2–3 min, then 0.25 mL/kg/min", "100 mL", "ASRA 2020; AHA 2025. No more than 12 mL/kg in total"],
    defe: ["Deferoxamine, iron", "15 mg/kg/h IV, slower after 4 h", "80 mg/kg/day, and 6 g/day", "RCH Melbourne; Harriet Lane 2026"],
    naloC: ["Naloxone, clonidine", "0.1 mg/kg IV, repeat if the child wakes", "10 mg", "Pediatric Critical Care Text 2nd ed.; Seger 2018"],
    naloI: ["Naloxone infusion", "Two-thirds of the dose that woke the child, every hour", "Titrate to breathing", "AHA 2025; Fuhrman 6th ed."],
    nac2: ["Acetylcysteine, bag 1 of 2", "200 mg/kg IV over 4 h", "22 g", "RCH Melbourne; Chiew 2020"],
    nac2b: ["Acetylcysteine, bag 2 of 2", "100 mg/kg IV over 16 h", "11 g", "RCH Melbourne; Chiew 2020"],
    fome: ["Fomepizole", "15 mg/kg IV over 30 min, then 10 mg/kg every 12 h for 4 doses, then 15 mg/kg every 12 h", "By actual weight; every 4 h during dialysis", "Harriet Lane 2026; SCCM Comprehensive 3rd ed."],
    fab: ["Digoxin Fab, 40 mg vials", "Known amount: 1 vial for each 0.5 mg swallowed. Known level: ng/mL × kg ÷ 100. Unknown and critical: 10–20 vials", "Same as adult", "AHA 2025"],
    flum: ["Flumazenil, only iatrogenic benzodiazepine", "0.01 mg/kg IV over 15 s, may repeat every minute", "0.2 mg", "Harriet Lane 2026. Total 0.05 mg/kg or 1 mg: SCCM Comprehensive 3rd ed."],
    phys: ["Physostigmine, narrow QRS only", "0.02 mg/kg IV over 5 min or more", "0.5 mg", "Harriet Lane 2026. Total 2 mg"],
    octS: ["Octreotide, sulfonylurea", "1 mcg/kg SC, repeat every 6–12 h", "50 mcg", HL],
    pyri: ["Pyridoxine, isoniazid seizures", "70 mg/kg IV, or 1 g for each 1 g swallowed", "5 g", "Fuhrman and Zimmerman 6th ed."],
    d10H: ["10% dextrose before high-dose insulin", "5 mL/kg IV if glucose is below 16.7 mmol/L (300 mg/dL)", "250 mL", "SCCM Comprehensive 3rd ed.: 0.5 g/kg, then about 0.5 g/kg/h"]
  });

  /* ---------- Tables used on more than one page ---------- */
  var SMOKE = ["t-smoke", "Smoke: which gas?", "| Problem | Clue | First action |\n| **Carbon monoxide** | Closed space, headache, drowsy, several victims. **SpO₂ looks normal** | 100% O₂ now, COHb by co-oximetry |\n| **Cyanide** | Closed-space fire with **early, very high lactate**, shock, coma or arrest | 100% O₂ and **hydroxocobalamin 70 mg/kg (max 5 g)**. Do not wait for a level |\n| **Methemoglobin** | Blue despite O₂, **brown blood**, SpO₂ stuck near 85%, normal PaO₂ | Stop the drug, co-oximetry, **methylene blue 1–2 mg/kg** |\n| **Burnt airway** | Stridor, voice change, swelling. Soot only shows exposure | Early controlled tube |"];
  var HOT = ["t-hot", "Hot and rigid: tell them apart", "| Cause | Trigger | Deciding sign | Drug |\n| **Serotonin toxicity** | SSRI, linezolid, tramadol, fentanyl. Hours | **Clonus**, legs more than arms | Benzodiazepine, cyproheptadine |\n| **Neuroleptic malignant** | Dopamine blocker. Days | **Lead-pipe** rigidity, slow | Stop the drug, supportive |\n| **Malignant hyperthermia** | Volatile gas, succinylcholine. Minutes | **CO₂ climbs** first, fever late | Dantrolene |\n| **Antimuscarinic** | Antihistamine, TCA, plants | **Dry** armpits, full bladder, quiet gut | Benzodiazepine |\n| **Sympathomimetic** | Cocaine, amphetamine | **Sweaty**, gut active | Benzodiazepine |\n| **Heat stroke** | Hot weather, exertion | Exposure and coma | Rapid cooling |"];

  /* ---------- 1. First steps ---------- */
  PATHWAY_CONTENT["poisoned-child"] = {
    presentation: "Suspect poison in any child with **unexplained** coma, seizure, rhythm problem, acidosis or odd behavior.\n**Ask:** what, how much, when, what else? Name, strength, slow-release or not. Work out the **largest possible mg/kg**. Bring the packet.\nMixed poisoning blurs every pattern.",
    differentials: "• Sepsis, meningitis, encephalitis\n• Hypoglycemia, DKA, inborn error of metabolism\n• Head injury, including inflicted\n• Post-ictal state\n• Intussusception in a sleepy toddler",
    investigations: "**Every child:** glucose, 12-lead ECG, gas with lactate, electrolytes, anion gap.\n**Every deliberate or unclear ingestion:** paracetamol level at 4 h or later, and salicylate.\n**By suspicion:** iron, digoxin, lithium, COHb, MetHb, osmolality, CK.\nA urine drug screen rarely changes care.",
    treatment: "1. **Airway and breathing.** Bag first. Most deaths are from hypoventilation, not from the toxin.\n2. **Glucose and ECG** within minutes. Low glucose: **10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL)**.\n3. **Answer the three questions** below and give the antidote that fits.\n4. **Low BP:** 0.9% saline **10 mL/kg (max 500 mL)**, look at the heart with echo, then a vasoactive drug.\n5. **Seizure:** **lorazepam 0.1 mg/kg IV (max 4 mg)**. Avoid phenytoin in toxic seizures.\n6. **Charcoal 1 g/kg (max 50 g)** within 1 h, only if the airway is safe and the drug binds.\n7. **Call the poison center early.** Saudi Arabia: Ministry of Health line **937**.",
    escalation: "PICU: falling GCS, repeated seizures, wide QRS, shock, antidote infusion or dialysis.\n**ECMO early** for cardiac-drug shock that does not respond. The heart usually recovers.\nNephrology early: salicylate, methanol, ethylene glycol, lithium, metformin with severe acidosis.\nDeliberate ingestion: psychiatry and safeguarding before discharge.",
    pitfalls: "• Calling it one toxidrome when two drugs were taken.\n• Trusting SpO₂ in carbon monoxide poisoning.\n• Charcoal in a sleepy child without a tube.\n• Discharge before a slow-release drug peaks.\n• Flumazenil or physostigmine as a “test”.",
    sources: s(LAV, AHA, SC, HL26),
    extra: [
      ["t-three", "Three questions", "| Ask | If yes, think | Do |\n| **Is breathing slow or weak?** | Opioid, sedative, clonidine, organophosphate | Bag, then naloxone |\n| **Is the ECG abnormal?** | Wide QRS: sodium-channel blocker. AV block: digoxin, calcium blocker. Long QT: sotalol, methadone | Bicarbonate, calcium, insulin or Fab |\n| **Wet, dry or weak?** | Wet and weak: organophosphate. Dry and hot: antimuscarinic. Sweaty and hot: sympathomimetic | Atropine, or cooling with a benzodiazepine |"],
      ["t-grid", "Toxidrome grid", "| Pattern | Pupils | Skin | Heart rate | Temp | Gut | What settles it |\n| **Cholinergic** | Small | **Wet** | Low, or high | Normal | Active | Wet lungs **and** weakness |\n| **Opioid** | Small | Normal | Low | Low | Quiet | Slow, shallow breaths that answer naloxone |\n| **Antimuscarinic** | Large | **Dry** | High | High | Quiet | Dry armpits, full bladder |\n| **Sympathomimetic** | Large | **Wet** | High | High | Normal or active | Sweat and bowel sounds |\n| **Sedative** | Varies | Normal | Normal or low | Low | Quiet | Coma with near-normal vital signs |\n| **Serotonin** | Large | **Wet** | High | High | Active | **Clonus** in the legs |"],
      ["cases", "Test yourself", "Pinpoint pupils, wet chest, fasciculations | Organophosphate. Protect staff, suction, ventilate, atropine until the chest is dry, pralidoxime.\nDry delirium and a wide QRS after a mixed ingestion | Sodium-channel block. Bicarbonate, benzodiazepine. No flumazenil, no physostigmine.\nShock with slow heart and **low** glucose | Beta-blocker. Glucose, vasoactive drug, high-dose insulin.\nShock with slow heart and **high** glucose | Calcium-channel blocker. Calcium, vasoactive drug, high-dose insulin.\nVomiting, high potassium, AV block | Digoxin. Fab for a dangerous rhythm; do not wait for the level.\nBrown blood after a dental anesthetic | Methemoglobin. Co-oximetry, oxygen, methylene blue.\nHouse fire, SpO₂ 99%, drowsy, lactate 14 | Carbon monoxide and cyanide. 100% oxygen and hydroxocobalamin.\nTinnitus, fast breathing, low bicarbonate, low PaCO₂ | Salicylate. Alkalinize, repeat levels, check the dialysis list.\nTablets on the film, seemed better, now shock and acidosis | Iron. Start deferoxamine now.\nDrain cleaner, stridor, SpO₂ 96% | Secure the airway first. The number is falsely calming.\nEpidural bupivacaine, then arrest | Local anesthetic toxicity. CPR, small epinephrine doses, 20% lipid.\nParacetamol for days, confused, INR rising | Liver failure. Acetylcysteine now, transplant team, no nomogram.\nPeak pressure jumps after fast fentanyl | Rigid chest. Exclude tube trouble, then a muscle relaxant.\nFloppy with no reflexes after a magnesium enema | High magnesium. Stop it, IV calcium, dialysis if no urine.\nConstipated infant, weak cry, ptosis | Botulism. Immune globulin early, no aminoglycosides."]
    ]
  };
  DEPTH["poisoned-child"] = {
    n: "Anion gap = Na − (Cl + HCO₃), normal 8–12. Osmolar gap above 10–15 suggests a toxic alcohol; a normal gap does not exclude it.\nQRS 100 ms or more: treat. QTc above 500 ms: risk of torsades.\n**One tablet can kill a toddler:** calcium-channel blocker, sulfonylurea, tricyclic, opioid, clonidine, chloroquine. Also camphor and methyl salicylate, one mouthful.",
    m: "ECG on arrival and at 6 h, or continuous if a heart drug is possible.\nGlucose hourly for sulfonylurea, beta-blocker, ethanol or salicylate.\nTemperature: above 39 °C from a drug is an emergency.",
    w: "Good support saves most children. Few poisons have an antidote, but those antidotes are time-critical.\nSlow-release tablets and drugs that slow the gut peak late, so early well-being proves little.",
    a: "Charcoal does not bind iron, lithium, alcohols, acids, alkalis or hydrocarbons.\nWhole-bowel irrigation: iron, lithium, packets, slow-release drugs, only with a stable child and bowel sounds.\nToddler: talk about home safety. Adolescent: mental health review before discharge."
  };

  /* ---------- 2. Antidotes (keeps the old address, so earlier links still work) ---------- */
  var hp = PATHWAYS.find(function (p) { return p.id === "high-risk-poisonings"; }); hp.title = "Antidotes & What Not to Give";
  PATHWAY_CONTENT["high-risk-poisonings"] = {
    presentation: "Use this page when you already suspect the poison. The dose table fills in for the child's weight.\nStarting doses only. Confirm with pharmacy and the poison center.",
    differentials: "| Sign | Also caused by |\n| **Small pupils** | Opioid, clonidine, organophosphate, valproate, pontine bleed |\n| **Wide QRS** | TCA, diphenhydramine, cocaine, propranolol, flecainide, high K⁺ |\n| **Low glucose** | Sulfonylurea, insulin, beta-blocker, ethanol, salicylate |\n| **Seizures** | TCA, isoniazid, tramadol, bupropion, theophylline, camphor |\n| **High anion gap** | Salicylate, iron, toxic alcohol, cyanide, metformin, paracetamol (massive) |",
    investigations: "Draw the level first if it takes no extra time. **Never delay** hydroxocobalamin, atropine, bicarbonate, naloxone or acetylcysteine for a result.",
    treatment: "| Clue | Think | Give |\n| **Slow breathing**, small pupils | Opioid | Naloxone |\n| **Wet lungs**, weak | Organophosphate | Atropine, pralidoxime |\n| **Wide QRS** | TCA, other sodium-channel blocker | Sodium bicarbonate |\n| Slow heart, **low** glucose | Beta-blocker | High-dose insulin, glucagon |\n| Slow heart, **high** glucose | Calcium-channel blocker | Calcium, high-dose insulin |\n| Vomiting, high K⁺, AV block | Digoxin | Digoxin Fab |\n| Fire, very high lactate | Cyanide | Hydroxocobalamin |\n| Brown blood | Methemoglobin | Methylene blue |\n| High anion gap and osmolar gap | Methanol, ethylene glycol | Fomepizole |\n| Paracetamol over the line, or unknown time | Paracetamol | Acetylcysteine |\n| Vomiting, tablets on film, acidosis | Iron | Deferoxamine |\n| Arrest after a nerve block | Local anesthetic | 20% lipid |\n| CO₂ climbs under anesthesia | Malignant hyperthermia | Dantrolene |\n| Glucose keeps falling | Sulfonylurea | Dextrose, octreotide |\n| Seizures that do not stop, TB drugs at home | Isoniazid | Pyridoxine |",
    escalation: "Antidote not in your hospital: call the poison center and start transfer or delivery **while** you support the child.\nCheck now where these are kept: Fab, fomepizole, hydroxocobalamin, lipid, dantrolene, antivenom.",
    pitfalls: "• One dose and walk away: naloxone, methylene blue and Fab can wear off before the poison does.\n• Stopping atropine at large pupils or fast heart. The end point is a **dry chest**.\n• Methylene blue in G6PD deficiency (hemolysis) or with serotonergic drugs.\n• Reading a total digoxin level after Fab: it is meaningless.",
    sources: s(AHA, LAV, SC, HL26, RCHP, RCHI, ASRA),
    extra: [["t-dont", "Do not give", "| Do not give | In | Because |\n| Flumazenil | Mixed or unknown overdose, TCA, epilepsy, long-term use | Seizures you cannot stop |\n| Physostigmine | Wide QRS or suspected TCA | Asystole |\n| Phenytoin | Toxic seizures | Little effect, blocks sodium channels |\n| Succinylcholine | Organophosphate | Paralysis for hours |\n| Nitrites | Smoke with carbon monoxide | Less oxygen carried |\n| Charcoal | Iron, lithium, alcohols, caustics | Does not bind, hides the view |\n| Vomiting, lavage, neutralizer | Caustic | Second burn, perforation |\n| Vasopressin, more local anesthetic, beta-blocker | Local anesthetic toxicity | Worse outcome |\n| Dialysis | Digoxin | Does not remove it |\n| Large boluses | Scorpion lung edema | The heart is failing |"]]
  };
  DEPTH["high-risk-poisonings"] = {
    n: "Calcium by volume:\n>> Drug | Dose\n> Calcium gluconate 10% | 60 mg/kg = 0.6 mL/kg\n> Calcium chloride 10%, central line | 20 mg/kg = 0.2 mL/kg\nOne digoxin Fab vial is 40 mg and binds about 0.5 mg of digoxin.\nSaudi Arabia: Ministry of Health line 937.",
    m: "Write the end point beside each antidote: breathing, dry chest, QRS, perfusion, MetHb.\nWatch for the poison coming back for at least 4–6 h after a short-acting antidote.",
    w: "Antidotes work in four ways: block the receptor, bind the poison, stop it turning toxic, or go around the blocked step.\nKnowing which one tells you whether a repeat dose will help.",
    a: "Record the time of ingestion, the time of the antidote and the effect.\nThen move to the page of the poison for the full plan, dialysis list and stopping rules."
  };

  /* ---------- 3. Paracetamol ---------- */
  addPath("paracetamol-poisoning", T, "Paracetamol Poisoning", "nac2 nac2b nac char d10", {
    presentation: "First 24 h: well, or only vomiting. Day 2–3: liver enzymes rise. Day 3–4: liver failure, then recovery or death.\n**Repeated overdose** for fever is the dangerous one: small child, several days, late arrival.",
    differentials: "• Viral or autoimmune hepatitis\n• Ischemic liver after shock\n• Metabolic disease in the infant\n• Other hepatotoxic drug, mushroom",
    investigations: "Level at **4 h or later**, ALT, AST, INR, creatinine, glucose, gas with lactate.\nLate or unwell: add ammonia, phosphate and bilirubin.\n**Do not plot** on the line: repeated doses, unknown time, or over 24 h. Slow-release needs a second level 4 h later.",
    treatment: "1. **One dose, time known, under 8 h:** take the level at 4 h. On or above the line (**150 mg/L at 4 h**), start acetylcysteine.\n2. **Near or past 8 h** with a toxic dose (see Key numbers): start now, check the level after.\n3. **Unknown time or repeated doses:** no nomogram. Start if **ALT is above 50** or the level is **above 20 mg/L**.\n4. **Any liver injury:** start, even if the level is zero.\n5. **Acetylcysteine:** use one full regimen, **two bags or three**, below. The calculator gives mg and mL.\n6. **Flushing, rash, wheeze:** stop for a short time, antihistamine, restart more slowly. It is not a true allergy and rarely ends treatment.\n7. **Charcoal 1 g/kg (max 50 g)** only for an early, large, single dose in an awake child.",
    escalation: "**Transplant team today:** any encephalopathy, INR 2 or more, or rising lactate, creatinine or ammonia.\n**Hemodialysis (EXTRIP)**, on top of acetylcysteine: level **above 900 mg/L** with altered mental state and acidosis. Without acetylcysteine: above 1000 mg/L, or above 700 mg/L with those signs. Raise the acetylcysteine rate during dialysis.\nLate liver failure is different: CRRT is for ammonia and kidneys, not for the drug.",
    pitfalls: "• A level before 4 h read as safe.\n• Nomogram used for repeated doses.\n• Stopping at 20 h by the clock with ALT still rising.\n• Plasma to “correct” INR in a child who is not bleeding: it hides the trend and adds volume.",
    sources: s(DART, CHIEW, RCHP, XP, HL26),
    extra: [
      ["t-stop", "When to stop acetylcysteine", "Check near the end of the last bag. Stop only when **all four** are true:\n• Paracetamol **below 10 mg/L**\n• INR **below 2**\n• AST and ALT normal, or down 25–50% from the peak\n• The child is clinically well\nIf one is missing, continue at the last bag's rate: 100 mg/kg every 16 h."],
      ["t-alf", "If the liver is failing", "**Definition:** acute injury, no known liver disease, and INR 1.5 or more **with** encephalopathy, or 2.0 or more **without**, not corrected by vitamin K.\n1. Continue acetylcysteine. Do not stop it for transfer.\n2. Prevent low glucose: 10% dextrose in fluids, hourly glucose.\n3. Grade the brain: confused with a flap is grade II. Intubate for grade III–IV.\n4. Rising ammonia: early CRRT.\n5. Plasma and platelets only for bleeding or a procedure, agreed with the transplant team."]
    ]
  }, {
    n: "Toxic single dose: 200 mg/kg or more, or 10 g.\nTreatment line: 150 mg/L at 4 h, 75 at 8 h, 37 at 12 h, 19 at 16 h.\nTransplant warning: pH below 7.3 after fluids, or INR above 6.5 with creatinine above 300 µmol/L and grade III–IV encephalopathy.",
    m: "ALT, INR, creatinine and level near the end of the last bag, then every 12 h if it continues.\nLiver failure: glucose hourly; INR, lactate, ammonia every 6 h; pupils and grade hourly.",
    w: "A small part of paracetamol becomes NAPQI. Glutathione clears it. In overdose glutathione runs out and NAPQI kills liver cells.\nAcetylcysteine refills glutathione. Within 8 h it protects almost completely; later it still helps.",
    a: "Very high level, more than twice the line: ask toxicology about doubling the second bag.\nFamily dosing error: teach mg/kg, interval and the name on combined products.\nDeliberate: mental health review before discharge."
  }, {});

  /* ---------- 4. Salicylate ---------- */
  addPath("salicylate-poisoning", T, "Salicylate Poisoning", "bicS char d10", {
    presentation: "Vomiting, **ringing ears**, fast deep breathing, sweating, fever, confusion.\nGas: respiratory alkalosis **plus** high anion gap acidosis, so the pH can look normal. Young children may show acidosis only.\nSources people forget: oil of wintergreen, muscle rubs, teething gel.",
    differentials: "• DKA\n• Sepsis or pneumonia\n• Toxic alcohol\n• Iron\n• Anxiety or asthma, a common early mistake",
    investigations: "Salicylate level and gas **every 2 h** until both improve on two samples.\nK⁺, glucose, creatinine, urine pH, INR, paracetamol level.\nFilm of the chest if SpO₂ falls: lung edema.",
    treatment: "1. **Refill.** 0.9% saline **10 mL/kg (max 500 mL)**, repeat if dry. Do not overload.\n2. **Alkalinize:**\n- Bolus: sodium bicarbonate **1–2 mmol/kg IV (max 100 mmol)**\n- Then 5% dextrose with bicarbonate 140 mmol/L and KCl 20 mmol/L, at 1.5 × maintenance\n3. **Targets:** urine pH **7.5–8.0**, serum pH 7.45–7.55.\n4. **Potassium above 4 mmol/L.** With low K⁺ the urine will not turn alkaline.\n5. **Glucose** for any confusion or seizure, even if blood glucose is normal: **10% dextrose 5 mL/kg IV (max 250 mL)**.\n6. **Charcoal 1 g/kg (max 50 g)** if awake; ask about repeat doses.\n7. **Avoid the tube if you can.** If you cannot, read below first.",
    escalation: "**Hemodialysis now (EXTRIP), one is enough:**\n• Altered mental state\n• New need for oxygen\n• Standard treatment is failing\n• Level above **100 mg/dL** (7.2 mmol/L), or above **90 mg/dL** (6.5 mmol/L) with poor kidneys\n• pH **7.20 or less**: suggested\nChronic poisoning is severe at much lower levels: treat the child, not the number.",
    pitfalls: "• Sedating the child to “calm” the breathing.\n• Normal ventilator settings after intubation.\n• One falling level read as recovery while pH is falling too: the drug is moving into the brain.\n• mg/L and mg/dL mixed up: 1000 mg/L is 100 mg/dL.",
    sources: s(XS, HL26, "Rogers Textbook of Pediatric Intensive Care, 5th ed., salicylates.", SC),
    extra: [["t-tube", "If you must intubate", "The fast breathing is holding the pH up. Apnea can kill.\n1. Call dialysis **before** the tube.\n2. Bicarbonate **1–2 mmol/kg IV (max 100 mmol)** just before induction.\n3. Best operator, shortest apnea, keep bagging fast.\n4. **Copy the child's own breathing:** high rate, larger volume, watch for trapped air. Aim for the PaCO₂ from before the tube.\n5. Gas at 10 min, then every 30 min."],
      ["t-gas", "Worked gas", "Na 140, Cl 105, HCO₃ 14, PaCO₂ 20.\n• Anion gap = 140 − (105 + 14) = **21**: high gap acidosis.\n• Expected PaCO₂ = 1.5 × 14 + 8 = **29 ± 2**.\n• Measured 20 is lower, so there is a **second** problem: respiratory alkalosis.\n• Both together with ringing ears: **salicylate**."]]
  }, {
    n: "Swallowed at once: 150–300 mg/kg, mild signs; above 500 mg/kg, severe and can be fatal.\nOne teaspoon (5 mL) of oil of wintergreen holds about 7 g of salicylate.\nLevel: treat with alkali above 30–40 mg/dL with symptoms.",
    m: "Every 2 h: level, gas, K⁺, glucose. Hourly: urine pH, urine output, GCS, breathing.\nStop dialysis and alkali only when level, pH and brain are all better.",
    w: "Salicylate drives the breathing center and also uncouples mitochondria: heat, acid and glucose use rise.\nAcid blood turns it into its uncharged form, which enters the brain. Alkaline blood and urine trap it outside.",
    a: "Coated tablets and clumps are absorbed for many hours: keep repeating levels.\nStop bicarbonate if serum pH goes above 7.55 or fluid builds up.\nDeliberate: mental health review."
  }, {});
  LIMITS.bicS = ["Sodium bicarbonate, salicylate", "1–2 mmol/kg IV, then infusion to urine pH 7.5–8.0", "100 mmol", "Dose: Harriet Lane 2026. Cap: usual practice"];

  /* ---------- 5. Toxic alcohols ---------- */
  addPath("toxic-alcohols", T, "Methanol & Ethylene Glycol", "fome bicS d10", {
    presentation: "Looks drunk at first, then **acidosis, fast deep breathing** and coma hours later.\nSources: antifreeze, brake fluid, windscreen washer, illicit alcohol, some perfumes and sanitizers.",
    differentials: "| Alcohol | Organ clue | Gas | Fomepizole |\n| **Methanol** | **Eyes:** blurred, snow-field vision, pink disc | High gap acidosis | Yes |\n| **Ethylene glycol** | **Kidneys:** AKI, low calcium, oxalate crystals | High gap acidosis | Yes |\n| **Isopropanol** | Deep sleep, gastritis, ketones | **No acidosis** | No |\n| **Ethanol** | Low glucose in small children | Mild or none | No |",
    investigations: "Gas, anion gap, **measured** osmolality, lactate, glucose, calcium, creatinine, ethanol, ketones.\n**Early:** osmolar gap high, anion gap normal. **Late:** the reverse. A normal osmolar gap does not exclude it.\nSome gas machines read glycolate as lactate: compare with the laboratory value.",
    treatment: "1. Airway, glucose. Charcoal does not help.\n2. **Fomepizole 15 mg/kg IV over 30 min** on suspicion. Do not wait for the level.\n3. Then 10 mg/kg every 12 h for 4 doses, then 15 mg/kg every 12 h.\n4. **pH below 7.3:** sodium bicarbonate **1–2 mmol/kg IV (max 100 mmol)**, repeat by gas.\n5. **Vitamins:** folic or folinic acid for methanol; thiamine and pyridoxine for ethylene glycol.\n6. No fomepizole: ethanol by toxicology only, with hourly glucose.",
    escalation: "**Dialysis, methanol (EXTRIP):** coma, seizure, **new visual loss**, pH 7.15 or less, anion gap above 24, or acidosis that persists.\n**Dialysis, ethylene glycol:** coma, seizure, AKI, or anion gap above 27.\nDuring dialysis give fomepizole **every 4 h**.",
    pitfalls: "• Waiting for a level that takes days.\n• Low calcium treated by reflex: correct it only for seizures, tetany or a long QT.\n• Missing co-ingested ethanol, which delays the acidosis.",
    sources: s(XM, XE, HL26, SC)
  }, {
    n: "Osmolar gap above 10–15 is suspicious; above 25 is strong.\nStop fomepizole when the level is below 20 mg/dL, pH is normal and the child has no symptoms.\nMethanol dialysis can stop below 200 mg/L (6.2 mmol/L) with improvement.",
    m: "Gas, glucose and gap every 2–4 h. Vision and pupils every shift.\nCreatinine, calcium and urine output for ethylene glycol.",
    w: "The parent alcohol is only a sedative. Alcohol dehydrogenase turns it into the poison: formate harms the retina, oxalate harms the kidney.\nFomepizole blocks the enzyme, so give it before the acidosis.",
    a: "Several patients at once: report it. Illicit alcohol causes outbreaks.\nEye review after methanol. Kidney follow-up after ethylene glycol."
  }, {});

  /* ---------- 6. Sodium-channel blockers ---------- */
  addPath("tca-poisoning", T, "TCA & Sodium-Channel Blockers", "bicT lora norInf lipid char", {
    presentation: "Sleepy, dry, fast heart, then **seizure and wide QRS**, often within 2 h and with little warning.\nSame picture: diphenhydramine, cocaine, flecainide, carbamazepine, propranolol, chloroquine, local anesthetics.",
    differentials: "• High potassium: wide QRS with tall T waves\n• Bundle branch block, old or rate-related\n• Ventricular tachycardia\n• Brugada pattern",
    investigations: "**12-lead ECG now**, then every 15–30 min until stable: QRS, terminal R in aVR, QTc.\nGas, K⁺, Na⁺, ionized calcium, paracetamol level.\nThe ECG predicts seizures and arrhythmia. The drug level does not.",
    treatment: "1. Airway and monitor. Pads on.\n2. **QRS 100 ms or more, arrhythmia or low BP:** sodium bicarbonate **1–2 mmol/kg IV bolus (max 150 mmol)**. Watch the QRS narrow while you push.\n3. **Repeat** every 5 min to effect. Limits: **pH 7.55, Na⁺ 155 mmol/L**.\n4. **Then an infusion:** 5% dextrose with bicarbonate 140–150 mmol/L and KCl 20 mmol/L.\n5. **Seizure:** **lorazepam 0.1 mg/kg IV (max 4 mg)**. Each seizure drops the pH and widens the QRS.\n6. **Low BP after bicarbonate:** norepinephrine.\n7. **Tube:** avoid acidosis. Bicarbonate ready, ventilate fast, aim for pH 7.45–7.55.\n8. Charcoal **1 g/kg (max 50 g)** if early and the airway is safe.",
    escalation: "Still wide or shocked after bicarbonate: lidocaine **1 mg/kg IV (max 100 mg)**, then lipid by toxicology, then **ECMO**.\nPICU for any ECG change, seizure or falling GCS. Prolonged CPR is worthwhile.",
    pitfalls: "• Flumazenil or physostigmine.\n• Phenytoin, procainamide, flecainide, amiodarone.\n• Bicarbonate without potassium: K⁺ falls quickly.\n• Waiting for the level.",
    sources: s(AHA, LAV, SC, HL26, "Woolf AD, Erdman AR, Nelson LS, et al. Tricyclic antidepressant poisoning: an evidence-based consensus guideline for out-of-hospital management. Clin Toxicol. 2007;45(3):203-233. PMID: 17453872."),
    extra: [["t-qrs", "Read the ECG", "| Finding | Meaning |\n| QRS 100 ms or more | Seizure risk. Treat |\n| QRS 160 ms or more | Ventricular arrhythmia risk |\n| Terminal R in aVR 3 mm or more | Sodium-channel block |\n| QTc above 500 ms | Torsades: magnesium, K⁺ above 4 |\n| QRS normal for 6 h, awake | Serious poisoning is unlikely |"]]
  }, {
    n: "Above 5 mg/kg of most tricyclics needs hospital observation, even if well (US poison center guideline).\nIn a small child compare the QRS with the norm for age: infants are usually below 80 ms.",
    m: "Continuous ECG for at least 6 h after the last abnormal trace, and 12–24 h after bicarbonate stops.\nK⁺, ionized calcium, Na⁺ and pH every 2 h on the infusion.",
    w: "The drug blocks the fast sodium channel, so the QRS widens and the beat weakens.\nBicarbonate works twice: sodium overcomes the block, and alkaline pH loosens the drug from the channel.",
    a: "Wean bicarbonate when the QRS has been below 100 ms for several hours, with ECG checks.\nMental health review for deliberate ingestion."
  }, {});

  /* ---------- 7. Cardiac drugs ---------- */
  addPath("cardiac-drug-poisoning", T, "Beta-Blocker, Calcium-Blocker & Digoxin", "cagl cacl hie d10H glucT fab atro epiInf norInf", {
    presentation: "Slow heart and shock after a tablet. A toddler may look well for hours after **slow-release** verapamil or diltiazem.\nCalcium blockers often leave the child **awake** in deep shock.",
    differentials: "| Clue | Think | Note |\n| **Low** glucose, sleepy | **Beta-blocker** | Propranolol: seizures, wide QRS. Sotalol: long QT |\n| **High** glucose, AV block | **Verapamil, diltiazem** | High glucose marks severity |\n| Warm shock, fast or normal rate | **Amlodipine, nifedipine** | Vessels, not pump |\n| Vomiting, **K⁺ up**, AV block or two-way VT | **Digoxin** | Also oleander |\n| Small pupils, sleepy | Clonidine, opioid | Ventilate first |\n| Small pupils, **wet** chest | Organophosphate | Atropine |",
    investigations: "ECG every 15–30 min, glucose, K⁺, ionized calcium, lactate, creatinine.\n**Echo early:** weak pump or open vessels? It chooses the drug.\nDigoxin level at **6 h or later**; earlier is falsely high.",
    treatment: "1. Airway, access, pads. Atropine **0.02 mg/kg IV (max 0.5 mg)**; it often fails.\n2. **Calcium, for a calcium-channel blocker first.** Repeat by ionized calcium:\n>> Line | Give\n> Any line | **Calcium gluconate 10% 60 mg/kg IV (0.6 mL/kg, max 3 g)**\n> Central line | **Calcium chloride 10% 20 mg/kg (0.2 mL/kg, max 1 g)**\n3. **Vasoactive drug now:** epinephrine if the pump is weak, norepinephrine if the vessels are open.\n4. **High-dose insulin early:** steps below. It needs 15–60 min to work.\n5. **Glucagon 0.05 mg/kg IV (max 10 mg)** for a beta-blocker: a bridge. Expect vomiting.\n6. **Wide QRS:** bicarbonate. **Torsades:** magnesium.\n7. **Slow-release and stable:** whole-bowel irrigation by toxicology.",
    escalation: "**VA ECMO early** for shock that persists on insulin and vasoactive drugs. Call before arrest.\nPacing often fails to capture and seldom improves BP. Lipid is a last resort before ECMO.",
    pitfalls: "• Insulin at DKA doses: far too small.\n• Discharge at 6 h after a slow-release tablet: observe 24 h.\n• Fluid after fluid: lung edema.\n• Digoxin: potassium treated alone (Fab lowers it), **calcium** given, or dialysis tried.",
    sources: s(AHA, LAV, SC, "St-Onge M, Anseeuw K, Cantrell FL, et al. Experts consensus recommendations for the management of calcium channel blocker poisoning in adults. Crit Care Med. 2017;45(3):e306-e315. DOI: 10.1097/CCM.0000000000002087. PMID: 27749343.", XD),
    extra: [
      ["t-hdi", "High-dose insulin, step by step", "1. K⁺ above 3 mmol/L first; replace it if lower.\n2. Glucose below 16.7 mmol/L (300 mg/dL): **10% dextrose 5 mL/kg IV (max 250 mL)**.\n3. **Regular insulin 1 unit/kg IV**, then **1 unit/kg/h**.\n4. Raise by 1 unit/kg/h every 15 min to perfusion, up to **10 units/kg/h**. Go slowly in amlodipine or nifedipine poisoning: insulin also opens vessels.\n5. Dextrose about **0.5 g/kg/h**; strong solutions by central line. Keep glucose 5.5–14 mmol/L (100–250 mg/dL).\n6. Glucose every 15 min until steady, then hourly. K⁺ hourly; replace below 3 mmol/L.\n7. Ask pharmacy for concentrated insulin, to avoid fluid overload.\n8. After stopping, glucose can fall for **24 h**: keep the dextrose."],
      ["t-dig", "Digoxin: when to give Fab", "### Give it for any one\n• VT, VF, AV block or slow heart with poor perfusion\n• K⁺ above 5–5.5 mmol/L in **acute** poisoning. The product label for children says above 6\n• Rapid worsening\n### How much\n**The rhythm decides.** Do not wait for the level.\n**Vials:** 1 for each 0.5 mg swallowed, **or** level (ng/mL) × weight (kg) ÷ 100, rounded up. Unknown and critical: 10–20.\nAfter Fab: K⁺ falls fast, heart failure or fast AF may return, and the total level is useless."]]
  }, {
    n: "Insulin here is 10–100 times the DKA rate.\nIonized calcium up to 1.5–2 × the upper normal limit is accepted while treating.\nVerapamil and diltiazem: one adult tablet can kill a toddler.",
    m: "Arterial line. Echo every few hours. Lactate and urine hourly.\nLung sounds and fluid balance: overload is common with insulin and dextrose.",
    w: "Poisoned heart muscle switches from fat to glucose, but calcium blockers also stop insulin release. High-dose insulin lets the heart use glucose and squeeze again.\nDigoxin stops the sodium–potassium pump, so potassium leaks out of cells.",
    a: "Wean vasoactive drugs first, insulin last.\nObserve: immediate-release 6–8 h; slow-release or sotalol 24 h.\nToddler: check whose tablets, and how they are stored."
  }, {});

  /* ---------- 8. Opioids and sedatives ---------- */
  addPath("opioid-sedative-poisoning", T, "Opioid, Clonidine, Baclofen & Sedatives", "nalo naloT naloI naloC flum", {
    presentation: "Quiet child, slow breaths. The question is always **ventilation**, not GCS.\nHidden sources: patches, methadone, cough syrup, grandparents' tablets, tramadol.",
    differentials: "| Drug | Clue | Naloxone? |\n| **Opioid** | Pinpoint, slow breaths | Works |\n| **Clonidine** | Pinpoint, slow heart, wakes when touched | Sometimes, high dose |\n| **Benzodiazepine** | Asleep, vital signs near normal | No |\n| **Barbiturate** | Cold, low BP, deep coma | No |\n| **Baclofen** | Floppy, seizures, slow heart. Can mimic brain death | No |\n| **Valproate, carbamazepine** | High ammonia, or wide QRS | No |",
    investigations: "End-tidal CO₂ shows trouble before SpO₂. Glucose, gas, ECG (methadone: long QT).\nParacetamol level: many opioids come mixed with it. CK if found lying.",
    treatment: "1. **Bag first.** Open the airway and ventilate.\n2. **Apnea or arrest:** naloxone **0.1 mg/kg IV/IO/IM (max 2 mg)**, repeat every 2–3 min.\n3. **Still breathing, on opioids for pain, or dependent:** **1–5 mcg/kg IV (max 100 mcg)**, step by step. Aim for breathing, not full waking.\n4. **Sleeps again:** repeat, then an infusion of **two-thirds of the working dose each hour**. Example: 1.8 mg worked, so run 1.2 mg/h.\n5. **No answer after 10 mg in total:** the diagnosis is wrong or mixed. Tube.\n6. **Clonidine:** touch and support. Naloxone **0.1 mg/kg IV (max 10 mg)** may avoid a tube. Slow heart with good BP needs nothing.\n7. **Benzodiazepine:** support only.",
    escalation: "PICU: naloxone infusion, methadone, patch or slow-release opioid, any need for a tube.\nWatch **at least 24 h** after methadone or buprenorphine, and up to 24 h after a long naloxone infusion stops.",
    pitfalls: "• Judging recovery while the child is being stimulated.\n• Leaving the patch on the skin. Look at the back.\n• Flumazenil for an unknown overdose.\n• Brain-death testing with sedatives on board.",
    sources: s(AHA, SC, HL26, "Seger DL, Loden JK. Naloxone reversal of clonidine toxicity: dose, dose, dose. Clin Toxicol. 2018;56(10):873-879. DOI: 10.1080/15563650.2018.1450986. PMID: 29544366.", XB, "Fuhrman and Zimmerman Pediatric Critical Care, 6th ed., poisoning chapters."),
    extra: [
      ["t-special", "Special situations", "### Rigid chest after fast fentanyl\nSudden high pressure, no chest rise. Hand-ventilate, exclude tube block and pneumothorax, then **rocuronium 1.2 mg/kg IV (max 100 mg)**. Naloxone if you cannot paralyze.\n### Flumazenil\nOnly for **known, single, given-by-us** benzodiazepine with no seizure risk: **0.01 mg/kg IV over 15 s (max 0.2 mg)**. It wears off first.\n### Phenobarbital\nLevel, support, repeated charcoal. Dialysis if coma is prolonged. A fixed 24–48 h wait before brain-death testing is not enough: **measure** the level."],
      ["t-bac", "Baclofen: too much or too little", "| | Too much | Withdrawal |\n| Tone | Floppy | **Rigid**, spasms |\n| Brain | Coma, seizures | Agitated, hallucinating, seizures |\n| Vital signs | Slow, low BP, cold | Fast, high BP, **hot** |\n| Danger | Apnea | Rhabdomyolysis, organ failure |\n| Do | Ventilate, stop or empty the pump by the pump team | **Restore the pump dose urgently.** Benzodiazepine as a bridge. Oral baclofen alone is not enough |\nDialysis: not routine after acute overdose. Consider it in kidney failure with coma."]]
  }, {
    n: "Naloxone lasts 30–60 min. Methadone lasts over 24 h.\nTwo-thirds rule: hourly dose = ⅔ × the dose that worked.",
    m: "Continuous end-tidal CO₂, rate and depth of breathing, not only SpO₂ on oxygen.\nPrecipitated withdrawal: agitation, vomiting, lung edema.",
    w: "Opioids blunt the brain's answer to CO₂, so rate falls before SpO₂ does.\nClonidine acts on alpha-2 receptors in the same brainstem centers, so it looks like an opioid.",
    a: "Lower the infusion step by step, then observe up to 24 h without it.\nToddler with opioid: safeguarding. Family: naloxone kit where available."
  }, {});

  /* ---------- 9. Iron ---------- */
  addPath("iron-poisoning", T, "Iron Poisoning", "defe bolus20 d10", {
    presentation: "| Phase | Time | Picture |\n| 1 | 0–6 h | Vomiting, diarrhea, blood. **No symptoms by 6 h: serious poisoning is unlikely** |\n| 2 | 6–24 h | **Looks better.** A trap |\n| 3 | 12–48 h | Shock, acidosis, coma, bleeding |\n| 4 | 2–3 days | Liver failure |\n| 5 | 2–6 weeks | Stricture, blocked stomach |",
    differentials: "• Gastroenteritis with dehydration\n• Sepsis\n• Salicylate, toxic alcohol\n• Caustic ingestion",
    investigations: "**Elemental** iron per kg: use the calculator.\nSerum iron at **4–6 h**; slow-release again at 6–8 h. Later levels read falsely low.\nGas, glucose, white cells, INR, liver and kidney tests. Film of the abdomen: tablets show, liquid does not.\nFalling bicarbonate is a good stand-in when no level is available.",
    treatment: "1. **Shock:** 0.9% saline **20 mL/kg (max 1000 mL)**, repeat.\n2. **Charcoal does not bind iron.** No lavage.\n3. **Tablets on film and above 60 mg/kg:** whole-bowel irrigation, 30 mL/kg/h by tube until clear, if stable with a safe airway and no bleeding or ileus.\n4. **Deferoxamine 15 mg/kg/h IV.** Do **not** wait for the level if there is shock, coma, severe acidosis or worsening.\n5. **Also** if serum iron is above **90 µmol/L (500 µg/dL)**, or 60–90 with symptoms or tablets on film.\n6. BP falls: slow the infusion, give volume, continue.\n7. After 4 h lower the rate, so that the day's total stays at or below **80 mg/kg**.",
    escalation: "PICU: shock, acidosis, coma or deferoxamine.\nAbove 120 mg/kg with tablets that will not pass: endoscopy or surgery.\nNo urine on deferoxamine: dialysis removes the iron–drug complex, not the iron.",
    pitfalls: "• Sent home in phase 2.\n• Tablet weight used instead of elemental iron.\n• Iron level after deferoxamine: unreliable.\n• Deferoxamine beyond 24 h: lung injury, Yersinia sepsis.",
    sources: s(RCHI, HL26, "Rogers Textbook of Pediatric Intensive Care, 5th ed., iron.", SC)
  }, {
    n: "Elemental iron swallowed:\n>> mg/kg | Expect\n> Below 20 | No symptoms\n> 20–60 | Gut only\n> Above 60 | Systemic\n> Above 120 | Can be fatal\nIron content: sulfate 20%, fumarate 33%, gluconate 12%.\nSerum iron 90 µmol/L = 500 µg/dL.",
    m: "Gas and perfusion hourly. BP every 5 min when deferoxamine starts.\nUrine may turn pink-orange. No color does not exclude iron.\nLiver tests and INR every 12 h for 48 h.",
    w: "Iron burns the gut, then enters cells and stops mitochondria: acid, vasodilation, heart and liver failure.\nDeferoxamine picks up free iron and carries it into urine.",
    a: "Stop deferoxamine when the child is well, acidosis has gone and iron is below 60 µmol/L. Usually 12–16 h.\nTell the family about vomiting at 2–6 weeks: stricture."
  }, {});

  /* ---------- 10. Caustic and battery ---------- */
  addPath("caustic-battery", T, "Caustic & Button Battery", "epiN dexaA ppi rbcMH", {
    presentation: "**Caustic:** drooling, refusal to swallow, vomiting, stridor. A clean mouth **does not** exclude a burnt esophagus.\n**Battery:** often unseen. Drooling, cough, chest pain, noisy breathing, or blood. Any “coin” on film is a battery until proven otherwise.",
    differentials: "• Croup, epiglottitis, anaphylaxis\n• Coin or food bolus\n• Retropharyngeal abscess\n• Upper gut bleeding from another cause",
    investigations: "**Battery:** AP and lateral film, mouth to anus. **Double ring** on AP, **step** on lateral.\n**Caustic:** product and pH, gas, film of chest and abdomen for free air. CT if perforation is possible.\nBattery found after 12 h: CT angiogram **before** removal.",
    treatment: "1. **Airway first.** Stridor, voice change or drooling: early tube with anesthesia and ENT, even if SpO₂ is normal.\n2. Nil by mouth. **No** vomiting, charcoal, lavage, neutralizer or blind tube.\n3. **Battery in the esophagus: remove it now**, within 2 h. Do not wait for fasting.\n4. **While waiting:** honey **10 mL every 10 min, up to 6 doses**, only if over **1 year**, within **12 h**, able to swallow, and with no delay to the OR.\n5. **Battery in the stomach:** symptoms, a magnet, or a large battery in a small child need endoscopy. Otherwise repeat the film.\n6. **Caustic with symptoms:** endoscopy at **12–24 h** once stable. Not if perforated.\n7. Perforation: surgery and antibiotics.",
    escalation: "**Any blood** in the days or weeks after a battery is an aorto-esophageal fistula until proven otherwise. Massive transfusion, cardiothoracic and vascular surgery, OR. Do not send the child for a routine scope.\nPICU: airway swelling, high-grade burn, mediastinitis.",
    pitfalls: "• Waiting for morning to remove a battery.\n• Discharge the day after removal: injury continues.\n• Honey in an infant: botulism.\n• Blind NG tube through a burnt esophagus.",
    sources: s("Mubarak A, Benninga MA, Broekaert I, et al. Diagnosis, management, and prevention of button battery ingestion in childhood: ESPGHAN position paper. J Pediatr Gastroenterol Nutr. 2021;73(1):129-136. DOI: 10.1097/MPG.0000000000003048. PMID: 33555169.", "Schmidt YM, Muensterer O, Wendling-Keim D. The use of honey in button battery ingestions: a systematic review. Front Pediatr. 2023;11:1259780. DOI: 10.3389/fped.2023.1259780. PMID: 37842023. Honey volume: National Capital Poison Center guideline.", "Rogers Textbook of Pediatric Intensive Care, 5th ed., caustic ingestion.", "Fuhrman and Zimmerman Pediatric Critical Care, 6th ed., foreign bodies.")
  }, {
    n: "A battery burns within **2 h**. Worst: 20 mm or larger, new, child below 5 years.\nAlkali burns deep; acid burns the stomach more.\nBleeding from a fistula: most often within 4 weeks, reported later too.",
    m: "Voice, drool and stridor every 15 min at first.\nAfter a battery: watch for blood, cough on drinking (tracheal fistula) and hoarse voice (cord palsy).",
    w: "Saliva closes the circuit between the battery poles. Hydroxide forms at the negative side and dissolves tissue, even if the battery is “dead”.\nInjury goes on after removal because the alkali stays.",
    a: "Mucosal injury near the aorta: stay in hospital, repeat MRI or CT by the surgical team.\nStricture: contrast study at about 3–4 weeks.\nFamily: any blood, return at once."
  }, {});
  LIMITS.epiN = ["Epinephrine, nebulized, airway swelling", "0.5 mL/kg of 1 mg/mL nebulized", "5 mL", "Harriet Lane 2026, croup dose. A bridge to the tube, not a treatment"];
  LIMITS.dexaA = ["Dexamethasone, airway swelling", "0.25–0.5 mg/kg IV every 6 h", "10 mg", "SCCM Comprehensive 3rd ed., airway swelling: 1–2 mg/kg/day. Cap: usual practice. Not proven to prevent stricture"];

  /* ---------- 11. Hot and agitated ---------- */
  addPath("agitated-toxidrome", T, "Hot & Agitated: Dry or Sweaty", "lora midS phys bicT", {
    presentation: "**Dry, red, confused, picking at the air:** antimuscarinic. Antihistamine, TCA, hyoscine, jimson weed.\n**Sweaty, high BP, large pupils:** sympathomimetic. Cocaine, amphetamine, methylphenidate, decongestant, synthetic drugs.",
    differentials: "• Encephalitis, meningitis, sepsis\n• Thyroid storm\n• Withdrawal: alcohol, benzodiazepine, opioid, baclofen\n• Hypoglycemia\n• Psychiatric illness, last",
    investigations: "Core temperature, glucose, ECG, CK, K⁺, Na⁺, creatinine, gas.\nLow sodium with ecstasy. Chest pain: troponin and ECG.\nHead CT if focal, seizing or sudden headache.",
    treatment: "1. Quiet room, hands off where safe. **Restraint without sedation kills.**\n2. **Benzodiazepine, both groups:**\n- **lorazepam 0.1 mg/kg IV (max 4 mg)**, repeat to calm\n- No IV: **midazolam 0.2 mg/kg IM (max 10 mg)**\n3. **Above 39 °C: cool now.** Ice packs, fan and mist, or immersion. Still hot: tube and paralyze with rocuronium.\n4. **QRS 100 ms or more:** sodium bicarbonate **1–2 mmol/kg IV (max 150 mmol)**.\n5. **BP still high after sedation:** nicardipine or phentolamine. **No beta-blocker alone.**\n6. Bladder catheter for the dry child. Fluids for CK above 5000.\n7. **Physostigmine 0.02 mg/kg IV (max 0.5 mg)**, slowly, by toxicology: pure antimuscarinic delirium, **normal QRS**, no TCA. Atropine at the bedside.",
    escalation: "PICU: above 39 °C, seizure, wide QRS, CK above 5000, or repeated sedation.\nTemperature above 41 °C: paralyze and cool. Aim below 38.5 °C within 30 min.",
    pitfalls: "• Antipyretics: they do not work here.\n• Haloperidol early: lowers seizure threshold, stops sweating.\n• Missing clonus. Test both ankles in every hot child.\n• Swallowed packets: film or CT, no endoscopic removal.",
    sources: s(LAV, SC, HL26, "Rogers Textbook of Pediatric Intensive Care, 5th ed., toxidromes."),
    extra: [HOT]
  }, {
    n: "Danger: above 39 °C, CK above 5000 units/L, QRS 100 ms or more, Na⁺ below 125 mmol/L.\nAntimuscarinic delirium can last 24–72 h.",
    m: "Core temperature continuous. CK, K⁺ and creatinine every 6 h.\nECG after each change. Bladder size.",
    w: "Both groups make heat from muscle work. The dry child also cannot sweat, so a lower dose can be as dangerous.\nBlocking beta receptors alone leaves alpha constriction: BP rises, coronary arteries narrow.",
    a: "Calm, cool and normal ECG for 6 h before leaving monitoring.\nAdolescent: substance use and mental health support."
  }, {});

  /* ---------- 12. LAST ---------- */
  addPath("local-anaesthetic-toxicity", T, "Local Anesthetic Toxicity (LAST)", "lipid epiLA lora amio", {
    presentation: "Minutes after a block, epidural or infusion, sometimes hours later.\nAwake: metal taste, ringing ears, twitching, seizure. Asleep: **arrhythmia, wide QRS or arrest is the first sign**.",
    differentials: "• Anaphylaxis\n• High spinal\n• Air or fat embolism\n• Total dose of opioid or sedative\n• Seizure of another cause",
    investigations: "A clinical diagnosis. ECG, gas, glucose, K⁺. Take a level, but do not wait.\nAdd up all doses: surgeon, anesthesiologist and infusion.",
    treatment: "1. **Stop** the local anesthetic. Call for help and the lipid kit.\n2. 100% oxygen, ventilate. Avoid acidosis.\n3. **Seizure:** **lorazepam 0.1 mg/kg IV (max 4 mg)**. No large propofol dose.\n4. **20% lipid 1.5 mL/kg IV over 2–3 min (max 100 mL)**, then **0.25 mL/kg/min**.\n5. **Still unstable:** repeat the bolus once or twice, and double the infusion.\n6. **Arrest:** CPR as usual with **small** epinephrine: **1 mcg/kg IV (max 100 mcg)**. Be ready for a long CPR.\n7. Continue lipid for **15 min** after the heart is stable. Total no more than **12 mL/kg**.",
    escalation: "**Call ECMO or bypass at the first lipid bolus** if the heart is unstable.\nWatch 2 h after a seizure, 4–6 h after any heart effect.",
    pitfalls: "• Vasopressin, calcium blocker, beta-blocker, or lidocaine for the arrhythmia.\n• Propofol used as if it were lipid: it lowers BP.\n• Full epinephrine doses.\n• Stopping CPR early.",
    sources: s(ASRA, AHA, "Harriet Lane Handbook, 2026: LAST checklist.")
  }, {
    n: "Usual upper dose:\n>> Drug | Upper dose\n> Bupivacaine | 2.5 mg/kg\n> Ropivacaine | 3 mg/kg\n> Lidocaine | 5 mg/kg ;; 7 mg/kg with epinephrine\nInfants below 6 months: half the infusion rate.",
    m: "ECG and arterial line. Lipid disturbs laboratory tests: take blood **before** it.\nTriglycerides and amylase the next day.",
    w: "Bupivacaine enters sodium channels fast and leaves slowly, so the heart stops conducting.\nLipid draws the drug out of the heart and carries it to muscle and liver.",
    a: "Report the event. Check pump programming and total daily dose.\nFuture blocks: ultrasound, small test doses, aspiration before each injection."
  }, {});
  LIMITS.epiLA = ["Epinephrine in LAST", "1 mcg/kg IV or less", "100 mcg", "ASRA 2020. Cap: usual practice"];

  /* ---------- 13. PICU drugs ---------- */
  addPath("picu-drug-emergencies", T, "When Our Own Drugs Harm", "cagl prot hocb mblue", {
    presentation: "Sudden change with no new disease? **Read the pumps and the drug chart.**\nCheck units, decimal point, line, rate and kidney function.",
    differentials: "| New problem | Suspect |\n| Lactate up, BP stable | Salbutamol, epinephrine, **propofol**, linezolid, metformin |\n| Lactate up on nitroprusside | **Cyanide** |\n| Floppy, no reflexes | Magnesium, relaxant left over |\n| Blue, SpO₂ near 85% on nitric oxide | Methemoglobin |\n| Slow heart, high K⁺, dark urine | **Propofol infusion syndrome** |\n| Pupil change on heparin | Brain bleed |\n| Rigid chest | Fast fentanyl |",
    investigations: "Gas with co-oximetry, lactate, K⁺, ionized calcium, magnesium, CK, triglycerides, creatinine, ECG, drug level.\nKeep the syringe and the line: the pharmacy can test them.",
    treatment: "| Drug | Signs | Do |\n| **Magnesium** | No reflexes, floppy, slow breaths, low BP | Stop. **Calcium gluconate 60 mg/kg IV (max 3 g)**. Ventilate. Dialysis if no urine |\n| **Propofol** | Acidosis, slow heart, Brugada-like ECG, CK and K⁺ up, fatty plasma | **Stop now.** CRRT, pacing, early ECMO |\n| **Nitroprusside** | Lactate rises, dose creeps up | Stop. **Hydroxocobalamin 70 mg/kg IV (max 5 g)** |\n| **Nitroprusside, days, poor kidneys** | Confusion, seizure: thiocyanate | Stop. Dialysis clears it |\n| **Nitric oxide** | MetHb above 5% | Lower the dose slowly. Methylene blue if severe |\n| **Salbutamol** | Fast breathing, lactate up, but **air entry better** | Reduce salbutamol. Not more |\n| **Heparin, brain bleed** | New drowsiness, pupil, seizure | Stop. **Protamine 1 mg per 100 units** given in the last 2–3 h (max 50 mg). CT, neurosurgery |\n| **Vancomycin overdose** | Level very high, creatinine up | Stop. High-flux hemodialysis if extreme; recheck for rebound |\n| **Fentanyl** | Rigid chest | Relaxant, or naloxone |",
    escalation: "Tell the consultant and pharmacist at once. Poison center for tenfold errors.\nTell the family openly, and report the event.",
    pitfalls: "• Escalating salbutamol because the lactate is high.\n• Long aPTT taken as proof of heparin overdose: check the sample line.\n• Propofol above 4 mg/kg/h or beyond 48 h.\n• Stopping nitric oxide suddenly: rebound pulmonary hypertension.",
    sources: s(AHA, SC, HL26, "Fuhrman and Zimmerman Pediatric Critical Care, 6th ed.", "Vancomycin: small pediatric series and case reports only.")
  }, {
    n: "Magnesium: reflexes weaken at 2–3 mmol/L and disappear at 3–5; above 5 breathing and heart fail.\nPropofol syndrome risk: above 4 mg/kg/h for over 48 h.\nNitroprusside: check thiocyanate after 48 h or from 4 mcg/kg/min; earlier in kidney or liver failure.",
    m: "On propofol: CK, triglycerides and lactate daily. On nitric oxide: MetHb daily.\nOn nitroprusside: lactate every 6 h.",
    w: "Critically ill children have changing kidneys, small volumes and many pumps. A tenfold error is easy and looks like disease.\nBeta-agonists push glucose into lactate without low oxygen.",
    a: "Write a stop date for propofol, nitroprusside and heparin on the day you start.\nShare the case in the unit safety meeting without names."
  }, {});

  /* ---------- Existing pages ---------- */
  var C = PATHWAY_CONTENT;
  C["co-methemoglobinemia"].extra = [SMOKE]; C["cyanide-poisoning"].extra = [SMOKE]; C["serotonin-nms"].extra = [HOT];
  C["malignant-hyperthermia"].extra = [["t-like", "Looks like it, but is not", "| Problem | Clue | Do |\n| **Heat stroke** | Hot weather, exertion, pilgrims, coma. No anesthetic | Rapid cooling. Dantrolene has no proven role |\n| **Muscular dystrophy and succinylcholine** | Boy, sudden **high-potassium arrest**, little fever | Calcium, insulin with dextrose, CPR |\n| **Propofol infusion syndrome** | Days of propofol, slow heart, fatty plasma | Stop propofol, CRRT, ECMO |\n| **Serotonin toxicity** | Clonus | Benzodiazepine, stop the drug |\nA family history of malignant hyperthermia changes the next **anesthetic**. It does not explain a collapse in the heat."]];
  C["organophosphate-poisoning"].extra = [["t-op", "Organophosphate, scorpion or botulism?", "| | Organophosphate | Scorpion | Botulism |\n| Secretions | **Wet** everywhere | Drooling, sweating | **Dry** |\n| Pupils | Small | Often large | Large, slow |\n| Muscle | Fasciculations, then weak | Jerks, restless | Weak from the **face down** |\n| Gut | Diarrhea | Vomiting | **Constipation** |\n| Lung edema | Secretions | **Failing heart** | None |\n| Key drug | Atropine, pralidoxime | Prazosin, dobutamine, antivenom by region | Immune globulin or antitoxin |"]];
  C["scorpion-envenomation"].extra = C["botulism"].extra = C["organophosphate-poisoning"].extra;
  PATHWAYS.forEach(function (p) { if (["scorpion-envenomation", "snake-bite", "botulism"].indexOf(p.id) > -1) p.also = (p.also || []).concat(T); });
  // order inside the section: approach, antidotes, then the poisons
  var first = ["poisoned-child", "high-risk-poisonings", "paracetamol-poisoning", "salicylate-poisoning", "toxic-alcohols", "tca-poisoning", "cardiac-drug-poisoning", "opioid-sedative-poisoning", "organophosphate-poisoning", "agitated-toxidrome", "serotonin-nms", "iron-poisoning", "caustic-battery", "co-methemoglobinemia", "cyanide-poisoning", "local-anaesthetic-toxicity", "malignant-hyperthermia", "picu-drug-emergencies"];
  var tox = PATHWAYS.filter(function (p) { return p.system === T; }).sort(function (a, b) { return first.indexOf(a.id) - first.indexOf(b.id); }), k = 0;
  PATHWAYS.forEach(function (p, i) { if (p.system === T) PATHWAYS[i] = tox[k++]; });

  // pages borrowed from other sections are listed after the poisons
  var mine = PATHWAYS.filter(function (p) { return p.system === T; });
  for (var z = PATHWAYS.length; z--;) if (PATHWAYS[z].system === T) PATHWAYS.splice(z, 1);
  var at = PATHWAYS.findIndex(function (p) { return (p.also || []).indexOf(T) > -1; });
  PATHWAYS.splice.apply(PATHWAYS, [at, 0].concat(mine));

  /* ---------- Calculators ---------- */
  CALC_GROUPS.push({ id: T, name: "Toxicology", icon: "flask" });
  addCalc({ id: "nac-bags", group: T, name: "Acetylcysteine Bags", blurb: "Dose, volume and pump rate for each bag.",
    fields: [field("w", "Weight (kg)", { prefill: "weight" }), pick("r", "Regimen", [["2", "Two bags, 20 h"], ["3", "Three bags, 21 h"]], "2")],
    compute: function (v) { if (!(v.w > 0)) return null; var w = v.w, two = v.r !== "3", u = Math.min(w, two ? 110 : 100), g = function (d) { return r1(d * u, 0).toLocaleString("en-US") + " mg = " + r1(d * u / 200, 1) + " mL of 200 mg/mL"; };
      var B = two ? [[200, 4], [100, 16]] : [[150, 1], [50, 4], [100, 16]], V = w > 40 ? [500, 1000] : w > 20 ? [250, 500] : w >= 10 ? [250, 250] : [100, 100];
      var out = B.map(function (b, i) { return "Bag " + (i + 1) + ": " + g(b[0]) + " over " + b[1] + " h" + (two ? ", made up to " + V[i] + " mL, " + r1(V[i] / b[1], 1) + " mL/h." : "."); });
      return { headline: ["Total", r1(300 * u / 1000, 1) + " g"], lines: out.concat([w > u ? "Dose worked out at " + u + " kg, the ceiling." : "", w < 20 ? "Small child: confirm the volume with pharmacy and count it in the day's fluid." : "", two ? "" : "Bag volumes: by pharmacy.", "Stop only when all four stopping rules are met."].filter(Boolean)) }; },
    formula: "Two bags: 200 mg/kg over 4 h, then 100 mg/kg over 16 h. Three bags: 150 over 1 h, 50 over 4 h, 100 over 16 h.", source: s(RCHP, CHIEW, HL26) });
  addCalc({ id: "paracetamol-line", group: T, name: "Paracetamol Treatment Line", blurb: "Is this level above the line? One dose, known time.",
    fields: [field("t", "Hours since ingestion"), field("c", "Paracetamol level"), pick("u", "Unit", [["mg", "mg/L (µg/mL)"], ["um", "µmol/L"]], "mg")],
    compute: function (v) { if (v.t == null || v.c == null || v.c < 0) return null; if (v.t < 4) return { headline: ["Too early", "Repeat at 4 h"], lines: ["A level before 4 h cannot be read."] }; if (v.t > 24) return { headline: ["Outside the line", "Do not plot"], lines: ["After 24 h treat if the level is measurable or ALT is raised."] };
      var line = 150 * Math.pow(2, -(v.t - 4) / 4), c = v.u === "um" ? v.c * 0.15116 : v.c, on = c >= line;
      return { headline: [on ? "On or above the line" : "Below the line", on ? "Start acetylcysteine" : "No treatment by the line"], lines: ["Line at " + r1(v.t, 1) + " h: " + r1(line, 0) + " mg/L (" + r1(line / 0.15116, 0) + " µmol/L).", "This level: " + r1(c, 0) + " mg/L.", c >= 2 * line ? "More than twice the line: ask toxicology about a larger second bag." : "", "Not valid for repeated doses, unknown time or slow-release tablets."].filter(Boolean) }; },
    formula: "Line = 150 mg/L at 4 h, halving every 4 h. µmol/L × 0.151 = mg/L.", source: s(DART, CHIEW) });
  addCalc({ id: "elemental-iron", group: T, name: "Elemental Iron Swallowed", blurb: "mg/kg from tablets or syrup.",
    fields: [field("w", "Weight (kg)", { prefill: "weight" }), field("n", "Number of tablets, or mL of syrup"), field("mg", "Iron salt in each (mg)", { hint: "The number on the label" }), pick("s", "Label shows", [["0.2", "Ferrous sulfate"], ["0.33", "Ferrous fumarate"], ["0.12", "Ferrous gluconate"], ["1", "Elemental iron already"]], "0.2")],
    compute: function (v) { if (!(v.w > 0) || !(v.n > 0) || !(v.mg > 0)) return null; var t = v.n * v.mg * v.s, d = t / v.w;
      return { headline: ["Elemental iron", r1(d, 0) + " mg/kg"], lines: [r1(t, 0) + " mg in total.", d < 20 ? "No symptoms expected." : d < 40 ? "Gut symptoms only." : d < 60 ? "Gut symptoms; observe and take a level." : d <= 120 ? "Systemic poisoning possible: film, level at 4–6 h, whole-bowel irrigation if tablets show." : "Can be fatal: PICU, toxicology and deferoxamine ready.", "Shock, coma or acidosis: treat whatever the number says."] }; },
    formula: "Tablets × mg of salt × iron share ÷ weight. Sulfate 20%, fumarate 33%, gluconate 12%.", source: s(RCHI, HL26) });
  addCalc({ id: "naloxone-infusion", group: T, name: "Naloxone Infusion", blurb: "From the dose that woke the child.",
    fields: [field("d", "Total dose that worked (mg)"), field("c", "Syringe strength (mg/mL)", { def: 0.04 })],
    compute: function (v) { if (!(v.d > 0) || !(v.c > 0)) return null; var h = v.d * 2 / 3; return { headline: ["Start", r1(h, 2) + " mg/h"], lines: ["Pump: " + r1(h / v.c, 1) + " mL/h at " + v.c + " mg/mL.", "Sleeps again soon after starting: repeat half the working dose, " + r1(v.d / 2, 2) + " mg.", "Titrate to breathing. Keep observing after it stops, up to 24 h."] }; },
    formula: "Hourly rate = ⅔ × effective dose.", source: s(AHA, "Fuhrman and Zimmerman Pediatric Critical Care, 6th ed.") });
  addCalc({ id: "high-dose-insulin", group: T, name: "High-Dose Insulin", blurb: "Beta-blocker or calcium-blocker shock.",
    fields: [field("w", "Weight (kg)", { prefill: "weight" }), field("r", "Rate (units/kg/h)", { def: 1, hint: "1 to 10" }), field("c", "Insulin strength (units/mL)", { def: 10 }), field("x", "Dextrose strength (%)", { def: 20 })],
    compute: function (v) { if (!(v.w > 0) || !(v.r > 0) || !(v.c > 0) || !(v.x > 0)) return null; if (v.r > 10) return { headline: ["Check", "Above 10 units/kg/h"], lines: ["10 units/kg/h is the upper limit."] };
      return { headline: ["Insulin bolus", r1(v.w, 1) + " units"], lines: ["Infusion: " + r1(v.r * v.w, 1) + " units/h = **" + r1(v.r * v.w / v.c, 2) + " mL/h** at " + v.c + " units/mL.", "Dextrose 0.5 g/kg/h: " + r1(0.5 * v.w, 1) + " g/h = **" + r1(50 * v.w / v.x, 1) + " mL/h** of " + v.x + "%.", "Glucose below 16.7 mmol/L first: 10% dextrose " + r1(Math.min(250, 5 * v.w), 0) + " mL.", v.x > 12.5 ? "Above 12.5% dextrose: central line." : "", "Independent double check. This is not a DKA rate."].filter(Boolean) }; },
    formula: "Bolus 1 unit/kg, then 1–10 units/kg/h. Dextrose 0.5 g/kg/h to start.", source: s(AHA, SC) });
  addCalc({ id: "digoxin-fab", group: T, name: "Digoxin Fab Vials", blurb: "From the amount or the level.",
    fields: [field("w", "Weight (kg)", { prefill: "weight" }), field("a", "Amount swallowed (mg)", { hint: "Leave empty if unknown" }), field("l", "Level (ng/mL), 6 h or later", { hint: "nmol/L × 0.78 = ng/mL" })],
    compute: function (v) { var o = []; if (v.a > 0) o.push(["amount", Math.ceil(v.a / 0.5 - 1e-9)]); if (v.l > 0 && v.w > 0) o.push(["level", Math.ceil(v.l * v.w / 100 - 1e-9)]); if (!o.length) return null; var m = Math.max.apply(null, o.map(function (x) { return x[1]; }));
      return { headline: ["Digoxin Fab", m + (m === 1 ? " vial" : " vials")], lines: o.map(function (x) { return "By " + x[0] + ": " + x[1] + "."; }).concat(["Each vial is 40 mg. Rounded up.", "Unknown amount in a critical child: 10–20 vials.", "Watch K⁺ hourly: it falls fast."]) }; },
    formula: "Amount (mg) ÷ 0.5, or level (ng/mL) × weight (kg) ÷ 100.", source: s(AHA) });
})();
