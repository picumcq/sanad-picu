"use strict";
/* Abbreviations of the PICU, read by the search: short form | meaning | words that find the page. "=" names the page that must come first. */
var ABBR = (function () {
  var t = `abg|Arterial blood gas|=calc/abg;blood gas
acs|Abdominal compartment syndrome, or acute chest syndrome|abdominal compartment;acute chest
cdh|Congenital diaphragmatic hernia|=pathway/postop-thoracic
ea|Esophageal atresia|=pathway/postop-thoracic
tef|Tracheoesophageal fistula|=pathway/postop-thoracic
ltr|Laryngotracheal reconstruction|=pathway/postop-airway
hat|Hepatic artery thrombosis|=pathway/postop-liver
dgf|Delayed graft function|=pathway/postop-kidney
psf|Posterior spinal fusion|=pathway/postop-spine
haec|Hirschsprung-associated enterocolitis|=pathway/postop-abdominal
vats|Video-assisted thoracoscopic surgery|=pathway/postop-thoracic
adem|Acute disseminated encephalomyelitis|
aki|Acute kidney injury|
akd|Acute kidney disease|acute kidney injury
alcapa|Anomalous left coronary artery from the pulmonary artery|=pathway/op-alcapa
alf|Acute liver failure|
aml|Acute myeloid leukemia|leukostasis;tumor lysis
app|Abdominal perfusion pressure|abdominal compartment
ards|Acute respiratory distress syndrome|pards
avsd|Atrioventricular septal defect|
asd|Atrial septal defect|
bipap|Bilevel positive airway pressure|respiratory failure
bp|Blood pressure|=calc/bp-percentile
bpd|Bronchopulmonary dysplasia|preterm
bsa|Body surface area|
bvm|Bag-valve-mask ventilation|=pathway/rsi-airway;airway
cah|Congenital adrenal hyperplasia|adrenal crisis
capd|Cornell Assessment of Pediatric Delirium|delirium
cars|Cytokine release syndrome after CAR-T cells|cart
crs|Cytokine release syndrome|
cauti|Catheter-associated urinary tract infection|
chb|Complete heart block|bradycardia
chd|Congenital heart disease|duct-dependent
chf|Congestive heart failure|cardiogenic shock
ckd|Chronic kidney disease|egfr
ckrt|Continuous kidney replacement therapy|=pathway/ckrt
crrt|Continuous renal replacement therapy|=pathway/ckrt;ckrt
clabsi|Central line-associated bloodstream infection|
co|Carbon monoxide|carbon monoxide
cpap|Continuous positive airway pressure|respiratory failure
cpb|Cardiopulmonary bypass|postoperative cardiac
cpp|Cerebral perfusion pressure|
cpr|Cardiopulmonary resuscitation|cardiac arrest
csf|Cerebrospinal fluid|
csvt|Cerebral sinus venous thrombosis|stroke
csw|Cerebral salt wasting|
cvc|Central venous catheter|=pathway/central-line;central line
cvp|Central venous pressure|central venous
cvvh|Continuous venovenous hemofiltration|ckrt
cvvhd|Continuous venovenous hemodialysis|ckrt
cvvhdf|Continuous venovenous hemodiafiltration|ckrt
dic|Disseminated intravascular coagulation|
di|Diabetes insipidus|=pathway/hyponatremia-siadh;hyponatremia;hypernatremia
dka|Diabetic ketoacidosis|
dress|Drug reaction with eosinophilia and systemic symptoms|
dvt|Deep vein thrombosis|=drug/heparin;thrombosis
ecls|Extracorporeal life support|ecmo
ecmo|Extracorporeal membrane oxygenation|
ecpr|Extracorporeal CPR|ecmo
eeg|Electroencephalography|status epilepticus
ekg|Electrocardiogram|ecg
ett|Endotracheal tube|=calc/ett
evd|External ventricular drain|neurosurgery
fena|Fractional excretion of sodium|
ffp|Fresh frozen plasma|=pathway/transfusion;transfusion
fires|Febrile infection-related epilepsy syndrome|super-refractory
flacc|Face, Legs, Activity, Cry, Consolability scale|
fio2|Fraction of inspired oxygen|oxygen
gbs|Guillain-Barré syndrome|=pathway/gbs-weakness
gcs|Glasgow Coma Scale|
gir|Glucose infusion rate|
gvhd|Graft-versus-host disease|hsct
hie|Hypoxic-ischemic encephalopathy|neonatal seizures;post-cardiac arrest
hfnc|High-flow nasal cannula|respiratory failure
hfov|High-frequency oscillatory ventilation|
hhs|Hyperosmolar hyperglycemic state|
hit|Heparin-induced thrombocytopenia|bivalirudin;heparin
hlh|Hemophagocytic lymphohistiocytosis|=pathway/hlh-mas
hlhs|Hypoplastic left heart syndrome|norwood
hsct|Hematopoietic stem cell transplantation|
hus|Hemolytic uremic syndrome|
iap|Intra-abdominal pressure|abdominal compartment
icp|Intracranial pressure|
icans|Immune effector cell-associated neurotoxicity syndrome|
ie|Infective endocarditis|endocarditis
iem|Inborn error of metabolism|hyperammonemia
ino|Inhaled nitric oxide|
ivig|Intravenous immunoglobulin|=drug/immunoglobulin
jet|Junctional ectopic tachycardia|
kd|Kawasaki disease|
last|Local anesthetic systemic toxicity|
lcos|Low cardiac output syndrome|
lma|Laryngeal mask airway|=pathway/rsi-airway;airway
lp|Lumbar puncture|
map|Mean arterial pressure|=calc/map-calc
mg|Myasthenia gravis|=pathway/myasthenic-crisis;myasthenic
mh|Malignant hyperthermia|
mis-c|Multisystem inflammatory syndrome in children|misc
misc|Multisystem inflammatory syndrome in children|
mods|Multiple organ dysfunction syndrome|sepsis;pelod
mtp|Massive transfusion protocol|
nac|N-acetylcysteine|=pathway/paracetamol-poisoning;acetylcysteine
nat|Nonaccidental trauma|non-accidental
nec|Necrotizing enterocolitis|
nirs|Near-infrared spectroscopy|
niv|Noninvasive ventilation|respiratory failure
nmb|Neuromuscular blockade|=pathway/neuromuscular-blockade
nmba|Neuromuscular blocking agent|neuromuscular blockade
nms|Neuroleptic malignant syndrome|=pathway/serotonin-nms
norse|New-onset refractory status epilepticus|=pathway/super-refractory-se;super-refractory
oi|Oxygenation index|
osi|Oxygen saturation index|
pals|Pediatric Advanced Life Support|cardiac arrest
pards|Pediatric acute respiratory distress syndrome|
pd|Peritoneal dialysis|
pda|Patent ductus arteriosus|
pe|Pulmonary embolism|=pathway/pulmonary-embolism
pea|Pulseless electrical activity|cardiac arrest
peep|Positive end-expiratory pressure|ventilator
ph|Pulmonary hypertension|=pathway/ph-crisis
plex|Plasma exchange|=pathway/plasma-exchange
pn|Parenteral nutrition|nutrition
pris|Propofol infusion syndrome|sedation;propofol
pres|Posterior reversible encephalopathy syndrome|
prvc|Pressure-regulated volume control|ventilator
psa|Procedural sedation and analgesia|procedural sedation
pth|Pulmonary hypertension crisis|pulmonary hypertension
rosc|Return of spontaneous circulation|
rsi|Rapid sequence intubation|
rsv|Respiratory syncytial virus|bronchiolitis
sah|Subarachnoid hemorrhage|stroke
sbs|State Behavioral Scale|
sbt|Spontaneous breathing trial|
scd|Sickle cell disease|sickle
sci|Spinal cord injury|
se|Status epilepticus|=pathway/status-epilepticus
siadh|Syndrome of inappropriate antidiuretic hormone secretion|
sirs|Systemic inflammatory response syndrome|sepsis
sjs|Stevens-Johnson syndrome|
srse|Super-refractory status epilepticus|=pathway/super-refractory-se
ssi|Surgical site infection|
sss|Serotonin syndrome|
sux|Succinylcholine|
svt|Supraventricular tachycardia|
taco|Transfusion-associated circulatory overload|=pathway/transfusion-reactions;transfusion
trali|Transfusion-related acute lung injury|=pathway/transfusion-reactions;transfusion
tamof|Thrombocytopenia-associated multiple organ failure|plasma exchange
tapvr|Total anomalous pulmonary venous return|
tbi|Traumatic brain injury|
tca|Tricyclic antidepressant|
tcm|Tachycardia-induced cardiomyopathy|=pathway/svt;supraventricular
ten|Toxic epidermal necrolysis|=pathway/sjs-ten-dress
tga|Transposition of the great arteries|switch
tls|Tumor lysis syndrome|
tma|Thrombotic microangiopathy|=pathway/tma
tof|Tetralogy of Fallot, or train-of-four|tetralogy;neuromuscular blockade
tpn|Total parenteral nutrition|nutrition
tss|Toxic shock syndrome|
ttm|Targeted temperature management|post-cardiac arrest
ttp|Thrombotic thrombocytopenic purpura|=pathway/tma
uac|Umbilical arterial catheter|umbilical
uvc|Umbilical venous catheter|umbilical
va|Venoarterial ECMO|=pathway/ecmo-va;va ecmo
vap|Ventilator-associated pneumonia|
vf|Ventricular fibrillation|cardiac arrest
vis|Vasoactive-inotropic score|
vp|Ventriculoperitoneal shunt|=pathway/vp-shunt-emergencies;shunt
vsd|Ventricular septal defect|
vt|Ventricular tachycardia|=pathway/wide-complex
vte|Venous thromboembolism|=drug/enoxaparin;thrombosis
vv|Venovenous ECMO|=pathway/ecmo-vv;vv ecmo
wat|Withdrawal Assessment Tool|
wpw|Wolff-Parkinson-White syndrome|supraventricular`, o = {};
  t.split("\n").forEach(function (l) { var c = l.split("|"); o[c[0]] = { full: c[1], go: (c[2] || "").split(";").filter(Boolean) }; }); delete o.cars; delete o.sss; delete o.pth; return o;
})();
/* Lay words, regional and older names of conditions and tasks, added to the pages they belong to. */
var SYNO = {
  "p:septic-shock": "sepsis surviving sepsis campaign ssc phoenix vasopressor inotrope blood poisoning", "p:upper-airway": "croup laryngotracheitis epiglottitis barking cough stridor", "p:status-asthmaticus": "asthma bronchospasm wheeze reactive airway", "p:status-epilepticus": "seizure fits convulsion epilepsy", "p:dka": "ketoacidosis diabetes type 1 hyperglycemia", "p:anaphylaxis": "allergic reaction allergy epipen",
  "p:severe-tbi": "head injury head trauma concussion intracranial hypertension raised icp herniation", "p:hyperkalemia": "high potassium k", "p:hypokalemia": "low potassium k", "p:hypoglycemia": "low sugar low glucose", "p:hyponatremia-siadh": "low sodium na", "p:hypernatremia": "high sodium na", "p:meningitis": "encephalitis brain infection csf", "p:burns": "scald inhalation injury parkland", "p:drowning": "submersion near drowning", "p:foreign-body": "choking aspiration", "p:bronchiolitis": "rsv", "p:vent-trouble": "desaturation dope tube obstruction high pressure alarm", "p:vent-cmv": "mechanical ventilation ventilator mv settings simv prvc pressure control", "p:transfusion": "blood products prbc platelets plasma ffp cryoprecipitate", "p:heat-stroke": "hyperthermia", "p:opioid-sedative-poisoning": "opioid overdose methadone tramadol benzodiazepine", "p:paracetamol-poisoning": "acetaminophen overdose", "p:organophosphate-poisoning": "pesticide insecticide nerve agent cholinergic", "p:picu-nutrition": "enteral feeding diet", "p:end-of-life": "palliative comfort care withdrawal of life support", "p:brain-death-pathway": "brainstem death apnea test", "p:organ-donor": "organ donation"
};
