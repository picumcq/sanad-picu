"use strict";
/* Deeper teaching notes. n = key numbers, m = monitoring and targets, w = why it happens, a = after the first hours. */
var DEPTH = {};
Object.assign(DEPTH, {
"resp-failure": { n: `Type 1 (oxygenation): SpO₂ below 92% or PaO₂ below 60 mmHg on oxygen. Type 2 (ventilation): PaCO₂ above 50 mmHg with pH below 7.35.
S/F = SpO₂ ÷ FiO₂, valid only when SpO₂ is 97% or less. OI = MAP × FiO₂ × 100 ÷ PaO₂.
HFNC failure: no fall in heart rate, respiratory rate and FiO₂ by 60–90 min.`,
m: `Every 15–30 min initially: work of breathing, heart rate, level of consciousness, FiO₂. Repeat the blood gas 1 h after each change of support.
Target SpO₂ 92–97% in most children; accept permissive hypercapnia if pH remains above 7.20 and there is no raised ICP or pulmonary hypertension.
NIV: check mask leak, skin, gastric distension and synchrony each hour.`,
w: `Infants develop respiratory fatigue early: compliant chest wall, horizontal ribs and flat diaphragm, small airways and high oxygen consumption limit reserve.
A normal PaCO₂ in a tachypneic child is a warning sign of ventilatory failure.
Hypoxemia refractory to oxygen indicates shunt: it requires PEEP, not higher FiO₂.`,
a: `Define failure criteria when starting support: whom to call, at what FiO₂, and by what time.
Wean FiO₂ to 0.4 or less first, then flow or pressure. Restart feeds once work of breathing is stable.` },
"bronchiolitis": { n: `Peak severity is day 3–5. Highest risk: under 6 weeks, born before 32 weeks, chronic lung disease, hemodynamically significant heart disease, neuromuscular disease, immunodeficiency.
Apnea can be the only sign in young or preterm infants.
HFNC 2 L/kg/min; most responders show lower heart and respiratory rates within 60–90 min.`,
m: `Continuous SpO₂ and heart rate on respiratory support; feeds and urine output charted.
Target SpO₂ 90–92% or above. Higher targets are unnecessary in an improving infant.
Check sodium in any infant on IV fluids: ADH secretion is increased, so use isotonic fluid at about two-thirds of maintenance.
On CPAP start at 5–7 cmH₂O and reassess within the hour.`,
w: `Bronchiolar edema, mucus and sloughed epithelium cause air trapping and atelectasis. Smooth muscle spasm is minimal, so bronchodilators, corticosteroids and epinephrine have no sustained benefit.
Nasal obstruction markedly increases work of breathing in obligate nasal breathers, so gentle suction before feeds is important.
Antibiotics are indicated only for proven or strongly suspected bacterial infection. Bacterial co-infection is common in ventilated infants: obtain an airway culture.`,
a: `Feed by NG tube on HFNC if stable; stop for marked distress or anticipated intubation.
Wean once FiO₂ is 0.4 or less and work of breathing has improved: stop HFNC in one step or halve it, per unit policy.
Discharge when feeding above about three-quarters of normal, SpO₂ stable in room air during sleep, and the family knows the warning signs. Cough can persist 3–4 weeks.
Review RSV prophylaxis (nirsevimab, maternal vaccine) for the next season.` },
"status-asthmaticus": { n: `Life-threatening: silent chest, SpO₂ below 92% in room air, exhaustion, confusion, or a normal or rising PaCO₂.
Salbutamol toxicity: lactate above 4 mmol/L, tachycardia, hypokalemia, tremor.
Ventilated: rate 8–15/min, tidal volume 6–8 mL/kg, I:E 1:3 or longer, plateau below 30 cmH₂O.`,
m: `Work of breathing, air entry and mental status every 15–20 min in the first 2 h; decreasing wheeze without clinical improvement indicates deterioration.
ECG, potassium every 4–6 h, lactate and glucose during IV or continuous beta-agonists.
During mechanical ventilation monitor the flow waveform: expiratory flow must return to zero before the next breath. Measure auto-PEEP with an expiratory hold.
BP during magnesium.`,
w: `Bronchospasm, edema and mucus plugging cause dynamic hyperinflation. Tidal breathing near total lung capacity increases work of breathing and flattens the diaphragm.
Hyperinflation impairs venous return. Positive pressure after intubation further reduces preload, causing sudden hypotension.
Rising lactate on high-dose salbutamol is usually a drug effect. Further salbutamol then worsens dyspnea.`,
a: `Step down in reverse order of what was added: stop IV agents first, then space nebulizers from hourly to 2-, 3- and 4-hourly.
Corticosteroid for 3–5 days in total; no taper is needed for a short course.
Before discharge: inhaler technique with spacer, a daily controller, a written action plan and review within 48 h. Any PICU admission identifies high-risk asthma.` },
"pards": { n: `Severity (PALICC-2):
>> Invasive | Mild | Severe
> OI | 4 to below 16 | 16 or more
> OSI | 5 to below 12 | 12 or more
- NIV: full face mask with CPAP 5 or more and P/F 300 or less or S/F 250 or less.
Plateau 28 cmH₂O or less, driving pressure 15 cmH₂O or less.
Tidal volume in mL per kg of predicted, not actual, body weight.`,
m: `Severity (OI or OSI) at 4 h, then at least daily.
SpO₂ 92–97% in mild to moderate disease; 88–92% is accepted in severe disease with optimized PEEP.
pH above 7.20 with permissive hypercapnia, unless there is raised ICP, severe pulmonary hypertension or ventricular failure.
Daily fluid balance; aim to avoid a cumulative overload above 10%.`,
w: `Increased capillary permeability causes protein-rich edema that inactivates surfactant. The aerated lung volume is reduced ("baby lung") and prone to overdistension.
PEEP maintains recruitment; insufficient PEEP causes cyclic atelectasis, excessive PEEP compresses capillaries and increases right ventricular afterload.
Prone positioning redistributes ventilation to the dorsal lung, where most perfusion remains.`,
a: `If still severe after 24–48 h, re-evaluate for a treatable cause: infection, effusion, cardiac failure, fluid overload.
Discuss ECMO while lung injury is still reversible, before 7–10 days of injurious ventilation.
Extubation readiness is tested daily once FiO₂ is 0.5 or less and PEEP is low. Follow up pulmonary function, muscle strength and mental health after discharge.` },
"upper-airway": { n: `Westley croup score: 2 or less mild, 3–7 moderate, 8–11 severe, 12 or more impending failure.
Croup: 6 months–3 years, barking cough, low fever. Epiglottitis: drooling, toxic appearance, no cough, tripod position.
Tube size: 0.5–1 mm smaller than predicted.`,
m: `Monitor stridor at rest, retractions, level of consciousness and cyanosis. Desaturation is a late sign.
After nebulized epinephrine observe at least 2–4 h for symptom recurrence.
After intubation, perform a daily cuff leak test.`,
w: `Resistance rises with the fourth power of the radius: 1 mm of edema in a 4 mm airway reduces its cross-sectional area by about three-quarters.
Crying causes turbulent flow and further increases resistance. Keep the child calm with a parent.
Dexamethasone lasts 36–72 h; nebulized epinephrine lasts only 2 h.`,
a: `Extubation is usually possible in 3–5 days in croup and 24–48 h in epiglottitis, once afebrile with a cuff leak.
Recurrent, prolonged or very early croup (under 6 months) needs airway endoscopy for subglottic stenosis or hemangioma.
Hib epiglottitis: check vaccines and arrange contact prophylaxis.` },
"foreign-body": { n: `Typical age 1–3 years; nuts and seeds are the most common. A normal chest radiograph does not exclude aspiration: most foreign bodies are radiolucent.
Button battery in the esophagus: removal within 2 h.
Choking, conscious infant: 5 back blows then 5 chest thrusts. From 1 year: back blows and abdominal thrusts.`,
m: `Encourage an effective cough: do not intervene.
Compare air entry bilaterally; repeat after any movement or coughing because the foreign body can migrate.
After removal monitor for stridor, pneumothorax and lobar atelectasis for 12–24 h.`,
w: `Partial obstruction acts as a ball valve with air trapping, producing a hyperlucent lung on expiratory radiograph.
Complete obstruction causes atelectasis and, after days, distal infection.
Organic material swells and causes mucosal inflammation, making delayed bronchoscopy more difficult with more bleeding.`,
a: `A clear witnessed choking episode justifies bronchoscopy even if the examination and radiograph are normal.
Persistent wheeze or recurrent pneumonia in one lobe: consider a missed foreign body.
Teach the family first aid for choking and food safety before discharge.` },
"pneumonia-empyema": { n: `Suspect empyema when fever persists 48 h or more on appropriate antibiotics.
Pleural fluid suggesting empyema: pus, organisms on Gram stain, pH below 7.2, glucose below 2.2 mmol/L (40 mg/dL), LDH above 1000 IU/L.
Drainage is indicated when the effusion is moderate or large (over a quarter of the hemithorax), loculated or causing distress.`,
m: `Temperature curve, FiO₂, drain output and swing; CRP every 48 h.
Ultrasound is preferred to CT to follow fluid and loculations. CT is for abscess, necrosis or surgical planning.
Fever can persist up to a week despite adequate drainage; the clinical trend is more informative.`,
w: `The effusion progresses from exudative to fibrinopurulent to organizing stage over 1–2 weeks. Fibrinolytics are effective in the fibrinopurulent stage.
Necrotizing pneumonia follows pulmonary vascular thrombosis. PVL-producing S. aureus and pneumococcus are typical; minimize pleural instrumentation because of the risk of bronchopleural fistula.
Hemolysis, thrombocytopenia and AKI with pneumococcus indicate hemolytic uremic syndrome.`,
a: `Remove the drain when output is below 1–2 mL/kg/day and the child is improving.
Total antibiotics are usually 2–4 weeks, guided by response.
Chest radiograph at 4–6 weeks; complete radiographic recovery is expected. Immunological evaluation if disease is recurrent or atypical.` },
"rsi-airway": { n: `Cuffed tube: age ÷ 4 + 3.5; uncuffed: age ÷ 4 + 4. Depth at lips: tube size × 3 cm.
Preoxygenate 3 min or more; add nasal oxygen during laryngoscopy.
Stop the attempt at 30 s or if SpO₂ falls below 90–93%.`,
m: `Waveform capnography is mandatory to confirm tube position at every intubation.
BP every minute from induction to 10 min after. Prepare a vasoactive drug before induction in any child in shock.
After intubation: confirm depth on radiograph, cuff pressure below 20–25 cmH₂O, sedation before the neuromuscular blocker wears off.`,
w: `Peri-intubation arrest results from hypoxemia, hypotension and acidosis. Correct each before induction.
Induction reduces sympathetic tone, and positive pressure reduces venous return. In shock give half the induction dose and the full neuromuscular blocker dose.
In severe metabolic acidosis compensatory hyperventilation is essential, so match the pre-intubation minute ventilation from the first breath.`,
a: `Sudden deterioration after intubation, DOPE: Displaced, Obstructed, Pneumothorax, Equipment (and breath stacking).
Cannot intubate: supraglottic airway, call for help, then emergency front-of-neck access as a last resort.
Document laryngoscopic view, blade, tube size and number of attempts.` },
"pertussis": { n: `WBC count above 30 × 10⁹/L with rising heart rate is high risk; above 50–100 × 10⁹/L with pulmonary hypertension is life-threatening.
Highest risk: under 3 months of age.
Infectious from the onset of catarrh to 5 days after starting an effective macrolide, or 21 days untreated.`,
m: `Document each paroxysm: duration, cyanosis, heart rate, lowest SpO₂ and intervention required.
WBC count every 6–12 h while rising. Echocardiogram for unexplained tachycardia above 180/min or increasing oxygen requirement.
Monitor for seizures, hyponatremia and hypoglycemia.`,
w: `Pertussis toxin causes extreme lymphocytosis. Leukocyte aggregates obstruct small pulmonary vessels, causing refractory pulmonary hypertension.
This pulmonary hypertension responds poorly to nitric oxide, the rationale for early leukoreduction.
The cough persists for weeks until ciliated epithelium regenerates.`,
a: `Leucoreduction (exchange transfusion or leucapheresis) should be discussed before the onset of shock.
Treat household and close contacts regardless of vaccine status; notify public health.
In the first month of life counsel parents about pyloric stenosis after macrolides. Maternal vaccination in pregnancy and complete the infant's schedule.` },
"tension-pneumothorax": { n: `Needle: 2nd intercostal space midclavicular line, or 4th–5th space anterior axillary line. Drain: 4th–5th space, just anterior to the mid-axillary line.
Drain size guide: about 4 × tracheal tube size.
Hemothorax requiring surgery: 15–20 mL/kg immediately, or 3–4 mL/kg/h.`,
m: `Bubbling = air leak; respiratory swing = patent intrapleural drain. No swing: kinked or occluded drain, or full lung re-expansion.
Never clamp a bubbling drain.
Repeat radiograph after insertion and any change. Monitor for re-expansion pulmonary edema after rapid drainage of a large collection.`,
w: `A one-way valve leak raises pleural pressure and impairs venous return. Cardiac output falls before oxygenation.
Tracheal shift and distended jugular veins are late and often absent in small or hypovolemic children.
Positive pressure ventilation increases the leak, with cardiovascular collapse within minutes.`,
a: `Lower mean airway pressure and tidal volume to allow the leak to seal. Consider low suction (5–10 cmH₂O) if the lung fails to re-expand.
Remove after 24 h without air leak and with full lung expansion. A leak beyond 5–7 days requires surgical review.` },
"bacterial-tracheitis": { n: `Typical age 6 months–8 years. Croup-like illness for 2–5 days, then abrupt high fever and toxic appearance.
S. aureus is the leading cause; also streptococci, Moraxella and H. influenzae.
Most admitted to PICU need intubation, usually for 3–7 days.`,
m: `Thick secretions obstruct the tube: monitor for sudden high airway pressure, low tidal volume and loss of the capnogram.
Provide adequate humidification and frequent suction, and keep a spare tube and suction catheter at the bedside.
Assess for toxic shock: rash, hypotension, vomiting.`,
w: `Viral mucosal injury permits bacterial invasion, with pseudomembranes sloughing into the lumen.
Poor response to nebulized epinephrine and corticosteroids is the main feature distinguishing it from croup.`,
a: `Bronchoscopy both confirms the diagnosis and clears membranes; repeat if ventilation deteriorates.
Extubate when afebrile, with thin secretions and a cuff leak. Antibiotics total 10–14 days.
Subglottic stenosis is an uncommon late complication: investigate persistent stridor.` },
"aspiration-pneumonitis": { n: `Pneumonitis: starts within hours, sterile, often improves in 24–48 h. Pneumonia: fever and infiltrate developing after 48 h.
Dependent segments: right upper lobe and superior segments of the lower lobes when supine; basal segments when upright.`,
m: `Oxygen requirement and work of breathing hourly for 6 h; most deterioration occurs early.
Radiographic changes lag behind clinical status; repeat at 24–48 h if not improving.
Head elevation 30–45° and check gastric tube position before each feed.`,
w: `Gastric acid causes immediate alveolar epithelial injury and increased capillary permeability, which can progress to ARDS.
Particulate matter obstructs airways; hydrocarbons disrupt surfactant. Antibiotics and corticosteroids are ineffective for either.
Oropharyngeal bacteria cause later infection, or early infection with poor dentition or acid suppression.`,
a: `If antibiotics were started and there is clear clinical improvement at 48 h with negative cultures, stop them.
Recurrent aspiration: swallow assessment, reflux and airway evaluation, feeding plan.
Never induce vomiting after hydrocarbon ingestion.` },
"undifferentiated-shock": { n: `Low systolic BP, mmHg:
>> Age | Below
> [0-0.0767] Neonate | 60
> [0.0767-1] Infant | 70
> [1-10] 1–10 years | 70 + 2 × age
> [10-] Over 10 | 90
Shock index (HR ÷ systolic) that remains elevated after fluid is a warning sign.
Blood volume is about 80 mL/kg; hypotension occurs after loss of approximately 30%.`,
m: `Every 5–10 min initially: heart rate, pulses, capillary refill, mental status, liver edge, lung bases.
Targets: capillary refill 2 s or less, urine output above 1 mL/kg/h (0.5 in older children), falling lactate, MAP above the 5th centile or higher.
Early point-of-care echo: contractility, filling, effusion, right heart.`,
w: `Oxygen delivery = cardiac output × oxygen content. Stroke volume reserve is limited in children, so output depends on heart rate, until tachycardia limits diastolic filling.
Intense vasoconstriction masks low output. Normal BP with cool extremities is compensated shock.
Four mechanisms: hypovolemic, cardiogenic, distributive, obstructive. Mechanisms often coexist.`,
a: `Reassess the mechanism at 1 h. Deterioration with fluid suggests cardiogenic shock, tamponade or pneumothorax.
Once stable, stop bolus fluid, calculate cumulative fluid balance and plan fluid removal.
Document the first lactate, time of antibiotics and time of vasoactive start.` },
"septic-shock": { n: `Phoenix sepsis: infection with a score of 2 or more. Septic shock: sepsis with 1 or more cardiovascular points.
Antibiotics: within 1 h in shock, within 3 h when sepsis is possible but there is no shock.
Vasoactive-Inotropic Score above 15–20 indicates severe shock.`,
m: `Capillary refill, pulse volume and extremity temperature to guide therapy; lactate every 1–2 h until it is falling.
MAP between the 5th and 50th centile for age, or higher, is a reasonable goal.
Glucose, ionized calcium and potassium every 2–4 h. Serial echo is more informative than a single central venous pressure.`,
w: `Children, especially infants, often have myocardial depression with high systemic vascular resistance, so epinephrine is preferred in cold shock. Norepinephrine is preferred in vasodilatory shock.
Capillary leak persists for 24–48 h; fluid given later mainly contributes to edema.
Fluid beyond volume responsiveness increases the risk of respiratory failure and AKI.`,
a: `Source control as soon as safe, ideally within 6–12 h: drainage, debridement, removal of infected catheters.
De-escalate antibiotics at 48 h by culture results; many courses are 7 days.
Start removing fluid once vasoactives are falling. Wean stress-dose hydrocortisone after vasoactives are stopped.
Low threshold for ECMO discussion if lactate is rising on two high-dose vasoactives.` },
"cardiogenic-shock": { n: `Features: gallop, hepatomegaly, cardiomegaly on radiograph, deterioration after a fluid bolus.
Myocarditis: elevated troponin and BNP, low voltages, ST changes, AV block or ventricular ectopy.
Ejection fraction below 30% with lactate above 4 mmol/L: immediate ECMO center referral.`,
m: `Continuous ECG with defibrillation pads applied. Arterial line; central venous saturation above 60–65%.
Lactate every 2–4 h, urine output, liver size, and echo at least daily.
Potassium 4–5 mmol/L and magnesium above 0.8 mmol/L to reduce arrhythmia.`,
w: `The failing ventricle operates on a flat Frank–Starling curve: volume causes congestion without increasing output. Afterload reduction increases output.
Tachycardia, high-dose catecholamines and fever increase myocardial oxygen demand.
Positive pressure reduces left ventricular afterload, but induction can cause cardiac arrest. It requires the most experienced team, with ECMO on standby if possible.`,
a: `Fulminant myocarditis is often reversible with 1–2 weeks of circulatory support.
Wean inotropes slowly to oral therapy (ACE inhibitor, beta-blocker once stable) under cardiology.
No competitive sport for 3–6 months after myocarditis. Screen the family in dilated cardiomyopathy.` },
"postop-lcos": { n: `Expected nadir 6–18 h after bypass.
Signs: lactate rising by 0.75 mmol/L/h or more, arteriovenous oxygen difference above 30%, core–peripheral temperature gradient above 7 °C, urine output below 1 mL/kg/h.
Cardiac index below 2–2.2 L/min/m².`,
m: `Heart rate and rhythm with A-V synchrony, filling pressures, mixed venous saturation, lactate every 1–2 h.
Ionized calcium above 1.1–1.2 mmol/L in neonates, whose myocytes depend on extracellular calcium.
Drain output: more than 5–10 mL/kg/h, or sudden cessation with rising filling pressure, requires immediate surgical review.`,
w: `Bypass, clamp ischemia and reperfusion cause diastolic dysfunction and myocardial stunning while systemic and pulmonary vascular resistance rise.
Milrinone improves relaxation, vasodilates and increases contractility with little increase in oxygen consumption. Clearance is reduced in AKI.
Always exclude a residual lesion: medical therapy does not correct a gradient or shunt.`,
a: `Not improving by 12–24 h: echo, then catheter or CT to exclude a residual lesion.
Delayed sternal closure, pacing, peritoneal drainage and ECMO are planned options.
Start diuresis when lactate is normal and vasoactives are steady.` },
"postop-jet": { n: `JET: narrow complex, usually 170–230/min, AV dissociation with slower P waves; gradual onset.
Usual window: first 72 h, mostly 24 h. Risk: infants, VSD, Fallot and AVSD repair, long bypass, high-dose catecholamine.
Atrial wire ECG confirms the diagnosis.`,
m: `Continuous atrial and surface trace. Monitor for loss of the 'a' wave and cannon waves on the central venous trace.
Core temperature 35–36 °C, avoiding shivering. BP during amiodarone.
Potassium 4–5 mmol/L, magnesium high-normal, ionized calcium normal.`,
w: `Injury or stretch near the His bundle causes abnormal automaticity, so cardioversion and adenosine are ineffective.
Output falls because of tachycardia and loss of atrial contraction, which contributes up to a third of filling in a noncompliant ventricle.
Catecholamines exacerbate it. Reducing epinephrine is part of treatment.`,
a: `Once the rate is below about 170, pace the atrium 10/min faster to restore synchrony.
JET usually resolves in 24–72 h; then rewarm slowly and wean the drug.
Complete block after surgery lasting beyond 7–10 days requires a permanent pacemaker.` },
"chylothorax": { n: `Fluid: triglyceride above 1.2 mmol/L (110 mg/dL), over 1000 cells/µL, more than 80% lymphocytes. Fluid can be clear during fasting.
High output: above 10–20 mL/kg/day.
Usual onset 2–14 days after surgery, often as feeds begin.`,
m: `Daily drain volume per kg, weight, albumin, sodium, lymphocytes, immunoglobulins, fibrinogen and antithrombin.
Cervical and central venous ultrasound: thrombosis increases lymphatic pressure and perpetuates the leak.
On octreotide monitor glucose, bowel perfusion, heart rate and liver enzymes.`,
w: `The thoracic duct carries chylomicrons, protein and T lymphocytes. Leakage results from ductal injury or elevated central venous pressure.
Losses cause malnutrition, immunodeficiency and thrombosis in addition to fluid depletion.
Medium-chain triglycerides are absorbed directly into the portal vein, reducing lymph flow while maintaining nutrition.`,
a: `Typical stepwise treatment: low-fat MCT feed for 5–7 days, then NPO with parenteral nutrition and octreotide, then lymphatic imaging with embolization or duct ligation at about 2–4 weeks.
Treat venous obstruction or elevated right heart pressure first.
Low-fat diet: 2 to 6 weeks by center and anatomy. Evidence for the short course does not include Fontan patients.` },
"svt": { n: `Infant above 220/min, child above 180/min, fixed rate, absent or abnormal P waves, abrupt onset and termination.
Adenosine requires rapid injection into a large proximal vein.
Synchronized shock: 0.5–1 J/kg, then 2 J/kg.`,
m: `Run a 12-lead before, and a continuous strip during, every maneuver: the strip is diagnostic.
In prolonged SVT assess liver function, blood gas, lactate and echo for tachycardia-induced cardiomyopathy.
Repeat the 12-lead in sinus rhythm to assess for a delta wave.`,
w: `Most childhood SVT is a re-entrant circuit involving the AV node. Transient AV block terminates it; if flutter waves appear, the AV node is not part of the circuit.
Infants can have SVT for a day or more with only poor feeding and pallor.
Verapamil can cause cardiovascular collapse in infants; avoid it. In pre-excited atrial fibrillation adenosine, digoxin and verapamil are dangerous.`,
a: `Vagal options: ice to the face for 10–20 s (never cover the mouth, no eye pressure), modified Valsalva in older children.
First infant episode: usually prophylaxis for 6–12 months, because recurrence is common.
Teach the family to count the pulse. Refer pre-excitation or recurrent episodes for electrophysiology.` },
"bradycardia-block": { n: `Start compressions when the rate is below 60/min with poor perfusion despite oxygen and ventilation.
Transcutaneous pacing: age-appropriate rate (about 100/min), increase output until capture, then 10% more.
Congenital block needs early pacing if the ventricular rate is below 55/min, or below 70/min with heart disease.`,
m: `Confirm capture with a pulse or arterial trace, not just the ECG.
Check potassium, calcium, glucose, blood gas, temperature and drug history.
In a paced post-operative child test the threshold daily and keep output at 2–3 times that.`,
w: `In children bradycardia is usually hypoxic. Oxygenation and ventilation are first-line.
Vagal bradycardia (suction, intubation) responds to atropine; hypoxic or complete block does not.
Raised ICP causes bradycardia with hypertension. Treat ICP, not the heart rate.`,
a: `Post-operative complete block: wait 7–10 days, then permanent pacing.
Lyme disease, myocarditis, maternal anti-Ro antibodies and drugs should be excluded.
Digoxin toxicity: give Fab fragments; avoid relying on pacing alone.` },
"cardiac-arrest": { n: `Rate 100–120/min, depth one-third of the chest (4 cm infant, 5 cm child, not above 6 cm in adolescents), full recoil, pauses under 10 s.
Ratio 15:2 with two rescuers. With an advanced airway: one breath every 2–3 s.
Aim for diastolic pressure at least 25 mmHg in infants, 30 mmHg in children; EtCO₂ above 20 mmHg.`,
m: `Change compressor every 2 min. Charge the defibrillator during compressions.
A sudden sustained rise in EtCO₂ suggests return of circulation.
Announce the time since the last epinephrine every minute.`,
w: `Most pediatric arrests result from hypoxia or shock, so ventilation is as important as compressions.
Coronary perfusion occurs in diastole. It ceases with each pause and requires several compressions to restore.
Give epinephrine within 5 min in nonshockable rhythms.`,
a: `Reversible causes: hypoxia, hypovolemia, hydrogen ion, high or hypokalemia, hypothermia; tension, tamponade, toxins, thrombosis.
ECMO-CPR: consider early for in-hospital arrest with a reversible cause, especially cardiac patients.
Offer family presence with a dedicated staff member. Conduct a team debrief the same day.` },
"post-rosc": { n: `SpO₂ 94–99%, PaCO₂ 35–45 mmHg, or the patient's baseline.
Temperature: strict 36–37.5 °C, or 32–34 °C for 48 h then normothermia; prevent any fever for 5 days.
Glucose 4–10 mmol/L (about 70–180 mg/dL).`,
m: `Continuous EEG from as early as possible for 24–72 h: seizures are common and often nonconvulsive.
Arterial line, lactate and echo within hours; stunning usually peaks at 8–24 h and recovers by 72 h.
Avoid rapid changes in PaCO₂ and sodium.`,
w: `Four overlapping components: brain injury, myocardial dysfunction, systemic ischemia–reperfusion response and the precipitating cause.
Cerebral autoregulation is impaired, so perfusion is pressure-dependent; even brief hypotension causes secondary injury.
Hyperoxia after reperfusion increases oxidative injury. Hypocapnia causes cerebral vasoconstriction.`,
a: `Do not predict outcome before 72 h after rewarming and clearing sedation, and never from a single test. Combine examination, EEG, MRI (day 3–7), evoked potentials and biomarkers.
Search for the cause: arrhythmic, structural, metabolic, genetic, toxic; in sudden unexplained arrest screen the family.
Plan rehabilitation from day 1.` },
"ph-crisis": { n: `Crisis: pulmonary pressure close to or above systemic, falling output, falling SpO₂ if there is a shunt.
Pulmonary hypertension: mean pulmonary pressure above 20 mmHg. Septal flattening and a high TR velocity on echo support it.
Methemoglobin below 3–5% on nitric oxide.`,
m: `Target pH 7.35–7.45 or slightly above, PaCO₂ 35–40 mmHg, high SpO₂, normothermia and adequate sedation.
Monitor central venous pressure and diastolic BP: right coronary perfusion depends on systemic pressure.
Pre-oxygenate and pre-sedate before suction and any procedure.`,
w: `Hypoxia, acidosis, pain and hypothermia cause pulmonary vasoconstriction. Right ventricular dilation shifts the septum to the left, reducing output of both ventricles.
This can progress to cardiac arrest within minutes, so prevention is the priority.
Overdistension and atelectasis both increase pulmonary vascular resistance; target normal functional residual capacity.`,
a: `Never discontinue nitric oxide or a prostacyclin abruptly. Reduce in steps to 1 ppm. Sildenafil, orally or IV, helps to prevent rebound.
Refractory crisis: atrial septostomy or ECMO in a specialist center.
Identify the cause: residual lesion, pulmonary vein stenosis, airway disease, thrombus.` },
"duct-dependent": { n: `Collapse typically at 3–14 days of life. Hyperoxia test: PaO₂ below 100–150 mmHg in 100% oxygen suggests a cyanotic lesion.
Pre- to post-ductal difference above 3% SpO₂, or arm–leg systolic gap above 20 mmHg, is abnormal.
Prostaglandin-induced apnea: mainly in the first hours and at higher doses.`,
m: `Balanced single-ventricle circulation: SpO₂ 75–85%, PaCO₂ 40–45 mmHg, lactate falling.
Monitor femoral pulses, urine output, abdominal signs and BP after starting; adverse effects are fever, flushing and hypotension.
Two secure IV lines for prostaglandin. Never interrupt the infusion.`,
w: `Three patterns: duct-dependent pulmonary flow (cyanosis), duct-dependent systemic flow (shock), or duct-dependent mixing (transposition).
In duct-dependent systemic flow excess oxygen lowers pulmonary vascular resistance and diverts flow from the systemic circulation. High SpO₂ with rising lactate indicates pulmonary overcirculation.
Transposition with an intact septum needs an urgent balloon septostomy, even with a patent duct.`,
a: `Treat for sepsis at the same time until proven otherwise.
Intubate for transport with apnea, high-dose prostaglandin or prolonged transfer.
Agree a plan with the cardiac center: diagnosis by echo, timing, limits and family transport.` },
"kawasaki": { n: `Fever 5 days or more with 4 of 5: conjunctivitis, oral mucosal changes, rash, extremity changes, cervical node 1.5 cm or more.
Coronary z-score: 2–2.5 dilation, 2.5–5 small, 5–10 medium, 10 or more (or 8 mm or more) giant.
Resistance: fever 36 h or more after the end of IVIG.`,
m: `Echo at diagnosis, 1–2 weeks and 4–6 weeks; twice a week if z-score is above 2.5 and growing.
Hemoglobin 2–5 days after IVIG for hemolysis (blood groups A, B, AB). ESR is falsely elevated after IVIG: follow CRP.
BP and lactate: Kawasaki shock can mimic toxic shock syndrome.`,
w: `Medium-vessel vasculitis destroys the elastic lamina, with dilation over weeks 2–6.
IVIG within 10 days reduces aneurysm risk.
Young infants have few signs but the highest aneurysm risk. Unexplained fever for 7 days under 6 months requires echo and inflammatory markers.`,
a: `Live vaccines (MMR, varicella) are deferred for 11 months after IVIG. Give influenza vaccine during aspirin therapy; avoid concurrent ibuprofen.
Giant aneurysm: aspirin plus anticoagulation, usually lifelong.
Follow-up by z-score, not by symptoms.` },
"cardiac-tamponade": { n: `Beck triad (hypotension, distended jugular veins, muffled heart sounds) is present in a minority of children.
Pulsus paradoxus above 10 mmHg. Echo: right atrial then right ventricular diastolic collapse, plethoric IVC.
Small, rapidly accumulating effusions can be fatal; large, slowly accumulating effusions may be tolerated.`,
m: `Arterial line where possible: narrowing pulse pressure is the most useful trend.
After drainage record hourly output and repeat echo at 6–24 h.
After cardiac surgery sudden cessation of drainage with rising venous pressure is tamponade until proven otherwise.`,
w: `In tamponade stroke volume is fixed and output depends on heart rate. Avoid bradycardia.
Positive pressure and vasodilators further reduce preload. Maintain spontaneous breathing until drainage if possible.
Removal of a small volume restores output, because the pericardial pressure–volume curve is steep.`,
a: `Send fluid for cells, culture, protein, cytology and TB tests as clinically indicated.
Causes: postoperative, infection, malignancy, uremia, autoimmune, central line erosion in neonates.
Post-pericardiotomy syndrome at 1–6 weeks: fever, pain and effusion.` },
"pulmonary-embolism": { n: `High risk: arrest, hypotension, or shock with a normal BP. Intermediate: no shock, but right ventricular strain or elevated troponin.
A central venous catheter is the main risk factor.
Anti-Xa target 0.35–0.7 units/mL for heparin, 0.5–1 for enoxaparin.`,
m: `Continuous ECG, SpO₂, BP; echo for right heart size and septal position.
On alteplase: neurological checks, puncture sites, fibrinogen and platelets.
aPTT or anti-Xa 4 h after starting and after each change. Platelets every 2–3 days for heparin-induced thrombocytopenia.
Assess for limb swelling and catheter-related thrombosis.`,
w: `Thrombus obstructs flow and releases vasoconstrictors. Right ventricular pressure rises, the septum shifts, and left ventricular filling falls.
Large fluid boluses overdistend the right ventricle; norepinephrine maintains its coronary perfusion.
D-dimer is poorly validated in children. Do not use it to exclude PE when clinical suspicion is significant.`,
a: `Hemodynamic collapse: thrombolysis, catheter or surgical removal, or ECMO, decided together within minutes.
Anticoagulate for about 3 months if the risk factor has resolved, longer if persistent or unprovoked.
Thrombophilia testing after the acute phase, guided by hematology.` },
"hypertensive-emergency": { n: `Emergency = severe BP (usually well above stage 2) with organ injury: brain, retina, heart, kidney. Urgency = same BP without organ injury.
First 8 h: reduce by no more than 25% of the planned reduction. Reach the target, about the 95th centile, over 24–48 h.
Cuff bladder: width at least 40% of arm circumference.`,
m: `Arterial line for infusions. Repeat manual BP in the arm and a leg to exclude coarctation.
Pupils, vision, headache and level of consciousness hourly.
Creatinine, potassium, urinalysis for blood and protein, echo, fundoscopy, pregnancy test in adolescents.`,
w: `Chronic hypertension shifts the autoregulation curve to the right. A "normal" BP can then underperfuse the brain, retina and kidneys.
Renal disease is the most common cause in children: volume overload and renin excess.
Pain, raised ICP, drugs and withdrawal also increase BP. Treat the cause first.`,
a: `Avoid short-acting nifedipine capsules: the BP response is unpredictable.
Suspected pheochromocytoma: alpha-blockade before any beta-blocker.
Overlap with oral drugs while weaning the infusion; plan 24-hour BP monitoring.` },
"severe-tbi": { n: `Severe: GCS 8 or less. ICP goal below 20 mmHg. CPP at least 40, usually 40–50 mmHg, rising with age.
PaCO₂ 35–40 mmHg; 30–35 only as a short bridge in herniation.
Maintain sodium below 160 mmol/L with repeated hypertonic saline.`,
m: `Pupils and ICP hourly; arterial BP zeroed at the tragus for CPP calculation.
Avoid SpO₂ below 90% or systolic BP below 70 + 2 × age, even once.
Temperature below 38 °C, glucose 4–10 mmol/L, hemoglobin above 70 g/L, sodium every 4–6 h on osmotherapy.
EEG if GCS is lower than expected from imaging: nonconvulsive seizures are common in infants.`,
w: `Intracranial volume is fixed (Monro–Kellie). Once CSF and venous compensation are exhausted, a small volume increase causes a steep rise in ICP.
Secondary injury from hypoxia, hypotension, fever and seizures is preventable.
Hyperventilation lowers ICP by reducing cerebral blood flow, so it is only a bridge to definitive treatment.`,
a: `Tiers: position, sedation, CSF drainage, osmotherapy; then barbiturate, decompressive craniectomy, mild hypothermia.
Seizure prophylaxis for 7 days. Start enteral nutrition within 72 h.
Corticosteroids are contraindicated in TBI. Assess whether the history is consistent with the injury.` },
"status-epilepticus": { n: `Treat at 5 min. Second-line by 20 min. Refractory by 40 min: failure of one benzodiazepine course and one second-line drug.
Benzodiazepine: two full doses in total, including prehospital doses.
Second-line drugs are equally effective.`,
m: `Glucose immediately; sodium, calcium, magnesium, drug levels.
Continuous EEG if consciousness does not recover 30–60 min after convulsions stop, or during neuromuscular blockade.
Monitor ventilation after the second benzodiazepine, and BP during phenytoin, barbiturate and propofol.`,
w: `With ongoing seizure, GABA-A receptors are internalized and NMDA receptors are upregulated. Benzodiazepine efficacy declines progressively, so late or inadequate doses fail.
After 30 min BP and glucose fall while metabolic demand remains high, causing neuronal injury.
Underdosing is the most common treatment error.`,
a: `Anesthetic phase: midazolam infusion titrated to EEG for 24–48 h, then slow wean over 12–24 h; add ketamine, barbiturate or ketogenic diet for breakthrough seizures.
Assess for the cause: missed doses, fever, CNS infection, autoimmune, metabolic, toxic, structural.
Under 2 years or drug-resistant: pyridoxine trial. Provide a home rescue plan.` },
"encephalopathy-coma": { n: `GCS 8 or less, falling by 2 or more, or no gag: protect the airway.
Cushing response (hypertension, bradycardia, irregular breathing) indicates impending herniation.
Ammonia above 100 µmol/L outside the newborn period requires urgent action.`,
m: `Hourly GCS with the motor score written separately, pupils and respiratory pattern.
Sodium, glucose, blood gas, temperature and BP; EEG when unexplained.
Delay lumbar puncture if GCS is below 9–12 or falling, or there are focal signs, shock or coagulopathy. Treat first.`,
w: `Coma results from bilateral hemispheric or reticular activating system dysfunction.
Symmetrical reactive pupils in coma suggest a metabolic or toxic cause; a fixed dilated pupil suggests compression.
A normal CT does not exclude raised ICP, encephalitis, stroke or nonconvulsive status epilepticus.`,
a: `Always treat reversible causes: hypoglycemia, sepsis, HSV, seizures, opioid, raised ICP, metabolic crisis.
Take the critical sample before correcting glucose if treatment is not delayed.
Further investigations: MRI, CSF with HSV PCR and autoimmune panel, toxicology, ammonia, lactate, amino and organic acids.` },
"meningitis": { n: `Bacterial CSF: neutrophils, protein above 1 g/L, glucose below 0.4 of blood glucose. Partially treated CSF can be misleading; send PCR.
Treatment duration, days: meningococcus 7, Hib 10, pneumococcus 10–14, GBS 14 or more, Gram-negative 21 days.
HSV encephalitis: acyclovir 14–21 days.`,
m: `GCS and pupils hourly for 24 h; head circumference in infants.
Sodium every 6–12 h: SIADH, salt wasting and DI can all occur. Restrict fluid only for proven SIADH, never in shock.
Creatinine and hydration on acyclovir with vancomycin.`,
w: `Bacterial lysis releases cell-wall components that cause inflammation, edema and vasculitis. Dexamethasone attenuates this response, so it is effective only before or with the first antibiotic dose.
Infarction from vasculitis explains seizures and focal signs after day 2–3.
HSV causes necrotizing temporal lobe encephalitis. Delay in acyclovir worsens neurological outcome.`,
a: `Image and repeat LP if there is no response at 48 h, a resistant pneumococcus or a neonatal Gram-negative infection.
Hearing test before discharge or within 4 weeks: cochlear ossification can develop rapidly.
Contact prophylaxis and notification for meningococcus and Hib.` },
"peds-stroke": { n: `Pediatric NIHSS on arrival and hourly. Imaging target within 1 h.
Thrombectomy may be possible up to 6–24 h in large-vessel occlusion, in a specialized center.
Treat BP in ischemic stroke only if well above the 95th centile or for thrombolysis.`,
m: `Neurological checks every 15 min for 2 h, then hourly for 24 h.
SpO₂ above 94%, temperature below 37.5 °C, glucose 4–10 mmol/L, supine unless ICP is raised.
Infarct over half of the middle cerebral artery territory: edema peaks at day 2–4. Discuss craniectomy in the first 24 h, or repeat imaging over 72 h.`,
w: `Main causes: arteriopathy, heart disease, sickle cell disease, dissection, infection and coagulation disorders.
The penumbra depends on collateral flow, so avoid hypotension and hyperventilation.
Mimics are common: migraine, postictal paresis, functional disorder, demyelination. Diffusion-weighted MRI differentiates them.`,
a: `Sickle cell stroke: transfuse first, not thrombolysis. Hemoglobin below 100 g/L: simple transfusion immediately, then exchange.
Evaluation: head and neck vascular imaging, echo with bubble study, thrombophilia, infection including varicella.
Secondary prevention continues for at least 2 years in most arteriopathies. Start rehabilitation in the first 48 h.` },
"gbs-weakness": { n: `20/30/40 rule: consider intubation when vital capacity is below 20 mL/kg, maximal inspiratory pressure weaker than −30, expiratory below 40 cmH₂O, or a fall above 30%.
CSF shows albuminocytologic dissociation, but is often normal in week 1.
Nadir by 2–4 weeks: keep measuring vital capacity until then.`,
m: `Vital capacity or single-breath count, cough, neck flexion and swallow every 4 h. SpO₂ and blood gas changes are late.
Continuous ECG and BP for dysautonomia. Use short-acting drugs and small doses.
Bladder, bowel, pain, skin and eye care, and thromboprophylaxis.`,
w: `Postinfectious antibodies (Campylobacter, viruses) cause demyelination or axonal injury.
Weakness ascends, but respiratory failure can occur with preserved arm movement. Neck flexor weakness is predictive.
Suxamethonium can cause fatal hyperkalemia after a few days of denervation. Use rocuronium.`,
a: `IVIG or plasma exchange, not both in sequence; corticosteroids are ineffective.
A sensory level, early bladder dysfunction or hyperreflexia: urgent MRI spine, consider cord compression or myelitis.
Deterioration beyond 8 weeks suggests CIDP.` },
"brain-death-pathway": { n: `Prerequisites: known irreversible cause, temperature above 35–36 °C, normal BP for age, no sedative, neuromuscular blocker or severe metabolic disturbance.
Apnea test: start PaCO₂ 35–45 mmHg; positive if 60 mmHg or more and at least 20 mmHg above baseline, without respiratory effort.
Follow the Saudi SCOT protocol for intervals and examiners by age.`,
m: `During the apnea test: SpO₂ above 85%, BP above the lower limit. Abort and use an ancillary test if either is not maintained.
Allow 24 h or more after arrest or severe injury before the first examination.
Document exact times, blood gases, temperature and names.`,
w: `ICP exceeding arterial pressure stops cerebral perfusion. Rostrocaudal brainstem failure causes a catecholamine surge, then vasodilation and DI.
Spinal reflexes can persist and do not exclude the diagnosis. Explain this to the family in advance.
Confounders to exclude: hypothermia, barbiturate, high cervical cord injury, Guillain–Barré, locked-in state.`,
a: `Speak of "death", not "brain death with life support". Use consistent terminology across the team.
Refer to the organ donation center early, separately from the clinical team's discussion.
Donor care: MAP by age, urine output 0.5–3 mL/kg/h, sodium 130–150 mmol/L, lung-protective ventilation.` },
"sedation-delirium": { n: `COMFORT-B 11–17 is usually light sedation; above 17 undersedation. State Behavioral Scale goal: 0 to −1.
Withdrawal risk rises after 5 days of opioid or benzodiazepine, or total midazolam above about 60 mg/kg.
WAT-1 of 3 or more suggests withdrawal; CAPD of 9 or more suggests delirium.`,
m: `Pain score first, then sedation, withdrawal and delirium scores every 4–12 h with a daily documented target.
Propofol: below 4 mg/kg/h and under 48 h. Check triglyceride, CK and lactate.
With neuromuscular blockers: deep sedation first, train-of-four 1–2 twitches, eye care, daily pause.`,
w: `Benzodiazepines are the main modifiable risk factor for delirium. Dexmedetomidine and adequate analgesia reduce requirements.
Receptor adaptation occurs within days. Abrupt cessation causes sympathetic hyperactivity.
Hypoactive delirium is more common than hyperactive delirium and is often missed.`,
a: `Under 5 days: rapid wean. Longer: reduce 10–20% of the original dose each day, changing to enteral methadone or lorazepam.
Do not wean opioid and benzodiazepine simultaneously.
Delirium bundle: parental presence, daylight exposure, sleep hygiene, glasses and hearing aids, early mobilization, minimal restraints and devices. Drugs are last-line.` },
"vp-shunt-emergencies": { n: `Mechanical failure is most common in the first year, infection within 6 months.
Shunt tap: opening pressure above 20–25 cmH₂O suggests distal obstruction; no flow suggests proximal obstruction.
Infected CSF can have minimal pleocytosis. Culture for 10–14 days for Cutibacterium.`,
m: `Parental report of similarity to a previous malfunction has high predictive value.
Hourly GCS, pupils, heart rate and BP. Sunsetting gaze and new strabismus are signs of raised ICP.
Compare with previous imaging. Ventricles can remain small with reduced compliance.`,
w: `CSF production is about 20 mL/h in older children. With shunt obstruction ICP rises within hours.
Proximal obstruction by choroid plexus is most common; distal causes are pseudocyst, disconnection and growth.
Bradycardia here is a brainstem sign, not a cardiac one.`,
a: `Impending arrest with a known shunt: emergency bedside shunt tap or drainage before CT.
Infection: shunt removal, external ventricular drain, IV antibiotics, new shunt when CSF is sterile.
External ventricular drain: level at the tragus, hourly volume, clamp before position changes.` },
"pres": { n: `Seizures, headache, encephalopathy and visual loss.
Lower BP by no more than 25% in the first hours.
MRI: vasogenic edema in the parieto-occipital white matter; it can also be frontal, brainstem or cerebellar.`,
m: `BP every 5–15 min while titrating. Neurological checks hourly.
EEG if recovery of consciousness is delayed. Magnesium and renal function.
Drug levels of tacrolimus or ciclosporin; toxicity can occur at "normal" levels.`,
w: `Acute hypertension or endothelial toxicity exceeds autoregulation. The posterior circulation has less sympathetic innervation and is affected first.
Restricted diffusion or hemorrhage indicates incomplete reversibility.
Renal disease, transplant, chemotherapy, sickle cell disease and lupus are the usual settings.`,
a: `Stop or substitute the offending drug with the primary team.
Most recover in 1–2 weeks. Repeat MRI if recovery is incomplete.
Antiseizure treatment is usually short-term; stop when the trigger and imaging changes have resolved.` },
"status-dystonicus": { n: `Dystonia Severity Action Plan:
>> Grade | Child
> 1 | Sits comfortably, sleeps ;; No change
> 2 | Irritable, unable to sit, settles only supine ;; Review within days
> 3 | Unable to tolerate lying, disturbed sleep ;; Urgent review, check CK
> 4 | As grade 3, with fever, dehydration or CK above 1000 IU/L ;; HDU or PICU
> 5 | Organ failure: respiratory, renal or circulatory ;; PICU
Grades 4 and 5 are status dystonicus. Dark urine suggests rhabdomyolysis.
Common triggers: infection, pain, drug change, device failure.`,
m: `CK, potassium, creatinine and urine color every 6–12 h.
Temperature, airway, swallow, sleep. Record hours of sleep: dystonia abates during sleep.
Check baclofen pump volume and alarms, and brain stimulator battery.`,
w: `Sustained co-contraction causes hyperthermia, rhabdomyolysis and exhaustion. Pain perpetuates the dystonia.
Common causes: dystonic cerebral palsy, genetic and metabolic disease (Wilson, PKAN).
Metoclopramide and antipsychotics can precipitate it. Acute drug-induced dystonia responds to an anticholinergic within minutes.`,
a: `Steps:
- Treat the trigger.
- Clonidine and sleep.
- IV dexmedetomidine or midazolam.
- Then anesthesia with ventilation.
Refractory: urgent deep brain stimulation or intrathecal baclofen.
Never discontinue baclofen abruptly. Provide a written crisis plan at discharge.` },
"botulism": { n: `Infant botulism: usually 6 weeks–6 months. Constipation, then weak cry, poor suck, ptosis, sluggish pupils, hypotonia.
Descending symmetrical weakness with normal alertness and no fever.
Immune globulin shortens the course of illness.`,
m: `Gag, cough, head control and blood gas; hypotonic infants develop respiratory failure without distress.
Pupils: repeated light stimulation for 2–3 min elicits fatigability.
Monitor bladder, bowel, feeding and pressure areas.`,
w: `Spores from honey, soil or dust germinate in the infant bowel and release toxin that irreversibly blocks acetylcholine release.
Recovery requires regeneration of nerve terminals and takes weeks.
Aminoglycosides, magnesium and clindamycin potentiate neuromuscular blockade. Antibiotics are avoided in the infant form unless there is another infection.`,
a: `Do not wait for the stool test to give immune globulin.
Older children with foodborne or wound botulism require the equine heptavalent antitoxin, and debridement for wounds.
Extubate when gag, cough and head lift have clearly recovered. No honey before 1 year.` }
});
