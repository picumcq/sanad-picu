"use strict";
/* One structure for every drug page: indication, monitoring, interactions, newborn, CKRT and ECMO.
   One line per drug: id | indication | monitoring | interactions | newborn | CKRT code | ECMO code. An empty field is not shown.
   Doses stay in the dosing data. Clearance and circuit notes are classes, not numbers: no figure is given where children have none. */
var DRUGX = (function () {
  var C = {
    M: "Minimal removal: high protein binding or large volume of distribution. No routine supplement.",
    T: "Titrate to effect. No fixed adjustment.",
    S: "Significant removal. Set dose and interval with pharmacy, using the **delivered** effluent dose. Reassess whenever the circuit stops.",
    L: "Removed by the circuit. Dose by serum level, from the first day.",
    E: "The circuit changes the serum level directly. Repeat the level before each dose.",
    U: "No reliable pediatric CKRT dose. Discuss with pharmacy."
  }, E = {
    Q: "High circuit sequestration expected (lipophilic or protein-bound). Requirement may rise, and rise again after an oxygenator change. Titrate to effect.",
    V: "Larger volume of distribution reported in children on ECMO. Do not reduce the first dose. Follow the level or the response.",
    G: "Larger volume of distribution and lower clearance reported. Full first dose, then interval by level.",
    F: "Larger volume of distribution and faster clearance reported. Expect higher requirements.",
    T: "Titrate to effect. Give into the patient, not the circuit, unless local policy differs.",
    U: "Few data in children. Follow the clinical response, and levels where available.",
    B: "Bleeding risk is additive with circuit anticoagulation.",
    X: "Do not give into the circuit before the oxygenator."
  };
  var T = `paracetamol|Pain, fever|Liver enzymes if repeated beyond 48–72 h; total daily dose from all routes|Enzyme inducers (phenytoin, phenobarbital, isoniazid) increase hepatotoxicity; prolonged use raises INR on warfarin|Longer intervals and lower daily maximum. Use a neonatal reference|M|U
ibuprofen|Pain, fever, from 6 months|Renal function, urine output, bleeding|Other NSAIDs, corticosteroids, anticoagulants, ACE inhibitors, diuretics: bleeding and AKI|Not for analgesia. Duct closure is a separate regimen|M|B
ondansetron|Nausea and vomiting|QTc with other risk factors, K⁺ and Mg²⁺|QT-prolonging drugs; serotonergic drugs|Not routine|M|U
diphenhydramine|Allergic reaction (adjunct), acute dystonia|Sedation, respiratory rate, heart rate|Additive sedation with opioids and benzodiazepines; anticholinergic drugs|Contraindicated|M|U
epinephrine-bolus|Cardiac arrest; anaphylaxis (IM)|ECG, pulse, blood pressure, capnography in CPR|Beta-blockers blunt the response; alkaline solutions inactivate it|Use the newborn resuscitation dose and the 0.1 mg/mL strength only|T|T
adenosine|Stable or IV-accessible supraventricular tachycardia; diagnosis of wide-complex rhythm|Continuous ECG recording during the push; defibrillator attached|Theophylline and caffeine antagonize; dipyridamole potentiates; carbamazepine increases block|Same per-kg dose|T|T
amiodarone|VF or pulseless VT refractory to shocks; tachyarrhythmia with a pulse, with expert advice|Continuous ECG, QTc, blood pressure during loading, thyroid and liver function|Increases digoxin, phenytoin, warfarin levels; bradycardia with beta-blockers; torsades with QT-prolonging drugs, including procainamide|Avoid preparations with benzyl alcohol|M|Q
atropine|Bradycardia from vagal tone or AV block; organophosphate poisoning|Heart rate; secretions and wheeze in organophosphate poisoning|Additive with other anticholinergics|Epinephrine is preferred in newborn resuscitation|M|T
epinephrine-inf|Septic shock (alternative to norepinephrine), low cardiac output, anaphylactic shock, post-arrest hypotension|Arterial pressure, heart rate, rhythm, lactate, glucose, K⁺, infusion site|Beta-blockers; MAO inhibitors; alkaline solutions|Same range; higher risk of hyperglycemia|T|T
norepinephrine|Vasodilatory shock; septic shock (alternative to epinephrine)|Arterial pressure, perfusion, urine output, infusion site|MAO inhibitors, tricyclics increase the response; alkaline solutions|Same range|T|T
dopamine|Shock when epinephrine and norepinephrine are not available|Arterial pressure, heart rate, rhythm, infusion site|MAO inhibitors; phenytoin IV (hypotension); alkaline solutions|Clearance is lower; begin at the low end|T|T
dobutamine|Low cardiac output with adequate blood pressure|Heart rate, rhythm, blood pressure, echo|Beta-blockers antagonize; alkaline solutions|Same range|T|T
milrinone|Low cardiac output after cardiac surgery; myocardial dysfunction with adequate blood pressure|Blood pressure, rhythm, renal function, platelets|Additive hypotension with vasodilators; precipitates with furosemide|Clearance is lower. Low end of the range|S|U
vasopressin|Catecholamine-resistant vasodilatory shock; diabetes insipidus (separate dose)|Na⁺, urine output, limb and gut perfusion, blood pressure|Catecholamines (additive vasoconstriction)|Hyponatremia is frequent|T|T
phenylephrine|Hypotension with preserved cardiac output; hypercyanotic spell|Blood pressure, reflex bradycardia, infusion site|MAO inhibitors|Specialist use|T|T
isoproterenol|Heart block or bradycardia while pacing is arranged|ECG, blood pressure, ischemia|Beta-blockers antagonize; other catecholamines|Specialist use|T|T
levosimendan|Severe low cardiac output refractory to standard inotropes|Blood pressure, heart rate, K⁺|Additive hypotension with vasodilators|Limited data|M|U
nicardipine|Hypertensive emergency|Arterial pressure, heart rate, infusion site|Fentanyl (hypotension); cyclosporine and tacrolimus levels increase|Specialist use: calcium-dependent myocardium|M|Q
labetalol|Hypertensive emergency|Blood pressure, heart rate, wheeze, glucose|Verapamil, diltiazem, other beta-blockers|Specialist use|M|U
esmolol|Tachyarrhythmia; hypertension after coarctation repair|ECG, arterial pressure, glucose|Verapamil, diltiazem, digoxin (bradycardia)|Limited data|M|T
nitroprusside|Hypertensive emergency; severe afterload excess|Arterial pressure, lactate, acid–base status, cyanide or thiocyanate if prolonged|Other vasodilators; phosphodiesterase inhibitors|Specialist use|S|T
nitroglycerin|Afterload and preload reduction, coronary vasodilation after surgery|Arterial pressure, methemoglobin if prolonged|Sildenafil: severe hypotension|Specialist use|T|Q
hydralazine|Hypertension|Blood pressure, reflex tachycardia|Other antihypertensives|Longer interval|M|U
amlodipine|Chronic hypertension|Blood pressure, edema|CYP3A4 inhibitors (azoles, macrolides); simvastatin|Not usual|M|U
captopril|Hypertension, heart failure|Blood pressure after the first dose, K⁺, creatinine|Potassium-sparing diuretics, NSAIDs, potassium supplements|Very low initial dose: prolonged hypotension and AKI|S|U
propranolol|Hypercyanotic spell, arrhythmia, thyroid storm|Heart rate, blood pressure, glucose, wheeze|Verapamil, diltiazem, amiodarone|Hypoglycemia|M|Q
lidocaine|VF or pulseless VT refractory to shocks; ventricular arrhythmia|ECG, level if infusion exceeds 24 h, neurological signs of toxicity|Beta-blockers and cimetidine raise the level; other local anesthetics|Clearance is lower. Reduce the infusion|M|U
procainamide|Tachyarrhythmia with a pulse, with expert advice|Continuous ECG: stop for QRS widening above 50% or hypotension; level|Not with amiodarone or other QT-prolonging drugs|Specialist use|S|U
digoxin|Heart failure, supraventricular arrhythmia|Level at least 6 h after a dose, K⁺, Mg²⁺, Ca²⁺, ECG, creatinine|Amiodarone, verapamil, macrolides raise the level; diuretics increase toxicity through hypokalemia|Lower doses in preterm infants|M|U
alprostadil|Duct-dependent congenital heart disease|Apnea, temperature, blood pressure, SpO₂, urine output|Heparin (bleeding)|Main group. Apnea is dose-related and more frequent below 2 kg|T|T
enalaprilat|Hypertension, heart failure|Blood pressure, K⁺, creatinine|Potassium-sparing diuretics, NSAIDs|Prolonged hypotension and AKI|S|U
bosentan|Pulmonary arterial hypertension|Liver enzymes monthly, hemoglobin; pregnancy test where relevant|Cyclosporine and glibenclamide are contraindicated; lowers sildenafil level|Limited data|M|U
fentanyl|Analgesia, procedural sedation, analgesia during ventilation|Pain and sedation scores, respiratory rate, SpO₂, chest wall rigidity|Benzodiazepines (respiratory depression); CYP3A4 inhibitors (azoles, macrolides); serotonergic drugs|Longer half-life. Low end of the range|M|Q
midazolam|Sedation; status epilepticus|Sedation score, respiratory rate, blood pressure, withdrawal score after 5 days|Opioids (respiratory depression); CYP3A4 inhibitors and inducers|Half-life is much longer: accumulation. Avoid rapid bolus|M|F
morphine|Analgesia|Pain and sedation scores, respiratory rate, blood pressure, withdrawal score|Benzodiazepines; other sedatives|Clearance is low. Reduced dose and continuous cardiorespiratory monitoring|S|F
ketamine|Induction, procedural sedation and analgesia, adjunct in bronchospasm|Airway, secretions, blood pressure, emergence reaction|Benzodiazepines prolong recovery|Specialist use under 3 months|M|T
dexmedetomidine|Sedation during ventilation and procedures|Heart rate, blood pressure, sedation score|Beta-blockers and digoxin (bradycardia); other sedatives|Clearance is lower in preterm infants|M|Q
propofol|Induction, short procedures, short-term sedation|Blood pressure, lactate, CK, triglycerides, ECG; infusion duration|Additive hypotension and respiratory depression with opioids|Not for infusion|M|Q
etomidate|Induction with unstable hemodynamics when ketamine is unsuitable|Blood pressure; adrenal insufficiency for 24 h|Avoid in sepsis|Not usual|M|U
remifentanil|Short, intense analgesia|Respiratory rate, blood pressure, rigidity; analgesia before stopping|Other opioids and sedatives|Limited data|M|T
hydromorphone|Moderate to severe pain, alternative to morphine|Pain and sedation scores, respiratory rate|Benzodiazepines|Avoid: limited data|S|T
methadone|Opioid weaning; severe pain|QTc, sedation score, respiratory rate for several days (accumulation)|QT-prolonging drugs; CYP inducers (rifampin, phenytoin) cause withdrawal|Specialist use|M|Q
clonidine|Sedation adjunct, withdrawal, hypertension|Blood pressure, heart rate; rebound hypertension on stopping|Beta-blockers (rebound hypertension)|Specialist use|M|F
ketorolac|Moderate pain, short term|Creatinine, urine output, bleeding; at most 5 days|Other NSAIDs, anticoagulants, probenecid|Avoid under 1 month|M|B
gabapentin|Neuropathic pain, neuroirritability|Sedation, renal function|Opioids (respiratory depression)|Specialist use|S|U
rocuronium|Rapid sequence intubation, paralysis for ventilation|Train-of-four, sedation depth, capnography|Aminoglycosides, magnesium, corticosteroids prolong the effect; anticonvulsants shorten it|Longer duration|M|T
cisatracurium|Paralysis for ventilation, in renal or hepatic failure|Train-of-four, sedation depth|Aminoglycosides, magnesium|Longer duration|M|T
vecuronium|Paralysis for ventilation|Train-of-four, sedation depth|Aminoglycosides, magnesium, corticosteroids|Longer duration|M|T
atracurium|Paralysis for ventilation, in renal or hepatic failure|Train-of-four, blood pressure, flushing|Aminoglycosides, magnesium|Longer duration|M|T
suxamethonium|Rapid sequence intubation when rocuronium is unsuitable|ECG, K⁺, temperature, EtCO₂|Neostigmine prolongs the effect; digoxin (arrhythmia)|Higher per-kg dose; bradycardia|M|T
levetiracetam|Status epilepticus, seizure prophylaxis|Seizures, behavior, renal function|Few|Specialist dose|S|V
fosphenytoin|Status epilepticus after a benzodiazepine|ECG, blood pressure, free or albumin-corrected level|Valproate displaces it; induces metabolism of many drugs|Clearance changes rapidly. Use levels|M|Q
lorazepam|Status epilepticus, sedation, withdrawal|Respiratory rate, sedation; osmolar gap with prolonged high dose|Opioids (respiratory depression); valproate raises the level|Preservative (benzyl alcohol, propylene glycol)|M|Q
diazepam|Status epilepticus without lorazepam; spasm|Respiratory rate, sedation|Opioids|Avoid: preservative, prolonged half-life|M|Q
phenobarbital|Neonatal seizures; status epilepticus|Respiratory rate, blood pressure, level|Strong enzyme inducer; valproate raises the level|First-line in neonatal seizures. Long half-life|L|Q
phenytoin|Status epilepticus when fosphenytoin is not available|ECG, blood pressure, IV site, free or corrected level|Enzyme inducer; valproate displaces it|Use levels|M|Q
valproate|Status epilepticus after a benzodiazepine|Ammonia, platelets, liver enzymes, lipase|**Carbapenems lower the level: do not combine**; raises phenobarbital and lamotrigine|Avoid under 2 years and in suspected mitochondrial or urea cycle disease|M|Q
lacosamide|Status epilepticus, adjunct|ECG (PR interval)|Other PR-prolonging drugs|Limited data|S|U
brivaracetam|Seizures, alternative to levetiracetam|Behavior, sedation|Rifampin lowers the level|Limited data|U|U
pentobarbital|Refractory status epilepticus; refractory intracranial hypertension|Continuous EEG, arterial pressure, temperature, infection|Enzyme inducer|Specialist use|M|Q
topiramate|Refractory seizures, adjunct|Bicarbonate, temperature, stones|Valproate (hyperammonemia); carbonic anhydrase inhibitors|Limited data|S|U
clobazam|Seizures, adjunct|Sedation, respiratory rate|Opioids; CYP2C19 inhibitors|Limited data|M|U
pyridoxine|Pyridoxine-dependent seizures; isoniazid poisoning|Apnea after the first dose; EEG|Lowers levodopa effect|Main group: be ready to ventilate|U|U
mannitol|Intracranial hypertension, herniation|Serum osmolality, Na⁺, volume status, urine output|Nephrotoxic drugs|Avoid in preterm infants|S|T
hypertonic-saline|Intracranial hypertension, herniation; symptomatic hyponatremia|Na⁺, osmolality, Cl⁻, infusion site|Few|Avoid rapid Na⁺ change|E|T
naloxone|Opioid-induced respiratory depression|Respiratory rate; re-sedation for several hours; withdrawal, pulmonary edema|Antagonizes all opioids|Not for the infant of an opioid-dependent mother: seizures|M|T
flumazenil|Iatrogenic benzodiazepine over-sedation|Seizures, re-sedation|**Not after mixed overdose with tricyclics, or in benzodiazepine-dependent patients**|Limited data|M|U
sugammadex|Reversal of rocuronium or vecuronium|Train-of-four, heart rate|Toremifene; reduces hormonal contraceptive effect|Limited data|S|U
neostigmine|Reversal of non-depolarizing block with train-of-four recovery|Train-of-four, heart rate, secretions|Give atropine or glycopyrrolate first; prolongs succinylcholine|Same per-kg dose with an anticholinergic|M|T
salbutamol|Acute bronchospasm; hyperkalemia (nebulized)|Heart rate, K⁺, lactate, glucose, work of breathing|Beta-blockers; loop diuretics (hypokalemia)|Rarely effective|M|T
ipratropium|Severe acute asthma, with salbutamol, first hours|Heart rate, pupils|Other anticholinergics|Not usual||
levalbuterol|Acute bronchospasm|Heart rate, K⁺|Beta-blockers|Limited data||
terbutaline|Severe asthma refractory to inhaled treatment|ECG, K⁺, lactate, troponin if prolonged|Beta-blockers; other sympathomimetics|Not usual|U|U
aminophylline|Life-threatening asthma refractory to other treatment|Level, ECG, seizures, K⁺|Macrolides, ciprofloxacin raise the level; phenytoin, phenobarbital lower it|Caffeine is preferred for apnea|L|U
heliox|Upper airway obstruction, severe asthma, as a bridge|SpO₂, FiO₂ requirement|Alters flow meters and ventilator volumes||| 
acetylcysteine-neb|Thick secretions, plastic bronchitis|Bronchospasm: give salbutamol first|Do not mix with antibiotics|Limited data||
dornase|Cystic fibrosis; selected atelectasis|Bronchospasm|Do not mix with other nebulized drugs|Limited data||
saline-neb|Secretion clearance|Bronchospasm|Few|Used in bronchiolitis in some units||
glycopyrrolate|Excess secretions; with neostigmine|Heart rate, urinary retention, ileus, mucus plugs|Other anticholinergics|Limited data|S|U
epinephrine-neb|Croup, post-extubation stridor|Heart rate; rebound for 2–4 h|Other sympathomimetics|Used for post-extubation stridor||
dexamethasone|Croup, asthma, before extubation, cerebral edema from tumor, meningitis|Glucose, blood pressure, infection|NSAIDs (bleeding); enzyme inducers lower the effect|Neurodevelopmental risk: specialist use|M|U
budesonide|Croup, when oral treatment is not possible; asthma controller|Oral candidiasis|CYP3A4 inhibitors|Specialist use||
methylprednisolone|Severe asthma; immune-mediated disease|Glucose, blood pressure, infection, K⁺|Neuromuscular blockers (myopathy); NSAIDs|Specialist use|M|U
prednisolone|Acute asthma, step-down from IV|Glucose, blood pressure|NSAIDs; enzyme inducers|Specialist use|M|U
tobramycin-neb|Cystic fibrosis; tracheostomy or ventilator infection, selected|Bronchospasm; level in renal impairment|Systemic aminoglycosides|Limited data||
aztreonam-neb|Cystic fibrosis with Pseudomonas|Bronchospasm|Few|Limited data||
nitric-oxide|Pulmonary hypertension; persistent pulmonary hypertension of the newborn; refractory hypoxemia, selected|Methemoglobin, NO₂, SpO₂; rebound on stopping|Other vasodilators; nitrates (methemoglobin)|Licensed for term and near-term infants||
sildenafil|Pulmonary hypertension; weaning from nitric oxide|Blood pressure, SpO₂|**Nitrates: severe hypotension**; CYP3A4 inhibitors|Specialist use|M|F
caffeine|Apnea of prematurity|Heart rate, feeding, weight gain|Adenosine is antagonized; ciprofloxacin raises the level|Main group: preterm infants|U|U
calcium-gluconate|Hypocalcemia, hyperkalemia with ECG change, calcium-channel blocker toxicity|Ionized Ca²⁺, ECG, infusion site|**Ceftriaxone: never in the same line; avoid in newborns**; digoxin; precipitates with bicarbonate and phosphate|Slow infusion; central line preferred|E|E1
sodium-bicarbonate|Hyperkalemia, sodium-channel blocker toxicity, severe bicarbonate loss|pH, PaCO₂, Na⁺, K⁺, ionized Ca²⁺|Inactivates catecholamines; precipitates with calcium|Dilute to 4.2%; slow|E|E1
dextrose|Hypoglycemia; with insulin in hyperkalemia|Glucose every 15–30 min|Few|Smaller bolus, then infusion|E|T
magnesium|Severe asthma, torsades, hypomagnesemia|Blood pressure, reflexes, respiratory rate, level|Prolongs neuromuscular block; calcium antagonizes|Hypotonia, apnea|E|T
potassium-chloride|Hypokalemia|Continuous ECG above 0.25 mmol/kg/h; repeat K⁺; infusion site|ACE inhibitors, spironolactone, heparin|Confirm urine output first|E|T
potassium-phosphate|Hypophosphatemia|Phosphate, K⁺, Ca²⁺, ECG|Precipitates with calcium|Ca²⁺ falls|E|T
calcium-chloride|Hypocalcemia, hyperkalemia or calcium-channel blocker toxicity in arrest|Ionized Ca²⁺, ECG|Digoxin; ceftriaxone; bicarbonate, phosphate|Central line only|E|E1
glucagon|Hypoglycemia without IV access; beta-blocker poisoning|Glucose, vomiting, K⁺|Raises INR on warfarin|Needs liver glycogen|T|T
methylene-blue|Methemoglobinemia; refractory vasoplegia, selected|Methemoglobin, hemolysis; SpO₂ reads falsely low|**Serotonergic drugs: serotonin syndrome**; ineffective and hemolytic in G6PD deficiency|Lower dose: hemolysis|U|U
hydroxocobalamin|Cyanide poisoning, smoke inhalation with lactate above 8–10 mmol/L|Blood pressure; red discoloration interferes with co-oximetry and colorimetric tests|Separate line from thiosulfate|Limited data|D1|U
pralidoxime|Organophosphate poisoning with weakness, with atropine|Muscle strength, respiratory function, blood pressure|Aminophylline, succinylcholine, morphine are avoided in organophosphate poisoning|Limited data|S|U
digoxin-fab|Life-threatening digoxin toxicity|K⁺, ECG; the digoxin level is unreliable after treatment|Few|Same calculation|M|U
deferoxamine|Severe iron poisoning|Blood pressure, urine color, lung function after 24 h|Vitamin C in high dose|Limited data|S|U
fomepizole|Methanol or ethylene glycol poisoning|Osmolar gap, anion gap, toxic alcohol level|Ethanol: each inhibits metabolism of the other|Limited data|S|U
dantrolene|Malignant hyperthermia; severe NMS, selected|Temperature, EtCO₂, CK, K⁺, strength|**Verapamil: hyperkalemia and collapse**|Limited data|M|U
levocarnitine|Organic acidemia, carnitine deficiency, valproate toxicity|Ammonia, acid–base status, diarrhea|Few|Same per-kg dose|S|U
ammonia-scavengers|Acute hyperammonemia, urea cycle disorder|Ammonia, K⁺, Na⁺, anion gap|Valproate, corticosteroids raise ammonia|Main group. Central line|S|U
arginine|Urea cycle disorder, except arginase deficiency|Cl⁻, pH, blood pressure, K⁺|Potassium-sparing diuretics|Main group|S|U
carglumic-acid|NAGS deficiency; propionic or methylmalonic acidemia with hyperammonemia|Ammonia|Few|Main group|U|U
insulin|DKA, hyperkalemia, stress hyperglycemia|Glucose hourly, K⁺ every 2–4 h|Beta-blockers mask hypoglycemia; corticosteroids|Lower rate; adheres to tubing: prime the line|M|T
hydrocortisone|Adrenal insufficiency; catecholamine-resistant shock with suspected adrenal insufficiency|Glucose, Na⁺, blood pressure|Enzyme inducers lower the effect|Same body-surface dose|M|U
levothyroxine|Hypothyroidism, myxedema; organ donor|Free T4, TSH, heart rate, rhythm|Iron, calcium, sucralfate reduce absorption|Early treatment in congenital hypothyroidism|M|U
methimazole|Hyperthyroidism|Neutrophils if febrile, liver enzymes, T4|Warfarin, digoxin as thyroid state changes|Neonatal Graves disease|U|U
desmopressin|Hemophilia A, von Willebrand disease; diabetes insipidus (separate dose)|Na⁺, fluid restriction, urine output|NSAIDs, carbamazepine (hyponatremia)|Avoid for bleeding under 2 years: hyponatremic seizures|U|U
furosemide|Fluid overload, hypercalcemia|Urine output, K⁺, Na⁺, Mg²⁺, creatinine, hearing|Aminoglycosides (ototoxicity); digoxin through hypokalemia; precipitates with milrinone|Longer interval|M|U
bumetanide|Fluid overload refractory to furosemide|K⁺, Na⁺, creatinine|Aminoglycosides|Longer half-life|M|G1
chlorothiazide|Fluid overload, with a loop diuretic|K⁺, Na⁺, Cl⁻, Ca²⁺, glucose|Digoxin through hypokalemia|Displaces bilirubin|M|U
spironolactone|Heart failure, ascites, potassium-sparing diuresis|K⁺, creatinine|ACE inhibitors, potassium supplements|Limited data|M|U
acetazolamide|Chloride-resistant metabolic alkalosis; raised ICP, selected|Bicarbonate, K⁺, PaCO₂|Salicylates; topiramate|Limited data|U|U
heparin|Venous or arterial thrombosis; circuit and line patency|Anti-Xa or aPTT, platelets (HIT), bleeding|Other anticoagulants, antiplatelets|Higher requirement; use preservative-free product|M|AC
enoxaparin|Treatment or prevention of thrombosis|Anti-Xa 4 h after a dose, platelets, creatinine|Antiplatelets, NSAIDs|Higher per-kg dose|U|B
protamine|Heparin reversal|Blood pressure, pulmonary pressure, aPTT|Few|Same ratio|M|B1
vitamin-k|Vitamin K deficiency, warfarin reversal, liver failure trial|INR at 6–12 h|Antagonizes warfarin|Prophylaxis at birth|M|U
tranexamic-acid|Major bleeding, trauma, cardiac surgery|Seizures, thrombosis, renal function|Factor concentrates, hormonal contraception (thrombosis)|Limited data|S|B2
alteplase|Catheter occlusion; massive pulmonary embolism; limb- or life-threatening thrombosis|Fibrinogen, platelets, neurological status, bleeding sites|All anticoagulants and antiplatelets|Head ultrasound first; plasminogen is low|M|B
bivalirudin|Heparin-induced thrombocytopenia; ECMO anticoagulation, alternative|aPTT or dilute thrombin time, renal function; clot in areas of stasis|Other anticoagulants|Limited data|S|AC2
factor-viia|Hemophilia with inhibitors, factor VII deficiency|Thrombosis, clinical hemostasis|Prothrombin complex concentrate (thrombosis)|Limited data|M|B2
immunoglobulin|Kawasaki disease, MIS-C, Guillain-Barré syndrome, toxic shock syndrome, low IgG|Vital signs during infusion, renal function, hemolysis|Live vaccines: delay|Hemolytic disease of the newborn|M|U
rasburicase|Tumor lysis syndrome with high uric acid|Uric acid (sample on ice), hemolysis, methemoglobin|**Contraindicated in G6PD deficiency**|Limited data|M|U
allopurinol|Prevention of tumor lysis syndrome|Uric acid, creatinine, rash|**Azathioprine and mercaptopurine: reduce their dose**|Limited data|S|U
ceftriaxone|Community-acquired sepsis, meningitis, pneumonia|Bilirubin, blood count, biliary sludge|**Calcium-containing IV solutions**|Avoid: bilirubin displacement and calcium precipitation. Use cefotaxime or cefepime|M|U
vancomycin|MRSA, resistant gram-positive infection|AUC or trough level, creatinine, infusion reaction|Piperacillin–tazobactam, aminoglycosides, loop diuretics (AKI)|Interval by postmenstrual age and creatinine|L|G2
meropenem|Resistant gram-negative infection, meningitis, severe sepsis|Seizures, creatinine|**Valproate: level falls, do not combine**|Interval by gestational and postnatal age|S|U
ampicillin|Neonatal sepsis, Listeria, enterococcus|Rash, creatinine, seizures at high dose|Allopurinol (rash)|Interval by gestational and postnatal age|S|U
ampicillin-sulbactam|Aspiration, deep neck and skin infection|Rash, creatinine|Allopurinol (rash)|Specialist dose|S|U
cefazolin|Surgical prophylaxis, MSSA infection|Creatinine|Few|Longer interval|S|U
oxacillin|MSSA infection|Creatinine, liver enzymes, neutrophils|Few|Longer interval|M|U
cefotaxime|Neonatal sepsis and meningitis|Creatinine, neutrophils|Few|Preferred to ceftriaxone in the first month|S|V
ceftazidime|Pseudomonas infection|Creatinine, encephalopathy|Few|Longer interval|S|U
cefepime|Febrile neutropenia, hospital-acquired infection|Creatinine, encephalopathy|Aminoglycosides (AKI)|Longer interval|S|U
ceftazidime-avibactam|Carbapenem-resistant Enterobacterales, by susceptibility|Creatinine, encephalopathy|Few|Limited data|S|U
pip-tazo|Intra-abdominal and hospital-acquired infection, febrile neutropenia|Creatinine, K⁺, platelets|Vancomycin (AKI); methotrexate level rises|Interval by gestational and postnatal age|S|V
imipenem|Resistant gram-negative infection, not for meningitis|Seizures, creatinine|**Valproate: do not combine**; ganciclovir (seizures)|Not usual|S|U
gentamicin|Gram-negative infection, synergy in endocarditis|Trough and peak, creatinine, hearing|Loop diuretics, vancomycin, amphotericin; prolongs neuromuscular block|Extended interval by postmenstrual age|L|G
amikacin|Resistant gram-negative infection|Trough and peak, creatinine, hearing|Loop diuretics, vancomycin, amphotericin; prolongs neuromuscular block|Extended interval by postmenstrual age|L|G2
clindamycin|Toxin suppression in toxic shock, anaerobic and skin infection|Diarrhea (C. difficile)|Prolongs neuromuscular block; antagonism with macrolides|Longer interval|M|U
metronidazole|Anaerobic infection, C. difficile (IV in fulminant disease)|Neuropathy if prolonged|Warfarin, phenytoin, lithium; alcohol|Longer interval|S|U
linezolid|MRSA, vancomycin-resistant enterococcus|Platelets weekly, lactate|**Serotonergic drugs: serotonin syndrome**; sympathomimetics|Longer interval in preterm infants|U|U
teicoplanin|MRSA, line infection|Trough level, creatinine|Aminoglycosides|Specialist dose|L|U
colistin|Carbapenem-resistant gram-negative infection|Creatinine, neurotoxicity|Nephrotoxic drugs; neuromuscular blockers|Limited data|U|U
ciprofloxacin|Resistant gram-negative infection, by susceptibility|QTc, tendon pain, glucose|Theophylline and caffeine levels rise; QT-prolonging drugs; calcium and iron reduce absorption|Specialist use|M|U
levofloxacin|Resistant pneumonia, by susceptibility|QTc, tendon pain, glucose|QT-prolonging drugs; calcium and iron reduce absorption|Limited data|S|U
azithromycin|Atypical pneumonia, pertussis|QTc, liver enzymes|QT-prolonging drugs; digoxin level rises|Pyloric stenosis under 6 weeks|M|U
co-trimoxazole|Pneumocystis treatment and prophylaxis|K⁺, blood count, creatinine, rash|ACE inhibitors, spironolactone (hyperkalemia); methotrexate|Avoid: kernicterus|S|U
aciclovir|Herpes simplex encephalitis, neonatal herpes, varicella|Creatinine, hydration, neurological signs|Nephrotoxic drugs|Main group: 3 divided doses, longer course|S|V2
fluconazole|Candida infection, prophylaxis|Liver enzymes, QTc|Raises phenytoin, midazolam, tacrolimus, warfarin|Longer interval|S|V
micafungin|Invasive candidiasis|Liver enzymes|Few|Higher per-kg dose|M|F
ambisome|Invasive fungal infection, mucormycosis, leishmaniasis|Creatinine, K⁺, Mg²⁺, infusion reaction|Nephrotoxic drugs; corticosteroids (hypokalemia)|Same per-kg dose|M|Q
oseltamivir|Influenza, severe or high-risk|Vomiting, behavior|Few|Specialist dose|S|U
caspofungin|Invasive candidiasis, febrile neutropenia|Liver enzymes|Cyclosporine; rifampin, phenytoin lower the level|Specialist dose|M|CF
voriconazole|Invasive aspergillosis|Trough level, liver enzymes, QTc, vision|Many: tacrolimus, cyclosporine, midazolam, fentanyl, phenytoin, rifampin|Limited data|M|Q
pantoprazole|Upper GI bleeding, stress ulcer prevention in high risk|Mg²⁺ if prolonged, infection|Reduces absorption of azoles; methotrexate|Limited data|M|U
famotidine|Stress ulcer prevention|Creatinine, platelets, delirium|Reduces absorption of azoles|Longer interval|S|U
metoclopramide|Gastroparesis, feeding intolerance, second line|Dystonia, QTc; at most 5 days|Other dopamine antagonists; serotonergic drugs|Avoid|S|U
octreotide|Variceal bleeding, chylothorax, sulfonylurea poisoning, hyperinsulinism|Glucose, heart rate, gut perfusion|Insulin, cyclosporine|Necrotizing enterocolitis reported|U|U
lactulose|Hepatic encephalopathy, constipation|Stools, Na⁺, K⁺, abdominal distension|Few|Diarrhea and dehydration|T|T`;
  var X = { E1: "Give through a central line in the patient. Calcium and bicarbonate change circuit chemistry and ionized Ca²⁺: repeat the level.", D1: "Discolors the effluent and can trigger the **blood leak alarm**.", G1: "Lower clearance reported in children on ECMO.", G2: "Clearance is variable, often lower than in other children. Full first dose, then interval by level.", V2: "Smaller volume of distribution reported in children on ECMO. Follow renal function.", CF: "Faster clearance reported in children on ECMO.", AC: "Standard circuit anticoagulant. Titrate by the local anti-Xa, aPTT or ACT protocol.", AC2: "Alternative circuit anticoagulant. Monitor areas of stasis, where it is degraded and clot forms.", B1: "Risk of acute circuit and patient thrombosis. Avoid while on circuit unless bleeding is life-threatening.", B2: "Risk of circuit thrombosis. Inspect the oxygenator after each dose." };
  var out = {};
  T.split("\n").forEach(function (l) { var f = l.split("|").map(function (x) { return x.trim(); }); out[f[0]] = { ind: f[1], mon: f[2], inter: f[3] === "Few" ? "" : f[3], neo: f[4], crrt: C[f[5]] || X[f[5]] || "", ecmo: E[f[6]] || X[f[6]] || "" }; });
  return out;
})();
var DRUGX_SRC = "Harriet Lane Handbook, 2026, and Fuhrman and Zimmerman’s Pediatric Critical Care, 6th ed. The main interactions and newborn cautions were checked where these books list them; the rest is standard clinical pharmacology. Confirm with your formulary.\nMcKnite AM, Green DJ, Nelson R, et al. Medication patterns and dosing guidance in pediatric patients supported with intermittent hemodialysis or continuous kidney replacement therapy. Pediatr Nephrol. 2024;39(5):1521-1532. DOI: 10.1007/s00467-023-06199-z. PMID: 38051389.\nSutiman N, Koh JC, Watt K, et al. Pharmacokinetics Alterations in Critically Ill Pediatric Patients on Extracorporeal Membrane Oxygenation: A Systematic Review. Front Pediatr. 2020;8:260. DOI: 10.3389/fped.2020.00260. PMID: 32670992.\nZimmerman KO, Dallefeld SH, Hornik CP, et al. Sedative and Analgesic Pharmacokinetics During Pediatric ECMO. J Pediatr Pharmacol Ther. 2020;25(8):675-688. DOI: 10.5863/1551-6776-25.8.675. PMID: 33214778.";
