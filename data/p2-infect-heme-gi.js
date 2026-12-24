/* Phase 2 content: Infection, Hematology/Oncology & GI (batch 2) */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "meningococcal": {
    presentation: `Invasive meningococcal disease (Neisseria meningitidis): fever, rapidly spreading non-blanching purpuric / petechial rash, shock and meningism — progression can be fulminant over hours.
• Purpura fulminans: widespread purpura with DIC, skin necrosis and limb ischemia from microvascular thrombosis.
• Meningitis, septicemia, or both; many children have a non-specific viral-like prodrome first.
• Severity markers: spreading purpura, cold peripheries with tachycardia, reduced consciousness, seizures, metabolic acidosis.
• Do not wait for the full picture: ABCDE, antibiotics immediately, PICU and public health notified early.`,
    differentials: `• Other bacterial sepsis / purpura — pneumococcal sepsis (especially asplenia), Group A streptococcus, Haemophilus influenzae
• Viral exanthems and other causes of petechiae — ITP, HUS, vasculitis, leukemia
• Toxic shock syndrome
• Meningitis from other organisms, viral encephalitis
• Non-accidental injury or trauma mimicking bruising / purpura
• Rocky Mountain spotted fever and other rickettsial disease where endemic`,
    investigations: `• Blood culture and meningococcal PCR (blood, and CSF / skin lesion if sampled) — take before antibiotics only if it causes no delay.
• CBC, coagulation and fibrinogen, U&E, LFTs, bone profile, blood gas, lactate, glucose, CRP; group and save / crossmatch.
• Lumbar puncture only if stable and no contraindication — never delay antibiotics, fluids or PICU transfer for it.
• Serial lactate, perfusion and limb perfusion checks; photograph / chart purpura progression and limb viability.
• Echo if shock persists — myocardial dysfunction is common in meningococcal septicemia.`,
    treatment: `1. ABCDE, high-flow oxygen, continuous monitoring, large-bore IV / IO access; treat as septic shock from the first minute.
2. **Ceftriaxone 50 mg/kg IV (max 2 g)** immediately, in the community or on first suspicion.
- Then every 12 h (100 mg/kg/day, max 4 g/day) while meningitis is possible.
- Do not wait for investigations or transfer.
3. Fluids with caution: **balanced crystalloid 10 mL/kg IV** boluses with reassessment after each — myocardial dysfunction is common, so start vasoactive support early rather than giving repeated large boluses.
4. Adrenal insufficiency / refractory shock: **hydrocortisone 1–2 mg/kg IV q6h (max 50 mg/dose)** as stress cover per sepsis guidance.
5. Correct hypoglycemia, hypocalcemia, hypokalemia and acidosis driven by poor perfusion; transfuse blood products for DIC with bleeding or before procedures, guided by hematology.
6. Limb ischemia / purpura fulminans: keep limbs warm and elevated, avoid constriction and unnecessary lines in affected limbs, involve plastics / vascular surgery early; fasciotomy or debridement is a specialist decision.
7. Close contacts, as public health directs. One of:
>> Drug | Dose
> Rifampin | **10 mg/kg PO q12h for 2 days (max 600 mg/dose)**
> Ciprofloxacin, by age | **20 mg/kg PO (max 500 mg)** once
- The patient also needs one of these if the treatment drug does not clear carriage.`,
    escalation: `• PICU for all cases with shock, purpura fulminans, reduced consciousness, or meningitis with instability.
• Early plastics, vascular and hematology input for DIC, skin necrosis and threatened limbs.
• Notify public health / infection control immediately — chemoprophylaxis and contact tracing are time-critical.
• ECMO center discussion for refractory shock or severe ARDS.`,
    pitfalls: `• Waiting for rash, LP or imaging before giving ceftriaxone — minutes matter.
• Repeated large fluid boluses into a failing myocardium — reassess and start vasoactives early.
• Missing early disease because the first rash is blanching or sparse — re-examine the whole skin, including nappy area and conjunctivae.
• Forgetting contact chemoprophylaxis and public health notification.
• Tight dressings, cold exposure or arterial lines worsening an ischemic limb.`,
    sources: `National Institute for Health and Care Excellence. Suspected sepsis in under 16s: recognition, diagnosis and early management. NICE guideline NG254. 2025.
National Institute for Health and Care Excellence. Meningitis (bacterial) and meningococcal disease: recognition, diagnosis and management. NICE guideline NG240. 2024.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.`
  },
  "invasive-fungal": {
    presentation: `Invasive fungal infection in the immunocompromised child: prolonged neutropenia, hematopoietic stem cell transplant, high-dose steroids, central venous catheter, TPN, broad-spectrum antibiotics, mucositis or prior ICU stay.
• Invasive candidiasis: persistent fever / sepsis despite antibiotics, candidemia, possible dissemination to eye, liver, spleen, kidney and CNS.
• Invasive aspergillosis: predominantly pulmonary — fever, cough, pleuritic pain, hemoptysis, nodular infiltrates; sinus and CNS disease also occur.
• Cultures are often negative in mold disease: a high index of suspicion in the at-risk host is itself an indication to investigate and treat.
• ABCDE and sepsis care run in parallel with the fungal work-up — do not delay antibacterial cover.`,
    differentials: `• Bacterial sepsis, including catheter-related bloodstream infection
• Viral infection / reactivation — CMV, EBV, HHV-6, respiratory viruses
• Pneumocystis jirovecii pneumonia in the T-cell immunocompromised
• Disease relapse, graft-versus-host disease, drug fever, transfusion reaction
• Non-infective pulmonary infiltrates — fluid overload, ARDS, alveolar hemorrhage, drug toxicity
• Other molds — Mucorales (voriconazole-resistant), Fusarium, Scedosporium`,
    investigations: `• Blood cultures including fungal cultures from every lumen and peripherally; culture and tip the catheter if removed.
• Biomarkers: serum galactomannan and (1→3)-beta-D-glucan support the diagnosis but neither confirms nor excludes it — interpret with the host risk and imaging, with hematology / microbiology.
• CT chest (and sinuses / brain as indicated) for nodular infiltrates, halo or cavitation in suspected aspergillosis.
• Bronchoscopy with BAL for galactomannan, fungal culture and PCR where the child tolerates it.
• Dilated retinal examination and echocardiogram in candidemia; abdominal imaging for hepatosplenic disease as fever recovers with neutrophils.
• Therapeutic drug monitoring for voriconazole (trough levels) and review of interactions — it is a strong CYP inhibitor.`,
    treatment: `1. ABCDE, sepsis resuscitation and empiric antibacterial cover per febrile neutropenia / sepsis pathway — fungal therapy is added, not substituted.
2. Remove or replace the central venous catheter as early as possible in candidemia — line removal is source control and improves outcome; discuss tunneled lines / ports with the primary team the same day.
3. Invasive candidiasis or candidemia:
>> Phase | Give
> First line, an echinocandin | **Micafungin 2 mg/kg IV daily (max 100 mg)** ;; Infants need more, 4–10 mg/kg: ask pharmacy
> Step down | **Fluconazole 12 mg/kg IV/PO daily (max 800 mg)**
- Step down only if the isolate is susceptible and the child is stable and improving.
4. Invasive aspergillosis, 2 to under 12 years: **voriconazole IV** q12h.
>> Phase | Each dose
> First 2 doses | **9 mg/kg**
> Then | **8 mg/kg**
- Teenage dosing differs: see the voriconazole page.
- Follow trough levels and liver tests. Protect skin from the sun.
5. Critically ill, azole-exposed, or mold cover needed before speciation: **liposomal amphotericin B 3–5 mg/kg IV daily** — also the agent of choice if Mucorales is suspected, as voriconazole has no mucor activity.
6. Combination or salvage therapy, and surgery for localized / cavitating lesions or sinus disease, only on specialist (hematology, microbiology, surgical) advice.
7. Support the host: minimize steroids where the underlying disease allows, correct neutropenia drivers with the primary team, and review TPN, glycemic control and antibacterial pressure.`,
    escalation: `• PICU for septic physiology, respiratory failure from pulmonary disease, or CNS involvement.
• Same-day hematology / oncology and microbiology / infectious diseases involvement — species identification changes therapy.
• Urgent surgical review for sinus disease, localized pulmonary lesions with hemoptysis, or skin lesions suggesting dissemination.
• Repeat cultures until clearance in candidemia; persistent candidemia mandates a search for a deep focus.`,
    pitfalls: `• Leaving the central line in during candidemia — retention is associated with worse outcomes.
• Treating a negative galactomannan or beta-D-glucan as exclusion in a high-risk neutropenic child.
• Using voriconazole when Mucorales is possible — it has no activity against it.
• Missing voriconazole interactions and hepatotoxicity — levels and LFTs are mandatory, not optional.
• Stopping the bacterial work-up once a fungus is found — mixed infection is common in this host.`,
    sources: `Cornely OA, Sprute R, Bassetti M, et al. Global guideline for the diagnosis and management of candidiasis: an initiative of the ECMM in cooperation with ISHAM and ASM. Lancet Infect Dis. 2025;25(5):e280-e293. DOI: 10.1016/S1473-3099(24)00749-7. PMID: 39956121.
Groll AH, Pana D, Lanternier F, et al. 8th European Conference on Infections in Leukaemia: 2020 guidelines for the diagnosis, prevention, and treatment of invasive fungal diseases in paediatric patients with cancer or post-haematopoietic cell transplantation. Lancet Oncol. 2021;22(6):e254-e269. DOI: 10.1016/S1470-2045(20)30723-3. PMID: 33811813.
Pappas PG, Kauffman CA, Andes DR, et al. Clinical Practice Guideline for the Management of Candidiasis: 2016 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2016.
Patterson TF, Thompson GR 3rd, Denning DW, et al. Practice Guidelines for the Diagnosis and Management of Aspergillosis: 2016 Update by the Infectious Diseases Society of America. Clin Infect Dis. 2016.
Groll AH, Castagnola E, Cesaro S, et al. Fourth European Conference on Infections in Leukaemia (ECIL-4): guidelines for diagnosis, prevention, and treatment of invasive fungal diseases in paediatric patients with cancer or allogeneic haemopoietic stem-cell transplantation. Lancet Oncol. 2014.`
  },
  "tetanus": {
    presentation: `Generalized tetanus (Clostridium tetani toxin): trismus (lockjaw), risus sardonicus, neck and back rigidity, painful generalized spasms triggered by light, noise or touch, progressing over days from a wound that may be trivial or unnoticed.
• Neonatal tetanus: failure to suck, rigidity and spasms in the first 2 weeks of life.
• Autonomic instability follows: labile hypertension / hypotension, tachy- and bradyarrhythmias, sweating, salivation, ileus and urinary retention — a major cause of death.
• Consciousness is preserved and spasms are exquisitely stimulus-sensitive: the environment is part of the treatment.
• Incubation is typically 3–21 days; short incubation and neonatal disease predict severity.`,
    differentials: `• Strychnine poisoning — similar stimulus-sensitive spasms without trismus predominance
• Meningitis / encephalitis, rabies
• Hypocalcemic tetany — carpopedal spasm, Chvostek / Trousseau signs, low calcium
• Acute dystonic reaction — drug-induced (metoclopramide, antipsychotics), no fever or wound
• Seizures and non-convulsive status
• Dental / TMJ pathology and peritonsillar abscess causing trismus`,
    investigations: `• Diagnosis is clinical — do not delay treatment for tests; wound culture rarely grows the organism and a negative culture excludes nothing.
• Blood gas, U&E, calcium, magnesium, glucose, CK (rhabdomyolysis from spasms); ECG and continuous monitoring for autonomic instability.
• Assess and document the wound, immunization history, and portal of entry (including umbilical stump in neonates, otitis media, burns, injection sites).
• Imaging only for alternative diagnoses or wound assessment (retained foreign body).
• Plan early for prolonged course: nutrition, VTE and pressure-area care, and tracheostomy timing are discussed from admission.`,
    treatment: `1. Nurse in a dark, quiet, single room; cluster all care, pre-warn before any stimulus, and keep airway / resuscitation equipment at the bedside.
2. Airway and breathing: early elective intubation for frequent spasms, laryngospasm or exhaustion; plan for prolonged ventilation and early tracheostomy — sudden laryngospasm is the classic arrest mechanism.
3. Neutralize unbound toxin: **human tetanus immunoglobulin 500 IU IM as a single dose**, as early as possible.
- Infiltrate part around the wound per local protocol.
- None available: equine antitoxin, only on specialist advice.
- Intrathecal antitoxin is not recommended (2025 review).
4. Wound care: thorough debridement and cleaning of the entry wound after immunoglobulin has been given, removing necrotic tissue and foreign material.
5. Stop further toxin: **metronidazole 7.5 mg/kg IV q6h (max 500 mg/dose)** for 7–10 days.
- Penicillin is the fallback. Later trials found no difference in deaths.
6. Control spasms and rigidity: **diazepam 0.1–0.2 mg/kg IV per dose, titrated and repeated**, or a scheduled regimen per local protocol.
- If spasms threaten ventilation: midazolam infusion, neuromuscular blockade and full ventilation.
7. Autonomic storms: first look for a trigger (pain, retention, hypoxia).
- **Magnesium sulfate infusion**, by level and reflexes, with opioids. It cut spasms, ventilation and stay, but not deaths.
- Short-acting drugs on senior advice. A long-acting beta-blocker can cause collapse.`,
    escalation: `• PICU for all generalized tetanus — the course is measured in weeks, with tracheostomy, nutrition and rehabilitation planned early.
• Anesthetic / ENT support for the difficult, spasm-prone airway.
• Cardiology advice for refractory arrhythmia or labile blood pressure.
• Start (or complete) active tetanus immunization during recovery — disease does not confer immunity; notify public health per local rules.`,
    pitfalls: `• Stimulating the child with clustered examinations, bright light and noise — every spasm is avoidable harm.
• Delaying intubation until laryngospasm or exhaustion forces a crash airway.
• Giving penicillin as first-line antibiotic when metronidazole is available.
• Treating autonomic surges with long-acting agents without excluding pain, hypoxia or a full bladder.
• Forgetting that recovery takes weeks — nutrition, physiotherapy and family expectations need planning from day one.`,
    sources: `Sudarshan R, Sayo AR, Renner DR, et al. Tetanus: recognition and management. Lancet Infect Dis. 2025;25(11):e645-e657. DOI: 10.1016/S1473-3099(25)00292-0. PMID: 40543524.
Nepal G, Coghlan MA, Yadav JK, et al. Safety and efficacy of Magnesium Sulfate in the management of Tetanus: A systematic review. Trop Med Int Health. 2021;26(10):1200-1209. DOI: 10.1111/tmi.13667. PMID: 34403179.
World Health Organization. Tetanus vaccines: WHO position paper - February 2017. Wkly Epidemiol Rec. 2017;92(6):53-76.
Centers for Disease Control and Prevention. Tetanus. In: Epidemiology and Prevention of Vaccine-Preventable Diseases (Pink Book). CDC.`
  },
  "febrile-neutropenia": {
    presentation: `Fever in a neutropenic child: single temperature ≥ 38.3°C, or ≥ 38.0°C sustained over 1 hour, with ANC < 0.5 × 10⁹/L (or < 1.0 and falling) — usually chemotherapy-induced.
• The neutropenic child cannot mount localizing signs: no pus, muted inflammation, and deterioration can be abrupt.
• High-risk features: prolonged / profound neutropenia expected, AML or relapsed disease, hypotension, mucositis, organ dysfunction, uncontrolled primary disease.
• Gram-negative (including Pseudomonas) and Gram-positive bacteremia, catheter infection and invasive fungal disease are the main threats.
• This is a time-critical pathway: cultures, then antipseudomonal antibiotics within 1 hour of presentation.`,
    differentials: `• Documented bacteremia — viridans streptococci, Staphylococcus aureus, coagulase-negative staphylococci, Pseudomonas and other Gram-negatives
• Catheter-related bloodstream infection
• Typhlitis (neutropenic enterocolitis) — right iliac fossa pain, bowel wall thickening
• Invasive fungal infection — fever persisting beyond 4 days of broad-spectrum antibiotics
• Viral infection — respiratory viruses, HSV, CMV reactivation
• Non-infective fever — transfusion reaction, drug fever, the malignancy itself`,
    investigations: `• Blood cultures from every catheter lumen AND a peripheral vein before antibiotics — volume matters; do not skip the peripheral set.
• CBC with ANC, U&E, LFTs, CRP, lactate and blood gas if unwell; urinalysis and culture, chest imaging only if respiratory signs.
• Examine and document: mouth / mucositis, perianal area (no rectal examination or suppositories), catheter site, skin, sinuses, lungs.
• Cultures / PCR of any focal site; stool studies if diarrhea; consider Clostridioides difficile testing per local policy.
• Risk-stratify with the local validated tool and the clinical picture — stratification guides setting and oral step-down, never whether the first dose is given.`,
    treatment: `1. ABCDE, sepsis assessment, cultures taken, then antibiotics — target door-to-needle under 1 hour; do not wait for the ANC result if neutropenia is expected.
2. First line, ONE antipseudomonal beta-lactam:
>> Drug | Dose
> Piperacillin-tazobactam | **100 mg/kg IV q6h (max 4 g)** of piperacillin ;; 80 mg/kg at 2–9 months
> Cefepime | **50 mg/kg IV q8h (max 2 g/dose)**
> Meropenem | **20 mg/kg IV q8h (max 1 g/dose)** ;; For past resistant germs, severe allergy, or local policy
3. Not routine: add **vancomycin 15 mg/kg IV q6h (max 2.5 g per dose, then by level)** ONLY for:
- Suspected catheter-related infection
- Skin / soft-tissue infection
- Hemodynamic instability
- Known MRSA colonization
- Severe mucositis with viridans risk, per local policy
4. Add an aminoglycoside or escalate the beta-lactam for shock or suspected resistant Gram-negatives, on microbiology advice; review and de-escalate at 24–48 h with culture results.
5. Persistent or recurrent fever at day 4 or beyond of broad-spectrum antibiotics:
- Look for invasive fungal infection: CT chest, biomarkers, cultures.
- Start empiric antifungal therapy per the invasive fungal pathway, with hematology / microbiology.
6. Typhlitis: bowel rest, NG drainage if obstructed, broad Gram-negative and anaerobic cover, surgical review — operate only for perforation, uncontrolled bleeding or deterioration.
7. Supportive care: cautious fluids for sepsis physiology, transfusion per thresholds, G-CSF only on oncology direction, strict mouth and line care.`,
    escalation: `• PICU for shock, respiratory compromise, typhlitis with deterioration, or any organ dysfunction.
• Microbiology / infectious diseases input at the first dose decision and again at 48 h and day 4 reviews.
• Surgical review for typhlitis complications, perianal infection, or a surgical focus.
• Persistent bacteremia: repeat cultures, echocardiogram, line removal discussion — do not simply continue and hope.`,
    pitfalls: `• Waiting for the ANC, imaging or senior review before the first antibiotic dose.
• Cultures from the line only — a peripheral set is needed to interpret line infection.
• Routine vancomycin for every episode — it adds nephrotoxicity without benefit outside its indications.
• Rectal examination, suppositories or IM injections in the neutropenic, thrombocytopenic child.
• Missing day-4 persistent fever as the fungal trigger point.`,
    sources: `Freifeld AG, Bow EJ, Sepkowitz KA, et al. Clinical practice guideline for the use of antimicrobial agents in neutropenic patients with cancer: 2010 update by the Infectious Diseases Society of America. Clin Infect Dis. 2011.
Lehrnbecher T, Robinson PD, Ammann RA, et al. Guideline for the Management of Fever and Neutropenia in Pediatric Patients With Cancer and Hematopoietic Cell Transplantation Recipients: 2023 Update. J Clin Oncol. 2023;41(9):1774-1785. DOI: 10.1200/JCO.22.02224.`
  },
  "hlh-mas": {
    presentation: `Hemophagocytic lymphohistiocytosis: unremitting fever, splenomegaly, cytopenias and hyperinflammation from uncontrolled T-cell / macrophage activation — primary (genetic, often infants) or secondary to infection (classically EBV), malignancy or rheumatic disease.
• Macrophage activation syndrome is the same physiology complicating systemic JIA and other rheumatic disease, often triggered by infection or a treatment change.
• Ferritin is typically very high and rising; falling platelets and fibrinogen in a febrile, inflamed child are the warning pattern.
• Multi-organ failure, coagulopathy, hepatitis and CNS involvement (irritability, seizures, reduced consciousness) are common at presentation.
• This is a PICU–hematology emergency: treat the hyperinflammation and hunt the trigger in parallel.`,
    differentials: `• Sepsis and septic shock — treat in parallel; HLH and sepsis coexist and mimic each other
• Malignancy — leukemia / lymphoma can both mimic and trigger HLH
• Macrophage activation in systemic JIA, lupus and other rheumatic disease
• EBV, CMV and other viral infections; visceral leishmaniasis where endemic
• Primary immunodeficiency and metabolic disease in infants
• Severe liver failure and multi-organ dysfunction from other causes`,
    investigations: `• HLH criteria, 2024 revision (5 of 7):
- Fever ≥ 38.5 °C
- Splenomegaly
- Cytopenias in ≥ 2 lineages
- Hypertriglyceridemia and/or hypofibrinogenemia
- Hemophagocytosis on marrow / tissue
- Ferritin ≥ 500 mcg/L, often far higher
- Raised soluble IL-2 receptor (sCD25)
• Core labs: CBC, ferritin (serial), fibrinogen, triglycerides, LFTs, LDH, coagulation, U&E, blood gas, lactate; soluble IL-2 receptor, and perforin / CD107a by flow cytometry where available.
• Trigger hunt: EBV and CMV PCR, full infection screen and cultures, malignancy screen; bone marrow aspirate looks for hemophagocytosis AND leukemia — absence of hemophagocytosis does not exclude HLH.
• CNS assessment: lumbar puncture and MRI brain if CNS features and the child is stable enough.
• Genetics / immunology referral in infants, familial cases and recurrent disease; HScore may support assessment in older children but does not replace the HLH criteria and specialist judgment.`,
    treatment: `1. ABCDE and full sepsis management including empiric antibiotics — never withhold sepsis cover while HLH is assessed.
2. Hematology or immunology, and rheumatology, now. Send ferritin in every suspected case.
- Getting worse fast: do **not** wait for full criteria. Start high-dose steroid, anakinra and/or IVIG while tests run (EULAR/ACR 2022).
- Search for the trigger at the same time: infection, cancer, rheumatic or genetic disease.
3. HLH-directed therapy, prescribed by the specialist team:
>> Drug | When
> Dexamethasone | Protocol dose, tapered over weeks
> Etoposide | Primary HLH or severe EBV disease; 50–150 mg/m² a dose, less in organ failure. Not for most other infections
4. EBV-driven disease: add **rituximab per hematology protocol**; treat any other identified trigger (infection, malignancy) directly and concurrently.
5. MAS in systemic JIA:
>> Drug | Dose
> Methylprednisolone pulse | **30 mg/kg IV daily for 3 days (max 1 g/dose)**, then taper
> Plus early anakinra | **2–10 mg/kg/day SC or IV**, divided, by rheumatology
6. Supportive care: correct coagulopathy for bleeding / procedures, transfuse on clinical grounds, treat hepatitis and renal failure, give antimicrobial prophylaxis per protocol once immunosuppression starts.
7. Refractory or relapsing disease, and all primary HLH: discuss salvage agents and hematopoietic stem cell transplant referral with the specialist center early.`,
    escalation: `• PICU for organ dysfunction, coagulopathy with bleeding, CNS involvement, or instability.
• Same-day hematology / immunology (and rheumatology for MAS) — this diagnosis is never managed single-handedly.
• Transfer to a center with HLH / transplant expertise if not on site, before multi-organ failure makes transfer unsafe.
• Escalate for rising ferritin with worsening cytopenias or organ function despite 48 h of directed therapy.`,
    pitfalls: `• Attributing everything to sepsis and missing the ferritin / fibrinogen / platelet pattern.
• Waiting for marrow hemophagocytosis or all criteria before involving specialists — treatment delay worsens outcome.
• Giving etoposide or protocol steroids without hematology direction and a trigger search (malignancy must not be masked).
• Missing CNS disease — check for it; it changes protocol intensity.
• In MAS, escalating steroids alone for days while withholding anakinra / rheumatology input.`,
    sources: `Henter JI, Sieni E, Eriksson J, et al. Diagnostic guidelines for familial hemophagocytic lymphohistiocytosis revisited. Blood. 2024;144(22):2308-2318. DOI: 10.1182/blood.2024025077. PMID: 39046779.
Shakoory B, Geerlinks A, Wilejto M, et al. The 2022 EULAR/ACR points to consider at the early stages of diagnosis and management of suspected haemophagocytic lymphohistiocytosis/macrophage activation syndrome (HLH/MAS). Ann Rheum Dis. 2023;82(10):1271-1285. DOI: 10.1136/ard-2023-224123. PMID: 37487610.
Hines MR, von Bahr Greenwood T, Beutel G, et al. Consensus-Based Guidelines for the Recognition, Diagnosis, and Management of Hemophagocytic Lymphohistiocytosis in Critically Ill Children and Adults. Crit Care Med. 2022;50(5):860-872. DOI: 10.1097/CCM.0000000000005361. PMID: 34605776.
Verkamp B, Jordan MB, Allen CE. Pediatric hemophagocytic lymphohistiocytosis: current conceptualization, diagnosis, and treatment. Blood. 2026;147(10):1019-1036. DOI: 10.1182/blood.2025028762. PMID: 41481377.
Henter JI, Horne A, Arico M, et al. HLH-2004: Diagnostic and therapeutic guidelines for hemophagocytic lymphohistiocytosis. Pediatr Blood Cancer. 2007.
Ravelli A, Minoia F, Davi S, et al. 2016 Classification Criteria for Macrophage Activation Syndrome Complicating Systemic Juvenile Idiopathic Arthritis: A European League Against Rheumatism/American College of Rheumatology/Paediatric Rheumatology International Trials Organisation Collaborative Initiative. Arthritis Rheumatol. 2016.`
  },
  "cart-crs-icans": {
    presentation: `Cytokine release syndrome after CAR-T cell therapy: fever is the first sign, typically within the first 1–2 weeks, progressing to hypotension and hypoxia from capillary leak and vasodilation; graded by ASTCT criteria.
• ICANS: immune effector cell-associated neurotoxicity — word-finding difficulty and deteriorating handwriting first, then confusion, aphasia, seizures and, rarely, cerebral edema; ICE score (age ≥ 12) or CAPD (younger children) tracks it.
• CRS and ICANS overlap but are treated differently: tocilizumab works for CRS and does not treat isolated ICANS.
• Concurrent threats: sepsis in a lymphodepleted, cytopenic child, tumor lysis, and HLH-like hyperinflammation (IEC-HS).
• The CAR-T center's product-specific protocol governs — this pathway supports, and never replaces, it.`,
    differentials: `• Sepsis / febrile neutropenia — always covered in parallel; CRS is a diagnosis alongside, not instead of, infection work-up
• Tumor lysis syndrome
• HLH / IEC-HS — extreme ferritin, cytopenias, coagulopathy after CRS
• Infusion reaction and transfusion reaction
• Progression of the underlying malignancy, CNS leukemia
• Non-convulsive seizures and posterior reversible encephalopathy (PRES)`,
    investigations: `• Grade CRS and ICANS formally at least daily (ASTCT): temperature, blood pressure / vasoactive need, oxygen requirement; ICE or CAPD score serially.
• CBC, U&E, LFTs, coagulation and fibrinogen, ferritin, CRP, LDH, triglycerides; cultures and empiric antibiotics per febrile neutropenia whenever fever occurs.
• Continuous monitoring; echocardiogram if hypotension persists — myocardial dysfunction occurs.
• EEG for suspected non-convulsive seizures; MRI brain for focal signs, severe ICANS or failure to improve.
• Tumor lysis labs (potassium, phosphate, calcium, uric acid) in high-burden disease.`,
    treatment: `1. ABCDE, sepsis work-up and empiric antibiotics in parallel; notify the CAR-T / cellular therapy team at the first fever — grading and product protocol drive every next step.
2. Supportive CRS care: antipyretics, cautious fluids (capillary leak — small boluses with reassessment), oxygen, and early vasoactive support for hypotension.
3. Tocilizumab for CRS grade 2 or more, or earlier per product protocol, IV over 1 hour:
>> Weight | Dose
> [0-30kg] Under 30 kg | **12 mg/kg (max 800 mg)**
> [30-kg] 30 kg or more | **8 mg/kg (max 800 mg)**
- No improvement: repeat per protocol, usually no more than 4 doses in all.
4. Corticosteroids: **dexamethasone 0.5 mg/kg IV q6h (max 10 mg/dose)** for:
- ICANS of any grade with CRS treated concurrently, and isolated ICANS per protocol
- CRS refractory to tocilizumab
- Severe or worsening ICANS: escalate to high-dose methylprednisolone per cellular-therapy protocol.
5. Seizure prophylaxis in high-risk products / prior ICANS per protocol: **levetiracetam 10 mg/kg IV/PO q12h (max 500 mg/dose)**; treat clinical or electrographic seizures with levetiracetam escalation and benzodiazepines per status epilepticus pathway.
6. Refractory CRS / IEC-HS: discuss **anakinra per cellular-therapy protocol** and other salvage immunomodulation with the CAR-T center; treat tumor lysis and HLH features on their own pathways.
7. Avoid G-CSF in the early post-infusion period unless the CAR-T protocol directs it, and avoid additional immunosuppressants outside protocol — document every agent given to the cellular therapy team.`,
    escalation: `• PICU for CRS grade ≥ 3, any vasoactive or high-flow / ventilatory requirement, ICANS grade ≥ 2, seizures, or reduced consciousness.
• Immediate CAR-T center discussion for cerebral edema signs (severe headache, vomiting, papilledema, Cushing response) — this is a neurosurgical / neurocritical emergency.
• Transfer to the CAR-T center if managed elsewhere and grade is rising.
• Daily joint review: PICU, cellular therapy, neurology (ICANS), microbiology.`,
    pitfalls: `• Giving tocilizumab for isolated ICANS and expecting neurological improvement — ICANS needs corticosteroids.
• Attributing fever to CRS and missing neutropenic sepsis — culture and cover every time.
• Large fluid boluses into capillary leak — reassess and start vasoactives early.
• Missing non-convulsive seizures in the quiet, aphasic child — EEG early.
• Improvising immunosuppression outside the product protocol without the CAR-T team.`,
    sources: `Lee DW, Santomasso BD, Locke FL, et al. ASTCT Consensus Grading for Cytokine Release Syndrome and Neurologic Toxicity Associated with Immune Effector Cells. Biol Blood Marrow Transplant. 2019.
Yakoub-Agha I, Chabannon C, Bader P, et al. Management of adults and children undergoing chimeric antigen receptor T-cell therapy: best practice recommendations of the European Society for Blood and Marrow Transplantation (EBMT) and the Joint Accreditation Committee of ISCT and EBMT (JACIE). Haematologica. 2020.`
  },
  "oncologic-emergencies": {
    presentation: `Superior vena cava syndrome / mediastinal mass: orthopnea, cough, stridor, facial and upper-limb swelling, venous distension and headache — the airway and tracheobronchial tree may be compressed as well as the SVC.
• The critical danger is anesthesia and sedation: loss of muscle tone can cause complete tracheal compression and cardiovascular collapse that cannot be rescued by intubation alone.
• Spinal cord compression: back pain (often the first and only early sign), limb weakness, sensory level, and bladder / bowel dysfunction — hours of delay cost permanent neurology.
• Causes: lymphoma / leukemia, neuroblastoma, germ cell tumors, sarcoma; cord compression from epidural tumor or vertebral collapse.
• Both are treat-first, diagnose-in-parallel emergencies with oncology at the center.`,
    differentials: `• SVC syndrome mimics: severe asthma / upper airway obstruction, cardiac tamponade, constrictive pericarditis, thrombosis around a central line
• Mediastinal widening from infection, thymus (young child), vascular anomalies
• Cord compression mimics: transverse myelitis, Guillain–Barré syndrome, epidural abscess or hematoma, intervertebral disc disease
• Back pain attributed to musculoskeletal causes or constipation while neurology evolves
• Raised intracranial pressure presenting with headache and vomiting in CNS disease`,
    investigations: `• Mediastinal mass: assess airway tolerance — can the child lie flat, what happens supine; chest imaging upright as tolerated; CT with contrast only if the child can lie flat safely, with anesthetics present.
• Echocardiogram for pericardial effusion and SVC / cardiac compression; anesthetic and ENT / cardiothoracic assessment before any procedure.
• Tissue diagnosis by the least invasive route possible: peripheral blood / marrow, pleural fluid, peripheral node — under local anesthesia with the child upright where feasible.
• Cord compression: urgent whole-spine MRI (within hours, immediately if neurology is progressing); plain films do not exclude it.
• Labs: CBC, U&E, LFTs, LDH, uric acid and tumor lysis profile, group and save; tumor markers per oncology.`,
    treatment: `1. Mediastinal mass / SVC: sit the child up in their position of comfort and give oxygen.
- AVOID sedation, paralysis and general anesthesia, unless a senior anesthesiologist directs otherwise.
- That needs a rescue plan: rigid bronchoscopy, ECMO standby at specialist centers.
2. Secure access in a lower limb if SVC obstruction is severe (upper-limb infusions may not reach the circulation reliably); avoid upper-limb venepuncture congestion where possible.
3. Start corticosteroids once oncology directs: **dexamethasone per oncology protocol (commonly 0.5–1 mg/kg IV loading, max 10 mg)**, then protocol maintenance.
- Ideally after the least-invasive diagnostic sample.
- Do not delay them in a life-threatening airway.
4. Urgent oncology-directed therapy: chemotherapy and/or radiotherapy planning starts immediately; diuretics and head-up nursing are adjuncts only.
5. Cord compression: **dexamethasone 1–2 mg/kg IV once, then 0.25–0.5 mg/kg every 6 h**.
- Give as soon as compression is suspected. With neurology present, do not wait for MRI.
- Agree the ceiling with oncology.
6. Cord compression: urgent neurosurgical and radiation oncology referral; definitive treatment (surgery, radiotherapy or chemotherapy for chemosensitive tumors) is decided jointly within hours, with strict spinal precautions and bladder care meanwhile.
7. Monitor for tumor lysis as therapy starts (hydration and rasburicase / allopurinol per oncology and lysis risk), and for reperfusion / airway deterioration in the first 24 h of tumor shrinkage.`,
    escalation: `• PICU / HDU for any mediastinal mass with airway symptoms, SVC syndrome, or new neurology.
• Anesthetics, ENT and cardiothoracic surgery aware BEFORE any sedation, line insertion under GA, or transfer to a scanner.
• Neurosurgery immediately for cord compression with neurology; transfer to the oncology center the same day.
• ECMO-capable center discussion early for the anterior mediastinal mass with critical tracheal compression.`,
    pitfalls: `• Sedating the child with a mediastinal mass for a scan or line — the classic catastrophic error.
• Sending the child flat and unaccompanied to CT.
• Delaying dexamethasone in cord compression until imaging and referrals are complete.
• Attributing back pain in a child with cancer to constipation or strain without examining neurology.
• Upper-limb central access and infusions in established SVC obstruction.`,
    sources: `McLeod M. Anterior mediastinal masses in children. BJA Educ. 2019;19(1):21-26. DOI: 10.1016/j.bjae.2018.10.001.
Symptomatic malignant spinal cord compression in children: a single-center experience. Ital J Pediatr. 2019;45:80. DOI: 10.1186/s13052-019-0671-5. PMID: 31300063. (Cord-compression section: presentation, urgent MRI and corticosteroid/neurosurgical practice.)`
  },
  "splenic-sequestration": {
    presentation: `Acute splenic sequestration in sickle cell disease:
- Sudden splenic enlargement
- Hemoglobin down by ≥ 2 g/dL from the child's baseline
- Reticulocytosis and thrombocytopenia
- Blood is pooled in the spleen, not lost or hemolyzed alone.
• Typically in young children with HbSS whose spleen has not yet autoinfarcted; also occurs in older children with HbSC and sickle-beta thalassemia.
• Hypovolemia and hypovolemic shock can develop fast; pallor, tachycardia, abdominal pain and a rapidly enlarging spleen are the bedside clues.
• It recurs in up to half of cases, so every episode changes the long-term plan.
• ABCDE, urgent hemoglobin and crossmatch, hematology involved from the start.`,
    differentials: `• Aplastic crisis (parvovirus B19) — hemoglobin drop with reticulocytopenia, not reticulocytosis, and no acute splenic enlargement
• Hyperhemolysis and accelerated hemolysis in acute chest syndrome or infection
• Acute chest syndrome and vaso-occlusive crisis with abdominal pain
• Other causes of acute anemia and splenomegaly — sepsis, malaria in endemic settings, visceral leishmaniasis
• Intra-abdominal surgical pathology in a distended, painful abdomen`,
    investigations: `• Urgent CBC with reticulocyte count, comparison with the child's known baseline hemoglobin, group and crossmatch.
• U&E, LFTs, LDH, blood gas and lactate; blood culture and empiric cover if febrile.
• Serial spleen size measurements (cm below the costal margin, charted) and serial hemoglobin — the trend confirms the diagnosis and the response.
• Abdominal ultrasound if the diagnosis is uncertain or a surgical cause is possible.
• Parvovirus B19 testing if the reticulocyte count is low (aplastic crisis instead).`,
    treatment: `1. ABCDE, large-bore access, continuous monitoring; treat hypovolemia first with **balanced crystalloid 10 mL/kg IV** while blood is prepared, reassessing perfusion.
2. Transfuse cautiously in small aliquots: **packed red cells 3–5 mL/kg IV per aliquot**.
- Reassess hemoglobin, perfusion and spleen size. Repeat only as needed.
- The spleen releases its blood later, so full correction overshoots.
3. Target a return towards the child's baseline hemoglobin, NOT a normal hemoglobin — over-transfusion risks hyperviscosity and stroke once sequestered cells are released.
4. Treat triggers and companions: empiric antibiotics if febrile, analgesia for pain, oxygen only if hypoxemic, careful fluids avoiding overload.
5. Monitor closely for recurrence during the same admission — serial hemoglobin and spleen size at least daily, more often if unstable.
6. After recovery, hematology plans recurrence prevention:
- Chronic transfusion program, or
- Splenectomy, usually after age 2 years and after recurrent / severe episodes
- Teach the family spleen palpation and early presentation.
7. Ensure post-splenectomy / functional asplenia protection is complete: pneumococcal, meningococcal and Hib vaccination up to date and penicillin prophylaxis per hematology.`,
    escalation: `• PICU / HDU for shock, a falling hemoglobin despite transfusion, or a very young infant.
• Hematology involvement from diagnosis; urgent transfusion laboratory liaison for matched (extended phenotype) blood.
• Surgical review if splenic rupture or a surgical abdomen is suspected.
• Any recurrence in the same admission is escalated and re-imaged / re-crossmatched immediately.`,
    pitfalls: `• Transfusing to a normal hemoglobin — the released sequestered blood then causes dangerous hyperviscosity.
• One large transfusion instead of small reassessed aliquots.
• Confusing sequestration with aplastic crisis — the reticulocyte count separates them and changes management.
• Missing recurrence after apparent stabilization.
• Discharging without a recurrence plan, vaccination check and family spleen-palpation education.`,
    sources: `National Heart, Lung, and Blood Institute. Evidence-Based Management of Sickle Cell Disease: Expert Panel Report, 2014. National Institutes of Health; 2014.
Davis BA, Allard S, Qureshi A, et al. Guidelines on red cell transfusion in sickle cell disease. Br J Haematol. 2017.
Sickle Cell Disease. Transfus Med Hemother. 2024. PMID: 39371249. (Sequestration: small aliquots of 3–5 mL/kg.)`
  },
  "surgical-abdomen": {
    presentation: `Bowel obstruction / surgical abdomen in the PICU child: vomiting (bilious vomiting is always pathological), abdominal distension, absent or reduced stool, pain, and a tender, silent or high-pitched abdomen.
• Malrotation with midgut volvulus is the time-critical diagnosis in the bilious-vomiting infant — the entire midgut is at risk within hours.
• PICU-specific contexts: post-operative ileus versus obstruction, the sedated / ventilated child who cannot report pain, NEC survivors, oncology and post-transplant abdomens.
• Severity markers: peritonism, free air, portal venous gas, metabolic acidosis, rising lactate, hemodynamic instability.
• Nil by mouth, NG decompression and early surgical referral are the reflexes — imaging must not delay them.`,
    differentials: `• Malrotation with midgut volvulus — the emergency not to miss
• Intussusception, incarcerated hernia, adhesional obstruction, Meckel diverticulum
• Appendicitis, perforated viscus, ischemic bowel, severe constipation
• Pancreatitis, cholecystitis, pyelonephritis, lower-lobe pneumonia — medical mimics
• Diabetic ketoacidosis, sepsis and raised intracranial pressure causing vomiting / ileus
• Post-operative ileus and opioid / electrolyte ileus in the established PICU patient`,
    investigations: `• ABCDE with serial abdominal examination charted (girth, tenderness, bowel sounds, NG output volume and color).
• CBC, U&E, LFTs, amylase / lipase, CRP, blood gas and lactate, coagulation, group and save / crossmatch; correct potassium and chloride losses from vomiting.
• Plain imaging: erect chest / abdominal films for free air and obstruction pattern; abdominal ultrasound for intussusception, free fluid and volvulus whirlpool sign where expertise exists.
• Upper GI contrast study is the definitive test for malrotation in the STABLE child; CT with contrast for the older / post-operative child with an unclear picture — on surgical advice.
• In the unstable child with peritonitis or free air, resuscitation and OR take priority over completing imaging.`,
    treatment: `1. Nil by mouth, insert a large-bore nasogastric tube on free drainage with regular aspiration — decompression relieves vomiting, aspiration risk and bowel distension.
2. Resuscitate: **balanced crystalloid 10–20 mL/kg IV** boluses with reassessment, correcting the hypochloremic, hypokalemic metabolic alkalosis of prolonged vomiting and third-space losses.
3. Antibiotics for peritonitis, ischemia, perforation or sepsis, per local policy:
>> Regimen | Give
> Either | **Ceftriaxone 50 mg/kg IV (max 2 g)** ;; plus **metronidazole 7.5 mg/kg IV q6h (max 500 mg/dose)**
> Or | **Piperacillin-tazobactam 100 mg/kg IV q8h (max 3 g)**
4. Analgesia titrated to effect — **morphine 0.1 mg/kg IV (max 10 mg)**; adequate analgesia does not mask a surgical abdomen and withholding it is not a diagnostic strategy.
5. Suspected volvulus: immediate OR for Ladd procedure — resuscitate in parallel, give antibiotics, and do not wait for contrast studies in the unstable or peritonitic child.
6. Intussusception without peritonitis: air / contrast enema reduction at an experienced center with surgical cover; failed reduction or peritonitis means OR.
7. Catheterize and monitor urine output, replace NG losses per local protocol, and re-examine at defined intervals with the surgical team — a changing abdomen is a OR decision.`,
    escalation: `• Pediatric surgical referral at first suspicion — triggers: bilious vomiting in an infant, peritonism, free air, uncontrolled pain, rising lactate, or failure to improve with decompression.
• OR without delay for volvulus, perforation, peritonitis or ischemic bowel.
• PICU for shock, sepsis physiology, post-operative ventilation, or abdominal compartment concern (measure bladder pressure if the abdomen is tense with oliguria).
• Transfer early to a pediatric surgical center if not on site — before, not after, deterioration.`,
    pitfalls: `• Reassuring bilious vomiting in an infant — it is volvulus until excluded.
• Delaying NG decompression and surgical referral while arranging imaging in an unstable child.
• Attributing distension and vomiting in a sedated PICU patient to ileus alone for days.
• Under-resuscitating third-space and NG losses, then blaming the kidneys.
• Missing an incarcerated hernia — examine the groins and hernia orifices in every obstructed child.`,
    sources: `Svetanoff WJ, Srivatsa S, Diefenbach K, Nwomeh BC. Diagnosis and management of intestinal rotational abnormalities with or without volvulus in the pediatric population. Semin Pediatr Surg. 2022;31(1):151141. DOI: 10.1016/j.sempedsurg.2022.151141. PMID: 35305800.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.`
  },
  "necrotizing-enterocolitis": {
    presentation: `Necrotizing enterocolitis: predominantly the preterm neonate — feeding intolerance, bilious / blood-stained aspirates, abdominal distension and tenderness, bloody stools, apnea and temperature instability progressing to sepsis, shock and perforation.
• Bell staging: stage I suspected (systemic and GI signs, non-specific imaging), stage II definite (pneumatosis intestinalis, portal venous gas), stage III advanced (peritonitis, pneumoperitoneum, shock).
• Post-operative and PICU course: prolonged ventilation, ileus, strictures, short bowel and cholestasis from prolonged parenteral nutrition dominate after the acute phase.
• Term infants with NEC usually have a predisposing cause — congenital heart disease, Hirschsprung disease, sepsis, polycythemia.
• ABCDE, nil by mouth and neonatal surgical involvement from the moment NEC is suspected.`,
    differentials: `• Sepsis with ileus — the commonest mimic, and it coexists
• Spontaneous intestinal perforation — usually earlier, more focal, less systemic inflammation than NEC
• Malrotation with volvulus, Hirschsprung-associated enterocolitis
• Cow milk protein-induced proctocolitis and infective enterocolitis
• Feeding intolerance of prematurity without NEC
• In the post-operative child: anastomotic leak, adhesional obstruction, stricture`,
    investigations: `• Serial abdominal examination and girth; chart aspirate volume / character and stool blood.
• CBC (falling platelets are a severity marker), CRP, U&E, blood gas and lactate, coagulation, blood culture; glucose monitoring.
• Supine and left lateral decubitus / cross-table abdominal films: pneumatosis, portal venous gas, fixed dilated loop, pneumoperitoneum; serial films track progression.
• Abdominal ultrasound with Doppler increasingly used for bowel wall perfusion, pneumatosis and free fluid — complements, and does not replace, films and examination.
• Surgical review with every film: the decision for the OR is clinical plus radiological, not radiological alone.`,
    treatment: `1. Stop feeds immediately, insert a large-bore NG / Replogle tube on free drainage with regular aspiration, and make nil by mouth for a planned 7–14 days in definite NEC, per surgical / neonatal direction.
2. Resuscitate and support: IV fluids for third-space and NG losses, correct electrolytes and acidosis, respiratory support for apnea / distension splinting — intubate before exhaustion, not after.
3. Antibiotics from the moment of suspicion. Confirm regimen and intervals in the neonatal formulary:
>> Drug | Each dose
> Ampicillin | **50 mg/kg IV**
> Gentamicin | **4–5 mg/kg IV** ;; Every 24–48 h by age, by level
> Metronidazole | **7.5 mg/kg IV**
4. Transfuse and correct coagulopathy for bleeding, falling platelets or planned surgery; keep the platelet and hemoglobin trends under daily review.
5. Pneumoperitoneum, peritonitis, a fixed loop, or worse despite full medical care: **surgery early**, not at collapse.
>> Extremely low birth weight | First operation
> NEC likely | Laparotomy is probably better: death or disability 69% against 85% with a drain (2021 trial)
> Isolated perforation likely | Laparotomy or drain: no clear difference
- A drain can also be a bridge in a baby too unstable for theater.
6. Post-operative care: anticipate prolonged ventilation and ileus, central-line parenteral nutrition with meticulous line care, liver-protective nutrition strategies, and early dietetic / neonatal follow-up for short bowel and cholestasis.
7. Refeeding and surveillance: restart feeds cautiously on neonatal / surgical advice after the nil-by-mouth period and clinical resolution; watch for strictures (contrast study if obstructive symptoms) in the weeks after recovery.`,
    escalation: `• Neonatal / pediatric surgical referral at suspicion (stage I) — not at perforation.
• NICU / PICU joint care for shock, ventilation, or stage III disease; transfer to a surgical neonatal center if not on site.
• OR immediately for pneumoperitoneum or deterioration; discuss peritoneal drainage versus laparotomy for the extremely low birth weight infant with the surgical center.
• Long-term: gastroenterology / intestinal rehabilitation referral for short bowel after extensive resection.`,
    pitfalls: `• Continuing feeds or delaying antibiotics while waiting for confirmatory imaging in a clinically typical case.
• Underestimating a falling platelet count and rising lactate — they mark progression before the film changes.
• Delaying the surgical call until free air appears — deterioration on medical therapy is itself an operative trigger.
• Post-operative: unrecognized line sepsis and cholestasis during prolonged TPN — line care and nutrition review are daily business.
• Missing strictures in the recovering infant who fails to progress on feeds.`,
    sources: `Blakely ML, Tyson JE, Lally KP, et al. Initial Laparotomy Versus Peritoneal Drainage in Extremely Low Birthweight Infants With Surgical Necrotizing Enterocolitis or Isolated Intestinal Perforation: A Multicenter Randomized Clinical Trial. Ann Surg. 2021;274(4):e370-e380. DOI: 10.1097/SLA.0000000000005099. PMID: 34506326.
Bell MJ, Ternberg JL, Feigin RD, et al. Neonatal necrotizing enterocolitis: therapeutic decisions based upon clinical staging. Ann Surg. 1978.
Walsh MC, Kliegman RM. Necrotizing enterocolitis: treatment based on staging criteria. Pediatr Clin North Am. 1986.
Moss RL, Dimmitt RA, Barnhart DC, et al. Laparotomy versus peritoneal drainage for necrotizing enterocolitis and perforation. N Engl J Med. 2006;354(21):2225-2234. DOI: 10.1056/NEJMoa054605. PMID: 16723614.`
  }
});
