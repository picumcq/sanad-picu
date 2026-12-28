"use strict";
/* Maintenance, deficit and insensible loss in one tool. Harriet Lane 2026 ch. 11; Rogers' Textbook, 5th ed. */
var FLUIDS = (function () {
  var CAP = 2880; // 120 mL/h, the expert ceiling quoted in Harriet Lane 2026
  var IWL = { vent: [300, "ventilated, humidified gas"], usual: [400, "usual"], hot: [500, "fever or fast breathing"] };
  function t(x) { return x < 10 ? (Math.round(x * 10) / 10).toString() : Math.round(x).toLocaleString("en-US"); }
  function calc(v) {
    var w = v.w, raw = w <= 10 ? w * 100 : w <= 20 ? 1000 + (w - 10) * 50 : 1500 + (w - 20) * 20, day = Math.min(raw, CAP), m = day / 24;
    var k = IWL[v.loss] || IWL.usual, bsa = v.ht > 0 ? Math.sqrt(v.ht * w / 3600) : (4 * w + 7) / (w + 90), iwl = k[0] * bsa;
    var r = { day: day, m: m, capped: raw > CAP, bsa: bsa, iwlDay: iwl, iwl: iwl / 24, k: k };
    if (v.pct > 0) { r.full = w * v.pct * 10; r.left = Math.max(0, r.full - (v.bolus || 0)); r.a = m + r.left / 16; r.b = m + r.left / 32; r.d24 = m + r.left / 24; r.d48 = m + r.left / 48; }
    return r;
  }
  function compute(v) {
    if (!(v.w > 0)) return null;
    if (v.w > 200) return { headline: ["Check", "Weight in kg"], lines: [] };
    if (v.pct < 0 || v.pct > 20) return { headline: ["Check", "Dehydration 0–20%"], lines: ["Above 15% is rare. Treat shock first, then reassess. "] };
    if (v.ht != null && (v.ht < 30 || v.ht > 220)) return { headline: ["Check", "Height in cm"], lines: [] };
    if (v.bolus < 0) return { headline: ["Check", "Bolus in mL"], lines: [] };
    var r = calc(v), rate = function (x) { return "**" + t(x) + " mL/h**"; }, day = function (x) { return t(x) + "\u00a0mL/day"; }, T = "", L = [];
    if (r.left != null) {
      T += "### Maintenance + deficit\n>> Plan | Total rate\n> 24 h, two steps | First 8 h: " + rate(r.a) + " ;; Next 16 h: " + rate(r.b) + "\n> 24 h, even | " + rate(r.d24) + "\n> 48 h, hypernatremia | " + rate(r.d48) + "\n---\n";
      L.push("Deficit " + t(r.full) + " mL" + (v.bolus > 0 ? " − bolus " + t(v.bolus) + " = **" + t(r.left) + " mL remaining**." : "."));
      if (r.left === 0) L.push("The bolus already covers the deficit. Continue maintenance and replacement of losses.");
      if (v.pct >= 9) L.push("**If perfusion is poor, treat shock first** with isotonic boluses, then start this plan.");
    } else if (v.bolus > 0) L.push("Enter the % dehydration to include the bolus.");
    if (r.capped) L.push("Maintenance is capped at 120 mL/h, the maximum used by most experts.");
    T += "### Multiples of maintenance\n>> Rate | mL/h and typical use\n" + [["⅔ ×", 2 / 3, "Elevated ADH: pulmonary or CNS disease, postoperative"], ["1 ×", 1, "Most children"], ["1.5 ×", 1.5, "Salicylate poisoning, hyperammonemia"], ["2 ×", 2, "Upper range for rhabdomyolysis, hypercalcemia, pancreatitis"]].map(function (x) { return "> " + x[0] + " | " + rate(r.m * x[1]) + ", " + day(r.day * x[1]) + " ;; " + x[2]; }).join("\n");
    T += "\n---\n### Insensible water loss\n>> Part | Amount\n> This patient, " + r.k[1] + " | " + rate(r.iwl) + ", " + day(r.iwlDay) + " ;; " + r.k[0] + " mL/m²/day × " + r.bsa.toFixed(2) + " m²\n> Published range | " + t(300 * r.bsa / 24) + "–" + t(500 * r.bsa / 24) + " mL/h ;; 300–500 mL/m²/day\n> Estimate | " + t(r.m / 3) + " mL/h ;; One third of maintenance\n> Anuria, or urine replaced separately | " + rate(r.iwl) + " **+ urine**, mL for mL";
    return { headline: ["Maintenance", t(r.m) + " mL/h"], lines: ["**" + t(r.day) + " mL/day.**"].concat(L), table: T };
  }
  return { calc: calc, compute: compute };
})();
