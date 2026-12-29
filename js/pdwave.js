"use strict";
/* Acute peritoneal dialysis: the set-up, one exchange, and what goes wrong, in the shared card style. Curves come from PDK in data/n-pd.js. */
var PDWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, box = Z.box, dot = Z.dot, arr = Z.arr, badge = Z.badge, svg = Z.svg, kv = Z.kv, cap = Z.cap;
  var C = {
    pdn: { chip: "Set-up", h: "Closed Y-system", m: [1, 2, 3, 4], n: ["**Fresh dialysate,** warmed, positioned above the patient.", "**Y with two clamps.** Only one is open at a time. The system remains closed.", "**Catheter:** the tip lies deep in the pelvis, the lowest point.", "**Drain bag** below the patient, by gravity. Measure every cycle."], x: "In small children burettes replace the bags for accurate volume measurement." },
    pdcyc: { chip: "The cycle", h: "Fill, dwell, drain", m: [1, 2, 3], n: ["**Fill,** 5–10 min.", "**Dwell,** 30–60 min. Intraperitoneal volume increases by osmotic ultrafiltration.", "**Drain,** 10–20 min. Volume should return to baseline."], x: "Example: 10 kg, fill 200 mL, drain 210 mL. Net removal is drain minus fill: 10 mL a cycle, 1 mL/kg/h." },
    pdgl: { chip: "Glucose", h: "Duration of ultrafiltration", m: [1, 2, 3], n: ["**4.25%:** greatest and longest ultrafiltration. Hyperglycemia, hypernatremia.", "**2.5%:** usual initial concentration.", "**1.5%:** minimal ultrafiltration, early reabsorption."], x: "Beyond the peak of each curve net reabsorption occurs, so prolonged dwell reduces ultrafiltration." },
    pdsite: { chip: "Insertion site", h: "Sites for bedside insertion", m: [1, 2, 3], n: ["**Midline, below the umbilicus.** Few vessels.", "**Lateral:** halfway from the umbilicus to the anterior superior iliac spine. The left is usual.", "**Danger:** the inferior epigastric artery, at the lateral edge of the rectus muscle."], x: "Empty the bladder and stomach first. Ultrasound for bowel and free fluid. Direct the tip toward the pelvis." },
    pdin: { chip: "Inflow failure", h: "Slow or absent inflow", at: "in", m: [1, 2], n: ["**Outside:** clamp, kink, bag too low, airlock.", "**Inside:** clot or fibrin in the lumen, tip against the wall."], d: "Trace from the bag to the skin. Raise the bag. Flush gently with heparinized saline. Then a radiograph.", no: "Do not force the flush, and do not aspirate forcefully: omentum is drawn into the side holes." },
    pdout: { chip: "Outflow failure", h: "Inadequate drainage after fill", at: "out", m: [1, 2, 3], n: ["**Bladder distension.**", "**Constipation:** a common cause.", "**Catheter tip:** migration, or omental or fibrin obstruction."], d: "Empty the bladder, treat constipation, reposition the patient, lower the bag. Radiograph for the tip. Heparin in the bag; alteplase for a clot.", no: "**Do not refill.** Repeated fills cause intra-abdominal hypertension." },
    pdleak: { chip: "Leak", h: "Wet dressing, or abdominal wall edema", at: "leak", m: [1, 2], n: ["**At the exit:** clear fluid on the dressing. Fluid glucose is high.", "**Subcutaneous:** swelling of the flank, scrotum or labia, and reduced drain volume."], d: "Smaller fill, or rest PD for some hours. Supine during dwell. Larger catheter or new site if persistent.", no: "Do not increase the fill volume to compensate. A leak increases the risk of peritonitis." },
    pdchest: { chip: "Hydrothorax", h: "New effusion, usually on the right", m: [1, 2], n: ["**Radiograph:** right effusion in an infant on PD.", "**Ultrasound:** anechoic fluid around the collapsed lower lobe (red arrow)."], d: "Respiratory distress after a fill with reduced drain volume: suspect pleuroperitoneal communication. Stop filling and **drain immediately**. Radiograph or ultrasound. Pleural fluid glucose above blood glucose confirms the diagnosis. Change to CKRT.", no: "Do not treat it as pulmonary edema with higher glucose concentrations: this increases the hydrothorax." },
    pdtight: { chip: "Raised intra-abdominal pressure", h: "Restricted ventilation after fill", at: "tight", m: [1, 2], n: ["**Diaphragm elevation:** tidal volume falls, ventilator pressures rise.", "**Venous and renal compression:** BP and urine output fall."], d: "Head elevation. Measure bladder pressure. At 11 mmHg (15 cmH₂O) or more drain **5 mL/kg at a time**, then use a smaller fill.", no: "Do not start the next fill before the previous one has drained." },
    pdbag: { chip: "Effluent appearance", h: "Interpretation by appearance", m: [1, 2, 3, 4], n: ["**Clear, yellow:** normal.", "**Cloudy:** peritonitis until excluded.", "**Bloody:** pink on day 1 is common. Red or persistent: check hemoglobin and coagulation, call surgery.", "**Milky:** chylous effluent. Measure triglycerides and review calcium channel blockers."], d: "**Cloudy:** cell count, Gram stain, culture, then antibiotics in the bag without waiting. **White strands:** fibrin, heparin in the bag.", x: "Photographs: adults, milky effluent from an infant. The cloudy bag is from chemical peritonitis; infection looks the same.", no: "Brown, feculent effluent (bowel) or urine output that rises with each fill (bladder): do not flush or refill, stop and call surgery." }
  };
  function halo(s) { return s.replace('style="', 'stroke-width="3.500" style="paint-order:stroke;stroke:' + Q.b + ';'); }
  function fmt(a) { return ("" + Math.round(a)).replace(/\B(?=(\d{3})+$)/g, ","); }
  /* trunk from the front: lungs, diaphragm, peritoneal cavity with a fluid level, bladder, catheter with a pelvic curl; Y line and bags on the right */
  function body(at) {
    var s = "", lev = { out: 116, tight: 104, chest: 142, leak: 146, "in": 180 }[at] || 130, up = at === "tight" ? 12 : 0, dy = 98 - up, hot = Q.h, bl = at === "out";
s += '<path d="M74 5V16Q73 23 58 27L36 32Q16 38 12 60L8 88L23 92L27 74Q31 108 28 130Q20 158 18 186Q17 212 21 231H80Q82 219 86 215Q90 219 92 231H151Q155 212 154 186Q152 158 144 130Q141 108 145 74L149 92L164 88L160 60Q156 38 136 32L114 27Q99 23 98 16V5" style="fill:' + Q.s + ";stroke:" + Q.m + '" stroke-width="1.300" stroke-linejoin="round"/>';
    ["M80 40Q78 32 68 33Q46 38 39 " + (dy - 12) + "Q60 " + (dy - 20) + " 80 " + (dy - 8) + "Z", "M92 40Q94 32 104 33Q126 38 133 " + (dy - 12) + "Q112 " + (dy - 20) + " 92 " + (dy - 8) + "Z"].forEach(function (d, i) { s += '<path d="' + d + '" style="fill:' + Q.b + ";stroke:" + (at === "tight" || (at === "chest" && !i) ? hot : Q.m) + '" stroke-width="' + (at === "tight" || (at === "chest" && !i) ? 1.8 : 1.2) + '"/>'; });
    /* the child's right is on the left of the picture */
    if (at === "chest") s += '<path d="M44 66Q41 76 39 ' + (dy - 12) + "Q60 " + (dy - 20) + " 80 " + (dy - 8) + 'L80 68Q62 60 44 66Z" style="fill:' + Q.d + '" opacity=".55"/>';
    var L = 32, R = 140, cav = "M" + L + " " + (dy + 4) + "Q58 " + (dy - 12) + " 86 " + (dy + 2) + "Q114 " + (dy - 12) + " " + R + " " + (dy + 4) + "Q146 150 139 180Q128 204 86 206Q44 204 33 180Q26 150 " + L + " " + (dy + 4) + "Z";
    s += '<path d="' + cav + '" style="fill:' + Q.b + '"/><path d="M' + (30) + " " + lev + "H" + (142) + "Q144 164 139 180Q128 204 86 206Q44 204 33 180Q28 164 30 " + lev + 'Z" style="fill:' + Q.d + '" opacity=".3"/>' + pth("M31 " + lev + "H141", Q.d, 1.2);
    /* small bowel: one tube folded on itself */
    [[bl ? Q.h : Q.m, 9.5, bl ? 0.9 : 0.55], [bl ? Q.ht : Q.s, 6.8, 1]].forEach(function (t) { s += '<path d="M48 140Q44 128 56 127H92Q102 128 101 136Q100 143 90 143H60Q50 144 51 152Q52 159 62 159H98Q108 160 107 168Q106 175 96 175H62Q52 176 54 184Q56 190 66 190H76" fill="none" style="stroke:' + t[0] + '" stroke-width="' + t[1] + '" stroke-linecap="round" opacity="' + t[2] + '"/>'; });
    s += '<path d="' + cav + '" fill="none" style="stroke:' + (at === "tight" ? hot : Q.k) + '" stroke-width="' + (at === "tight" ? 2.2 : 1.4) + '"/>';
    s += '<ellipse cx="74" cy="' + (bl ? 199 : 210) + '" rx="' + (bl ? 19 : 11) + '" ry="' + (bl ? 15 : 7) + '" style="fill:' + (bl ? Q.ht : Q.b) + ";stroke:" + (bl ? hot : Q.m) + '" stroke-width="' + (bl ? 1.8 : 1.2) + '"/>';
    /* catheter */
    var tip = at === "out" ? "Q112 158 116 136Q118 124 108 122Q100 122 102 130" : "Q124 172 112 186Q102 197 95 190Q91 183 99 181";
    s += '<path d="M178 152H140Q128 152 ' + (at === "out" ? "122 156" : "127 160") + tip + '" fill="none" style="stroke:' + Q.k + '" stroke-width="5" stroke-linecap="round"/>' + '<path d="M178 152H140Q128 152 ' + (at === "out" ? "122 156" : "127 160") + tip + '" fill="none" style="stroke:' + (at === "in" ? Q.l : Q.b) + '" stroke-width="2" stroke-linecap="round"/>';
    if (at === "out") s += dot(108, 128, 11, hot, "none").replace("/>", ' opacity=".35"/>');
    return s;
  }
  function bag(x, y, col, op) { return pth("M" + (x + 20) + " " + (y - 8) + "v8", Q.k, 1.4) + box(x, y, 40, 46, 6, Q.b, Q.k, 1.5) + '<rect x="' + (x + 2) + '" y="' + (y + 12) + '" width="36" height="32" rx="4" style="fill:' + col + '" opacity="' + (op || 0.4) + '"/>'; }
  function clamp(x, y, open) { return open ? pth("M" + (x - 9) + " " + y + "h5M" + (x + 4) + " " + y + "h5", Q.g, 3.4) : pth("M" + (x - 9) + " " + y + "h18", Q.k, 4); }
  function scene(k) {
    var s = C[k], at = s.at, inn = !at || at === "in" || at === "tight", o = body(at), X = 226, L = s.chip + ": " + s.h + ". " + s.n.join(" "), blk = at === "in", col = inn && !blk ? Q.d : Q.l, dn = at === "out" ? Q.l : at ? Q.e : Q.l;
    if (at === "in") inn = true;
    o += pth("M" + X + " 66V152", inn ? (blk ? Q.d : col) : Q.l, 3.4) + pth("M" + X + " 152V178", inn ? Q.l : dn, 3.4) + pth("M" + X + " 152H180", blk ? Q.l : inn ? Q.d : dn === Q.l ? Q.l : Q.e, 3.4) + dot(X, 152, 5, Q.b, Q.k, 1.6);
    o += bag(206, 20, Q.d) + bag(206, 178, Q.e, at === "out" || !at ? 0.18 : 0.35) + clamp(X, 108, inn) + clamp(X, 166, !inn);
    if (inn && !blk) o += arr(X, 88, 90, Q.d) + arr(204, 152, 180, Q.d); if (!inn && at !== "out") o += arr(204, 152, 0, Q.e);
    o += tx(256, 38, "Dialysate", Q.k, "start", 11.5, 1) + tx(256, 52, "37 °C", Q.m, "start", 10.5) + tx(256, 198, "Drain bag", Q.k, "start", 11.5, 1) + tx(256, 212, "below the child", Q.m, "start", 10.5);
    o += tx(244, 112, inn ? "open" : "clamped", inn ? Q.g : Q.m, "start", 10.5, inn ? 1 : 0) + tx(244, 170, inn ? "clamped" : "open", inn ? Q.m : Q.g, "start", 10.5, inn ? 0 : 1);
    if (!at) o += badge(192, 42, 1) + badge(248, 140, 2) + badge(112, 202, 3) + badge(192, 200, 4) + tx(60, 68, "lung", Q.m, "middle", 10) + halo(tx(86, 116, "peritoneal space", Q.k, "middle", 10));
    if (at === "in") o += Z.narrow(X, 80) + badge(X + 24, 80, 1) + badge(112, 202, 2) + dot(112, 186, 6, Q.h, "none");
    if (at === "out") o += badge(104, 207, 1) + badge(38, 134, 2) + badge(128, 122, 3) + Z.narrow(203, 152);
    if (at === "leak") o += [[160, 160], [166, 170], [158, 178]].map(function (p) { return '<path d="M' + p[0] + " " + p[1] + 'q-4 7 0 9q4 -2 0 -9z" style="fill:' + Q.d + '"/>'; }).join("") + '<path d="M144 168Q160 182 150 206Q146 216 140 206Q146 186 144 168Z" style="fill:' + Q.ht + ";stroke:" + Q.h + '" stroke-width="1.500"/>' + badge(168, 134, 1) + badge(166, 208, 2);
    if (at === "chest") o += pth("M58 116V92", Q.h, 3) + arr(58, 88, -90, Q.h) + badge(60, 54, 1);
    if (at === "tight") o += [60, 112].map(function (x) { return pth("M" + x + " 112V98", Q.h, 2.6) + arr(x, 95, -90, Q.h); }).join("") + badge(86, 52, 1) + badge(86, 122, 2);
    var h = '<div class="cwa">' + svg(234, o, L), B = { out: [["In", 200, null, 1, " mL"], ["Out", 90, 210, 50, " mL"], ["Retained", 110, 0, 50, " mL"]], leak: [["In", 200, null, 1, " mL"], ["Out", 160, 210, 40, " mL"]], chest: [["In", 200, null, 1, " mL"], ["Out", 140, 210, 40, " mL"], ["Pleural glucose", "22", "6", 0], ["Blood glucose", "7", null, 0]], tight: [["Bladder pressure", 17, 8, 5, " mmHg"], ["Tidal volume", 42, 60, 10, " mL"]] }[at];
    return h + (B ? kv(B) : "") + "</div>";
  }
  /* volume in the abdomen over the first cycles */
  function cyc(o, nums) {
    var n = 3, T = o.fi + o.dw + o.dr, X = function (t) { return 48 + t / (T * n) * 276; }, out = o.out == null ? o.fill : o.out, d = "M" + X(0) + " ", top, i, j, s = "", rest = 0, pts = [], keep, gain = Math.max(0, out - o.fill), bad = out < o.fill * 0.98;
    for (i = 0; i < n; i++) { var a = i * T; pts.push([a, rest]); pts.push([a + o.fi, rest + o.fill]); for (j = 1; j <= 10; j++) pts.push([a + o.fi + o.dw * j / 10, rest + o.fill + gain * (1 - Math.exp(-j / 4)) / (1 - Math.exp(-2.5))]); rest = Math.max(0, rest + o.fill + gain - Math.min(out, rest + o.fill + gain)); pts.push([a + T, rest]); }
    top = Math.max.apply(0, pts.map(function (p) { return p[1]; })) * 1.12; var Y = function (v) { return 116 - v / top * 92; }, col = bad ? Q.h : Q.d;
    [0, 0.5, 1].forEach(function (f) { var v = o.fill * f; s += pth("M48 " + Y(v).toFixed(1) + "H324", f ? Q.l : Q.m, f ? 0.8 : 1) + tx(42, Y(v) + 3.5, fmt(v), Q.m, "end", 10); });
    for (i = 0; i <= n; i++) s += tx(X(i * T), 132, Math.round(i * T), Q.m, i === n ? "end" : "middle", 10.5);
    var line = pts.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join("");
    s += '<path d="' + line + "L" + X(n * T) + " " + Y(0) + 'Z" style="fill:' + col + '" opacity=".16"/>' + pth(line, col, 2.6) + tx(186, 148, "minutes", Q.m, "middle", 10.5);
    if (nums) s += badge(X(o.fi / 2) + 2, Y(o.fill * 0.5) - 14, 1).replace(/cx="[^"]+"/, 'cx="' + (X(0) + 18).toFixed(1) + '"').replace(/<text x="[^"]+"/, '<text x="' + (X(0) + 18).toFixed(1) + '"') + badge(X(o.fi + o.dw / 2), Y(o.fill * 0.62), 2) + badge(X(T) + 2, Y(o.fill * 0.62), 3).replace(/cx="[^"]+"/, 'cx="' + (X(T) - 1).toFixed(1) + '"').replace(/<text x="[^"]+"/, '<text x="' + (X(T) - 1).toFixed(1) + '"');
    return svg(154, s, "Volume in the abdomen over three cycles of " + Math.round(T) + " minutes: fill " + fmt(o.fill) + " mL, drain " + fmt(out) + " mL" + (bad ? ". Progressive fluid retention" : ""));
  }
  function cycles(o) {
    var out = o.out, net = out == null ? null : out - o.fill, bad = net != null && net < -0.02 * o.fill;
    return '<div class="cwa">' + cap("Fluid in the abdomen, mL, first three cycles") + cyc(o) + '<div class="cwk"><div><span>In</span><b>' + fmt(o.fill) + "<small> mL</small></b><i></i></div>" + (net == null ? "" : "<div" + (bad ? ' class="h"' : "") + "><span>" + (o.now ? "Current drain" : "Target drain") + "</span><b>" + fmt(out) + "<small> mL</small></b><i></i></div><div" + (bad ? ' class="h"' : "") + "><span>" + (bad ? "Retained, each cycle" : "Net, each cycle") + "</span><b>" + fmt(Math.abs(net)) + "<small> mL</small></b><i></i></div>") + "</div></div>";
  }
  function plot(ys, yl, xl) { var X = function (t) { return 48 + t * 1.14; }, s = ys.map(function (q) { return pth("M48 " + q[1].toFixed(1) + "H322", q[2] ? Q.m : Q.l, q[2] ? 1 : 0.8) + tx(42, q[1] + 3.5, q[0], Q.m, "end", 10); }).join(""); [0, 60, 120, 180, 240].forEach(function (t) { s += tx(X(t), 172, t, Q.m, "middle", 10.5); }); return { X: X, s: s + tx(185, 188, xl, Q.m, "middle", 10.5) }; }
  function path(r, X, Y, f) { return r.map(function (p, i) { return (i ? "L" : "M") + X(p.t).toFixed(1) + " " + Y(f(p)).toFixed(1); }).join(""); }
  var V0 = 1000, foot = "Dwell, minutes";
  function gl() {
    var k = { "4.25": PDK.run(V0, "4.25", 240), "2.5": PDK.run(V0, "2.5", 240), "1.5": PDK.run(V0, "1.5", 240) }, top = Math.max.apply(0, k["4.25"].map(function (p) { return p.uf; })), Y = function (v) { return 142 - v / top * 100; }, P = plot([[0, Y(0), 1], ["50", Y(top / 2)], ["100", Y(top)]], "", foot), s = P.s;
    s += '<rect x="' + P.X(30) + '" y="30" width="' + (P.X(60) - P.X(30)) + '" height="' + (158 - 30) + '" style="fill:' + Q.g + '" opacity=".12"/>' + halo(tx(P.X(45), 26, "usual dwell", Q.g, "middle", 10.5, 1));
    [["4.25", Q.h, 1], ["2.5", Q.d, 2], ["1.5", Q.v, 3]].forEach(function (g) { var r = k[g[0]], pk = r.reduce(function (m, p) { return p.uf > m.uf ? p : m; }), e = r[210]; s += pth(path(r, P.X, Y, function (p) { return p.uf; }), g[1], 2.7) + dot(P.X(pk.t), Y(pk.uf), 4.2, g[1], Q.b, 1.6) + badge(P.X(210), Y(e.uf) - (g[2] === 3 ? 20 : 14), g[2]) + halo(tx(P.X(196), Y(e.uf) - (g[2] === 3 ? 16 : 10), g[0] + "%", g[1] === Q.h ? Q.h : g[1], "end", 12, 1)); });
    return '<div class="cwa">' + cap("Ultrafiltrate volume, % of maximum, model") + svg(194, s, "Water gained in the abdomen: 4.25% glucose gives most and peaks latest, 1.5% little and falls back early") + "</div>";
  }
  function site() {
    var s = '<path d="M78 8Q70 60 66 104Q56 150 62 198Q70 222 104 230H236Q270 222 278 198Q284 150 274 104Q270 60 262 8" style="fill:' + Q.s + ";stroke:" + Q.m + '" stroke-width="1.300"/>';
    s += pth("M80 76Q104 40 148 24L170 10L192 24Q236 40 260 76", Q.m, 1.4) + halo(tx(238, 28, "rib margin", Q.m, "middle", 10));
    /* rectus sheath */
    s += '<path d="M134 34Q128 120 146 190H194Q212 120 206 34Q190 20 170 14Q150 20 134 34Z" style="fill:' + Q.a + '" opacity=".09"/>' + pth("M134 34Q128 120 146 190M206 34Q212 120 194 190", Q.m, 1, 'stroke-dasharray="4 3"') + pth("M170 14V190", Q.m, 1);
    [[1, 0], [-1, 340]].forEach(function (q) { s += '<path d="M' + (q[1] + q[0] * 108) + " 214Q" + (q[1] + q[0] * 128) + " 180 " + (q[1] + q[0] * 137) + " 146Q" + (q[1] + q[0] * 144) + " 116 " + (q[1] + q[0] * 146) + ' 84" fill="none" style="stroke:' + Q.a + '" stroke-width="2.600"/>'; });
    s += dot(170, 112, 5.5, Q.b, Q.k, 1.6) + halo(tx(170, 98, "umbilicus", Q.k, "middle", 10.5)) + dot(80, 156, 4.5, Q.k, "none") + dot(260, 156, 4.5, Q.k, "none") + halo(tx(243, 174, "iliac spine", Q.k, "middle", 10.5)) + box(154, 191, 32, 9, 4, Q.b, Q.k, 1.4) + halo(tx(170, 216, "symphysis pubis", Q.k, "middle", 10.5));
    s += pth("M175 114L256 154", Q.g, 1.6, 'stroke-dasharray="5 4"') + dot(170, 140, 8, Q.g, Q.b, 2) + dot(215, 134, 8, Q.g, Q.b, 2) + badge(152, 140, 1) + badge(232, 126, 2) + badge(118, 146, 3) + halo(tx(112, 128, "artery", Q.a, "middle", 10.5, 1));
    return '<div class="cwa">' + svg(236, s, "Abdomen from the front: entry in the midline below the umbilicus, or halfway to the left anterior superior iliac spine, away from the inferior epigastric artery") + "</div>";
  }
  function bags() {
    var s = [["ph-pd-clear", "Clear, yellow: normal", Q.g], ["ph-pd-cloudy", "Cloudy: peritonitis", Q.a], ["ph-pd-blood", "Bloody", Q.a], ["ph-pd-milky", "Milky: chylous", Q.h]].map(function (q, i) { var x = i % 2 ? 174 : 6, y = i < 2 ? 22 : 178; return tx(x + 2, y - 7, q[1], q[2], "start", 11.5, 1) + Z.film(q[0], x, y, 160, 129.7) + badge(x + 146, y + 115, i + 1); }).join("");
    return '<div class="cwa">' + svg(312, s, "Photographs of four drain bags: clear yellow, cloudy, bloody and milky effluent") + "</div>";
  }
  function chest() {
    return '<div class="cwa">' + svg(156, tx(8, 15, "Right hydrothorax", Q.a, "start", 11.5, 1) + tx(176, 15, "Pleural ultrasound", Q.a, "start", 11.5, 1) + Z.film("ph-pd-cxr", 6, 22, 160, 129.7) + Z.film("ph-pd-us", 174, 22, 160, 129.7) + badge(21, 36, 1) + badge(184, 36, 2), "Chest radiograph and pleural ultrasound of an infant on peritoneal dialysis with a right hydrothorax") + "</div>";
  }
  var F = { pdcyc: function () { return '<div class="cwa">' + cap("Fluid in the abdomen, mL") + cyc({ fill: 200, fi: 10, dw: 40, dr: 10, out: 210 }, 1) + kv([["In", 200, null, 1, " mL"], ["Out", 210, null, 1, " mL"], ["Net removal", 10, null, 1, " mL"]]) + "</div>"; }, pdgl: gl, pdsite: site, pdbag: bags, pdchest: chest };
  function draw(k) { return F[k] ? F[k]() : scene(k); }
  var SETS = [
    { id: "pd-how", title: "Principles", k: ["pdn", "pdcyc", "pdgl", "pdsite"], ids: ["peritoneal-dialysis"], note: "Curves are a teaching model at a fill of about 580 mL/m². Ultrafiltration is lower in critical illness." },
    { id: "pd-alarm", title: "Troubleshooting", k: ["pdout", "pdin", "pdleak", "pdchest", "pdtight", "pdbag"], ids: ["peritoneal-dialysis"], note: "Example volumes for a 10 kg child. Orange marks the abnormality.", credit: 'Hydrothorax and milky effluent: Teng CT, et al. Pediatr Rep 2025;17(5):100. <a href="https://doi.org/10.3390/pediatric17050100">doi.org/10.3390/pediatric17050100</a>. Clear and bloody effluent: Yen CC, et al. Cureus 2024;16(7):e64494. <a href="https://doi.org/10.7759/cureus.64494">doi.org/10.7759/cureus.64494</a>. Cloudy effluent: Liu D, et al. Front Nephrol 2026;6:1917133. <a href="https://doi.org/10.3389/fneph.2026.1917133">doi.org/10.3389/fneph.2026.1917133</a>. All <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Cropped, numbers added.' }
  ];
  return { C: C, SETS: SETS, draw: draw, cycles: cycles, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note, credit: s.credit }; }) };
})();
