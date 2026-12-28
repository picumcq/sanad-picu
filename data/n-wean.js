"use strict";
/* Printable weaning plan: infusion to enteral conversion, overlap, and a taper that never reduces two classes on one day. */
(function () {
  var OP = [["none", "None"], ["fent", "Fentanyl, mcg/kg/h"], ["morph", "Morphine, mcg/kg/h"]];
  // Rows as a compact table on a phone, not one card per row.
  function compact(t) { var head = true; return t.map(function (l) { if (l.charAt(0) !== "|") { head = true; return l; } var o = (head ? ">>" : ">") + l.slice(1, -2); head = false; return o; }).join("\n"); }
  addCalc({ id: "wean-plan", group: "neuro", name: "Opioid & Sedative Weaning Plan", blurb: "Infusions to methadone or morphine, lorazepam and clonidine: overlap, rescue doses and a day-by-day taper, on one printed page.",
    fields: [field("w", "Weight (kg)", { prefill: "weight" }), field("a", "Age (years)", { prefill: "age" }), field("d", "Days of infusion", { hint: "The longest one" }), pick("op", "Opioid infusion", OP, "fent"), field("or", "Opioid rate", { optional: true, hint: "Average of the last 24 h, in mcg/kg/h" }), field("ob", "Opioid boluses in 24 h", { optional: true, hint: "Total, in mcg/kg" }), pick("oe", "Enteral opioid", [["meth", "Methadone every 8 h"], ["mpo", "Morphine every 4 h"]]), field("mr", "Midazolam rate (mg/kg/h)", { optional: true, hint: "Leave empty if not used" }), field("mb", "Midazolam boluses in 24 h", { optional: true, hint: "Total, in mg/kg" }), field("dr", "Dexmedetomidine rate (mcg/kg/h)", { optional: true, hint: "Leave empty if not used" }), pick("rk", "Starting conversion", [["std", "Standard"], ["low", "Cautious: somnolent, apnea risk, under 3 months, renal or hepatic impairment"]]), pick("st", "Taper step", [["auto", "By days of infusion"], ["20", "20% of the original dose"], ["10", "10% of the original dose"]])],
    compute: function (v) {
      var w = v.w, a = v.a, d = v.d, low = v.rk === "low";
      if (!(w > 0) || a == null || a < 0 || !(d >= 0)) return null;
      if (w < 1 || w > 150 || a > 25 || d > 365) return { headline: ["Check", "Weight 1–150 kg, age up to 25 years, days up to 365"], lines: [] };
      var hasO = v.op !== "none" && v.or > 0, hasM = v.mr > 0, hasD = v.dr > 0;
      if (!hasO && !hasM && !hasD) return null;
      if (hasO && v.op === "fent" && v.or > 20 || hasO && v.op === "morph" && v.or > 200 || hasM && v.mr > 1 || hasD && v.dr > 3) return { headline: ["Check", "Rate outside the expected range"], lines: ["Fentanyl up to 20 mcg/kg/h, morphine up to 200 mcg/kg/h, midazolam up to 1 mg/kg/h, dexmedetomidine up to 3 mcg/kg/h. Check the unit."] };
      if (hasO && v.op === "morph" && v.or < 1 || hasO && v.op === "fent" && v.or < 0.1) return { headline: ["Check", "Opioid rate is very low"], lines: ["Enter the rate in mcg/kg/h, not in mg/kg/h or mcg/kg/min."] };
      if (hasO && v.op === "fent" && v.oe === "mpo") return { headline: ["Check", "Fentanyl is converted to methadone in this plan"], lines: ["After prolonged fentanyl the equianalgesic ratio to oral morphine is not reliable. Choose methadone, or ask the pain service or pharmacist."] };
      if (a < 0.0767) return { headline: ["Check", "Under 28 days: neonatal protocol"], lines: ["Clearance is much lower in the newborn. Plan the wean with neonatology and pharmacy."] };
      function f(x) { return Dose.num(x >= 10 ? Math.round(x) : x >= 1 ? Math.round(x * 10) / 10 : x >= 0.1 ? Math.round(x * 100) / 100 : Math.round(x * 1000) / 1000); }
      var L = [], T = [], H, O = null, B = null, K = null, capN = [];
      if (d <= 5) {
        var R = ["| Day | " + [hasO && (v.op === "fent" ? "Fentanyl" : "Morphine"), hasM && "Midazolam", hasD && "Dexmedetomidine"].filter(Boolean).join(" | ") + " |"], F = d < 3 ? [0.5, 0] : [0.8, 0.6, 0.4, 0.2, 0];
        F.forEach(function (k, i) { R.push("| **" + (i + 1) + "** | " + [hasO && (k ? f(v.or * k) + " mcg/kg/h" : "Stop"), hasM && (k ? f(v.mr * k) + " mg/kg/h" : "Stop"), hasD && (k ? f(v.dr * k) + " mcg/kg/h" : "Stop")].filter(Boolean).join(" | ") + " |"); });
        return { headline: ["Up to 5 days of infusion", d < 3 ? "Reduce by 50%, then stop" : "IV taper, 20% daily"], set: compact(R), lines: ["**Enteral conversion is not routinely required.** Convert if WAT-1 is 3 or more on two occasions, or with 3 or more drug classes.", (hasO ? 1 : 0) + (hasM ? 1 : 0) + (hasD ? 1 : 0) > 1 ? "Two or more infusions: reduce the opioid and the benzodiazepine 12 h apart, dexmedetomidine last." : "Percentages refer to the starting rate.", "**WAT-1 every 12 h** until 72 h after stopping."] };
      }
      if (hasO) {
        var day = (v.or * 24 + (v.ob > 0 ? v.ob : 0)) * w / 1000, k, n, cap;
        if (v.oe === "meth") { k = v.op === "fent" ? (low ? 1 : 2.5) : (low ? 0.1 : 0.25); n = 3; cap = Math.min(10, 0.1 * w); } else { k = low ? 1.5 : 2; n = 6; cap = Math.min(15, 0.3 * w); }
        var one = day * k / n, c = one > cap; if (c) one = cap;
        O = { n: v.oe === "meth" ? "Methadone" : "Morphine PO", q: v.oe === "meth" ? 8 : 4, x: one, c: c, src: (v.op === "fent" ? "Fentanyl " : "Morphine ") + f(day) + " mg/day × " + k + " ÷ " + n, inf: v.op === "fent" ? "Fentanyl" : "Morphine", rate: v.or, u: "mcg/kg/h" };
        if (c) capN.push(O.n.replace(" PO", "").toLowerCase());
      }
      if (hasM) { var md = (v.mr * 24 + (v.mb > 0 ? v.mb : 0)) * w, lz = md / 8 / 4 * (low ? 0.5 : 1), lc = Math.min(2, 0.1 * w), ov = lz > lc; if (ov) lz = lc; B = { n: "Lorazepam", q: 6, x: lz, c: ov, src: "Midazolam " + f(md) + " mg/day ÷ 8 ÷ 4" + (low ? ", halved" : ""), inf: "Midazolam", rate: v.mr, u: "mg/kg/h" }; if (ov) capN.push("lorazepam"); }
      if (hasD) { var ck = v.dr > 1 && !low ? 4 : 2, cx = Math.min(100, ck * w); K = { n: "Clonidine", q: 6, x: cx, c: ck * w > 100, src: ck + " mcg/kg", inf: "Dexmedetomidine", rate: v.dr, u: "mcg/kg/h" }; }
      function amt(z, m) { return f(z.x * m) + (z === K ? " mcg" : " mg"); }
      T.push("| Enteral drug | Starting dose |");
      [O, B, K].forEach(function (z) { if (z) T.push("| **" + z.n + "** | **" + amt(z, 1) + "** every " + z.q + " h" + (z.c ? " (starting limit)" : "") + " ;; " + z.src + " |"); });
      T.push("### Infusion during the overlap", "| Infusion | After doses 1 → 4 |");
      [O, B, K].forEach(function (z) { if (z) T.push("| **" + z.inf + "** | " + (z === K ? [0.75, 0.5, 0.25] : [1, 0.5, 0.25]).map(function (m) { return f(z.rate * m); }).join(" → ") + " → **Stop** ;; " + z.u + " |"); });
      var step = v.st === "auto" ? (d > 10 ? 10 : 20) : +v.st, N = 100 / step, two = O && B, day0 = 4, rows = [], end;
      function lev(i) { return i > N - 0.5 ? "**Stop**" : null; }
      if (O || B) {
        T.push("### Taper", "| Step | " + (O ? O.n + ", every " + O.q + " h" : "") + (two ? " | " : "") + (B ? B.n + ", every " + B.q + " h" : "") + " |");
        for (var i = 1; i <= N; i++) { var m = 1 - i * step / 100, c1 = day0 + (two ? 2 * (i - 1) : i - 1), t = function (z, dd) { return "Day " + dd + ": " + (lev(i) || amt(z, m)); }; end = two ? c1 + 1 : c1; T.push("| **" + i + "** | " + (O ? t(O, c1) : "") + (two ? " | " : "") + (B ? t(B, two ? c1 + 1 : c1) : "") + " |"); }
      } else end = day0 - 1;
      if (K) { var s = end + 1; T.push("### Clonidine, last", "| Period | Dose |"); [["every 6 h", 0], ["every 8 h", 2], ["every 12 h", 4], ["every 24 h, then stop", 6]].forEach(function (x) { T.push("| **Days " + (s + x[1]) + "–" + (s + x[1] + 1) + "** | " + amt(K, 0.5) + " " + x[0] + " |"); }); end = s + 7; }
      L.push("**Day 1 is the first enteral dose.** Days 2–3: same doses. Start the taper only if WAT-1 is below 3 for 24 h.");
      if (two) L.push("**Opioid and lorazepam are never reduced on the same day.**"); if (K) L.push("Hold clonidine for bradycardia or hypotension for age.");
      if (capN.length) L.push("**Starting limit applied to " + capN.join(" and ") + ":** the calculated dose was higher. Expect rescue doses, and adjust on day 2.");
      L.push("**Rescue:** " + [O && "morphine " + f(Math.min(2, 0.05 * w)) + " mg IV or PO every 2–4 h", B && "midazolam " + f(Math.min(2, 0.05 * w)) + " mg IV", K && !O && !B && "extra clonidine dose"].filter(Boolean).join("; ") + ". More than 3 in 24 h: increase the scheduled dose by 10–20%.");
      if (O && v.oe === "meth") L.push("**QTc before methadone and on day 3–5.** Accumulates for 5 days: hold the dose for SBS −2 or below, or bradypnea.");
      L.push("**WAT-1 every 12 h** until 72 h after the last dose. 3 or more: rescue, hold 24–48 h, return to the previous dose.");
      if (a < 0.25) L.push("**Under 3 months:** cautious conversion and continuous monitoring.");
      if (low && O) L.push("Cautious conversion chosen: withdrawal is more likely on day 1–2.");
      L.push("Round each dose to a volume that can be measured.", "☐ QTc ☐ Interactions ☐ Concentration in mg/mL ☐ Rescue prescribed ☐ Pharmacist check");
      var z0 = O || B || K; H = [z0.n + ", starting dose", amt(z0, 1) + " every " + z0.q + " h"];
      return { headline: H, set: compact(T), lines: L };
    },
    formula: "Methadone, mg/day = fentanyl, mg/day × 2.5 (cautious × 1), or IV morphine, mg/day × 0.25 (cautious × 0.1). Divided every 8 h, at most 0.1 mg/kg and 10 mg a dose to start.\nMorphine PO, mg/day = IV morphine × 2 (cautious × 1.5), every 4 h, at most 0.3 mg/kg and 15 mg.\nLorazepam, mg/day = midazolam, mg/day ÷ 8, every 6 h, at most 0.1 mg/kg and 2 mg.\nClonidine 2 mcg/kg every 6 h, or 4 mcg/kg if dexmedetomidine is above 1 mcg/kg/h, at most 100 mcg.\nTaper: 20% steps for 6–10 days of infusion, 10% steps after that.",
    source: ["Siddappa R, et al. Paediatr Anaesth. 2003;13(9):805-810. DOI: 10.1046/j.1460-9592.2003.01153.x. PMID: 14617122 (fentanyl to methadone).", "Tobias JD. Crit Care Med. 2000;28(6):2122-2132. DOI: 10.1097/00003246-200006000-00079. PMID: 10890677 (midazolam to lorazepam, overlap).", "Liu J, et al. J Pediatr Pharmacol Ther. 2020;25(4):278-287. DOI: 10.5863/1551-6776-25.4.278. PMID: 32461740 (clonidine).", "Smith HAB, et al. PANDEM guideline. Pediatr Crit Care Med. 2022;23(2):e74-e110. DOI: 10.1097/PCC.0000000000002873. PMID: 35119438.", "Harriet Lane Handbook, 2026; Rogers' Textbook of Pediatric Intensive Care, 5th ed., ch. 14; Fuhrman and Zimmerman's Pediatric Critical Care, 6th ed., ch. 132.", "Alternating days, dose limits, cautious factors and the clonidine taper are usual practice."].join("\n") });
})();
