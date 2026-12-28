"use strict";
/* Train-of-four recordings (simulated) and the infusion-to-enteral overlap and taper charts. */
var PNDWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, svg = Z.svg, SIM = "Simulated recording. Four stimuli over 2 s.";
  var C = {
    tof0: { chip: "0 of 4", h: "Excessive block", m: [], n: ["**No response to any stimulus.**", "First check electrode position, edema, current and temperature."], d: "Pause, or reduce by 10–15%. Repeat in 2 h.", x: SIM },
    tof2: { chip: "2 of 4", h: "Target block", m: [], n: ["**One or two twitches.** The fourth disappears first, then the third."], d: "Continue. Repeat every 4–6 h.", x: SIM },
    toff: { chip: "4 with fade", h: "Partial block", m: [], n: ["**Four twitches, each smaller than the last.** The block is wearing off, but weakness remains."], d: "Do not reduce sedation or extubate yet.", x: SIM },
    tof4: { chip: "4 equal", h: "Recovered", m: [], n: ["**Four equal twitches without fade.**"], d: "Sedation may be reduced. Resume the clinical scores.", x: SIM },
    ovop: { chip: "Opioid", h: "Infusion to methadone", m: [], n: ["**Full rate until the second enteral dose,** then 50%, then 25%.", "**Stop after the fourth dose.** Rescue doses remain available."], d: "SBS −2 or below, or bradypnea: go to the next step early.", x: "Percent of the starting infusion rate. Methadone every 8 h." },
    ovdx: { chip: "Dexmedetomidine", h: "Dexmedetomidine to clonidine", m: [], n: ["**Reduce by 25% with each clonidine dose.**", "Stop after the fourth dose, about 18–24 h."], d: "Check heart rate and blood pressure before each dose.", x: "Percent of the starting infusion rate. Clonidine every 6 h." },
    altern: { chip: "Taper", h: "Two classes, alternating days", m: [], n: ["**Dark blue:** methadone. **Orange:** lorazepam. Only one is reduced on any day.", "Every step is 20% of the **original** dose."], d: "WAT-1 3 or more: hold, and return to the last effective dose.", x: "Percent of the stabilized dose. Example with 20% steps, starting on day 4." }
  };
  function tof(H, tag, label) {
    var X = function (t) { return 26 + t * 118; }, Y = function (h) { return 128 - h * 0.96; }, o = "", d = "", i, t, v;
    [0, 50, 100].forEach(function (p) { o += pth("M26 " + Y(p) + "H336", Q.l, 0.8) + tx(21, Y(p) + 3.8, p, Q.m, "end", 10.5); });
    for (i = 0; i <= 520; i++) { t = i * 0.005; v = 0; H.forEach(function (h, k) { var u = t - 0.3 - k * 0.5 - 0.012; if (u > 0) v += h * Math.pow(u / 0.075, 1.5) * Math.exp(1.5 * (1 - u / 0.075)); }); d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(v).toFixed(1); }
    o += pth(d, Q.d, 2.2);
    H.forEach(function (h, k) { var x = X(0.3 + k * 0.5); o += pth("M" + x.toFixed(1) + " 146V136", Q.h, 2) + tx(x, 160, k + 1, Q.m, "middle", 11); });
    o += tx(2, 14, "Twitch height, %", Q.k, "start", 11.5, 1) + tx(336, 160, "stimulus", Q.h, "end", 11);
    tag.forEach(function (g, k) { var x = 2 + k * 171; o += '<rect x="' + x + '" y="172" width="165" height="36" rx="8" style="fill:' + (g[2] ? Q.ht : Q.s) + '"/>' + tx(x + 82, 186, g[0], g[2] ? Q.h : Q.m, "middle", 10.5) + tx(x + 82, 202, g[1], g[2] ? Q.h : Q.k, "middle", 13.5, 1); });
    return svg(212, o, label);
  }
  function over(q, S, dose, label) {
    var end = q * 4, X = function (h) { return 34 + h / end * 298; }, Y = function (p) { return 142 - p * 1.12; }, o = "", d = "M" + X(0) + " " + Y(100), area, k = [0, 1, 2, 3], prev = 100;
    [0, 25, 50, 75, 100].forEach(function (p) { o += pth("M34 " + Y(p) + "H336", Q.l, 0.8) + tx(29, Y(p) + 3.8, p, Q.m, "end", 10.5); });
    S.forEach(function (p, i) { var x = X(i * q + 1); d += "H" + x.toFixed(1); if (p !== prev) d += "V" + Y(p).toFixed(1); prev = p; }); d += "H" + X(end).toFixed(1);
    area = d + "V" + Y(0) + "H" + X(0) + "Z"; o += '<path d="' + area + '" style="fill:' + Q.s + '"/>' + pth(d, Q.d, 2.4);
    k.forEach(function (i) { var x = X(i * q); o += pth("M" + x.toFixed(1) + " " + Y(100) + "V" + (Y(0) + 6), Q.h, 1.2) + '<circle cx="' + x.toFixed(1) + '" cy="164" r="10" style="fill:' + Q.h + '"/>' + tx(x, 168, i + 1, "#fff", "middle", 11.5, 1) + tx(x, 189, i * q + " h", Q.m, "middle", 10.5); });
    o += tx(2, 14, "Infusion, % of starting rate", Q.k, "start", 11.5, 1) + tx(336, 206, dose, Q.h, "end", 11.5, 1); return svg(212, o, label);
  }
  var P = {};
  P.tof0 = function () { return tof([0, 0, 0, 0], [["Twitches", "0 of 4", 1], ["Block", "excessive", 1]], "No twitch after four stimuli"); };
  P.tof2 = function () { return tof([24, 9, 0, 0], [["Twitches", "2 of 4"], ["Block", "target"]], "Two small twitches after four stimuli"); };
  P.toff = function () { return tof([82, 63, 48, 37], [["Twitches", "4, with fade", 1], ["Fourth ÷ first", "0.45", 1]], "Four twitches of decreasing height"); };
  P.tof4 = function () { return tof([97, 96, 95, 95], [["Twitches", "4, equal"], ["Fourth ÷ first", "0.98"]], "Four equal twitches"); };
  P.ovop = function () { return over(8, [100, 50, 25, 0], "Methadone doses 1–4", "Infusion at 100 percent until the second methadone dose, then 50, then 25, and stopped after the fourth dose at 24 hours"); };
  P.ovdx = function () { return over(6, [75, 50, 25, 0], "Clonidine doses 1–4", "Infusion reduced by 25 percent of the starting rate with each clonidine dose, stopped after the fourth dose at 18 hours"); };
  P.altern = function () {
    var o = "", X = function (d) { return 34 + (d - 1) * 23.2; }, Y = function (p) { return 142 - p * 1.12; }, m = 100, l = 100, d;
    [0, 20, 40, 60, 80, 100].forEach(function (p) { o += pth("M34 " + Y(p) + "H336", Q.l, 0.8) + tx(29, Y(p) + 3.8, p, Q.m, "end", 10.5); });
    for (d = 1; d <= 13; d++) { if (d >= 4) { if (d % 2 === 0) m -= 20; else l -= 20; } [[m, Q.d, 1.5], [l, Q.h, 11]].forEach(function (b) { if (b[0] > 0) o += '<rect x="' + (X(d) + b[2]).toFixed(1) + '" y="' + Y(b[0]).toFixed(1) + '" width="8.500" height="' + (b[0] * 1.12).toFixed(1) + '" rx="1.500" style="fill:' + b[1] + '"/>'; }); o += tx(X(d) + 10.5, 157, d, Q.m, "middle", 10.5); }
    o += tx(2, 14, "Dose, % of stabilized dose", Q.k, "start", 11.5, 1) + tx(336, 173, "day", Q.m, "end", 11) + '<rect x="34" y="180" width="11" height="11" rx="2" style="fill:' + Q.d + '"/>' + tx(50, 190, "Methadone", Q.k, "start", 11.5) + '<rect x="134" y="180" width="11" height="11" rx="2" style="fill:' + Q.h + '"/>' + tx(150, 190, "Lorazepam", Q.k, "start", 11.5);
    return svg(198, o, "Days 1 to 3 both at 100 percent. From day 4 methadone falls by 20 percent on even days and lorazepam on odd days; methadone stops on day 12 and lorazepam on day 13");
  };
  function draw(k) { return '<div class="cwa">' + P[k]() + "</div>"; }
  var SETS = [{ id: "pnd-tof", title: "Stimulus and response", k: ["tof0", "tof2", "toff", "tof4"], ids: ["neuromuscular-blockade"], note: "Record a baseline before the first dose. Continue sedation and analgesia at every level of block." }, { id: "pnd-overlap", title: "Infusion, enteral doses and taper", k: ["ovop", "ovdx", "altern"], ids: ["withdrawal-weaning"], note: "Orange circles are enteral doses. The infusion is reduced about 1 h after the dose." }];
  return { C: C, SETS: SETS, draw: draw, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note }; }) };
})();
