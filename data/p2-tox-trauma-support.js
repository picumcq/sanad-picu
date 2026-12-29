/* Phase 2 content: Toxicology, trauma & environmental support (batch 2) */
"use strict";
Object.assign(PATHWAY_CONTENT, {
  "scorpion-envenomation": {
    presentation: `Endemic in Saudi Arabia and the Gulf
Medically important species include Leiurus quinquestriatus and Androctonus crassicauda
Most stings cause local pain only
Severe envenomation (grades III–IV) is an autonomic storm:
- Cholinergic phase: vomiting, diaphoresis, salivation, priapism, bradycardia
- Then adrenergic phase: hypertension, tachycardia, hyperglycemia
Life threats are catecholamine myocarditis with cardiogenic shock and pulmonary edema, typically within 1–4 h of the sting.
Small children are at highest risk — same venom load in a smaller body. Assess ABCDE and grade severity on arrival.`,
    differentials: `• Organophosphate poisoning — cholinergic signs but no sting history, miosis and bronchorrhea dominate
• Snake bite envenoming — local edema / fang marks, coagulopathy or neurotoxicity
• Acute myocarditis of viral cause
• Cardiogenic pulmonary edema from congenital heart disease
• Anaphylaxis — urticaria, bronchospasm, angioedema
• Pheochromocytoma / sympathomimetic toxicity (rare)`,
    investigations: `Bedside: continuous ECG, BP and SpO₂ monitoring, strict fluid balance, frequent GCS / perfusion checks.
Laboratory: blood gas, glucose (hyperglycemia common), electrolytes, creatinine, troponin, CK, CBC, coagulation.
ECG: tachy- or bradyarrhythmia, ST changes, prolonged QT. Chest radiograph if respiratory signs — pulmonary edema.
Echocardiogram in any severe grade — quantifies myocardial dysfunction and guides inotrope choice.
Do not delay treatment for venom identification — management is by clinical grade, not species confirmation.`,
    treatment: `1. ABCDE, continuous monitoring, IV access; grade severity and involve PICU and toxicology / poison center early in grades III–IV.
2. Analgesia and wound care: **paracetamol 15 mg/kg (max 1 g) PO/IV**, local ice; avoid incision, suction and tourniquets. Update tetanus.
3. Alpha blockade is the cornerstone. Give it early: **prazosin 30 mcg/kg (max 0.5 mg) PO/NG per dose**.
- Repeat after 3 h by response, then every 6 h, usually no more than 4 doses.
- Go on until hands and feet are warm and dry.
4. Monitor for first-dose hypotension after prazosin — lie flat, give **0.9% saline 10 mL/kg IV** if hypotensive and no pulmonary edema.
5. Pulmonary edema / cardiogenic shock:
- High-flow O₂, CPAP if tolerated, and **dobutamine infusion 5–15 mcg/kg/min IV** titrated to perfusion
- Add prazosin for afterload reduction
6. Hypertension with pulmonary edema: prazosin first; avoid pure beta blockade, which leaves alpha vasoconstriction unopposed.
7. Bradycardia with hypotension: **atropine 0.02 mg/kg (min 0.1 mg, max 0.5 mg) IV**; treat hyperglycemia only if severe.
8. Intubate for refractory pulmonary edema or falling GCS — anticipate hemodynamic instability at induction.
9. Antivenom: early, where a product matched to local scorpions exists, with toxicology and epinephrine ready.
- Efficacy depends on the species: best established for Centruroides. Follow the regional protocol.
- Prazosin added to antivenom can lower the number of vials needed.
- **No** routine steroids, antihistamines or lytic cocktails.`,
    escalation: `PICU for any grade III–IV envenomation, pulmonary edema, arrhythmia, or need for inotrope / prazosin dosing.
Escalate to inotrope / vasopressor support and mechanical ventilation for cardiogenic shock unresponsive to dobutamine.
Discuss refractory cardiogenic shock with the regional ECMO center early — venom myocarditis is potentially reversible.
Observe mild grades for at least 6–12 h — severe features can evolve over the first hours.`,
    pitfalls: `• Reassurance from a trivial-looking sting site — severity is systemic, not local
• Relying on steroids / antihistamines instead of prazosin and hemodynamic support
• Giving beta blockers for tachycardia / hypertension and precipitating pulmonary edema
• Large fluid boluses in a child whose problem is myocarditis, not hypovolemia
• Discharging a small child early before the autonomic storm window has passed`,
    sources: `Abroug F, Ouanes-Besbes L, Tilouche N, et al. Scorpion envenomation: state of the art. Intensive Care Med. 2020;46(3):401-410. DOI: 10.1007/s00134-020-05924-8. PMID: 32125457.
Fereidooni R, Shirzadi S, Ayatizadeh SH, et al. Scorpion envenomation-associated myocarditis: A systematic review. PLoS Negl Trop Dis. 2023;17(4):e0011219. DOI: 10.1371/journal.pntd.0011219. PMID: 37018229.
Shokry Zaghary MM, Abd ElKader MM. A comparative study of using scorpion antivenom versus scorpion antivenom and prazosin drug for scorpion stings management in Sohag University Hospitals. BMC Pharmacol Toxicol. 2025;26(1):31. DOI: 10.1186/s40360-025-00854-x. PMID: 39953590.
Bawaskar HS, Bawaskar PH. Scorpion sting: update. J Assoc Physicians India. 2012;60:46-55. PMID: 22715546.
Isbister GK, Bawaskar HS. Scorpion envenomation. N Engl J Med. 2014;371(5):457-463.`
  },
  "snake-bite": {
    presentation: `Envenoming syndromes, single or mixed:
- Neurotoxic: descending flaccid paralysis, ptosis, ophthalmoplegia, bulbar failure
- Hemotoxic: spontaneous bleeding, incoagulable blood, shock
- Cytotoxic: painful progressive swelling, blistering, necrosis
- Vipers predominate in Saudi Arabia and the Gulf
Severity markers: edema crossing joints or involving >half the limb, neurological signs, bleeding, hypotension, reduced consciousness.
ABCDE first — respiratory paralysis and shock kill before local effects do.
Record bite time, snake description / photo if safe, first aid applied, and progression of edema (mark the margin hourly).`,
    differentials: `• Scorpion envenomation — autonomic storm rather than paralysis / coagulopathy
• Cellulitis or necrotizing soft tissue infection at the bite site
• Compartment syndrome from other trauma
• Anaphylaxis to antivenom mimicking envenoming progression
• Guillain–Barré syndrome / myasthenia in delayed neurotoxic presentations
• DIC / sepsis causing coagulopathy in a bitten child`,
    investigations: `Bedside: neurological observations, respiratory function (single-breath count, bulbar signs), edema measurement and marking, urine color / output.
20-minute whole blood coagulation test (20WBCT): 2 mL venous blood in a clean dry glass tube, left undisturbed 20 min
Failure to clot indicates coagulopathy (viper)
Laboratory: CBC, PT/APTT, fibrinogen, D-dimer, electrolytes, creatinine, CK, liver function tests, blood gas, type and crossmatch; repeat coagulation 6-hourly after antivenom.
ECG and renal function in severe cases; compartment pressure measurement only if compartment syndrome is genuinely suspected.
Do not apply a tourniquet for investigations, and do not wait for species identification to treat.`,
    treatment: `1. ABCDE:
- Immobilize the child and the bitten limb at heart level
- Remove rings / constrictions
- Analgesia **paracetamol 15 mg/kg (max 1 g)** — avoid NSAIDs if coagulopathy possible
2. First aid. No arterial tourniquet, cutting, suction or folk remedies:
>> Bite | Do
> Neurotoxic, cobra or krait type | Pressure immobilization bandage if applied by a trained person, without delaying transfer
> Viper | Immobilize and splint only
3. Contact the poison center / regional snakebite service immediately — antivenom choice and dose are product- and region-specific.
4. Antivenom indications:
- Systemic envenoming
- Neurotoxicity, coagulopathy / spontaneous bleeding, cardiovascular instability, or severe rapidly progressive local edema
5. Antivenom dose is set by the product and regional protocol.
- **Do not scale it down by weight:** the venom load is the same, so a child gets the adult first dose
- Give by IV infusion, with **epinephrine drawn up and ready**.
6. Before and during antivenom:
- Low-dose **subcutaneous** epinephrine beforehand lowers the risk of a reaction. Follow the poison center. Routine antihistamine does not help.
- Anaphylaxis: stop the infusion, **epinephrine 0.01 mg/kg (max 0.5 mg) IM**, restart slower when settled.
7. Supportive care:
- **0.9% saline 10–20 mL/kg IV** for hypotension
- Blood products only for active bleeding — they do not correct venom coagulopathy while venom is unneutralized
8. Neurotoxic respiratory failure:
- Early intubation and ventilation
- Anticholinesterase (neostigmine) trial only on specialist advice for postsynaptic neurotoxicity
9. Wound care, tetanus prophylaxis, antibiotics only for necrosis / secondary infection
- Surgical review for necrosis — fasciotomy is rarely needed (see Pitfalls)`,
    escalation: `PICU for neurotoxicity, coagulopathy with bleeding, shock, severe edema, or any child receiving antivenom.
Transfer early to a center stocking the regional antivenom if not available locally — do not delay transfer awaiting deterioration.
Nephrology for oliguric acute kidney injury; surgical team for necrosis / debridement decisions.
Repeat antivenom per protocol if coagulopathy persists at 6 h or neurological signs progress — decided with the poison center.`,
    pitfalls: `• Applying arterial tourniquets, incising or sucking the wound — worsens local injury and delays care
• Reducing the antivenom dose for a child by weight — venom load, not body weight, sets the dose
• Performing fasciotomy for a tense limb before coagulopathy is corrected and true compartment syndrome is confirmed by pressure measurement
• Most edema resolves with antivenom and elevation
• Giving FFP / platelets to correct numbers while venom remains unneutralized
• Missing bulbar neurotoxicity — the child who cannot swallow or lift the head needs airway protection before respiratory arrest`,
    sources: `Ralph R, Faiz MA, Sharma SK, et al. Managing snakebite. BMJ. 2022;376:e057926. DOI: 10.1136/bmj-2020-057926. PMID: 34996773.
World Health Organization. Guidelines for the management of snakebites. 2nd edition. WHO Regional Office for South-East Asia; 2016.
Warrell DA. Snake bite. Lancet. 2010;375(9708):77-88.`
  },
  "heat-stroke": {
    presentation: `Core temperature >40 °C with CNS dysfunction (delirium, seizures, coma) after heat exposure or exertion
A time-critical emergency where outcome depends on minutes spent above 40 °C
Classic (passive) heat stroke affects infants and children in hot vehicles / environments; exertional heat stroke affects adolescents in sport.
Skin may be hot and dry or diaphoresis; absence of diaphoresis is not required.
Multiorgan injury follows: rhabdomyolysis, DIC, acute kidney injury, liver injury, ARDS.`,
    differentials: `• Sepsis / meningoencephalitis with fever
• Malignant hyperthermia or neuroleptic malignant syndrome
• Serotonin syndrome
• Thyroid storm
• Sympathomimetic / anticholinergic poisoning (e.g. atropine-like agents impair diaphoresis)
• Intracranial catastrophe presenting with hyperthermia and coma`,
    investigations: `Bedside: continuous CORE temperature (rectal / esophageal probe — tympanic and axillary readings mislead), ECG, SpO₂, glucose.
Laboratory: blood gas, electrolytes, creatinine, liver function tests, CK (serial), coagulation / DIC screen, CBC, lactate, calcium, phosphate.
Urinalysis and urine output — myoglobinuria; troponin if chest pain / ECG changes.
CT head if focal neurology or coma persists after cooling; cultures before antibiotics if sepsis cannot be excluded.
Reassess temperature continuously during cooling — overshoot hypothermia is common once cooling stops.`,
    treatment: `1. ABCDE and start cooling IMMEDIATELY — do not delay for imaging or transfer. Cool first, transport second.
2. Remove all clothing
- Rapid cooling by cold-water immersion where feasible (fastest), or continuous water spraying plus fanning (evaporative cooling)
- Ice packs to neck, axillae and groin as adjuncts
3. Target: reduce core temperature to **38.5–39 °C**, then STOP active cooling to avoid overshoot; aim to achieve this within 30 min of recognition.
4. Airway:
- Intubate for coma / seizures / airway compromise
- Use non-depolarizing blockade if paralysis needed
- Avoid succinylcholine if hyperkalemia / rhabdomyolysis suspected
5. Shivering and agitation generate heat. Treat, titrated, with one of:
- **lorazepam 0.1 mg/kg (max 4 mg) IV**
- **diazepam 0.15–0.2 mg/kg (max 10 mg) IV**
6. Fluids:
- **0.9% saline / balanced crystalloid 10–20 mL/kg IV** boluses for hypotension, then titrate
- Anticipate rhabdomyolysis and protect kidneys with adequate urine output
7. Treat complications: hyperkalemia per standard protocol, seizures with benzodiazepines, correct hypoglycemia **10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL)**.
8. Do NOT give antipyretics (paracetamol / NSAIDs)
- The set point is normal, they do not cool, and they worsen liver injury / coagulopathy
- Dantrolene has no role in environmental heat stroke
9. Broad-spectrum antibiotics if sepsis remains in the differential after cultures.`,
    escalation: `PICU for all heat stroke — coma, seizures, DIC, renal failure, liver injury or cardiovascular instability.
Nephrology early for rhabdomyolysis with oliguria / refractory hyperkalemia — renal replacement therapy may be needed.
Hepatology / transplant center discussion if acute liver failure evolves (rising INR, encephalopathy).
Continue core temperature monitoring for at least 24 h — rebound hyperthermia occurs.`,
    pitfalls: `• Delaying cooling for CT, transfer or full work-up — every minute above 40 °C worsens brain and organ injury
• Trusting a peripheral thermometer and missing true core hyperthermia
• Giving paracetamol and waiting for it to work
• Overcooling below 38 °C because cooling was not stopped at target
• Missing rhabdomyolysis, DIC and liver injury in the 24–72 h after apparent recovery`,
    sources: `Bouchama A, Knochel JP. Heat stroke. N Engl J Med. 2002;346(25):1978-1988. DOI: 10.1056/NEJMra011089. PMID: 12075060.
Eifling KP, Gaudio FG, Dumke C, et al. Wilderness Medical Society Clinical Practice Guidelines for the Prevention and Treatment of Heat Illness: 2024 Update. Wilderness Environ Med. 2024;35(1 Suppl):112S-127S. DOI: 10.1177/10806032241227924. PMID: 38425235.`
  },
  "electrical-injury": {
    presentation: `Injury depends on voltage, current type (AC vs DC), pathway and contact time — the skin wound badly underestimates deep damage.
High voltage (≥1000 V), lightning, or any transthoracic pathway: risk of arrhythmia, deep muscle necrosis, rhabdomyolysis and compartment syndrome.
Low-voltage household injuries in toddlers are usually minor, but oral commissure burns (cord biting) can bleed days later when the eschar separates.
Lightning: cardiac arrest, tympanic rupture, keraunoparalysis, cataracts (late). Assess ABCDE and the full injury burden, including falls / tetany fractures.`,
    differentials: `• Thermal flame / contact burns with similar surface appearance
• Blunt trauma from fall or being thrown by the current
• Rhabdomyolysis from crush injury, prolonged seizure or heat stroke
• Arrhythmia from other causes (myocarditis, channelopathy, poisoning)
• Compartment syndrome from fracture / crush rather than electrical injury`,
    investigations: `Bedside: continuous ECG monitoring — mandatory for high voltage, transthoracic pathway, loss of consciousness, or abnormal ECG.
Laboratory:
- CK (serial), electrolytes, creatinine, calcium, phosphate, blood gas, potassium
- Urinalysis for myoglobin (dark urine, dipstick blood-positive without red blood cells)
ECG on arrival for all significant exposures; troponin if chest pain / ECG abnormality.
Examine and document entry / exit wounds, neurovascular status of limbs, and compartment firmness — repeat serially.
Imaging for associated trauma (fall / thrown), spine and long bones as indicated; ophthalmology and ENT review after lightning.`,
    treatment: `1. Scene safety first — confirm the power source is off before contact; ABCDE and C-spine caution if thrown / fallen.
2. Cardiac monitoring for at least 24 h if high voltage, transthoracic current, arrest, syncope or ECG abnormality; treat arrhythmias per PALS.
3. Aggressive isotonic fluids for rhabdomyolysis:
- **0.9% saline / balanced crystalloid**
- Start **10–20 mL/kg IV** bolus if shocked, then high-rate maintenance titrated to urine output **≥2 mL/kg/h** until CK is falling and urine clears
4. Treat hyperkalemia and other electrolyte derangement from muscle necrosis per standard protocol; monitor ionized calcium and phosphate.
5. Analgesia: morphine by age. Burn and wound care, tetanus prophylaxis, early burns or plastic surgery referral for deep wounds.
>> Age | Morphine IV, titrated
> [0-0.5] Under 6 months | **0.025–0.05 mg/kg (max 2 mg)** ;; Continuous cardiorespiratory monitoring
> [0.5-] From 6 months | **0.1 mg/kg (max 10 mg)**
6. Serial compartment checks — escalating pain, pain on passive stretch, tense compartments: urgent surgical review for fasciotomy
- Deep electrical injury swells late
7. Alkalinization / mannitol for myoglobinuria only on specialist advice — volume expansion is the priority.
8. Oral commissure burns: warn parents about delayed labial artery bleeding at eschar separation (around 5–14 days) and give direct-pressure first-aid advice.
9. Screen for associated injuries and, in household injuries to young children, consider supervision / safeguarding review.`,
    escalation: `PICU / burns center for high-voltage injury, arrhythmia, rhabdomyolysis with renal impairment, compartment syndrome or large deep burns.
Surgical escalation for fasciotomy, debridement of necrotic muscle, or amputation decisions — involve burn and plastic surgery early.
Nephrology for oliguric renal failure or refractory hyperkalemia from rhabdomyolysis.
Lightning arrest: prolonged resuscitation is indicated.`,
    pitfalls: `• Judging severity by the entry / exit wounds — deep muscle and nerve injury is hidden
• Under-resuscitating rhabdomyolysis and losing renal function — urine output is the target, not a fixed fluid rate
• Discharging a high-voltage / transthoracic exposure without ECG monitoring
• Missing compartment syndrome as edema evolves over 24–48 h
• Forgetting delayed oral commissure bleeding advice after a toddler cord-bite burn`,
    sources: `American Burn Association. Advanced Burn Life Support Provider Manual: 2018 Update. American Burn Association; 2018.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.`
  },
  "organophosphate-poisoning": {
    presentation: `Cholinergic toxidrome from acetylcholinesterase inhibition — agricultural / household insecticide exposure, accidental or deliberate.
SLUDGE / DUMBELS:
- Salivation, Lacrimation, Urination, Defecation, GI cramps, Emesis
- Plus miosis, bronchorrhea, bronchospasm and bradycardia (muscarinic), and fasciculations, weakness, paralysis (nicotinic)
CNS: agitation, seizures, coma. Death is respiratory — bronchorrhea, bronchospasm, central depression and muscle weakness together.
Intermediate syndrome (24–96 h): proximal and respiratory muscle weakness after apparent recovery.
Protect yourself — remove contaminated clothing, avoid secondary exposure`,
    differentials: `• Carbamate poisoning — similar but shorter-acting (spontaneous enzyme reactivation)
• Scorpion envenomation cholinergic phase
• Pontine lesion / opioid poisoning causing miosis (no secretions or fasciculations)
• Guillain–Barré syndrome in delayed weakness presentations
• Sepsis / bronchiolitis mimicking bronchorrhea in infants`,
    investigations: `Bedside: continuous ECG / SpO₂, glucose, pupils, secretion burden, respiratory effort and GCS.
Laboratory: blood gas, electrolytes, creatinine, amylase (pancreatitis occurs), CK; ECG for QT prolongation / arrhythmia.
Red blood cell / plasma cholinesterase levels confirm exposure retrospectively — never delay atropine for results.
Chest radiograph if aspiration suspected; save samples and involve the poison center from the outset.
Document exposure agent, concentration, route, time and estimated amount if known.`,
    treatment: `1. Protect staff (gloves, aprons), remove and bag contaminated clothing, wash skin with soap and water; ABCDE with suction immediately available.
2. Airway / breathing:
- High-flow O₂, aggressive suctioning of secretions
- Intubate early for respiratory failure — use a non-depolarizing blocker (e.g. rocuronium)
- AVOID succinylcholine (blocked plasma cholinesterase prolongs paralysis for hours)
3. Atropine, until the chest is dry:
>> Phase | Dose
> First dose | **0.02–0.05 mg/kg IV (max 2 mg)**
> Every 5 min | **Double** the last dose until bronchorrhea resolves, work of breathing decreases and perfusion recovers
> Then infuse | 10–20% of the loading dose per hour, to effect
- Tachycardia and large pupils are **not** end points.
4. Oxime early, before aging, with the poison center:
- **Pralidoxime 20–50 mg/kg (max 2 g) IV over 15–30 min**, then infusion **10–20 mg/kg/h IV**
- Benefit is greatest within the first hours
5. Seizures / severe agitation, one of:
- **diazepam 0.15–0.2 mg/kg (max 10 mg) IV**
- **lorazepam 0.1 mg/kg (max 4 mg) IV**
- Benzodiazepines are also neuroprotective in OP poisoning. Avoid phenytoin.
6. Hypotension: **0.9% saline 10 mL/kg IV** boluses and vasoactive support as needed; correct hypoxia before treating bradycardia with more atropine alone.
7. Activated charcoal **1 g/kg (max 50 g) PO/NG** only within 1 h and only with a protected airway, on poison center advice.
8. Continue atropine infusion with daily review — premature weaning causes relapse of secretions; monitor for intermediate syndrome weakness for at least 96 h.`,
    escalation: `PICU for any symptomatic OP poisoning — respiratory support, atropine infusion and seizure risk mandate critical care.
Early poison center / toxicology involvement for oxime duration, atropine weaning and intermediate syndrome planning.
Prolonged ventilation planning if intermediate syndrome or OP-induced delayed neuropathy develops; physiotherapy and nutrition support.
Psychiatry and safeguarding assessment after medical clearance for deliberate ingestion.`,
    pitfalls: `• Under-dosing atropine or stopping at pupil dilation — the endpoint is a clear chest and adequate perfusion; total doses can be very large
• Using succinylcholine for intubation and causing hours of paralysis
• Giving pralidoxime as a rapid bolus (laryngospasm / muscle rigidity) or withholding it for cholinesterase results
• Missing the intermediate syndrome — weakness and ventilatory failure 1–4 days later in a child who seemed to recover
• Secondary contamination of staff from clothing / skin`,
    sources: `Eddleston M, Buckley NA, Eyer P, Dawson AH. Management of acute organophosphorus pesticide poisoning. Lancet. 2008;371(9612):597-607. DOI: 10.1016/S0140-6736(07)61202-1. PMID: 17706760.
Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149-e184. DOI: 10.1161/CIR.0000000000001161. PMID: 37721023.`
  },
  "co-methemoglobinemia": {
    presentation: `Carbon monoxide:
- Headache, dizziness, confusion, syncope, seizures, coma
- Whole households / co-sleeping families affected together (faulty heaters, generators, shisha)
- Cherry-red skin is rare and unreliable
Methemoglobinemia:
- Cyanosis unresponsive to oxygen, chocolate-brown blood, low SpO₂ with a normal PaO₂ (the saturation gap)
- After oxidant drugs (local anesthetics, dapsone, nitrites), well water nitrates in infants, or aniline dyes
Both impair oxygen delivery while standard pulse oximetry misleads: it reads carboxyhemoglobin as oxyhemoglobin and plateaus around 85% in significant MetHb.`,
    differentials: `• Cyanotic congenital heart disease / pulmonary cause of hypoxemia
• Sulfhemoglobinemia — does not respond to methylene blue
• Sepsis / shock causing altered consciousness after CO exposure
• Other poisoning causing coma (opioids, sedatives)
• Hemoglobin M / congenital methemoglobinemia in chronic mild cyanosis`,
    investigations: `Co-oximetry on blood gas is mandatory — request carboxyhemoglobin and methemoglobin fractions explicitly; standard calculated saturations are meaningless.
CO: lactate, troponin, ECG (ischemia), CK, glucose; consider CT head if focal signs persist.
MetHb: level as percentage, CBC (hemolysis), G6PD status if known / send sample before methylene blue where possible.
Compare SpO₂ with co-oximeter SaO₂ — the gap is the diagnostic clue.
Exposure history for the whole family; check co-residents and involve environmental / civil defense services for the source.`,
    treatment: `1. ABCDE.
- CO poisoning: **100% oxygen via non-rebreather mask** (or FiO₂ 1.0 if intubated) immediately and continuously — this shortens carboxyhemoglobin half-life from ~4–6 h in air to under 1 h
2. Continue high-flow O₂ until asymptomatic and carboxyhemoglobin normalized (<3–5%); monitor ECG and neurology.
3. Hyperbaric oxygen: discuss with the poison center / hyperbaric unit for any of:
- Coma, seizures, cardiac ischemia or severe acidosis
- Pregnancy
- Very high carboxyhemoglobin
- Indications are qualitative and center-dependent. Do not delay 100% O₂ or transfer stabilization for it.
4. MetHb: remove the oxidant. Treat symptoms, or MetHb above 30% (above 10–20% with anemia, heart or lung disease).
>> Dose | Methylene blue 1%
> First, over 5 min | **1–2 mg/kg IV** (0.1–0.2 mL/kg)
> Second, after 30–60 min if needed | **1 mg/kg IV**
5. Methylene blue cautions:
- Ineffective and hemolytic in G6PD deficiency
- Use high-dose ascorbic acid / supportive care and specialist advice instead; it is itself an oxidant at high doses and interacts with serotonergic drugs
6. Alternative if methylene blue is contraindicated or unavailable:
- Tolonium chloride (toluidine blue) per toxicology advice
- Exchange transfusion for life-threatening refractory cases in small infants
7. Supportive care: transfuse if hemolysis / anemia compromises oxygen delivery; treat seizures with benzodiazepines.
8. Recheck MetHb levels — rebound occurs with long-acting oxidants (e.g. dapsone), requiring repeat dosing / observation.`,
    escalation: `PICU for coma, seizures, ischemia, severe acidosis, or MetHb >30% / symptomatic at any level.
Poison center involvement for all significant cases — hyperbaric decisions, methylene blue alternatives and rebound planning.
Hyperbaric center transfer for selected CO cases as advised; screen and treat affected family members.
Hematology advice for G6PD-deficient or congenital cases.`,
    pitfalls: `• Reassurance from a normal SpO₂ in CO poisoning — pulse oximetry cannot distinguish carboxyhemoglobin
• Treating cyanosis with escalating FiO₂ while missing the saturation gap of methemoglobinemia
• Giving methylene blue in G6PD deficiency — hemolysis without benefit
• Stopping O₂ in CO poisoning as soon as symptoms improve, before carboxyhemoglobin has cleared
• Missing rebound methemoglobinemia from long-acting oxidants after a good initial response`,
    sources: `Weaver LK. Carbon monoxide poisoning. N Engl J Med. 2009.
Osborne AM, Rice S, Seifert K, et al. Out of the blue: cyanosis and methemoglobinemia in a renal transplant patient following phenazopyridine ingestion. Cureus. 2025;17(10):e94820. DOI: 10.7759/cureus.94820. PMID: 41250720. (Image.)
Liu Y, Zhao X, Li W, et al. Case report: methemoglobinemia associated with compound aminopyrine-phenacetin tablets supported by toxicological evidence. Front Pharmacol. 2026;17:1876072. DOI: 10.3389/fphar.2026.1876072. PMID: 42638915. (Images.)
Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149-e184. DOI: 10.1161/CIR.0000000000001161. PMID: 37721023. (methaemoglobinaemia section).`
  },
  "cyanide-poisoning": {
    presentation: `Suspect in smoke inhalation from an enclosed fire with burning plastics or furnishings:
- Soot in the airway
- Altered consciousness
- Severe lactic acidosis out of proportion to burns
Other sources: industrial exposure, nitroprusside infusion (prolonged / high dose), cyanogenic foods / compounds, deliberate ingestion.
Signs:
- Rapid collapse, seizures, coma, cardiovascular instability, bitter-almond odor (unreliably detected)
- Lactate >8–10 mmol/L in a fire victim strongly suggests cyanide toxicity
Cyanide blocks cellular oxygen use — venous blood stays red, tissues cannot extract oxygen. Treat on suspicion; do not wait for levels.`,
    differentials: `• Carbon monoxide poisoning — frequently coexists in smoke inhalation
• Methemoglobinemia causing refractory cyanosis
• Septic / cardiogenic shock with lactic acidosis
• Metformin / salicylate toxicity causing severe lactic acidosis
• Hydrogen sulfide exposure — similar cellular asphyxiant, sewer / industrial settings`,
    investigations: `Blood gas with lactate (serial), co-oximetry for carboxyhemoglobin and methemoglobin in every fire victim.
Electrolytes, creatinine, glucose, CK, troponin, ECG; blood cyanide level if available — result returns far too late to guide treatment.
Assess burn injury, inhalation injury (bronchoscopy where indicated) and trauma alongside the toxicology.
High anion gap metabolic acidosis with hyperlactatemia and normal / high mixed venous saturation supports the diagnosis.
Involve the poison center immediately on suspicion.`,
    treatment: `1. Remove from exposure, staff safety, ABCDE with **100% oxygen** — high-flow O₂ is itself part of antidote therapy.
2. Antidote of choice, especially after smoke: **hydroxocobalamin 70 mg/kg (max 5 g) IV over 15 min**.
- Severe or lasting toxicity: a second dose, with poison center advice.
- Obtain blood samples first if this causes no delay. It colors the blood and disturbs lab tests and co-oximetry.
- Red urine and skin are harmless.
3. Adjunct: **sodium thiosulfate 25% 1.65 mL/kg (max 50 mL) IV** — safe in smoke inhalation and commonly given with hydroxocobalamin.
4. AVOID nitrite-based antidotes (amyl nitrite / sodium nitrite) in smoke inhalation or coexisting CO poisoning
- Induced methemoglobinemia further destroys oxygen-carrying capacity
5. Hypotension: **0.9% saline 10–20 mL/kg IV** boluses and early vasoactive support (epinephrine / norepinephrine infusion) titrated to perfusion.
6. Seizures: **lorazepam 0.1 mg/kg (max 4 mg) IV**; correct severe acidosis as part of shock management.
7. Intubate early for coma, airway burns or refractory shock; anticipate a difficult course if combined CO + cyanide toxicity.
8. Nitroprusside-related toxicity:
- Stop the infusion, give hydroxocobalamin as above
- Prevent by limiting dose / duration and co-infusing thiosulfate per local policy`,
    escalation: `PICU for all suspected cyanide poisoning — antidote, ventilation and vasoactive support are critical care therapies.
Burns center co-referral for fire victims; hyperbaric discussion only via poison center and only if it does not delay antidote / resuscitation (CO co-toxicity).
Repeat lactate and gas trend guides response; persistent severe lactic acidosis after antidote prompts re-dosing discussion with toxicology.
ECMO discussion for refractory cardiogenic shock from combined smoke-inhalation toxicity.`,
    pitfalls: `• Waiting for a cyanide level — treatment is clinical and time-critical
• Using nitrite antidotes in a fire victim with carbon monoxide poisoning
• Attributing a lactate of 10 mmol/L in a fire victim to burns / hypovolemia alone
• Delaying hydroxocobalamin because of its red discoloration or lab interference — warn the laboratory instead
• Forgetting nitroprusside as a cyanide source in your own PICU patient`,
    sources: `Lavonas EJ, Akpunonu PD, Arens AM, et al. 2023 American Heart Association Focused Update on the Management of Patients With Cardiac Arrest or Life-Threatening Toxicity Due to Poisoning. Circulation. 2023;148(16):e149-e184. DOI: 10.1161/CIR.0000000000001161. PMID: 37721023. (cyanide section).
Baud FJ, Barriot P, Toffis V, et al. Elevated blood cyanide concentrations in victims of smoke inhalation. N Engl J Med. 1991;325(25):1761-1766. PMID: 1944484.`
  },
  "serotonin-nms": {
    presentation: `Serotonin syndrome:
- Rapid onset (hours) after starting / increasing a serotonergic drug or an interaction (SSRI + linezolid, tramadol, MAOI, ondansetron combinations)
- Triad of mental state change, autonomic hyperactivity and neuromuscular excitation
Hunter criteria: clonus (spontaneous, inducible or ocular), hyperreflexia (legs > arms), tremor, hypertonia, temperature >38 °C, agitation, diaphoresis.
NMS:
- Slow onset (days) after dopamine blockade (antipsychotics, metoclopramide) or dopamine withdrawal
- Lead-pipe rigidity, bradyreflexia, mutism, fever, very high CK
Both kill by hyperthermia and rhabdomyolysis — temperature control and sedation are the treatment core.`,
    differentials: `• Serotonin syndrome vs NMS — the key distinction (see treatment step 2)
• Malignant hyperthermia — anesthetic trigger, intraoperative / immediate postoperative
• Anticholinergic toxicity — dry skin, absent bowel sounds, no clonus
• Sepsis / meningoencephalitis with fever and rigidity
• Sympathomimetic poisoning (cocaine / amphetamines)
• Thyroid storm; dystonic reaction / oculogyric crisis (no fever, normal reflexes)`,
    investigations: `Bedside: core temperature (continuous), ECG, glucose, focused neuro exam — clonus, reflexes, tone, pupils, bowel sounds, skin (wet vs dry).
Laboratory: CK (serial), electrolytes, creatinine, liver function tests, coagulation, blood gas, lactate, CBC; urinalysis for myoglobin.
Full drug reconciliation — prescribed, over-the-counter, herbal (St John wort) and recreational; ask specifically about recent changes and combinations.
CT head / LP only if infection or structural cause genuinely suspected, after temperature control is underway.
Involve the poison center — both syndromes are clinical diagnoses; drug levels do not confirm them.`,
    treatment: `1. Stop the culprit drug immediately:
- Serotonin syndrome: serotonergic agents
- NMS: dopamine blockers. Restart a withdrawn dopaminergic drug in withdrawal-related NMS
2. Differentiate:
- Clonus + hyperreflexia + hyperactive bowel sounds + rapid onset = serotonin syndrome
- Lead-pipe rigidity + hyporeflexia + slow onset after antipsychotic = NMS
- Treatment overlaps but antidotes differ
3. ABCDE, continuous core temperature
- Benzodiazepine sedation: **lorazepam 0.1 mg/kg (max 4 mg) IV** titrated, or diazepam infusion
- Sedation reduces muscle activity, heat generation and autonomic surge in both syndromes
4. Aggressive cooling for temperature >39 °C: exposure, ice packs, cooled IV fluids and evaporative cooling; target <38.5 °C. Antipyretics do not work.
5. Fluids: **0.9% saline / balanced crystalloid 10–20 mL/kg IV** then titrate to urine output ≥1–2 mL/kg/h for rhabdomyolysis protection.
6. Serotonin syndrome antidote: cyproheptadine **0.25 mg/kg/day** PO/NG, divided every 6–8 h.
>> Age | Daily maximum
> [2-7] 2–6 years | 12 mg/day
> [7-15] 7–14 years | 16 mg/day
- Oral only: crush the tablets. A larger loading dose is a toxicology decision.
- It adds to sedation and cooling. It never replaces them.
7. Severe hyperthermia / rigidity unresponsive to benzodiazepines:
- Intubate and paralyze with a NON-depolarizing agent (avoid succinylcholine — hyperkalemia risk)
- Avoid physical restraint, which worsens hyperthermia and lactic acidosis
8. NMS only, on specialist advice:
- **Dantrolene 1–2.5 mg/kg IV**, repeated by response (total max 10 mg/kg), and/or bromocriptine PO/NG as toxicology advises.
- These drugs are for **severe** NMS.
- ECT is a specialist option when drugs fail.
9. Avoid antipsychotics for agitation in serotonin syndrome, and avoid bromocriptine in serotonin syndrome (it is serotonergic).
- Treat hyperkalemia and DIC complications as they arise`,
    escalation: `PICU for temperature >39 °C, rigidity, reduced GCS, rhabdomyolysis, or need for paralysis / ventilation.
Nephrology for oliguric renal failure from rhabdomyolysis; hematology if DIC develops.
Psychiatry / neurology input before any future rechallenge with the culprit drug class; document allergy / intolerance clearly.
Serotonin syndrome usually resolves within 24 h of stopping the agent (longer for long half-life drugs such as fluoxetine); NMS evolves over days to weeks.`,
    pitfalls: `• Confusing the two syndromes and giving bromocriptine in serotonin syndrome or cyproheptadine alone in NMS
• Using physical restraints or antipsychotics for agitation — both worsen hyperthermia
• Relying on paracetamol for fever that is generated by muscle activity, not a raised set point
• Missing the culprit combination — a stable SSRI plus a new antibiotic (linezolid) or antiemetic
• Stopping at one normal CK — rhabdomyolysis and renal failure evolve over 24–72 h`,
    sources: `Mikkelsen N, Damkier P, Pedersen SA. Serotonin syndrome-A focused review. Basic Clin Pharmacol Toxicol. 2023;133(2):124-129. DOI: 10.1111/bcpt.13912. PMID: 37309284.
Kuhlwilm L, Schönfeldt-Lecuona C, Gahr M, et al. The neuroleptic malignant syndrome-a systematic case series analysis focusing on therapy regimes and outcome. Acta Psychiatr Scand. 2020;142(3):233-241. DOI: 10.1111/acps.13215. PMID: 32659853.
Boyer EW, Shannon M. The serotonin syndrome. N Engl J Med. 2005.
Dunkley EJC, Isbister GK, Sibbritt D, Dawson AH, Whyte IM. The Hunter Serotonin Toxicity Criteria: simple and accurate diagnostic decision rules for serotonin toxicity. QJM. 2003.
Berman BD. Neuroleptic malignant syndrome: a review for neurohospitalists. Neurohospitalist. 2011.`
  },
  "malignant-hyperthermia": {
    presentation: `Pharmacogenetic crisis triggered by volatile anesthetic agents or succinylcholine in a susceptible child (RYR1 / CACNA1S variants)
Usually intraoperative or early postoperative
Earliest sign is unexplained rising end-tidal CO₂ despite increased ventilation, with tachycardia; masseter spasm after succinylcholine is a warning.
Hyperthermia is a LATE sign — do not wait for it. Progresses to rigidity, hyperkalemia, arrhythmia, rhabdomyolysis, DIC and cardiac arrest.
Family history of anesthetic deaths / MH, or personal history of exertional heat illness / rhabdomyolysis, raises suspicion.`,
    differentials: `• Inadequate anesthesia / analgesia causing tachycardia and hypercapnia
• Sepsis presenting perioperatively
• Serotonin syndrome or neuroleptic malignant syndrome
• Thyroid storm; pheochromocytoma crisis
• Equipment failure — exhausted CO₂ absorber, ventilator malfunction mimicking rising EtCO₂`,
    investigations: `Bedside: continuous EtCO₂, core temperature, ECG; call for help and the MH cart immediately — investigations never precede dantrolene.
Laboratory:
- Blood gas (mixed respiratory and metabolic acidosis), potassium, ionized calcium
- CK, serial: it peaks late
- Coagulation and DIC screen, liver function tests, creatinine
Urine color / myoglobin; document peak temperature, EtCO₂ and total dantrolene dose.
After the crisis: referral for MH registry, genetic testing and in-vitro contracture testing per national pathway; counsel the family and issue an MH alert.
Check the anesthetic machine / circuit as a differential only in parallel with treatment.`,
    treatment: `1. STOP the trigger:
- Discontinue volatile agents. No further succinylcholine.
- Change to total IV anesthesia.
- Hyperventilate with **100% oxygen at high fresh gas flows**.
- Insert activated charcoal filters / change circuit per MH protocol.
2. Call for help, declare MH, contact the national MH hotline / on-call service early for real-time advice.
3. **Dantrolene 2.5 mg/kg IV** immediately, as rapidly as possible:
- Repeat every 10–15 min until EtCO₂, heart rate and rigidity fall.
- The total may need to pass **10 mg/kg**. Do not stop because the first dose seems to fail.
- Each 20 mg vial needs 60 mL of sterile water. Put several people on mixing.
4. Active cooling above 38.5 °C: cold IV fluids, ice packs, surface cooling. **Stop at 38–38.5 °C** to avoid overshoot.
5. Treat hyperkalemia:
>> Goal | Give
> Myocardial protection, with ECG changes | **Calcium gluconate 10% 60 mg/kg IV (0.6 mL/kg, max 3 g)**
> Shift K⁺ | **Insulin 0.1 units/kg IV (max 5 units)** ;; with **dextrose 0.5 g/kg (max 25 g)**
> Acidosis | Sodium bicarbonate, by gas and K⁺
6. Acidosis and arrhythmias:
- Sodium bicarbonate **1–2 mmol/kg IV** for severe metabolic acidosis
- Treat arrhythmias per PALS but AVOID calcium channel blockers with dantrolene (hyperkalemia / myocardial depression interaction)
7. Protect kidneys: aggressive fluids to urine output ≥2 mL/kg/h; forced alkaline diuresis per MH protocol advice.
8. After stabilization: dantrolene maintenance **1 mg/kg IV every 4–6 h** (or infusion per protocol) for at least 24 h — it can come back.
9. Admit to PICU, continue monitoring EtCO₂, temperature, potassium and CK for 24–48 h.`,
    escalation: `Immediate senior anesthesiologist + PICU involvement
MH is a team emergency — allocate a dedicated team member to reconstituting dantrolene (reconstitution is slow)
MH hotline / national MH unit advice for refractory cases, recrudescence and family follow-up pathway.
Nephrology for rhabdomyolysis renal failure; hematology for DIC.
All susceptible families: registry registration, alert documentation, and trigger-free anesthetic plan for future procedures.`,
    pitfalls: `• Waiting for fever before treating — hyperthermia is late; rising EtCO₂ is the trigger to act
• Stopping dantrolene after one dose because rigidity persists — keep dosing to clinical endpoints
• Giving verapamil / diltiazem for arrhythmia alongside dantrolene
• Re-exposing the child to triggers at the next anesthetic because the event was not documented / alerted
• Missing recrudescence in the first 24 h after apparent resolution`,
    sources: `Hopkins PM, Girard T, Dalay S, et al. Malignant hyperthermia 2020: Guideline from the Association of Anaesthetists. Anaesthesia. 2021;76(5):655-664. DOI: 10.1111/anae.15317. PMID: 33399225.
Tsutsumi YM, Nagasaka H, Mukaida K, et al. JSA guideline for management of malignant hyperthermia in 2025. J Anesth. 2026;40(1):4-12. DOI: 10.1007/s00540-025-03647-y. PMID: 41504952.
Malignant Hyperthermia Association of the United States (MHAUS). Emergency treatment of malignant hyperthermia: MHAUS treatment protocol and hotline guidance. MHAUS (mhaus.org).
Glahn KPE, Ellis FR, Halsall PJ, et al. Recognizing and treating malignant hyperthermia. Br J Anaesth. 2010.
Glahn KPE, Girard T, Hellblom A, et al. Recognition and management of a malignant hyperthermia crisis: updated 2024 guideline from the European Malignant Hyperthermia Group. Br J Anaesth. 2025;134(1):221-223. DOI: 10.1016/j.bja.2024.09.022. PMID: 39482150. (Newer edition. Only the abstract could be read, so no dose here was changed from it.)`
  },
  "transfusion-reactions": {
    presentation: `Any new symptom during or within 24 h of transfusion is a reaction until proven otherwise — STOP the transfusion first, diagnose second.
Acute hemolytic (ABO incompatibility): fever, flank / infusion-site pain, hypotension, dark urine, DIC — can be fatal within minutes.
Febrile non-hemolytic: fever / rigors without hemolysis. Allergic: urticaria to full anaphylaxis with bronchospasm and hypotension.
TRALI: acute hypoxemia with bilateral infiltrates within 6 h, without fluid overload
TACO: overload with hypertension, raised JVP and pulmonary edema, typically in cardiac or renal patients or after rapid transfusion`,
    differentials: `• TRALI vs TACO — the central distinction in post-transfusion breathlessness (see treatment step 6)
• Sepsis / bacterial contamination of the unit — high fever, rigors, shock (especially platelets stored at room temperature)
• Underlying disease progression (ARDS, pneumonia, cardiac failure) coincident with transfusion
• Anaphylaxis from a drug given at the same time as the transfusion
• Hemolysis from the underlying disease (e.g. sickle cell hyperhemolysis) rather than the unit`,
    investigations: `Clerical check FIRST: patient identity, unit label, compatibility form — most fatal hemolytic reactions are identification errors.
Return the unit and infusion set to the blood bank; do NOT discard them.
Laboratory:
- Repeat type and crossmatch, direct antiglobulin test
- CBC, LDH, bilirubin, haptoglobin, plasma free hemoglobin
- Electrolytes, creatinine, coagulation and DIC screen, blood gas
Chest radiograph and BNP / echo help separate TRALI (normal filling pressures) from TACO (raised); strict fluid balance review.
Cultures from patient and unit if bacterial contamination suspected; report every significant reaction to the blood bank / hemovigilance system.`,
    treatment: `1. STOP the transfusion immediately. Keep IV access with **0.9% saline through NEW infusion set**; ABCDE and call for senior help.
2. Clerical check at the bedside and inform the blood bank urgently — another patient may be at risk from a paired / swapped unit.
3. Acute hemolytic reaction:
- Aggressive fluids **0.9% saline 10–20 mL/kg IV** to maintain urine output ≥1–2 mL/kg/h, treat DIC / hyperkalemia, PICU and hematology involvement
- Vasopressors for refractory shock
4. Anaphylaxis:
- **Epinephrine 0.01 mg/kg (max 0.5 mg) IM** immediately, repeat every 5 min as needed
- Antihistamine and steroids are adjuncts only, never substitutes
5. Febrile non-hemolytic / mild allergic: **paracetamol 15 mg/kg (max 1 g) PO/IV** and / or antihistamine per blood bank advice.
- Restart ONLY if the blood bank confirms a minor reaction and symptoms fully settle.
- Otherwise the unit stays stopped.
6. Breathlessness:
>> Cause | Do
> TACO | Sit up, oxygen, **furosemide 0.5–1 mg/kg (max 40 mg) IV**. Slow or stop further fluids
> TRALI | Oxygen and lung-protective support, CPAP or intubation as needed ;; Diuretics do NOT help and may harm
7. Bacterial contamination: stop unit, cultures, and start broad-spectrum **antibiotics per sepsis pathway** immediately with PICU support.
8. Document fully, complete the hemovigilance report, and inform the family honestly — open disclosure is mandatory for transfusion errors.`,
    escalation: `PICU for hemolytic reaction, anaphylaxis, TRALI, significant TACO, or any reaction with hypotension / hypoxemia.
Hematology or transfusion medicine for:
- Hemolysis work-up
- Future transfusion strategy: washed or phenotyped products
- IgA deficiency in recurrent anaphylactic reactions
TRALI may need full PARDS management including ventilation escalation; TACO with cardiac disease needs cardiology input.
Blood bank leads the laboratory investigation and any look-back to other recipients.`,
    pitfalls: `• Restarting or completing the unit while symptoms are assessed — the first action is always STOP
• Throwing away the unit / infusion set before the blood bank investigates
• Treating TRALI with furosemide, or TACO with escalating ventilation alone — opposite physiology, opposite treatment
• Missing the second patient in a unit-swap clerical error
• Attributing fever during transfusion to the underlying illness without a clerical check`,
    sources: `Soutar R, McSporran W, Tomlinson T, et al. Guideline on the investigation and management of acute transfusion reactions. Br J Haematol. 2023;201(5):832-844. DOI: 10.1111/bjh.18789. PMID: 37211954.
Tinegate H, Birchall J, Stearn A, et al. Guideline on the investigation and management of acute transfusion reactions. Prepared by the BCSH Blood Transfusion Task Force. Br J Haematol. 2012.
National Institute for Health and Care Excellence. Blood transfusion. NICE guideline NG24. 2015.
Serious Hazards of Transfusion (SHOT). Annual SHOT Reports. SHOT, United Kingdom.`
  }
});
