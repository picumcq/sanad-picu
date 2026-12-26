"use strict";
/* Arterial line traces, simulated. Heart: stroke volume pushed out over the ejection time, with an early peak. Vessels: three-element windkessel
   (resistance, compliance, characteristic impedance) and a wave that comes back from the periphery, which makes the late systolic shoulder and
   the dicrotic wave. Tubing: second-order system with a natural frequency and a damping ratio. The pressures on a card are read from its own trace. */
var ARTWAVE = (function () {
  var DT = 0.002, PV = 5;
  function qs(x, pk) { if (x <= 0 || x >= 1) return 0; if (x < pk) return Math.pow(Math.sin(x / pk * Math.PI / 2), 1.6); return Math.pow(Math.cos((x - pk) / (1 - pk) * Math.PI / 2), 1.5); }
  /* o: hr, sv, R mmHg.s/mL, C mL/mmHg, te s, pk time of peak flow 0-1, z, back closing backflow, reg leak in diastole, ref size of the returning wave, rd its delay,
        k(i,t) factor for beat i, beats [[t,factor]], T s shown, sho anacrotic dip */
  function sim(o) {
    var hr = o.hr || 100, sv = o.sv || 32, R = o.R || 1.12, C = o.C || 0.6, te = o.te || 0.28, pk = o.pk || 0.25, z = o.z == null ? 0.21 : o.z, back = o.back == null ? 0.07 : o.back, ref = o.ref == null ? 0.18 : o.ref, rd = Math.round((o.rd || 0.18) / DT), warm = o.beats ? 0 : Math.ceil(9 * hr / 60) * 60 / hr, T = (o.T || 4) + warm, p = o.p0 || 60, raw = [], out = [], bt = [], i, k = -1, rr = 60 / hr, area = 0, x;
    for (x = 0; x < 1; x += 0.01) area += qs(x, pk) * 0.01;
    if (o.beats) o.beats.forEach(function (b) { bt.push([b[0], b[1], b[2] || te, b[3] || pk]); }); else for (i = 0; i * rr < T; i++) bt.push([i * rr + (o.off || 0.06), o.k ? o.k(i, i * rr - warm) : 1, te, pk]);
    for (i = 0; i <= Math.round(T / DT); i++) {
      var t = i * DT, q = 0, tb; while (k + 1 < bt.length && t >= bt[k + 1][0]) k++;
      if (k >= 0) { tb = t - bt[k][0]; var e = bt[k][2], u = tb / e, a = sv * bt[k][1] / (area * e); q = a * qs(u, bt[k][3]); if (o.sho) q *= 1 - o.sho * Math.exp(-Math.pow((u - 0.42) / 0.1, 2)); if (tb > e - 0.012 && tb < e + 0.05) q -= a * back * 3.4 * Math.pow(Math.sin((tb - e + 0.012) / 0.062 * Math.PI), 2); if (o.reg && tb > e) q -= o.reg * Math.max(0, p - 12); }
      p += DT / C * (q - (p - PV) / (o.Rt ? o.Rt(t) : R)); raw.push(p + z * q);
    }
    var m = raw[0], y = 0, w = 0; raw.forEach(function (v, j) { m += (v - m) * DT / 0.2; var d = j >= rd ? raw[j - rd] - (out.m || (out.m = []))[j - rd] : 0; (out.m || (out.m = [])).push(m); w += (d - w) * DT / 0.045; out.push(v + ref * w); });
    out = out.slice(Math.round(warm / DT)); return catheter(o.aorta ? out : osc(out, o.wf || 8, o.wz || 0.45));
  }
  function osc(a, fn, ze) { var w = 2 * Math.PI * fn, y = a[0], v = 0, n = 4, h = DT / n; return a.map(function (p) { for (var j = 0; j < n; j++) { v += h * (w * w * (p - y) - 2 * ze * w * v); y += h * v; } return y; }); }
  function catheter(a) { return osc(a, 13, 0.62); } // a good line: hardly changes the wave, rounds the corners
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
    normal: { chip: "Normal", h: "What each part tells you", map: 1, p: [[S({ T: 2, hr: 92 }), 2, 0, ""]], m: [[0, 0.755, -1, 1], [0, 0.84, 1, 2, 1], [0, 1.055, -1, 3], [0, 1.2, 1, 4]],
      n: ["**Upstroke:** strength of the left ventricle.", "**Peak and area under systole:** stroke volume.", "**Dicrotic notch:** the aortic valve closes.", "**Run-off:** vascular resistance. Steep and low when vessels are open."], x: "MAP is the average of the whole trace. It is the number least changed by damping or site." },
    over: { chip: "Overdamped", h: "Rounded, notch gone", p: [[base, 1.2, 1, "Normal"], [function () { return steady(sim({ T: 3.6 }), function (a) { return tube(a, 1.9, 1); }); }, 3.6, 0, "Overdamped"]], m: [[1, 0.86, 14, 1]],
      n: ["**Systolic reads low, diastolic high,** MAP about right. Bubble, clot, kink, soft tubing, loose tap, tip against the wall."], d: "Aspirate, then flush. Check taps, wrist and pressure bag. Use MAP and the cuff until it is fixed." },
    under: { chip: "Underdamped", h: "Tall spike and ringing", p: [[base, 1.2, 1, "Normal"], [function () { return steady(sim({ T: 3.6 }), function (a) { return tube(a, 6.8, 0.13); }); }, 3.6, 0, "Underdamped"]], m: [[1, 0.77, 14, 1]],
      n: ["**Systolic reads high, diastolic low,** MAP about right. Long or stiff tubing, extra taps, fast heart."], d: "Shorten the tubing and remove spare taps. Do not treat this systolic value." },
    flush: { chip: "Flush test", h: "Pull, let go, count the bounces", num: false, p: [[function () { return tube(sim({ T: 1.7, off: 0.75 }), 9, 0.32, [0.12, 0.42]); }, 1.7, 0, "Good"], [function () { return tube(steady(sim({ T: 1.8, off: 0.75 }), function (a) { return tube(a, 1.9, 1); }), 1.9, 1.25, [0.12, 0.42]); }, 1.8, 0, "Overdamped"], [function () { return tube(sim({ T: 1.8, off: 0.95 }), 7.5, 0.07, [0.12, 0.42]); }, 1.8, 0, "Underdamped"]], m: [[0, 0.64, -28, 1], [1, 0.84, 14, 2], [2, 1.0, 20, 3]],
      n: ["**1–2 bounces,** then the normal trace.", "**No bounce,** slow return.", "**Many bounces.**"], d: "Test after insertion, every shift, and whenever the shape or the numbers change." },
    level: { chip: "Wrong level", h: "Every number moves, the shape does not", p: [[base, 1.2, 1, "Level"], [function () { return mapv(sim({ T: 3.6 }), function (x) { return x + 15; }); }, 3.6, 0, "20 cm too low"]], m: [[1, 0.79, 14, 1]],
      n: ["**Transducer 20 cm too low adds 15 mmHg;** too high takes 15 away. 10 cm is 7.4 mmHg."], d: "Level at the mid-chest, right atrium height, and zero after every bed move. For CPP level at the tragus." },
    distal: { chip: "Foot or wrist", h: "Farther out: taller and thinner", p: [[function () { return sim({ T: 1.8, aorta: 1 }); }, 1.8, 1, "Aorta"], [function () { return steady(sim({ T: 3.6 }), function (a) { return tube(a, 3.5, 0.3); }); }, 3.6, 0, "Dorsalis pedis"]], m: [[1, 0.8, 14, 1], [1, 1.0, -14, 2]],
      n: ["**Systolic higher, diastolic lower,** MAP nearly the same.", "**The notch comes later.**"], d: "Follow MAP when you compare two sites or a line with a cuff." },

    ppv: { chip: "Ventilated, empty", h: "Beats swing with the ventilator", num: false, W: 6.6, bands: [[1.8, 3], [4.8, 6]], p: [[S({ T: 1.2, hr: 120, sv: 28.5 }), 1.2, 1, "Normal"], [function () { return sim({ T: 5.4, hr: 120, sv: 22.2, k: function (i, t) { return 1 + 0.17 * rp(t - 0.6); } }); }, 5.4, 0, "Blue: ventilator breath"]], kv: function (D, p, f) { var l = f(D[1], D[1].length).map(function (q) { return [q[1], q[2]]; }), a = l.map(function (q) { return q[0] - q[1]; }), hi = Math.max.apply(null, a), lo = Math.min.apply(null, a); return [["Highest PP", Math.round(hi), 0], ["Lowest PP", Math.round(lo), 0], ["Variation", Math.round(200 * (Math.round(hi) - Math.round(lo)) / (Math.round(hi) + Math.round(lo))) + "%", 1]]; }, m: [[1, 1.64, 14, 1, 1], [1, 2.9, 14, 2, 1]],
      n: ["**Pulse pressure rises** with the ventilator breath,", "**then falls.** Variation = (largest − smallest) ÷ their average."], x: "In adults more than 12–13% predicts a response to fluid, with tidal volume 8 mL/kg or more, no own breaths and sinus rhythm. In children two systematic reviews did not find it reliable; variation in aortic flow on echo works better.", d: "Large swing with poor perfusion: small bolus, then look again." },
    paradox: { chip: "Pulsus paradoxus", h: "Systolic falls when the child breathes in", num: false, W: 6.6, bands: [[1.8, 3], [4.8, 6]], p: [[S({ T: 1.2, hr: 120, sv: 28.5 }), 1.2, 1, "Normal"], [function () { return sim({ T: 5.4, hr: 120, sv: 24, k: function (i, t) { return 1 - 0.34 * sp(t - 0.6); } }); }, 5.4, 0, "Blue: own breath in"]], kv: function (D, p, f) { var l = f(D[1], D[1].length).map(function (q) { return [q[1], q[2]]; }), a = l.map(function (q) { return Math.round(q[0]); }), hi = Math.max.apply(null, a), lo = Math.min.apply(null, a); return [["Highest systolic", hi, 0], ["Lowest", lo, 0], ["Fall", hi - lo, 1, " mmHg"]]; }, m: [[1, 1.4, 15, 1, 1]],
      n: ["**Fall of more than 10 mmHg** in inspiration. Tamponade, severe asthma, tension pneumothorax, severe hypovolemia."], d: "Echo or chest ultrasound now. See **Cardiac tamponade**." },

    dilate: { chip: "Vasodilated", h: "Low notch, steep run-off", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 125, sv: 32, R: 0.56, back: 0.041, te: 0.22 }), 3.6, 0, "Warm shock"]], m: [[1, 1.0, -13, 1]],
      n: ["**Low diastolic, wide pulse pressure.** Warm sepsis, toxic shock, anaphylaxis, vasopressor stopped too early."], d: "Vasopressor. The heart muscle is fed in diastole, so a low diastolic is a danger. See **Septic shock**." },
    constrict: { chip: "Vasoconstricted", h: "High notch, narrow pulse pressure", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 125, sv: 17.8, R: 1.9, back: 0.077, te: 0.22 }), 3.6, 0, "Cold, tight vessels"]], m: [[1, 0.66, 15, 1]],
      n: ["**Slow run-off.** Cold shock, high vasopressor dose, pain, hypothermia. A normal BP can hide a low output."], d: "Look at refill, lactate, urine and echo, not only at BP." },
    hyper: { chip: "Hyperdynamic", h: "Fast upstroke, tall and wide", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 130, sv: 39.2, R: 0.72, te: 0.21, back: 0.054, pk: 0.24 }), 3.6, 0, "High output"]], m: [[1, 0.6, 14, 1]],
      n: ["**High stroke volume, open vessels.** Fever, early sepsis, severe anemia, thyroid storm, arteriovenous fistula."] },
    empty: { chip: "Low volume", h: "Small, thin and fast", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 160, sv: 13.3, R: 1.4, te: 0.15 }), 3.6, 0, "Hypovolemia"]], m: [[1, 0.52, 14, 1]],
      n: ["**Small area under systole** with a fast heart: low stroke volume."], d: "Volume or blood. Tamponade and a weak heart also look small, so do an echo if unsure." },
    weak: { chip: "Weak heart", h: "Slow, sloping upstroke", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 130, sv: 16.9, R: 1.35, te: 0.27, pk: 0.58, z: 0.11 }), 3.6, 0, "Poor contractility"]], m: [[1, 0.49, 20, 1]],
      n: ["**Upstroke leans, peak is low and round.** Myocarditis, after bypass, ALCAPA."], d: "Inotrope, not only a vasopressor. Exclude overdamping with a flush test first." },

    runoff: { chip: "Run-off", h: "Bounding, very low diastolic", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 110, sv: 47.5, R: 0.96, reg: 1.05, back: 0, te: 0.25 }), 3.6, 0, "Aortic leak, duct or shunt"]], m: [[1, 1.13, -13, 1]],
      n: ["**Blood leaves the aorta in diastole,** so there is no clear notch. Aortic regurgitation, large PDA, BT shunt, truncus."], d: "Low diastolic puts the coronaries and the gut at risk." },
    as: { chip: "Aortic stenosis", h: "Slow rise, late small peak", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 100, sv: 19.6, R: 1.75, te: 0.36, pk: 0.68, sho: 0.45, z: 0.13 }), 3.6, 0, "Aortic stenosis"]], m: [[1, 0.75, -15, 1], [1, 0.95, 14, 2]],
      n: ["**Shoulder on the upstroke.**", "**Late, low peak** with a narrow pulse pressure."], d: "Avoid a fast heart, low BP and vasodilators." },
    coarc: { chip: "Coarctation", h: "Arm high, leg low and late", p: [[S({ T: 1.8, sv: 32.9, R: 1.45 }), 1.8, 1, "Right radial"], [function () { return steady(sim({ T: 3, sv: 32.9, R: 1.45 }), function (a) { return mapv(lag(lag(a, 0.07), 0.05), function (x) { return x - 32; }); }); }, 3, 0, "Femoral"]], m: [[1, 0.86, 14, 1]],
      n: ["**Femoral trace lower, later and rounded.** A stented or repaired arch can narrow again."], d: "Keep the main line in the right radial: it shows the pressure to the brain and coronaries." },
    altern: { chip: "Pulsus alternans", h: "Strong, weak, strong, weak", num: false, p: [[base, 1.2, 1, "Normal"], [S({ T: 4.2, sv: 24.9, k: function (i) { return i % 2 ? 0.62 : 1.2; } }), 4.2, 0, "Failing left ventricle"]], kv: function (D) { var a = Math.round(Math.max.apply(null, D[1].slice(1200, 1500))), b = Math.round(Math.max.apply(null, D[1].slice(1500, 1800))); return [["Strong beat", Math.max(a, b), 0], ["Weak beat", Math.min(a, b), 1], ["Difference", Math.abs(a - b), 1, " mmHg"]]; }, m: [[1, 0.79, 14, 1], [1, 1.39, 14, 2]],
      n: ["**Strong beat,**", "**then a weak one,** with an even rhythm. Severe left ventricular failure."], d: "Echo, inotrope, early ECMO call. This is not the electrical alternans of an effusion." },
    ectopic: { chip: "Ectopic beat", h: "Weak beat, pause, strong beat", num: false, p: [[function () { return sim({ T: 5, p0: 58, beats: [[0.06, 1], [0.66, 1], [1.26, 1], [1.62, 0.38], [2.46, 1.5], [3.06, 1], [3.66, 1], [4.26, 1], [4.86, 1]] }); }, 5, 0, ""]], kv: function (D) { return [["Before", Math.round(Math.max.apply(null, D[0].slice(630, 800))), 0], ["Early beat", Math.round(Math.max.apply(null, D[0].slice(850, 1100))), 1], ["After the pause", Math.round(Math.max.apply(null, D[0].slice(1230, 1500))), 1]]; }, m: [[0, 1.75, 15, 1], [0, 2.6, 14, 2]],
      n: ["**Early beat:** little time to fill, so a small pulse or none.", "**Beat after the pause** is stronger."], d: "Count the pulse from this trace, not from the ECG. Frequent ectopics make pulse pressure variation useless." },
    cpr: { chip: "CPR and ROSC", h: "Watch the diastolic pressure", num: false, H: 1, line: [30, "Goal 30 (infant 25)"], p: [[function () {
      var b = [[0.06, 1], [0.66, 1]], i; for (i = 0; i < 6; i++) b.push([2.3 + i * 0.545, 0.72, 0.22]); for (i = 0; i < 4; i++) b.push([5.75 + i * 0.5, 0.9 + i * 0.05]);
      return sim({ T: 7.4, p0: 58, beats: b, Rt: function (t) { return t < 1.2 ? 1.12 : t < 2.3 ? 0.62 : t < 5.7 ? 1.1 : 1.2; } }); }, 7.4, 0, ""]], kv: function (D) { return [["CPR diastolic", Math.round(Math.min.apply(null, D[0].slice(2200, 2750))), 0], ["Goal, child", 30, 0], ["First ROSC beat", Math.round(Math.max.apply(null, D[0].slice(2875, 3100))), 0]]; }, lab: [[1.6, "Arrest"], [3.8, "CPR"], [6.5, "ROSC"]], m: [[0, 3.38, -17, 1], [0, 5.88, 14, 2]],
      n: ["**Diastolic during release:** 25 or more in an infant and 30 or more in a child went with better survival.", "**Sudden rise with organized beats:** return of circulation. Finish the cycle, then check."], d: "Diastolic too low: push harder, let the chest rise fully, change the compressor, give epinephrine. See **Cardiac arrest**." }
  };
  var SETS = [
    { id: "art-line", title: "Can I trust the line?", k: ["normal", "over", "under", "flush", "level", "distal"], ids: ["arterial-line"] },
    { id: "art-resp", title: "Swings with breathing", k: ["ppv", "paradox"], ids: ["arterial-line"] },
    { id: "art-circ", title: "Vessels, volume and pump", k: ["dilate", "constrict", "hyper", "empty", "weak"], ids: ["arterial-line"] },
    { id: "art-heart", title: "Valves, rhythm and arrest", k: ["runoff", "as", "coarc", "altern", "ectopic", "cpr"], ids: ["arterial-line"] }
  ];
  var W = 340, X0 = 36, X1 = 334, Y0 = 22, Y1 = 176, MX = 160;
  function Yv(v) { return Y1 - Math.max(0, Math.min(MX, v)) / MX * (Y1 - Y0); }
  function data(k) { return C[k].p.map(function (q) { return q[0](); }); }
  /* what the monitor shows on top of the pulse: breathing, small drift */
  function alive(a, t0, quiet) { return quiet ? a : a.map(function (p, i) { var t = t0 + i * DT; return p > 160 ? p : p + 1.1 * Math.sin(t / 3.1 * 2 * Math.PI) + 0.8 * ECGWAVE.vn(t / 0.9 + 4) + 0.22 * ECGWAVE.vn(t / 0.035); }); }
  function pulses(a, n) { var l = [], w = Math.round(0.15 / DT), i, j; for (i = w; i < n - w; i++) { for (j = i - w; j <= i + w; j++) if (a[j] > a[i] || (a[j] === a[i] && j < i)) break; if (j > i + w) { var lo = 999; for (j = Math.max(0, i - Math.round(0.4 / DT)); j < i; j++) lo = Math.min(lo, a[j]); if (a[i] - lo > 4) l.push([i * DT, a[i], lo]); } } return l; }
  function draw(k) {
    var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, s = C[k], T = s.p.reduce(function (a, q) { return a + q[1]; }, 0), sc = (X1 - X0) / T, labs = s.p.some(function (q) { return q[3]; }) || s.lab, H = labs ? 196 : 188, o = "", t0 = 0, D = data(k), R = [], drawn = [], grid = "", v, tops = "";
    (s.bands || []).forEach(function (b) { o += '<rect x="' + (X0 + b[0] * sc).toFixed(1) + '" y="' + Y0 + '" width="' + ((b[1] - b[0]) * sc).toFixed(1) + '" height="' + (Y1 - Y0) + '" style="fill:' + Q.v + '" opacity=".12"/>'; });
    for (v = 1; v < T; v++) grid += "M" + (X0 + v * sc).toFixed(1) + " " + Y0 + "V" + Y1; [50, 100, 150].forEach(function (v) { grid += "M" + X0 + " " + Yv(v).toFixed(1) + "H" + X1; }); o += pth(grid, Q.l, 0.7);
    [0, 50, 100, 150].forEach(function (v) { o += tx(X0 - 5, Yv(v) + 3.5, v, Q.m, "end", 10); }); o += tx(X0, 14, "Arterial pressure, mmHg", Q.k, "start", 11, 1);
    s.p.forEach(function (q, i) {
      var x = X0 + t0 * sc, n = Math.min(D[i].length, Math.round(q[1] / DT) + 1), a = alive(D[i].slice(0, n), t0, k === "flush"), l = [], j, c = q[2] ? Q.m : Q.a; drawn.push(a); R.push(nums(D[i].slice(0, n)));
      for (j = 0; j < n; j += 2) l.push([x + j * DT * sc, Yv(a[j])]);
      var d = VENTWAVE.slim(l, 0.07).map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("");
      o += '<path d="' + d + "L" + (x + (n - 1) * DT * sc).toFixed(1) + " " + Y1 + "L" + x.toFixed(1) + " " + Y1 + 'Z" style="fill:' + c + '" opacity=".07"/>' + pth(d, c, k === "normal" ? 2.1 : 1.7);
      if (i) o += pth("M" + x.toFixed(1) + " " + Y0 + "V" + Y1, Q.k, 1, 'stroke-dasharray="3 3"');
      if (q[3]) o += tx(x + q[1] * sc / 2, H - 5, q[3], q[2] ? Q.m : Q.k, "middle", 11, 1);
      t0 += q[1];
    });
    o += pth("M" + X0 + " " + Y1 + "H" + X1, Q.m, 0.9);
    if (s.map) o += pth("M" + X0 + " " + Yv(R[0][2]).toFixed(1) + "H" + X1, Q.v, 1.3, 'stroke-dasharray="5 4"') + pth("M" + (X1 - 66) + " 10h16", Q.v, 1.3, 'stroke-dasharray="5 4"') + tx(X1, 14, "MAP " + R[0][2], Q.v, "end", 11, 1);
    if (s.line) o += pth("M" + X0 + " " + Yv(s.line[0]).toFixed(1) + "H" + X1, Q.h, 1.5, 'stroke-dasharray="5 4"') + tx(X1 - 2, Yv(s.line[0]) + 13, s.line[1], Q.h, "end", 11, 1);
    (s.lab || []).forEach(function (l) { o += tx(X0 + l[0] * sc, H - 5, l[1], Q.k, "middle", 11, 1); });
    s.m.forEach(function (m) {
      var a = 0, i; for (i = 0; i < m[0]; i++) a += s.p[i][1]; var tr = drawn[m[0]], pt = m[1];
      if (m[4]) { var ps = pulses(tr, tr.length), best = null; ps.forEach(function (q) { if (!best || Math.abs(q[0] - pt) < Math.abs(best - pt)) best = q[0]; }); if (best != null) pt = best; }
      var x = X0 + (a + pt) * sc, y0 = Yv(Math.min(MX, tr[Math.min(tr.length - 1, Math.round(pt / DT))])), up = m[2] > 0 ? -1 : 1, y = y0 + up * 9, n = 0, w = 9;
      function hit() { for (var j = Math.max(0, Math.round((pt - w / sc) / DT)); j < Math.min(tr.length - 1, (pt + w / sc) / DT); j++) { var p = Yv(tr[j]), q = Yv(tr[j + 1]); if (Math.max(p, q) > y - 10.5 && Math.min(p, q) < y + 10.5) return true; } return false; }
      while (n++ < 70 && hit() && y > Y0 + 9 && y < Y1 - 10) y += up * 1.5; y = Math.max(Y0 + 9, Math.min(Y1 - 10, y)); x = Math.max(X0 + 9, Math.min(X1 - 9, x)); tops += Z.badge(x, y, m[3]);
    });
    var kv = "", N = s.p.length - 1; if (s.kv) kv = ECGWAVE.tiles(s.kv(D, s.p, pulses)); else if (s.num !== false) { var r = R[N], z = N ? R[0] : null, w = function (i) { return z ? z[i] : null; }; kv = Z.kv([["Systolic", r[0], w(0), 4], ["Diastolic", r[1], w(1), 4], ["MAP", r[2], w(2), 4], ["PP", r[0] - r[1], z ? z[0] - z[1] : null, 6]]); }
    return '<div class="cwa">' + Z.svg(H, o + tops, s.chip + ": " + s.h + ". " + s.n.join(" ")) + kv + "</div>";
  }
  return { C: C, SETS: SETS, draw: draw, data: data, nums: nums, sim: sim, set: function (k) { return ECGWAVE.wrap(C, draw, k); }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: "Simulated from a model of the heart, vessels and tubing of a school-age child, not recorded from a patient. Numbers are read from the trace. PP is pulse pressure. Grey is the trace to compare with." }; }) };
})();
