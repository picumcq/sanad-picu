"use strict";
/* Original figures, drawn for this app in the shared card style: the palette and small parts come from CIRCWAVE.kit, strips from ECGWAVE, pressure traces from ARTWAVE.
   Every number shown restates the pathway text of the page it sits on. Each figure is drawn when it is first asked for. */
var FIGURES = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, box = Z.box, dot = Z.dot, arr = Z.arr, svg = Z.svg, X = ECGWAVE;
  function f1(n) { return n.toFixed(1); }
  function card(b) { return '<div class="cwa">' + b + "</div>"; }
  function mid(x, y, s, c, z, b) { return tx(x, y, s, c || Q.k, "middle", z || 12, b); }
  function flow(d, c, w, x, y, a) { return pth(d, c, w) + arr(x, y, a, c); }
  function curve(l, e) { return VENTWAVE.slim(l, e || 0.04).map(function (p, i) { return (i ? "L" : "M") + f1(p[0]) + " " + f1(p[1]); }).join(""); }
  /* picture on the left, words on the right. r: [svg, title, side note, lines, last line, class] */
  function rows(l, c) { return '<div class="cwr' + (c ? " " + c : "") + '">' + l.map(function (r) { return '<div class="' + (r[5] || "") + '"><div class="p">' + r[0] + "</div><div><h4>" + r[1] + (r[2] ? "<small>" + r[2] + "</small>" : "") + "</h4>" + r[3].map(function (s) { return "<p>" + s + "</p>"; }).join("") + (r[4] ? '<p class="do">' + r[4] + "</p>" : "") + "</div></div>"; }).join("") + "</div>"; }
  function pic(w, h, o) { return '<svg viewBox="0 0 ' + w + " " + h + '" aria-hidden="true">' + o + "</svg>"; }
  function list(l) { return '<dl class="cwl">' + l.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>"; }

  /* ---------- Flow charts ---------- */
  function arrest() {
    var L = 4, R = 174, W = 162, c1 = L + W / 2, c2 = R + W / 2, o = "";
    function step(x, y, w, h, l, f, s) { var on = f === Q.a || f === Q.v, top = y + h / 2 - (l.length - 1) * 7.5 + 4.2; return box(x, y, w, h, 8, f || Q.s, s || "none", 1.4) + l.map(function (t, i) { return mid(x + w / 2, top + i * 15, t, on ? Q.b : Q.k, i ? 11.5 : 12.5, i ? 0 : 1); }).join(""); }
    function down(x, a, b) { return pth("M" + x + " " + a + "V" + (b - 5), Q.m, 1.5) + arr(x, b - 5, 90, Q.m); }
    function strip(x, name, f, amp) {
      var a = x + 8, w = W - 16, y = 122, h = 34, g = "", i, l = []; for (i = 1; i < 10; i++) g += "M" + f1(a + i * w / 10) + " " + y + "v" + h; for (i = 1; i < 3; i++) g += "M" + a + " " + f1(y + i * h / 3) + "h" + w;
      for (i = 0; i <= 2000; i += 4) l.push([a + i * w / 2000, y + h / 2 - f(i) * amp]);
      return box(x, 98, W, 66, 8, Q.b, Q.l, 1.2) + mid(x + W / 2, 115, name, Q.k, 12.5, 1) + '<rect x="' + a + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="2" style="fill:var(--ec-paper)"/>' + pth(g, "var(--ec-bold)", 0.6) + pth(curve(l), "var(--ec-ink)", 1.3);
    }
    o += step(75, 2, 190, 40, ["Start CPR", "100% oxygen, attach monitor"]) + down(170, 42, 56) + step(100, 56, 140, 28, ["Shockable rhythm?"], Q.b, Q.k);
    o += pth("M100 70H" + c1 + "V93", Q.m, 1.5) + arr(c1, 93, 90, Q.m) + pth("M240 70H" + c2 + "V93", Q.m, 1.5) + arr(c2, 93, 90, Q.m) + tx(94, 65, "Yes", Q.k, "end", 12, 1) + tx(246, 65, "No", Q.k, "start", 12, 1);
    o += strip(L, "VF / pulseless VT", X.C.vf.rows[0].f, 17) + strip(R, "Asystole / PEA", X.C.asys.rows[0].f, 17);
    [[178, 30, ["Shock 2 J/kg"], Q.a], [222, 42, ["CPR 2 min", "IV or IO access"]], [278, 30, ["Shock 4 J/kg"], Q.a], [322, 56, ["CPR 2 min", "Epinephrine, then", "every 3–5 min"]], [392, 42, ["Shock 4–10 J/kg", "not above adult dose"], Q.a], [448, 42, ["CPR 2 min", "Amiodarone or lidocaine"]]].forEach(function (s) { o += down(c1, s[0] - 14, s[0]) + step(L, s[0], W, s[1], s[2], s[3]); });
    [[178, 30, ["Epinephrine now"], Q.v], [222, 56, ["CPR 2 min", "Repeat every 3–5 min", "Airway, capnography"]], [292, 42, ["CPR 2 min", "Treat reversible causes"]]].forEach(function (s) { o += down(c2, s[0] - 14, s[0]) + step(R, s[0], W, s[1], s[2], s[3]); });
    o += down(c2, 334, 348) + box(R, 348, W, 142, 8, Q.b, Q.k, 1.4) + tx(R + 13, 371, "Every 2 minutes", Q.k, "start", 12.5, 1);
    ["Check the rhythm", "Change compressor", "Shockable: go left", "Not shockable: CPR", "Pulse: post-arrest care"].forEach(function (l, i) { o += dot(R + 16, 388 + i * 21, 2.4, Q.v, "none", 0) + tx(R + 25, 392 + i * 21, l, Q.k, "start", 11.5); });
    return '<div class="cwa ecgp">' + svg(494, o, "Pediatric cardiac arrest: the shockable branch gives shocks at 2 then 4 joules per kilogram, epinephrine after the second shock and amiodarone or lidocaine after the third. The non-shockable branch gives epinephrine immediately.") + "</div>";
  }

  function status() {
    var A = [[0, 5, Q.m, "Stabilize", ["Airway, O₂, glucose, IV access", "Note the start time"]], [5, 20, Q.v, "Benzodiazepine", ["Lorazepam 0.1 mg/kg IV, or", "midazolam 0.2 mg/kg IM or IN", "Repeat once after 5–10 min"]], [20, 40, Q.p, "One second-line agent", ["Levetiracetam 60 mg/kg, or", "fosphenytoin 20 mg PE/kg, or", "valproate 20–40 mg/kg"]], [40, 60, Q.a, "Refractory", ["RSI, midazolam infusion,", "continuous EEG"]]];
    var B = ["24", "hours", "Super-refractory (SRSE)", "on anesthesia, or seizures return on weaning", ["Add ketamine; EEG stays on", "Identify the cause: MRI, CSF, antibodies", "No cause by 72 h: steroids or IVIG", "By day 7: ketogenic diet"]];
    var x = function (m) { return 10 + m * 4.1; }, o = "", i;
    A.forEach(function (a) { o += '<rect x="' + f1(x(a[0]) + (a[0] ? 1 : 0)) + '" y="22" width="' + f1((a[1] - a[0]) * 4.1 - 2) + '" height="16" rx="3" style="fill:' + a[2] + '"/>'; });
    for (i = 0; i <= 60; i += 5) o += pth("M" + f1(x(i)) + " 42v" + (i % 10 ? 3 : 5), Q.m, 1);
    [0, 5, 20, 40, 60].forEach(function (m) { o += mid(x(m), 59, m, Q.k, 12, 1); }); o += tx(10, 13, "Minutes from the start of the seizure", Q.m, "start", 11);
    o += pth("M260 30H276", Q.m, 1.6, 'stroke-dasharray="2.500 3.500"') + '<rect x="280" y="22" width="54" height="16" rx="3" style="fill:' + Q.k + '"/>' + mid(307, 59, "24 h", Q.k, 12, 1);
    return card(svg(64, o, "Status epilepticus timeline: stabilize at 0 minutes, benzodiazepine at 5, second-line agent at 20, anesthesia by 40 minutes, super-refractory after 24 hours of anesthesia.") + rows(A.map(function (a) { return ['<b style="color:' + a[2] + '">' + a[0] + "</b><small>min</small>", a[3], "", a[4]]; }).concat([['<b>' + B[0] + "</b><small>" + B[1] + "</small>", B[2], B[3], B[4]]]), "n"));
  }

  /* ---------- Lungs ---------- */
  function pards() {
    function alv(cx, bad) {
      var o = "", k, w = bad ? 7 : 2.4, d = "M" + (cx - 12) + " 6V24C" + (cx - 60) + " 28 " + (cx - 58) + " 94 " + cx + " 94C" + (cx + 58) + " 94 " + (cx + 60) + " 28 " + (cx + 12) + " 24V6";
      o += '<path d="' + d + '" style="fill:' + Q.b + ";stroke:" + Q.k + '" stroke-width="' + (w + 2.4) + '" stroke-linejoin="round"/>' + pth(d, bad ? Q.ht : Q.b, w);
      if (bad) { o += '<path d="M' + (cx - 41) + " 60C" + (cx - 26) + " 54 " + (cx - 12) + " 66 " + (cx + 6) + " 59S" + (cx + 32) + " 55 " + (cx + 41) + " 60C" + (cx + 40) + " 80 " + (cx + 22) + " 88 " + cx + " 88S" + (cx - 40) + " 80 " + (cx - 41) + ' 60Z" style="fill:' + Q.ht + ";stroke:" + Q.h + '" stroke-width="1.4"/>' + pth("M" + (cx - 40) + " 56C" + (cx - 42) + " 75 " + (cx - 23) + " 86 " + cx + " 86", Q.k, 2.4, 'stroke-dasharray="8 4"'); [[-20, 71], [14, 77], [25, 67], [-3, 69]].forEach(function (c) { o += dot(cx + c[0], c[1], 4.2, Q.p, Q.b, 1); }); }
      o += pth("M" + (cx - 64) + " 85C" + (cx - 40) + " 114 " + (cx + 40) + " 114 " + (cx + 64) + " 85", Q.k, 12.6, 'stroke-linecap="round"') + pth("M" + (cx - 64) + " 85C" + (cx - 40) + " 114 " + (cx + 40) + " 114 " + (cx + 64) + " 85", bad ? Q.v : Q.a, 10, 'stroke-linecap="round"');
      for (k = -2; k < 3; k++) o += '<ellipse cx="' + (cx + k * 22) + '" cy="' + (106.3 - k * k * 2.7) + '" rx="5" ry="2.800" style="fill:' + Q.b + '" opacity=".55" transform="rotate(' + -k * 14 + " " + (cx + k * 22) + " " + (106.3 - k * k * 2.7) + ')"/>';
      return o + mid(cx, 134, bad ? "Edema, low compliance" : "Healthy: thin, no edema", Q.k, 12, 1);
    }
    function bar(y, name, a, b, max) {
      var x = function (v) { return 6 + 328 * v / max; };
      return tx(6, y, name, Q.k, "start", 12.5, 1) + box(6, y + 9, f1(x(a) - 6), 24, 0, Q.s) + box(f1(x(a)), y + 9, f1(x(b) - x(a)), 24, 0, Q.ht) + box(f1(x(b)), y + 9, f1(334 - x(b)), 24, 0, Q.h) + mid((x(a) + x(b)) / 2, y + 25.5, "Mild / moderate", Q.h, 11.5, 1) + mid((x(b) + 334) / 2, y + 25.5, "Severe", Q.b, 12, 1) + mid(x(a), y + 49, a, Q.k, 13, 1) + mid(x(b), y + 49, b, Q.k, 13, 1);
    }
    return card(svg(290, alv(88, false) + alv(252, true) + bar(164, "Oxygenation index (OI)", 4, 16, 28) + bar(238, "Saturation index (OSI), SpO₂ 97% or less", 5, 12, 21), "A healthy and an injured alveolus. PALICC-2 severity: OI 4 to under 16 is mild or moderate, 16 or more is severe. OSI 5 to under 12 is mild or moderate, 12 or more is severe.") +
      '<p class="cwc"><span>Ventilator limits</span></p>' + list([["Tidal volume", "6–8 mL/kg (4–6 if pressure-limited)"], ["Plateau", "28 cmH₂O or less"], ["Driving pressure", "15 cmH₂O or less"], ["pH", "7.20 or more"]]));
  }

  /* CO₂ at the airway for a breath every 3 s: washout of dead space, mixed gas, alveolar plateau, then the next breath in */
  function capno() {
    function sg(x) { return 1 / (1 + Math.exp(-x)); }
    function br(u, o) { // u: s from the start of expiration
      var te = 1.9; if (u < 0 || u > te + 0.4) return 0; var v = u < te ? u : te, p = o.shark ? o.et * (1 - Math.exp(-Math.max(0, v - 0.12) / 0.95)) / (1 - Math.exp(-(te - 0.12) / 0.95)) : sg((v - 0.24) / 0.045) * (o.et * 0.9 + o.et * 0.1 * Math.min(1, v / te));
      return p * (1 - sg((u - te - 0.07) / 0.022));
    }
    var S = [["Normal", "EtCO₂ 38", function (t) { return br((t % 3) - 0.5, { et: 38 }); }, "Square, flat plateau. Tube in trachea, good ventilation."],
      ["Shark fin", "EtCO₂ 52", function (t) { return br((t % 3) - 0.5, { et: 52, shark: 1 }); }, "Sloping plateau. Bronchospasm or partial tube obstruction."],
      ["Lost trace", "falls to zero", function (t) { var k = Math.floor(t / 3); return k < 2 ? br((t % 3) - 0.5, { et: 38 }) : k === 2 ? br((t % 3) - 0.5, { et: 7 }) : 0; }, "Esophageal, displaced or disconnected: act immediately."],
      ["Sudden rise in CPR", "12, then 46: possible ROSC", function (t) { var k = Math.floor(t / 3), y = br((t % 3) - 0.5, { et: k < 2 ? 12 : 46 }); return k < 2 && y > 4 ? y + 1.5 * Math.sin(t * 2 * Math.PI * 1.85) : y; }, "Finish the cycle, then check for a pulse."]];
    return card(S.map(function (s, n) {
      var o = "", l = [], t, x = function (t) { return 30 + t * 25.3; }, y = function (p) { return 74 - p * 1.12; };
      [0, 20, 40, 60].forEach(function (p) { o += pth("M30 " + f1(y(p)) + "H334", p ? Q.l : Q.m, p ? 0.7 : 0.9) + (p === 60 ? "" : tx(25, y(p) + 3.6, p, Q.m, "end", 10)); }); for (t = 3; t < 12; t += 3) o += pth("M" + f1(x(t)) + " 7V74", Q.l, 0.7);
      for (t = 0; t <= 12; t += 0.012) l.push([x(t), y(Math.max(0, s[2](t) + 0.25 * X.vn(t * 9 + n * 40)))]);
      if (n === 2) o += '<rect x="' + f1(x(6)) + '" y="7" width="' + f1(334 - x(6)) + '" height="67" style="fill:' + Q.ht + '" opacity=".6"/>';
      var d = curve(l, 0.05); o += '<path d="' + d + "L" + f1(x(12)) + " 74L" + x(0) + ' 74Z" style="fill:' + Q.p + '" opacity=".12"/>' + pth(d, Q.p, 1.8);
      if (n === 3) o += pth("M" + f1(x(6)) + " 7V74", Q.k, 1, 'stroke-dasharray="3 3"');
      return '<div class="cws"><p><b>' + s[0] + "</b><span>" + s[1] + "</span></p>" + svg(78, o, s[0] + ". " + s[3]) + "<p>" + s[3] + "</p></div>";
    }).join("") + '<p class="cwn">CO₂ in mmHg, 12 seconds</p>');
  }

  /* ---------- Heart and vessels ---------- */
  function shock() {
    var A = ARTWAVE, D = [["constrict", "Cold septic shock", "High SVR", "Cool, delayed refill, narrow PP", "Epinephrine"], ["dilate", "Warm septic shock", "Low SVR", "Flash refill, wide PP", "Norepinephrine"], ["weak", "Cardiogenic", "Reduced contractility", "Cool, hepatomegaly, gallop", "Milrinone ± epinephrine"], ["paradox", "Obstructive", "Impaired filling", "Cool, high JVP, pulsus paradoxus", "Relieve the cause"], ["empty", "Hypovolemic", "Low preload", "Cool, dehydrated, narrow PP", "Volume or blood"]];
    return card(rows(D.map(function (d) {
      var a = A.data(d[0])[1], T = d[0] === "paradox" ? 4.2 : 2.4, n = Math.round(T / 0.002), l = [], i, y = function (p) { return 66 - p * 0.5; }, o = ""; for (i = 0; i < n; i += 2) l.push([22 + i / n * 94, y(a[i])]);
      [0, 50, 100].forEach(function (p) { o += pth("M22 " + y(p) + "H116", p ? Q.l : Q.m, 0.8) + tx(19, y(p) + 3.2, p, Q.m, "end", 8.5); }); var c = curve(l, 0.03);
      return [pic(118, 72, o + '<path d="' + c + "L116 66L22 66Z" + '" style="fill:' + Q.a + '" opacity=".08"/>' + pth(c, Q.a, 1.5)), d[1], d[2], [d[3]], d[4]];
    }), "w") + '<p class="cwn">Arterial line, mmHg. Simulated, same scale.</p>');
  }

  function balance() {
    function p(a, b) {
      function ar(x, y0, y1, w, c) { var u = y1 < y0 ? -1 : 1, h = w * 0.9 + 3; return '<path d="M' + (x - w / 2) + " " + y0 + "H" + (x + w / 2) + "V" + (y1 - u * h) + "H" + (x + w / 2 + 3.5) + "L" + x + " " + y1 + "L" + (x - w / 2 - 3.5) + " " + (y1 - u * h) + "H" + (x - w / 2) + 'Z" style="fill:' + c + '"/>'; }
      return pic(100, 122, box(14, 2, 72, 22, 6, Q.s, Q.m, 1.1) + mid(50, 17, "Lungs", Q.k, 11.5, 1) + ar(50, 48, 25, a, Q.v) + box(14, 48, 72, 26, 13, Q.b, Q.k, 1.6) + mid(50, 65, "Ventricle", Q.k, 11.5, 1) + ar(50, 74, 96, b, Q.a) + box(14, 98, 72, 22, 6, Q.s, Q.m, 1.1) + mid(50, 113, "Body", Q.k, 11.5, 1));
    }
    return card(rows([[p(17, 4), "High Qp:Qs", "", ["SpO₂ above 85%", "Low diastolic BP", "Lactate up, cool"], "Less oxygen, normal CO₂, afterload down"], [p(10, 10), "Balanced", "", ["SpO₂ 75–85%", "Warm, voiding", "Lactate falling"]], [p(4, 17), "Low Qp:Qs", "", ["SpO₂ below 70%", "Soft or no murmur", "Consider shunt clot"], "Raise BP, oxygen, heparin, call surgeon"]]) + '<p class="cwn">Arrow width represents flow. Blue, pulmonary; red, systemic.</p>');
  }

  /* blood path in a line, circuit above it */
  function ecmo() {
    function part(va) {
      var B = [["Veins", 6, 50], ["Right heart", 72, 54], ["Lungs", 142, 50], ["Left heart", 208, 54], ["Aorta", 278, 56]], Y = 138, o = "", R = va ? 306 : 99, i;
      o += pth("M31 " + (Y - 18) + "V34H70M102 34H140", Q.v, 3.6) + arr(31, 84, -90, Q.v) + arr(122, 34, 0, Q.v);
      o += dot(86, 34, 16, Q.b, Q.k, 1.8) + '<path d="M-7.500 -9L14.500 0L-7.500 9Z" style="fill:' + Q.s + ";stroke:" + Q.k + '" stroke-width="1.500" stroke-linejoin="round" transform="translate(86 34)"/>' + mid(86, 64, "Pump", Q.k, 11);
      o += '<path d="M140 12H184L140 56Z" style="fill:' + Q.v + '" opacity=".2"/><path d="M184 12V56H140Z" style="fill:' + Q.a + '" opacity=".22"/>' + box(140, 12, 44, 44, 3, "none", Q.k, 1.6) + pth("M140 56L184 12", Q.k, 1.1) + mid(162, 70, "Oxygenator", Q.k, 11);
      o += va ? pth("M184 34H" + R + "V" + (Y - 18), Q.a, 3.6) + arr(250, 34, 0, Q.a) + arr(R, 100, 90, Q.a) : pth("M184 34H212V88H" + R + "V" + (Y - 18), Q.a, 3.6) + arr(168, 88, 180, Q.a) + arr(R, 106, 90, Q.a);
      var c = va ? [Q.v, Q.v, Q.a, Q.a] : [Q.v, Q.p, Q.p, Q.p], w = va ? 1.8 : 3.6; for (i = 0; i < 4; i++) { var a = B[i][1] + B[i][2], z = B[i + 1][1]; o += pth("M" + a + " " + Y + "H" + z, c[i], w) + arr((a + z) / 2 + 2, Y, 0, c[i]); }
      B.forEach(function (b, k) { var hit = va ? k === 4 : k === 1; o += box(b[1], Y - 17, b[2], 34, 7, Q.s, hit ? Q.a : Q.m, hit ? 2.2 : 1.1); var q = b[0].split(" "); o += q.length > 1 ? mid(b[1] + b[2] / 2, Y - 2, q[0], Q.k, 11.5) + mid(b[1] + b[2] / 2, Y + 11, q[1], Q.k, 11.5) : mid(b[1] + b[2] / 2, Y + 4, q[0], Q.k, 11.5); });
      return svg(160, o, va ? "VA ECMO: blood drains from the veins to a pump and an oxygenator and returns to the aorta, past the heart and lungs." : "VV ECMO: blood drains from the veins to a pump and an oxygenator and returns to the right heart, then passes through the lungs and left heart.");
    }
    return card('<p class="cwc"><span>Veno-venous (VV): back to the right atrium</span></p>' + part(false) + '<p class="cwx"><b>Supports the lungs only.</b> Systemic perfusion depends on native cardiac output.</p><p class="cwc"><span>Veno-arterial (VA): back to the aorta</span></p>' + part(true) + '<p class="cwx"><b>Supports heart and lungs.</b> Transpulmonary and intracardiac flow are reduced.</p>');
  }

  /* ---------- Strips ---------- */
  function R(k, i, o) { var r = X.C[k].rows[i || 0], n = { ms: r.ms, f: r.f, nz: r.nz }; Object.keys(o || {}).forEach(function (q) { n[q] = o[q]; }); return n; }
  function fast() { return X.board([["Sinus tachycardia", "variable, usually &lt; 220 in infants", R("sinus"), "P before every QRS. Rate changes with fever, pain, crying."], ["SVT", "fixed, often &gt; 220 in infants", R("svt"), "No visible P waves. Abrupt start, rate does not vary."], ["Ventricular tachycardia", "wide QRS", R("vt"), "Treat as VT until proven otherwise."], ["Ventricular fibrillation", "no output", R("vf"), "Immediate shock."]]); }
  function slow() { return X.board([["Sinus bradycardia", "every P conducts", R("brady"), "Exclude hypoxia first."], ["Complete heart block", "P and QRS unrelated", R("chb"), "Regular P waves dissociated from a slow, regular QRS."]]); }
  function kecg() { return X.board([["Normal", "", R("rate", 0, { ms: 2400 }), "Potassium 3.5–5.0 mmol/L."], ["Peaked T", "early", R("hyperk", 0), "Tall, narrow, symmetrical T waves."], ["Wide QRS, flat P", "give calcium now", R("hyperk", 1), "PR lengthens, P flattens, QRS widens."], ["Sine wave", "arrest is next", R("hyperk", 2), "QRS and T merge."]]); }

  /* ---------- Levels and lines ---------- */
  function dka() {
    var y = function (v) { return 196 - (v - 2) * 34; }, o = tx(6, 12, "Serum potassium, mmol/L", Q.m, "start", 11), i;
    [[2, 3.5, Q.h, "Below 3.5: hold insulin", ["Replace K⁺ first, ECG on.", "On infusion: hold below 3.0"]], [3.5, 5.5, Q.g, "3.5–5.4: start insulin", ["Add K⁺ 40 mmol/L to fluids"]], [5.5, 7, Q.p, "5.5 or more: start insulin", ["No K⁺ until it falls and", "the child passes urine"]]].forEach(function (z) {
      var a = y(z[1]), b = y(z[0]), m = (a + b) / 2 - 5 * z[4].length; o += '<rect x="34" y="' + (a + 1) + '" width="26" height="' + (b - a - 2) + '" rx="3" style="fill:' + z[2] + '"/>' + tx(86, m + 1, z[3], Q.k, "start", 13, 1) + z[4].map(function (l, k) { return tx(86, m + 17 + k * 15, l, Q.k, "start", 12); }).join(""); });
    for (i = 2; i <= 7; i++) o += pth("M30 " + y(i) + "h-4", Q.m, 1) + tx(22, y(i) + 3.8, i, Q.m, "end", 10.5); [3.5, 5.5].forEach(function (v) { o += pth("M30 " + y(v) + "H76", Q.k, 1.4) + tx(22, y(v) + 4, v, Q.k, "end", 11.5, 1); });
    var t = pth("M14 38H326", Q.m, 2); [[14, "0 h", "Fluid bolus", "10–20 mL/kg", "start", 8], [170, "1 h", "Insulin", "0.05–0.1 U/kg/h", "middle", 170], [326, "24–48 h", "Deficit replaced", "evenly", "end", 334]].forEach(function (r) { t += dot(r[0], 38, 6, Q.v, Q.b, 1.5) + tx(r[5], 25, r[1], Q.k, r[4], 13, 1) + tx(r[5], 60, r[2], Q.k, r[4], 12) + tx(r[5], 75, r[3], Q.k, r[4], 12); });
    return card(svg(206, o, "DKA at arrival: potassium below 3.5 mmol/L, hold insulin and replace potassium; 3.5 to 5.4, start insulin with 40 mmol/L potassium; 5.5 or more, start insulin without potassium. On treatment, hold insulin below 3.0.") + '<p class="cwc"><span>Order of treatment</span></p>' + svg(82, t, "Fluid bolus at 0 hours, insulin at 1 hour, deficit replaced evenly over 24 to 48 hours."));
  }

  function icp() {
    return card(rows([["Every child", ["Head up 30°, midline, no neck compression", "PaCO₂ 35–40 mmHg, no hypoxia", "SBP above 70 + 2 × age", "Sedate, no pain, no fever"]], ["ICP crisis", ["3% saline 2–5 mL/kg, or mannitol 0.25–1 g/kg if euvolemic", "Repeat CT, call neurosurgery"]], ["Herniation", ["Brief hyperventilation as a bridge", "Hyperosmolar dose immediately", "OR, EVD or decompression"]]].map(function (r, i) { return [ART.brain(i), r[0], ["", "bleed, midline shift", "uncus pushed down"][i], r[1], "", i === 2 ? "hot" : ""]; })));
  }

  function rumack() {
    var x = function (h) { return 38 + (h - 4) / 20 * 294; }, y = function (c) { return 24 + (Math.log(300) - Math.log(c)) / (Math.log(300) - Math.log(3)) * 200; }, o = "", c24 = 150 * Math.pow(0.5, 5), g = "", h;
    [4, 5, 6, 7, 8, 9, 20, 30, 40, 60, 70, 80, 90, 200].forEach(function (c) { g += "M38 " + f1(y(c)) + "H332"; }); o += pth(g, Q.l, 0.4); g = "";
    for (h = 4; h <= 24; h += 4) { g += "M" + x(h) + " 24V224"; o += mid(x(h), 239, h, Q.m, 11); } [5, 10, 20, 50, 100, 150, 300].forEach(function (c) { g += "M38 " + f1(y(c)) + "H332"; o += tx(33, y(c) + 3.8, c, Q.m, "end", 10.5); });
    o += '<path d="M' + x(4) + " " + f1(y(150)) + "L" + x(24) + " " + f1(y(c24)) + "V24H" + x(4) + 'Z" style="fill:' + Q.ht + '"/>' + pth(g, Q.l, 0.8) + pth("M" + x(4) + " " + f1(y(150)) + "L" + x(24) + " " + f1(y(c24)), Q.h, 2.6) + pth("M38 24V224H332", Q.m, 1);
    o += dot(x(4), y(150), 4, Q.h, Q.b, 1.5) + dot(x(24), y(c24), 4, Q.h, Q.b, 1.5) + tx(x(4) + 9, y(150) - 3, "150 at 4 h", Q.h, "start", 11, 1) + tx(x(24) - 4, y(c24) + 14, "4.7 at 24 h", Q.h, "end", 11, 1);
    o += mid(x(15.6), y(120), "Treat with acetylcysteine", Q.k, 13, 1) + mid(x(9.6), y(9), "Below the line", Q.k, 12) + mid(185, 256, "Hours since a single ingestion", Q.m, 11) + tx(2, 12, "Paracetamol level, mg/L (µg/mL)", Q.k, "start", 11, 1);
    return card(svg(260, o, "Paracetamol treatment nomogram: the treatment line starts at 150 milligrams per liter at 4 hours and halves every 4 hours to 4.7 at 24 hours."));
  }

  var T = "AHA/AAP PALS 2025", S = "Simulated traces, not recorded from a child.", L = {
    arrest: ["Cardiac arrest sequence", arrest, ["cardiac-arrest"], "Redrawn from the sequence in " + T + "."],
    status: ["Status epilepticus timeline", status, ["status-epilepticus", "super-refractory-se"], "Minutes count from seizure onset. The 24 hours count from the start of anesthetic drugs."],
    palsy: ["Stroke or Bell palsy", function () { return ART.palsy; }, ["peds-stroke"], "Examine eyebrow elevation, forced eye closure and smile."],
    needle: ["Needle decompression sites", function () { return ART.needle; }, ["tension-pneumothorax"], "Insert just above the lower rib of the space, then place a chest drain. Schematic, not to scale."],
    pards: ["pARDS severity and limits", pards, ["pards"], "PALICC-2, 2023."],
    dka: ["DKA: potassium and timing", dka, ["dka"], "Limits from ISPAD 2026."],
    icp: ["Raised ICP: stepwise management", icp, ["severe-tbi", "vp-shunt-emergencies"], ""],
    shock: ["Shock phenotypes", shock, ["undifferentiated-shock", "septic-shock", "cardiogenic-shock"], "Green: initial treatment. Phenotypes overlap and evolve; echo clarifies. In septic shock the first agent is chosen by physiology: evidence is insufficient to prefer epinephrine or norepinephrine."],
    svt: ["Tachyarrhythmias", fast, ["svt"], S],
    block: ["Bradyarrhythmias", slow, ["bradycardia-block"], S],
    kecg: ["ECG changes in hyperkalemia", kecg, ["hyperkalemia", "tumor-lysis"], S + " ECG changes correlate poorly with the serum level."],
    capno: ["Capnography interpretation", capno, ["rsi-airway", "status-asthmaticus"], S + " Numbers are examples."],
    burns: ["Surface area by age", function () { return ART.burns; }, ["burns"], "Front and back together, %. The child’s palm with fingers is about 1%. The calculator uses the exact Lund–Browder chart."],
    ecmo: ["VV and VA ECMO", ecmo, ["ecmo", "ecmo-vv", "ecmo-va"], "Blue, deoxygenated blood. Red, oxygenated blood. Purple, mixed. Cannula sites vary with age and center."],
    rumack: ["Paracetamol treatment line", rumack, ["paracetamol-poisoning"], "150 mg/L line at 4 h. Not valid for staggered or unknown-time ingestion."]
  };
  function fig(id, a) { var c; return { id: id, title: a[0], ids: a[2], note: a[3], get svg() { return c || (c = a[1]()); } }; }
  var out = Object.keys(L).map(function (k) { return fig(k, L[k]); });
  out.kit = { fig: fig, card: card, rows: rows, balance: balance, curve: curve, mid: mid, f1: f1 };
  return out;
})();
