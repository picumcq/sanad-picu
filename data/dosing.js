"use strict";
/* Structured regimens behind each drug calculator.
   bolus: d = per-kg default, lo/hi = per-kg range, max/min in `unit`, conc in `unit` per mL (as drawn up).
   infusion: conc list is mg/mL (units/mL for insulin and vasopressin). Every regimen restates the monograph text. */
var DOSING = {
  "epinephrine-inf": { inf: { unit: "mcg/kg/min", lo: 0.05, hi: 1, start: 0.1, concs: [0.05, 0.1] } },
  "norepinephrine": { inf: { unit: "mcg/kg/min", lo: 0.05, hi: 2, start: 0.1, concs: [0.05, 0.1] } },
  "dopamine": { inf: { unit: "mcg/kg/min", lo: 5, hi: 20, start: 10, concs: [1.6] } },
  "dobutamine": { inf: { unit: "mcg/kg/min", lo: 2.5, hi: 20, start: 10, concs: [1, 2] } },
  "milrinone": { inf: { unit: "mcg/kg/min", lo: 0.25, hi: 0.75, start: 0.5, concs: [0.2] } },
  "vasopressin": { inf: { unit: "units/kg/min", lo: 0.0005, hi: 0.002, start: 0.001, concs: [0.2] } },
  "epinephrine-bolus": { bolus: [
    { name: "Cardiac arrest, IV/IO", unit: "mg", d: 0.01, max: 1, conc: 0.1, concName: "0.1 mg/mL (1:10,000)", note: "Every 3–5 min." },
    { name: "Anaphylaxis, IM", unit: "mg", d: 0.01, max: 0.5, conc: 1, concName: "1 mg/mL (1:1,000)", note: "Mid-outer thigh. Repeat in 5 min if needed." }] },
  "adenosine": { bolus: [
    { name: "First dose", unit: "mg", d: 0.1, max: 6, conc: 3, concName: "3 mg/mL", note: "Fast push, proximal vein, immediate saline flush." },
    { name: "Second dose", unit: "mg", d: 0.2, max: 12, conc: 3, concName: "3 mg/mL" },
    { name: "Third dose", unit: "mg", d: 0.3, max: 12, conc: 3, concName: "3 mg/mL", note: "If still in SVT; get expert help." }] },
  "amiodarone": { bolus: [
    { name: "VF / pulseless VT", unit: "mg", d: 5, max: 300, conc: 50, concName: "50 mg/mL", note: "Push. Up to 3 doses; later doses max 150 mg." },
    { name: "Rhythm with a pulse", unit: "mg", d: 5, max: 300, conc: 50, concName: "50 mg/mL, then dilute in 5% dextrose", note: "Over 20–60 min." }] },
  "fentanyl": { bolus: [{ name: "Bolus", unit: "mcg", d: 1, lo: 0.5, hi: 2, conc: 50, concName: "50 mcg/mL", max: 100 }],
    inf: { unit: "mcg/kg/h", lo: 1, hi: 5, start: 1, concs: [0.02, 0.05], concUnit: "mcg" } },
  "midazolam": { bolus: [{ name: "Sedation bolus", unit: "mg", d: 0.1, lo: 0.05, hi: 0.1, max: 5, conc: 1, concName: "1 mg/mL" }],
    inf: { unit: "mg/kg/h", lo: 0.05, hi: 0.2, start: 0.05, concs: [1] } },
  "morphine": { bolus: [{ name: "Bolus, from 6 months", unit: "mg", d: 0.1, lo: 0.05, hi: 0.1, max: 10, band: [0.5, 99], conc: 1, concName: "1 mg/mL (dilute first)" }, { name: "Bolus, under 6 months", unit: "mg", d: 0.025, lo: 0.025, hi: 0.05, max: 2, band: [0, 0.5], conc: 1, concName: "1 mg/mL (dilute first)", note: "Continuous cardiorespiratory monitoring." }],
    inf: { unit: "mcg/kg/h", lo: 10, hi: 30, start: 10, concs: [1] } },
  "ketamine": { bolus: [{ name: "Induction / procedure, IV", unit: "mg", d: 1.5, lo: 1, hi: 2, conc: 10, concName: "10 mg/mL", max: 150 }],
    inf: { unit: "mg/kg/h", lo: 0.1, hi: 2, start: 0.1, concs: [1, 10] } },
  "rocuronium": { bolus: [
    { name: "Rapid sequence intubation", unit: "mg", d: 1.2, conc: 10, concName: "10 mg/mL", max: 100 },
    { name: "Standard intubation", unit: "mg", d: 0.6, conc: 10, concName: "10 mg/mL", adult: true }],
    inf: { unit: "mg/kg/h", lo: 0.3, hi: 0.6, start: 0.3, concs: [2, 10] } },
  "levetiracetam": { bolus: [{ name: "Status epilepticus load", unit: "mg", d: 60, lo: 40, hi: 60, max: 4500, conc: 100, concName: "100 mg/mL, then dilute", note: "Over 15 min." }] },
  "fosphenytoin": { bolus: [{ name: "Status epilepticus load", unit: "mg", unitName: "mg PE", d: 20, max: 1500, conc: 50, concName: "50 mg PE/mL, then dilute", note: "No faster than 2 mg PE/kg/min (max 150 mg PE/min). ECG and BP throughout." }] },
  "mannitol": { bolus: [{ name: "Raised ICP", unit: "g", d: 1, lo: 0.25, hi: 1, max: 100, conc: 0.2, concName: "20% (0.2 g/mL)", note: "Over 15–20 min." }] },
  "hypertonic-saline": { bolus: [{ name: "Raised ICP, 3% saline", unit: "mL", d: 3, lo: 2, hi: 5, max: 250, note: "Over 10–20 min." }] },
  "calcium-gluconate": { bolus: [{ name: "Emergency dose", unit: "mg", d: 60, lo: 50, hi: 100, max: 3000, conc: 100, concName: "10% (100 mg/mL)", note: "Over 10–20 min with ECG; 30–60 min if stable." }] },
  "sodium-bicarbonate": { bolus: [{ name: "Single dose", unit: "mEq", d: 1, lo: 0.5, hi: 1, max: 50, conc: 1, concName: "8.4% (1 mEq/mL)", note: "Dilute 1:1 for neonates. Flush after calcium." }] },
  "dextrose": { bolus: [{ name: "Hypoglycemia, 10% dextrose", unit: "mL", d: 5, max: 250, band: [0.0767, 99], note: "Recheck glucose in 15 min." }, { name: "Newborn, first 28 days", unit: "mL", d: 2, max: 20, band: [0, 0.0767], note: "Over 1–2 min, then an infusion. Recheck glucose in 15–30 min." }] },
  "insulin": { bolus: [{ name: "Hyperkalemia, once", unit: "units", d: 0.1, max: 5, note: "With dextrose 0.5 g/kg (max 25 g). Glucose every 30–60 min for 6 h. Not for DKA." }], inf: { unit: "units/kg/h", lo: 0.05, hi: 0.1, start: 0.1, infant: 0.05, concs: [1], note: "DKA: start at least 1 h after fluids. No bolus. 0.05 for mild to moderate DKA or under 5 years. HHS: 0.025–0.05." } },
  "hydrocortisone": { bolus: [
    { name: "Stress dose", unit: "mg", d: 2, max: 100, conc: 50, concName: "50 mg/mL (check vial)" },
    { name: "Then every 6 h", unit: "mg", d: 1, max: 50, conc: 50, concName: "50 mg/mL (check vial)" }] },
  "magnesium": { bolus: [{ name: "Asthma, torsades, low Mg", unit: "mg", d: 50, lo: 25, hi: 75, max: 2000, conc: 60, concName: "after dilution to 60 mg/mL or less", note: "Over 20–30 min with BP monitoring." }] },
  "salbutamol": { bolus: [
    { name: "Nebulized", unit: "mg", d: 0.15, min: 2.5, max: 5 },
    { name: "IV load", unit: "mcg", d: 15, max: 250, note: "Over 10 min." }],
    inf: { unit: "mcg/kg/min", lo: 1, hi: 5, start: 1, concs: [0.2, 1] } },
  "ceftriaxone": { bolus: [{ name: "Per dose (every 12 h for meningitis)", unit: "mg", d: 50, max: 2000, note: "Over 30 min. Not with IV calcium." }] },
  "vancomycin": { bolus: [{ name: "Per dose, every 6 h", unit: "mg", d: 15, max: 2500, note: "Over at least 1 h, then by level. Discuss doses above 1 g with pharmacy." }, { name: "Meningitis, lung or bone, every 6 h", unit: "mg", d: 20, max: 2500, note: "Over at least 1 h, then by level." }] },
  "meropenem": { bolus: [
    { name: "Standard, every 8 h", unit: "mg", d: 20, max: 1000 },
    { name: "Meningitis, every 8 h", unit: "mg", d: 40, max: 2000 }] }
};

/* The one-page emergency sheet. Checked against Harriet Lane Handbook 2026 Table 1.1 and AHA/AAP PALS 2025. */
var RESUS = [
  { group: "Cardiac arrest", rows: [
    { name: "Epinephrine IV/IO", unit: "mg", d: 0.01, max: 1, conc: 0.1, concName: "0.1 mg/mL", note: "every 3–5 min", drug: "epinephrine-bolus" },
    { name: "Amiodarone IV/IO", unit: "mg", d: 5, max: 300, conc: 50, concName: "50 mg/mL", note: "after 3rd shock", drug: "amiodarone" },
    { name: "Lidocaine IV/IO", unit: "mg", d: 1, max: 100, conc: 20, concName: "2% (20 mg/mL)", note: "alternative to amiodarone" },
    { name: "Calcium gluconate 10%", unit: "mg", d: 60, max: 3000, conc: 100, concName: "100 mg/mL", note: "hyperkalemia, hypocalcemia or Ca-blocker toxicity only", drug: "calcium-gluconate" },
    { name: "Sodium bicarbonate 8.4%", unit: "mEq", d: 1, max: 50, conc: 1, concName: "1 mEq/mL", note: "hyperkalemia or Na-channel blocker toxicity only", drug: "sodium-bicarbonate" },
    { name: "Magnesium sulfate", unit: "mg", d: 50, max: 2000, conc: 500, concName: "50% (500 mg/mL), dilute", note: "torsades", drug: "magnesium" }] },
  { group: "Peri-arrest", rows: [
    { name: "Atropine IV/IO", unit: "mg", d: 0.02, min: 0.1, max: 0.5, conc: 0.6, concName: "0.6 mg/mL (check ampoule)", note: "bradycardia; may repeat once" },
    { name: "Adenosine, 1st", unit: "mg", d: 0.1, max: 6, conc: 3, concName: "3 mg/mL", note: "rapid push", drug: "adenosine" },
    { name: "Adenosine, 2nd", unit: "mg", d: 0.2, max: 12, conc: 3, concName: "3 mg/mL", note: "rapid push; 3rd dose 0.3 mg/kg, max 12", drug: "adenosine" },
    { name: "Epinephrine IM", unit: "mg", d: 0.01, max: 0.5, conc: 1, concName: "1 mg/mL", note: "anaphylaxis", drug: "epinephrine-bolus" },
    { name: "Fluid bolus", unit: "mL", d: 10, hi: 20, max: 1000, note: "balanced crystalloid; 10–20 mL/kg, reassess" },
    { name: "10% dextrose", unit: "mL", d: 5, neo: 2, max: 250, note: "low glucose; newborn 2 mL/kg", drug: "dextrose" }] },
  { group: "Intubation", rows: [
    { name: "Ketamine", unit: "mg", d: 1.5, max: 150, conc: 10, concName: "10 mg/mL", note: "1–2 mg/kg; less in shock", drug: "ketamine" },
    { name: "Fentanyl", unit: "mcg", d: 1, max: 100, conc: 50, concName: "50 mcg/mL", note: "slow push", drug: "fentanyl" },
    { name: "Rocuronium", unit: "mg", d: 1.2, max: 100, conc: 10, concName: "10 mg/mL", note: "RSI dose", drug: "rocuronium" }] },
  { group: "Seizure and brain", rows: [
    { name: "Midazolam IM/IN", unit: "mg", d: 0.2, max: 10, conc: 5, concName: "5 mg/mL", note: "no IV access" },
    { name: "Lorazepam IV", unit: "mg", d: 0.1, max: 4, conc: 2, concName: "2 mg/mL (check vial)", note: "may repeat once" },
    { name: "Levetiracetam IV", unit: "mg", d: 60, max: 4500, conc: 100, concName: "100 mg/mL, dilute", note: "over 15 min", drug: "levetiracetam" },
    { name: "3% saline", unit: "mL", d: 3, max: 250, note: "herniation; 2–5 mL/kg", drug: "hypertonic-saline" },
    { name: "Mannitol 20%", unit: "g", d: 0.5, max: 100, conc: 0.2, concName: "0.2 g/mL", note: "herniation; 0.25–1 g/kg", drug: "mannitol" }] }
];
