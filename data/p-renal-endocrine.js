/* Phase 2 content: Renal, fluids, electrolytes, endocrine & metabolic */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "aki-crrt": {
    presentation: `Acute kidney injury:
- Rising creatinine, oliguria or anuria, fluid overload, acidosis and electrolyte disturbance
- Often secondary to sepsis, hypoperfusion, nephrotoxins or post-cardiac surgery
Severity markers: fluid overload **>10%**, refractory hyperkalemia or acidosis, uremic symptoms, and oliguria **<0.5 mL/kg/h for 6–12 h**.
Stage with KDIGO: stage 1 creatinine 1.5–1.9× baseline, stage 2 2–2.9×, stage 3 ≥3×, ≥354 micromol/L, dialysis, or urine output <0.3 mL/kg/h for 24 h.
ABCDE first — treat shock and hypoxemia; oliguria in a shocked child is usually pre-renal until perfusion is restored.`,
    differentials: `• Pre-renal: hypovolemia, sepsis, low cardiac output, capillary leak
• Intrinsic: acute tubular necrosis, hemolytic uremic syndrome, glomerulonephritis, interstitial nephritis
• Nephrotoxic drugs: aminoglycosides, vancomycin, NSAIDs, ACE inhibitors, contrast
• Rhabdomyolysis and tumor lysis syndrome
• Post-renal: obstruction, obstructed or malpositioned urinary catheter — exclude first
• Cardiorenal syndrome and hepatorenal physiology in multi-organ failure`,
    investigations: `Bedside: strict fluid balance, hourly urine output, daily weights, cumulative fluid overload %.
Urea, creatinine, electrolytes, bicarbonate, calcium, phosphate, magnesium, CBC, blood gas; urinalysis and urine microscopy.
Creatine kinase, urate and LDH if pigment injury or tumor lysis is suspected.
Renal tract ultrasound with Doppler — size, echogenicity, obstruction, perfusion.
Drug levels (vancomycin, aminoglycoside) and a full nephrotoxin medication review.
Fluid responsiveness and cardiac function: clinical perfusion ± echocardiography before further boluses.`,
    treatment: `1. Restore perfusion:
- **0.9% sodium chloride or balanced crystalloid 10–20 mL/kg** bolus for hypoperfusion
- Reassess — stop bolusing once fluid-unresponsive or overloaded
2. Stop or dose-adjust all nephrotoxins; adjust renally cleared drug doses.
3. Catheterize, treat obstruction, and give nothing nephrotoxic by default.
4. Fluid-restrict to insensible losses plus urine output once euvolemic; concentrate feeds and infusions, remove maintenance fluid creep.
5. Treat complications: hyperkalemia, acidosis, hyperphosphatemia per their pathways; avoid bicarbonate purely for a number.
6. Diuretics only for fluid overload with residual renal function:
- **Furosemide 1 mg/kg IV (max 40 mg)**, then infusion if responsive
- Never to "convert" oliguria
7. Optimize nutrition early with dietetics; avoid protein restriction.
8. Plan renal replacement early if indications are emerging — do not delay until decompensation.`,
    escalation: `Escalate to PICU and nephrology for KDIGO stage 3, fluid overload **>10–20%**, or any refractory complication.
CRRT indications — AEIOU: severe refractory Acidosis, Electrolyte disturbance (hyperkalemia), Ingestions dialyzable, fluid Overload unresponsive to diuretics, Uremic complications (encephalopathy, pericarditis).
Also start for hyperammonemia, severe tumor lysis, and to permit nutrition/fluids in established oliguric failure.
Modality: CVVHDF is usual in hemodynamically unstable children; peritoneal dialysis is an option in small infants and post-cardiac surgery.
Transfer to a center with pediatric nephrology/CRRT if not available on site.`,
    pitfalls: `• Repeated fluid boluses into established fluid overload — reassess responsiveness every time
• Continuing nephrotoxins or unadjusted drug doses "until the level comes back"
• Furosemide used to postpone inevitable CRRT while overload climbs
• Missing an obstructed catheter or urinary obstruction — the reversible cause
• Creatinine lagging behind real GFR loss; a "normal" creatinine in a low-muscle-mass child can still be AKI
• Contrast or imaging delayed unnecessarily — treat the patient with concurrent renal protection`,
    sources: `Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844.`
  },
  "severe-dehydration": {
    presentation: `Severe dehydration, usually from gastroenteritis, ≥10% fluid loss:
- Lethargy, sunken eyes and fontanelle, absent tears, dry mucous membranes
- Prolonged capillary refill, weak pulse, hypotension
- Oliguria
Hypovolemic shock: tachycardia, cold peripheries, mottling, altered consciousness — hypotension is a late, pre-arrest sign.
Monitor for hypernatremic dehydration, where clinical signs underestimate the deficit and perfusion appears preserved.
ABCDE and vascular access immediately; weigh the child — weight is the basis of every calculation.`,
    differentials: `• Gastroenteritis — viral, bacterial, toxin-mediated
• Sepsis presenting with poor perfusion and GI losses
• Diabetic ketoacidosis — dehydration with acidosis and polyuria
• Surgical abdomen: obstruction, intussusception, appendicitis, malrotation/volvulus
• Burns, diabetes insipidus, adrenal crisis — non-GI fluid losses
• Dengue and other capillary-leak states are covered in their own pathway`,
    investigations: `Bedside: weight, capillary glucose, blood gas with lactate and electrolytes — do not delay resuscitation for results.
Sodium, potassium, urea, creatinine, calcium; hypernatremia changes the correction speed.
CBC, CRP, cultures and stool studies if febrile, bloody stool or sepsis is suspected.
Urine output and urinalysis once catheterized or voiding.
Reassess deficit clinically after each bolus — capillary refill, heart rate, mental state, urine output.`,
    treatment: `1. Shock: **balanced crystalloid or 0.9% sodium chloride 20 mL/kg IV/IO** rapidly; reassess and repeat **20 mL/kg** if shock persists.
- Balanced crystalloid is an appropriate first choice.
2. After **40–60 mL/kg** without response, treat as refractory shock — assess for sepsis, blood loss or another cause, and involve PICU.
3. Replace the remaining deficit over **24 h**, or 48 h if hypernatremic, plus maintenance and ongoing losses
- Usually 0.9% sodium chloride, with potassium once urine is passed
4. Start oral/NG rehydration as soon as tolerated: oral rehydration solution **75 mL/kg over 4 h** for moderate dehydration, small frequent volumes.
5. Replace ongoing losses mL-for-mL with oral rehydration solution where possible.
6. Correct hypoglycemia and potassium deficits; add potassium only after urine output is confirmed.
7. Recheck electrolytes and gas at 4–6 h and after any rapid sodium shift.`,
    escalation: `Escalate to PICU for shock needing >40–60 mL/kg, altered consciousness, severe electrolyte disturbance, hypernatremia, AKI, or age <3 months with severe dehydration.
Surgical review urgently for bilious vomiting, abdominal distension, blood per rectum or peritonism.
Severe malnutrition: go slower and follow WHO principles, oral or NG first.`,
    pitfalls: `• Under-resuscitating shock while waiting for blood results
• Rapid correction of hypernatremic dehydration — seizures and cerebral edema; target sodium fall ≤0.5 mmol/L/h
• Adding potassium before urine output is established
• Using hypotonic fluids for deficit replacement
• Missing DKA, sepsis or a surgical abdomen behind "gastroenteritis"
• Estimating weight instead of weighing — every dose and volume depends on it`,
    sources: `Florez ID, Sierra J, Pérez-Gaxiola G. Balanced crystalloid solutions versus 0.9% saline for treating acute diarrhoea and severe dehydration in children. Cochrane Database Syst Rev. 2023;5(5):CD013640. DOI: 10.1002/14651858.CD013640.pub2. PMID: 37196992.
Maitland K, Ouattara SM, Sainna H, et al. Intravenous Rehydration for Severe Acute Malnutrition with Gastroenteritis. N Engl J Med. 2025;393(13):1257-1268. DOI: 10.1056/NEJMoa2505752. PMID: 40513026.
World Health Organization. Pocket Book of Hospital Care for Children. 2nd ed. WHO, 2013 — dehydration, Plan C and oral rehydration.
National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital. NICE Guideline NG29. 2015.`
  },
  "hyperkalemia": {
    presentation: `Hyperkalemia is a membrane emergency: potassium **>5.5 mmol/L** is abnormal, **>6.5 mmol/L** or any ECG change demands immediate treatment.
ECG progression: peaked T waves → flattened P waves and prolonged PR → wide QRS → sine wave → VF/asystole.
Causes cluster in AKI, hemolysis, tumor lysis, rhabdomyolysis, DKA, acidosis and potassium-raising drugs.
Confirm it is real (hemolyzed sample) but never delay treatment if the ECG is abnormal. ABCDE, continuous ECG monitoring, IV access.`,
    differentials: `• Hemolyzed or fist-clenched sample — pseudohyperkalemia; repeat on a free-flowing sample
• Acute kidney injury and chronic kidney disease
• Tumor lysis syndrome and rhabdomyolysis
• Hemolysis, transfusion of old blood, massive tissue injury
• Acidosis of any cause, including DKA
• Drugs: ACE inhibitors, potassium-sparing diuretics, trimethoprim, potassium supplements, succinylcholine in at-risk children
• Adrenal insufficiency`,
    investigations: `Continuous ECG — the ECG determines urgency better than the potassium value alone.
Repeat potassium on blood gas (non-hemolyzed) plus sodium, calcium, magnesium, phosphate, urea, creatinine.
Glucose before and after insulin therapy; acid–base status.
Creatine kinase, urate, LDH if tumor lysis or rhabdomyolysis is possible.
Review every potassium source: fluids, feeds, TPN, drugs, transfusions.
Urine output and renal function to plan definitive potassium removal.`,
    treatment: `1. Stop all potassium intake; continuous ECG monitoring; treat the underlying cause in parallel.
2. Membrane stabilization if ECG changes or K **>6.5 mmol/L**: **calcium gluconate 10% 60 mg/kg IV (0.6 mL/kg, max 3 g)** over 5–10 min; may repeat once.
3. Shift potassium into cells, over 30 min:
- **Insulin (soluble) 0.1 unit/kg IV (max 5 units)**
- with **glucose 0.5 g/kg (D10% 5 mL/kg, max 25 g)**
- Check glucose every hour for at least 6 h.
4. **Salbutamol nebulized 2.5 mg (<25 kg) or 5 mg (≥25 kg)**; IV salbutamol is an alternative in PICU with monitoring.
5. **Sodium bicarbonate 1–2 mmol/kg IV (max 50 mmol)** only if significant metabolic acidosis coexists.
6. Remove potassium: a potassium binder (patiromer or sodium/calcium polystyrene sulfonate per local formulary), loop diuretic if urine output is preserved.
7. Recheck potassium and glucose 1–2 h after treatment and after any rebound.`,
    escalation: `Escalate to PICU for K >6.5 mmol/L, ECG changes, AKI, or need for IV salbutamol/insulin infusion.
Urgent nephrology: dialysis or CRRT for refractory hyperkalemia, anuria, tumor lysis or fluid overload preventing medical therapy.
Cardiac arrest with suspected hyperkalemia: prolonged CPR, repeated calcium, and emergent dialysis discussion — do not stop early.`,
    pitfalls: `• Treating a hemolyzed number — or dismissing a real one as hemolysis without a repeat
• Calcium given but no shifting or removal therapy — the effect lasts 30–60 min only
• Hypoglycemia after insulin–dextrose, especially in small children — monitor for hours
• Rapid IV calcium push, or calcium and bicarbonate through the same line (precipitation)
• Forgetting hidden potassium in fluids, feeds and drugs
• Rebound hyperkalemia once shifting agents wear off — schedule the recheck`,
    sources: `Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.
Kidney Disease: Improving Global Outcomes (KDIGO). KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012.`
  },
  "hyponatremia-siadh": {
    presentation: `Hyponatremia (<135 mmol/L) is usually dilutional or depletional
Symptoms track speed of fall more than the number
Headache, vomiting, irritability, then seizures and coma, typically <125 mmol/L or with a rapid drop
SIADH: euvolemic, concentrated urine, high urine sodium, driven by CNS/pulmonary disease, pain, nausea and drugs.
Diabetes insipidus is the mirror image: polyuria, polydipsia and rising sodium — central (ADH deficiency) or nephrogenic (ADH resistance).
Assess volume status first; it determines whether the treatment is restriction or replacement. ABCDE for any symptomatic child.`,
    differentials: `• SIADH: meningitis/encephalitis, pneumonia, head injury, post-operative state, carbamazepine, SSRIs
• Hypovolemic losses: gastroenteritis, diuretics, salt-wasting, adrenal insufficiency, cerebral salt wasting
• Fluid overload states: cardiac, hepatic, nephrotic, AKI
• Pseudohyponatremia: hyperglycemia (correct sodium for glucose), hyperlipidemia, hyperproteinemia
• Central DI: pituitary surgery, trauma, tumors, hypoxic injury, meningitis
• Nephrogenic DI: lithium, hypercalcemia, inherited forms; also psychogenic polydipsia (hyponatremia, dilute urine)`,
    investigations: `Paired serum and urine osmolality and urine sodium — the single most discriminating test set.
Sodium, potassium, urea, creatinine, glucose, calcium; corrected sodium in hyperglycemia.
TSH and morning cortisol if SIADH is unexplained — exclude hypothyroidism and adrenal insufficiency.
Fluid balance, daily weights, and urine output rate (DI: >4 mL/kg/h of dilute urine).
In DI: serum sodium and osmolality rising with urine osmolality <300 mOsm/kg supports the diagnosis; MRI pituitary for central DI.
Recheck sodium every 2–4 h during active correction.
Cerebral salt wasting (CSW) or SIADH? Both give hyponatremia, high urine sodium, concentrated urine and low serum urate.
>> Parameter | CSW | SIADH
> Volume | Low, with weight loss | Normal
> Fluid balance | Negative, with polyuria | Not negative
> Setting | CNS injury or surgery | Many triggers
> Urate once sodium is corrected | Stays low, urate excretion stays high | Both return to normal
- When in doubt, volume status and fluid balance decide.`,
    treatment: `1. Symptomatic hyponatremia (seizures, coma): **3% sodium chloride 3–5 mL/kg IV over 10–15 min (max 150 mL)**; repeat once if the seizure or coma persists.
- Target an acute rise of 4–6 mmol/L, no more
2. Limit total correction to **≤8–10 mmol/L in 24 h** to avoid osmotic demyelination.
3. SIADH: fluid restrict to **50–70% of maintenance**, treat the cause, stop offending drugs; oral salt ± loop diuretic only with specialist advice.
4. Hypovolemic hyponatremia:
- Replace with **0.9% sodium chloride 10–20 mL/kg**, then isotonic maintenance
- Monitor for over-rapid correction once ADH switches off
5. Central DI: replace the free-water deficit — deficit (L) = 0.6 × weight (kg) × (Na/140 − 1) — given as enteral water or D5W over 24–48 h.
6. Central DI, with endocrinology:
>> Drug | Dose
> Vasopressin infusion | Start **0.5 milliunits/kg/h IV**, titrate to urine 1–2 mL/kg/h
> [0-12] Desmopressin IV or SC, under 12 years | 0.1–1 mcg a **day** in 1–2 doses, not per kg
> [12-] Desmopressin IV or SC, from 12 years | 2–4 mcg a **day** in 2 doses
7. Recheck sodium 2–4 hourly and adjust water/ADH therapy to keep the fall ≤0.5 mmol/L/h in hypernatremia.
8. Cerebral salt wasting:
- Replace volume and salt
- Isotonic saline to restore euvolemia plus ongoing urinary salt losses, with enteral salt supplements as advised by nephrology
- Mineralocorticoid therapy is specialist-guided
- Do NOT fluid-restrict`,
    escalation: `Escalate to PICU for symptomatic hyponatremia, sodium <125 mmol/L, seizures, DI with sodium >150 mmol/L, or any need for 3% saline or a vasopressin infusion.
Nephrology and endocrinology involvement for SIADH refractory to restriction, cerebral salt wasting, and all new central DI.
Neurosurgical/endocrine work-up for a pituitary or hypothalamic cause of DI.`,
    pitfalls: `• Correcting chronic hyponatremia faster than 8–10 mmol/L/day — osmotic demyelination
• Giving hypotonic maintenance fluids to a child with SIADH or post-operative ADH excess
• Treating the sodium number in an asymptomatic child with hypertonic saline
• Missing adrenal insufficiency or hypothyroidism behind "SIADH"
• In DI, replacing urine losses with isotonic fluid — sodium climbs further; losses are free water
• Stopping desmopressin/vasopressin without a plan — rebound polyuria and hypernatremia
• Fluid-restricting cerebral salt wasting as if it were SIADH — CSW needs salt and volume replacement; restriction deepens hypovolemia and cerebral risk`,
    sources: `Maesaka JK, Gupta S, Fishbane S. Cerebral salt-wasting syndrome: does it exist? Nephron. 1999;82(2):100-9. DOI: 10.1159/000045384. PMID: 10364700 (abstract read).
Saba L, Hanna C, Creo AL. Updates in hyponatremia and hypernatremia. Curr Opin Pediatr. 2024;36(2):219-227. DOI: 10.1097/MOP.0000000000001324. PMID: 38174733.
Spasovski G et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia (European Society of Endocrinology / ERA-EDTA / ESICM). Nephrol Dial Transplant. 2014;29 Suppl 2:i1-i39. DOI: 10.1093/ndt/gfu040. PMID: 24569496.
National Institute for Health and Care Excellence. Intravenous fluid therapy in children and young people in hospital. NICE Guideline NG29. 2015.`
  },
  "rhabdomyolysis": {
    presentation: `Muscle breakdown releasing myoglobin, potassium, phosphate and urate:
- Muscle pain and weakness
- Dark brown urine
- Creatine kinase typically >5× the upper limit, often >5,000 units/L
Complications: AKI from myoglobin and hypovolemia, hyperkalemia, hypocalcemia early then hypercalcemia in recovery, compartment syndrome, DIC.
Causes in PICU: prolonged seizures, viral myositis, trauma/crush, extreme exertion, malignant hyperthermia, neuroleptic malignant syndrome, metabolic myopathies.
ABCDE, large-bore access, and start fluids early — urine output is the treatment target.`,
    differentials: `• Viral myositis (influenza) and benign acute childhood myositis
• Trauma, crush injury, prolonged immobilization or seizures/status epilepticus
• Malignant hyperthermia and neuroleptic malignant syndrome — hyperthermia, rigidity
• Inherited metabolic disease: fatty-acid oxidation defects, glycogen storage disease, mitochondrial disease
• Drugs and toxins: statins, antipsychotics, recreational drugs, envenomation
• Severe electrolyte disturbance (hypokalemia, hypophosphatemia) causing muscle injury
• Hemolysis or glomerulonephritis mimicking pigmenturia — dipstick blood positive with no red blood cells suggests myoglobin`,
    investigations: `Creatine kinase trend — peak and fall guide duration of therapy.
Electrolytes including potassium, calcium, phosphate, magnesium; urea, creatinine, bicarbonate/blood gas.
Urinalysis: dipstick blood positive with few red blood cells on microscopy; urine pH and output.
CBC, coagulation, liver function tests (AST from muscle), urate, LDH.
ECG if potassium is abnormal; compartment pressures if a limb is tense or painful.
Consider metabolic work-up and toxicology in recurrent or unexplained cases.`,
    treatment: `1. Aggressive isotonic fluids immediately: **0.9% sodium chloride or balanced crystalloid 20 mL/kg** bolus, then a high-rate infusion titrated to urine output.
2. Target urine output **2–3 mL/kg/h** until creatine kinase is clearly falling and urine clears; this usually means 1.5–2× maintenance
- Recalculate as CK falls
3. Catheterize for accurate hourly urine output; monitor for fluid overload, especially if AKI develops.
4. Treat hyperkalemia and other electrolyte emergencies per their pathways; correct symptomatic hypocalcemia only — calcium deposits in injured muscle.
5. Do NOT give routine bicarbonate or mannitol — no proven benefit over fluids; reserve bicarbonate for severe acidosis or as part of hyperkalemia therapy.
6. Stop causative drugs, treat seizures/infection/hyperthermia, and give analgesia.
7. Fasciotomy assessment for compartment syndrome — fluids do not treat a closed compartment.`,
    escalation: `Escalate to PICU for CK rising despite fluids, AKI, hyperkalemia, oliguria, compartment syndrome or an underlying hyperthermic syndrome.
Nephrology early for established AKI; CRRT for standard indications — CRRT does not meaningfully clear myoglobin, so it is not started for CK alone.
Surgical review for compartment syndrome; metabolic team for recurrent episodes.`,
    pitfalls: `• Waiting for the CK result before starting fluids — start on clinical suspicion
• A fixed maintenance rate instead of titrating to a urine output target
• Routine bicarbonate/mannitol adding sodium load and harm without benefit
• Treating early hypocalcemia reflexively — it rebounds as hypercalcemia in recovery
• Missing compartment syndrome in a sedated or non-communicative child
• Missing the trigger: ongoing seizures, a causative drug, or an undiagnosed metabolic myopathy`,
    sources: `Zaki HA, Elmelliti H, Malik WA, et al. Pediatric rhabdomyolysis: a systematic review and meta-analysis of etiologies, management, and outcomes. BMC Pediatr. 2025;25(1):866. DOI: 10.1186/s12887-025-06081-x. PMID: 41146051.
Kidney Disease: Improving Global Outcomes (KDIGO). KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012 — pigment-associated AKI principles.`
  },
  "dka": {
    presentation: `Diabetic ketoacidosis: hyperglycemia >11 mmol/L, pH <7.3 or bicarbonate <18 mmol/L, with ketonemia/ketonuria — in known or new type 1 diabetes.
Severity: mild pH <7.3 or bicarbonate <18, moderate <7.2 or <10, severe <7.1 or <5.
Signs: dehydration, Kussmaul breathing, abdominal pain, vomiting, somnolence; it can mimic gastroenteritis or an acute abdomen.
Cerebral edema is the main life-threatening complication, usually in the first 12 h of treatment:
- Headache, falling GCS, pupillary change
- Bradycardia with hypertension`,
    differentials: `• Hyperosmolar hyperglycemic state — extreme hyperglycemia, minimal ketosis, more common in type 2 diabetes
• Sepsis or pneumonia driving decompensation of known diabetes
• Gastroenteritis or surgical abdomen mimicking DKA pain and vomiting
• Salicylate poisoning, lactic acidosis, uremic acidosis — acidosis without ketones
• Starvation or alcoholic ketosis (adolescents) with normal/hypoglycemia
• Euglycemic DKA — SGLT2 inhibitors, pregnancy, prolonged fasting`,
    investigations: `Bedside: capillary glucose and blood ketones (beta-hydroxybutyrate), blood gas, GCS and neurology chart.
Sodium (corrected for glucose), potassium, urea, creatinine, osmolality, phosphate, calcium, magnesium.
CBC, CRP, cultures, urinalysis — identify the precipitant; infection screen in every new presentation.
ECG if potassium is abnormal; continuous monitoring in severe DKA.
Hourly glucose, 2–4 hourly gases/electrolytes and ketones until resolution (any one: pH >7.3, bicarbonate >18, blood ketones <1 mmol/L, or a normal anion gap).
HbA1c and diabetes autoantibodies in new diagnoses, before insulin if possible.`,
    treatment: `1. Resuscitate:
- **0.9% sodium chloride 10–20 mL/kg (max 1,000 mL) over 20–30 min**. Repeat if perfusion is still poor.
- In shock: 10–20 mL/kg (max 1,000 mL) at a time in the first hour, antibiotics, early vasoactive drug
2. Replace deficit plus maintenance evenly over **24–48 h** with 0.45–0.9% sodium chloride. If sodium needs to change, change the sodium in the fluid, not the rate.
3. Start insulin only after fluids have begun (≥1 h): **insulin (soluble) infusion 0.05–0.1 unit/kg/h** — 0.1 is usual
- 0.05 for mild to moderate DKA or under 5 years
- **No insulin bolus**
4. Potassium, by serum K⁺:
>> K⁺, mmol/L | Action
> Below 3.0 | **Hold insulin.** Replace K⁺ up to **0.5 mmol/kg/h (max 40 mmol/h)**, with ECG monitoring. Recheck every 30–60 min
> 3.0–3.4 at arrival | **Hold insulin until 3.5.** Replace K⁺ as above
> 3.0–3.4 on treatment | Replace K⁺. Reduce insulin if K⁺ has not risen in 1 h
> 3.5–5.4 | **Potassium 40 mmol/L** in the fluids. Insulin runs
> 5.5 or more, or anuria | No potassium yet. Recheck every hour
- More than 40 mmol/L via central line only.
- Part of the potassium can be potassium phosphate. Treat phosphate below **0.48 mmol/L (1.5 mg/dL)** even without symptoms.
5. Add dextrose (5%, up to 10–12.5%) when glucose falls to **17 mmol/L (300 mg/dL)** or falls faster than 5 mmol/L/h — keep insulin running to clear ketones.
6. Cerebral edema: elevate the head of the bed, call PICU, and keep a normal blood pressure without extra fluid. Give one of these immediately, over 10–15 min; repeat after 30 min if there is no effect:
- **mannitol 20% 0.5–1 g/kg IV (max 100 g)**
- **3% sodium chloride 2.5–5 mL/kg (max 250 mL)**
7. No bicarbonate, unless there is life-threatening hyperkalemia, pH below 6.9 with hemodynamic instability, or severe AKI with refractory acidosis.
8. Moving to SC insulin, once acidosis has cleared and the child can drink:
- Best: long-acting insulin **at least 4 h before** the infusion stops.
- If both are given at the end: rapid-acting insulin with a meal, 15–30 min before stopping.
- Pump: restart it 1 h before stopping. No long-acting insulin then.`,
    escalation: `Admit to PICU or intermediate care for any of:
- pH <7.1, PaCO₂ <21 mmHg, or low oxygen saturation
- GCS <12 or falling
- Age <5 years
- BUN >20 mg/dL (7.1 mmol/L), osmolality >320 mOsm/kg
- Potassium <3.5 or >5.5 mmol/L
- Failure to improve
Any sign of cerebral edema: immediate treatment on the spot, PICU, urgent CT head after stabilization, neurosurgical awareness.
Endocrinology involved from diagnosis in every case; follow the local protocol.`,
    pitfalls: `• Insulin bolus or insulin before fluids and potassium are known
• Pushing the corrected sodium up. Measured sodium should rise as glucose falls; corrected sodium should stay normal or fall slowly
• Stopping insulin when glucose normalizes while ketones persist — add dextrose instead
• Missing cerebral edema because headache and somnolence are attributed to "just DKA"
• Omitting potassium once urine output is established — total body potassium is depleted even with a normal serum level
• Treating abdominal pain surgically before correcting DKA — and missing true appendicitis once DKA resolves`,
    sources: `Glaser N, Novoa-Medina Y, Alonso GT, et al. ISPAD Clinical Practice Consensus Guidelines 2026: Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State. Horm Res Paediatr. 2026. DOI: 10.1159/hrp/adaag078. PMID: 43131056.
National Institute for Health and Care Excellence. Diabetes (type 1 and type 2) in children and young people. NICE Guideline NG18. 2015 (updated).`
  },
  "hypoglycemia": {
    presentation: `Hypoglycemia:
- Glucose <3.0 mmol/L, or any low value with symptoms
- In PICU consider sepsis, liver failure, adrenal crisis, hyperinsulinism and inborn errors, not just missed feeds
Signs: jitteriness, poor feeding and apnea in infants; diaphoresis, pallor, irritability, then seizures and coma at any age.
Neonates and infants have minimal glycogen stores and decompensate rapidly.
Treat first if symptomatic — but take the critical sample in the same minute if it does not delay glucose.
ABCDE, bedside glucose on any encephalopathic or seizing child`,
    differentials: `• Hyperinsulinism: congenital, insulin overdose, sulfonylurea ingestion, post-fundoplication dumping
• Adrenal crisis / hypopituitarism — cortisol and growth hormone deficiency
• Sepsis, liver failure, severe malnutrition
• Inborn errors: glycogen storage disease, fatty-acid oxidation defects, galactosemia
• Ketotic hypoglycemia of childhood — morning, intercurrent illness, ketones present
• Drugs and toxins: beta-blockers, ethanol, salicylates; factitious insulin administration in adolescents`,
    investigations: `Critical sample before treatment, if safe:
- Glucose, insulin, C-peptide, ketones (beta-hydroxybutyrate), free fatty acids
- Cortisol, growth hormone
- Lactate, ammonia, blood gas
Urine ketones and toxicology; save serum and urine for metabolic studies.
Detectable insulin with low ketones and low free fatty acids = hyperinsulinism until proven otherwise.
Liver function, coagulation if liver failure is possible.
Glucose requirement: a glucose infusion rate >8 mg/kg/min to maintain normoglycemia strongly suggests hyperinsulinism.
Rebound/recurrence pattern and timing relative to feeds, fasting and illness.`,
    treatment: `1. Conscious and safe to swallow: fast-acting oral carbohydrate; recheck in 15 min.
2. IV treatment, 10% dextrose by age. Recheck glucose in 15 min and repeat once if still low:
>> Age | 10% dextrose IV
> [0-0.0767] Newborn, first 28 days | **2 mL/kg** (0.2 g/kg) ;; Then an infusion at 5–8 mg/kg/min
> [0.0767-] From 28 days | **5 mL/kg (max 250 mL)** (0.5 g/kg)
3. No IV access: **glucagon 0.03 mg/kg IM (max 1 mg)**.
- Simple dose: about 0.5 mg under 20 kg, 1 mg from 20 kg.
- Ineffective with depleted glycogen stores: starvation, liver failure, glycogen storage disease.
4. Follow with a maintenance glucose infusion, typically D10% at maintenance rate; calculate and chart the glucose infusion rate.
5. Persistent or recurrent hypoglycemia:
- Escalate the infusion rate/concentration (central access for >12.5% dextrose) and treat the cause
- **Hydrocortisone 2 mg/kg IV (max 100 mg)** if adrenal insufficiency is possible
6. Confirmed hyperinsulinism:
- Diazoxide and octreotide only with endocrinology/metabolic guidance
- Frequent feeds and uncooked cornstarch are ward measures, not rescue therapy
7. Recheck glucose every 15 min until stable, then hourly — one bolus is never the whole treatment.`,
    escalation: `Escalate to PICU for coma or seizures from hypoglycemia, need for high-concentration dextrose or a glucose infusion rate >8 mg/kg/min, or an undiagnosed cause.
Endocrinology and metabolic teams for hyperinsulinism, suspected inborn errors and recurrent episodes.
Any hypoglycemic seizure: neuroprotective care, EEG/neuroimaging per course, and safeguarding review if insulin administration is unexplained.`,
    pitfalls: `• Using D25% or D50% in children — rebound hypoglycemia and vein injury; D10% is the standard
• Treating without taking the critical sample — the diagnostic window closes with the bolus
• Relying on glucagon when glycogen stores are depleted
• A single bolus with no follow-on infusion — recurrence within the hour
• Missing adrenal crisis or sepsis behind recurrent hypoglycemia
• Attributing every hypoglycemia in a diabetic child to insulin and missing a second cause`,
    sources: `Karges B et al. ISPAD Clinical Practice Consensus Guidelines 2026: Assessment and management of hypoglycemia in children and adolescents with diabetes. Horm Res Paediatr. 2026. DOI: 10.1159/hrp/adaag077. PMID: 43094204.`
  },
  "adrenal-crisis": {
    presentation: `Adrenal crisis:
- Acute cortisol deficiency causing refractory hypotensive shock, hypoglycemia, hyponatremia, hyperkalemia and acidosis
- The shock does not respond to fluids and catecholamines until steroid is given
At risk:
- Known adrenal insufficiency, congenital adrenal hyperplasia, pituitary disease
- Steroid dependence or abrupt steroid withdrawal
- Waterhouse–Friderichsen syndrome in meningococcal sepsis
Clues: hyperpigmentation, vitiligo, salt craving, vomiting and abdominal pain, unexplained hypoglycemia.
Do not wait for a cortisol result — treat on suspicion. ABCDE, glucose check, steroids early.`,
    differentials: `• Septic shock of any cause — crisis and sepsis often coexist; treat both
• Hypovolemic and cardiogenic shock unresponsive to standard resuscitation
• DKA and other metabolic crises with shock and acidosis
• Anaphylaxis refractory to epinephrine
• Hypopituitarism from pituitary apoplexy, surgery or trauma
• Salt-wasting congenital adrenal hyperplasia presenting in the first weeks of life`,
    investigations: `Take blood BEFORE steroids if it costs no time: cortisol, ACTH, glucose, electrolytes, renin and aldosterone, 17-hydroxyprogesterone in infants.
Blood gas, lactate, CBC, CRP, cultures — systematically investigate for a precipitating infection.
ECG if hyperkalemia is present.
A low or "normal" cortisol in a shocked child is inappropriate — interpret against the stress, not the reference range.
Short Synacthen test is a later, planned investigation — never a reason to delay treatment doses.
Imaging only after stabilization, directed at the precipitant.`,
    treatment: `1. **Hydrocortisone 2 mg/kg IV (max 100 mg)** immediately — do not delay for testing.
2. Resuscitate: **0.9% sodium chloride 20 mL/kg** bolus, repeated as needed for shock.
3. Correct hypoglycemia: **D10% 5 mL/kg IV (0.5 g/kg, max 250 mL)**, then a dextrose-containing maintenance infusion.
4. Continue hydrocortisone at stress dosing: **50–100 mg/m²/day divided every 6 h** (or per endocrinology), tapering as the child recovers.
5. Treat hyperkalemia and acidosis by their pathways; most electrolyte disturbance resolves with corticosteroid, sodium and fluid replacement.
6. Start broad-spectrum antibiotics and full septic shock therapy if infection is possible — assume both diagnoses.
7. High-dose hydrocortisone provides mineralocorticoid activity; add fludrocortisone only on endocrine advice once doses fall.`,
    escalation: `Escalate to PICU for any adrenal crisis: refractory shock, hypoglycemia, or need for vasoactive support alongside steroids.
Endocrinology involved in every case for ongoing dosing, sick-day planning and diagnostic work-up.
If meningococcemia is possible, follow the sepsis pathway in full, including public-health notification and contacts prophylaxis per local policy.`,
    pitfalls: `• Waiting for a cortisol level or Synacthen test before giving hydrocortisone
• Fluid- and catecholamine-refractory shock worked up for hours before anyone thinks of steroids
• Dexamethasone substituted casually — it lacks mineralocorticoid effect; if used to allow later testing, agree it with endocrinology
• Hypoglycemia missed or under-treated — check glucose in every shocked child
• Steroids stopped abruptly after the crisis — taper and give the family a sick-day/emergency plan
• Missing the infant with salt-wasting CAH labeled as gastroenteritis or sepsis`,
    sources: `Bornstein SR et al. Diagnosis and Treatment of Primary Adrenal Insufficiency: An Endocrine Society Clinical Practice Guideline. J Clin Endocrinol Metab. 2016;101:364-389. DOI: 10.1210/jc.2015-1710. PMID: 26760044.
Weiss SL, Peters MJ, Oczkowski SJW, et al. Surviving Sepsis Campaign International Guidelines for the Management of Sepsis and Septic Shock in Children 2026. Pediatr Crit Care Med. 2026;27(4):379-434. DOI: 10.1097/PCC.0000000000003927. PMID: 41869844. — hydrocortisone in catecholamine-refractory shock.
McKenna M, McBay-Doherty R, Heffernan E, et al. Emergency and perioperative management of adrenal insufficiency in children and young people: BSPED consensus guidelines. Arch Dis Child Educ Pract Ed. 2024;109(3):127-130. DOI: 10.1136/archdischild-2023-325725. PMID: 38307712. (Newer edition. Only the abstract could be read, so no dose here was changed from it.)`
  },
  "hyperammonemia": {
    presentation: `Hyperammonemia is a neurotoxic emergency:
- Ammonia above 150 micromol/L in a neonate or above 100 micromol/L in an older child needs same-hour action
- Level plus encephalopathy grade the urgency
Signs: poor feeding, vomiting, lethargy, hyperventilation (respiratory alkalosis), irritability, then seizures, coma and cerebral edema.
Triggers: urea cycle defects, organic acidemias, fatty-acid oxidation defects, liver failure, valproate, and catabolic stress (infection, surgery, GI bleed, steroids).
Treatment is time-critical — neurological injury depends on duration of coma and peak ammonia. ABCDE, stop feeds, call metabolic team immediately.`,
    differentials: `• Urea cycle defects — ornithine transcarbamylase deficiency is the most common; family history of neonatal deaths
• Organic acidemias: propionic, methylmalonic, isovaleric — acidosis and ketosis alongside ammonia
• Fatty-acid oxidation defects — hypoketotic hypoglycemia, liver dysfunction
• Acute liver failure of any cause
• Transient hyperammonemia of the newborn; portosystemic shunts
• Drugs: valproate (can occur with normal liver function tests), asparaginase, chemotherapy
• Sepsis or raised intracranial pressure mimicking the encephalopathy — ammonia separates them`,
    investigations: `Free-flowing venous ammonia, handled on ice and analyzed immediately — a tourniquet sample lies.
Blood gas (respiratory alkalosis is classic), glucose, lactate, electrolytes, liver function tests, coagulation, CBC.
Plasma amino acids, acylcarnitine profile, urine organic acids and orotic acid, ketones — take and store samples before treatment where possible.
Blood ketones and glucose pattern help separate organic acidemia and fatty-acid oxidation defects.
CT/MRI head if coma or focal signs, after stabilization; EEG for subclinical seizures.
Repeat ammonia every 4 h during therapy to judge trajectory, not just the peak.`,
    treatment: `1. Stop protein intake and all feeds — but for **24–48 h maximum**; prolonged protein starvation drives catabolism and worsens ammonia.
2. Stop catabolism with calories:
- **D10% (or higher centrally) IV at 1.5× maintenance**, targeting a glucose infusion rate of **8–10 mg/kg/min**
- Add intralipid for calories on metabolic advice
- Add insulin if hyperglycemia limits delivery
3. Nitrogen scavengers IV, with the metabolic team. Load over 90–120 min, then the same dose over 24 h:
>> Weight | Sodium benzoate and phenylacetate
> [0-20kg] Up to 20 kg | **Sodium benzoate 250 mg/kg** ;; and **sodium phenylacetate 250 mg/kg**
> [20-kg] Over 20 kg | 5.5 g/m² of each
4. Arginine hydrochloride for urea cycle defects, over 90–120 min, then the same dose over 24 h:
>> Defect | Up to 20 kg | Over 20 kg
> CPS or OTC deficiency | **200 mg/kg IV** | 4 g/m²
> Citrullinemia or argininosuccinic aciduria | **600 mg/kg IV** | 12 g/m²
- Not in arginase deficiency.
5. Give **carglumic acid** promptly if NAGS deficiency is known or suspected, per metabolic advice.
6. Treat cerebral edema (head up, avoid hypotonic fluids, hypertonic therapy as needed), seizures without valproate, and any precipitating infection.
7. Reintroduce protein/essential amino acids by 24–48 h with dietetics and the metabolic team, even if by NG essential amino acid mixture.`,
    escalation: `Escalate to PICU and the regional metabolic center immediately for any encephalopathic child or ammonia >250 micromol/L.
Dialysis/CVVHD thresholds:
- **Moderate or severe encephalopathy**, coma or cerebral edema with ammonia **>150 micromol/L**
- Ammonia that stays **>400 micromol/L** in spite of medical therapy
- A rapid rise to **>300 micromol/L** within a few hours that drugs do not control
- Arrange transfer and vascular access early: do not wait for a threshold value.
Continuous modalities (CVVHD/high-dose CVVHDF) are preferred to prevent rebound; intermittent hemodialysis clears fastest in larger children — center decision.
Neuroprotective PICU care for coma: avoid hyperthermia, treat seizures, monitor for cerebral edema.`,
    pitfalls: `• Valproate given for seizures — it raises ammonia and can be lethal in urea cycle defects; use levetiracetam or benzodiazepines
• Protein stopped for days — endogenous catabolism then exceeds dietary protein as an ammonia source
• Hypotonic or low-calorie fluids that fail to reverse catabolism
• A delayed or mishandled ammonia sample causing false reassurance or false alarm
• Waiting for confirmatory metabolic results before starting scavengers and dextrose
• Late dialysis referral — ammonia exposure time, not the peak alone, drives brain injury`,
    sources: `Raina R, Bedoyan JK, Lichter-Konecki U, et al. Consensus guidelines for management of hyperammonaemia in paediatric patients receiving CKRT. Nat Rev Nephrol. 2020;16(8):471-482. DOI: 10.1038/s41581-020-0267-8. PMID: 32269302.
Häberle J et al. Suggested guidelines for the diagnosis and management of urea cycle disorders: first revision. J Inherit Metab Dis. 2019;42:1192-1230. DOI: 10.1002/jimd.12100. PMID: 30982989.`
  }
});
