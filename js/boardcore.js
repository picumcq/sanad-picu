"use strict";
/* Arithmetic of the daily boards. Pure functions, tested in tools/test.js.
   Fluid terms follow the pediatric ADQI consensus 2024 (PMID 37934274). Cardiac thresholds are those of the app's low cardiac output and bleeding chapters. */
var BOARDK = (function () {
  function n(x) { return typeof x === "number" && isFinite(x); }
  // rows: [{ i: mL in, o: mL out, h: hours, u: urine mL }]. anchor in kg.
  function fluid(anchor, rows, now) {
    var cum = 0, out = []; if (!(anchor > 0)) return null;
    rows.forEach(function (r) { var b = (r.i || 0) - (r.o || 0), h = r.h > 0 ? r.h : 24; cum += b; out.push({ bal: b, cum: cum, pct: cum / 1000 / anchor * 100, day: b / 1000 / anchor * 100, uo: n(r.u) ? r.u / anchor / h : null }); });
    var L = out[out.length - 1] || null, w = now > 0 ? (now - anchor) / anchor * 100 : null;
    return { rows: out, cum: cum, pct: L ? L.pct : 0, weight: w, gap: w != null && L ? w - L.pct : null };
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
