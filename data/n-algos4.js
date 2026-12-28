"use strict";
/* Algorithms for the remaining chapters, part 3: trauma and environment, GI, hematology and oncology, support, cardiac surgery, postoperative care. addAlgo is in n-algos2.js. */
(function () {
  /* ================= TRAUMA AND ENVIRONMENT ================= */
  addAlgo("trauma-survey", "Major trauma: primary survey", `
* Major trauma. Trauma team activated
? Catastrophic external hemorrhage? || Yes || Direct pressure, tourniquet or hemostatic dressing || No
> Airway with cervical spine protection, high-flow oxygen
? Tension or open pneumothorax? || Yes || Tension: needle or finger thoracostomy, then drain ;; Open: occlusive dressing and drain || No
> Two large IV or IO lines, blood samples. Pelvic binder if a fracture is suspected
? Hemorrhagic shock? || Yes || **Red blood cells 20 mL/kg (max 4 units)** with plasma and platelets, 2:1:1 to 1:1:1 ;; **Tranexamic acid 15 mg/kg IV (max 1 g)** within 3 h ;; Calcium by ionized level. Limit crystalloid || No
% Blood pressure || Traumatic brain injury | **Avoid hypotension** || Hemorrhage without brain injury | Permissive targets until surgical control
? Unstable with abdominal or thoracic bleeding? || Yes || **Operating room or interventional radiology.** Do not wait for full imaging || No
> GCS, pupils, glucose. Full exposure, then prevent hypothermia
! Hypothermia, acidosis, coagulopathy and hypocalcemia: correct together
= Hemorrhage controlled: secondary survey, PICU, or early transfer to a trauma center`);

  addAlgo("burns", "Burns: first 24 hours", `
* Thermal burn. Stop the burning process, remove clothing and jewelry
> Cool with running water, ideally 20 min, within 3 h. No ice. Clean cover, keep the child warm
? Facial or oropharyngeal edema, inhalation injury or reduced consciousness? || Yes || **Early elective intubation**, uncut tube, 100% oxygen || No
> TBSA without simple erythema. Morphine 0.1 mg/kg IV (max 10 mg), titrated
? 10% TBSA or more? || Yes || **4 mL/kg × %TBSA over 24 h**, half in the first 8 h **from the time of injury** ;; Plus maintenance fluid || No
> Titrate to urine output 1 mL/kg/h or more, perfusion and lactate
? Circumferential full-thickness burn with impaired perfusion or chest expansion? || Yes || **Urgent escharotomy** with the burns center || No
! No prophylactic IV antibiotics. Tetanus cover if required
? Injury pattern inconsistent with the history? || Yes || Safeguarding referral || No
= Burns center: 10% TBSA or more, full-thickness, face, hands, feet, perineum, joints, inhalation, electrical or chemical`);

  addAlgo("drowning", "Drowning", `
* Submersion with respiratory impairment
? Breathing with a pulse? || No || **Rescue breaths first**, then CPR: the arrest is hypoxic || Yes
> Oxygen to SpO₂ 94–98%. Remove wet clothing. Core temperature, glucose
? Persistent hypoxemia? || Yes || High flow or CPAP ;; Failure or reduced consciousness: intubate with PEEP, lung-protective ventilation || No
% Hypothermia || Mild | Warm blankets, warmed fluids || Severe or in arrest | **Active internal rewarming**, discuss extracorporeal life support ;; Continue CPR during transport
? Trauma, seizure or arrhythmia as the precipitant? || Yes || Cervical spine, ECG for channelopathy, toxicology || No
! No prophylactic antibiotics, no corticosteroid
> After arrest: avoid hyperoxia, hypocapnia and hyperthermia. Treat fever
? Asymptomatic? || Yes || **Observe 6–8 h**, discharge if SpO₂ and examination stay normal || No, PICU
= Early ECMO contact for refractory hypoxemia. Safeguarding review where supervision is a concern`);

  addAlgo("non-accidental-trauma", "Injury with concern for abuse", `
* Bruising, fracture, burn or head injury inconsistent with the history or development
> **Treat the injury first.** ABCDE, analgesia
? Reduced consciousness, seizure or raised ICP? || Yes || PICU, neuroprotective care, CT, neurosurgery || No
? TEN-4-FACESp positive, or another concerning feature? || No || Document, review by a senior pediatrician || Yes
> **Admit to a safe area.** No discharge while the assessment is incomplete
> **Same-day safeguarding referral** and statutory services: a legal duty
> Separate, non-leading history from each caregiver. Record verbatim
> Medical work-up: imaging, retinal examination, coagulation and bone tests
% Explanation || Medical cause possible | Complete exclusion, continue the referral || Incomplete information | Do not discharge || Abuse likely | Multi-agency strategy meeting
> Explain neutrally that this assessment is standard
? Attempted removal of the child? || Yes || Hospital management and statutory agencies immediately || No
= Joint discharge decision and a safety plan that includes siblings`);

  addAlgo("scorpion-envenomation", "Scorpion envenomation by severity", `
* Scorpion sting. Monitoring, IV access, ECG
> Paracetamol 15 mg/kg (max 1 g) PO/IV, local ice, tetanus. No incision, suction or tourniquet
? Systemic signs? || No || Observe at least 6–12 h || Yes
> PICU and poison center. Antivenom early where a matched product exists, epinephrine ready
? Autonomic storm: hypertension, tachycardia, cold extremities, sweating? || Yes || **Prazosin 30 mcg/kg (max 0.5 mg) PO/NG** ;; Repeat after 3 h, then every 6 h until extremities are warm and dry || No
! First-dose hypotension: supine. 0.9% saline 10 mL/kg IV (max 500 mL) only without pulmonary edema
? Pulmonary edema or cardiogenic shock? || Yes || Oxygen, CPAP ;; **Dobutamine 5–15 mcg/kg/min IV**, prazosin for afterload || No
? Bradycardia with hypotension? || Yes || Atropine 0.02 mg/kg (max 0.5 mg) IV || No
! No beta-blocker alone
? Falling GCS or refractory pulmonary edema? || Yes || Intubate, vasoactive drug running || No
= Refractory cardiogenic shock: early ECMO discussion, myocarditis is potentially reversible`);

  addAlgo("snake-bite", "Snake bite envenoming", `
* Snake bite. Immobilize the child and limb at heart level, remove rings
! No tourniquet, incision or suction
> Contact the poison center. Mark the edema margin with the time
> Coagulation, fibrinogen, platelets, CK, creatinine, ECG. Serial neurologic examination
? Ptosis, bulbar weakness or respiratory failure? || Yes || **Early intubation** ;; Neostigmine trial on specialist advice || No
? Neurotoxicity, coagulopathy, shock, or rapidly progressive edema? || No || Observe, repeat coagulation tests || Yes
> **Antivenom IV, full first dose. Never reduced by weight.** Epinephrine drawn up
? Anaphylaxis? || Yes || Stop. **Epinephrine 0.01 mg/kg (max 0.5 mg) IM**, restart slower || No
? Hypotension? || Yes || 0.9% saline 10–20 mL/kg IV (max 1,000 mL) || No
? Coagulopathy at 6 h, or neurologic progression? || Yes || Repeat antivenom with the poison center || No
> Blood products only for active bleeding. Antibiotics only for necrosis or infection
= Oliguria: nephrology. Necrosis: surgical review. Fasciotomy rarely needed`);

  addAlgo("heat-stroke", "Heat stroke", `
* Hyperthermia with CNS dysfunction after heat exposure or exertion
! **Cool first, transport second**
> Remove clothing. **Cold-water immersion**, or water spray with fans, ice packs as adjuncts
> Continuous core temperature. **Target 38.5–39 °C within 30 min, then stop**
? Coma, seizure or airway compromise? || Yes || Intubate, non-depolarizing blocker, no succinylcholine || No
? Shivering, agitation or seizure? || Yes || Lorazepam 0.1 mg/kg (max 4 mg) IV, or diazepam 0.15–0.2 mg/kg (max 10 mg) IV || No
? Hypotension? || Yes || Crystalloid 10–20 mL/kg IV (max 1,000 mL), reassess || No
? Glucose low? || Yes || 10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL) || No
> CK, K⁺, creatinine, liver function, coagulation
! No antipyretic. No dantrolene
? Infection possible? || Yes || Cultures and broad-spectrum antibiotics || No
? Oliguria, refractory hyperkalemia or rising INR? || Yes || Nephrology, hepatology, transplant center || No
= Core temperature for at least 24 h: rebound hyperthermia`);

  addAlgo("electrical-injury", "Electrical injury", `
* Electrical contact. **Power source off before touching the patient**
? Cardiac arrest? || Yes || CPR, defibrillate ;; Lightning: prolonged resuscitation || No
> ABCDE, cervical spine if thrown. 12-lead ECG, CK, K⁺, urinalysis
? High voltage, transthoracic current, syncope, arrest or abnormal ECG? || Yes || **Cardiac monitoring at least 24 h**, PICU or burns center || No
? Dark urine, or high CK? || Yes || **Isotonic fluid to urine output 2 mL/kg/h or more**, treat hyperkalemia || No
? Escalating pain, pain on passive stretch or tense compartment? || Yes || **Urgent fasciotomy review** || No
! Surface burns underestimate deep injury. Do not use a burn-area formula alone
? Oral commissure burn? || Yes || Labial artery bleeding at 5–14 days: teach direct pressure || No
> Morphine 0.1 mg/kg (max 10 mg) IV, titrated. Tetanus, wound care
= Oliguric AKI or refractory hyperkalemia: nephrology. Repeat limb examination`);

  /* ================= GI ================= */
  addAlgo("upper-gi-bleed", "Upper GI bleeding", `
* Hematemesis or melena
> ABCDE, two large-bore lines, NPO, crossmatch, coagulation, liver function
? Unstable, or massive hemorrhage? || Yes || Major hemorrhage protocol, transfuse on clinical grounds ;; Secure the airway before endoscopy || No
> Stable: transfuse below 70 g/L, target 70–90 g/L
% Likely source || Portal hypertension, splenomegaly | **Variceal** || NSAID, stress, epigastric pain | **Ulcer or gastritis** || Button battery possible | **Aorto-esophageal fistula:** surgery now
? Variceal? || Yes || **Octreotide 1 mcg/kg IV (max 100 mcg)**, then 1–2 mcg/kg/h ;; Chronic liver disease: ceftriaxone 50 mg/kg IV (max 2 g) || No
> IV proton pump inhibitor. Correct coagulopathy
% Endoscopy || Variceal or ongoing bleeding | Within 12 h || Stabilized non-variceal | Within 24 h
? Variceal bleeding uncontrolled? || Yes || Balloon tamponade as a bridge, protected airway ;; Assess for TIPS || No
? Rebleeding? || Yes || Repeat endoscopy once, then radiology or surgery || No
= Stable hemoglobin, feeds resumed, cause treated`);

  addAlgo("severe-pancreatitis", "Severe acute pancreatitis", `
* Two of three: compatible pain, lipase or amylase at least 3 × upper limit, imaging findings
> Morphine 0.1 mg/kg IV (max 10 mg), titrated. Antiemetic
? Hypovolemia? || Yes || Balanced crystalloid 10–20 mL/kg IV (max 1,000 mL) || No
> Then 1.5–2 × maintenance. **Goals:** perfusion, urine 1 mL/kg/h or more, falling hematocrit and urea
> Correct K⁺, Ca²⁺ and Mg²⁺
> **Enteral nutrition within 24–72 h.** Nasojejunal if gastric feeding fails
% Cause || Obstructing stone or cholangitis | ERCP || Triglycerides | Metabolic or endocrine team || Drug | Stop it
! No prophylactic antibiotics
? Organ failure? || Yes || **PICU.** Reduce fluid once resuscitated || No
? Tense abdomen with oliguria? || Yes || Bladder pressure: abdominal compartment syndrome || No
? Later deterioration, fever or gas in a collection? || Yes || **Infected necrosis:** antibiotics, then drainage, then necrosectomy || No
= Tolerating feeds, falling markers. Follow collections by ultrasound`);

  addAlgo("surgical-abdomen", "Acute surgical abdomen", `
* Bilious vomiting, distension, peritonism or severe abdominal pain
! **Bilious vomiting in an infant is volvulus until excluded**
> **Pediatric surgery now.** NPO, large-bore nasogastric tube on free drainage
> Crystalloid 10–20 mL/kg IV (max 1,000 mL), reassess. Correct K⁺ and chloride. Lactate, crossmatch
> Morphine 0.1 mg/kg IV (max 10 mg), titrated. Analgesia does not mask the diagnosis
? Peritonitis, ischemia, perforation or sepsis? || Yes || **Ceftriaxone 50 mg/kg IV (max 2 g) plus metronidazole 7.5 mg/kg IV (max 500 mg)** || No
? Unstable, peritonitic or free air? || Yes || **Operating room. No contrast study** || No
% Stable, by suspicion || Volvulus | Upper GI contrast study urgently || Intussusception | Ultrasound, then air or contrast enema with surgical cover || Adhesive obstruction | Decompression, re-examination
? Enema failed, rising lactate, or no improvement? || Yes || Operating room || No
? Tense abdomen with oliguria? || Yes || Bladder pressure || No
= Re-examine at defined intervals with the same surgical team`);

  addAlgo("necrotizing-enterocolitis", "Suspected NEC", `
* Preterm or cardiac infant with feed intolerance, distension, bloody stool or apnea
> **Stop feeds.** Large-bore gastric tube on free drainage. Notify surgery at suspicion
> Blood culture, CBC, coagulation, blood gas, lactate. Abdominal radiograph, repeated
> **Ampicillin 50 mg/kg IV, gentamicin 4–5 mg/kg IV, metronidazole 7.5 mg/kg IV.** Intervals by neonatal formulary
? Apnea, or respiratory compromise from distension? || Yes || Intubate before exhaustion || No
? Shock or third-space loss? || Yes || Volume, vasoactive drug, correct acidosis || No
? Falling platelets or bleeding? || Yes || Transfuse, correct coagulopathy || No
? Pneumoperitoneum, peritonitis, fixed loop, or deterioration on maximal therapy? || Yes || **Early surgery** ;; Extremely low birth weight: laparotomy or drain with the surgical center || No
> Definite NEC: NPO 7–14 days, parenteral nutrition, central-line care
= Cautious feeds on surgical advice. Later obstruction: contrast study for stricture`);

  addAlgo("neonatal-jaundice", "Neonatal hyperbilirubinemia", `
* Visible jaundice or raised transcutaneous bilirubin
> **TSB** by age in hours, gestational age and neurotoxicity risk factors
? Retrocollis, opisthotonus, high-pitched cry or apnea? || Yes || **Exchange transfusion regardless of TSB** || No
? TSB at or above the phototherapy threshold? || No || Follow-up interval by the difference from the threshold || Yes
> **Intensive phototherapy now.** Do not wait for results
> Direct bilirubin, CBC, DAT, G6PD. Feed every 2–3 h
> Repeat TSB within 12 h, or 4–6 h with hemolysis or a risk factor
? Within 2 mg/dL of the exchange threshold? || Yes || **Emergency:** NICU or PICU, crossmatch, albumin, IV fluid ;; TSB every 2 h || No
? Immune hemolysis and TSB still rising? || Yes || IVIG 0.5–1 g/kg over 2 h, benefit uncertain || No
? TSB at the exchange threshold? || Yes || **Exchange transfusion** || No
! Raised direct bilirubin: assess for cholestasis
= Stop phototherapy by the published criteria. Plan the rebound TSB and hearing assessment`);

  /* ================= HEMATOLOGY AND ONCOLOGY ================= */
  addAlgo("sickle-cell", "Sickle cell: acute chest syndrome and stroke", `
* Sickle cell disease with chest symptoms, hypoxemia, fever or a neurologic deficit
? Focal deficit, seizure or altered consciousness? || Yes || **Stroke: exchange transfusion, HbS below 30%** ;; Hematology and neurology now || No
> New infiltrate with fever or respiratory signs: acute chest syndrome
> Oxygen to SpO₂ 95% or baseline, incentive spirometry, analgesia without oversedation
> **Ceftriaxone 50 mg/kg (max 2 g) IV and azithromycin 10 mg/kg (max 500 mg) PO/IV**, once daily
> Maintenance fluid only if unable to drink. Crossmatch
? Hb down by more than 10–20 g/L, Hb below 60 g/L, or worsening hypoxemia? || Yes || **Red blood cells 10 mL/kg (max 1 adult unit).** Target Hb 100 g/L ;; Never above 110 g/L || No
? SpO₂ below 90% on oxygen, multilobar disease or rapid progression? || Yes || **Urgent exchange transfusion**, HbS below 30% || No
? Increasing oxygen requirement? || Yes || PICU, high flow or CPAP early || No
? Exhaustion, apnea or falling GCS? || Yes || Lung-protective ventilation. Refractory: iNO, ECMO center || No
= Baseline SpO₂ in air. After stroke: chronic transfusion program`);

  addAlgo("tumor-lysis", "Tumor lysis syndrome", `
* High-risk malignancy or treatment start. Uric acid, K⁺, phosphate, Ca²⁺, creatinine
> Crystalloid **2–3 L/m²/day without potassium.** Urine output above 2 mL/kg/h
> ECG monitoring. Stop nephrotoxins. No routine alkalinization
% Uric acid || Low or intermediate risk | Allopurinol 10 mg/kg/day (max 800 mg/day) PO || High risk or established | **Rasburicase 0.1–0.2 mg/kg IV once** ;; Not in G6PD deficiency
? Hyperkalemia? || Yes || ECG changes: calcium gluconate 10% 60 mg/kg IV (max 3 g) ;; Insulin 0.1 units/kg IV (max 5 units) with dextrose, salbutamol || No
? Hyperphosphatemia? || Yes || Restrict, oral binder || No
! Calcium only for symptomatic hypocalcemia or hyperkalemia with ECG changes
? Fluid overload with adequate filling? || Yes || Furosemide || No
> Electrolytes every 4–6 h in high risk
? Refractory K⁺ or phosphate, overload, uremia or oliguria? || Yes || **Dialysis early** ;; Unstable: CKRT || No
= Stable electrolytes and uric acid. Chemotherapy timing with oncology`);

  addAlgo("leukostasis", "Hyperleukocytosis with symptoms", `
* Very high leukocyte count with respiratory distress, headache, confusion, visual change or priapism
! **Clinical diagnosis. Hematology and oncology immediately, PICU**
> Oxygen, crystalloid 2–3 L/m²/day without potassium
> Uric acid treatment: allopurinol 10 mg/kg/day (max 800 mg/day), or rasburicase in high risk
> Coagulation, fibrinogen, K⁺, phosphate, chest radiograph
? Focal deficit or falling GCS? || Yes || CT for intracranial hemorrhage. Platelets, neurosurgery || No
? Bleeding, thrombocytopenia or DIC? || Yes || Platelets and cryoprecipitate with hematology || No
! **Avoid red blood cell transfusion:** it raises viscosity
> **Cytoreduction:** urgent chemotherapy. Bridge: hydroxyurea 50–60 mg/kg/day PO, dose set by oncology
? Severe respiratory or neurologic dysfunction? || Yes || Leukapheresis as a temporizing measure || No
? Febrile or septic? || Yes || Broad-spectrum antibiotics || No
= Falling count and resolving symptoms. Continue tumor lysis monitoring`);

  addAlgo("dic", "Suspected DIC", `
* Bleeding, thrombosis or organ failure with a trigger
> **Treat the trigger:** antibiotics, source control, organ support
> Platelets, PT, APTT, fibrinogen, D-dimer. Calculate the ISTH score, repeat every 6–12 h
? Active bleeding, or an invasive procedure? || No || **No blood product for the number alone** || Yes
% Product || Low platelets | 10–20 mL/kg (max 1 adult pack) ;; Target 50, or 100 for CNS bleeding || Prolonged PT or APTT | FFP 15–20 mL/kg IV || Fibrinogen below 1.5 g/L | Cryoprecipitate 5–10 mL/kg IV (max 2 pools)
> Correct ionized Ca²⁺, acidosis and temperature. Vitamin K if deficient
? Thrombosis-predominant or purpura fulminans? || Yes || Hematology: therapeutic heparin, protein C concentrate || No
? Severe thrombocytopenia, hemolysis and schistocytes with normal coagulation? || Yes || TTP or HUS: plasma exchange pathway || No
? Refractory bleeding? || Yes || Surgical or radiologic hemostasis || No
= Bleeding controlled, score falling, trigger treated`);

  addAlgo("febrile-neutropenia", "Febrile neutropenia", `
* Fever with ANC below 0.5 × 10⁹/L, or expected to fall
> Cultures from every line lumen. **Antibiotic within 60 min**, without waiting for the ANC
% One beta-lactam || First line | Piperacillin-tazobactam 100 mg/kg IV q6h (max 4 g) ;; Or cefepime 50 mg/kg IV q8h (max 2 g) || Resistant organism or allergy | Meropenem 20 mg/kg IV q8h (max 1 g)
? Shock? || Yes || Septic shock pathway, PICU, add an aminoglycoside || No
? Line or soft-tissue infection, MRSA or instability? || Yes || Add vancomycin 15 mg/kg IV q6h (max 2.5 g per dose, then by level) || No
? Abdominal pain, right lower quadrant? || Yes || **Typhlitis:** bowel rest, anaerobic cover, ultrasound, surgery || No
> 24–48 h: review with cultures, stop additional drugs
? Persistent bacteremia? || Yes || Repeat cultures, echo, line removal || No
? Fever at day 4 or later? || Yes || **Fungal assessment:** CT chest, biomarkers. Empiric antifungal || No
! No rectal temperature or enema
= Afebrile, cultures negative, marrow recovering: stop by protocol`);

  addAlgo("hlh-mas", "Suspected HLH or MAS", `
* Persistent fever, cytopenia, hepatosplenomegaly, very high ferritin
> **Sepsis cover continues** during the assessment
> Ferritin, triglycerides, fibrinogen, CBC, liver function, sIL-2R, blood smear. Marrow when safe
> Hematology or immunology, and rheumatology, the same day. EBV PCR, infection and malignancy work-up
? Rapid deterioration? || Yes || **Do not wait for full criteria:** high-dose corticosteroid, anakinra and/or IVIG || No
% Context || Systemic JIA, MAS | Methylprednisolone 30 mg/kg IV daily for 3 days (max 1 g) ;; Anakinra 2–10 mg/kg/day || Primary HLH, severe EBV | Dexamethasone and etoposide by the specialist team || Infection or malignancy | Treat the trigger concurrently
? EBV-driven? || Yes || Add rituximab by hematology protocol || No
? Seizure or altered consciousness? || Yes || MRI and CSF when safe: CNS disease || No
> Correct coagulopathy for bleeding or procedures. Antimicrobial prophylaxis
? No response at 48 h, or relapse? || Yes || Salvage therapy, transplant center || No
= Falling ferritin, recovering counts, gradual taper`);

  addAlgo("cart-crs-icans", "After CAR-T: CRS and ICANS", `
* Fever or neurologic change after CAR-T infusion
> **Notify the cellular therapy team.** Cultures, empiric antibiotics
> Grade CRS by hypotension and hypoxia. ICE or CAPD score for ICANS
% CRS grade || 1 | Antipyretic, monitoring, early tocilizumab by protocol || 2 or more | **Tocilizumab IV over 1 h**, dose by weight in the next step || 3 or more | PICU, vasoactive or respiratory support
> [0-30kg] **Tocilizumab 12 mg/kg IV (max 800 mg)** for grade 2 or more
> [30-kg] **Tocilizumab 8 mg/kg IV (max 800 mg)** for grade 2 or more
? CRS not improving after tocilizumab? || Yes || **Dexamethasone 0.5 mg/kg IV q6h (max 10 mg)** ;; Repeat tocilizumab, 4 doses at most || No
? ICANS? || Yes || Dexamethasone 0.5 mg/kg IV q6h (max 10 mg) ;; EEG, imaging. Grade 2 or more: PICU || No
? Seizure? || Yes || Benzodiazepine and levetiracetam, status epilepticus pathway || No
! Severe headache, papilledema or Cushing response: cerebral edema. Treat ICP now
? Refractory, or HLH features? || Yes || Anakinra by protocol with the CAR-T center || No
= Improving grade: taper corticosteroid by protocol, continue neurologic assessment`);

  addAlgo("splenic-sequestration", "Acute splenic sequestration", `
* Sickle cell disease with acute pallor, enlarging spleen and falling hemoglobin
> Large-bore access, crossmatch, CBC, reticulocytes. Mark the spleen edge
? Shock? || Yes || Balanced crystalloid 10 mL/kg IV (max 500 mL) while blood is prepared || No
> **Red blood cells 3–5 mL/kg IV per aliquot (max 1 adult unit).** Reassess hemoglobin, perfusion and spleen
! **Target baseline hemoglobin, not normal.** The spleen returns its blood: hyperviscosity and stroke
? Hemoglobin still falling? || Yes || PICU, repeat a small aliquot, extended phenotype-matched blood || No
? Fever? || Yes || Empiric antibiotics || No
? Low reticulocytes? || Yes || Aplastic crisis: parvovirus B19 || No
? Peritonism or suspected rupture? || Yes || Urgent surgical review || No
> Hemoglobin and spleen size at least daily
? Recurrent or severe episode? || Yes || Hematology: transfusion program, or splenectomy usually after 2 years || No
= Family taught spleen palpation. Vaccines and penicillin prophylaxis complete`);

  /* ================= SUPPORT ================= */
  addAlgo("ecmo", "ECMO: referral and mode", `
* Severe respiratory or cardiac failure despite optimized therapy
> **Call the ECMO center early.** Referral is a discussion, not a commitment
> Optimize meanwhile: lung-protective ventilation, prone, neuromuscular blockade, iNO if indicated
? OI above 40 for 4 h, OI above 20 and worsening, or pH below 7.15 from hypercapnia? || Yes || **Respiratory referral** || No
? Refractory shock on escalating vasoactive drugs? || Yes || **Cardiac referral** || No
? Witnessed arrest with a reversible cause? || Yes || **E-CPR**, activate during high-quality CPR || No
? Irreversible brain injury, multiorgan failure or uncontrolled hemorrhage? || Yes || Discuss with the center: may be a contraindication || No
% Mode || Lung failure, preserved cardiac function | **VV** || Cardiac or combined failure | **VA**
> Family discussion before cannulation where time allows. Crossmatch
? Too unstable for conventional transfer? || Yes || Mobile ECMO retrieval || No
= On support: lung rest, anticoagulation, daily review of recovery and complications`);

  addAlgo("transfusion", "Is a transfusion indicated?", `
* Low hemoglobin, low platelets or bleeding
? Life-threatening hemorrhage? || Yes || **Major hemorrhage protocol**, 2:1:1 to 1:1:1 ;; Tranexamic acid 15 mg/kg (max 1 g) IV within 3 h || No
? Hemodynamically unstable or severe hypoxemia? || Yes || Decide on oxygen delivery, not on a number || No
% Hemoglobin, stable || 70 g/L or more | **No red blood cells** ;; Check the special groups || 50–70 g/L | Clinical judgment || Below 50 g/L | **Transfuse 10–15 mL/kg (max 1 adult unit)**
% Platelets, × 10⁹/L || Below 10 | Transfuse || Below 20 | With fever or sepsis || Below 50 | Bleeding or procedure || Below 100 | Neurosurgery or intracranial hemorrhage
? Bleeding with coagulopathy? || Yes || FFP 15–20 mL/kg ;; Fibrinogen below 1.5 g/L: cryoprecipitate 5–10 mL/kg (max 2 pools) || No
? Chronic severe anemia with cardiac failure? || Yes || Aliquots of 5 mL/kg (max 1 adult unit) over 3–4 h || No
> Irradiated or CMV-negative components? Confirm identity at the bedside
? Reaction? || Yes || **Stop**, transfusion reactions pathway || No
= Recheck. Above the threshold by 20 g/L is sufficient`);

  addAlgo("transport", "Before and during transport", `
* Transfer required. Call the receiving center and the retrieval team
? Intubated, vasoactive-dependent, neurocritical or ECMO candidate? || Yes || **Specialist retrieval team** || No
> **Stabilize first.** Airway secured, pneumothorax drained, BP, glucose and seizures treated
? Airway or consciousness likely to deteriorate en route? || Yes || Intubate before departure || No
? Shock likely? || Yes || Epinephrine infusion running before departure || No
> Two secure access points, battery pumps, spare syringes, twice the calculated oxygen
> Monitoring: ECG, SpO₂, capnography, BP, temperature
> SBAR handover, documents, imaging, parents informed
? Unstable at the final check? || Yes || **Do not depart.** Treat, call senior help || No
? Deterioration en route? || Yes || DOPES, stop the vehicle if a procedure is unsafe while moving ;; Inform the receiving center || No
= Bedside handover. Repeat the ABCDE and glucose on arrival`);

  addAlgo("transfusion-reactions", "Reaction during transfusion", `
* New fever, hypotension, dyspnea, urticaria, pain or dark urine
> **STOP. Keep access with 0.9% saline through a new infusion set**
> ABCDE. Clerical check at the bedside, inform the blood bank
? Wheeze, stridor, angioedema or shock? || Yes || **Epinephrine 0.01 mg/kg (max 0.5 mg) IM**, repeat every 5 min || No
? Dyspnea or hypoxemia? || No || Continue below || Yes
% Dyspnea || Hypertension, high filling pressure | **TACO:** sit up, oxygen, furosemide 0.5–1 mg/kg (max 40 mg) IV || Hypotension, no overload | **TRALI:** respiratory support, no diuretic
? Loin pain, hemoglobinuria or ABO error? || Yes || **Acute hemolysis:** 0.9% saline 10–20 mL/kg IV (max 1,000 mL), urine 1–2 mL/kg/h or more ;; K⁺, coagulation, DAT, PICU || No
? High fever with rigors or shock? || Yes || **Bacterial contamination:** cultures, broad-spectrum antibiotics || No
? Isolated mild fever or urticaria? || Yes || Paracetamol 15 mg/kg (max 1 g) PO/IV, antihistamine ;; Restart only if the blood bank agrees || No
= Return the unit, hemovigilance report, inform the family`);

  addAlgo("ecmo-vv", "VV ECMO: start and falling saturation", `
* VV cannulation completed
> Flow over 10–20 min: newborn 100–150, child 80–120, adolescent 60–80 mL/kg/min
> FsO₂ 1.0, sweep 1:1. **Reduce PaCO₂ over 4–8 h**
> Lung rest: PIP 15–25, PEEP 5–10, FiO₂ 0.3–0.5. Anti-Xa 0.3–0.7 units/mL
? SaO₂ 80–90% with lactate below 2? || Yes || Accept. Reduce sedation, mobilize, remove fluid || No
% SaO₂ low || Pre-oxygenator saturation high | **Recirculation:** reduce flow, reposition the cannula || Post-oxygenator PaO₂ low | **Oxygenator failure:** gas supply, exchange || Venous line chattering | Low preload: volume, position || Circuit normal | Higher flow, Hb, reduce oxygen consumption
? Rising lactate, SaO₂ below 75%? || Yes || Second drainage cannula ;; Cardiac failure: VA or V-VA || No
! Cardiac arrest: standard CPR. VV provides no cardiac output
= Trial off: keep flow, turn off the sweep, blood gas at 20–60 min. Stable for several hours: decannulate`);

  addAlgo("ecmo-va", "VA ECMO: start and complications", `
* VA cannulation completed
> Flow: newborn 100–150, child 80–120, adolescent 60–80 mL/kg/min. **SvO₂ above 65–70%**, falling lactate
> Sweep to PaCO₂ 35–45, corrected over 4–8 h. **Never stop the sweep on VA**
% Mean pressure || Low | Volume, then vasoconstrictor || High | Reduce flow, milrinone or nicardipine
? Flat arterial waveform, pulmonary edema or distended left ventricle? || Yes || **Decompress within hours.** Low-dose milrinone or epinephrine || No
? Femoral, right arm SpO₂ falling? || Yes || **Differential hypoxemia:** increase PEEP and FiO₂, then reconfigure the circuit || No
? Cold or pale leg? || Yes || Distal perfusion cannula, vascular surgery || No
? New pupillary change or seizure? || Yes || CT, review anticoagulation || No
> Find the cause: echo, catheter laboratory within 24–48 h after surgery
? No recovery at 7–14 days? || Yes || Ventricular assist device, transplant or goals of care || No
= Pulse pressure returns: reduce by 10 mL/kg/min to 20–30 mL/kg/min under echo, then decannulate`);

  addAlgo("preterm-picu", "Newborn arriving in the PICU", `
* Preterm or newborn admission. Weight, gestation, corrected age
> Core 36.5–37.5 °C, incubator, minimal handling. Notify neonatology below 34 weeks or 2 kg
? Glucose below 2.6 mmol/L? || Yes || 10% dextrose 2 mL/kg, then infusion || No
? Apnea? || Yes || **Caffeine citrate 20 mg/kg**, then 5–10 mg/kg/day ;; Sepsis, seizure, glucose, hemorrhage || No
? Respiratory distress? || Yes || CPAP 6–8. SpO₂ 90–94% if preterm ;; Rising FiO₂ in the first days: surfactant with a neonatologist || No
? Poor perfusion? || Yes || **10 mL/kg once over 30–60 min**, then epinephrine or dobutamine ;; Weak femoral pulses or cyanosis: duct-dependent pathway || No
? Infection possible? || Yes || Antibiotics within 1 h, neonatal dosing. No ceftriaxone with calcium or jaundice || No
? Bilious vomiting, free air or fixed loop? || Yes || Immediate surgical review || No
! Avoid rapid changes in CO₂, sodium or BP: intracranial hemorrhage
? OI above 20–25? || Yes || Echo, nitric oxide only if pulmonary hypertension is proven || No
= Maternal milk, increments of 20–30 mL/kg/day`);

  /* ================= CARDIAC SURGERY ================= */
  addAlgo("op-pda", "After PDA closure", `
* Arrival after ligation or device closure
> **Both femoral pulses**, upper and lower limb BP, post-ductal SpO₂
? Femoral pulses absent or weak? || Yes || **Urgent surgical review and echo:** wrong vessel, or device obstructing the aorta || No
> PEEP maintained, regional analgesia, chest radiograph
? Falling output at 6–12 h? || Yes || **Echo: left ventricular failure** ;; Milrinone 0.25–0.5 mcg/kg/min, no load in a preterm. Avoid large volumes || No
? Low diastolic pressure? || Yes || Epinephrine 0.02–0.05 mcg/kg/min ;; Refractory: hydrocortisone || No
? Stridor, weak cry or aspiration? || Yes || Laryngoscopy: recurrent laryngeal nerve || No
? Milky pleural effusion? || Yes || Chylothorax || No
= Extubate when stable. Echo before discharge`);

  addAlgo("op-asd", "After ASD or partial anomalous vein repair", `
* Arrival after closure
> Early emergence. **Motor examination of all limbs**
? Focal deficit or seizure? || Yes || **CT and neurology now:** air embolism, hyperbaric oxygen || No
% Rhythm || Slow junctional | Pace the atrium (AAI) || Atrial tachycardia | Electrolytes, cardiology || Sinus | Continue
? Low output or high filling pressure? || Yes || Avoid volume: small non-compliant left ventricle ;; Echo: tamponade, venous obstruction || No
? Cyanosis? || Yes || Echo today: inferior vena cava directed to the left atrium || No
? Device with new murmur, arrhythmia or chest pain? || Yes || Echo: device displacement || No
= Drains and lines out, mobilize on day 1. Fever or chest pain in the following weeks: postpericardiotomy syndrome`);

  addAlgo("op-cctga", "After surgery for corrected TGA", `
* Arrival. Systemic right ventricle, or anatomic repair
> Rhythm first: wires tested, **spare pacemaker at the bedside**
? AV block? || Yes || **AV sequential pacing** ;; Persistent: permanent pacing, consider resynchronization || No
? Atrial arrhythmia? || Yes || Early cardioversion: output depends on AV synchrony || No
? Low output? || Yes || Echo: ventricular function, tricuspid regurgitation ;; Milrinone. **Avoid large volumes** || No
? After atrial switch: venous congestion or pulmonary edema? || Yes || **Baffle obstruction:** same-day imaging || No
? After arterial switch: ischemic ECG? || Yes || Coronary obstruction: surgeon and catheter laboratory || No
= Milrinone to an ACE inhibitor. Wires remain until conduction is stable`);

  addAlgo("op-mitral", "After mitral valve surgery", `
* Arrival. Repair or prosthesis, transesophageal echo result, LAP
> Sinus rhythm. Pulmonary hypertension bundle for 24–48 h
% Lesion || Regurgitation repaired | Early afterload reduction: milrinone, then ACE inhibitor || Stenosis relieved | Heart rate low-normal, avoid volume
? LAP above 12–15? || Yes || Diuretic || No
? LAP rising with pulmonary hypertension? || Yes || **Echo: residual stenosis or regurgitation** || No
? Low output? || Yes || Echo: ventricular function, tamponade, outflow obstruction || No
? Prosthesis? || Yes || Heparin once drainage decreases, then warfarin by valve type || No
? Muffled click, new gradient or shock? || Yes || **Valve thrombosis:** urgent echo or fluoroscopy, surgeon || No
= Stable rhythm and LAP. Endocarditis prophylaxis, anticoagulation teaching`);

  addAlgo("op-rings", "After vascular ring or sling repair", `
* Arrival. Airway anatomy, tracheal repair and tube position from the surgeon
? Slide tracheoplasty? || Yes || Neck flexion as directed, minimal cuff pressure ;; **No blind suctioning** || No
> Humidification, suction to a measured depth
? High-risk airway? || Yes || Dexamethasone 0.5 mg/kg IV (max 10 mg), 6–12 h before extubation || No
> **Planned daytime extubation with ENT.** Smaller tube, nebulized epinephrine
? Stridor or collapse after extubation? || Yes || CPAP 5–10 cmH₂O ;; Weak cry: laryngoscopy || No
? Extubation failed? || Yes || **Bronchoscopy before the next attempt** || No
? Subcutaneous emphysema or air leak? || Yes || Immediate surgical review || No
? Severe malacia? || Yes || Aortopexy or tracheostomy discussion || No
= Persistent mild stridor for months can be expected. Airway follow-up`);

  /* ================= POSTOPERATIVE ================= */
  addAlgo("postop-general", "First hours after surgery", `
* Arrival. Monitoring first, then handover
> Airway, SpO₂, capnography. Circulation, drains, abdomen. Consciousness, pain, glucose, temperature
? Tachycardia, hypotension or falling Hb? || Yes || **Bleeding until excluded:** examine drains and wound ;; Crystalloid 5–10 mL/kg IV (max 500 mL), blood early, surgeon || No
? Hypoxemia or stridor? || Yes || Reposition, oxygen, CPAP ;; Obstruction, atelectasis, residual blockade, opioid || No
? Below 36 °C? || Yes || Active warming || No
? Pain despite scheduled analgesia? || Yes || **Assess for a surgical cause before the next dose** || No
? Oliguria? || Yes || Catheter, volume status ;; Tense abdomen: bladder pressure || No
% Fever || Above 39 °C with rigidity or rising EtCO₂ | **Malignant hyperthermia** || First 48 h with wound pain or crepitus | **Necrotizing infection** || Later | Lung, urine, wound, line, collection
? Bile, enteric content or milk in a drain? || Yes || Stop feeds, notify surgery || No
= Normothermic, awake, stable, strong: extubate. Written escalation criteria`);

  addAlgo("postop-neurosurgery", "After neurosurgery", `
* Arrival. **GCS, pupils and limb power before more sedation**
> Surgeon: drain level and limit, BP target, corticosteroid, antiseizure drug, positioning
> Head 30° midline unless restricted. PaCO₂ 35–40 mmHg. 0.9% saline, no hypotonic fluid
? GCS down by 2, new pupillary change or new weakness? || Yes || **Surgeon and CT now** || No
? Signs of herniation? || Yes || **3% saline 2–5 mL/kg IV (max 250 mL)**, or mannitol 0.25–1 g/kg IV (max 100 g) ;; Check the drain, brief hyperventilation as a bridge || No
? Seizure? || Yes || Lorazepam 0.1 mg/kg IV (max 4 mg), then levetiracetam 60 mg/kg IV (max 4,500 mg) ;; Na⁺, glucose, CT || No
? Hypertension? || Yes || Pain, urinary retention and ICP first || No
% Sodium or urine || Polyuria, rising Na⁺ | Diabetes insipidus || Low Na⁺, normal volume | SIADH || Low Na⁺, hypovolemia | Salt wasting
? Drain stops, or output above the limit? || Yes || Check level and clamps, surgeon || No
> Posterior fossa: cough, gag and swallow before extubation
= Stable examination. Corticosteroid taper, early rehabilitation`);

  addAlgo("tracheostomy-care", "Tracheostomy: sudden respiratory distress", `
* Desaturation, distress or no CO₂ waveform with a tracheostomy
> Call for help and the kit. **100% oxygen to face and stoma**
> Remove the speaking valve, cap or humidifier. Change the inner cannula
? Suction catheter passes? || Yes || Suction, ventilate, assess the lungs || No
> **Tube blocked or displaced: deflate the cuff, change the tube**
? Same-size tube passes? || Yes || Confirm CO₂ and chest rise || No
> **One size smaller**, then over a suction catheter
! **First week, before the first change:** stoma immature. Stay sutures, one attempt, surgeon now
? Not breathing or still no airway? || Yes || **Oral ventilation, cover the stoma**, intubate from above ;; Upper airway impassable: ventilate through the stoma || No
? Subcutaneous emphysema? || Yes || Stop bag ventilation: false tract || No
? Fresh blood after day 3? || Yes || Urgent ENT review: tracheo-innominate fistula || No
= CO₂ waveform, SpO₂ recovered. Find the cause: humidification, tube size, granulation`);
})();
