"use strict";
/* Abdominal compartment syndrome: what the pressure does, how to measure it, how to take it off, in the shared card style.
   The two bodies and the bladder trace are teaching examples. Cardiac index and bed position values are published results, named on each card. */
var ACSWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, box = Z.box, dot = Z.dot, arr = Z.arr, badge = Z.badge, svg = Z.svg, kv = Z.kv, cap = Z.cap;
  var C = {
    acbody: { chip: "The body", h: "One pressure, five organs", m: [1, 2, 3, 4, 5], n: ["**Lungs:** the diaphragm is pushed up. Volumes fall, plateau pressure climbs, CO₂ rises.", "**Heart:** the squeezed vena cava returns less blood. Output falls although the CVP reads high.", "**Kidneys:** vein and artery are both pressed. Urine falls early.", "**Gut and liver:** poor flow, swelling, lactate. The swelling raises the pressure again.", "**Brain:** chest pressure holds back the neck veins, and ICP rises."], x: "Example values for a ventilated child." },
    acgrade: { chip: "The scale", h: "A child reaches trouble earlier", m: [], n: ["**Abdominal hypertension** in a child starts above 10 mmHg, in an adult at 12.", "**Compartment syndrome** in a child: above 10 mmHg **with a new failing organ**. In an adult: above 20.", "Do not read a child on the adult scale: 14 mmHg is grade II here, grade I there."], x: "Definitions: consensus 2013. Child grades: review 2025. One other study starts grade IV above 18." },
    acapp: { chip: "APP", h: "Perfusion pressure = MAP − bladder pressure", m: [1, 2, 3], n: ["**Now:** MAP 65 looks fine, but only 45 is left to push blood through the belly.", "**Take pressure off:** 20 down to 12 gives 53. This also frees the lungs and the veins.", "**Raise the MAP** with a vasopressor: also 53, but the squeeze is still there. Use it to buy time."] },
    acci: { chip: "Heart output", h: "Every step up costs cardiac output", m: [], n: ["Measured by echo in **24 children,** median age 3.5 months, while the belly was pressed by hand for a short time.", "The fall begins at grade I. At grade IV one third is gone."], x: "Median and middle half of the children. J Pediatr (Rio J) 2021. In real disease the pressure lasts for hours." },
    acloop: { chip: "The loop", h: "Why it feeds itself", m: [], n: ["Each turn adds swelling, and swelling adds pressure.", "**Another bolus** lifts the BP for minutes, then leaks into the gut wall and the peritoneum."], d: "Break the loop at the pressure, not at the BP alone." },
    acset: { chip: "Set-up", h: "The bladder is the window", m: [1, 2, 3, 4], n: ["**Flat on the back,** calm, no straining.", "**Clamp the drain,** then instill saline: 1 mL/kg, at least 3 mL, never above 25 mL.", "**Zero at the mid-axillary line,** where it crosses the iliac crest.", "**Read** after 30–60 s, at the end of expiration. **Open the clamp again.**"], no: "Do not count the saline as urine. Take it off the hourly output." },
    acread: { chip: "Reading", h: "Wait, then read the low points", m: [1, 2], n: ["**Wait 30–60 s.** The bladder muscle tightens on the saline and reads falsely high.", "**Read at the end of expiration:** the low points, here 14 mmHg. Each breath pushes the line up."], x: "Simulated trace, ventilated child, 20 breaths a minute. On a water column divide cmH₂O by 1.36." },
    acbed: { chip: "Position", h: "Bending at the hips raises the pressure", m: [], n: ["**Measure flat.** If the head must stay up, always use the same angle and follow the trend.", "**To protect the lungs, tilt the whole bed** instead of folding the child at the hips.", "**Prone** can also raise it: keep the belly free, and measure."], x: "Means, mmHg. Children: 77, flat and 30°. Adults: 25, mean of 15°, 30° and 45°." },
    acways: { chip: "Four ways", h: "Lower it without a knife", m: [1, 2, 3, 4], n: ["**Empty the bowel:** stomach tube on free drainage, rectal tube, feeds stopped.", "**Loosen the wall:** pain relief, sedation, a short trial of paralysis, no tight dressing or eschar.", "**Drain free fluid** by ultrasound, slowly.", "**Less fluid in:** no more boluses that do not help. Zero or negative balance once stable."], d: "Measure again after each step. Surgeon already at the bedside." },
    acopen: { chip: "Open abdomen", h: "Temporary closure, layer by layer", m: [1, 2, 3, 4], n: ["**Smooth sheet with holes** over the bowel, tucked far to the sides. Nothing sticks to the gut.", "**Foam** fills the gap.", "**Clear film** seals it to dry skin.", "**Suction:** drains fluid and pulls the edges together."], no: "Do not let foam touch bowel: it can cause a fistula." }
  };
  function halo(s) { return s.replace('style="', 'stroke-width="3.500" style="paint-order:stroke;stroke:' + Q.b + ';'); }
  function shape(d, f, s, w, x) { return '<path d="' + d + '" style="fill:' + f + ";stroke:" + (s || "none") + '" stroke-width="' + (w || 1.2) + '" stroke-linejoin="round" ' + (x || "") + "/>"; }
  function tube(d, out, inn, w, x) { return '<path d="' + d + '" fill="none" style="stroke:' + out + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (x || "") + '/><path d="' + d + '" fill="none" style="stroke:' + inn + '" stroke-width="' + (w - 2.6) + '" stroke-linecap="round" stroke-linejoin="round" ' + (x || "") + "/>"; }
  /* Trunk from the front, 150 wide. t = tense. o.fluid adds free fluid. The child's right is on the left. */
  function trunk(t, o) {
    o = o || {}; var s = "", h = t ? Q.h : Q.m, dy = t ? 86 : 104, side = t ? "L20 92Q5 122 4 154Q5 184 20 210H130Q145 184 146 154Q145 122 130 92" : "L21 98Q24 126 20 152Q17 182 21 210H129Q133 182 130 152Q126 126 129 98";
    s += shape("M61 4V17Q60 26 47 30L27 37Q15 42 16 60" + side + "L134 60Q135 42 123 37L103 30Q90 26 89 17V4", Q.s, Q.m, 1.3);
    /* cavity under the diaphragm */
    var cav = "M" + (t ? 17 : 26) + " " + (dy + 14) + "Q34 " + (dy - 10) + " 56 " + (dy - 7) + "Q68 " + (dy - 5) + " 75 " + (dy + 3) + "Q83 " + (dy - 5) + " 96 " + (dy - 6) + "Q117 " + (dy - 8) + " " + (t ? 133 : 124) + " " + (dy + 14) + (t ? "Q142 146 134 178Q122 204 75 205Q28 204 16 178Q8 146 17 " : "Q127 146 122 176Q112 202 75 203Q38 202 28 176Q23 146 26 ") + (dy + 14) + "Z";
    s += shape(cav, Q.b);
    if (o.fluid) s += shape("M10 158Q9 170 16 178Q28 204 75 205Q122 204 134 178Q141 170 140 158Z", Q.d, "none", 1, 'opacity=".3"');
    /* lungs, heart */
    s += shape("M65 40Q61 32 52 36Q31 45 27 " + (dy - 6) + "Q43 " + (dy - 19) + " 62 " + (dy - 12) + "Q66 62 65 40Z", Q.b, h, t ? 1.8 : 1.2) + shape("M85 40Q89 32 98 36Q119 45 123 " + (dy - 6) + "Q112 " + (dy - 15) + " 100 " + (dy - 13) + "Q97 " + (dy - 32) + " 86 " + (dy - 36) + "Z", Q.b, h, t ? 1.8 : 1.2);
    /* great vessels run behind the bowel: vein on the child's right */
    var hy = dy - 25; s += (t ? shape("M64.5 196Q65 180 67.6 170V120Q66 104 64.5 " + (dy - 6) + "V" + (hy + 12) + "H73.5V" + (dy - 6) + "Q72 104 70.4 120V170Q73 180 73.5 196Z", Q.v) : pth("M69 196V" + (hy + 12), Q.v, 8.5)) + pth("M82 196V" + (hy + 12), Q.a, 5) + shape("M70 " + (hy + 2) + "Q66 " + (hy - 12) + " 78 " + (hy - 15) + "Q97 " + (hy - 11) + " 100 " + (hy + 6) + "Q98 " + (hy + 17) + " 86 " + (hy + 15) + "Q72 " + (hy + 14) + " 70 " + (hy + 2) + "Z", Q.b, Q.a, 1.8);
    s += '<path d="M70 ' + (hy + 2) + "Q66 " + (hy - 12) + " 78 " + (hy - 15) + "Q97 " + (hy - 11) + " 100 " + (hy + 6) + "Q98 " + (hy + 17) + " 86 " + (hy + 15) + "Q72 " + (hy + 14) + " 70 " + (hy + 2) + 'Z" style="fill:' + Q.a + '" opacity=".22"/>';
    /* liver, stomach */
    s += shape("M" + (t ? 21 : 29) + " " + (dy + 15) + "Q36 " + (dy - 5) + " 58 " + (dy - 2) + "Q74 " + (dy + 1) + " 88 " + (dy + 8) + "Q66 " + (dy + 14) + " 52 " + (dy + 24) + "Q36 " + (dy + 32) + " " + (t ? 20 : 28) + " " + (dy + 30) + "Z", Q.s, h, 1.2);
    /* kidneys */
    var ky = t ? 134 : 140; [[50, -1], [101, 1]].forEach(function (k) { s += '<g transform="translate(' + k[0] + " " + ky + ") scale(" + (k[1] * (t ? 0.86 : 1)) + " " + (t ? 0.86 : 1) + ')">' + shape("M-3 -13Q9 -16 10 -2Q10 14 -1 14Q-8 13 -6 4Q-2 0 -6 -4Q-8 -11 -3 -13Z", t ? Q.ht : Q.b, t ? Q.h : Q.k, 1.5) + "</g>"; });
    /* bowel: colon as a frame, small bowel below */
    var c1 = t ? Q.h : Q.m, c2 = t ? Q.ht : Q.s, w = t ? 15 : 9;
    s += tube(t ? "M23 186Q17 152 25 128M125 186Q134 152 126 120" : "M35 182Q31 158 35 142M115 182Q119 158 115 132", c1, c2, w) + tube(t ? "M44 164Q52 156 62 163T82 163T102 162Q112 162 110 172Q106 181 94 180T72 180T50 181Q42 184 46 191Q54 197 66 194T96 194" : "M48 172Q55 166 62 171T78 171T94 170Q102 171 100 178Q96 184 88 183T70 183T54 185Q50 190 56 193Q64 195 72 193T92 193", c1, c2, t ? 12 : 8);
    s += '<path d="' + cav + '" fill="none" style="stroke:' + (t ? Q.h : Q.k) + '" stroke-width="' + (t ? 2.4 : 1.4) + '" stroke-linejoin="round"/>';
    return s;
  }
  function at(x, y, s, k) { return '<g transform="translate(' + x + " " + y + ")" + (k ? " scale(" + k + ")" : "") + '">' + s + "</g>"; }
  var P = {};
  P.acbody = function () {
    var o = tx(80, 14, "Normal, 7 mmHg", Q.g, "middle", 12.5, 1) + tx(256, 14, "Tense, 22 mmHg", Q.h, "middle", 12.5, 1) + at(5, 20, trunk(0)) + at(181, 20, trunk(1));
    o += [[34, 84, 1], [116, 84, 1]].map(function (p) { return pth("M" + (181 + p[0]) + " 128V114", Q.h, 2.6) + arr(181 + p[0], 111, -90, Q.h); }).join("");
    o += pth("M224 170H236M264 170H258", Q.h, 2.2) + arr(243, 170, 0, Q.h) + arr(257, 170, 180, Q.h);
    o += badge(221, 74, 1) + badge(268, 104, 2) + badge(302, 154, 3) + badge(306, 200, 4) + badge(288, 30, 5) + pth("M264 44V32", Q.h, 2.2) + arr(264, 29, -90, Q.h);
    o += tx(40, 86, "lung", Q.m, "middle", 10) + halo(tx(30, 140, "liver", Q.m, "start", 10));
    return svg(236, o, "Two trunks: normal at 7 mmHg, and tense at 22 mmHg with small lungs, narrow vena cava, pale kidneys and swollen bowel") + kv([["Plateau", 32, 20, 5, " cmH₂O"], ["CVP", 17, 8, 5, " mmHg"], ["Urine", "0.3<small> mL/kg/h</small>", "1.5"]]);
  };
  /* scale 0-30 mmHg for child and adult; v marks a reading on the child's bar */
  function scale(v) {
    var X = function (p) { return 14 + Math.min(p, 30) * 10.4; }, o = "", rows = [["Child", 46, [[4, 10, "4–10", 0], [10, 13, "I", 0.25], [13, 16, "II", 0.45], [16, 20, "III", 0.68], [20, 30, "IV", 0.95]], 10, "syndrome: above 10, failing organ"], ["Adult", 128, [[5, 7, "", 0], [12, 16, "I", 0.25], [16, 21, "II", 0.45], [21, 25.5, "III", 0.68], [25.5, 30, "IV", 0.95]], 20, "syndrome: above 20, failing organ"]];
    if (v != null) rows = rows.slice(0, 1);
    rows.forEach(function (r) {
      var y = r[1]; if (v == null) o += tx(14, y - 26, r[0], Q.k, "start", 12.5, 1);
      o += box(X(0), y, X(30) - X(0), 24, 5, Q.s, "none");
      r[2].forEach(function (g) { o += '<rect x="' + X(g[0]).toFixed(1) + '" y="' + y + '" width="' + (X(g[1]) - X(g[0]) - 1.5).toFixed(1) + '" height="24" rx="3" style="fill:' + (g[3] ? Q.h : Q.g) + '" opacity="' + (g[3] || 0.28) + '"/>' + (g[2] ? '<text x="' + ((X(g[0]) + X(g[1])) / 2 - 0.7).toFixed(1) + '" y="' + (y + 16.500) + '" font-size="' + (g[3] ? 12.5 : 11) + '" font-weight="650" text-anchor="middle" style="fill:' + Q.k + '">' + g[2] + "</text>" : ""); });
      if (v == null) { o += pth("M" + X(r[3]) + " " + (y - 16) + "V" + (y + 28), Q.k, 1.8) + (r[3] === 10 ? tx(X(10) + 6, y - 8, r[4], Q.k, "start", 10.5) : tx(X(20) - 6, y - 8, r[4], Q.k, "end", 10.5)); }
      [0, 5, 10, 15, 20, 25, 30].forEach(function (t) { o += tx(X(t), y + 39, t, Q.m, "middle", 10.5); });
    });
    if (v != null) { var x = X(Math.max(0, v)); o += '<path d="M' + x.toFixed(1) + " 42L" + (x - 7).toFixed(1) + " 30H" + (x + 7).toFixed(1) + 'Z" style="fill:' + Q.k + '"/>' + tx(Math.max(30, Math.min(300, x)), 24, (v > 30 ? "above 30" : Math.round(v)), Q.k, "middle", 15, 1); }
    return svg(v == null ? 176 : 92, o, v == null ? "Pressure scale from 0 to 30 mmHg: child grades I from 10, II from 13, III from 16, IV from 20; adult grades I from 12, II from 16, III from 21, IV above 25" : "Child's scale with this reading marked at " + Math.round(v) + " mmHg");
  }
  P.acgrade = function () { return cap("Bladder pressure, mmHg") + scale(); };
  P.acapp = function () {
    var Y = function (v) { return 178 - v * 2; }, o = "", D = [["Now", 65, 20], ["Pressure off", 65, 12], ["MAP up", 73, 20]];
    D.forEach(function (d, i) {
      var x = 36 + i * 104, w = 58, a = d[1] - d[2];
      o += '<rect x="' + x + '" y="' + Y(d[2]) + '" width="' + w + '" height="' + d[2] * 2 + '" rx="4" style="fill:' + Q.h + '" opacity=".85"/><rect x="' + x + '" y="' + Y(d[1]) + '" width="' + w + '" height="' + (a * 2 - 2) + '" rx="4" style="fill:' + Q.g + '" opacity="' + (i ? 0.4 : 0.22) + '"/>';
      o += '<text x="' + (x + w / 2) + '" y="' + (Y(d[2] / 2) + 4.5) + '" font-size="12.500" font-weight="650" text-anchor="middle" style="fill:' + Q.b + '">' + d[2] + "</text>" + tx(x + w / 2, Y(d[2] + a / 2) + 3, a, Q.k, "middle", 21, 1) + tx(x + w / 2, Y(d[2] + a / 2) + 17, "APP", Q.m, "middle", 10.5) + tx(x + w / 2, Y(d[1]) - 7, "MAP " + d[1], Q.k, "middle", 11.5, 1) + badge(x + 6, 197, i + 1) + tx(x + 18, 201, d[0], Q.k, "start", 11);
    });
    o += pth("M22 " + Y(0) + "H326", Q.m, 1);
    return cap("What is left to push blood, mmHg") + svg(212, o, "MAP 65 minus 20 leaves 45. Lowering the pressure to 12, or raising MAP to 73, leaves 53") + '<div class="cwl2"><span><i style="background:var(--cw-ok);opacity:.45"></i>Perfusion pressure</span><span><i style="background:var(--cw-hot)"></i>Bladder pressure</span></div>';
  };
  P.acci = function () {
    var D = [["Before", 3.65, 3.12, 4.03], ["I", 3.38, 3.04, 3.73], ["II", 3.16, 2.7, 3.53], ["III", 2.89, 2.38, 3.22], ["IV", 2.42, 1.91, 2.79]], X = function (i) { return 66 + i * 60; }, Y = function (v) { return 150 - (v - 1.5) * 46; }, o = "";
    [2, 3, 4].forEach(function (v) { o += pth("M38 " + Y(v) + "H324", Q.l, 0.9) + tx(32, Y(v) + 3.5, v, Q.m, "end", 10.5); });
    D.forEach(function (d, i) { var c = i ? Q.h : Q.g; o += pth("M" + X(i) + " " + Y(d[2]) + "V" + Y(d[3]) + "M" + (X(i) - 5) + " " + Y(d[2]) + "h10M" + (X(i) - 5) + " " + Y(d[3]) + "h10", Q.m, 1.4); });
    o += pth(D.map(function (d, i) { return (i ? "L" : "M") + X(i) + " " + Y(d[1]).toFixed(1); }).join(""), Q.h, 2.6);
    D.forEach(function (d, i) { o += dot(X(i), Y(d[1]), 5, i ? Q.h : Q.g, Q.b, 1.8) + halo(tx(X(i) + 9, Y(d[1]) - 6, (Math.round(d[1] * 10 + 1e-6) / 10).toFixed(1), i ? Q.h : Q.g, "start", 12.5, 1)) + tx(X(i), 168, d[0], Q.k, "middle", 11.5, 1); });
    return cap("Cardiac index, L/min/m²") + svg(188, o + tx(216, 183, "grade of pressure", Q.m, "middle", 10.5), "Cardiac index falls from 3.65 before to 3.38, 3.16, 2.89 and 2.42 at grades I to IV");
  };
  P.acloop = function () {
    var N = [[170, 28, "Belly pressure up", 1], [270, 92, "Veins squeezed", 0, "less blood to the heart"], [252, 172, "Gut starved of blood", 0, "lactate rises"], [74, 172, "Leaky, swollen gut", 0, "fluid in the peritoneum"]], o = "";
    o += pth("M232 34Q262 42 268 68", Q.h, 2.6) + arr(268.5, 71, 80, Q.h) + pth("M272 116Q272 134 264 147", Q.h, 2.6) + arr(262.5, 150, 118, Q.h) + pth("M184 178H146", Q.h, 2.6) + arr(143, 178, 180, Q.h) + pth("M58 148Q46 74 100 38", Q.h, 2.6) + arr(103, 36, -35, Q.h);
    N.forEach(function (n) { var w = n[3] ? 122 : 128; o += box(n[0] - w / 2, n[1] - 16, w, n[4] ? 38 : 30, 9, n[3] ? Q.ht : Q.b, n[3] ? Q.h : Q.m, n[3] ? 2 : 1.3) + tx(n[0], n[1] + (n[4] ? 0 : 3.5), n[2], n[3] ? Q.h : Q.k, "middle", 11.5, 1) + (n[4] ? tx(n[0], n[1] + 14, n[4], Q.m, "middle", 10.5) : ""); });
    o += box(84, 82, 104, 38, 9, Q.b, Q.d, 1.6) + tx(136, 98, "Another bolus", Q.d, "middle", 11.5, 1) + tx(136, 112, "BP up for minutes", Q.m, "middle", 10.2) + pth("M116 120Q104 134 97 146", Q.d, 2.4, 'stroke-dasharray="5 4"') + arr(95.500, 150, 115, Q.d) + pth("M206 92H196", Q.d, 2.4, 'stroke-dasharray="5 4"') + arr(193, 92, 180, Q.d);
    return svg(204, o, "A loop: pressure squeezes the veins, the gut gets less blood, it leaks and swells, and the pressure rises again. A fluid bolus feeds the swelling");
  };
  /* child lying on the back, seen from the side; head at x 0, feet at 214; back on y 40 */
  var LIE = "M4 28Q3 14 12 10.5Q16 9 18.5 9.5Q20.5 6 22.5 6.5Q24 8 24 10Q30 10.500 32 15.500Q36 20 44 19Q58 11 80 13Q96 4 118 5Q136 8 142 18Q154 21 166 17Q188 17 199 23L203 10Q210 7 211 13L212 41H46Q40 37 34 39Q6 42 4 28Z";
  P.acset = function () {
    var o = "", L = 138;
    o += box(8, 152, 236, 11, 4, Q.s, Q.m, 1.2) + pth("M26 163V184M226 163V184", Q.m, 2.4) + box(12, 145, 40, 9, 4.5, Q.b, Q.m, 1.2) + at(14, 110, shape(LIE, Q.s, Q.m, 1.4) + pth("M52 22Q56 34 70 34H112Q120 34 124 30", Q.m, 1.3), 1.03);
    o += pth("M66 " + L + "H296", Q.k, 1, 'stroke-dasharray="4 4"') + tx(178, 178, "mid-axillary line", Q.k, "middle", 10.5) + pth("M196 167L204 " + (L + 3), Q.k, 0.9);
    o += '<ellipse cx="150" cy="136" rx="13" ry="9" style="fill:' + Q.b + ";stroke:" + Q.d + '" stroke-width="1.800"/><ellipse cx="150" cy="137.500" rx="10.500" ry="6" style="fill:' + Q.d + '" opacity=".35"/>';
    var cat = "M157 136Q174 134 180 116Q184 100 198 100H236"; o += tube(cat, Q.k, Q.b, 4.6);
    /* three-way tap */
    o += dot(242, 100, 7, Q.b, Q.k, 1.8) + pth("M242 100V95M242 100H237M242 100H247", Q.k, 1.8);
    /* syringe on top */
    o += pth("M242 93V84", Q.k, 2) + box(235, 46, 14, 38, 2.5, Q.b, Q.k, 1.5) + '<rect x="237" y="62" width="10" height="20" style="fill:' + Q.d + '" opacity=".45"/>' + pth("M242 60V34M235 34H249M237 60H247", Q.k, 1.8);
    /* drain with clamp and bag */
    o += pth("M242 107V190", Q.l, 3.4) + pth("M233 124H251", Q.k, 4) + box(224, 190, 36, 34, 5, Q.b, Q.k, 1.4) + '<rect x="226" y="206" width="32" height="16" rx="3" style="fill:' + Q.e + '" opacity=".35"/>';
    /* transducer and monitor */
    o += pth("M249 100H282Q296 100 296 112V130", Q.d, 2) + box(286, 130, 20, 16, 4, Q.b, Q.k, 1.8) + dot(296, L, 3, Q.d, "none") + pth("M306 138H320V84", Q.m, 1.2) + box(272, 34, 62, 48, 6, Q.k, Q.k) + '<text x="303" y="50" font-size="10" text-anchor="middle" style="fill:' + Q.b + '">IAP mmHg</text><text x="303" y="73" font-size="22" font-weight="650" text-anchor="middle" style="fill:' + Q.b + '">14</text>';
    o += badge(28, 92, 1) + tx(42, 96, "flat, calm", Q.k, "start", 11) + badge(218, 124, 2) + badge(222, 56, 2) + badge(316, 158, 3) + badge(262, 40, 4) + halo(tx(150, 108, "bladder", Q.d, "middle", 10.5, 1)) + tx(228, 40, "saline", Q.k, "end", 11) + tx(296, 160, "zero", Q.k, "middle", 10.5) + tx(218, 214, "drain bag", Q.m, "end", 10.5);
    return svg(230, o, "Child flat on the back. The bladder catheter joins a three-way tap with a saline syringe, a clamped drain and a transducer level with the mid-axillary line");
  };
  P.acread = function () {
    var X = function (t) { return 40 + t * 3.52; }, Y = function (v) { return 156 - (v - 5) * 5.6; }, d = "", o = "", t, i;
    [5, 10, 15, 20, 25].forEach(function (v) { o += pth("M40 " + Y(v) + "H322", Q.l, 0.8) + tx(34, Y(v) + 3.5, v, Q.m, "end", 10.5); });
    o += '<rect x="' + X(8) + '" y="' + Y(26) + '" width="' + (X(48) - X(8)) + '" height="' + (Y(5) - Y(26)) + '" style="fill:' + Q.h + '" opacity=".1"/>' + tx(X(28), Y(26) + 14, "wait 30–60 s", Q.h, "middle", 11.5, 1);
    for (i = 0; i <= 1600; i++) { t = i / 20; var ph = (t % 3) / 3, br = ph < 0.36 ? Math.sin(ph / 0.36 * Math.PI / 2) : Math.exp(-(ph - 0.36) * 9), spasm = t < 8 ? 0 : 9.5 * Math.exp(-(t - 8) / 13) * (1 + 0.13 * Math.sin(t * 0.9)), fill = t < 8 ? -7.5 + 7.5 * Math.pow(t / 8, 2) : 0; d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(14 + fill + spasm * Math.min(1, (t - 7) / 2) + br * (t < 6 ? 1.2 : 3.1) + 0.16 * Math.sin(t * 13.2)).toFixed(1); }
    o += pth(d, Q.d, 1.7) + pth("M" + X(48) + " " + Y(14) + "H322", Q.g, 2, 'stroke-dasharray="5 4"') + [59.8, 65.8, 71.8].map(function (t) { return dot(X(t), Y(14), 3.8, Q.g, Q.b, 1.4); }).join("");
    o += badge(X(28), Y(9), 1) + badge(X(65.8), Y(10.6), 2) + tx(42, Y(26) - 9, "saline in", Q.d, "start", 10.5) + arr(X(7), Y(26) - 2, 90, Q.d);
    [0, 20, 40, 60, 80].forEach(function (t) { o += tx(X(t), 172, t, Q.m, "middle", 10.5); });
    return cap("Bladder pressure, mmHg") + svg(190, o + tx(181, 186, "seconds", Q.m, "middle", 10.5), "After the saline the pressure is falsely high for 30 to 60 seconds, then steady. It is read at the end of expiration, 14 mmHg");
  };
  P.acbed = function () {
    var o = "", D = [["Flat", 60, "8.4", "9.8"], ["Whole bed tilted", 172, "–", "10.4"], ["Head up, hips bent", 284, "10.6", "14.9"]];
    /* the same small child on three beds: head to the left */
    function kid() { return dot(-34, -8, 6, Q.s, Q.m, 1.4) + shape("M-27 -2Q-26 -11 -16 -12Q0 -15 8 -11Q20 -10 34 -8Q42 -8 42 -3Q42 0 38 0H-27Z", Q.s, Q.m, 1.4); }
    function bed() { return box(-46, 1, 92, 6, 3, Q.b, Q.k, 1.5); }
    o += '<g transform="translate(60 56)">' + kid() + bed() + pth("M-34 8V28M34 8V28", Q.k, 1.6) + "</g>";
    o += '<g transform="translate(172 54) rotate(14)">' + kid() + bed() + "</g>" + pth("M172 62V84M156 84H188", Q.k, 1.6);
    o += '<g transform="translate(284 56)">' + shape("M4 0Q4 -10 12 -11Q24 -10 34 -8Q42 -8 42 -3Q42 0 38 0Z", Q.s, Q.m, 1.4) + box(2, 1, 44, 6, 3, Q.b, Q.k, 1.5) + '<g transform="rotate(32 2 2)">' + dot(-34, -8, 6, Q.s, Q.m, 1.4) + shape("M-27 -2Q-26 -11 -16 -12Q-4 -14 6 -10L6 0H-27Z", Q.s, Q.m, 1.4) + box(-46, 1, 48, 6, 3, Q.b, Q.k, 1.5) + "</g>" + pth("M10 8V28M36 8V28", Q.k, 1.6) + dot(8, -10, 8, Q.h, "none").replace("/>", ' opacity=".4"/>') + "</g>";
    D.forEach(function (d, i) { o += tx(d[1], 106, d[0], Q.k, "middle", 11, 1); });
    o += pth("M8 118H332M8 150H332", Q.l, 1) + tx(8, 131, "Children", Q.m, "start", 10.5) + tx(8, 163, "Adults", Q.m, "start", 10.5);
    D.forEach(function (d, i) { var hot = i === 2; o += tx(d[1] + (i ? 0 : 20), 141, d[2], hot ? Q.h : Q.k, "middle", 17, 1) + tx(d[1] + (i ? 0 : 20), 174, d[3], hot ? Q.h : Q.k, "middle", 17, 1); });
    return cap("Bladder pressure by position, mmHg") + svg(182, o, "Flat 8.4 in children and 9.8 in adults; whole bed tilted 10.4 in adults; head up with bent hips 10.6 in children and 14.9 in adults");
  };
  P.acways = function () {
    var T = 1.12, o = at(86, 2, trunk(1, { fluid: 1 }), T), x = function (v) { return 86 + v * T; }, y = function (v) { return 2 + v * T; };
    /* stomach and tube */
    o += shape("M" + x(94) + " " + y(94) + "Q" + x(116) + " " + y(90) + " " + x(114) + " " + y(108) + "Q" + x(106) + " " + y(120) + " " + x(88) + " " + y(112) + "Q" + x(98) + " " + y(106) + " " + x(94) + " " + y(94) + "Z", Q.b, Q.h, 1.5) + tube("M" + x(77) + " 0V" + y(74) + "Q" + x(78) + " " + y(94) + " " + x(104) + " " + y(104), Q.g, Q.b, 4.4);
    o += tube("M" + x(75) + " " + y(214) + "V" + y(197), Q.g, Q.b, 5.4) + pth("M" + x(75) + " " + y(214) + "V252H" + x(118), Q.g, 2.6) + arr(x(120), 252, 0, Q.g);
    /* pigtail drain from the flank */
    o += tube("M34 " + y(166) + "H" + x(20) + "Q" + x(34) + " " + y(168) + " " + x(36) + " " + y(178) + "Q" + x(34) + " " + y(188) + " " + x(27) + " " + y(184), Q.d, Q.b, 4.6) + box(10, y(166) - 6, 26, 34, 4, Q.b, Q.k, 1.4) + '<rect x="12" y="' + (y(166) + 8) + '" width="22" height="18" rx="2.500" style="fill:' + Q.d + '" opacity=".4"/>';
    /* wall gives way */
    o += [[x(-1), 180], [x(151), 0]].map(function (p) { return p[1] ? pth("M" + p[0] + " " + y(136) + "h-14", Q.g, 2.6) + arr(p[0] - 17, y(136), 180, Q.g) : pth("M" + p[0] + " " + y(136) + "h14", Q.g, 2.6) + arr(p[0] + 17, y(136), 0, Q.g); }).join("");
    /* less fluid in: a closed drip */
    o += pth("M302 22V14", Q.k, 1.4) + box(286, 22, 32, 38, 5, Q.b, Q.k, 1.4) + '<rect x="288" y="42" width="28" height="16" rx="3" style="fill:' + Q.d + '" opacity=".4"/>' + pth("M302 60V96", Q.l, 3) + pth("M293 78H311", Q.k, 4);
    o += badge(x(77) + 16, 12, 1) + badge(x(75) - 16, 246, 1) + badge(x(151) + 32, y(136), 2) + badge(23, y(166) - 18, 3) + badge(276, 34, 4) + tx(x(77) + 30, 16, "stomach tube", Q.k, "start", 10.5) + tx(x(127), 256, "rectal tube", Q.k, "start", 10.5) + tx(10, y(166) + 44, "drain", Q.k, "start", 10.5) + tx(302, 110, "clamped", Q.k, "middle", 10.5);
    return svg(262, o, "Tense belly with a stomach tube, a rectal tube, a drain in the free fluid, a looser wall and a clamped drip");
  };
  P.acopen = function () {
    var o = "", i;
    /* wall: skin and fat, muscle in its sheath, on both sides of the gap */
    [["M0 62H112Q118 62 118 70V112H0Z", "M0 88H118V110H0Z"], ["M340 62H228Q222 62 222 70V112H340Z", "M340 88H222V110H340Z"]].forEach(function (w) { o += shape(w[0], Q.s, Q.m, 1.2) + shape(w[1], Q.a, "none", 1, 'opacity=".28"'); });
    o += pth("M0 88H118M222 88H340M0 110H118M222 110H340", Q.k, 1.6);
    /* bowel */
    o += '<rect x="0" y="124" width="340" height="66" style="fill:' + Q.b + '"/>';
    [[22, 156, 24], [66, 150, 22], [110, 158, 24], [154, 148, 23], [198, 157, 24], [242, 150, 22], [286, 157, 24], [326, 151, 20]].forEach(function (c) { o += dot(c[0], c[1], c[2], Q.ht, Q.h, 1.5) + dot(c[0], c[1], c[2] - 5.5, Q.b, Q.h, 0.8); });
    /* sheet with holes */
    o += pth("M10 119H330", Q.d, 4) + (function () { var h = ""; for (i = 0; i < 20; i++) h += dot(22 + i * 15.6, 119, 1.3, Q.b, "none"); return h; })();
    /* foam in the gap */
    o += box(121, 68, 98, 46, 4, Q.m, Q.k, 1.4).replace('stroke-width', 'fill-opacity=".35" stroke-width'); for (i = 0; i < 46; i++) o += dot(127 + (i * 37) % 87, 74 + (i * 23) % 35, 1.2 + (i % 3) * 0.5, Q.b, "none");
    /* film and suction */
    o += pth("M44 58Q100 58 122 62H218Q240 58 296 58", Q.g, 2.4) + shape("M150 61Q152 50 170 50Q188 50 190 61Z", Q.b, Q.k, 1.5) + tube("M170 50V32Q170 20 184 20H286", Q.k, Q.b, 6) + arr(300, 20, 0, Q.e) + pth("M288 20H297", Q.e, 2.6);
    o += badge(56, 134, 1) + badge(170, 92, 2) + badge(78, 46, 3) + badge(214, 34, 4) + tx(302, 38, "suction", Q.k, "middle", 11) + tx(8, 78, "skin and fat", Q.k, "start", 10.5) + tx(8, 103, "muscle", Q.k, "start", 10.5) + halo(tx(332, 78, "fascia left open", Q.k, "end", 10.5)) + tx(154, 152, "bowel", Q.k, "middle", 10.5, 1);
    return svg(192, o, "Cross section of an open abdomen: smooth sheet over the bowel, foam in the gap, clear film on the skin and suction");
  };
  function draw(k) { return '<div class="cwa">' + P[k]() + "</div>"; }
  var ids = ["abdominal-compartment"], SETS = [
    { id: "ac-what", title: "What the pressure does", k: ["acbody", "acgrade", "acapp", "acci", "acloop"], ids: ids, note: "Orange marks what is wrong." },
    { id: "ac-measure", title: "Measure it through the bladder", k: ["acset", "acread", "acbed"], ids: ids },
    { id: "ac-treat", title: "Take the pressure off", k: ["acways", "acopen"], ids: ids }
  ];
  return { C: C, SETS: SETS, draw: draw, mark: function (v) { return '<div class="cwa">' + cap("On the child’s scale, mmHg") + scale(v) + "</div>"; }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note }; }) };
})();
