"use strict";
/* Original line figures, drawn for this app. Colours come from CSS so they follow light and dark mode.
   Every number shown restates the pathway text of the page it sits on. */
var FIGURES = (function () {
  function t(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="' + (c || "ft") + '"' + (a ? ' text-anchor="' + a + '"' : "") + ">" + s + "</text>"; }
  function p(d, c) { return '<path d="' + d + '" class="' + c + '"/>'; }
  function svg(h, body, label, w) { return '<svg viewBox="' + (w || "0 0 360") + " " + h + '" role="img" aria-label="' + label + '" preserveAspectRatio="xMidYMid meet">' + body + "</svg>"; }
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
  // ECG paper: 1 small square = 40 ms (5.6 units), 1 large square = 200 ms (28 units).
  function paper(x, y, w, h) {
    var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="#fff7f5"/>', a = "", b = "", i;
    for (i = 1; i * 5.6 < w; i++) (i % 5 ? a += "M" + (x + i * 5.6).toFixed(1) + " " + y + "v" + h : b += "M" + (x + i * 5.6).toFixed(1) + " " + y + "v" + h);
    for (i = 1; i * 5.6 < h; i++) (i % 5 ? a += "M" + x + " " + (y + i * 5.6).toFixed(1) + "h" + w : b += "M" + x + " " + (y + i * 5.6).toFixed(1) + "h" + w);
    return o + '<path d="' + a + '" stroke="#f7d5cf" stroke-width=".6" fill="none"/><path d="' + b + '" stroke="#eeaaa1" stroke-width=".8" fill="none"/><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="5" fill="none" stroke="#e3a39a"/>';
  }
  function monitor(x, y, w, h) {
    var o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="#0c1417"/>';
    [["40", 13], ["0", h - 7]].forEach(function (k) { o += '<path d="M' + (x + 24) + " " + (y + k[1]) + "H" + (x + w - 6) + '" stroke="#2c4148" stroke-dasharray="2 4"/><text x="' + (x + 19) + '" y="' + (y + k[1] + 4) + '" class="fmn" text-anchor="end">' + k[0] + "</text>"; });
    return o;
  }
  function strips(list, mon) {
    var y = 0, o = "";
    list.forEach(function (s) {
      o += t(12, y + 16, s[0], "ftb") + t(348, y + 16, s[1], "fts", "end");
      if (mon) { var d = trace(s[2], 38, y + 73, 302, 2400, 38, "fcap"), area = d.match(/ d="([^"]+)"/)[1]; o += monitor(12, y + 24, 336, 56) + '<path d="' + area + "V" + (y + 73) + "H38Z" + '" fill="#f4c542" opacity=".16"/>' + d; }
      else o += paper(12, y + 24, 336, 56) + trace(s[2], 12, y + (s[4] || 64), 336, 2400, s[3] || 30);
      o += t(12, y + 97, s[5], "fts");
      y += 116;
    });
    return [o, y - 10];
  }
  var vf = function (m) { return 0.55 * Math.sin(m / 31) * Math.sin(m / 410 + 1) + 0.38 * Math.sin(m / 47 + 2) + 0.22 * Math.sin(m / 19 + Math.sin(m / 300)); };
  var vt = function (m) { return 0.95 * Math.sin(m / 330 * 2 * Math.PI) + 0.25 * Math.sin(m / 330 * 4 * Math.PI + 0.9); };
  var jet = function (m) { var y = train(300, { p: 0, t: 0.18, tt: 150, tw: 26 }, 60)(m); for (var k = -1; k < 7; k++) y += g(m, 40 + k * 430, 16, 0.2); return y; };
  var chb = function (m) { var y = train(1050, { p: 0 }, 260)(m); for (var k = 0; k < 6; k++) y += g(m, 90 + k * 440, 18, 0.18); return y; };

  function kstrip(o, off) { return train(800, o, off || 380); }

  var arrest = (function () {
    var L = 4, R = 184, W = 172, bolt = function (x, y) { return '<path d="M' + (x + 6) + " " + y + "l-7 10h5l-2 8 8 -11h-5l2 -7z" + '" fill="#ffd84d"/>'; };
    function mini(x, y, name, fn, amp) { return '<rect x="' + x + '" y="' + y + '" width="' + W + '" height="66" rx="8" class="fb"/>' + t(x + W / 2, y + 17, name, "ftb", "middle") + paper(x + 8, y + 26, 156, 32) + trace(fn, x + 8, y + 42, 156, 2000, amp); }
    var cx1 = L + W / 2, cx2 = R + W / 2, o = box(80, 4, 200, 42, ["Start CPR", "100% oxygen, attach monitor"]) + arrow(180, 46, 180, 60) + box(108, 60, 144, 30, ["Shockable rhythm?"], "fb-s");
    o += p("M108 75H" + cx1 + "V96", "fl") + arrow(cx1, 90, cx1, 104) + p("M252 75H" + cx2 + "V96", "fl") + arrow(cx2, 90, cx2, 104) + t(82, 70, "Yes", "ftb", "end") + t(278, 70, "No", "ftb");
    o += mini(L, 104, "VF / pulseless VT", vf, 11) + mini(R, 104, "Asystole / PEA", function (m) { return 0.12 * Math.sin(m / 260) + 0.06 * Math.sin(m / 90); }, 12);
    o += arrow(cx1, 170, cx1, 184) + box(L, 184, W, 32, ["Shock 2 J/kg"], "fb-d") + bolt(L + 14, 191) + arrow(cx1, 216, cx1, 230) + box(L, 230, W, 42, ["CPR 2 min", "IV or IO access"]) + arrow(cx1, 272, cx1, 286) + box(L, 286, W, 32, ["Shock 4 J/kg"], "fb-d") + bolt(L + 14, 293) + arrow(cx1, 318, cx1, 332) + box(L, 332, W, 58, ["CPR 2 min", "Epinephrine, then", "every 3–5 min"]);
    o += arrow(cx1, 390, cx1, 404) + box(L, 404, W, 42, ["Shock 4–10 J/kg", "not above adult dose"], "fb-d") + bolt(L + 9, 416) + arrow(cx1, 446, cx1, 460) + box(L, 460, W, 42, ["CPR 2 min", "Amiodarone or lidocaine"]);
    o += arrow(cx2, 170, cx2, 184) + box(R, 184, W, 32, ["Epinephrine now"], "fb-a") + arrow(cx2, 216, cx2, 230) + box(R, 230, W, 58, ["CPR 2 min", "Repeat every 3–5 min", "Airway, capnography"]) + arrow(cx2, 288, cx2, 302) + box(R, 302, W, 42, ["CPR 2 min", "Treat reversible causes"]) + arrow(cx2, 344, cx2, 358);
    o += '<rect x="' + R + '" y="358" width="' + W + '" height="144" rx="8" class="fb-s"/>' + t(R + 14, 382, "Every 2 minutes", "ftb"); [["Check the rhythm"], ["Swap the compressor"], ["Shockable: go left"], ["Not shockable: CPR"], ["Pulse: post-arrest care"]].forEach(function (l, i) { o += '<circle cx="' + (R + 17) + '" cy="' + (399.5 + i * 21) + '" r="2.5" class="fdot-a"/>' + t(R + 27, 404 + i * 21, l[0]); });
    return svg(506, o, "Paediatric cardiac arrest: the shockable branch gives shocks at 2 then 4 joules per kilogram, epinephrine after the second shock and amiodarone or lidocaine after the third. The non-shockable branch gives epinephrine immediately.");
  })();

  var status = (function () {
    var rows = [[0, "Stabilise", ["Airway, O₂, glucose, IV access", "Note the start time"], "var(--ink2)"], [5, "Benzodiazepine", ["Lorazepam 0.1 mg/kg IV, or", "midazolam 0.2 mg/kg IM or IN", "Repeat once after 5–10 min"], "var(--acc)"], [20, "One second-line agent", ["Levetiracetam 60 mg/kg, or", "fosphenytoin 20 mg PE/kg, or", "valproate 20–40 mg/kg"], "var(--acc)"], [40, "Refractory", ["RSI, midazolam infusion,", "continuous EEG"], "var(--red)"]];
    var o = p("M32 34V328", "faxis");
    rows.forEach(function (r, i) {
      var y = 34 + i * 98, a = r[0] / 60 * 2 * Math.PI, x2 = 32 + 21 * Math.sin(a), y2 = y - 21 * Math.cos(a), k;
      o += '<circle cx="32" cy="' + y + '" r="28" class="fdial"/>'; if (r[0]) o += '<path d="M32 ' + y + "V" + (y - 21) + "A21 21 0 " + (r[0] > 30 ? 1 : 0) + " 1 " + x2.toFixed(1) + " " + y2.toFixed(1) + 'Z" style="fill:' + r[3] + '" opacity=".9"/>';
      for (k = 0; k < 12; k++) o += '<path d="M32 ' + (y - 27) + "v" + (k % 3 ? 2.5 : 4.5) + '" class="fl" transform="rotate(' + k * 30 + " 32 " + y + ')"/>';
      o += '<path d="M32 ' + y + "L" + x2.toFixed(1) + " " + y2.toFixed(1) + '" class="fl2"/><circle cx="32" cy="' + y + '" r="2.500" class="fink"/>';
      o += t(76, y - 15, r[0] + " min", "fts") + t(76, y + 3, r[1], "ftb"); r[2].forEach(function (l, n) { o += t(76, y + 20 + n * 16, l); });
    });
    return svg(382, o, "Status epilepticus timeline: stabilise at 0 minutes, benzodiazepine at 5, second-line agent at 20, anaesthesia by 40 minutes.");
  })();

  var pards = (function () {
    function bar(y, name, a, b, max) {
      var x = function (v) { return 12 + 336 * v / max; };
      return t(12, y, name, "ftb") + '<rect x="12" y="' + (y + 10) + '" width="' + (x(a) - 12) + '" height="26" class="fz0"/><rect x="' + x(a) + '" y="' + (y + 10) + '" width="' + (x(b) - x(a)) + '" height="26" class="fz1"/><rect x="' + x(b) + '" y="' + (y + 10) + '" width="' + (348 - x(b)) + '" height="26" class="fz2"/>' + t((x(a) + x(b)) / 2, y + 28, "Mild / moderate", "ft", "middle") + t((x(b) + 348) / 2, y + 28, "Severe", "ft on", "middle") + t(x(a), y + 52, a, "ftb", "middle") + t(x(b), y + 52, b, "ftb", "middle");
    }
    function alv(cx, bad) { // one alveolus with its capillary
      var d = "M" + (cx - 13) + " 8V26C" + (cx - 62) + " 30 " + (cx - 60) + " 98 " + cx + " 98C" + (cx + 60) + " 98 " + (cx + 62) + " 30 " + (cx + 13) + " 26V8", k, s = '<path d="' + d + '" fill="' + (bad ? "#f3c9bf" : "#e3f1f6") + '" stroke="' + (bad ? "#c56b5c" : "#d99a8c") + '" stroke-width="' + (bad ? 8 : 3.5) + '" stroke-linejoin="round"/>';
      if (bad) { s += '<path d="M' + (cx - 41) + " 62C" + (cx - 26) + " 55 " + (cx - 12) + " 69 " + (cx + 6) + " 61S" + (cx + 32) + " 57 " + (cx + 41) + " 62C" + (cx + 40) + " 84 " + (cx + 22) + " 93 " + cx + " 93S" + (cx - 40) + " 84 " + (cx - 41) + ' 62Z" fill="#e08d79" opacity=".75"/><path d="M' + (cx - 42) + " 54C" + (cx - 44) + " 78 " + (cx - 24) + " 91 " + cx + ' 91" fill="none" stroke="#a03f5e" stroke-width="3" stroke-dasharray="9 4"/>'; [[-20, 74], [14, 80], [24, 70], [-4, 72]].forEach(function (c) { s += '<circle cx="' + (cx + c[0]) + '" cy="' + c[1] + '" r="4.500" fill="#7d5aa6"/><circle cx="' + (cx + c[0] + 1) + '" cy="' + (c[1] - 1) + '" r="1.800" fill="#c9b5e0"/>'; }); }
      s += '<path d="M' + (cx - 66) + " 88C" + (cx - 40) + " 116 " + (cx + 40) + " 116 " + (cx + 66) + ' 88" fill="none" stroke="#c8453c" stroke-width="11" stroke-linecap="round"/>'; for (k = -2; k < 3; k++) s += '<ellipse cx="' + (cx + k * 22) + '" cy="' + (108.5 - k * k * 2.6) + '" rx="5" ry="3" fill="#8e1f19" transform="rotate(' + -k * 14 + " " + (cx + k * 22) + " " + (108.5 - k * k * 2.6) + ')"/>';
      return s + t(cx, 136, bad ? "Injured: flooded, stiff" : "Healthy: thin and dry", "ft", "middle");
    }
    var o = alv(96, false) + alv(264, true) + '<g transform="translate(0 152)">' + bar(18, "Oxygenation index (OI)", 4, 16, 28) + bar(94, "Saturation index (OSI), SpO₂ 97% or less", 5, 12, 21) + t(12, 176, "Ventilator limits", "ftb");
    [["Tidal volume", "6–8 mL/kg (4–6 if pressure-limited)"], ["Plateau", "28 cmH₂O or less"], ["Driving pressure", "15 cmH₂O or less"], ["pH", "7.20 or more"]].forEach(function (r, i) { var y = 198 + i * 24; o += p("M12 " + (y + 8) + "H348", "fgl") + t(12, y, r[0]) + t(348, y, r[1], "ftb", "end"); });
    return svg(438, o + "</g>", "A healthy and an injured alveolus. PALICC-2 severity: OI 4 to under 16 is mild or moderate, 16 or more is severe. OSI 5 to under 12 is mild or moderate, 12 or more is severe.", "11 0 338");
  })();

  var dka = (function () {
    var o = '<clipPath id="tb"><path d="M18 30H52V206A17 17 0 0 1 18 206Z"/></clipPath><g clip-path="url(#tb)"><rect x="14" y="30" width="44" height="200" fill="#f6eedc"/><rect x="14" y="44" width="44" height="62" fill="#d9a441"/><rect x="14" y="106" width="44" height="58" fill="#2f8a68"/><rect x="14" y="164" width="44" height="64" fill="#b3261e"/><rect x="23" y="34" width="6" height="180" rx="3" fill="#fff" opacity=".4"/></g><path d="M18 30V206A17 17 0 0 0 52 206V30" fill="none" stroke="#71828a" stroke-width="2"/><rect x="13" y="14" width="44" height="18" rx="4" fill="#8a4fa3"/><rect x="13" y="26" width="44" height="6" rx="2" fill="#6f3c86"/>';
    o += t(66, 24, "Serum potassium, mmol/L", "fts") + p("M52 106H104M52 164H104", "fl") + t(66, 102, "5.5", "ftb") + t(66, 160, "3.0", "ftb");
    [[64, "Above 5.5: start insulin", "No K⁺ until it falls and", "the child passes urine"], [126, "3.0–5.5: start insulin", "Add K⁺ 40 mmol/L to fluids", ""], [186, "Below 3.0: hold insulin", "Replace K⁺ first, ECG on", ""]].forEach(function (r) { o += t(112, r[0], r[1], "ftb") + t(112, r[0] + 17, r[2]) + t(112, r[0] + 33, r[3]); });
    o += t(12, 254, "Order of treatment", "ftb") + p("M20 290H340", "faxis");
    [[20, "0 h", "Fluid bolus", "10–20 mL/kg", "start", 12], [180, "1 h", "Insulin", "0.05–0.1 U/kg/h", "middle", 180], [340, "24–48 h", "Deficit replaced", "evenly", "end", 348]].forEach(function (r) { o += '<circle cx="' + r[0] + '" cy="290" r="6" class="fdot-a"/>' + t(r[5], 277, r[1], "ftb", r[4]) + t(r[5], 312, r[2], "ft", r[4]) + t(r[5], 329, r[3], "ft", r[4]); });
    return svg(336, o, "DKA: below 3.0 mmol/L potassium hold insulin and replace potassium; 3.0 to 5.5 start insulin with 40 mmol/L potassium; above 5.5 start insulin without potassium.", "11 0 338");
  })();

  var icp = (function () {
    function brain(y, n) { // coronal section: 0 normal, 1 bleed with shift, 2 herniating
      var sh = n ? 5 : 0, o = '<g transform="translate(58 ' + y + ')"><path d="M-46 30C-58 -4 -36 -44 0 -44S58 -4 46 30C40 42 24 44 14 46L12 60H-12L-14 46C-24 44 -40 42 -46 30Z" fill="#efe2c6" stroke="#a58560" stroke-width="1.300"/><path d="M-40 26C-50 -4 -32 -37 0 -37S50 -4 40 26C34 36 20 37 9 38L8 60H-8L-9 38C-20 37 -34 36 -40 26Z" fill="#cfe3ea"/>';
      function hemi(s) { var k = n * 2, sq = n && s < 0 ? 0.94 : 1; return '<g transform="translate(' + (s > 0 ? sh * 0.2 : -sh) + ' 0) scale(' + s * sq + ' 1)"><path d="M1.500 -33C22 -36 40 -20 42 2C43 20 34 29 22 28C12 27 6 22 1.500 20Z" fill="#e6a59b" stroke="#b86f66" stroke-width="1.200"/><path d="M12 -34q-2 7 4 9M26 -28q-6 5 -1 10M36 -17q-8 1 -7 8M42 -2q-9 -3 -11 5M40 13q-8 -5 -12 2M27 27q-1 -8 -8 -8" fill="none" stroke="#b86f66" stroke-width="1.300" stroke-linecap="round"/><path d="M3 -8C10 -12 14 -8 12 -3C10 2 6 3 3 3Z" fill="#5c8fa8" transform="translate(' + (n ? 1 : 0) + ' 0) scale(' + (n ? (s > 0 ? 0.55 : 1.05) : 1) + ')"/></g>'; }
      o += hemi(-1) + hemi(1);
      if (n) o += '<path d="M31 -23C46 -14 49 8 39 22C28 12 24 -8 31 -23Z" fill="#8e1f19"/><path d="M' + -sh + " -34Q" + (-sh - 5) + " -6 " + -sh + ' 20" stroke="#fff" stroke-width="1.500" fill="none" stroke-dasharray="3 3"/>';
      o += '<path d="M-7 21H7L6 58H-6Z" fill="#dc9287" stroke="#b86f66" stroke-width="1.200"' + (n > 1 ? ' transform="translate(-4 0)"' : "") + '/><path d="M-40 28Q-22 32 -10 26M40 28Q22 32 10 26" stroke="#7d5c3f" stroke-width="2.200" fill="none"/>';
      if (n > 1) o += '<path d="M20 24C12 26 5 32 5 41C12 42 20 36 26 28Z" fill="#c7695e" stroke="#8e1f19" stroke-width="1.200"/><path d="M26 6C24 16 18 24 13 31" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M26 6C24 16 18 24 13 31M12 23L12.500 32L21 30" stroke="#b3261e" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      return o + "</g>";
    }
    var rows = [["Every child", ["Head up 30°, midline, loose ties", "PaCO₂ 35–40 mmHg, no hypoxia", "SBP above 70 + 2 × age", "Sedate, no pain, no fever"]], ["ICP crisis", ["3% saline 2–5 mL/kg, or mannitol", "0.25–1 g/kg if euvolaemic", "Repeat CT, call neurosurgery"]], ["Herniating now", ["Brief hyperventilation as a bridge", "Hyperosmolar dose at once", "Theatre, EVD or decompression"]]], o = "";
    rows.forEach(function (r, i) { var y = i * 124; if (i) o += p("M4 " + (y - 2) + "H356", "fgl"); o += brain(y + 54, i) + t(126, y + 24, r[0], "ftb" + (i === 2 ? " fr" : "")); r[1].forEach(function (l, k) { o += t(126, y + 44 + k * 18, l); }); });
    return svg(366, o, "Three stages of raised intracranial pressure, each with a coronal brain section. Baseline care; an ICP crisis with a bleed and midline shift, treated with hyperosmolar therapy; and uncal herniation, treated with brief hyperventilation and surgery.");
  })();

  var shock = (function () {
    var hp = "M-4 -13C4 -21 18 -17 20 -4C22 10 12 20 2 24C-12 18 -22 8 -21 -5C-20 -17 -11 -19 -4 -13Z";
    function vessel(ro, ri, c, low) { var o = '<circle r="' + ro + '" fill="#e8b3a6" stroke="#a9584b" stroke-width="1.300"/><circle r="' + ri + '" fill="' + (low ? "#fbeeea" : c) + '" stroke="#a9584b"/>'; if (low) o += '<path d="M' + -ri * 0.9 + " " + ri * 0.44 + "A" + ri + " " + ri + " 0 0 0 " + ri * 0.9 + " " + ri * 0.44 + 'Z" fill="' + c + '"/>'; return o; }
    function heart(f, k) { return '<g transform="scale(' + k + ')"><path d="' + hp + '" fill="' + f + '" stroke="#7d2420" stroke-width="1.300"/><path d="M-3 -13C-4 -22 4 -26 8 -20M7 -16C10 -24 16 -23 15 -16" stroke="#7d2420" stroke-width="3.500" fill="none"/><path d="M0 -8C4 2 4 10 2 18M3 2C8 4 11 8 12 11" stroke="#f3c1b6" stroke-width="1.300" fill="none"/></g>'; }
    var pic = [vessel(22, 6, "#a3221b"), vessel(24, 20, "#d8433b"), heart("#b98a86", 1.12) + '<path d="M-27 -8q-5 8 0 16M27 -8q5 8 0 16" class="fl"/>', '<circle r="27" fill="#d9b13b" opacity=".45" stroke="#8a6a12"/>' + heart("#c8483f", 0.78) + '<path d="M-37 0h8M37 0h-8M-32 -3l4 3l-4 3M32 -3l-4 3l4 3" class="fd2"/>', vessel(22, 16, "#c8322a", true)];
    var rows = [["Cold septic", "Squeezed vessels", "Cool, slow refill, narrow pulse", "Epinephrine"], ["Warm septic", "Open vessels", "Flash refill, bounding wide pulse", "Norepinephrine"], ["Cardiogenic", "Weak pump", "Cool, big liver, gallop", "Milrinone ± epinephrine"], ["Obstructive", "Squeezed heart", "Cool, high JVP, pulsus paradoxus", "Relieve the cause"], ["Hypovolaemic", "Empty tank", "Cool, dry, weak narrow pulse", "Volume or blood"]], o = "";
    rows.forEach(function (r, i) { var y = i * 76; if (i) o += p("M4 " + y + "H356", "fgl"); o += '<g transform="translate(42 ' + (y + 38) + ')">' + pic[i] + "</g>" + t(92, y + 23, r[0], "ftb") + t(354, y + 23, r[1], "fts", "end") + t(92, y + 42, r[2]) + t(92, y + 62, r[3], "ftb fg"); });
    return svg(382, o, "Shock phenotypes at the bedside, with the mechanism drawn, the signs, and the first treatment, for cold septic, warm septic, cardiogenic, obstructive and hypovolaemic shock.");
  })();

  var capno = (function () {
    function wave(kind) { return function (m) { var x = (m % 600) / 600; if (kind === "flat") return m < 1300 ? Math.max(0, (0.35 - Math.floor(m / 600) * 0.15) * (x > 0.25 && x < 0.6 ? 1 : 0)) : 0; if (x < 0.2 || x > 0.8) return 0; var u = (x - 0.2) / 0.6; if (kind === "shark") return Math.min(1, Math.pow(u, 0.75)) * (u > 0.97 ? (1 - u) / 0.03 : 1); var top = u < 0.1 ? u / 0.1 * 0.9 : u > 0.94 ? (1 - u) / 0.06 : 0.9 + 0.1 * u; return kind === "rosc" ? top * (m < 1200 ? 0.28 : 0.95) : top; }; }
    var s = strips([["Normal", "square, flat plateau", wave("n"), 38, 76, "Tube in trachea, good ventilation."], ["Shark fin", "sloping plateau", wave("shark"), 38, 76, "Bronchospasm or a partly blocked tube."], ["Lost trace", "falls to zero", wave("flat"), 60, 76, "Oesophageal, displaced or disconnected: act now."], ["Sudden rise in CPR", "possible ROSC", wave("rosc"), 38, 76, "Finish the cycle, then check for a pulse."]], true);
    return svg(s[1], s[0], "Four capnography traces: normal, shark fin in bronchospasm, loss of trace when the tube is out, and a sudden rise during CPR suggesting return of circulation.", "11 0 338");
  })();

  function fromStrips(list, label) { var s = strips(list); return svg(s[1], s[0], label, "11 0 338"); }
  var svt = fromStrips([
    ["Sinus tachycardia", "varies, usually < 220 in infants", train(360, { p: 0.16, pr: 95, t: 0.2, tt: 165, tw: 26 }, 100), 32, 66, "P before every QRS. Rate changes with fever, pain, crying."],
    ["SVT", "fixed, often > 220 in infants", train(250, { p: 0, t: 0.16, tt: 125, tw: 22 }, 60), 32, 66, "No visible P waves. Abrupt start, rate does not vary."],
    ["Ventricular tachycardia", "wide QRS", vt, 20, 56, "Treat as VT until proven otherwise."],
    ["Ventricular fibrillation", "no output", vf, 24, 56, "Shock now."]], "Rhythm strips comparing sinus tachycardia, SVT, ventricular tachycardia and ventricular fibrillation.");
  var jetf = fromStrips([
    ["JET", "narrow QRS, V faster than A", jet, 32, 66, "P waves march slower than the QRS: AV dissociation."],
    ["Sinus rhythm for comparison", "P before every QRS", train(520, { p: 0.16, pr: 120, tt: 200 }, 200), 32, 66, "An atrial wire recording makes the P waves obvious."]], "Rhythm strips of junctional ectopic tachycardia with AV dissociation, and sinus rhythm.");
  var block = fromStrips([
    ["Sinus bradycardia", "every P conducts", train(1000, { pr: 160 }, 300), 32, 66, "Think hypoxia first."],
    ["Complete heart block", "P and QRS unrelated", chb, 32, 66, "Regular P waves march through a slow, regular QRS."]], "Rhythm strips of sinus bradycardia and complete heart block.");
  var kecg = fromStrips([
    ["Normal", "", kstrip({}), 32, 66, "Potassium 3.5–5.0 mmol/L."],
    ["Peaked T", "early", kstrip({ t: 0.75, tw: 22 }), 32, 66, "Tall, narrow, symmetrical T waves."],
    ["Wide QRS, flat P", "give calcium now", kstrip({ p: 0.04, pr: 200, w: 2.4, r: 0.8, t: 0.7, tt: 250, tw: 34 }), 32, 66, "PR lengthens, P fades, QRS widens."],
    ["Sine wave", "arrest is next", function (m) { return 0.8 * Math.sin(m / 620 * 2 * Math.PI); }, 24, 56, "QRS and T merge."]], "ECG changes as potassium rises: peaked T waves, then a wide QRS with flat P waves, then a sine wave. Levels vary between patients.");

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
    palsy: ["Stroke or Bell palsy", ART.palsy, ["peds-stroke"], "Ask the child to raise both eyebrows, close the eyes tightly and smile."],
    needle: ["Needle decompression sites", ART.needle, ["tension-pneumothorax"], "Go in just above the lower rib of the space, then place a chest drain. Schematic, not to scale."],
    pards: ["pARDS severity and limits", pards, ["pards"], "PALICC-2, 2023."],
    dka: ["DKA: potassium and timing", dka, ["dka"], "ISPAD 2022 thresholds; some units hold insulin below 3.3–3.5 mmol/L."],
    airway: ["Croup and epiglottitis on film", ART.airway, ["upper-airway", "bacterial-tracheitis"], "Drawn, not real films. Do not send a child with suspected epiglottitis for a film."],
    icp: ["Raised ICP, step by step", icp, ["severe-tbi", "vp-shunt-emergencies"], ""],
    shock: ["Which shock is this?", shock, ["undifferentiated-shock", "septic-shock", "cardiogenic-shock"], "Green: where treatment starts. Phenotypes overlap and change; echo settles it."],
    svt: ["Fast rhythms", svt, ["svt"], "Synthetic traces for pattern recognition."],
    jet: ["Recognising JET", jetf, ["postop-jet"], "Synthetic traces."],
    block: ["Slow rhythms", block, ["bradycardia-block"], "Synthetic traces."],
    kecg: ["ECG as potassium rises", kecg, ["hyperkalemia", "tumor-lysis"], "Synthetic traces. ECG changes do not track the level reliably."],
    capno: ["Reading capnography", capno, ["rsi-airway", "status-asthmaticus"], "Synthetic traces."],
    burns: ["Surface area by age", ART.burns, ["burns"], "Front and back together, %. The child’s palm with fingers is about 1%. The calculator uses the exact Lund–Browder chart."],
    ecmo: ["VV and VA ECMO", ART.ecmo, ["ecmo"], "Blue, blood low in oxygen. Red, blood leaving the oxygenator. Cannula sites vary with age and centre."],
    rumack: ["Paracetamol treatment line", rumack, ["poisoned-child", "high-risk-poisonings"], "150 mg/L line at 4 h. Not valid for staggered or unknown-time ingestion."]
  };
  return Object.keys(list).map(function (k) { var f = list[k]; return { id: k, title: f[0], svg: f[1], ids: f[2], note: f[3] }; });
})();
