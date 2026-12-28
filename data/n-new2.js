"use strict";
/* Version 1.37, second group: transplant, hemorrhage, endocarditis, spine, skin, strangulation, poisoning. */
(function () {
  var SCCM = "Comprehensive Critical Care: Pediatric, 3rd ed. SCCM; 2025.", HLH = "Harriet Lane Handbook, 24th ed., 2026.", FZB = "Fuhrman and Zimmerman's Pediatric Critical Care, 6th ed., 2022.";
  Object.assign(LIMITS, {
    dressP: ["Prednisolone, DRESS with organ involvement", "1–2 mg/kg/day PO, or methylprednisolone IV", "60 mg/day", "Delphi consensus 2024 (adults); taper 6–12 weeks"],
    defib: ["Defibrotide", "6.25 mg/kg IV every 6 h, each over 2 h", "At least 21 days", "Product license; PALISI and EBMT guidance"],
    etaner: ["Etanercept, idiopathic pneumonia syndrome", "0.4 mg/kg SC twice weekly, 8 doses", "25 mg", "Yanik 2015"],
    gvhdMp: ["Methylprednisolone, acute GVHD or pneumonia syndrome", "2 mg/kg/day IV in 2 doses", "By the transplant team", "Yanik 2015; transplant practice"],
    txaNeb: ["Tranexamic acid, nebulized or endotracheal", "250–500 mg every 6–12 h, not per kg", "500 mg", "O'Neil 2020, observational"],
    ieVanc: ["Vancomycin, endocarditis", "15 mg/kg IV every 6 h", "2.5 g", "AHA 2015; by level"],
    ieCtx: ["Ceftriaxone, endocarditis", "50 mg/kg IV every 12 h", "2 g", "AHA 2015: 100 mg/kg/day"],
    octSu: ["Octreotide, sulfonylurea", "1–1.25 mcg/kg SC every 6–12 h", "50 mcg", "Harriet Lane 2026"],
    b6inh: ["Pyridoxine, isoniazid seizure, dose unknown", "70 mg/kg IV over 5–10 min", "5 g", "Toxicology consensus dose; gram for gram if the ingested dose is known"]
  });

  addPath("hsct-complications", "hemeonc", "Complications after Stem Cell Transplant", "defib etaner gvhdMp ecu", {
    presentation: `• **Before day 30:**
- Infection, mucositis, engraftment syndrome
- Sinusoidal obstruction syndrome, acute kidney injury
- Idiopathic pneumonia syndrome, diffuse alveolar hemorrhage
• **Day 30–100:** acute graft-versus-host disease (GVHD), transplant-associated thrombotic microangiopathy, CMV and adenovirus disease, *Pneumocystis* pneumonia.
• **After day 100:** chronic GVHD, bronchiolitis obliterans, encapsulated bacteria.
• Record: day after transplant, donor type, conditioning, immunosuppressant and level, last virology.`,
    differentials: `| Syndrome | Recognition |
| **Sinusoidal obstruction** | Two or more: refractory thrombocytopenia, weight gain above 5% or on 3 days despite diuretic, hepatomegaly, ascites, rising bilirubin |
| **Engraftment syndrome** | Fever, rash and pulmonary edema at neutrophil recovery, no infection |
| **Idiopathic pneumonia syndrome** | Diffuse infiltrates and hypoxemia, lavage negative for infection |
| **Alveolar hemorrhage** | Progressively bloodier lavage, falling hemoglobin |
| **Thrombotic microangiopathy** | Schistocytes, raised LDH, hypertension, proteinuria, transfusion dependence |
| **Acute GVHD** | Rash, secretory or bloody diarrhea, cholestasis |`,
    investigations: `CBC with smear, LDH, haptoglobin, bilirubin with fractions, creatinine, coagulation, calcineurin inhibitor level.
Urine protein to creatinine ratio, soluble C5b-9 if available, BP against age.
Liver ultrasound with Doppler: reversed portal flow is a late sign; a normal scan does not exclude obstruction.
Chest CT and early bronchoscopy with lavage before the oxygen requirement prevents it.
Blood cultures, CMV, adenovirus, EBV and HHV-6 PCR, galactomannan, stool pathogens. Biopsy of skin or bowel for GVHD.`,
    treatment: `1. **Treat infection first and in parallel.**
- Febrile neutropenia pathway, meropenem in shock, antifungal and antiviral cover by risk
- Irradiated blood products only
2. **Call the transplant physician at once.** Immunosuppression is changed jointly.
3. **Sinusoidal obstruction syndrome:**
- **Defibrotide 6.25 mg/kg IV every 6 h** over 2 h, at least 21 days. **Not during active major bleeding.**
- Fluid neutral to negative, sodium restriction, diuretic, early CKRT.
- Tense ascites or impaired ventilation: slow paracentesis. Avoid hepatotoxic drugs.
4. **Engraftment syndrome:** methylprednisolone **1–2 mg/kg/day IV** for 3–5 days, diuretic, stop filgrastim.
5. **Idiopathic pneumonia syndrome:**
- Methylprednisolone **2 mg/kg/day IV** plus **etanercept 0.4 mg/kg SC (max 25 mg)** twice weekly, after lavage
- PARDS ventilation
6. **Alveolar hemorrhage:** pulmonary hemorrhage chapter; platelets above 50 × 10⁹/L.
7. **Thrombotic microangiopathy:**
- Stop or change the calcineurin inhibitor
- Strict BP control, treat infection and GVHD
- **Eculizumab** for high-risk disease, with vaccination and antibiotic prophylaxis
8. **Acute GVHD grade II–IV:**
- Methylprednisolone **2 mg/kg/day IV**, calcineurin inhibitor at target, bowel rest if severe, topical corticosteroid
- No response in 3–7 days: ruxolitinib or other second-line drug
9. **Every patient:** pain control for mucositis, nutrition, *Pneumocystis* prophylaxis, no rectal drugs or temperature.`,
    escalation: `• **PICU early:** any oxygen above nasal cannula, weight gain with rising bilirubin, shock, altered consciousness.
• High flow or noninvasive support with a defined time limit; intubate before exhaustion.
• Seizure or confusion: MRI for PRES, drug level, CSF with HHV-6 PCR.
• Two or more organ failures: joint daily review, including goals of care.`,
    pitfalls: `• Attributing refractory thrombocytopenia and weight gain to transfusion.
• Awaiting jaundice: sinusoidal obstruction can be anicteric in children.
• Diuretic alone for engraftment syndrome.
• Delaying lavage until the child cannot tolerate it.
• Non-irradiated blood products.`,
    sources: `Corbacioglu S, Carreras E, Ansari M, et al. Diagnosis and severity criteria for sinusoidal obstruction syndrome/veno-occlusive disease in pediatric patients: a new classification from the European society for blood and marrow transplantation. Bone Marrow Transplant. 2018;53(2):138-145. DOI: 10.1038/bmt.2017.161. PMID: 28759025.
Corbacioglu S, Bajwa R, Antmen AB, et al. Defibrotide for prophylaxis of sinusoidal obstruction syndrome/veno-occlusive disease (SOS/VOD) in pediatric high-risk patients: consensus guidelines from the European Society for Blood and Marrow Transplantation (EBMT). Bone Marrow Transplant. 2026;61(4):417-425. DOI: 10.1038/s41409-025-02793-x. PMID: 41530538.
Schoettler ML, Carreras E, Cho B, et al. Harmonizing Definitions for Diagnostic Criteria and Prognostic Assessment of Transplantation-Associated Thrombotic Microangiopathy. Transplant Cell Ther. 2023;29(3):151-163. DOI: 10.1016/j.jtct.2022.11.015. PMID: 36442770.
Yanik GA, Grupp SA, Pulsipher MA, et al. TNF-receptor inhibitor therapy for the treatment of children with idiopathic pneumonia syndrome (ASCT0521). Biol Blood Marrow Transplant. 2015;21(1):67-73. DOI: 10.1016/j.bbmt.2014.09.019. PMID: 25270958.
${SCCM}
${FZB}
The EBMT Handbook, 7th ed., 2019.`, extra: []
  }, { n: `Sinusoidal obstruction: no time limit in children; most in the first 30 days.
Hepatic venous pressure gradient above 10 mmHg is specific.
Platelets: above 10 × 10⁹/L routinely, above 50 with alveolar hemorrhage, above 30 on defibrotide.`, m: `Weight and abdominal girth twice daily. Fluid balance every 6 h.
Bilirubin, LDH, creatinine and drug level daily. Urine protein weekly.
BP hourly with thrombotic microangiopathy.`, w: `Conditioning injures the endothelium of liver sinusoids, lung and kidney. The clinical syndrome depends on which bed is affected and on alloreactive T cells.`, a: `Hepatic, pulmonary and renal function follow-up.
Revaccination by the transplant program.` });

  addAlgo("hsct-complications", "Deterioration after stem cell transplant", `
* New organ dysfunction after transplant. Record the day, donor, drugs and levels
> Cultures, antibiotics within 1 h, viral PCR. **Call the transplant physician**
? Weight gain, hepatomegaly, ascites or refractory thrombocytopenia? || Yes || **Sinusoidal obstruction:** defibrotide 6.25 mg/kg IV every 6 h ;; Fluid restriction, diuretic, early CKRT || No
? Diffuse infiltrates or hypoxemia? || No || Continue below || Yes
% Lavage early || Infection | Targeted treatment || Bloody returns | Alveolar hemorrhage: PEEP, platelets, correct coagulopathy || Negative | Pneumonia syndrome: methylprednisolone 2 mg/kg/day IV, etanercept 0.4 mg/kg SC (max 25 mg)
? Fever, rash and edema at neutrophil recovery? || Yes || **Engraftment syndrome:** methylprednisolone 1–2 mg/kg/day IV || No
? Schistocytes, raised LDH, hypertension, proteinuria? || Yes || **Thrombotic microangiopathy:** change the calcineurin inhibitor ;; BP control, eculizumab || No
? Rash, diarrhea or cholestasis? || Yes || **Acute GVHD:** biopsy, methylprednisolone 2 mg/kg/day IV || No
! Irradiated blood products only
= Organ function recovering, immunosuppressant at target, daily joint review`);

  addPath("pulmonary-hemorrhage", "respiratory", "Pulmonary Hemorrhage & Massive Hemoptysis", "txaNeb rbc ket roc", {
    presentation: `• Hemoptysis, blood in the tracheal tube, sudden hypoxemia, or falling hemoglobin with new infiltrates.
• **Focal, high volume:** bronchial or aortopulmonary collateral source: congenital heart disease, bronchiectasis, cystic fibrosis, tuberculosis, vascular malformation.
• **Diffuse alveolar:** hypoxemia with bilateral infiltrates, often little visible blood
- Vasculitis, coagulopathy, ECMO, stem cell transplant
- Pulmonary hypertension, idiopathic hemosiderosis
• Young children swallow blood: hematemesis can be the first sign.`,
    differentials: `• **Not from the lung:** epistaxis, oral or tonsillar bleeding, upper GI bleeding
• **Airway:** suction trauma, foreign body, bronchiectasis, tracheo-innominate fistula in a child with a tracheostomy
• **Alveolar:** ANCA vasculitis, anti-GBM disease, lupus, idiopathic hemosiderosis, infection, drugs
• **Vascular:** pulmonary vein stenosis, mitral stenosis, arteriovenous malformation, pulmonary embolism, collaterals after Glenn or Fontan`,
    investigations: `CBC, crossmatch, PT, aPTT, fibrinogen, blood gas, creatinine, **urinalysis** for glomerulonephritis.
Chest radiograph, then **CT angiography** once the airway is safe.
Echo: ventricular function, pulmonary veins, pulmonary pressure.
**Bronchoscopy:** localizes, clears clot and confirms alveolar hemorrhage by progressively bloodier lavage.
ANCA, anti-GBM, ANA, complement, tuberculosis testing.`,
    treatment: `1. **Airway and oxygen first.** Sit up; if the side is known, **bleeding side down**.
2. **Intubate for hypoxemia, exhaustion or large-volume bleeding:**
- Largest cuffed tube possible, two suctions, most experienced operator
- Noninvasive ventilation risks aspiration of blood
3. **Raise PEEP to 8–12 cmH₂O** to tamponade alveolar bleeding. Refractory: HFOV.
4. **Focal bleeding:** advance the tube into the opposite main bronchus, or place a bronchial blocker by bronchoscopy.
5. **Correct coagulation:** stop anticoagulant, platelets above 50 × 10⁹/L, fibrinogen above 1.5 g/L, plasma for a prolonged PT, protamine or vitamin K by drug.
6. **Red blood cells 10–15 mL/kg (max 1 adult unit)** for instability; massive hemorrhage protocol if ongoing.
7. **Tranexamic acid, nebulized or down the tube: 250 mg every 6–8 h; 500 mg in an adolescent.**
8. **Local control by the bronchoscopist:** cold saline, topical epinephrine 10 mcg/mL, clot removal, balloon.
9. **Definitive treatment:**
>> Cause | Treatment
> **Bronchial or collateral artery** | Embolization
> **Vasculitis or anti-GBM** | Methylprednisolone 10–30 mg/kg IV (max 1 g) daily for 3 days ;; Plasma exchange, rituximab or cyclophosphamide
> **Infection** | Antimicrobial, tuberculosis isolation
> **Pulmonary venous hypertension** | Diuretic, treat the obstruction
> **Localized and uncontrolled** | Surgical resection
10. **Suction only as required,** to a measured depth.`,
    escalation: `• **PICU:** any hemoptysis with hypoxemia, more than about 8 mL/kg in 24 h, or falling hemoglobin.
• Pulmonology, ENT, interventional radiology and cardiothoracic surgery at the first large bleed.
• Tracheostomy with bright red blood: tracheo-innominate fistula, operating room.
• Refractory hypoxemia: ECMO with low or no anticoagulation.`,
    pitfalls: `• Small tube that cannot be suctioned or admit a bronchoscope.
• Reducing PEEP because blood is present.
• Repeated deep suctioning.
• Calling new bilateral infiltrates pneumonia when hemoglobin has fallen.
• Missing glomerulonephritis: always test the urine.`,
    sources: `O'Neil ER, Schmees LR, Resendiz K, et al. Inhaled Tranexamic Acid As a Novel Treatment for Pulmonary Hemorrhage in Critically Ill Pediatric Patients: An Observational Study. Crit Care Explor. 2020;2(1):e0075. DOI: 10.1097/CCE.0000000000000075. PMID: 32166295.
${SCCM}
${FZB}
PEEP range and the volume that defines massive hemoptysis are usual practice.`, extra: []
  }, { n: `Massive: above about 8 mL/kg in 24 h, or any volume that impairs gas exchange.
Platelet target 50 × 10⁹/L; fibrinogen 1.5 g/L.`, m: `Hourly: volume and color of secretions, SpO₂, peak pressure (clot obstruction).
CBC every 6 h until stable. Repeat radiograph daily.`, w: `Bronchial arteries carry systemic pressure, so focal bleeding is brisk. Alveolar bleeding comes from low-pressure capillaries, which PEEP can tamponade.`, a: `Repeat bronchoscopy for retained clot.
Iron studies, long-term immunosuppression plan, cardiology review.` });

  addAlgo("pulmonary-hemorrhage", "Blood from the airway", `
* Hemoptysis, bloody tracheal secretions, or new infiltrates with falling hemoglobin
> Oxygen, sit up, **bleeding side down**. Crossmatch, CBC, coagulation, urinalysis
? Hypoxemia, exhaustion or large volume? || Yes || **Intubate**, largest cuffed tube, two suctions ;; PEEP 8–12 cmH₂O || No
? Tracheostomy with bright red blood? || Yes || Tracheo-innominate fistula: inflate the cuff, operating room || No
> Stop anticoagulant. Platelets above 50 × 10⁹/L, fibrinogen above 1.5 g/L
> **Tranexamic acid nebulized 250 mg every 6–8 h**, 500 mg in an adolescent
% Pattern || Focal | Main bronchus isolation, bronchoscopy, **embolization** || Diffuse | PEEP, echo, vasculitis and infection tests
? Vasculitis or glomerulonephritis likely? || Yes || Methylprednisolone 10–30 mg/kg IV (max 1 g) daily ;; Plasma exchange || No
? Refractory hypoxemia? || Yes || HFOV, ECMO with low or no anticoagulation || No
= No fresh blood for 24 h, stable hemoglobin, cause treated`);

  addPath("endocarditis", "cardiovascular", "Infective Endocarditis", "ieVanc ieCtx mero", {
    presentation: `• Persistent or unexplained fever in a child with congenital heart disease, prosthetic material, or a central line.
• New or changed murmur, heart failure, splenomegaly, petechiae, hematuria.
• **Embolic events:** stroke, cold limb, renal or splenic infarction, septic pulmonary emboli with right-sided disease.
• Acute course with shock: *Staphylococcus aureus*. Subacute course: viridans streptococci.`,
    differentials: `• Catheter-related bloodstream infection without valve involvement
• Acute rheumatic fever, Kawasaki disease, MIS-C, lupus
• Myocarditis, postpericardiotomy syndrome
• Sterile thrombus on a line or shunt
• Culture-negative disease: previous antibiotic, HACEK, *Bartonella*, *Brucella*, *Coxiella*, fungi`,
    investigations: `**Three blood cultures from separate sites before antibiotics,** largest safe volume. Ill child: within 1 h, then treat.
Transthoracic echo; **transesophageal** if negative with high suspicion, prosthetic valve, or suspected abscess.
ECG daily: a prolonging PR interval suggests an aortic root abscess.
CBC, CRP, creatinine, urinalysis, rheumatoid factor, complement.
CT or MRI of the brain with any neurologic sign. Cardiac CT or PET-CT for prosthetic material.
*Brucella* serology in endemic regions.`,
    treatment: `1. **Stable child: three cultures first,** treatment can wait up to 48 h. **Shock, heart failure or embolism: culture and treat at once.**
2. **Empiric antibiotics, with infectious diseases:**
>> Setting | Regimen
> **Native valve, community** | **Vancomycin 15 mg/kg IV every 6 h (max 2.5 g per dose, then by level)** ;; plus **ceftriaxone 50 mg/kg IV every 12 h (max 2 g)**
> **Hospital-acquired or central line** | Vancomycin as above ;; plus **cefepime 50 mg/kg IV every 8 h (max 2 g)**
> **Prosthetic valve or material** | Vancomycin plus cefepime ;; Gentamicin and rifampin added by the specialist
> **Fungal suspected** | Liposomal amphotericin B or high-dose echinocandin
3. **Narrow by organism.** Duration counts from the first negative culture: **native valve 4–6 weeks, prosthetic 6 weeks or more.**
4. **Repeat blood cultures every 24–48 h** until negative.
5. **Remove the infected line or device.**
6. **Heart failure:** diuretic, afterload reduction, early surgery. **No aortic balloon pump with aortic regurgitation.**
7. **Do not start anticoagulation for the vegetation.** Already anticoagulated with stroke: hold and discuss.
8. **Surgery, early, for:**
- Heart failure from valve destruction
- Abscess, fistula, new heart block, or persistent positive cultures beyond 5–7 days
- Large mobile vegetation (above 10 mm) with an embolic event
- Fungal or resistant organism, prosthetic dehiscence`,
    escalation: `• Cardiology, cardiac surgery and infectious diseases on day 1.
• **PICU:** heart failure, shock, stroke, new conduction block.
• Stroke: imaging first; hemorrhage delays bypass surgery, small ischemic stroke does not.
• New PR prolongation: same-day transesophageal echo.`,
    pitfalls: `• One dose of antibiotic before cultures.
• Excluding endocarditis on a negative transthoracic echo.
• Treating *S. aureus* bacteremia with a cardiac lesion as a simple line infection.
• Counting the duration from the first dose.
• Thrombolysis for an embolic stroke in endocarditis.`,
    sources: `Baltimore RS, Gewitz M, Baddour LM, et al. Infective Endocarditis in Childhood: 2015 Update: A Scientific Statement From the American Heart Association. Circulation. 2015;132(15):1487-1515. DOI: 10.1161/CIR.0000000000000298. PMID: 26373317.
Delgado V, Ajmone Marsan N, de Waha S, et al. 2023 ESC Guidelines for the management of endocarditis. Eur Heart J. 2023;44(39):3948-4042. DOI: 10.1093/eurheartj/ehad193. PMID: 37622656.
Fowler VG, Durack DT, Selton-Suty C, et al. The 2023 Duke-International Society for Cardiovascular Infectious Diseases Criteria for Infective Endocarditis: Updating the Modified Duke Criteria. Clin Infect Dis. 2023;77(4):518-526. DOI: 10.1093/cid/ciad271. PMID: 37138445.
${SCCM}
Empiric combinations are chosen locally with infectious diseases.`, extra: [["duke", "Duke criteria", "**Definite:** 2 major, or 1 major with 3 minor, or 5 minor. **Possible:** 1 major with 1 minor, or 3 minor.\n---\n>> Major | Finding\n> **Microbiology** | Typical organism in 2 or more cultures, or persistently positive cultures\n> **Imaging** | Vegetation, abscess, dehiscence or new regurgitation on echo or cardiac CT; abnormal PET-CT\n> **Surgical** | Direct evidence at operation\n---\n>> Minor | Finding\n> **Predisposition** | Congenital heart disease, prosthetic material, previous endocarditis\n> **Fever** | 38 °C or above\n> **Vascular** | Embolus, septic pulmonary infarct, mycotic aneurysm, Janeway lesion\n> **Immunologic** | Glomerulonephritis, Osler node, Roth spot, rheumatoid factor\n> **Microbiology** | Positive culture not meeting the major criterion"], ["ieproph", "Prophylaxis before dental procedures", "**High-risk patients only:**\n- Prosthetic valve or material, previous endocarditis\n- Unrepaired cyanotic defect, or first 6 months after repair with a device\n- Residual defect beside a patch\n- Transplant with valvulopathy\n• Amoxicillin **50 mg/kg PO (max 2 g)** once, 30–60 min before.\n• Unable to take orally: ampicillin **50 mg/kg IV (max 2 g)**.\n• Penicillin allergy: azithromycin **15 mg/kg PO (max 500 mg)**."]]
  }, { n: `Three cultures before antibiotics. Duration from the first negative culture.
Native 4–6 weeks, prosthetic at least 6 weeks.
Vegetation above 10 mm with embolism: surgery.`, m: `Daily ECG and examination for emboli. Cultures every 24–48 h until negative.
Echo weekly, and with any change. Vancomycin and gentamicin levels, creatinine.`, w: `Turbulent flow or a catheter injures the endothelium
Platelets and fibrin form a nidus that bacteria colonize
The vegetation protects organisms from host defense, which is why treatment is prolonged and bactericidal`, a: `Echo at the end of treatment.
Dental review and prophylaxis card. Return with any fever: cultures before antibiotics.` });

  addAlgo("endocarditis", "Suspected infective endocarditis", `
* Unexplained fever with heart disease, prosthetic material or central line
> **Three blood cultures, separate sites.** ECG, echo, urinalysis
? Shock, heart failure, embolism or new block? || Yes || **Antibiotics now**, PICU, cardiac surgery || No
% Empiric || Community | Vancomycin 15 mg/kg IV every 6 h (max 2.5 g) plus ceftriaxone 50 mg/kg IV every 12 h (max 2 g) || Hospital, line or prosthetic | Vancomycin plus cefepime 50 mg/kg IV every 8 h (max 2 g)
? Echo negative, suspicion high? || Yes || Transesophageal echo, repeat in 3–7 days || No
? Infected line or device? || Yes || Remove it || No
> Repeat cultures every 24–48 h. Targeted treatment with infectious diseases
? Heart failure, abscess, new block, cultures positive beyond 5–7 days, or large vegetation with embolism? || Yes || **Early surgery** || No
? Neurologic sign? || Yes || Imaging before anticoagulation or surgery ;; No thrombolysis || No
= Cultures negative, 4–6 weeks from the first negative culture, dental prophylaxis plan`);

  addPath("spinal-cord-injury", "trauma", "Acute Spinal Cord Injury", "norInf atro bolus10", {
    presentation: `• Trauma with weakness, sensory level, priapism, urinary retention, or loss of sphincter tone.
• In an unconscious child: flaccid areflexia, diaphragmatic breathing, no response below a level
• **Neurogenic shock:** hypotension with bradycardia and warm extremities, lesion above T6.
• **Spinal shock:** temporary flaccidity and areflexia below the lesion.
• **Injury without radiographic abnormality (SCIWORA)** is typical of young children; symptoms can be delayed for up to 4 days.`,
    differentials: `• Hemorrhagic shock: **exclude first,** even with bradycardia
• Epidural hematoma, vertebral artery dissection
• Cord compression by tumor or abscess (see that chapter)
• Transverse myelitis, Guillain-Barré syndrome, spinal cord infarction
• Brachial plexus injury, pelvic fracture, functional weakness`,
    investigations: `Motor and sensory level by the international standards (ASIA), rectal tone and perianal sensation, documented with the time and repeated.
Plain radiographs of the whole spine; CT for fracture or an unconscious child.
**MRI as early as possible** for any deficit, whatever the CT shows.
FVC and cough for any lesion above T8. Bladder scan, ECG.
CT angiography for a cervical fracture through the foramen transversarium.`,
    treatment: `1. **Immobilize:** rigid collar, blocks, log roll. Under 8 years elevate the trunk 2–3 cm: the large occiput flexes the neck. Remove the hard board within 2 h.
2. **Airway:**
- Lesion at **C5 or above: early elective intubation**, manual in-line stabilization, video laryngoscopy
- Vagal bradycardia during suction: atropine **0.02 mg/kg IV (max 0.5 mg)** ready
- No succinylcholine from 24–48 h after injury.
3. **Exclude hemorrhage,** then treat neurogenic shock: crystalloid **10 mL/kg IV (max 500 mL)**, then **norepinephrine 0.05–0.3 mcg/kg/min**.
4. **MAP target for 5–7 days:** 85–90 mmHg in an adolescent; in a younger child, high-normal for age.
5. **SpO₂ above 94%, normocapnia, normothermia.**
6. **Early decompression, within 24 h,** when compression persists or the spine is unstable.
7. **High-dose methylprednisolone is not recommended.**
8. **Prevent secondary injury from hour 1:**
>> System | Action
> **Lungs** | Assisted cough, secretion clearance every 4 h, abdominal binder
> **Bladder** | Catheter, then intermittent catheterization
> **Bowel** | Gastric tube, stool softener, daily program
> **Skin** | Turn every 2 h, pressure-relieving mattress
> **Thrombosis** | Compression devices; enoxaparin from 48–72 h if no bleeding, in adolescents
> **Temperature** | Poikilothermia: monitor core temperature
9. **Analgesia** including gabapentin for neuropathic pain.`,
    escalation: `• Spine surgery and trauma team immediately; transfer to a center with pediatric spine surgery.
• **PICU:** cervical or high thoracic lesion, neurogenic shock, FVC below 20 mL/kg.
• Ascending level or loss of one motor grade: immediate MRI and surgical review.
• Concern for abuse in an infant: safeguarding.`,
    pitfalls: `• Assuming that hypotension is neurogenic before hemorrhage is excluded.
• Clearing the spine on normal CT in a child with symptoms.
• Repeated large boluses in neurogenic shock: pulmonary edema.
• Succinylcholine after the first day.
• Late recognition of autonomic dysreflexia.`,
    sources: `Fehlings MG, Tetreault LA, Hachem L, et al. An Update of a Clinical Practice Guideline for the Management of Patients With Acute Spinal Cord Injury: Recommendations on the Role and Timing of Decompressive Surgery. Global Spine J. 2024;14(3_suppl):174S-186S. DOI: 10.1177/21925682231181883. PMID: 38526922.
Thomas AX, Riviello JJ, Davila-Williams D, et al. Pharmacologic and Acute Management of Spinal Cord Injury in Adults and Children. Curr Treat Options Neurol. 2022;24(7):285-304. DOI: 10.1007/s11940-022-00720-9. PMID: 35702419.
Edmiston T, Dean J, Wu S, et al. Pediatric Spinal Cord Injury: Overview of Clinical and Rehabilitative Management. Phys Med Rehabil Clin N Am. 2025;36(3):499-512. DOI: 10.1016/j.pmr.2025.03.014. PMID: 40581436.
${SCCM}`, extra: [["dysreflexia", "Autonomic dysreflexia", "**Lesion at T6 or above, after spinal shock has resolved.** Sudden severe hypertension, headache, bradycardia, flushing and sweating above the level.\n1. **Sit upright,** loosen clothing.\n2. **Find the stimulus:** blocked catheter or full bladder first, then stool, then skin or a procedure. Use lidocaine gel before rectal examination.\n3. BP still high: nicardipine infusion **0.5–1 mcg/kg/min**.\n4. Watch for hypotension once the stimulus is removed.\n• Teach the family: this is an emergency at home."]]
  }, { n: `Phrenic nerve: C3–C5. Sympathetic cardiac outflow: T1–T4.
MAP 85–90 mmHg in adolescents for 5–7 days.
Decompression within 24 h.`, m: `Motor and sensory level hourly for 24 h, then every 4 h.
FVC every 4–6 h: can fall for 5 days as the lesion ascends. Continuous arterial pressure and ECG.`, w: `Primary mechanical injury is followed by ischemia, edema and inflammation over days. Loss of sympathetic tone leaves vagal activity unopposed.`, a: `Rehabilitation center from the first week.
Spasticity, scoliosis and osteoporosis surveillance. Psychological support.` });

  addAlgo("spinal-cord-injury", "Trauma with a neurologic level", `
* Weakness, sensory level, areflexia or neurogenic signs after trauma
> Collar, blocks, log roll. Young child: elevate the trunk
? Lesion at C5 or above, weak cough or FVC below 20 mL/kg? || Yes || **Elective intubation**, in-line stabilization ;; Atropine ready for vagal bradycardia || No
? Hypotension? || No || Continue below || Yes
> **Exclude hemorrhage first,** whatever the heart rate
> Neurogenic: crystalloid 10 mL/kg IV (max 500 mL), then norepinephrine 0.05–0.3 mcg/kg/min
> MAP 85–90 mmHg in an adolescent, high-normal for age in a child, 5–7 days
> Document motor and sensory level with the time. **CT, then MRI for any deficit**
? Compression or unstable spine? || Yes || **Surgery within 24 h** || No
! No high-dose methylprednisolone. No succinylcholine from 24–48 h
> Lung, bladder, bowel, skin and thrombosis bundle from hour 1
? Level ascending? || Yes || Repeat MRI, surgical review, airway || No
= Stable level, rehabilitation referral. Teach autonomic dysreflexia for lesions at T6 or above`);

  addPath("sjs-ten-dress", "infectious", "Severe Drug Reactions: SJS, TEN & DRESS", "dressP morph", {
    presentation: `• **SJS and TEN:** fever and malaise, then painful dusky macules, blisters, positive Nikolsky sign, and erosions of **two or more mucosae**, 4–28 days after a new drug.
• **DRESS:** rash with facial edema, fever, lymphadenopathy, eosinophilia and organ involvement (liver, kidney, lung, heart), **2–8 weeks** after the drug.
• Common causes: anticonvulsants, sulfonamides, allopurinol, NSAIDs, antibiotics. *Mycoplasma* causes a mucosal-predominant form in children.`,
    differentials: `| Feature | SJS and TEN | DRESS | Staphylococcal scalded skin |
| Mucosae | Severe erosions | Mild | Spared |
| Skin | Dusky macules, full-thickness detachment | Edematous, exfoliative | Superficial peeling, tender |
| Organs | Eye, lung, gut | Liver, kidney, heart | None |
| Eosinophilia | No | Yes | No |
• **Also:** toxic shock syndrome, erythema multiforme, acute GVHD, Kawasaki disease, MIS-C, burns.`,
    investigations: `**Drug timeline for the previous 8 weeks,** including over-the-counter drugs.
CBC with eosinophils, liver and kidney function, electrolytes, glucose, blood gas, CK, urinalysis.
*Mycoplasma* PCR and serology, HSV PCR, blood and skin cultures.
Skin biopsy when the diagnosis is uncertain.
DRESS: troponin, ECG, echo, HHV-6, EBV and CMV PCR; repeat troponin with any new symptom.
Body surface area **detached or detachable,** not erythema.`,
    treatment: `1. **Stop the suspected drug now** and every non-essential drug started within 8 weeks.
2. **Extent decides the place of care:**
>> Detached skin | Diagnosis and place
> Below 10% | SJS: PICU or intermediate care
> 10–30% | Overlap: PICU, burns center discussion
> Above 30% | TEN: **burns center**
3. **SJS and TEN, supportive care is the treatment:**
- Warm room 28–32 °C, minimal handling, nonadherent dressings, leave detached skin in place.
- Fluid about **2 mL/kg × %detached over 24 h** plus maintenance: less than for a burn. Titrate to urine output 0.5–1 mL/kg/h.
- Early nasogastric feeding, analgesia, mouth care.
- **Ophthalmology within 24 h,** then daily; preservative-free lubricant every 2 h. Urogenital care to prevent adhesions.
- Airway involvement: early intubation.
- **No prophylactic antibiotics.** Culture and treat clinical infection.
4. **SJS and TEN, systemic drug:**
- Specialist decision within the first days
- Options are cyclosporine 3 mg/kg/day, etanercept once, or a short corticosteroid course
5. **DRESS:**
- Organ involvement: methylprednisolone or prednisolone **1–2 mg/kg/day (max 60 mg)**, **tapered over 6–12 weeks**
- Skin only: potent topical corticosteroid
- Life-threatening myocarditis or liver failure: pulse methylprednisolone, cyclosporine, transplant center.
6. ***Mycoplasma* confirmed:** azithromycin.
7. **Choose replacement anticonvulsants with care:** phenytoin, carbamazepine, phenobarbital and lamotrigine cross-react. Levetiracetam is preferred.`,
    escalation: `• **PICU and dermatology the same day** for any mucosal erosion with skin pain.
• Burns center: detachment above 10%, or airway involvement.
• Respiratory distress: bronchial epithelial sloughing, bronchoscopy.
• DRESS with rising INR, hypotension or raised troponin: PICU, hepatology or cardiology.`,
    pitfalls: `• Continuing the drug because the rash is "viral".
• Burn formula at full volume: overload.
• Late ophthalmology: permanent visual loss.
• Stopping corticosteroid early in DRESS: relapse.
• Sulfadiazine dressings when a sulfonamide is suspected.`,
    sources: `McPherson T, Exton LS, Biswas S, et al. British Association of Dermatologists' guidelines for the management of Stevens-Johnson syndrome/toxic epidermal necrolysis in children and young people, 2018. Br J Dermatol. 2019;181(1):37-54. DOI: 10.1111/bjd.17841. PMID: 30829411.
Brüggen MC, Walsh S, Ameri MM, et al. Management of Adult Patients With Drug Reaction With Eosinophilia and Systemic Symptoms: A Delphi-Based International Consensus. JAMA Dermatol. 2024;160(1):37-44. DOI: 10.1001/jamadermatol.2023.4450. PMID: 37966824. (Adults; applied to children by specialists.)
${HLH}
Doses of systemic immunomodulators are specialist practice.`, extra: []
  }, { n: `Onset after the drug: SJS and TEN 4–28 days, DRESS 2–8 weeks.
Detached surface: below 10% SJS, 10–30% overlap, above 30% TEN.
DRESS taper: at least 6–12 weeks.`, m: `Detached area, fluid balance and pain every 4–6 h at first. Core temperature.
Electrolytes and glucose every 12 h. Surveillance skin cultures.
DRESS: liver, kidney, eosinophils twice weekly; thyroid function at 3 months.`, w: `SJS and TEN:
- Cytotoxic T cells kill keratinocytes, giving full-thickness epidermal loss
- DRESS: delayed T-cell reaction with eosinophils and herpesvirus reactivation`, a: `Permanent allergy record, bracelet and family advice, HLA testing where available.
Ophthalmology, gynecology or urology, and psychological follow-up.` }, { also: ["toxicology"] });

  addAlgo("sjs-ten-dress", "Severe rash after a new drug", `
* Painful rash with mucosal erosions, or rash with facial edema and organ involvement
> **Stop the suspected drug.** Drug timeline for 8 weeks
% Pattern || Blisters, two or more mucosae | **SJS or TEN** || Facial edema, eosinophilia, raised ALT, 2–8 weeks | **DRESS** || Mucosae spared, superficial peeling | Staphylococcal scalded skin: anti-staphylococcal antibiotic
? Stridor, respiratory distress or extensive oral sloughing? || Yes || Early intubation || No
? Detached skin above 10%? || Yes || PICU and **burns center** || No
> SJS and TEN: warm room, nonadherent dressings, fluid 2 mL/kg × %detached plus maintenance
> **Ophthalmology within 24 h**, urogenital care, analgesia, enteral feeds
? DRESS with organ involvement? || Yes || Prednisolone 1–2 mg/kg/day (max 60 mg), taper 6–12 weeks ;; Troponin, echo || No
! No prophylactic antibiotics. Avoid aromatic anticonvulsants
? Sepsis, myocarditis or liver failure? || Yes || Treat the complication, specialist center || No
= No new lesions for 48 h, epithelium healing, permanent allergy record`);

  addPath("strangulation", "trauma", "Hanging & Strangulation", "hts mann dexC", {
    presentation: `• Ligature mark, facial or conjunctival petechiae, hoarseness, stridor, dysphagia, subcutaneous emphysema, or altered consciousness.
• **Injury is mainly hypoxic-ischemic** from airway and venous obstruction. Cervical fracture is rare without a fall from height.
• Airway edema and pulmonary edema can appear over several hours.
• Mechanism by age: cords and furniture in infants and toddlers; self-harm or a choking challenge in older children.`,
    differentials: `• Cause of coma to exclude: poisoning, head injury, hypoglycemia, seizure
• Laryngeal fracture or cricotracheal separation
• Carotid or vertebral dissection
• Negative-pressure pulmonary edema, aspiration
• Inflicted injury: safeguarding in every case`,
    investigations: `Glucose, blood gas with lactate, ECG, troponin, **paracetamol and salicylate levels** and toxicology in self-harm.
**CT head** for GCS below 15; MRI at 3–5 days for prognosis.
**Neck CT with angiography, selective:** focal deficit, expanding hematoma, bruit, dysphonia, subcutaneous emphysema, GCS 8 or less, or cervical fracture.
Flexible laryngoscopy for voice change, stridor or odynophagia.
EEG with coma.`,
    treatment: `1. **Remove the ligature, support the body, cut away from the knot** and preserve it. Cervical collar until assessed.
2. **Arrest:** ventilate first; the arrest is hypoxic.
3. **Airway:**
- Intubate early for GCS 8 or less, stridor, voice change with swelling, or hypoxemia
- Smaller tube, video laryngoscopy, ENT present if laryngeal injury is possible
4. **Airway edema without intubation:** head elevation, nebulized epinephrine **0.5 mL/kg of 1 mg/mL (max 5 mL)**, dexamethasone **0.6 mg/kg IV (max 16 mg)**.
5. **Pulmonary edema:** CPAP or PEEP 8–10 cmH₂O, avoid excess fluid.
6. **Neuroprotective care:** head 30°, SpO₂ 94–98%, PaCO₂ 35–40 mmHg, MAP normal for age, **prevent fever**, normal glucose and Na⁺.
- Herniation signs: 3% saline **2–5 mL/kg IV (max 250 mL)** or mannitol **0.25–1 g/kg IV (max 100 g)**.
- EEG; treat seizures.
7. **Dissection confirmed:** antithrombotic treatment with neurology and vascular surgery.
8. **Observe every patient at least 12 h,** even if asymptomatic.
9. **Self-harm:** one-to-one observation, safe room, psychiatry before discharge. **Any age:** safeguarding referral.`,
    escalation: `• **PICU:** any loss of consciousness, airway symptom, oxygen requirement or abnormal imaging.
• ENT and anesthesia immediately for stridor, hoarseness or emphysema.
• Coma after arrest: post-ROSC pathway; no neurologic prognosis before 72 h.
• Refractory pulmonary edema: PARDS pathway.`,
    pitfalls: `• Discharging early because the first examination is normal.
• CT angiography for every child: arterial injury is rare without signs.
• Missing co-ingestion.
• Blind or repeated intubation attempts in laryngeal injury.
• Leaving an adolescent unobserved.`,
    sources: `Kline-Fath BM, Seman JM, Zhang B, et al. Pediatric hanging and strangulation: is vascular injury a true risk? Pediatr Radiol. 2021;51(10):1889-1894. DOI: 10.1007/s00247-021-05056-1. PMID: 33783577.
Golubkova AA, Liebe HL, Leiva TD, et al. Blunt Cerebrovascular Injury in Pediatric Hanging Victims. Am Surg. 2023;89(12):5897-5903. DOI: 10.1177/00031348231180929. PMID: 37253687.
${SCCM}`, extra: []
  }, { n: `Observe at least 12 h.
CT head for GCS below 15. Neck angiography only with signs.
Corticosteroid for airway edema: up to 24 h.`, m: `Hourly: voice, stridor, SpO₂, GCS and pupils for 12–24 h.
Core temperature continuously in coma.`, w: `Low ligature pressure occludes the jugular veins, then the carotid arteries and airway.
Cerebral venous congestion and hypoxemia cause edema
Inspiration against a closed airway produces pulmonary edema`, a: `Mental health plan, means restriction, family support.
Neurodevelopmental follow-up after hypoxic injury.` });

  addAlgo("strangulation", "Hanging or strangulation", `
* Found hanging or strangled. Remove the ligature, collar
? Pulse and breathing? || No || **Ventilate first**, CPR || Yes
? GCS 8 or less, stridor, hypoxemia or neck emphysema? || Yes || **Early intubation**, smaller tube, ENT ;; PEEP for pulmonary edema || No
? Hoarseness, dysphagia or swelling? || Yes || Laryngoscopy ;; Dexamethasone 0.6 mg/kg IV (max 16 mg) || No
> Glucose, blood gas, ECG. **Paracetamol and salicylate levels** in self-harm
? GCS below 15? || Yes || CT head, EEG, neuroprotective care || No
? Focal deficit, bruit, hematoma, GCS 8 or less or cervical fracture? || Yes || CT angiography of the neck || No
? Herniation signs? || Yes || 3% saline 2–5 mL/kg IV (max 250 mL) or mannitol 0.25–1 g/kg IV (max 100 g) || No
> Asymptomatic: **observe at least 12 h**
! One-to-one observation in self-harm. Safeguarding referral at any age
= Normal voice, SpO₂ and neurology, psychiatry and safety plan completed`);

  addPath("other-poisonings", "toxicology", "Hydrocarbon, Sulfonylurea, Metformin & Isoniazid", "octSu d10 b6inh lora esmo", {
    presentation: `• **Hydrocarbon** (kerosene, lamp oil, gasoline): cough, choking, tachypnea and fever within 6 h; somnolence. Inhalant use: sudden arrhythmia.
• **Sulfonylurea:**
- Sweating, pallor, seizure or coma from hypoglycemia, onset up to 18–24 h with extended-release products
- **One tablet is dangerous in a toddler**
• **Metformin:** vomiting, then severe lactic acidosis, hypotension and hypothermia, usually after a large overdose or with kidney injury.
• **Isoniazid:** refractory seizures, coma and severe metabolic acidosis within 2 h.`,
    differentials: `| Sign | Consider first |
| Refractory seizure, anion gap acidosis | Isoniazid; also salicylate, TCA |
| Hypoglycemia in a well child | Sulfonylurea, insulin, ethanol, beta-blocker |
| Lactate above 15 mmol/L | Metformin, cyanide, sepsis, bowel ischemia |
| Odor of gasoline, infiltrates | Hydrocarbon aspiration |
• Hypoglycemia with raised insulin and C-peptide: sulfonylurea. Raised insulin with low C-peptide: exogenous insulin, safeguarding.`,
    investigations: `Glucose hourly, blood gas with lactate, K⁺, creatinine, ECG, paracetamol and salicylate levels.
Sulfonylurea: insulin, C-peptide and sulfonylurea screen **during** hypoglycemia, before dextrose if no delay.
Hydrocarbon: chest radiograph at 4–6 h, earlier with symptoms. Early radiographs can be normal.
Isoniazid: ingested amount in grams, CK, liver function.`,
    treatment: `1. **Hydrocarbon:**
- **No emesis, lavage or charcoal:** aspiration is the hazard. Remove clothing, wash the skin.
- Oxygen, bronchodilator for wheeze, CPAP or PARDS ventilation, early ECMO for refractory hypoxemia.
- **No prophylactic antibiotic or corticosteroid.**
- Ventricular arrhythmia after halogenated or inhaled hydrocarbon: **avoid epinephrine,** use esmolol **500 mcg/kg IV**, then 50–100 mcg/kg/min.
- Asymptomatic with a normal radiograph at 6 h: discharge.
2. **Sulfonylurea:**
- Hypoglycemia: **10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL)**, then oral carbohydrate or infusion.
- **Then octreotide 1–1.25 mcg/kg SC (max 50 mcg)** every 6–12 h after the first hypoglycemia. Dextrose alone stimulates more insulin.
- **Observe 24 h** after any tablet, with overnight glucose; 12 h after octreotide stops.
3. **Metformin:**
- Resuscitate, vasoactive drug, sodium bicarbonate for pH below 7.1 as a bridge.
- **Hemodialysis:** lactate above **20 mmol/L**, pH **7.0 or less**, or failure of standard treatment. Consider at lactate 15–20 or pH 7.0–7.1, sooner with shock, kidney or liver failure or low consciousness.
4. **Isoniazid:**
- **Pyridoxine IV, gram for gram** with the ingested dose. Unknown amount: **70 mg/kg IV (max 5 g)**, repeat for persistent seizures.
- Lorazepam **0.1 mg/kg IV (max 4 mg)** at the same time. Phenytoin is ineffective.`,
    escalation: `• **PICU:** respiratory distress after hydrocarbon, recurrent hypoglycemia, lactate above 10 mmol/L, any isoniazid seizure.
• Poison center for every case. Saudi Arabia: Ministry of Health line 937.
• Pyridoxine stock insufficient: give what is available, enteral tablets by tube, dialysis.
• Deliberate ingestion: psychiatry and safeguarding.`,
    pitfalls: `• Gastric emptying after kerosene.
• Discharging a toddler 6 h after a possible sulfonylurea tablet.
• Prophylactic dextrose in a normoglycemic child: masks hypoglycemia.
• Epinephrine in hydrocarbon-sensitized myocardium.
• Escalating anticonvulsants without pyridoxine.`,
    sources: `Tormoehlen LM, Tekulve KJ, Nañagas KA. Hydrocarbon toxicity: A review. Clin Toxicol (Phila). 2014;52(5):479-489. DOI: 10.3109/15563650.2014.923904. PMID: 24911841.
Calello DP, Liu KD, Wiegand TJ, et al. Extracorporeal Treatment for Metformin Poisoning: Systematic Review and Recommendations From the Extracorporeal Treatments in Poisoning Workgroup. Crit Care Med. 2015;43(8):1716-1730. DOI: 10.1097/CCM.0000000000001002. PMID: 25860205.
Temple C, Hoang R, Kusin S. Home management of pediatric sulfonylurea ingestions. Clin Toxicol (Phila). 2022;60(11):1235-1239. DOI: 10.1080/15563650.2022.2125875. PMID: 36282178.
Lai J, Thompson R. Isoniazid Overdose: A Pediatric Simulation Case. MedEdPORTAL. 2017;13:10573. DOI: 10.15766/mep_2374-8265.10573. PMID: 30800775.
${HLH} (Octreotide for sulfonylurea; toxidrome table.)
${SCCM}`, extra: []
  }, { n: `Hydrocarbon: observe 6 h. Sulfonylurea: 24 h.
Octreotide 1–1.25 mcg/kg SC, max 50 mcg.
Metformin dialysis: lactate above 20 mmol/L or pH 7.0 or less.`, m: `Sulfonylurea: glucose hourly for 6 h, then every 2 h, including overnight.
Hydrocarbon: SpO₂ and respiratory rate every 30 min for 6 h.
Metformin: lactate and blood gas every 2 h; rebound after dialysis.`, w: `Low-viscosity hydrocarbons spread through the airways and destroy surfactant
Sulfonylureas close beta-cell potassium channels and release insulin; octreotide blocks this
Metformin inhibits mitochondrial lactate clearance
Isoniazid depletes pyridoxal phosphate and therefore GABA`, a: `Safe storage advice: original containers, locked.
Lung function follow-up after severe hydrocarbon pneumonitis.` });

  addAlgo("other-poisonings", "Which antidote or support?", `
* Suspected hydrocarbon, sulfonylurea, metformin or isoniazid exposure
> Airway, glucose, blood gas with lactate, ECG. Poison center
? Refractory seizure? || Yes || **Isoniazid: pyridoxine 70 mg/kg IV (max 5 g)**, or gram for gram ;; Lorazepam 0.1 mg/kg IV (max 4 mg) || No
? Hypoglycemia? || Yes || 10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL) ;; **Octreotide 1–1.25 mcg/kg SC (max 50 mcg)**, repeat every 6–12 h || No
? Possible sulfonylurea, glucose normal? || Yes || Feed freely, glucose hourly, **observe 24 h** ;; No prophylactic dextrose || No
? Cough, tachypnea or odor of gasoline? || Yes || **Hydrocarbon:** no emesis, lavage or charcoal ;; Oxygen, CPAP, radiograph at 4–6 h || No
? Arrhythmia after inhalant use? || Yes || Avoid epinephrine, esmolol || No
? Severe lactic acidosis, metformin possible? || Yes || Lactate above 20 mmol/L or pH 7.0 or less: **hemodialysis** || No
= Hydrocarbon: well at 6 h. Sulfonylurea: 24 h without hypoglycemia. Safeguarding completed`);
})();
