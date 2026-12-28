"use strict";
/* CKRT: where the fluids enter, and what that does to the blood in the filter. Every number comes from CKRTK in data/n-ckrt.js. */
var CKRTWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, box = Z.box, dot = Z.dot, arr = Z.arr, badge = Z.badge, svg = Z.svg, kv = Z.kv, cap = Z.cap;
  var EX = { qb: 60, hct: 40, uf: 20 }, C = {
    kpre: { chip: "Before", h: "CVVH, all replacement before the filter", o: { pre: 580 }, m: [1, 2], n: ["**Hemodilution before the filter.** The hematocrit falls before the filter and rises less within it.", "**Part of this fluid is filtered directly**, reducing clearance for the same effluent."], x: "Increase effluent to compensate. Filter life is usually longer." },
    kpost: { chip: "After", h: "CVVH, all replacement after the filter", o: { post: 580 }, m: [1, 3], n: ["**Ultrafiltration of undiluted blood.** Hemoconcentration is maximal at the filter outlet, where clotting begins.", "**Replacement enters after the filter,** so the full effluent contributes to clearance."], x: "Requires adequate blood flow. Here the filtration fraction is over the limit." },
    kboth: { chip: "Both", h: "CVVH, half before and half after", o: { pre: 290, post: 290 }, m: [1, 2, 3], n: ["**Filter:** intermediate hemoconcentration.", "**Prefilter:** prolongs filter life.", "**Postfilter:** preserves clearance."], x: "Set the two amounts by the filtration fraction. Above 25%, shift more to prefilter." },
    khd: { chip: "CVVHD", h: "Dialysate only", o: { dial: 580 }, m: [1, 2], n: ["**Dialysate** flows countercurrent to blood. Small solutes are cleared by diffusion.", "**Minimal ultrafiltration,** so no hemoconcentration."], x: "Suitable for low blood flow and for ammonia clearance." },
    khdf: { chip: "CVVHDF", h: "Dialysate and replacement on both sides", o: { dial: 290, pre: 145, post: 145 }, m: [1, 2, 3], n: ["**Dialysate** gives half the dose without hemoconcentration.", "**Replacement before** the filter.", "**Replacement after** the filter."], x: "The most used method in children: nearly the full dose at a low filtration fraction." },
    ksplit: { chip: "Trade-off", h: "Proportion given prefilter", m: [1, 2, 3], n: ["**All after:** full clearance, filtration fraction over the limit.", "**Half and half.**", "**All before:** maximum dilution, lowest clearance."], x: "The same 580 mL/h of replacement each time. Only the infusion site changes." },
    kcit: { chip: "Citrate", h: "Ionized calcium around the circuit", m: [1, 2, 3], n: ["**Citrate** chelates calcium before the pump. Below 0.4 mmol/L coagulation is inhibited.", "**The filter** removes part of the citrate, and the calcium bound to it.", "**Calcium** is replaced by a separate line. Residual citrate is metabolized by the liver."], d: "Measure two places: **after the filter** 0.3–0.4 mmol/L, **systemic** 1.1–1.3 mmol/L.", no: "Interpret both together, and monitor total calcium." },
    kprime: { chip: "Blood prime", h: "Large extracorporeal volume", m: [], n: [], x: "Above 10% of blood volume, use a blood prime. Volumes are examples; verify the manufacturer's label. Blood volume: 80 mL/kg under 5 kg, 70 mL/kg above." }
  };
  function halo(s) { return s.replace('style="', 'stroke-width="3.500" style="paint-order:stroke;stroke:' + Q.b + ';'); }
  function num(a) { return ("" + Math.round(a)).replace(/\B(?=(\d{3})+$)/g, ","); }
  function hd(x, y, a, c, w) { var k = (w * 0.95 + 2.6).toFixed(1); return '<path d="M7 0L-3 -' + k + "V" + k + 'Z" style="fill:' + c + '" transform="translate(' + x + " " + y + ") rotate(" + a + ')"/>'; }
  /* pipe as wide as its flow; label = name over rate */
  function wide(v, top) { return 2 + 5 * Math.sqrt(v / top); }
  function lab(x, y, a, name, v, c) { return halo(tx(x, y, name, c, a, 11, 1)) + halo(tx(x, y + 13, num(v) + " mL/h", Q.k, a, 11.5, 1)); }
  function circuit(o, r, bad, bs) {
    var top = Math.max(r.eff, 1), s = "", i, w, hot = bad ? Q.h : Q.k;
    s += box(10, 52, 52, 146, 8, Q.s, Q.m, 1.2) + tx(36, 42, "Child", Q.k, "middle", 12, 1) + tx(36, 112, num(o.qb), Q.k, "middle", 15, 1) + tx(36, 126, "mL/min", Q.m, "middle", 10);
    s += pth("M62 74H88M116 74H218V96", Q.v, 3.6) + pth("M218 156V178H62", Q.a, 3.6) + arr(134, 74, 0, Q.v) + arr(94, 178, 180, Q.a) + Z.pump(102, 74, Q.k);
    s += box(197, 96, 42, 60, 4, Q.b, hot, bad ? 2.6 : 1.6); for (i = 0; i < 5; i++) s += '<path d="M' + (203 + i * 7.5) + " 99V153" + '" fill="none" style="stroke:' + Q.a + '" stroke-width="' + (r.h2 > r.h0 + 6 ? 4.2 : 3) + '" opacity="' + (r.h1 < r.h0 - 3 ? 0.62 : 0.9) + '"/>'; s += tx(191, 130, "Filter", hot, "end", 11, bad ? 1 : 0);
    s += pth("M239 108H276", Q.e, w = wide(r.eff, top)) + hd(276, 108, 0, Q.e, w) + lab(288, 98, "start", "Effluent", r.eff, Q.e).replace(/ mL\/h/, "");
    if (o.dial) s += pth("M280 146H250", Q.d, w = wide(o.dial, top)) + hd(248, 146, 180, Q.d, w) + lab(288, 142, "start", "Dialysate", o.dial, Q.d).replace(/ mL\/h/, "");
    if (o.pre) s += pth("M162 38V62", Q.d, w = wide(o.pre, top)) + hd(162, 63, 90, Q.d, w) + lab(162, 17, "middle", "Before the filter", o.pre, Q.d);
    if (o.post) s += pth("M150 208V190", Q.d, w = wide(o.post, top)) + hd(150, 189, -90, Q.d, w) + lab(150, 221, "middle", "After the filter", o.post, Q.d);
    if (o.cit) s += pth("M76 40V62", Q.p, w = wide(o.cit, top)) + hd(76, 63, 90, Q.p, w) + lab(79, 17, "middle", "Citrate", o.cit, Q.p);
    if (o.ca) s += pth("M36 214V205", Q.p, 2.4) + arr(36, 204, -90, Q.p) + lab(8, 227, "start", "Calcium", o.ca, Q.p);
    (bs || []).forEach(function (b) { s += badge(b[1], b[2], b[0]); });
    return s;
  }
  function chart(P, names, lo, hi, step, lim, u, dec) {
    var X = [66, 148, 232, 314], y = function (v) { return 96 - (v - lo) / (hi - lo) * 78; }, o = "", v, bad = P.h;
    for (v = lo; v <= hi + 1e-9; v += step) o += pth("M46 " + y(v).toFixed(1) + "H326", Q.l, 0.8) + tx(40, y(v) + 3.5, (dec ? v.toFixed(1) : Math.round(v)) + u, Q.m, "end", 10);
    if (lim) o += '<rect x="46" y="' + y(lim[1]).toFixed(1) + '" width="280" height="' + (y(lim[0]) - y(lim[1])).toFixed(1) + '" style="fill:' + Q.g + '" opacity=".14"/>';
    o += pth(P.v.map(function (q, i) { return (i ? "L" : "M") + X[i] + " " + y(q).toFixed(1); }).join(""), P.c, 2.8);
    P.v.forEach(function (q, i) { var h = i === bad; o += dot(X[i], y(q), h ? 5 : 4.2, h ? Q.h : P.c, Q.b, 1.8) + halo(tx(X[i], y(q) + (P.dn && P.dn.indexOf(i) > -1 ? 19 : -10), dec ? q.toFixed(dec) : Math.round(q) + u, h ? Q.h : Q.k, "middle", 13, 1)) + tx(X[i], 114, names[i][0], Q.k, "middle", 10.5) + tx(X[i], 126, names[i][1], Q.m, "middle", 10); });
    return o;
  }
  function flow(o, bs, k) {
    var r = CKRTK(o), bad = r.ff > 25, H = [r.h0, r.h1, r.h2, r.h3], lo = Math.max(0, Math.floor((Math.min.apply(0, H) - 5) / 10) * 10), hi = Math.min(100, Math.ceil((Math.max.apply(0, H) + 6) / 10) * 10), dn = [], i; if (k) { lo = 30; hi = 60; }
    for (i = 0; i < 4; i++) if (H[i] <= (H[i - 1] == null ? 101 : H[i - 1]) && H[i] < (H[i + 1] == null ? H[i] : H[i + 1]) - 0.4 && H[i] - lo > (hi - lo) * 0.26) dn.push(i);
    var how = [o.pre && num(o.pre) + " mL/h before the filter", o.post && num(o.post) + " mL/h after it", o.dial && num(o.dial) + " mL/h dialysate"].filter(Boolean).join(", ");
    return '<div class="cwa">' + svg(o.post || o.ca ? 244 : 206, circuit(o, r, bad, bs), "CKRT circuit: " + how + ", effluent " + num(r.eff) + " mL/h, filtration fraction " + Math.round(r.ff) + "%") + cap("Hematocrit through the circuit") + svg(132, chart({ v: H, c: Q.a, h: bad ? 2 : -1, dn: dn }, [["Child", ""], ["Before", "filter"], ["End of", "filter"], ["Back to", "child"]], lo, hi, 10, null, "%"), "Hematocrit: child " + Math.round(H[0]) + ", before the filter " + Math.round(H[1]) + ", end of the filter " + Math.round(H[2]) + ", back to the child " + Math.round(H[3]) + " percent") +
      '<div class="cwk"><div' + (bad ? ' class="h"' : "") + "><span>Filtration fraction</span><b>" + Math.round(r.ff) + "<small>%</small></b><i>" + (bad ? "limit 25%" : "") + "</i></div>" + (k ? "<div><span>Effective dose, 600 mL/h ordered</span><b>" + Math.round(r.real) + "<small> mL/h</small></b><i></i></div>" : "<div><span>Lost to dilution</span><b>" + Math.round((1 - r.real / r.eff) * 100) + "<small>% of the dose</small></b><i></i></div>") + "</div></div>";
  }
  function split() {
    var f = function (p) { return CKRTK({ qb: 60, hct: 40, uf: 20, pre: 580 * p / 100, post: 580 * (100 - p) / 100 }); }, o = "";
    [["Filtration fraction, %", 34, function (p) { return f(p).ff; }, Q.h, 25], ["Effective dose, mL/kg/h", 201, function (p) { return f(p).real / 20; }, Q.v]].forEach(function (g, j) {
      var x0 = g[1], X = function (p) { return x0 + p * 1.2; }, Y = function (v) { return 150 - (v - 15) * 6.2; }, d = "", p; o += tx(x0 - 22, 14, g[0], Q.k, "start", 12, 1);
      [15, 20, 25, 30].forEach(function (v) { o += pth("M" + x0 + " " + Y(v) + "h120", v === g[4] ? Q.h : Q.l, v === g[4] ? 1.5 : 0.8, v === g[4] ? 'stroke-dasharray="4 3"' : "") + tx(x0 - 6, Y(v) + 3.5, v, Q.m, "end", 10); }); if (g[4]) o += halo(tx(X(100), Y(25) - 5, "limit", Q.h, "end", 10.5, 1));
      for (p = 0; p <= 100; p += 5) d += (p ? "L" : "M") + X(p).toFixed(1) + " " + Y(g[2](p)).toFixed(1); o += pth(d, j ? Q.v : Q.a, 2.8);
      [[0, 1], [50, 2], [100, 3]].forEach(function (q) { var y = Y(g[2](q[0])); o += dot(X(q[0]), y, 4.6, j ? Q.v : q[0] ? Q.a : Q.h, Q.b, 1.8) + halo(tx(X(q[0]) + (q[0] ? 0 : j ? 4 : 8), y + (q[0] || j ? 20 : -7), Math.round(g[2](q[0])), Q.k, q[0] === 100 ? "end" : q[0] ? "middle" : "start", 13, 1)) + badge(X(q[0]), 168, q[1]) + tx(X(q[0]), 190, q[0] + "%", Q.m, "middle", 10.5); });
    });
    return '<div class="cwa">' + svg(212, o + tx(170, 208, "Share of the replacement given before the filter", Q.m, "middle", 11), "As more replacement goes before the filter, filtration fraction falls from 28 to 22 percent and the effective dose from 30 to 24 mL/kg/h") + "</div>";
  }
  function cit() {
    var o = { qb: 60, hct: 40, dial: 580, cit: 90, ca: 36, uf: 20 }, r = CKRTK(o);
    return '<div class="cwa">' + svg(244, circuit(o, r, false, [[1, 116, 20], [2, 180, 106], [3, 76, 226]]), "CKRT circuit with citrate before the pump and calcium by a separate line") + cap("Ionized calcium, mmol/L, example") + svg(132, chart({ v: [1.2, 0.3, 0.35, 1.2], c: Q.p, h: -1 }, [["Child", ""], ["After", "citrate"], ["After", "the filter"], ["Child", "again"]], 0, 1.5, 0.5, [0.3, 0.4], "", 2), "Ionized calcium: child 1.2, after citrate 0.3, after the filter 0.35, child again 1.2 mmol/L") + "</div>";
  }
  function prime() {
    var W = [3, 5, 8, 10, 15, 20, 30], K = [[60, Q.d], [100, Q.v], [150, Q.p]], o = "", x0 = 54, S = 4, y0 = 22, hh = 34, H = y0 + W.length * hh;
    [0, 10, 20, 40, 60].forEach(function (v) { var t = v === 10; o += pth("M" + (x0 + v * S) + " 16V" + H, t ? Q.h : Q.l, t ? 1.6 : 0.8, t ? 'stroke-dasharray="4 3"' : "") + tx(x0 + v * S, 10, v + "%", t ? Q.h : Q.m, "middle", 10.5, t ? 1 : 0); });
    W.forEach(function (w, i) { var Y = y0 + i * hh; o += tx(x0 - 8, Y + 17, w + " kg", Q.k, "end", 12, 1); K.forEach(function (q, j) { var p = q[0] / (w * (w < 5 ? 80 : 70)) * 100; o += '<rect x="' + x0 + '" y="' + (Y + j * 9.5) + '" width="' + (p * S).toFixed(1) + '" height="8" rx="2" style="fill:' + q[1] + '" opacity="' + (p > 10 ? 1 : 0.55) + '"/>' + halo(tx(x0 + p * S + 5, Y + j * 9.5 + 7.5, Math.round(p) + "%", Q.k, "start", 9.8, p > 10 ? 1 : 0)); }); });
    return '<div class="cwa">' + cap("Blood in the set, as a share of the child’s blood volume") + svg(H + 4, o, "A 60 mL set is 25 percent of blood volume at 3 kg and 9 percent at 10 kg") + '<p class="cwl2">' + K.map(function (q) { return '<span><i style="background:' + q[1] + '"></i>' + q[0] + " mL set</span>"; }).join("") + "</p></div>";
  }
  var F = { ksplit: split, kcit: cit, kprime: prime }, AT = { kpre: [[1, 180, 106], [2, 178, 52]], kpost: [[1, 180, 106], [2, 170, 200]], kboth: [[1, 180, 106], [2, 178, 52], [3, 170, 200]], khd: [[1, 262, 162], [2, 180, 106]], khdf: [[1, 262, 162], [2, 178, 52], [3, 170, 200]] };
  C.kpost.m = [1, 2];
  function draw(k) { return F[k] ? F[k]() : flow(Object.assign({}, EX, C[k].o), AT[k], 1); }
  var SETS = [{ id: "ck-how", title: "Fluid infusion sites", k: ["kboth", "kpre", "kpost", "ksplit", "khdf", "khd", "kcit", "kprime"], ids: ["ckrt"], note: "Calculated for a 20 kg child: hematocrit 40%, blood flow 60 mL/min, effluent 600 mL/h, net removal 20 mL/h, without citrate volume. Line width represents flow. Orange marks a filtration fraction above 25%." }];
  return { C: C, SETS: SETS, draw: draw, flow: flow, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note }; }) };
})();
