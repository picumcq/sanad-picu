"use strict";
/* One corrected-QT tool: count small boxes on the ECG paper, get every formula. 25 mm/s, 1 small box = 40 ms. */
var QTC = (function () {
  function n1(x) { return (Math.round(x * 10) / 10).toString(); }
  function all(qtBoxes, rrBoxes) {
    var qt = qtBoxes * 40, rr = rrBoxes * 0.04, hr = 1500 / rrBoxes;
    return { qt: qt, rr: rr * 1000, hr: hr, baz: qt / Math.sqrt(rr), fri: qt / Math.cbrt(rr), fra: qt + 154 * (1 - rr), hod: qt + 1.75 * (hr - 60) };
  }
  function compute(v) {
    if (!(v.qt > 0) || !(v.rr > 0)) return null;
    if (v.rr < 4 || v.rr > 50) return { headline: ["Check", "RR 4–50 boxes"], lines: ["Count small boxes. One large box equals 5 small boxes."] };
    if (v.qt >= v.rr) return { headline: ["Check", "QT must be shorter than RR"], lines: ["If the T wave merges with the next beat, the QT cannot be measured. Use another lead or a segment with a slower rate."] };
    var r = all(v.qt, v.rr), f = function (x) { return "**" + Math.round(x) + " ms**"; }, b = Math.round(r.baz), L = [];
    L.push(b >= 500 ? "**500 ms or more: high risk of torsades.** Stop QT-prolonging drugs, correct K⁺, Mg²⁺ and Ca²⁺, continuous ECG monitoring, cardiology consultation." : b > 460 ? "**Prolonged at any age.** Confirm manually on 3–5 beats, then assess for drugs, hypokalemia, hypomagnesemia or hypocalcemia." : b >= 440 ? "**Borderline.** Repeat at a lower heart rate and compare with previous ECGs." : b < 350 ? "**Short.** Remeasure, then consider hypercalcemia, digoxin or short QT syndrome." : "**Not prolonged.**");
    if (r.hr >= 100 && b >= 440 && r.fri <= 414) L.push("Bazett overcorrects in tachycardia. Fridericia is " + Math.round(r.fri) + " ms, within its limit of 414 for young children. Repeat when the child is calm.");
    return { headline: ["QTc, Bazett", b + " ms"], lines: L, table: ">> Formula | QTc\n> Bazett | " + f(r.baz) + "\n> Fridericia | " + f(r.fri) + "\n> Framingham | " + f(r.fra) + "\n> Hodges | " + f(r.hod) + "\n---\n>> Measured | Value\n> QT | " + n1(v.qt) + " × 40 = " + Math.round(r.qt) + " ms\n> RR | " + n1(v.rr) + " × 40 = " + Math.round(r.rr) + " ms\n> Heart rate | 1500 ÷ " + n1(v.rr) + " = " + Math.round(r.hr) + " a minute" };
  }
  /* The strip is drawn from the counts, so the brackets always match the boxes behind them. */
  function fig(v) {
    var ok = v.qt > 0 && v.rr >= 4 && v.rr <= 50 && v.qt < v.rr, q = ok ? v.qt : 9, rr = ok ? v.rr : 16, lead = Math.min(6, Math.max(3, rr - q)), N = Math.max(26, Math.ceil(lead + rr + Math.min(q + 2, 14))), W = 360, c = W / N, rows = Math.max(15, Math.ceil(176 / c)), H = rows * c, base = Math.round(rows * 0.62) * c, amp = Math.min(base - 46, 78), i, s = "";
    for (i = 0; i <= N; i++) s += '<path class="' + (i % 5 ? "eg" : "eg5") + '" d="M' + (i * c).toFixed(2) + " 0V" + H.toFixed(1) + '"/>';
    for (i = 0; i <= rows; i++) s += '<path class="' + (i % 5 ? "eg" : "eg5") + '" d="M0 ' + (i * c).toFixed(2) + "H" + W + '"/>';
    var gap = rr - q, sg = Math.max(0.35, Math.min(1.5, q * 0.12)), beats = [], k;
    for (k = -1; k < 4; k++) beats.push(lead + k * rr);
    function g(x, m, w) { var d = (x - m) / w; return Math.exp(-d * d / 2); }
    function y(x) { var z = 0; beats.forEach(function (r) { var on = r - 1; z += 0.13 * g(x, on - Math.min(2.6, gap * 0.5), Math.min(0.75, gap * 0.16)) - 0.1 * g(x, r - 0.62, 0.2) + g(x, r, 0.27) - 0.24 * g(x, r + 0.62, 0.22) + 0.27 * g(x, on + q - 2 * sg, x < on + q - 2 * sg ? sg * 1.4 : sg); }); return base - z * amp; }
    var d = ""; for (var x = 0; x <= N; x += 0.08) d += (d ? "L" : "M") + (x * c).toFixed(1) + " " + y(x).toFixed(1);
    var r0 = lead * c, r1 = (lead + rr) * c, q0 = (lead - 1) * c, q1 = (lead - 1 + q) * c, top = 27, bot = H - 27, px = (lead - 1 + q - 2 * sg) * c, pk = base - 0.27 * amp;
    function br(a, b, yy, cls, t, up) { var e = '<path class="' + cls + '" d="M' + a.toFixed(1) + " " + yy + "H" + b.toFixed(1) + '"/>', m = (b - a) / c, j; for (j = 0; j <= m + 0.01; j++) e += '<path class="' + cls + ' tk" d="M' + (a + j * c).toFixed(1) + " " + (yy - (j % 5 ? 3 : 5)) + "v" + (j % 5 ? 6 : 10) + '"/>'; e += '<path class="' + cls + ' tk" d="M' + b.toFixed(1) + " " + (yy - 5) + 'v10"/>'; var mid = Math.max(86, Math.min(W - 86, (a + b) / 2)); return e + '<text class="' + cls + '" text-anchor="middle" x="' + mid.toFixed(1) + '" y="' + (up ? yy - 10 : yy + 20) + '">' + t + "</text>"; }
    s += '<path class="egd q" d="M' + q0.toFixed(1) + " " + (base - 6).toFixed(1) + "V" + bot.toFixed(1) + "M" + q1.toFixed(1) + " " + (base - 6).toFixed(1) + "V" + bot.toFixed(1) + '"/><path class="egd r" d="M' + r0.toFixed(1) + " " + top + "V" + (base - amp).toFixed(1) + "M" + r1.toFixed(1) + " " + top + "V" + (base - amp).toFixed(1) + '"/>';
    s += '<path class="egt" d="' + d + '"/><path class="egd q" d="M' + (px + sg * c * 0.7).toFixed(1) + " " + (base - 0.27 * amp * 0.79).toFixed(1) + "L" + q1.toFixed(1) + " " + base.toFixed(1) + '"/>';
    s += '<text class="ew" text-anchor="middle" x="' + px.toFixed(1) + '" y="' + (pk - 6).toFixed(1) + '">T</text>';
    s += br(r0, r1, top, "r", "RR = " + n1(rr) + " small boxes", true) + br(q0, q1, bot, "q", "QT = " + n1(q) + " small boxes", false);
    return '<svg viewBox="0 0 ' + W + " " + H.toFixed(1) + '" role="img" aria-label="ECG paper. QT is ' + n1(q) + " small boxes, from the start of the QRS to the end of the T wave. RR is " + n1(rr) + ' small boxes, from one R peak to the next.">' + s + "</svg><figcaption>" + (ok ? "Drawn from the entered counts. " : "Example. Enter the counts to update the strip. ") + "1 small box = 40 ms, 1 large box = 200 ms, at 25 mm/s.</figcaption>";
  }
  LIB_CALCS.push({
    id: "qtc", group: "cardiovascular", name: "Corrected QT (QTc)", blurb: "QTc by all formulas from small-box counts", fig: fig, compute: compute,
    fields: [{ id: "qt", label: "QT, small boxes", hint: "Start of the QRS to the end of the T wave", step: "any" }, { id: "rr", label: "RR, small boxes", hint: "One R peak to the next", step: "any" }],
    formula: "- QT or RR in ms = small boxes × 40\n- Heart rate = 1500 ÷ RR boxes\n---\n>> Formula | QT in ms, RR in seconds\n> Bazett | QT ÷ √RR\n> Fridericia | QT ÷ ∛RR\n> Framingham | QT + 154 × (1 − RR)\n> Hodges | QT + 1.75 × (heart rate − 60)",
    source: "Phan DQ, Silka MJ, Lan YT, Chang RK. Comparison of formulas for calculation of the corrected QT interval in infants and young children. J Pediatr. 2015;166(4):960-964. DOI: 10.1016/j.jpeds.2014.12.037. PMID: 25648293. (Abstract read.)\nAndršová I, Hnatkova K, Helánová K, et al. Problems with Bazett QTc correction in paediatric screening of prolonged QTc interval. BMC Pediatr. 2020;20:558. DOI: 10.1186/s12887-020-02460-8. PMID: 33317470.\nHarriet Lane Handbook, 24th ed., 2026, chapter 7: normal QTc by age.\nRautaharju PM, Surawicz B, Gettes LS. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram, part IV. J Am Coll Cardiol. 2009;53(11):982-991. DOI: 10.1016/j.jacc.2008.12.014. PMID: 19281931.\nDrew BJ, Ackerman MJ, Funk M, et al. Prevention of torsade de pointes in hospital settings. Circulation. 2010;121(8):1047-1060. DOI: 10.1161/CIRCULATIONAHA.109.192704. PMID: 20142454.\nBazett HC. An analysis of the time-relations of electrocardiograms. Heart. 1920;7:353-370.\nFridericia LS. Die Systolendauer im Elektrokardiogramm bei normalen Menschen und bei Herzkranken. Acta Med Scand. 1920;53:469-486.\nSagie A, Larson MG, Goldberg RJ, et al. An improved method for adjusting the QT interval for heart rate (the Framingham Heart Study). Am J Cardiol. 1992;70(7):797-801. DOI: 10.1016/0002-9149(92)90562-d. PMID: 1519533.\nHodges M, Salerno D, Erlien D. Bazett's QT correction reviewed: evidence that a linear QT correction for heart rate is better. J Am Coll Cardiol. 1983;1(2):694 (abstract)."
  });
  return { all: all, compute: compute, fig: fig };
})();
