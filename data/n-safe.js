"use strict";
/* Input safety for every calculator, plus two prescriptions.
   1. RANGE: a value outside what is possible in a child gives a message and no result. Units and decimal points are the usual reason.
   2. EXAMPLES: a patient measurement is never pre-filled. The old example number is shown in gray as a hint only. */
var RANGE = (function () {
  var R = [
    [/^(Ideal |Actual |Current )?weight( before illness)?\s*\(kg\)/i, 0.3, 250], [/^(Height|Length) \(cm\)/, 20, 230], [/^Age \(years\)/, 0, 25], [/^Gestation(al age| at birth) \(weeks\)/, 22, 44], [/^Postmenstrual age/, 22, 60],
    [/^(Measured )?pH\b/, 6.5, 8], [/PaCO[2₂]|EtCO₂|PECO₂/, 4, 250], [/^PaO₂|^PvO₂/, 10, 700], [/HCO(3-|₃⁻)/, 1, 70], [/^Urine (Na|K|Cl)/, 0, 500], [/^(Serum |Measured |Target )?Na(\+|⁺)/, 85, 210], [/^(Serum )?K(\+|⁺)/, 0.8, 12], [/^Cl(-|⁻)/, 40, 170], [/[Ll]actate \(mmol/, 0.1, 40],
    [/^(Hemoglobin|Actual Hb|Target Hb)/, 1, 25], [/[Hh]ematocrit \(%\)/, 5, 80], [/^(SaO₂|SpO₂|SvO₂|Arterial SaO₂|Mixed venous|Pulmonary (artery|vein) SaO₂|Post-oxygenator SO₂|Pre-oxygenator SO₂|True venous)/, 5, 100], [/^FiO₂ \(0\.21–1\.00\)$/, 0.21, 1], [/^FiO₂ \(0\.21–1\.00, or %\)/, 0.21, 100], [/^FiO₂ set/, 21, 100],
    [/^Heart rate/, 20, 350], [/^Respiratory rate|^Rate \(\/min\)/, 1, 180], [/[Ss]ystolic BP/, 15, 300], [/[Dd]iastolic BP/, 5, 200], [/^MAP \(mmHg\)/, 5, 220], [/^CVP \(mmHg\)/, -10, 50], [/^ICP \(mmHg\)/, -10, 120], [/^PEEP/, 0, 40], [/^PIP/, 3, 120], [/^[Mm]ean airway pressure/, 1, 60], [/^Plateau/, 1, 100],
    [/^Albumin \(g\/L\)/, 5, 70], [/^Albumin \(g\/dL\)/, 0.5, 7], [/^GCS total/, 3, 15], [/^Burn size/, 0, 100], [/^Dehydration/, 0, 20], [/^Tidal volume \(mL\)/, 1, 1500], [/^(Epi|Norepi)nephrine \(mcg/, 0, 5], [/^Dop?amine|^Dobutamine/, 0, 50], [/^Milrinone/, 0, 2], [/^Vasopressin/, 0, 0.02], [/^Unit Hb/, 10, 40], [/^Flow \(L\/s\)/, 0.01, 5], [/^Cardiac (index|output) \(/, 0.05, 30], [/^BSA|^Body surface area/, 0.05, 3.5], [/^LVID/, 0.1, 12], [/^Total daily insulin/, 0.1, 400], [/^Volume \(mL\)/, 0.1, 5000], [/^(Stock concentration|Concentration \(mg|Insulin (concentration|strength)|Syringe strength)/, 0.0001, 5000], [/osmolality/i, 20, 1600]
  ];
  function of(label) { for (var i = 0; i < R.length; i++) if (R[i][0].test(label)) return [R[i][1], R[i][2]]; return null; }
  function check(label, v) { if (v == null || v === "" || typeof v !== "number") return null; var r = of(label); if (!r && v < 0 && !/pressure|P1|P2|P3|excess/i.test(label)) return label.replace(/\s*\(.*$/, "") + " cannot be negative."; return r && (v < r[0] || v > r[1]) ? label.replace(/,? \(?optional\)?| - optional/i, "") + ": " + v + " is outside " + r[0] + "–" + r[1] + ". Check the unit and the decimal point." : null; }
  return { of: of, check: check };
})();
(function () {
  var all = CORE_CALCS.concat(LIB_CALCS), by = function (id) { return all.find(function (c) { return c.id === id; }); };
  // Patient measurements that used to open with an example value.
  var EX = { dka: "g ph na cl b k bol", "hfov-start": "map co2", ckrt: "hct", plex: "hct", csf: "*", "sodium-type": "*", "citrate-ratio": "*", "ckrt-press": "*", "ecmo-press": "*", "ecmo-recirc": "*", qpqs: "*", oi: "*", osi: "*", "pf-ratio": "*", "sf-ratio": "*", "aa-gradient": "*", "neo-abx": "*" };
  Object.keys(EX).forEach(function (id) { var c = by(id), k = EX[id].split(" "); if (!c) return; c.fields.forEach(function (f) { if (f.type === "select" || f.options || f.def == null || f.def === "" || /Barometric/.test(f.label)) return; if (k[0] === "*" || k.indexOf(f.id) > -1) { f.eg = f.def; delete f.def; } }); });

  // Formulas that gave a negative amount when no deficit exists.
  function none(id, test, head, line) { var c = by(id), old = c.compute; c.compute = function (v) { return test(v) ? { headline: [head, "None"], lines: [line] } : old(v); }; }
  none("sodium-deficit", function (v) { return v.target != null && v.measured != null && v.weight != null && v.target <= v.measured; }, "Na⁺ required", "The measured sodium is at or above the target.");
  none("free-water-deficit", function (v) { return v.na != null && v.weight != null && v.na <= 140; }, "Free water deficit", "Serum sodium is not above 140 mmol/L.");

  /* ---------- Exchange transfusion ---------- */
  var x = by("exchange-volume"); Object.assign(x, {
    name: "Exchange Transfusion Prescription", blurb: "Exchange volume, red blood cells and plasma to order, aliquot and number of cycles.",
    formula: "Blood volume = mL/kg × weight. Exchange volume = blood volume × number of volumes. Red blood cells = exchange volume × target hematocrit ÷ unit hematocrit. Plasma = exchange volume − red blood cells. Aliquot = 5 mL/kg, at most 20 mL. Cycles = exchange volume ÷ aliquot.",
    source: "Harriet Lane Handbook, 2026, Neonatology: double-volume exchange, 160 mL/kg at term and 200 mL/kg in preterm infants; single volume by clinical stability.\nReconstituted blood: mixing arithmetic. Aliquot of 5 mL/kg over 2–4 min: usual practice, confirm with the local protocol.",
    fields: [field("w", "Weight (kg)", { prefill: "weight" }), pick("band", "Blood volume", [["80", "Term newborn, 80 mL/kg"], ["100", "Preterm newborn, 100 mL/kg"], ["90", "Preterm newborn, 90 mL/kg"], ["75", "Infant, 75 mL/kg"], ["70", "Child, 70 mL/kg"], ["custom", "Other"]]), field("mlkg", "Blood volume (mL/kg)", { show: function (v) { return v.band === "custom"; } }), pick("x", "Exchange", [["2", "Double volume"], ["1", "Single volume"]]), field("ht", "Target hematocrit of the mixture (%)", { def: 50, hint: "45–55 usual" }), field("hu", "Red blood cell unit hematocrit (%)", { def: 60, hint: "From the blood bank: 55–80 by additive" }), field("al", "Aliquot (mL/kg)", { def: 5 })],
    compute: function (v) {
      var k = v.band === "custom" ? v.mlkg : +v.band; if (!(v.w > 0) || !(k > 0) || !(v.ht > 0) || !(v.hu > 0) || !(v.al > 0)) return null;
      if (k < 50 || k > 110) return { headline: ["Check", "Blood volume 50–110 mL/kg"], lines: [] }; if (v.ht >= v.hu) return { headline: ["Check", "The unit hematocrit must be above the target"], lines: [] }; if (v.al > 10) return { headline: ["Check", "Aliquot up to 10 mL/kg"], lines: [] };
      var n = function (q) { return Dose.num(Math.round(q)); }, ebv = k * v.w, ex = ebv * +v.x, rb = ex * v.ht / v.hu, al = Math.min(20, v.al * v.w), cy = Math.ceil(ex / al - 1e-9);
      return { headline: [v.x === "2" ? "Double-volume exchange" : "Single-volume exchange", n(ex) + " mL"], set: ["| Order | Amount |", "| Exchange volume | **" + n(ex) + " mL**, " + n(ex / v.w) + " mL/kg |", "| Red blood cells, hematocrit " + r1(v.hu) + "% | " + n(rb) + " mL |", "| Plasma, to mix | " + n(ex - rb) + " mL |", "| Aliquot, in and out | " + r1(al) + " mL |", "| Cycles | " + cy + " |", "| Duration at 3–4 min a cycle | " + n(cy * 3) + "–" + n(cy * 4) + " min |"].join("\n"),
        lines: ["Blood volume " + k + " × " + Dose.num(v.w) + " kg = " + n(ebv) + " mL. Order about 10% more for the tubing and warmer.", al < v.al * v.w ? "Aliquot limited to 20 mL." : "", "**Continue phototherapy** and give calcium by ionized level.", "**Before, midway and after:** bilirubin, ionized Ca²⁺, K⁺, glucose, blood gas, hematocrit, platelets.", "Withdraw and infuse the same volume, warm the blood, and record each cycle aloud."].filter(Boolean) };
    }
  });

  /* ---------- Electrolyte replacement ---------- */
  addCalc({ id: "electrolyte-rx", group: "fluids", name: "Electrolyte Replacement Prescription", blurb: "IV potassium, phosphate, magnesium or calcium: dose, volume to draw up, dilution and rate limit.",
    fields: [field("w", "Weight (kg)", { prefill: "weight" }), pick("e", "Electrolyte", [["", "Choose"], ["k", "Potassium"], ["p", "Phosphate"], ["m", "Magnesium"], ["c", "Calcium"]]),
      field("lk", "Serum K⁺ (mmol/L)", { show: function (v) { return v.e === "k"; } }), field("lp", "Serum phosphate (mmol/L)", { hint: "1 mg/dL = 0.32 mmol/L", show: function (v) { return v.e === "p"; } }), field("lm", "Serum Mg²⁺ (mmol/L)", { hint: "1 mg/dL = 0.41 mmol/L", show: function (v) { return v.e === "m"; } }), field("lc", "Ionized Ca²⁺ (mmol/L)", { hint: "1 mg/dL = 0.25 mmol/L", show: function (v) { return v.e === "c"; } }),
      Object.assign(pick("s", "Arrhythmia, weakness, seizure or ECG change", [["n", "No"], ["y", "Yes"]]), { show: function (v) { return !!v.e; } }), Object.assign(pick("a", "Kidney function", [["", "Choose"], ["n", "Normal, passing urine"], ["r", "AKI or oliguria"]]), { show: function (v) { return !!v.e; } }), Object.assign(pick("l", "Access", [["p", "Peripheral"], ["c", "Central"]]), { show: function (v) { return v.e === "k" || v.e === "p"; } })],
    compute: function (v) {
      if (!(v.w > 0) || !v.e || !v.a) return null; var w = v.w, y = v.s === "y", ren = v.a === "r", n = Dose.num, S = ["| Order | Amount |"], L = [], add = function (a, b) { S.push("| " + a + " | " + b + " |"); }, H, d, cap;
      function chk(x, lo, hi) { return x == null ? "wait" : x < lo || x > hi ? { headline: ["Check", "Expected " + lo + "–" + hi + " mmol/L"], lines: ["Check the unit: this tool uses mmol/L."] } : null; }
      if (v.e === "k") {
        var q = chk(v.lk, 0.8, 9); if (q) return q === "wait" ? null : q; if (v.lk >= 3.5 && !(y && v.lk < 4)) return { headline: ["IV potassium", "Not indicated"], lines: ["K⁺ is " + v.lk + " mmol/L."] };
        if (v.lk >= 2.5 && !y) return { headline: ["Enteral potassium", n(v.w * (ren ? 0.5 : 1)) + "–" + n(v.w * (ren ? 2 : 4)) + " mmol/day"], lines: ["No arrhythmia or weakness and K⁺ of 2.5 or more: enteral, in 2–4 doses." + (ren ? " Halved for kidney impairment." : ""), "Correct Mg²⁺. Recheck K⁺ within 6–12 h."] };
        var pk = v.lk < 2 || y && v.lk < 2.5 ? 1 : 0.5; d = pk * w * (ren ? 0.5 : 1); cap = d > 20; d = Math.min(20, d); var rt = Math.min(20, 0.5 * w), h = Math.max(1, d / rt), cc = v.l === "c" ? 150 : 40;
        H = ["Potassium chloride IV", n(d) + " mmol"]; add("Dose", "**" + n(d) + " mmol**, " + pk + " mmol/kg" + (ren ? ", halved for the kidney" : "") + (cap ? ", held at 20 mmol" : "")); add("Draw up, 2 mmol/mL concentrate", n(d / 2) + " mL. **Must be diluted**"); add("Dilute to at least", n(d / cc * 1000) + " mL, " + cc + " mmol/L " + (v.l === "c" ? "centrally" : "peripherally")); add("Run over", n(h) + " h, " + n(d / h) + " mmol/h"); add("Pump rate at that volume", n(d / cc * 1000 / h) + " mL/h");
        if (v.l !== "c" && d / cc * 1000 / w > 5) L.push("**Volume: " + n(d / cc * 1000 / w) + " mL/kg.** Through a central line " + n(d / 150 * 1000) + " mL is enough. Count it in the fluid balance.");
        L.push("**Continuous ECG.** Not faster than 0.5 mmol/kg/h. Up to 1 mmol/kg/h, and never above 40 mmol/h, only for life-threatening hypokalemia in PICU.", "**Never as a bolus.** Independent double check.", "Correct Mg²⁺ at the same time. Repeat K⁺ 1 h after the infusion ends, before any further dose."); if (ren) L.push("**AKI:** confirm urine output. Recheck during the infusion.");
      }
      if (v.e === "p") {
        q = chk(v.lp, 0.05, 4); if (q) return q === "wait" ? null : q; if (v.lp >= 0.8 || v.lp >= 0.5 && !y) return { headline: ["Phosphate", v.lp >= 0.8 ? "IV not indicated" : "Enteral"], lines: [v.lp >= 0.8 ? "Compare with the normal range for age: newborn 1.4–2.8, child 1.2–1.8, adolescent 0.9–1.5 mmol/L." : "Enteral " + n(w) + "–" + n(3 * w) + " mmol/day in divided doses."] };
        var sv = v.lp < 0.3 || y, pp = sv ? 0.32 : 0.16; d = pp * w * (ren ? 0.5 : 1); cap = d > 15; d = Math.min(15, d); var hp = Math.max(sv ? 8 : 6, d / (0.1 * w)), kp = d * 4.4 / 3;
        H = ["Potassium phosphate IV", n(d) + " mmol phosphate"]; add("Dose", "**" + n(d) + " mmol phosphate**, " + pp + " mmol/kg" + (ren ? ", halved for the kidney" : "") + (cap ? ", held at 15 mmol" : "")); add("Draw up, 3 mmol/mL", n(d / 3) + " mL. **Must be diluted**"); add("Potassium given with it", n(kp) + " mmol"); add("Dilute to at least", n(kp / (v.l === "c" ? 150 : 40) * 1000) + " mL, limited by the potassium"); add("Run over", n(hp) + " h, " + n(kp / hp) + " mmol K⁺/h");
        L.push("Limit 0.1 mmol phosphate/kg/h. Not in the same line as calcium.", "K⁺ above 4.5 mmol/L or AKI: use **sodium phosphate**.", "Repeat phosphate, Ca²⁺ and K⁺ 2–4 h after the end.");
      }
      if (v.e === "m") {
        q = chk(v.lm, 0.1, 6); if (q) return q === "wait" ? null : q; if (v.lm >= 0.7 && !y) return { headline: ["Magnesium", "Not indicated"], lines: ["Normal 0.7–1.0 mmol/L."] };
        var pm = y ? 50 : 25; d = pm * w * (ren ? 0.5 : 1); cap = d > 2000; d = Math.min(2000, d); H = ["Magnesium sulfate IV", n(d) + " mg"]; add("Dose", "**" + n(d) + " mg**, " + pm + " mg/kg" + (ren ? ", halved for the kidney" : "") + (cap ? ", maximum 2 g" : "")); add("Draw up, 50% (500 mg/mL)", n(d / 500) + " mL. **Must be diluted**"); add("Dilute to at least", n(d / 60) + " mL, 60 mg/mL or less"); add("Run over", y ? "10–20 min" : "2–4 h");
        L.push("Monitor blood pressure, reflexes and respiration. Keep calcium gluconate at the bedside.", "Pulseless torsades: give as a bolus."); if (ren) L.push("**AKI:** level before any repeat dose.");
      }
      if (v.e === "c") {
        q = chk(v.lc, 0.2, 3); if (q) return q === "wait" ? null : q; if (v.lc >= 1.1) return { headline: ["Calcium", "Not indicated"], lines: ["Ionized Ca²⁺ is 1.1 mmol/L or more. In hyperkalemia with ECG change, use the hyperkalemia chapter."] };
        d = 60 * w; cap = d > 3000; d = Math.min(3000, d); H = ["Calcium gluconate 10% IV", n(d) + " mg"]; add("Dose", "**" + n(d) + " mg**, 60 mg/kg" + (cap ? ", maximum 3 g" : "")); add("Draw up, 100 mg/mL", "**" + n(d / 100) + " mL**"); add("Run over", y ? "5–10 min with ECG" : "30–60 min with ECG");
        L.push("Central line preferred. Stop for bradycardia. Extravasation causes necrosis.", "Not in the same line as bicarbonate, phosphate or ceftriaxone.", "Refractory hypocalcemia: check and correct Mg²⁺. Repeat ionized Ca²⁺ 30–60 min after the dose.");
      }
      return { headline: H, set: S.join("\n"), lines: L };
    },
    formula: "Potassium: 0.5 mmol/kg, or 1 mmol/kg when severe, at 0.5 mmol/kg/h, maximum 20 mmol a run. Phosphate: 0.16 mmol/kg over 6 h, or 0.32 mmol/kg over 8 h when severe, maximum 15 mmol. Magnesium sulfate: 25–50 mg/kg, maximum 2 g. Calcium gluconate: 60 mg/kg, maximum 3 g. AKI: potassium, phosphate and magnesium are halved. Volume = dose ÷ concentration.",
    source: "Harriet Lane Handbook, 2026: formulary, potassium, phosphorus, magnesium and calcium supplements.\nThe 20 mmol and 15 mmol limits for one run are usual practice.\nThresholds are those of the Hypokalemia, Phosphate, Magnesium and Hypocalcemia chapters." });
})();
Object.assign(GUIDE, {
  "electrolyte-rx": [">> Result | Interpretation\n> Not indicated | The level does not justify IV replacement in this tool\n> Enteral | Stable patient: safer than IV\n> IV order | One run. Repeat only after a new level", "Correct magnesium first or together: hypokalemia and hypocalcemia are refractory without it.\nThe dilution volume is a minimum. A larger volume is safer for a peripheral vein.\nCount potassium from every source: maintenance fluid, phosphate, nutrition.", ""],
  "exchange-volume": GUIDE["exchange-volume"]
});
/* Regimens the chapters use and the drug pages did not show: another route or another indication, each with its own maximum. */
(function () {
  function add(id, l) { l.forEach(function (r) { if (!r.concs) r.concs = r.conc ? [[r.conc, r.concName]] : []; DOSING[id].bolus.push(r); }); }
  add("epinephrine-bolus", [{ name: "Push dose for peri-arrest hypotension, IV", unit: "mcg", d: 1, max: 10, conc: 10, concName: "10 mcg/mL, diluted and labeled", note: "Not the arrest dose. Prepare the dilution by local protocol." }]);
  add("midazolam", [{ name: "Seizure, IM or intranasal", unit: "mg", d: 0.2, max: 10, conc: 5, concName: "5 mg/mL", note: "Intranasal: half in each nostril." }, { name: "Anxiolysis before a procedure, PO", unit: "mg", d: 0.5, max: 20, conc: 2, concName: "2 mg/mL syrup", from: [0.5, "Not under 6 months"], note: "20–30 min before." }]);
  add("sodium-bicarbonate", [{ name: "Sodium-channel blocker toxicity, IV bolus", unit: "mEq", d: 1, lo: 1, hi: 2, max: 150, conc: 1, concName: "8.4% (1 mEq/mL)", note: "Repeat until the QRS narrows." }, { name: "Hyperkalemia with acidosis, IV", unit: "mEq", d: 1, lo: 1, hi: 2, max: 50, conc: 1, concName: "8.4% (1 mEq/mL)", note: "Not in the same line as calcium." }]);
  add("heparin", [{ name: "Acute shunt occlusion, IV", unit: "units", d: 100, max: 5000, note: "With the surgeon and the ECMO team." }, { name: "ECMO cannulation, IV", unit: "units", d: 100, lo: 50, hi: 100, max: 5000, note: "Immediately before cannulation." }]);
  add("vancomycin", [{ name: "C. difficile, PO, every 6 h", unit: "mg", d: 10, max: 125, note: "Severe or fulminant disease: maximum 500 mg. The IV form does not treat C. difficile." }]);
  add("metronidazole", [{ name: "C. difficile, fulminant, IV every 8 h", unit: "mg", d: 10, max: 500, conc: 5, concName: "5 mg/mL", note: "With enteral vancomycin." }]);
  DOSING.gentamicin.bolus[0].band = [0.1644, 99]; add("gentamicin", [{ name: "Under 2 months, every 24 h", unit: "mg", d: 4, lo: 4, hi: 5, band: [0, 0.1644], adult: true, conc: 10, concName: "10 mg/mL", note: "Preterm and first week: longer interval. Use the newborn antibiotic tool. Follow the level." }]);
  add("ondansetron", [{ name: "Postoperative nausea, IV every 8 h", unit: "mg", d: 0.1, max: 4, conc: 2, concName: "2 mg/mL", from: [0.083, "Not under 1 month"] }]);
  add("hypertonic-saline", [{ name: "Symptomatic hyponatremia, 3% saline", unit: "mL", d: 3, lo: 3, hi: 5, max: 150, note: "Over 10–15 min. Repeat once if the seizure persists. Stop when symptoms resolve or Na⁺ rises 4–6 mmol/L." }]);
  add("ketamine", [{ name: "Reduced dose in shock, IV", unit: "mg", d: 0.5, max: 75, conc: 10, concName: "10 mg/mL", note: "Resuscitate first." }, { name: "Procedure without IV access, IM", unit: "mg", d: 4, conc: 50, concName: "50 mg/mL", adult: true, from: [0.25, "Not under 3 months"] }]);
  add("vecuronium", [{ name: "Rapid sequence, if rocuronium is not available", unit: "mg", d: 0.2, lo: 0.15, hi: 0.2, max: 10, conc: 1, concName: "1 mg/mL", note: "Onset 1–3 min." }]);
  add("propranolol", [{ name: "Thyroid storm, PO every 6 h", unit: "mg", d: 0.5, max: 40, note: "Only with preserved ventricular function." }]);
  add("dexmedetomidine", [{ name: "Procedure, intranasal", unit: "mcg", d: 2, lo: 2, hi: 3, max: 200, conc: 100, concName: "100 mcg/mL, undiluted", note: "30–45 min before, half in each nostril." }]);
  add("octreotide", [{ name: "Sulfonylurea hypoglycemia, SC every 6–12 h", unit: "mcg", d: 1, lo: 1, hi: 1.25, max: 50, note: "After the first hypoglycemia, with dextrose." }]);
  add("dantrolene", [{ name: "Maintenance after control, IV every 4–6 h", unit: "mg", d: 1, adult: true, note: "For at least 24 h." }]);
  add("insulin", [{ name: "Calcium-channel or beta-blocker poisoning, IV", unit: "units", d: 1, adult: true, note: "With dextrose, then 1 unit/kg/h. Use the high-dose insulin tool. Independent double check." }]);
  add("glucagon", [{ name: "Anaphylaxis on a beta-blocker, slow IV", unit: "mg", d: 0.03, lo: 0.02, hi: 0.03, max: 1, note: "Lateral position: vomiting." }]);
  add("naloxone", [{ name: "Clonidine poisoning, IV", unit: "mg", d: 0.1, max: 10, conc: 0.4, concName: "0.4 mg/mL", note: "Repeat if arousal improves." }]);
  add("phenobarbital", [{ name: "Newborn, further load, IV", unit: "mg", d: 10, lo: 5, hi: 10, band: [0, 0.25], adult: true, note: "Total load 40 mg/kg at most." }]);
  add("levetiracetam", [{ name: "Prophylaxis or start of maintenance, every 12 h", unit: "mg", d: 10, max: 500, conc: 100, concName: "100 mg/mL, then dilute" }]);
  add("pip-tazo", [{ name: "Intra-abdominal infection, every 8 h", unit: "mg", d: 100, max: 3000, band: [0.75, 99] }]);
  add("morphine", [{ name: "PO, every 3–4 h, from 6 months", unit: "mg", d: 0.2, lo: 0.2, hi: 0.3, max: 15, conc: 2, concName: "10 mg in 5 mL", from: [0.5, "Reduced dose under 6 months: specialist advice"] }]);
  DOSING.clonidine.bolus[0].hi = 5; DOSING.methadone.bolus[0].lo = 0.05;
})();
(function () { var a = DOSING.atropine.bolus.find(function (r) { return /Organophosphate/.test(r.name); }); Object.assign(a, { name: "Organophosphate, first dose", lo: 0.02, d: 0.05, hi: 0.1, max: 2, note: "Double every 3–5 min until bronchial secretions clear. Later doses follow the response, not this maximum." }); })();
