"use strict";
/* Oxygen delivery and anaphylaxis timing, in the shared card style. The cannula curves come from O2K (a calculation, not a measurement). */
var CAREWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, box = Z.box, dot = Z.dot, arr = Z.arr, svg = Z.svg;
  var C = {
    oxbar: { chip: "All devices", h: "From cannula to ventilator", m: [], n: ["**Gray bars:** variable performance devices with room-air entrainment. Delivered FiO₂ depends on inspiratory flow and breathing pattern.", "**Blue bars:** fixed performance devices. The set FiO₂ is delivered if flow and seal are adequate.", "FiO₂ requirement above 60% on a mask: escalate to **positive pressure**, not another mask."], x: "Flow under each name in L/min. FiO₂ in %." },
    oxlit: { chip: "Per liter", h: "FiO₂ per liter depends on weight", m: [], n: ["Read vertically from the flow to the line for the patient's weight.", "Each line ends at the maximum flow for unheated, unhumidified oxygen.", "Increased inspiratory flow: the true value lies **below** the line."], x: "Calculated: 7 mL/kg, normal rate for the weight, inspiration one third of the cycle. 40 kg line: 4% per liter." },
    oxwhy: { chip: "Why", h: "Same 2 L/min, two children", m: [], n: ["The curve represents one inspiration. **Blue:** oxygen from the cannula; **gray:** entrained room air.", "**10 kg:** low inspiratory flow, so cannula oxygen forms a large fraction.", "**40 kg:** entrained room air dilutes it.", "High-flow therapy delivers flow **above** peak inspiratory demand."], x: "Drawn to scale from the same calculation, L/min on the left." },
    antime: { chip: "First 15 min", h: "Timed from symptom onset", m: [], n: ["**IM epinephrine at 0.** All other measures are concurrent.", "**5 min:** no improvement or deterioration: second dose without delay.", "**10 min:** no response to two doses is refractory anaphylaxis. Prepare the infusion immediately."], no: "IV access must not delay IM injection in the thigh." },
    anlate: { chip: "Next 24 h", h: "Tryptase and biphasic reaction", m: [], n: ["**Tryptase** is most useful at 1–2 h. A sample at 24 h or later is the patient's baseline.", "**Observe** 2, 6 or 12 h by severity and risk. Counted from resolution, not from arrival."], x: "Observation times: anaphylaxis guidance under Sources." }
  };
  var P = {};
  P.oxbar = function () {
    var X = function (f) { return 118 + (f - 20) * 2.65; }, o = "", y = 30, R = [["Nasal cannula", "0.1–4", 24, 50, 0], ["Simple mask", "5–10", 35, 60, 0], ["Partial rebreather", "10–15", 50, 60, 0], ["Non-rebreather", "10–15", 60, 95, 0], ["Venturi mask", "by the valve", 24, 60, 1, [24, 28, 31, 35, 40, 50, 60]], ["Head box", "10–15", 30, 90, 1], ["High flow", "2 per kg", 21, 100, 1], ["Bag, reservoir", "10–15", 95, 100, 1], ["CPAP, BiPAP", "ventilator", 21, 100, 1], ["IMV", "ventilator", 21, 100, 1]];
    [21, 40, 60, 80, 100].forEach(function (f) { o += pth("M" + X(f) + " 20V" + (30 + R.length * 30 - 4), Q.l, f === 60 ? 1.6 : 1, f === 60 ? 'stroke-dasharray="4 3"' : "") + tx(f === 100 ? 338 : X(f), 13, f + (f === 100 ? "%" : ""), Q.m, f === 100 ? "end" : "middle", 11); });
    R.forEach(function (r, i) {
      var a = X(r[2]), b = X(r[3]), c = r[4] ? Q.d : Q.m; if (i === 4) o += pth("M2 " + (y - 5) + "H338", Q.l, 1);
      o += tx(2, y + 9, r[0], Q.k, "start", 11.5, 1) + tx(2, y + 20.5, r[1], Q.m, "start", 10) + '<rect x="' + a.toFixed(1) + '" y="' + (y + 2) + '" width="' + (b - a).toFixed(1) + '" height="14" rx="' + (b - a < 20 ? 4 : 7) + '" style="fill:' + c + '" opacity="' + (r[4] ? 0.85 : 0.5) + '"/>';
      if (r[5]) o += r[5].map(function (v) { return dot(X(v) + (v === 24 ? 4 : v === 60 ? -5 : 0), y + 9, 2.8, Q.b, Q.b, 0.5); }).join("");
      y += 30;
    });
    return svg(y - 2, o, "FiO₂ range of each oxygen device. Nasal cannula 24 to 50, simple mask 35 to 60, partial rebreather 50 to 60, non-rebreather 60 to 95, Venturi 24 to 60 in steps, head box up to 90, high flow, CPAP and ventilator 21 to 100 percent");
  };
  P.oxlit = function () {
    var X = function (l) { return 34 + l * 44; }, Y = function (f) { return 196 - (f - 20) * 3.9; }, o = "", l;
    [20, 30, 40, 50, 60].forEach(function (f) { o += pth("M34 " + Y(f) + "H318", Q.l, 1) + tx(28, Y(f) + 4, f, Q.m, "end", 11); }); for (l = 0; l <= 6; l++) o += tx(X(l), 212, l, Q.m, "middle", 11);
    o += tx(2, 14, "FiO₂, %", Q.m, "start", 11) + tx(318, 228, "flow, L/min", Q.m, "end", 11);
    [[3, "3 kg", Q.v], [5, "5 kg", Q.d], [10, "10 kg", Q.p], [20, "20 kg", Q.g], [40, "40 kg and above", Q.k]].forEach(function (w) {
      var d = O2K.dry(w[0]), s = "", i, f; for (i = 0; i <= 24; i++) { l = d * i / 24; f = 100 * O2K.nc(w[0], l); s += (i ? "L" : "M") + X(l).toFixed(1) + " " + Y(f).toFixed(1); }
      f = 100 * O2K.nc(w[0], d); o += pth(s, w[2], 2.6, 'stroke-linecap="round"') + dot(X(d), Y(f), 4, w[2], Q.b, 1.5) + (w[0] === 40 ? tx(X(d), Y(f) - 11, w[1], Q.k, "end", 11.5, 1) : (w[0] === 3 ? tx(X(d), Y(f) - 10, w[1], Q.k, "middle", 11.5, 1) : tx(X(d) + 8, Y(f) + (w[0] === 10 ? 13 : 4), w[1], Q.k, "start", 11.5, 1)));
    });
    return svg(232, o, "FiO₂ versus nasal cannula flow for five weights. At 1 liter a minute: about " + [3, 5, 10, 20, 40].map(function (w) { return Math.round(100 * O2K.nc(w, 1)) + " percent at " + w + " kg"; }).join(", "));
  };
  P.oxwhy = function () {
    var o = "", base = 176, k = 7.2, one = function (x0, wd, w, f) {
      var pk = O2K.insp(w) * Math.PI / 2, i, t, q, top = "", low = "", s = ""; // mean inspiratory flow x pi/2 = peak of a half sine
      for (i = 0; i <= 60; i++) { t = i / 60; q = pk * Math.sin(Math.PI * t); top += (i ? "L" : "M") + (x0 + t * wd).toFixed(1) + " " + (base - q * k).toFixed(1); low += (i ? "L" : "M") + (x0 + t * wd).toFixed(1) + " " + (base - Math.min(q, f) * k).toFixed(1); }
      s += '<path d="' + top + 'Z" style="fill:' + Q.m + '" opacity=".28"/><path d="' + low + 'Z" style="fill:' + Q.d + '" opacity=".85"/>' + pth(top, Q.k, 1.8);
      return s + pth("M" + (x0 - 6) + " " + (base - f * k) + "H" + (x0 + wd + 6), Q.d, 1.6, 'stroke-dasharray="4 3"') + tx(x0 + wd / 2, base + 18, w + " kg", Q.k, "middle", 12.5, 1) + tx(x0 + wd / 2, base + 34, "FiO₂ about " + (w >= 40 ? Math.round(O2K.nc(w, f) * 100) : Math.round(O2K.nc(w, f) * 20) * 5) + "%", Q.k, "middle", 12);
    };
    [0, 10, 20].forEach(function (f) { o += pth("M26 " + (base - f * k) + "H336", Q.l, 1) + tx(20, base - f * k + 4, f, Q.m, "end", 11); });
    o += one(44, 100, 10, 2) + one(190, 134, 40, 2) + tx(94, 100, "2 L/min", Q.d, "middle", 11.5, 1) + pth("M94 105V" + (base - 2 * k - 5), Q.d, 1.2) + tx(257, base - 60, "room air", Q.k, "middle", 11.5, 1);
    return svg(216, o, "One breath in at 10 kg and at 40 kg with the same 2 liters a minute of oxygen. The oxygen fills a large share of the small breath and a small share of the large one");
  };
  function line(x1, x2, y) { return pth("M" + x1 + " " + y + "H" + x2, Q.k, 2) + arr(x2, y, 0, Q.k); }
  P.antime = function () {
    var X = [26, 120, 214, 308], o = line(12, 326, 92), T = [["0", "**IM 1**", ["supine, legs up", "oxygen", "call for help"], Q.h], ["5 min", "**IM 2**", ["other thigh", "IV or IO", "fluid 10 mL/kg"], Q.h], ["10 min", "**Infusion**", ["continue IM", "until it runs", "fluid again"], Q.a], ["15 min", "**Add**", ["vasopressor", "airway team", "ECMO team"], Q.a]];
    T.forEach(function (t, i) { var a = i === 0 ? "start" : i === 3 ? "end" : "middle", x = i === 0 ? 8 : i === 3 ? 334 : X[i]; o += dot(X[i], 92, 8, t[3], Q.b, 2) + tx(x, 70, t[0], Q.m, a, 11.5) + tx(x, 48, t[1].replace(/\*/g, ""), Q.k, a, 15, 1); t[2].forEach(function (s, j) { o += tx(x, 122 + j * 16, s, Q.k, a, 11); }); });
    o += '<rect x="8" y="14" width="150" height="6" rx="3" style="fill:' + Q.h + '"/><rect x="166" y="14" width="168" height="6" rx="3" style="fill:' + Q.a + '"/>' + tx(8, 10, "anaphylaxis", Q.m, "start", 10.5) + tx(334, 10, "refractory", Q.m, "end", 10.5);
    return svg(162, o, "Timeline: first IM epinephrine at 0, second at 5 minutes with fluid, infusion from 10 minutes, second vasopressor and airway team by 15 minutes");
  };
  P.anlate = function () {
    var X = function (h) { return 62 + h * 11; }, o = "", y;
    [0, 2, 6, 12, 24].forEach(function (h) { o += pth("M" + X(h) + " 22V170", Q.l, 1) + tx(X(h), 14, h + (h === 24 ? " h" : ""), Q.m, "middle", 11); });
    o += tx(2, 44, "Tryptase", Q.k, "start", 11.5, 1) + dot(X(0.2), 40, 5, Q.p, Q.b, 1.5) + box(X(1), 33, 11, 14, 4, Q.p) + dot(X(24), 40, 5, Q.p, Q.b, 1.5) + tx(X(2) + 5, 44, "best 1–2 h", Q.k, "start", 11) + tx(X(24) - 10, 44, "baseline", Q.k, "end", 11);
    y = 66; o += tx(2, 82, "Observe", Q.k, "start", 11.5, 1);
    [[2, "one dose, full resolution", Q.g, 1], [6, "two doses, or prior biphasic", Q.h, 1], [12, "over two doses, infusion, asthma", Q.a, 1]].forEach(function (r, i) { var yy = y + i * 36; o += '<rect x="' + X(0) + '" y="' + yy + '" width="' + (r[0] * 11) + '" height="12" rx="4" style="fill:' + r[2] + '" opacity=".85"/>' + pth("M" + X(r[0]) + " " + (yy + 6) + "H" + X(24), r[2], 1.4, 'stroke-dasharray="3 4"') + tx(X(0), yy + 25, r[1], Q.k, "start", 11); });
    return svg(174, o, "Tryptase on arrival, at 1 to 2 hours and after 24 hours. Observation of 2, 6 or 12 hours or more by severity");
  };
  function draw(k) { return '<div class="cwa">' + P[k]() + "</div>"; }
  var SETS = [{ id: "ox-deliver", title: "Delivered FiO₂ by oxygen device", k: ["oxbar", "oxlit", "oxwhy"], ids: ["resp-failure"], note: "Ranges from the guidelines under Sources." }, { id: "ana-time", title: "Anaphylaxis timeline", k: ["antime", "anlate"], ids: ["anaphylaxis"], note: "Observation is timed from resolution, tryptase from symptom onset." }];
  return { C: C, SETS: SETS, draw: draw, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note }; }) };
})();
