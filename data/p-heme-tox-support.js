/* Phase 2 content: Hematology, toxicology, support & transport */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "sickle-cell": {
    presentation: `Child with sickle cell disease with new pulmonary infiltrate plus fever, cough, chest pain, tachypnea or hypoxemia = acute chest syndrome (ACS).
Stroke presents with focal weakness, aphasia, seizure, severe headache or reduced consciousness.
Severity markers: SpO₂ <92% in air, rising work of breathing, Hb fall ≥20 g/L, multilobar disease, altered neurology.
Assess ABCDE immediately — ACS and stroke can progress within hours.`,
    differentials: `• Pneumonia — bacterial, viral or atypical; often coexists with ACS
• Pulmonary vaso-occlusive crisis / fat embolism after long-bone pain crisis
• Asthma / reactive airways disease
• Pulmonary edema from over-transfusion or fluid overload
• Ischemic stroke vs hemorrhagic stroke vs transient ischemic attack
• Meningitis / sepsis in functionally asplenic child
• Subarachnoid hemorrhage — thunderclap headache, vomiting, reduced GCS`,
    investigations: `Bedside: continuous SpO₂, cardiorespiratory monitoring, neurological observations / GCS, pain score.
Laboratory: CBC and reticulocytes, HbS percentage, type and crossmatch, electrolytes, creatinine, liver function tests, CRP, blood culture, blood gas with lactate.
Imaging: chest radiograph in all suspected ACS; urgent non-contrast CT head then MRI/MRA for focal neurology.
Microbiology: respiratory viral panel, sputum / blood cultures; consider atypical serology.
Compare Hb and platelets with steady-state values — a falling Hb or platelets suggests severe ACS.
Transcranial Doppler velocities guide chronic stroke-prevention program, not acute management.`,
    treatment: `1. ABCDE, high-flow O₂ to keep SpO₂ ≥95% or at child's baseline; sit upright, continuous monitoring.
2. Incentive spirometry — 10 maximal inspirations every 2 h while awake; encourage mobilization and oral fluids.
3. Analgesia, avoiding oversedation:
- **paracetamol 15 mg/kg (max 1 g) q6h**
- Severe pain: add IV morphine by age:
>> Age | Morphine IV, titrated
> [0-0.5] Under 6 months | **0.025–0.05 mg/kg (max 2 mg)** ;; Continuous cardiorespiratory monitoring
> [0.5-] From 6 months | **0.1 mg/kg (max 10 mg)**
4. Antibiotics, both:
- **ceftriaxone 50 mg/kg (max 2 g) IV once daily**
- **azithromycin 10 mg/kg (max 500 mg) PO/IV once daily**
5. Maintenance fluids only if unable to drink — avoid overload; correct dehydration cautiously.
6. Simple transfusion **10 mL/kg packed red blood cells** for any of:
- Hb down by >10–20 g/L
- Hb <60 g/L
- Worsening hypoxemia
- Target Hb ~100 g/L. Do not exceed 110 g/L.
7. Exchange transfusion (urgent, hematology-led) for severe ACS: SpO₂ <90% despite O₂, multilobar disease, rapid progression, or any acute stroke — aim HbS <30%.
8. Bronchodilator only if wheeze / known asthma; involve hematology and PICU early.
9. Place the child by severity of ACS:
>> Severity | Care
> Mild: SpO₂ ≥92% in air, single lobe | Ward or intermediate care, measures above
> Moderate–severe: SpO₂ <92%, multilobar, rising O₂ need | PICU. High flow or CPAP early. Discuss exchange transfusion before exhaustion
10. If ventilated:
- Lung-protective settings, and treat bronchospasm
- Transfuse to keep Hb ~100 g/L while avoiding overload
- Involve hematology in every ventilated patient`,
    escalation: `Escalate to PICU / hematology center for SpO₂ <90% on O₂, rising respiratory rate or PaCO₂, multilobar ACS, or need for exchange transfusion.
Non-invasive ventilation for hypoxemia despite O₂; intubation for exhaustion, apnea or falling GCS.
Acute stroke: immediate exchange transfusion and transfer to a center with pediatric neurology / neurosurgery.
Refractory hypoxemia despite ventilation and exchange transfusion:
- Early discussion of inhaled nitric oxide and ECMO referral with hematology and the ECMO center, before multiorgan failure
After stroke, enroll in chronic transfusion program (regular transfusion to keep HbS <30%) and stroke surveillance.`,
    pitfalls: `• Treating ACS as simple pneumonia without incentive spirometry, transfusion thresholds or hematology input
• Over-transfusing — Hb >110 g/L raises viscosity and can worsen vaso-occlusion
• Excess IV fluids precipitating pulmonary edema
• Missing stroke because headache / weakness is attributed to pain crisis or morphine
• Delaying exchange transfusion while awaiting MRI in a child with clear focal neurology`,
    sources: `Chou ST et al. American Society of Hematology 2020 guidelines for sickle cell disease: transfusion support. Blood Adv. 2020;4:327-355. DOI: 10.1182/bloodadvances.2019001143. PMID: 31985807.
DeBaun MR, Jordan LC et al. American Society of Hematology 2020 guidelines for sickle cell disease: prevention, diagnosis, and treatment of cerebrovascular disease in children and adults. Blood Adv. 2020;4(8):1554-1588. DOI: 10.1182/bloodadvances.2019001142. PMID: 32298430.
Zhang Y, Vanderpool SF, Hammerschlag MR. Management of acute chest syndrome in children with sickle cell disease: impact of vaccination and respiratory panels. Expert Rev Respir Med. 2026;20(11):1311-1319. DOI: 10.1080/17476348.2026.2725915. PMID: 42673552.`
  },
  "tumor-lysis": {
    presentation: `Metabolic emergency from rapid tumor cell breakdown, usually 12–72 h after chemotherapy for high-burden leukemia / lymphoma (also spontaneous).
Cairo–Bishop: ≥2 of raised uric acid, potassium, phosphate, or hypocalcemia, plus renal injury, arrhythmia or seizure.
Signs are often silent — hyperkalemia arrhythmia, oliguria, tetany, seizures.
Risk stratify before chemotherapy: tumor burden, LDH, baseline renal function and uric acid.`,
    differentials: `• Acute kidney injury from sepsis, nephrotoxins or dehydration
• Hyperkalemia from hemolyzed sample, renal failure or acidosis
• Tumor infiltration of kidneys / obstructive uropathy
• Sepsis / septic shock in neutropenic child
• Hyperleukocytosis / leukostasis in presenting leukemia
• Adrenal insufficiency / other cause of refractory hyperkalemia`,
    investigations: `Labs every 4–6 h in high-risk / established TLS: electrolytes, creatinine, calcium (ionized), phosphate, magnesium, uric acid, LDH.
CBC, coagulation, blood gas; strict fluid balance, daily weights, urine output target.
ECG / continuous cardiac monitoring for hyperkalemia — peaked T waves, wide QRS.
Renal ultrasound if oliguria persists — exclude obstruction.
G6PD screen before rasburicase if result can be obtained without delaying treatment.
Define Cairo–Bishop grade to guide dialysis discussion with nephrology.`,
    treatment: `1. Stop nephrotoxins, continuous ECG monitoring, strict input/output; involve oncology and nephrology early.
2. Hyperhydration: **0.9% saline / balanced crystalloid 2–3 L/m²/day** (no added potassium), target urine output >2 mL/kg/h; no routine urinary alkalinization.
3. Uric acid control — low / intermediate risk: **allopurinol 10 mg/kg/day (max 800 mg/day) PO divided q8h**.
4. High risk or established TLS: **rasburicase 0.1–0.2 mg/kg IV once**, repeat per uric acid.
- Round down to a whole 1.5 mg vial.
- Avoid in G6PD deficiency: hemolysis / methemoglobinemia.
- Afterwards, blood for uric acid must go on ice.
5. Hyperkalemia:
>> Goal | Give
> Myocardial protection, with ECG changes | **Calcium gluconate 10% 60 mg/kg IV (0.6 mL/kg, max 3 g)**
> Shift K⁺ | **Insulin 0.1 units/kg IV (max 5 units)** ;; with **dextrose 0.5 g/kg (max 25 g)** ;; Nebulized salbutamol
> Remove K⁺ | Potassium binder per local protocol
6. Hyperphosphatemia: phosphate restriction, oral phosphate binders; avoid IV calcium unless symptomatic hypocalcemia (calcium × phosphate precipitation).
7. Furosemide only for fluid overload with adequate filling — not to force diuresis in hypovolemia.
8. Dialysis for refractory hyperkalemia, hyperphosphatemia with symptomatic hypocalcemia, volume overload, uremia or oliguria despite above.`,
    escalation: `PICU for cardiac monitoring if K⁺ >6 mmol/L, arrhythmia, seizures, or oliguric renal failure.
Early nephrology referral — do not wait for classic dialysis thresholds in rapidly progressing TLS.
Continuous renal replacement therapy preferred if hemodynamically unstable; intermittent hemodialysis clears phosphate / potassium faster if tolerated.
Escalate chemotherapy / cytoreduction decisions only with oncology.`,
    pitfalls: `• Adding potassium to hydration fluids or giving routine bicarbonate urinary alkalinization
• Giving IV calcium for asymptomatic hypocalcemia in hyperphosphatemia — worsens metastatic calcification
• Using rasburicase without considering G6PD deficiency, or sending uric acid samples not on ice (falsely low)
• Treating a hemolyzed potassium result aggressively without a repeat / blood gas sample
• Delaying dialysis while repeating ineffective medical therapy for refractory hyperkalemia`,
    sources: `Perissinotti AJ, Bishop MR, Bubalo J, et al. Expert consensus guidelines for the prophylaxis and management of tumor lysis syndrome in the United States: Results of a modified Delphi panel. Cancer Treat Rev. 2023;120:102603. DOI: 10.1016/j.ctrv.2023.102603. PMID: 37579533.
Cairo MS, Bishop M. Tumour lysis syndrome: new therapeutic strategies and classification. Br J Haematol. 2004;127:3-11. DOI: 10.1111/j.1365-2141.2004.05094.x.
Cairo MS et al. Recommendations for the evaluation of risk and prophylaxis of tumour lysis syndrome in adults and children with malignant diseases. Br J Haematol. 2010.
Chan YLT, El-Sharkawi D, Shah P, et al. British Society for Haematology updated guidelines for the diagnosis and management of tumour lysis syndrome in adults and children with haematological malignancies. Br J Haematol. 2025;207(4):1248-1258. DOI: 10.1111/bjh.70092. PMID: 40903841. (Newer edition. Only the abstract could be read, so no dose here was changed from it.)`
  },
  "leukostasis": {
    presentation: `Symptomatic hyperleukocytosis — usually WCC >100 × 10⁹/L in AML (lower in total) with end-organ dysfunction from leukocyte plugging.
Respiratory: hypoxemia, tachypnea, diffuse infiltrates. Neurological: headache, confusion, visual change, focal signs, reduced GCS.
Also priapism, renal failure, myocardial ischemia and DIC / bleeding.
Count alone does not define it — symptoms make it an emergency.`,
    differentials: `• Acute chest syndrome / pneumonia / ARDS
• Intracranial hemorrhage (thrombocytopenia and DIC coexist)
• Tumor lysis syndrome with renal failure
• Sepsis / septic shock at presentation
• Leukemic CNS infiltration / chloroma
• Pulmonary hemorrhage`,
    investigations: `Laboratory: CBC with differential and blast count, peripheral blood smear, electrolytes, creatinine, calcium, phosphate, uric acid, LDH, coagulation / DIC screen.
Blood gas — note: very high WCC can cause spurious hypoxemia (leukocyte larceny) on delayed samples; analyze immediately and correlate with SpO₂.
Chest radiograph, ECG; CT head if focal neurology or reduced GCS (exclude bleed before leukapheresis).
type and screen serum; HLA typing and baseline labs before cytoreduction if this does not delay treatment.
Lumbar puncture deferred until count controlled and coagulopathy corrected.`,
    treatment: `1. ABCDE, high-flow O₂, PICU admission; involve hematology / oncology immediately.
2. Hyperhydration: **crystalloid 2–3 L/m²/day** (no added potassium), monitor for fluid overload and TLS.
3. Start TLS prophylaxis — **allopurinol 10 mg/kg/day (max 800 mg/day)** or rasburicase if high TLS risk (see TLS pathway).
4. Cytoreduction, directed by oncology:
- **Hydroxyurea 50–60 mg/kg/day PO in 2–3 divided doses** as a bridge; oncology sets the dose
- Urgent disease-directed chemotherapy is the definitive count reduction
5. Avoid red blood cell transfusion if possible — it raises whole-blood viscosity
- If essential for symptomatic anemia, transfuse slowly in small aliquots after discussion with hematology
6. Correct coagulopathy / thrombocytopenia for bleeding or procedures: platelets and cryoprecipitate as guided by hematology.
7. Leukapheresis only for symptomatic leukostasis (severe respiratory / neurological dysfunction) as a temporizing measure while chemotherapy is arranged
- Requires central access and specialist center
8. Treat DIC, TLS and infection concurrently; broad-spectrum antibiotics if febrile neutropenic / septic.`,
    escalation: `Immediate transfer to tertiary hematology / PICU center with leukapheresis capability if symptomatic.
Intubation for hypoxemic respiratory failure or airway protection — anticipate difficult post-intubation course and pulmonary hemorrhage.
Renal replacement therapy for TLS / renal failure indications.
Reassess neurology frequently — intracranial bleed may need neurosurgical input and platelet support.`,
    pitfalls: `• Transfusing red blood cells to a normal Hb and precipitating worsening leukostasis
• Delaying chemotherapy while arranging leukapheresis — apheresis is temporary and does not treat the leukemia
• Performing lumbar puncture or central line insertion with uncorrected DIC / severe thrombocytopenia
• Trusting a low PaO₂ from a delayed gas sample without checking SpO₂ (leukocyte larceny)
• Missing concurrent TLS and DIC while focusing only on the leukocytes`,
    sources: `American Society for Apheresis. Guidelines on the Use of Therapeutic Apheresis in Clinical Practice — leukocytapheresis in hyperleukocytosis / leukostasis. J Clin Apher. (ASFA, updated editions).
Emergencies in Hematology: Why, When and How I Treat? J Clin Med. 2024. PMCID: PMC11728391. (Hydroxyurea 50–60 mg/kg/day.)
Mamez AC, Raffoux E, Chevret S, et al. Pre-treatment with oral hydroxyurea prior to intensive chemotherapy improves early survival of patients with high hyperleukocytosis in acute myeloid leukemia. Leuk Lymphoma. 2016;57:2281-2288. PMID: 26849624.`
  },
  "dic": {
    presentation: `Disseminated intravascular coagulation in sepsis: simultaneous microvascular thrombosis and bleeding from consumption of platelets and coagulation factors.
Signs: oozing from lines / wounds, purpura fulminans, digital ischemia, organ dysfunction, or occult bleeding.
ISTH overt DIC score ≥5 is compatible with overt DIC (platelets, fibrinogen, PT prolongation, D-dimer).
D-dimer above 3 × the upper limit scores 2 points, above 7 × scores 3
Always driven by an underlying cause — sepsis, trauma, malignancy, liver failure.`,
    differentials: `• Thrombotic thrombocytopenic purpura / hemolytic uremic syndrome
• Acute liver failure with coagulopathy (factor deficiency without consumption)
• Vitamin K deficiency bleeding
• Massive transfusion dilutional coagulopathy
• Heparin-induced thrombocytopenia (rare in children)
• Primary fibrinolysis / congenital bleeding disorder unmasked by illness`,
    investigations: `Laboratory: CBC and peripheral smear (schistocytes), PT/APTT, fibrinogen, D-dimer / FDPs, repeat 6–12 hourly to trend.
Calculate ISTH DIC score: platelets, fibrin-related marker, PT prolongation, fibrinogen.
Blood gas, lactate, liver function tests, renal function, ionized calcium (citrate / consumption).
Blood cultures and septic screen; imaging for occult bleeding source if indicated.
Viscoelastic testing (TEG / ROTEM) where available to guide component therapy during bleeding.
Do not delay treating the underlying cause while confirming the score.`,
    treatment: `1. Treat the cause — source control, **early antibiotics per sepsis pathway**, and organ support; this is the definitive DIC therapy.
2. Do NOT give blood components for abnormal numbers alone if not bleeding and no procedure planned.
3. Active bleeding or high-risk procedure with thrombocytopenia:
- **Platelets 10–20 mL/kg (max 1 adult pack; 1 pack from 15 kg)**
- Target >50 × 10⁹/L, >100 × 10⁹/L for CNS bleeding / neurosurgery
4. Bleeding with prolonged PT/APTT: **FFP 15–20 mL/kg IV**.
5. Bleeding with fibrinogen <1.5 g/L: **cryoprecipitate 5–10 mL/kg IV (max 2 pools)** (or fibrinogen concentrate per hematology).
6. **Vitamin K 1 mg IV slowly** (age / weight per local policy) if deficiency possible; correct ionized hypocalcemia and acidosis.
7. Red blood cells for Hb / hemodynamics per transfusion thresholds, given slowly with reassessment.
8. Avoid routine heparin — reserve therapeutic anticoagulation for thrombosis-predominant DIC (e.g. purpura fulminans, large-vessel thrombosis) only on hematology advice.`,
    escalation: `PICU for bleeding with hemodynamic compromise, purpura fulminans, or multiorgan failure.
Hematology input for refractory bleeding, thrombosis-predominant disease, or suspected TTP/HUS (plasma exchange pathway).
Surgical / interventional source control for bleeding or necrotic tissue.
Protein C concentrate may be considered in meningococcal purpura fulminans only in specialist centers per local policy.`,
    pitfalls: `• Chasing laboratory values with components in a non-bleeding child — transfusion has its own harms
• Giving heparin routinely in bleeding DIC
• Missing purpura fulminans / limb ischemia while focused on oozing
• Forgetting ionized calcium, temperature and acidosis, which worsen coagulopathy
• Assuming DIC when the diagnosis is TTP/HUS or liver failure — management differs`,
    sources: `Iba T, Levy JH, Maier CL, et al. Updated definition and scoring of disseminated intravascular coagulation in 2025: communication from the ISTH SSC Subcommittee on Disseminated Intravascular Coagulation. J Thromb Haemost. 2025;23(7):2356-2362. DOI: 10.1016/j.jtha.2025.03.038. PMID: 40216223. (Abstract read.)
Koç A, Aydoğdu N. Prognostic value of the 2025 ISTH disseminated intravascular coagulation score for mortality in medical intensive care unit patients. Diagnostics (Basel). 2026;16(23):4146. DOI: 10.3390/diagnostics16234146. PMID: 43174541. (The 2025 point table was read here.)
Taylor FB Jr et al. Towards definition, clinical and laboratory criteria, and a scoring system for disseminated intravascular coagulation (ISTH). Thromb Haemost. 2001;86:1327-1330. PMID: 11816725.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.`
  },
  "ecmo": {
    presentation: `Consider ECMO when potentially reversible respiratory or cardiac failure is refractory to maximal conventional therapy.
Respiratory (VV): severe PARDS / pneumonia / aspiration with refractory hypoxemia or hypercapnic acidosis.
Cardiac (VA): septic or cardiogenic shock, myocarditis, post-cardiotomy failure, refractory arrhythmia, cardiac arrest (E-CPR).
Neonatal-style trigger adapted for children: oxygenation index persistently >40, or OI >20 with rapid deterioration despite optimization.`,
    differentials: `• Reversible causes not yet optimized — pneumothorax, tube displacement, pulmonary hemorrhage
• Congenital heart disease / shunt physiology needing surgery, not ECMO alone
• Irreversible lung disease without transplant option
• Severe neurological injury where ECMO would not change outcome
• Sepsis with uncontrolled source requiring surgery first`,
    investigations: `Blood gas and oxygenation index: OI = (mean airway pressure × FiO₂ × 100) / PaO₂.
Echo — ventricular function, structural disease, pericardial effusion; essential before VA cannulation planning.
CBC, coagulation, crossmatch, electrolytes, creatinine, lactate trend, blood cultures; cranial ultrasound / CT head if arrest or neurology.
Document contraindication screen: irreversible organ failure, severe brain injury, uncontrolled bleeding, prolonged CPR without ROSC (relative).
Confirm weight / vessel size for cannula selection with the ECMO center — call early, before the child is in extremis.`,
    treatment: `1. Call the regional ECMO center early — referral is a discussion, not a commitment; do not wait for arrest.
2. Optimize conventional therapy while awaiting decision: lung-protective ventilation, prone positioning, neuromuscular blockade, inhaled nitric oxide where indicated.
3. VA ECMO for cardiac failure / combined cardiorespiratory failure and E-CPR; VV ECMO for isolated respiratory failure with preserved cardiac function.
4. Cannulation, led by the ECMO team:
- Ultrasound-guided vessel access
- Systemic **heparin bolus per center protocol**
- Neck or central, surgical or percutaneous, by age and size
5. Anticoagulation on circuit with heparin infusion titrated to ACT / anti-Xa per center protocol; daily circuit, hemolysis and bleeding checks.
6. Lung rest ventilation on VV/VA for respiratory failure; minimize ventilator-induced lung injury.
7. E-CPR: activate during ongoing high-quality CPR for witnessed arrest with reversible cause — cannulation during CPR only by an ECMO team.
8. Daily multidisciplinary review: recovery, complications, and whether continuation remains in the child's interest.`,
    escalation: `Referral triggers, any of:
- OI >40 for >4 h, or OI >20 and worsening
- pH <7.15 from hypercapnia despite maximal ventilation
- Refractory septic or cardiogenic shock on escalating vasoactive drugs
- Cardiac arrest
Transport on mobile ECMO by the retrieval ECMO team if the child is too unstable for conventional transfer.
Contraindications, few are absolute:
- Irreversible brain injury or multiorgan failure
- Uncontrolled hemorrhage
- Lethal chromosomal or congenital anomaly
- Prolonged CPR with poor neurologic markers
Family discussion with the ECMO center about prognosis, complications and possible non-recovery before cannulation where time allows.`,
    pitfalls: `• Referring too late — after prolonged high-pressure ventilation or cardiac arrest with prolonged downtime
• Assuming ECMO replaces source control / surgery for the underlying cause
• Missing intracranial hemorrhage risk — anticoagulation on circuit worsens it
• Transporting an ECMO candidate conventionally when mobile ECMO retrieval is safer
• Presenting ECMO to families as a cure rather than a bridge to recovery, decision or transplant assessment`,
    sources: `Extracorporeal Life Support Organization. ELSO Red Book: The ELSO Guide to Extracorporeal Life Support. 6th ed.; ELSO Guidelines for Cardiopulmonary Extracorporeal Life Support.
Emeriaud G et al. PALICC-2. Pediatr Crit Care Med. 2023 — ECMO considerations.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.`
  },
  "transfusion": {
    presentation: `Transfuse for physiology and bleeding, not numbers alone — assess perfusion, lactate, ongoing losses and cause of anemia.
Restrictive strategy is standard in stable PICU patients (TRIPICU): threshold Hb 70 g/L.
Higher thresholds apply in cyanotic congenital heart disease, severe hypoxemia, hemodynamic instability and active bleeding.
Know the product, dose, compatibility check and transfusion reaction response before starting.
Severe anemia: Hb <40–50 g/L, or any anemia with high-output cardiac failure.
- Signs of decompensation: tachycardia, gallop rhythm, hepatomegaly, respiratory distress, lactic acidosis or altered consciousness.
- Chronic severe anemia (malaria, nutritional, hemolysis) tolerates anemia surprisingly well until compensation fails.
- Transfuse for the physiology, slowly.`,
    differentials: `• Acute hemorrhage vs chronic anemia vs hemolysis — cause changes urgency and product choice
• Transfusion reaction: febrile, allergic, TRALI, TACO, acute hemolytic reaction
• Fluid overload (TACO) vs new ARDS (TRALI) in post-transfusion respiratory deterioration
• Dilutional coagulopathy in massive transfusion vs DIC
• Iron deficiency / nutritional anemia not requiring transfusion`,
    investigations: `CBC, group and screen / crossmatch, coagulation, fibrinogen, ionized calcium, blood gas with lactate and Hb trend.
Viscoelastic testing (TEG / ROTEM) during major hemorrhage where available.
Two-sample group-and-save policy per local blood bank; confirm consent and special requirements (irradiated, CMV-negative) with hematology / blood bank.
Monitor temperature, potassium and calcium during rapid / large-volume transfusion.
Post-transfusion CBC / coagulation to reassess — do not stack products without rechecking.
For the cause of severe anemia:
- Reticulocyte count, LDH, bilirubin, direct antiglobulin test, peripheral blood smear
- Ferritin and iron studies, B12, folate
- Malaria blood smear where relevant`,
    treatment: `1. Red blood cells in a stable PICU patient:
>> Hb | Do
> 70 g/L or more | No red blood cells
> 50–70 g/L | Base the decision on clinical status
> Below 50 g/L | Transfuse
- Give **packed red blood cells 10–15 mL/kg at 5 mL/kg/h (max 1 adult unit)**.
- Target no more than 20 g/L above the threshold, then recheck. After transfusion 70–95 g/L is enough.
- Hemolytic anemia follows other rules: ask hematology.
2. Red blood cells in special groups:
>> Child, stable | Hemoglobin
> Cardiac: biventricular repair | No red blood cells at 70 g/L or more
> Cardiac: unrepaired | Keep at least 70–90 g/L, by reserve
> Cardiac: single ventricle, any stage | Do not transfuse on the number alone above 90 g/L
> Weak ventricle or pulmonary hypertension | No target. No gain above 100 g/L
> Acute brain injury | Consider between 70 and 100 g/L
> Cancer or stem cell transplant | 70–80 g/L
> Sickle cell, before general anesthesia | Raise to 100 g/L
> Sickle cell, acute chest | Simple transfusion; exchange if deteriorating
> Kidney replacement therapy (CKRT) | No routine red blood cells above 70 g/L
> ECMO | By oxygen delivery, not by a number alone
- **No number is agreed** for severe hypoxemia, unstable shock or active bleeding. Decide on oxygen delivery; improve output, oxygen and sedation too.
3. Platelets, **10–20 mL/kg (max 1 adult pack; 1 pack from 15 kg)**:
>> Count, × 10⁹/L | Give when
> Below 10 | Always, to prevent bleeding
> Below 20 | Fever or sepsis
> Below 50 | Bleeding, or before most procedures
> Below 100 | Neurosurgery, ocular surgery or intracranial hemorrhage
4. **FFP 15–20 mL/kg** for bleeding with coagulopathy / DIC — not for volume or isolated number correction. With an INR of 1.5 or less it is unlikely to help.
5. **Cryoprecipitate 5–10 mL/kg (max 2 pools)** for fibrinogen <1.5 g/L with bleeding (target >1.5–2.0 g/L in major hemorrhage).
6. Massive transfusion: activate the major hemorrhage protocol, **red blood cells : plasma : platelets between 2:1:1 and 1:1:1**.
>> Product | Each round | Max
> Red blood cells | 20 mL/kg | 4 units
> Plasma | 20 mL/kg | 4 units
> Platelets | 15–20 mL/kg | 1 pack
> Cryoprecipitate | 10 mL/kg | 2 pools
- Add **tranexamic acid 15 mg/kg (max 1 g) IV** within 3 h of the injury or bleeding.
7. Special products:
- Irradiated components for immunodeficiency / post-transplant / intrauterine transfusion history
- CMV-negative for at-risk neonates / immunocompromised — confirm with blood bank
8. Stop transfusion and seek urgent help for suspected reaction; keep line open with saline, inform blood bank, return unit for investigation.
9. Severe chronic anemia with cardiac decompensation: small aliquots, **packed red blood cells 5 mL/kg over 3–4 h**, reassess, repeat.
- Consider a diuretic and continuous monitoring, per hematology.
- Rapid, large volumes cause pulmonary edema.`,
    escalation: `Major hemorrhage protocol and OR / interventional radiology for surgical bleeding — transfusion buys time, it does not stop bleeding.
Hematology advice for refractory coagulopathy, suspected TTP/HUS, or complex antibody / rare blood group patients.
Cell salvage and antifibrinolytics per surgical / trauma protocol where appropriate.
Escalate to ECMO center discussion if transfusion need reflects refractory cardiorespiratory failure, not just anemia.`,
    pitfalls: `• Transfusing a stable child at Hb 90 g/L out of habit — TRIPICU supports 70 g/L
• Using FFP as volume expansion or to correct a mildly prolonged INR before a low-risk procedure
• Forgetting irradiated / CMV requirements in immunocompromised children
• Missing TACO in cardiac / renal patients — give slowly, consider furosemide cover per attending
• Not rechecking calcium, potassium and temperature during massive transfusion
• Rapid transfusion of the chronically severely anemic child in high-output failure — small slow aliquots, reassess between units`,
    sources: `Lacroix J et al. Transfusion strategies for patients in pediatric intensive care units (TRIPICU). N Engl J Med. 2007;356:1609-1619. DOI: 10.1056/NEJMoa066240. PMID: 17442904.
National Institute for Health and Care Excellence. Blood transfusion. NICE Guideline NG24. 2015.
Valentine SL, Bembea MM, Muszynski JA, et al. Consensus Recommendations for RBC Transfusion Practice in Critically Ill Children From the Pediatric Critical Care Transfusion and Anemia Expertise Initiative (TAXI). Pediatr Crit Care Med. 2018;19(9):884-898. PMID: 30180125. (Full text read.)
Pediatric Critical Care Transfusion and Anemia Expertise Initiative (TAXI-CAB). Plasma and platelet transfusion recommendations — Executive Summary. Pediatr Crit Care Med. 2022. DOI: 10.1097/PCC.0000000000002851.
New HV, Berryman J, Bolton-Maggs PHB, et al. Guidelines on transfusion for fetuses, neonates and older children. Br J Haematol. 2016;175:784-828. PMID: 27861734. (Product volumes, rates and maximums; a 2026 edition exists.)`
  },
  "transport": {
    presentation: `Transport is a high-risk intervention — the child must be stabilized before transfer; an unstable departure rarely improves in transit.
Indications: need for PICU, specialist surgery, neurosurgery, ECMO or investigations unavailable locally.
Use the STABLE framework: Glucose, Temperature, Airway, Blood pressure, Lab work, Emotional support.
The retrieval team / receiving PICU should be contacted early — advice often changes pre-transfer management.`,
    differentials: `• Deterioration en route from unrecognized pneumothorax, tube displacement or obstructed ETT
• Hypothermia and hypoglycemia in infants during long transfers
• Raised intracranial pressure worsened by hypercapnia, hypotension or agitation in transit
• Equipment / battery / oxygen supply failure rather than patient deterioration
• Sepsis progression during transfer delay — antibiotics and fluids must not wait for departure`,
    investigations: `Pre-departure checklist: airway secured and ETT position confirmed on chest radiograph and capnography, two patent IV / IO accesses.
Recent blood gas, glucose, electrolytes; imaging and notes copied; blood products traveling with the child if indicated.
Calculate oxygen requirement for the journey plus reserve (at least double expected use); check battery charge on all devices.
Document observations, infusions and drugs given; confirm receiving unit, bed and estimated arrival time.
Reassess immediately before departure — if the child has deteriorated, re-stabilize and inform the retrieval team.`,
    treatment: `1. Stabilize before transfer: secure airway, treat pneumothorax, correct hypotension, hypoglycemia and seizures — do not depart with untreated ABCDE problems.
2. Glucose: check glucose, treat hypoglycemia **10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL)**, start maintenance dextrose infusion for infants / at-risk children.
3. Temperature: active warming, hat and warmed fluids; target normothermia (unless post-arrest protocol states otherwise).
4. Airway / breathing: continuous capnography for intubated children, spare ETT, suction, self-inflating bag and full oxygen reserve.
5. Blood pressure:
- Secure access ×2, fluid / vasoactive infusions on battery pumps with spare syringes prepared
- **Epinephrine infusion** running before departure if shock is likely en route
6. Monitoring: ECG, SpO₂, capnography, NIBP / arterial line, temperature — with audible alarms and printed / recorded observations.
7. Communication:
- Structured SBAR handover to the receiving team, documented referral
- Parents informed and given a contact plan
- Copies of notes, imaging and medication chart travel with the child
8. Drugs and equipment:
- Resuscitation drugs drawn up or immediately available
- Sedation and neuromuscular blockade for intubated children
- Emergency airway and chest drain equipment accessible`,
    escalation: `Request specialist retrieval team (rather than local transfer) for intubated, vasoactive-dependent, neurocritical or ECMO-candidate children.
Delay departure and escalate locally if the child deteriorates — re-intubation, chest drain or escalation of vasoactives before leaving.
En route deterioration: stop the ambulance if a procedure (e.g. needle decompression) cannot be done safely moving.
Receiving center escalation on arrival: direct to PICU / OR / imaging as pre-agreed, with team handover at the bedside.`,
    pitfalls: `• Departing before stabilization — scoop and run has no place in pediatric critical care transfer
• No capnography for an intubated child in transit
• Underestimating oxygen / battery needs for the journey
• Single IV access and no spare infusion syringes for a vasoactive-dependent child
• Parents not told where the child is going, or notes / imaging not traveling with the child`,
    sources: `Wilcox SR, Wax RS, Meyer MT, et al. Interfacility Transport of Critically Ill Patients. Crit Care Med. 2022;50(10):1461-1476. DOI: 10.1097/CCM.0000000000005639. PMID: 36106970.
Paediatric Intensive Care Society (UK). Standards for the Care of Critically Ill Children / transport standards.
Warren J et al. S.T.A.B.L.E. Program: Post-Resuscitation / Pre-Transport Stabilization Care of Sick Infants. 6th ed.`
  }
});
