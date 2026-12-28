"use strict";
/* Respiratory medicines worked out for one child. Doses: Harriet Lane 2026, Tables 1.6 and formulary, unless a row says otherwise. */
var RESP = (function () {
  function f(x) { return String(+(x >= 100 ? x.toFixed(0) : x >= 10 ? x.toFixed(1) : x >= 1 ? x.toFixed(2) : x.toFixed(3))); }
  // One per-kg dose or range, held between a floor and a ceiling, with the volume at a stated strength.
  function by(w, lo, hi, unit, o) {
    o = o || {}; if (!(w > 0)) return { t: f(lo) + (hi !== lo ? "–" + f(hi) : "") + " " + unit + "/kg", v: "" };
    var c = function (k) { return Math.min(o.max || Infinity, Math.max(o.min || 0, k * w)); }, a = c(lo), b = c(hi), r = function (x, y) { return f(x) === f(y) ? f(x) : f(x) + "–" + f(y); };
    return { t: r(a, b) + " " + unit + (o.max && lo * w >= o.max ? " (max)" : ""), v: o.conc ? r(a / o.conc, b / o.conc) + " mL" : "" };
  }
  function list(w, a) {
    var G = [], cur, no = a == null, add = function (n, dose, how, mix, note, warn) { cur.rows.push({ n: n, dose: dose, how: how, mix: mix, note: note, warn: warn }); }, group = function (id, name) { G.push(cur = { id: id, name: name, rows: [] }); }, d;
    group("bd", "Bronchodilators");
    d = by(w, 0.15, 0.15, "mg", { min: 2.5, max: 5, conc: 5 });
    add("Salbutamol nebulizer", d.t, "every 20 min × 3, then every 1–4 h", (d.v ? "**" + d.v + "** of 5 mg/mL" : "5 mg/mL solution") + ", made up to at least 3 mL with 0.9% saline. Drive with oxygen.", "0.15 mg/kg, at least 2.5 mg, max 5 mg. Monitor K⁺ and lactate with frequent doses.");
    d = by(w, 0.5, 0.5, "mg/h", { max: 30, conc: 5 }); if (!w) d.t = "0.5 mg/kg/h";
    add("Salbutamol, continuous", d.t, "nebulized without a break", (d.v ? "**" + d.v + "/h** of 5 mg/mL" : "5 mg/mL solution") + ", topped up with 0.9% saline to the hourly output of your nebulizer.", "0.5 mg/kg/h, max 30 mg/h. Continuous ECG, K⁺ every 4–6 h. Prefer a preservative-free solution.");
    add("Salbutamol inhaler with spacer", "4–8 puffs", "every 20 min, then up to every 4 h", "One puff at a time, 5–6 breaths each.", "Harriet Lane counts 90 mcg puffs; 100 mcg inhalers use the same number. Equivalent to a nebulizer in nonsevere disease.");
    add("Ipratropium nebulizer", no ? "250–500 mcg" : a < 12 ? "250–500 mcg" : "500 mcg", "every 20 min × 3 with salbutamol, then every 2–4 h", "Compatible with salbutamol in the same nebulizer. Vial strengths differ; verify the label.", "No proven additional benefit after admission. Avoid ocular exposure.");
    add("Levalbuterol nebulizer", no ? "Add age" : a < 5 ? "0.31–1.25 mg" : a < 12 ? "0.31–0.63 mg" : "0.63–1.25 mg", no ? "" : a < 5 ? "every 4–6 h" : a < 12 ? "every 8 h" : "every 6–8 h", "Ready-made 3 mL vials.", "These are non-acute doses. 0.31–0.63 mg equals about 2.5 mg of salbutamol.");
    d = by(w, 25, 75, "mg", { max: 2000, conc: 500 });
    add("Magnesium sulfate IV", d.t, "once, over 20 min", (d.v ? "**" + d.v + "** of 50% (500 mg/mL). " : "") + "Dilute to 60 mg/mL or weaker.", "25–75 mg/kg, max 2 g. Risk of hypotension: have a fluid bolus available.");
    d = by(w, 0.01, 0.01, "mg", { max: 0.25, conc: 1 });
    add("Terbutaline SC", d.t, "every 20 min × 3, then every 2–6 h", (d.v ? "**" + d.v + "** of 1 mg/mL" : "1 mg/mL") + ", undiluted.", "0.01 mg/kg, max 0.25 mg. For minimal air entry.");
    d = by(w, 4, 10, "mcg", { max: 1000 });
    add("Terbutaline IV", d.t, "load over 30 min, then 0.2–5 mcg/kg/min", "Loading dose from the 1 mg/mL ampoule.", "Load 4–10 mcg/kg, max 1 mg. Start low and increase every 30 min. Reported up to 10 mcg/kg/min. ECG, K⁺ and troponin.");
    d = by(w, 6, 6, "mg", { max: 500, conc: 25 }); var r = no ? null : a < 6 / 52 ? [0.2, 0.2] : a < 0.5 ? [0.5, 0.5] : a < 1 ? [0.6, 0.7] : a < 9 ? [1, 1.2] : a < 12 ? [0.9, 0.9] : [0.7, 0.7], i = r && w ? by(w, r[0], r[1], "mg/h").t : "";
    add("Aminophylline IV", d.t, "load over 20 min; skip if already on theophylline", (d.v ? "**" + d.v + "** of 25 mg/mL, diluted. " : "") + (i ? "Then **" + i + "** (" + r[0] + (r[1] !== r[0] ? "–" + r[1] : "") + " mg/kg/h at this age)." : "Then 0.2–1.2 mg/kg/h by age."), "Load 6 mg/kg; the 500 mg cap is usual practice. Level 30 min after the load: 10–20 mg/L. Seizures can be the first sign of toxicity.");
    add("Heliox", "70:30 or 80:20", "helium to oxygen", "By tight-fitting mask or through the ventilator circuit.", "Reduces work of breathing in upper airway obstruction and severe asthma. Ineffective if the requirement exceeds about 40% oxygen.");
    group("mu", "Mucus clearance");
    add("Acetylcysteine (NAC) nebulizer", no ? "Add age" : a < 1 ? "1–2 mL of 20%" : a < 12 ? "3–5 mL of 20%" : "5–10 mL of 10% or 20%", "3–4 times daily", no ? "20% is 200 mg/mL." : a < 12 ? "Add an equal volume of 0.9% saline or sterile water, to make 10%. Or give " + (a < 1 ? "2–4" : "6–10") + " mL of 10% as it is." : "Use as supplied.", "Give salbutamol 10–15 min before, then physiotherapy and suction. Sulfur odor.", "Can cause bronchospasm: caution in asthma. AARC 2015 does not recommend routine use for airway clearance.");
    add("Dornase alfa (Pulmozyme)", !no && a < 0.25 ? "No set dose" : "2.5 mg", !no && a < 0.25 ? "under 3 months" : no || a < 5 ? "once daily" : "once daily; twice in some", "**2.5 mL** of 1 mg/mL, undiluted. Never mix with another nebulizer drug. Refrigerate and protect from light.", "Licensed for cystic fibrosis. Give salbutamol before if wheezy, and physiotherapy after.", "Without cystic fibrosis it is off-label. AARC 2015 advises against it in hospital. ");
    add("3% saline nebulizer", !no && a >= 1.5 ? "Not for this age" : "4 mL", !no && a >= 1.5 ? "studied up to 18 months" : "every 2 h × 3, every 4 h × 5, then every 6 h", "Ready-made vial, with salbutamol first.", "Admitted infants with viral bronchiolitis only. Benefit is uncertain.", "Can cause acute bronchospasm. Not for use in the emergency department.");
    add("7% saline nebulizer", !no && a < 2 ? "Not under 2 years" : "4 mL", !no && a < 2 ? "" : "once or twice daily", "Salbutamol first. If not tolerated use 3–5%.", "Cystic fibrosis. Give the first dose under observation.", "Stop if there is major hemoptysis.");
    d = by(w, 0.004, 0.01, "mg", { max: 0.2, conc: 0.2 });
    add("Glycopyrrolate IV or IM", d.t, "3–4 times daily", d.v ? "**" + d.v + "** of 0.2 mg/mL." : "0.2 mg/mL.", "For sialorrhea, not for thick secretions. 4–10 mcg/kg, max 0.2 mg a dose and 0.8 mg a day.", "Thickens secretions: risk of obstruction of a small endotracheal tube.");
    group("up", "Airway edema");
    d = by(w, 0.5, 0.5, "mL", { max: 5 }); if (w > 5 && !no && a <= 4) d.t = "2.5–" + f(Math.min(5, 0.5 * w)) + " mL";
    add("Epinephrine nebulizer, 1 mg/mL", d.t, "once, repeat by effect", "With 3 mL of 0.9% saline.", "0.5 mL/kg, max 5 mL. Up to 4 years the Harriet Lane maximum is 2.5 mL; other sources allow 5 mL. Works within 30 min and wears off by 2 h, so monitor for 2–4 h.");
    d = no || a < 4 ? by(w, 0.05, 0.1, "mL", { max: 0.5 }) : { t: "0.5 mL" };
    add("Racemic epinephrine 2.25%", d.t, no || a < 4 ? "no more often than every 1–2 h" : "every 3–4 h if needed", "Make up to 3 mL with 0.9% saline, over 15 min.", (no || a < 4 ? "0.05–0.1 mL/kg, max 0.5 mL. " : "") + "ECG if given more often than every 1–2 h.");
    d = by(w, 0.6, 0.6, "mg", { max: 16 });
    add("Dexamethasone, croup or asthma", d.t, "croup: once. Asthma: daily for 1–2 days", "PO, IV or IM.", "0.6 mg/kg, max 16 mg.");
    d = by(w, 0.5, 0.5, "mg", { max: 10 });
    add("Dexamethasone, around extubation", d.t, "every 6 h, up to 6 doses", "IV. Start 6–12 h before.", "0.5 mg/kg, max 10 mg. For a child at risk of stridor.");
    add("Budesonide nebulizer, croup", "2 mg", "once", "Two 1 mg vials. Suspension: shake, do not use an ultrasonic nebulizer.", "When dexamethasone cannot be given.");
    group("st", "Steroids for asthma");
    d = by(w, 2, 2, "mg", { max: 80 });
    add("Methylprednisolone IV", d.t, "load, then 2 mg/kg/day in 2–4 doses", "", "Load 2 mg/kg, max 80 mg. Then max " + (no ? "60 mg/day under 12 years, 80 mg/day after" : a < 12 ? "60 mg/day" : "80 mg/day") + ".");
    d = by(w, 2, 2, "mg", { max: 60 });
    add("Prednisolone PO", d.t + (w ? " a day" : "/day"), "for 5–7 days", "One dose or two.", "2 mg/kg/day, max 60 mg/day. Equivalent to IV when enteral absorption is intact.");
    group("ab", "Inhaled antibiotics");
    add("Tobramycin nebulizer", !no && a < 6 ? "No set dose" : "300 mg", !no && a < 6 ? "under 6 years" : "every 12 h, 28 days on and 28 off", "Ready-made vial. Give last, after bronchodilator and physiotherapy.", "Cystic fibrosis with Pseudomonas.", "Avoid with IV aminoglycosides or other nephrotoxic or ototoxic drugs.");
    add("Aztreonam nebulizer", !no && a < 7 ? "No set dose" : "75 mg", !no && a < 7 ? "under 7 years" : "3 times daily, at least 4 h apart, 28 days on and 28 off", "Altera nebulizer only. Give last.", "Cystic fibrosis with Pseudomonas.");
    group("pv", "Pulmonary vasodilators and respiratory stimulants");
    add("Inhaled nitric oxide", "20 ppm", "start, then wean slowly", "Not per kg. Check methemoglobin and NO₂.", "Higher than 20 ppm rarely adds benefit. No abrupt withdrawal: rebound pulmonary hypertension.");
    var s = no ? ["Add age", ""] : a < 1 / 12 ? ["Specialist dose", "0.5–3 mg/kg every 6–12 h reported"] : a < 1 || !w ? [by(w, 0.25, 0.25, "mg").t, "every 6 h to start"] : w < 8 ? [by(w, 0.25, 0.25, "mg").t, "every 6 h to start"] : [w <= 20 ? "10 mg" : "20 mg", "3 times daily"];
    add("Sildenafil PO", s[0], s[1], "Suspension 2.5 or 10 mg/mL.", "Pulmonary hypertension, with cardiology.", "Never with nitrates. Caution in sepsis and hypotension. Avoid high long-term doses at 1–17 years.");
    if (no || a < 0.5) { d = by(w, 20, 20, "mg", { conc: 20 }); var m = by(w, 5, 10, "mg", { conc: 20 }); add("Caffeine citrate, preterm apnea", d.t, "once over 30 min, then daily", (d.v ? "Load **" + d.v + "** of 20 mg/mL. After 24 h: **" + m.t + "** (" + m.v + ") once daily over 10 min." : "Then 5–10 mg/kg once daily."), "Load 20 mg/kg as citrate. Trough 5–25 mg/L."); }
    return G;
  }
  addCalc({ id: "resp-meds", group: "respiratory", name: "Respiratory Medicines and Nebulizers", blurb: "NAC, dornase alfa, salbutamol, hypertonic saline and more", duo: true,
    fields: [field("w", "Weight (kg)", { prefill: "weight", opt: true }), field("a", "Age (years)", { prefill: "age", opt: true }), pick("g", "Show", [["", "All"], ["bd", "Bronchodilators"], ["mu", "Mucus clearance"], ["up", "Airway edema"], ["st", "Steroids for asthma"], ["ab", "Inhaled antibiotics"], ["pv", "Pulmonary vasodilators, respiratory stimulants"]], "")],
    compute: function (v) {
      if (v.w != null && !(v.w >= 0.4 && v.w <= 200) || v.a != null && !(v.a >= 0 && v.a <= 21)) return { headline: ["Check", "Weight or age"], lines: ["Weight 0.4–200 kg, age 0–21 years."] };
      return { tile: "", meds: list(v.w, v.a).filter(function (g) { return !v.g || g.id === v.g; }), lines: [v.w == null || v.a == null ? "Add " + [v.w == null ? "weight" : "", v.a == null ? "age" : ""].filter(Boolean).join(" and ") + " for amounts." : "Tap a medicine for how to prepare it."] }; },
    formula: "Dose per kg × weight, held at the maximum, or a fixed dose by age. Volumes use the strength shown; check the label. Order for inhaled drugs: bronchodilator, mucolytic, physiotherapy and suction, then steroid or antibiotic last.",
    source: "Harriet Lane Handbook, 2026: Table 1.6 (status asthmaticus) and formulary.\nStrickland SL, Rubin BK, Haas CF, et al. AARC clinical practice guideline: effectiveness of pharmacologic airway clearance therapies in hospitalized patients. Respir Care. 2015;60(7):1071-1077. DOI: 10.4187/respcare.04165. PMID: 26113566.\nden Hollander B, Linssen RSN, Cortjens B, et al. Use of dornase alfa in the paediatric intensive care unit: current literature and a national cross-sectional survey. Eur J Hosp Pharm. 2022;29(3):123-128. DOI: 10.1136/ejhpharm-2020-002507. PMID: 33122405.\nEpinephrine nebulizer up to 5 mL and nitric oxide 20 ppm: Manual of Pediatric Cardiac Care, 2nd ed.\nInhaler technique, dilution volumes, nebulizer type and the aminophylline cap: usual practice." });
  function rows(w, a, names) { var all = []; list(w, a).forEach(function (g) { all = all.concat(g.rows); }); return names.map(function (n) { return all.find(function (r) { return r.n === n; }); }).filter(Boolean); }
  return { list: list, rows: rows, pages: {} };
})();
