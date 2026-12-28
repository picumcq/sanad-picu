"use strict";
/* Pediatric ECG patterns, built the way a recorder prints them. True paper: 1 small square = 40 ms across and 0.1 mV up on every card.
   Beats come from real intervals (PR, QRS, QT in ms), so what a card says can be measured on it. P has a right and a left atrial part,
   T climbs slowly and falls faster, wide beats are notched with a T the other way, and every strip carries breathing, drift and a little muscle noise. */
var ECGWAVE = (function () {
  function g(x, m, s, a) { var z = (x - m) / s; return z * z > 40 ? 0 : a * Math.exp(-z * z / 2); }
  function g2(x, m, l, r, a) { return g(x, m, x < m ? l : r, a); }
  function sg(x) { return 1 / (1 + Math.exp(-x)); }
  function hash(i) { var x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1; }
  function vn(t) { var i = Math.floor(t), u = t - i; u = u * u * (3 - 2 * u); return hash(i) * (1 - u) + hash(i + 1) * u; }
  /* smooth line through points, without overshoot */
  function through(P) {
    var n = P.length, d = [], m = [], i; for (i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
    for (i = 0; i < n; i++) m.push(i && i < n - 1 ? (d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i])) : 0);
    return function (x) { if (x <= P[0][0]) return P[0][1]; if (x >= P[n - 1][0]) return P[n - 1][1]; for (var k = 0; x > P[k + 1][0]; k++); var h = P[k + 1][0] - P[k][0], u = (x - P[k][0]) / h, v = u * u, w = v * u; return P[k][1] * (2 * w - 3 * v + 1) + h * m[k] * (w - 2 * v + u) + P[k + 1][1] * (3 * v - 2 * w) + h * m[k + 1] * (w - v); };
  }
  /* QRS as points: share of the QRS duration, mV */
  function qrs(o) {
    var q = o.q == null ? -0.08 : o.q, r = o.r == null ? 0.9 : o.r, s = o.s == null ? -0.2 : o.s, e = (o.st || 0) + (o.st ? 0 : s * 0.08);
    if (o.w) return o.w;
    if (o.wide) return [[0, 0], [0.1, 0.07 * r], [0.24, 0.42 * r], [0.35, 0.72 * r], [0.43, 0.76 * r], [0.56, r], [0.66, 0.88 * r], [0.82, 0.36 * r], [1, -0.1 * r]];
    if (o.qw) return [[0, 0], [0.2, o.qw * 0.8], [0.3, o.qw], [0.42, o.qw * 0.5], [0.62, r], [0.82, s], [1, e]];
    if (o.dl) return [[0, 0], [0.2, o.dl * 0.45], [0.38, o.dl], [0.46, o.dl * 1.5], [0.62, r], [0.82, s], [1, e]];
    return [[0, 0], [0.15, q], [0.24, q * 0.4], [0.46, r], [0.6, r * 0.25], [0.74, s], [0.86, s * 0.35], [1, e]];
  }
  /* x: ms from the R peak. d: QRS duration. pr, qt from QRS onset. st: level of the ST segment, sl: how softly it ends.
     j: J wave, dl: delta wave, wide: ventricular beat, w: own QRS points, u: U wave, prs: PR segment shift, pts: whole QRS and T as [ms, mV], ts: symmetrical T. */
  function beat(x, o) {
    var d = o.d || 70, on = -35 * d / 70, qt = o.qt || 280, tw = o.tw || 34, tc = on + qt - 1.95 * tw, y = 0, pr = o.pr || 120, pw = o.pw || 15, t = o.t == null ? 0.24 : o.t, e = x - on;
    if (o.p !== 0) { var pa = o.p == null ? 0.14 : o.p, pm = on - pr + 2.3 * pw; y += g(x, pm - 0.5 * pw, 0.78 * pw, pa * 0.72) + g(x, pm + 0.75 * pw, 0.8 * pw, pa * 0.66); }
    if (o.pb) y += g2(x, on - pr + 5 * pw, 0.8 * pw, 1.1 * pw, o.pb);
    if (o.prs) y += o.prs * sg((x - (on - pr + 4.4 * pw)) / 5) * sg((on + 6 - x) / 3);
    if (o.pts) return y + (o.pf || (o.pf = through(o.pts)))(e);
    if (e > 0) {
      var f = o.qf || (o.qf = through(qrs(o))), z = f(1); if (e < d) y += f(e / d); else y += (z - (o.st || 0)) * Math.exp(-(e - d) / (o.wide || o.w ? 45 : 14));
      if (o.st && e >= d) y += o.st * sg((tc - 0.3 * tw - x) / (o.sl || 16));
      if (o.scoop) y += g2(e, d + 88, 40, 30, o.scoop) * Math.min(1, Math.max(0, (e - d + 6) / 20));
      if (o.j) y += g2(e, d + 16, 10, 17, o.j);
      if (o.wide) y += g2(x, tc, 1.9 * tw, 1.0 * tw, t) * Math.min(1, Math.max(0, (e - d * 0.75) / (d * 0.5)));
      else y += g2(x, tc, (o.ts ? 1 : 1.5) * tw, (o.ts ? 0.95 : 0.88) * tw, t) * Math.min(1, Math.max(0, (e - d * 0.8) / 30));
      if (o.u) y += g(x, tc + (o.uo || 150), 27, o.u);
    }
    return y;
  }
  function sum(l) { return function (m) { var y = 0, i; for (i = 0; i < l.length; i++) if (m > l[i][0] - 520 && m < l[i][0] + 700) y += beat(m - l[i][0], l[i][1]); return y; }; }
  /* sinus rhythm breathes a little; v: 0 where a card measures the R-R, and where the rhythm is fixed */
  function reg(rr, o, off, n) { var l = [], k, v = o.v == null ? (o.p === 0 ? 0 : 0.014) : o.v; for (k = -1; k < (n || 40); k++) { var t = (off || 0) + k * rr + v * rr * Math.sin(k * 1.05 + 0.4); if (t < 5200) l.push([t, o]); } return l; }
  function at(ts, o) { return ts.map(function (t) { return [t, o]; }); }
  function ps(rr, off, a, w) { w = w || 16; a = a || 0.14; return function (m) { var y = 0, k = Math.floor((m - off) / rr), i; for (i = k - 1; i <= k + 2; i++) y += g(m, off + i * rr - 0.5 * w, 0.78 * w, a * 0.72) + g(m, off + i * rr + 0.75 * w, 0.8 * w, a * 0.66); return y; }; }
  function add() { var f = [].slice.call(arguments); return function (m) { return f.reduce(function (s, q) { return s + q(m); }, 0); }; }
  function spikes(ts) { return function (m) { return ts.some(function (t) { return Math.abs(m - t) <= 4; }) ? 0.95 : 0; }; }
  function saw(rr) { return function (m) { var u = m / rr * 2 * Math.PI + 0.9; return 0.135 * (Math.sin(u) + 0.42 * Math.sin(2 * u + 0.15) + 0.2 * Math.sin(3 * u + 0.3)); }; }
  var vf = function (m) { return (0.36 + 0.3 * vn(m / 380 + 3)) * Math.sin(2 * Math.PI * m / 192 + 2.9 * vn(m / 210)) + 0.2 * Math.sin(2 * Math.PI * m / 128 + 3 * vn(m / 180 + 40)) + 0.15 * vn(m / 48 + 7); };
  var fine = function (m) { return 0.03 * vn(m / 620) + 0.012 * vn(m / 170 + 5); };
  var AF = [160, 400, 610, 940, 1170, 1460, 1680, 2060, 2300, 2510, 2830, 3060];
  var twist = function (m) { if (m < 1290) return 0; var e = m - 1290, w = Math.PI * e / 1150 + 0.35, p = 2 * Math.PI * e / 238 + 0.5 * vn(m / 330), a = 0.13 + 0.78 * Math.pow(Math.abs(Math.sin(w)), 1.15), k = Math.sin(w) * (Math.floor(w / Math.PI) % 2 ? -1 : 1); return Math.min(1, e / 110) * a * (Math.sin(p) + 0.13 * k * Math.cos(2 * p) + 0.07 * Math.sin(3 * p)); };
  var CHB = add(ps(430, 90, 0.15), sum(reg(1150, { p: 0, d: 72, qt: 340, tw: 40 }, 420)));

  /* rows: l label, f trace, ms shown, h boxes high, b boxes above the baseline. m: badges [row, ms, mV, n]. br: brackets [row, ms from, ms to, text, mV]. */
  var C = {
    parts: { chip: "Parts of a beat", h: "Intervals of one beat", rows: [{ l: "II", ms: 1000, h: 19, b: 12, f: sum([[250, { pr: 130, qt: 330, d: 80, tw: 36 }], [900, { pr: 130, qt: 330, d: 80, tw: 36 }]]) }], br: [[0, 80, 210, "PR 130", -0.42], [0, 210, 290, "QRS 80", 1.08], [0, 210, 540, "QT 330", -0.62]], m: [[0, 118, 0.3, 1], [0, 340, 0.17, 2], [0, 462, 0.4, 3]],
      n: ["**P wave:** upright in I, II and aVF indicates sinus origin.", "**ST segment:** isoelectric with the TP segment.", "**T wave:** upright in V1 is abnormal from the end of week 1 until about 8 years."], x: "1 small square is 40 ms and 0.1 mV. 1 large square is 200 ms." },
    rate: { kv: [["Rate", 100, 0, "/min"], ["QT", 320, 0, " ms"], ["QTc", 413, 0, " ms"]], chip: "Rate and QTc", h: "Calculation from the grid", rows: [{ l: "II", ms: 3000, f: sum(reg(600, { v: 0, pr: 120, qt: 320 }, 320)) }], br: [[0, 920, 1520, "RR 600 ms = 3 large squares", 1.12], [0, 1485, 1805, "QT 320", -0.42]], m: [],
      n: ["**Rate** = 300 ÷ large squares between R waves. Here 300 ÷ 3 = 100.", "**QTc** = QT ÷ √RR in seconds. Here 320 ÷ √0.6 = 413 ms.", "**Tachycardia:** Bazett overcorrects. Use Fridericia as well."] },
    newborn: { kv: [["Rate", 150, 0, "/min"], ["PR", 100, 0, " ms"], ["QRS", 65, 0, " ms"]], chip: "Normal newborn", h: "Right ventricular dominance", rows: [{ l: "V1", ms: 2400, b: 13, f: sum(reg(400, { pr: 100, d: 65, qt: 260, tw: 26, q: 0, r: 1.05, s: -0.45, t: -0.14 }, 220)) }, { l: "V6", ms: 2400, h: 16, b: 8, f: sum(reg(400, { pr: 100, d: 65, qt: 260, tw: 26, r: 0.5, s: -0.55, t: 0.16 }, 220)) }], m: [[0, 285, 1.0, 1], [0, 370, -0.38, 2], [1, 285, -0.5, 3]],
      n: ["**Tall R in V1.** Normal at birth; meets adult criteria for hypertrophy.", "**T in V1** is upright for the first days, then inverts. Upright after week 1 suggests right ventricular hypertrophy.", "**Deep S in V6** has the same significance."], d: "Asymptomatic newborn: no action." },

    sinus: { kv: [["Rate", 170, 1, "/min"], ["PR", 95, 0, " ms"], ["QRS", 62, 0, " ms"]], chip: "Sinus tachycardia", h: "A P before every QRS", rows: [{ l: "II · 170/min", ms: 3000, f: sum(reg(353, { pr: 95, d: 62, qt: 220, tw: 24, p: 0.17, t: 0.2 }, 160)) }], m: [[0, 1100, 0.42, 1]],
      n: ["**P before every QRS**, upright in II. The rate varies with fever, pain, crying and volume."], d: "Treat the cause. Do not cardiovert." },
    svt: { kv: [["Rate", 260, 1, "/min"], ["P wave", "Hidden", 1], ["QRS", 62, 0, " ms"]], chip: "SVT", h: "Fixed rapid rate, no visible P", rows: [{ l: "II · 260/min", ms: 3000, f: sum(reg(231, { p: 0, d: 62, qt: 175, tw: 20, t: 0.17 }, 90)) }], m: [[0, 1140, 1.12, 1], [0, 1590, -0.32, 2]],
      n: ["**Fixed R–R.** 220 or more in an infant, 180 or more in a child. Abrupt onset and termination.", "**P wave hidden** or immediately after the QRS."], d: "Unstable, or no IV: synchronized shock 0.5–1 J/kg, then 2. Stable: ice to the face, then adenosine. See **SVT**." },
    wpw: { hot: [[0, 958, 996]], kv: [["Rate", 88, 0, "/min"], ["PR", 82, 1, " ms"], ["QRS", 104, 1, " ms"]], chip: "WPW", h: "Short PR and slurred QRS onset", rows: [{ l: "II", ms: 2400, f: sum(reg(680, { v: 0, pr: 82, d: 104, qt: 340, q: 0, r: 0.85, dl: 0.26, s: -0.15, t: 0.2 }, 330)) }], br: [[0, 876, 958, "PR 82", -0.42]], m: [[0, 975, 0.62, 1], [0, 1660, 0.95, 2]],
      n: ["**Delta wave:** slurred initial QRS upstroke.", "**Short PR, wide QRS** in sinus rhythm. The tachycardia itself is usually narrow."], d: "Syncope or pre-excited AF: electrophysiology study and ablation. Give adenosine only with a defibrillator ready." },
    aet: { kv: [["Rate", 190, 1, "/min"], ["P wave", "Inverted", 1], ["QRS", 62, 0, " ms"]], chip: "Atrial ectopic", h: "P waves persist after adenosine", rows: [{ l: "II · 190/min", ms: 3000, h: 16, f: sum(reg(316, { pr: 105, d: 62, qt: 200, tw: 22, p: -0.13, t: 0.17 }, 150)) }, { l: "After adenosine", ms: 3000, h: 16, f: add(ps(316, 48, -0.13, 15), sum(at([150, 466, 2362, 2678, 2994], { p: 0, d: 62, qt: 200, tw: 22, t: 0.17 }))) }], m: [[0, 1310, -0.38, 1], [1, 1312, -0.38, 2]],
      n: ["**Abnormal P morphology** or axis. Gradual onset and termination.", "**Adenosine blocks the AV node only:** P waves continue and the tachycardia returns."], d: "Do not repeat adenosine. Rate or rhythm control with cardiology." },
    jet: { kv: [["QRS rate", 200, 1, "/min"], ["P rate", 128, 0, "/min"], ["QRS", 66, 0, " ms"]], chip: "JET", h: "Ventricular rate exceeds atrial rate", rows: [{ l: "II · 200/min", ms: 3000, f: add(ps(470, 40, 0.15), sum(reg(300, { p: 0, d: 66, qt: 195, tw: 22, t: 0.16 }, 130))) }], m: [[0, 980, 0.42, 1], [0, 1930, 1.12, 2]],
      n: ["**P waves are slower** and unrelated to the QRS. Retrograde one-to-one conduction can occur.", "**Narrow, 170–260 a minute,** in the first 1–2 days after cardiac surgery."], d: "Treat fever, cooling, sedation, reduce catecholamines, correct K and Mg, amiodarone, pace the atrium above the rate. Adenosine and cardioversion are ineffective. See **JET**." },
    ajr: { kv: [["QRS rate", 110, 1, "/min"], ["P rate", 94, 0, "/min"], ["QRS", 68, 0, " ms"]], chip: "Accelerated junctional", h: "Mimics AV block", rows: [{ l: "II · 110/min", ms: 3000, f: add(ps(640, 60, 0.15), sum(reg(545, { p: 0, d: 68, qt: 300 }, 330))) }], m: [[0, 700, 0.42, 1], [0, 1420, 1.12, 2]],
      n: ["**P waves are slower than the QRS.** In complete heart block they are faster.", "**Narrow QRS** at a rate just above the sinus rate."], d: "Clinically stable child: no pacing. Assess for the cause: surgery, digoxin, myocarditis, catecholamines." },
    flutter: { kv: [["Atria", 300, 1, "/min"], ["QRS rate", 150, 1, "/min"], ["Block", "2:1", 0]], chip: "Atrial flutter", h: "Saw-tooth flutter waves", rows: [{ l: "II · 2:1, 150/min", ms: 3000, h: 16, f: add(saw(200), sum(reg(400, { p: 0, d: 64, qt: 200, tw: 22, t: 0.06 }, 130))) }, { l: "After adenosine · 4:1 and more", ms: 3000, h: 16, f: add(saw(200), sum(at([130, 530, 1330, 2530], { p: 0, d: 64, qt: 200, tw: 22, t: 0.06 }))) }], m: [[0, 1330, 1.05, 1], [1, 1930, 0.42, 2]],
      n: ["**Rate fixed** near 150 in a child; faster in a newborn, as flutter waves run at 300–500.", "**Adenosine shows the flutter waves.** It does not terminate flutter."], d: "Synchronized shock, or overdrive pacing through atrial wires." },

    vt: { kv: [["Rate", 200, 1, "/min"], ["QRS", 135, 1, " ms"], ["P wave", "Unrelated", 0]], chip: "VT", h: "Wide, regular, fast", rows: [{ l: "II · 200/min", ms: 3000, h: 20, b: 12, f: add(ps(520, 60, 0.13), sum(reg(300, { p: 0, wide: 1, d: 135, r: 0.95, t: -0.46, qt: 292, tw: 27 }, 150))) }], m: [[0, 1050, 1.15, 1], [0, 1890, -0.72, 2]],
      n: ["**QRS over 90 ms.** Treat as VT until proven otherwise.", "**P waves unrelated;** fusion or captured beats confirm VT."], d: "No pulse: defibrillate. Pulse, poor perfusion: synchronized shock 0.5–1 J/kg, then 2. Stable: expert advice, then amiodarone or procainamide, not both." },
    tdp: { kv: [["QT", 500, 1, " ms"], ["QTc", 598, 1, " ms"], ["Torsades", 250, 1, "/min"]], chip: "Torsades", h: "Rotation around the baseline", rows: [{ l: "II", ms: 4400, h: 22, b: 11, f: add(sum(at([260, 960], { pr: 130, qt: 500, tw: 48, t: 0.26 })), twist) }], br: [[0, 925, 1420, "Long QT", -0.6]], m: [[0, 1950, 1.02, 1]],
      n: ["**Waxing and waning QRS amplitude.** Preceding beats show QT prolongation."], d: "No pulse: defibrillate. Magnesium even if the level is normal. Stop QT-prolonging drugs; keep K above 4." },
    paf: { kv: [["Mean rate", 228, 1, "/min"], ["Shortest R–R", 210, 1, " ms"], ["QRS", "90–140", 1, " ms"]], chip: "Pre-excited AF", h: "Wide, very fast, irregular", rows: [{ l: "II", ms: 3000, h: 20, b: 13, f: sum(AF.map(function (t, i) { return [t, { p: 0, d: [120, 95, 140, 110, 130, 90][i % 6], r: [1, 0.75, 1.05, 0.85, 0.95, 0.7][i % 6], q: 0, dl: 0.3, s: [-0.1, -0.22, -0.05, -0.18, -0.08, -0.2][i % 6], t: -0.26, qt: [245, 205, 265, 215, 250, 205][i % 6], tw: 25 }]; })) }], br: [[0, 400, 610, "210", -0.52]], m: [[0, 1310, 1.18, 1], [0, 700, -0.56, 2]],
      n: ["**Irregular with variable QRS morphology.** Atrial fibrillation with conduction over an accessory pathway.", "**Shortest R–R 250 ms or less:** high risk of VF."], d: "Unstable: synchronized shock. Stable: procainamide with a cardiologist. **No adenosine, verapamil, digoxin, beta-blocker or IV amiodarone.**" },
    pvc: { hot: [[0, 1190, 1590]], kv: [["Rate", 97, 0, "/min"], ["PVC width", 150, 1, " ms"], ["Pause", 830, 0, " ms"]], chip: "PVC", h: "Premature wide QRS, compensatory pause", rows: [{ l: "II", ms: 3400, h: 20, b: 13, f: sum(at([240, 860, 2100, 2720, 3340], { pr: 120, qt: 300 }).concat([[1270, { p: 0, wide: 1, d: 150, r: 1.1, t: -0.4, qt: 380, tw: 42 }]])) }], br: [[0, 1270, 2100, "Pause", 1.02]], m: [[0, 1150, 0.6, 1]],
      n: ["**Wide QRS without a preceding P wave.** Couplets, multiform morphology or R-on-T increase the risk of VT."], d: "Check K, Mg, Ca, oxygen, line tip and drugs. In refeeding correct Mg, K and phosphate." },
    vf: { chip: "VF", h: "No QRS at all", rows: [{ l: "II", ms: 3000, h: 18, b: 9, f: vf }], m: [], n: ["**Chaotic baseline, no pulse.** Consider potassium, myocarditis, long QT and poisoning."], d: "Shock 2 J/kg, CPR 2 min, then 4 J/kg. Do not delay the shock for a drug. See **Cardiac arrest**." },
    asys: { chip: "Asystole and PEA", h: "No shock", rows: [{ l: "Asystole", ms: 4000, h: 10, b: 5, f: fine }, { l: "PEA, slow and wide", ms: 4000, h: 15, b: 9, f: add(fine, sum(at([620, 2650], { p: 0, wide: 1, d: 170, r: 0.6, t: -0.22, qt: 480, tw: 56 }))) }], m: [[0, 2000, 0.28, 1], [1, 1650, 0.4, 2]],
      n: ["**Flat line:** check leads and gain. Fine VF can look flat.", "**Organized complexes without a pulse** indicate cardiac arrest regardless of morphology."], d: "CPR with ventilation and epinephrine immediately. Treat the reversible cause." },

    brady: { kv: [["Rate", 50, 1, "/min"], ["PR", 140, 0, " ms"], ["QRS", 70, 0, " ms"]], chip: "Sinus bradycardia", h: "Slow rate, every P conducted", rows: [{ l: "II · 50/min", ms: 3600, f: sum(reg(1200, { v: 0.03, pr: 140, qt: 400, tw: 42 }, 420)) }], m: [[0, 1450, 0.42, 1]],
      n: ["**Hypoxia first.** Then vagal tone, raised ICP, hypothermia, clonidine, opioid, beta-blocker, dexmedetomidine."], d: "Below 60 with poor perfusion despite oxygen and ventilation: start CPR. See **Bradycardia**." },
    av1: { kv: [["Rate", 86, 0, "/min"], ["PR", 220, 1, " ms"], ["QRS", 70, 0, " ms"]], chip: "First degree", h: "PR prolonged for age, no dropped beats", rows: [{ l: "II", ms: 3000, f: sum(reg(700, { v: 0, pr: 220, qt: 310 }, 420)) }], br: [[0, 865, 1085, "PR 220", -0.42]], m: [],
      n: ["**Use the age-specific limit.** 200 ms is an adult limit; the upper limit is about 150 ms at 1–5 years.", "**A fast rate shortens the PR,** so a PR near the limit during tachycardia is long."], d: "Assess for myocarditis, rheumatic fever, Lyme disease, digoxin, beta-blocker." },
    wenck: { hot: [[0, 2002, 2098]], kv: [["P rate", 94, 0, "/min"], ["PR", "Longer", 1], ["Conducted", "3 of 4", 1]], chip: "Mobitz I", h: "Progressive PR prolongation, then a dropped beat", rows: [{ l: "II", ms: 3600, f: add(ps(640, 130, 0.15), sum(at([270, 990, 1680, 2830, 3550], { p: 0, qt: 300 }))) }], br: [[0, 95, 235, "140", -0.42], [0, 735, 955, "220", -0.42], [0, 1375, 1645, "270", -0.42]], m: [[0, 2050, 0.42, 1]],
      n: ["**P without a QRS** after the PR has lengthened. The next PR is shorter."], d: "Usually benign: sleep, vagal tone, digoxin, postoperative edema. Observe." },
    mob2: { hot: [[0, 2002, 2098]], kv: [["P rate", 94, 0, "/min"], ["PR", 140, 0, " ms"], ["Conducted", "3 of 4", 1]], chip: "Mobitz II", h: "Constant PR, sudden dropped beat", rows: [{ l: "II", ms: 3600, f: add(ps(640, 130, 0.15), sum(at([290, 930, 1570, 2850, 3490], { p: 0, d: 110, qt: 340, s: -0.35, t: 0.2 }))) }], br: [[0, 95, 235, "140", -0.42], [0, 735, 875, "140", -0.42], [0, 1375, 1515, "140", -0.42]], m: [[0, 2050, 0.42, 1]],
      n: ["**P without a QRS and no preceding PR prolongation.** The QRS is often wide because the block is infranodal."], d: "Can progress to complete block at any time: have pacing available." },
    chb: { kv: [["P rate", 140, 0, "/min"], ["Narrow escape", 52, 1, "/min"], ["Wide escape", 46, 1, "/min"]], chip: "Complete block", h: "Complete AV dissociation", rows: [{ l: "II · narrow escape", ms: 3600, h: 16, f: CHB }, { l: "Wide escape, after surgery", ms: 3600, h: 16, b: 10, f: add(ps(430, 90, 0.15), sum(reg(1300, { p: 0, wide: 1, d: 140, r: 0.8, t: -0.3, qt: 420, tw: 44 }, 380))) }], m: [[0, 1040, 0.42, 1], [1, 1980, 0.95, 2]],
      n: ["**Both regular, P faster than QRS.** Newborn: assess for maternal lupus (anti-Ro, anti-La).", "**Wide and slow escape** is unreliable: surgery near the AV node, Lyme disease, myocarditis."], d: "Low output: pace the **ventricle**, as atrial pacing does not conduct. Isoproterenol or epinephrine as a bridge. See **Bradycardia**." },
    pace: { hot: [[0, 1675, 1960], [0, 2375, 2660]], chip: "Pacing problems", h: "Identify the pacing spike", rows: [{ l: "No capture", ms: 3600, h: 17, b: 11, f: add(spikes([300, 1000, 1700, 2400, 3100]), sum(at([375, 1075, 3175], { p: 0, wide: 1, d: 140, r: 0.7, t: -0.3, qt: 390, tw: 42 }))) }, { l: "No sensing", ms: 3600, h: 18, b: 13, f: add(spikes([420, 1270, 2120, 2970]), sum(reg(620, { pr: 120, qt: 300 }, 300))) }], m: [[0, 1820, 0.5, 1], [1, 1270, 1.08, 2]],
      n: ["**Spike without a QRS.** Raise the output, check leads and battery, reverse the polarity.", "**Spikes within intrinsic beats.** Increase sensitivity: reduce the mV value."], d: "Absent spike when pacing is required indicates oversensing: increase the mV value, or use asynchronous pacing. Keep transcutaneous pads applied." },

    hyperk: { chip: "Hyperkalemia", h: "T wave, P wave, QRS, then sine wave", rows: [{ l: "Peaked T", ms: 2400, h: 13, b: 9, f: sum(reg(620, { t: 0.72, ts: 1, tw: 20, qt: 270, r: 0.7 }, 300)) }, { l: "Flat P, wide QRS", ms: 2400, h: 14, b: 9, f: sum(reg(680, { p: 0.05, pr: 200, d: 140, w: [[0, 0], [0.12, 0.05], [0.36, 0.65], [0.46, 0.55], [0.66, -0.22], [0.8, -0.38], [1, -0.16]], t: 0.62, ts: 1, tw: 33, qt: 380 }, 380)) }, { l: "Sine wave", ms: 2400, h: 14, b: 7, f: function (m) { var u = m / 560 * 2 * Math.PI; return 0.54 * Math.sin(u) + 0.1 * Math.sin(2 * u + 0.8); } }], m: [[0, 595, 0.6, 1], [1, 1150, 0.68, 2], [2, 1320, 0.42, 3]],
      n: ["**Tall, narrow, symmetrical T waves.**", "**PR lengthens, P flattens, QRS widens.** Immediate calcium.", "**QRS and T merge.** Impending arrest. Stages can be skipped, and a normal ECG does not exclude it."], d: "Wide QRS or arrhythmia: calcium first, repeat until the QRS narrows. Then insulin with glucose, salbutamol, and remove potassium. See **Hyperkalemia**." },
    hypok: { chip: "Hypokalemia", h: "Flattened T, prominent U wave", rows: [{ l: "II", ms: 3000, f: sum(reg(760, { t: 0.06, st: -0.08, qt: 300, u: 0.19, uo: 140 }, 320)) }], m: [[0, 1200, -0.32, 1], [0, 1455, 0.44, 2]],
      n: ["**ST depression, flattened T wave.**", "**U wave after the T.** Including it in the measurement falsely prolongs the QT."], d: "Replace K and Mg together. Avoid QT-prolonging drugs." },
    hypoca: { kv: [["Rate", 83, 0, "/min"], ["QT", 420, 1, " ms"], ["QTc", 495, 1, " ms"]], chip: "Hypocalcemia", h: "Prolonged ST segment", rows: [{ l: "II", ms: 3000, f: sum(reg(720, { v: 0, qt: 420, tw: 22, t: 0.22 }, 260)) }], br: [[0, 1020, 1290, "Flat ST", 0.38], [0, 945, 1365, "QT 420", -0.42]], m: [],
      n: ["**QT prolongation from ST-segment lengthening.** Normal T-wave morphology."], d: "IV calcium; check Mg. Consider citrate from transfusion, DiGeorge syndrome and tumor lysis." },
    lqt: { kv: [["Rate", 80, 0, "/min"], ["QT", 440, 1, " ms"], ["QTc", 508, 1, " ms"]], chip: "Long QT", h: "Broad T wave, prolonged QT", rows: [{ l: "II", ms: 3000, f: sum(reg(750, { v: 0, qt: 440, tw: 50, t: 0.24 }, 300)) }], br: [[0, 1050, 1800, "RR 750", 1.12], [0, 1015, 1455, "QT 440", -0.42]], m: [],
      n: ["**QTc = 440 ÷ √0.75 = 508 ms.** Above the limit at every age; over 500 the risk of torsades is high.", "**T can be notched** or show beat-to-beat alternans."], d: "Stop QT-prolonging drugs, K above 4, Mg normal. Inherited type: beta-blocker, and screen the family. Use the **QTc** tool." },
    cold: { kv: [["Rate", 45, 1, "/min"], ["PR", 200, 1, " ms"], ["QT", 560, 1, " ms"]], chip: "Hypothermia", h: "J wave after the QRS", rows: [{ l: "V4 · 45/min", nz: 3.2, ms: 3600, h: 19, b: 13, f: sum(reg(1330, { pr: 200, d: 90, qt: 560, tw: 55, j: 0.42, t: 0.17, r: 1 }, 480)) }], m: [[0, 1940, 0.55, 1]],
      n: ["**J (Osborn) wave** at the end of the QRS, with a slow rate, long intervals and shiver artifact."], d: "Rewarm and handle gently. The J wave resolves with rewarming." },
    dig: { chip: "Digoxin", h: "Scooped ST: effect. Arrhythmia: toxicity", rows: [{ l: "Effect", ms: 3000, h: 16, f: sum(reg(720, { pr: 150, qt: 270, t: 0.08, tw: 22, scoop: -0.2 }, 330)) }, { l: "Toxicity: bidirectional VT", ms: 3000, h: 20, b: 10, f: function () { var l = []; for (var k = 0; k < 11; k++) l.push([90 + k * 310, k % 2 ? { p: 0, wide: 1, d: 130, r: -0.75, t: 0.34, qt: 290, tw: 29 } : { p: 0, wide: 1, d: 130, r: 0.8, t: -0.34, qt: 290, tw: 29 }]); return sum(l); }() }], m: [[0, 1160, -0.42, 1], [1, 1330, 0.95, 2]],
      n: ["**Scooped ST, short QT.** Occurs at therapeutic levels.", "**Alternating QRS axis.** Also atrial tachycardia with block, junctional rhythm and AV block."], d: "Dangerous arrhythmia, block or hyperkalemia: digoxin antibody fragments. See **Cardiac drug poisoning**." },
    tca: { kv: [["Rate", 154, 1, "/min"], ["QRS", 122, 1, " ms"], ["R in aVR", 4.6, 1, " mm"]], chip: "Tricyclic", h: "Wide QRS, late R in aVR", rows: [{ l: "II", ms: 2400, h: 16, f: sum(reg(390, { v: 0, pr: 105, d: 122, w: [[0, 0], [0.12, -0.04], [0.34, 0.75], [0.5, 0.2], [0.66, -0.4], [0.84, -0.3], [1, -0.03]], qt: 290, tw: 26, t: 0.18 }, 220)) }, { l: "aVR", ms: 2400, h: 16, b: 8, f: sum(reg(390, { v: 0, pr: 105, d: 122, p: -0.12, w: [[0, 0], [0.12, 0.03], [0.32, -0.55], [0.46, -0.1], [0.68, 0.46], [0.86, 0.3], [1, 0.03]], qt: 290, tw: 26, t: -0.15 }, 220)) }], br: [[0, 549, 671, "122", 0.95]], m: [[1, 1100, 0.66, 1]],
      n: ["**R in aVR 3 mm or more,** or QRS over 100 ms, predicts seizures. Over 160 ms predicts ventricular arrhythmia."], d: "Sodium bicarbonate for a wide QRS or arrhythmia. Benzodiazepine for seizures. No procainamide, flecainide or phenytoin." },

    myo: { kv: [["Rate", 154, 1, "/min"], ["R height", 3.6, 1, " mm"], ["QRS", 70, 0, " ms"]], chip: "Myocarditis", h: "Low-voltage QRS, flat or inverted T", rows: [{ l: "II", ms: 3000, h: 13, b: 8, f: sum(reg(390, { v: 0.02, pr: 120, d: 70, r: 0.36, q: -0.04, s: -0.1, t: -0.07, qt: 250, tw: 26, p: 0.11 }, 210)) }], m: [[0, 990, 0.58, 1], [0, 1520, -0.3, 2]],
      n: ["**QRS under 5 mm in the limb leads,** with tachycardia out of proportion to fever.", "**T flat or inverted.** Block, Q waves, ST change or VT can also appear."], d: "Troponin, echo, continuous ECG. Arrhythmia or deteriorating function: early transfer to an ECMO center." },
    alca: { kv: [["Rate", 140, 0, "/min"], ["Q depth", 5.2, 1, " mm"], ["QRS", 72, 0, " ms"]], chip: "ALCAPA", h: "Infarct pattern in an infant", rows: [{ l: "aVL", ms: 2400, h: 17, b: 8, f: sum(reg(430, { pr: 105, d: 72, q: 0, qw: -0.52, r: 0.42, s: -0.05, st: 0.1, t: -0.2, qt: 270, tw: 26 }, 230)) }, { l: "II", ms: 2400, h: 14, f: sum(reg(430, { pr: 105, d: 68, r: 0.7, qt: 265, tw: 26, t: 0.16 }, 230)) }], m: [[0, 1010, -0.62, 1], [0, 1720, -0.4, 2]],
      n: ["**Q wave wide, over 30 ms, and deep, over 3 mm,** in I, aVL and V5–V6.", "**T inverted in the same leads;** inferior leads are usually spared."], d: "“Dilated cardiomyopathy” in an infant: assess left coronary origin on echo. Treatment is surgical." },
    peri: { kv: [["Rate", 107, 0, "/min"], ["ST in II", "+1.7", 1, " mm"], ["ST in aVR", "−1.4", 1, " mm"]], chip: "Pericarditis", h: "Diffuse ST elevation", rows: [{ l: "II", ms: 2400, h: 16, f: sum(reg(560, { pr: 140, prs: -0.07, st: 0.17, sl: 26, t: 0.28, qt: 300 }, 300)) }, { l: "aVR", ms: 2400, h: 16, b: 6, f: sum(reg(560, { pr: 140, p: -0.12, prs: 0.07, q: 0, r: -0.7, s: 0.1, st: -0.14, sl: 26, t: -0.2, qt: 300 }, 300)) }], m: [[0, 1005, 0.55, 1], [1, 1000, -0.55, 2]],
      n: ["**Saddle-shaped ST elevation** in most leads with PR depression.", "**aVR is reciprocal:** ST depression, PR elevation."], d: "Echo for effusion. Viral, after cardiac surgery, lupus, uremia, bacterial." },
    alt: { kv: [["Rate", 146, 1, "/min"], ["Tall R", 5.8, 0, " mm"], ["Short R", 2.8, 1, " mm"]], chip: "Large effusion", h: "Electrical alternans", rows: [{ l: "II", ms: 3000, h: 14, b: 9, f: function () { var l = []; for (var k = 0; k < 8; k++) l.push([180 + k * 410, { pr: 110, d: 66, r: k % 2 ? 0.28 : 0.58, s: k % 2 ? -0.06 : -0.14, t: 0.1, qt: 250, tw: 26, p: 0.1 }]); return sum(l); }() }], m: [[0, 1000, 0.78, 1], [0, 1410, 0.52, 2]],
      n: ["**Tall beat,**", "**then a short one.** Cardiac oscillation within the effusion. Associated with low voltage and tachycardia."], d: "Immediate echo and drainage. Fluid bolus as a bridge. See **Cardiac tamponade**." },
    brug: { hot: [[0, 1190, 1400]], kv: [["Rate", 75, 0, "/min"], ["ST elevation", 4, 1, " mm"], ["QRS", 90, 0, " ms"]], chip: "Brugada", h: "Coved ST in V1–V2", rows: [{ l: "V1", ms: 2700, h: 15, b: 8, f: sum(reg(800, { pr: 150, d: 90, p: 0.09, pts: [[0, 0], [12, 0.03], [28, 0.2], [44, 0.03], [66, 0.36], [80, 0.41], [130, 0.33], [190, 0.19], [240, 0], [280, -0.2], [308, -0.26], [342, -0.15], [380, 0]] }, 380)) }], m: [[0, 1290, 0.6, 1], [0, 1560, -0.44, 2]],
      n: ["**Coved ST elevation of 2 mm or more**", "**with T-wave inversion.** Only the type 1 pattern is diagnostic. Unmasked by fever and sodium channel blockers."], d: "Aggressive antipyresis. No sodium channel blocker. Electrical storm: isoproterenol." },
    dcm: { kv: [["Rate", 130, 1, "/min"], ["S in V1", 11.5, 0, " mm"], ["R in V6", 11.5, 0, " mm"]], chip: "Dilated cardiomyopathy", h: "Left atrial enlargement, strain", rows: [{ l: "V1", ms: 2400, h: 20, b: 5, f: sum(reg(460, { pr: 145, p: 0.09, pb: -0.14, d: 82, q: 0, r: 0.12, s: -1.15, t: 0.2, qt: 290, tw: 28 }, 250)) }, { l: "V6", ms: 2400, h: 20, b: 14, f: sum(reg(460, { pr: 145, d: 82, r: 1.15, q: -0.12, s: -0.05, st: -0.09, t: -0.22, qt: 290, tw: 28 }, 250)) }], m: [[0, 590, -0.36, 1], [1, 1330, -0.5, 2]],
      n: ["**Deep, wide terminal P in V1:** left atrial enlargement.", "**T inverted in V5–V6** with tall R: left ventricular strain."], d: "Before calling it idiopathic, exclude ALCAPA, myocarditis, hypocalcemia and incessant tachycardia." },
    hcm: { kv: [["Rate", 79, 0, "/min"], ["R in V5", 19, 1, " mm"], ["Q depth", 4.2, 1, " mm"]], chip: "Hypertrophic cardiomyopathy", h: "High-voltage R, narrow deep Q", rows: [{ l: "V5", ms: 2400, h: 30, b: 21, f: sum(reg(760, { pr: 140, d: 84, r: 1.9, q: -0.42, s: -0.1, st: -0.12, t: -0.42, qt: 350, tw: 36 }, 380)) }], m: [[0, 1060, -0.62, 1], [0, 1390, -0.72, 2]],
      n: ["**Deep, narrow Q waves** in inferior and lateral leads.", "**T inversion, ST depression:** strain."], d: "Outflow obstruction worsens with hypovolemia, inotropes and vasodilators. Give volume, phenylephrine, beta-blocker." },
    pompe: { kv: [["Rate", 140, 0, "/min"], ["PR", 72, 1, " ms"], ["R in V4", 20, 1, " mm"]], chip: "Pompe disease", h: "Very short PR, high-voltage QRS", rows: [{ l: "V4", ms: 2400, h: 34, b: 22, f: sum(reg(430, { v: 0, pr: 72, d: 80, r: 2, q: -0.25, s: -0.95, t: -0.25, qt: 280, tw: 28, pw: 11 }, 240)) }], br: [[0, 558, 630, "PR 72", 0.5]], m: [[0, 1200, 1.7, 1]],
      n: ["**Very high voltage in a hypotonic infant** with macroglossia and hypertrophic cardiomyopathy."], d: "Enzyme assay and early enzyme replacement. Anesthesia is high risk." }
  };
  var SETS = [
    { id: "ecg-normal", title: "Normal and measurement", k: ["parts", "rate", "newborn"], ids: ["ecg"] },
    { id: "ecg-narrow", title: "Narrow-complex tachycardia", k: ["sinus", "svt", "wpw", "flutter", "aet", "jet", "ajr"], ids: ["ecg"] },
    { id: "ecg-wide", title: "Wide-complex and arrest rhythms", k: ["vt", "tdp", "paf", "pvc", "vf", "asys"], ids: ["ecg"] },
    { id: "ecg-slow", title: "Bradycardia, block and pacing", k: ["brady", "av1", "wenck", "mob2", "chb", "pace"], ids: ["ecg"] },
    { id: "ecg-met", title: "Electrolytes, hypothermia and drugs", k: ["hyperk", "hypok", "hypoca", "lqt", "tca", "dig", "cold"], ids: ["ecg"] },
    { id: "ecg-heart", title: "Myocardium and pericardium", k: ["myo", "alca", "dcm", "hcm", "pompe", "peri", "alt", "brug"], ids: ["ecg"] }
  ];

  var W = 340, X0 = 6, PW = 328, K = function () { return CIRCWAVE.kit; };
  /* what the recorder adds: breathing in the height, a drifting baseline, a little muscle noise */
  function live(r, i) { var z = r.nz || 1; return function (m) { return r.f(m) * (1 + 0.035 * Math.sin(m / 2900 * 2 * Math.PI + 1 + i)) + 0.022 * vn(m / 760 + 20 * i) + 0.0065 * z * vn(m / 9.5 + 90 * i) + 0.004 * z * vn(m / 23 + 50 * i); }; }
  function paper(y, h, u) {
    var a = "", b = "", i, n = PW / u, p = K().pth;
    for (i = 1; i < n; i++) { var s = "M" + (X0 + i * u).toFixed(2) + " " + y.toFixed(1) + "v" + h.toFixed(1); if (i % 5) a += s; else b += s; }
    for (i = 1; i * u < h - 0.1; i++) { var r = "M" + X0 + " " + (y + i * u).toFixed(2) + "h" + PW; if (i % 5) a += r; else b += r; }
    return '<rect x="' + X0 + '" y="' + y.toFixed(1) + '" width="' + PW + '" height="' + h.toFixed(1) + '" rx="2" style="fill:var(--ec-paper)"/>' + p(a, "var(--ec-fine)", 0.45) + p(b, "var(--ec-bold)", 0.75);
  }
  function line(f, ms, px, base, k) { var l = [], st = ms > 1500 ? 3 : 1.5, m; for (m = 0; m <= ms; m += st) l.push([X0 + m * px, base - f(m) * k]); return VENTWAVE.slim(l, 0.06).map(function (q, i) { return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(""); }
  // Labels and badges move away from the trace, and from each other, until they are clear. The paper grows to hold them.
  function place(s, i, px, k) {
    var f = live(s.rows[i], i), T = s.rows[i].ms, box = [], hi = 0, lo = 0, out = { br: [], m: [], f: f }, mm; for (mm = 0; mm <= T; mm += 3) { var v0 = f(mm) * k; hi = Math.max(hi, v0 + 2); lo = Math.min(lo, v0 - 2); }
    function clear(x0, x1, y0, y1) { var m, a = Math.max(0, x0 / px), z = Math.min(T, x1 / px), st = Math.min(6, Math.max(2, (z - a) / 60)); if (box.some(function (b) { return x0 < b[1] && x1 > b[0] && y0 < b[3] && y1 > b[2]; })) return false; var p = f(a) * k; for (m = a; m <= z; m += st) { var y = f(m) * k; if (Math.max(y, p) > y0 && Math.min(y, p) < y1) return false; p = y; } return true; }
    (s.br || []).forEach(function (b) {
      if (b[0] !== i) return; var up = b[4] > 0 ? 1 : -1, v = b[4] * k, a = b[1] * px, z = b[2] * px, w = b[3].length * 6.3 + 6, mx = Math.max(w / 2, Math.min(PW - w / 2, (a + z) / 2)), n = 0;
      while (n++ < 60 && !(clear(mx - w / 2, mx + w / 2, up > 0 ? v + 2 : v - 15, up > 0 ? v + 15 : v - 2) && clear(a, z, v - 5, v + 5))) v += up * 2;
      box.push([mx - w / 2, mx + w / 2, up > 0 ? v + 1 : v - 16, up > 0 ? v + 16 : v - 1], [a, z, v - 5, v + 5]); hi = Math.max(hi, v + (up > 0 ? 17 : 2)); lo = Math.min(lo, v - (up > 0 ? 2 : 17)); out.br.push([a, z, v, up, mx, b[3]]);
    });
    s.m.forEach(function (q) { if (q[0] !== i) return; var x = Math.max(9, Math.min(PW - 9, q[1] * px)), v = q[2] * k, up = q[2] >= f(q[1]) ? 1 : -1, best = null; [0, -4, 4, -8, 8, -12, 12].forEach(function (dx) { for (var n = 0; n < 60; n++) { var c = Math.abs(dx) * 1.2 + n * 2, X = x + dx, V = v + up * n * 2; if (best && c >= best[0]) return; if (X > 8 && X < PW - 8 && clear(X - 8.5, X + 8.5, V - 8.5, V + 8.5)) { best = [c, X, V]; return; } } }); if (best) { x = best[1]; v = best[2]; } box.push([x - 9, x + 9, v - 9, v + 9]); hi = Math.max(hi, v + 10); lo = Math.min(lo, v - 10); out.m.push([x, v, q[3]]); });
    out.hi = hi; out.lo = -lo; return out;
  }
  /* rows for other pages: [title, right-hand note, row, caption] */
  function board(list) {
    return '<div class="cwa ecgp">' + list.map(function (q, i) {
      var r = q[2], u = PW / (r.ms / 40), px = PW / r.ms, f = live(r, i), hi = 0, lo = 0, m; for (m = 0; m <= r.ms; m += 3) { hi = Math.max(hi, f(m)); lo = Math.min(lo, f(m)); }
      var up = Math.ceil(hi * 10 + 1.5), h = (up + Math.ceil(-lo * 10 + 1.5)) * u;
      return '<div class="cws"><p><b>' + q[0] + "</b><span>" + q[1] + "</span></p>" + K().svg((h + 2).toFixed(0), paper(1, h, u) + pth0(line(f, r.ms, px, 1 + up * u, u * 10), r.ms), q[0] + ". " + q[3]) + "<p>" + q[3] + "</p></div>";
    }).join("") + '<p class="cwn">25 mm/s · 10 mm/mV</p></div>';
  }
  function pth0(d, ms) { return K().pth(d, "var(--ec-ink)", ms > 1500 ? 1.25 : 1.6); }
  function draw(k) {
    var Z = K(), Q = Z.C1, tx = Z.tx, pth = Z.pth, s = C[k], y = 2, o = "", top = "";
    s.rows.forEach(function (r, i) {
      var u = PW / (r.ms / 40), px = PW / r.ms, b0 = r.b || (r.h ? Math.round(r.h * 0.68) : 12), P = place(s, i, px, u * 10), up = Math.max(b0, Math.ceil(P.hi / u)), dn = Math.max((r.h || 18) - b0, Math.ceil(P.lo / u)), h = (up + dn) * u, base = y + 17 + up * u;
      o += tx(X0, y + 11, r.l, Q.k, "start", 11.5, 1) + (i ? "" : tx(X0 + PW, y + 11, "25 mm/s · 10 mm/mV", Q.m, "end", 10)) + paper(y + 17, h, u);
      (s.hot || []).forEach(function (w) { if (w[0] === i) o += '<rect x="' + (X0 + w[1] * px).toFixed(1) + '" y="' + (y + 17).toFixed(1) + '" width="' + ((w[2] - w[1]) * px).toFixed(1) + '" height="' + h.toFixed(1) + '" style="fill:' + Q.h + '" opacity=".24"/>'; });
      o += pth(line(P.f, r.ms, px, base, u * 10), "var(--ec-ink)", r.ms > 1500 ? 1.25 : 1.6);
      P.br.forEach(function (b) { var a = X0 + b[0], z = X0 + b[1], v = base - b[2], d = 4 * b[3]; top += pth("M" + a.toFixed(1) + " " + (v + d).toFixed(1) + "V" + v.toFixed(1) + "H" + z.toFixed(1) + "V" + (v + d).toFixed(1), Q.v, 1.5) + tx(X0 + b[4], v + (b[3] > 0 ? -5 : 12), b[5], Q.v, "middle", 11, 1).replace('style="', 'stroke-width="3" style="paint-order:stroke;stroke:var(--ec-paper);'); });
      P.m.forEach(function (m) { top += Z.badge(X0 + m[0], base - m[1], m[2]); }); y += 17 + h + 12;
    });
    return '<div class="cwa ecgp">' + Z.svg((y - 10).toFixed(0), o + top, s.chip + ": " + s.h + ". " + s.n.join(" ")) + (s.kv ? tiles(s.kv) : "") + "</div>";
  }
  function tiles(l) { return '<div class="cwk">' + l.map(function (q) { return "<div" + (q[2] ? ' class="h"' : "") + "><span>" + q[0] + "</span><b>" + q[1] + (q[3] ? "<small>" + q[3] + "</small>" : "") + "</b></div>"; }).join("") + "</div>"; }
  function bold(t) { return t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function wrap(D, dr, keys) {
    return '<div class="vg"><div class="vgp" role="group" aria-label="Pick a pattern">' + keys.map(function (k, i) { return '<button type="button" data-vg="' + k + '" aria-pressed="' + !i + '">' + D[k].chip + "</button>"; }).join("") + "</div>" +
      keys.map(function (k, i) { var s = D[k], pts = !s.m.length; return '<div class="vgc" data-k="' + k + '"' + (i ? " hidden" : "") + '><p class="vgh">' + s.h + "</p>" + dr(k) + (pts ? '<ul class="pts">' : "<ol>") + s.n.map(function (n) { return "<li><span>" + bold(n) + "</span></li>"; }).join("") + (pts ? "</ul>" : "</ol>") + (s.d ? '<p class="vgd"><b>Do</b><span>' + bold(s.d) + "</span></p>" : "") + (s.no ? '<p class="vgd no"><b>Avoid</b><span>' + bold(s.no.replace(/^Do not (.)/, function (_, c) { return c.toUpperCase(); })) + "</span></p>" : "") + (s.x ? '<p class="muted small">' + s.x + "</p>" : "") + "</div>"; }).join("") + "</div>";
  }
  return { C: C, SETS: SETS, wrap: wrap, vn: vn, through: through, tiles: tiles, board: board, reg: reg, sum: sum, ps: ps, add: add, draw: draw, set: function (k) { return wrap(C, draw, k); }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = wrap(C, draw, s.k)); }, note: "Simulated from the intervals shown, not recorded from a child. 1 small square is 40 ms and 0.1 mV. Orange marks the abnormality." }; }) };
})();
