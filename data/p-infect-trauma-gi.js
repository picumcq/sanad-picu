/* Phase 2 content: Infectious, Trauma & GI/Hepatic */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "febrile-infant": {
    presentation: `Well or ill-appearing febrile infant 8–60 days, rectal temperature ≥ 38.0°C, often with no focus.
• Serious bacterial infection risk: UTI is most common; bacteremia and bacterial meningitis are less common but highest stakes.
• Ill appearance, hypothermia, apnea, poor feeding or lethargy raise risk at any age.
• Age band drives management: 8–21 days, 22–28 days and 29–60 days are stratified separately.
• Start with ABCDE; do not delay antibiotics in an ill-appearing infant for lumbar puncture.`,
    differentials: `• Urinary tract infection — most common serious bacterial infection in this age group
• Bacteremia / occult sepsis — Streptococcus pneumoniae, Group B Streptococcus, E. coli
• Bacterial meningitis
• HSV infection — vesicles, seizures, hepatitis, maternal history; consider especially under 3 weeks
• Viral infection — RSV, influenza, enterovirus, SARS-CoV-2
• Osteomyelitis / septic arthritis, pneumonia, bacterial enteritis
• Non-infective: overheating, metabolic disease, non-accidental injury`,
    investigations: `• Catheter / suprapubic urine: urinalysis and culture in all infants in this pathway.
• Blood culture before antibiotics, CBC, CRP and procalcitonin where available — these stratify 22–60 days.
• Lumbar puncture: mandatory consideration at 8–21 days; guided by markers and appearance at 22–60 days; defer if unstable.
• Blood gas, lactate, glucose, electrolytes, liver function tests; consider HSV PCR and empiric cover if risk features.
• Chest imaging only if respiratory signs; stool studies if diarrhea.
• Thresholds: abnormal markers include temperature > 38.5°C, procalcitonin > 0.5 ng/mL, CRP > 20 mg/L, ANC > 4,000–5,200/mm³ depending on assay used locally.`,
    treatment: `1. ABCDE, continuous monitoring, IV access, blood culture and urine obtained before antibiotics if this does not delay them.
2. Ill-appearing or 8–21 days: full work-up including LP (if stable) and empiric IV antibiotics plus admission.
3. 8–21 days. Intervals per neonatal formulary, and not ceftriaxone:
>> Drug | Dose
> Ampicillin | **50 mg/kg IV q8h** ;; If meningitis is possible: 75–100 mg/kg q6–8h
> Plus gentamicin | **4 mg/kg IV q24h**
> Or, in place of gentamicin, ceftazidime | **50 mg/kg IV q8h** ;; First week of life: q12h
4. Older bands, by test result:
>> Age | Give
> [0.0603-0.0795] 22–28 days, CSF normal | **ceftriaxone 50 mg/kg IV**
> [0.0603-0.0795] 22–28 days, CSF abnormal | ampicillin plus ceftazidime
> [0.0795-0.167] 29–60 days, urinalysis positive | **ceftriaxone 50 mg/kg IV**
- Ceftriaxone is contraindicated in neonates with hyperbilirubinemia or IV calcium.
5. Add **acyclovir 20 mg/kg IV q8h (max dose per renal function)** if HSV is suspected — vesicles, seizures, hepatitis, or ill neonate without source.
6. Well-appearing, 29–60 days, normal markers and negative urinalysis: LP and antibiotics may be omitted by shared decision, with close follow-up
- Any abnormal marker changes the pathway
7. Supportive care:
- Correct hypoglycemia, cautious fluids only if perfusion is poor, antipyretic for comfort
- Response to antipyretics does not exclude serious infection`,
    escalation: `• PICU if ill-appearing, apnea, shock, seizures, meningitis, or need for respiratory / hemodynamic support.
• Escalate immediately for positive CSF, HSV suspicion, or clinical deterioration despite antibiotics.
• Reassess at 24–36 h with culture results; narrow or stop therapy per microbiology and course.
• Ensure a clear safety-net and review plan for any infant managed as an outpatient.`,
    pitfalls: `• Relying on appearance alone in the 8–21 day group — full evaluation is recommended regardless.
• Giving antibiotics before cultures and urine are obtained when the infant is stable enough to collect them first.
• Missing HSV — no vesicles does not exclude disseminated or CNS disease.
• Missing UTI because a bag urine was used — bag specimens cannot rule in UTI; obtain catheter / suprapubic sample.
• Discharging a febrile infant without documented follow-up within 24 h.`,
    sources: `Pantell RH et al. Evaluation and Management of Well-Appearing Febrile Infants 8 to 60 Days Old. Pediatrics. 2021;148(2):e2021052228. DOI: 10.1542/peds.2021-052228. PMID: 34281996.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.`
  },
  "toxic-shock": {
    presentation: `Acute fever, diffuse macular erythroderma (sunburn-like), hypotension and multisystem involvement
Staphylococcal (menstrual / wound / post-surgical focus) or streptococcal (often with soft-tissue infection or necrotizing fasciitis)
• Desquamation, especially palms and soles, follows 1–2 weeks later and is not needed for early diagnosis.
• Streptococcal TSS is more severe, often with bacteremia; staphylococcal TSS is usually toxin-mediated with negative blood cultures.
• Mucosal hyperemia, vomiting / diarrhea, confusion, renal and hepatic dysfunction, coagulopathy and thrombocytopenia are typical.
• Treat as septic shock from the first minute: ABCDE, early antibiotics, source control.`,
    differentials: `• Septic shock from another focus — meningococcemia, pneumonia, intra-abdominal sepsis
• MIS-C — overlapping fever, rash, shock and GI features; recent SARS-CoV-2 link
• Kawasaki disease — younger child, coronary changes, less hypotension
• Scarlet fever / staphylococcal scalded skin syndrome
• Drug reaction with eosinophilia and systemic symptoms (DRESS), Stevens–Johnson syndrome
• Rocky Mountain spotted fever and other rickettsial disease where endemic`,
    investigations: `• Blood cultures, culture of wound / vaginal / surgical site and any retained foreign material; remove and culture tampons or packs.
• CBC, coagulation, electrolytes, creatinine, liver function tests, CK, calcium, lactate, blood gas, CRP; urinalysis for sterile pyuria.
• Group A streptococcal and staphylococcal identification; throat / wound swabs as indicated.
• Imaging of suspected deep focus — ultrasound / CT / MRI for abscess, pyomyositis or necrotizing infection.
• Echocardiogram if shock persists — myocardial dysfunction is common.
• Apply CDC case criteria but do not wait for all criteria or desquamation to treat.`,
    treatment: `1. ABCDE, high-flow oxygen, large-bore access, treat as septic shock with balanced crystalloid boluses and early vasoactive support per sepsis pathway.
2. **Source control immediately**: remove tampon / foreign body, drain abscesses, urgent surgical exploration and debridement for suspected necrotizing fasciitis.
3. Empiric cover, by local MRSA risk:
- **vancomycin 15 mg/kg IV q6h (max 2.5 g per dose, then by level)**, plus
- **ceftriaxone 50 mg/kg IV (max 2 g)** or an anti-staphylococcal beta-lactam
4. Add **clindamycin 13 mg/kg IV q8h (max 900 mg/dose)** from the start — it suppresses toxin production and is a core part of TSS therapy.
5. Confirmed Group A streptococcal TSS: **penicillin G per local dosing** plus clindamycin once susceptibilities allow de-escalation.
6. Consider **IVIG 2 g/kg IV as a single dose (max per local protocol)** in:
- Streptococcal TSS with refractory shock
- Staphylococcal TSS not responding to fluids, antibiotics and source control
- Decide with PICU and infectious diseases.
7. Support organ failure:
- Correct coagulopathy and hypocalcemia
- Renal support
- Stress-dose steroid only for refractory shock or adrenal insufficiency`,
    escalation: `• PICU for all cases with hypotension or multisystem involvement.
• Urgent surgical and plastic surgery involvement for any painful, rapidly progressive or necrotic soft-tissue focus.
• Escalate to ECMO center discussion for refractory cardiogenic / distributive shock despite maximal support.
• Infectious diseases input early for antibiotic narrowing and IVIG decision.`,
    pitfalls: `• Waiting for desquamation or full CDC criteria before treating — both come late or not at all.
• Omitting clindamycin — beta-lactams alone do not switch off toxin production.
• Missing the retained foreign body or deep soft-tissue focus — source control is treatment, not an afterthought.
• Attributing shock to TSS alone and missing necrotizing fasciitis, which needs OR, not observation.
• Stopping the search for an alternative diagnosis when cultures identify another pathogen.`,
    sources: `Stevens DL et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by IDSA. Clin Infect Dis. 2014;59:e10-e52. DOI: 10.1093/cid/ciu444. PMID: 24973422.
Centers for Disease Control and Prevention. Toxic Shock Syndrome: case definition and clinical guidance. CDC.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.`
  },
  "misc-pathway": {
    presentation: `Multisystem Inflammatory Syndrome in Children: fever, inflammation and ≥ 2 organ systems involved, typically 2–6 weeks after SARS-CoV-2 infection.
• Prominent features, which can mimic appendicitis or Kawasaki disease:
- GI: pain, vomiting, diarrhea
- Mucocutaneous: rash, conjunctivitis, red lips or tongue
• Cardiac involvement defines severity: myocarditis, ventricular dysfunction, coronary artery changes, arrhythmia and shock.
• CDC criteria, all of:
- Age < 21 years, fever, CRP ≥ 3.0 mg/dL
- At least 2 of 5 systems: cardiac, mucocutaneous, shock, GI, hematologic
- Severe illness requiring hospitalization
- SARS-CoV-2 link, no alternative diagnosis
• ABCDE first — shock in MIS-C is often cardiogenic or mixed, so large unmonitored fluid boluses can worsen it.`,
    differentials: `• Kawasaki disease — typically younger, coronary changes, usually less shock and GI predominance
• Toxic shock syndrome — staphylococcal / streptococcal
• Septic shock and bacterial sepsis, including appendicitis / intra-abdominal infection
• Acute COVID-19 and other viral myocarditis
• Hemophagocytic lymphohistiocytosis / macrophage activation syndrome
• Systemic lupus, vasculitis and other rheumatic disease`,
    investigations: `• Inflammatory panel: CRP, ferritin, procalcitonin, D-dimer, fibrinogen, LDH, albumin, CBC with differential, ESR where available.
• Cardiac: troponin, BNP / NT-proBNP, ECG, and **echocardiogram at diagnosis** for function and coronary arteries (z-scores).
• SARS-CoV-2 PCR and serology, plus cultures and work-up to exclude sepsis / TSS before or alongside immunomodulation.
• Electrolytes, creatinine, liver function tests, coagulation, triglycerides; consider lumbar puncture only if indicated and stable.
• Serial echo surveillance: repeat during admission if abnormal, and at follow-up intervals per cardiology (commonly 1–2 weeks and 4–6 weeks).
• Rising ferritin with falling platelets / fibrinogen raises concern for macrophage activation.`,
    treatment: `1. ABCDE, monitoring, cautious small fluid boluses with reassessment
- Start vasoactive support early for cardiogenic / mixed shock rather than repeated large boluses
2. Give empiric antibiotics until bacterial sepsis / TSS is reasonably excluded.
3. First-line immunomodulation:
- **IVIG 2 g/kg IV (max 100 g)** as a single dose
- Give slowly with cardiac monitoring, and consider splitting or slowing further in ventricular dysfunction
4. Add steroid, per rheumatology / cardiology:
>> Disease | Give
> Moderate–severe | **methylprednisolone 1–2 mg/kg/day IV divided q12h (max 60 mg/day)**
> Life-threatening or refractory | **methylprednisolone 10–30 mg/kg IV daily (max 1 g)**, pulse
5. Antiplatelet: **aspirin 3–5 mg/kg PO daily (max 81 mg)** until platelets and coronaries normalize, typically at least 4 weeks, if no bleeding risk.
6. Anticoagulation:
- Therapeutic **enoxaparin per weight-based local protocol** for coronary aneurysm (z-score ≥ 10), documented thrombosis, or moderate–severe ventricular dysfunction (EF < 35%)
- Prophylactic dosing for lesser risk per cardiology
7. Refractory disease: discuss anakinra or infliximab with rheumatology; taper steroids over 2–3 weeks or longer, not abruptly.`,
    escalation: `• PICU for shock, ventricular dysfunction, arrhythmia, or need for vasoactive / respiratory support.
• Cardiology involvement from diagnosis; transfer to a center with pediatric cardiology / ECMO if function is severely impaired.
• Escalate immunomodulation with rheumatology if fever and inflammation persist 24–36 h after IVIG and steroids.
• Arrange structured cardiology follow-up and activity restriction if myocardial involvement.`,
    pitfalls: `• Giving repeated large fluid boluses for cardiogenic shock — reassess after each small bolus and start inotropes early.
• Anchoring on MIS-C and missing appendicitis, sepsis or TSS — investigate in parallel.
• Omitting the baseline echocardiogram — coronary and function findings change antiplatelet and anticoagulation decisions.
• Stopping aspirin / follow-up early because the child appears well — coronary changes can evolve after discharge.
• Rapid IVIG infusion in a child with poor ventricular function causing fluid overload.`,
    sources: `Henderson LA et al. American College of Rheumatology Clinical Guidance for Multisystem Inflammatory Syndrome in Children (MIS-C): Version 3. Arthritis Rheumatol. 2022;74:e1-e20. DOI: 10.1002/art.42062. PMID: 35118829.
Centers for Disease Control and Prevention. Multisystem Inflammatory Syndrome in Children (MIS-C): case definition (CSTE/CDC, 2023) and clinical guidance. CDC.`
  },
  "dengue-malaria": {
    presentation: `Febrile returned traveler or child from an endemic area — consider dengue and malaria in every such presentation.
• Severe dengue: plasma leakage around defervescence (days 3–7).
- Warning signs: severe abdominal pain, persistent vomiting, mucosal bleeding, lethargy, hepatomegaly, rising hematocrit with falling platelets.
- Then: shock, effusions, severe bleeding or organ failure.
• Severe malaria, usually Plasmodium falciparum, any of:
- Impaired consciousness or seizures (cerebral malaria)
- Severe anemia, hypoglycemia, acidosis
- Jaundice, renal failure
- Pulmonary edema or shock
• Both can present as undifferentiated sepsis; a negative first malaria smear does not exclude malaria.
• ABCDE, check glucose early and often in malaria.`,
    differentials: `• Bacterial sepsis / meningitis — treat in parallel until excluded
• Typhoid / enteric fever, leptospirosis, rickettsial disease
• Viral hemorrhagic fevers — escalate to infection control if epidemiologically plausible
• Acute viral hepatitis, chikungunya, Zika
• Hemolytic uremic syndrome, immune thrombocytopenia
• Diabetic ketoacidosis and other causes of acidosis / shock in a febrile child`,
    investigations: `• Malaria:
- Urgent thick / thin blood smears and rapid antigen test, repeated if suspicion persists
- Species and parasitemia percentage guide severity and follow-up
• Dengue: NS1 antigen early, dengue serology later; serial hematocrit and platelets track plasma leakage.
• CBC, electrolytes, creatinine, liver function tests, coagulation, blood gas and lactate, glucose (frequent), blood culture, urinalysis.
• Peripheral smear for hemolysis markers, G6PD status before primaquine (radical cure is a specialist decision, not a PICU emergency).
• Ultrasound for pleural effusion / ascites and gallbladder wall thickening in dengue leakage.
• Head imaging only if focal signs or concern for another cause of coma — cerebral malaria is a clinical diagnosis after exclusion.`,
    treatment: `1. ABCDE, treat shock, check and correct glucose immediately; give empiric antibiotics if bacterial sepsis cannot be excluded.
2. Severe malaria: **artesunate IV** at 0, 12 and 24 h, then daily:
>> Weight | Each dose
> [0-20kg] Under 20 kg | **3 mg/kg**
> [20-kg] From 20 kg | **2.4 mg/kg**
- Strong suspicion: do not wait for the radiograph. Involve infectious diseases.
3. Continue artesunate until the child can swallow, then complete a full oral artemisinin-combination course per specialist advice
- Monitor for post-artesunate delayed hemolysis
4. Malaria supportive care:
- Hypoglycemia: **10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL)**.
- Severe anemia: transfuse on clinical grounds.
- Manage seizures.
- Avoid overhydration: pulmonary edema is a recognized complication.
5. Severe dengue shock:
>> Shock | Fluid
> Compensated | **Balanced crystalloid 10–20 mL/kg IV over 1 h** ;; Reassess, then repeat or step up per the WHO algorithm
> Profound | Smaller, slower boluses
- Crystalloid is preferred to colloid at every severity.
- A passive leg raise helps to judge fluid response.
6. Dengue:
- As hematocrit falls and perfusion improves in reabsorption, stop fluids
- Continued infusion causes overload
- Transfuse for clinically significant bleeding, not for a platelet number alone, and avoid prophylactic platelet transfusion
7. Avoid NSAIDs and intramuscular injections in dengue (bleeding risk); use paracetamol within safe weight-based limits, mindful of hepatic dysfunction.`,
    escalation: `• PICU for severe dengue with shock, bleeding or effusion compromising breathing, and for any severe malaria feature.
• Immediate specialist input: infectious diseases / tropical medicine and hematology; notify infection control and public health per local rules.
• Consider exchange transfusion only on specialist advice — it is not routine even at high parasitemia in the artesunate era.
• Escalate respiratory support early for pulmonary edema / ARDS; involve ECMO center for refractory hypoxemia.`,
    pitfalls: `• Sending the traveler home after one negative malaria test — repeat radiographs and safety-net explicitly.
• Missing the dengue critical phase because fever has settled — leakage peaks as fever falls.
• Over-transfusing fluids in dengue reabsorption or in malaria — both tip into pulmonary edema.
• Transfusing platelets for a number in dengue without bleeding — not indicated and can harm.
• Forgetting hypoglycemia in malaria — it recurs, including with quinine-era therapies and ongoing disease.`,
    sources: `World Health Organization. WHO guideline for clinical management of arboviral diseases: dengue, chikungunya, Zika and yellow fever. WHO; 2025. ISBN: 9789240111110. (Supersedes the WHO 2009 dengue guideline for dengue management.)
World Health Organization. WHO guidelines for malaria, 10 September 2026. WHO; 2026 (living guideline) — severe malaria and IV artesunate.`
  },
  "trauma-survey": {
    presentation: `Primary survey and resuscitation run simultaneously, in the order <C>ABCDE:
- Catastrophic hemorrhage
- Airway with cervical spine protection
- Breathing, Circulation, Disability, Exposure
• Children compensate, then deteriorate abruptly:
- Early: tachycardia, delayed capillary refill, narrowed pulse pressure
- Hypotension is a late, pre-arrest sign
• Common severe patterns: head injury, thoracic injury, intra-abdominal bleeding (spleen / liver), pelvic and long-bone fractures, burns.
• Activate the trauma team and major hemorrhage protocol early — before hypotension.
• Reassess after every intervention; the primary survey repeats whenever the child deteriorates.`,
    differentials: `• Hemorrhagic shock — external, thoracic, intra-abdominal, pelvic, long bone, scalp (infants)
• Obstructive shock — tension pneumothorax, cardiac tamponade
• Neurogenic shock — spinal cord injury (hypotension with bradycardia, warm peripheries)
• Cardiogenic — myocardial contusion (rare)
• Distributive / other: sepsis, anaphylaxis — consider if clinical findings are inconsistent with the injury
• Non-accidental trauma in the young or inconsistently explained injury — see safeguarding pathway`,
    investigations: `• Bedside:
- Continuous monitoring, glucose, ionized calcium
- Blood gas with lactate and hemoglobin
- Type and crossmatch or emergency blood request
- Coagulation and fibrinogen
• Trauma series imaging per mechanism and stability: chest and pelvis radiograph, eFAST for free fluid / tamponade / pneumothorax.
• CT pan-scan (head, cervical spine, chest, abdomen / pelvis with contrast) for the stable or stabilized child with significant mechanism or findings.
• Serial hemoglobin, lactate clearance and base deficit track resuscitation better than a single value.
• Tetanus status, antibiotics for open wounds, and analgesia assessment run alongside, not instead of, resuscitation.`,
    treatment: `1. Control catastrophic external hemorrhage: direct pressure, tourniquet or hemostatic dressing; stabilize pelvis with a binder if pelvic fracture is suspected.
2. Airway with C-spine protection
- High-flow oxygen
- Treat tension pneumothorax immediately (needle / finger thoracostomy then chest drain), open pneumothorax with occlusive dressing and drain
3. Two large IV or IO lines, blood samples, and early balanced transfusion, **red blood cells : plasma : platelets between 2:1:1 and 1:1:1**.
>> Product | Each round | Max
> Red blood cells | 20 mL/kg | 4 units
> Plasma | 20 mL/kg | 4 units
> Platelets | 15–20 mL/kg | 1 pack
> Cryoprecipitate | 10 mL/kg | 2 pools
- Reassess after each round.
4. Tranexamic acid within 3 h of injury:
- Load: **tranexamic acid 15 mg/kg IV (max 1 g)**
- Then: **tranexamic acid 2 mg/kg/h IV infusion for 8 h (max per local protocol)**
5. Give **calcium chloride 10% 0.2 mL/kg IV (max 10 mL)** or equivalent calcium gluconate during massive transfusion, guided by ionized calcium
- Citrate toxicity and hypocalcemia worsen coagulopathy
6. Limit crystalloid. Use blood products as primary resuscitation fluid.
- Hemorrhage without TBI: avoid over-raising BP before surgical control (permissive hypotension), with age-appropriate targets.
- TBI: avoid hypotension and maintain cerebral perfusion per neurotrauma guidance.
7. Definitive hemorrhage control:
- OR, interventional radiology or pelvic stabilization
- Give analgesia, keep the child warm, and correct the lethal triad of hypothermia, acidosis and coagulopathy (plus hypocalcemia)`,
    escalation: `• Immediate trauma team, pediatric surgery, neurosurgery, interventional radiology and PICU involvement per injury pattern.
• OR without delay for uncontrolled intra-abdominal / thoracic bleeding; do not wait for full imaging in the unstable child.
• Transfer early to a major trauma center if local capability is exceeded — call before the child deteriorates.
• PICU for secondary survey completion, neuroprotection, and post-resuscitation organ support.`,
    pitfalls: `• Treating hypotension as the trigger to start blood — in children it is a late sign; act on tachycardia, perfusion and mechanism.
• Large-volume crystalloid resuscitation diluting coagulation factors and worsening bleeding.
• Forgetting calcium and warming during massive transfusion.
• Applying permissive hypotension to traumatic brain injury — a single hypotensive episode is harmful.
• Missing non-accidental trauma because the resuscitation was the focus — document mechanism and inconsistencies factually.`,
    sources: `American College of Surgeons. Advanced Trauma Life Support (ATLS) Student Course Manual. 11th ed. 2025.
Pediatric Critical Care Transfusion and Anemia Expertise Initiative (TAXI-CAB) — transfusion recommendations for trauma and traumatic brain injury. Pediatr Crit Care Med. 2022;23(13 Suppl 1):e14-e24. DOI: 10.1097/PCC.0000000000002855. PMID: 34989702. (Balanced red cell : plasma : platelet ratios of 1:1:1 to 2:1:1 may be considered in haemorrhagic shock.)
CRASH-2 Collaborators. Effects of tranexamic acid on death, vascular occlusive events, and transfusion requirement in bleeding trauma patients (CRASH-2). Lancet. 2010;376:23-32. DOI: 10.1016/S0140-6736(10)60835-5.
Kochanek PM et al. Guidelines for the Management of Pediatric Severe Traumatic Brain Injury, Third Edition. Pediatr Crit Care Med. 2019.`
  },
  "burns": {
    presentation: `ABCDE with airway first. Predictors of inhalation injury and airway edema:
- Flame burn in an enclosed space
- Singed nasal hairs, soot in the oropharynx
- Hoarseness or stridor
• Estimate depth and total body surface area (TBSA) with an age-adjusted chart (Lund–Browder); count only partial- and full-thickness burns in TBSA.
• Children lose heat and fluid rapidly; shock in the first hours is burn shock, but early shock should also prompt a search for associated trauma or bleeding.
• Circumferential full-thickness burns threaten limbs and ventilation.
• Analgesia, warming and early burns-center contact are part of primary management, not afterthoughts.`,
    differentials: `• Inhalation injury / carbon monoxide and cyanide toxicity — enclosed-space fire, altered consciousness
• Associated trauma from explosion, fall or collapse
• Non-accidental injury — patterned, glove-and-stocking, or inconsistently explained scalds
• Toxic epidermal necrolysis / staphylococcal scalded skin syndrome mimicking burn injury
• Electrical injury with deep tissue damage, arrhythmia and compartment syndrome despite small skin wounds
• Chemical burns requiring specific decontamination`,
    investigations: `• Airway assessment continuously; early anesthetic / ENT review if inhalation injury is suspected.
• Laboratory:
- Blood gas with carboxyhemoglobin and lactate: hyperlactatemia with soot exposure suggests cyanide
- CBC, electrolytes, creatinine, coagulation, type and screen
- CK for electrical or deep injury
• Document TBSA, depth, mechanism, first aid given, tetanus status, weight (measured) — fluid calculations depend on an accurate weight.
• ECG monitoring for electrical burns and hyperkalemia.
• Bronchoscopy at the specialist center grades inhalation injury; chest imaging if respiratory signs.
• Safeguarding screen on every pediatric burn.`,
    treatment: `1. Stop the burning process and remove non-adherent clothing and jewelry.
- Cool with cool running water, ideally 20 min, within 3 h. No ice.
- Cover with cling wrap (polyvinyl chloride) or a clean, dry dressing.
- Do not delay transfer for cooling.
2. Airway:
- Intubate early and electively for suspected inhalation injury, facial / oropharyngeal edema or reduced consciousness
- Progressive edema rapidly makes intubation impossible
- Use an uncut tube
3. Burns of 10% TBSA or more, balanced crystalloid by Parkland: **4 mL/kg × %TBSA** over 24 h.
- First half in the first 8 h **from the time of injury**.
- **Plus** maintenance fluid, with glucose per local practice.
4. Titrate to urine output **≥ 1 mL/kg/h** (young children) rather than following the formula blindly.
- Parkland is a starting estimate. ABLS starts children at 3 mL/kg × %TBSA.
- Adjust up or down on perfusion, lactate and urine output.
5. Analgesia: morphine by age, plus paracetamol. Procedural sedation for dressing changes.
>> Age | Morphine IV, titrated
> [0-0.5] Under 6 months | **0.025–0.05 mg/kg (max 2 mg)** ;; Continuous cardiorespiratory monitoring
> [0.5-] From 6 months | **0.1 mg/kg (max 10 mg)**
6. Keep warm, correct hypoglycemia, give tetanus cover if needed; antibiotics only for documented infection, not prophylactically.
7. Escharotomy for circumferential full-thickness burns with compromised limb perfusion or chest expansion
- Urgent, at or in discussion with the burns center
- Assess compartments in electrical and deep burns`,
    escalation: `• Refer early to a pediatric burns center for any of:
- ≥ 10% TBSA, or full-thickness
- Face, hands, feet, perineum or joint
- Inhalation, electrical or chemical injury
- Safeguarding concern
• PICU for inhalation injury, ventilation, large TBSA resuscitation, or associated trauma.
• Surgical review urgently for escharotomy / compartment concerns.
• Involve safeguarding, dietetics, physiotherapy and pain team from admission.`,
    pitfalls: `• Delaying intubation in inhalation injury until obstruction occurs.
• Using adult TBSA charts (rule of nines) in children — proportions differ by age.
• Treating the Parkland number as fixed — over-resuscitation (fluid creep) causes compartment syndromes and pulmonary edema.
• Cooling the child into hypothermia with wet dressings over large areas.
• Missing carbon monoxide poisoning — standard pulse oximetry reads falsely normal; check carboxyhemoglobin.`,
    sources: `American Burn Association. Advanced Burn Life Support (ABLS) Provider Manual. 2018 update.
ISBI Practice Guidelines Committee. ISBI Practice Guidelines for Burn Care. Burns. 2016 (Part 1) and 2018 (Part 2).
Cartotto R et al. American Burn Association Clinical Practice Guidelines on Burn Shock Resuscitation. J Burn Care Res. 2024;45(3):565-589. DOI: 10.1093/jbcr/irad125. PMID: 38051821. (Adult guideline: supports the formula as a starting estimate only, urine-output titration, and considering albumin in larger burns; the pediatric formula and targets above are unchanged.)`
  },
  "drowning": {
    presentation: `Respiratory impairment from submersion / immersion in liquid
Presentation ranges from asymptomatic to cough, hypoxemia, pulmonary edema / ARDS, coma and cardiac arrest
• Hypothermia is common and both a complication and, in icy-water submersion, occasionally protective — handle gently and measure core temperature.
• Aspiration causes surfactant washout and atelectasis
• Deterioration can evolve over the first hours, so even well-appearing children need a period of observation
• Associated injuries: cervical spine injury (diving), trauma, intoxication, seizure or arrhythmia (e.g. long QT) as the precipitating event.
• ABCDE with oxygen and early positive pressure for hypoxemia.`,
    differentials: `• Precipitating events: seizure, syncope / long QT and other channelopathies, hypoglycemia, intoxication, trauma
• Aspiration pneumonitis versus later bacterial pneumonia — not every infiltrate is infection
• Non-cardiogenic pulmonary edema / ARDS from other causes
• Hypothermic arrest from environmental exposure without submersion
• Non-accidental or inadequate-supervision injury — safeguarding assessment in young children`,
    investigations: `• Continuous monitoring, core temperature, blood gas, lactate, glucose, electrolytes, CBC; correct the acidosis and hypoxemia that drive most early instability.
• Chest imaging for respiratory signs or hypoxemia; imaging is often abnormal early from aspiration / edema.
• ECG — arrhythmia and QT assessment; consider toxicology where indicated.
• Neuroimaging only for focal signs, trauma concern, or failure to improve as expected.
• Cultures only if infection is clinically suspected — fever and infiltrates in the first 24 h are usually chemical pneumonitis.
• Document submersion time, water type, CPR duration and lowest temperature factually for prognostication discussions.`,
    treatment: `1. Rescue and resuscitation per PALS / ALS:
- In-water resuscitation by trained rescuers, then ventilation is the priority
- Drowning arrest is hypoxic, so give rescue breaths / effective ventilation early
2. Oxygen to target saturations 94–98%
- CPAP / high-flow or intubation with PEEP for persistent hypoxemia or reduced consciousness
- Lung-protective ventilation for ARDS
3. Rewarm:
>> Hypothermia | Do
> Mild | Remove wet clothing, warm blankets, warmed fluids
> Severe, or hypothermic arrest | Active internal rewarming. Discuss extracorporeal life support
> Refractory hypothermic arrest | Continue CPR during transport, per local ECLS criteria
4. Correct hypoglycemia, electrolytes and acidosis by restoring oxygenation and perfusion; treat seizures if present.
5. No prophylactic antibiotics and no steroids
- Treat pneumonia only when there is clinical evidence of infection (later fever, rising inflammatory markers, purulent secretions, new infiltrate)
6. Neuroprotection after cardiac arrest: avoid hyperoxia, hypocapnia and hyperthermia; target normothermia and treat fever.
7. Observe asymptomatic or minimally symptomatic children for at least 6–8 h with monitoring
- Discharge only if saturations, examination and imaging (if done) remain normal`,
    escalation: `• PICU for any hypoxemia, respiratory support, reduced consciousness, arrest, or significant hypothermia.
• Early ECMO center contact for refractory hypoxemia (severe ARDS) or hypothermic cardiac arrest with a potentially viable submersion history.
• Cardiology review and family screening referral if a channelopathy is suspected as the precipitant.
• Safeguarding referral where supervision or injury concerns exist.`,
    pitfalls: `• Routine prophylactic antibiotics or steroids — neither improves outcome and both are discouraged.
• Abdominal thrusts or attempts to drain water from the lungs — they delay ventilation and cause harm.
• Stopping resuscitation early in hypothermia without considering ECLS and specialist advice.
• Discharging a child who was hypoxemic or symptomatic without an observation period — delayed pulmonary edema occurs.
• Forgetting to assess for the precipitant (seizure, arrhythmia, intoxication, trauma) once breathing improves.`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.; Djakow J, Turner NM, Skellett S, et al. European Resuscitation Council Guidelines 2025: Paediatric Life Support. Resuscitation. 2025;215(Suppl 1):110767. DOI: 10.1016/j.resuscitation.2025.110767. PMID: 41117571. — drowning / special circumstances.
World Health Organization. Global Report on Drowning: Preventing a Leading Killer. WHO, 2014.`
  },
  "non-accidental-trauma": {
    presentation: `Injury that is unexplained, inconsistently explained, or incompatible with the child's development
Presentation may be the injury itself, collapse / apnea, seizures, or an incidental finding
• Red-flag ecchymosis (TEN-4-FACESp) warrants full evaluation:
>> Child | Bruise
> [0-0.3334] < 4 months | Any
> [0-4] < 4 years | Torso, Ear or Neck
> Any age | Frenulum, Angle of jaw, Cheek, Eyelids, Subconjunctiva, or Patterned
- In older children, neck or torso ecchymosis too.
• Other indicators:
- Rib and metaphyseal fractures, patterned burns
- Retinal or subdural hemorrhage
- Oral injury in a non-mobile infant
- Delay in seeking care, changing histories
• Medical care of injuries comes first; safeguarding runs in parallel, not instead.
• Document factually: verbatim history, who gave it, timing, and examination findings with body maps / photographs per local policy.`,
    differentials: `• Accidental trauma consistent with mechanism and development — the history fits and is consistent over time
• Bleeding disorders — von Willebrand disease, hemophilia, vitamin K deficiency, leukemia, ITP
• Bone fragility — osteogenesis imperfecta, rickets / vitamin D deficiency, metabolic bone disease
• Birth-related findings in young infants — resolving birth fractures / hemorrhages
• Dermatological mimics — Mongolian spots, phytophotodermatitis, cultural practices (coining, cupping)
• These are evaluated alongside safeguarding assessment — a medical cause and abuse can coexist.`,
    investigations: `• Skeletal survey under 2 years with suspected physical abuse, reported by a pediatric radiologist
- Repeat at about 2 weeks for occult fractures
• Dilated retinal examination by ophthalmology where abusive head trauma is suspected.
• Neuroimaging: CT head acutely if unstable / symptomatic; MRI brain (and spine as advised) for full assessment of abusive head trauma.
• Laboratory:
- CBC, coagulation screen, electrolytes, creatinine, liver function tests, calcium, phosphate, alkaline phosphatase, vitamin D / PTH where indicated
- Consider bleeding-disorder testing guided by hematology
• Photographs and body maps with consent / per statutory policy; preserve clothing or items if forensic relevance.
• Assess siblings and other children in the household — their safety and possible examination are part of the work-up.`,
    treatment: `1. Treat injuries on their merits: ABCDE, analgesia, neurosurgical / surgical / ophthalmology referral as the injuries require.
2. Admit the child to a safe clinical area; do not discharge to the environment under concern while assessment is incomplete.
3. Same-day referral to the hospital safeguarding team and statutory children's services or police, per local law
- This is a duty, not a discretionary decision
4. Take a careful, non-leading history from each caregiver separately where policy advises
- Record verbatim accounts and inconsistencies factually without accusation
5. Complete the medical exclusion work-up (imaging, retinal exam, labs above) promptly — delays lose evidence and prolong uncertainty.
6. Communicate with caregivers honestly and neutrally: explain that the findings need a standard multi-agency assessment that happens for all such presentations.
7. Ensure a safety plan for siblings and a documented discharge decision made jointly with safeguarding / statutory agencies.`,
    escalation: `• Immediate escalation to the named safeguarding pediatrician / safeguarding team for any TEN-4-FACESp-positive or otherwise concerning presentation.
• Neurosurgery, ophthalmology, pediatric radiology and hematology as injuries dictate.
• PICU for abusive head trauma with raised intracranial pressure, seizures or reduced consciousness — manage per neurotrauma principles.
• Escalate to hospital management / statutory agencies if a child is at risk of removal from the ward against advice.`,
    pitfalls: `• Accepting a mechanism that does not match the injury or the child's developmental stage.
• Ecchymosis in a non-mobile infant dismissed as accidental — infants who do not cruise rarely bruise.
• Incomplete skeletal survey or no follow-up radiographs — occult fractures are missed.
• Leading questions or confrontational interviews that contaminate the history — document, do not interrogate.
• Forgetting siblings, and forgetting that medical mimics must be tested for, not assumed.`,
    sources: `Pierce MC et al. Validation of a Clinical Decision Rule to Predict Abuse in Young Children Based on Bruising Characteristics (TEN-4-FACESp). JAMA Network Open. 2021;4:e215832. DOI: 10.1001/jamanetworkopen.2021.5832. PMID: 33852003.
Christian CW et al. The Evaluation of Suspected Child Abuse. Pediatrics (AAP Clinical Report). 2015 (reaffirmed).
Narang SK et al. Abusive Head Trauma in Infants and Children. Pediatrics. 2020 (AAP Clinical Report).`
  },
  "acute-liver-failure": {
    presentation: `Pediatric acute liver failure (PALF): no known chronic liver disease, and coagulopathy not corrected by vitamin K.
- INR ≥ 1.5 with encephalopathy, or
- INR ≥ 2.0 even without encephalopathy
• Encephalopathy is hard to grade in infants
• Irritability, sleep reversal and poor feeding may be the only signs, and it is NOT required for the PALF definition in children
• Hypoglycemia, coagulopathy / bleeding, jaundice, ascites, renal dysfunction and sepsis susceptibility dominate the PICU course.
• Causes vary by age:
- Metabolic and viral in infants
- Viral, autoimmune and drug-induced (including paracetamol) in older children
- Many cases remain indeterminate
• Early contact with a transplant center is part of initial management, not a last resort.`,
    differentials: `• Paracetamol (acetaminophen) toxicity — ask specifically, including therapeutic misadventure and combination products
• Viral hepatitis — HAV / HBV / HEV, HSV and EBV in infants and the immunocompromised
• Autoimmune hepatitis
• Metabolic disease — Wilson disease (older child), fatty acid oxidation defects, galactosemia, tyrosinemia, mitochondrial disease
• Ischemic / shock liver and Budd–Chiari syndrome
• Sepsis, HLH, malignancy / leukemic infiltration
• Mushroom (Amanita) and other drug / herbal hepatotoxicity`,
    investigations: `• INR / PT, CBC, electrolytes, creatinine, liver function tests, bilirubin, albumin, ammonia, lactate, blood gas, glucose (frequent monitoring), calcium, phosphate, magnesium.
• Paracetamol level in every case; viral serology / PCR panel, autoimmune screen and immunoglobulins, caeruloplasmin / copper studies where age-appropriate.
• Blood cultures and infection screen — infection is a common precipitant of deterioration.
• Doppler ultrasound of liver and vessels; consider cross-sectional imaging on specialist advice.
• Metabolic work-up in infants and indeterminate cases, guided by the transplant / metabolic center (ammonia, amino acids, acylcarnitine, urine organic acids).
• Avoid sedative confounders when grading encephalopathy; EEG / neuroimaging if seizures or focal signs.`,
    treatment: `1. Admit to PICU, contact the regional liver / transplant center immediately, and manage ABCDE with neuroprotective care if encephalopathy is present.
2. Hypoglycemia: **10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL)**
- Then a glucose-containing maintenance infusion, titrated to frequent glucose checks
3. Give **vitamin K 1–10 mg IV (weight / age-based per local protocol)** once.
- No repeated plasma to correct INR, unless there is bleeding or a procedure.
- INR is a prognostic marker, and unnecessary correction obscures it.
4. N-acetylcysteine:
- Paracetamol-induced: **N-acetylcysteine IV per the standard 3-bag or local protocol** without delay
- Other causes: only on transplant-center advice, with the discussion documented
5. Treat raised intracranial pressure: head-up 30°, avoid hypercapnia and hyponatremia.
- Surge: **3% saline 2–5 mL/kg IV (max 250 mL)** or **mannitol 0.5–1 g/kg IV (max 100 g)**.
- Discuss ICP monitoring and neuroimaging with the center.
6. Broad infection surveillance with a low threshold for empiric antibiotics and antifungals on specialist advice; treat sepsis aggressively.
7. Supportive care:
- Correct electrolytes, especially potassium, phosphate, magnesium.
- Renal failure: early continuous renal replacement for hyperammonemia / fluid overload, per center advice.
- Avoid hepatotoxic and sedating drugs.
- PPI cover for stress ulceration.`,
    escalation: `• Same-day referral to a pediatric liver transplant center for every PALF case
• Apply King's College Criteria as an aid, recognizing they perform less well in children and must not delay referral
• Transfer early while the child is transportable — encephalopathy and coagulopathy can progress within hours.
• Escalate for grade III–IV encephalopathy: intubation for airway protection and neuroprotection in discussion with the center.
• List for transplant on center assessment; bridge with CRRT / plasma exchange only as the center directs.`,
    pitfalls: `• Waiting for encephalopathy before calling it liver failure — children meet PALF criteria without it.
• Masking the INR trend with repeated plasma for a number rather than for bleeding.
• Missing paracetamol because the history was not asked directly, or missing HSV / metabolic disease in infants.
• Sedation that hides encephalopathy grade and delays transplant assessment.
• Late referral — the most common avoidable error; call the center at diagnosis, not at deterioration.`,
    sources: `Squires RH Jr et al. Acute liver failure in children: the first 348 patients in the Pediatric Acute Liver Failure Study Group. J Pediatr. 2006;148(5):652-658. DOI: 10.1016/j.jpeds.2005.12.051. PMID: 16737880.
O'Grady JG, Alexander GJ, Hayllar KM, Williams R. Early indicators of prognosis in fulminant hepatic failure. Gastroenterology. 1989;97(2):439-445. PMID: 2490426. (King's College criteria — derived in adults; apply in children with caution.)
Squires JE, Alonso EM, Ibrahim SH, et al. North American Society for Pediatric Gastroenterology, Hepatology, and Nutrition Position Paper on the Diagnosis and Management of Pediatric Acute Liver Failure. J Pediatr Gastroenterol Nutr. 2022;74(1):138-158. DOI: 10.1097/MPG.0000000000003268.`
  },
  "upper-gi-bleed": {
    presentation: `Hematemesis, coffee-ground vomiting, melaena, or acute anemia with hemodynamic compromise from a source proximal to the ligament of Treitz.
• Common pediatric causes:
- Varices (portal hypertension), peptic ulcer / gastritis, Mallory–Weiss tear, esophagitis, vascular malformations
- Swallowed maternal / nasopharyngeal blood in infants
• Severity markers: tachycardia, prolonged capillary refill, postural changes, hypotension (late), falling hemoglobin, rising urea from digested blood.
• Variceal bleeding can be torrential and recurrent — involve gastroenterology, PICU and blood bank early.
• ABCDE with large-bore access; protect the airway if consciousness is reduced or bleeding is massive.`,
    differentials: `• Variceal — portal hypertension from chronic liver disease, portal vein thrombosis
• Peptic ulcer disease / erosive gastritis — NSAIDs, steroids, critical illness, H. pylori
• Mallory–Weiss tear after forceful vomiting / retching
• Esophagitis, Dieulafoy lesion, arteriovenous malformation
• Swallowed blood — epistaxis, oral injury, maternal blood in the breastfed infant
• Coagulopathy, and lower GI bleeding rapid enough to mimic an upper source`,
    investigations: `• CBC serially, type and crossmatch, coagulation, electrolytes, creatinine, BUN (disproportionately raised), liver function tests, blood gas and lactate, glucose.
• Nasogastric aspirate may confirm an upper source but a negative aspirate does not exclude it — do not let it delay resuscitation or endoscopy decisions.
• Review medications (NSAIDs, anticoagulants), liver history, and prior variceal surveillance.
• Imaging is secondary:
- Ultrasound with Doppler if portal hypertension is in question
- CT angiography only for localizing obscure ongoing bleeding on specialist advice
• Plan endoscopy with gastroenterology — it is diagnostic and therapeutic.`,
    treatment: `1. ABCDE, two large-bore IV / IO lines, continuous monitoring, keep NPO, activate major hemorrhage support if unstable.
2. Restrictive transfusion in the hemodynamically stable child:
- Transfuse at **hemoglobin threshold 70 g/L**, targeting 70–90 g/L
- Transfuse on clinical grounds regardless of number if there is shock or ongoing major bleeding
3. Correct coagulopathy and thrombocytopenia for active bleeding / procedures per hematology; give **vitamin K** if liver disease or deficiency is possible.
4. Suspected variceal bleeding:
>> Drug | Dose
> Octreotide | Bolus **1 mcg/kg IV (max 100 mcg)** ;; Then **1–2 mcg/kg/h IV**
> Antibiotic, in chronic liver disease | **Ceftriaxone 50 mg/kg IV (max 2 g)**
5. Acid suppression:
- **Pantoprazole / omeprazole IV per weight-based local dosing**
- High-dose PPI after endoscopic therapy for high-risk ulcer stigmata
- PPI does not replace endoscopy
6. Endoscopy timing:
- Urgent (within 12 h, sooner if unstable after resuscitation) for variceal or ongoing bleeding
- Within 24 h for stabilized non-variceal bleeding
7. Balloon tamponade (Sengstaken–Blakemore / Minnesota): only as a bridge for uncontrolled variceal bleeding.
- Placed by an experienced team with a protected airway.
- Temporizing and high-risk, pending endoscopy, banding, TIPS assessment or transfer.`,
    escalation: `• PICU or intermediate care for any hemodynamic instability, transfusion requirement, or variceal bleeding.
• Gastroenterology for urgent endoscopy
• Interventional radiology / hepatology for TIPS assessment in refractory variceal bleeding
• Surgery for uncontrolled non-variceal bleeding
• Transfer to a center with pediatric gastroenterology and hepatology if not on site.
• Re-bleeding after endoscopy: repeat endoscopy once, then escalate to IR / surgical options with the specialist team.`,
    pitfalls: `• Over-transfusing the stable child — liberal transfusion raises portal pressure and worsens variceal bleeding.
• Delaying octreotide and antibiotics in suspected variceal bleeding until after endoscopy is arranged.
• Using balloon tamponade without a protected airway or experienced operator.
• Missing portal hypertension as the underlying cause — first bleed may be its presentation.
• Attributing all vomiting of blood to a Mallory–Weiss tear without excluding ulcer and varices.`,
    sources: `Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368(1):11-21. DOI: 10.1056/NEJMoa1211801. PMID: 23281973.
de Franchis R, Bosch J, Garcia-Tsao G, et al. Baveno VII - Renewing consensus in portal hypertension. J Hepatol. 2022;76(4):959-974. DOI: 10.1016/j.jhep.2021.12.022. PMID: 35120736. (Adults; principles adapted for children.)`
  },
  "severe-pancreatitis": {
    presentation: `Acute pancreatitis:
- Epigastric pain, which may radiate to the back, and vomiting
- Amylase or lipase ≥ 3 × the upper limit of normal
- Imaging where the presentation is atypical
• Pediatric causes differ from adults:
- Trauma, medications (e.g. valproate, asparaginase, steroids), viral infection, structural anomalies, hypertriglyceridemia, gallstones, and systemic disease
- Alcohol is uncommon
• Severe disease: persistent organ failure > 48 h, local complications (fluid collections, necrosis), SIRS with capillary leak and third-space losses.
• Monitor for hypocalcemia, hypoglycemia / hyperglycemia, coagulopathy and pleural effusions.
• ABCDE and early, reassessed fluid resuscitation are the core of first-day care.`,
    differentials: `• Peptic ulcer / gastritis, cholecystitis, biliary colic / choledocholithiasis
• Appendicitis, intussusception, malrotation with volvulus — surgical abdomen mimics
• Diabetic ketoacidosis — abdominal pain with raised amylase of salivary origin
• Pneumonia (lower lobe), myocarditis — referred epigastric / upper abdominal pain
• Pancreatic divisum and other structural anomalies, hereditary pancreatitis
• Hypertriglyceridemia and hypercalcemia as causes, not just associations`,
    investigations: `• Lipase (preferred) and amylase, CBC, electrolytes, creatinine, liver function tests, calcium, glucose, CRP, blood gas and lactate, coagulation, triglycerides.
• Serial reassessment markers: hematocrit, urea and lactate trends track resuscitation adequacy.
• Ultrasound first-line for gallstones, biliary dilation and collections
• Contrast CT only if diagnosis is uncertain, the child deteriorates, or complications are suspected — and not routinely in the first 72 h
• MRCP on specialist advice for structural / biliary anatomy.
• Review the medication chart for culprit medications and stop them.
• Cultures and imaging for infected necrosis only if there is clinical deterioration or gas in a collection — typically a later (weeks) problem.`,
    treatment: `1. ABCDE, monitoring, NPO initially, antiemetics and adequate analgesia. Analgesia is not withheld for fear of sphincter spasm.
>> Age | Morphine IV, titrated
> [0-0.5] Under 6 months | **0.025–0.05 mg/kg (max 2 mg)** ;; Continuous cardiorespiratory monitoring
> [0.5-] From 6 months | **0.1 mg/kg (max 10 mg)**
2. Early balanced crystalloid, by goals and not by a fixed rate:
- Hypovolemia: **bolus 10–20 mL/kg IV**.
- Then about **1.5–2 × maintenance**.
- Reassess often: perfusion, urine 1 mL/kg/h or more, hematocrit and urea trends. Cut back as the child improves.
3. Correct electrolytes, especially potassium, calcium and magnesium; treat symptomatic hypocalcemia.
4. Early enteral nutrition: oral / nasogastric feeding as soon as tolerated, ideally within 24–72 h.
- It protects the bowel barrier and reduces infection.
- Nasojejunal only if gastric feeding fails.
- Parenteral nutrition is a last resort.
5. No prophylactic antibiotics.
- Antibiotics only for documented or strongly suspected infected necrosis, cholangitis, or another defined infection, on gastroenterology / surgical advice
6. Treat the cause:
- Stop culprit drugs
- ERCP only for cholangitis or an obstructing stone, on specialist advice
- Hypertriglyceridemia with the metabolic or endocrine team
7. Monitor for and manage complications:
- ARDS, acute kidney injury
- Abdominal compartment syndrome: bladder pressure if tense ascites or oliguria
- Pseudocyst or walled-off necrosis, with specialist input`,
    escalation: `• PICU for organ failure, respiratory compromise, shock, or abdominal compartment concern.
• Gastroenterology from diagnosis; pediatric surgery / interventional radiology for necrosis, collections needing drainage, or compartment syndrome.
• Step-up approach for infected necrosis at a specialist center:
- Antibiotics, then percutaneous / endoscopic drainage, then minimally invasive necrosectomy if needed
- Delayed until collections wall off where possible
• Transfer early if local gastroenterology / PICU capability is limited.`,
    pitfalls: `• Fixed high-rate fluids without reassessment — both under- and over-resuscitation worsen outcome.
• Prolonged NPO and late feeding — early enteral nutrition is treatment, not a risk.
• Prophylactic antibiotics for sterile necrosis — they do not prevent infection and select resistance.
• Early routine CT — it rarely changes first-day management and underestimates necrosis before 72 h.
• Missing the drug cause (asparaginase, valproate) and re-exposing the child.`,
    sources: `Abu-El-Haija M, Kumar S, Quiros JA, et al. Management of Acute Pancreatitis in the Pediatric Population: A Clinical Report From the North American Society for Pediatric Gastroenterology, Hepatology and Nutrition Pancreas Committee. J Pediatr Gastroenterol Nutr. 2018;66(1):159-176. DOI: 10.1097/MPG.0000000000001715. PMID: 29280782.
Comprehensive Critical Care: Pediatric, 3rd ed. SCCM; 2025, chapter 41.`
  }
});
