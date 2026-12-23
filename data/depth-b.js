"use strict";
Object.assign(DEPTH, {
"aki-crrt": { n: `KDIGO stage 1: creatinine 1.5–1.9 × baseline, or a rise of 26 µmol/L (0.3 mg/dL) in 48 h, or urine below 0.5 mL/kg/h for 6–12 h. Stage 2: 2–2.9 ×, or below 0.5 for 12 h or more. Stage 3: 3 × or more, or below 0.3 for 24 h, or anuria 12 h.
Fluid overload % = (fluid in − fluid out, in L) ÷ admission weight (kg) × 100. Act at 10%; above 20% at CRRT start goes with higher mortality.
Usual CRRT effluent dose: 20–30 mL/kg/h, or about 2000 mL/1.73 m²/h.`,
m: `Creatinine lags 24–48 h behind injury; urine output and fluid balance change first.
Potassium, bicarbonate, calcium and phosphate every 6–12 h; weigh daily.
On citrate CRRT: circuit ionised calcium 0.25–0.4 and patient 1.1–1.3 mmol/L. A total-to-ionised calcium ratio above 2.5 suggests citrate accumulation.
On CRRT expect low phosphate, potassium, magnesium and temperature. Re-dose antibiotics for the effluent rate.`,
w: `Pre-renal, intrinsic and obstructive causes need different treatment, so bladder scan and renal ultrasound come early.
In sepsis the injury is mainly microcirculatory and tubular, and renal blood flow may be normal or high. More fluid does not fix it.
A swollen kidney in a tight capsule with high venous pressure filters less. Decongestion can improve urine output.`,
a: `Choose the mode by the child: CRRT for unstable or brain-injured, haemodialysis for fast toxin or potassium removal, peritoneal dialysis for infants and after cardiac surgery.
Small circuits still take a large share of an infant's blood volume: prime with blood if it is above 10–15%.
Avoid nephrotoxin combinations. Follow BP, urine protein and creatinine at 3 months.` },
"severe-dehydration": { n: `Deficit (mL) = % dehydration × weight (kg) × 10. Mild 3–5%, moderate 6–9%, severe 10% or more.
Most useful signs: long capillary refill, reduced skin turgor, abnormal breathing.
Maintenance: 4 mL/kg/h for the first 10 kg, 2 for the next 10, 1 for each kg above 20.`,
m: `Weigh now and every 12–24 h. Pulse, refill and alertness every 15 min until shock has gone.
Sodium every 4–6 h if below 130 or above 150 mmol/L.
Glucose at the bedside: fasting toddlers become hypoglycaemic. Urine above 1 mL/kg/h shows success.`,
w: `Sodium decides where the water came from. In low-sodium dehydration shock comes early; in high-sodium dehydration the child looks better than they are and the skin feels doughy.
Diarrhoea loses bicarbonate and potassium. Potassium may look normal in acidosis and fall during treatment.
Brain cells adapt to high sodium by keeping solutes, so quick correction draws water in and causes seizures.`,
a: `High sodium: correct over 48 h or more, falling by no more than 0.5 mmol/L/h.
Oral or NG rehydration (50–100 mL/kg over 4 h) is as good as IV once shock has resolved.
Return to a normal diet early. Think beyond gastroenteritis: DKA, adrenal crisis, intussusception, sepsis.` },
"hyperkalemia": { n: `Severe: potassium 6.5 mmol/L or more, or any ECG change. ECG order: tall T, flat P, long PR, wide QRS, sine wave.
Onset: calcium 1–3 min (lasts 30–60 min), insulin with dextrose 15–30 min (4–6 h), salbutamol 30 min (2–4 h).
Low potassium: severe below 2.5 mmol/L. Low calcium: ionised below 1.0 mmol/L. Low magnesium below 0.5 mmol/L.`,
m: `Continuous ECG; repeat potassium at 1, 2, 4 and 6 h because shifted potassium returns.
Glucose every 30–60 min for 6 h after insulin.
A normal ECG does not exclude danger. Repeat the sample if haemolysed, but do not wait for it if the ECG is abnormal.`,
w: `High potassium outside the cell reduces the resting potential, inactivates sodium channels and slows conduction.
Calcium protects the membrane without lowering potassium. Insulin and salbutamol shift it. Only urine, resin or dialysis removes it.
Low magnesium makes low potassium and low calcium resistant to replacement: correct it first.`,
a: `Find the source: renal failure, cell breakdown, adrenal failure, drugs, transfusion, suxamethonium.
Dialysis for anuria, continuing cell lysis or resistance to treatment.
Stop all potassium in fluids, feeds and drugs, and review ACE inhibitors, spironolactone and trimethoprim.` },
"hyponatremia-siadh": { n: `Severe: sodium below 125 mmol/L or any seizure, coma or apnoea.
Chronic correction limit: 8 mmol/L in 24 h (6 in high-risk children).
3% saline 1 mL/kg raises sodium by about 1 mmol/L.
SIADH: low serum osmolality, urine osmolality above 100 mOsm/kg, urine sodium above 30–40 mmol/L, normal volume.
DI: urine above 4 mL/kg/h, urine osmolality below 300 with serum above 300 mOsm/kg and rising sodium.`,
m: `Sodium 30 min after each 3% bolus, then every 2 h until stable, then every 4–6 h.
Hourly urine in DI and in anyone after pituitary surgery. Paired serum and urine osmolality and sodium before treatment.
Suddenly dilute, high urine during correction warns of overshoot.`,
w: `Sodium concentration reflects water, not salt. Most hospital hyponatraemia is retained water from high ADH plus hypotonic fluid.
Water enters brain cells. Children have less room in the skull, so they seize at higher sodium values than adults.
After 48 h the brain has shed solute. Raising sodium fast then shrinks myelin-forming cells: osmotic demyelination.
Cerebral salt wasting has the same laboratory picture with a dry child: it needs salt and volume, not restriction.`,
a: `SIADH: restrict to about half to two-thirds of maintenance and treat the cause.
DI: replace urine losses, run vasopressin and avoid giving free water fast. Later use desmopressin.
Post-pituitary surgery: DI, then SIADH at day 4–8, then sometimes permanent DI. Keep checking.
Overshoot: stop, give free water with or without desmopressin with expert help.` },
"rhabdomyolysis": { n: `CK above 5 × the upper limit, usually above 1000 IU/L; kidney risk rises above 5000 IU/L.
Dipstick positive for blood with no red cells on microscopy suggests myoglobin.
CK peaks at 24–72 h, then falls by about 40–50% a day.`,
m: `Potassium, calcium, phosphate, creatinine and CK every 6–12 h.
Urine goal 2–3 mL/kg/h while CK is high; watch for overload.
Limb pain, swelling, pain on passive stretch: measure compartment pressure.`,
w: `Muscle cells burst, releasing potassium, phosphate and myoglobin. Myoglobin blocks and poisons tubules, worst in acid, concentrated urine.
Calcium moves into injured muscle early and returns in recovery, causing late high calcium. That is why low calcium without symptoms is left alone.
Volume early is the treatment that matters. Bicarbonate and mannitol have weak evidence.`,
a: `If CK does not fall, think of continuing injury: compartment syndrome, drug, seizure, dystonia.
Recurrent, exercise-induced or infection-triggered episodes, or CK that stays high: metabolic or muscle disease work-up (acylcarnitines, genetics).
Avoid suxamethonium and volatile agents until a myopathy has been excluded.` },
"dka": { n: `Diagnosis: glucose above 11 mmol/L, pH below 7.3 or bicarbonate below 18 mmol/L, and ketones 3 mmol/L or more.
Mild pH 7.2–7.3, moderate 7.1–7.2, severe below 7.1. Assume a deficit of 5%, 7% and 10%.
Corrected sodium = Na + 2 × (glucose − 5.6) ÷ 5.6 (mmol/L). It should rise as glucose falls.
Resolved: pH above 7.3, bicarbonate above 18, ketones below 1 mmol/L, anion gap normal.`,
m: `Hourly: glucose, GCS, pupils, pulse, BP, fluid balance. Every 2–4 h: gas, sodium, potassium, ketones.
Goal rates: glucose falls 2–5 mmol/L/h; ketones by about 0.5 mmol/L/h.
Add dextrose at glucose 14–17 mmol/L and keep insulin running until ketones clear.
ECG while potassium is abnormal.`,
w: `Without insulin, fat becomes ketones. Acidosis comes from ketones, not from glucose, so insulin continues after the glucose is normal.
Total potassium is always depleted even when the first value is high. Insulin and falling acidosis push it into cells.
A normal anion gap with persistent acidosis is usually chloride from saline. It is harmless and does not need more insulin.
Cerebral injury reflects low brain perfusion and inflammation as well as fluid shift. Young, new-onset, very acidotic children are at most risk.`,
a: `Not improving in 4–6 h: check the line, the insulin mix, the dose, sepsis and the fluid calculation.
Change to subcutaneous insulin at a mealtime. Give rapid insulin 15–30 min, or basal insulin 1–2 h, before stopping the infusion.
Bicarbonate only for life-threatening hyperkalaemia or arrest-level acidosis.
Teach sick-day rules, screen for coeliac and thyroid disease, and ask why it happened.` },
"hypoglycemia": { n: `Treat at glucose below 2.6 mmol/L (47 mg/dL) in any child, and below 3.9 mmol/L (70 mg/dL) in diabetes.
Glucose infusion rate (mg/kg/min) = % dextrose × mL/kg/h ÷ 6. Usual need: infant 5–8, child 3–5.
A need above 10 mg/kg/min suggests high insulin.
Ketones low + fatty acids low = insulin; ketones low + fatty acids high = fat oxidation defect.`,
m: `Repeat glucose 10–15 min after treatment, then every 30–60 min until three stable values.
Use a laboratory sample to confirm; meters are inaccurate at low values.
Peripheral dextrose up to 12.5%; stronger needs a central line.`,
w: `A child's brain uses most of the liver's glucose output. Small stores mean an infant can run out in 4–6 h of fasting, a toddler in 12–18 h.
Large repeated boluses stimulate insulin and cause rebound. Follow each bolus with a steady infusion.
The critical sample, taken before treatment, often gives the only chance of a diagnosis: glucose, insulin, C-peptide, ketones, fatty acids, cortisol, growth hormone, lactate, ammonia, acylcarnitines, and first urine.`,
a: `Glucagon works only if the liver has glycogen: useful in insulin excess, not in starvation or liver failure.
Sulfonylurea poisoning: octreotide as well as dextrose, and 24 h of observation.
Hepatomegaly suggests glycogen storage disease; small penis or midline defect suggests pituitary; dark skin suggests adrenal failure.
Do not discharge until a fast suitable for age has been tolerated or a clear plan exists.` },
"adrenal-crisis": { n: `Sodium low, potassium high, glucose low, with shock that does not respond to fluid or vasoactives.
Hydrocortisone by age if weight is unknown: 25 mg infant, 50 mg child, 100 mg adolescent.
Stress cover: 2–3 × daily dose for fever above 38 °C, 3–4 × above 39 °C; IM if vomiting.`,
m: `BP and glucose every 15–30 min in the first 2 h. Sodium and potassium every 4 h.
Limit the sodium rise to 8–10 mmol/L in 24 h: cortisol releases a water diuresis.
Potassium usually falls with saline and hydrocortisone alone.`,
w: `Cortisol keeps vessels responsive to catecholamines and supports glucose; aldosterone holds salt.
Primary failure loses both. Pituitary failure spares aldosterone, so potassium is normal.
Weeks of steroid treatment, including high-dose inhaled steroid, suppress the axis. This is now the commonest cause.`,
a: `Draw cortisol, ACTH, renin and 17-OHP before the first dose if it takes no extra time. Never delay treatment.
Male infant with salt loss at 1–3 weeks: congenital adrenal hyperplasia. Atypical genitalia in a girl suggests the same.
Add fludrocortisone in primary disease when hydrocortisone is below about 50 mg/m²/day.
Family: sick-day rules, emergency IM kit and a medical alert card.` },
"hyperammonemia": { n: `Neonate above 150–200 µmol/L or child above 100 µmol/L: act. Above 500 µmol/L, or rising: dialysis now.
Coma longer than 2–3 days or a peak above 1000 µmol/L predicts poor outcome.
Respiratory alkalosis + high ammonia suggests a urea cycle defect; ketoacidosis + high ammonia suggests an organic acidaemia.`,
m: `Ammonia every 1–3 h until below 200, on ice and free-flowing.
Glucose, sodium, potassium, gas and osmolality. Scavengers bring a sodium load and lower potassium.
Pupils and EEG: raised ICP and silent seizures are common.`,
w: `Astrocytes turn ammonia into glutamine, which holds water: the brain swells.
Any fast or infection breaks down protein and feeds the pathway. High glucose with insulin and lipid reverses it.
Scavengers bind glycine and glutamine to open another exit for nitrogen. Arginine refills the cycle.`,
a: `Stop protein, but only for 24–48 h; then restart essential amino acids or breakdown resumes.
Send before treatment: plasma amino acids, acylcarnitines, urine organic and orotic acids.
Avoid valproate and steroids. Prefer haemodialysis or high-dose CRRT; peritoneal dialysis is slow.
Plan with a metabolic centre and give the family an emergency letter.` },
"dka-cerebral-edema": { n: `Clinically apparent in 0.5–1% of DKA. Usually 4–12 h after starting treatment, but may be present at arrival.
Diagnostic: abnormal pain response, posturing, cranial nerve palsy or abnormal breathing.
Major: changing consciousness, heart rate fall above 20/min, incontinence. Minor: vomiting, headache, lethargy, diastolic BP above 90, age below 5.
One diagnostic, or two major, or one major with two minor: treat.`,
m: `GCS and pupils every 15 min after treatment. Head up 30°, midline.
Sodium should rise as glucose falls. A flat or falling sodium is a warning.
Repeat osmotherapy after 30 min if there is no response.`,
w: `Dehydration, low PaCO₂ and acidosis reduce brain perfusion; reperfusion then causes vasogenic oedema.
Risk: high urea, low PaCO₂, severe acidosis, new diabetes, young age, bicarbonate use.
The PECARN FLUID trial found no difference between fast and slow fluids of 0.45% or 0.9% saline in neurological outcome.`,
a: `Treat first, then scan. CT may be normal early and is mainly to exclude thrombosis, stroke or bleeding.
Avoid intubation unless forced. If intubated, do not let PaCO₂ rise abruptly above the level the child was keeping.
Mortality is about 20–25% and many survivors have deficits: arrange neuropsychology follow-up.` },
"euglycemic-dka-hhs": { n: `HHS: glucose above 33 mmol/L, pH above 7.25, bicarbonate above 15, few ketones, effective osmolality above 320 mOsm/kg.
Effective osmolality = 2 × Na + glucose (mmol/L).
Euglycaemic DKA: ketones 3 mmol/L or more and acidosis with glucose below 11 mmol/L.`,
m: `HHS: glucose fall of 4–5 mmol/L/h with fluids alone; sodium falling about 0.5 mmol/L/h.
CK, creatinine, potassium, phosphate and magnesium every 2–4 h.
Watch for clots, rhabdomyolysis, fever with muscle rigidity and arrhythmia.`,
w: `In HHS a little insulin stops ketosis but not glucose production. Long osmotic diuresis removes 12–15% of body weight.
High osmolality keeps the circulation looking better than it is. Glucose falls with rehydration, and early insulin can collapse the volume.
Euglycaemic DKA follows SGLT2 inhibitors, fasting, pregnancy or partial insulin. Give dextrose early so enough insulin can run.`,
a: `HHS fluid: at least 20 mL/kg isotonic at first, replace the deficit over 24–48 h and add urine losses.
Start low-dose insulin only when glucose falls below about 3 mmol/L/h on fluids.
Consider thromboprophylaxis with a central line. Stop the SGLT2 inhibitor; ketosis can last days.` },
"thyroid-storm": { n: `Burch–Wartofsky score 45 or more suggests storm; 25–44 impending. It is an adult tool, so the diagnosis is clinical.
Fever above 38.5 °C, tachycardia out of proportion, agitation or coma, vomiting, diarrhoea, heart failure.
The thyroid hormone level does not separate storm from simple thyrotoxicosis.`,
m: `Heart rate, rhythm, BP and echo before and during beta-blockade: rate may be holding up the output.
Glucose, calcium, liver tests, white count (thionamides cause agranulocytosis).
Cooling and paracetamol. No aspirin: it releases hormone from its protein.`,
w: `Treatment blocks each step: synthesis (thionamide), release (iodine at least 1 h later), conversion (propranolol, steroid, PTU), effect (beta-blocker).
Iodine given first supplies raw material and can worsen the storm.
PTU can cause liver failure in children. It is reserved for storm or when methimazole cannot be used.`,
a: `Look for the trigger: infection, surgery, stopped medicine, trauma, DKA.
Refractory at 24–48 h: plasma exchange, cholestyramine, then surgery.
Improvement is expected in 24–72 h. Plan definitive care with endocrinology.` },
"refeeding-syndrome": { n: `Fall in phosphate, potassium or magnesium of 10–20% mild, 20–30% moderate, above 30% or with organ dysfunction severe, within 5 days of feeding.
High risk: BMI z-score below −3, little intake for 5–7 days or more, rapid weight loss, low baseline electrolytes.
Severe low phosphate: below 0.3–0.5 mmol/L.`,
m: `Phosphate, potassium, magnesium and glucose every 12 h for 3 days, then daily to day 7–10.
ECG monitor in severe malnutrition. Daily weight and fluid balance.
Heart rate may rise from a starvation bradycardia: this is an early sign of heart failure.`,
w: `Carbohydrate triggers insulin, which drives phosphate, potassium and magnesium into cells that are already depleted.
Low phosphate means low ATP and 2,3-DPG: weak diaphragm, weak heart, poor oxygen release.
Glucose use consumes thiamine. Without it, lactate rises and Wernicke disease or wet beriberi can follow.`,
a: `Give thiamine before the first dextrose or feed.
Start at about 25–50% of goal energy and increase by 10–20% a day if electrolytes are stable. Dextrose in IV fluid counts.
If phosphate falls, correct it and hold or halve energy; do not stop feeding completely for long.` },
"febrile-infant": { n: `Fever: 38.0 °C or more, or below 36 °C. Bacterial infection in about 10% of febrile infants under 60 days, mostly urinary.
Raised markers: procalcitonin above 0.5 ng/mL, CRP above 20 mg/L, neutrophils above 4000/µL, temperature above 38.5 °C.
CSF white cells: above about 15–20/µL under 28 days or above 9–10/µL at 29–60 days is abnormal.`,
m: `Observe feeding, tone, perfusion and apnoea every hour in the first 6 h.
Glucose, gas and lactate in any infant who looks unwell. Send urine by catheter, never by bag for culture.
Cultures: most true pathogens grow by 24 h; review at 24–36 h.`,
w: `New infants have low complement, few antibody types and a small marrow reserve. They localise poorly, so sepsis looks like "not right".
Organisms: E. coli, group B streptococcus, less often Listeria, enterococcus.
HSV can present without skin lesions. Consider it with seizures, high ALT, CSF cells, low platelets or shock under 28 days.`,
a: `0–21 days: full septic screen, lumbar puncture, IV antibiotics and admission even if well.
22–28 and 29–60 days: use markers to decide, with shared decisions if normal.
Avoid ceftriaxone in the first month with jaundice or IV calcium. Shock with a big liver or weak femoral pulses: start prostaglandin while testing.` },
"toxic-shock": { n: `Staphylococcal: fever 38.9 °C or more, diffuse red rash, hypotension, three or more organs, later peeling at 1–2 weeks.
Streptococcal: positive culture, hypotension and two or more organs; soft tissue pain is typical.
Mortality is higher in streptococcal disease; children do better than adults.`,
m: `Look everywhere for the source: tampon, nasal pack, small burn, wound, surgical site, sinus, chickenpox lesion.
CK, clotting, creatinine, calcium and albumin every 6–12 h.
Mark the edge of any redness; pain beyond the redness means necrotising infection.`,
w: `Superantigens link T cells and antigen-presenting cells directly, activating up to a fifth of T cells at once.
Massive cytokine release gives leaky, dilated vessels. Large volumes and norepinephrine are often needed.
Clindamycin or linezolid stops toxin production at the ribosome and works even when bacteria are not dividing.`,
a: `Remove the source within hours. Surgery for necrotising infection should not wait for imaging.
IVIG has its best support in streptococcal disease.
Keep clindamycin until stable and cultures known. Recurrence is possible in menstrual cases: advise on tampon use.` },
"misc-pathway": { n: `2–6 weeks after SARS-CoV-2. Fever, CRP usually 30 mg/L or more, and two of: heart, shock, skin and mucosa, gut, blood.
Typical blood picture: lymphocytes low, platelets low at first, ferritin, D-dimer, BNP and troponin raised.
Compared with Kawasaki disease: older, more gut symptoms, more shock and ventricular dysfunction.`,
m: `Echo at diagnosis, 7–14 days and 4–6 weeks; daily troponin, BNP and CRP until falling.
ECG for block. Watch fluid load during IVIG if ejection fraction is low.
Temperature should settle within 24–36 h of treatment.`,
w: `A delayed immune reaction rather than active infection, so PCR is often negative and serology positive.
Shock is mixed: vasodilated and cardiogenic. Echo decides between norepinephrine and epinephrine or milrinone.
Belly pain with fever may look like appendicitis; imaging shows ileitis, nodes and fluid.`,
a: `Not better in 24–36 h: higher-dose steroid, anakinra or infliximab with rheumatology.
Thromboprophylaxis if ejection fraction is below 35% or an aneurysm is large.
Taper steroid over 2–3 weeks. No competitive sport for 3–6 months if the heart was involved.` },
"dengue-malaria": { n: `Dengue critical phase: day 3–7, as fever falls, lasting 24–48 h. Haematocrit rise of 20% or more shows plasma leak.
Pulse pressure 20 mmHg or less means shock.
Severe malaria: coma, seizures, acidosis, glucose below 2.2 mmol/L, haemoglobin below 50 g/L, or parasites above 10% (WHO).`,
m: `Dengue: haematocrit, pulse pressure and urine every 2–4 h in the critical phase; platelets daily.
Malaria: parasite count every 12 h, glucose every 1–2 h, haemoglobin and gas.
Haemolysis can appear 1–4 weeks after artesunate: check haemoglobin weekly for a month.`,
w: `Dengue leak is short and reabsorbs quickly. Overfilling late causes pulmonary oedema; stop IV fluid when it ends.
Bleeding comes from low platelets, vasculopathy and long shock. Platelets are given for bleeding, not for a number.
In falciparum malaria sticky red cells block small vessels. Bolus fluid raised mortality in the FEAST trial, so be cautious.`,
a: `Dengue: no ibuprofen, aspirin, or IM injection. Falling haematocrit with shock means bleeding: give blood.
Malaria: artesunate at least 24 h, then a full oral combination course. Add ceftriaxone as bacteraemia is common.
Take a travel history in every febrile child and notify public health.` },
"meningococcal": { n: `Non-blanching rash with fever in an ill child: treat within minutes. Up to 1 in 5 start with a blanching rash or none.
Poor signs: shock without meningitis, low or normal CRP and white count, low platelets, base deficit above 10, rapid purpura.
Mortality about 10%, higher in purpura fulminans.`,
m: `Mark the purpura and time it. Limb perfusion and compartment signs hourly.
Glucose, potassium, calcium, clotting and fibrinogen every 4–6 h.
Echo: myocardial depression is common.`,
w: `Endotoxin damages endothelium: leak, clotting in skin vessels, and low protein C.
The brain may be spared. Meningitis alone and shock alone need different fluid thinking.
Adrenal haemorrhage makes shock resistant: give hydrocortisone.`,
a: `Delay lumbar puncture in shock, spreading purpura or low platelets; send blood PCR.
Involve plastic and vascular teams early; amputation is decided late, once tissue has declared itself.
Prophylaxis for close contacts within 24 h. Test complement if recurrent or unusual, and review hearing.` },
"invasive-fungal": { n: `Risk: neutrophils below 500/µL for over 10 days, high-dose steroid, transplant, central line, broad antibiotics, parenteral nutrition, abdominal surgery.
Each day without treatment in candidaemia raises mortality.
Beta-D-glucan and galactomannan support the diagnosis but do not exclude it.`,
m: `Blood cultures daily until clear. Eye examination and echo in candidaemia.
Chest and sinus CT for fever above 96 h in neutropenia.
Levels: voriconazole trough 1–5.5 mg/L. Amphotericin: potassium, magnesium and creatinine daily.`,
w: `Candida enters from the gut or a line and sticks to plastic. The line must come out.
Aspergillus and Mucor are inhaled and invade vessels, causing infarction, bleeding and black tissue.
Voriconazole does not cover Mucor: use amphotericin and surgery. Echinocandins reach urine, eye and brain poorly.`,
a: `Candidaemia: 14 days from the first negative culture and with no deep focus.
Change to fluconazole when stable and sensitive. C. auris needs isolation and an echinocandin first.
Many azoles raise tacrolimus, vincristine and QT: check interactions each time.` },
"tetanus": { n: `Incubation 3–21 days. Short incubation (under 7 days) and less than 48 h from first symptom to spasm mean severe disease.
Clinical diagnosis: trismus, neck stiffness, rigid abdomen, spasms with clear consciousness.
Spasms last 2–3 weeks; autonomic storm peaks in week 2.`,
m: `Quiet dark room; group all care. Record number and length of spasms.
Continuous ECG and arterial line for BP swings. CK and urine colour.
Magnesium: keep about 2–4 mmol/L, with tendon reflexes and breathing checked.`,
w: `Toxin travels up nerves and blocks inhibitory glycine and GABA release. Motor and sympathetic neurones fire without a brake.
Immune globulin only neutralises toxin that is still free, so it is given early and does not reverse spasms.
Recovery needs new nerve terminals. Disease gives no immunity.`,
a: `Debride after immune globulin. Metronidazole for 7–10 days.
Early tracheostomy in severe disease, as ventilation is long.
Vaccinate during recovery at a different site. Neonatal tetanus: vaccinate the mother and future pregnancies.` },
"trauma-survey": { n: `Blood volume about 80 mL/kg (infant 80–90). Massive transfusion: above 40 mL/kg in 24 h or expected.
Balanced ratio near 1:1:1. Lethal triad: temperature below 35 °C, pH below 7.2, clotting failure.
Pelvic binder at the greater trochanters. Tranexamic acid within 3 h.`,
m: `Repeat the primary survey after each step and before each move.
Ionised calcium every 15–30 min in massive transfusion, above 1.1 mmol/L. Temperature above 36 °C.
Fibrinogen above 1.5–2 g/L, platelets above 50 (above 100 with brain injury). Use viscoelastic tests if present.`,
w: `Children keep BP normal until a third of the blood volume is gone. Tachycardia, cool skin and narrowed pulse pressure come first.
Soft ribs let the lung bruise without fracture. A rib fracture means great force.
Crystalloid dilutes clotting factors and cools the child. Move to blood after 10–20 mL/kg.`,
a: `A negative FAST does not exclude abdominal injury in children.
Most spleen and liver injuries are managed without surgery if the child is stable; instability decides, not the grade.
Tertiary survey at 24 h: missed fractures are common. Ask whether the injury fits the story.` },
"burns": { n: `Parkland: 3–4 mL/kg × % burn over 24 h, half in the first 8 h from the time of injury, plus maintenance with dextrose in small children.
Resuscitate when partial or full thickness is 10% or more. Do not count simple redness.
Palm with fingers = 1% of body surface. Refer: 10% or more, face, hands, feet, perineum, joints, electrical, chemical, inhalation.`,
m: `Urine 1 mL/kg/h (0.5–1 in adolescents) guides fluid. Adjust the rate by 10–20%, avoid boluses.
Circulation checks hourly in circumferential burns; abdominal pressure in large burns.
Core temperature above 36.5 °C in a warm room. Glucose and sodium every 4–6 h.`,
w: `Mediators open capillaries for 24 h across the whole body when the burn exceeds 20%.
Over-resuscitation ("fluid creep") causes compartment syndromes and airway swelling.
Metabolism can double for months: early feeding, warmth, early excision and propranolol limit wasting.`,
a: `Intubate early for stridor, hoarse voice, deep facial burn or soot with distress. Swelling peaks at 24 h.
Closed-space fire with coma or lactate above 8–10 mmol/L: treat carbon monoxide and cyanide.
No preventive systemic antibiotics. Escharotomy for loss of pulses or chest restriction. Consider safeguarding.` },
"drowning": { n: `Good signs: submersion under 5 min, breathing on arrival, GCS above 13.
Poor signs: submersion above 10 min, CPR above 25–30 min, pH below 7.1, fixed pupils and GCS 3 on arrival.
Well child with normal SpO₂ and examination: observe 6–8 h.`,
m: `SpO₂, work of breathing and chest signs hourly for 8 h.
Core temperature by oesophageal or rectal probe. ECG for long QT.
Avoid fever for 72 h. Neurological examination daily; the first 72 h predict outcome.`,
w: `The injury is hypoxia, then arrest. The volume of water is small, so salt and fresh water behave the same clinically.
Water washes out surfactant: collapse, shunt and ARDS within hours.
Cold protects only when the brain cools before it stops. Most warm-water drowning gains nothing.`,
a: `Start rescue breaths first; no abdominal thrusts, no drainage positions.
Rewarm to 32–34 °C before stopping resuscitation in true icy-water drowning.
Antibiotics only for clear pneumonia or grossly dirty water. Look for seizure, long QT, trauma, alcohol or neglect.
Talk with every family about four-sided pool fencing.` },
"non-accidental-trauma": { n: `Red flags: any bruise in an infant not yet cruising; bruises on torso, ear, neck, jaw, cheek or eyelid; torn frenulum; changing or absent history; delay in seeking care.
Highly specific fractures: posterior rib, metaphyseal, scapula, sternum, spinous process.
Full skeletal survey under 2 years, repeated at 11–14 days.`,
m: `Record exact words, who said them and the time. Photograph with a scale by hospital policy.
Full blood count, clotting, liver enzymes, lipase and urine: ALT above 80 IU/L suggests hidden abdominal injury.
Dilated eye examination within 24–72 h when there is a head injury.`,
w: `Shaking and impact tear bridging veins and stop breathing, so much of the brain injury is hypoxic.
Infants with abusive head trauma present as sepsis, apnoea, vomiting or seizures. They are often sent home the first time.
Exclude mimics fairly: bleeding disorder, bone fragility, birth injury, glutaric aciduria.`,
a: `Medical stability comes first, then a report to the child protection team the same day. In the Kingdom the national family violence line is 1919.
You report a concern; you do not need proof.
Check the safety of siblings, especially twins and those under 2 years. Do not discharge until a safe plan exists.` },
"scorpion-envenomation": { n: `Grade 1 local pain; 2 vomiting, sweating, priapism, agitation; 3 heart failure, pulmonary oedema, shock; 4 multi-organ failure or coma.
Most who will deteriorate do so in the first 4–6 h. Highest risk: under 5 years.
Dangerous local genera: Leiurus and Androctonus.`,
m: `Heart rate, BP, sweating, limb temperature and lungs every 15–30 min for 6 h, then hourly.
ECG, troponin, glucose, potassium, amylase, gas and echo if systemic signs.
After prazosin keep the child lying for 3 h because of first-dose hypotension.`,
w: `Toxin holds sodium channels open: first a short cholinergic phase (vomiting, sweating, priapism, slow pulse), then a catecholamine storm.
High afterload plus direct injury produce acute left ventricular failure. The lungs flood from the heart.
Prazosin reverses the vasoconstriction. Antivenom neutralises free toxin, so it works best early.`,
a: `Give antivenom by local protocol for systemic signs, with epinephrine at the bedside.
Pulmonary oedema: early positive pressure, dobutamine or milrinone, small fluid only.
Avoid atropine unless there is severe bradycardia: it worsens the storm. Observe local-only stings for at least 4–6 h.` },
"snake-bite": { n: `Vipers: swelling, blistering, bleeding, low fibrinogen. Elapids: ptosis, bulbar weakness, paralysis, little swelling.
20-minute whole blood clotting test: no clot means consumption.
Dose of antivenom depends on venom, not on weight: a child gets the adult dose.`,
m: `Mark the edge of swelling and measure limb girth every 30–60 min.
Clotting, fibrinogen, platelets, CK, creatinine and urine at 0, 6, 12 and 24 h.
Ptosis, neck flexion, single-breath count and vital capacity hourly.`,
w: `Venom enzymes activate clotting factors and use up fibrinogen, so plasma products alone feed the process. Antivenom comes first.
Neurotoxins block the junction before or after the synapse. Antivenom helps post-synaptic block and prevents, but does not reverse, pre-synaptic damage.
Children have the same venom in less volume, so illness is quicker.`,
a: `Immobilise the limb and keep the child still. No tourniquet, cutting, suction or ice.
Repeat antivenom at 6 h if clotting has not recovered or signs progress. Delayed recurrence happens.
True compartment syndrome is rare: measure pressure and give antivenom before surgery. Watch for serum sickness at 5–14 days.` },
"heat-stroke": { n: `Core temperature 40 °C or more with brain dysfunction. Sweating may still be present.
Goal: below 39 °C within 30 min, at 0.1–0.2 °C/min; stop active cooling at 38–38.5 °C.
Exertional: ice-water immersion. Classic or unstable: spray and fan, with ice packs.`,
m: `Continuous rectal or oesophageal temperature: skin and ear readings mislead.
Glucose, sodium, potassium, CK, clotting, liver enzymes and creatinine every 6 h; ALT peaks at 48–72 h.
GCS, seizures and urine output.`,
w: `Heat damages cells directly and opens the gut barrier: endotoxin drives a sepsis-like response with DIC and liver failure.
Children make more heat per kg, sweat less and acclimatise slowly. A closed car can reach lethal heat in minutes.
Paracetamol and ibuprofen do not work: the set point is normal. They add liver and kidney injury.`,
a: `Cool first, transport second when immersion is available.
Shivering makes heat: use a benzodiazepine.
Fever, rigidity or a drug history: think NMS, serotonin toxicity, malignant hyperthermia, sepsis.
Persistent cerebellar signs can follow. Return to sport by stages after enzymes are normal.` },
"electrical-injury": { n: `High voltage: 1000 V or more. Low-voltage alternating current can cause ventricular fibrillation.
Admit for ECG monitoring: high voltage, loss of consciousness, abnormal first ECG, chest path or heart disease.
Asymptomatic after household current with normal ECG: usually safe for home.`,
m: `ECG 12–24 h in the at-risk group. CK, potassium, creatinine and urine for myoglobin.
Urine goal 1–2 mL/kg/h if pigment is present.
Limb pulses, tension, pain on stretch and sensation every hour for 24 h.`,
w: `Current follows nerves and vessels. Deep muscle beside bone is cooked under normal-looking skin, so % body surface underestimates fluid need.
Alternating current holds the hand to the source. Direct current and lightning throw the body.
Lightning causes asystole and respiratory arrest. The heart may restart while breathing does not: ventilate.`,
a: `Make the scene safe before touching. Treat the "apparently dead" first after lightning.
Early fasciotomy for a tense limb. Clear the spine after a fall or tetanic contraction.
Mouth burns from cables: warn about labial artery bleeding at 5–14 days.
Late: cataract, neuropathy, mood and memory problems.` },
"acute-liver-failure": { n: `INR 1.5 or more with encephalopathy, or 2.0 or more without, not corrected by vitamin K, in a child with no known chronic liver disease.
Raised ICP risk: grade 3–4 encephalopathy, ammonia above 150–200 µmol/L.
Transplant discussion: INR above 4, factor V below 20–25%, bilirubin rising while ALT falls, small liver.`,
m: `Glucose every 1–2 h: keep above 4 mmol/L. INR every 6–12 h; do not correct unless bleeding or for a procedure, because it is the best marker.
Sodium 145–150 mmol/L in advanced encephalopathy. Ammonia, lactate, phosphate, creatinine.
Encephalopathy grade and pupils every 1–2 h.`,
w: `The liver fails at making glucose and clotting factors, clearing ammonia and lactate, and fighting infection.
Both pro- and anticoagulants fall, so spontaneous bleeding is less common than INR suggests.
A falling ALT with rising INR means the cells have gone, not that the liver has recovered.`,
a: `Find treatable causes: paracetamol (acetylcysteine), HSV under 3 months (aciclovir), autoimmune (steroid), Wilson, tyrosinaemia, galactosaemia, HLH, gestational alloimmune (IVIG).
Acetylcysteine is not helpful in non-paracetamol failure in young children.
Call the transplant centre at the first INR above 2. Travel is safer before coma.` },
"upper-gi-bleed": { n: `Significant: heart rate rise above 20/min, haemoglobin fall above 20 g/L, melaena with large haematemesis, or need for transfusion.
Transfuse at haemoglobin below 70 g/L; aim for 70–90 in variceal bleeding.
Endoscopy: within 24 h once stable, within 12 h for varices.`,
m: `Pulse, BP and refill every 15 min; haemoglobin every 4–6 h, knowing that it lags.
Lactate, clotting, calcium, urea and ammonia in liver disease.
Stool colour and NG aspirate. A clear aspirate does not exclude duodenal bleeding.`,
w: `Portal pressure rises with volume. Overtransfusion re-starts variceal bleeding.
Octreotide constricts the splanchnic bed. Acid suppression lets clot form because pepsin dissolves it below pH 6.
Button battery with a "herald bleed" days later means aorto-oesophageal fistula: cardiothoracic surgery at once.`,
a: `Protect the airway before endoscopy when bleeding is brisk or the child is drowsy.
Varices: band or sclerotherapy, antibiotics for 5–7 days, then balloon tamponade or TIPS as rescue.
Swallowed maternal blood in newborns: Apt test. Give vitamin K in any infant without prophylaxis.
Stop NSAIDs, test for H. pylori and plan a repeat endoscopy.` },
"severe-pancreatitis": { n: `Two of three: typical pain, amylase or lipase above 3 × the upper limit, imaging signs.
Severe: organ dysfunction beyond 48 h. Enzyme height does not match severity.
Predictors: urea rising, white count above 18.5, calcium below 2.1 mmol/L, glucose above 8.3 mmol/L, albumin below 26 g/L.`,
m: `Every 4–6 h in the first 48 h: heart rate, urine, haematocrit, urea, calcium, glucose, SpO₂.
Fluid 1.5–2 × maintenance for 24–48 h, then cut back. Stop earlier if urea falls and lungs are wet.
Abdominal pressure if tense, oliguric or hard to ventilate. Triglyceride.`,
w: `Enzymes activated inside the gland digest it and start systemic inflammation. Fluid leaks behind the peritoneum.
Causes: drugs (valproate, asparaginase, steroid), gallstones, trauma, viral, metabolic, genetic, anatomical.
Necrosis is sterile for the first 1–2 weeks. Early antibiotics do not help.`,
a: `Feed by mouth or tube within 24–72 h. Gastric is as good as jejunal in most.
Pain: regular paracetamol, then opioid. Morphine is acceptable.
Fever or gas in a collection after 10 days: infected necrosis; use a carbapenem and a step-up drain, ideally after 4 weeks.
Recurrent: genetics, sweat test and MRCP.` },
"surgical-abdomen": { n: `Green vomit in an infant is malrotation with volvulus until proved otherwise: contrast study or theatre within the hour.
Intussusception: 3 months–3 years; target sign above 2.5–3 cm on ultrasound; air enema works in 80–90%.
Abdominal pressure above 10 mmHg with new organ dysfunction = compartment syndrome.`,
m: `Repeated examination by the same person, after analgesia: opioid does not hide surgical signs.
Lactate, gas, glucose and potassium every 4 h. A normal lactate does not exclude ischaemia.
NG losses replaced mL for mL. Urine above 1 mL/kg/h.`,
w: `Obstruction pools litres of fluid in the gut wall and lumen. The child is dry long before losses are seen.
Volvulus closes the superior mesenteric vessels; the whole midgut can be lost in 6 h.
Rising abdominal pressure compresses the cava, kidneys and lungs: oliguria with high airway pressure is the clue.`,
a: `Resuscitate and call the surgeon at the same time. Do not wait for "stable" in volvulus.
Contraindications to enema: peritonitis, perforation, shock.
Post-operative: watch for short bowel, abdominal pressure, sepsis and re-look at 24–48 h.
Medical mimics: DKA, lower lobe pneumonia, sickle crisis, HUS, vasculitis, adrenal crisis.` },
"necrotizing-enterocolitis": { n: `Modified Bell: I suspected; II definite, with pneumatosis or portal gas; III advanced, with shock or perforation.
Peak at 29–33 weeks corrected age in preterms. In term infants think of heart disease, sepsis, polycythaemia or Hirschsprung disease.
Mortality about 20–30%, up to 50% with surgery.`,
m: `Film every 6–8 h in the first 48 h, with a lateral decubitus view for free air. Ultrasound adds perfusion and fluid.
Platelets, gas, lactate, CRP and sodium every 6–12 h. Rapid platelet fall suggests gangrene.
Girth, abdominal wall colour and aspirates.`,
w: `Immature barrier, abnormal bacteria, feeding and poor flow combine to injure the mucosa. Gas from bacteria enters the wall.
In duct-dependent and shunt circulation, diastolic steal starves the gut.
Third-space loss is large, so shock may be missed until lactate climbs.`,
a: `Nil by mouth with parenteral nutrition for 7–14 days; antibiotics for 7–14 days.
Surgery: free air, fixed loop, abdominal wall redness, or decline despite full care. A peritoneal drain can be a bridge.
Late: stricture at 3–8 weeks (up to a third), short bowel, cholestasis and developmental delay. Breast milk is the best prevention.` },
"sickle-cell": { n: `Acute chest syndrome: new infiltrate with fever, cough, chest pain, wheeze or hypoxia. It often starts 1–3 days after a pain crisis.
Severe: SpO₂ below 90% on oxygen, two or more lobes, falling haemoglobin or platelets below 200 × 10⁹/L.
Exchange goal: HbS below 30%, haemoglobin about 100 g/L and never above 110 before HbS falls.
Stroke: about 10% by 20 years without screening.`,
m: `SpO₂ against the child's own baseline, target 95% or above. Respiratory rate and chest pain every 2–4 h.
Haemoglobin, reticulocytes, platelets, bilirubin and creatinine every 12–24 h. Extended red cell match (Rh, Kell).
Pain and sedation score. Incentive spirometry every 2 h while awake.
Neurological checks hourly for any new headache, weakness or speech change.`,
w: `Low oxygen makes HbS form fibres. Rigid cells block small vessels, break and use up nitric oxide.
In the chest: infection, marrow fat embolism, rib pain with poor breaths and sickling feed each other.
Too much opioid gives hypoventilation; too little gives splinting. Both cause chest syndrome.
Too much IV fluid gives pulmonary oedema. Use maintenance or less.`,
a: `Simple transfusion for moderate disease with haemoglobin well below baseline; exchange for severe or progressive disease and for any stroke.
Stroke: exchange first and within hours, then image vessels. Avoid hypotension and hyperventilation.
Afterwards: hydroxyurea, or chronic transfusion to keep HbS below 30% after stroke. Transcranial Doppler yearly from 2 to 16 years.
Any fever of 38.5 °C or more: culture and ceftriaxone within 1 h. The spleen no longer protects.` },
"tumor-lysis": { n: `Laboratory: two or more of uric acid 476 µmol/L (8 mg/dL) or above, potassium 6 or above, phosphate 2.1 mmol/L or above (children), calcium 1.75 mmol/L or below.
Clinical: the same plus creatinine 1.5 × the upper limit, arrhythmia or seizure.
Highest risk: Burkitt lymphoma, white count above 100 × 10⁹/L, high LDH, bulky disease.`,
m: `Every 4–6 h: potassium, phosphate, calcium, uric acid, creatinine; weight twice daily.
Urine above 2 mL/kg/h (above 4 in infants under 10 kg) with 2–3 L/m²/day of potassium-free fluid.
After rasburicase the uric acid sample goes on ice. Watch for haemolysis and methaemoglobin.`,
w: `Dying cells release potassium, phosphate and nucleic acids. Uric acid crystallises in acid urine, calcium phosphate in alkaline urine.
That is why urine is no longer alkalinised.
Allopurinol stops new uric acid only. Rasburicase removes what is already there within 4 h.`,
a: `Check G6PD before rasburicase; if unknown and urgent, discuss with haematology.
Treat low calcium only if symptomatic: extra calcium binds phosphate in tissue.
Early dialysis: potassium above 6.5 or rising, phosphate above 3 mmol/L, anuria or overload. CRRT prevents rebound.
Highest risk is 12–72 h after chemotherapy, but it may be present before.` },
"leukostasis": { n: `White count usually above 100 × 10⁹/L in AML and above 300–400 in ALL. Symptoms can occur at lower values in AML.
Lungs: hypoxia, infiltrates. Brain: headache, confusion, visual loss, bleeding.
Early mortality is highest in the first week, mainly from intracranial bleeding.`,
m: `Neurological checks hourly. SpO₂ by oximeter: PaO₂ can be falsely low because white cells use oxygen in the tube; put the sample on ice.
Automated platelet counts can be falsely high due to cell fragments: ask for a smear.
Clotting, fibrinogen, and tumour lysis bloods every 6 h.`,
w: `Blasts are large and stiff, and stick to endothelium. They block small vessels and damage the wall, which then bleeds.
Red cell transfusion raises viscosity further. Keep haemoglobin around 70–80 g/L unless unstable.
Myeloid blasts are bigger and stickier than lymphoid ones, so AML is worse at the same count.`,
a: `Definitive treatment is prompt chemotherapy. Hydroxyurea or leucapheresis is a bridge by local practice.
Avoid leucapheresis in acute promyelocytic leukaemia: it worsens bleeding. Start ATRA on suspicion.
Platelets above 20–50 × 10⁹/L and corrected clotting before any line. Avoid diuretics.` },
"dic": { n: `ISTH score 5 or more: platelets (below 100 = 1, below 50 = 2), D-dimer (moderate 2, strong 3), PT longer by 3–6 s = 1, above 6 s = 2, fibrinogen below 1 g/L = 1.
Trend matters more than one value. Fibrinogen is an acute-phase protein: a "normal" value in sepsis may be low.
Bleeding goals: platelets above 50, fibrinogen above 1.5 g/L.`,
m: `Platelets, PT, aPTT, fibrinogen and D-dimer every 6–8 h while active.
Skin, line sites, stool, urine, digits and pupils for bleeding or clot.
Ionised calcium and temperature during transfusion.`,
w: `Tissue factor starts thrombin formation everywhere. Clots use up platelets and factors, so the child bleeds and clots together.
Sepsis tends to microclot and organ failure; leukaemia and trauma tend to bleeding.
Liver failure looks alike. Factor VIII is normal or high in liver disease and low in DIC.`,
a: `Treat the cause. No product fixes DIC while the trigger continues.
Products are for bleeding or a procedure, not for numbers.
Heparin has a place in clear thrombosis or purpura fulminans with specialist advice.
Low platelets with fragments and normal clotting: think TTP, HUS or TAMOF and consider plasma exchange.` },
"febrile-neutropenia": { n: `Neutrophils below 500/µL (or falling to that within 48 h) with 38.3 °C once, or 38.0 °C for 1 h.
Antibiotic within 60 min of arrival.
Bacteraemia in about 10–25%. High risk: AML, high-risk ALL, transplant, below 100/µL for over 7 days, mucositis, shock.`,
m: `Full examination daily: mouth, perineum, line, skin folds, belly. No rectal temperature or enema.
Culture every line lumen and peripheral blood. Repeat daily while febrile.
Right lower quadrant pain: ultrasound for typhlitis; bowel wall above 3 mm.`,
w: `Without neutrophils there is no pus: an infiltrate, redness or CSF cells may be absent.
Bacteria move across damaged gut and through the line. Viridans streptococci cause shock and ARDS in AML with mucositis.
Fever may fall slowly over 4–5 days even with the right drug. Persistent fever in a stable child is not a reason to change.`,
a: `Vancomycin only for shock, skin or line infection, pneumonia or resistant colonisation. Stop at 48–72 h if cultures are negative.
Fever for 96 h or more: antifungal and CT of chest.
Unstable: add a second Gram-negative drug and widen to a carbapenem.
Remove the line for S. aureus, Candida, Pseudomonas, tunnel infection or persistent bacteraemia.` },
"hlh-mas": { n: `HLH-2004: five of eight: fever; big spleen; two low cell lines; triglyceride 3 mmol/L or above or fibrinogen 1.5 g/L or below; haemophagocytosis; ferritin 500 µg/L or above; low NK activity; sCD25 2400 U/mL or above.
Ferritin above 10,000 µg/L is highly suggestive in children.
MAS in systemic JIA: ferritin above 684 with two of platelets 181 or below, AST above 48, triglyceride above 156 mg/dL, fibrinogen 360 mg/dL or below.`,
m: `Ferritin, full count, fibrinogen, triglyceride and liver tests daily at first. A falling ESR with rising CRP suggests fibrinogen use-up.
Neurological signs, MRI and CSF: brain disease changes treatment.
Infection screen again each week.`,
w: `T and NK cells fail to kill their target and switch themselves off. Interferon-gamma drives macrophages to eat blood cells.
It looks like sepsis and often co-exists with it. A sepsis that does not behave, with falling counts and a big spleen, deserves a ferritin.
Triggers: EBV and other viruses, leishmaniasis, lymphoma, rheumatic disease.`,
a: `Do not wait for all criteria or genetics in a failing child. Send samples, then start.
Steps: steroid with or without IVIG, anakinra (preferred in MAS and sepsis overlap), etoposide or emapalumab with haematology.
Leishmaniasis is a treatable mimic in our region: liposomal amphotericin.
Familial or relapsed disease needs transplant.` },
"cart-crs-icans": { n: `CRS grade by fever plus: 2 = fluid-responsive hypotension or low-flow oxygen; 3 = one vasopressor or high-flow oxygen; 4 = several vasopressors or positive pressure.
ICANS by ICE or CAPD score (under 12 years: CAPD 9 or more = grade 3).
Typical onset: CRS day 1–7, ICANS day 4–10.`,
m: `ICE or CAPD every 8–12 h, handwriting sample daily.
CRP, ferritin, fibrinogen, full count, liver tests daily. Echo at grade 2 or above.
EEG and MRI for grade 2 ICANS or above; opening pressure if safe.`,
w: `Activated CAR-T cells wake macrophages, which release IL-6 and IL-1. That causes fever, leak and vasoplegia.
Tocilizumab blocks the IL-6 receptor but hardly enters the brain, and free IL-6 may rise. ICANS needs steroid.
CRS cannot be separated from neutropenic sepsis: always give antibiotics.`,
a: `Tocilizumab at grade 2 or above, repeat after 8 h, at most 3–4 doses. Add steroid if not better.
HLH-like syndrome with very high ferritin: anakinra and steroid.
Late: low counts, low immunoglobulin, infections. Agree every step with the treating team.` },
"oncologic-emergencies": { n: `Mediastinal mass danger: orthopnoea, stridor, tracheal area below 50% predicted, peak flow below 50%, pericardial effusion.
Cord compression: back pain in a child with cancer is this until MRI shows otherwise. Function at treatment decides recovery.
Causes: T-cell leukaemia or lymphoma, Hodgkin, neuroblastoma, Ewing sarcoma.`,
m: `Position of comfort, upright. Venous access in the leg if the superior cava is blocked.
Neurology hourly: power, sensory level, anal tone, bladder volume.
Tumour lysis bloods before steroid, then every 6 h.`,
w: `Lying flat, sedation and paralysis remove the muscle tone holding the airway open. The mass then closes trachea and heart.
In cord compression venous oedema comes first and is reversible with steroid; infarction is not.
Steroid can hide the diagnosis in lymphoma. Take the least invasive sample first, but never delay a dying child.`,
a: `Avoid general anaesthesia. Use local anaesthetic, sitting up, with ketamine and spontaneous breathing.
Airway loss: turn lateral or prone, rigid bronchoscope beyond the mass, ECMO ready before induction.
Cord: decision between chemotherapy, surgery and radiotherapy within hours, by tumour type.` },
"splenic-sequestration": { n: `Haemoglobin fall of 20 g/L or more with a larger spleen and high reticulocytes; platelets often fall.
Usual age 3 months–5 years in HbSS, later in HbSC and S-beta thalassaemia.
Recurs in about half, often within 6 months.`,
m: `Mark the spleen edge and re-examine every 2–4 h. Heart rate and refill every 15 min.
Haemoglobin 4-hourly and 2 h after each transfusion.
Reticulocytes low instead of high: parvovirus aplastic crisis, not sequestration.`,
w: `Sickled cells block the outflow of the spleen. A large part of the blood volume pools there within hours: hypovolaemic shock with severe anaemia.
After transfusion, trapped cells return to the circulation, so haemoglobin rises more than expected. Hyperviscosity follows if large volumes were given.`,
a: `Small aliquots, target haemoglobin about 70–80 g/L, not the usual baseline.
Treat fever with ceftriaxone after cultures.
Teach parents to feel the spleen. Discuss splenectomy after a severe or second episode, with vaccines and penicillin.` },
"poisoned-child": { n: `Toxidromes: opioid (small pupils, slow breathing); anticholinergic (hot, dry, dilated); cholinergic (wet, small pupils); sympathomimetic (hot, sweaty, dilated); sedative.
Anion gap = Na − (Cl + HCO₃), normal 8–12. Osmolar gap above 10–15 suggests toxic alcohol.
One tablet can kill a toddler: calcium-channel blocker, sulfonylurea, tricyclic, opioid, chloroquine, camphor, methyl salicylate.`,
m: `ECG at once and at 6 h: QRS above 100 ms, QT above 500 ms.
Glucose, gas, electrolytes, paracetamol level at 4 h or later in every deliberate or unknown ingestion.
Temperature: above 39 °C from a drug is an emergency.`,
w: `Toxicology is mostly supportive care. Antidotes exist for few drugs, but they are time-critical.
Slow-release tablets and drugs that slow the gut have a late peak. Early well-being is not reassurance.
A urine drug screen seldom changes care: false positives and negatives are common.`,
a: `Call the poison centre early. In Saudi Arabia use the Ministry of Health line 937.
Charcoal within 1 h if the airway is safe; not for metals, alcohols, acids, alkalis or hydrocarbons.
Whole bowel irrigation for iron, lithium, packets or slow-release drugs.
Dialysis: salicylate, lithium, methanol, ethylene glycol, theophylline, valproate.
Adolescent: mental health review before discharge. Toddler: home safety and supervision.` },
"high-risk-poisonings": { n: `Paracetamol: treat at 150 mg/L or more at 4 h (nomogram). Toxic single dose 200 mg/kg or more, or 10 g.
Salicylate: serious above 500 mg/L; dialysis above 900–1000 mg/L, or lower with brain or lung signs.
TCA: QRS above 100 ms seizures, above 160 ms arrhythmia. Iron: above 60 mg/kg serious; level above 90 µmol/L (500 µg/dL) severe.
Digoxin: potassium above 5–5.5 mmol/L in acute poisoning calls for Fab fragments.`,
m: `Paracetamol: ALT, INR and creatinine at the start and end of acetylcysteine; continue if ALT is raised or drug is detectable.
Salicylate: level and gas every 2 h, urine pH 7.5–8, potassium above 4 mmol/L.
TCA: continuous ECG for at least 6 h; serum pH 7.45–7.55.
Calcium-channel blocker: glucose; high glucose shows severity.`,
w: `Paracetamol: NAPQI empties glutathione; acetylcysteine refills it and works fully within 8 h.
Salicylate stimulates breathing. If you intubate and give normal minute volume, pH falls, drug enters the brain and the child dies.
TCA blocks sodium channels: sodium and alkalinity free them.
Iron has a quiet phase at 6–24 h that looks like recovery.`,
a: `Do not give flumazenil in mixed or TCA overdose: seizures.
Refractory shock from cardiac drugs: high-dose insulin, vasopressors, lipid as rescue, then ECMO. Recovery is usually full, so persist.
Sulfonylurea: octreotide. Toxic alcohol: fomepizole and dialysis.
Transplant review in paracetamol: pH below 7.3 after fluids, or INR above 6.5 with creatinine above 300 µmol/L and grade 3–4 encephalopathy.` },
"organophosphate-poisoning": { n: `Muscarinic: diarrhoea, urination, small pupils, bradycardia, bronchorrhoea, vomiting, tears, saliva. Nicotinic: twitching, weakness, tachycardia, high BP.
Children may show mainly coma, seizures and flaccidity, with fewer wet signs.
Atropinised: clear chest, heart rate above 80/min (higher in infants), dry axillae. Pupils are not the target.`,
m: `Listen to the chest every 5 min while loading atropine, then hourly.
Neck flexion and vital capacity every 4 h for 96 h: intermediate syndrome begins at 24–96 h.
ECG for long QT. Too much atropine: fever, agitation, absent bowel sounds.`,
w: `Acetylcholinesterase is blocked, so acetylcholine floods every synapse. Death is from drowning in secretions and a paralysed diaphragm.
Atropine acts only on muscarinic signs. Oximes free the enzyme at the muscle before it "ages".
Red cell cholinesterase reflects severity better than plasma, but treatment is clinical.`,
a: `Protect staff: gloves, gown, open air. Remove clothes and wash skin and hair.
Never give pralidoxime without atropine. Avoid suxamethonium: paralysis lasts hours.
Continue the atropine infusion at 10–20% of the total loading dose per hour, then wean over 24 h or more.
Fat-soluble agents relapse. Late neuropathy appears at 2–3 weeks.` },
"co-methemoglobinemia": { n: `CO: COHb above 3–4% abnormal; symptoms from 10%, coma above 40%. The level correlates poorly with severity.
Half-life of COHb: about 4–5 h in air, 60–90 min in 100% oxygen, 20–30 min in hyperbaric oxygen.
MetHb: above 10–15% cyanosis, above 30% symptoms, above 70% often lethal. SpO₂ drifts to about 85%.`,
m: `Use laboratory co-oximetry. Standard oximeters read CO as normal and MetHb as 85%.
CO: ECG, troponin, lactate, neurological tests and pregnancy test.
MetHb: level 1 h after methylene blue, and again at 4–6 h for rebound (dapsone).`,
w: `CO binds haemoglobin over 200 times more strongly than oxygen, shifts the curve left and blocks mitochondria.
Methaemoglobin carries iron in the ferric state, which cannot hold oxygen. Blood looks chocolate brown and stays so in air.
Infants under 6 months have low reductase: diarrhoea, nitrates in well water, benzocaine and dapsone are enough.`,
a: `CO: 100% oxygen until COHb is below 3% and symptoms gone, at least 6 h. Discuss hyperbaric oxygen for coma, seizure, ischaemia, level above 25%, or pregnancy above 15–20%.
MetHb: treat above 20% with symptoms or above 30%. In G6PD deficiency methylene blue can haemolyse: use exchange transfusion or ascorbic acid. Check for serotonergic drugs.
Check everyone in the house. Late CO effects appear at 2–40 days: arrange review.` },
"cyanide-poisoning": { n: `Suspect: smoke from a closed fire with soot, coma or hypotension and lactate 8–10 mmol/L or above.
Other sources: nitroprusside, bitter kernels, industrial salts, acetonitrile nail remover.
Venous blood looks bright: high central venous saturation (above 85–90%).`,
m: `Lactate every 30–60 min is the best guide to effect.
After hydroxocobalamin urine and skin turn red for days, and oximetry, creatinine and bilirubin results are unreliable: take bloods first.
BP often rises for hours. Seizures and arrhythmia.`,
w: `Cyanide blocks cytochrome oxidase. Cells cannot use oxygen that is there, so arterial oxygen is normal while lactate climbs.
Hydroxocobalamin binds it to form vitamin B12, without lowering oxygen carriage.
Nitrites make methaemoglobin: dangerous when carbon monoxide is also present.`,
a: `Treat on suspicion; no test returns in time. Repeat the dose once if still unstable.
Thiosulfate acts slowly and adds to hydroxocobalamin. Never mix them in the same line.
Staff: no mouth-to-mouth, remove clothing, wash skin.
Late parkinsonism can follow survivors.` },
"serotonin-nms": { n: `Serotonin: starts within 24 h, usually 6. Clonus, tremor, brisk reflexes (legs above arms), dilated pupils, diarrhoea.
NMS: starts over 1–3 days or more. Lead-pipe rigidity, slow, reduced reflexes, CK often above 1000 IU/L.
Hunter rule: serotonergic drug plus spontaneous clonus; or inducible or ocular clonus with agitation or sweating; or tremor with brisk reflexes; or temperature above 38 °C with rigidity and clonus.`,
m: `Core temperature every 15–30 min above 38.5 °C. CK, potassium, creatinine, gas and clotting every 6–12 h.
Clonus at ankles and eyes shows response.
QT interval.`,
w: `Serotonin toxicity is too much stimulation of 5-HT receptors, mostly from combined drugs: SSRI with linezolid, tramadol, fentanyl, ondansetron or methylene blue.
NMS is sudden dopamine block, or dopamine withdrawal.
Heat comes from muscle, not from the hypothalamus. Antipyretics do not work; relaxing the muscle does.`,
a: `Stop every trigger. Benzodiazepines first in both.
Temperature above 41 °C: intubate, paralyse with a non-depolarising agent, cool actively.
Serotonin toxicity usually ends in 24 h; NMS takes 7–14 days. Wait at least 2 weeks before a different antipsychotic.
Avoid physical restraint and avoid chlorpromazine and haloperidol.` },
"malignant-hyperthermia": { n: `First sign: rising EtCO₂ that does not respond to more ventilation. Then tachycardia, masseter or body rigidity, acidosis. Fever may be late.
Triggers: volatile agents and suxamethonium only.
Mortality below 5–10% with dantrolene, over 70% without.`,
m: `EtCO₂, core temperature, gas and potassium every 15–30 min in the acute phase.
CK every 6–8 h (peak 12–24 h), urine colour, clotting, compartments.
Relapse in about 20–25%, mostly within 24 h: PICU for at least 24–48 h.`,
w: `A faulty ryanodine receptor empties calcium into the muscle cell. Contraction does not stop: oxygen, ATP and heat run away, then the cell breaks.
Dantrolene closes that channel, so give it before cooling and laboratory results.
Calcium-channel blockers with dantrolene can cause severe hyperkalaemia: avoid them.`,
a: `Stop the trigger, 100% oxygen at 2–3 × minute ventilation, new circuit or charcoal filters.
Assign two or more people only to mix dantrolene: the old form needs 60 mL of sterile water per 20 mg vial.
Cool to 38.5 °C, then stop.
Refer patient and family for testing. Similar arrest after suxamethonium in a boy: think undiagnosed muscular dystrophy.` },
"ecmo": { n: `Respiratory: OI above 40 for 3–4 h, or P/F below 60–80, or pH below 7.15–7.2 with safe ventilation failing.
Cardiac: rising lactate, poor saturation and organ failure despite two or more vasoactives.
Flow: neonate 100–150 mL/kg/min, child 80–120, adolescent 60–80. ECMO-CPR: decide by 10 min, flow by 60 min.`,
m: `Lactate, venous saturation above 65–70%, urine, pupils and near-infrared trend.
Anti-Xa 0.3–0.7 units/mL, with platelets above 50–100, fibrinogen above 1.5–2 g/L, plasma haemoglobin below 0.5 g/L.
Lung rest: rate 10, PEEP 10 or above, low driving pressure, FiO₂ 0.4 or less. Head ultrasound daily in neonates.`,
w: `VV supports gas exchange only and depends on the child's heart. VA supports both but loads the left ventricle: watch for a closed aortic valve, distension and lung bleeding.
In femoral VA with a recovering heart, blue blood from bad lungs reaches the brain first: measure SpO₂ on the right hand.
ECMO buys time. It needs a reversible disease or a next step.`,
a: `Call early: transfer before collapse is far safer. Send weight, OI, lactate, vasoactives, ventilator days, head scan and family wishes.
Relative contraindications: lethal condition, large intracranial bleed, long unsupported arrest, long injurious ventilation.
Drops in flow with chatter: volume, tension, tamponade, cannula position.
Survival is about 60–70% for respiratory and 50% for cardiac runs; follow development.` },
"transfusion": { n: `Stable, not bleeding: transfuse below 70 g/L. Not severe lung disease or shock: 70 g/L is safe. Biventricular repaired heart 70, single ventricle stage 1–2 90, uncorrected cyanotic 70–90 g/L.
10 mL/kg of red cells raises haemoglobin by about 20–25 g/L.
Volume (mL) ≈ weight × desired rise (g/L) × 0.4. Aim no more than 20 g/L above the trigger.
Platelets: below 10 prophylactic, below 20 if febrile, below 50 for bleeding or procedure, below 100 for the brain.`,
m: `Observations at 0, 15 min and hourly; stop for fever above 1 °C rise, wheeze, rash or dark urine.
Potassium and ionised calcium in fast or large transfusion.
Check haemoglobin before every unit. One unit, then reassess.`,
w: `Transfusion raises oxygen content, not always oxygen use. Stored cells lose 2,3-DPG and flexibility.
Old blood given fast by a central line in a small infant can cause hyperkalaemic arrest: use fresh or washed units.
Citrate binds calcium, worst in neonates and liver failure.`,
a: `Irradiated: transplant, severe T-cell defects, some chemotherapy, intrauterine or family donors. CMV-safe or leucodepleted for at-risk children.
Extended matching in sickle cell disease and thalassaemia.
Reduce blood loss: small tubes, closed sampling. It is the best way to avoid transfusion.
Document consent, indication and response.` },
"transport": { n: `Oxygen (L) needed = 2 × journey time (min) × flow (L/min); add bias flow of the ventilator.
Cabin altitude of 8000 ft has the oxygen of about FiO₂ 0.15; gas expands by about 30%.
Aim to do essential care first: airway, access × 2, and vasoactives running before moving.`,
m: `EtCO₂, ECG, SpO₂, BP every 5 min, temperature. Confirm tube depth before each move.
Glucose hourly in infants and on insulin.
Record times, doses and events.`,
w: `Moves dislodge things. Most adverse events are equipment, tubes and lines, not new disease.
Trapped gas expands in flight: drain a pneumothorax, open the gastric tube, fill the cuff with saline or check its pressure.
Small infants lose heat in minutes.`,
a: `Threshold to intubate is lower before leaving than at the bedside: there is no space to do it on the road.
Stay and stabilise in most cases. "Scoop and run" for surgical emergencies such as extradural bleed or volvulus.
Structured handover: who, what happened, treatment, condition, needs. Take images, blood and the family's phone number.
Specialist teams reduce adverse events.` },
"transfusion-reactions": { n: `TACO: within 12 h, high BP, big heart, high BNP, better with furosemide. TRALI: within 6 h, low or normal BP, fever, normal BNP, not better with furosemide.
Acute haemolysis: starts in the first 15 min, 10–50 mL is enough.
Bacterial contamination: mostly platelets; temperature rise of 2 °C or more, rigors, shock.`,
m: `Stop, keep the line with saline, check the patient's identity and the unit.
Every 15 min: temperature, BP, SpO₂, urine colour.
Send: new cross-match, direct antiglobulin test, haemolysis tests, clotting, potassium, culture of child and bag.`,
w: `ABO antibody activates complement at once: shock, DIC and renal failure. Nearly all come from an identity error at the bedside.
TRALI: donor antibodies or lipids activate neutrophils already waiting in the lung.
Febrile non-haemolytic reactions come from cytokines in the bag, but are a diagnosis of exclusion.`,
a: `Mild itching only: antihistamine, then restart slowly. Never restart after fever with instability, or after anaphylaxis.
Anaphylaxis: test for IgA deficiency and use washed products next time.
Delayed haemolysis at 3–14 days: falling haemoglobin and jaundice, important in sickle cell disease. Avoid more transfusion if you can.
Report every reaction to the blood bank.` }
});
