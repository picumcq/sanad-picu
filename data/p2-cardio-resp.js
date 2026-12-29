/* Phase 2 content: Cardiology & Respiratory 2 */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "kawasaki": {
    presentation: `Acute self-limited vasculitis of medium arteries, mainly under 5 years — the coronary arteries are the target that matters.
Classic criteria: fever for **≥ 5 days** plus at least 4 of 5:
- Bilateral non-exudative conjunctivitis
- Mucosal changes: strawberry tongue, cracked lips
- Polymorphous rash
- Extremity changes: edema, later periungual desquamation
- Cervical lymphadenopathy **≥ 1.5 cm**, usually unilateral
Incomplete Kawasaki disease is common in infants:
- Prolonged fever with fewer features but supportive laboratory or echo findings
- Treat on suspicion, do not wait for all criteria
Kawasaki shock syndrome: hypotension and poor perfusion at presentation, often with myocardial dysfunction and IVIG resistance.
ABCDE and cardiology involvement early; coronary aneurysms develop in about **25%** untreated, under **5%** with timely IVIG.`,
    differentials: `• Scarlet fever and toxic shock syndrome — rash, mucosal changes and shock overlap closely
• MIS-C / PIMS-TS — older child, prominent GI symptoms, shock and myocardial dysfunction, recent SARS-CoV-2
• Measles, adenovirus and EBV — prolonged fever, conjunctivitis and rash
• Systemic juvenile idiopathic arthritis — quotidian fever, rash, serositis
• Stevens-Johnson syndrome — mucosal ulceration and skin detachment dominate
• Bacterial lymphadenitis or sepsis in the shocked or very young infant`,
    investigations: `Laboratory findings support rather than confirm:
- CRP and ESR markedly raised, thrombocytosis usually after day 7
- Anemia, **albumin ≤ 3.0 g/dL**
- Raised ALT, sterile pyuria
Supplemental laboratory criteria for incomplete disease:
- Anemia for age, platelets **≥ 450 × 10⁹/L** after day 7
- Albumin ≤ 3.0 g/dL, raised ALT
- WBC **≥ 15 × 10⁹/L**, urine WBC **≥ 10/hpf**
Laboratory:
- CBC, electrolytes, creatinine, liver function tests, CRP, ESR, ferritin, troponin and BNP if shock or myocardial dysfunction
- Blood culture before IVIG
**Echocardiography at diagnosis** — coronary dimensions as Z-scores (adjusted for body surface area), ventricular function, effusion, valvular regurgitation.
Coronary Z-score:
>> Z-score | Meaning
> **< 2** | Normal
> **2 to < 2.5** | Dilation only
> **2.5 to < 5** | Small aneurysm
> **5 to < 10** | Medium aneurysm
> **≥ 10**, or diameter **≥ 8 mm** | Large / giant aneurysm
Repeat echo at **1–2 weeks** and **4–6 weeks** if normal; more often and cardiology-led if coronaries are abnormal.`,
    treatment: `1. Admit, monitor, ABCDE; treat shock as septic / cardiogenic shock in parallel while the diagnosis is confirmed (see Shock pathways).
2. **Immunoglobulin (IVIG) 2 g/kg** as one infusion over **10–12 hours**:
- Best within **10 days** of the first fever.
- Also later, with persistent inflammation or progressing aneurysms.
- High risk, meaning age 6 months or less, or a coronary z-score of 2.5 or more: IVIG **plus** a second anti-inflammatory drug, such as a corticosteroid or infliximab, per cardiology.
3. **Aspirin 30–50 mg/kg/day** (moderate) or 80–100 mg/kg/day (high) orally in 4 divided doses, by center, until afebrile for **48–72 hours**.
4. Then **aspirin 3–5 mg/kg/day** orally once daily (antiplatelet dose) for **6–8 weeks** if coronaries remain normal
- Continue indefinitely if coronary abnormalities persist, per cardiology
5. Avoid NSAIDs for fever once on high-dose aspirin where possible, and avoid live vaccines for **11 months** after IVIG.
6. Fever at **36 hours or more** after IVIG ends, or fever that returns, is IVIG resistance: discuss second-line therapy with cardiology and rheumatology (see Escalate).
- Echo at diagnosis, again at 2–3 days even if the first was normal, and at about 1 week.
7. Large or giant aneurysms:
- Add anticoagulation (heparin / warfarin or LMWH) plus antiplatelet therapy, directed by cardiology
- Do not start this without their plan`,
    escalation: `All suspected cases → pediatrics with urgent cardiology review; shock, myocardial dysfunction or aneurysms → PICU / cardiac center.
Refractory disease (fever persisting or returning ≥ 36 h after the end of IVIG): **second dose IVIG 2 g/kg**, or **infliximab 10 mg/kg IV** over 2 h, or corticosteroids
Choice and sequencing are specialist-led
High-risk or shocked children, with specialist advice:
- **Methylprednisolone pulse 30 mg/kg IV** (max **1 g**) once daily for 3–5 days
- Or a longer prednisolone course
Giant aneurysms, thrombosis or ischemia → tertiary cardiology, anticoagulation plan and long-term imaging surveillance.
Consider macrophage activation syndrome if ferritin climbs with falling counts and persistent fever — urgent rheumatology input.`,
    pitfalls: `• Waiting for 5 full days of fever plus all criteria in an infant — incomplete disease causes aneurysms too
• Attributing the illness to scarlet fever or MIS-C and never imaging the coronaries
• Giving IVIG but no echo, or an echo with no Z-scores recorded
• Stopping aspirin early, or continuing high-dose aspirin beyond the afebrile switch point
• Missing Kawasaki shock syndrome — it is IVIG-resistant more often and needs PICU, not just ward fluids`,
    sources: `Jone PN, Tremoulet A, Choueiter N, et al. Update on Diagnosis and Management of Kawasaki Disease: A Scientific Statement From the American Heart Association. Circulation. 2024;150(23):e481-e500. DOI: 10.1161/CIR.0000000000001295. PMID: 39534969. (Updating McCrindle BW et al. Circulation. 2017.)`
  },
  "cardiac-tamponade": {
    presentation: `Pericardial fluid under pressure compressing the heart: filling fails, output falls, and deterioration can be abrupt.
Causes in PICU: post-cardiac surgery (including late, after drain removal), trauma, malignancy, uremia, infection, post-pericardiocentesis or line perforation.
Beck triad (hypotension, raised JVP, muffled heart sounds) is often incomplete or absent in children — do not rely on it.
More useful signs: tachycardia, narrow pulse pressure, pulsus paradoxus **> 10 mmHg**, raised CVP, hepatomegaly, poor perfusion and rising lactate.
In the ventilated child tamponade may present simply as escalating hypotension and falling saturations — consider it early.`,
    differentials: `• Tension pneumothorax — absent breath sounds and hyperresonance on one side, tracheal deviation
• Hemorrhage / hypovolemia — flat jugular veins and low filling pressures, unlike tamponade
• Cardiogenic shock / severe ventricular dysfunction — echo separates pump failure from compression
• Pulmonary embolism with acute RV failure — RV strain pattern without a compressive effusion
• Constrictive pericarditis — chronic course, similar filling physiology, different treatment
• Post-operative low cardiac output from a residual lesion — always exclude tamponade first with echo`,
    investigations: `**Bedside echocardiography is the key test**
Effusion size plus tamponade physiology:
- Right atrial systolic collapse, right ventricular diastolic collapse
- Plethoric IVC with reduced collapse
- Exaggerated respiratory variation in mitral and tricuspid inflow
ECG: low voltage, electrical alternans; tachycardia is near-universal.
Chest radiograph: enlarged globular cardiac silhouette if the effusion is large and chronic; may be normal in acute post-operative tamponade.
Continuous arterial and CVP monitoring: equalization of filling pressures and a falling pulse pressure trend.
Laboratory: blood gas and lactate, CBC, coagulation, cross-match — send pericardial fluid for culture, cytology and chemistry once drained.
Do not delay drainage in an unstable child to obtain formal imaging — a focused bedside echo is enough.`,
    treatment: `1. Call for help — PICU attending, cardiology and cardiac surgery; bring the pericardiocentesis / resternotomy cart to the bedside.
2. High-flow oxygen and continuous monitoring; keep the child spontaneously breathing if possible while drainage is prepared (see Pitfalls).
3. Volume as a bridge only: **10 mL/kg** balanced crystalloid or blood aliquots to support filling while drainage is arranged — fluid does not treat tamponade.
4. **Urgent pericardiocentesis** under echo (or ultrasound) guidance, subxiphoid or apical approach, with sedation and local anesthesia if time and stability allow
- Leave a pigtail drain in situ
5. Post-cardiac-surgery tamponade with arrest or peri-arrest:
- **Emergency resternotomy** at the bedside per unit protocol
- Do not persist with needle aspiration of clotted blood
6. Avoid diuretics, vasodilators and high mean airway pressures, all of which reduce the filling tamponade depends on.
7. After drainage: repeat echo, monitor drain output, treat the underlying cause (infection, malignancy, uremia) and monitor for re-accumulation.`,
    escalation: `Any tamponade physiology with instability → immediate drainage, in PICU, OR or at the bedside — location follows speed, not convention.
Clotted hemopericardium, loculated post-operative collections or failed needle drainage → surgical pericardial window / resternotomy.
Recurrent effusion → cardiology-led plan: prolonged drainage, pericardial window, and cause-directed therapy.
Refractory shock before drainage can be achieved → discuss ECMO as a bridge only alongside an immediate drainage plan.`,
    pitfalls: `• Waiting for the full Beck triad — most children never show all three
• Intubating and starting positive-pressure ventilation before drainage:
- Raised intrathoracic pressure can abolish filling and precipitate arrest
- If intubation is unavoidable, drain first or simultaneously, keep pressures low and have the needle ready
• Repeated fluid boluses instead of draining — a temporary bridge, not treatment
• Missing late tamponade after chest drains are removed post-operatively
• Assuming a small effusion cannot tamponade — acute, rapidly accumulating fluid tamponades at small volumes`,
    sources: `Schulz-Menger J et al. 2025 ESC Guidelines for the management of myocarditis and pericarditis. Eur Heart J. 2025;46(40):3952-4041. DOI: 10.1093/eurheartj/ehaf192. (Successor to the 2015 ESC pericardial diseases guideline; adult guideline — tamponade management unchanged.)
Hamed M, Karuppaswamy V. Hemopericardium following norovirus gastroenteritis in a child: an uncommon presentation. Cureus. 2025;17(10):e93767. DOI: 10.7759/cureus.93767. PMID: 41189868. (Images.)
Toquica Gahona CC, Watts A, Patel KV. Transthoracic M-mode echocardiography demonstrating cardiac tamponade. Cureus. 2021;13(12):e20106. DOI: 10.7759/cureus.20106. PMID: 34993044. (Images; adult patient.)
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.`
  },
  "pulmonary-embolism": {
    presentation: `Venous thromboembolism obstructing the pulmonary circulation — usually provoked.
PICU risk factors:
- Central venous catheter, immobility, recent surgery
- Malignancy, nephrotic syndrome, thrombophilia
- Severe infection, dehydration
- Estrogen-containing contraception
Signs: acute dyspnea, pleuritic chest pain, tachycardia, hypoxemia out of proportion to the chest examination, hemoptysis (older children).
High-risk (massive) PE, any one of:
- Arrest.
- Systolic BP below the 5th percentile for 15 min or more, or a vasoactive drug needed.
- Normal BP with signs of shock. Hypotension is a late sign in children.
Intermediate-risk (submassive) PE: no shock, but RV strain on imaging or a raised troponin.
Maintain a high index of suspicion — a deteriorating child with a CVC and unexplained hypoxemia has PE on the list.`,
    differentials: `• Pneumonia or pneumothorax — fever, focal signs, or absent breath sounds point away
• Sepsis with ARDS — bilateral infiltrates and a septic source
• Cardiogenic shock / myocarditis — echo shows LV rather than isolated RV failure
• Pulmonary hypertensive crisis in known pulmonary hypertension
• Fat embolism after long-bone fracture; air embolism from a central line
• Severe asthma or anaphylaxis causing acute hypoxemia and chest pain`,
    investigations: `ABCDE and continuous monitoring first; gas with lactate, ECG (sinus tachycardia most common; RV strain patterns in older children).
**CT pulmonary angiography** is the diagnostic test of choice in the stable child
Arrange urgently and do not let it delay anticoagulation if suspicion is high
**Echocardiography** in the unstable child: RV dilation and dysfunction, septal flattening, clot in transit occasionally seen
A normal echo does not exclude PE
Laboratory: CBC, coagulation, renal function (before anticoagulation), troponin and BNP for RV strain, baseline anti-Xa pathway per local protocol.
D-dimer has limited value in hospitalized PICU children (frequently raised for other reasons)
Do not use a raised value alone to diagnose, or a normal value to exclude, in a high-risk child
Image the legs / line site with Doppler ultrasound for the source thrombus, and review CVC position and necessity.`,
    treatment: `1. Oxygen to target saturations, monitoring, senior help
- Treat obstructive shock physiology
- Cautious small fluid aliquots only, as excess volume worsens RV dilation
2. Start anticoagulation as soon as PE is strongly suspected, unless there is a major bleeding contraindication — do not wait for imaging in the unstable child.
3. Enoxaparin (LMWH) SC every 12 hours:
>> Age | Each dose
> [0-0.1667] Under 2 months | **1.7 mg/kg**
> [0.1667-6] 2 months to under 6 years | **1.3 mg/kg**
> [6-] 6 years and over | **1 mg/kg**
- Anti-Xa goal about **0.5–1.0 units/mL** at 4 hours, per hematology.
4. Unstable, rapidly evolving, or likely to need a procedure or thrombolysis: use **unfractionated heparin** instead.
>> Phase | Dose
> Load, over 10 min | **75 units/kg IV (max 8000 units)** ;; Omit after stroke or with high bleeding risk
> [0-1] Infusion, under 1 year | **28 units/kg/h**
> [1-] Infusion, from 1 year | **20 units/kg/h**
- Highest first rate 1650 units/h. Titrate to aPTT or anti-Xa per local protocol.
5. High-risk PE: urgent reperfusion, by **alteplase** or by surgical embolectomy. Decide together with hematology, cardiology and surgery.
>> Alteplase IV | Dose
> Arrest or near arrest | **0.5 mg/kg (max 50 mg)** over 2 min ;; May repeat once after 15 min. Consider VA-ECMO
> High-risk PE | 0.5 mg/kg/h for 6 h ;; Total **3 mg/kg (max 100 mg)**
> Intermediate risk, only if chosen | 0.1–0.3 mg/kg/h for 6 h ;; Total max 50 mg
- Doses follow an institutional protocol. Use the local protocol if it differs.
- Halve the heparin rate while alteplase runs. Keep platelets at 100 × 10⁹/L or more and fibrinogen at 1 g/L or more.
- Newborn: plasma **10–20 mL/kg** before or with alteplase, because plasminogen is low.
- Surgery is preferred with intracardiac thrombus, intracardiac shunt, tumor embolus, ECMO, or contraindication to alteplase.
- Intermediate risk: anticoagulation alone is often enough; monitor closely for 48–72 h. If the clot must be opened, a catheter treatment is preferred.
6. Remove or replace an infected or malpositioned culprit CVC once anticoagulated, with hematology and interventional advice
- Do not pull a line the child still depends on without a plan
7. After the acute phase, with hematology:
>> Question | Choice
> Which drug | A DOAC (rivaroxaban or dabigatran) is suggested over heparin or warfarin, once stable and feeding
> Provoked PE | **3 months.** The shorter 6-week course for some clots does not cover PE
> Unprovoked PE | 6–12 months
> Central line | Retain it if functional and required; remove it if not`,
    escalation: `Massive PE or shock → PICU attending, hematology, cardiology, interventional radiology and cardiothoracic surgery as a combined PE response.
Failure of, or contraindication to, systemic thrombolysis → catheter-directed therapy or surgical embolectomy at a specialist center.
Arrest or refractory obstructive shock from proven / strongly suspected PE → thrombolysis during CPR and early ECPR / VA-ECMO discussion.
Any major bleeding on anticoagulation or thrombolysis → stop the infusion, urgent hematology advice, protamine for heparin effect where appropriate.`,
    pitfalls: `• Delaying anticoagulation for hours while awaiting CTPA in a high-suspicion child
• Large fluid boluses in RV failure — RV distension further reduces output
• Intubating without preparation: arrest is common. Have a vasoactive drug running, use ketamine or fentanyl, keep airway pressure low
• Using adult D-dimer thresholds to rule out PE in a hospitalized child with a CVC
• Forgetting the contraceptive pill, nephrotic syndrome or a family thrombophilia history in the adolescent history
• Thrombolysing without hematology involvement and a bleeding plan, or using a remembered adult dose in a child`,
    sources: `Ross C, Kumar R, Pelland-Marcotte MC, et al. Acute management of high-risk and intermediate-risk pulmonary embolism in children: a review. Chest. 2022;161(3):791-802. DOI: 10.1016/j.chest.2021.09.019. (Expert review; the alteplase doses are one children's hospital's protocol.)
Monagle P, Azzam M, Bercovitz R, et al. American Society of Hematology/ISTH 2024 updated guidelines for treatment of venous thromboembolism in pediatric patients. Blood Adv. 2025;9(10):2587-2636. DOI: 10.1182/bloodadvances.2024015328. PMID: 40423983.
Monagle P, Cuello CA, Augustine C, et al. American Society of Hematology 2018 Guidelines for management of venous thromboembolism: treatment of pediatric venous thromboembolism. Blood Adv. 2018;2(22):3292-3316. DOI: 10.1182/bloodadvances.2018024786. PMID: 30482766.
Monagle P, Chan AKC, Goldenberg NA, et al. Antithrombotic therapy in neonates and children: Antithrombotic Therapy and Prevention of Thrombosis, 9th ed: American College of Chest Physicians Evidence-Based Clinical Practice Guidelines. Chest. 2012.`
  },
  "hypertensive-emergency": {
    presentation: `Severe hypertension with acute end-organ damage — this, not the number alone, defines the emergency.
End-organ signs:
- Encephalopathy: headache, visual disturbance, seizures, reduced consciousness, PRES on imaging
- Acute kidney injury
- Pulmonary edema or heart failure
- Retinopathy
Hypertensive urgency: severe hypertension without end-organ damage — treat orally and more slowly.
Causes in children:
- Renal parenchymal disease, renal artery stenosis
- Coarctation
- Endocrine: pheochromocytoma, Cushing
- Raised intracranial pressure
- Drugs, fluid overload
Confirm the reading: correct cuff size (bladder width about 40% of arm circumference), repeat manually, check four-limb BP if coarctation is possible.
Stage the child against age-, sex- and height-based percentiles — adult thresholds do not apply.`,
    differentials: `• Pain, agitation or a wrongly sized (too small) cuff causing a falsely high reading
• Raised intracranial pressure — hypertension with bradycardia is a herniation sign, not a primary BP problem
• Hypertensive urgency — severe BP without end-organ damage; different speed and route
• Fluid overload in renal failure / dialysis patients — volume, not vasoconstriction, is the driver
• Phaeochromocytoma — paroxysms, diaphoresis, palpitations; alpha-blockade before beta-blockade
• Drug causes: corticosteroids, calcineurin inhibitors, stimulants, sympathomimetics, abrupt clonidine withdrawal`,
    investigations: `Continuous ECG and frequent or arterial-line BP; neurological observations and fundoscopy where feasible.
Laboratory: electrolytes, creatinine, urinalysis and urine protein, CBC, blood gas, calcium, glucose; renin / aldosterone and endocrine tests as directed.
ECG and echo: left ventricular hypertrophy, function, and coarctation anatomy.
Renal ultrasound with Dopplers — kidney size, scarring and renal artery flow.
CT / MRI head if encephalopathy, seizures or focal signs (assess for PRES); do not delay BP treatment for imaging in the deteriorating child.
Medication and fluid-balance review, and a dialysis / nephrology history where relevant.`,
    treatment: `1. Admit to PICU or intermediate care, arterial line, continuous monitoring; treat seizures and protect the airway if consciousness is reduced.
2. Reduce BP in a controlled way:
>> Time | Goal
> First 8 hours | **No more than 25% of the planned reduction**
> **24–48 hours** | Gradual normalization
- Precipitous falls cause cerebral, coronary and renal ischemia.
3. First-line IV infusion, choose one and titrate: **nicardipine 0.5–1 mcg/kg/min**, increased every 15–30 min (max 5 mcg/kg/min or 15 mg/h).
4. Alternatives:
>> Drug | Dose
> Labetalol | Bolus **0.2–1 mg/kg IV (max 40 mg)** ;; Infusion **0.4–1 mg/kg/h**, max 3 mg/kg/h
> Esmolol | Bolus **500 mcg/kg IV** over 1 min ;; Infusion **50–250 mcg/kg/min**
- Labetalol: not in asthma or decompensated heart failure.
- Esmolol: useful in aortic disease or coarctation, specialist-led.
5. Intermittent option where infusions are unavailable:
- **Hydralazine 0.1–0.2 mg/kg IV** (max **20 mg** per dose) every 4–6 hours
- Expect a less predictable response
6. Pulmonary edema / fluid overload: **furosemide 0.5–1 mg/kg IV** (max **40 mg**) and urgent nephrology review for dialysis or ultrafiltration.
7. Hypertensive urgency, no end-organ damage:
- Oral therapy with nephrology: isradipine, amlodipine, clonidine or labetalol per local formulary
- Slower reduction over days with close follow-up`,
    escalation: `All hypertensive emergencies → PICU with nephrology involvement from the outset
Cardiology if heart failure or coarctation, neurology / neurosurgery if encephalopathy or raised ICP
Encephalopathy, seizures or PRES → neuroimaging, EEG if seizures are suspected, and seizure management per status protocol.
Acute kidney injury with refractory overload or acidosis → renal replacement therapy discussion early.
Suspected pheochromocytoma → endocrine and anesthetic involvement; alpha-blockade must precede any beta-blockade.
Failure of two IV agents to control BP → re-image for a secondary cause (renal artery stenosis, coarctation) and escalate to a tertiary center.`,
    pitfalls: `• Rapidly lowering BP to normal — chronic hypertension shifts autoregulation; rapid falls cause watershed stroke and blindness
• Using an adult BP threshold, or a too-small cuff, and treating a number the child does not have
• Sublingual / immediate-release nifedipine — unpredictable, precipitous falls; not recommended in children
• Labetalol in asthma or acute heart failure, or beta-blockade before alpha-blockade in pheochromocytoma
• Missing raised intracranial pressure — lowering systemic BP there can worsen cerebral perfusion`,
    sources: `Flynn JT, Kaelber DC, Baker-Smith CM, et al. Clinical Practice Guideline for Screening and Management of High Blood Pressure in Children and Adolescents. Pediatrics. 2017.
Bertazza Partigiani N, Spagnol R, Di Michele L, et al. Management of Hypertensive Crises in Children: A Review of the Recent Literature. Front Pediatr. 2022;10:880678. DOI: 10.3389/fped.2022.880678. PMID: 35498798.
Lurbe E, Agabiti-Rosei E, Cruickshank JK, et al. 2016 European Society of Hypertension guidelines for the management of high blood pressure in children and adolescents. J Hypertens. 2016.`
  },
  "tension-pneumothorax": {
    presentation: `Air under pressure in the pleural space collapsing the lung and obstructing venous return — a clinical diagnosis; do not wait for imaging.
Signs:
- Severe respiratory distress
- Affected side: absent breath sounds, hyperresonance
- Tracheal deviation away, distended jugular veins
- Tachycardia, hypotension
In the ventilated child: sudden desaturation, rising airway pressures, falling tidal volumes and hypotension — run DOPE and put tension pneumothorax at the top.
Emergencies in a child who already has a chest drain:
- Obstructed, kinked or displaced drain
- Massive air leak
- Loss of oscillation or bubbling during deterioration
Act first, image after: decompression is the treatment and the test.`,
    differentials: `• Simple pneumothorax without tension physiology — stable, imaging can precede drainage
• Displaced or obstructed tracheal tube, or a large mucus plug — DOPE check separates airway from pleura
• Cardiac tamponade — also obstructive shock; muffled sounds and equal breath sounds point to tamponade
• Massive pleural effusion / hemothorax — dull, not hyperresonant, to percussion
• Diaphragmatic hernia or a hugely distended stomach splinting the chest
• Mainstem intubation causing single-lung ventilation and contralateral collapse`,
    investigations: `In tension physiology: **none before decompression** — a chest radiograph after stabilization confirms drain position and lung re-expansion.
Point-of-care lung ultrasound (absent lung sliding, lung point) only if it is immediately available and does not delay decompression.
After drainage: chest radiograph, gas, continuous SpO₂ and drain observations — swinging, bubbling, output volume and character.
For an existing drain problem:
- Inspect the whole system end to end
- Patient end (site, position, patency), tubing (kinks, clots, dependent loops), and the underwater seal / suction unit
CT chest if a massive air leak persists, the lung will not re-expand, or bronchopleural fistula / airway injury is suspected.`,
    treatment: `1. Call for help, high-flow oxygen, stop and hand-ventilate if ventilated — disconnecting from the ventilator briefly can confirm ventilator vs patient cause.
2. **Immediate decompression**:
- Needle thoracocentesis in the **4th–5th intercostal space, anterior axillary line** or 2nd intercostal space mid-clavicular line, with a large-bore cannula
- Expect a hiss of air and rapid improvement
3. In trained hands (trauma / pre-hospital / senior PICU), finger thoracostomy is an effective alternative and proceeds directly to drain insertion.
4. Follow immediately with a formal intercostal drain — decompression with a cannula is only a bridge.
5. Drain size, French: approximately **4 × the tracheal tube internal diameter (mm)**.
- Example: a 4.0 mm tube → about a **16 Fr** drain.
- Hemothorax or a large leak: choose the largest practical size.
6. Connect to an underwater seal, confirm swinging and bubbling, secure and dress the drain, give analgesia, and obtain a chest radiograph.
7. Obstructed or kinked drain in a deteriorating child:
- Unkink, reposition, check connections and suction.
- Milk or flush only per local policy.
- Tension signs and a drain that is not working: decompress as a new emergency, then replace the drain.
8. Massive air leak (continuous bubbling, failure to re-expand):
- Check for a drain side-hole outside the chest.
- Increase suction per surgical advice.
- Minimize mean airway pressures.
- Involve thoracic surgery: consider bronchopleural fistula management at a specialist center.`,
    escalation: `Any tension event → PICU attending and, for trauma or surgical causes, the trauma / thoracic surgical team immediately.
Failure to re-expand, massive air leak beyond **48 hours**, or recurrent pneumothorax → thoracic surgery and consideration of pleurodesis, VATS or fistula repair.
Ventilated child with bilateral pneumothoraces or refractory hypoxemia:
- First prove that the drains are patent
- Then discuss high-frequency or independent lung ventilation, and ECMO, at a specialist center
A deteriorating child with a drain in situ is re-assessed as a fresh emergency every time — senior review at the bedside, not by phone.`,
    pitfalls: `• Sending a child with tension physiology to CT or waiting for a chest radiograph before decompressing
• Needle decompression and then no drain — the cannula kinks or blocks and tension recurs
• Assuming an in-situ drain excludes tension pneumothorax — obstructed and displaced drains are frequently missed
• Clamping a bubbling drain — never clamp a drain with an air leak; it recreates tension
• Inserting the drain too low or medially — use the triangle of safety and image guidance for non-emergency drains`,
    sources: `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support: Student Course Manual. 11th edition. American College of Surgeons; 2025.
Roberts ME, Rahman NM, Maskell NA, et al. British Thoracic Society Guideline for pleural disease. Thorax. 2023;78(Suppl 3):s1-s42. DOI: 10.1136/thorax-2022-219784. PMID: 37433578.`
  },
  "bacterial-tracheitis": {
    presentation: `Bacterial superinfection of a virus-damaged trachea — classically follows croup and turns a barky child toxic.
Presentation: high fever, toxic appearance, brassy / barking cough, stridor and respiratory distress that responds **poorly to nebulized epinephrine and steroids**.
Thick purulent tracheal secretions and pseudomembranes can obstruct the airway suddenly — deterioration may be abrupt and complete.
Commonest organism: **Staphylococcus aureus** (including MRSA); also Streptococcus, Haemophilus and Moraxella.
Age typically 3–8 years, often after a few days of a croup-like prodrome.
This is an airway emergency first and an infection second — plan for a controlled airway in the OR.`,
    differentials: `• Viral laryngotracheitis (croup) — clinically stable child, steeple sign, responds to dexamethasone and epinephrine
• Epiglottitis — drooling, tripod position, thumbprint epiglottis; usually less cough, more drooling
• Inhaled foreign body — afebrile, monophonic wheeze or air trapping, no toxic prodrome
• Retropharyngeal or peritonsillar abscess — neck stiffness, drooling, muffled voice
• Anaphylaxis — exposure, urticaria, angioedema and bronchospasm
• Laryngeal diphtheria in the unimmunized — adherent gray membrane, low-grade fever`,
    investigations: `Do not instrument or distress the airway in an uncontrolled setting — investigations follow airway control.
Definitive:
- Direct laryngoscopy / rigid bronchoscopy in the OR
- Erythematous, edematous trachea with thick purulent secretions and pseudomembrane
- Send tracheal aspirate for Gram stain, culture and viral studies
Laboratory tests after the airway is secured: CBC, CRP, blood gas, lactate, blood culture; consider toxic shock features and toxin-mediated disease.
Neck / chest imaging only if the airway is safe and it will change management
Subglottic narrowing and ragged tracheal margins are described but imaging must never delay the OR
Once intubated: expect heavy secretion burden — chart suction frequency, secretion character and tube patency.`,
    treatment: `1. Keep the child calm and upright with a parent; give oxygen as tolerated; call anesthesia, ENT and the PICU attending immediately.
2. Secure the airway in **OR** with ENT present: inhalational induction, rigid bronchoscopy to inspect, debride and suction, then intubation
- Often with a tube **0.5–1 size smaller** than predicted because of subglottic edema
3. Have tracheostomy capability in the room — a difficult or obstructed airway here may not be solvable from above.
4. IV antibiotics right after cultures, then refine with microbiology:
>> Cover | Give
> MRSA | **Vancomycin 15 mg/kg IV q6h (max 2.5 g per dose, then by level)**
> Third-generation cephalosporin | **Ceftriaxone 50 mg/kg IV (max 2 g)** once daily
- Step down when cultures allow.
5. Nebulized epinephrine and corticosteroids may be tried while OR is prepared, but a poor response is expected
- Do not let repeated nebulizers delay the airway
6. In PICU: humidified ventilation, frequent suctioning and tube-patency vigilance; tube obstruction by pseudomembrane is the main ongoing risk.
7. Repeat bronchoscopy may be needed for persistent obstruction or failure to wean
- Extubate only when secretions thin, an air leak returns and the airway has been re-inspected if in doubt`,
    escalation: `Every suspected case → OR with anesthetics and ENT, and a PICU bed booked before induction.
Failed intubation or complete obstruction → emergency tracheostomy by ENT in the OR.
Toxic shock features, necrotizing infection or septic shock:
- Broaden cover with microbiology
- Add toxin-suppressing therapy per local advice
- Manage shock per the septic shock pathway
Prolonged ventilation, subglottic stenosis or repeated obstruction → tertiary ENT / PICU center and planned airway reconstruction follow-up.`,
    pitfalls: `• Treating it as refractory croup on the ward with repeated epinephrine while purulent tracheal obstruction progresses
• Direct pharyngeal inspection or IV attempts that distress the child and precipitate complete obstruction outside OR
• Choosing the predicted tube size and forcing it through an edematous subglottis
• Forgetting MRSA cover — S. aureus is the lead organism and beta-lactam-only regimens miss it
• Underestimating tube obstruction after intubation: thick secretions rapidly obstruct small tubes`,
    sources: `Casazza G, Graham ME, Nelson D, et al. Pediatric Bacterial Tracheitis-A Variable Entity: Case Series with Literature Review. Otolaryngol Head Neck Surg. 2019;160(3):546-549. DOI: 10.1177/0194599818808774. PMID: 30348058.
Tebruegge M, Pantazidou A, Thorburn K, et al. Bacterial tracheitis: a multi-centre perspective. Scand J Infect Dis. 2009;41(8):548-557. DOI: 10.1080/00365540902913478. PMID: 19401934.
Tebruegge M, Pantazidou A, Yau C, Chisti MJ, Curtis N. Bacterial tracheitis - tremendously rare, but truly important: a systematic review. J Pediatr Infect Dis. 2009;4(3):199-209. DOI: 10.3233/JPI-2009-0179.`
  },
  "aspiration-pneumonitis": {
    presentation: `Two different diseases share a name — separating them decides whether antibiotics are needed.
Aspiration **pneumonitis**: chemical injury from sterile acidic gastric contents (Mendelson syndrome)
Sudden hypoxemia, tachypnea, bronchospasm and diffuse infiltrates within hours of a witnessed aspiration, typically improving over **24–48 hours** with support alone
Aspiration **pneumonia**: bacterial infection after aspirating colonized oropharyngeal or gastric contents
Slower onset, fever, purulent secretions, focal consolidation, often in a child with neurological impairment or unsafe swallow
Risk settings: reduced consciousness, seizures, anesthesia, NG feeding, reflux, neuromuscular disease, tracheostomy.
Severity ranges from transient desaturation to ARDS — grade by oxygen and ventilation requirement, not by the size of the event.`,
    differentials: `• Hospital- or ventilator-acquired pneumonia without aspiration
• Pulmonary edema — cardiac or fluid overload; echo and fluid balance separate them
• Atelectasis from a mucus plug after the event — sudden lobar collapse, responds to recruitment / bronchoscopy
• Inhaled foreign body — focal air trapping or collapse in the clinically stable child
• ARDS from another cause (sepsis, trauma, transfusion) with aspiration as a bystander
• Chemical injury from hydrocarbon or other ingested toxins — a different, specific syndrome`,
    investigations: `Continuous SpO₂ and respiratory monitoring; gas if hypoxemic or ventilated.
Chest radiograph:
- Pneumonitis gives bilateral, often dependent / perihilar infiltrates
- Pneumonia more often focal, classically in dependent segments (right lower lobe in the upright child, posterior upper / superior lower segments when recumbent)
Laboratory: CBC, CRP trend, blood gas and lactate; blood and tracheal cultures if bacterial infection is suspected or the child is ventilated.
Review the event: witnessed vomit / regurgitation, feed type and volume, consciousness level, and whether contents were particulate.
Swallow and neurology assessment after recovery
Include a prevention plan: feeding, positioning, fundoplication discussion
Do not bronchoscope routinely; bronchoscopy is for particulate matter, lobar collapse that will not recruit, or diagnostic doubt.`,
    treatment: `1. Stop feeds and oral intake:
- Head up **30–45 degrees**, or lateral if vomiting with reduced consciousness
- Suction the oropharynx
- Oxygen to target saturation
2. Supportive care is the treatment for chemical pneumonitis:
- Oxygen, CPAP or intubation and lung-protective ventilation if hypoxemia progresses
- Bronchodilators for bronchospasm
3. **No prophylactic antibiotics** for a witnessed aspiration with early chemical pneumonitis — they select resistant organisms and do not change the course.
4. **No corticosteroids** — no benefit in aspiration pneumonitis, and a possible increase in infection risk.
5. Start antibiotics only when bacterial pneumonia is likely:
- New or growing infiltrate with fever, raised inflammatory markers or purulent secretions.
- Deterioration after **48 hours**, when improvement is expected.
- High-risk contents: bowel obstruction, acid suppression, known colonization.
- Agent and dose per local policy, covering oral anaerobes and Gram-negatives as microbiology advises.
6. Cautious fluids and early physiotherapy / mobilization; avoid over-sedation so the child can protect their airway.
7. Restart feeding only after a swallow and feeding plan is agreed
- NG position confirmed, head-up feeding
- Nutrition and speech-language review for recurrent aspiration`,
    escalation: `Progressive hypoxemia or rising work of breathing → PICU or intermediate care, non-invasive support, then intubation with lung-protective settings per the ARDS pathway.
No improvement by **48–72 hours**, or new fever and focal consolidation:
- Treat as bacterial pneumonia and repeat imaging
- Consider bronchoscopy and CT for abscess, empyema or a retained foreign body
Recurrent aspiration: long-term feeding and airway-protection plan with neurology, gastroenterology, pulmonology, nutrition and speech-language pathology
Aspiration during anesthesia or a rapid-sequence event → inform the anesthetic team and follow local incident and monitoring protocols.`,
    pitfalls: `• Reflex antibiotics for every witnessed aspiration — most early pneumonitis is chemical and sterile
• Giving steroids for pneumonitis — no benefit, real harm
• Missing the second phase: initial chemical improvement followed by bacterial superinfection at 48–72 hours
• Restarting feeds at the same rate, position and route that caused the event
• Attributing every post-aspiration infiltrate to infection and missing pulmonary edema or simple atelectasis`,
    sources: `Marik PE. Aspiration pneumonitis and aspiration pneumonia. N Engl J Med. 2001.
Metlay JP et al. Diagnosis and Treatment of Adults with Community-acquired Pneumonia (ATS/IDSA). Am J Respir Crit Care Med. 2019;200:e45-e67. DOI: 10.1164/rccm.201908-1581ST. PMID: 31573350. (Adult guideline.)`
  }
});
