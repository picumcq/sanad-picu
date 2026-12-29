/* Phase 2 content: Cardiovascular */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "undifferentiated-shock": {
    presentation: `Shock is inadequate tissue perfusion and oxygen delivery — the cause may not be obvious at presentation.
Signs:
- Tachycardia, weak pulses
- Capillary refill **> 2 s**, mottled or cool extremities
- Altered mental state, oliguria
- Metabolic acidosis with raised lactate
Hypotension is a LATE sign in children — a normal blood pressure does not exclude shock.
Classify by examination: cold shock (narrow pulse pressure, cool) vs warm shock (bounding pulses, wide pulse pressure, flash capillary refill).
ABCDE first: do not delay resuscitation to complete the diagnostic work-up.`,
    differentials: `• Septic shock — the most common cause in PICU
• Hypovolemia — hemorrhage, GI losses, burns, third-space losses
• Cardiogenic — myocarditis, cardiomyopathy, post-operative low cardiac output, arrhythmia
• Obstructive — tamponade, tension pneumothorax, massive pulmonary embolism
• Distributive — anaphylaxis, spinal injury (neurogenic), adrenal crisis
• Duct-dependent systemic circulation in the neonate (coarctation, hypoplastic left heart)`,
    investigations: `Bedside: continuous ECG, SpO₂, BP (correct cuff size), capillary refill, core–peripheral temperature gap, glucose.
Point-of-care gas with lactate — **lactate ≥ 2 mmol/L** abnormal, **≥ 4 mmol/L** severe; trend matters more than one value.
Laboratory: CBC, electrolytes, creatinine, liver function tests, coagulation, CRP, blood culture, cross-match, troponin/BNP if cardiac cause suspected.
Bedside echocardiography / IVC and cardiac ultrasound — single most useful test to phenotype shock.
ECG and chest radiograph; consider CT or surgical review if an occult source (abdomen, bleeding) is suspected.`,
    treatment: `1. High-flow oxygen, two large-bore IV or IO access, continuous monitoring; treat hypoglycemia.
2. Fluid bolus **10–20 mL/kg** balanced crystalloid (max per bolus per local policy), reassess after each bolus
- Stop if hepatomegaly, crackles or worsening oxygen requirement
3. If fluid-refractory, start vasoactive support — do not delay for central access; peripheral or IO infusion is acceptable initially.
4. Vasoactive infusion, chosen by physiology and titrated to perfusion. Read MAP against the reference range for age, not as a fixed target:
- Low cardiac output: **epinephrine 0.05–0.3 mcg/kg/min**
- Low systemic vascular resistance: **norepinephrine 0.05–0.3 mcg/kg/min**
- In septic shock neither is established as the preferred first agent
5. Give broad-spectrum antibiotics within 1 hour if sepsis is possible, after blood cultures if this does not delay them.
6. Correct hypocalcemia, hypokalemia and hypoglycemia — all worsen myocardial performance.
7. Reassess phenotype with echo and escalate early (see Escalation) if perfusion does not improve.`,
    escalation: `Escalate to PICU attending and senior help at recognition — shock in children progresses rapidly.
Fluid-refractory or catecholamine-dependent shock → PICU admission, arterial and central access, consider intubation with a hemodynamically careful induction.
Obstructive cause → immediate definitive procedure (pericardiocentesis, chest drain) and OR / surgical involvement.
Refractory cardiogenic or septic shock → discuss early with an ECMO center before multi-organ failure is established.`,
    pitfalls: `• Waiting for hypotension before treating shock — it is a pre-terminal sign in children
• Repeated fluid boluses without reassessment in cardiogenic shock or myocarditis
• Delaying vasoactives until central access is obtained
• Missing obstructive causes — always check for tamponade and tension pneumothorax in the deteriorating ventilated child
• Missing the duct-dependent neonate: check pre- and post-ductal saturations and femoral pulses`,
    sources: `Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.`
  },
  "septic-shock": {
    presentation: `Septic shock: infection with life-threatening organ dysfunction and cardiovascular dysfunction (Phoenix)
Perfusion failure despite fluid, or a vasoactive requirement
Cold shock (more common in younger children): cool mottled peripheries, capillary refill **> 2 s**, weak pulses, narrow pulse pressure.
Warm shock: bounding pulses, flash capillary refill, wide pulse pressure, warm peripheries — easily mistaken for normal perfusion.
Red flags: altered consciousness, lactate **≥ 4 mmol/L**, refractory hypotension, purpuric rash (meningococcal disease).
ABCDE, sepsis-6 style bundle and senior help from the first minute.`,
    differentials: `• Hypovolemic shock — dehydration, hemorrhage, capillary leak without infection
• Cardiogenic shock / myocarditis — sepsis and myocarditis can coexist
• Anaphylaxis — exposure history, urticaria, bronchospasm
• Adrenal crisis — refractory shock, hyponatremia, hyperkalemia, hypoglycemia; consider in steroid-dependent children
• Duct-dependent lesion or obstructive shock in the neonate
• Toxic shock syndrome — rash, mucosal changes, profound vasodilation`,
    investigations: `Blood culture before antibiotics (do not delay antibiotics **> 45 min** for investigations), lactate, gas, glucose.
CBC, electrolytes, creatinine, liver function tests, coagulation, CRP/procalcitonin per local policy, type and crossmatch.
Identify the source: urinalysis and culture, chest radiograph, LP when stable, wound / line review, imaging as indicated.
Bedside echo to phenotype (vasodilated vs myocardial dysfunction) and guide vasoactive choice.
Serial lactate and, if a central line is in the superior vena cava, ScvO₂
Follow the trend alongside lactate and perfusion (**≥ 70%** is the traditional goal; do not chase it alone)
Reassess fluid responsiveness and overload signs after every bolus.`,
    treatment: `1. Oxygen, IV/IO access × 2, monitoring
- Measure lactate early and take blood cultures before antibiotics if this causes no delay
- Antibiotics within **1 hour** of recognition
2. Fluid boluses **10–20 mL/kg** balanced crystalloid, reassessing after each
- Up to **40–60 mL/kg in the first hour** where intensive care is available and there are no signs of overload
3. Fluid-refractory shock → start vasoactive infusion peripherally or via IO while central access is secured.
4. **Epinephrine or norepinephrine, 0.05–0.3 mcg/kg/min.** Evidence is insufficient to prefer either as the first agent (SSC 2026). Choose by physiology:
- Titrate to capillary refill, extremity temperature, lactate, urine output and consciousness. Read MAP with these: percentiles for age are reference values, not an established target
>> Dominant finding | Common choice in practice
> Myocardial dysfunction, low cardiac output | Epinephrine
> Low systemic vascular resistance | Norepinephrine
5. **Shock persists on high-dose catecholamine.** First reassess volume status, echo, source control, ionized calcium and drug delivery. Then:
>> Option | Guideline position
> Vasopressin | **Vasopressin 0.0005–0.002 units/kg/min** added, or further titration of the catecholamine. Neither is preferred
> Milrinone or another inodilator | **No recommendation for or against.** Not a routine second agent. Individual decision when echo shows persistent cardiac dysfunction and blood pressure is adequate, no loading dose
> Angiotensin II or methylene blue | **No recommendation for or against.** Specialist decision
---
6. Suspected or documented adrenal insufficiency: **hydrocortisone 2 mg/kg IV (max 100 mg)**, then 50–100 mg/m²/day divided every 6 h
- Not indicated when fluid and vasoactive therapy restore stability
7. Correct glucose, ionized calcium and potassium; transfuse if hemoglobin is low with ongoing poor oxygen delivery per local threshold.
8. Source control early — drain collections, remove infected lines, surgical review where indicated.`,
    escalation: `Any child needing vasoactives → PICU; inform the attending at recognition, not after deterioration.
Fluid- and catecholamine-refractory shock:
- Second-line options and their guideline position: step 5 of the treatment
- Arterial line, ultrasound-guided management
Consider intubation and ventilation to reduce work of breathing and oxygen consumption — use a cautious induction with vasoactives running and avoid etomidate.
Once resuscitated and intubated, an **SpO₂ target of 88–92%** is acceptable
- Not in cyanotic heart disease, severe anemia, hemoglobinopathy, low output or acute brain injury
Refractory shock with worsening lactate / multi-organ failure → early ECMO center discussion (septic shock is an accepted ECLS indication in children).
Begin individualized rehabilitation during the acute illness, and arrange post-discharge assessment for post-sepsis sequelae.`,
    pitfalls: `• Antibiotics delayed by imaging, LP or line insertion
• Fluid overload from un-reassessed boluses — hepatomegaly and crackles are stop signs
• Missing warm shock because the peripheries are warm
• Missing meningococcal disease or a surgical source (necrotizing soft tissue infection, perforated viscus)
• Stress-dose hydrocortisone omitted in suspected or documented adrenal insufficiency
• Routine procalcitonin-guided antibiotic de-escalation where an antimicrobial stewardship program is in place`,
    sources: `Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.
National Institute for Health and Care Excellence. Suspected sepsis in under 16s: recognition, diagnosis and early management. NICE guideline NG254. 2025.`
  },
  "cardiogenic-shock": {
    presentation: `Pump failure: poor perfusion with signs of congestion — clinical deterioration after fluid boluses.
Signs: tachycardia, gallop rhythm, hepatomegaly, raised JVP (older child), pulmonary edema, cool peripheries, narrow pulse pressure.
Myocarditis often follows a viral illness: disproportionate tachycardia, chest pain, arrhythmias, low-voltage ECG, raised troponin.
Cardiomyopathy may present insidiously with failure to thrive, diaphoresis with feeds and recurrent "chest infections".
ABCDE; sit up if in pulmonary edema and not hypotensive; involve cardiology early.`,
    differentials: `• Viral myocarditis — most common acute cause
• Dilated / hypertrophic cardiomyopathy, including metabolic and neuromuscular causes
• Tachyarrhythmia-induced dysfunction (SVT, ectopic atrial tachycardia) or complete AV block
• Congenital lesions: ALCAPA (ischemic ECG in an infant), severe coarctation, critical aortic stenosis
• Pericardial tamponade — muffled sounds, pulsus paradoxus, enlarged cardiac silhouette
• Sepsis with myocardial depression; severe anemia; thyrotoxicosis`,
    investigations: `ECG — low voltage, ST changes, ischemic pattern (ALCAPA), arrhythmia.
Chest radiograph — cardiomegaly, pulmonary edema, pleural effusions.
Laboratory: troponin, BNP / NT-proBNP, lactate, blood gas, CBC, electrolytes, creatinine, liver function tests, viral studies per cardiology.
**Urgent echocardiography** — function, effusion, coronary origins, structural lesions; this defines management.
Continuous ECG monitoring — myocarditis carries a high arrhythmia and arrest risk.
Cardiac MRI and biopsy only after stabilization, directed by cardiology.`,
    treatment: `1. Oxygen to saturations; avoid fluid boluses — if hypovolemia is genuinely suspected, use cautious **5–10 mL/kg** aliquots with reassessment.
2. Reduce afterload and support contractility: **milrinone 0.33–0.75 mcg/kg/min** infusion (no loading dose in shock; reduce dose in renal impairment).
3. Hypotension: add **epinephrine 0.02–0.1 mcg/kg/min** (low-dose inotropy) or norepinephrine per echo phenotype and cardiology advice.
4. Diurese pulmonary edema: **furosemide 0.5–1 mg/kg IV** (max **40 mg** per dose) once perfusion allows.
5. Treat arrhythmias promptly (see SVT / bradycardia pathways) — rhythm may be the primary problem.
6. Non-invasive ventilation for pulmonary edema if tolerated
- Intubate cautiously — positive pressure and induction agents can precipitate collapse, have vasoactives running first`,
    escalation: `All cardiogenic shock → PICU with cardiology co-management.
Worsening lactate, refractory arrhythmia or escalating inotropes → discuss mechanical support early: VA-ECMO is the standard bridge to recovery in fulminant myocarditis.
Tamponade → immediate pericardiocentesis / surgical drainage.
Do not transport an unstable child for imaging before an echo and a support plan are in place.`,
    pitfalls: `• Standard sepsis-style fluid resuscitation worsening pulmonary edema
• Milrinone loading dose causing profound hypotension — omit the bolus in shock
• Missing ALCAPA in an infant with "cardiomyopathy" and an ischemic ECG
• Missing incessant tachyarrhythmia as the cause rather than the consequence
• Beta-blockers or calcium-channel blockers given for rate control in decompensated failure`,
    sources: `Law YM et al. Diagnosis and Management of Myocarditis in Children: A Scientific Statement From the American Heart Association. Circulation. 2021;144:e123-e135. DOI: 10.1161/CIR.0000000000001001. PMID: 34229446.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.
Extracorporeal Life Support Organization. ELSO Red Book. 6th ed.`
  },
  "postop-lcos": {
    presentation: `Low cardiac output syndrome: predictable nadir **6–18 hours** after cardiopulmonary bypass in neonates and infants.
Signs: tachycardia, poor perfusion, capillary refill **> 2 s**, oliguria **< 1 mL/kg/h**, rising lactate, metabolic acidosis, low mixed venous saturation.
Risk is highest after long bypass / cross-clamp times, neonatal repairs (arterial switch, Norwood, TAPVC) and residual lesions.
Often preceded by rising filling pressures with falling blood pressure and narrowing pulse pressure.
Continuous arterial, central venous and (where placed) left atrial monitoring is the early-warning system.`,
    differentials: `• Residual or undiagnosed structural lesion — the first thing to exclude with echo
• Cardiac tamponade — including late tamponade after drain removal
• Arrhythmia — JET, AV block, loss of AV synchrony after VSD / AVSD repair
• Hypovolemia / bleeding — check drains, hemoglobin and coagulation
• Pulmonary hypertensive crisis in at-risk lesions
• Sepsis (later), adrenal insufficiency, hypothyroidism in trisomy 21`,
    investigations: `Continuous trends: arterial BP, CVP, heart rate/rhythm, urine output, core–peripheral temperature gap.
Serial gases with lactate and ScvO₂ / SvO₂ — target venous saturation **≥ 70%** (single-ventricle targets differ, see below).
**Echocardiography** for any unexplained LCOS — function, effusion, residual shunt or obstruction, coronary flow.
ECG / rhythm review and pacing-wire check; chest radiograph for effusion, collapse and line position.
CBC, coagulation, electrolytes, creatinine, ionized calcium, magnesium, glucose; drain volumes charted hourly.`,
    treatment: `1. Optimize preload cautiously: small **5–10 mL/kg** aliquots guided by filling pressures and echo — overfilling a post-bypass ventricle worsens output.
2. Inodilator:
>> Drug | Rate
> Milrinone, first line | **0.33–0.75 mcg/kg/min**, no bolus if BP is low
> Levosimendan, where stocked | **0.05–0.2 mcg/kg/min** for 24–48 h
- Both lower the risk of low output after surgery. Levosimendan has more side effects.
3. Add low-dose **epinephrine 0.02–0.05 mcg/kg/min** for hypotension or poor contractility; norepinephrine if vasodilation predominates.
4. Correct the milieu: ionized calcium, **magnesium**, potassium and glucose in range; keep hemoglobin per lesion-specific target.
5. Reduce oxygen consumption: adequate sedation, treat fever, consider neuromuscular blockade in severe LCOS.
6. Restore AV synchrony with pacing wires if rhythm is the problem (see JET pathway).
7. Single-ventricle (post-Norwood) physiology: target saturations **75–85%**, avoid hyperoxia and hyperventilation, which steal systemic output.`,
    escalation: `Rising lactate or escalating support despite the above → review by the attending cardiac intensivist and surgeon; re-image for a residual lesion.
Consider delayed sternal closure / reopening the chest for tamponade physiology or to improve compliance.
Failure to separate from support or refractory LCOS → ECMO discussion early — post-cardiotomy ECLS outcomes are best before end-organ injury.
Any sudden deterioration: call for help, open the chest if tamponade is suspected and the team is trained — do not wait for imaging.`,
    pitfalls: `• Attributing LCOS to "just post-bypass" and missing a residual lesion or tamponade
• Chasing blood pressure with fluid in a ventricle that needs inodilation, not volume
• Ignoring the 6–18 hour nadir — staffing and vigilance should peak then, not on arrival
• Uncorrected hypocalcemia or hypomagnesemia blunting inotrope response
• Hyperoxia and aggressive hyperventilation in single-ventricle physiology causing systemic steal`,
    sources: `Burkhardt BE, Hummel J, Rücker G, et al. Inotropes for the prevention of low cardiac output syndrome and mortality for paediatric patients undergoing surgery for congenital heart disease: a network meta-analysis. Cochrane Database Syst Rev. 2024;11(11):CD013707. DOI: 10.1002/14651858.CD013707.pub2. PMID: 39588800.
Hoffman TM et al. Efficacy and safety of milrinone in preventing low cardiac output syndrome in infants and children after corrective surgery for congenital heart disease (PRIMACORP). Circulation. 2003;107:996-1002. DOI: 10.1161/01.CIR.0000051365.81920.28. PMID: 12600913.
Extracorporeal Life Support Organization. ELSO Red Book. 6th ed. — post-cardiotomy ECLS.`
  },
  "postop-jet": {
    presentation: `Junctional ectopic tachycardia, usually within the first **24–72 h** after congenital cardiac surgery:
- Narrow-complex tachycardia, typically **170–260 bpm**
- AV dissociation or retrograde P waves
Commonest after Tetralogy of Fallot, AVSD, VSD and arterial switch repairs.
Loss of AV synchrony plus rapid rate can drop cardiac output sharply, especially in an already low-output ventricle.
Other post-operative arrhythmias: complete AV block, SVT, atrial flutter, sinus node dysfunction.
Continuous ECG with a printed rhythm strip (and atrial wire electrogram where wires are present) makes the diagnosis.`,
    differentials: `• JET — AV dissociation, rate often gradually "warming up" and "cooling down"
• SVT (re-entrant) — abrupt onset/offset, usually responds to adenosine with termination
• Atrial flutter / ectopic atrial tachycardia — atrial wires or adenosine unmasking flutter waves help
• Sinus tachycardia — pain, fever, hypovolemia, inadequate sedation; P wave before every QRS
• Ventricular tachycardia — wide complex; treat as VT until proven otherwise
• Electrolyte disturbance (K⁺, Mg²⁺, Ca²⁺) and inotrope excess as drivers of any of the above`,
    investigations: `12-lead ECG and long rhythm strip; atrial electrogram via temporary pacing wires if present.
Gas and electrolytes: potassium, **magnesium**, ionized calcium — correct before blaming the rhythm.
Review the inotrope chart: catecholamine dose is a common driver; wean if hemodynamics allow.
Echo if output is compromised — exclude tamponade / residual lesion as the trigger.
Continuous ST and rhythm monitoring; document rate, AV relationship and response to each intervention.`,
    treatment: `1. Reduce drivers: treat fever, pain and agitation; minimize catecholamine infusions as far as output allows.
2. Correct electrolytes:
- Keep **potassium ≥ 4 mmol/L** and **magnesium** in the high-normal range
- **Magnesium sulfate 25–50 mg/kg IV** (max **2 g**) over 30–60 min
3. Active cooling to normothermia, or mild hypothermia to about **35–36 °C** per unit protocol, slows JET and buys control.
4. **Amiodarone**, first-line for JET:
>> Phase | Dose
> Load, over 30–60 min | **5 mg/kg IV (max 300 mg)**
> Infusion | **5–15 mcg/kg/min** ;; Total max 15 mg/kg/day or 2.2 g/day
5. Alternatives / adjuncts per cardiology: **esmolol** infusion or procainamide; oral/IV beta-blockade once output is secure.
6. Overdrive or paired pacing via temporary wires to restore AV synchrony and suppress the junctional focus.
7. If the child is hemodynamically unstable from any tachyarrhythmia, do not delay synchronized cardioversion (see SVT pathway).`,
    escalation: `JET with low cardiac output → cardiac intensivist and cardiology / electrophysiology review the same hour.
Refractory JET → combination therapy, deeper cooling per protocol, and pacing strategies; consider ECMO only if output cannot be maintained.
Complete AV block persisting beyond **7–10 days** post-operatively → permanent pacemaker discussion with cardiology.
New arrhythmia with sudden deterioration → exclude tamponade and residual lesion with urgent echo.`,
    pitfalls: `• Treating JET as SVT and giving repeated adenosine — it does not terminate JET (it may only reveal AV dissociation)
• Escalating catecholamines for the low output that JET itself is causing
• Ignoring fever — even 38 °C can sustain the rhythm
• Amiodarone bolus given too rapidly, causing hypotension in a post-bypass ventricle
• Forgetting the pacing wires: check thresholds and the atrial electrogram before labeling a rhythm`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885. — tachyarrhythmia management.`
  },
  "chylothorax": {
    presentation: `Milky pleural effluent after cardiac surgery or central line insertion, typically appearing once enteral feeds (containing fat) are established.
Drain losses can be large: hypovolemia, lymphopenia, hypogammaglobulinemia, malnutrition and electrolyte disturbance follow.
Biochemical diagnosis, any one in pleural fluid:
- **Triglycerides above 1.2 mmol/L (110 mg/dL)**, or higher than in serum
- Lymphocytes above 80%
- Chylomicrons
Highest risk after arch surgery, Glenn / Fontan pathways, and with central venous thrombosis or raised venous pressures (Fontan physiology tolerates it badly).
Presents as rising drain output, persistent effusion, or respiratory compromise from re-accumulation.`,
    differentials: `• Simple post-operative pleural effusion / hemothorax — triglycerides low, not lymphocyte-rich
• Empyema — turbid fluid but neutrophil-predominant, culture-positive, child septic
• Transudate from high venous pressures (Fontan failure, SVC obstruction) without a duct leak
• Central venous thrombosis causing secondary chyle leak — image the veins
• Congenital chylothorax (neonatal, non-surgical) — e.g. lymphatic dysplasia, trisomy 21`,
    investigations: `Pleural fluid: triglycerides, cholesterol, cell count and differential, chylomicrons, culture, protein.
Laboratory: CBC with lymphocyte count, immunoglobulins, albumin, electrolytes, creatinine, fat-soluble vitamin status if prolonged.
Quantify drain losses in **mL/kg/day** — output **> 10 mL/kg/day** persisting beyond about a week predicts failure of conservative management.
Chest radiograph / ultrasound for effusion size and drain position; echo for venous pressures and Fontan pathway.
Ultrasound of the head and jugular veins in every case. High volume: consider a venogram even if the ultrasound is clear.
Dietitian review from day one — losses are a nutritional emergency, not just a surgical one.`,
    treatment: `1. Drain the effusion if respiratory compromise; replace large losses and monitor electrolytes and albumin.
2. Stop long-chain fat: a **medium-chain triglyceride (MCT)** feed or a fat-modified diet. Judge it by the drain volume after 24–72 h.
3. Step up to NPO with parenteral nutrition for:
- Above 20 mL/kg/day after the trial or on any day.
- Above 10 mL/kg/day after 4–5 days on the diet.
4. **Octreotide** infusion: start 1 mcg/kg/h, step up daily, up to 10 mcg/kg/h. Review at 48–72 h.
- Usual start 3 mcg/kg/h. One option is to double it daily to 10.
- Steps follow the daily drain volume: fat-modified feed first, earlier pharmacotherapy if output is high.
5. Replace immunoglobulin and fat-soluble vitamins if losses are prolonged; monitor lymphopenia and infection risk.
6. Treat any central venous thrombosis (anticoagulation) and optimize venous pressures — a leak will not seal against high downstream pressure.
7. Drain out below 5 mL/kg/day. Once below 10 mL/kg/day, keep the MCT diet and count from that day. How long: see Feeds and nutrition.`,
    escalation: `Above 10 mL/kg/day after **7 days NPO**: refractory. Echo and catheter for a pressure problem, then a lymphatic center for imaging and embolization.
High output beyond **1–2 weeks** of maximal conservative therapy, or nutritional or immunologic depletion:
- Surgical referral for thoracic duct ligation or pleurodesis
Fontan patients with chylothorax → urgent cardiology review; consider catheter study to find and treat a pressure problem or a ligatable lymphatic channel.
Recurrent effusion with respiratory failure → re-drain, ventilatory support, and lymphatic imaging (MR lymphangiography) at a specialist center.
Any signs of sepsis in an immunoglobulin- and lymphocyte-depleted child → treat early and aggressively.`,
    pitfalls: `• Diagnosing on appearance alone — unfed chyle is serous, not milky; send triglycerides
• Continuing full-fat feeds while "waiting to see" — output will not fall
• Forgetting the hidden losses: lymphocytes, immunoglobulin, albumin, fat-soluble vitamins
• Missing central venous thrombosis as the treatable driver
• Prolonged conservative management in a Fontan patient whose venous pressures are the real problem`,
    sources: `Chylothorax Work Group. Postoperative chylothorax algorithm, version 2.0. March 28, 2024.
Johns Hopkins All Children's Hospital Heart Institute. Chylothorax management in the CVICU: clinical pathway. Revised June 2025. (Full text read. It prints subcutaneous octreotide in mg and albumin in mg/dL; mcg and g/dL are used here.)
Winder MM, Schwartz S, Buckley JR, et al. Optimal fat-modified diet duration for the treatment of postoperative chylothorax in children. Ann Thorac Surg. 2024;118(1):181-187. DOI: 10.1016/j.athoracsur.2023.05.021. PMID: 37308065 (abstract read; Fontan patients were excluded).
Corda R, Chrisomalis-Dring S, Crook S, et al. Propranolol treatment for chylothorax after congenital cardiac surgery. J Thorac Cardiovasc Surg. 2022;163(5):1630-1641.e2. DOI: 10.1016/j.jtcvs.2021.09.007. PMID: 34583843 (abstract read).
Liou DZ, Warren H, Maher DP, et al. Midodrine: a novel therapeutic for refractory chylothorax. Chest. 2013;144(3):1055-1057. DOI: 10.1378/chest.12-3081. PMID: 24008957 (abstract read).
Bernet-Buettiker V, Waldvogel K, Cannizzaro V, Albisetti M. Antithrombin activity in children with chylothorax. Eur J Cardiothorac Surg. 2006;29(3):406-409. DOI: 10.1016/j.ejcts.2005.12.015. PMID: 16439146 (abstract read).
Lion RP, Winder MM, Amirnovin R, et al. Development of consensus recommendations for the management of post-operative chylothorax in paediatric CHD. Cardiol Young. 2022;32(8):1202-1209. DOI: 10.1017/S1047951122001871. PMID: 35792060.
Bellini C, Cabano R, De Angelis LC, et al. Octreotide for congenital and acquired chylothorax in newborns: A systematic review. J Paediatr Child Health. 2018;54(8):840-847. DOI: 10.1111/jpc.13889. PMID: 29602276.
Mery CM et al. Incidence and treatment of chylothorax after cardiac surgery in children: analysis of a large multi-institution database. J Thorac Cardiovasc Surg. 2014;147(2):678-686.e1. PMID: 24246545.
Note: no randomised guideline exists for post-operative chylothorax management; dietary, octreotide and surgical steps reflect the practice patterns documented in the above cohort and standard pediatric cardiac surgical practice — verify against local protocol.`
  },
  "svt": {
    presentation: `Supraventricular tachycardia:
- Abrupt-onset, regular, narrow-complex tachycardia
- Usually **> 220 bpm** in infants, **> 180 bpm** in older children
- Absent or abnormal P waves
Infants present non-specifically: poor feeding, irritability, pallor, diaphoresis — prolonged SVT causes heart failure.
Older children report palpitations, chest discomfort, dizziness; syncope is uncommon but serious.
Key distinction at the bedside: stable vs unstable (hypotension, altered consciousness, heart failure, chest pain).
Print a rhythm strip before, during and after every intervention — it is diagnostic gold later.`,
    differentials: `• Sinus tachycardia — gradual rate change, visible P waves, identifiable cause (fever, pain, hypovolemia)
• Atrial flutter — sawtooth flutter waves, often 2:1 conduction; consider after atrial surgery
• Ectopic atrial tachycardia — abnormal P-wave axis, incessant, can cause cardiomyopathy
• JET in the post-operative child — AV dissociation rather than 1:1 retrograde conduction
• Ventricular tachycardia — any wide-complex tachycardia is VT until proven otherwise
• Pre-excited AF (WPW) — irregular wide complex; AV nodal blockers can be dangerous, seek cardiology help`,
    investigations: `Continuous ECG and a 12-lead during the episode if the child is stable; save rhythm strips.
Laboratory: blood gas, electrolytes (K⁺, Mg²⁺, Ca²⁺), glucose; thyroid function and echo after conversion for first episodes.
Compare the post-conversion ECG with the tachycardia ECG — assess for delta waves (WPW).
Echo for function (tachycardia-induced cardiomyopathy) and structural disease.
Adenosine response is itself diagnostic: termination suggests AV-node-dependent SVT; transient block unmasks flutter / atrial tachycardia.`,
    treatment: `1. ABCDE, monitoring, IV access. Unstable at any point → go straight to step 5.
2. Stable: vagal maneuvers first — modified Valsalva in older children; ice-cold water to the face (diving reflex) in infants.
3. **Adenosine 0.1 mg/kg IV** (max **6 mg**) rapid IV bolus with rapid flush, arm elevated; record a continuous strip.
4. If no response:
- **adenosine 0.2 mg/kg IV** (max **12 mg**)
- Still in SVT: a third dose, **adenosine 0.3 mg/kg IV (max 12 mg)**, and expert help
5. Unstable: **synchronized cardioversion 0.5–1 J/kg** under sedation if it does not delay the shock; if unsuccessful, **2 J/kg**.
6. Adenosine fails: **synchronized cardioversion** without delay. Atrial flutter: cardioversion first.
7. Recurrent or refractory, with electrophysiology advice. One drug, not both:
>> Drug | Dose
> Procainamide, first choice | **15 mg/kg IV** over 30–60 min
> Amiodarone, second choice | **5 mg/kg IV (max 300 mg)** over 30–60 min, never faster in SVT ;; Then **5–15 mcg/kg/min**
> Sotalol | Per cardiology
8. Tachycardia-induced cardiomyopathy: slow the rate first with expert advice. Cardioversion can precipitate collapse, so have pacing and ECMO support ready.
9. After conversion: 12-lead ECG, correct electrolytes, cardiology review for prophylaxis and WPW risk assessment.`,
    escalation: `Any unstable SVT → resuscitation team and cardiology immediately.
Failure of two adenosine doses or immediate recurrence → cardiology / electrophysiology before further drug stacking.
Cardiogenic shock from SVT: inotropic support, early positive-pressure support, avoid vasopressors before rhythm control, and contact the ECMO center.
SVT with heart failure or cardiomyopathy → PICU admission and urgent rhythm control.
Wide-complex or irregular pre-excited rhythms → specialist management; avoid AV nodal blockade in pre-excited AF.`,
    pitfalls: `• Adenosine given slowly or without a rapid flush — it is metabolized within seconds and is ineffective
• No rhythm strip recorded during adenosine — the diagnostic opportunity is lost
• Verapamil in infants — can cause cardiovascular collapse; not a pediatric SVT drug
• Treating sinus tachycardia from sepsis / hypovolemia as SVT
• Sedating for cardioversion while the unstable child waits — shock first if sedation would delay`,
    sources: `Breinig S, Amadieu R, Béranger A, et al. Clinical practice guidelines: management of non-post-operative supraventricular tachycardia in neonates and children hospitalized in a PICU. Ann Intensive Care. 2026;16:100160. DOI: 10.1016/j.aicoj.2026.100160. PMID: 42861350.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885. — tachycardia with a pulse algorithm.`
  },
  "bradycardia-block": {
    presentation: `Bradycardia with poor perfusion is a pre-arrest state in children — the most common cause is hypoxia, not primary cardiac disease.
PALS threshold for action: heart rate **< 60 bpm** with signs of poor perfusion despite adequate oxygenation and ventilation → start CPR.
Post-operative complete AV block follows VSD, AVSD and Tetralogy repairs; congenital complete block occurs with maternal anti-Ro antibodies.
Signs: hypotension, altered consciousness, poor capillary refill, cannon A waves and variable BP in complete block.
Always ask first: is the airway open and is the child being ventilated effectively?`,
    differentials: `• Hypoxia / inadequate ventilation — the most common and most reversible cause
• Post-operative surgical AV block (edema — may recover — vs permanent injury)
• Raised intracranial pressure — bradycardia with hypertension and irregular breathing (Cushing response)
• Drugs and toxins: beta-blockers, digoxin, clonidine; hyperkalemia
• Hypothermia, hypothyroidism, vagal stimulation (suction, NG tube, intubation)
• Congenital complete AV block; myocarditis; long-QT / conduction disease`,
    investigations: `Continuous ECG and rhythm strip — define the block: first-degree, Mobitz I / II, or complete (AV dissociation).
12-lead ECG; in post-op patients, atrial electrogram via pacing wires clarifies AV relationship.
Gas and electrolytes — potassium, calcium, magnesium; glucose; consider toxicology / drug levels (digoxin).
Echo — function, effusion, structural disease; in congenital block, assess for hydrops history / dysfunction.
Review the medication chart for rate-slowing agents before attributing bradycardia to primary cardiac disease.`,
    treatment: `1. Open the airway, give high-flow oxygen, ventilate effectively — most pediatric bradycardia resolves with oxygenation.
2. Heart rate **< 60 bpm** with poor perfusion despite ventilation → start chest compressions.
3. **Epinephrine 0.01 mg/kg IV/IO** (0.1 mL/kg of 0.1 mg/mL solution; max **1 mg**) every 3–5 min while the cause is treated.
4. **Atropine 0.02 mg/kg IV** (min **0.1 mg**, max **0.5 mg** per dose) if vagal cause or primary AV block is likely — do not delay epinephrine for it.
5. No response → epinephrine infusion titrated to rate and perfusion, or transcutaneous / transvenous pacing
- Post-op patients: pace via temporary epicardial wires
6. Treat the cause in parallel:
- Hyperkalemia protocol, rewarming
- Antidotes with specialist advice: digoxin antibodies, glucagon for beta-blocker toxicity
- Neurosurgery for raised ICP`,
    escalation: `Symptomatic bradycardia → resuscitation team, PICU and cardiology immediately.
Postoperative AV block → cardiac surgical and cardiology review; daily pacing-wire threshold checks while wires remain.
Block persisting **7–10 days** post-operatively, or congenital block with symptoms / ventricular dysfunction → permanent pacemaker pathway.
Refractory bradycardia with poor perfusion despite drugs and pacing → consider ECMO standby in a cardiac center.`,
    pitfalls: `• Reaching for drugs before fixing hypoxia and ventilation
• Giving atropine in doses below the 0.1 mg minimum — paradoxical bradycardia
• Waiting for a pacer while perfusion fails — epinephrine infusion is the bridge
• Removing temporary pacing wires without checking the underlying rhythm and thresholds
• Missing hyperkalemia or digoxin toxicity as a reversible cause`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885. — bradycardia with a pulse algorithm.`
  },
  "cardiac-arrest": {
    presentation: `Recognize arrest immediately: unresponsive, absent or agonal breathing, no palpable central pulse (or pulse **< 60 bpm** with poor perfusion in an infant/child).
Pediatric arrest is usually asphyxial — hypoxia and respiratory failure precede it; shockable rhythms are less common than in adults.
Common rhythms: asystole and PEA predominate; VF / pulseless VT occur with cardiac disease, myocarditis, long QT, electrocution, commotio cordis.
Start CPR immediately and call the resuscitation team — outcomes depend on compression quality and early treatment of the cause (4 Hs and 4 Ts).
Attach defibrillator / monitor as soon as available without interrupting compressions.`,
    differentials: `• Hypoxia — airway obstruction, respiratory failure, displaced tracheal tube in the ventilated child
• Hypovolemia — hemorrhage, septic / anaphylactic capillary leak
• Hypo- / hyperkalemia and other metabolic derangement; hypoglycemia; hypothermia
• Tamponade (post-cardiac surgery especially), tension pneumothorax, toxins, thromboembolism (4 Ts)
• Raised intracranial pressure / catastrophic neurological event as the precipitant
• Primary arrhythmia — long QT, WPW, myocarditis, cardiomyopathy, channelopathy`,
    investigations: `During CPR: continuous ECG rhythm checks every 2 min, waveform capnography (confirms tube position and CPR quality), pulse checks only at rhythm changes.
Point-of-care gas, glucose, electrolytes and hemoglobin as soon as access allows — without stopping compressions.
After ROSC (see Post-ROSC pathway): 12-lead ECG, chest radiograph, echo, full labs, blood cultures if sepsis suspected.
In the post-cardiac-surgical child, be ready to open the chest — echo should not delay resternotomy if tamponade is likely.
Document times, rhythms, drugs and shocks contemporaneously — a scribe is part of the team.`,
    treatment: `1. High-quality CPR: **100–120/min**, full recoil, few interruptions, 100% oxygen.
>> Age | Depth, one-third of the chest | Diastolic BP, if arterial line
> [0-1] Infant | About **4 cm** | **25 mmHg or more**
> [1-] From 1 year | About **5 cm** | **30 mmHg or more**
2. Non-shockable (asystole / PEA): **epinephrine 0.01 mg/kg IV/IO** (max **1 mg**) as soon as access is obtained, then every 3–5 min
- Identify and treat the 4 Hs and 4 Ts
3. Shockable (VF or pulseless VT). CPR for 2 min after each shock:
>> Shock | Energy
> First | **2 J/kg**
> Second | **4 J/kg**
> Later | **4 J/kg or more**, up to **10 J/kg**, not above the adult dose
4. Give **epinephrine 0.01 mg/kg IV/IO** (max **1 mg**) during CPR after the 2nd shock, then every 3–5 min.
5. Refractory VF / pVT, after the 3rd shock, one of:
>> Drug | Dose
> Amiodarone | **amiodarone 5 mg/kg IV/IO** (max **300 mg**) ;; Up to 3 doses in total, later doses max **150 mg**
> Lidocaine | **lidocaine 1 mg/kg IV/IO** (max **100 mg**)
6. Secure the airway with a cuffed tracheal tube when skilled help allows
- Confirm with waveform capnography
- Once intubated, compressions are continuous with ventilation at **20–30 breaths/min**
7. Consider reversible causes at every cycle — in post-cardiac-surgery arrest, emergency resternotomy within 5 min if no ROSC.`,
    escalation: `Call the full resuscitation team and PICU attending at the start; assign a team leader, scribe and family liaison.
No ROSC with a potentially reversible cause → early discussion of extracorporeal CPR (ECPR) where available
In-house cardiac arrests, especially post-surgical, are the strongest indication
Post-cardiac-surgery arrest → resternotomy cart to the bedside immediately; open-chest CPR per unit protocol.
Decisions to stop: team-led, usually after at least 20–30 min of high-quality CPR without ROSC and no reversible cause.
- Longer in hypothermia, toxins and ECPR candidates.
- A single low end-tidal CO₂ value must not by itself determine termination.`,
    pitfalls: `• Pausing compressions for intubation, access or rhythm debates — quality CPR is the treatment
• Hyperventilating after intubation — it raises intrathoracic pressure and reduces coronary perfusion
• Wrong energy or unsynchronized / synchronized confusion: arrest rhythms get unsynchronized shocks
• Forgetting glucose and potassium — both are common, treatable pediatric causes
• Delayed resternotomy in the post-surgical child while waiting for imaging`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.
European Resuscitation Council Guidelines 2025: Paediatric Life Support. Resuscitation. 2025. PMID: 41117571.`
  },
  "post-rosc": {
    presentation: `Return of spontaneous circulation starts a second, vulnerable phase
Post-cardiac arrest syndrome: brain injury, myocardial dysfunction, systemic ischemia–reperfusion and the original precipitating cause
Expect labile blood pressure, arrhythmias, seizures (often subclinical) and temperature instability in the first 6–24 h.
Priorities: avoid secondary brain injury — no hypoxia, no hyperoxia, no hypotension, no hypo- or hypercapnia, no fever, no hypoglycemia.
Myocardial stunning typically peaks early and recovers over 24–72 h if perfusion is protected.
Continuous monitoring, arterial line and neuroprotective ventilation from the moment of ROSC.`,
    differentials: `• Ongoing cause of the arrest — sepsis, arrhythmia, metabolic, surgical (tamponade / residual lesion) still needs definitive treatment
• Post-arrest myocardial dysfunction vs ongoing distributive (septic) physiology — echo separates them
• Subclinical seizures / non-convulsive status as a cause of failure to wake
• Re-arrest from untreated electrolyte disturbance, hypoxia or tube displacement
• Raised intracranial pressure after prolonged hypoxic–ischemic injury`,
    investigations: `Continuous ECG, arterial BP, capnography, temperature; hourly urine output and neurology observations.
First tests:
- Gas with lactate trend, glucose, electrolytes
- 12-lead ECG and chest radiograph
- Echo for function and cause
EEG monitoring (continuous where available) — treat electrographic seizures, not just clinical ones.
Neuroimaging once stable (CT acutely if a cause is sought; MRI for prognostication later, not in the first hours).
Troponin, coagulation, CBC, cultures and cause-directed tests; document arrest duration and CPR quality for prognostication.`,
    treatment: `1. Titrate oxygen to SpO₂ **94–98%** — avoid both hypoxia and prolonged 100% oxygen after ROSC.
2. Ventilate to normocapnia (PaCO₂ **4.7–6.0 kPa / 35–45 mmHg**); avoid hyperventilation unless there are signs of herniation.
3. After cardiac arrest, maintain systolic BP and MAP above the 10th percentile for age
- Treat hypotension early with fluid aliquots **10 mL/kg** and vasoactive infusions (epinephrine or norepinephrine per echo phenotype)
4. Active temperature control:
- Prevent fever
- Target normothermia or controlled temperature per unit protocol for at least the first 24–72 h, with continuous core temperature monitoring and slow rewarming if cooled
5. Keep glucose in the normal range (avoid hypoglycemia absolutely); correct potassium, magnesium and calcium.
6. Treat clinical and electrographic seizures: **levetiracetam** or phenytoin per local status protocol, with EEG confirmation where possible.
7. Sedate, provide analgesia, and avoid unnecessary stimulation; involve the family early with honest, staged communication.`,
    escalation: `All post-ROSC children → care led by the PICU attending; cardiology if a cardiac cause or dysfunction is present.
Recurrent instability or refractory shock → ECMO discussion if a reversible cause remains.
Failure to wake, status epilepticus or signs of raised ICP → neurology / neurosurgery input and EEG-guided management.
Prognostication is deferred:
- No neuroprognostic conclusions before **72 h** and after confounders (sedation, temperature, metabolic) are cleared
- Involve the family and, where relevant, the organ-donation conversation only through the specialist team`,
    pitfalls: `• Leaving the child on 100% oxygen for hours after ROSC
• Accepting "permissive" hypotension — post-arrest hypotension worsens brain injury
• Missing non-convulsive seizures in a paralyzed or sedated child
• Early, overconfident prognostication in the first 24 h
• Forgetting the original cause — the sepsis, arrhythmia or surgical problem still needs treating`,
    sources: `Topjian AA et al. Pediatric Post-Cardiac Arrest Care: A Scientific Statement From the American Heart Association. Circulation. 2019.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885. — post-cardiac arrest care.
Moler FW et al. Therapeutic Hypothermia after Out-of-Hospital Cardiac Arrest in Children (THAPCA). N Engl J Med. 2015.`
  },
  "ph-crisis": {
    presentation: `Pulmonary hypertensive crisis, often within minutes:
- Acute rise in pulmonary vascular resistance
- Right ventricular failure, falling cardiac output, profound hypoxemia
Triggers: hypoxia, acidosis, pain / agitation, suctioning, intubation attempts, sepsis, and withdrawal of pulmonary vasodilator therapy.
Typical settings:
- Postoperative congenital heart disease: AVSD, TAPVR, truncus
- Persistent pulmonary hypertension of the newborn
- Chronic lung disease with pulmonary hypertension
Signs: sudden desaturation, systemic hypotension, raised CVP, bradycardia — bradycardia in a crisis is pre-terminal.
This is a "call for help and treat in parallel" emergency — minutes matter.
Pulmonary hypertension: mean pulmonary artery pressure > 20 mmHg`,
    differentials: `• Airway / ventilator problem — displaced or obstructed tube, pneumothorax: always exclude first (DOPE)
• Tamponade or residual lesion in the post-operative child
• Pulmonary embolism or acute pulmonary hemorrhage
• Sepsis / anaphylaxis causing vasodilation mistaken for a PH crisis
• Arrhythmia (JET, block) collapsing an RV-dependent circulation
• Interruption of inhaled nitric oxide or prostacyclin delivery (pump / circuit failure)`,
    investigations: `Continuous SpO₂, arterial BP and CVP trends; gas — acidosis and hypercapnia both drive PVR up.
Bedside echo: RV dilation and dysfunction, septal flattening / D-shaped LV, tricuspid regurgitation jet, effusion.
Chest radiograph and ventilator check: tube position, pneumothorax, lung volumes (over-distension also raises PVR).
Check the iNO / prostacyclin delivery system end-to-end before assuming drug failure.
CBC, electrolytes, lactate; review sedation adequacy and recent trigger events (suction, handling, line change).`,
    treatment: `1. Call for help; give **100% oxygen** and hand-ventilate if needed — oxygen is a pulmonary vasodilator; exclude a tube / ventilator problem simultaneously.
2. Deepen sedation and analgesia immediately (e.g. opioid bolus per chart) and give neuromuscular blockade
- Stop all stimulation, cluster care, no suction unless essential
3. Correct acidosis:
- Optimize ventilation to a mild respiratory alkalosis short-term and correct metabolic acidosis
- Treat hypoxia, hypercapnia, hypothermia and hypocalcemia
4. Start or maximize **inhaled nitric oxide** — typical starting dose **20 ppm** — and confirm delivery at the patient end.
5. Support the systemic circulation to protect RV coronary perfusion:
- **Norepinephrine** or vasopressin infusion per local protocol
- Avoid systemic vasodilators and avoid large fluid boluses
- Small **5–10 mL/kg** aliquots only if clearly underfilled
6. Add a second pulmonary vasodilator with the PH team. Milrinone supports the RV if systemic pressure allows.
>> Drug | Start
> Epoprostenol IV | 1–2 ng/kg/min, then raise ;; Lasts 2–5 min: never let it run out
> Treprostinil IV or SC | 1–2 ng/kg/min, then raise
> Iloprost, inhaled | 2.5 mcg a dose, 1.25 mcg in a small child ;; Up to 5 mcg, 6–9 times daily. Can cause wheeze
> Sildenafil IV | 2–4 mg/kg/day as an infusion, usually no bolus
> Sildenafil, enteral | 0.3–0.5 mg/kg (max 20 mg) a dose ;; 4 times daily under 1 year, 3 times above
- Low systemic pressure or poor V/Q match: choose an inhaled drug before an IV prostacyclin.
- Do not go above 1 mg/kg a dose of enteral sildenafil in infants: higher doses are harmful.
7. Once stabilized:
- Minimize triggers
- Pre-medicate before suction, maintain sedation, and wean iNO very slowly with a written plan
- Sildenafil, enteral or IV, helps to prevent rebound`,
    escalation: `Any PH crisis → attending intensivist and cardiology / pulmonary hypertension service immediately.
Recurrent or refractory crisis → discuss inhaled prostacyclin escalation and transfer to a specialist PH / ECMO center
VA-ECMO is the rescue for refractory RV failure
Post-operative crisis with tamponade physiology → bedside echo and surgical review for resternotomy.
Repeated crises → catheter laboratory review for residual lesions or a treatable anatomical problem.`,
    pitfalls: `• Suctioning or agitating the child during the crisis — stimulation perpetuates it
• Stopping iNO abruptly for transport or a circuit change — rebound can be fatal
• Large fluid boluses distending a failing RV and worsening septal shift
• Nitric oxide when the problem is a failing left ventricle: the lungs flood
• Dropping systemic pressure with sedative or vasodilator boluses — the RV perfuses against systemic pressure
• Missing a simple DOPE cause while escalating exotic therapy`,
    sources: `Abman SH et al. Pediatric Pulmonary Hypertension: Guidelines From the American Heart Association and American Thoracic Society. Circulation. 2015;132:2037-2099. DOI: 10.1161/CIR.0000000000000329. PMID: 26534956.
Jone PN, Ivy DD. Echocardiography in pediatric pulmonary hypertension. Front Pediatr. 2014;2:124. DOI: 10.3389/fped.2014.00124. PMID: 25429362. (Septal flattening, eccentricity index.)
Ivy D, Rosenzweig EB, Abman SH, et al. Embracing the challenges of neonatal and paediatric pulmonary hypertension (7th World Symposium on Pulmonary Hypertension, paediatric task force). Eur Respir J. 2024;64(4):2401345. DOI: 10.1183/13993003.01345-2024. PMID: 39209483.
Hansmann G, Idorn L, Melicoff E, et al. Treatment of pulmonary hypertension in infants, children and young adults. 2026 consensus statement from the European Pediatric Pulmonary Vascular Disease Network. J Heart Lung Transplant. 2026. DOI: 10.1016/j.healun.2026.01.013. PMID: 43018529. (Full text read: drug table and newborn table.)`
  },
  "duct-dependent": {
    presentation: `The neonate whose systemic or pulmonary circulation depends on a patent ductus arteriosus
Well at birth, collapsing as the duct closes, usually in the first days of life
Duct-dependent systemic (coarctation, critical aortic stenosis, HLHS): shock, acidosis, weak / absent femoral pulses, differential saturations.
Duct-dependent pulmonary (pulmonary atresia, critical pulmonary stenosis, severe Tetralogy): profound cyanosis unresponsive to oxygen, with a quiet chest.
Mixed lesions (e.g. transposition) may show cyanosis with pulmonary overcirculation.
Any shocked or deeply cyanotic neonate: suspect a duct-dependent lesion, start prostaglandin, obtain urgent echo — do not wait for the diagnosis to be proven.`,
    differentials: `• Sepsis — the great mimic; treat for both until proven otherwise
• Persistent pulmonary hypertension of the newborn — labile hypoxemia, structurally normal heart
• Primary lung disease — respiratory distress syndrome, meconium aspiration, pneumonia
• Metabolic disease / inborn error — hypoglycemia, hyperammonemia, poor feeding and encephalopathy
• Non-accidental or accidental duct closure accelerated by maternal NSAID exposure (history)
• Obstructed total anomalous pulmonary venous connection — cyanosis with pulmonary edema; prostaglandin does not fix it and surgery is urgent`,
    investigations: `Pre- and post-ductal saturations simultaneously (right hand and a foot) and four-limb blood pressures.
Gas with lactate, glucose, ionized calcium; blood culture and septic screen — antibiotics run alongside prostaglandin.
**Urgent echocardiography** — defines the lesion, ductal size and direction of flow; involve neonatal / cardiology teams immediately.
Chest radiograph — heart size and lung fields (e.g. "egg on side" in transposition, pulmonary edema in obstructed TAPVC).
Continuous temperature, ECG and saturation monitoring; prostaglandin causes apnea — airway equipment at the bedside.`,
    treatment: `1. ABCDE, oxygen titrated to the lesion once known — before diagnosis, avoid both profound hypoxia and indiscriminate 100% oxygen in a shocked neonate.
2. Start **prostaglandin E1 (alprostadil)** as an IV infusion:
>> Duct | Rate
> Closing, closed, or very poor perfusion | **0.05–0.1 mcg/kg/min** ;; Up to 0.2 if needed
> Known to be open | **0.01–0.05 mcg/kg/min**
- Once the duct is open, wean to the lowest effective dose.
3. Anticipate apnea: have intubation equipment ready; electively intubate for transport, apnea, or higher-dose infusions per local policy.
4. Expect prostaglandin side effects: apnea, fever, flushing, hypotension — treat fever by dose review before assuming sepsis alone.
5. Correct acidosis, hypoglycemia and hypocalcemia
- Cautious **10 mL/kg** fluid aliquots for poor perfusion, reassessing
- Duct-dependent systemic lesions are prone to pulmonary overcirculation once the duct opens
6. Single-ventricle or duct-dependent systemic physiology:
- Target saturations **75–85%**
- Avoid hyperoxia and hyperventilation: they increase pulmonary overcirculation
- Keep hemoglobin adequate
7. Arrange urgent transfer to a cardiac center — prostaglandin buys time; it is not the treatment.`,
    escalation: `Immediate neonatal and pediatric cardiology involvement; transfer to a cardiac surgical center as soon as prostaglandin is running.
Deterioration despite prostaglandin:
- Check the infusion is actually running: line, dose, access.
- Escalate the dose within range.
- Re-image: consider obstructed TAPVC or a restrictive atrial septum. Transposition may need urgent balloon atrial septostomy.
Refractory shock / acidosis → PICU, inotropic support and ECMO-center discussion for the peri-operative period.
Never delay prostaglandin for a lumbar puncture, imaging queue or transfer paperwork.`,
    pitfalls: `• Waiting for echo confirmation before starting prostaglandin in a collapsing neonate
• Missing apnea after starting the infusion — the classic, predictable side effect
• Flooding a systemic duct-dependent lesion with 100% oxygen and large fluid volumes once the duct opens
• Attributing prostaglandin fever to sepsis alone, or sepsis to prostaglandin alone — cover both
• Stopping the infusion during transfer or line change — the duct can close within minutes`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.
British National Formulary for Children (BNFc) — alprostadil (prostaglandin E1) monograph / product licence.`
  }
});
