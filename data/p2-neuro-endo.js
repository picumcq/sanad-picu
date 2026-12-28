/* Phase 2 content: Neurology & Endocrine 2 */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "vp-shunt-emergencies": {
    presentation: `Child with a ventriculoperitoneal (or other CSF) shunt presenting with raised ICP or infection — a neurosurgical emergency.
• Malfunction: headache, vomiting, irritability or somnolence, bulging fontanelle and splayed sutures in infants, papilledema, new seizures, deteriorating GCS.
• Infection: fever, shunt-site erythema or edema, abdominal pain or pseudocyst, meningism; may occur weeks after insertion or revision.
• Severity markers: GCS ≤ 8, pupillary changes, posturing, Cushing triad, status epilepticus.
• ABCDE first: protect airway if GCS ≤ 8; do not assume a shunt problem excludes another cause of coma.`,
    differentials: `• Shunt malfunction: proximal or distal obstruction, disconnection, fracture, overdrainage with slit ventricles
• Shunt infection / ventriculitis, bacterial meningitis from another source
• Viral illness or gastroenteritis causing vomiting and irritability in a shunted child
• New intracranial hemorrhage, seizure or post-ictal state
• Constipation, abdominal pseudocyst or peritonitis causing distal malfunction
• Migraine or raised ICP from the underlying condition`,
    investigations: `Bedside: ABCDE, GCS and pupils hourly, glucose, temperature; compare head circumference in infants and examine the shunt tract and abdomen.
• Laboratory: CBC, electrolytes, creatinine, CRP, coagulation, blood culture, blood gas and lactate.
• CT head urgently: compare ventricular size with the child's own baseline imaging — small ventricles do not exclude malfunction.
• Shunt series radiographs (skull, neck, chest, abdomen) for disconnection, fracture or migration.
• Neurosurgery reviews imaging and the shunt; CSF sampling and any shunt tap are by neurosurgery only — do not tap or compress the reservoir yourself.
• If infection suspected: CSF (via neurosurgery), wound and abdominal ultrasound for pseudocyst as directed.`,
    treatment: `1. ABCDE: airway protection if GCS ≤ 8, neuroprotective ventilation, head up 30 degrees, head midline; treat seizures and correct hypoglycemia.
2. Raised ICP crisis:
- **3% hypertonic saline 2–5 mL/kg IV (max 250 mL)** over 10–20 min, or
- **mannitol 0.25–1 g/kg IV (max 100 g)** if normotensive and euvolemic
3. Urgent neurosurgical referral in every suspected malfunction or infection
- Definitive treatment is surgical (revision, externalization or removal), not medical
4. Suspected shunt infection: after cultures, cover skin and hospital organisms.
>> Cover | Give
> Always | **Vancomycin 20 mg/kg IV q6h (max 2.5 g per dose, then by level)**
> Plus one of | **Cefepime 50 mg/kg IV q8h (max 2 g)** ;; or **meropenem 40 mg/kg IV q8h (max 2 g)**
- Choose with microbiology and neurosurgery.
5. Do not delay antibiotics for imaging or CSF in a septic child; give analgesia, antipyretics and sepsis resuscitation in parallel.
6. Keep NPO once surgery is likely; correct coagulation and type and screen blood.
7. Reassess neurology frequently and repeat CT if GCS falls or pupils change while awaiting OR.`,
    escalation: `• Herniation signs, GCS ≤ 8 or rapidly falling GCS: PICU, hyperosmolar therapy, emergency neurosurgery — possible external ventricular drain.
• Shunt infection with sepsis or ventriculitis:
- PICU or intermediate care, neurosurgery and microbiology jointly
- Infected hardware usually needs removal and external drainage
• No neurosurgery on site: stabilize, image, discuss and transfer early to a pediatric neurosurgical center.
• Recurrent malfunction in a short period: neurosurgery to consider alternative CSF diversion, including endoscopic third ventriculostomy where suitable.`,
    pitfalls: `• Tapping, pumping or compressing the shunt reservoir outside neurosurgery — risks infection and gives unreliable information.
• Reassurance from a normal or small-ventricle CT: malfunction occurs without ventricular dilation, especially with slit-ventricle physiology.
• Attributing all vomiting to gastroenteritis in a shunted child without imaging and neurosurgical discussion.
• Delaying antibiotics in shunt infection, or using meningitis cover that misses staphylococcal shunt organisms.
• Missing abdominal causes: pseudocyst and peritonitis present as malfunction.`,
    sources: `Kahle KT, Klinge PM, Koschnitzky JE, et al. Paediatric hydrocephalus. Nat Rev Dis Primers. 2024;10(1):35. DOI: 10.1038/s41572-024-00519-9. PMID: 38755194.
Tunkel AR, Hasbun R, Bhimraj A, et al. 2017 Infectious Diseases Society of America (IDSA) Clinical Practice Guidelines for Healthcare-Associated Ventriculitis and Meningitis. Clin Infect Dis. 2017.`
  },
  "pres": {
    presentation: `Posterior Reversible Encephalopathy Syndrome: acute encephalopathy with seizures, headache, visual disturbance and hypertension, with vasogenic edema on imaging.
• Typical settings: acute hypertension, renal disease, chemotherapy, calcineurin inhibitors (ciclosporin, tacrolimus), autoimmune disease, sepsis.
• Seizures are the most common presentation in children; status epilepticus and focal deficits occur.
• Despite the name, it is not always posterior and not always reversible — infarction and hemorrhage occur if treatment is delayed.
• ABCDE and blood pressure measurement with a correctly sized cuff are the first steps.`,
    differentials: `• Hypertensive emergency from another cause with encephalopathy
• CNS infection: meningitis, encephalitis
• Ischemic or hemorrhagic stroke, cerebral venous sinus thrombosis
• Status epilepticus or post-ictal state from another cause
• Metabolic encephalopathy: uremia, liver failure, electrolyte disturbance
• CNS vasculitis or demyelination`,
    investigations: `Bedside: ABCDE, accurate BP (repeat, correct cuff, consider arterial line), GCS and pupils, glucose, visual assessment.
• Laboratory: CBC, electrolytes, creatinine, calcium, magnesium, phosphate, liver function tests, urinalysis; calcineurin inhibitor levels if on therapy.
• MRI brain is the investigation of choice: bilateral, often parieto-occipital, T2 / FLAIR vasogenic edema; CT may show hypoattenuation but can be normal early.
• EEG if seizures continue, consciousness does not recover, or non-convulsive status is suspected.
• Renal imaging and hypertension work-up as directed once the acute episode is controlled.
• LP only after imaging and if infection remains a concern.`,
    treatment: `1. ABCDE: protect airway if needed, treat seizures promptly (see status epilepticus pathway) and check glucose.
2. Control blood pressure in PICU or intermediate care with continuous monitoring:
- Reduce mean arterial pressure by about **20–25% in the first few hours**, then normalize gradually over 24–48 h
- Avoid abrupt falls
3. Use an infusion you can titrate, per local protocol:
>> Drug | Dose
> Nicardipine | **0.5–5 mcg/kg/min IV**
> Labetalol | **0.4–1 mg/kg/h**, max 3 mg/kg/h
> Hydralazine, if no infusion | **0.1–0.2 mg/kg IV (max 20 mg)**
4. Treat seizures with a benzodiazepine first.
- Then **levetiracetam 60 mg/kg IV (max 4500 mg)** as a preferred second-line agent.
- Avoid phenytoin where possible: it may interact with culprit drugs and has been implicated in PRES.
5. Stop or reduce the causative drug in discussion with the primary team: withhold calcineurin inhibitor or chemotherapy agent and seek specialist advice on substitution.
6. Correct magnesium and other electrolytes; treat the underlying cause (renal failure, sepsis, eclampsia-equivalent states in adolescents).
7. Continue maintenance antihypertensives and a short course of antiepileptic therapy, tapered as imaging and EEG allow, per neurology.`,
    escalation: `• Status epilepticus, coma or raised ICP signs: PICU, neuroprotective care and continuous EEG.
• Refractory hypertension despite infusion therapy: PICU, arterial line, nephrology and cardiology input.
• Hemorrhage, infarction or focal deficit on imaging: neurology and neurosurgery discussion, tighter BP targets as advised.
• Recurrence or no culprit identified: tertiary neurology / nephrology work-up for vasculitis and primary hypertension causes.`,
    pitfalls: `• Lowering blood pressure too rapidly or excessively, converting vasogenic edema into watershed infarction.
• Missing PRES because blood pressure is only modestly raised for age — compare with age- and height-based norms, not adult thresholds.
• Continuing the culprit calcineurin inhibitor or chemotherapy unchanged.
• Assuming reversibility: delayed treatment leaves permanent visual loss and epilepsy.
• Forgetting magnesium: hypomagnesemia is common with calcineurin inhibitors and lowers seizure threshold.`,
    sources: `Halbach SM, Stein D. Posterior Reversible Encephalopathy Syndrome in Children and Adolescents. Curr Hypertens Rep. 2024;26(8):349-354. DOI: 10.1007/s11906-024-01303-6. PMID: 38727870.
Fugate JE, Rabinstein AA. Posterior reversible encephalopathy syndrome: clinical and radiological manifestations, pathophysiology, and outstanding questions. Lancet Neurol. 2015.
Flynn JT, Kaelber DC, Baker-Smith CM, et al. Clinical Practice Guideline for Screening and Management of High Blood Pressure in Children and Adolescents. Pediatrics. 2017.`
  },
  "status-dystonicus": {
    presentation: `Status dystonicus (dystonia storm): severe, generalized, frequent or continuous dystonic spasms causing distress, bulbar and respiratory compromise and metabolic injury
A PICU emergency
• Usually in a child with known dystonia (cerebral palsy, genetic or metabolic dystonia)
• Triggers include infection, pain, constipation, reflux, medication change or withdrawal, and surgery
• Severity markers: airway obstruction, exhaustion, hyperthermia, dehydration, dark urine, rising CK.
• Complications drive harm: rhabdomyolysis, acute kidney injury, aspiration, fractures and respiratory failure.
• ABCDE first: many children need early PICU admission even if initially stable.`,
    differentials: `• Status epilepticus or non-convulsive seizures mimicking or coexisting with dystonia — obtain EEG
• Neuroleptic malignant syndrome (dopamine blocker exposure, lead-pipe rigidity, hyperthermia)
• Serotonin syndrome, malignant hyperthermia, tetanus
• Sepsis, meningitis or encephalitis presenting with abnormal movements and fever
• Acute dystonic drug reaction (e.g. metoclopramide, antipsychotics)
• Pain, hip dislocation or fracture causing distress misread as dystonia`,
    investigations: `Bedside: ABCDE, temperature, continuous ECG and SpO₂; assess airway, swallow and ability to clear secretions.
• Laboratory:
- CK (serial), electrolytes, creatinine, calcium, phosphate, magnesium, liver function tests, blood gas, lactate, CBC, CRP
- Urinalysis for myoglobin
• Cultures and infection screen for triggers; review all recent drug changes, including baclofen pump or intrathecal therapy interruption.
• EEG to exclude seizures; video the movements for neurology review.
• Monitor urine output hourly; escalate frequency of CK and potassium if rhabdomyolysis is evolving.
• Imaging only as directed (e.g. hip radiograph for pain focus, head imaging if new features).`,
    treatment: `1. ABCDE and PICU admission: give oxygen, secure IV access, treat pain and distress early; intubate for airway compromise, exhaustion or refractory spasms.
2. Find and treat the trigger: antibiotics for infection, analgesia, treat constipation and reflux, correct electrolytes and dehydration.
3. Restore any abruptly stopped dystonia therapy (especially baclofen) urgently with neurology advice — withdrawal can itself drive the storm.
4. Start the enteral dystonia ladder with neurology:
- **Clonidine** (enteral or transdermal) as a sedating antidystonic backbone, plus **trihexyphenidyl** and **baclofen** titrated by specialists
- Tetrabenazine and gabapentin are the next choices
5. Give IV fluids generously for rhabdomyolysis (target adequate urine output per local rhabdomyolysis protocol) and treat hyperkalemia and AKI per standard pathways.
6. Help the child to sleep: sleep stops dystonia. Escalate in PICU, few drugs at adequate doses:
>> Drug | Dose
> Clonidine, enteral | 1–5 mcg/kg a dose, 3 times daily ;; In PICU up to every 3 h, by BP and heart rate
> Clonidine IV | 0.25–2 mcg/kg/h ;; No respiratory depression
> Chloral hydrate, enteral | From 30 mg/kg (max 1,000 mg) every 3–6 h; the maximum is usual practice ;; More than three times this is published, in PICU only
> Midazolam IV | 0.03–0.1 mg/kg/h ;; Rapid tolerance
> Propofol IV, ventilated | 0.3–3 mg/kg/h ;; Shortest time: propofol infusion syndrome
- Dexmedetomidine infusion is another choice, per local protocol.
7. Deep sedation with neuromuscular blockade and ventilation is for life-threatening spasms, hyperthermia or rhabdomyolysis.
- Use a non-depolarizing agent
- **No succinylcholine**
8. Early dietitian, physiotherapy and pressure-area care; protect joints and skin during prolonged spasms.`,
    escalation: `• Airway or bulbar failure, rising CK, AKI or hyperthermia: PICU, consider intubation and deep sedation.
• Refractory despite the enteral ladder and ICU sedation:
- Call tertiary neurology **early**
- Options are deep brain stimulation and intrathecal baclofen
- Send genetic tests early
• Established rhabdomyolysis with oliguric AKI or refractory hyperkalemia: nephrology for renal replacement therapy discussion.
• Baclofen pump malfunction or intrathecal withdrawal: urgent neurosurgical / pump service review — this is time-critical.`,
    pitfalls: `• Treating distress as purely behavioral or as pain alone and missing escalating dystonia.
• Missing baclofen withdrawal (including pump failure) as the trigger — it can be fatal.
• Under-hydrating evolving rhabdomyolysis until AKI is established; follow CK and potassium serially.
• Metoclopramide, haloperidol, pimozide, or stopping baclofen, a benzodiazepine or tetrabenazine: each can start the storm.
• Repeated bolus sedation without a maintenance ladder, so spasms rebound each time it wears off.
• Confusing dystonic spasms with seizures and escalating antiepileptics while the dystonia goes untreated — use EEG and neurology input.`,
    sources: `Vogt LM, Yang K, Tse G, et al. Recommendations for the Management of Initial and Refractory Pediatric Status Dystonicus. Mov Disord. 2024;39(9):1435-1445. DOI: 10.1002/mds.29794. PMID: 38619077.
Allen NM, Lin JP, Lynch T, King MD. Status dystonicus: a practice guide. Dev Med Child Neurol. 2014;56(2):105-112. DOI: 10.1111/dmcn.12339. (Sedative doses and severity grades. Based on case reports and expert practice.)
Fasano A, Ricciardi L, Bentivoglio AR, et al. Status dystonicus: predictors of outcome and progression patterns of underlying disease. Mov Disord. 2012. DOI: 10.1002/mds.24981.
Lumsden DE, King MD, Allen NM. Status dystonicus in childhood. Curr Opin Pediatr. 2017. DOI: 10.1097/MOP.0000000000000556.`
  },
  "botulism": {
    presentation: `Botulism: descending, symmetric flaccid paralysis from botulinum neurotoxin blocking acetylcholine release — infant botulism is the most common pediatric form.
• Infant botulism (usually under 12 months): constipation first, then poor feeding, weak cry, ptosis, loss of head control, hypotonia and respiratory failure.
• Older children:
- Foodborne or wound botulism
- Diplopia, ptosis, dysarthria, dysphagia, dry mouth, then descending limb weakness
- Sensation and consciousness are preserved
• Honey exposure is a classic infant risk factor, but most cases come from environmental dust and soil spores — absence of honey does not exclude it.
• ABCDE: respiratory failure from bulbar and diaphragmatic weakness is the main threat.`,
    differentials: `• Guillain–Barré syndrome (usually ascending, areflexia with raised CSF protein; Miller Fisher variant overlaps)
• Myasthenia gravis (fatigable weakness, no pupillary involvement)
• Tick paralysis (ascending, history of tick exposure)
• Poliomyelitis / acute flaccid myelitis (asymmetric, febrile)
• Sepsis, metabolic disease or hypothyroidism causing hypotonia and poor feeding in infants
• Organophosphate or aminoglycoside-related weakness, diphtheria`,
    investigations: `Bedside: ABCDE, serial respiratory assessment (cough, gag, vital capacity in older children), pupils (may be dilated and sluggish), continuous monitoring.
• This is a clinical diagnosis — do not delay antitoxin or public health notification for confirmatory testing.
• Notify public health and the national botulism reference service immediately; they coordinate antitoxin supply and testing.
• Samples as directed by the reference laboratory: stool (infants), serum, suspect food or wound material for toxin detection and culture.
• Laboratory: CBC, electrolytes, creatinine, blood gas, CK; normal CSF helps distinguish from GBS.
• EMG / repetitive stimulation can support the diagnosis (incremental response) but must not delay treatment.`,
    treatment: `1. ABCDE and PICU admission: intubate electively for bulbar failure, weak cough or falling respiratory function — expect prolonged ventilation and wean slowly.
2. Contact public health / reference center immediately to release antitoxin.
- Infant botulism: **human botulism immune globulin (BabyBIG) 50 mg/kg IV** as a single dose, as early as possible.
- Infuse slowly per product instructions.
3. Older children with foodborne or wound botulism receive equine botulinum antitoxin via the reference service
- Dosing and allergy precautions are product-specific and directed by that service
4. Supportive care is the mainstay: ventilation, enteral nutrition (NG feeding once safe), eye care for ptosis, VTE and pressure-area care, physiotherapy.
5. AVOID aminoglycoside antibiotics and other neuromuscular blockers where possible — they potentiate the toxin's blockade and worsen paralysis.
6. Antibiotics have no role in infant or foodborne botulism (toxin is preformed / produced in the bowel lumen)
- Wound botulism needs wound debridement plus antibiotic cover directed by specialists after antitoxin
7. Do not give magnesium-containing laxatives or other agents that may worsen neuromuscular blockade; treat constipation supportively as advised.`,
    escalation: `• Any bulbar signs or respiratory decline: PICU and elective intubation — do not wait for hypercapnia.
• Antitoxin reactions (mainly equine product): resuscitation facilities and allergy precautions during infusion, with reference-center guidance.
• Prolonged ventilation beyond about 2 weeks: tracheostomy discussion and rehabilitation planning.
• Suspected food source affecting others, or wound botulism in an adolescent: urgent public health and safeguarding-aware history taking.`,
    pitfalls: `• Waiting for laboratory confirmation before giving antitoxin — benefit is greatest early and testing takes days.
• Giving aminoglycosides for presumed sepsis without considering botulism in a hypotonic, constipated infant.
• Attributing the presentation to sepsis or constipation alone and missing progressive bulbar weakness.
• Extubating on limb strength rather than bulbar and airway recovery.
• Assuming honey must be in the history — most infant cases have no identified honey exposure.`,
    sources: `Rao AK, Sobel J, Chatham-Stephens K, et al. Clinical Guidelines for Diagnosis and Treatment of Botulism, 2021. MMWR Recomm Rep. 2021;70(2):1-30. DOI: 10.15585/mmwr.rr7002a1. PMID: 33956777.
Arnon SS, Schechter R, Maslanka SE, Jewell NP, Hatheway CL. Human botulism immune globulin for the treatment of infant botulism. N Engl J Med. 2006;354(5):462-471. DOI: 10.1056/NEJMoa051926. PMID: 16452558.`
  },
  "dka-cerebral-edema": {
    presentation: `Cerebral edema is the most feared complication of pediatric diabetic ketoacidosis, usually in the first 12 h of treatment, sometimes before it, rarely at 24–48 h.
• Risk factors:
- Younger age, new-onset diabetes, long symptoms
- Severe acidosis, low initial PaCO₂, high urea, bicarbonate therapy
- Fluid rate is not the cause: do not withhold resuscitation fluid
• Warning signs:
- Headache, recurrence of vomiting
- Change in neurology or arousal
- Inappropriate slowing of heart rate, rising blood pressure
- Falling oxygen saturation
• Diagnostic features include abnormal motor or verbal response to pain, posturing, cranial nerve palsy and abnormal respiratory pattern.
• Any neurological deterioration in DKA is cerebral edema until proven otherwise — treat first, image later.`,
    differentials: `• Cerebral edema / raised ICP from DKA itself
• Hypoglycemia during treatment causing reduced consciousness
• Cerebral venous sinus thrombosis or arterial stroke (DKA is prothrombotic)
• Intracerebral hemorrhage
• Meningitis or sepsis as the DKA precipitant
• Hyponatremia or other electrolyte disturbance, uremia`,
    investigations: `Bedside: hourly neurology observations in all moderate / severe DKA — GCS, pupils, heart rate and BP trends; continuous ECG and SpO₂.
• Apply Muir criteria clinically:
- 1 diagnostic criterion, or 2 major criteria, or 1 major plus 2 minor criteria suggests cerebral edema with good sensitivity
- Treat on clinical suspicion without waiting to fulfill criteria
• Laboratory: serial blood gas, glucose, electrolytes (monitor corrected sodium trend), creatinine, osmolality, calcium, phosphate.
• Do NOT delay treatment for CT: imaging is often normal early and is done after stabilization to exclude thrombosis, hemorrhage or infarction.
• Reassess fluid balance, insulin timing and sodium trajectory with the diabetes / PICU team when deterioration occurs.`,
    treatment: `1. Stop and treat immediately on suspicion: call PICU and the diabetes team; elevate the head of the bed to 30 degrees and keep the head midline.
2. Adjust IV fluids to keep a normal blood pressure: avoid excess fluid, and avoid hypotension.
3. Hyperosmolar therapy immediately, over 10–15 min. Choose by local protocol and what is at hand:
>> Drug | Dose
> Mannitol | **0.5–1 g/kg IV (max 100 g)**
> 3% saline | **2.5–5 mL/kg IV (max 250 mL)**
- Mannitol should work in about 15 min and lasts about 2 h. No response in 15–30 min: repeat it or add the other drug.
4. Intubate if airway, breathing or neurology demands it, with senior anesthetic help.
- Avoid hyperventilation. Target the PaCO₂ expected for this level of acidosis, close to the value before intubation.
- Avoid abrupt rises or falls: both hypercapnia and hypocapnia are harmful.
5. Continue the insulin infusion, adjusting fluids and dextrose to keep glucose falling in a controlled way; do not stop insulin because of cerebral edema.
6. Treat fever, seizures and pain; avoid bicarbonate, which is associated with cerebral edema risk and is not part of routine DKA care.
7. After stabilization, CT head to exclude other pathology, and continue hourly neurology in PICU.`,
    escalation: `• DKA with reduced consciousness, posturing or pupillary signs: PICU immediately
- Inform neurosurgery. Management is medical; surgery is rarely of benefit
• Recurrent or refractory deterioration: repeat hyperosmolar therapy, neuroprotective ventilation, discuss transfer to a center with PICU and pediatric diabetes.
• Signs suggesting stroke or venous thrombosis on imaging: neurology and hematology input; anticoagulation decisions are specialist-led.
• All severe DKA (pH under 7.1), young children and those with warning signs should already be in PICU or intermediate care before edema develops.`,
    pitfalls: `• Waiting for CT confirmation before giving mannitol or hypertonic saline — treat on clinical grounds.
• Attributing headache and vomiting to the DKA itself as it evolves during treatment.
• Aggressive hyperventilation after intubation worsening cerebral ischemia.
• Relying on the sodium trend. Monitor the child, not the number.
• Giving bicarbonate for acidosis in DKA, which increases cerebral edema risk.`,
    sources: `Glaser N, Novoa-Medina Y, Alonso GT, et al. ISPAD Clinical Practice Consensus Guidelines 2026: Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State. Horm Res Paediatr. 2026. DOI: 10.1159/hrp/adaag078. PMID: 43131056.
Muir AB, Quisling RG, Rosenbloom AL. Cerebral edema in childhood diabetic ketoacidosis: natural history, radiographic findings, and early identification. Diabetes Care. 2004.`
  },
  "euglycemic-dka-hhs": {
    presentation: `Two hyperglycemic emergencies that are missed because the glucose misleads.
• Euglycemic DKA: ketoacidosis with glucose under 11 mmol/L
- SGLT2 inhibitor, starvation, pregnancy, vomiting with reduced intake, or partially treated DKA
- Ketones and the anion gap establish the diagnosis
• Hyperosmolar hyperglycemic state (HHS), often with altered consciousness:
- Glucose over **33.3 mmol/L (600 mg/dL)** and severe dehydration
- Effective osmolality over **320 mOsm/kg**
- Minimal ketosis and acidosis: venous pH over 7.30, bicarbonate over 15 mmol/L
- Older texts used a pH of 7.25.
• Hyperosmolar DKA (mixed): DKA criteria plus glucose over 33.3 and osmolality over 320. Often missed; common in type 2 diabetes and obesity.
• Both carry high thrombosis risk; HHS dehydration is deeper and evolves over days.`,
    differentials: `• Standard hyperglycemic DKA
• Sepsis or gastroenteritis with starvation ketosis (ketones without significant acidosis)
• Lactic acidosis, toxic alcohol ingestion, salicylate poisoning (raised anion gap)
• Renal failure with metabolic acidosis
• Hypernatremic dehydration from other causes in HHS presentations
• Pancreatitis as precipitant or complication (SGLT2 inhibitors, hypertriglyceridemia)`,
    investigations: `Bedside: ABCDE, GCS, capillary ketones (beta-hydroxybutyrate), glucose, hydration and perfusion assessment, weight.
• Laboratory:
- Venous gas, calculated effective osmolality (2 × Na + glucose), corrected sodium
- Electrolytes, BUN, creatinine, calcium, phosphate
- CBC, liver function tests, CK in HHS (rhabdomyolysis)
• Diagnose euglycemic DKA on ketones plus acidosis, NOT glucose: capillary ketones over **3 mmol/L** with pH under 7.3 or bicarbonate under 18 mmol/L.
• ECG for potassium; cultures and precipitant screen (infection, missed insulin, new drugs including SGLT2 inhibitors).
• In HHS:
- Frequent osmolality, sodium and neurology monitoring
- Screen for thrombosis and infection
- Consider imaging if neurology does not improve as osmolality falls`,
    treatment: `1. ABCDE and PICU or intermediate care referral for both conditions
- Treat shock with **0.9% saline 10–20 mL/kg IV (max 1,000 mL)** at a time and reassess
- HHS without shock: **20 mL/kg (max 1,000 mL) over 20–30 min**, repeated until perfusion is adequate. It often takes 40 mL/kg or more.
2. Euglycemic DKA:
- Follow the standard DKA pathway but add dextrose early
- Start **dextrose-containing fluids** right after the first bolus so insulin can continue until ketones clear, rather than stopping insulin because glucose is normal
3. Euglycemic DKA: **insulin infusion 0.05–0.1 units/kg/h IV** per DKA protocol
- Continue until ketonemia and acidosis resolve
- Maintain glucose with dextrose
4. HHS is fluid-first: restore perfusion and dilute glucose with fluids over 24–48 h.
- Deficit 12–15% of body weight plus maintenance, as 0.45–0.9% sodium chloride.
- Also replace urine: 0.5 mL for each 1 mL passed.
- Target: osmolality falls 3–8 mOsm/kg/h, sodium under 0.5 mmol/L/h, glucose up to 5 mmol/L/h.
- Glucose still falling faster than 5 after the first hours: add 2.5–5% dextrose.
5. HHS insulin comes LATER and LOWER:
- Start when glucose falls by less than 3 mmol/L/h (50 mg/dL/h) on fluids alone, at **insulin infusion 0.025–0.05 units/kg/h IV**. No bolus.
- Target a fall of 3–4 mmol/L/h
6. HHS potassium: 40 mmol/L in the fluid once K⁺ is below 5.5 and urine flows; more may be needed after insulin starts.
- K⁺, sodium, phosphate, calcium, magnesium and CK every 2–3 h.
- **No bicarbonate in HHS.**
7. Withhold SGLT2 inhibitors and other causative drugs
- Give thromboprophylaxis by age and risk in PICU or intermediate care, especially in HHS over 12 years, with a central line or immobile for more than 24–48 h
8. Treat the precipitant: infection, missed doses, new diabetes presentation; involve the diabetes team in every case.`,
    escalation: `• Altered consciousness, osmolality over 340 mOsm/kg, AKI, rhabdomyolysis or refractory electrolyte disturbance: PICU.
• Falling GCS during treatment of either condition:
- In DKA treat as cerebral edema
- In HHS edema is rare, so also assess immediately for thrombosis, hemorrhage or seizure
- Image after stabilization
• Suspected thrombosis (limb, line, cerebral): urgent imaging and hematology discussion.
• Pregnancy in an adolescent with euglycemic DKA: joint obstetric, diabetes and PICU care.`,
    pitfalls: `• Excluding DKA because the glucose is normal — check ketones in every unwell child on an SGLT2 inhibitor, and in starvation or pregnancy.
• Stopping the insulin infusion in euglycemic DKA when glucose falls, instead of adding dextrose and continuing insulin.
• Giving HHS insulin early and rapidly, before fluids — intracellular water shift causes circulatory collapse, thrombosis and hypokalemia.
• Underestimating HHS dehydration and potassium losses because blood pressure is initially maintained.
• Missing hyperosmolar DKA and giving simple DKA fluids: it needs more.
• Corrected sodium that does not fall in HHS: linked with death. Recheck the fluid.`,
    sources: `Glaser N, Novoa-Medina Y, Alonso GT, et al. ISPAD Clinical Practice Consensus Guidelines 2026: Diabetic Ketoacidosis and Hyperglycemic Hyperosmolar State. Horm Res Paediatr. 2026. DOI: 10.1159/hrp/adaag078. PMID: 43131056.
U.S. Food and Drug Administration. FDA Drug Safety Communication: FDA warns that SGLT2 inhibitors for diabetes may result in a serious condition of too much acid in the blood. 2015.`
  },
  "thyroid-storm": {
    presentation: `Thyroid storm: life-threatening decompensated thyrotoxicosis with multi-organ dysfunction, usually in known or undiagnosed Graves disease, triggered by infection, surgery, trauma or missed antithyroid drugs.
• Features: fever, marked tachycardia or atrial fibrillation, agitation or delirium progressing to coma, tremor, goiter, heart failure, vomiting, diarrhea and jaundice.
• The Burch–Wartofsky Point Scale scores temperature, heart rate, CNS, GI / hepatic and cardiac features plus a precipitant: **≥ 45** is highly suggestive of thyroid storm, **25–44** impending storm.
• Biochemistry confirms thyrotoxicosis (suppressed TSH, raised free T4 / T3) but severity is clinical — do not wait for results to treat.
• ABCDE and PICU involvement from the outset.`,
    differentials: `• Sepsis with fever and tachycardia (and sepsis may be the trigger — treat both)
• Neuroleptic malignant syndrome, serotonin syndrome, malignant hyperthermia
• Phaeochromocytoma crisis
• Heatstroke, anticholinergic or sympathomimetic toxicity (cocaine, amphetamines)
• Thyrotoxicosis without storm — the distinction is organ dysfunction, scored by Burch–Wartofsky
• CNS infection or status epilepticus causing fever and agitation`,
    investigations: `Bedside: ABCDE, continuous ECG, core temperature, BP and GCS; assess for goiter, eye signs and heart failure.
• Laboratory: TFTs (TSH, free T4, free T3), CBC, electrolytes, creatinine, liver function tests, calcium, glucose, blood gas, cultures, CRP; TSH receptor antibodies later.
• ECG: sinus tachycardia or atrial fibrillation with rapid response; echocardiogram for ventricular function before and during beta-blockade.
• Calculate the Burch–Wartofsky score and document it; involve endocrinology immediately.
• Search for and treat the precipitant: cultures, chest imaging, urinalysis as indicated.`,
    treatment: `1. ABCDE, PICU and endocrinology, with close monitoring.
- Hyperthermia: active cooling and **paracetamol 15 mg/kg IV / PO (max 1 g)**.
- AVOID aspirin: it displaces T4 from binding proteins and worsens free hormone levels.
2. Beta-blocker, with care:
>> Child | Give
> Heart failure possible | **Esmolol 50–250 mcg/kg/min**: short-acting and easy to titrate
> Stable, can take PO | **Propranolol 0.5 mg/kg PO (max 40 mg)** every 6 h
- Decompensated heart failure: cardiology and endocrine advice first. A beta-blocker can cause collapse.
3. Thionamide FIRST, before iodine: **methimazole 0.4–0.7 mg/kg/day PO/NG** in 3 doses, max 30 mg/day.
- Severe disease: up to 1 mg/kg/day, set by endocrinology (European guideline 2022).
- **No propylthiouracil** in children: liver failure.
4. Give iodine ONLY at least 1 hour AFTER the first thionamide dose (earlier iodine provides substrate for new hormone): saturated potassium iodide solution dosed by endocrinology per local protocol.
5. Give stress-dose glucocorticoid, e.g. **hydrocortisone** at stress dosing per local endocrine protocol, to block T4 to T3 conversion and cover relative adrenal insufficiency.
6. Supportive care: IV fluids for dehydration and insensible losses, correct electrolytes and glucose, treat heart failure and arrhythmia with cardiology input, and treat the precipitant (including empiric antibiotics if infection is possible).
7. Avoid amiodarone where possible (large iodine load) — arrhythmia management is cardiology-led.`,
    escalation: `• Heart failure, arrhythmia, coma or refractory hyperthermia: PICU, cardiology and endocrinology jointly.
• Refractory storm despite maximal medical therapy: discuss therapeutic plasma exchange as a bridge, and definitive therapy (thyroidectomy or radioiodine) once stabilized, at a tertiary center.
• New atrial fibrillation with instability: synchronized cardioversion per PALS with senior support.
• Deterioration after beta-blockade in occult heart failure: stop, support circulation, urgent echo and cardiology review.`,
    pitfalls: `• Giving iodine before the thionamide, fueling further hormone synthesis.
• Using aspirin for fever in thyroid storm.
• Reflex beta-blockade in decompensated heart failure without echo and specialist advice.
• Waiting for thyroid function results before treating a clinically obvious storm.
• Missing the precipitant — untreated sepsis will keep driving the storm despite thyroid-directed therapy.`,
    sources: `Mooij CF, Cheetham TD, Verburg FA, et al. 2022 European Thyroid Association Guideline for the management of pediatric Graves' disease. Eur Thyroid J. 2022;11(1). DOI: 10.1530/ETJ-21-0073. PMID: 34981748.
Abisad DA, Glenn Lecea EM, Ballesteros AM, et al. Thyroid storm in pediatrics: a systematic review. J Pediatr Endocrinol Metab. 2023;36(3):225-233. DOI: 10.1515/jpem-2022-0309. PMID: 36318760.
Ross DS, Burch HB, Cooper DS, et al. 2016 American Thyroid Association Guidelines for Diagnosis and Management of Hyperthyroidism and Other Causes of Thyrotoxicosis. Thyroid. 2016.
Burch HB, Wartofsky L. Life-threatening thyrotoxicosis: thyroid storm. Endocrinol Metab Clin North Am. 1993.`
  },
  "refeeding-syndrome": {
    presentation: `Potentially fatal electrolyte and fluid shifts when feeding restarts after starvation
Insulin drives phosphate, potassium and magnesium into cells
• At-risk children:
- Severe malnutrition or faltering growth, or anorexia nervosa
- Prolonged fasting or minimal intake for over 5–10 days
- Oncology patients, or chronic disease with weight loss
- Post-operative or critically ill children after prolonged NPO
• Features appear 2–5 days into feeding: weakness, edema, cardiac failure, arrhythmia, respiratory weakness, seizures and encephalopathy.
• Hypophosphatemia is the hallmark, but potassium and magnesium falls are equally dangerous.
• Prevention by risk assessment BEFORE feeding is the whole strategy.`,
    differentials: `• Sepsis causing deterioration in the first days of admission
• Cardiac failure from the underlying disease (e.g. severe anemia, cardiomyopathy of malnutrition)
• Electrolyte disturbance from vomiting, diarrhea, diuretics or renal losses rather than refeeding
• Thiamine deficiency (Wernicke encephalopathy, wet beriberi) overlapping with refeeding
• Fluid overload from resuscitation rather than refeeding shifts`,
    investigations: `Before feeding:
- Phosphate, potassium, magnesium, corrected calcium, glucose
- Electrolytes, creatinine, liver function tests, CBC
- ECG if electrolytes are abnormal or risk is high
• Classify risk (ASPEN 2020):
- Degree of weight loss, loss of muscle or fat mass
- Duration and degree of energy deficit
- Low baseline electrolytes
- High-risk comorbidity
• High-risk child: phosphate, potassium and magnesium at least daily
- Every **12 hours for the first 3 days** if levels are low or falling
• Daily weights, strict fluid balance, and clinical review for edema, tachycardia and respiratory signs.
• Continue monitoring for at least 5–7 days, and through calorie advancement until electrolytes are stable on full feeds.`,
    treatment: `1. Identify risk and involve nutrition before feeding starts
- Correct electrolyte deficits first or in parallel
- Do not start feeds while phosphate, potassium or magnesium is uncorrected
2. Give thiamine BEFORE the first feed: **thiamine 2 mg/kg IV / PO (max 100 mg)** daily.
- High-risk children: for at least 5–7 days.
- Add a balanced multivitamin and trace elements, per ASPEN 2020 and local policy.
3. Start low and advance slowly, per dietitian plan:
- High risk: begin at about **10–20 kcal/kg/day**, or roughly 40–50% of goal.
- Advance by about a third of goal every 1–2 days.
- Reach full feeds over 4–7 days.
4. Replace electrolytes proactively, enteral or IV, per local ranges
- Expect phosphate, potassium and magnesium requirements throughout the first week, not one correction dose
5. If phosphate falls by over **30% from baseline**, or potassium / magnesium fall below range:
- Reduce calories by about half.
- Replace electrolytes aggressively.
- Recheck in 12 hours before advancing again.
6. Restrict sodium and fluid modestly in the first days in severely malnourished children to avoid precipitating cardiac failure
- Monitor for edema and tachycardia
7. Feed enterally where possible with a standard feed as directed by dietetics; check glucose regularly as insulin responses normalize.`,
    escalation: `• Symptomatic hypophosphatemia, arrhythmia, cardiac or respiratory failure:
- Stop or halve feeds, PICU or intermediate care
- IV electrolyte replacement, continuous ECG monitoring
• Severe anorexia nervosa with bradycardia, hypothermia or very low weight:
- Joint care by pediatrics, nutrition and the eating-disorder team
- That team decides on nasogastric feeding
• Refeeding shifts that cannot be controlled enterally: PICU for IV replacement and slower, parenteral-aware calorie control.
• Wernicke signs (ataxia, ophthalmoplegia, confusion): immediate IV thiamine at treatment dosing with neurology / metabolic advice.`,
    pitfalls: `• Starting full feeds on day 1 in a malnourished child because of apparent hunger and stability.
• Giving glucose-containing IV fluids or feeds before thiamine.
• Checking electrolytes only at baseline — the dangerous falls occur on days 2–5.
• Treating a single hypophosphatemia value once and advancing feeds anyway while levels keep falling.
• Missing the risk in normal-weight children: prolonged critical illness, fasting and oncology treatment also cause refeeding syndrome.`,
    sources: `da Silva JSV, Seres DS, Sabino K, et al. ASPEN Consensus Recommendations for Refeeding Syndrome. Nutr Clin Pract. 2020.
National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition. Clinical guideline CG32. 2006 (updated 2017).
Matthews-Rensch K, Blackwood K, Lawlis D, et al. The Australasian Society of Parenteral and Enteral Nutrition: Consensus statements on refeeding syndrome. Nutr Diet. 2025;82(2):128-142. DOI: 10.1111/1747-0080.70003. PMID: 40090863. (Abstract read: it advises against a lower starting rate, reaching goal in 24–72 h, with thiamine. The steps here follow ASPEN 2020; ask your dietitian which one your unit uses.)`
  }
});
