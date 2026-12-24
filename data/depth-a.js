"use strict";
/* Deeper teaching notes. n = key numbers, m = monitoring and targets, w = why it happens, a = after the first hours. */
var DEPTH = {};
Object.assign(DEPTH, {
"resp-failure": { n: `Type 1 (oxygenation): SpO₂ below 92% or PaO₂ below 60 mmHg on oxygen. Type 2 (ventilation): PaCO₂ above 50 mmHg with pH below 7.35.
S/F = SpO₂ ÷ FiO₂, valid only when SpO₂ is 97% or less. OI = MAP × FiO₂ × 100 ÷ PaO₂.
HFNC is failing if heart rate, respiratory rate and FiO₂ have not fallen by 60–90 min.`,
m: `Every 15–30 min at first: work of breathing, heart rate, alertness, FiO₂. Repeat the gas 1 h after each change of support.
Aim for SpO₂ 92–97% in most children; accept a higher PaCO₂ if pH stays above 7.20 and there is no raised ICP or pulmonary hypertension.
NIV: check mask leak, skin, gastric distension and synchrony each hour.`,
w: `Infants tire early: a soft chest wall, flat diaphragm, small airways and a high oxygen demand leave little reserve.
A normal PaCO₂ in a child who was breathing fast is a warning. It means the pump is failing.
Low SpO₂ that barely improves with oxygen is shunt: it needs pressure (PEEP), not more FiO₂.`,
a: `Set a clear failure plan when you start support: who is called, at what FiO₂, and by what time.
Wean FiO₂ to 0.4 or less first, then flow or pressure. Restart feeds once work of breathing is stable.` },
"bronchiolitis": { n: `Peak illness is day 3–5. Highest risk: under 6 weeks, born before 32 weeks, chronic lung disease, hemodynamic heart disease, neuromuscular disease, immunodeficiency.
Apnea may be the only sign in young or preterm infants.
HFNC 2 L/kg/min; most responders show lower heart and respiratory rates within 60–90 min.`,
m: `Continuous SpO₂ and heart rate on respiratory support; feeds and wet nappies charted.
Aim for SpO₂ 90–92% or above. Do not chase higher numbers in an infant who is otherwise improving.
Check sodium in any infant on IV fluids: ADH is high, so use isotonic fluid at about two-thirds of maintenance.
On CPAP start at 5–7 cmH₂O and reassess within the hour.`,
w: `Swollen bronchioles full of mucus and shed cells trap air and collapse lung units. There is little smooth-muscle spasm, which is why bronchodilators, steroids and epinephrine give no lasting benefit.
Nasal obstruction alone can double the work of breathing in an obligate nose-breather, so gentle suction before feeds matters.
Antibiotics help only with proven or strongly suspected bacterial disease. In ventilated infants co-infection is common, so culture the airway.`,
a: `Feed by NG tube on HFNC if stable; stop for marked distress or before likely intubation.
Wean once FiO₂ is 0.4 or less and work of breathing has settled: stop HFNC in one step or halve it, by unit practice.
Home when feeding above about three-quarters of normal, SpO₂ stable in air through a sleep, and the family knows the warning signs. Cough can last 3–4 weeks.
Ask about RSV prevention (nirsevimab, maternal vaccine) for the next season.` },
"status-asthmaticus": { n: `Life-threatening: silent chest, SpO₂ below 92% in air, exhaustion, confusion, or a normal or rising PaCO₂.
Salbutamol toxicity: lactate above 4 mmol/L, tachycardia, low potassium, tremor.
Ventilated: rate 8–15/min, tidal volume 6–8 mL/kg, I:E 1:3 or longer, plateau below 30 cmH₂O.`,
m: `Work of breathing, air entry and mental state every 15–20 min in the first 2 h; wheeze getting quieter without improvement is bad news.
ECG, potassium every 4–6 h, lactate and glucose during IV or continuous beta-agonists.
On the ventilator watch the flow trace: expiratory flow must reach zero before the next breath. Measure auto-PEEP with an expiratory hold.
BP during magnesium.`,
w: `Bronchospasm, edema and mucus plugs trap gas. The child breathes near total lung capacity, so every breath costs more and the diaphragm is flat.
Trapped gas squeezes venous return. Positive pressure after intubation removes the last preload, which explains the sudden hypotension.
Rising lactate on high-dose salbutamol is usually drug effect. More salbutamol then makes the breathlessness worse.`,
a: `Step down in reverse order of what was added: stop IV agents first, then space nebulizers from hourly to 2-, 3- and 4-hourly.
Steroid for 3–5 days in total; no taper is needed for a short course.
Before home: inhaler technique with spacer, a daily preventer, a written action plan and review within 48 h. Any PICU admission marks a high-risk child.` },
"pards": { n: `Severity (PALICC-2):
>> Invasive | Mild | Severe
> OI | 4 to below 16 | 16 or more
> OSI | 5 to below 12 | 12 or more
- NIV: full face mask with CPAP 5 or more and P/F 300 or less or S/F 250 or less.
Plateau 28 cmH₂O or less, driving pressure 15 cmH₂O or less.
Bedside check: tidal volume in mL per kg of predicted, not actual, body weight.`,
m: `Severity (OI or OSI) at 4 h, then at least daily.
SpO₂ 92–97% in mild to moderate disease; 88–92% is accepted in severe disease with optimized PEEP.
pH above 7.20 with permissive hypercapnia, unless there is raised ICP, severe pulmonary hypertension or ventricular failure.
Daily fluid balance; aim to avoid a cumulative overload above 10%.`,
w: `Damaged capillaries leak protein-rich fluid that inactivates surfactant. Aerated lung shrinks to a "baby lung" that is easily overstretched.
PEEP keeps units open; too little lets them collapse with each breath, too much compresses capillaries and the right heart.
Prone position spreads ventilation towards the dorsal lung, where most blood flow stays.`,
a: `If still severe after 24–48 h, repeat the search for a treatable cause: infection, effusion, cardiac failure, fluid overload.
Discuss ECMO while the lungs are still recoverable, before 7–10 days of injurious ventilation.
Extubation readiness is tested daily once FiO₂ is 0.5 or less and PEEP is low. Follow up lung function, strength and mood after discharge.` },
"upper-airway": { n: `Westley croup score: 2 or less mild, 3–7 moderate, 8–11 severe, 12 or more impending failure.
Croup: 6 months–3 years, barking cough, low fever. Epiglottitis: drooling, toxic, no cough, sits forward.
Tube size: 0.5–1 mm smaller than predicted.`,
m: `Watch stridor at rest, recession, alertness and color. SpO₂ falls late.
After nebulized epinephrine observe at least 2–4 h for return of symptoms.
Once intubated, test for a leak around the tube each day.`,
w: `Resistance rises with the fourth power of the radius: 1 mm of edema in a 4 mm airway cuts its area by about three-quarters.
Crying makes flow turbulent and raises the resistance further. Leaving the child on a parent's lap is treatment.
Dexamethasone works for 36–72 h; nebulized epinephrine only buys 2 h.`,
a: `Croup is usually extubated in 3–5 days, epiglottitis in 24–48 h, once afebrile with a leak.
Recurrent, prolonged or very early croup (under 6 months) needs airway endoscopy for subglottic stenosis or hemangioma.
Hib epiglottitis: check vaccines and arrange contact prophylaxis.` },
"foreign-body": { n: `Peak age 1–3 years; nuts and seeds are the most common. About 1 in 4 have a normal chest X-ray, because most objects are radiolucent.
Button battery in the esophagus: removal within 2 h.
Choking, conscious infant: 5 back blows then 5 chest thrusts. From 1 year: back blows and abdominal thrusts.`,
m: `Keep an effective cough going: do not interfere with it.
Compare air entry on both sides; repeat after any movement or coughing because the object can shift.
After removal watch for stridor, pneumothorax and lobar collapse for 12–24 h.`,
w: `A partial block acts as a ball valve: air enters but cannot leave, giving a hyperlucent lung on expiratory film.
A complete block causes collapse and, after days, infection beyond it.
Organic objects swell and inflame the mucosa, so a delayed bronchoscopy is harder and bleeds more.`,
a: `A clear witnessed choking episode justifies bronchoscopy even if the examination and film are normal.
Persistent wheeze or recurrent pneumonia in one lobe: think of a missed object.
Teach the family choking first aid and food safety before discharge.` },
"pneumonia-empyema": { n: `Suspect empyema when fever lasts 48 h or more on correct antibiotics.
Fluid suggesting empyema: pus, organisms on Gram stain, pH below 7.2, glucose below 2.2 mmol/L (40 mg/dL), LDH above 1000 IU/L.
Drain when the effusion is moderate or large (over a quarter of the chest), loculated or causing distress.`,
m: `Temperature curve, FiO₂, drain output and swing; CRP every 48 h.
Ultrasound is better than CT to follow fluid and loculations. CT is for abscess, necrosis or surgical planning.
Expect fever to last up to a week even with good drainage; the trend and comfort matter more.`,
w: `The effusion passes from thin exudate to fibrin septa to a thick peel over 1–2 weeks. Fibrinolytics work in the middle stage.
Necrotizing pneumonia follows clot in lung vessels. S. aureus producing PVL and pneumococcus are typical; avoid adding holes to a necrotic lung.
Hemolysis, low platelets and kidney injury with pneumococcus means hemolytic uremic syndrome.`,
a: `Remove the drain when output is below 1–2 mL/kg/day and the child is improving.
Total antibiotics are usually 2–4 weeks, guided by response.
Chest X-ray at 4–6 weeks; almost all children recover normal lungs, unlike adults. Test immunity if disease is recurrent or unusual.` },
"rsi-airway": { n: `Cuffed tube: age ÷ 4 + 3.5; uncuffed: age ÷ 4 + 4. Depth at lips: tube size × 3 cm.
Preoxygenate 3 min or more; add nasal oxygen during laryngoscopy.
Stop the attempt at 30 s or if SpO₂ falls below 90–93%.`,
m: `Waveform capnography is the proof of tube position, with every tube, every time.
BP every minute from induction to 10 min after. Have a vasoactive drug ready before induction in any shocked child.
After the tube: check depth on X-ray, cuff pressure below 20–25 cmH₂O, sedation before the relaxant wears off.`,
w: `Three things kill during intubation: hypoxia, hypotension and acidosis. Correct each before the drugs go in.
Sedation removes the catecholamine drive, and positive pressure cuts venous return. A shocked child needs half the induction dose and the full relaxant dose.
In severe acidosis the child's own fast breathing is life-saving, so match that minute ventilation from the first breath.`,
a: `Sudden fall after intubation, DOPE: Displaced, Obstructed, Pneumothorax, Equipment (and breath stacking).
Cannot intubate: supraglottic airway, call for help, then front-of-neck access as a last step.
Record the view, the blade, the tube size and the number of attempts for the next team.` },
"pertussis": { n: `White count above 30 × 10⁹/L with rising heart rate is high risk; above 50–100 × 10⁹/L with pulmonary hypertension is often fatal.
Most deaths are under 3 months of age.
Infectious from the onset of catarrh to 5 days after starting an effective macrolide, or 21 days untreated.`,
m: `Record each spell: length, color, heart rate, lowest SpO₂ and how it ended.
White count every 6–12 h while rising. Echocardiogram for unexplained tachycardia above 180/min or rising oxygen need.
Watch for seizures, low sodium and low glucose.`,
w: `Toxin releases lymphocytes from tissue into blood. The cells plug small lung vessels, so the infant dies of pulmonary hypertension rather than pneumonia.
Such pulmonary hypertension responds poorly to nitric oxide. Removing white cells early is the logical treatment.
The cough persists for weeks because toxin-damaged cilia must regrow.`,
a: `Leucoreduction (exchange transfusion or leucapheresis) should be discussed before shock begins.
Treat household and close contacts regardless of vaccine status; notify public health.
In the first month of life warn parents about pyloric stenosis after macrolides. Vaccinate in pregnancy and complete the infant's schedule.` },
"tension-pneumothorax": { n: `Needle: 2nd intercostal space mid-clavicular, or 4th–5th space anterior axillary line. Drain: 4th–5th space, just anterior to the mid-axillary line.
Drain size guide: about 4 × tracheal tube size.
Hemothorax for the OR: 15–20 mL/kg at once, or 3–4 mL/kg/h.`,
m: `Bubbling = air leak; swinging = drain is patent and in the chest. No swing: kinked, blocked or lung fully up.
Never clamp a bubbling drain.
Repeat X-ray after insertion and any change. Watch for re-expansion edema if a large collection was drained fast.`,
w: `A one-way leak raises pleural pressure until the great veins are squeezed. Output falls before the oxygen does.
Tracheal shift and distended neck veins are late and often absent in small or bleeding children.
In a ventilated child every breath adds air, so collapse is a matter of minutes.`,
a: `Lower mean airway pressure and tidal volume to let the leak seal. Consider low suction (5–10 cmH₂O) if the lung stays down.
Remove after 24 h without bubbling and with the lung up. A leak beyond 5–7 days needs surgical review.` },
"bacterial-tracheitis": { n: `Typical age 6 months–8 years. Croup-like illness for 2–5 days, then sudden high fever and toxicity.
S. aureus is the leading cause; also streptococci, Moraxella and H. influenzae.
Most admitted to PICU need intubation, usually for 3–7 days.`,
m: `Thick secretions block tubes: watch for sudden high pressure, poor tidal volume and loss of capnography.
Humidify well, suction often, and keep a spare tube and suction catheter at the bedside.
Look for toxic shock: rash, hypotension, vomiting.`,
w: `A virus damages the mucosa, bacteria invade, and sheets of membrane peel into the lumen.
That is why nebulized epinephrine and steroids give little relief, the main clue that it is not simple croup.`,
a: `Bronchoscopy both confirms the diagnosis and clears membranes; repeat if ventilation worsens.
Extubate when afebrile, secretions thin and a leak is present. Antibiotics total 10–14 days.
Subglottic stenosis is an uncommon late complication: review persistent stridor.` },
"aspiration-pneumonitis": { n: `Pneumonitis: starts within hours, sterile, often improves in 24–48 h. Pneumonia: fever and infiltrate developing after 48 h.
Dependent segments: right upper lobe and superior lower lobes when lying; bases when upright.`,
m: `Oxygen need and work of breathing hourly for 6 h; most who will deteriorate do so early.
Chest X-ray lags behind the child; repeat at 24–48 h if not improving.
Keep the head up 30–45° and check gastric tube position before each feed.`,
w: `Acid burns the alveolar surface within seconds and opens capillaries, so the picture can become ARDS.
Particles block airways; hydrocarbons strip surfactant. Neither is helped by antibiotics or steroids.
Bacteria from the mouth matter later, or from the start in children with poor dental health or acid suppression.`,
a: `If antibiotics were started and the child is clearly better at 48 h with negative cultures, stop them.
Recurrent aspiration: swallow assessment, reflux and airway review, feeding plan.
Never induce vomiting after hydrocarbon ingestion.` },
"undifferentiated-shock": { n: `Low systolic BP, mmHg:
>> Age | Below
> [0-0.0767] Neonate | 60
> [0.0767-1] Infant | 70
> [1-10] 1–10 years | 70 + 2 × age
> [10-] Over 10 | 90
Shock index (HR ÷ systolic) that stays high after fluid is a warning.
Blood volume is about 80 mL/kg; hypotension appears after roughly 30% is lost.`,
m: `Every 5–10 min at first: heart rate, pulses, capillary refill, mental state, liver edge, lung bases.
Targets: capillary refill 2 s or less, urine above 1 mL/kg/h (0.5 in older children), falling lactate, MAP above the 5th centile or higher.
Use a bedside echo early: squeeze, filling, effusion, right heart.`,
w: `Oxygen delivery = cardiac output × oxygen content. A child cannot raise stroke volume much, so output depends on heart rate, until the rate itself limits filling.
Strong vasoconstriction hides the loss of output. Normal BP with cold feet is still shock.
Four mechanisms: empty tank, weak pump, leaky or wide pipes, blocked flow. Most sick children have more than one.`,
a: `Re-ask at 1 h: is the mechanism right? If the child gets worse with fluid, think heart, tamponade or pneumothorax.
Once stable, stop bolus fluid, count all fluid given and plan its removal.
Document the first lactate, time of antibiotics and time of vasoactive start.` },
"septic-shock": { n: `Phoenix sepsis: infection with score 2 or more. Septic shock: sepsis with 1 or more cardiovascular points.
Antibiotics: within 1 h in shock, within 3 h when sepsis is possible but there is no shock.
Vasoactive-Inotropic Score above 15–20 marks severe shock.`,
m: `Capillary refill, pulse volume and warmth to choose therapy; lactate every 1–2 h until it is falling.
MAP between the 5th and 50th centile for age, or higher, is a reasonable goal.
Glucose, ionized calcium and potassium every 2–4 h. Repeated echo beats a single central venous pressure.`,
w: `Children, especially young ones, often have myocardial depression with high resistance, so epinephrine suits cold shock. Vasodilated shock behaves like the adult form and suits norepinephrine.
Capillary leak continues for 24–48 h; fluid given later mostly becomes edema.
Fluid above what improves output raises the risk of ventilation, kidney injury and death.`,
a: `Source control as soon as safe, ideally within 6–12 h: drain, debride, remove the line.
Narrow antibiotics at 48 h with cultures; many courses are 7 days.
Start removing fluid once vasoactives are falling. Stress steroid is weaned when they stop.
Low threshold for ECMO discussion if lactate is rising on two high-dose vasoactives.` },
"cardiogenic-shock": { n: `Clues: gallop, large liver, big heart on X-ray, worse after a fluid bolus.
Myocarditis: troponin and BNP raised, low voltages, ST change, block or ventricular ectopy.
Ejection fraction below 30% with lactate above 4 mmol/L: talk to an ECMO center now.`,
m: `Continuous ECG with defibrillation pads ready. Arterial line; central venous saturation above 60–65%.
Lactate every 2–4 h, urine, liver size, and echo at least daily.
Potassium 4–5 mmol/L and magnesium above 0.8 mmol/L to reduce arrhythmia.`,
w: `The failing ventricle works on a flat curve: more volume gives congestion, not output. Less afterload gives more output.
Tachycardia, high-dose catecholamine and fever all raise oxygen demand of a muscle with no reserve.
Positive pressure unloads the left ventricle, but induction can stop the heart. It needs the most experienced team, with ECMO on standby if possible.`,
a: `Fulminant myocarditis often recovers fully if circulation is supported for 1–2 weeks.
Wean inotropes slowly to oral therapy (ACE inhibitor, beta-blocker once stable) under cardiology.
No sport for 3–6 months after myocarditis. Screen the family in dilated cardiomyopathy.` },
"postop-lcos": { n: `Expected low point 6–18 h after bypass; affects about a quarter of high-risk infants.
Signs: lactate rising by 0.75 mmol/L/h or more, AV oxygen difference above 30%, core–toe gap above 7 °C, urine below 1 mL/kg/h.
Cardiac index below 2–2.2 L/min/m².`,
m: `Heart rate and rhythm with A-V synchrony, filling pressures, mixed venous saturation, lactate every 1–2 h.
Ionized calcium above 1.1–1.2 mmol/L in neonates, whose myocytes depend on extracellular calcium.
Drain output: more than 5–10 mL/kg/h, or sudden cessation with rising filling pressure, means the surgeon at the bedside.`,
w: `Bypass, clamp ischemia and reperfusion leave a stiff, stunned muscle while systemic and pulmonary resistance rise.
Milrinone helps because it relaxes, vasodilates and adds contractility without much rise in oxygen use. It clears slowly in kidney injury.
Always look for a residual lesion: medicine cannot fix a gradient or a shunt.`,
a: `Not improving by 12–24 h: echo, then catheter or CT to exclude a residual lesion.
Open chest, pacing, peritoneal drainage and ECMO are planned options, not failures.
Start diuresis when lactate is normal and vasoactives are steady.` },
"postop-jet": { n: `JET: narrow complex, usually 170–230/min, A-V dissociation with slower P waves; gradual onset.
Usual window: first 72 h, mostly 24 h. Risk: infants, VSD, Fallot and AVSD repair, long bypass, high-dose catecholamine.
Atrial wire ECG makes the diagnosis in seconds.`,
m: `Continuous atrial and surface trace. Watch for loss of the 'a' wave and cannon waves on the central venous trace.
Core temperature 35–36 °C, avoiding shivering. BP during amiodarone.
Potassium 4–5 mmol/L, magnesium high-normal, ionized calcium normal.`,
w: `Injury or stretch near the His bundle makes it fire on its own. It is automatic, so cardioversion and adenosine do not stop it.
Output falls from rate and from loss of atrial kick, which is up to a third of filling in a stiff ventricle.
Every catecholamine feeds it. Reducing epinephrine is part of treatment.`,
a: `Once the rate is below about 170, pace the atrium 10/min faster to restore synchrony.
JET usually burns out in 24–72 h; then rewarm slowly and wean the drug.
Complete block after surgery lasting beyond 7–10 days needs a permanent pacemaker.` },
"chylothorax": { n: `Fluid: triglyceride above 1.2 mmol/L (110 mg/dL), over 1000 cells/µL, more than 80% lymphocytes. In a fasting child it may look clear.
High output: above 10–20 mL/kg/day.
Usual onset 2–14 days after surgery, often as feeds begin.`,
m: `Daily drain volume per kg, weight, albumin, sodium, lymphocytes, immunoglobulins, fibrinogen and antithrombin.
Neck and central vein ultrasound: thrombosis raises lymph pressure and keeps the leak open.
On octreotide watch glucose, gut perfusion, heart rate and liver enzymes.`,
w: `The thoracic duct carries fat, protein and T cells. It leaks when cut, or when venous pressure is too high for it to empty.
Loss means malnutrition, infection and clotting, not just fluid.
Medium-chain fats enter the portal vein directly, so they reduce lymph flow while still feeding the child.`,
a: `Typical ladder: low-fat MCT feed for 5–7 days, then nil by mouth with parenteral nutrition and octreotide, then lymphatic imaging with embolization or duct ligation at about 2–4 weeks.
Treat any obstruction or raised right heart pressure first.
Low-fat diet: 2 to 6 weeks by center and anatomy. The study behind the short course left out Fontan patients.` },
"svt": { n: `Infant above 220/min, child above 180/min, fixed rate, absent or abnormal P waves, sudden start and stop.
Success of adenosine is about 80–95% when given fast into a large proximal vein.
Synchronized shock: 0.5–1 J/kg, then 2 J/kg.`,
m: `Run a 12-lead before, and a continuous strip during, every maneuver: the strip is the diagnosis.
In long-standing SVT check liver, gas, lactate and echo for tachycardia-induced failure.
Repeat the 12-lead in sinus rhythm to look for a delta wave.`,
w: `Most childhood SVT is a re-entry loop using the AV node. A brief AV block breaks it; if atrial flutter waves appear instead, the node was only a passenger.
Infants may be in SVT for a day or more, showing only poor feeding and pallor.
Verapamil in infants can cause collapse; avoid it. In pre-excited atrial fibrillation adenosine, digoxin and verapamil are dangerous.`,
a: `Vagal options: ice to the face for 10–20 s (never cover the mouth, no eye pressure), modified Valsalva in older children.
First infant episode: usually prevention for 6–12 months, because relapse is common.
Teach the family to count a pulse. Refer pre-excitation or recurrent episodes for electrophysiology.` },
"bradycardia-block": { n: `Start compressions when the rate is below 60/min with poor perfusion despite oxygen and ventilation.
Transcutaneous pacing: age-appropriate rate (about 100/min), increase output until capture, then 10% more.
Congenital block needs early pacing if the ventricular rate is below 55/min, or below 70/min with heart disease.`,
m: `Confirm capture with a pulse or arterial trace, not just the ECG.
Check potassium, calcium, glucose, gas, temperature and drug history.
In a paced post-operative child test the threshold daily and keep output at 2–3 times that.`,
w: `In children a slow heart is usually a hypoxic heart. Oxygen and ventilation are the first drugs.
Vagal bradycardia (suction, intubation) responds to atropine; hypoxic or complete block does not.
Raised ICP gives bradycardia with hypertension. Treat the brain, not the rate.`,
a: `Post-operative complete block: wait 7–10 days, then permanent pacing.
Lyme disease, myocarditis, maternal anti-Ro antibodies and drugs are causes worth testing for.
Digoxin toxicity: give Fab fragments; avoid relying on pacing alone.` },
"cardiac-arrest": { n: `Rate 100–120/min, depth one-third of the chest (4 cm infant, 5 cm child, not above 6 cm in adolescents), full recoil, pauses under 10 s.
Ratio 15:2 with two rescuers. With an advanced airway: one breath every 2–3 s.
Aim for diastolic pressure at least 25 mmHg in infants, 30 mmHg in children; EtCO₂ above 20 mmHg.`,
m: `Change compressor every 2 min. Charge the defibrillator during compressions.
A sudden sustained rise in EtCO₂ suggests return of circulation.
Say the time since the last epinephrine aloud every minute.`,
w: `Most childhood arrests start with hypoxia or shock, so ventilation matters as much as compressions.
Coronary flow happens only in diastole. Every pause drops it to zero and it takes several compressions to rebuild.
Early epinephrine in non-shockable rhythms, within 5 min, improves survival.`,
a: `Reversible causes: hypoxia, hypovolemia, hydrogen ion, high or low potassium, hypothermia; tension, tamponade, toxins, thrombosis.
ECMO-CPR: consider early for in-hospital arrest with a reversible cause, especially cardiac patients.
Offer the family the choice to be present with a dedicated staff member. Hold a team debrief the same day.` },
"post-rosc": { n: `SpO₂ 94–99%, PaCO₂ 35–45 mmHg, or the child's own baseline.
Temperature: strict 36–37.5 °C, or 32–34 °C for 48 h then normothermia; prevent any fever for 5 days.
Glucose 4–10 mmol/L (about 70–180 mg/dL).`,
m: `Continuous EEG from as early as possible for 24–72 h: seizures are common and often silent.
Arterial line, lactate and echo within hours; stunning usually peaks at 8–24 h and recovers by 72 h.
Avoid fast changes in PaCO₂ and sodium.`,
w: `Four injuries overlap: brain injury, heart stunning, whole-body reperfusion and the cause of the arrest.
Autoregulation is impaired, so the brain follows blood pressure directly; a short hypotension is a second insult.
High oxygen after reperfusion feeds free radicals. Low PaCO₂ shuts cerebral vessels.`,
a: `Do not predict outcome before 72 h after rewarming and clearing sedation, and never from one test. Combine examination, EEG, MRI (day 3–7), evoked potentials and biomarkers.
Search for the cause: rhythm, structure, metabolic, genetic, toxic; in sudden unexplained arrest screen the family.
Plan rehabilitation from day 1.` },
"ph-crisis": { n: `Crisis: pulmonary pressure close to or above systemic, falling output, falling SpO₂ if there is a shunt.
Pulmonary hypertension: mean pulmonary pressure above 20 mmHg. On echo a flat septum and a high TR jet support it.
Methemoglobin below 3–5% on nitric oxide.`,
m: `Aim for pH 7.35–7.45 or slightly above, PaCO₂ 35–40 mmHg, high SpO₂, normal temperature and calm.
Watch central venous pressure and diastolic BP: right coronary perfusion depends on systemic pressure.
Pre-oxygenate and pre-sedate before suction and any procedure.`,
w: `Hypoxia, acidosis, pain and cold tighten pulmonary arterioles. The thin right ventricle dilates, pushes the septum to the left, and both outputs fall.
That spiral ends in arrest within minutes, so prevention is stronger than any drug.
High lung volume and collapse both raise resistance; aim for normal functional residual capacity.`,
a: `Never stop nitric oxide or a prostacyclin suddenly. Reduce in steps to 1 ppm. Sildenafil, by mouth or IV, helps to prevent rebound.
If the crisis breaks through: atrial septostomy or ECMO in a specialist center.
Look for the reason: residual lesion, pulmonary vein stenosis, airway disease, thrombus.` },
"duct-dependent": { n: `Collapse typically at 3–14 days of life. Hyperoxia test: PaO₂ below 100–150 mmHg in 100% oxygen suggests a cyanotic lesion.
Pre- to post-ductal difference above 3% SpO₂, or arm–leg systolic gap above 20 mmHg, is abnormal.
Apnea on prostaglandin in about 10–12%, mostly in the first hours and at higher dose.`,
m: `Balanced single-ventricle circulation: SpO₂ 75–85%, PaCO₂ 40–45 mmHg, lactate falling.
Femoral pulses, urine, gut signs and BP after starting; side effects are fever, flushing and low BP.
Two secure lines for prostaglandin. Never let the infusion stop.`,
w: `Three patterns: duct supplies the lungs (blue), duct supplies the body (shocked and gray), or mixing depends on it (transposition).
In systemic lesions extra oxygen drops lung resistance and steals flow from the body. High SpO₂ with rising lactate means over-circulation.
Transposition with an intact septum needs an urgent balloon septostomy, even with an open duct.`,
a: `Treat for sepsis at the same time until proved otherwise.
Intubate for transport if there is apnea, a high dose or a long journey.
Clear plan with the cardiac center: diagnosis by echo, timing, limits and family transport.` },
"kawasaki": { n: `Fever 5 days or more with 4 of 5: eyes, lips and mouth, rash, hands and feet, node 1.5 cm or more.
Coronary z-score: 2–2.5 dilation, 2.5–5 small, 5–10 medium, 10 or more (or 8 mm or more) giant.
Resistance: fever 36 h or more after the end of IVIG, in 10–20%.`,
m: `Echo at diagnosis, 1–2 weeks and 4–6 weeks; twice a week if z-score is above 2.5 and growing.
Hemoglobin 2–5 days after IVIG for hemolysis (blood groups A, B, AB). ESR is falsely high after IVIG: follow CRP.
BP and lactate: Kawasaki shock can look like toxic shock.`,
w: `Inflammation of medium arteries destroys the elastic wall, which then widens over weeks 2–6.
IVIG within 10 days lowers aneurysm risk from about 25% to about 4%.
Young infants show few signs yet have the most aneurysms. Unexplained fever for 7 days under 6 months deserves an echo and markers.`,
a: `Live vaccines (MMR, varicella) wait 11 months after IVIG. Give influenza vaccine while on aspirin; avoid ibuprofen with it.
Giant aneurysm: aspirin plus anticoagulation, for life in most.
Follow-up by z-score, not by symptoms.` },
"cardiac-tamponade": { n: `Beck triad (low BP, distended neck veins, muffled sounds) is present in a minority of children.
Pulsus paradoxus above 10 mmHg. Echo: right atrial then right ventricular diastolic collapse, plethoric IVC.
Small, fast effusions kill; large, slow ones may be tolerated.`,
m: `Arterial line where possible: a narrowing pulse pressure is the best trend.
After drainage record hourly output and repeat echo at 6–24 h.
After cardiac surgery a drain that suddenly stops with rising venous pressure is tamponade until disproved.`,
w: `Once the sac is tight, filling is fixed and output depends only on heart rate. Never slow the heart.
Positive pressure and vasodilators remove the last preload. Keep the child breathing on their own until drained if you can.
Removing even a small amount restores output, because the pressure–volume curve is steep.`,
a: `Send fluid for cells, culture, protein, cytology and TB tests as the history suggests.
Causes: post-operative, infection, malignancy, uremia, autoimmune, central line erosion in neonates.
Post-pericardiotomy syndrome at 1–6 weeks: fever, pain and effusion.` },
"pulmonary-embolism": { n: `High risk: arrest, low BP, or shock with a normal BP. Intermediate: no shock, but right ventricular strain or raised troponin.
Most children have a risk factor; a central line is the main one.
Anti-Xa target 0.35–0.7 units/mL for heparin, 0.5–1 for enoxaparin.`,
m: `Continuous ECG, SpO₂, BP; echo for right heart size and septal position.
On alteplase: neuro checks, puncture sites, fibrinogen and platelets.
aPTT or anti-Xa 4 h after starting and after each change. Platelets every 2–3 days for heparin-induced thrombocytopenia.
Look for limb swelling and a line-related clot.`,
w: `Clot obstructs flow and releases vasoconstrictors. Right ventricular pressure rises, the septum bows, the left heart empties.
Large fluid boluses over-stretch the right ventricle; norepinephrine supports its coronary flow.
D-dimer is poorly validated in children. Do not use it to exclude PE when suspicion is real.`,
a: `Collapsing child: thrombolysis, catheter or surgical removal, or ECMO, decided together within minutes.
Treat about 3 months if the trigger has gone, longer if it persists or is unprovoked.
Thrombophilia testing after the acute phase, guided by hematology.` },
"hypertensive-emergency": { n: `Emergency = severe BP (usually well above stage 2) with organ injury: brain, eye, heart, kidney. Urgency = same BP without injury.
First 8 h: lower by no more than 25% of the planned fall. Reach the goal, about the 95th centile, over 24–48 h.
Cuff bladder: width at least 40% of arm circumference.`,
m: `Arterial line for infusions. Repeat manual BP in the arm and a leg to exclude coarctation.
Pupils, vision, headache and conscious level hourly.
Creatinine, potassium, urine blood and protein, echo, fundi, pregnancy test in adolescents.`,
w: `Chronic hypertension shifts autoregulation upward. A "normal" BP can then underperfuse the brain, retina and kidneys.
Kidney disease is the commonest cause in children: volume overload plus renin.
Pain, raised ICP, drugs and withdrawal raise BP too. Treat the cause first.`,
a: `Avoid short-acting nifedipine capsules: the fall is unpredictable.
Suspected phaeochromocytoma: alpha-blockade before any beta-blocker.
Overlap with oral drugs while weaning the infusion; plan 24-hour BP monitoring.` },
"severe-tbi": { n: `Severe: GCS 8 or less. ICP goal below 20 mmHg. CPP at least 40, usually 40–50 mmHg, rising with age.
PaCO₂ 35–40 mmHg; 30–35 only as a short bridge in herniation.
Keep sodium below 160 mmol/L with repeated hypertonic saline.`,
m: `Pupils and ICP hourly; arterial BP zeroed at the ear when CPP is calculated.
Avoid SpO₂ below 90% or systolic BP below 70 + 2 × age, even once.
Temperature below 38 °C, glucose 4–10 mmol/L, hemoglobin above 70 g/L, sodium every 4–6 h on osmotherapy.
EEG if GCS is lower than the scan explains: silent seizures are common in infants.`,
w: `The skull is a closed box. Once CSF and venous blood have been squeezed out, a few mL more swelling causes a steep rise in pressure.
Secondary injury from hypoxia, low BP, fever and seizures is the part we can prevent.
Hyperventilation lowers ICP by starving the brain of blood, so it is a bridge to surgery only.`,
a: `Tiers: position, sedation, CSF drainage, osmotherapy; then barbiturate, decompressive craniectomy, mild cooling.
Seizure prevention for 7 days. Start feeding within 72 h.
Steroids are harmful in TBI. Ask whether the history explains the injury.` },
"status-epilepticus": { n: `Treat at 5 min. Second-line by 20 min. Refractory by 40 min: failure of one benzodiazepine course and one second-line drug.
Benzodiazepine: two full doses in total, counting those given before arrival.
Second-line drugs stop about half of episodes, with no clear winner.`,
m: `Glucose at once; sodium, calcium, magnesium, drug levels.
Continuous EEG if the child is not waking 30–60 min after movements stop, or is paralyzed.
Watch breathing after the second benzodiazepine, and BP during phenytoin, barbiturate and propofol.`,
w: `As a seizure goes on, GABA receptors move inside the cell and NMDA receptors move to the surface. Benzodiazepines lose power by the minute, which is why late or small doses fail.
After 30 min BP and glucose fall while demand stays high: the brain starts to injure itself.
Under-dosing is the commonest treatment error.`,
a: `Anesthetic phase: midazolam infusion titrated to EEG for 24–48 h, then slow wean over 12–24 h; add ketamine, barbiturate or ketogenic diet if it breaks through.
Look for the cause: missed doses, fever, CNS infection, autoimmune, metabolic, toxic, structural.
Under 2 years or drug-resistant: pyridoxine trial. Give a home rescue plan.` },
"encephalopathy-coma": { n: `GCS 8 or less, falling by 2 or more, or no gag: protect the airway.
Cushing response (hypertension, bradycardia, irregular breathing) means herniation now.
Ammonia above 100 µmol/L outside the newborn period is abnormal and urgent.`,
m: `Hourly GCS with the motor score written separately, pupils and breathing pattern.
Sodium, glucose, gas, temperature and BP; EEG when unexplained.
Delay lumbar puncture if GCS is below 9–12 or falling, or there are focal signs, shock or coagulopathy. Treat first.`,
w: `Coma needs failure of both hemispheres or of the brainstem arousal system.
Equal reactive pupils with coma suggest a metabolic or toxic cause; a fixed dilated pupil suggests compression.
A normal CT does not exclude raised ICP, encephalitis, stroke or status.`,
a: `Always cover the treatable: hypoglycemia, sepsis, HSV, seizures, opioid, raised ICP, metabolic crisis.
Take the critical sample before correcting glucose if it does not delay care.
Next tests: MRI, CSF with HSV PCR and autoimmune panel, toxicology, ammonia, lactate, amino and organic acids.` },
"meningitis": { n: `Bacterial CSF: neutrophils, protein above 1 g/L, glucose below 0.4 of blood glucose. Partly treated CSF can mislead; send PCR.
Duration guide: meningococcus 7, Hib 10, pneumococcus 10–14, GBS 14 or more, Gram-negative 21 days.
HSV encephalitis: acyclovir 14–21 days.`,
m: `GCS and pupils hourly for 24 h; head circumference in infants.
Sodium every 6–12 h: SIADH, salt loss and DI all occur. Restrict fluid only for proven SIADH, never in shock.
Creatinine and hydration on acyclovir with vancomycin.`,
w: `Bacterial killing releases cell-wall products that drive inflammation, edema and vasculitis. Dexamethasone aims at that burst, so it helps only with or before the first antibiotic.
Infarcts follow inflamed arteries, which explains seizures and focal signs after day 2–3.
HSV destroys temporal lobes. Every hour of delay in acyclovir costs function.`,
a: `Image and repeat LP if there is no response at 48 h, a resistant pneumococcus or a neonatal Gram-negative infection.
Hearing test before discharge or within 4 weeks: cochlear ossification can be fast.
Contact prophylaxis and notification for meningococcus and Hib.` },
"peds-stroke": { n: `Pediatric NIHSS on arrival and hourly. Imaging goal within 1 h.
Thrombectomy may be possible up to 6–24 h in large-vessel occlusion, in a specialized center.
Treat BP in ischemic stroke only if well above the 95th centile or for thrombolysis.`,
m: `Neuro checks every 15 min for 2 h, then hourly for 24 h.
SpO₂ above 94%, temperature below 37.5 °C, glucose 4–10 mmol/L, head flat unless ICP is raised.
Infarct over half of the middle cerebral territory: swelling peaks at day 2–4. Discuss craniectomy in the first 24 h, or repeat imaging over 72 h.`,
w: `About half of childhood strokes are ischemic, half hemorrhagic. Main causes: arteriopathy, heart disease, sickle cell disease, dissection, infection and clotting disorders.
The penumbra is kept alive by collateral flow, so avoid hypotension and hyperventilation.
Mimics are common: migraine, post-ictal weakness, functional, demyelination. MRI with diffusion sorts them.`,
a: `Sickle cell stroke: transfuse first, not thrombolysis. Hemoglobin below 100 g/L: simple transfusion at once, then exchange.
Search: vessel imaging head and neck, echo with bubble study, thrombophilia, infection including varicella.
Prevention continues for at least 2 years in most arteriopathies. Start rehabilitation in the first 48 h.` },
"gbs-weakness": { n: `20/30/40 rule: consider intubation when vital capacity is below 20 mL/kg, maximal inspiratory pressure weaker than −30, expiratory below 40 cmH₂O, or a fall above 30%.
CSF protein is high with few cells, but often normal in week 1.
Lowest point by 2–4 weeks; about 1 in 5 children need ventilation.`,
m: `Vital capacity or counting in one breath, cough, neck flexion and swallow every 4 h. SpO₂ and gas change late.
Continuous ECG and BP for autonomic swings. Use short-acting drugs and small doses.
Bladder, bowel, pain, skin, eyes and clot prevention.`,
w: `Antibodies after an infection (Campylobacter, viruses) strip myelin or attack the axon.
Weakness climbs, but breathing can fail while the arms still move. Neck weakness predicts it.
Suxamethonium can release lethal potassium after a few days of denervation. Use rocuronium.`,
a: `IVIG or plasma exchange, not both in sequence; steroids do not help.
A sensory level, early bladder loss or brisk reflexes: MRI spine now, think of cord compression or myelitis.
Most children walk again by 6 months. Relapse beyond 8 weeks suggests CIDP.` },
"brain-death-pathway": { n: `Prerequisites: known irreversible cause, temperature above 35–36 °C, normal BP for age, no sedative, relaxant or severe metabolic disturbance.
Apnea test: start PaCO₂ 35–45 mmHg; positive if 60 mmHg or more and at least 20 mmHg above baseline, with no breath.
Follow the Saudi SCOT protocol for intervals and examiners by age.`,
m: `During the apnea test: SpO₂ above 85%, BP above the low limit. Stop and use an ancillary test if either fails.
Allow 24 h or more after arrest or severe injury before the first examination.
Record exact times, gases, temperature and names.`,
w: `Rising ICP above arterial pressure stops brain flow. The brainstem fails from top to bottom, giving a surge and then vasodilation and DI.
Spinal reflexes can persist and do not contradict the diagnosis. Explain this to the family beforehand.
Confounders to exclude: cooling, barbiturate, high cervical injury, Guillain–Barré, locked-in state.`,
a: `Speak of "death", not "brain death with life support". Keep the same words across the team.
Refer to the organ donation center early, separately from the clinical team's discussion.
Donor care: MAP by age, urine 0.5–3 mL/kg/h, sodium 130–150 mmol/L, lung-protective ventilation.` },
"sedation-delirium": { n: `COMFORT-B 11–17 is usually light sedation; above 17 under-sedated. State Behavioral Scale goal: 0 to −1.
Withdrawal risk rises after 5 days of opioid or benzodiazepine, or total midazolam above about 60 mg/kg.
WAT-1 of 3 or more suggests withdrawal; CAPD of 9 or more suggests delirium.`,
m: `Pain score first, then sedation, withdrawal and delirium scores every 4–12 h with a stated target each day.
Propofol: below 4 mg/kg/h and under 48 h. Check triglyceride, CK and lactate.
With relaxants: deep sedation before, train-of-four 1–2 twitches, eye care, daily pause.`,
w: `Benzodiazepines are the strongest modifiable risk for delirium. Dexmedetomidine and good analgesia let you use less.
Receptors adapt within days. Stopping suddenly leaves sympathetic drive unopposed.
Quiet, withdrawn delirium is more common than agitation and is usually missed.`,
a: `Under 5 days: wean quickly. Longer: reduce 10–20% of the original dose each day, changing to enteral methadone or lorazepam.
Never wean opioid and benzodiazepine at the same time.
Delirium bundle: parents, daylight, night sleep, glasses and hearing aids, early mobility, fewer restraints and tubes. Drugs come last.` },
"vp-shunt-emergencies": { n: `Failure is most common in the first year: about 30–40%. Infection is mostly within 6 months.
Shunt tap: opening pressure above 20–25 cmH₂O suggests distal block; no flow suggests proximal block.
Infected CSF can have few cells. Culture for 10–14 days for Cutibacterium.`,
m: `Listen to the parents: "this is how it was last time" has high predictive value.
Hourly GCS, pupils, heart rate and BP. Sunset gaze and new squint are pressure signs.
Compare new imaging with old scans. Ventricles can stay small in a stiff brain.`,
w: `CSF is made at about 20 mL/h in older children. With a blocked shunt pressure climbs in hours.
Proximal block by choroid is most common; distal causes are pseudocyst, disconnection and growth.
Bradycardia here is a brainstem sign, not a cardiac one.`,
a: `Peri-arrest with a known shunt: neurosurgeon taps or drains at the bedside before CT.
Infection: remove the shunt, external drain, IV antibiotics, new shunt when CSF is sterile.
External drain: level at the ear, hourly volume, no sudden position change while open.` },
"pres": { n: `Seizure in about three-quarters, plus headache, confusion and visual loss.
Lower BP by no more than 25% in the first hours.
MRI: vasogenic edema in the parieto-occipital white matter; it can also be frontal, brainstem or cerebellar.`,
m: `BP every 5–15 min while titrating. Neuro checks hourly.
EEG if awakening is slow. Magnesium and renal function.
Drug levels of tacrolimus or ciclosporin; toxicity can occur at "normal" levels.`,
w: `A fast rise in BP or a toxic endothelium overwhelms autoregulation. The posterior circulation has less sympathetic protection, so it leaks first.
Restricted diffusion or bleeding means it is no longer fully reversible.
Kidney disease, transplant, chemotherapy, sickle cell disease and lupus are the usual settings.`,
a: `Stop or change the offending drug with the primary team.
Most recover in 1–2 weeks. Repeat MRI if recovery is incomplete.
Antiseizure treatment is usually short; stop when the trigger and imaging have cleared.` },
"status-dystonicus": { n: `Dystonia Severity Action Plan:
>> Grade | Child
> 1 | Sits comfortably, sleeps ;; No change
> 2 | Irritable, cannot sit, settles only lying ;; Review within days
> 3 | Cannot lie, sleep broken ;; Urgent review, check CK
> 4 | As 3, with fever, dehydration or CK above 1000 IU/L ;; HDU or PICU
> 5 | Organ failure: breathing, kidney or circulation ;; PICU
Grades 4 and 5 are status dystonicus. Dark urine marks danger.
Triggers are found in most: infection, pain, drug change, device failure.`,
m: `CK, potassium, creatinine and urine color every 6–12 h.
Temperature, airway, swallow, sleep. Record hours of sleep: sleep stops dystonia.
Check baclofen pump volume and alarms, and brain stimulator battery.`,
w: `Uncontrolled co-contraction makes heat, breaks muscle and exhausts the child. Then pain feeds the dystonia.
Common causes: dystonic cerebral palsy, genetic and metabolic disease (Wilson, PKAN).
Metoclopramide and antipsychotics can start it. An acute drug reaction responds to an anticholinergic within minutes.`,
a: `Steps:
- Treat the trigger.
- Clonidine and sleep.
- IV dexmedetomidine or midazolam.
- Then anesthesia with ventilation.
Refractory: urgent deep brain stimulation or intrathecal baclofen.
Never stop baclofen suddenly. Leave with a written crisis plan.` },
"botulism": { n: `Infant botulism: usually 6 weeks–6 months. Constipation, then weak cry, poor suck, ptosis, sluggish pupils, floppy.
Descending symmetrical weakness with normal alertness and no fever.
Average stay without immune globulin is about 5–6 weeks, roughly halved with it.`,
m: `Gag, cough, head control and gas; hypotonic infants tire without distress.
Pupils: repeated light for 2–3 min brings out fatigue.
Watch bladder, bowel, feeding and pressure areas.`,
w: `Spores in honey, soil or dust grow in the infant gut and release toxin that blocks acetylcholine release for good.
Recovery waits for new nerve terminals, so it takes weeks.
Aminoglycosides, magnesium and clindamycin add to the block. Antibiotics are avoided in the infant form unless there is another infection.`,
a: `Do not wait for the stool test to give immune globulin.
Older children with food or wound disease need the equine heptavalent antitoxin, and debridement for wounds.
Extubate when gag, cough and head lift have clearly returned. Prognosis is excellent. No honey before 1 year.` }
});
