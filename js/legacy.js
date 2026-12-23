"use strict";
/* Six everyday calculators in the same shape as the library ones, built on PICUCalc. */
(function () {
  var C = window.PICUCalc, D = window.Dose, has = function (x) { return x != null && !isNaN(x); };
  window.CORE_CALCS = [
    { id: "pgcs", group: "neuro", name: "Paediatric GCS", blurb: "Eye, verbal and motor with severity band", formula: "Eye (1–4) + verbal (1–5) + motor (1–6)", source: "Teasdale G, Jennett B. Lancet. 1974;2:81-84; verbal scale modified for infants. PALS Provider Manual.",
      fields: [{ id: "e", label: "Eye opening", type: "select", options: [[4, "Spontaneous (4)"], [3, "To voice (3)"], [2, "To pain (2)"], [1, "None (1)"]], def: 4 },
        { id: "v", label: "Verbal (infant equivalent)", type: "select", options: [[5, "Oriented, or coos and babbles (5)"], [4, "Confused, or irritable cry (4)"], [3, "Words, or cries to pain (3)"], [2, "Sounds, or moans to pain (2)"], [1, "None (1)"]], def: 5 },
        { id: "m", label: "Motor", type: "select", options: [[6, "Obeys, or normal movement (6)"], [5, "Localises or withdraws to touch (5)"], [4, "Withdraws to pain (4)"], [3, "Abnormal flexion (3)"], [2, "Extension (2)"], [1, "None (1)"]], def: 6 }],
      compute: function (v) { var n = C.gcsTotal(+v.e, +v.v, +v.m); return { headline: ["GCS", n + " / 15"], lines: [C.gcsBand(n), "Record it as E" + v.e + " V" + v.v + " M" + v.m + "."] }; } },
    { id: "fluids", group: "fluids", name: "Maintenance fluids (Holliday–Segar)", blurb: "Daily volume and hourly rate from weight", formula: "100 mL/kg for the first 10 kg, 50 for the next 10, then 20 per kg, per day", source: "Holliday MA, Segar WE. Pediatrics. 1957;19:823-832.",
      fields: [{ id: "w", label: "Weight (kg)", step: "0.1", prefill: "weight" }],
      compute: function (v) { if (!has(v.w)) return null; var r = C.hollidaySegar(v.w); return { headline: ["Maintenance", r.mlHr + " mL/h"], lines: [r.mlDay.toLocaleString("en-US") + " mL per day.", "4-2-1 rule gives " + C.fourTwoOne(v.w) + " mL/h.", "Two-thirds rate: " + D.num(r.mlHr * 2 / 3) + " mL/h, often used when ADH is high (lung or brain disease, after surgery).", "Use isotonic fluid. Cap by your unit’s adult maximum."] }; } },
    { id: "abg", group: "acidbase", name: "Blood gas interpreter", blurb: "Primary disorder, compensation, anion gap", formula: "Winter: expected PaCO₂ = 1.5 × HCO₃⁻ + 8 ± 2; anion gap = Na⁺ − (Cl⁻ + HCO₃⁻)", source: "Berend K, de Vries APJ, Gans ROB. Physiological approach to assessment of acid-base disturbances. N Engl J Med. 2014;371:1434-1445.",
      fields: [{ id: "ph", label: "pH", step: "0.01" }, { id: "pco2", label: "PaCO₂ (mmHg)", step: "1" }, { id: "hco3", label: "HCO₃⁻ (mmol/L)", step: "0.1" }, { id: "na", label: "Na⁺ (mmol/L), optional", step: "1" }, { id: "cl", label: "Cl⁻ (mmol/L), optional", step: "1" }, { id: "albumin", label: "Albumin (g/L), optional", step: "1" }],
      compute: function (v) { if (!has(v.ph) || !has(v.pco2) || !has(v.hco3)) return null; var r = C.interpretABG(v); return { headline: ["Result", r.primary.replace(/^Primary: /, "").replace(/^./, function (c) { return c.toUpperCase(); })], lines: r.steps.concat(r.compensation ? [r.compensation] : []) }; } },
    { id: "energy", group: "resuscitation", name: "Defibrillation and cardioversion energy", blurb: "Joules by weight", formula: "Defibrillation 2, then 4 J/kg, then 4–10 J/kg. Cardioversion 0.5–1, then 2 J/kg", source: "AHA/AAP Pediatric Advanced Life Support 2025. DOI: 10.1161/CIR.0000000000001368.",
      fields: [{ id: "w", label: "Weight (kg)", step: "0.1", prefill: "weight" }],
      compute: function (v) { if (!(v.w > 0)) return null; var e = C.shockEnergy(v.w); return { headline: ["First shock", e.defibFirst + " J"], lines: ["Second shock: " + e.defibSecond + " J.", "Later shocks: " + e.defibSecond + (e.defibMax > e.defibSecond ? "–" + e.defibMax : "") + " J.", "Synchronised cardioversion: " + e.cardioLow + "–" + e.cardioHigh + " J, then " + e.cardioSecond + " J."].concat(10 * v.w > e.adult ? ["Capped at " + e.adult + " J, a common biphasic adult dose. Use your defibrillator’s own adult dose."] : []) }; } },
    { id: "ett", group: "resuscitation", name: "Tracheal tube size and depth", blurb: "Cuffed and uncuffed, by age or weight", formula: "Cuffed = age ÷ 4 + 3.5; uncuffed = age ÷ 4 + 4; depth = age ÷ 2 + 12 cm", source: "Khine HH et al. Anesthesiology. 1997;86:627-631; PALS Provider Manual.",
      fields: [{ id: "age", label: "Age (years)", step: "0.1", prefill: "age" }, { id: "w", label: "Weight (kg)", step: "0.1", prefill: "weight" }],
      compute: function (v) { var t = window.tube(v.age, v.w); return t ? { headline: ["Tube", t.main], lines: t.lines } : null; } },
    { id: "calcium", group: "fluids", name: "Corrected calcium", blurb: "Total calcium adjusted for albumin", formula: "Corrected = measured + 0.02 × (40 − albumin g/L) in mmol/L", source: "Payne RB et al. Br Med J. 1973;4:643-646.",
      fields: [{ id: "ca", label: "Total calcium", step: "0.01" }, { id: "u", label: "Units", type: "select", options: [["mmol", "Calcium mmol/L, albumin g/L"], ["mgdl", "Calcium mg/dL, albumin g/dL"]], def: "mmol" }, { id: "alb", label: "Albumin", step: "0.1" }],
      compute: function (v) { if (!has(v.ca) || !has(v.alb)) return null; return { headline: ["Corrected calcium", C.correctedCalcium(v.ca, v.alb, v.u) + (v.u === "mgdl" ? " mg/dL" : " mmol/L")], lines: ["Measure ionised calcium in the critically ill child; correction is unreliable."] }; } }
  ];
  window.tube = function (age, w) {
    if (has(age) && age >= 1) { var r = C.ettByAge(Math.min(age, 14)); return { main: r.cuffed.toFixed(1) + " cuffed", cuffed: r.cuffed.toFixed(1), un: r.uncuffed.toFixed(1), depth: r.depthCm + " cm", lines: ["Uncuffed: " + r.uncuffed.toFixed(1) + ".", "Depth at the lip: " + r.depthCm + " cm. Cross-check: 3 × tube size = " + Math.round(r.cuffed * 30) / 10 + " cm.", "Have half a size above and below ready."].concat(age > 14 ? ["Formula capped at 14 years; use adult sizes."] : []) }; }
    if (has(w) && w > 0 && w < 3.5) { var n = C.ettByWeight(w), neo = Math.round((6 + w) * 10) / 10; return { main: n.id + " uncuffed", cuffed: "–", un: n.id, depth: neo + " cm", lines: ["Depth at the lip: weight + 6 = " + neo + " cm.", "Have half a size above and below ready."] }; }
    if ((has(age) && age < 1) || (has(w) && w < 10)) return { main: "3.0 cuffed", cuffed: "3.0", un: "3.5", depth: "9–10.5 cm", lines: ["Uncuffed: 3.5.", "Depth at the lip: about 3 × tube size, 9–10.5 cm.", "Have half a size above and below ready."] };
    return null;
  };
})();
