/* Phase 2 content: Respiratory */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "resp-failure": {
    presentation: `Respiratory failure is failure of oxygenation, ventilation, or both — any age, most often bronchiolitis, pneumonia, sepsis or upper airway obstruction.
• Signs: tachypnea, recession, grunting, nasal flaring, tracheal tug, poor air entry, altered consciousness.
• Severity markers: apnea, bradycardia, silent chest, exhaustion, SpO₂ not maintained despite escalating O₂, rising CO₂ with acidosis.
• Type 1: hypoxemic (low PaO₂, normal/hypocapnia). Type 2: hypercapnic (hypercapnia, pH falling).
• Do a rapid ABCDE, apply O₂, get continuous SpO₂, ECG and capnography monitoring, and senior help early.`,
    differentials: `• Upper airway obstruction — croup, epiglottitis, foreign body, anaphylaxis
• Lower airway — bronchiolitis, asthma, pneumonia / empyema
• Parenchymal — pulmonary edema, pARDS, aspiration
• Central / neuromuscular — sepsis, seizures, raised ICP, Guillain–Barré, myasthenia, intoxication
• Pleural — pneumothorax, large effusion
• Cardiac — duct-dependent lesion, myocarditis, decompensated congenital heart disease
• Metabolic — severe acidosis (DKA, salicylate) driving compensatory hyperventilation`,
    investigations: `• Bedside: SpO₂, respiratory rate and work of breathing trend, continuous ECG/BP, end-tidal or transcutaneous CO₂ on NIV.
• Blood gas (capillary/arterial): pH, PaCO₂, PaO₂, lactate, glucose
• A rising CO₂ with **pH < 7.25** despite NIV is an indication for intubation, not for observation
• Chest radiograph after stabilization: consolidation, hyperinflation, pneumothorax, tube position.
• CBC, electrolytes, creatinine, CRP, blood culture, viral PCR / respiratory panel if infection suspected.
• Consider echo if cardiac cause, pulmonary hypertension or poor response to support.
• Reassess after every escalation — response within 30–60 min decides the next step.`,
    treatment: `1. Position upright if tolerated. O₂ to target **SpO₂ 92–96%**
- Chronic hypercapnia: 88–92%
- Cyanotic heart disease: lesion-specific target, often 75–85%, with cardiology
2. Low-flow O₂ failing → high-flow nasal cannula (HFNC): **2 L/kg/min** for the first 10 kg plus 0.5 L/kg/min for each kg above, max ~50 L/min
- Reassess work of breathing and blood gas in 1–2 h
3. HFNC failing, or significant hypercapnia → CPAP **5–8 cmH₂O** or BiPAP (IPAP 10–16 / EPAP 5–8 cmH₂O) with a fitted mask and NG tube on free drainage.
4. Treat the cause in parallel: antibiotics, bronchodilators, steroids or fluid as the pathway directs — support alone does not fix the driver.
5. Correct dehydration cautiously: oral/NG feeds if safe, otherwise IV maintenance; avoid fluid overload, which worsens oxygenation.
6. Intubate (see RSI pathway) for: apnea, exhaustion, GCS falling, refractory hypoxemia, or **pH < 7.25 and worsening** despite maximal NIV.
7. After intubation: lung-protective ventilation, tidal volume **4–8 mL/kg**, adequate PEEP, sedation, capnography, chest radiograph to confirm tube position.`,
    escalation: `• No improvement after 1–2 h on HFNC, or any apnea / rising CO₂ → start CPAP/NIV and call PICU.
• NIV failure, recurrent apnea, hemodynamic instability or falling GCS → intubate; do not persist with NIV in a fatiguing child.
• Refractory hypoxemia on conventional ventilation → discuss HFOV / ECMO referral early with the retrieval / ECMO center.
• Any child needing FiO₂ > 0.6, CPAP ≥ 8 cmH₂O or BiPAP belongs in PICU, not a ward.`,
    pitfalls: `• Sedating an obstructed or fatiguing child for agitation — removes their drive and precipitates arrest.
• Persisting with a failing modality out of reluctance to intubate; exhaustion is a late, pre-arrest sign.
• High-flow O₂ masking a rising CO₂ — saturation can remain normal while pH falls; obtain a blood gas.
• Fluid overload from repeated boluses worsening pulmonary edema and oxygenation.
• Missing pneumothorax after starting positive pressure — sudden deterioration needs immediate exclusion.`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.
Emeriaud G, López-Fernández YM, Iyer NP, et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023;24(2):143-168. DOI: 10.1097/PCC.0000000000003147. PMID: 36661420.`
  },
  "bronchiolitis": {
    presentation: `Viral lower respiratory infection (usually RSV) of infants < 12 months, peak age 2–6 months, in winter epidemics.
• Course: 2–3 days of coryza, then cough, tachypnea, recession, widespread crackles and wheeze, poor feeding.
• Severity markers: age < 6 weeks, prematurity, chronic lung / congenital heart disease, apnea, SpO₂ < 92%, dehydration.
• Apnea may be the presenting feature in young infants, even with a clear chest.
• Assess ABCDE, hydration and feeding — most need support only, not drugs.`,
    differentials: `• Viral-induced wheeze / early asthma (older infant, recurrent, bronchodilator-responsive)
• Pneumonia (focal signs, high fever, toxicity)
• Pertussis (paroxysmal cough, apnea, lymphocytosis — see pertussis pathway)
• Cardiac failure / congenital heart disease (murmur, hepatomegaly, poor growth)
• Foreign body (sudden onset, no prodrome, focal signs)
• Sepsis in the febrile young infant — do not anchor on bronchiolitis alone`,
    investigations: `• Diagnosis is clinical; investigations are for severity and to exclude other causes.
• Continuous SpO₂; blood gas only if severe, apneic or failing on support — expect raised CO₂ before hypoxemia worsens.
• Nasopharyngeal aspirate / PCR for RSV and other viruses for cohorting only; it does not change management.
• Chest radiograph only if severe, atypical or deteriorating: usually hyperinflation and patchy atelectasis; avoid routine radiographs.
• CBC/CRP do not reliably separate viral from bacterial disease — do not start antibiotics based on laboratory values alone.
• Blood glucose, electrolytes and creatinine if dehydrated or IV fluids running.`,
    treatment: `1. Supportive care is the treatment: minimal handling, cluster observations, nurse head-up.
2. O₂ to maintain **SpO₂ ≥ 92%** under 6 weeks or with cardiac, pulmonary or other comorbidity.
- In a healthy infant from 6 weeks, start oxygen when SpO₂ stays below **90%**
- Start low-flow, escalate to HFNC **2 L/kg/min** if work of breathing or O₂ need rises
3. Apnea, HFNC failure or rising CO₂ → CPAP **5–7 cmH₂O** in PICU or intermediate care.
4. Fluids:
- Small frequent oral/NG feeds if safe
- If respiratory rate > 60 or feeding < 50–75% of usual, give NG or IV fluids at **2/3 maintenance** and monitor sodium (SIADH is common)
5. Suction only if secretions obstruct the nose/airway — routine deep suction worsens edema and apnea.
6. Do NOT give routine bronchodilators, steroids, epinephrine nebulizers, hypertonic saline or antibiotics.
- In severe ICU disease alone, steroid with epinephrine may be considered
7. Intubate for recurrent apnea, exhaustion or refractory hypercapnia
- Ventilate with adequate expiratory time and accept permissive hypercapnia if pH acceptable`,
    escalation: `• Apnea (even brief, in a young infant), SpO₂ < 92% on HFNC, or rising CO₂ → PICU or intermediate care and CPAP.
• Increasing work of breathing with poor response to CPAP, or pH < 7.25 → intubation and ventilation.
• Most infants improve over 3–5 days; deterioration after day 5 suggests bacterial superinfection or another diagnosis — re-evaluate.
• Discuss early with PICU if < 6 weeks old, ex-preterm, or with chronic lung / heart disease.`,
    pitfalls: `• Giving salbutamol or steroids "just in case" — no benefit, adds tachycardia and agitation.
• Over-investigating and over-handling a stable infant, worsening distress.
• Full maintenance IV fluids → hyponatremia from SIADH; restrict and check electrolytes.
• Missing apnea risk in infants < 6 weeks — they need monitored admission even if saturations are normal.
• Attributing fever and toxicity in a young infant to bronchiolitis and missing sepsis / UTI.`,
    sources: `Borland ML, Loveys K, Babl FE, et al. Australasian Bronchiolitis Guideline: 2025 Update. J Paediatr Child Health. 2025;61(8):1197-1215. DOI: 10.1111/jpc.70144. PMID: 40685806.
Ralston SL et al. Clinical Practice Guideline: The Diagnosis, Management, and Prevention of Bronchiolitis. Pediatrics. 2014;134(5):e1474-e1502.
National Institute for Health and Care Excellence. Bronchiolitis in children: diagnosis and management. NICE Guideline NG9. 2015 (updated 2021).`
  },
  "status-asthmaticus": {
    presentation: `Severe acute asthma unresponsive to initial bronchodilators — a life-threatening emergency at any age > 12 months.
• Signs: severe recession, widespread wheeze or silent chest, inability to speak/feed, tachycardia, exhaustion.
• Severity markers: SpO₂ < 92% in air, PEF < 33% best/predicted (if measurable), silent chest, cyanosis, hypotension, altered consciousness.
• A normal or rising PaCO₂ in a fatiguing asthmatic child is ominous — it signals failure to ventilate, not improvement.
• Continuous monitoring, ABCDE, and PICU involvement from the start.`,
    differentials: `• Anaphylaxis (urticaria, angioedema, stridor, hypotension — treat with IM epinephrine)
• Foreign body (sudden, monophonic/focal wheeze, no prior asthma)
• Croup / upper airway obstruction (stridor, barking cough, upper airway noise)
• Pneumonia / pneumothorax (focal signs, asymmetry — pneumothorax can complicate asthma itself)
• Bronchiolitis (infant, first episode, viral prodrome)
• Vocal cord dysfunction / dysfunctional breathing (older child, inspiratory stridor, normal blood gases)`,
    investigations: `• Continuous SpO₂, ECG (arrhythmia risk with β₂-agonists and hypoxia), BP.
• Blood gas: expect hypocapnia first; normal/hypercapnia, **pH < 7.25** or lactate rise = severe, impending respiratory failure.
• Electrolytes: hypokalemia and hypomagnesemia from salbutamol; glucose often high.
• Chest radiograph only if focal signs, asymmetry, subcutaneous emphysema or deterioration — exclude pneumothorax / consolidation.
• PEF if the child can do it and it does not delay treatment; never delay bronchodilators for tests.
• Theophylline level if already on aminophylline/theophylline at home.`,
    treatment: `1. High-flow O₂ to **SpO₂ 94–98%**. Nebulizers driven by oxygen, every 20 min for the first 3 doses:
>> Age | Give
> [0-5] Under 5 years | **Salbutamol 2.5 mg** ;; **Ipratropium 250–500 mcg**
> [5-12] 5–11 years | **Salbutamol 5 mg** ;; **Ipratropium 250–500 mcg**
> [12-] From 12 years | **Salbutamol 5 mg** ;; **Ipratropium 500 mcg**
- Severe attack: continuous **salbutamol 0.5 mg/kg/h** (max 30 mg/h).
2. Steroid early:
>> Child | Give
> Can swallow | **Prednisolone 1–2 mg/kg PO (max 60 mg)** once daily
> Vomiting or severe | **Methylprednisolone 2 mg/kg IV (max 80 mg)** load ;; Then 2 mg/kg/day, divided every 6–12 h
- Daily maximum of methylprednisolone: 60 mg under 12 years, 80 mg from 12 years.
3. **Magnesium sulfate 25–75 mg/kg IV (max 2 g)** over 20 min — give early in severe attacks.
4. IV salbutamol if the response is inadequate:
>> Phase | Dose
> Load, over 10 min | **15 mcg/kg IV (max 250 mcg)**
> Infusion | **1–2 mcg/kg/min**, titrated ;; Up to 5 mcg/kg/min in PICU, with ECG and K⁺ monitoring
5. Aminophylline if still refractory, and not already on theophylline:
>> Phase | Dose
> Load, over 20 min | **5 mg/kg IV (max 500 mg)**
> Infusion, to 12 years | **1 mg/kg/h**
> Infusion, over 12 years | 0.5 mg/kg/h
- Check levels.
- Order of preference: continuous salbutamol, IV magnesium, IV salbutamol, BiPAP. Aminophylline, high flow and heliox are options only after these.
6. Consider NIV (BiPAP) in PICU for the fatiguing child with a protected airway while infusions run
- A bridge, not a substitute for intubation if deteriorating
7. Intubate for exhaustion, falling GCS, refractory hypoxia or rising CO₂:
- Most experienced operator, **ketamine 1–2 mg/kg IV** induction, ventilate slowly with long expiratory time and permissive hypercapnia
- Monitor for breath-stacking and pneumothorax`,
    escalation: `• Needing IV bronchodilator infusions, magnesium without response, or NIV → PICU.
• Rising PaCO₂, pH < 7.25, silent chest or somnolence → prepare for intubation immediately.
• Post-intubation hypotension:
- Disconnect briefly to allow exhalation, give fluid bolus **10 mL/kg**, reduce rate
- Consider dynamic hyperinflation and pneumothorax
• Refractory cases: discuss ketamine infusion, terbutaline or ECMO with the PICU/ECMO center early, before arrest.`,
    pitfalls: `• Delaying magnesium and steroids while repeating nebulizers that are not working.
• Sedation without intubation readiness — loss of airway and drive in a hypercapnic child.
• Excessive ventilator rate after intubation: dynamic hyperinflation → hypotension and pneumothorax. Allow full exhalation.
• Forgetting potassium: salbutamol and aminophylline drive K⁺ down — check and replace.
• Aminophylline loading in a child already on theophylline → toxicity (arrhythmia, seizures); omit the load and check a level.`,
    sources: `White BR, Miller AG, Baker J, et al. AARC and PALISI Clinical Practice Guideline: Pediatric Critical Asthma. Respir Care. 2025;70(5):593-609. DOI: 10.1089/respcare.12897. PMID: 40323974. (Recommendations read in the abstract.)
Global Initiative for Asthma. Global Strategy for Asthma Management and Prevention. GINA Report, 2025.
British Thoracic Society, NICE and Scottish Intercollegiate Guidelines Network. Asthma: diagnosis, monitoring and chronic asthma management. NICE Guideline NG245. 2024. (Acute asthma attack care remains in the BTS/SIGN acute asthma guidance carried in the NG244 pathway.)`
  },
  "pards": {
    presentation: `pARDS, all of:
- Acute hypoxemic respiratory failure within 7 days of a clinical insult
- New infiltrates on imaging
- Not fully explained by cardiac failure or fluid overload
• Severity by oxygenation on invasive ventilation:
- Stratify at least 4 h after diagnosis
- Mild/moderate **OI 4–< 16** (OSI 5–< 12)
- Severe **OI ≥ 16** (OSI ≥ 12)
- OSI only when SpO₂ ≤ 97%
• Triggers: pneumonia, sepsis, aspiration, trauma, transfusion, pancreatitis, near-drowning.
• Signs: refractory hypoxemia out of proportion to auscultation, poorly compliant lungs, high ventilator pressures.
• Non-invasive support with worsening oxygenation can meet "at risk / possible pARDS" criteria — escalate rather than observe.`,
    differentials: `• Cardiogenic pulmonary edema / fluid overload (echo, BNP, response to diuresis)
• Lobar collapse / mucus plugging (sudden, focal — bronchoscopy may help)
• Pneumonia without ARDS physiology (better compliance, lower OI)
• Pulmonary hemorrhage (blood-stained secretions, falling Hb)
• Pneumothorax / pleural effusion on the ventilator
• Transfusion-related acute lung injury (within 6 h of blood products)`,
    investigations: `• Arterial gas with OI calculation: **OI = (mean airway pressure × FiO₂ × 100) / PaO₂** — recalculate after ventilator changes.
• Chest radiograph / lung ultrasound: bilateral or unilateral infiltrates; ultrasound helps track effusion and recruitment.
• Echo: exclude cardiac cause, assess pulmonary hypertension and right ventricular function, guide fluids.
• Microbiology: tracheal aspirate, blood cultures, viral PCR including influenza / RSV.
• CBC, electrolytes, creatinine, liver function tests, coagulation, CRP/procalcitonin; conservative fluid balance charting is itself a monitor.
• CT only if it will change management (e.g. surgical focus) and the child is transportable.`,
    treatment: `1. Lung-protective ventilation:
>> Setting | Limit
> Tidal volume | **6–8 mL/kg** predicted body weight ;; **4–6 mL/kg** if needed to stay under the pressure limits
> Plateau | **≤ 28 cmH₂O**, up to 32 with reduced chest-wall compliance
> Driving pressure | **≤ 15 cmH₂O** where measurable
2. PEEP: titrate to oxygenation and compliance, typically **10–15 cmH₂O** in moderate to severe pARDS by the PEEP–FiO₂ table; avoid derecruitment.
3. Targets:
- **SpO₂ 92–97%** in mild/moderate pARDS
- In severe pARDS accept **< 92%** once PEEP is optimized, but avoid < 88% and > 97%
- Permissive hypercapnia to **pH ≥ 7.20**
4. Conservative fluids once resuscitated: target neutral-to-negative balance; diurese if overloaded, avoid unnecessary boluses.
5. Prone positioning is an option for refractory hypoxemia. Trained team, tube and lines secured first.
6. Neuromuscular blockade (e.g. **vecuronium 0.1 mg/kg IV bolus, then infusion**) for ventilator dyssynchrony or severe hypoxemia in the first 48 h
- Ensure deep sedation first
7. Treat the cause:
- Early appropriate antibiotics, source control
- Steroids are NOT routine — consider only for a specific indication (e.g. refractory septic shock, Pneumocystis, late fibroproliferative phase by attending decision).
8. HFOV is not routine; inhaled nitric oxide only as a bridge in documented pulmonary hypertension / RV failure or while arranging ECMO.
9. Early enteral nutrition if tolerated, head-up 30°, VAP care, daily sedation review.`,
    escalation: `• **OI ≥ 16** despite optimization, or OI rising on two gases → senior PICU review, consider prone, inform ECMO center early.
• **OI > 40**, or refractory hypoxemia with pH < 7.15, or severe air leak → formal ECMO referral (VV usually; VA if cardiac failure).
• Do not wait for arrest to refer: discuss at OI 20–30 if trajectory is worsening.
• New hypotension or desaturation: exclude tube displacement, pneumothorax and plugging before escalating pressures.`,
    pitfalls: `• Large tidal volumes "to correct CO₂" — ventilator-induced lung injury; accept hypercapnia within pH limits.
• Chasing SpO₂ 100% with high FiO₂ and pressures instead of accepting 88–92% in severe disease.
• Unrecognized fluid accumulation from maintenance, drug infusions and boluses, worsening pulmonary edema.
• Delayed ECMO referral — by the time OI is extreme and multi-organ failure set in, benefit is lost.
• Forgetting the abdomen and nutrition: distension splints the diaphragm; ileus needs NG decompression.`,
    sources: `Emeriaud G, López-Fernández YM, Iyer NP, et al. Executive Summary of the Second International Guidelines for the Diagnosis and Management of Pediatric Acute Respiratory Distress Syndrome (PALICC-2). Pediatr Crit Care Med. 2023;24(2):143-168. DOI: 10.1097/PCC.0000000000003147. PMID: 36661420.
Extracorporeal Life Support Organization. ELSO Red Book: The ELSO Guide to Extracorporeal Life Support. 6th ed.`
  },
  "upper-airway": {
    presentation: `Two distinct emergencies share this pathway — separate them clinically, do not instrument the airway to find out.
• Croup (laryngotracheitis): 6 months–6 years, barking cough, inspiratory stridor, steeple sign
• Worse at night, low-grade fever, child usually well between coughing episodes
• Epiglottitis:
- 2–7 years (now rarer post-Hib, also other bacteria), toxic, high fever, drooling, tripod position, soft/absent cough, thumbprint epiglottis
- Imminent airway obstruction
• Severity (croup, Westley): stridor at rest, recession, decreased air entry, altered consciousness = severe.
• Keep the child calm, upright, with a parent; agitation worsens dynamic obstruction.`,
    differentials: `• Bacterial tracheitis (toxic croup-like presentation, poor response to epinephrine/steroids, thick secretions)
• Foreign body (sudden stridor/cough, no fever or prodrome)
• Anaphylaxis (angioedema, urticaria, exposure history)
• Retropharyngeal / peritonsillar abscess (fever, neck stiffness, drooling, trismus)
• Laryngomalacia / vocal cord palsy (chronic stridor in an infant, not acute and toxic)
• Inhaled thermal / chemical injury (history, soot, singed hairs)`,
    investigations: `• Clinical diagnosis first. In suspected epiglottitis, until the airway team is present:
- No tongue depressor
- No direct inspection
- No cannulation attempts that distress the child
• Continuous SpO₂; blood gas only if severe and obtainable without distress — hypercapnia is late.
• Neck radiograph only in a stable, atypical child with the airway team nearby:
- Steeple (croup) vs thumbprint (epiglottitis)
- Never send an unstable child alone to radiology
• Flexible nasendoscopy / OR laryngoscopy by ENT–anesthesia is the definitive test for epiglottitis and tracheitis.
• After the airway is secured: blood cultures, CBC/CRP, then imaging as needed.
• Westley score documents croup severity and response to treatment.`,
    treatment: `1. Calm, upright, parent-held; continuous monitoring; call anesthesia and ENT early for any severe or epiglottitis-suspected case.
2. Croup — **dexamethasone 0.6 mg/kg PO/IV (max 16 mg)**; improvement usually within 1–3 h. (Prednisolone 1–2 mg/kg PO is an alternative.)
3. Croup, moderate–severe or steroid-unresponsive:
- Nebulized **epinephrine 0.5 mL/kg of 1 mg/mL (1:1000) solution (max 5 mL)** driven by O₂
- Effect in ~30 min, wears off by ~2 h
- Observe ≥ 2–3 h after
4. Epiglottitis:
- Take straight to the OR with anesthesia + ENT
- Inhalational induction in the sitting position, intubate (smaller tube ready), rigid bronchoscopy / tracheostomy backup on standby
5. Once the airway is secured in epiglottitis: **ceftriaxone 50 mg/kg IV daily (max 2 g)** (covers Hib, streptococci, staphylococci pending cultures).
6. Bacterial tracheitis: OR debridement of pseudomembrane, intubation, broad-spectrum IV antibiotics, frequent suctioning / tube surveillance.
7. Heliox may temporize in croup where available but must not delay steroids, epinephrine or definitive airway help.`,
    escalation: `• Stridor at rest not settling after steroids ± epinephrine, or any drooling toxic child → PICU + OR with anesthesia/ENT.
• Epinephrine requirement repeating within 2 h → intubation in the OR/controlled setting, PICU admission.
• Intubated croup usually needs 24–72 h; plan extubation when an air leak returns and steroids given.
• Failed intubation in epiglottitis → rigid bronchoscopy or surgical airway by ENT — this is why they are present from the start.`,
    pitfalls: `• Inspecting the throat or forcing a cannula in epiglottitis — can convert partial to complete obstruction.
• Sending a drooling, tripod child unescorted to radiograph or CT.
• Discharging a croup child immediately after epinephrine — obstruction recurs as it wears off; observe.
• Assuming all post-Hib-era epiglottitis is gone; also consider it in older / vaccinated children with the classic presentation.
• Undersized-team intubation attempts on the ward instead of a controlled OR intubation.`,
    sources: `Westley CR et al. Nebulized racemic epinephrine by IPPB for the treatment of croup: a double-blind study. Am J Dis Child. 1978;132:484-487. PMID: 347921.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.`
  },
  "foreign-body": {
    presentation: `Inhaled foreign body, typically 1–3 years old, often a nut, food bolus, coin-sized toy part or grape fragment.
• Classic triad is often incomplete: sudden choking episode, then cough, wheeze or stridor; a witnessed choking event is the strongest clue.
• Signs depend on site: laryngeal/tracheal — stridor, brassy cough; bronchial — unilateral wheeze, reduced air entry, later recurrent infection.
• Complete obstruction presents as ineffective cough, silent chest, cyanosis and collapse — act immediately, do not image.
• A "choking episode that settled" still needs work-up: most retained bodies have a normal examination later.`,
    differentials: `• Croup (barking cough, stridor — but no choking episode, viral prodrome)
• Asthma / bronchiolitis (bilateral signs, gradual onset)
• Anaphylaxis (angioedema, urticaria, multi-system)
• Pneumonia (fever, gradual, no sudden onset)
• Esophageal foreign body (drooling, dysphagia — can compress the trachea and mimic airway FB)
• Retropharyngeal abscess (fever, neck stiffness, toxic)`,
    investigations: `• Stable child:
- Chest radiograph: inspiratory ± expiratory, or lateral decubitus
- Assess for air trapping, hyperinflation of one lung, atelectasis
- Most food bodies are radiolucent
• A normal chest radiograph does NOT exclude a foreign body — sensitivity is limited, especially < 24 h.
• CT chest with contrast only if it will change the plan and bronchoscopy is not already indicated; it must not delay the OR in a symptomatic child.
• Flexible bronchoscopy can be diagnostic where expertise exists; rigid bronchoscopy is diagnostic AND therapeutic and is the gold standard.
• Blood tests only as preanesthetic evaluation; keep the child NPO once suspicion is firm.
• Decision threshold: witnessed choking + any persistent sign or focal radiograph finding → bronchoscopy.`,
    treatment: `1. Complete obstruction with an ineffective cough. Call for help:
>> Child | Do
> [0-1] Infant, conscious | Cycles of **5 back blows and 5 chest thrusts** ;; Never abdominal thrusts
> [1-] Child, conscious | Cycles of **5 back blows and 5 abdominal thrusts**
> Unconscious | Start CPR
2. NEVER blind finger sweep — it pushes the body deeper.
3. Partial obstruction with effective cough: do not intervene physically; keep calm and upright, continuous monitoring, straight to definitive care.
4. NPO, minimal distress, parent present; avoid sedation or airway instrumentation outside OR.
5. Arrange urgent rigid bronchoscopy under GA with ENT / pediatric surgery + anesthesia
- The definitive treatment
- Have tracheostomy and smaller tubes available
6. After removal: observe for airway edema; **dexamethasone 0.6 mg/kg IV (max 16 mg)** if significant edema or multiple passes.
7. Antibiotics only if there is established secondary infection, not routinely for removal alone.`,
    escalation: `• Any hypoxia, stridor at rest or deteriorating consciousness → immediate OR / resuscitation with the airway team, PICU informed.
• Post-bronchoscopy: PICU or intermediate care if intubated, edematous or if a distal / fragmented body (e.g. peanut oil inflammation) is suspected.
• Retained fragments cause recurrent pneumonia and bronchiectasis — re-bronchoscopy if symptoms or focal signs persist.
• Transfer to a center with rigid bronchoscopy capability if not available locally — escorted, NPO, monitored.`,
    pitfalls: `• Reassurance from a normal chest radiograph and normal examination — the most common route to a retained body and bronchiectasis.
• Treating unilateral wheeze as "asthma" for weeks without revisiting the choking history.
• Blind finger sweeps and premature intubation attempts that convert partial to complete obstruction.
• Peanuts are the worst offenders: oils cause intense chemical inflammation; expect a difficult, edematous airway.
• Forgetting the esophageal body: drooling with respiratory signs may need endoscopy, not bronchoscopy — imaging/localization first if stable.`,
    sources: `Joyner BL Jr, Dewan M, Bavare A, et al. Part 6: Pediatric Basic Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S424-S447. DOI: 10.1161/CIR.0000000000001370. PMID: 41122891. — foreign-body airway obstruction algorithm.
European Resuscitation Council Guidelines 2025: Paediatric Life Support. Resuscitation. 2025. PMID: 41117571.`
  },
  "pneumonia-empyema": {
    presentation: `Community-acquired pneumonia complicated by parapneumonic effusion or empyema — usually S. pneumoniae, S. aureus or S. pyogenes.
• Course: several days of fever, cough and dyspnea, then persisting fever and worsening distress despite 48–72 h of antibiotics.
• Signs: reduced air entry and dullness on one side, splinting, scoliosis away from the effusion, tachypnea, hypoxia.
• Severity markers: mediastinal shift, large effusion (> 1/2 hemithorax), respiratory failure, sepsis, necrotizing change / pneumatoceles (consider S. aureus / MRSA).
• Effusion in a child failing to improve on antibiotics is empyema until proven otherwise.`,
    differentials: `• Simple parapneumonic effusion (early, free-flowing, may still resolve with antibiotics alone)
• Lung abscess / necrotizing pneumonia (air–fluid level within parenchyma, not pleura)
• Malignancy / lymphoma (mass, chronic course, B symptoms)
• Tuberculosis (contacts, chronicity, endemic exposure)
• Congenital cystic lesion with infection (CPAM — prior imaging, recurrent same-site infection)
• Transudates: cardiac failure, nephrotic syndrome, hypoalbuminemia (usually bilateral, non-febrile course)`,
    investigations: `• Chest ultrasound is the key test: confirms effusion, size, septations/loculations and marks a safe drain site. Do this before any drain.
• Chest radiograph: effusion size, mediastinal shift, parenchymal necrosis, pneumatoceles, air leak.
• Laboratory:
- CBC, CRP trend, electrolytes, creatinine, blood culture
- Pleural fluid (if sampled) for Gram stain, culture, pneumococcal PCR and cell count with differential
• Fluid pH, glucose, protein and LDH rarely change care in clear parapneumonic effusion (IDSA 2011). Send them when the cause is in doubt. See Pleural fluid.
• Sputum / tracheal aspirate culture if intubated; viral PCR to exclude co-infection.
• CT chest with contrast only for suspected necrosis/abscess, failure to improve, or pre-surgical planning.
• Re-image if fever persists > 48–72 h after drainage — undrained loculation is the usual cause.`,
    treatment: `1. ABCDE, O₂ to **SpO₂ ≥ 92%**, continuous monitoring; treat sepsis in parallel if present.
2. IV antibiotics, refined with microbiology:
>> When | Give
> First | **ceftriaxone 50 mg/kg IV daily (max 2 g)** or amoxicillin–clavulanate per local policy
> S. aureus, MRSA or necrotizing disease suspected | Add **clindamycin 13 mg/kg IV q8h (max 900 mg)** or vancomycin
3. Small, uncomplicated effusion (under 10 mm on ultrasound, child improving): antibiotics and observation, no drain.
4. Moderate or large effusion, respiratory compromise or ongoing sepsis:
- Ultrasound-guided **small-bore drain, 12 Fr or less**, with an underwater seal
- Sedation or anesthesia, with analgesia
5. Loculated effusion or empyema:
- **Drain plus intrapleural alteplase (tPA) first**, rather than surgery.
- Alteplase **4 mg in 40 mL 0.9% saline** through the drain, clamp 1 h, once daily for 3 days. See Fibrinolytics for the other regimens.
- tPA alone is preferred to tPA with DNase.
- Fibrinolysis unsuitable or failing: VATS.
6. Analgesia and physiotherapy:
- Regular **paracetamol 15 mg/kg q6h (max 1 g/dose)** plus opioid as needed
- A splinting, painful child does not ventilate or clear secretions
7. Step down to oral antibiotics when afebrile 24–48 h, drain out and improving; total course usually 2–4 weeks, guided by CRP and imaging.`,
    escalation: `• Respiratory failure, mediastinal shift or septic physiology → PICU; drain urgently, do not defer until completion of the antibiotic course.
• No improvement 48–72 h after drain ± fibrinolytic, or bronchopleural fistula / trapped lung → pediatric surgery for VATS / decortication.
• Necrotizing pneumonia with air leak or hemoptysis → PICU, surgical and interventional radiology discussion.
• Persistent fever after apparent resolution: re-image — assess for a second loculation, abscess or wrong organism.`,
    pitfalls: `• Inserting a drain without ultrasound — wrong site, solid organ injury, or draining consolidated lung.
• Persisting with antibiotics alone for a large loculated empyema; fever will not settle until the pleural space is drained.
• Large-bore drains and excessive suction: small-bore pigtails with fibrinolysis are as effective and better tolerated.
• Stopping antibiotics at drain removal — parenchymal infection needs the full course.
• Missing S. aureus: rapid deterioration, pneumatoceles and air leak should prompt anti-staphylococcal cover early.`,
    sources: `St Peter SD, Ampofo K, Brogan T, et al. Clinical Practice Guideline by the Infectious Diseases Society of America and the Pediatric Infectious Diseases Society: 2026 Guideline Update on The Management of Community-Acquired Pneumonia in Infants and Children Older than 3 Months of Age. Clin Infect Dis. 2026. DOI: 10.1093/cid/ciag186. PMID: 41839546.
Harris M et al. British Thoracic Society guidelines for the management of community acquired pneumonia in children: update 2011. Thorax. 2011.
Bradley JS et al. The management of community-acquired pneumonia in infants and children older than 3 months of age: clinical practice guidelines by PIDS and IDSA. Clin Infect Dis. 2011.`
  },
  "rsi-airway": {
    presentation: `Rapid sequence intubation in PICU: a planned, rehearsed procedure for a child who needs a definitive airway for respiratory failure, airway protection or raised ICP.
• Indications: refractory hypoxemia/hypercapnia, exhaustion or apnea, GCS ≤ 8 or falling, airway obstruction, status epilepticus, shock needing controlled ventilation.
• Predict difficulty: small mouth, micrognathia, midface hypoplasia, neck immobility, obesity, known syndrome, previous difficult intubation.
• A failed airway in a child desaturates rapidly
• Pre-oxygenation and a declared Plan B/C (supraglottic airway, second operator, ENT/surgical help) come before drugs
• Use a checklist and a trained team: intubator, assistant, drugs, monitoring — brief roles out loud.`,
    differentials: `• This pathway is procedural; the "differential" is why intubation is hard or risky here:
• Full stomach / recent feed — aspiration risk (modified RSI, suction ready)
• Raised ICP — avoid hypotension and hypercapnia, which worsen secondary brain injury
• Shock — induction agents can precipitate cardiovascular collapse; resuscitate and have push-dose pressor ready
• Upper airway obstruction (epiglottitis, foreign body) — OR, inhalational induction, ENT present; RSI may be the wrong technique
• Cervical spine injury — inline stabilization, video laryngoscopy
• Severe metabolic acidosis — the child depends on compensatory hyperventilation; match minute ventilation after intubation`,
    investigations: `• Before: continuous SpO₂, ECG, NIBP cycling, waveform capnography ready and checked, suction tested, two working IV/IO lines.
• Equipment check:
- Laryngoscope and video laryngoscope, bougie
- Tubes: predicted size, one above, one below
- Supraglottic airway, oropharyngeal airways
- Bag-mask with PEEP valve
• Tube size (uncuffed): **age/4 + 4**; cuffed: **age/4 + 3.5**; depth ≈ 3 × tube size in cm at the lips.
• Blood gas, glucose and electrolytes immediately before if time allows — hypoglycemia and hypokalemia change drug choices.
• Chest radiograph and capnography AFTER intubation confirm position; never rely on auscultation alone.
• Document: drugs, doses, attempts, best view, tube size/depth, capnography trace.`,
    treatment: `1. Pre-oxygenate 3 min with 100% O₂ by bag-mask (gentle assisted breaths if apneic)
- Leave nasal cannula O₂ on during laryngoscopy for apneic oxygenation
- Position head-up/sniffing, suction under the pillow
2. Optimize physiology first:
- Shocked: fluid bolus **10 mL/kg**.
- Collapse likely: draw up push-dose epinephrine, **1 mcg/kg IV (max 10 mcg)** from a labeled 10 mcg/mL dilution, per local protocol.
- 10 mcg/kg is the cardiac ARREST dose. Never give it to a child with a pulse.
3. Premedicate selectively:
- **Atropine 0.02 mg/kg IV (max 0.5 mg)** for infants, bradycardia risk or succinylcholine use
- No minimum dose before intubation
- The 0.1 mg minimum applies only to treatment of bradycardia
4. Induction. Reduce doses in shock:
>> Child | Give
> Unstable, or asthma | **Ketamine 1–2 mg/kg IV (max 150 mg)**
> Stable, euvolemic | **Fentanyl 1–2 mcg/kg IV (max 100 mcg)** ;; plus **propofol 1–2 mg/kg IV**
5. Paralyze:
>> Drug | Dose
> Rocuronium, preferred | **1.2 mg/kg IV (max 100 mg)**
> [0-2] Succinylcholine, under 2 years | **2 mg/kg IV (max 150 mg)**
> [2-] Succinylcholine, from 2 years | **1 mg/kg IV (max 150 mg)**
> Vecuronium, if neither is at hand | **0.15–0.2 mg/kg IV (max 10 mg)**, wait 1–3 min
- No succinylcholine with hyperkalemia, burns over 24 h old, or neuromuscular disease.
- Cisatracurium and atracurium have too slow an onset. See Paralytic agents.
6. Intubate at 45–60 s, later after vecuronium, with video laryngoscopy available
- Confirm with sustained waveform capnography, bilateral air entry and SpO₂
- Secure the tube and note depth
7. Post-intubation: sedation/analgesia infusion, chest radiograph, blood gas at 15–30 min, set lung-protective settings, NG tube, eye and pressure care.
8. Cannot intubate, cannot oxygenate:
- Supraglottic airway, call ENT/anesthesia, prepare needle cricothyrotomy in the older child as a last resort
- Oxygenation, not intubation, is the goal`,
    escalation: `• Two failed attempts → change something (operator, blade, position, tube size) and use a supraglottic airway to oxygenate between attempts
• Call the most experienced airway operator and ENT
• Desaturation or bradycardia during attempts → stop, bag-mask ventilate, recover physiology before any further attempt.
• Post-intubation collapse → DOPES: Displaced tube, Obstruction, Pneumothorax, Equipment, Stacked breaths / sedation bolus effect.
• Anticipated impossible airway (known anomaly, obstruction) → do not attempt RSI on PICU: OR with anesthesia + ENT, or awake transfer to a specialist center if stable.`,
    pitfalls: `• Hypotension after induction in the under-resuscitated child — fluids and pressors ready BEFORE drugs.
• Repeated identical attempts without changing anything while saturations fall.
• No capnography or disbelieving it: "no trace = wrong place" until proven otherwise.
• Rocuronium without a reversal / ongoing sedation plan; paralyzed but awake is a real harm — sedate first, always.
• Ventilating a severe metabolic acidosis at "normal" rates after intubation — match their pre-intubation minute ventilation.`,
    extra: [["agents", "Paralytic agents", `Give the induction drug first: a paralyzed child can be awake.
### For rapid intubation
>> Drug | Dose, onset and duration
> **Rocuronium**, first choice | 1.2 mg/kg IV (max 100 mg) ;; Onset 30–90 s, duration 30–45 min, longer in infants
> [0-2] **Succinylcholine**, under 2 years | 2 mg/kg IV (max 150 mg) ;; Onset 30–60 s, duration 4–6 min
> [2-] **Succinylcholine**, from 2 years | 1 mg/kg IV (max 150 mg) ;; Onset 30–60 s, duration 4–6 min
> **Succinylcholine**, no IV line | 3–4 mg/kg IM (max 150 mg) ;; Onset 3–4 min, duration 10–30 min
> **Vecuronium**, if neither is at hand | 0.15–0.2 mg/kg IV (max 10 mg) ;; Onset 1–3 min, duration 30–40 min or more
### Onset too slow for rapid sequence intubation
For a planned, fasted intubation, or to stay paralyzed afterward.
>> Drug | Dose, onset and duration
> [0.0833-2] **Cisatracurium**, 1–23 months | 0.15 mg/kg IV ;; Onset about 2 min, duration 45 min
> [2-] **Cisatracurium**, from 2 years | 0.1–0.15 mg/kg IV ;; Onset 2–3 min, duration 30 min or more
> [0.0833-2] **Atracurium**, 1 month to 2 years | 0.3–0.4 mg/kg IV over 1 min ;; Onset 2–3 min, duration 35–45 min
> [2-] **Atracurium**, from 2 years | 0.4–0.5 mg/kg IV over 1 min ;; Onset 2–3 min, duration 35–45 min
### Which one
>> Child | Choose
> **Hyperkalemia, burn, crush, spinal cord injury, muscle disease, past malignant hyperthermia** | Rocuronium ;; **Never succinylcholine**
> **Renal or hepatic failure** | Rocuronium once is fine, but it lasts longer ;; Cisatracurium to stay paralyzed
> **Asthma or unstable BP** | Not atracurium: it releases histamine
> **Myasthenia or weak muscles** | Call anesthesia first ;; Small dose, monitor the twitches
> **Difficult airway expected** | Reconsider before any neuromuscular blockade ;; Sugammadex counted and ready
> **Seizures** | Paralysis hides them: EEG as soon as possible
### Reversal
>> After | Give
> **Rocuronium**, cannot intubate | Sugammadex 16 mg/kg IV (max 1,000 mg), about 3 min after the dose ;; It does not replace the airway plan
> **Rocuronium or vecuronium**, deep block | Sugammadex 4 mg/kg IV
> **Rocuronium or vecuronium**, twitches back | Sugammadex 2 mg/kg IV
> **Cisatracurium or atracurium** | Neostigmine with atropine, only once twitches are back
> **Succinylcholine** | Nothing reverses it. Wait 4–6 min
- The US label does not advise rocuronium for rapid intubation in children. The dose here is from the Harriet Lane Handbook and is common practice.`]],
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.
Peri-arrest bolus epinephrine practices amongst pediatric resuscitation experts. Resusc Plus. 2022. PMID: 35072126. (Usual first dose 1 mcg/kg, from a 10 mcg/mL syringe; expert survey.)
Harriet Lane Handbook, 2026: Table 1.2, rapid sequence intubation medications (rocuronium, succinylcholine, vecuronium).
US FDA labels: cisatracurium (Gland Pharma, 2025), atracurium (AuroMedics, 2022; onset and duration are from adults), rocuronium (Sagent, 2026).`
  },
  "pertussis": {
    presentation: `Bordetella pertussis infection in young infants — most dangerous < 3 months, especially if unimmunized or born to unimmunized mothers.
• Presentation: coryza, then paroxysmal cough, apnea, cyanosis and post-tussive vomiting; infants may have apnea WITHOUT cough or whoop.
• Hallmark laboratory clue: marked lymphocytosis — WBC can exceed **50 × 10⁹/L**; hyperleukocytosis drives pulmonary hypertension: act early.
• Severity markers:
- Apnea requiring stimulation or ventilation
- Pneumonia, seizures, pulmonary hypertension
- WBC rising rapidly, or > 50 × 10⁹/L with cardiorespiratory compromise
• Suspect it in any apneic young infant in season, even afebrile — and notify public health.`,
    differentials: `• Bronchiolitis / viral LRTI (wheeze and crackles dominate, lymphocytosis absent)
• Bacterial pneumonia / sepsis in the young infant
• Gastro-esophageal reflux with apnea / apparent life-threatening event (BRUE)
• Congenital heart disease with pulmonary hypertension
• Metabolic disease presenting with apnea and encephalopathy
• Other Bordetella / adenovirus / Mycoplasma infection — PCR panel helps separate`,
    investigations: `• Nasopharyngeal PCR for B. pertussis is the test of choice (pernasal swab / NPA); culture is slow and insensitive.
• CBC with differential: lymphocytosis and total WBC trend every 12–24 h in severe disease — the trajectory guides leukoreduction decisions.
• Blood gas, glucose (hypoglycemia in critically ill infants), electrolytes, creatinine, CRP; blood culture to exclude co-infection.
• Chest radiograph: perihilar infiltrates, atelectasis, pneumonia; assess for air leak.
• Echo in any ventilated or hypoxemic infant: pulmonary hypertension and right heart strain change management and ECMO candidacy.
• Continuous apnea / SpO₂ monitoring for ALL admitted young infants, even if currently well between episodes.`,
    treatment: `1. Admit, isolate (droplet precautions), continuous apnea and saturation monitoring; minimal handling — handling provokes paroxysms and apnea.
2. Azithromycin early, PO or IV, once daily:
>> Age | Dose
> [0-0.5] Under 6 months | **10 mg/kg** on all 5 days
> [0.5-] From 6 months | Day 1: **10 mg/kg (max 500 mg)** ;; Days 2–5: **5 mg/kg (max 250 mg)**
- Preferred in newborns: erythromycin carries a risk of pyloric stenosis.
- It limits spread. It does not shorten coughing that is already established.
- Macrolide resistance or no response, with infectious diseases: **co-trimoxazole** from 2 months; IV piperacillin or cefoperazone-sulbactam under 2 months or if severe.
3. Supportive respiratory care: O₂, HFNC or CPAP for apnea/hypoxemia; suction only when needed, gently.
4. Intubate and ventilate for recurrent apnea, exhaustion or refractory hypoxemia
- Expect labile pulmonary hypertension
- Avoid hypoxia, acidosis and agitation, consider inhaled nitric oxide for documented pulmonary hypertension
5. Leukocytosis with cardiac or respiratory failure:
- Contact hematology and PICU for exchange transfusion or leukapheresis
- Do not wait for cardiorespiratory collapse
>> Leukocytes, × 10⁹/L | Action
> 30 or more and rising | Severe: PICU, repeat often
> Over 50 and rising | Plan exchange now
> Over 70–100 | Exchange, and discuss ECMO early
6. Treat co-infection and complications:
- Antibiotics for secondary pneumonia, anticonvulsants for seizures
- Careful fluids and small NG feeds: paroxysms cause vomiting and aspiration
7. Offer macrolide post-exposure prophylaxis to close contacts per public health advice, and check household immunization status.`,
    escalation: `• Apnea, rising WBC, pneumonia or any oxygen requirement in an infant < 3 months → PICU or intermediate care.
• WBC > 50 × 10⁹/L, pulmonary hypertension on echo, or ventilatory failure:
- PICU attending and hematology the same day about exchange transfusion or leukoreduction
• ECMO: perform leukoreduction and refer EARLY, before irreversible pulmonary hypertension, and discuss candidacy with the ECMO center.
• Deterioration is often sudden (apnea, pulmonary hypertensive crisis) — no unmonitored transfers within the hospital.`,
    pitfalls: `• Discharging or ward-managing an apneic infant without continuous monitoring because of normal appearance between episodes.
• Expecting antibiotics to stop the cough — paroxysms continue for weeks; counsel parents and treat for transmission control.
• Missing the rising WBC trend: a single value underestimates risk — plot it, and act on trajectory plus physiology, not one number.
• Erythromycin in the first month of life → infantile hypertrophic pyloric stenosis; use azithromycin.
• Late ECMO referral after established severe pulmonary hypertension, when benefit is least likely.`,
    sources: `Mi YM, Deng JK, Zhang T, et al. Expert consensus for pertussis in children: new concepts in diagnosis and treatment. World J Pediatr. 2024;20(12):1209-1222. DOI: 10.1007/s12519-024-00848-5. PMID: 39537933.
Guo S, Zhu Y, Guo Q, et al. Severe pertussis in infants: a scoping review. Ann Med. 2024;56(1):2352606. DOI: 10.1080/07853890.2024.2352606. PMID: 38728617.
Centers for Disease Control and Prevention. Pertussis (Whooping Cough): Clinical Guidance — Treatment and Prophylaxis. CDC.
UK Health Security Agency. Immunisation against infectious disease (Green Book), Chapter 24: Pertussis.`
  }
});
