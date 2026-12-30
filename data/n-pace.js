"use strict";
/* Temporary pacing with an external generator: set-up, threshold tests, faults, scenarios, removal. The figures are in js/pacewave.js.
   Numbers follow the pediatric sources first (Batra 2008, Critical Heart Disease ch. 27, Manual of Pediatric Cardiac Care, Glasgow and Dublin children's hospitals). */
(function () {
  addPath("temporary-pacing", "cardiovascular", "Temporary Pacing: External Pacemaker", "epiInf epiArrest atro", {
    presentation: `**Pace for:**
- AV block with low cardiac output, or after cardiac surgery
- Sinus node dysfunction or slow junctional rhythm with low output
- Loss of AV synchrony: JET slow enough to be overdriven
- Reentrant atrial tachycardia: rapid atrial pacing
- Bradycardia-dependent polymorphic ventricular tachycardia
**Pacing-dependent** means no adequate rhythm when pacing stops. Label the bed and the handover.`,
    differentials: `>> Finding | Think of
> Spikes, no pulse | Failure to capture
> No spikes, slow rate | Failure to pace, or oversensing
> Spikes among intrinsic beats | Undersensing: risk of R-on-T
> P waves without QRS after atrial spikes | Crosstalk, or no ventricular capture
> Wide complex tachycardia in DDD | Pacemaker-mediated tachycardia, tracked atrial tachycardia, or ventricular tachycardia
> Sudden halving of the paced rate | 2:1 block at the tracking limit
> New high threshold | Wire migration, effusion, hyperkalemia, acidosis, hypoxia, antiarrhythmic drug`,
    investigations: `**Before connecting:** 12-lead ECG, atrial wire ECG, operation note for the type and number of wires.
**Blood:** potassium, magnesium, ionized calcium, blood gas, lactate.
**Chest radiograph** for wire position. **Echocardiography** if the threshold rises or capture is lost: pericardial effusion.
**Every day:** underlying rhythm, sensing threshold, capture threshold, rhythm strip.`,
    treatment: `1. **No cardiac output:** CPR. Press the emergency key: DOO at maximum output. Confirm a pulse
2. **Program before connecting.** Power-on values are adult values. New battery, second generator, spare cables and defibrillator at the bedside
3. **Identify the wires** from the operation note and labels. Atrial: usually right of the sternum. Ventricular: left
4. **Select the mode:** AAI with intact AV conduction, DDD in AV block, VVI without reliable atrial wires
5. **Set the rate:** infant 120–150/min, child 80–120/min, then adjust to arterial pressure and lactate
6. **Set the output:** start at 10 mA in each paced chamber. No capture: increase, up to 20 mA atrial and 25 mA ventricular
7. **Set the sensitivity:** ventricular 2 mV, atrial 0.5 mV
8. **DDD:** AV delay 100–140 ms, shorter above 140–150/min. Upper rate above the highest expected sinus rate
9. **Confirm mechanical capture:** one arterial or pulse oximeter wave for every spike
10. **Test both thresholds,** then set output at least 2 × capture threshold and sensitivity at half of the sensing threshold
11. **Lock the generator.** ECG low-rate alarm 10/min below the paced rate, pulse rate from the arterial line or pulse oximeter
12. **Document** mode, rate, outputs, sensitivities, AV delay, thresholds and underlying rhythm`,
    escalation: `**Cardiac surgery and electrophysiology now:**
- Capture threshold above 10 mA, above half of the maximum output, or rising every day
- Ventricular sensing threshold below 2 mV
- Any loss of capture in a pacing-dependent child
- Ventricular tachycardia or fibrillation during pacing
**Arrange a second route before the first one fails:** transcutaneous pads on, transvenous or new epicardial wires planned.
**AV block for 7–10 days after surgery:** permanent pacemaker.
Low output despite pacing and drugs: ECMO team.`,
    pitfalls: `• Accepting the ECG rate as proof of capture. The monitor can count spikes as QRS complexes.
• Raising the mV value to make the generator more sensitive. A **lower** number is more sensitive.
• Disconnecting the cable to look for the underlying rhythm.
• Asynchronous mode with an intrinsic rhythm: R-on-T and ventricular fibrillation.
• AAI in high-grade AV block.
• Changing the generator or battery without programming the spare first.
• Leaving pacing on with unreliable sensing when the child does not need it.`,
    sources: `Batra AS, Balaji S. Post operative temporary epicardial pacing: when, how and why? Ann Pediatr Cardiol. 2008;1(2):120-125. DOI: 10.4103/0974-2069.43877. PMID: 20300253.
Ungerleider RM, Meliones JN, McMillan KN, et al, eds. Critical Heart Disease in Infants and Children. 3rd ed. Elsevier; 2019. Chapter 27, Arrhythmias and Pacing.
Yelbuz TM, Bin-Moallim MA, Husain WJM, et al, eds. Manual of Pediatric Cardiac Care. 2nd ed. Springer Singapore; 2024. Volume I, Pacemaker; Volume II, Management of Pacing Wires.
Gillham MJ, Barr TM. Temporary epicardial pacing after cardiac surgery. BJA Educ. 2023;23(9):337-349. DOI: 10.1016/j.bjae.2023.05.003. PMID: 37600212. (Adults: threshold tests, modes, faults.)
Waqanivavalagi SWFR. Temporary pacing following cardiac surgery: a reference guide for surgical teams. J Cardiothorac Surg. 2024;19(1):115. DOI: 10.1186/s13019-024-02619-9. PMID: 38468357. (Adults.)
NHS Greater Glasgow and Clyde, Paediatric Guidelines. Temporary epicardial pacing after cardiac surgery. (Last reviewed 2011; its review date has passed.)
Children's Health Ireland at Crumlin. Nursing guidelines for the care of a child with a temporary external pacemaker, version 3. 2020.
Reade MC. Temporary epicardial pacing after cardiac surgery: a practical review. Part 2. Anaesthesia. 2007;62(4):364-373. DOI: 10.1111/j.1365-2044.2007.04951.x. PMID: 17381573. (Abstract read.)
Peters B, Miera O, Ewert P, et al. Feasibility of customised unipolar conversion using bipolar temporary pacing wires in patients after surgical repair of congenital heart disease. Cardiol Young. 2014;24(4):610-615. DOI: 10.1017/S1047951113000802. PMID: 23962738. (Abstract read.)
Robinson JA, Leclair G, Escudero CA. Pacing in pediatric patients with postoperative atrioventricular block. Card Electrophysiol Clin. 2023;15(4):401-411. DOI: 10.1016/j.ccep.2023.06.008. PMID: 37865514. (Abstract read: permanent pacing after 7–10 days.)
Eich C, Bleckmann A, Schwarz SKW. Percussion pacing: an almost forgotten procedure for haemodynamically unstable bradycardias? Br J Anaesth. 2007;98(4):429-433. DOI: 10.1093/bja/aem007. PMID: 17327252.
Lasa JJ, Dhillon GS, Duff JP, et al. Part 8: Pediatric Advanced Life Support: 2025 American Heart Association and American Academy of Pediatrics Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2025;152(16 Suppl 2):S479-S537. DOI: 10.1161/CIR.0000000000001368. PMID: 41122885.
Starting rates, starting sensitivities, PVARP and upper rate values are usual practice. Follow the manual of your generator.`,
    extra: [
      ["pmode", "Mode for each situation", `>> Situation | Mode and settings
> Sinus bradycardia, AV conduction intact | **AAI** at the target rate
> Slow junctional rhythm: Glenn, Fontan, atrial surgery | **AAI** 10–20/min above the junctional rate
> Complete AV block, both wires working | **DDD**, rate as backup, AV delay 100–140 ms
> Complete AV block, atrial wire not sensing | **VVI**. DVI where available keeps AV synchrony
> Intermittent AV block, good sinus rate | **VVI backup**, at least 20/min below the intrinsic rate
> JET below about 170/min, AV conduction intact | **AAI** 10–20/min above the junctional rate
> Atrial flutter or fibrillation with AV block | **VVI or DDI**: no tracking
> Pacing-dependent, surgical diathermy | **DOO or VOO** during diathermy only
> No output, cause unknown | **Emergency key**: DOO, maximum output`],
      ["pctl", "Controls and starting values", `>> Control | Start, then adjust
> **Rate** | Infant 120–150/min, child 80–120/min ;; Up to 200/min may be needed
> **Atrial output** | 10 mA ;; Then at least 2 × threshold. Maximum usually 20 mA
> **Ventricular output** | 10 mA ;; Then at least 2 × threshold. Maximum usually 25 mA
> **Atrial sensitivity** | 0.5 mV ;; Then half of the sensing threshold
> **Ventricular sensitivity** | 2 mV ;; Then half of the sensing threshold
> **AV delay** | 100–140 ms ;; Best arterial pressure decides
> **PVARP** | Automatic value of the generator ;; Lengthen for pacemaker-mediated tachycardia, shorten for 2:1 block
> **Upper rate** | Above the highest expected sinus rate ;; Must be below 60,000 ÷ (AV delay + PVARP)
---
Output below 5 mA leaves little margin. Several children's hospitals keep a minimum of 10 mA.`],
      ["ptest", "Threshold tests, once a day", `Child stable, normal potassium and temperature. Second person at the bedside, defibrillator and spare generator ready, arterial line or pulse oximeter visible.
### Underlying rhythm
1. Reduce the rate gradually over minutes, or use the pause key.
2. Pressure falls, or no rhythm at the minimum safe rate: return to the previous rate. **Pacing-dependent: no sensing test.**
### Sensing threshold
1. Rate 20/min below the intrinsic rate. Output 0.1 mA. Test the ventricular wire first.
2. Raise the mV value until the pace light flashes: sensing is lost.
3. Lower the mV value until the sense light flashes with every beat. This is the threshold.
4. Set **half** of it. Restore the output.
- Ventricular threshold below 2 mV, or atrial below 1 mV: sensing is unreliable
### Capture threshold
1. Rate 10–20/min above the intrinsic rate. Pacing-dependent: leave the rate.
2. Lower the output slowly until a spike has no QRS and no arterial wave.
3. Increase at once until every spike captures. This is the threshold.
4. Set **at least 2 ×** this value.
- Threshold above 10 mA: the wire is likely to fail`],
      ["pfix", "Troubleshooting", `**First the child:** pulse, arterial wave, SpO₂. No output: CPR and the emergency key. Then find the fault from the skin to the generator.
>> Fault | Action, in this order
> **No spike,** rate below the set rate | Emergency key ;; Wire, cable, connector, battery ;; Replace the cable, then the generator ;; Sense light flashing: treat as oversensing
> **Spike, no capture** | Maximum output ;; Connections ;; Reverse the polarity ;; Unipolar: skin electrode on the positive pole ;; Hypoxia, acidosis, potassium, calcium, new drug ;; Echo for effusion ;; Atrial wire: exclude atrial fibrillation
> **Undersensing** | Lower the mV value ;; Connections, reverse the polarity ;; Adequate intrinsic rhythm: stop pacing ;; Dependent child: ECG watched constantly, defibrillator at the bedside
> **Oversensing** | Dependent child: asynchronous mode at once ;; Raise the mV value ;; Shivering, suction, electrical equipment, loose wire
> **Crosstalk** | Lower the atrial output ;; Raise the ventricular mV value ;; Persistent: VVI
> **Pacemaker-mediated tachycardia** | Pause key: the tachycardia stops ;; Lengthen the PVARP ;; Recurrent: DDI or VVI
> **Tracked atrial tachycardia** | VVI or DDI ;; Treat the atrial rhythm
> **Rate suddenly halved** | Shorten PVARP and AV delay ;; Raise the upper rate ;; Treat fever, pain, hypovolemia
> **Irregular pacing,** rates close together | Set at least 10/min above, or 20/min below, the intrinsic rate
> **Diaphragm or muscle twitching** | Lower the output to 2 × threshold ;; Persistent: check the wire position
> **VT or VF** | Pause or disconnect ;; Defibrillate, CPR ;; Before pacing again: test sensing`],
      ["pcase", "Common scenarios", `>> Scenario | What to do
> **Complete AV block after VSD repair,** infant, atrial and ventricular wires | DDD 130/min, 10 mA each, AV delay 110 ms ;; Test thresholds when stable ;; Daily underlying rhythm
> **Slow junctional rhythm after Fontan,** CVP rising | AAI 10–20/min above the junctional rate ;; CVP should fall and pressure rise ;; P waves not conducted: DDD
> **JET 165/min** with low pressure | Cool, correct magnesium and potassium ;; AAI 175–180/min ;; Every spike must conduct
> **Capture lost during turning,** pressure falls | Emergency key ;; Reconnect the cable ;; Return to the previous mode, repeat the threshold
> **Ventricular threshold rises from 4 to 9 mA** on day 5 | Output 18 mA or more ;; Reverse the polarity ;; Potassium, blood gas, echo ;; Surgeon and electrophysiologist today
> **Pacing pauses while shivering or during suction** | Asynchronous mode ;; Treat shivering ;; Raise the ventricular mV value
> **Wide complex tachycardia 190/min in DDD** | Pause key ;; Stops: lengthen the PVARP ;; Continues: treat as ventricular tachycardia
> **Febrile infant, paced rate falls from 170 to 85/min** | 2:1 block at the tracking limit ;; Shorten PVARP and AV delay ;; Treat the fever
> **Sinus rhythm has returned,** spikes on QRS and T waves | Reduce the rate or stop pacing ;; Correct the sensitivity before using backup mode
> **Low-battery light, dependent child** | Program the spare generator with the same settings ;; Exchange the cables quickly ;; Then replace the battery`],
      ["proute", "No epicardial wires", `**While preparing:** oxygen and ventilation, **epinephrine infusion 0.05–0.3 mcg/kg/min**. Atropine for a vagal cause.
### Transcutaneous
1. Largest pads that fit without touching. Front and back of the chest, dry skin. ECG electrodes of the defibrillator on.
2. Analgesia and sedation if conscious.
3. Pacing mode on demand, rate about 100/min or higher for age.
4. Increase the current until every spike has a wide QRS **and** a pulse. Set about 10% higher.
5. Inspect the skin. This is a bridge: arrange another route within 24 h.
### Transvenous
- Ventricular pacing through a central vein, with fluoroscopy or echocardiography. Risks: perforation, dislodgement
### Esophageal
- Atrial pacing only. Not useful in AV block
### Percussion
- Witnessed ventricular standstill while pacing is prepared: rhythmic blows with the fist over the lower left sternal edge, 60–90/min
- No pulse with each blow: CPR`],
      ["pcare", "Daily care and electrical safety", `**Every shift**
- Settings against the written order, generator locked, connections, labels, wire sites
- Pulse rate equal to the paced rate
- Battery: replace at the first low-battery warning. Pacing continues for only seconds without it
**Wires**
- Gloves for every contact. Bare ends insulated, each pair wrapped separately, dry
- No mains-powered equipment on the wires, no mobile phone at the generator
- Function falls from day 4. Wires are intended for about 7 days
**Procedures**
- Turning, radiograph, transport: check the connection before and after
- Defibrillation: pads at least 15 cm from generator and wires. Disconnect the generator if the child tolerates it. Test thresholds afterward
- MRI: contraindicated with a generator and connected wires`],
      ["prap", "Overdrive and rapid atrial pacing", `**JET:** AAI 10–20/min above the junctional rate restores AV synchrony. It does not stop the tachycardia.
**Atrial flutter, AVNRT, AVRT:** burst pacing. Cardiologist or electrophysiologist, defibrillator at the bedside.
1. Confirm **atrial** wires and atrial capture only.
2. Rate 10–20/min above the **atrial** rate.
3. Pace for a few seconds, then stop abruptly.
4. Unsuccessful: repeat faster. Rates above 400/min are rarely needed.
5. Atrial fibrillation after the burst: usually ends without treatment.
- **Never through ventricular wires:** ventricular fibrillation`],
      ["pout", "Stopping pacing and removing the wires", `### Stop
- Own rhythm with adequate output for 48 h. Rhythm strip in the record
- Then disconnect, insulate the ends, and keep the wires for at least 24 h more
### Before removal
- Stable rhythm for 24 h without pacing, 12-lead ECG
- Platelets 100 × 10⁹/L or above, INR 1.5 or below
- Heparin infusion stopped for 4–6 h, enoxaparin for 12 h. Aspirin may continue
- Surgeon informed, blood group and screen, IV access. During the day
### Removal
1. Continuous ECG and arterial or cuff pressure. Analgesia.
2. Atrial wires first, ventricular wires last. One at a time, steady gentle traction.
3. Resistance: stop, call the surgeon.
### After
- Continuous ECG and frequent vital signs for at least 4 h, close observation for 24 h
- Tachycardia, rising CVP, falling pressure or pallor: **tamponade until excluded**. Immediate echo and surgeon`]
    ]
  }, {
    n: `Output: at least 2 × capture threshold. Sensitivity: half of the sensing threshold.
A lower mV value is more sensitive.
AV delay 100–140 ms. Tracking limit = 60,000 ÷ (AV delay + PVARP).
Threshold above 10 mA: arrange another route.`,
    m: `One arterial wave for every spike.
Thresholds and underlying rhythm once a day, connections every shift.
Low-rate alarm 10/min below the paced rate.`,
    w: `Inflammation and fibrosis around the wire raise the threshold, mainly after day 4.
Acidosis, hypoxia, hyperkalemia and antiarrhythmic drugs raise it within minutes.
Ventricular pacing from the right ventricle is dyssynchronous. Atrial pacing keeps the normal QRS when AV conduction is intact.`,
    a: `Conduction returns: keep the wires, repeat the 12-lead ECG, watch for recurrent block.
Block for 7–10 days: permanent pacemaker.
After wire removal: observe for tamponade.`
  }, { also: ["surgery"] });

  addAlgo("temporary-pacing", "Temporary pacing: start and troubleshoot", `
* Bradycardia with low output, or a paced child who deteriorates
> Pulse, arterial wave, SpO₂. Oxygen and effective ventilation
? Cardiac output absent? || Yes || CPR ;; Pacing wires: emergency key, DOO, maximum output || No
? Epicardial wires in place? || No || Epinephrine infusion 0.05–0.3 mcg/kg/min ;; Transcutaneous pacing with sedation ;; Then transvenous || Yes
% Not yet paced: mode || AV conduction intact | AAI || AV block, both wires | DDD, AV delay 100–140 ms || AV block, no reliable atrial wire | VVI
> Program first, then connect: rate for age, output 10 mA, ventricular sensitivity 2 mV, atrial 0.5 mV
? One arterial wave for every spike? || Yes || Test thresholds ;; Output at least 2 × threshold ;; Sensitivity half of the threshold ;; Lock || No
% Already paced: fault || No spike | Emergency key ;; Wire, cable, battery, generator || Spike, no QRS | Maximum output, connections ;; Reverse polarity, then unipolar ;; Acidosis, potassium, effusion || Spikes among own beats | Lower the mV value ;; Stop pacing if not needed || Pauses, sense light flashing | Asynchronous mode ;; Raise the mV value
% Tachycardia in DDD || Stops with pause | Lengthen the PVARP || Flutter or fibrillation | VVI or DDI || Continues with pause | Treat as ventricular tachycardia
? Threshold above 10 mA, or capture unreliable? || Yes || Second route now ;; Surgeon and electrophysiologist || No
= Daily thresholds. AV block for 7–10 days: permanent pacemaker`);

  /* The older page keeps the block itself; the device moved here. */
  var H = PATHWAY_CONTENT["postop-pacing"], T = PATHWAYS.find(function (p) { return p.id === "postop-pacing"; });
  T.title = "Heart Block after Cardiac Surgery";
  H.extra = H.extra.filter(function (x) { return x[0] !== "box"; });
})();
