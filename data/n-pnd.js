"use strict";
/* Pain, sedation, neuromuscular blockade, iatrogenic withdrawal and delirium: five chapters, five scores. The weaning plan is in n-wean.js. */
(function () {
  Object.assign(LIMITS, {
    anMor: ["Morphine infusion", "10–30 mcg/kg/h IV", "40 mcg/kg/h", "Harriet Lane 2026 (0.01–0.04 mg/kg/h). Newborn: 10–20 mcg/kg/h"],
    anHm: ["Hydromorphone IV", "0.015 mg/kg IV every 3–6 h", "0.6 mg", "Harriet Lane 2026. Not in newborns", { minAge: 0.0767 }],
    anKet: ["Ketamine infusion, adjunct", "0.1–0.3 mg/kg/h IV", "0.5 mg/kg/h", "PANDEM 2022 (adjunct, no dose stated). Dose: usual practice", { minAge: 0.25 }],
    anMpo: ["Morphine PO", "0.2–0.3 mg/kg PO every 3–4 h", "15 mg", "Harriet Lane 2026 (0.3 mg/kg, from 6 months). Cap: usual practice", { minAge: 0.5 }],
    anOxy: ["Oxycodone PO", "0.1 mg/kg PO every 4–6 h", "5 mg", "Harriet Lane 2026, from 6 months", { minAge: 0.5 }],
    anGab: ["Gabapentin, neuropathic pain", "5 mg/kg PO at night on day 1, then twice, then three times daily", "300 mg", "Harriet Lane 2026"],
    sdPro: ["Propofol infusion, sedation", "1–4 mg/kg/h, below 48 h", "4 mg/kg/h", "PANDEM 2022 (below 4 mg/kg/h and 48 h). Lower limit: usual practice"],
    nmCis: ["Cisatracurium", "0.15 mg/kg IV, then 2–4 mcg/kg/min", "Titrate to train-of-four", "Fuhrman 6th ed. (2.1–3.8 mcg/kg/min on day 1); drug page"],
    nmRoc: ["Rocuronium, maintenance", "0.6 mg/kg IV, then 0.3–0.6 mg/kg/h", "Titrate to train-of-four", "Harriet Lane 2026 (7–12 mcg/kg/min); Fuhrman 6th ed. (0.3–0.8 mg/kg/h)"],
    nmSug: ["Sugammadex, two or more twitches", "2 mg/kg IV", "Actual body weight, no maximum in the references", "Harriet Lane 2026. Rocuronium and vecuronium only"],
    nmSugD: ["Sugammadex, deep block", "4 mg/kg IV", "Actual body weight, no maximum in the references", "Harriet Lane 2026"],
    wdLor: ["Lorazepam, enteral", "0.05 mg/kg PO every 6 h, or by conversion", "2 mg", "Harriet Lane 2026"],
    wdRes: ["Morphine, rescue in withdrawal", "0.05 mg/kg IV or PO", "2 mg", "Rogers 5th ed. Cap: usual practice"],
    wdClo: ["Clonidine, after dexmedetomidine", "2–4 mcg/kg PO every 6 h", "100 mcg", "Liu 2020 (PMID 32461740). Cap: usual practice"],
    wdMet: ["Methadone, enteral, start of wean", "0.05–0.1 mg/kg PO every 8 h, or by conversion", "10 mg", "Fuhrman 6th ed.; Harriet Lane 2026"],
    dlQue: ["Quetiapine, refractory delirium", "0.5 mg/kg PO every 8–12 h", "25 mg", "Median 1.3 mg/kg/day reported in the PICU (PMID 26469214). Starting dose and cap: usual practice"],
    dlRis: ["Risperidone, refractory delirium", "0.25 mg PO once daily below 20 kg, 0.5 mg from 20 kg", "1 mg/day below 20 kg, 2.5 mg/day at 20–45 kg", "Harriet Lane 2026, doses for irritability. Caution below 15 kg"],
    dlHal: ["Haloperidol, refractory hyperactive delirium", "0.01–0.03 mg/kg/day PO, from 3 years", "0.5 mg/day to start", "Harriet Lane 2026, agitation", { minAge: 3 }]
  });

  var PAN = "Smith HAB, Besunder JB, Betters KA, et al. 2022 Society of Critical Care Medicine clinical practice guidelines on prevention and management of pain, agitation, neuromuscular blockade, and delirium in critically ill pediatric patients with consideration of the ICU environment and early mobility (PANDEM). Pediatr Crit Care Med. 2022;23(2):e74-e110. DOI: 10.1097/PCC.0000000000002873. PMID: 35119438.",
    ESP = "Harris J, Ramelet AS, van Dijk M, et al. Clinical recommendations for pain, sedation, withdrawal and delirium assessment in critically ill infants and children: an ESPNIC position statement. Intensive Care Med. 2016;42(6):972-986. DOI: 10.1007/s00134-016-4344-1. PMID: 27084344.",
    HL = "Harriet Lane Handbook, 2026: chapter 6 (analgesia, patient-controlled analgesia, opioid tapering) and formulary.",
    FZ = "Fuhrman and Zimmerman's Pediatric Critical Care, 6th ed., chapters 131 (neuromuscular blocking agents) and 132 (sedation and analgesia).",
    RG = "Rogers' Textbook of Pediatric Intensive Care, 5th ed., chapter 14 (sedation, analgesia, withdrawal, delirium).",
    SBS = "Curley MAQ, Harris SK, Fraser KA, et al. State Behavioral Scale: a sedation assessment instrument for infants and young children supported on mechanical ventilation. Pediatr Crit Care Med. 2006;7(2):107-114. DOI: 10.1097/01.PCC.0000200955.40962.38. PMID: 16446601.",
    RAS = "Sessler CN, Gosnell MS, Grap MJ, et al. The Richmond Agitation-Sedation Scale. Am J Respir Crit Care Med. 2002;166(10):1338-1344. DOI: 10.1164/rccm.2107138. PMID: 12421743.",
    RAK = "Kerson AG, DeMaria R, Mauer E, et al. Validity of the Richmond Agitation-Sedation Scale (RASS) in critically ill children. J Intensive Care. 2016;4:65. DOI: 10.1186/s40560-016-0189-5. PMID: 27800163.",
    SOS = "Ista E, de Hoog M, Tibboel D, et al. Psychometric evaluation of the Sophia Observation withdrawal Symptoms scale in critically ill children. Pediatr Crit Care Med. 2013;14(8):761-769. DOI: 10.1097/PCC.0b013e31829f5be1. PMID: 23962832.",
    WAT = "Franck LS, Harris SK, Soetenga DJ, et al. The Withdrawal Assessment Tool-1 (WAT-1). Pediatr Crit Care Med. 2008;9(6):573-580. DOI: 10.1097/PCC.0b013e31818c8328. PMID: 18838937.",
    PCA = "Smith HAB, Boyd J, Fuchs DC, et al. Diagnosing delirium in critically ill children: validity and reliability of the pCAM-ICU. Crit Care Med. 2011;39(1):150-157. DOI: 10.1097/CCM.0b013e3181feb489. PMID: 20959783.",
    PSC = "Smith HAB, Gangopadhyay M, Goben CM, et al. The Preschool Confusion Assessment Method for the ICU. Crit Care Med. 2016;44(3):592-600. DOI: 10.1097/CCM.0000000000001428. PMID: 26565631.",
    NIP = "Lawrence J, Alcock D, McGrath P, et al. The development of a tool to assess neonatal pain. Neonatal Netw. 1993;12(6):59-66. PMID: 8413140.",
    USE = "Points without a listed source are usual practice.",
    STAR = { star: true };

  /* ================= ANALGESIA ================= */
  addPath("analgesia", "neurology", "Analgesia in the PICU", "anMor morph fentInf fent anHm anKet para ibuP ketoP anMpo anOxy anGab psnal", {
    presentation: `**Assume pain in every ventilated, postoperative or injured child** until a score excludes it.
>> Type | Features
> **Somatic** | Localized, sharp or throbbing ;; Skin, bone, incision
> **Visceral** | Diffuse, cramping ;; Bowel, bladder, pleura
> **Neuropathic** | Burning, electric, allodynia ;; Poor response to opioids
---
• **Heart rate and blood pressure alone do not measure pain.** They are unreliable with vasoactive drugs, beta-blockers and shock.
• Neurologic impairment: ask the caregiver for the child's individual pain behavior, and use the revised FLACC.`,
    differentials: `>> Finding | Consider
> **High score, agitation, SpO₂ falling** | Tube displacement, obstruction, pneumothorax, equipment
> **Pain out of proportion in a limb** | Compartment syndrome, ischemia
> **New abdominal pain or distension** | Ileus, perforation, compartment syndrome, pancreatitis
> **Agitation after a stable analgesic dose** | Withdrawal, delirium, urinary retention, constipation
> **Rising opioid dose without relief** | Neuropathic pain, tolerance, opioid-induced hyperalgesia`,
    investigations: `**No laboratory test confirms pain.** Before prescribing, review:
• Renal function: NSAIDs, morphine metabolites
• Hepatic function: acetaminophen, methadone
• Platelets and bleeding risk: NSAIDs
• **ECG (QTc)** before methadone
• Current opioid and sedative exposure, in mcg/kg/day`,
    treatment: `**Analgesia first, sedation second.** Score, treat, score again.
1. **Score** with the tool for age and communication.
2. **Correct the cause:** tube position, bladder, position, dressing, compartment syndrome, chest drain.
3. **Regular non-opioid** for every patient without a contraindication: **acetaminophen 15 mg/kg PO/IV every 6 h (max 1 g)**.
4. **Add an NSAID** from 6 months, if renal function, platelets and perfusion allow:
- **Ibuprofen 10 mg/kg PO every 6–8 h (max 400 mg)**
- Or **ketorolac 0.5 mg/kg IV every 6–8 h (max 30 mg)**
5. **Moderate to severe pain: IV opioid**, bolus to effect, then infusion:
>> Situation | First choice
> **Stable hemodynamics** | **Morphine 0.05–0.1 mg/kg IV (max 10 mg)** ;; Then 10–30 mcg/kg/h
> **Shock, pulmonary hypertension, asthma, renal failure** | **Fentanyl 1 mcg/kg IV (max 100 mcg)** slowly ;; Then 1–3 mcg/kg/h
> **Morphine intolerance, or renal impairment with caution** | **Hydromorphone 0.015 mg/kg IV (max 0.6 mg)** every 3–6 h
6. **Breakthrough pain, no infusion running:** repeat the bolus to effect. Continuous pain: start an infusion at the rate above.
- **Infusion running:** bolus equal to 1 h of infusion. Increase the rate by 10–20% only after 3 or more boluses in 4 h.
- **Under 6 months:** morphine 0.025–0.05 mg/kg, fentanyl 0.5 mcg/kg, with continuous cardiorespiratory monitoring.
7. **Before a painful procedure:** bolus at the time to peak effect, plus local anesthesia.
8. **Still in pain: add a second mechanism**, not only more opioid: regional block, ketamine, gabapentin for neuropathic pain, dexmedetomidine.
9. **Prevent adverse effects:** laxative from day 1 of opioid, antiemetic, bladder check.
10. **Every day:** can it go to enteral, can it be reduced? After 5 days of opioid, start a weaning plan.`,
    escalation: `• Severe pain after three titrated boluses: senior review, search for a surgical cause.
• Limb pain increasing with passive stretch: **surgical review immediately**.
• Apnea or bradypnea: stop the opioid, ventilate, naloxone.
• Suitable for epidural or regional block, or pain beyond 48 h despite three drug classes: anesthesia or pain service.`,
    pitfalls: `• **Agitation treated with a sedative while pain is not scored.**
• Midazolam or propofol for a painful procedure: no analgesia.
• Morphine infusion in AKI: active metabolites accumulate.
• Ketorolac beyond 5 days, or in hypovolemia.
• **Codeine and tramadol: avoid in children.** Meperidine: neurotoxic metabolite.
• Hydromorphone ordered at a morphine dose: at least fourfold overdose.
• Rapid fentanyl bolus: chest wall rigidity.
• Fentanyl patch or oral methadone for acute pain.
• Fixed combination tablets: acetaminophen counted twice.`,
    sources: [PAN, ESP, HL, FZ, RG, NIP, "Merkel SI, Voepel-Lewis T, Shayevitz JR, Malviya S. The FLACC: a behavioral scale for scoring postoperative pain in young children. Pediatr Nurs. 1997;23(3):293-297. PMID: 9220806.", "Malviya S, Voepel-Lewis T, Burke C, et al. The revised FLACC observational pain tool. Paediatr Anaesth. 2006;16(3):258-265. DOI: 10.1111/j.1460-9592.2005.01773.x. PMID: 16490089.", "The threshold of 3 boluses in 4 h is usual practice.", USE].join("\n"),
    extra: [
      ["painscore", "Pain scoring", `>> Patient | Tool | Treat at
> **Newborn, up to 6 weeks** | NIPS, 0–7 | Above 3
> **2 months to 7 years, or unable to report** | FLACC, 0–10 | 4 or more
> **Cognitive impairment** | Revised FLACC with individual behaviors | 4 or more
> **Ventilated, not communicating** | FLACC or COMFORT-B | FLACC 4 or more
> **From 3 years, cooperative** | Faces scale | 4 or more
> **From 7 years** | Numeric rating, 0–10 | 4 or more
---
• **Self-report takes precedence** when the child is able, reliably from about 6 years.
• **Every 4 h**, before and after each intervention: 15–30 min after an IV dose, 60 min after an enteral dose.
• **Under neuromuscular blockade no behavioral score is valid.** Continue the analgesic infusion and assess heart rate, blood pressure, pupils and lacrimation.`, [["#/score/nips", "check", "NIPS", "Newborn"], ["#/score/flacc", "check", "FLACC", "2 months to 7 years, or nonverbal"], ["#/score/comfortb", "check", "COMFORT-B", "Ventilated child"]]],
      ["opioids", "Opioid comparison", `>> Drug | Dose, timing, use and caution
> **Morphine** | 0.1 mg/kg ;; Onset 5–10 min, lasts 3–4 h ;; Histamine release, hypotension ;; **Avoid in renal failure**
> **Fentanyl** | 1 mcg/kg ;; Onset 1–2 min, lasts 30–60 min ;; Hemodynamic instability ;; Accumulates during infusion
> **Hydromorphone** | 0.015 mg/kg ;; Onset 5–10 min, lasts 3–4 h ;; 4–7 times as potent as morphine
> **Remifentanil** | 0.05–0.3 mcg/kg/min ;; Offset 5–10 min ;; Frequent neurologic examination ;; **Start another analgesic before stopping**
> **Methadone** | Enteral 0.1 mg/kg ;; Lasts 4–24 h ;; Weaning ;; QTc, accumulation over 3–5 days
---
• **Under 6 months: start at 25–50% of the dose**, with continuous cardiorespiratory monitoring.
• Above 50 kg: calculate the first dose on 50 kg.`],
      ["pca", "Patient-controlled analgesia", `**For a child who understands the button, usually from 6 years.** Nurse-controlled below that age, or with disability.
>> Setting | Morphine | Fentanyl
> **Bolus** | 10–30 mcg/kg | 0.5–1 mcg/kg
> **Lockout** | 6–10 min | 6–10 min
> **Basal rate, optional** | 10–30 mcg/kg/h | 0.5–1 mcg/kg/h
> **Maximum in 1 h** | 100–150 mcg/kg | 2–4 mcg/kg
---
• Hydromorphone: bolus 3–5 mcg/kg, lockout 6–10 min, maximum 15–20 mcg/kg/h.
• A basal rate is not routine: it increases the risk of respiratory depression.
• Continue acetaminophen and the NSAID.
• **Only the patient presses the button.** SpO₂ and sedation score throughout, capnography where available.
---
### Conversion of PCA to oral
1. Give the first oral opioid dose.
2. Stop the basal rate 30–60 min later. Reduce the bolus dose by 25–50%.
3. No bolus used for 6 h: discontinue the PCA.`],
      ["adjuvant", "Adjuvants and regional techniques", `>> Option | Use
> **Ketamine 0.1–0.3 mg/kg/h** | Opioid tolerance, severe postoperative or burn pain
> **Dexmedetomidine** | Opioid-sparing, with light sedation
> **Gabapentin 5 mg/kg at night (max 300 mg)**, increased over 3 days | Neuropathic pain, spinal cord or nerve injury
> **Epidural, caudal or nerve block** | Thoracic, abdominal and limb surgery ;; Check coagulation first
> **Lidocaine cream, infiltration** | Every needle procedure
> **Sucrose 24% PO with nonnutritive sucking** | Newborn and young infant, minor procedures
> **Music, positioning, parent present** | Every patient`],
      ["ivpo", "Changing to oral or enteral analgesia", `**Criteria:** tolerating enteral feeds, stable pain score below 4, no major procedure planned.
1. **Add all opioid of the last 24 h:** infusion plus boluses, in mg.
2. **Convert to oral:**
>> From IV | To oral | Factor
> **Morphine** | Morphine | × 3 after short use ;; × 2 after prolonged use
> **Morphine** | Oxycodone | × 2
> **Fentanyl, 100 mcg** | Morphine PO | about 30 mg after short use
3. **Changing to a different opioid: reduce the calculated dose by 25–50%** (incomplete cross-tolerance).
4. **Divide** by the number of daily doses: morphine every 4 h, oxycodone every 4–6 h.
5. **Give the first oral dose, then stop the infusion 30–60 min later.**
6. **Breakthrough:** 10% of the daily oral dose, every 3–4 h as needed.
7. **Continue acetaminophen ± NSAID regularly. Stop the opioid first, the non-opioid last.**
---
**After more than 5 days of opioid infusion do not use this table.** Tolerance makes equianalgesic doses unsafe. Use the weaning plan.
---
• Example, 20 kg: morphine 20 mcg/kg/h = 9.6 mg/day IV. Oral, short use: × 3 = 29 mg/day, or 4.8 mg every 4 h.`, [["#/pathway/withdrawal-weaning", "neurology", "Withdrawal and weaning", "After more than 5 days of infusion"], ["#/calc/wean-plan", "calc", "Weaning plan", "Infusion to enteral, day by day"]]],
      ["opadverse", "Opioid adverse effects", `>> Effect | Action
> **Respiratory depression** | Stop, stimulate, ventilate ;; **Naloxone 1–2 mcg/kg IV every 2 min** ;; Apnea without effective ventilation: 0.1 mg/kg (max 2 mg)
> **Hypotension** | Fluid bolus, change morphine to fentanyl
> **Constipation** | Polyethylene glycol or lactulose from day 1, add a stimulant laxative
> **Pruritus** | Change opioid, low-dose naloxone infusion
> **Nausea** | Ondansetron, check QTc
> **Urinary retention** | Bladder ultrasound, catheter, reduce dose
> **Chest wall rigidity** | Bag-mask ventilation, naloxone, neuromuscular blockade
> **Hyperalgesia** | Reduce the opioid, add ketamine`]
    ]
  }, {
    n: `**Treat at:** FLACC, faces or numeric score 4 or more, NIPS above 3.
**Reassess:** 15–30 min after IV, 60 min after enteral.
**Morphine 10 mg IV ≈ 30 mg PO ≈ fentanyl 100 mcg IV**, for a single dose in an opioid-naive patient.
**Ketorolac:** 5 days at most. **Ibuprofen:** 40 mg/kg/day at most.`,
    m: `Pain score every 4 h, and before and after each intervention.
Continuous SpO₂ and respiratory rate. Capnography in a non-intubated child on an opioid infusion, where available.
Sedation score with every pain score. Daily bowel record.
Creatinine every 24–48 h on an NSAID.`,
    w: `Untreated pain increases catecholamines, oxygen consumption and splinting, and impairs ventilation.
Opioids act at mu receptors in the brain, spinal cord and peripheral tissue. Non-opioids act on prostaglandin synthesis, so the effects are additive.
Infusion for several days desensitizes the mu receptor: more drug is required for the same effect.`,
    a: `Multimodal analgesia reduces the opioid dose and therefore the later withdrawal risk.
Give regular doses, not only as-needed doses, for the first 48 h after surgery.
Discharge from the PICU: state the last opioid dose, the plan to stop, and who reviews it.`
  }, STAR);

  /* ================= SEDATION (keeps the old id so saved links work) ================= */
  addPath("sedation-delirium", "neurology", "Sedation in the PICU", "dex mida psmIV sdPro anKet clon wdLor", {
    presentation: `**Goal: calm, comfortable, arousable and able to breathe with the ventilator.** Deep sedation needs an indication.
>> Target | Indication
> **Light:** SBS 0 to −1, COMFORT-B 11–22 by nursing judgment | **Default**
> **Deep:** SBS −2, COMFORT-B about 10 or below | Severe PARDS, raised ICP, pulmonary hypertensive crisis, open chest, unstable airway
> **Unresponsive:** SBS −3 | Neuromuscular blockade, refractory status epilepticus
---
• **Undersedation:** SBS +1 or above, COMFORT-B 23 or above, asynchrony, movement endangering devices.
• **Oversedation:** no cough with suction, no spontaneous breathing, delayed extubation, hypotension, ileus.`,
    differentials: `**Agitated child: exclude these before increasing sedation.**
>> Group | Check
> **Airway and ventilation** | DOPE: displacement, obstruction, pneumothorax, equipment ;; Hypoxemia, hypercapnia, asynchrony
> **Pain** | Pain score, new procedure, compartment syndrome
> **Discomfort** | Full bladder, constipation, position, hunger, wet diaper
> **Brain** | Seizure, raised ICP, encephalitis
> **Metabolic** | Glucose, sodium, calcium, fever
> **Drugs** | **Withdrawal** (recent reduction), **delirium** (fluctuating inattention), infusion interrupted or line extravasated`,
    investigations: `• Blood gas, glucose and electrolytes in new unexplained agitation.
• **On propofol:** triglycerides, CK, lactate, blood gas and ECG daily.
• **Before dexmedetomidine:** heart rate, AV conduction, other negative chronotropic drugs.
• **EEG** if consciousness fluctuates without explanation, or movement is stereotyped.
• Processed EEG where available, during neuromuscular blockade.`,
    treatment: `**Pain first. Then the lightest sedation that meets today's target.**
1. **Exclude a cause of agitation:** airway, pain, bladder, hypoglycemia, withdrawal, delirium.
2. **Score** with SBS or COMFORT-B (RASS also accepted).
3. **Write today's target** on the order sheet. Default SBS 0 to −1. Review it every day.
4. **Ensure analgesia** before any sedative.
5. **No sedative running and above target: start dexmedetomidine 0.2–1 mcg/kg/h.** Loading dose 0.5–1 mcg/kg over 10 min only if hemodynamically stable.
6. **Infusion running, target not reached: bolus first**, then change the infusion:
>> Step | Drug
> **Bolus** | **Midazolam 0.05 mg/kg IV (max 2 mg)**, repeat after 5 min
> **Add enteral** | Clonidine or lorazepam, if feeds are tolerated
> **Add a second agent** | Ketamine 0.1–0.5 mg/kg/h, or midazolam 0.05–0.12 mg/kg/h
> **Short bridge to extubation** | Propofol 1–4 mg/kg/h, below 48 h
7. **Increase the running infusion only after 3 or more boluses in 4 h**, by 10–20%. At its maximum, start a second agent.
8. **Score after every change**, and at least every 4 h.
9. **Oversedated: reduce the running infusion by 10–20%,** or pause until the target is regained.
10. **Every morning:** is deep sedation still indicated? Which benzodiazepine can stop? Is the child ready for extubation?
11. **Day 5 of infusion:** start the weaning plan.`,
    escalation: `• Target not reached with three drug classes at maximum dose: senior review, search again for pain, withdrawal, delirium and seizure.
• **Propofol with new acidosis, rising lactate, CK or triglycerides, arrhythmia or bradycardia: stop immediately.** Treat as propofol infusion syndrome.
• Bradycardia with poor perfusion on dexmedetomidine: stop the infusion, atropine or epinephrine.
• SBS −2 or −3 without an indication: reduce and document.`,
    pitfalls: `• **No written target:** sedation increases by default.
• Benzodiazepine infusion as first choice: delirium, tolerance, withdrawal.
• Increasing the infusion instead of giving a bolus: the effect is delayed for hours.
• **Daily interruption added to a protocol is not suggested** (PANDEM 2022). Titrate to a target instead.
• Propofol above 4 mg/kg/h or beyond 48 h.
• Dexmedetomidine as the only sedative during neuromuscular blockade: awareness.
• Dexmedetomidine stopped abruptly after 3 days or more: hypertension, tachycardia, agitation.
• Lorazepam infusion: propylene glycol toxicity.
• Etomidate infusion: adrenal suppression. Contraindicated.`,
    sources: [PAN, ESP, SBS, "Ista E, van Dijk M, Tibboel D, de Hoog M. Assessment of sedation levels in pediatric intensive care patients can be improved by using the COMFORT “behavior” scale. Pediatr Crit Care Med. 2005;6(1):58-63. DOI: 10.1097/01.PCC.0000149318.40279.1A. PMID: 15636661.", RAS, RAK, HL, FZ, RG, "The bolus rule of 3 in 4 h and the 10–20% infusion steps are usual practice.", USE].join("\n"),
    extra: [
      ["sedscore", "Sedation scoring", `**One scale per unit, one written target per patient.**
>> SBS | State
> **+2** | Agitated, unsafe, not consolable
> **+1** | Restless, difficult to calm
> **0** | Awake and able to calm
> **−1** | Responsive to gentle touch or voice
> **−2** | Responsive to noxious stimuli only
> **−3** | Unresponsive
---
### Method
1. Observe undisturbed for 2 min.
2. Voice, then gentle touch.
3. No response: planned noxious stimulus, that is tracheal suction or 5 s of nail-bed pressure.
4. Console for up to 5 min if agitated.
---
### COMFORT-B, 6 to 30
>> Total | Interpretation
> **6–10** | Oversedation, unless deep sedation is the target
> **11–22** | Use nursing judgment against the target
> **23–30** | Undersedation or distress
---
• **Every 4 h**, and before and after each bolus or rate change.
• No scale is valid during neuromuscular blockade.`, [["#/score/sbs", "check", "State Behavioral Scale", "Ventilated child, 6 weeks to 6 years"], ["#/score/comfortb", "check", "COMFORT-B", "All ages, ventilated or not"], ["#/score/rass", "check", "RASS", "Also required for pCAM-ICU"]]],
      ["seddrugs", "Sedative comparison", `>> Drug | Infusion, indication and caution
> **Dexmedetomidine** | **0.2–1 mcg/kg/h** ;; **First choice.** Arousable, spontaneous breathing ;; **Avoid:** AV block, bradycardia, shock
> **Midazolam** | **0.05–0.12 mg/kg/h** ;; Seizures, amnesia with blockade ;; **Avoid:** as routine first choice. Accumulates in renal and hepatic failure
> **Propofol** | **1–4 mg/kg/h, below 48 h** ;; Extubation bridge, neurologic wake-up ;; **Avoid:** shock, mitochondrial or fatty acid oxidation disorder, ketogenic diet
> **Ketamine** | **0.1–0.5 mg/kg/h** ;; Bronchospasm, opioid tolerance, hypotension ;; **Avoid:** severe pulmonary hypertension without expert advice
> **Clonidine, enteral** | **3–5 mcg/kg every 6–8 h** ;; Sparing benzodiazepine, change from dexmedetomidine ;; **Avoid:** bradycardia, hypotension
> **Lorazepam, enteral** | **0.05 mg/kg every 6 h (max 2 mg)** ;; Change from midazolam`],
      ["pris", "Propofol infusion syndrome", `**Risk:** above 4 mg/kg/h, beyond 48 h, young age, critical illness with catecholamines or corticosteroids, low carbohydrate intake, mitochondrial disease.
>> Stage | Findings
> **Early** | Unexplained metabolic acidosis, rising lactate ;; Rising triglycerides, lipemic serum ;; Rising CK
> **Late** | Bradycardia, Brugada-like ECG, arrhythmia ;; Rhabdomyolysis, hyperkalemia, AKI ;; Cardiac failure
---
1. **Stop propofol.** Change to midazolam or ketamine.
2. Glucose infusion, treat hyperkalemia, cardiovascular support and pacing.
3. Early CKRT. Early ECMO referral in refractory shock.
---
• **Prevention:** dose and time limits, dextrose-containing fluid, include 0.1 g/mL of lipid in the nutrition calculation.`],
      ["sedwean", "Reducing sedation and extubation", `**Reduce when:** the cause is improving, FiO₂ is falling, no neuromuscular blockade, target SBS 0 to −1.
>> Duration of infusion | Method
> **Below 3 days** | Stop, or reduce by 50% and stop
> **3–5 days** | Reduce by 20% of the starting rate each day
> **Above 5 days** | Convert to enteral, then taper
---
### Order of reduction
1. Neuromuscular blocker.
2. Benzodiazepine.
3. Opioid, alternating with the benzodiazepine.
4. **Alpha2-agonist last.**
---
### Peri-extubation
• Stop long-acting sedatives early. Continue dexmedetomidine through extubation.
• Propofol may replace them for the last 4–12 h, then stop 15–30 min before.
• Required: SBS 0 to −1, cough with suction, spontaneous breathing trial passed.
• Continue analgesia. **Extubation does not end the weaning plan.**`, [["#/pathway/withdrawal-weaning", "neurology", "Withdrawal and weaning", "Conversion, taper, rescue"], ["#/calc/wean-plan", "calc", "Weaning plan", "Printable, day by day"]]],
      ["sedorder", "Daily sedation order", `**Complete at the morning round.**
• ☐ Indication and target: SBS ___ to ___
• ☐ Pain tool and threshold
• ☐ Analgesic, sedative, rate and range
• ☐ Bolus: drug, dose, interval, number before a rate change
• ☐ Minimum heart rate and blood pressure for dexmedetomidine
• ☐ Days of opioid, benzodiazepine and alpha2-agonist: ___ / ___ / ___
• ☐ WAT-1 required? ☐ Delirium screen done?
• ☐ Extubation readiness today?`]
    ]
  }, {
    n: `**Default target:** SBS 0 to −1. **COMFORT-B:** 10 or below oversedation, 23 or above undersedation.
**Dexmedetomidine:** 0.2–1 mcg/kg/**hour**. **Midazolam:** 0.05–0.12 mg/kg/h.
**Propofol:** below 4 mg/kg/h (67 mcg/kg/min) **and** below 48 h.`,
    m: `Sedation score every 4 h, target reviewed daily.
Continuous ECG, SpO₂ and arterial or 5–15 min cuff pressure while titrating.
Record cumulative days of each drug class.
Propofol: triglycerides, CK, lactate and gas daily.`,
    w: `Benzodiazepines and propofol potentiate GABA-A receptors. They cause unconsciousness without analgesia and disturb slow-wave and REM sleep.
Dexmedetomidine acts at alpha2 receptors in the locus coeruleus: arousable sedation with little respiratory depression, and sympatholysis.
Benzodiazepines are the principal modifiable risk factor for delirium.`,
    a: `Protocolized sedation led by the bedside nurse maintains the target with fewer dose increases.
Add clonidine or lorazepam enterally early if several days of sedation are expected.
Mobilize daily: light sedation makes it possible.`
  }, STAR);

  /* ================= NEUROMUSCULAR BLOCKADE ================= */
  addPath("neuromuscular-blockade", "neurology", "Neuromuscular Blockade", "nmCis nmRoc vec mida nmSug nmSugD neost psgly atro", {
    presentation: `**A neuromuscular blocker gives no sedation, no analgesia and no amnesia.**
>> Indication | Detail
> **Severe PARDS** | Asynchrony or harmful pressures despite deep sedation
> **Raised ICP** | Coughing or shivering raising ICP
> **Pulmonary hypertensive crisis** | With deep sedation and analgesia
> **Temperature control** | Shivering not controlled by other measures
> **Open chest or abdomen, ECMO cannulation, critical airway** | Movement would be dangerous
> **Status dystonicus, tetanus** | Refractory rigidity
---
**Depth**
• **Adequate:** no asynchrony, 1–2 twitches of 4.
• **Excessive:** no twitch, or no recovery when paused.`,
    differentials: `**Failure to move or breathe after stopping:**
>> Cause | Clue
> **Residual blockade** | Fade or fewer than 4 twitches ;; Aminosteroid with renal or hepatic failure
> **Residual sedation** | Normal train-of-four, unresponsive
> **Potentiating factor** | Magnesium, aminoglycoside, hypothermia, acidosis, hypokalemia, hypocalcemia
> **ICU-acquired weakness, acute myopathy** | Days of blockade with corticosteroids, CK raised, sensation intact
> **Central event** | Pupils, asymmetry, abnormal reflexes: **urgent imaging**
> **Neuromuscular disease** | Previously undiagnosed myasthenia or myopathy`,
    investigations: `• **Baseline train-of-four before the first dose:** electrode position and current that give 4 twitches.
• Potassium, magnesium, ionized calcium, pH and temperature daily.
• Creatinine and liver function: drug selection.
• **CK twice weekly** if given with corticosteroids or beyond 48 h.
• **EEG** in a patient at risk of seizures: convulsions are not visible.
• Weakness after stopping: train-of-four, CK, then EMG and nerve conduction.`,
    treatment: `**Secure the airway, sedate deeply, then block. Lowest dose, shortest time.**
1. **Confirm the indication** and that ventilation and sedation are already optimized.
2. **Airway secured**, ventilator alarms on, bag and mask at the bedside.
3. **Deep sedation and analgesia first:** SBS −2 to −3, no response to suction. **Opioid plus midazolam infusion.** Dexmedetomidine alone is insufficient.
4. **Record a baseline neurologic examination, pupils and train-of-four.**
5. **Bolus first.** Intermittent doses may be sufficient:
>> Drug | Bolus, then infusion
> **Cisatracurium**, preferred in renal or hepatic failure | **0.15 mg/kg IV** ;; Then 2–4 mcg/kg/min
> **Rocuronium**, rapid onset | **0.6 mg/kg IV** ;; Then 0.3–0.6 mg/kg/h
> **Vecuronium**, stable hemodynamics | **0.1 mg/kg IV (max 10 mg)** ;; Then 0.05–0.1 mg/kg/h
6. **Titrate to 1–2 twitches of 4**, together with clinical effect.
7. **Never reduce sedation or analgesia during blockade.** Tachycardia, hypertension, lacrimation or dilated pupils: give an analgesic and sedative bolus.
8. **Care bundle:** eyes closed and lubricated, repositioning, physiotherapy, thromboprophylaxis assessment.
9. **Pause every 24 h if safe,** until movement returns. Assess neurology, sedation and the need to continue.
10. **Stop as early as possible,** aiming for 24–48 h.
11. **Wait for full recovery before reducing sedation:** 4 equal twitches.`,
    escalation: `• No twitch: stop until 1–2 return, then restart 10–15% lower.
• No spontaneous recovery 2 h after cisatracurium, or 4–6 h after an aminosteroid: check the differential list and senior review.
• **Bradycardia or hyperkalemia after succinylcholine:** treat as hyperkalemic arrest.
• Rising temperature, EtCO₂ and rigidity after a volatile agent or succinylcholine: malignant hyperthermia, dantrolene.
• Escalating dose with 4 twitches: tolerance, then change class.`,
    pitfalls: `• **Awareness during paralysis:** sedation not increased before the first dose.
• Heart rate as the only measure of sedation depth.
• Vecuronium infusion in renal failure: active metabolite, prolonged weakness.
• Blocker continued beyond the indication, combined with high-dose corticosteroid.
• Eye care omitted: corneal ulceration.
• Convulsive seizures concealed.
• Reversal with neostigmine when no twitch is present: ineffective.
• Sugammadex for cisatracurium: no effect.
• Sedation stopped before the blocker has recovered.
• Edema, wrong electrode site or low current read as deep block.`,
    sources: [PAN, FZ, HL, RG, "Recovery times that trigger review and the 24–48 h aim are usual practice.", USE].join("\n"),
    extra: [
      ["tof", "Train-of-four", `**Four stimuli at 2 Hz (over 2 s) to a peripheral nerve. Count the twitches.**
>> Site | Electrodes | Response
> **Ulnar** | Medial wrist | Thumb adduction
> **Facial** | In front of the ear | Eyelid or eyebrow
> **Peroneal** | Below the fibular head | Foot dorsiflexion
---
1. Clean skin, electrodes 2–3 cm apart, negative electrode distal.
2. **Before the drug:** increase the current until all 4 twitches are seen, then use that current.
3. **Adequate sedation first:** the stimulus is painful.
4. Repeat 15 min after a bolus, **1–2 h after a rate change**, then every 4–6 h.
---
>> Twitches | Meaning | Action
> **0 of 4** | Excessive block | Check the electrodes ;; Pause, or reduce 10–15%, repeat in 2 h
> **1–2 of 4** | Target | Continue
> **3–4 of 4, clinical goal met** | Light block | Continue, do not increase
> **3–4 of 4, goal not met** | Insufficient | Bolus of 1 h of infusion, increase 10–15%
> **4 equal, no fade** | Recovered | Sedation may be reduced`],
      ["nmdrugs", "Drug comparison", `>> Drug | Onset, duration, elimination and caution
> **Cisatracurium** | Onset 2–4 min, lasts 30–60 min ;; Hofmann degradation ;; **Organ failure.** Slower in hypothermia
> **Atracurium** 0.4 mg/kg | Onset 2–3 min, lasts 30–40 min ;; Hofmann and ester hydrolysis ;; Histamine release: avoid in asthma
> **Rocuronium** | Onset 1–2 min, about 60 s at 1.2 mg/kg, lasts 30–60 min ;; Hepatic, biliary ;; Reversed by sugammadex
> **Vecuronium** | Onset 2–3 min, lasts 30–40 min ;; Hepatic, with a renally cleared active metabolite ;; Prolonged in infants
> **Succinylcholine** 1–2 mg/kg | Onset below 60 s, lasts 5–10 min ;; Intubation only ;; **Contraindicated:** hyperkalemia, burn or crush after 24 h, myopathy, denervation, malignant hyperthermia
---
### Factors that change the dose
>> Effect | Factor
> **Prolong the block** | Aminoglycosides, clindamycin, magnesium, volatile agents ;; Hypothermia, acidosis, hypokalemia ;; Myasthenia, infancy
> **Shorten the block** | Phenytoin, phenobarbital, carbamazepine ;; Burns after the first days ;; Days of infusion (tolerance)`],
      ["nmsed", "Sedation depth during blockade", `**SBS, COMFORT-B, FLACC, WAT-1 and delirium tools are all invalid.**
1. Reach SBS −2 to −3 **before** the first dose and record the infusion rates.
2. **Do not reduce these rates** while the patient is blocked.
3. Bolus before suction, turning and procedures.
4. Rise of 15–20% in heart rate or blood pressure, lacrimation, mydriasis or sweating: treat as awareness.
5. **Processed EEG** as an adjunct: 50–70 is the usual target. Unreliable with ketamine, below 1 year, or with encephalopathy.
6. Use the daily pause to verify the depth.
7. Talk to the patient and explain every procedure. Tell the family that the child may hear.`],
      ["nmrev", "Stopping and reversal", `**In a sedated ventilated patient allow spontaneous recovery.** Reversal is for early extubation, neurologic assessment or a lost airway.
>> Situation | Reversal
> **Two or more twitches, rocuronium or vecuronium** | **Sugammadex 2 mg/kg IV**
> **Deep block, 1–2 post-tetanic counts, rocuronium or vecuronium** | **Sugammadex 4 mg/kg IV**
> **Cannot intubate, cannot oxygenate after rocuronium 1.2 mg/kg** | Sugammadex 16 mg/kg IV ;; Do not delay front-of-neck access
> **Cisatracurium or atracurium, two or more twitches** | **Neostigmine 0.05 mg/kg IV (max 5 mg)** ;; **With glycopyrrolate 0.01 mg/kg IV (max 0.2 mg)** or atropine 0.02 mg/kg (max 0.5 mg)
---
### Ready to reduce sedation
• 4 equal twitches without fade
• Spontaneous movement and cough
• Older child: head lift for 5 s. Infant: sustained leg lift
---
### Next steps
1. Reduce sedation to the new target.
2. Resume SBS, pain and delirium scores.
3. Infusion beyond 5 days: start the weaning plan. Most of these patients are opioid-tolerant.`],
      ["nmweak", "Prolonged weakness", `>> Feature | Residual blockade | Acute myopathy
> **Onset** | Immediately after stopping | After days, often with corticosteroids
> **Train-of-four** | Fade or absent | Normal, or low amplitude
> **CK** | Normal | Often raised
> **Sensation, eye movement** | Intact | Intact
> **Course** | Hours to a few days | Weeks to months
---
1. Stop the blocker and all potentiating drugs.
2. Correct potassium, calcium, magnesium, pH and temperature.
3. Consider reversal if twitches are present.
4. Persistent beyond 24 h: CK, EMG and nerve conduction, neurology consultation.
5. Early rehabilitation, minimize corticosteroid, nutrition, plan for slow ventilator weaning.`],
      ["nmcare", "Care bundle", `**Every shift:**
• ☐ Eyes closed passively, lubricant every 2–4 h, cornea inspected
• ☐ Reposition every 2 h, pressure points inspected
• ☐ Passive range of motion, splints
• ☐ Oral care, suction (cough is absent)
• ☐ Bladder and bowel
• ☐ Disconnection and apnea alarms on
• ☐ Train-of-four recorded
• ☐ Sedation and analgesia infusions running, line patent
• ☐ Pupils every hour in brain injury
• ☐ Sign at the bedside: “Paralyzed, may be aware”
**Every day:** indication, pause, thromboprophylaxis, stop date.`]
    ]
  }, {
    n: `**Target:** 1–2 twitches of 4, with clinical effect.
**Adjust:** infusion by 10–15%, repeat train-of-four after 2 h.
**Recovery after stopping:** cisatracurium about 15–35 min, rocuronium about 25–45 min, vecuronium 1–3 h or longer.`,
    m: `Train-of-four every 4–6 h, and 1–2 h after a rate change.
Heart rate, blood pressure and pupils hourly.
Temperature: the child cannot shiver.
Ventilator disconnection alarm active at all times.`,
    w: `Nondepolarizing agents compete with acetylcholine at the motor end plate. Twitches disappear in sequence as more receptors are occupied.
Loss of movement reduces oxygen consumption, chest wall resistance and asynchrony. It also reduces secretion clearance and functional residual capacity.
Immobility, corticosteroids and inflammation contribute to myopathy.`,
    a: `Try deeper sedation and ventilator adjustment first: many patients then need only single doses.
Allergic reaction in the PICU after a blocker: anaphylaxis treatment, tryptase, record the agent.
Rapid sequence intubation doses are in the airway chapter.`
  });

  /* ================= WITHDRAWAL AND WEANING ================= */
  addPath("withdrawal-weaning", "neurology", "Iatrogenic Withdrawal & Weaning to Oral", "wdMet wdLor wdClo wdRes psmIV anMpo", {
    presentation: `**Suspect withdrawal in any new agitation after a reduction, after 3–5 days of infusion.**
>> System | Signs
> **Central nervous** | Agitation, tremor, startle, increased tone, insomnia, high-pitched cry, seizures, hallucinations
> **Gastrointestinal** | Vomiting, diarrhea, feed intolerance
> **Autonomic** | Tachycardia, hypertension, tachypnea, fever, sweating, yawning, sneezing, mottling
---
>> Class | Onset and predominant signs
> **Opioid** | Morphine 6–12 h, fentanyl within hours, methadone 36–48 h ;; Peak 2–4 days, lasts 7–14 days ;; **Signs:** vomiting, diarrhea, yawning, sneezing, sweating
> **Benzodiazepine** | 1 day to more than 1 week ;; **Signs:** agitation, tremor, **seizures**, hallucinations
> **Alpha2-agonist** | Within 24–48 h ;; **Signs: hypertension, tachycardia**, agitation`,
    differentials: `**Withdrawal is a diagnosis of exclusion.**
>> Alternative | Discriminator
> **Sepsis** | Fever, raised inflammatory markers, poor perfusion
> **Pain** | Pain score falls with a single analgesic dose
> **Delirium** | Fluctuating inattention, sleep-wake reversal. May coexist
> **Hypoxemia, hypercapnia** | Gas, airway assessment
> **Hypoglycemia, hypocalcemia, hyperthyroidism** | Laboratory tests
> **Seizure, raised ICP** | EEG, pupils, imaging
> **Drug effect** | Serotonin syndrome, anticholinergic toxicity, beta-agonist
> **Gastroenteritis, C. difficile, feed intolerance** | Diarrhea without neurologic signs`,
    investigations: `• Glucose, sodium, ionized calcium, magnesium, blood gas.
• Infection screen if febrile. **Do not attribute fever to withdrawal alone.**
• **ECG with QTc before methadone,** after 3–5 days, and after a dose increase or a second QT-prolonging drug.
• Creatinine and liver function: accumulation of methadone, clonidine and lorazepam.
• EEG if seizures are suspected.`,
    treatment: `**Convert, stabilize for 24–48 h, then reduce one drug class at a time.**
1. **Identify risk:** opioid or benzodiazepine infusion for 5 days or more, 3 or more drug classes, high cumulative dose, age under 6 months.
2. **Choose the route:**
>> Duration | Method
> **Below 3 days** | Reduce by 50%, then stop. Observe 24 h
> **3–5 days** | IV taper: 20% of the starting rate daily
> **Above 5 days** | **Convert to enteral, then taper**
3. **Convert** (calculator at the top of this page). First enteral dose with the infusion still running:
>> Infusion | Enteral drug
> **Fentanyl or morphine** | **Methadone every 8 h**, start at 0.1 mg/kg/dose or less (max 10 mg)
> **Midazolam** | **Lorazepam every 6 h** (max 2 mg/dose)
> **Dexmedetomidine** | **Clonidine 2–4 mcg/kg every 6 h** (max 100 mcg)
4. **Withdraw the infusion:** after enteral dose 2 reduce 50%, after dose 3 reduce 50% again, **after dose 4 stop**.
5. **Stabilize 24–48 h** at the same enteral dose. Use rescue doses and score.
6. **Taper by 10–20% of the original dose:** daily after a short exposure, every 48 h after more than 10 days.
7. **Two classes: alternate the days.** Never reduce both on the same day. **Clonidine last.**
8. **WAT-1 at least every 12 h,** until 72 h after the last dose.
9. **WAT-1 3 or more, or SOS 4 or more:** see “Withdrawal present”.
10. **At the lowest dose lengthen the interval:** every 6 → 8 → 12 → 24 h, then stop.
11. **Give a written plan** at PICU transfer and discharge.`,
    escalation: `• **Seizure during a benzodiazepine taper:** IV benzodiazepine, return to the previous dose, EEG.
• **Hypertensive crisis after dexmedetomidine or clonidine:** restart the drug. **Avoid a beta-blocker alone.**
• QTc above 500 ms on methadone: stop or reduce, correct potassium and magnesium, change opioid, cardiology.
• Somnolence or bradypnea 2–5 days after starting methadone: accumulation. Hold the dose, naloxone if required, monitored bed.
• Two failed reductions: pain or pharmacy service, longer taper.`,
    pitfalls: `• **Methadone converted by a morphine equianalgesic table:** serious overdose. Use a tolerance-specific ratio with a dose cap.
• **Rising sedation on day 3–5 of methadone overlooked.** Steady state takes up to 5 days.
• Infusion stopped before the enteral drug is effective.
• Infusion continued at full rate after enteral dose 4: combined respiratory depression.
• Opioid and benzodiazepine reduced on the same day.
• Percentage taken from the current dose instead of the **original** dose.
• As-needed boluses not counted in the daily total.
• Lorazepam prescribed at the midazolam dose.
• **Clonidine in mg instead of mcg:** thousandfold error.
• Clonidine stopped abruptly: rebound hypertension.
• WAT-1 stopped at PICU transfer.
• Enzyme inducers (phenytoin, phenobarbital, rifampin) lower methadone levels. Azoles raise them.`,
    sources: [PAN, WAT, SOS, "Tobias JD. Tolerance, withdrawal, and physical dependency after long-term sedation and analgesia of children in the pediatric intensive care unit. Crit Care Med. 2000;28(6):2122-2132. DOI: 10.1097/00003246-200006000-00079. PMID: 10890677.", "Siddappa R, Fletcher JE, Heard AMB, et al. Methadone dosage for prevention of opioid withdrawal in children. Paediatr Anaesth. 2003;13(9):805-810. DOI: 10.1046/j.1460-9592.2003.01153.x. PMID: 14617122.", "Dervan LA, Yaghmai B, Watson RS, Wolf FM. The use of methadone to facilitate opioid weaning in pediatric critical care patients: a systematic review. Paediatr Anaesth. 2017;27(3):228-239. DOI: 10.1111/pan.13056. PMID: 28109052.", "Walters RA, Izquierdo M, Rodriguez JC, et al. Iatrogenic opiate withdrawal in pediatric patients: implementation of a standardized methadone weaning protocol. J Pharm Pract. 2021;34(3):417-422. DOI: 10.1177/0897190019875613. PMID: 31530073.", "Warrington SE, Collier HK, Himebauch AS, Wolfe HA. Evaluation of IV to enteral benzodiazepine conversion calculations in a pediatric intensive care setting. Pediatr Crit Care Med. 2018;19(11):e569-e575. DOI: 10.1097/PCC.0000000000001687. PMID: 30080777.", "Liu J, Miller J, Ferguson M, et al. The impact of a clonidine transition protocol on dexmedetomidine withdrawal in critically ill pediatric patients. J Pediatr Pharmacol Ther. 2020;25(4):278-287. DOI: 10.5863/1551-6776-25.4.278. PMID: 32461740.", "Heifner AL, Lam WM, Lee M, et al. Tiered approach to clonidine dosing to prevent dexmedetomidine withdrawal in children. J Pediatr Pharmacol Ther. 2026;31(3):399-406. DOI: 10.5863/JPPT-25-00044. PMID: 42267059.", HL, FZ, RG, "Alternating days for two classes, dose caps and the clonidine taper intervals are usual practice.", USE].join("\n"),
    extra: [
      ["watscore", "Withdrawal scoring", `**Start on the first day of weaning. Continue until 72 h after the last dose.** At least every 12 h, and before each reduction.
>> Tool | Positive | Note
> **WAT-1** | **3 or more** of 12 | Opioid and benzodiazepine ;; Needs the SBS
> **SOS** | **4 or more** of 15 | Opioid and benzodiazepine ;; Observation over 4 h
> **Alpha2-agonist** | No specific tool | Unexplained hypertension or tachycardia, plus WAT-1
> **Newborn exposed in utero** | Finnegan or local tool | Not for iatrogenic withdrawal
---
• Score at rest first, then during routine care.
• **Before treating a positive score, exclude pain, hypoxemia, infection and hypoglycemia.**
• Invalid during neuromuscular blockade.`, [["#/score/wat1", "check", "WAT-1", "Every 12 h during the wean"], ["#/score/sos", "check", "SOS", "Sophia Observation withdrawal Symptoms"], ["#/score/sbs", "check", "State Behavioral Scale", "Required for WAT-1"]]],
      ["convert", "Infusion to enteral conversion", `**Total daily dose = infusion + all boluses over 24 h.**
---
### Fentanyl to methadone
1. Fentanyl in mg/day = rate (mcg/kg/h) × weight × 24 ÷ 1000.
2. **× 2.5** = methadone in mg/day. Use **× 1** if somnolent, at risk of apnea, or with hepatic impairment.
3. Divide by 3, give every 8 h. **At most 0.1 mg/kg/dose to start (max 10 mg).**
---
### Morphine to methadone
1. Morphine IV in mg/day **× 0.25** = methadone in mg/day. Cautious start: **× 0.1**.
2. Divide by 3, every 8 h. Same limits.
---
### Morphine IV to morphine PO
1. Morphine IV in mg/day **× 2** = oral mg/day, after prolonged use.
2. Divide by 6, every 4 h.
---
### Midazolam to lorazepam
1. Midazolam in mg/day **÷ 8** = lorazepam in mg/day.
2. Divide by 4, every 6 h. **Max 2 mg/dose.**
---
### Dexmedetomidine to clonidine
1. **2 mcg/kg every 6 h.** Rate above 1 mcg/kg/h, or withdrawal at the lower dose: up to 4 mcg/kg.
2. **Reduce dexmedetomidine by 25% of the starting rate with each clonidine dose.** Stop after dose 4.
3. Hold clonidine for bradycardia or hypotension for age.
---
### Pentobarbital to phenobarbital
>> Pentobarbital | Phenobarbital load IV
> **1–2 mg/kg/h** | 8 mg/kg
> **2–3 mg/kg/h** | 15 mg/kg
> **3–4 mg/kg/h** | 20 mg/kg
• Stop pentobarbital. Give half the load at 6 h and half at 12 h.
• Maintenance from 18 h: one-third of the load every 12 h. Enteral after 24 h of stability.
• Then reduce 10–20% **weekly**. Follow serum levels.`, [["#/calc/wean-plan", "calc", "Weaning plan calculator", "Doses, overlap and day-by-day taper, printable"]]],
      ["overlap", "Overlap: when to reduce the infusion", `>> Enteral dose | Opioid or midazolam infusion | Dexmedetomidine
> **1** | 100% | 75%
> **2** | **50%** | 50%
> **3** | **25%** | 25%
> **4** | **Stop** | Stop
---
• Reduce after the dose has had time to be absorbed, about 1 h.
• **WAT-1 3 or more during overlap:** rescue dose, hold the infusion at the present rate until the next enteral dose.
• **SBS −2 or below, or bradypnea:** go to the next infusion step immediately. Do not give the next enteral dose until reassessed.
• Rescue on day 1: **morphine 0.05 mg/kg IV or PO (max 2 mg)**, every 2–4 h.
• More than 3 rescue doses in 24 h: increase the methadone dose by 10–20% the next day.`],
      ["taper", "Taper schedule", `**Every percentage refers to the original stabilized dose.**
>> Exposure | Step | Approximate length
> **5–10 days** | 20% daily, one class | 5 days
> **More than 10 days** | 10% daily, one class ;; 10% every 48 h if two classes | 10–20 days
> **More than 4 weeks, or failed wean** | 5–10% every 48–72 h | Several weeks
---
### Two classes, alternating
>> Day | Methadone | Lorazepam
> **1** | −10% | Same
> **2** | Same | −10%
> **3** | −10% | Same
> **4** | Same | −10%
---
### Clonidine, last
>> Days | Dose
> **1–2** | 50% of the dose, every 6 h
> **3–4** | Same dose, every 8 h
> **5–6** | Same dose, every 12 h
> **7–8** | Same dose, every 24 h, then stop
---
### Conditions for each reduction
• WAT-1 below 3 for 24 h, not more than 1–2 rescue doses
• No major procedure, extubation or transfer on the same day
• Heart rate and blood pressure in range`],
      ["wdpresent", "Withdrawal present", `**WAT-1 3 or more, or SOS 4 or more, and other causes excluded.**
1. **Quiet environment:** low light, swaddling, small frequent feeds, parent present.
2. **Rescue dose of the class last reduced:**
>> Class | Rescue
> **Opioid** | **Morphine 0.05 mg/kg IV or PO (max 2 mg)**
> **Benzodiazepine** | **Midazolam 0.05 mg/kg IV (max 2 mg)** or an extra enteral lorazepam dose
> **Alpha2-agonist** | Extra clonidine dose, or resume dexmedetomidine
3. **Repeat the score after 1 h.**
4. **Still positive, or a third rescue in 24 h: return to the last effective dose.**
5. **Hold the wean for 24–48 h.** Then resume with half the previous step.
6. **Persistent: add clonidine 2 mcg/kg every 6 h,** if blood pressure allows.
7. Seizure, dehydration, or hypertension with organ effect: treat as an emergency, and return to the IV infusion.`],
      ["wdhand", "Transfer and discharge", `**Withdrawal frequently appears after PICU transfer.**
• ☐ Written taper with calendar dates and doses **in mg and in mL**, with the concentration
• ☐ Last dose reduced, and next reduction
• ☐ Rescue drug, dose and threshold
• ☐ WAT-1 frequency and the person who responds
• ☐ QTc date and result
• ☐ Interacting drugs reviewed
• ☐ Methadone started within 5 days: continuous SpO₂ monitoring on the ward
• ☐ Home taper only at a stable low dose, one drug, caregiver taught, naloxone and a telephone contact provided`]
    ]
  }, {
    n: `**WAT-1:** 3 or more. **SOS:** 4 or more.
**Methadone start:** 0.1 mg/kg/dose or less, max 10 mg. Steady state up to 5 days.
**Infusion off** after the fourth enteral dose.
**Dexmedetomidine withdrawal is likelier** after 3–4 days of infusion or at a high cumulative dose.`,
    m: `WAT-1 or SOS every 12 h, until 72 h after the last dose.
SpO₂ and respiratory rate continuously for the first 5 days of methadone.
Blood pressure and heart rate before each clonidine dose.
QTc at baseline, day 3–5 and after each increase.`,
    w: `Continuous exposure desensitizes and internalizes mu receptors and uncouples GABA-A receptors. Removal causes noradrenergic and glutamatergic hyperactivity.
Methadone has high oral bioavailability, a long variable half-life and NMDA antagonism, so tolerance is partly reversed and its relative potency increases with exposure.
Clonidine and dexmedetomidine suppress locus coeruleus output.`,
    a: `Published methadone conversions differ several-fold
This chapter uses the pediatric fentanyl ratio of 2.5, capped at 0.1 mg/kg per starting dose, then corrects with rescue doses
Methadone unavailable: enteral morphine every 4 h with the same taper.
Diazepam is an alternative to lorazepam, but has a long-acting active metabolite.
Prevention: fewest classes, light target, early alpha2-agonist and regional analgesia.`
  }, STAR);

  /* ================= DELIRIUM ================= */
  addPath("delirium", "neurology", "Delirium in the PICU", "dex dlQue dlRis dlHal", {
    presentation: `**Acute, fluctuating disturbance of attention and awareness, caused by illness or treatment.**
>> Subtype | Appearance
> **Hypoactive**, often overlooked | Quiet, withdrawn, reduced interaction, slow response
> **Hyperactive** | Restless, inconsolable, removing devices, hallucinating
> **Mixed** | Alternates within hours
---
**Early signs by age**
• **Infant:** no eye contact, gaze not following, not consoled by the parent, reversed sleep.
• **Child:** disoriented, cannot follow a simple task, purposeless picking, new fear.
• **Parent's statement “this is not my child”** is a warning sign.`,
    differentials: `**Causes: I WATCH DEATH**
>> Letter | Cause and check
> **I** Infection | Sepsis, meningitis, encephalitis
> **W** Withdrawal | Opioid, benzodiazepine, alpha2-agonist: WAT-1
> **A** Acute metabolic | Sodium, glucose, calcium, acidosis, liver, urea
> **T** Trauma | Head injury, burns, surgery, pain
> **C** CNS disease | Seizure, stroke, tumor, PRES
> **H** Hypoxia | Hypoxemia, anemia, low cardiac output
> **D** Deficiencies | Thiamine, B12
> **E** Endocrine | Thyroid, adrenal, glucose
> **A** Acute vascular | Hypertensive encephalopathy, thrombosis
> **T** Toxins, drugs | **Benzodiazepine, anticholinergic, corticosteroid**
> **H** Heavy metals | Exposure history`,
    investigations: `• **medication chart first:** benzodiazepine, anticholinergic (diphenhydramine, glycopyrrolate, atropine), corticosteroid, opioid.
• Glucose, blood gas, electrolytes, calcium, magnesium, urea, liver function, ammonia if indicated.
• Infection screen by clinical findings.
• **WAT-1 and pain score at the same time.**
• EEG: unexplained fluctuation, or suspected nonconvulsive seizures.
• Imaging and lumbar puncture: focal signs, new coma, fever without source.
• **Before an antipsychotic:** ECG with QTc, potassium, magnesium, calcium.`,
    treatment: `**Treat the cause, stop the contributing drugs, restore sleep and orientation. Antipsychotic last.**
1. **Screen every patient** arousable to voice (SBS −1 or above, RASS −3 or above), twice daily from admission.
2. **Positive screen:** confirm at the bedside, note the subtype.
3. **Search for the cause** with I WATCH DEATH. Correct hypoxemia, hypotension, pain, fever and glucose first.
4. **Review drugs today:**
>> Drug | Action
> **Benzodiazepine** | Reduce and stop. **After 5 days or more: taper**
> **Need for sedation** | Dexmedetomidine 0.2–1 mcg/kg/h
> **Anticholinergic** | Stop or replace
> **Opioid** | Lowest effective dose, add non-opioids
> **Corticosteroid** | Lowest dose, morning dosing
5. **Start the nonpharmacologic bundle** (below) for every patient.
6. **Lighten the sedation target.** Assess extubation, and remove catheters and restraints.
7. **Withdrawal may coexist:** WAT-1 3 or more, treat this first.
8. **Rescreen every 12 h.**
9. **Severe, refractory, and dangerous to the patient:** consider an antipsychotic with psychiatry or senior approval. Not for prevention, and not for routine treatment.
10. **Stop the antipsychotic before PICU transfer,** or write a stop date.`,
    escalation: `• Danger to the airway or lines: one-to-one observation, dexmedetomidine, senior review.
• Persistent beyond 48–72 h despite the bundle: child psychiatry, neurology, repeat the search for a cause.
• **New focal signs, fluctuating coma or rigidity with fever:**
- Urgent imaging, EEG
- Consider encephalitis, neuroleptic malignant syndrome or serotonin syndrome
• QTc 500 ms or more, or a rise of 60 ms: stop the antipsychotic.
• Dystonia after haloperidol: stop, and give diphenhydramine or benztropine.`,
    pitfalls: `• **A quiet child recorded as “settled”:** hypoactive delirium not screened.
• **Midazolam for delirium agitation:** worsens it.
• Abrupt benzodiazepine cessation in a dependent patient: withdrawal seizures.
• Diphenhydramine used as a hypnotic.
• Antipsychotic without ECG, or combined with methadone, ondansetron or macrolide.
• Antipsychotic continued after discharge without an indication.
• CAPD scored without reference to developmental baseline.
• Screening a patient at SBS −2 or below: result not valid.
• Physical restraint as first treatment.`,
    sources: [PAN, ESP, "Traube C, Silver G, Kearney J, et al. Cornell Assessment of Pediatric Delirium. Crit Care Med. 2014;42(3):656-663. DOI: 10.1097/CCM.0b013e3182a66b76. PMID: 24145848.", "Silver G, Kearney J, Traube C, Hertzig M. Delirium screening anchored in child development: the Cornell Assessment for Pediatric Delirium. Palliat Support Care. 2015;13(4):1005-1011. DOI: 10.1017/S1478951514000947. PMID: 25127028.", PCA, PSC, "Ista E, van Beusekom B, van Rosmalen J, et al. Validation of the SOS-PD scale for assessment of pediatric delirium. Crit Care. 2018;22:309. DOI: 10.1186/s13054-018-2238-z. PMID: 30458826.", "Cavagnero F, Salerno A, Rizzolli CM, et al. Antipsychotic medications for delirium treatment in the pediatric intensive care unit. Paediatr Drugs. 2025;27(6):707-722. DOI: 10.1007/s40272-025-00716-3. PMID: 40906237.", "Joyce C, Witcher R, Herrup E, et al. Evaluation of the safety of quetiapine in treating delirium in critically ill children. J Child Adolesc Psychopharmacol. 2015;25(9):666-670. DOI: 10.1089/cap.2015.0093. PMID: 26469214.", RAK, HL, RG, "No antipsychotic is licensed for delirium in children. Doses are extrapolated, as stated under each.", USE].join("\n"),
    extra: [
      ["delscreen", "Screening", `**Step 1: arousal.** SBS −2 or below, or RASS −4 or −5: cannot be assessed. Repeat when lighter.
**Step 2: choose the tool.**
>> Tool | Age | Positive
> **CAPD** | All ages | **9 or more** of 32 ;; Observation over the shift
> **psCAM-ICU** | 6 months to 5 years | Features 1 + 2, plus 3 or 4
> **pCAM-ICU** | From 5 years | Features 1 + 2, plus 3 or 4
> **SOS-PD** | 3 months to 16 years | 4 or more ;; Combined with the withdrawal scale
---
### CAM features
>> Feature | Test
> **1** Acute change or fluctuation | Compared with baseline, or within 24 h
> **2** Inattention | Letter or picture test: fewer than 8 correct of 10 ;; Under 5 years: attends to 7 or fewer of 10 cards
> **3** Altered consciousness | RASS other than 0
> **4** Disorganized thinking or brain | From 5 years: 4 questions and a command, fewer than 4 correct of 5 ;; Under 5 years: sleep-wake disturbance`, [["#/score/capd", "check", "CAPD", "All ages"], ["#/score/pcam", "check", "pCAM-ICU and psCAM-ICU", "From 6 months"], ["#/score/rass", "check", "RASS", "Arousal, step 1"]]],
      ["anchor", "CAPD anchors in infants", `**Compare with what is expected at this age.**
>> Age | Expected when well
> **Newborn** | Fixes briefly on a face, calm awake periods, settles with voice or touch
> **6–8 weeks** | Holds gaze, follows past midline, social smile
> **28 weeks** | Prefers the parent, reaches, vocalizes needs
> **1 year** | Uses single words or signs, plays, protests at separation
> **2 years** | Sentences or signs for needs, tries to sit or stand
---
• **Developmental delay:** ask the caregiver for the usual behavior and score the change from it.
• A positive CAPD in this group needs clinical confirmation.
• Score in the second half of the shift.`],
      ["delbundle", "Nonpharmacologic bundle", `>> Domain | Measures
> **Sleep** | **Day:** lights on, blinds open, limited naps ;; **Night:** lights off, clustered care, ear plugs, low alarm volume
> **Orientation** | Clock, calendar, use the name, explain each procedure ;; Familiar object
> **Family** | Parent present, voice, holding, including at night
> **Senses** | Glasses, hearing aids, communication board
> **Mobility** | Physiotherapy, sitting out, play
> **Devices** | Remove unneeded catheters and restraints
> **Drugs** | Daily benzodiazepine review. No routine benzodiazepine as a hypnotic
---
• Assign the same nurses where possible.
• Music, school and play therapy.
• Melatonin at night: limited pediatric critical care evidence. Usual practice, after pharmacy review.`],
      ["antipsy", "Antipsychotic, refractory cases only", `**All must apply:** cause treated, bundle in place, benzodiazepine minimized, severe distress or danger, QTc below 450 ms, electrolytes corrected.
>> Drug | Starting dose and caution
> **Quetiapine**, PO | **0.5 mg/kg PO every 8–12 h (max 25 mg)** ;; Sedating, prolongs QTc
> **Risperidone**, PO | **0.25 mg/day** below 20 kg, **0.5 mg/day** from 20 kg ;; Caution below 15 kg
> **Haloperidol**, PO, from 3 years | **0.01–0.03 mg/kg/day PO** ;; Hyperactive delirium only ;; Dystonia, prolongs QTc
---
### Monitoring
1. ECG before, at 24 h, after each increase and every 48–72 h.
2. Potassium above 4 mmol/L, magnesium above 0.8 mmol/L.
3. Temperature, rigidity, CK if febrile.
4. Assess response every 24 h. **No effect after 48–72 h: stop.**
5. Delirium resolved for 24–48 h: halve, then stop over 2–4 days.
---
**Contraindicated:** QTc 500 ms or more, congenital long QT, previous neuroleptic malignant syndrome. Reduced seizure threshold.`],
      ["delvswd", "Delirium, withdrawal or pain", `>> Condition | Distinguishing features
> **Delirium** | Fluctuates over hours, **attention impaired** ;; Autonomic signs variable, bowel unaffected ;; A benzodiazepine worsens it ;; **Tool:** CAPD, pCAM-ICU
> **Withdrawal** | Hours to days after a dose reduction ;; **Sweating, fever, tachycardia, vomiting, diarrhea**, dilated pupils ;; Attention usually preserved ;; Improves with the same drug class ;; **Tool:** WAT-1, SOS
> **Pain** | Has a source, increases with movement ;; Attention preserved, bowel unaffected ;; Improves with an analgesic ;; **Tool:** FLACC, self-report
---
**Uncertain: treat in this order:** pain, then withdrawal, then delirium.`]
    ]
  }, {
    n: `**CAPD:** 9 or more. **Screen:** twice daily.
**Valid only** at SBS −1 or above, RASS −3 or above.
**QTc:** below 450 ms before, stop at 500 ms.`,
    m: `CAPD or CAM every 12 h until PICU discharge.
Daily: benzodiazepine dose, sleep hours, mobility, restraints.
On an antipsychotic: ECG, electrolytes, temperature, rigidity.`,
    w: `Inflammation, hypoxemia and sedatives reduce cholinergic activity and increase dopaminergic activity, disturbing cortical networks of attention.
Loss of light-dark cycles suppresses melatonin and fragments sleep.
Benzodiazepines reduce slow-wave and REM sleep.`,
    a: `Explain to the family that delirium is a temporary brain dysfunction, not a behavior problem, and ask for their help in orientation.
Follow-up after discharge: sleep, memory, attention, school performance and post-traumatic stress symptoms.`
  }, STAR);

  /* ================= SCORES ================= */
  function S(id, label, o) { return { id: id, label: label, type: "select", options: o }; }
  function C(id, label) { return { id: id, label: label, type: "check" }; }
  function yn(l0, l1) { return [[0, l0 + " (0)"], [1, l1 + " (1)"]]; }
  function sg(n) { return n > 0 ? "+" + n : n < 0 ? "−" + -n : "0"; }
  SCORES.push({ id: "sbs", kind: "score", name: "State Behavioral Scale (SBS)", source: SBS, formula: null }, { id: "rass", kind: "score", name: "RASS (Richmond Agitation-Sedation Scale)", source: RAS + "\n" + RAK, formula: null }, { id: "sos", kind: "score", name: "SOS (Sophia Observation withdrawal Symptoms)", source: SOS, formula: null }, { id: "pcam", kind: "score", name: "pCAM-ICU & psCAM-ICU (delirium)", source: PCA + "\n" + PSC, formula: null }, { id: "nips", kind: "score", name: "NIPS (Neonatal Infant Pain Scale)", source: NIP, formula: null });
  SCORE_DEFS.sbs = {
    formula: "One level from −3 to +2. Stimuli in sequence: voice, gentle touch, noxious stimulus.",
    note: "For ventilated infants and young children.\nNoxious stimulus: planned tracheal suction, or 5 s of nail-bed pressure.",
    items: [S("s", "Best description", [[-3, "−3 Unresponsive: no response to noxious stimuli, no cough or only with suction"], [-2, "−2 Responsive to noxious stimuli only"], [-1, "−1 Responsive to gentle touch or voice, then drifts off"], [0, "0 Awake and able to calm"], [1, "+1 Restless and difficult to calm, despite 5 min of consoling"], [2, "+2 Agitated: unsafe, biting the tube, not consolable"]])],
    compute: function (v) {
      var s = v.s, T = { "-3": ["Unresponsive. Reduce sedation unless deep sedation or neuromuscular blockade is intended.", "Delirium cannot be assessed."], "-2": ["Deep sedation. Confirm that an indication is documented.", "Delirium cannot be assessed."], "-1": ["Within the usual target, 0 to −1.", "Delirium screening is possible."], "0": ["Within the usual target, 0 to −1.", "Assess extubation readiness."], "1": ["Undersedated or distressed. Exclude airway problem, pain, withdrawal and delirium first.", "Scores 1 point on the WAT-1."], "2": ["Unsafe agitation. Remain at the bedside, check the airway and ventilator, then treat.", "Scores 1 point on the WAT-1."] }[String(s)];
      return { verdict: "SBS " + sg(s) + ". " + T[0], lines: [T[1], "Repeat every 4 h and after each change."] };
    }
  };
  SCORE_DEFS.rass = {
    formula: "One level from −5 to +4. Observe, then voice with eye contact, then physical stimulation.",
    note: "Validated from 2 months.\nRequired as step 1 of pCAM-ICU and psCAM-ICU.",
    items: [S("s", "Best description", [[4, "+4 Combative: danger to staff"], [3, "+3 Very agitated: pulls or removes tubes"], [2, "+2 Agitated: frequent nonpurposeful movement, asynchrony"], [1, "+1 Restless: anxious, movements not vigorous"], [0, "0 Alert and calm"], [-1, "−1 Drowsy: awakens to voice, eye contact above 10 s"], [-2, "−2 Light sedation: eye contact below 10 s to voice"], [-3, "−3 Moderate sedation: movement to voice, no eye contact"], [-4, "−4 Deep sedation: responds to physical stimulation only"], [-5, "−5 Unarousable"]])],
    compute: function (v) {
      var s = v.s; return { verdict: "RASS " + sg(s) + ". " + (s > 0 ? "Agitated. Exclude airway problem, pain, withdrawal and delirium before sedation." : s === 0 ? "Alert and calm." : s >= -2 ? "Light sedation, the usual target range." : s === -3 ? "Moderate sedation." : "Deep sedation. Confirm that an indication is documented."), lines: [s >= -3 ? "Delirium screening is possible." : "Delirium cannot be assessed. Repeat when responsive to voice."] };
    }
  };
  SCORE_DEFS.sos = {
    formula: "Fifteen signs, one point each. Total 0–15. 4 or more: withdrawal.",
    note: "Children 0 to 16 years. Score the worst finding of the last 4 h.\nBaseline heart and respiratory rate: the usual value for this patient at rest.",
    resultLabel: "SOS total", max: 15,
    items: [C("a1", "Tachycardia: 15% or more above baseline"), C("a2", "Tachypnea: 15% or more above baseline"), C("a3", "Fever: 38.5 °C or above"), C("a4", "Sweating, not explained by environment"), C("b1", "Agitation: irritable, restless"), C("b2", "Anxiety: tense, frightened face"), C("b3", "Tremor, spontaneous or to stimuli"), C("b4", "Motor disturbance: muscle jerks or choreoathetosis"), C("b5", "Increased muscle tension: clenched fists or toes"), C("b6", "Inconsolable crying, or silent crying if intubated"), C("b7", "Grimacing"), C("b8", "Sleeplessness: not more than 1 h at a time"), C("b9", "Hallucinations"), C("c1", "Vomiting"), C("c2", "Diarrhea")],
    bands: [[0, 3, "Below 4: withdrawal unlikely. Continue the weaning plan and repeat every 8–12 h."], [4, 15, "4 or more: withdrawal likely. Exclude pain, infection and hypoxemia, give a rescue dose, and hold the wean."]]
  };
  SCORE_DEFS.pcam = {
    formula: "Positive: feature 1 and feature 2, with feature 3 or feature 4. Feature 3 is present when the RASS is not 0.",
    note: "From 5 years: pCAM-ICU. From 6 months to 5 years: psCAM-ICU, short form.\nStop if feature 1 or 2 is absent: delirium is not present.",
    items: [S("r", "Step 1. Arousal (RASS)", [[0, "0 Alert and calm"], [1, "+1 to +4 Restless to combative"], [2, "−1 to −3 Arousable to voice"], [3, "−4 or −5 No response to voice"]]),
      C("f1", "Feature 1. Acute change from baseline, or fluctuation in 24 h"),
      C("f2", "Feature 2. Inattention. From 5 years: fewer than 8 correct of 10. Under 5 years: attends to 7 or fewer of 10 cards, or eyes close between prompts"),
      C("f4", "Feature 4. From 5 years: fewer than 4 correct of 5 (4 questions, 1 command). Under 5 years: sleep-wake disturbance")],
    compute: function (v) {
      if (v.r === 3) return { verdict: "Cannot be assessed: no response to voice.", lines: ["Review sedation depth. Repeat when RASS is −3 or above."] };
      var f3 = v.r !== 0, pos = v.f1 && v.f2 && (f3 || v.f4), n = [v.f1 && "1", v.f2 && "2", f3 && "3", v.f4 && "4"].filter(Boolean);
      return { verdict: pos ? "Delirium present, " + (v.r === 1 ? "hyperactive" : "hypoactive") + " at this assessment." : "Delirium not present at this assessment.", lines: ["Features present: " + (n.length ? n.join(", ") : "none") + ".", pos ? "Search for the cause, review benzodiazepines, start the nonpharmacologic bundle." : "Repeat every 12 h. Delirium fluctuates."] };
    }
  };
  SCORE_DEFS.nips = {
    formula: "Six items. Total 0–7. Above 3: pain.",
    note: "Preterm and term newborns, up to about 6 weeks after birth.\nA deeply sedated, exhausted or blocked infant may score low despite pain.",
    resultLabel: "NIPS total", max: 7,
    items: [S("f", "Facial expression", yn("Relaxed", "Grimace")), S("c", "Cry", [[0, "No cry (0)"], [1, "Whimper (1)"], [2, "Vigorous cry, or silent cry if intubated (2)"]]), S("b", "Breathing pattern", yn("Relaxed", "Changed from baseline")), S("a", "Arms", yn("Relaxed or restrained", "Flexed or extended")), S("l", "Legs", yn("Relaxed or restrained", "Flexed or extended")), S("s", "State of arousal", yn("Sleeping or calm", "Fussy"))],
    bands: [[0, 2, "No or mild pain. Nonpharmacologic measures."], [3, 3, "Mild to moderate pain. Sucrose, swaddling, consider acetaminophen, repeat in 30 min."], [4, 7, "Pain present. Give analgesia and repeat after its peak effect."]]
  };
  // Corrections to two older tools, against the original instruments.
  var W = {}; SCORE_DEFS.wat1.items.forEach(function (x) { W[x.id] = x; });
  W.stools.label = "Loose or watery stools in the last 12 h"; W.vomiting.label = "Vomiting, retching or gagging in the last 12 h"; W.temperature.label = "Temperature above 37.8 °C in the last 12 h";
  W.state.label = "State before the stimulus: SBS +1 or above, or awake and distressed"; W.tremors.label = "Tremor, moderate or severe (none or mild scores 0)"; W.sweating.label = "Any sweating";
  W.movements.label = "Uncoordinated or repetitive movement, moderate or severe"; W.yawning.label = "Yawning or sneezing, 2 or more times"; W.startle.label = "Startle to touch, moderate or severe"; W.tone.label = "Increased muscle tone";
  W.calm.label = "Time to regain a calm state after the stimulus (SBS 0 or below)";
  Object.assign(SCORE_DEFS.wat1, { formula: "Ten signs, 1 point each, and time to calm, 0–2. Total 0–12. 3 or more: withdrawal.", note: "1. Review the last 12 h: stools, vomiting, temperature.\n2. Observe undisturbed for 2 min.\n3. Stimulus: voice, touch, then noxious if no response. Record startle and tone.\n4. Time the return to a calm state.\nFrom the first day of weaning until 72 h after the last dose, at least every 12 h.",
    bands: [[0, 2, "Below 3: withdrawal not indicated. Continue the plan and repeat within 12 h."], [3, 12, "3 or more: withdrawal likely. Exclude pain, infection and hypoxemia, give a rescue dose, and hold the wean."]] });
  SCORE_DEFS.comfortb.bands = [[6, 10, "Oversedation, unless deep sedation is the target. Reduce by 10–20% and repeat."], [11, 22, "Intermediate range. Use nursing judgment against the target written for this patient."], [23, 30, "Undersedation or distress. Exclude an airway problem and pain, give a bolus, then repeat."]];
})();
