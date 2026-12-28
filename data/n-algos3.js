"use strict";
/* Algorithms for the remaining chapters, part 2: toxicology, renal and electrolytes, endocrine, infection. addAlgo is in n-algos2.js. */
(function () {
  /* ================= TOXICOLOGY ================= */
  addAlgo("poisoned-child", "Unknown poisoning: first hour", `
* Suspected ingestion or unexplained coma, seizure, arrhythmia or acidosis
> **Ventilate first.** Monitor, IV access, glucose, 12-lead ECG, blood gas, paracetamol level
? Glucose low? || Yes || 10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL) ;; Recurrent: sulfonylurea, octreotide || No
? Bradypnea with miosis? || Yes || Naloxone, titrated to ventilation || No
? QRS 100 ms or more? || Yes || Sodium bicarbonate, TCA pathway || No
? Seizure? || Yes || Lorazepam 0.1 mg/kg IV (max 4 mg). **Avoid phenytoin** || No
? Hypotension? || Yes || 0.9% saline 10 mL/kg (max 500 mL), echo, vasoactive drug || No
> Toxidrome: pupils, skin, bowel sounds, secretions, tone, temperature
? Within 1 h, adsorbable, airway protected? || Yes || Charcoal 1 g/kg (max 50 g) || No
> Poison center. Osmolar and anion gap, salicylate level, radiograph for iron
? Refractory shock, or dialyzable toxin with severe acidosis? || Yes || Early ECMO or hemodialysis || No
= Observe for the full toxic period. Deliberate ingestion: psychiatry and safeguarding before discharge`);

  addAlgo("high-risk-poisonings", "From the leading sign to the antidote", `
* Poisoning likely. Ventilation, glucose and ECG completed
% Breathing || Bradypnea, miosis | Opioid: **naloxone** || Bronchorrhea, weakness | Organophosphate: **atropine, pralidoxime** || Brown blood, low SpO₂ unresponsive to oxygen | Methemoglobin: **methylene blue** || Fire, severe hyperlactatemia | Cyanide: **hydroxocobalamin**
% Heart || Wide QRS | Sodium-channel blocker: **sodium bicarbonate** || Bradycardia, low glucose | Beta-blocker: **high-dose insulin, glucagon** || Bradycardia, high glucose | Calcium-channel blocker: **calcium, high-dose insulin** || Hyperkalemia, AV block, vomiting | Digoxin: **digoxin Fab**
% Metabolic || High anion gap and osmolar gap | Toxic alcohol: **fomepizole** || Vomiting, acidosis, tablets on radiograph | Iron: **deferoxamine** || Level above the line, or unknown time | Paracetamol: **acetylcysteine** || Recurrent hypoglycemia | Sulfonylurea: **dextrose, octreotide**
% Setting || After a nerve block | Local anesthetic: **20% lipid** || Under anesthesia, rising EtCO₂ | Malignant hyperthermia: **dantrolene** || Refractory seizures, tuberculosis drugs | Isoniazid: **pyridoxine**
? Antidote available? || No || Supportive care, poison center, transfer or delivery || Yes
! Check contraindicated treatments before giving any drug
= Repeat the ECG, blood gas and examination after the antidote`);

  addAlgo("paracetamol-poisoning", "Paracetamol: when to give acetylcysteine", `
* Paracetamol exposure, any form
? Liver injury, or encephalopathy? || Yes || **Start acetylcysteine now**, even if the level is undetectable || No
% Time || Single dose, under 8 h | Level at 4 h or later ;; On or above the line: start || Near or past 8 h, toxic dose | **Start immediately**, then level || Unknown time or repeated doses | Start if ALT is above 50 or the level is above 20 mg/L
? Early, large, single dose and awake? || Yes || Charcoal 1 g/kg (max 50 g) || No
> One complete regimen, two or three bags. Use the calculator
? Flushing, urticaria or wheeze? || Yes || Interrupt, antihistamine, restart at a slower rate || No
> End of infusion: ALT, INR, creatinine, paracetamol level
? Level detectable, ALT rising or INR abnormal? || Yes || Continue acetylcysteine || No
? Encephalopathy, INR 2 or more, or rising lactate, creatinine or ammonia? || Yes || **Transplant center the same day** || No
? Level above 900 mg/L with coma and acidosis? || Yes || Hemodialysis, with a higher acetylcysteine rate || No
= Stop when ALT is falling, INR is improving and the level is undetectable`);

  addAlgo("salicylate-poisoning", "Salicylate poisoning", `
* Tachypnea, vomiting, tinnitus, mixed respiratory alkalosis and metabolic acidosis
> 0.9% saline 10 mL/kg (max 500 mL) for hypovolemia. Level, blood gas and K⁺ every 2 h
? Confusion or seizure? || Yes || **10% dextrose 5 mL/kg IV (max 250 mL)**, even if glucose is normal ;; Prepare dialysis || No
> **Alkalinize:** sodium bicarbonate 1–2 mmol/kg IV (max 100 mmol), then infusion at 1.5 × maintenance
% Targets || Urine pH | 7.5–8.0 || Serum pH | 7.45–7.55 || K⁺ | Above 4 mmol/L
? Awake with a recent ingestion? || Yes || Charcoal 1 g/kg (max 50 g), ask about repeat doses || No
? Altered mental state, new oxygen requirement, level above 100 mg/dL, or treatment failure? || Yes || **Immediate hemodialysis** || No
? Intubation unavoidable? || Yes || Bicarbonate before, match the previous minute ventilation, dialysis immediately after || No
! Loss of hyperventilation causes rapid acidosis and arrest
= Two falling levels, normal pH and symptom-free`);

  addAlgo("toxic-alcohols", "Methanol and ethylene glycol", `
* Unexplained high anion gap acidosis, inebriation, visual symptoms or AKI
> Airway, glucose, blood gas, osmolality, ethanol, lactate, calcium. Charcoal is ineffective
! A normal osmolar gap does not exclude late poisoning
> **Fomepizole 15 mg/kg IV over 30 min** on suspicion, then 10 mg/kg every 12 h for 4 doses
? pH below 7.3? || Yes || Sodium bicarbonate 1–2 mmol/kg IV (max 100 mmol), repeat by blood gas || No
% Cofactor || Methanol | Folic or folinic acid || Ethylene glycol | Thiamine and pyridoxine
% Hemodialysis || Methanol | Coma, seizure, visual loss, pH 7.15 or less, anion gap above 24 || Ethylene glycol | Coma, seizure, AKI, anion gap above 27
? On dialysis? || Yes || Fomepizole every 4 h || No
? No fomepizole available? || Yes || Ethanol by toxicology, hourly glucose. Earlier dialysis || No
= Stop when the level is low, or acidosis and osmolar gap have resolved`);

  addAlgo("tca-poisoning", "TCA and sodium-channel blockers", `
* Somnolence, seizure, anticholinergic signs or wide QRS
> Airway, continuous ECG, defibrillator pads, 12-lead ECG, blood gas
? QRS 100 ms or more, arrhythmia or hypotension? || No || ECG every 30 min initially, observe || Yes
> **Sodium bicarbonate 1–2 mmol/kg IV bolus (max 150 mmol).** Repeat every 5 min to effect
> Limits: pH 7.55, Na⁺ 155 mmol/L. Then infusion with K⁺
? Seizure? || Yes || Lorazepam 0.1 mg/kg IV (max 4 mg). No phenytoin || No
? Hypotension after bicarbonate? || Yes || Norepinephrine || No
? Falling GCS? || Yes || Intubate with bicarbonate available, hyperventilate to pH 7.45–7.55 || No
? QRS still wide or shock? || Yes || **Lidocaine 1 mg/kg IV (max 100 mg)**, lipid by toxicology, **ECMO** || No
! Prolonged CPR is indicated. No class Ia or Ic antiarrhythmic, no physostigmine
= Normal ECG and consciousness off bicarbonate`);

  addAlgo("cardiac-drug-poisoning", "Beta-blocker, calcium-channel blocker, digoxin", `
* Bradycardia, hypotension or AV block with possible cardiac drug exposure
> Access, pads, ECG, glucose, K⁺. Atropine 0.02 mg/kg IV (max 0.5 mg)
% Likely drug || Low or normal glucose, somnolence | **Beta-blocker** ;; Glucagon 0.05 mg/kg IV (max 10 mg) || High glucose, vasodilation | **Calcium-channel blocker** ;; Calcium gluconate 10% 60 mg/kg IV (max 3 g) || Vomiting, hyperkalemia, ectopy | **Digoxin** ;; Digoxin Fab
> Epinephrine for reduced contractility, norepinephrine for vasodilation
? Beta-blocker or calcium-channel blocker with shock? || Yes || **High-dose insulin early**, dextrose, K⁺ ;; Onset 15–60 min || No
? Wide QRS or torsades? || Yes || Bicarbonate for QRS, magnesium for torsades || No
? Extended-release and hemodynamically stable? || Yes || Whole-bowel irrigation by toxicology || No
? Shock refractory to insulin and vasoactive drugs? || Yes || **VA-ECMO before arrest.** Lipid only as a last resort || No
= Wean vasoactive drugs first, then insulin. Continue glucose monitoring for 24 h`);

  addAlgo("opioid-sedative-poisoning", "Respiratory depression from sedative drugs", `
* Reduced consciousness with bradypnea or apnea
> **Open the airway and ventilate.** SpO₂, capnography, glucose, ECG
% Condition || Apnea or arrest | **Naloxone 0.1 mg/kg IV/IO/IM (max 2 mg)**, repeat every 2–3 min || Breathing, or opioid-dependent | **1–5 mcg/kg IV (max 100 mcg)**, titrated to ventilation
? Response? || No || After 10 mg in total: other diagnosis, intubate || Yes
? Sedation recurs? || Yes || Repeat, then infuse two-thirds of the effective dose each hour || No
% Not an opioid || Clonidine | Stimulation, support ;; Naloxone up to 0.1 mg/kg IV (max 10 mg) || Benzodiazepine | Supportive care only || Baclofen | Ventilate, expect prolonged coma. Not brain death
! Naloxone is shorter-acting than most opioids
? Methadone, buprenorphine or extended-release? || Yes || PICU, at least 24 h || No
= No sedation after the last naloxone dose for the required period`);

  addAlgo("organophosphate-poisoning", "Organophosphate poisoning", `
* Miosis, salivation, bronchorrhea, bradycardia, fasciculation or weakness
! Protect staff. Remove clothing, wash the skin
> Suction, high-flow oxygen
? Respiratory failure? || Yes || Intubate with rocuronium. **No succinylcholine** || No
> **Atropine 0.02–0.05 mg/kg IV (max 2 mg), double every 5 min**
? Chest dry, work of breathing reduced, perfusion restored? || No || Continue doubling ;; Tachycardia and mydriasis are not end points || Yes
> Infuse 10–20% of the loading dose per hour
> **Pralidoxime 20–50 mg/kg (max 2 g) IV** over 15–30 min, then 10–20 mg/kg/h, with the poison center
? Seizure or agitation? || Yes || Diazepam 0.15–0.2 mg/kg (max 10 mg) IV, or lorazepam 0.1 mg/kg (max 4 mg) IV || No
> Watch neck flexion, proximal power and tidal volume for 96 h
? New proximal weakness at 24–96 h? || Yes || Intermediate syndrome: ventilate || No
= Wean atropine slowly. Secretions return: resume the previous rate`);

  addAlgo("agitated-toxidrome", "Agitated delirium with hyperthermia", `
* Agitation, tachycardia, hypertension, mydriasis, hyperthermia
> Low stimulation, glucose, core temperature, ECG, CK. No restraint without sedation
% Skin and bowel || Dry skin, absent bowel sounds, urinary retention | **Antimuscarinic** || Sweating, bowel sounds present | **Sympathomimetic**
> **Lorazepam 0.1 mg/kg IV (max 4 mg)**, repeat. No IV: midazolam 0.2 mg/kg IM (max 10 mg)
? Above 39 °C? || Yes || **Immediate cooling**, below 38.5 °C within 30 min ;; Persistent: intubate, rocuronium || No
? QRS 100 ms or more? || Yes || Sodium bicarbonate 1–2 mmol/kg IV (max 150 mmol) || No
? Persistent hypertension after sedation? || Yes || Nicardipine or phentolamine. **No beta-blocker alone** || No
? Pure antimuscarinic delirium, normal QRS, no TCA? || Yes || Physostigmine 0.02 mg/kg IV (max 0.5 mg) slowly, by toxicology ;; Atropine at the bedside || No
? CK above 5000? || Yes || Rhabdomyolysis pathway || No
= Calm, normothermic, normal ECG`);

  addAlgo("serotonin-nms", "Hyperthermia with rigidity or clonus", `
* Hyperthermia, altered mental state and neuromuscular signs after a serotonergic or antipsychotic drug
> **Stop the drug.** Core temperature, CK, K⁺, blood gas, ECG
% Differentiate || Clonus, hyperreflexia, onset within 24 h | **Serotonin syndrome** || Lead-pipe rigidity, hyporeflexia, onset over days | **Neuroleptic malignant syndrome** || During anesthesia, rising EtCO₂ | **Malignant hyperthermia:** dantrolene now
> **Lorazepam 0.1 mg/kg (max 4 mg) IV**, titrated. Fluid 10–20 mL/kg IV (max 1,000 mL)
? Above 39 °C? || Yes || Active cooling to below 38.5 °C. Antipyretics are ineffective || No
? Severe rigidity or hyperthermia persists? || Yes || **Intubate, non-depolarizing blocker.** No succinylcholine || No
% Specific treatment || Serotonin syndrome | Cyproheptadine 0.25 mg/kg/day PO, divided every 6–8 h || NMS, severe | Dantrolene 1–2.5 mg/kg IV and/or bromocriptine, specialist advice
! No bromocriptine or antipsychotic in serotonin syndrome
? Rhabdomyolysis, DIC or oliguria? || Yes || PICU, nephrology, hematology || No
= Document the drug. Rechallenge only with psychiatry`);

  addAlgo("iron-poisoning", "Iron poisoning", `
* Iron ingestion, or vomiting, hematemesis and acidosis
% Elemental iron || Below 20 mg/kg, asymptomatic | Observe || 20–60 mg/kg | Radiograph, level at 4–6 h, observe || Above 60 mg/kg or symptoms | Continue below
? Shock? || Yes || 0.9% saline 20 mL/kg (max 1000 mL), repeat || No
> No charcoal, no lavage
? Tablets on radiograph, stable, airway protected, no ileus? || Yes || **Whole-bowel irrigation 30 mL/kg/h** until clear || No
? Shock, coma, severe acidosis, or iron above 90 µmol/L? || Yes || **Deferoxamine 15 mg/kg/h IV.** Do not wait for the level || No
? Hypotension during deferoxamine? || Yes || Slow the infusion, volume, continue || No
> After 4 h reduce the rate: daily total 80 mg/kg at most
! Improvement at 6–24 h can precede shock and liver failure
? Above 120 mg/kg with retained tablets? || Yes || Endoscopy or surgery || No
= Stop when acidosis has resolved and the patient is clinically well. Later: gastric outlet obstruction`);

  addAlgo("caustic-battery", "Caustic ingestion or button battery", `
* Drooling, dysphagia, stridor, chest pain, or witnessed ingestion
! NPO. No emesis, charcoal, neutralization or blind gastric tube
? Stridor, voice change or drooling? || Yes || **Early intubation** with anesthesia and ENT || No
> Radiograph of neck, chest and abdomen, two views
? Battery in the esophagus? || Yes || **Remove within 2 h**, regardless of fasting ;; Above 1 year, within 12 h, able to swallow: honey 10 mL every 10 min, up to 6 doses || No
? Battery in the stomach? || Yes || Symptoms, magnet, or large battery in a small child: endoscopy ;; Otherwise repeat the radiograph || No
? Caustic with symptoms? || Yes || Endoscopy at 12–24 h, unless perforated || No
? Perforation or mediastinitis? || Yes || Surgery, antibiotics, PICU || No
! **Any hematemesis or melena in the following weeks: aorto-esophageal fistula.** Massive transfusion, cardiothoracic surgery
= Contrast study before feeding after deep injury. Stricture follow-up`);

  addAlgo("co-methemoglobinemia", "Low oxygen saturation or coma after exposure", `
* Fire, fuel exposure, or cyanosis unresponsive to oxygen
> **100% oxygen now.** Co-oximetry: SpO₂ is unreliable. Blood gas, lactate, ECG
% Co-oximetry || Raised carboxyhemoglobin | **Carbon monoxide** || Raised methemoglobin | **Methemoglobinemia** || Both normal, high lactate after fire | **Cyanide pathway**
? CO with coma, seizure, ischemia, severe acidosis or pregnancy? || Yes || Discuss hyperbaric oxygen. Do not interrupt 100% oxygen || No
> CO: continue oxygen until symptom-free and carboxyhemoglobin is below 3–5%
? MetHb 30% or below, without symptoms? || Yes || Remove the oxidant, observe || No
? G6PD deficiency, or serotonergic drug? || Yes || No methylene blue: ascorbic acid, exchange transfusion, toxicology || No
> **Methylene blue 1–2 mg/kg IV over 5 min**, then 1 mg/kg after 30–60 min if required
? Fire victim with shock or high lactate? || Yes || Hydroxocobalamin for cyanide || No
= Repeat MetHb: rebound with dapsone. Screen household contacts for CO`);

  addAlgo("cyanide-poisoning", "Suspected cyanide poisoning", `
* Smoke inhalation, industrial exposure or nitroprusside, with coma, shock and severe hyperlactatemia
! Staff protection. Remove from exposure
> **100% oxygen.** Intubate for coma or airway burns. Blood sample if no delay
? Coma, shock, seizure, or lactate disproportionately high? || No || Observe, repeat lactate || Yes
> **Hydroxocobalamin 70 mg/kg (max 5 g) IV over 15 min**, without waiting for confirmation
> Adjunct: sodium thiosulfate 25% 1.65 mL/kg (max 50 mL) IV, separate line
! No nitrite after smoke inhalation
? Hypotension? || Yes || 0.9% saline 10–20 mL/kg (max 1,000 mL), epinephrine or norepinephrine || No
? Seizure? || Yes || Lorazepam 0.1 mg/kg (max 4 mg) IV || No
? Persistent acidosis or shock? || Yes || Second dose with toxicology ;; ECMO discussion || No
? Nitroprusside? || Yes || Stop the infusion, antidote as above || No
= Falling lactate. Interference with co-oximetry and laboratory tests for days`);

  addAlgo("local-anaesthetic-toxicity", "Local anesthetic systemic toxicity", `
* Agitation, seizure, arrhythmia or collapse after local anesthetic
> **Stop injection.** Call for help and the lipid kit
> 100% oxygen, ventilate, avoid acidosis
? Seizure? || Yes || Lorazepam 0.1 mg/kg IV (max 4 mg). No large propofol dose || No
? Arrhythmia, hypotension, prolonged seizure or rapid progression? || No || Observe 2 h after a seizure || Yes
> **20% lipid 1.5 mL/kg IV over 2–3 min (max 100 mL)**, then 0.25 mL/kg/min. Alert ECMO
? Cardiac arrest? || Yes || CPR, **epinephrine 1 mcg/kg IV (max 100 mcg)** ;; Prolonged resuscitation || No
? Unstable after 5 min? || Yes || Repeat the bolus once or twice, double the infusion || No
! No vasopressin, calcium-channel blocker, beta-blocker or lidocaine
= Continue lipid 15 min after stability, total 12 mL/kg at most. Observe 4–6 h`);

  addAlgo("malignant-hyperthermia", "Malignant hyperthermia", `
* Rising EtCO₂, tachycardia, rigidity after a volatile agent or succinylcholine
> **Stop the trigger.** Declare the emergency, IV anesthesia, 100% oxygen, hyperventilate, charcoal filters
> **Dantrolene 2.5 mg/kg IV immediately.** Several people reconstitute
? EtCO₂, heart rate and rigidity falling? || No || Repeat every 10–15 min. The total may exceed 10 mg/kg || Yes
? Above 38.5 °C? || Yes || Active cooling, stop at 38–38.5 °C || No
? Hyperkalemia? || Yes || Calcium gluconate 10% 60 mg/kg IV (max 3 g) ;; Insulin 0.1 units/kg IV (max 5 units) with dextrose || No
? Severe metabolic acidosis? || Yes || Sodium bicarbonate 1–2 mmol/kg IV (max 50 mmol) || No
! No calcium-channel blocker with dantrolene
> Urine output 2 mL/kg/h or more. CK, coagulation, compartments
> PICU 24–48 h: dantrolene 1 mg/kg IV every 4–6 h for at least 24 h
? Recrudescence? || Yes || Repeat dantrolene 2.5 mg/kg IV || No
= Register, alert the family, genetic referral`);

  addAlgo("picu-drug-emergencies", "Sudden deterioration on an infusion", `
* Unexplained change after a new drug, dose change or syringe change
> **Stop the suspected infusion.** ABC. Check drug, concentration, rate, line and dead space
% Neuromuscular or respiratory || Areflexia, hypotonia on magnesium | Calcium gluconate 60 mg/kg IV (max 3 g), ventilate || Chest wall rigidity after fentanyl | Neuromuscular blocker or naloxone
% Metabolic || Acidosis, rising CK, bradycardia on propofol | Stop. CRRT, pacing, early ECMO || Rising lactate on nitroprusside | Hydroxocobalamin 70 mg/kg IV (max 5 g) || Tachypnea, high lactate, clear chest on salbutamol | **Reduce salbutamol**
% Other || Pupillary change or seizure on heparin | Stop. Protamine 1 mg per 100 units (max 50 mg), CT || MetHb above 5% on nitric oxide | Reduce gradually. Methylene blue if severe || Very high vancomycin level, AKI | Stop. High-flux hemodialysis if extreme
? Dose error confirmed? || Yes || Poison center, attending physician and pharmacist || No
= Disclosure to the family, incident report, corrected prescription checked by two people`);

  /* ================= RENAL AND ELECTROLYTES ================= */
  addAlgo("aki-crrt", "Acute kidney injury", `
* Creatinine rise or urine below 0.5 mL/kg/h
> K⁺, blood gas, urea, urinalysis, bladder scan, fluid balance in percent
! K⁺ above 6.5 mmol/L or ECG change: hyperkalemia pathway first
% Type || Hypoperfusion | 10–20 mL/kg (max 1,000 mL), reassess. Restore MAP || Obstruction | Catheter, ultrasound, urology || Intrinsic | Stop nephrotoxins. Hematuria or proteinuria: nephrology
> Adjust every renally cleared drug. Stage by KDIGO
? Overloaded or unresponsive to fluid? || Yes || Restrict to insensible losses plus urine ;; Furosemide 1 mg/kg IV (max 40 mg) if urine output persists || No
? Stage 3, or fluid overload above 10%? || Yes || PICU and nephrology || No
? Refractory K⁺ or acidosis, uremia, hyperammonemia, dialyzable toxin, or overload limiting care? || Yes || **Kidney replacement:** CKRT, PD or hemodialysis || No
> Nutrition without protein restriction
= Recovery: polyuria, replace losses. Follow creatinine, BP and urine protein`);

  addAlgo("severe-dehydration", "Dehydration: choose the route and rate", `
* Vomiting, diarrhea or poor intake. Estimate the deficit in percent
> Glucose, Na⁺, K⁺, blood gas, urine output
? Shock? || Yes || **20 mL/kg (max 1,000 mL) IV/IO rapidly**, reassess, repeat ;; After 40–60 mL/kg: sepsis, blood loss, PICU || No
? Severe malnutrition? || Yes || WHO protocol: slower, enteral first || No
% Degree || Mild to moderate, tolerating | **Oral rehydration solution 75 mL/kg over 4 h**, orally or nasogastric || Severe, or enteral failure | IV: deficit over 24 h plus maintenance plus losses
% Sodium || Low or normal | 0.9% saline with glucose || High | Correct over 48 h, hypernatremia pathway
> Potassium once urine is passed
? Bilious vomiting, distension or blood in stool? || Yes || Surgical review || No
> Electrolytes and blood gas at 4–6 h. Replace continuing losses mL for mL
= Drinking, passing urine, normal perfusion: enteral only`);

  addAlgo("hyperkalemia", "Hyperkalemia", `
* K⁺ high. Repeat if hemolyzed, but **do not wait if the ECG is abnormal**
> Continuous ECG. Stop potassium and causative drugs
? ECG change, or K⁺ above 6.5 mmol/L? || Yes || **Calcium gluconate 10% 60 mg/kg IV (max 3 g)** over 5–10 min, repeat once || No
> **Shift:** insulin 0.1 unit/kg IV (max 5 units) with glucose 0.5 g/kg (max 25 g) over 30 min
> Salbutamol nebulized 2.5 mg (below 25 kg) or 5 mg
? Metabolic acidosis? || Yes || Sodium bicarbonate 1–2 mmol/kg IV (max 50 mmol) || No
% Remove || Urine output present | Loop diuretic, potassium binder || Anuria, refractory or tumor lysis | **Dialysis now**
> Glucose hourly for 6 h. K⁺ after 1–2 h
? Cause unclear? || Yes || Adrenal crisis, rhabdomyolysis, tumor lysis, AKI, drugs || No
! Cardiac arrest: repeated calcium, prolonged CPR, urgent dialysis or ECMO
= K⁺ below 5.5 mmol/L and stable after rebound`);

  addAlgo("hyponatremia-siadh", "Abnormal sodium: symptoms, volume, urine", `
* Na⁺ below 135, or polyuria with rising Na⁺
? Seizure or coma with low Na⁺? || Yes || **3% saline 3–5 mL/kg IV over 10–15 min (max 150 mL)**, repeat once ;; Stop when symptoms resolve or Na⁺ rises 4–6 mmol/L || No
> Serum and urine osmolality, urine Na⁺, volume status, glucose
% Low Na⁺ || Hypovolemic, urine Na⁺ low | 0.9% saline 10–20 mL/kg (max 1,000 mL) || Hypovolemic, urine Na⁺ high | **Cerebral salt wasting:** replace salt and volume || Euvolemic, concentrated urine | **SIADH:** 50–70% of maintenance || Hypervolemic | Restrict, diuretic, treat the cause
! Limit the rise to 8–10 mmol/L in 24 h
? Polyuria, dilute urine, high Na⁺? || Yes || **Diabetes insipidus:** replace free water ;; Vasopressin 0.5 milliunits/kg/h, titrate to urine 1–2 mL/kg/h || No
> Na⁺ every 2–4 h
? Rise too fast? || Yes || Hypotonic fluid, desmopressin with a specialist || No
= Na⁺ stable. Find the cause: CNS, lung, adrenal, thyroid, drugs`);

  addAlgo("rhabdomyolysis", "Rhabdomyolysis", `
* Myalgia, weakness, dark urine, or CK above 5 times normal
> ECG, K⁺, Ca²⁺, phosphate, creatinine, urinalysis. Examine compartments
? Hyperkalemia? || Yes || Treat first || No
> **20 mL/kg (max 1,000 mL) isotonic crystalloid**, then a high-rate infusion
> Urinary catheter. **Target 2–3 mL/kg/h**
? Tense compartment, pain on passive stretch? || Yes || **Surgical review for fasciotomy** || No
? Urine output below target? || Yes || Reassess volume ;; Overloaded: stop fluid, furosemide, nephrology || No
> Correct only symptomatic hypocalcemia. No routine bicarbonate or mannitol
> Treat the cause: seizure, hyperthermia, infection, drug, ischemia
? Refractory K⁺, acidosis, overload or anuria? || Yes || **CKRT.** Not for CK alone || No
= CK clearly falling and urine clear: reduce fluid. Recurrent: metabolic work-up`);

  addAlgo("cerebral-salt-wasting", "Cerebral salt wasting", `
* CNS disease, falling Na⁺, polyuria and **hypovolemia**
? Seizure or coma? || Yes || **3% saline 3–5 mL/kg IV over 10–15 min (max 150 mL)**, repeat once || No
> Volume status, urine Na⁺, urine output, hematocrit, weight
% Volume || Low, negative balance | Salt wasting: continue below || Normal or high | SIADH: restrict || Uncertain | **Do not restrict**
> 0.9% saline 10 mL/kg (max 500 mL), repeat by examination
> Replace urine mL for mL with 0.9% saline every 1–4 h, plus maintenance
? Na⁺ still falling? || Yes || 3% saline 0.5–1 mL/kg/h, matched to urinary Na⁺ loss || No
! Limit the rise to 8–10 mmol/L in 24 h
? Losses for days? || Yes || Enteral salt, fludrocortisone 0.1 mg PO once or twice daily || No
? New fall in GCS? || Yes || Neuroimaging || No
= Na⁺ and urine output stable: reduce replacement stepwise`);

  addAlgo("hypernatremia", "Hypernatremia", `
* Na⁺ above 145 mmol/L
? Shock? || Yes || 0.9% saline 10 mL/kg IV (max 500 mL), repeat || No
> Weight, urine volume and osmolality, glucose, Ca²⁺
% Mechanism || Water loss, concentrated urine | Dehydration || Polyuria, dilute urine | **Diabetes insipidus** || Salt gain, high urine Na⁺ | Salt poisoning: safeguarding
> Deficit: 4 mL/kg per mmol/L above 145 (3 mL/kg if above 170)
> **Correct over 48 h, 72 h or more if above 170** or prolonged
> Fall 0.5 mmol/L/h at most. Na⁺ at 2 h, then every 4 h
% Response || Falling too fast | Higher-sodium fluid || Not falling | More free water, look for DI
? Seizure during correction? || Yes || Cerebral edema: 3% saline 3–5 mL/kg IV (max 150 mL) || No
? Diabetes insipidus? || Yes || Replace urine, vasopressin 0.5 milliunits/kg/h, double every 30 min || No
? Above 180–200 or anuric? || Yes || Dialysis || No
= Enteral water as soon as tolerated`);

  addAlgo("hypokalemia", "Hypokalemia", `
* Low serum K⁺
> ECG, Mg²⁺, blood gas. **Urine output and renal function first**
? Arrhythmia, weakness or below 2.5 mmol/L? || No || Oral potassium 1–4 mmol/kg/day in 2–4 doses || Yes
> PICU, continuous ECG. **Potassium chloride 0.5–1 mmol/kg IV at 0.5 mmol/kg/h**
! Never above 1 mmol/kg/h or 40 mmol/h. Peripheral line: 40 mmol/L or less
? Magnesium low? || Yes || Magnesium sulfate 25–50 mg/kg IV (max 2 g) || No
> K⁺ 1–2 h after each dose. Peaked T waves: stop
% Cause || Alkalosis, vomiting, diuretic | Replace chloride, reduce diuretic || Salbutamol, insulin | Shift: reduce the dose, avoid overcorrection || Acidosis with K⁺ loss | Diarrhea, renal tubular acidosis, DKA
? Below 2 mmol/L or respiratory weakness? || Yes || Prepare to ventilate, senior help || No
= Stop IV replacement above 4 mmol/L. Continuing loss controlled`);

  addAlgo("hypocalcemia", "Hypocalcemia", `
* Low **ionized** calcium
> ECG, Mg²⁺, phosphate, creatinine. PTH and vitamin D before treatment if possible
? Seizure, tetany, stridor, arrhythmia or shock? || No || Enteral calcium, treat the cause || Yes
% Access || Any | **Calcium gluconate 10% 60 mg/kg IV (max 3 g)** over 5–10 min, ECG || Central line or arrest | Calcium chloride 10% 20 mg/kg IV (max 1 g)
! Extravasation causes necrosis. Never mix with bicarbonate or phosphate
? Signs persist after 10 min? || Yes || Repeat the dose || No
? Magnesium low? || Yes || Magnesium sulfate 25–50 mg/kg IV (max 2 g) || No
? Phosphate high? || Yes || Lower phosphate first unless symptomatic ;; Dialysis in tumor lysis or renal failure || No
> Infusion 200–500 mg/kg/day through a central line, or enteral
% PTH || Low | Hypoparathyroidism: calcitriol. DiGeorge: irradiated blood || High | Vitamin D deficiency or renal disease
= Ionized calcium normal on enteral treatment`);

  addAlgo("hypercalcemia", "Hypercalcemia", `
* High ionized calcium: vomiting, polyuria, constipation, confusion, short QT
> ECG, creatinine, phosphate, PTH. Stop calcium, vitamin D and thiazide
> **0.9% saline 10–20 mL/kg IV (max 1,000 mL) over 1 h**, then 1.5–2 × maintenance
? Volume replete or overloaded? || Yes || Furosemide 1 mg/kg IV (max 40 mg) || No
? Severe or symptomatic? || Yes || **Calcitonin 4 units/kg SC or IM every 12 h** ;; Pamidronate 0.5–1 mg/kg IV over 4 h, specialist advice || No
% PTH || High | Hyperparathyroidism: endocrinology, surgery || Low | Malignancy, vitamin D, granulomatous disease, immobilization
? Vitamin D toxicity, granuloma or lymphoma? || Yes || Prednisolone 1–2 mg/kg/day, after oncology advice if lymphoma is possible || No
? Coma, arrhythmia or renal failure? || Yes || Low-calcium dialysis || No
= Calcium falling, normal volume, cause treated`);

  addAlgo("magnesium-disorders", "Magnesium: low or high", `
* Arrhythmia, seizure, weakness or refractory hypokalemia or hypocalcemia
> Mg²⁺, K⁺, Ca²⁺, creatinine, ECG, reflexes
% Level || Low | Follow the steps marked **Low** || High | Follow the steps marked **High**
? Low: torsades, seizure or arrhythmia? || Yes || **Magnesium sulfate 25–50 mg/kg IV (max 2 g)** ;; Bolus if pulseless, otherwise 10–20 min || No
> Low without these signs: the same dose over 2–4 h, or enteral magnesium
> Low: correct K⁺ and Ca²⁺. Halve the dose in renal impairment
> High: stop every source of magnesium, repeat the level
? High: areflexia, hypotension, bradypnea or AV block? || Yes || Ventilate ;; **Calcium gluconate 10% 50–100 mg/kg IV (max 3 g)** over 5–10 min || No
% High: elimination || Normal renal function | Saline and furosemide || Renal failure | Dialysis
= Reflexes, ECG and level normal`);

  addAlgo("phosphate-disorders", "Phosphate: low or high", `
* Weakness, ventilator dependence, refeeding, tumor lysis or renal failure
> Phosphate, Ca²⁺, K⁺, Mg²⁺, creatinine
% Level || Low | Refeeding, DKA, CKRT, diuretic || High | Renal failure, tumor lysis, phosphate load
? Low and severe or symptomatic? || Yes || **Phosphate 0.15–0.33 mmol/kg IV (max 15 mmol) over 6 h** ;; Count the potassium || No
> Low and mild: enteral 1–3 mmol/kg/day
? Refeeding? || Yes || Halve calories, thiamine, correct before advancing || No
? High? || Yes || Stop the source, hydration, low-phosphate diet, enteral binder || No
? High with symptomatic hypocalcemia? || Yes || Calcium, lowest effective dose ;; **Dialysis** || No
! Do not give calcium and phosphate through the same line
= Repeat 6 h after IV treatment, then daily`);

  addAlgo("metabolic-alkalosis", "Metabolic alkalosis", `
* pH above 7.45 with high bicarbonate
> K⁺, Cl⁻, Mg²⁺, urine chloride, BP and volume status
% Urine chloride || Low, hypovolemic | **Chloride-responsive:** 0.9% saline 10 mL/kg IV (max 500 mL), then sodium chloride with potassium || High, hypertensive | Mineralocorticoid excess: nephrology || High, normal BP | Diuretic, Bartter or Gitelman syndrome
> Replace potassium and magnesium
> Remove the cause if present: loop diuretic, gastric drainage, citrate
? Fluid overload, or after cardiac surgery? || Yes || **Acetazolamide 5 mg/kg IV (max 375 mg)** once daily, with potassium || No
! Compensatory hypercapnia: do not increase ventilation. It can delay weaning
? pH above 7.6, seizure or arrhythmia? || Yes || PICU, central potassium ;; CKRT, or dilute hydrochloric acid with a specialist || No
= Bicarbonate falling, chloride and potassium normal`);

  addAlgo("ckrt", "CKRT: start and first problems", `
* Indication confirmed. Goal: fluid, solute, ammonia or toxin
> Largest catheter the vein accommodates, right internal jugular first. Smallest appropriate filter
? Circuit above 10% of blood volume? || Yes || Prime with blood || No
> Blood flow 3–5 mL/kg/min, effluent 20–30 mL/kg/h, filtration fraction below 20–25%
% Anticoagulation || Most patients | Citrate || Liver failure | Heparin or epoprostenol || Active bleeding | None
> Calcium, vasoactive drug and 0.9% saline 10 mL/kg (max 500 mL) ready. Connect gradually, net removal 0
? Hypotension on connection? || Yes || Stop removal, volume or vasoactive ;; **Do not reduce blood flow** || No
> Net removal 0.5–1 mL/kg/h, up to 2. Blood gas and electrolytes at 1 h, 4 h, then every 6 h
? Filter clots twice in 24 h? || Yes || Catheter position or site first, then filtration fraction and anticoagulant || No
? Total calcium rising, ionized calcium falling, acidosis? || Yes || **Citrate accumulation:** reduce citrate, increase dialysate || No
= Urine output returning and goals met: trial off`);

  addAlgo("peritoneal-dialysis", "Acute PD: start and adjust", `
* Indication confirmed, no abdominal contraindication
? K⁺ above 6.5 mmol/L with ECG change? || Yes || Medical treatment first. **PD alone is too slow** || No
> Tenckhoff catheter preferred. Antibiotic within 60 min before. Closed system, fluid at 37 °C
> First fill 10 mL/kg (max 2,000 mL) if used immediately, up to 20. Cycle 60–90 min, glucose 2.5%, heparin 500 units/L
? Inflow and outflow free? || No || Constipation, position, fibrin, omentum ;; Reposition or replace || Yes
> Record every cycle. Reassess every 2–3 h
% Goal not reached || Fluid | Higher glucose or shorter dwell || Solute | Larger fill or more cycles || K⁺ below 4 mmol/L | Add 4 mmol/L to dialysate
? New respiratory distress? || Yes || Drain immediately. Reduce the fill. Pleural leak? || No
? Cloudy effluent, fever or pain? || Yes || Cell count, culture, intraperitoneal antibiotics || No
? Not achieved in 12–24 h despite good flow? || Yes || CKRT or hemodialysis || No
= No leak: increase to 30–40 mL/kg (max 2,000 mL). Urine returning: reduce hours`);

  addAlgo("plasma-exchange", "Plasma exchange: session by session", `
* Indication agreed with the specialist: goal, number of sessions, stopping criteria
> Send every blood test affected by exchange first
? ACE inhibitor within 24 h? || Yes || Delay if not urgent. Risk of bradykinin reaction || No
> Dialysis catheter. Volume 1–1.5 × plasma volume = blood volume × (1 − hematocrit)
? Under 20 kg, anemic, unstable, or circuit above 10% of blood volume? || Yes || Prime with red blood cells || No
% Replacement || Most | 5% albumin || TTP, liver failure, bleeding | Plasma
> Calcium by a separate line. Slow start, 15 min at the bedside
? Tingling, long QT, hypotension? || Yes || **Low ionized calcium:** give calcium, slow the pump || No
? Wheeze, stridor or urticaria? || Yes || **Stop.** Epinephrine IM, change the fluid || No
> Ionized calcium at start, 30 min, then hourly
? Fibrinogen low or invasive procedure? || Yes || Finish with plasma || No
= After: Ca²⁺, K⁺, Mg²⁺, fibrinogen, deferred drugs. No benefit after the plan: reassess the diagnosis`);

  /* ================= ENDOCRINE AND METABOLIC ================= */
  addAlgo("dka", "DKA: first 48 hours", `
* Hyperglycemia, ketonemia and acidosis
> Weight, GCS, blood gas, K⁺, Na⁺, ketones, osmolality, ECG
! Headache, falling GCS, bradycardia or abnormal pupils: **cerebral edema, treat now**
? Shock? || Yes || 10–20 mL/kg (max 1,000 mL) at a time, antibiotics, vasoactive drug || No
> Not in shock: 10–20 mL/kg (max 1,000 mL) over 20–30 min
> Deficit plus maintenance over 24–48 h, 0.45–0.9% saline
% K⁺ || Below 3.5 at arrival | **Hold insulin**, replace K⁺ with ECG || 3.5–5.4 | Potassium 40 mmol/L in the fluid || 5.5 or more, or anuria | No potassium yet, repeat hourly
> **After 1 h of fluid: insulin 0.05–0.1 unit/kg/h.** No bolus
? Glucose 17 mmol/L (300 mg/dL) or less, or falling above 5 mmol/L/h? || Yes || Add dextrose 5–12.5%. **Continue insulin** || No
> Hourly glucose, ketones, GCS. Electrolytes and blood gas every 2–4 h
? Acidosis not improving in 4–6 h? || Yes || Check insulin preparation and line, dose, sepsis ;; Hyperchloremia? || No
! No bicarbonate, except life-threatening hyperkalemia or severe acidosis with instability
= Acidosis cleared and drinking: SC insulin overlap, then stop the infusion`);

  addAlgo("hypoglycemia", "Hypoglycemia", `
* Glucose low, or seizure or coma of unknown cause
? Critical sample possible without delay? || Yes || Insulin, cortisol, growth hormone, ketones, lactate, ammonia, free fatty acids || No
% Condition || Awake, safe swallow | Oral glucose, repeat in 15 min || Reduced consciousness, IV access | **10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL)** || No IV access | **Glucagon 0.03 mg/kg IM (max 1 mg)**
> Glucose at 15 min, repeat the bolus once. Then dextrose infusion
? Persistent? || Yes || Increase the glucose infusion rate. Above 12.5%: central line || No
? Shock, hyponatremia, hyperkalemia or known steroid use? || Yes || **Hydrocortisone 2 mg/kg IV (max 100 mg)** || No
% Pattern || Low ketones, high glucose requirement | Hyperinsulinism: diazoxide or octreotide with endocrinology || High ketones, short stature | Hormone deficiency || High lactate, hepatomegaly | Glycogen storage disease || High ammonia, acidosis | Metabolic disease
? Requirement above 8 mg/kg/min? || Yes || PICU, endocrinology || No
= Stable on feeds. Unexplained insulin: safeguarding`);

  addAlgo("adrenal-crisis", "Adrenal crisis", `
* Shock, vomiting, hypoglycemia, hyponatremia, hyperkalemia, or steroid-dependent child with illness
> Glucose, Na⁺, K⁺, blood gas. Cortisol and ACTH if no delay
> **Hydrocortisone 2 mg/kg IV (max 100 mg) immediately.** No IV: IM
? Shock? || Yes || **0.9% saline 20 mL/kg (max 1,000 mL)**, repeat. Vasoactive if refractory || No
? Glucose low? || Yes || D10% 5 mL/kg IV (0.5 g/kg, max 250 mL), then infusion || No
? K⁺ high with ECG change? || Yes || Calcium. Avoid excess insulin: hypoglycemia || No
? Infection possible? || Yes || Antibiotics now, septic shock pathway || No
> Hydrocortisone 50–100 mg/m²/day divided every 6 h
> Na⁺ every 4 h: rise 8–10 mmol/L in 24 h at most
? Ambiguous genitalia, or virilization? || Yes || Congenital adrenal hyperplasia: 17-hydroxyprogesterone || No
= Taper as illness resolves. Fludrocortisone when the dose falls. Sick-day plan and emergency injection`);

  addAlgo("hyperammonemia", "Hyperammonemia", `
* Unexplained vomiting, somnolence, seizure, or respiratory alkalosis in a newborn
> Ammonia on ice, repeat. Blood gas, lactate, glucose, ketones, liver function, amino and organic acids
> **Stop protein, 24–48 h at most. Call the metabolic center**
> **D10% or higher at 1.5 × maintenance**, 8–10 mg/kg/min. Lipid. Insulin if hyperglycemia
% Weight || [0-20kg] Up to 20 kg | Sodium benzoate 250 mg/kg IV and sodium phenylacetate 250 mg/kg IV over 90–120 min || [20-kg] Over 20 kg | 5.5 g/m² of each
> Arginine by defect, not in arginase deficiency. NAGS deficiency possible: carglumic acid
? Above 150 µmol/L with encephalopathy, above 400 despite drugs, or above 300 and rising rapidly? || Yes || **Dialysis.** High-dose CKRT ;; Arrange access before the threshold || No
? Raised ICP? || Yes || Head elevation, 3% saline, avoid hypotonic fluid || No
? Seizure? || Yes || Levetiracetam. **No valproate** || No
? Liver failure? || Yes || Acute liver failure pathway || No
= Ammonia normal: protein by 24–48 h with dietetics`);

  addAlgo("dka-cerebral-edema", "Cerebral edema in DKA", `
* DKA with headache, vomiting, falling GCS, bradycardia, hypertension, incontinence or pupillary change
! **Treat on clinical signs. Do not wait for CT**
> Glucose, airway. Head 30°, midline. Call PICU
% Hyperosmolar therapy over 10–15 min || Mannitol | **0.5–1 g/kg IV (max 100 g)** || 3% saline | **2.5–5 mL/kg IV (max 250 mL)**
> Fluid: normal BP. Avoid both excess and hypotension. Continue insulin
? Improved in 15–30 min? || No || Repeat, or give the other drug || Yes
? Airway lost, or respiratory failure? || Yes || Senior intubation ;; **Keep PaCO₂ near the value before intubation** || No
? Seizure? || Yes || Treat, check Na⁺ and glucose || No
> CT after stabilization
? Thrombosis, stroke or hemorrhage on imaging? || Yes || Neurology, hematology, neurosurgery || No
= Hourly neurologic examination for 24 h. No bicarbonate`);

  addAlgo("euglycemic-dka-hhs", "Euglycemic DKA or HHS", `
* Ketoacidosis with near-normal glucose, or extreme hyperglycemia with little ketosis
> Blood gas, ketones, osmolality, K⁺, Na⁺, CK. SGLT2 inhibitor, pregnancy, fasting?
% Type || Glucose below 11 mmol/L with ketoacidosis | **Euglycemic DKA** || Osmolality above 320, minimal ketosis | **HHS**
> Shock: 0.9% saline 10–20 mL/kg IV (max 1,000 mL). HHS: 20 mL/kg (max 1,000 mL), often 40 mL/kg in total
? Euglycemic DKA? || Yes || **Dextrose with the fluid from the start** ;; Insulin 0.05–0.1 units/kg/h until ketones clear || No, HHS
> HHS: deficit 12–15% over 24–48 h, replace half of urine output
> HHS: osmolality falls 3–8 mOsm/kg/h, Na⁺ below 0.5 mmol/L/h
? HHS: glucose falling below 3 mmol/L/h on fluid alone? || Yes || Insulin 0.025–0.05 units/kg/h. No bolus || No
> K⁺ 40 mmol/L once below 5.5 with urine output. Thromboprophylaxis by risk
? Falling GCS? || Yes || DKA: treat cerebral edema ;; HHS: thrombosis, hemorrhage, seizure || No
= Treat the precipitant. No SGLT2 inhibitor`);

  addAlgo("refeeding-syndrome", "Refeeding: prevent and treat", `
* Malnutrition, prolonged fasting or rapid weight loss, before nutrition starts
> Phosphate, K⁺, Mg²⁺, glucose, ECG. Dietitian
> **Thiamine 2 mg/kg IV/PO (max 100 mg) before the first feed**
? Electrolytes low? || Yes || Correct before or with the start || No
> **Start 10–20 kcal/kg/day** in high risk, or 40–50% of goal. Advance by one-third every 1–2 days
> Electrolytes every 12–24 h for the first days
? Phosphate falls above 30%, or K⁺ or Mg²⁺ below range? || Yes || **Halve calories**, replace, repeat in 12 h || No
? Arrhythmia, heart failure, edema or respiratory weakness? || Yes || PICU, stop or halve feeds, IV replacement, restrict fluid || No
? Ataxia, ophthalmoplegia or confusion? || Yes || Wernicke encephalopathy: IV thiamine at treatment dose || No
= Goal at 4–7 days with stable electrolytes`);

  /* ================= INFECTION ================= */
  addAlgo("febrile-infant", "Febrile infant, 60 days or younger", `
* Temperature 38 °C or above, term infant
? Ill-appearing? || Yes || Resuscitate. **Full work-up, antibiotics now**, PICU || No
> Urinalysis, blood culture, inflammatory markers
% Age || [0-0.0603] 8–21 days | **Lumbar puncture, admit, antibiotics** ;; Ampicillin 50 mg/kg IV plus gentamicin 4 mg/kg IV or ceftazidime 50 mg/kg IV || [0.0603-0.0795] 22–28 days | Markers abnormal: lumbar puncture, ceftriaxone 50 mg/kg IV ;; Normal: shared decision || [0.0795-0.3] 29–60 days | By markers and urinalysis
? 29–60 days, inflammatory markers abnormal? || Yes || Consider lumbar puncture, antibiotics || No
? Urinalysis positive? || Yes || Ceftriaxone 50 mg/kg IV, or oral if well with normal markers || No
> Well, all markers normal, 29–60 days: close follow-up without antibiotics
? Vesicles, seizure, hepatitis or CSF pleocytosis? || Yes || **Acyclovir 20 mg/kg IV q8h**, HSV PCR || No
! No ceftriaxone with neonatal hyperbilirubinemia or IV calcium
= Cultures at 24–36 h negative and well: stop, discharge with a review plan`);

  addAlgo("toxic-shock", "Toxic shock syndrome", `
* Fever, hypotension, diffuse erythroderma, multiorgan involvement
> Septic shock resuscitation: oxygen, crystalloid, early vasoactive drug
> **Find the source:** tampon, wound, burn, nasal packing, abscess, varicella. Remove or drain
? Pain out of proportion, rapid spread or necrosis? || Yes || **Necrotizing fasciitis: surgery immediately** || No
> **Vancomycin 15 mg/kg IV q6h (max 2.5 g per dose, then by level) plus ceftriaxone 50 mg/kg IV (max 2 g)**
> **Clindamycin 13 mg/kg IV q8h (max 900 mg)** from the start: suppresses toxin
? Group A streptococcus confirmed? || Yes || Penicillin G plus clindamycin || No
? Refractory shock despite source control? || Yes || **IVIG 2 g/kg IV once (max per local protocol)**, infectious diseases ;; Hydrocortisone if adrenal insufficiency is suspected || No
> Correct calcium and coagulopathy, kidney support
? Still refractory? || Yes || ECMO discussion || No
= Narrow by culture. Desquamation at 1–2 weeks`);

  addAlgo("misc-pathway", "MIS-C", `
* Fever, inflammation and multiorgan involvement 2–6 weeks after SARS-CoV-2
> CBC, CRP, ferritin, troponin, BNP, D-dimer, ECG, **echo**, cultures
? Bacterial sepsis or toxic shock possible? || Yes || Antibiotics until excluded || No
? Shock? || Yes || Small boluses, early vasoactive drug by echo, PICU || No
> **IVIG 2 g/kg IV (max 100 g).** Slower with ventricular dysfunction
% Severity || Moderate to severe | Methylprednisolone 1–2 mg/kg/day IV (max 60 mg/day) || Life-threatening or refractory | Methylprednisolone 10–30 mg/kg IV daily (max 1 g)
> Aspirin 3–5 mg/kg PO daily (max 81 mg) if no bleeding risk
? Giant aneurysm, thrombosis, or EF below 35%? || Yes || Therapeutic enoxaparin, cardiology || No
? Fever or inflammation 24–36 h after treatment? || Yes || Anakinra or infliximab with rheumatology || No
= Taper corticosteroid over 2–3 weeks. Echo follow-up, activity restriction`);

  addAlgo("dengue-malaria", "Fever after travel to an endemic area", `
* Fever with shock, altered consciousness, jaundice, bleeding or severe vomiting
> Glucose, malaria smear and rapid test, CBC, hematocrit, lactate, dengue NS1, blood culture
% Diagnosis || Malaria with any severe feature | **Artesunate IV** at once, dose by weight in the next step ;; At 0, 12 and 24 h, then daily || Dengue with warning signs | Fluid by hematocrit and perfusion || Unclear | Treat bacterial sepsis as well
> [0-20kg] Severe malaria: **artesunate 3 mg/kg IV**
> [20-kg] Severe malaria: **artesunate 2.4 mg/kg IV**
? Strong suspicion of malaria, test delayed? || Yes || Give artesunate || No
? Malaria: hypoglycemia or seizure? || Yes || 10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL) || No
> Malaria: **no large boluses.** Transfuse on clinical grounds
? Dengue shock? || Yes || Crystalloid 10–20 mL/kg IV (max 1,000 mL) over 1 h, reassess hematocrit || No
? Dengue: hematocrit falling with worse perfusion? || Yes || **Bleeding: transfuse** || No
> Dengue recovery phase: stop IV fluid. No NSAID, no IM injection, no prophylactic platelets
? Pulmonary edema or ARDS? || Yes || Stop fluid, ventilate || No
= Malaria: full oral course, hemoglobin for 4 weeks. Notify public health`);

  addAlgo("meningococcal", "Fever with non-blanching rash", `
* Fever with petechiae or purpura, or rapid deterioration
> **Ceftriaxone 50 mg/kg IV (max 2 g) immediately.** No delay for tests or transfer
> Oxygen, two IV or IO lines, glucose, Ca²⁺, blood gas, coagulation, PCR
? Shock? || Yes || 10 mL/kg (max 500 mL) boluses, reassess each ;; **Early vasoactive drug:** myocardial dysfunction is common || No
? Catecholamine-refractory? || Yes || Hydrocortisone 1–2 mg/kg IV q6h (max 50 mg/dose) || No
? Meningitis signs? || Yes || Neuroprotective care. Defer lumbar puncture in shock or coagulopathy || No
? Purpura fulminans or cold limb? || Yes || Protect the limbs, no constriction, plastic and vascular surgery ;; Hematology || No
? Bleeding with DIC? || Yes || Platelets, plasma, cryoprecipitate || No
? Refractory shock or ARDS? || Yes || ECMO discussion || No
> Droplet precautions 24 h. Notify public health. Prophylaxis for close contacts
= Hearing test, skin and limb follow-up`);

  addAlgo("invasive-fungal", "Suspected invasive fungal infection", `
* Persistent fever on antibiotics, or sepsis, in an immunocompromised child
> Antibacterial cover continues. Repeat cultures, CT chest, galactomannan or beta-D-glucan
% Finding || Yeast in blood | **Candidemia** || Nodules, halo or cavity | **Aspergillosis** || Sinus disease, necrosis | **Mucormycosis**
% Treatment || Candida | Micafungin 2 mg/kg IV daily (max 100 mg) || Aspergillus, 2 to under 12 years | Voriconazole IV q12h, loading then maintenance dose under Detailed steps || Mucor, or unknown mold | **Liposomal amphotericin B 3–5 mg/kg IV daily**
? Candidemia with a central line? || Yes || **Remove the line** ;; Daily cultures, eyes, echo, abdominal ultrasound || No
? Localized lesion, hemoptysis or sinus necrosis? || Yes || Urgent surgical debridement || No
> Voriconazole: trough level, liver function, interactions. Amphotericin: K⁺, Mg²⁺, creatinine
> Reduce immunosuppression where possible
? No improvement? || Yes || Resistance, level, second pathogen, deep focus || No
= Candidemia: 14 days after the first negative culture and resolution. Mold: weeks to months`);

  addAlgo("tetanus", "Tetanus", `
* Trismus, rigidity and spasms with a clear sensorium
> Dark, quiet room, one-to-one nursing, airway equipment at the bedside
? Laryngospasm, frequent spasms or exhaustion? || Yes || **Elective intubation**, early tracheostomy || No
> **Human tetanus immunoglobulin 500 IU IM once**, before wound manipulation
> Wound debridement. **Metronidazole 7.5 mg/kg IV q6h (max 500 mg)** for 7–10 days
> Diazepam 0.1–0.2 mg/kg IV, titrated
? Spasms threaten ventilation? || Yes || Midazolam infusion, neuromuscular blockade, ventilation || No
? Labile BP, tachycardia or arrhythmia? || Yes || Exclude pain, urinary retention, hypoxemia ;; Magnesium infusion, opioid ;; **No long-acting beta-blocker** || No
> Enteral nutrition, thromboprophylaxis, pressure care
? Newborn? || Yes || Umbilical source, maternal immunization || No
= Wean sedation as spasms cease, over weeks. **Immunize:** infection gives no immunity`);
})();
