"use strict";
/* Procedural sedation figures: chest movement and capnogram on one time axis (simulated), and drug onset and duration bars from the textbook ranges. */
var SEDWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, dot = Z.dot, svg = Z.svg, SIM = "Simulated traces, 30 seconds. EtCO₂ in mmHg.";
  var C = {
    capn: { chip: "Normal", h: "Normal capnogram", m: [], n: ["Every chest movement is followed by a CO₂ waveform with a flat **plateau**.", "EtCO₂ 35–45 mmHg. With a nasal sampling line it may read lower."], x: SIM },
    capslow: { chip: "Bradypnea", h: "Bradypneic hypoventilation", m: [], n: ["**Slow rate, tall wide waveforms.** Typical of opioids.", "EtCO₂ rises. SpO₂ on oxygen is still normal."], d: "Stimulate, open the airway, give no further drug.", x: SIM },
    caplow: { chip: "Shallow", h: "Hypopneic hypoventilation", m: [], n: ["**Low, small waveforms** without a plateau: mostly dead space is exhaled.", "**EtCO₂ reads low while PaCO₂ is high.** Typical of midazolam and propofol."], d: "Stimulate, assist ventilation.", x: SIM },
    capobs: { chip: "Obstruction", h: "Obstruction or laryngospasm", m: [], n: ["**Chest effort continues, the capnogram disappears.**", "Partial obstruction or stridor may precede complete closure.", "SpO₂ falls later, particularly on supplemental oxygen."], d: "Jaw thrust, 100% oxygen, tight mask with CPAP. Then propofol, then succinylcholine.", x: SIM },
    capapn: { chip: "Apnea", h: "Central apnea", m: [], n: ["**No chest effort and no capnogram.**", "Typical within 5–10 min of an IV dose, or when the painful stimulus ends."], d: "Bag-mask ventilation, then a reversal agent if applicable.", x: SIM },
    onset: { chip: "Drug timing", h: "Onset and duration by route", m: [], n: ["**Orange:** time to onset. **Blue:** usual duration. **Light blue:** upper limit.", "Repeat a dose only after the orange interval **and** the peak effect.", "Start intranasal dexmedetomidine 30–45 min before the procedure."], x: "Minutes from the dose. Ranges from the textbooks under Sources." }
  };
  // one breath list: start (s), length, chest size, CO2 height, plateau 0–1
  function lanes(B, tag, alarm, label) {
    var x0 = 30, W = 304, X = function (t) { return x0 + t / 30 * W; }, chest = "", co = "", i, t, dt = 0.05, y1 = 60, y2 = 190, Y = function (p) { return y2 - p * 1.55; }, o = "", v = 0;
    for (i = 0; i <= 600; i++) {
      t = i * dt; var c = 0, target = 0, tau = 0.09;
      B.forEach(function (b) {
        var u = (t - b.t) / b.l;
        if (u >= 0 && u < 1) { c = b.c * (u < 0.4 ? Math.sin(u / 0.4 * Math.PI / 2) : Math.exp(-(u - 0.4) / 0.17) * (1 - Math.max(0, u - 0.9) * 10)); if (u > 0.46 && b.p) { target = b.p * (b.f ? 1 : 0.93 + 0.07 * (u - 0.46) / 0.54); tau = b.f ? 0.45 : 0.11; } }
      });
      v += (target - v) * (1 - Math.exp(-dt / (target ? tau : 0.07)));
      chest += (i ? "L" : "M") + X(t).toFixed(1) + " " + (y1 - c * 34).toFixed(1); co += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(v).toFixed(1);
    }
    if (alarm != null) o += '<rect x="' + X(alarm).toFixed(1) + '" y="22" width="' + (X(30) - X(alarm)).toFixed(1) + '" height="172" style="fill:' + Q.ht + '" opacity=".6"/>';
    o += tx(2, 14, "Chest movement", Q.k, "start", 11.5, 1) + pth("M" + x0 + " " + y1 + "H334", Q.l, 0.8) + pth(chest, Q.m, 1.8) + tx(2, 84, "Capnogram", Q.k, "start", 11.5, 1);
    [0, 20, 40, 60].forEach(function (p) { o += pth("M" + x0 + " " + Y(p).toFixed(1) + "H334", Q.l, 0.8) + tx(x0 - 5, Y(p) + 3.8, p, Q.m, "end", 10.5); });
    o += pth(co, Q.d, 2.2); [0, 10, 20, 30].forEach(function (s) { o += tx(X(s), 207, s + (s === 30 ? " s" : ""), Q.m, s === 30 ? "end" : "middle", 10.5); });
    tag.forEach(function (g, k) { var x = 2 + k * 114; o += '<rect x="' + x + '" y="216" width="108" height="36" rx="8" style="fill:' + (g[2] ? Q.ht : Q.s) + '"/>' + tx(x + 54, 230, g[0], g[2] ? Q.h : Q.m, "middle", 10.5) + tx(x + 54, 246, g[1], g[2] ? Q.h : Q.k, "middle", 13.5, 1); });
    return svg(256, o, label);
  }
  function run(from, to, gap, len, c, p, f) { var b = [], t = from, i = 0; for (; t < to; i++) { var j = Math.sin(i * 2.4 + 1) * 0.06; b.push({ t: t, l: len * (1 + j), c: c * (1 + j), p: p * (1 + j * 0.35), f: f }); t += gap * (1 + Math.sin(i * 1.7) * 0.05); } return b; }
  var P = {};
  P.capn = function () { return lanes(run(0.4, 29, 3, 2.6, 0.9, 39), [["Rate", "20 / min"], ["EtCO₂", "39"], ["SpO₂ on O₂", "99%"]], null, "Normal: every chest movement is followed by a CO2 waveform with a plateau at 39"); };
  P.capslow = function () { return lanes(run(0.8, 28, 7.4, 4.6, 0.95, 56), [["Rate", "8 / min", 1], ["EtCO₂", "56", 1], ["SpO₂ on O₂", "98%"]], null, "Slow breathing with tall wide CO2 waveforms of 56"); };
  P.caplow = function () { return lanes(run(0.4, 29, 2.7, 2.1, 0.3, 24, 1), [["Rate", "22 / min"], ["EtCO₂", "low, 20", 1], ["SpO₂ on O₂", "97%"]], null, "Shallow chest movement with small CO2 waveforms without a plateau"); };
  P.capobs = function () { return lanes(run(0.4, 11, 3, 2.6, 0.9, 40).concat(run(12.4, 29, 2.5, 2.2, 0.72, 0)), [["Chest effort", "present", 1], ["EtCO₂", "0", 1], ["SpO₂ on O₂", "still 98%"]], 12, "After 12 seconds chest effort continues but the CO2 waveform is absent"); };
  P.capapn = function () { return lanes(run(0.4, 11, 3, 2.6, 0.9, 40), [["Chest effort", "absent", 1], ["EtCO₂", "0", 1], ["SpO₂ on O₂", "still 98%"]], 12, "After 12 seconds both chest movement and the CO2 waveform are absent"); };
  P.onset = function () {
    var R = [["Propofol", "IV", 1, 10, 15], ["Ketamine", "IV", 2, 20, 60], ["Ketamine", "IM", 10, 30, 90], ["Fentanyl", "IV", 2, 30, 60], ["Midazolam", "IV", 3, 30, 45], ["Midazolam", "IN", 10, 30, 45], ["Midazolam", "PO", 30, 30, 60], ["Dexmedetomidine", "IN", 45, 45, 60], ["Nitrous oxide", "", 5, 5, 10]], X = function (m) { return 128 + m * 1.9; }, o = "", y = 26;
    [0, 30, 60, 90].forEach(function (m) { o += pth("M" + X(m) + " 18V" + (y + R.length * 24), Q.l, 1) + tx(X(m), 12, m, Q.m, "middle", 11); }); o += tx(334, 12, "min", Q.m, "end", 11);
    R.forEach(function (r, i) { var yy = y + i * 24, b = function (a, z, c, op) { return '<rect x="' + X(a).toFixed(1) + '" y="' + yy + '" width="' + Math.max(2, (z - a) * 1.9 - 1).toFixed(1) + '" height="12" rx="2.500" style="fill:' + c + '" opacity="' + op + '"/>'; };
      o += tx(2, yy + 10, r[0], Q.k, "start", 11.5, 1) + tx(123, yy + 10, r[1], Q.m, "end", 10.5) + b(0, r[2], Q.h, 1) + b(r[2], r[2] + r[3], Q.d, 1) + b(r[2] + r[3], Math.min(105, r[2] + r[4]), Q.d, 0.35); });
    return svg(y + R.length * 24 + 4, o, "Onset and duration in minutes: " + R.map(function (r) { return r[0] + " " + r[1] + " onset " + r[2] + ", lasts " + r[3] + " to " + r[4]; }).join("; "));
  };
  function draw(k) { return '<div class="cwa">' + P[k]() + "</div>"; }
  var SETS = [{ id: "sed-capno", title: "Capnogram and chest movement", k: ["capn", "capslow", "caplow", "capobs", "capapn"], ids: ["procedural-sedation"], note: "Orange marks the abnormality. The capnogram changes before SpO₂." }, { id: "sed-onset", title: "Drug onset and duration", k: ["onset"], ids: ["procedural-sedation"], note: "Longer in hepatic or renal impairment, infancy and with combined drugs." }];
  return { C: C, SETS: SETS, draw: draw, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note }; }) };
})();
