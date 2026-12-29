/* Phase 2 content: Vasoactive, resuscitation, sedation & NMB drugs */
"use strict";
Object.assign(DRUG_CONTENT, {
  "epinephrine-inf": { dosePerKg: 0.1,
    infusion: `Start **0.1 mcg/kg/min**; usual range **0.05–1 mcg/kg/min**, titrated to perfusion, blood pressure and lactate clearance.
Low doses give mainly beta (inotropy/chronotropy) effects; higher doses add alpha vasoconstriction.
Higher rates in arrest-refractory or catecholamine-resistant shock only per attending.
Central access preferred; a dilute peripheral infusion via a large vein is acceptable short-term while central access is secured — monitor the site closely for extravasation.`,
    preparation: `Standardized concentration commonly **0.05–0.1 mg/mL** (e.g. 5–10 mg in 100 mL, or per local standardized chart) in 0.9% sodium chloride or 5% dextrose.
Peripheral infusions should use the more dilute end (0.05 mg/mL) through a large vein; central infusions may use higher concentrations per local policy.
Protect from light where local policy requires; label as a high-alert infusion and run on a dedicated line/lumen where possible.`,
    renal: `No renal dose adjustment — hepatically/plasma metabolized (MAO/COMT) with inactive metabolites; dose is titrated to effect in renal failure.`,
    contraindications: `No absolute contraindication in shock or resuscitation.
Cautions: uncorrected tachyarrhythmia, pheochromocytoma, and extravasation risk with peripheral use.
Correct hypoxia, acidosis and hypovolemia in parallel — response is blunted while these persist.`,
    sideEffects: `Tachycardia and tachyarrhythmias, hypertension, myocardial ischemia at high doses.
Hyperglycemia, hyperlactatemia (beta-2 effect — do not misread as worsening shock alone), hypokalemia.
Extravasation causes tissue necrosis; splanchnic and digital ischemia at high/prolonged doses.`,
    source: `DailyMed: EPINEPHRINE injection — US FDA product label, Fresenius Kabi USA, LLC, label updated 2026.` },
  "norepinephrine": { dosePerKg: 0.1,
    infusion: `Titrate to perfusion and to the individual MAP goal:
>> Phase | Rate
> Start | **0.1 mcg/kg/min**
> Usual | **0.05–1 mcg/kg/min**
> Highest, with the attending | **2 mcg/kg/min**
Predominantly alpha-1 vasoconstriction with modest beta-1 inotropy: selected when low systemic vascular resistance dominates.
In septic shock, evidence is insufficient to prefer norepinephrine or epinephrine as the first agent (SSC 2026).
Central access preferred; dilute peripheral infusion via a large proximal vein is acceptable short-term with close site monitoring.`,
    preparation: `Standardized concentration commonly **0.05–0.1 mg/mL** (e.g. 5–10 mg in 100 mL, or per local standardized chart) in 5% dextrose or 0.9% sodium chloride.
Use the dilute end (0.05 mg/mL) peripherally; higher concentrations centrally per local policy.
High-alert infusion — dedicated line/lumen where possible; do not co-infuse with alkaline solutions (e.g. sodium bicarbonate) in the same line.`,
    renal: `No renal dose adjustment — rapidly metabolized (MAO/COMT) to inactive metabolites; titrate to effect.`,
    contraindications: `No absolute contraindication in distributive shock once hypovolemia is being corrected.
Cautions: uncorrected hypovolemia (worsens tissue ischemia), extravasation, and use in pheochromocytoma without alpha blockade.
Avoid abrupt interruption — rebound hypotension.`,
    sideEffects: `Hypertension, reflex bradycardia, arrhythmias.
Extravasation necrosis (treat with local phentolamine per local policy).
Peripheral, splanchnic and renal ischemia at high/prolonged doses; hyperglycemia.`,
    source: `DailyMed: NOREPINEPHRINE BITARTRATE injection — US FDA product label, Gland Pharma Limited, revised 2023.` },
  "dopamine": { dosePerKg: 10,
    infusion: `Usual range **5–20 mcg/kg/min**; **10 mcg/kg/min** is a typical starting rate, titrated to perfusion and blood pressure.
Effects are dose-related but overlap in children: beta inotropy predominates at mid-range doses, alpha vasoconstriction at higher doses.
Note: Surviving Sepsis Campaign (Children, 2026) prefers epinephrine or norepinephrine over dopamine where available; dopamine remains an option when those are not available or for bradycardic shock.`,
    preparation: `Standardized concentration commonly **1.6 mg/mL** (e.g. 160 mg in 100 mL, or per local standardized chart) in 0.9% sodium chloride or 5% dextrose.
Central access preferred; short-term peripheral use via a large vein with close site monitoring.
High-alert infusion; incompatible with alkaline solutions in the same line.`,
    renal: `No renal dose adjustment — metabolized by MAO/COMT to inactive metabolites.
There is no renal-protective ("renal dose") dopamine — low-dose dopamine does not prevent or treat acute kidney injury and should not be used for that purpose.`,
    contraindications: `Avoid in pheochromocytoma and in uncorrected ventricular fibrillation / tachyarrhythmias.
Cautions: hypovolemia (correct in parallel), and extravasation risk.
Use with care in cardiogenic shock with tachycardia — epinephrine or dobutamine/milrinone may be preferred per attending.`,
    sideEffects: `Tachycardia and tachyarrhythmias (more arrhythmogenic than epinephrine/norepinephrine), hypertension.
Extravasation necrosis, digital/gangrenous ischemia at high doses.
Suppresses pituitary hormones with prolonged use; hyperglycemia.`,
    source: `DailyMed: DOPAMINE HYDROCHLORIDE injection — US FDA product label, Hospira, Inc., label updated 2026.` },
  "dobutamine": { dosePerKg: 10,
    infusion: `Usual range **2.5–20 mcg/kg/min**; **10 mcg/kg/min** is a typical working rate, titrated to cardiac output, perfusion and filling pressures.
Predominantly beta-1 inotrope with beta-2 vasodilation — suited to cardiogenic / low cardiac output shock with adequate or hypertension.
May drop blood pressure if the child is hypovolemic or vasodilated; combine with a vasopressor per attending in that case.`,
    preparation: `Standardized concentration commonly **1–2 mg/mL** (e.g. 250 mg in 250 mL, or per local standardized chart) in 0.9% sodium chloride or 5% dextrose.
Can be given peripherally short-term via a large vein; central access preferred for prolonged/high-dose use.
High-alert infusion; pink discoloration of solution does not indicate loss of potency.`,
    renal: `No renal dose adjustment — hepatically conjugated to inactive metabolites; titrate to effect.`,
    contraindications: `Avoid in obstructive physiology where inotropy/vasodilation worsens the gradient (e.g. severe dynamic LVOT obstruction / hypertrophic obstructive cardiomyopathy) unless directed by a attending/cardiologist.
Cautions: hypovolemia, tachyarrhythmias, hypotension.`,
    sideEffects: `Tachycardia and ectopy/arrhythmias, hypotension from vasodilation.
Increased myocardial oxygen demand — ischemia risk in compromised myocardium.
Hypokalemia, hyperglycemia; tolerance (tachyphylaxis) with prolonged use.`,
    source: `DailyMed: DOBUTAMINE injection — US FDA product label, Hospira, Inc., label updated 2024.` },
  "milrinone": { dosePerKg: 0.5,
    infusion: `Usual infusion range **0.33–0.75 mcg/kg/min**; **0.5 mcg/kg/min** is a typical starting rate, titrated to cardiac output and blood pressure.
Phosphodiesterase-3 inhibitor: inotropy, lusitropy and systemic/pulmonary vasodilation ("inodilator") — used in low cardiac output syndrome, post-cardiac surgery, and pulmonary hypertension with RV dysfunction.
**Do NOT give a loading bolus in shock.** If a loading dose is used at all in a euvolemic, normotensive child: **25–50 mcg/kg slowly over 30–60 min** with caution and attending direction, because of vasodilatory hypotension.
Onset and offset are slow (half-life hours, longer in renal failure) — changes take time to wash out.`,
    preparation: `Standardized concentration commonly **0.2 mg/mL** (e.g. 20 mg in 100 mL, or per local standardized chart) in 0.9% sodium chloride or 5% dextrose.
Central access preferred; peripheral use short-term via a large vein per local policy.
Do not mix with furosemide in the same line (precipitates).`,
    renal: `**Renally cleared — reduce the dose in renal impairment** and expect a prolonged effect after stopping.
In significant renal impairment use the low end of the range (e.g. start 0.25–0.33 mcg/kg/min) and titrate slowly per attending; accumulation causes prolonged vasodilation and hypotension.`,
    contraindications: `Avoid in hypotensive or hypovolemic shock without vasopressor support and attending direction.
Cautions: severe obstructive valvular disease, arrhythmias, thrombocytopenia, renal impairment.`,
    sideEffects: `Hypotension (vasodilation) — the most common adverse effect, especially with a loading dose or renal impairment.
Tachyarrhythmias including ventricular ectopy, headache.
Thrombocytopenia with prolonged use; hypokalemia.`,
    source: `DailyMed: MILRINONE LACTATE injection — US FDA product label, Hospira, Inc., label updated 2025.` },
  "vasopressin": { dosePerKg: 0.001,
    infusion: `Usual range **0.0005–0.002 units/kg/min**; **0.001 units/kg/min** is a typical starting rate.
V1-receptor vasoconstrictor used as an adjunct in catecholamine-resistant vasodilatory (septic) shock, post-cardiotomy vasoplegia, and in pulmonary hypertension where systemic pressure must be raised without raising PVR as much.
Dose is usually NOT titrated minute-to-minute like catecholamines; adjust in small steps per attending and wean catecholamines first where appropriate.`,
    preparation: `Standardized dilute concentration per local chart (commonly prepared as units/mL, e.g. 20 units in 100 mL = 0.2 units/mL, in 0.9% sodium chloride or 5% dextrose).
Central access preferred; high-alert infusion on a dedicated line/lumen where possible.
Check the units on the prescription carefully — confusion between units and milliunits is a recognized error.`,
    renal: `No renal dose adjustment — metabolized by tissue vasopressinases (liver/kidney) with a short half-life; titrate to effect.
Note its separate antidiuretic (V2) effect: urine output may fall and sodium must be monitored.`,
    contraindications: `No absolute contraindication as an adjunct in refractory vasodilatory shock.
Cautions: hyponatremia / water retention, ischemic heart or bowel, digital ischemia, and extravasation.
Use with care where cardiac output is dependent on afterload being low (severe myocardial dysfunction) — per attending.`,
    sideEffects: `Hyponatremia and water retention (V2 effect), decreased urine output.
Splanchnic, digital and myocardial ischemia at higher doses; skin necrosis with extravasation.
Bradycardia, hypertension; rebound hypotension if stopped abruptly after prolonged use.`,
    source: `DailyMed: VASOSTRICT (vasopressin injection) — US FDA product label, Par Health USA, LLC, label updated 2026.` },
  "epinephrine-bolus": { dosePerKg: 0.01,
    infusion: `In cardiac arrest: **0.01 mg/kg IV/IO (0.1 mL/kg of 0.1 mg/mL = 1:10,000 solution), max 1 mg**, repeated every **3–5 min** during CPR (AHA PALS).
Give as early as possible in non-shockable rhythms; follow with a flush and continue high-quality CPR.
Endotracheal dosing is unreliable and not recommended when IV/IO access is available (if used, 0.1 mg/kg of 1 mg/mL per PALS).
Not in arrest:
>> Use | Dose
> Anaphylaxis, first line | IM **0.01 mg/kg** of 1 mg/mL (max 0.5 mg)
> Falling BP before arrest | Small IV boluses, about 1 mcg/kg, by experts only`,
    preparation: `Use the **0.1 mg/mL (1:10,000)** prefilled syringe / ampoule for IV/IO arrest dosing: dose volume = **0.1 mL/kg**.
Do not confuse with the **1 mg/mL (1:1,000)** ampoule used for IM anaphylaxis and nebulization — a tenfold error is a well-recognized error; verify the concentration aloud before preparation.
Prepare and label at the start of every resuscitation.`,
    renal: `No renal dose adjustment — single resuscitation doses are given regardless of renal function.`,
    contraindications: `**No absolute contraindication in cardiac arrest.**
Cautions outside arrest: tachyarrhythmias, severe hypertension, pheochromocytoma — use titrated expert dosing, never a full arrest bolus, in a perfusing child.`,
    sideEffects: `Tachycardia, severe hypertension and arrhythmias after ROSC, myocardial ischemia.
Hyperglycemia, hyperlactatemia, hypokalemia.
Extravasation necrosis; dosing and concentration errors are the main source of harm.`,
    source: `DailyMed: EPINEPHRINE injection, 1 mg/10 mL (0.1 mg/mL) prefilled syringe — US FDA product label, Henry Schein, Inc., label updated 2026. Arrest dosing as stated follows AHA PALS.` },
  "adenosine": { dosePerKg: 0.1,
    infusion: `SVT, each as a rapid IV bolus (AHA PALS; Harriet Lane 2026):
>> Dose | Amount
> First | **0.1 mg/kg, max 6 mg**
> Second | **0.2 mg/kg, max 12 mg**
> Third | **0.3 mg/kg, max 12 mg**
Give as fast as possible intravenously closest to the heart, immediately followed by a rapid saline flush and limb elevation — the half-life is under 10 seconds.
Record a continuous ECG/rhythm strip during administration; have resuscitation equipment ready.
Not an infusion drug; slow injection is ineffective because of rapid metabolism.`,
    preparation: `Supplied as **3 mg/mL** solution; prepare the calculated dose plus a separate saline flush syringe (two-syringe or stopcock technique) before giving.
Use a large proximal vein (antecubital preferred); a central line shortens transit time but the dose is unchanged.
Dose may need to be higher in children taking theophylline/caffeine, and lower in those on dipyridamole or with a transplanted (denervated) heart — per attending/cardiology.`,
    renal: `No renal dose adjustment — rapidly taken up by red blood cells and endothelium and deaminated; effect is independent of renal or hepatic function.`,
    contraindications: `Avoid in second/third-degree AV block or sick sinus syndrome without a pacemaker, and in known adenosine hypersensitivity.
Cautions: asthma (can provoke bronchospasm — cardiology/attending decision in SVT), wide-complex or irregular tachycardias where the diagnosis is uncertain (seek cardiology advice; adenosine can precipitate VF in pre-excited AF).`,
    sideEffects: `Transient flushing, chest tightness, dyspnea, sense of impending doom — inform the conscious child and family in advance.
Brief asystole/high-grade AV block, hypotension.
Bronchospasm; may unmask pre-excitation. Effects usually resolve within seconds.`,
    source: `DailyMed: ADENOSINE injection, USP (3 mg/mL) — US FDA product label, Sagent Pharmaceuticals.` },
  "amiodarone": { dosePerKg: 5,
    infusion: `**5 mg/kg per dose, max 300 mg/dose; max 15 mg/kg/day.**
In VF / pulseless VT: give as an IV/IO bolus during CPR (after the third shock per PALS); may repeat up to 3 doses in total, later doses max 150 mg.
For perfusing tachyarrhythmias (e.g. SVT/VT with pulses): give the same dose slowly **over 20–60 min** to avoid hypotension, with cardiology/attending input.
A maintenance infusion of 5–15 mcg/kg/min may follow with cardiology; monitor ECG, BP and QTc throughout.`,
    preparation: `Standard ampoules **150 mg/3 mL (50 mg/mL)**; dilute in 5% dextrose (not 0.9% sodium chloride for infusion, per product literature) to a concentration per local chart.
Central access preferred for infusions (phlebitis peripherally); use an in-line filter where local policy requires.
Incompatible with many drugs in the same line — check before co-infusion.`,
    renal: `No renal dose adjustment — hepatically metabolized (CYP3A4) with a very long half-life; not dialyzable.
In hepatic impairment, reduce maintenance dosing and monitor closely per attending (loading dose in arrest is unchanged).`,
    contraindications: `**No absolute contraindication in VF/pulseless VT arrest.**
Cautions in perfusing rhythms: cardiogenic shock/hypotension, marked bradycardia or AV block, prolonged QT, severe hepatic impairment.
Many interactions (raises digoxin, warfarin and phenytoin levels; additive QT prolongation and bradycardia with other agents).`,
    sideEffects: `Hypotension (rate-related, from the diluent) — slow the infusion in perfusing rhythms; bradycardia and AV block; QT prolongation.
With longer use: thyroid dysfunction, hepatic injury, pulmonary toxicity, corneal deposits.
Phlebitis peripherally; extravasation injury.`,
    source: `DailyMed: AMIODARONE HYDROCHLORIDE injection — US FDA product label, Fresenius Kabi USA, LLC, label updated 2025. Pediatric arrest dosing as stated follows AHA PALS.` },
  "fentanyl": { dosePerKg: 1,
    infusion: `>> Route | Dose
> Bolus, slowly | **1 mcg/kg** IV, range 0.5–2 ;; Repeat to effect
> Infusion | **1–3 mcg/kg/h** ;; Up to 5 mcg/kg/h for deep sedation during ventilation
Preferred opioid in hemodynamic instability and raised ICP (minimal histamine release).
Tolerance and dependence develop within days — plan weaning after prolonged use (typically > 5 days).`,
    preparation: `Standard ampoules **100 mcg/2 mL (50 mcg/mL)**; for infusion commonly diluted to a standardized concentration per local chart (e.g. 1000 mcg in 50 mL = 20 mcg/mL) in 0.9% sodium chloride or 5% dextrose.
High-alert controlled drug — independent double-check of dose and pump programming.
Have naloxone and airway support available whenever boluses are given to a non-ventilated child.`,
    renal: `No dose adjustment for single boluses; metabolites are inactive, so fentanyl is the preferred opioid in renal impairment.
With prolonged infusions in renal failure, still titrate to effect and monitor for accumulation of parent drug with hepatic dysfunction.`,
    contraindications: `No absolute contraindication in the monitored PICU setting.
Cautions: non-ventilated child without immediate airway support, raised ICP without ventilation, severe hepatic impairment, and concurrent sedatives (synergistic respiratory depression).`,
    sideEffects: `Respiratory depression and apnea (dose/rate related); **chest wall rigidity** with rapid large boluses — treat by stopping, ventilating, and giving naloxone and/or a neuromuscular blocker per attending.
Bradycardia and mild hypotension, nausea/vomiting, ileus, urinary retention.
Tolerance, dependence and withdrawal with prolonged infusion.`,
    source: `DailyMed: FENTANYL CITRATE injection — US FDA product label, Hospira, Inc.` },
  "midazolam": { dosePerKg: 0.1,
    infusion: `>> Route | Dose
> Bolus | **0.1 mg/kg** IV, range 0.05–0.1 ;; Max commonly 5 mg a dose, per local policy
> Infusion | **0.05–0.2 mg/kg/h** to a sedation score, lowest effective rate
Accumulates with prolonged infusion (context-sensitive half-life lengthens) — daily review, consider sedation interruption/weaning per unit protocol, and expect delayed awakening after long infusions.
Also used IV/buccal/intranasal for seizures per local status epilepticus protocol (separate dosing).`,
    preparation: `Verify the ampoule concentration:
>> Ampoule | Concentration
> 5 mg in 5 mL | **1 mg/mL**
> 10 mg in 2 mL | 5 mg/mL
- Infusion: dilute to the unit standard concentration in 0.9% sodium chloride or 5% dextrose.
High-alert controlled drug — independent double-check.
Flumazenil is rarely appropriate in PICU (seizure/withdrawal risk) — reversal is by stopping the drug and supporting the airway, per attending.`,
    renal: `**Caution: the active metabolite (1-hydroxymidazolam glucuronide) accumulates in renal failure**, causing prolonged sedation — reduce infusion rate, review daily, and expect delayed awakening.
Also accumulates in hepatic failure and with CYP3A4 inhibitors (e.g. macrolides, azole antifungals); reduce dose in hepatic impairment.`,
    contraindications: `No absolute contraindication in the monitored, ventilated PICU patient.
Cautions: non-ventilated child without airway support, acute narrow-angle glaucoma (product literature), severe hepatic impairment, and known benzodiazepine hypersensitivity.`,
    sideEffects: `Respiratory depression/apnea and hypotension, especially with opioids or in hypovolemia.
Paradoxical agitation, tolerance, dependence and benzodiazepine withdrawal (agitation, tremor, seizures) after prolonged use — wean gradually.
Prolonged sedation from metabolite accumulation in renal/hepatic failure.`,
    source: `DailyMed: MIDAZOLAM injection — US FDA product label, Hospira, Inc., revised 2024.` },
  "morphine": { dosePerKg: 0.1,
    infusion: `>> Route | Dose
> Bolus | **0.1 mg/kg** IV ;; 0.05–0.1 mg/kg if opioid-naive or unstable. Repeat to effect
> Infusion | **10–30 mcg/kg/h** (0.01–0.03 mg/kg/h)
Oral/enteral morphine is used for weaning and step-down analgesia per unit protocol.
Plan tapering after prolonged use to avoid withdrawal (monitor with a validated withdrawal score).`,
    preparation: `Verify the concentration: ampoules are commonly **10 mg/mL**, and 1 mg/mL also exists.
- Infusion: dilute to the unit standard concentration in 0.9% sodium chloride or 5% dextrose. For example, 50 mg in 50 mL is 1 mg/mL.
High-alert controlled drug — independent double-check of dose and pump settings.
Have naloxone available for a non-ventilated child receiving boluses.`,
    renal: `**Reduce the dose in renal impairment** — the active metabolite morphine-6-glucuronide (M6G) accumulates and causes prolonged sedation and respiratory depression.
Use smaller boluses / lower infusion rates with longer intervals, or switch to fentanyl, per attending. No adjustment needed for a single small bolus.`,
    contraindications: `No absolute contraindication in the monitored PICU setting.
Cautions: respiratory depression without airway support, ileus/GI obstruction, raised ICP in the non-ventilated child, severe hepatic impairment, and hemodynamic instability (histamine release) — fentanyl may be preferred there.`,
    sideEffects: `Respiratory depression, sedation, nausea/vomiting, constipation/ileus, urinary retention, pruritus.
Hypotension and bradycardia (histamine release, worse with rapid bolus).
Tolerance, dependence and withdrawal with prolonged use; metabolite accumulation in renal failure.`,
    source: `DailyMed: MORPHINE SULFATE injection — US FDA product label, Hospira, Inc., revised 2021.` },
  "ketamine": { dosePerKg: 1.5,
    infusion: `>> Use | Dose
> RSI, IV | **1.5 mg/kg**, range 1–2
> Procedural sedation, IV | **1 mg/kg** over 60 s, then 0.5 mg/kg as required
> No IV access, IM | 4 mg/kg once, repeat 2–4 mg/kg after 10–15 min
> Sedation during mechanical ventilation | **0.1–0.5 mg/kg/h**, added to another drug
> Severe asthma | Load 0.5–1 mg/kg ;; Then **0.5–2 mg/kg/h**, with a benzodiazepine for emergence
Dissociative agent: maintains airway reflexes and blood pressure better than most sedatives, but apnea still occurs — full monitoring and airway skills are mandatory.`,
    preparation: `Standard ampoules commonly **10 mg/mL** or **50 mg/mL** — check the concentration; the 50 mg/mL vial is a recognized source of tenfold errors.
For infusion dilute to a standardized concentration per local chart in 0.9% sodium chloride or 5% dextrose.
Draw up an antisialagogue (e.g. glycopyrrolate) and a benzodiazepine where local procedural protocol requires them.`,
    renal: `No renal dose adjustment for single boluses; the active metabolite norketamine is renally excreted, so with prolonged infusions in renal failure titrate to effect and monitor for prolonged sedation.
Reduce dose in significant hepatic impairment (hepatic metabolism).`,
    contraindications: `Cautions rather than absolutes in modern PICU practice: raised ICP is no longer an absolute contraindication, but use per attending with controlled ventilation and normocapnia.
Avoid where increased secretions/sympathetic surge would be harmful without cover: severe hypertension, aortic dissection/aneurysm, acute globe injury (raised intraocular pressure), and active psychosis.
Laryngospasm risk is higher in infants and with airway procedures/secretions.`,
    sideEffects: `Emergence phenomena (hallucinations, agitation) — less in children, reduced by benzodiazepines; hypersalivation.
Laryngospasm and apnea (uncommon but real), transient nystagmus, vomiting.
Hypertension and tachycardia; may cause hypotension in the catecholamine-depleted critically ill child (direct myocardial depression unmasked).`,
    source: `DailyMed: KETALAR (ketamine hydrochloride) injection — US FDA product label, Henry Schein, Inc. (repackaged label), label updated 2026.` },
  "rocuronium": { dosePerKg: 1.2,
    infusion: `>> Use | Dose
> RSI | **1.2 mg/kg** IV, onset about 60 s
> Standard intubation | **0.6 mg/kg** IV, onset 1–2 min
> Repeat bolus | 0.15–0.3 mg/kg, per local practice
> Infusion | **0.3–0.6 mg/kg/h**, to 1–2 twitches
- One dose lasts 30–60 min, longer in infants and in hepatic or renal failure.
- Provide sedation and analgesia first: neuromuscular blockade masks pain and seizures. Use the lowest effective rate and review daily.`,
    preparation: `Standard ampoules **50 mg/5 mL (10 mg/mL)**; for infusion dilute to a standardized concentration per local chart (e.g. 200 mg in 100 mL) in 0.9% sodium chloride or 5% dextrose.
Store refrigerated per product literature; label clearly as a neuromuscular blocker (a never-event risk if given to a non-ventilated patient).
**Reversal with sugammadex**, per product literature or attending:
>> Block | Dose
> Moderate | 2 mg/kg
> Deep | 4 mg/kg
> Immediately, after an RSI dose | **16 mg/kg**
- Neostigmine reverses only a shallow block.`,
    renal: `Single intubating dose: no adjustment.
- Renal or hepatic failure reduces clearance and prolongs blockade.
- Infusion: use the lowest range, extend intervals and monitor train-of-four.`,
    contraindications: `Known hypersensitivity to rocuronium or other aminosteroid blockers; no absolute contraindication for RSI in a child who needs a secured airway.
Cautions: difficult airway where awakening is the rescue plan (consider sugammadex availability), burns/denervation states, neuromuscular disease, hepatic or renal impairment (prolonged block).`,
    sideEffects: `Prolonged paralysis (especially with infusions, organ failure, steroids and aminoglycosides — critical illness myopathy risk).
Anaphylaxis (rocuronium isamong the most common NMB causes), transient tachycardia/hypertension at RSI doses.
Awareness if sedation is inadequate — never give neuromuscular blockade without sedation and analgesia.`,
    source: `DailyMed: ROCURONIUM BROMIDE injection — US FDA product label, Civica, Inc., label updated 2025.` }
});
