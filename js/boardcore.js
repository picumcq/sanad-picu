"use strict";
/* Arithmetic of the daily boards. Pure functions, tested in tools/test.js.
   Fluid terms follow the pediatric ADQI consensus 2024 (PMID 37934274). Cardiac thresholds are those of the app's low cardiac output and bleeding chapters. */
var BOARDK = (function () {
  function n(x) { return typeof x === "number" && isFinite(x); }
  /* rows: [{ i: mL in, o: mL out in total, u: urine mL, h: hours, x: { field: 1 } when the typed value is not usable }]. base in kg, or null until it is confirmed.
     A blank is "not recorded" and is never read as 0. A period with a gap or an error has no balance, and the cumulative value is withheld until every period is complete. */
  function fluid(base, rows, now) {
    var W = base > 0 ? base : null, cum = 0, ok = 0, out = [], errs = [], gaps = [], LAB = { i: "intake", o: "total output", u: "urine", h: "hours" }; if (!rows.length && !W) return null;
    rows.forEach(function (r, k) {
      var no = k + 1, bad = [], miss = [], x = r.x || {}, q = { bal: null, cum: null, pct: null, uo: null, miss: miss, bad: bad, warn: [] };
      ["i", "o", "u", "h"].forEach(function (f) { if (x[f]) bad.push("Check " + LAB[f] + ": the value is outside the accepted range"); else if (!n(r[f])) miss.push(f); });
      if (n(r.u) && n(r.o) && r.u > r.o) bad.push("Urine " + r.u + " mL exceeds the total output of " + r.o + " mL. Total output includes urine");
      if (n(r.h) && !(r.h > 0)) bad.push("Hours must be above 0");
      if (!bad.length && n(r.i) && n(r.o)) { q.bal = r.i - r.o; cum += q.bal; ok++; if (ok === no) { q.cum = cum; q.pct = W ? cum / 1000 / W * 100 : null; } }
      if (!bad.length && n(r.u) && n(r.h) && W) q.uo = r.u / W / r.h;
      if (!bad.length && n(r.u) && r.u === 0) q.warn.push("Urine recorded as 0 mL: confirm catheter patency and the record");
      if (W && n(r.h) && r.h > 0) ["i", "o"].forEach(function (f) { if (n(r[f]) && r[f] / W / r.h * 24 > 300) q.warn.push(LAB[f].replace(/^./, function (c) { return c.toUpperCase(); }) + " above 300 mL/kg/day: check the unit and the hours"); });
      bad.forEach(function (t) { errs.push([no, t]); }); miss.forEach(function (f) { if (f === "i" || f === "o") gaps.push([no, LAB[f]]); }); out.push(q);
    });
    var full = rows.length > 0 && ok === rows.length, w = now > 0 && W ? (now - W) / W * 100 : null, pct = full && W ? cum / 1000 / W * 100 : null;
    return { rows: out, base: W, complete: full, counted: ok, sum: cum, cum: full ? cum : null, pct: pct, weight: w, gap: w != null && pct != null ? w - pct : null, errors: errs, gaps: gaps };
  }
  function vis(v) { return (v.dop || 0) + (v.dob || 0) + 100 * (v.epi || 0) + 100 * (v.nor || 0) + 10 * (v.mil || 0) + 10000 * (v.vas || 0); }
  // One set of observations; p: the previous set, for the trend. sv: single-ventricle or mixing lesion.
  function cardiac(v, p, w, sv) {
    var o = { vis: vis(v), avd: n(v.sao2) && n(v.svo2) ? v.sao2 - v.svo2 : null, uo: n(v.urine) && w ? v.urine / w : null, ct: n(v.drain) && w ? v.drain / w : null, pp: n(v.sbp) && n(v.dbp) ? v.sbp - v.dbp : null, dl: null, flags: [] }, F = o.flags, add = function (l, t) { F.push([l, t]); };
    o.oer = o.avd != null && v.sao2 > 0 ? o.avd / v.sao2 * 100 : null;
    if (p && n(v.lac) && n(p.lac) && n(v.t) && n(p.t) && v.t > p.t) o.dl = (v.lac - p.lac) / ((v.t - p.t) / 36e5);
    if (o.dl != null && o.dl >= 0.75) add(2, "Lactate rising " + o.dl.toFixed(1) + " mmol/L/h (0.75 or more)"); else if (n(v.lac) && v.lac > 4) add(1, "Lactate " + v.lac + " mmol/L");
    if (o.avd != null && o.avd > 30) add(2, "Arteriovenous saturation difference " + Math.round(o.avd) + "% (above 30%)");
    if (!sv && n(v.svo2) && v.svo2 < 70 && !(o.avd > 30)) add(1, "Venous saturation " + v.svo2 + "% (goal 70% or more)");
    if (o.uo != null && o.uo < 1) add(1, "Urine output " + o.uo.toFixed(1) + " mL/kg/h (below 1)");
    if (n(v.grad) && v.grad > 7) add(1, "Core–peripheral gradient " + v.grad + " °C (above 7)");
    if (o.ct != null) { if (o.ct > 10) add(2, "Chest drain " + o.ct.toFixed(1) + " mL/kg/h: re-exploration threshold"); else if (o.ct > 5) add(2, "Chest drain " + o.ct.toFixed(1) + " mL/kg/h: surgical review"); else if (o.ct > 3) add(1, "Chest drain " + o.ct.toFixed(1) + " mL/kg/h (expected below 3)"); }
    if (p && n(v.drain) && n(p.drain) && w && p.drain / w > 2 && v.drain / w < 0.5 && (n(v.cvp) && n(p.cvp) && v.cvp > p.cvp || n(v.lap) && n(p.lap) && v.lap > p.lap)) add(3, "Drainage stopped with rising filling pressure: **tamponade until excluded**");
    if (n(v.ica) && v.ica < 1.1) add(1, "Ionized calcium " + v.ica + " mmol/L (below 1.1)");
    if (n(v.map) && n(v.goal) && v.map < v.goal) add(2, "MAP " + v.map + " mmHg, below the goal of " + v.goal);
    if (n(v.temp) && v.temp > 37.5) add(1, "Temperature " + v.temp + " °C: raises oxygen demand and heart rate in JET");
    F.sort(function (a, b) { return b[0] - a[0]; });
    var low = F.filter(function (f) { return /Lactate rising|Arteriovenous|Venous sat|Urine|gradient/.test(f[1]); }).length; o.lcos = low >= 2; return o;
  }
  return { fluid: fluid, vis: vis, cardiac: cardiac };
})();
