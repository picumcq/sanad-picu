"use strict";
/* Six everyday calculators in the same shape as the library ones, built on PICUCalc. */
(function () {
  var C = window.PICUCalc, D = window.Dose, has = function (x) { return x != null && !isNaN(x); };
  function inf(v) { return v.k ? v.k === "i" : v.age != null && v.age < 2; }
  window.CORE_CALCS = [
    { id: "pgcs", group: "neuro", duo: true, live: true, name: "Glasgow Coma Scale (GCS)", blurb: "Infant or child wording by age, with a tube or without", formula: "Eye (1–4) + verbal (1–5) + motor (1–6). Under 2 years the infant wording is used; change it for a child who has no words. With a tube, verbal is written T and the total is eye + motor, out of 10.",
      source: "Harriet Lane Handbook, 2026: Table 1.9, coma scales.\nTeasdale G, Jennett B. Assessment of coma and impaired consciousness. Lancet. 1974;2:81-84.\nTatman A, Warren A, Williams A, Powell JE, Whitehouse W. Development of a modified paediatric coma scale in intensive care clinical practice. Arch Dis Child. 1997;77(6):519-521. DOI: 10.1136/adc.77.6.519. PMID: 9496188.\nKirkham FJ, Newton CR, Whitehouse W. Paediatric coma scales. Dev Med Child Neurol. 2008;50:267-274.\nMeredith W, Rutledge R, Fakhry SM, et al. The conundrum of the Glasgow Coma Scale in intubated patients. J Trauma. 1998;44(5):839-844. DOI: 10.1097/00005373-199805000-00016. PMID: 9603086.",
      fields: [{ id: "age", label: "Age (years)", prefill: "age", opt: true }, { id: "k", label: "Wording", type: "select", options: [["", "By age"], ["i", "Infant, no words yet"], ["c", "Child with words"]], def: "" },
        { id: "t", label: "Airway", type: "select", tap: 2, options: [["n", "No tube"], ["t", "Tube or trach"]], def: "n" },
        { id: "e", label: "Eye opening", type: "select", tap: 1, options: [[4, "Spontaneous"], [3, "To speech"], [2, "To pain"], [1, "None"], ["C", "Swollen shut"]] },
        { id: "vi", label: "Verbal, infant", type: "select", tap: 1, options: [[5, "Coos or babbles"], [4, "Irritable cry"], [3, "Cries to pain"], [2, "Moans to pain"], [1, "None"]], show: function (v) { return v.t !== "t" && inf(v); } },
        { id: "vc", label: "Verbal", type: "select", tap: 1, options: [[5, "Oriented"], [4, "Confused"], [3, "Inappropriate words"], [2, "Sounds only"], [1, "None"]], show: function (v) { return v.t !== "t" && !inf(v); } },
        { id: "g", label: "Grimace (optional, replaces verbal)", type: "select", tap: 1, options: [[5, "Normal face and mouth movement"], [4, "Less than usual, or only to touch"], [3, "Vigorous grimace to pain"], [2, "Mild grimace to pain"], [1, "None"]], show: function (v) { return v.t === "t"; } },
        { id: "mi", label: "Motor, infant", type: "select", tap: 1, options: [[6, "Normal, spontaneous"], [5, "Withdraws to touch"], [4, "Withdraws to pain"], [3, "Abnormal flexion"], [2, "Abnormal extension"], [1, "None"]], show: function (v) { return inf(v); } },
        { id: "mc", label: "Motor", type: "select", tap: 1, options: [[6, "Follows commands"], [5, "Localises pain"], [4, "Withdraws to pain"], [3, "Abnormal flexion"], [2, "Abnormal extension"], [1, "None"]], show: function (v) { return !inf(v); } }],
      compute: function (v) {
        var i = inf(v), T = v.t === "t", m = +(i ? v.mi : v.mc), s = T ? null : +(i ? v.vi : v.vc), e = v.e === "C" ? null : +v.e, L = [];
        if (!v.e || !m || (!T && !s)) return null;
        L.push("Write: **E" + (v.e === "C" ? "C" : e) + " V" + (T ? "T" : s) + " M" + m + "**" + (i ? ", infant scale." : "."));
        if (e == null) return { headline: ["GCS", "No total"], lines: L.concat("Eyes swollen shut cannot be scored, so give the parts and no total.", "Follow the motor score.") };
        if (!T) { var n = C.gcsTotal(e, s, m); return { headline: ["GCS", n + " / 15"], lines: [C.gcsBand(n)].concat(L) }; }
        if (+v.g) L.push("With grimace " + v.g + ": **" + (e + m + +v.g) + " / 15** on the modified paediatric scale. Label it as grimace, not GCS.");
        var x = Math.max(1, Math.min(5, Math.round(-0.3756 + 0.5713 * m + 0.4233 * e)));
        L.push("Never report this as a GCS out of 15: the tube, not the brain, stops the voice.", "Follow the motor score, and note sedation and muscle relaxant beside it.", "If a severity score needs a number, the estimate is about " + (e + m + x) + ". It comes from adult trauma data.");
        return { headline: ["GCS with a tube", (e + m) + "T / 10"], lines: L }; } },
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
