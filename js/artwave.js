"use strict";
/* Arterial line traces, computed. Heart: stroke volume pushed out over the ejection time. Vessels: three-element windkessel
   (resistance, compliance, characteristic impedance). Tubing: second-order system with a natural frequency and a damping ratio.
   The pressures printed on a card are read from its own trace. */
var ARTWAVE = (function () {
  var DT = 0.002, PV = 5;
  function qs(x, pk) { return x <= 0 || x >= 1 ? 0 : x < pk ? Math.sin(x / pk * Math.PI / 2) : Math.cos((x - pk) / (1 - pk) * Math.PI / 2); }
  /* o: hr, sv, R mmHg.s/mL, C mL/mmHg, te s, pk time of peak flow 0-1, z, back closing backflow, reg leak in diastole,
        k(i,t) factor for beat i, beats [[t,factor]], T s shown, stop, sho anacrotic dip, then f(P array) */
  function sim(o) {
    var hr = o.hr || 100, sv = o.sv || 36, R = o.R || 1.12, C = o.C || 0.75, te = o.te || 0.26, pk = o.pk || 0.26, z = o.z == null ? 0.11 : o.z, back = o.back == null ? 0.11 : o.back, warm = o.beats ? 0 : Math.ceil(9 * hr / 60) * 60 / hr, T = (o.T || 4) + warm, p = o.p0 || 60, out = [], bt = [], i, k = -1, rr = 60 / hr, area = 0, x;
    for (x = 0; x < 1; x += 0.01) area += qs(x, pk) * 0.01;
    if (o.beats) o.beats.forEach(function (b) { bt.push([b[0], b[1], b[2] || te]); }); else for (i = 0; i * rr < T; i++) bt.push([i * rr + (o.off || 0.06), o.k ? o.k(i, i * rr - warm) : 1, te]);
    for (i = 0; i <= Math.round(T / DT); i++) {
      var t = i * DT, q = 0, tb; while (k + 1 < bt.length && t >= bt[k + 1][0]) k++;
      if (k >= 0) { tb = t - bt[k][0]; var e = bt[k][2], u = tb / e, a = sv * bt[k][1] / (area * e); q = a * qs(u, pk); if (o.sho) q *= 1 - o.sho * Math.exp(-Math.pow((u - 0.42) / 0.1, 2)); if (tb > e && tb < e + 0.05) q -= a * back * 6 * Math.sin((tb - e) / 0.05 * Math.PI) * 0.5; if (o.reg && tb > e) q -= o.reg * Math.max(0, p - 12); }
      p += DT / C * (q - (p - PV) / (o.Rt ? o.Rt(t) : R)); out.push(p + z * q);
    }
    return out.slice(Math.round(warm / DT));
  }
  function tube(a, fn, ze, flush) { // second-order response; flush: [from, to] with the valve open
    var w = 2 * Math.PI * fn, y = a[0], v = 0, n = 4, h = DT / n; return a.map(function (p, i) { var t = i * DT, x = flush && t >= flush[0] && t < flush[1] ? 300 : p; for (var j = 0; j < n; j++) { v += h * (w * w * (x - y) - 2 * ze * w * v); y += h * v; } if (flush && t >= flush[0] && t < flush[1]) { y = 300; v = 0; } return y; });
  }
  function steady(a, f) { var l = a.length, d = f(a.concat(a, a)); return d.slice(l, 2 * l); }
  function lag(a, s) { var y = a[0]; return a.map(function (p) { return y += (p - y) * DT / s; }); }
  function mapv(a, f) { return a.map(f); }
  function nums(a) { var s = 0, hi = -1, lo = 999; a.forEach(function (p) { s += p; if (p > hi) hi = p; if (p < lo) lo = p; }); return [Math.round(hi), Math.round(lo), Math.round(s / a.length)]; }
  var BASE = { T: 1.2 }, base = function () { return sim(BASE); }, S = function (o) { return function () { return sim(o); }; };
  var insp = function (t, per) { var u = ((t % per) + per) % per / per; return u < 0.4; }, resp = function (per, dly) { return function (t) { return Math.sin(((t - dly) / per) * 2 * Math.PI); }; };
  var rp = resp(3, 0.05), sp = resp(3, -0.25);

  /* p: parts [trace fn, seconds, grey?, label]; num: false hides the reading; bands [[from,to]] from the start; m: badges [part, s into the part, mmHg from the trace, n]; line [mmHg, text] */
  var C = {
    normal: { chip: "Normal", h: "What each part tells you", p: [[S({ T: 1.3, hr: 92 }), 1.3, 0, ""]], m: [[0, 0.69, 24, 1], [0, 0.83, 13, 2], [0, 1.0, 14, 3], [0, 1.16, 14, 4]],
      n: ["**Upstroke:** strength of the left ventricle.", "**Peak and area under systole:** stroke volume.", "**Dicrotic notch:** the aortic valve closes.", "**Run-off:** vascular resistance. Steep and low when vessels are open."], x: "MAP is the average of the whole trace. It is the number least changed by damping or site." },
    over: { chip: "Overdamped", h: "Rounded, notch gone", p: [[base, 1.2, 1, "Normal"], [function () { return steady(sim({ T: 3.6 }), function (a) { return tube(a, 1.9, 1); }); }, 3.6, 0, "Overdamped"]], m: [[1, 0.86, 14, 1]],
      n: ["**Systolic reads low, diastolic high,** MAP about right. Bubble, clot, kink, soft tubing, loose tap, tip against the wall."], d: "Aspirate, then flush. Check taps, wrist and pressure bag. Use MAP and the cuff until it is fixed." },
    under: { chip: "Underdamped", h: "Tall spike and ringing", p: [[base, 1.2, 1, "Normal"], [function () { return steady(sim({ T: 3.6 }), function (a) { return tube(a, 6.6, 0.08); }); }, 3.6, 0, "Underdamped"]], m: [[1, 0.77, 14, 1]],
      n: ["**Systolic reads high, diastolic low,** MAP about right. Long or stiff tubing, extra taps, fast heart."], d: "Shorten the tubing and remove spare taps. Do not treat this systolic value." },
    flush: { chip: "Flush test", h: "Pull, let go, count the bounces", num: false, p: [[function () { return tube(sim({ T: 1.7, off: 0.75 }), 9, 0.32, [0.12, 0.42]); }, 1.7, 0, "Good"], [function () { return tube(steady(sim({ T: 1.8, off: 0.75 }), function (a) { return tube(a, 1.9, 1); }), 1.9, 1.25, [0.12, 0.42]); }, 1.8, 0, "Overdamped"], [function () { return tube(sim({ T: 1.8, off: 0.95 }), 7.5, 0.07, [0.12, 0.42]); }, 1.8, 0, "Underdamped"]], m: [[0, 0.64, -28, 1], [1, 0.84, 14, 2], [2, 1.0, 20, 3]],
      n: ["**1–2 bounces,** then the normal trace.", "**No bounce,** slow return.", "**Many bounces.**"], d: "Test after insertion, every shift, and whenever the shape or the numbers change." },
    level: { chip: "Wrong level", h: "Every number moves, the shape does not", p: [[base, 1.2, 1, "Level"], [function () { return mapv(sim({ T: 3.6 }), function (x) { return x + 15; }); }, 3.6, 0, "20 cm too low"]], m: [[1, 0.79, 14, 1]],
      n: ["**Transducer 20 cm too low adds 15 mmHg;** too high takes 15 away. 10 cm is 7.4 mmHg."], d: "Level at the mid-chest, right atrium height, and zero after every bed move. For CPP level at the tragus." },
    distal: { chip: "Foot or wrist", h: "Farther out: taller and thinner", p: [[function () { return sim({ T: 1.2, back: 0.05 }); }, 1.2, 1, "Aorta"], [function () { return steady(sim({ T: 3.6 }), function (a) { return tube(a, 3.5, 0.3); }); }, 3.6, 0, "Dorsalis pedis"]], m: [[1, 0.8, 14, 1], [1, 1.0, -14, 2]],
      n: ["**Systolic higher, diastolic lower,** MAP nearly the same.", "**The notch comes later.**"], d: "Follow MAP when you compare two sites or a line with a cuff." },

    ppv: { chip: "Ventilated, empty", h: "Beats swing with the ventilator", num: false, W: 6.6, bands: [[1.8, 3], [4.8, 6]], p: [[S({ T: 1.2, hr: 120, sv: 32 }), 1.2, 1, "Normal"], [function () { return sim({ T: 5.4, hr: 120, sv: 25, k: function (i, t) { return 1 + 0.27 * rp(t - 0.6); } }); }, 5.4, 0, "Pale band: ventilator breath"]], m: [[1, 1.64, 14, 1], [1, 2.64, 14, 2]],
      n: ["**Pulse pressure rises** with the ventilator breath,", "**then falls.** Variation = (largest − smallest) ÷ their average."], x: "In adults more than 12–13% predicts a response to fluid, with tidal volume 8 mL/kg or more, no own breaths and sinus rhythm. In children two systematic reviews did not find it reliable; variation in aortic flow on echo works better.", d: "Large swing with poor perfusion: small bolus, then look again." },
    paradox: { chip: "Pulsus paradoxus", h: "Systolic falls when the child breathes in", num: false, W: 6.6, bands: [[1.8, 3], [4.8, 6]], p: [[S({ T: 1.2, hr: 120, sv: 32 }), 1.2, 1, "Normal"], [function () { return sim({ T: 5.4, hr: 120, sv: 27, k: function (i, t) { return 1 - 0.34 * sp(t - 0.6); } }); }, 5.4, 0, "Pale band: own breath in"]], m: [[1, 1.19, 15, 1]],
      n: ["**Fall of more than 10 mmHg** in inspiration. Tamponade, severe asthma, tension pneumothorax, severe hypovolemia."], d: "Echo or chest ultrasound now. See **Cardiac tamponade**." },

    dilate: { chip: "Vasodilated", h: "Low notch, steep run-off", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 125, sv: 43, R: 0.5, back: 0.05, te: 0.22 }), 3.6, 0, "Warm shock"]], m: [[1, 1.0, -13, 1]],
      n: ["**Low diastolic, wide pulse pressure.** Warm sepsis, toxic shock, anaphylaxis, vasopressor stopped too early."], d: "Vasopressor. The heart muscle is fed in diastole, so a low diastolic is a danger. See **Septic shock**." },
    constrict: { chip: "Vasoconstricted", h: "High notch, narrow pulse pressure", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 125, sv: 21, R: 1.85, back: 0.1, te: 0.22 }), 3.6, 0, "Cold, tight vessels"]], m: [[1, 0.66, 15, 1]],
      n: ["**Slow run-off.** Cold shock, high vasopressor dose, pain, hypothermia. A normal BP can hide a low output."], d: "Look at refill, lactate, urine and echo, not only at BP." },
    hyper: { chip: "Hyperdynamic", h: "Fast upstroke, tall and wide", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 130, sv: 58, R: 0.58, te: 0.19, pk: 0.24 }), 3.6, 0, "High output"]], m: [[1, 0.6, 14, 1]],
      n: ["**High stroke volume, open vessels.** Fever, early sepsis, severe anemia, thyroid storm, arteriovenous fistula."] },
    empty: { chip: "Low volume", h: "Small, thin and fast", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 160, sv: 15, R: 1.4, te: 0.15 }), 3.6, 0, "Hypovolemia"]], m: [[1, 0.52, 14, 1]],
      n: ["**Small area under systole** with a fast heart: low stroke volume."], d: "Volume or blood. Tamponade and a weak heart also look small, so do an echo if unsure." },
    weak: { chip: "Weak heart", h: "Slow, sloping upstroke", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 130, sv: 19, R: 1.35, te: 0.27, pk: 0.58, z: 0.11 }), 3.6, 0, "Poor contractility"]], m: [[1, 0.49, 20, 1]],
      n: ["**Upstroke leans, peak is low and round.** Myocarditis, after bypass, ALCAPA."], d: "Inotrope, not only a vasopressor. Exclude overdamping with a flush test first." },

    runoff: { chip: "Run-off", h: "Bounding, very low diastolic", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 110, sv: 74, R: 0.8, reg: 1.5, back: 0, te: 0.25 }), 3.6, 0, "Aortic leak, duct or shunt"]], m: [[1, 1.13, -13, 1]],
      n: ["**Blood leaves the aorta in diastole,** so there is no clear notch. Aortic regurgitation, large PDA, BT shunt, truncus."], d: "Low diastolic puts the coronaries and the gut at risk." },
    as: { chip: "Aortic stenosis", h: "Slow rise, late small peak", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 100, sv: 22, R: 1.75, te: 0.36, pk: 0.68, sho: 0.45, z: 0.13 }), 3.6, 0, "Aortic stenosis"]], m: [[1, 0.75, -15, 1], [1, 0.95, 14, 2]],
      n: ["**Shoulder on the upstroke.**", "**Late, low peak** with a narrow pulse pressure."], d: "Avoid a fast heart, low BP and vasodilators." },
    coarc: { chip: "Coarctation", h: "Arm high, leg low and late", p: [[S({ T: 1.8, sv: 44, R: 1.3 }), 1.8, 1, "Right radial"], [function () { return steady(sim({ T: 3, sv: 44, R: 1.3 }), function (a) { return mapv(lag(lag(a, 0.07), 0.05), function (x) { return x - 32; }); }); }, 3, 0, "Femoral"]], m: [[1, 0.86, 14, 1]],
      n: ["**Femoral trace lower, later and rounded.** A stented or repaired arch can narrow again."], d: "Keep the main line in the right radial: it shows the pressure to the brain and coronaries." },
    altern: { chip: "Pulsus alternans", h: "Strong, weak, strong, weak", num: false, p: [[base, 1.2, 1, "Normal"], [S({ T: 4.2, sv: 28, k: function (i) { return i % 2 ? 0.62 : 1.2; } }), 4.2, 0, "Failing left ventricle"]], m: [[1, 0.79, 14, 1], [1, 1.39, 14, 2]],
      n: ["**Strong beat,**", "**then a weak one,** with an even rhythm. Severe left ventricular failure."], d: "Echo, inotrope, early ECMO call. This is not the electrical alternans of an effusion." },
    ectopic: { chip: "Ectopic beat", h: "Weak beat, pause, strong beat", num: false, p: [[function () { return sim({ T: 5, p0: 58, beats: [[0.06, 1], [0.66, 1], [1.26, 1], [1.62, 0.38], [2.46, 1.5], [3.06, 1], [3.66, 1], [4.26, 1], [4.86, 1]] }); }, 5, 0, ""]], m: [[0, 1.75, 15, 1], [0, 2.6, 14, 2]],
      n: ["**Early beat:** little time to fill, so a small pulse or none.", "**Beat after the pause** is stronger."], d: "Count the pulse from this trace, not from the ECG. Frequent ectopics make pulse pressure variation useless." },
    cpr: { chip: "CPR and ROSC", h: "Watch the diastolic pressure", num: false, H: 1, line: [30, "Goal 30 (infant 25)"], p: [[function () {
      var b = [[0.06, 1], [0.66, 1]], i; for (i = 0; i < 6; i++) b.push([2.3 + i * 0.545, 0.72, 0.22]); for (i = 0; i < 4; i++) b.push([5.75 + i * 0.5, 0.9 + i * 0.05]);
      return sim({ T: 7.4, p0: 58, beats: b, Rt: function (t) { return t < 1.2 ? 1.12 : t < 2.3 ? 0.62 : t < 5.7 ? 0.95 : 1.2; } }); }, 7.4, 0, ""]], lab: [[1.6, "Arrest"], [3.8, "CPR"], [6.5, "ROSC"]], m: [[0, 3.38, -17, 1], [0, 5.88, 14, 2]],
      n: ["**Diastolic during release:** 25 or more in an infant and 30 or more in a child went with better survival.", "**Sudden rise with organized beats:** return of circulation. Finish the cycle, then check."], d: "Diastolic too low: push harder, let the chest rise fully, change the compressor, give epinephrine. See **Cardiac arrest**." }
  };
  var SETS = [
    { id: "art-line", title: "Can I trust the line?", k: ["normal", "over", "under", "flush", "level", "distal"], ids: ["arterial-line"] },
    { id: "art-resp", title: "Swings with breathing", k: ["ppv", "paradox"], ids: ["arterial-line"] },
    { id: "art-circ", title: "Vessels, volume and pump", k: ["dilate", "constrict", "hyper", "empty", "weak"], ids: ["arterial-line"] },
    { id: "art-heart", title: "Valves, rhythm and arrest", k: ["runoff", "as", "coarc", "altern", "ectopic", "cpr"], ids: ["arterial-line"] }
  ];
  var W = 340, X0 = 32, X1 = 332, Y0 = 24, Y1 = 178, MX = 160, RED = "#ff7a6b", GR = "#8b9a97", TX = "#e8f0ee";
  function txt(x, y, s, c, a, z, b) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + (z || 11) + '" style="fill:' + c + '\" text-anchor="' + (a || "start") + '"' + (b ? ' font-weight="650"' : "") + ">" + s + "</text>"; }
  function Yv(v) { return Y1 - Math.max(0, Math.min(MX, v)) / MX * (Y1 - Y0); }
  function hit(a, t0, t1, y0, y1) { for (var i = Math.max(0, Math.round(t0 / DT)); i < Math.min(a.length, t1 / DT); i++) { var y = Yv(a[i]); if (y > y0 && y < y1) return true; } return false; }
  function data(k) { return C[k].p.map(function (q) { return q[0](); }); }
  function draw(k) {
    var s = C[k], T = s.p.reduce(function (a, q) { return a + q[1]; }, 0), sc = (X1 - X0) / T, H = 200, o = '<rect width="' + W + '" height="' + H + '" rx="10" fill="#0b1513"/>', t0 = 0, D = data(k);
    (s.bands || []).forEach(function (b) { o += '<rect x="' + (X0 + b[0] * sc).toFixed(1) + '" y="' + Y0 + '" width="' + ((b[1] - b[0]) * sc).toFixed(1) + '" height="' + (Y1 - Y0) + '" fill="#fff" opacity=".1"/>'; });
    [0, 50, 100, 150].forEach(function (v) { o += '<path d="M' + X0 + " " + Yv(v).toFixed(1) + "H" + X1 + '" stroke="#3a4a47" stroke-width="' + (v ? 0.6 : 1.2) + '"/>' + txt(X0 - 5, Yv(v) + 3.5, v, GR, "end", 10); });
    o += txt(4, 13, "mmHg", GR, "start", 10);
    if (s.line) o += '<path d="M' + X0 + " " + Yv(s.line[0]).toFixed(1) + "H" + X1 + '" stroke="#ffd45e" stroke-width="1.300" stroke-dasharray="5 4"/>' + txt(X1, Yv(s.line[0]) + 13, s.line[1], "#ffd45e", "end", 10);
    s.p.forEach(function (q, i) {
      var d = "", x = X0 + t0 * sc, a = D[i], n = Math.min(a.length, Math.round(q[1] / DT)), j, r = nums(a.slice(0, n));
      for (j = 0; j < n; j += 3) d += (j ? "L" : "M") + (x + j * DT * sc).toFixed(1) + " " + Yv(a[j]).toFixed(1);
      o += '<path d="' + d + '" fill="none" stroke="' + (q[2] ? GR : RED) + '" stroke-width="1.900" stroke-linejoin="round"/>';
      if (i) o += '<path d="M' + x.toFixed(1) + " " + Y0 + "V" + Y1 + '" stroke="#fff" stroke-dasharray="3 3" opacity=".6"/>';
      if (q[3]) o += txt(i ? x + 4 : x + 2, H - 8, q[3], q[2] ? GR : TX, "start", 10.5, !q[2]);
      if (s.num !== false) o += txt(x + q[1] * sc - 2, 13, r[0] + "/" + r[1] + " (" + r[2] + ")", q[2] ? GR : TX, "end", 11, 1);
      t0 += q[1];
    });
    (s.lab || []).forEach(function (l) { o += txt(X0 + l[0] * sc, H - 8, l[1], TX, "middle", 10.5, 1); });
    s.m.forEach(function (m) { var a = 0, i, n = 0; for (i = 0; i < m[0]; i++) a += s.p[i][1]; var x = X0 + (a + m[1]) * sc, y = Math.max(Y0 + 6, Yv(Math.min(MX, D[m[0]][Math.round(m[1] / DT)]) + m[2])), up = m[2] > 0 ? -1 : 1, w = 8.5 / sc; while (n++ < 40 && y > Y0 + 6 && y < Y1 - 9 && hit(D[m[0]], m[1] - w, m[1] + w, y - 8.5, y + 8.5)) y += up * 2; o += ECGWAVE.badge(x, y, m[3]); });
    return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (s.chip + ": " + s.h + ". " + s.n.join(" ")).replace(/\*\*/g, "").replace(/"/g, "") + '">' + o + "</svg>";
  }
  return { C: C, SETS: SETS, draw: draw, data: data, nums: nums, sim: sim, set: function (k) { return ECGWAVE.wrap(C, draw, k); }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: "Calculated from a model of the heart, vessels and tubing of a school-age child. Numbers are read from the trace: systolic/diastolic (MAP)." }; }) };
})();
