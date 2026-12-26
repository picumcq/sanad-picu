"use strict";
/* Plasma exchange: circuit, separators, removal curves and circuit problems, in the shared card style.
   Pressures: roller pumps at fixed flow, so each resistance changes only the pressures before it. Curves: 1 - e^-x and PLEXK in data/n-plex.js. */
var PLEXWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, box = Z.box, dot = Z.dot, arr = Z.arr, badge = Z.badge, svg = Z.svg, kv = Z.kv, cap = Z.cap, val = Z.val;
  var P0 = { Ra: 60, Rf: 40, Rr: 70, T: 45 };
  function px(o) { var q = {}, k; for (k in P0) q[k] = o && o[k] != null ? o[k] : P0[k]; var f = q.Rr + q.Rf; return { a: -q.Ra, f: f, r: q.Rr, t: q.T, e: Math.round((f + q.Rr) / 2 - q.T) }; }
  var C = {
    pxn: { chip: "Circuit", h: "Plasma out, new fluid in", m: [1, 2, 3, 4, 5], n: ["**Blood out**, with citrate or heparin added before the pump.", "**Separator:** blood cells stay in the line, plasma leaves.", "**Waste:** the child’s plasma. It should be clear yellow.", "**Replacement:** albumin or plasma, warmed, at the same speed as the waste.", "**Back to the child:** own cells in new fluid. Calcium goes by a separate line."], x: "Read the waste bag and the replacement bag together. If they drift apart, the child is losing or gaining volume." },
    pxsep: { chip: "Two machines", h: "Spin it, or filter it", m: [1, 2], n: ["**Centrifuge:** red cells are heaviest and go to the wall. Plasma is lightest and stays inside. The machine draws off that layer.", "**Membrane:** pores of 0.3–0.5 µm let every protein through. The smallest cell, the platelet, is 3 µm and stays."], x: "A centrifuge takes about 80% of the plasma that passes; a membrane about 30%. So the membrane needs more blood flow for the same exchange." },
    pxcurve: { chip: "How much", h: "The second volume adds little", m: [1, 2, 3], n: ["**1 plasma volume** removes 63%.", "**1.5 volumes** removes 78%.", "**2 volumes** removes 86%: a third more fluid and citrate for 8% more."], x: "Each minute the plasma gets thinner with new fluid, so the curve flattens. True for molecules that stay in the vessels." },
    pxreb: { chip: "Rebound", h: "IgG comes back between sessions", m: [1, 2], n: ["**IgG:** more than half sits in the tissues. It refills the plasma after each session, so you need several.", "**IgM:** 78% is in the vessels, so less comes back and it falls faster."], x: "Simulated: 1 plasma volume every other day, five times, with new antibody stopped by immune treatment. The speed of return is an assumption. If antibody is still made, both lines climb higher." },
    pxprime: { chip: "Blood prime", h: "How much blood is in the machine?", m: [], n: ["**Below 10%** of blood volume: saline.", "**10–15%:** think about red cells or albumin.", "**Above 15%:** red cells. In practice, most children under 20 kg.", "After a red cell prime, do not rinse the set back at the end."], x: "Set volumes 180 mL (centrifuge) and 125 mL (membrane) are examples. Read your own label." },
    pxa: { chip: "Access low", h: "Blood does not come out easily", o: { Ra: 230 }, m: [1], at: "acc", n: ["**The catheter or the child’s volume.** Kink, tip on the wall, cough, dry child. A soft oncology line collapses at any useful flow."], d: "Slow the pump. Reposition and aspirate. Volume if dry.", no: "Do not run a small child behind on replacement: that dries the vein further." },
    pxr: { chip: "Return high", h: "Filter and return rise together", o: { Rr: 230 }, m: [1], at: "ret", n: ["**The block is after the separator:** clamp, kink, clot in the lumen. TMP has not changed."], d: "Trace the line to the catheter. Aspirate the lumen.", no: "Do not flush a clot into the child." },
    pxt: { chip: "Pink plasma", h: "TMP high and the waste turns pink", o: { T: 150 }, m: [1, 2], at: "tmp", n: ["**Plasma is pulled too fast** for the blood flow. The filter clots and red cells break on the pores.", "**Free hemoglobin** in the waste line. A blood leak alarm at this moment is real until proven otherwise."], d: "**Stop and change the set.** Send plasma Hb, K⁺ and LDH. Restart with a lower plasma rate, below 30% of plasma flow.", no: "Do not recalibrate the leak detector and carry on. Do not return this blood." },
    pxca: { chip: "Low calcium", h: "Citrate enters in two places", m: [1, 2, 3], at: "ca", n: ["**ACD-A** into the circuit.", "**Plasma** itself: about 14% citrate. Albumin has none.", "**The liver** must clear it. If it cannot, ionized calcium falls and total calcium climbs."], d: "Slow the blood flow, give calcium by a separate line, check Mg²⁺.", no: "Do not put calcium in the plasma bag. Do not wait for tingling in a sedated child: low BP or a long QT comes first." },
    pxall: { chip: "Plasma reaction", h: "Trouble after the plasma starts", m: [1, 2, 3], at: "all", n: ["**Itch or a few hives:** pause the plasma, antihistamine, restart slowly if it clears.", "**Wheeze, stridor, swelling or shock:** anaphylaxis.", "**New oxygen need within 6 h:** TRALI or overload."], d: "For 2: stop, **epinephrine IM 0.01 mg/kg (max 0.5 mg)**, fluid. For the next sessions use albumin if the disease allows.", no: "Do not blame allergy for early low BP without rash. Check ionized calcium, and ask about an ACE inhibitor." },
    pxbal: { chip: "Balance", h: "Two bags that do not match", m: [1, 2], at: "bal", n: ["**More waste than replacement:** the child is losing volume.", "**Replacement clamped, empty or swinging bag:** the scales read wrong."], d: "Stop the plasma pump, open the line, give the missing volume as albumin or saline, then restart.", no: "Do not start a vasoactive drug before you compare the two bags." }
  };
  function bag(x, y, fill, n, col, lev) { return pth("M" + (x + 14) + " " + (y - 7) + "v7", Q.k, 1.4) + box(x, y, 28, 40, 5, Q.b, Q.k, 1.5) + '<rect x="' + (x + 1.5) + '" y="' + (y + 40 - lev) + '" width="25" height="' + (lev - 1.5) + '" rx="3" style="fill:' + fill + '" opacity=".5"/>' + n.map(function (s, i) { return tx(x + 14, y + 54 + i * 12, s, i ? Q.m : col, "middle", i ? 10 : 11, i ? 0 : 1); }).join(""); }
  function circ(k) {
    var s = C[k], r = px(s.o), b = px(), at = s.at, o = "", L = s.chip + ": " + s.h + ". " + s.n.join(" "), was = function (v) { return s.o ? v : null; }, wc = at === "tmp" ? Q.a : Q.e, rep = at === "all" ? Q.h : at === "ca" ? Q.p : Q.d, press = !!s.o;
    o += box(12, 44, 58, 168, 8, Q.s, Q.m, 1.2) + tx(41, 34, "Child", Q.k, "middle", 12, 1) + tx(41, 112, "Dialysis", Q.m, "middle", 10.5) + tx(41, 125, "catheter", Q.m, "middle", 10.5);
    o += pth("M70 70H114M146 70H212V92", Q.v, 3.4) + pth("M212 158V190H70", Q.a, 3.4) + arr(172, 70, 0, Q.v) + arr(118, 190, 180, Q.a) + Z.pump(130, 70, Q.k) + tx(130, 101, "Pump", Q.k, "middle", 11);
    o += box(192, 92, 40, 66, 5, Q.b, at === "tmp" ? Q.h : Q.k, at === "tmp" ? 2.4 : 1.6); for (var i = 0; i < 4; i++) o += pth("M" + (199 + i * 6) + " 96V154", Q.a, 2.6) + (at === "tmp" ? pth("M" + (202 + i * 6) + " 97V154", Q.h, 1.6, 'stroke-dasharray="3 2.500"') : ""); o += '<rect x="221" y="94" width="9.500" height="62" rx="2" style="fill:' + wc + '" opacity=".4"/>' + tx(186, 129, "Separator", Q.k, "end", 11);
    /* waste above, replacement below */
    o += pth("M232 108H280V" + (press ? 50 : 46), wc, 2.6) + arr(280, 84, -90, wc) + bag(266, press ? 10 : 6, wc, [], Q.k, at === "bal" ? 34 : 22) + (press ? tx(300, 34, "Waste", Q.k, "start", 11, 1) + (at === "tmp" ? tx(300, 47, "pink", Q.h, "start", 11, 1) : "") : tx(300, 28, "Waste", Q.k, "start", 11, 1) + tx(300, 41, "plasma", Q.m, "start", 10));
    o += bag(266, 132, rep, [], Q.k, at === "bal" ? 34 : 18) + tx(300, 150, at === "all" || at === "ca" ? "Plasma" : "New", Q.k, "start", 11, 1) + (at === "all" || at === "ca" ? "" : tx(300, 163, "fluid", Q.k, "start", 11, 1)) + pth("M280 172V190H212", rep, 2.6) + arr(240, 190, 180, rep);
    if (press) o += (at === "acc" ? "" : dot(92, 70, 3.6, Q.b, Q.k)) + dot(186, 70, 3.6, Q.b, Q.k) + dot(92, 190, 3.6, Q.b, Q.k) + dot(256, 108, 3.6, Q.b, Q.k) + val(100, 41, "Access", r.a, was(b.a), 40) + val(186, 41, "Filter", r.f, was(b.f), 40) + val(104, 156, "Return", r.r, was(b.r), 40) + val(314, 104, "Plasma", r.e, was(b.e), 40);
    if (!at || at === "ca") o += pth("M92 46V64", Q.p, 2.6) + arr(92, 61, 90, Q.p) + tx(92, 38, at === "ca" ? "ACD-A" : "citrate", Q.k, "middle", 11);
    if (!at) o += badge(104, 86, 1) + badge(212, 172, 2) + badge(252, 26, 3) + badge(252, 152, 4) + badge(92, 208, 5);
    if (at === "acc") o += Z.narrow(82, 70) + badge(82, 96, 1);
    if (at === "ret") o += Z.narrow(150, 190) + badge(150, 214, 1);
    if (at === "tmp") o += badge(178, 146, 1) + badge(252, 26, 2);
    if (at === "ca") o += badge(124, 34, 1) + badge(252, 152, 2) + badge(41, 150, 3) + tx(41, 174, "liver", Q.h, "middle", 11, 1) + pth("M41 234V217", Q.g, 2.6) + arr(41, 218, -90, Q.g) + tx(52, 232, "calcium, separate line", Q.g, "start", 11, 1);
    if (at === "all") o += badge(252, 152, 1) + badge(41, 150, 2) + badge(41, 172, 3);
    if (at === "bal") o += badge(252, 26, 1) + Z.cut(262, 190) + badge(262, 214, 2) + tx(334, 70, "360 mL", Q.h, "end", 12.5, 1) + tx(334, 188, "240 mL", Q.h, "end", 12.5, 1);
    var h = '<div class="cwa">' + svg(240, o, L);
    if (press) h += cap("Circuit pressure, mmHg", true) + svg(158, Z.profile([[5, r.a, r.f, r.r, 5], [5, b.a, b.f, b.r, 5]], { acc: 0, tmp: 2, ret: 3 }[at], ["Child", "Access", "Filter", "Return", "Child"], ["catheter", "pump", "separator", "return"], [r.e, b.e, b.t, "plasma"]), "Pressure from the catheter through the filter and back; TMP is the distance from the blood line to the plasma line") + kv([["Drop, filter − return", r.f - r.r, b.f - b.r, 40], ["TMP, blood to plasma", r.t, b.t, 40]]);
    if (at === "bal") h += kv([["10 kg child is short of", "120 mL"], ["Share of blood volume", "17%"]]);
    return h + "</div>";
  }
  function sep() {
    var o = badge(20, 16, 1) + tx(34, 20, "Centrifuge", Q.k, "start", 12.5, 1) + badge(190, 16, 2) + tx(204, 20, "Membrane", Q.k, "start", 12.5, 1), cx = 78, cy = 96, i;
    /* bowl from above: light layer inside, heavy outside */
    o += dot(cx, cy, 58, Q.b, Q.k, 1.6) + '<circle cx="' + cx + '" cy="' + cy + '" r="49" fill="none" style="stroke:' + Q.a + '" stroke-width="15" opacity=".8"/><circle cx="' + cx + '" cy="' + cy + '" r="39.500" fill="none" style="stroke:' + Q.l + '" stroke-width="4"/><circle cx="' + cx + '" cy="' + cy + '" r="31" fill="none" style="stroke:' + Q.e + '" stroke-width="13" opacity=".55"/>' + dot(cx, cy, 24, Q.s, Q.m, 1);
    o += pth("M66 92A13 13 0 1 1 68 105", Q.k, 1.8) + arr(67, 105, 200, Q.k);
    [["Red cells", 172, Q.a, 0.8], ["White cells, platelets", 187, Q.l, 1], ["Plasma, drawn off", 202, Q.e, 0.55]].forEach(function (q) { o += '<rect x="14" y="' + (q[1] - 9) + '" width="11" height="11" rx="2.500" style="fill:' + q[2] + '" opacity="' + q[3] + '"/>' + tx(31, q[1], q[0], Q.k, "start", 11); });
    /* one hollow fiber */
    o += '<rect x="186" y="64" width="140" height="62" style="fill:' + Q.a + '" opacity=".13"/>'; [64, 126].forEach(function (y) { for (i = 0; i < 9; i++) o += pth("M" + (187 + i * 16) + " " + y + "h10", Q.k, 4); });
    [[204, 84], [232, 104], [258, 82], [284, 106], [308, 86]].forEach(function (p) { o += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="10" ry="7" style="fill:' + Q.a + '"/><ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="4.500" ry="2.500" style="fill:' + Q.b + '" opacity=".45"/>'; });
    [[218, 72], [246, 95], [272, 72], [298, 118], [212, 114], [262, 118], [322, 100]].forEach(function (p) { o += dot(p[0], p[1], 2.6, Q.e, "none"); });
    [200, 248, 296].forEach(function (x) { o += pth("M" + x + " 58V42M" + x + " 132V148", Q.e, 2) + arr(x, 43, -90, Q.e) + arr(x, 147, 90, Q.e); });
    o += dot(192, 168, 4, Q.a, "none") + tx(202, 172, "Cells stay in the fiber", Q.k, "start", 11) + dot(192, 183, 2.6, Q.e, "none") + tx(202, 187, "Proteins leave", Q.k, "start", 11) + pth("M187 198h10", Q.k, 4) + tx(202, 202, "Wall with pores", Q.k, "start", 11);
    return '<div class="cwa">' + svg(212, o, "Centrifuge bowl with red cells outside and plasma inside; hollow fiber that holds cells and lets proteins out") + kv([["Takes, each pass", "80%"], ["Takes, each pass", "30%"]]) + "</div>";
  }
  function axes(X, Y, xs, ys, xl) { return ys.map(function (v) { return pth("M" + X(xs[0]).toFixed(1) + " " + Y(v).toFixed(1) + "H" + X(xs[xs.length - 1]).toFixed(1), v ? Q.l : Q.m, v ? 0.8 : 1) + tx(X(xs[0]) - 7, Y(v) + 3.5, v + "%", Q.m, "end", 10); }).join("") + xs.map(function (v) { return tx(X(v), Y(0) + 15, v, Q.m, "middle", 10.5); }).join("") + tx((X(xs[0]) + X(xs[xs.length - 1])) / 2, Y(0) + 31, xl, Q.m, "middle", 11); }
  function halo(s) { return s.replace('style="', 'stroke-width="3.500" style="paint-order:stroke;stroke:' + Q.b + ';'); }
  function curve() {
    var X = function (v) { return 46 + v * 92; }, Y = function (v) { return 168 - v * 1.45; }, f = function (v) { return 100 * (1 - Math.exp(-v)); }, d = "", v, o = axes(X, Y, [0, 1, 2, 3], [0, 25, 50, 75, 100], "Plasma volumes exchanged in one session");
    for (v = 0; v <= 3.001; v += 0.05) d += (v ? "L" : "M") + X(v).toFixed(1) + " " + Y(f(v)).toFixed(1);
    o += '<rect x="' + X(1) + '" y="' + Y(100) + '" width="' + (X(1.5) - X(1)) + '" height="' + (Y(0) - Y(100)) + '" style="fill:' + Q.g + '" opacity=".12"/>' + halo(tx(X(1.25), Y(8), "usual", Q.g, "middle", 11, 1)) + '<path d="' + d + "L" + X(3) + " " + Y(0) + "L" + X(0) + " " + Y(0) + 'Z" style="fill:' + Q.v + '" opacity=".07"/>' + pth(d, Q.v, 2.8);
    [[1, 1], [1.5, 2], [2, 3]].forEach(function (q) { var y = Y(f(q[0])); o += dot(X(q[0]), y, 4.6, Q.v, Q.b, 1.8) + badge(X(q[0]) + (q[1] === 1 ? -20 : q[1] === 2 ? -6 : 6), y + (q[1] === 1 ? -14 : -18), q[1]) + halo(tx(X(q[0]) + 8, y + 17, Math.round(f(q[0])) + "%", Q.k, "start", 13, 1)); });
    return '<div class="cwa">' + cap("Removed from the plasma") + svg(204, o, "Share removed against plasma volumes: 63, 78 and 86 percent") + "</div>";
  }
  function reb() {
    var X = function (h) { return 46 + h * 1.15; }, Y = function (v) { return 168 - v * 1.45; }, o = "", D = [["igg", Q.h, 1], ["igm", Q.v, 2]];
    o += axes(function (d) { return X(d * 24); }, Y, [0, 2, 4, 6, 8, 10], [0, 25, 50, 75, 100], "Days");
    D.forEach(function (q) { var r = PLEXK.run(PLEXK.T[q[0]], 1, 5, 48), last = r[r.length - 1]; o += pth(r.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1] * 100).toFixed(1); }).join(""), q[1], 2.6); });
    o += [0, 48, 96, 144, 192].map(function (h) { return arr(X(h), Y(104), 90, Q.m); }).join("") + tx(X(120), Y(104) - 9, "sessions", Q.m, "middle", 10.5);
    o += badge(X(35), Y(80), 1) + halo(tx(X(35) + 13, Y(80) + 4, "IgG", Q.h, "start", 12.5, 1)) + badge(X(10), Y(20), 2) + halo(tx(X(10) + 12, Y(20) + 4, "IgM", Q.v, "start", 12.5, 1));
    return '<div class="cwa">' + cap("Left in the plasma, simulated") + svg(204, o, "IgG falls and rises again between five sessions; IgM falls lower") + "</div>";
  }
  function prime() {
    var W = [5, 10, 15, 20, 30, 50], o = "", x0 = 58, S = 3.6, y = 30;
    o += '<rect x="' + (x0 + 10 * S) + '" y="16" width="' + 5 * S + '" height="' + (W.length * 30 + 4) + '" style="fill:' + Q.ht + '"/>';
    [0, 10, 15, 30, 50].forEach(function (v) { var z = v === 10 ? "end" : v === 15 ? "start" : "middle", s = v === 10 ? 5 : v === 15 ? -5 : 0; o += pth("M" + (x0 + v * S) + " 16V" + (20 + W.length * 30), v === 10 || v === 15 ? Q.h : Q.l, v === 10 || v === 15 ? 1.6 : 0.8, v === 10 || v === 15 ? 'stroke-dasharray="4 3"' : "") + tx(x0 + v * S + s, 10, v + "%", v === 10 || v === 15 ? Q.h : Q.m, z, 10.5, v === 10 || v === 15 ? 1 : 0); });
    W.forEach(function (w, i) { var Y = y + i * 30 - 6; o += tx(x0 - 8, Y + 11, w + " kg", Q.k, "end", 12, 1); [[180, Q.v], [125, Q.d]].forEach(function (q, j) { var p = q[0] / (w * 70) * 100; o += '<rect x="' + x0 + '" y="' + (Y + j * 11 - 4) + '" width="' + (p * S).toFixed(1) + '" height="9" rx="2" style="fill:' + q[1] + '"/>' + halo(tx(x0 + p * S + 5, Y + j * 11 + 4, Math.round(p) + "%", Q.k, "start", 10.5, 1)); }); });
    return '<div class="cwa">' + cap("Blood in the set, as a share of the child’s blood volume") + svg(204, o, "At 5 kg a set holds 36 to 51 percent of blood volume; at 20 kg 9 to 13 percent") + '<p class="cwl2"><span><i style="background:' + Q.v + '"></i>Centrifuge, 180 mL</span><span><i style="background:' + Q.d + '"></i>Membrane, 125 mL</span></p></div>';
  }
  var F = { pxsep: sep, pxcurve: curve, pxreb: reb, pxprime: prime };
  function draw(k) { return F[k] ? F[k]() : circ(k); }
  var SETS = [
    { id: "px-how", title: "How plasma exchange works", k: ["pxn", "pxsep", "pxcurve", "pxreb", "pxprime"], ids: ["plasma-exchange"], note: "Drawn for teaching. Machines differ in layout, not in principle." },
    { id: "px-alarm", title: "Problems during the session", k: ["pxa", "pxr", "pxt", "pxca", "pxall", "pxbal"], ids: ["plasma-exchange"], note: "Example pressures on a membrane circuit at a fixed blood flow. Orange marks what changed." }
  ];
  return { C: C, SETS: SETS, draw: draw, px: px, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note }; }) };
})();
