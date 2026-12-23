"use strict";
/* Original line figures, drawn for this app. Colours come from CSS so they follow light and dark mode.
   Every number shown restates the pathway text of the page it sits on. */
var FIGURES = (function () {
  function t(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="' + (c || "ft") + '"' + (a ? ' text-anchor="' + a + '"' : "") + ">" + s + "</text>"; }
  function p(d, c) { return '<path d="' + d + '" class="' + c + '"/>'; }
  function svg(h, body, label, w) { return '<svg viewBox="0 0 ' + (w || 360) + " " + h + '" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid meet">' + body + "</svg>"; }
  function box(x, y, w, h, lines, c, lead) {
    var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="8" class="' + (c || "fb") + '"/>', lh = 16, top = y + (h - (lines.length - 1) * lh) / 2 + 4.5;
    lines.forEach(function (l, i) { o += t(x + w / 2, top + i * lh, l, (i === 0 && lead !== false ? "ftb" : "ft") + (c === "fb-d" || c === "fb-a" ? " on" : ""), "middle"); });
    return o;
  }
  function arrow(x1, y1, x2, y2) {
    var v = x1 === x2, s = v ? (y2 > y1 ? 1 : -1) : (x2 > x1 ? 1 : -1);
    return p("M" + x1 + " " + y1 + "L" + x2 + " " + y2, "fl") + p(v ? "M" + (x2 - 4) + " " + (y2 - 5 * s) + "L" + x2 + " " + y2 + "L" + (x2 + 4) + " " + (y2 - 5 * s) : "M" + (x2 - 5 * s) + " " + (y2 - 4) + "L" + x2 + " " + y2 + "L" + (x2 - 5 * s) + " " + (y2 + 4), "fl");
  }

  /* ---------- ECG synthesis ---------- */
  function g(x, m, s, a) { return a * Math.exp(-Math.pow((x - m) / s, 2) / 2); }
  function beat(t0, o) { // t0 in ms from R peak
    o = o || {}; var w = o.w || 1, y = 0;
    if (o.p !== 0) y += g(t0, -(o.pr || 150), 18, o.p == null ? 0.14 : o.p);
    y += g(t0, -22 * w, 8 * w, -0.12) + g(t0, 0, 9 * w, o.r || 1) + g(t0, 24 * w, 9 * w, -0.22) + g(t0, o.tt || 230, o.tw || 38, o.t == null ? 0.26 : o.t);
    return y;
  }
  function trace(fn, x, y, w, ms, amp, c) {
    var d = "", n = Math.round(w * 1.6);
    for (var i = 0; i <= n; i++) d += (i ? "L" : "M") + (x + w * i / n).toFixed(1) + " " + (y - fn(ms * i / n) * amp).toFixed(1);
    return p(d, c || "fecg");
  }
  function train(rr, o, off) { return function (m) { var y = 0, k0 = Math.floor((m - (off || 0)) / rr); for (var k = k0 - 1; k <= k0 + 2; k++) y += beat(m - (off || 0) - k * rr, o); return y; }; }
  function strips(list) {
    var y = 0, o = "";
    list.forEach(function (s) {
      o += t(12, y + 18, s[0], "ftb") + t(348, y + 18, s[1], "fts", "end");
      o += '<rect x="12" y="' + (y + 26) + '" width="336" height="58" rx="6" class="fgrid"/>';
      for (var gx = 40; gx < 348; gx += 28) o += p("M" + gx + " " + (y + 26) + "v58", "fgl");
      o += trace(s[2], 14, y + (s[4] || 64), 332, 2400, s[3] || 30) + t(12, y + 100, s[5], "fts");
      y += 114;
    });
    return [o, y];
  }
  var vf = function (m) { return 0.55 * Math.sin(m / 31) * Math.sin(m / 410 + 1) + 0.38 * Math.sin(m / 47 + 2) + 0.22 * Math.sin(m / 19 + Math.sin(m / 300)); };
  var vt = function (m) { return 0.95 * Math.sin(m / 330 * 2 * Math.PI) + 0.25 * Math.sin(m / 330 * 4 * Math.PI + 0.9); };
  var jet = function (m) { var y = train(300, { p: 0, t: 0.18, tt: 150, tw: 26 }, 60)(m); for (var k = -1; k < 7; k++) y += g(m, 40 + k * 430, 16, 0.2); return y; };
  var chb = function (m) { var y = train(1050, { p: 0 }, 260)(m); for (var k = 0; k < 6; k++) y += g(m, 90 + k * 440, 18, 0.18); return y; };

  function kstrip(o, off) { return train(800, o, off || 380); }

  var arrest = (function () {
    var o = box(80, 6, 200, 40, ["Start CPR", "100% oxygen, attach monitor"]) + arrow(180, 46, 180, 62) + box(110, 62, 140, 28, ["Shockable rhythm?"], "fb-s");
    o += p("M110 76H88V100", "fl") + p("M250 76H272V100", "fl") + t(84, 72, "Yes", "ftb", "end") + t(276, 72, "No", "ftb");
    o += box(6, 100, 164, 28, ["VF / pulseless VT"]) + box(190, 100, 164, 28, ["Asystole / PEA"]);
    o += arrow(88, 128, 88, 142) + box(6, 142, 164, 28, ["Shock 2 J/kg"], "fb-d") + arrow(88, 170, 88, 184) + box(6, 184, 164, 40, ["CPR 2 min", "IV/IO access"]);
    o += arrow(88, 224, 88, 238) + box(6, 238, 164, 28, ["Shock 4 J/kg"], "fb-d") + arrow(88, 266, 88, 280) + box(6, 280, 164, 56, ["CPR 2 min", "Epinephrine, then", "every 3–5 min"]);
    o += arrow(88, 336, 88, 350) + box(6, 350, 164, 40, ["Shock 4 J/kg or more", "max 10 J/kg or adult dose"], "fb-d") + arrow(88, 390, 88, 404) + box(6, 404, 164, 40, ["CPR 2 min", "Amiodarone or lidocaine"]);
    o += arrow(272, 128, 272, 142) + box(190, 142, 164, 28, ["Epinephrine now"], "fb-a") + arrow(272, 170, 272, 184) + box(190, 184, 164, 56, ["CPR 2 min", "Epinephrine every 3–5 min", "Airway, capnography"]);
    o += arrow(272, 240, 272, 254) + box(190, 254, 164, 40, ["CPR 2 min", "Treat reversible causes"]) + box(190, 318, 164, 126, ["At every 2 min check", "Shockable: shock", "If not: continue CPR", "ROSC: post-arrest care", "", "Swap compressor"], "fb-s");
    o += arrow(272, 294, 272, 318);
    return svg(452, o, "Paediatric cardiac arrest: shockable branch gives shocks at 2 then 4 joules per kilogram, epinephrine after the second shock and amiodarone or lidocaine after the third. Non-shockable branch gives epinephrine immediately.");
  })();

  var status = (function () {
    var rows = [["0 min", "Stabilise", ["Airway, O₂, glucose, IV access", "Note the start time"], "fdot"], ["5 min", "Benzodiazepine", ["Lorazepam 0.1 mg/kg IV, or", "midazolam 0.2 mg/kg IM / IN", "Repeat once after 5–10 min"], "fdot-a"], ["20 min", "One second-line agent", ["Levetiracetam 60 mg/kg, or", "fosphenytoin 20 mg PE/kg, or", "valproate 20–40 mg/kg"], "fdot-a"], ["40 min", "Refractory", ["RSI, midazolam infusion,", "continuous EEG"], "fdot-d"]];
    var y = 22, o = p("M88 22V322", "faxis");
    rows.forEach(function (r) { o += '<circle cx="88" cy="' + y + '" r="7" class="' + r[3] + '"/>' + t(72, y + 5, r[0], "ftb", "end") + t(108, y + 5, r[1], "ftb"); r[2].forEach(function (l, i) { o += t(108, y + 23 + i * 17, l); }); y += 84; });
    return svg(322, o, "Status epilepticus timeline: stabilise at 0 minutes, benzodiazepine at 5, second-line agent at 20, anaesthesia by 40 minutes.");
  })();

  function face(cx, fore) { // viewer's right side affected
    var o = '<ellipse cx="' + cx + '" cy="92" rx="56" ry="70" class="fskin"/>';
    [40, 48, 56].forEach(function (y) { o += p("M" + (cx - 34) + " " + y + "q17 -7 32 0", "fl"); if (!fore) o += p("M" + (cx + 2) + " " + y + "q17 -7 32 0", "fl"); });
    if (fore) o += p("M" + (cx + 4) + " 34h36v28h-36z", "fmark");
    o += p("M" + (cx - 34) + " 74q12 -8 24 0", "fl2") + p("M" + (cx + 10) + " " + (fore ? 80 : 74) + "q12 " + (fore ? -3 : -8) + " 24 0", "fl2");
    o += p("M" + (cx - 32) + " 86q10 -8 20 0q-10 7 -20 0", "fl") + '<circle cx="' + (cx - 22) + '" cy="86" r="3" class="fink"/>';
    o += p("M" + (cx + 12) + " 88q10 " + (fore ? "-11 20 0q-10 10" : "-8 20 0q-10 7") + " -20 0", "fl") + '<circle cx="' + (cx + 22) + '" cy="87" r="3" class="fink"/>';
    return o + p("M" + cx + " 88l-6 20h10", "fl") + p("M" + (cx - 28) + " 122q14 12 28 8q14 2 24 14", "fl2 fd") + p("M" + (cx + 13) + " 110q3 6 3 9", "fghost");
  }
  var palsy = svg(236, face(92, false) + face(268, true) + t(92, 182, "Stroke (UMN)", "ftb", "middle") + t(92, 200, "Forehead still wrinkles", "ft", "middle") + t(92, 217, "Only the lower face droops", "ft", "middle") + t(268, 182, "Bell palsy (LMN)", "ftb", "middle") + t(268, 200, "Forehead is smooth", "ft", "middle") + t(268, 217, "Eye closure is weak too", "ft", "middle"), "Two faces. In stroke the forehead still wrinkles and only the lower face droops. In Bell palsy the forehead is smooth and the eye does not close fully.");

  var needle = (function () {
    var o = p("M128 14C128 42 118 50 84 60C48 70 38 88 36 124L34 160C50 156 60 150 68 138C62 180 72 220 66 268H294C288 220 298 180 292 138C300 150 310 156 326 160L324 124C322 88 312 70 276 60C242 50 232 42 232 14Z", "fbody");
    o += p("M180 66V196", "fbone") + p("M176 70C146 62 112 64 88 76M184 70C214 62 248 64 272 76", "fbone");
    function ribY(i, x) { var w = 74 + Math.min(i, 3) * 8, y = 88 + i * 22, a = 176, b = 180 - w * 0.75, c = 164 - w, k = 0; for (var s = 0; s <= 1; s += 0.002) if ((1 - s) * (1 - s) * a + 2 * s * (1 - s) * b + s * s * c <= x) { k = s; break; } return (1 - k) * (1 - k) * (y + 4) + 2 * k * (1 - k) * (y - 8) + k * k * (y + 22); }
    var s1 = (ribY(0, 126) + ribY(1, 126)) / 2, s2 = (ribY(3, 84) + ribY(4, 84)) / 2; // rib 2 is the first one drawn; rib 1 hides behind the clavicle
    for (var i = 0; i < 6; i++) { var y = 88 + i * 22, w = 74 + Math.min(i, 3) * 8; o += p("M176 " + (y + 4) + "Q" + (180 - w * 0.75) + " " + (y - 8) + " " + (180 - w - 16) + " " + (y + 22), "frib") + p("M184 " + (y + 4) + "Q" + (180 + w * 0.75) + " " + (y - 8) + " " + (180 + w + 16) + " " + (y + 22), "frib") + t(204, y + 3, i + 2, "ftr", "middle"); }
    o += p("M126 72V236", "fdash") + p("M84 118V236", "fdash");
    o += '<circle cx="126" cy="' + s1 + '" r="8" class="fdot-d"/><circle cx="84" cy="' + s2 + '" r="8" class="fdot-d"/>';
    o += t(126, 252, "MCL", "fts", "middle") + t(84, 252, "AAL", "fts", "middle") + t(126, s1 + 4, "1", "ftn", "middle") + t(84, s2 + 4, "2", "ftn", "middle");
    o += t(12, 296, "1", "ftb") + t(28, 296, "2nd space, mid-clavicular line") + t(12, 316, "2", "ftb") + t(28, 316, "4th–5th space, anterior axillary line") + t(12, 336, "Go in just above the rib. Follow with a chest drain.", "fts");
    return svg(346, o, "Front of the chest with two needle decompression sites: second intercostal space in the mid-clavicular line, and fourth to fifth space in the anterior axillary line.");
  })();

  var pards = (function () {
    function bar(y, name, a, b, max) {
      var x = function (v) { return 12 + 336 * v / max; };
      return t(12, y, name, "ftb") + '<rect x="12" y="' + (y + 10) + '" width="' + (x(a) - 12) + '" height="26" class="fz0"/><rect x="' + x(a) + '" y="' + (y + 10) + '" width="' + (x(b) - x(a)) + '" height="26" class="fz1"/><rect x="' + x(b) + '" y="' + (y + 10) + '" width="' + (348 - x(b)) + '" height="26" class="fz2"/>' + t((x(a) + x(b)) / 2, y + 28, "Mild / moderate", "ft", "middle") + t((x(b) + 348) / 2, y + 28, "Severe", "ft on", "middle") + t(x(a), y + 52, a, "ftb", "middle") + t(x(b), y + 52, b, "ftb", "middle");
    }
    var o = bar(18, "Oxygenation index (OI)", 4, 16, 28) + bar(94, "Saturation index (OSI), SpO₂ 97% or less", 5, 12, 21) + t(12, 176, "Ventilator limits", "ftb");
    [["Tidal volume", "6–8 mL/kg (4–6 if pressure-limited)"], ["Plateau", "28 cmH₂O or less"], ["Driving pressure", "15 cmH₂O or less"], ["pH", "7.20 or more"]].forEach(function (r, i) { var y = 198 + i * 24; o += p("M12 " + (y + 8) + "H348", "fgl") + t(12, y, r[0]) + t(348, y, r[1], "ftb", "end"); });
    return svg(286, o, "PALICC-2 severity: OI 4 to under 16 is mild or moderate, 16 or more is severe. OSI 5 to under 12 is mild or moderate, 12 or more is severe.");
  })();

  var dka = (function () {
    var o = t(12, 18, "Serum potassium decides what happens to insulin", "ftb");
    [["Below 3.0", "Hold insulin", "Replace K⁺ first, ECG on", "fb-d"], ["3.0–5.5", "Start insulin", "Add K⁺ 40 mmol/L to fluids", "fb-a"], ["Above 5.5", "Start insulin", "No K⁺ until it falls and urine passes", "fb"]].forEach(function (r, i) { var y = 32 + i * 58; o += box(12, y, 96, 46, [r[0], "mmol/L"], r[3]) + t(122, y + 19, r[1], "ftb") + t(122, y + 37, r[2]); });
    o += t(12, 228, "Order of treatment", "ftb") + p("M24 262H336", "faxis");
    [[24, "0 h", "Fluid bolus", "10–20 mL/kg", "start"], [180, "1 h", "Insulin", "0.05–0.1 U/kg/h", "middle"], [336, "24–48 h", "Deficit replaced", "evenly", "end"]].forEach(function (r) { o += '<circle cx="' + r[0] + '" cy="262" r="6" class="fdot-a"/>' + t(r[0], 250, r[1], "ftb", r[4]) + t(r[0], 284, r[2], "ft", r[4]) + t(r[0], 300, r[3], "ft", r[4]); });
    return svg(308, o, "DKA: below 3.0 mmol/L potassium hold insulin and replace potassium; 3.0 to 5.5 start insulin with 40 mmol/L potassium; above 5.5 start insulin without potassium.");
  })();

  var airway = (function () {
    var o = p("M52 12V62C52 82 74 98 82 116V210", "fl2") + p("M128 12V62C128 82 106 98 98 116V210", "fl2") + p("M54 62C54 82 76 98 84 116V210H96V116C104 98 126 82 126 62V12H54Z", "fair");
    o += p("M66 118l10 -4M114 118l-10 -4", "fd2") + t(90, 232, "Croup", "ftb", "middle") + t(90, 250, "Steeple: gradual narrowing", "ft", "middle") + t(90, 266, "below the cords (frontal)", "ft", "middle");
    o += p("M232 12C238 60 240 100 240 210", "fl2") + p("M318 12C312 60 306 110 306 210", "fl2") + p("M234 12C240 60 242 100 242 210H304C304 110 310 60 316 12Z", "fair");
    o += p("M240 122C252 122 262 116 268 102C274 86 288 84 291 98C294 116 276 136 242 140Z", "fthumb") + t(272, 232, "Epiglottitis", "ftb", "middle") + t(272, 250, "Thumb: swollen epiglottis", "ft", "middle") + t(272, 266, "(lateral view)", "ft", "middle");
    return svg(274, o, "Neck film patterns: croup shows a tapered steeple below the cords; epiglottitis shows a thumb-shaped epiglottis on the lateral view.");
  })();

  var icp = (function () {
    var rows = [["Every child", ["Head up 30°, midline, loose ties", "PaCO₂ 35–40 mmHg, no hypoxia", "SBP above 70 + 2 × age", "Sedation, analgesia, normothermia"], "fb"], ["ICP crisis", ["3% saline 2–5 mL/kg, or", "mannitol 0.25–1 g/kg if euvolaemic", "Repeat CT, call neurosurgery"], "fb-s"], ["Herniating now", ["Brief hyperventilation as a bridge", "Hyperosmolar dose at once", "Theatre, EVD or decompression"], "fb-d"]], y = 6, o = "";
    rows.forEach(function (r, i) { var h = 34 + r[1].length * 17; o += '<rect x="' + (6 + i * 10) + '" y="' + y + '" width="' + (348 - i * 20) + '" height="' + h + '" rx="8" class="' + r[2] + '"/>' + t(180, y + 21, r[0], "ftb" + (i === 2 ? " on" : ""), "middle"); r[1].forEach(function (l, k) { o += t(180, y + 39 + k * 17, l, "ft" + (i === 2 ? " on" : ""), "middle"); }); y += h; if (i < 2) { o += arrow(180, y, 180, y + 16); y += 16; } });
    return svg(y + 6, o, "Three steps for raised intracranial pressure: baseline care, hyperosmolar therapy in an ICP crisis, and hyperventilation with surgery for herniation.");
  })();

  var shock = (function () {
    var rows = [["Cold septic", "Cool, slow refill. Weak, narrow pulse", "Epinephrine"], ["Warm septic", "Warm, flash refill. Bounding, wide pulse", "Norepinephrine"], ["Cardiogenic", "Cool, big liver, gallop. Weak pulse", "Milrinone ± epinephrine"], ["Obstructive", "Cool, high JVP. Weak pulse, paradoxus", "Relieve the cause"], ["Hypovolaemic", "Cool, dry. Weak, narrow pulse", "Volume or blood"]], o = "";
    rows.forEach(function (r, i) { var y = 18 + i * 50; if (i) o += p("M6 " + (y - 18) + "H354", "fgl"); o += t(6, y, r[0], "ftb") + t(354, y, r[2], "ftb", "end") + t(6, y + 19, r[1]); });
    return svg(246, o, "Shock phenotypes at the bedside: skin and pulse, and the first treatment, for cold septic, warm septic, cardiogenic, obstructive and hypovolaemic shock.");
  })();

  var ecmo = (function () {
    function circ(x, va) {
      var o = p("M" + (x + 30) + " 52C" + (x + 18) + " 40 " + (x + 28) + " 22 " + (x + 46) + " 30C" + (x + 62) + " 18 " + (x + 78) + " 34 " + (x + 72) + " 54C" + (x + 68) + " 72 " + (x + 56) + " 82 " + (x + 50) + " 92C" + (x + 44) + " 80 " + (x + 34) + " 68 " + (x + 30) + " 52Z", "fbody") + p("M" + (x + 50) + " 32V88", "fl");
      o += p("M" + (x + 40) + " 48H" + (x + 8) + "V150H" + (x + 34), "fven") + '<circle cx="' + (x + 48) + '" cy="150" r="14" class="fb"/>' + t(x + 48, 154, "P", "ftb", "middle") + p("M" + (x + 62) + " 150H" + (x + 90), "fven") + '<rect x="' + (x + 90) + '" y="134" width="46" height="32" rx="6" class="fb"/>' + t(x + 113, 154, "Oxy", "ftb", "middle");
      o += va ? p("M" + (x + 136) + " 150H" + (x + 152) + "V20H" + (x + 66) + "V30", "fart") : p("M" + (x + 136) + " 150H" + (x + 152) + "V112H" + (x + 22) + "V60H" + (x + 40), "fart");
      return o;
    }
    return svg(236, circ(6, false) + circ(192, true) + t(84, 190, "VV", "ftb", "middle") + t(84, 208, "Lungs only", "ft", "middle") + t(84, 225, "Returns to right atrium", "ft", "middle") + t(272, 190, "VA", "ftb", "middle") + t(272, 208, "Heart, or heart and lungs", "ft", "middle") + t(272, 225, "Returns to aorta", "ft", "middle"), "ECMO circuits. VV drains and returns to the right atrium and supports the lungs. VA returns to the aorta and supports heart and lungs.");
  })();

  var capno = (function () {
    function wave(kind) { return function (m) { var x = (m % 600) / 600; if (kind === "flat") return m < 1300 ? Math.max(0, (0.35 - Math.floor(m / 600) * 0.15) * (x > 0.25 && x < 0.6 ? 1 : 0)) : 0; if (x < 0.2 || x > 0.8) return 0; var u = (x - 0.2) / 0.6; if (kind === "shark") return Math.min(1, Math.pow(u, 0.75)) * (u > 0.97 ? (1 - u) / 0.03 : 1); var top = u < 0.1 ? u / 0.1 * 0.9 : u > 0.94 ? (1 - u) / 0.06 : 0.9 + 0.1 * u; return kind === "rosc" ? top * (m < 1200 ? 0.28 : 0.95) : top; }; }
    var s = strips([["Normal", "square, flat plateau", wave("n"), 38, 76, "Tube in trachea, good ventilation."], ["Shark fin", "sloping plateau", wave("shark"), 38, 76, "Bronchospasm or a partly blocked tube."], ["Lost trace", "falls to zero", wave("flat"), 60, 76, "Oesophageal, displaced or disconnected: act now."], ["Sudden rise in CPR", "possible ROSC", wave("rosc"), 38, 76, "Finish the cycle, then check for a pulse."]]);
    return svg(s[1], s[0], "Four capnography traces: normal, shark fin in bronchospasm, loss of trace when the tube is out, and a sudden rise during CPR suggesting return of circulation.");
  })();

  function fromStrips(list, label) { var s = strips(list); return svg(s[1], s[0], label); }
  var svt = fromStrips([
    ["Sinus tachycardia", "varies, usually < 220 in infants", train(360, { p: 0.16, pr: 95, t: 0.2, tt: 165, tw: 26 }, 100), 32, 66, "P before every QRS. Rate changes with fever, pain, crying."],
    ["SVT", "fixed, often > 220 in infants", train(250, { p: 0, t: 0.16, tt: 125, tw: 22 }, 60), 32, 66, "No visible P waves. Abrupt start, rate does not vary."],
    ["Ventricular tachycardia", "wide QRS", vt, 20, 56, "Treat wide complex tachycardia as VT until proven otherwise."],
    ["Ventricular fibrillation", "no output", vf, 24, 56, "Shock now."]], "Rhythm strips comparing sinus tachycardia, SVT, ventricular tachycardia and ventricular fibrillation.");
  var jetf = fromStrips([
    ["Junctional ectopic tachycardia", "narrow, V faster than A", jet, 32, 66, "P waves march slower than the QRS: AV dissociation."],
    ["Sinus rhythm for comparison", "P before every QRS", train(520, { p: 0.16, pr: 120, tt: 200 }, 200), 32, 66, "An atrial wire recording makes the P waves obvious."]], "Rhythm strips of junctional ectopic tachycardia with AV dissociation, and sinus rhythm.");
  var block = fromStrips([
    ["Sinus bradycardia", "every P conducts", train(1000, { pr: 160 }, 300), 32, 66, "Think hypoxia first."],
    ["Complete heart block", "P and QRS unrelated", chb, 32, 66, "Regular P waves march through a slow, regular QRS."]], "Rhythm strips of sinus bradycardia and complete heart block.");
  var kecg = fromStrips([
    ["Normal", "", kstrip({}), 32, 66, "Potassium 3.5–5.0 mmol/L."],
    ["Peaked T", "early", kstrip({ t: 0.75, tw: 22 }), 32, 66, "Tall, narrow, symmetrical T waves."],
    ["Wide QRS, flat P", "give calcium now", kstrip({ p: 0.04, pr: 200, w: 2.4, r: 0.8, t: 0.7, tt: 250, tw: 34 }), 32, 66, "PR lengthens, P fades, QRS widens."],
    ["Sine wave", "arrest is next", function (m) { return 0.8 * Math.sin(m / 620 * 2 * Math.PI); }, 24, 56, "QRS and T merge."]], "ECG changes as potassium rises: peaked T waves, then a wide QRS with flat P waves, then a sine wave. Levels vary between patients.");

  var burns = (function () {
    function body(cx, hr, tw, th, lw, lh) { // front outline
      var top = 14 + hr * 2, o = '<circle cx="' + cx + '" cy="' + (14 + hr) + '" r="' + hr + '" class="fbody"/>';
      o += '<rect x="' + (cx - tw / 2) + '" y="' + (top + 4) + '" width="' + tw + '" height="' + th + '" rx="8" class="fbody"/>';
      o += '<rect x="' + (cx - tw / 2 - 15) + '" y="' + (top + 6) + '" width="12" height="' + (th + 6) + '" rx="6" class="fbody"/><rect x="' + (cx + tw / 2 + 3) + '" y="' + (top + 6) + '" width="12" height="' + (th + 6) + '" rx="6" class="fbody"/>';
      o += '<rect x="' + (cx - lw - 2) + '" y="' + (top + th + 8) + '" width="' + lw + '" height="' + lh + '" rx="7" class="fbody"/><rect x="' + (cx + 2) + '" y="' + (top + th + 8) + '" width="' + lw + '" height="' + lh + '" rx="7" class="fbody"/>';
      return [o, 14 + hr, top + 4 + th / 2, top + th + 8 + lh / 2];
    }
    var a = body(92, 28, 50, 62, 21, 52), b = body(262, 21, 54, 70, 23, 82), o = a[0] + b[0];
    o += t(92, a[1] + 5, "18%", "ftb", "middle") + t(92, a[2] + 5, "36%", "ftb", "middle") + t(79, a[3] + 5, "14", "ftb", "middle") + t(106, a[3] + 5, "14", "ftb", "middle") + t(28, a[2], "9", "ftb", "middle") + t(156, a[2], "9", "ftb", "middle");
    o += t(262, b[1] + 5, "10%", "ftb", "middle") + t(262, b[2] + 5, "36%", "ftb", "middle") + t(248, b[3] + 5, "18", "ftb", "middle") + t(277, b[3] + 5, "18", "ftb", "middle") + t(200, b[2], "9", "ftb", "middle") + t(326, b[2], "9", "ftb", "middle");
    o += t(92, 256, "Infant", "ftb", "middle") + t(262, 256, "About 10 years", "ftb", "middle") + t(180, 280, "Front and back together. Count partial and full thickness only.", "fts", "middle") + t(180, 296, "The child’s palm with fingers is about 1%.", "fts", "middle");
    return svg(304, o, "Body surface area by region, front and back combined. Infant: head 18 percent, trunk 36, each arm 9, each leg 14. About ten years: head 10, trunk 36, each arm 9, each leg 18.");
  })();

  var rumack = (function () {
    var x = function (h) { return 44 + (h - 4) / 20 * 300; }, y = function (c) { return 20 + (Math.log(300) - Math.log(c)) / (Math.log(300) - Math.log(3)) * 210; };
    var o = ""; [4, 8, 12, 16, 20, 24].forEach(function (h) { o += p("M" + x(h) + " 20V230", "fgl") + t(x(h), 248, h, "fts", "middle"); });
    [5, 10, 20, 50, 100, 150, 300].forEach(function (c) { o += p("M44 " + y(c) + "H344", "fgl") + t(38, y(c) + 4, c, "fts", "end"); });
    var c24 = 150 * Math.pow(0.5, 5);
    o += p("M" + x(4) + " " + y(150) + "L" + x(24) + " " + y(c24) + "V20H" + x(4) + "Z", "fz2l") + p("M" + x(4) + " " + y(150) + "L" + x(24) + " " + y(c24), "fd");
    o += t(x(14.4), y(110), "Treat with acetylcysteine", "ftb", "middle") + t(x(9), y(9), "Below the line", "ft", "middle") + t(194, 268, "Hours since a single ingestion", "fts", "middle") + t(6, 12, "Paracetamol level, mg/L (µg/mL)", "fts");
    return svg(276, o, "Paracetamol treatment nomogram: the treatment line starts at 150 milligrams per litre at 4 hours and halves every 4 hours to 4.7 at 24 hours.");
  })();

  var A = "AHA/AAP PALS 2025", list = {
    arrest: ["Cardiac arrest sequence", arrest, ["cardiac-arrest"], "Redrawn from the sequence in " + A + "."],
    status: ["Status epilepticus clock", status, ["status-epilepticus"], "Times count from seizure onset."],
    palsy: ["Stroke or Bell palsy", palsy, ["peds-stroke"], "Ask the child to raise both eyebrows. The weak side is on the right of each drawing."],
    needle: ["Needle decompression sites", needle, ["tension-pneumothorax"], "Schematic, not to scale."],
    pards: ["pARDS severity and limits", pards, ["pards"], "PALICC-2, 2023."],
    dka: ["DKA: potassium and timing", dka, ["dka"], "ISPAD 2022 thresholds; some units hold insulin below 3.3–3.5 mmol/L."],
    airway: ["Croup and epiglottitis on film", airway, ["upper-airway", "bacterial-tracheitis"], "Do not send a child with suspected epiglottitis for a film."],
    icp: ["Raised ICP, step by step", icp, ["severe-tbi", "vp-shunt-emergencies"], ""],
    shock: ["Which shock is this?", shock, ["undifferentiated-shock", "septic-shock", "cardiogenic-shock"], "Phenotypes overlap and change; echo settles it."],
    svt: ["Fast rhythms", svt, ["svt"], "Synthetic traces for pattern recognition."],
    jet: ["Recognising JET", jetf, ["postop-jet"], "Synthetic traces."],
    block: ["Slow rhythms", block, ["bradycardia-block"], "Synthetic traces."],
    kecg: ["ECG as potassium rises", kecg, ["hyperkalemia", "tumor-lysis"], "Synthetic traces. ECG changes do not track the level reliably."],
    capno: ["Reading capnography", capno, ["rsi-airway", "status-asthmaticus"], "Synthetic traces."],
    burns: ["Surface area by age", burns, ["burns"], "Modified rule of nines. The calculator uses the exact Lund–Browder chart."],
    ecmo: ["VV and VA ECMO", ecmo, ["ecmo"], "P, pump. Oxy, oxygenator. Schematic."],
    rumack: ["Paracetamol treatment line", rumack, ["poisoned-child", "high-risk-poisonings"], "150 mg/L line at 4 h. Not valid for staggered or unknown-time ingestion."]
  };
  return Object.keys(list).map(function (k) { var f = list[k]; return { id: k, title: f[0], svg: f[1], ids: f[2], note: f[3] }; });
})();
