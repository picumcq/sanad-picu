"use strict";
/* Arterial line traces, simulated. The normal beat has the textbook radial shape: near-vertical upstroke, early peak, systolic decline with a shoulder,
   sharp dicrotic notch, run-off that keeps falling to the end of diastole. The flow that makes this beat is worked back from it (resistance 1.12, compliance 0.5)
   and is then pushed into other vessels, volumes and rates, so the other cards follow from the change they name. Slow-rising beats (weak heart, aortic stenosis)
   use a rounder flow and a returning wave. Tubing: second-order system with a natural frequency and a damping ratio. Pressures are read from the trace. */
var ARTWAVE = (function () {
  var DT = 0.002, PV = 5;
  function qs(x, pk) { if (x <= 0 || x >= 1) return 0; if (x < pk) return Math.pow(Math.sin(x / pk * Math.PI / 2), 1.6); return Math.pow(Math.cos((x - pk) / (1 - pk) * Math.PI / 2), 1.5); }
  /* the radial beat: s from the upstroke, share of the pulse pressure; pressures 47 to 108 */
  var SHAPE = [[0, 0], [0.005, 0.05], [0.02, 0.36], [0.035, 0.68], [0.05, 0.88], [0.066, 0.975], [0.082, 1], [0.1, 0.965], [0.122, 0.87], [0.146, 0.785], [0.172, 0.735], [0.193, 0.69], [0.208, 0.6], [0.222, 0.47], [0.231, 0.395], [0.235, 0.402], [0.246, 0.485], [0.26, 0.51], [0.278, 0.485], [0.3, 0.42], [0.312, 0.39]], TE = 0.24, FL = null, SV0 = 0;
  function flow(u) { // mL/s at u ejection times after the upstroke
    if (!FL) { var f = ECGWAVE.through(SHAPE), h = 0.001, t; FL = []; for (t = 0; t <= 0.312 + 1e-9; t += h) { var q = 0.5 * 61 * (f(t + h) - f(Math.max(0, t))) / h + (47 + 61 * f(t) - PV) / 1.12; if (t > 0.311) q = 0; FL.push(q); SV0 += q * h; } }
    var x = u * TE / 0.001, i = Math.floor(x); return x < 0 || i >= FL.length - 1 ? 0 : FL[i] + (x - i) * (FL[i + 1] - FL[i]);
  }
  /* o: hr, sv, R mmHg.s/mL, C mL/mmHg, te s, pk time of peak flow 0-1, z, back closing backflow, reg leak in diastole, ref size of the returning wave, rd its delay,
        k(i,t) factor for beat i, beats [[t,factor]], T s shown, sho anacrotic dip */
  function sim(o) {
    var hr = o.hr || 100, sv = o.sv || 36, R = o.R || 1.12, round = o.pk > 0.4 || o.aorta, C = o.C || 0.5, te = o.te || (round ? 0.28 : TE), pk = o.pk || 0.25, z = o.z == null ? 0.21 : o.z, back = o.back == null ? 0.07 : o.back, ref = o.ref == null ? 0.18 : o.ref, rd = Math.round((o.rd || 0.18) / DT), warm = o.beats ? 0 : Math.ceil(9 * hr / 60) * 60 / hr, T = (o.T || 4) + warm, p = o.p0 || 60, raw = [], out = [], bt = [], i, k = -1, rr = 60 / hr, area = 0, x;
    flow(0); for (x = 0; x < 1; x += 0.01) area += qs(x, pk) * 0.01;
    if (o.beats) o.beats.forEach(function (b) { bt.push([b[0], b[1], b[2] || te, b[3] || pk]); }); else for (i = 0; i * rr < T; i++) bt.push([i * rr + (o.off || 0.06), o.k ? o.k(i, i * rr - warm) : 1, te, pk]);
    for (i = 0; i <= Math.round(T / DT); i++) {
      var t = i * DT, q = 0, tb; while (k + 1 < bt.length && t >= bt[k + 1][0]) k++;
      if (k >= 0) { tb = t - bt[k][0]; var e = bt[k][2], u = tb / e, a = sv * bt[k][1] / (area * e); if (!round) { q = flow(u) * sv * bt[k][1] / SV0 * TE / e; if (o.back === 0 && (q < 0 || u > 0.93)) q = 0; } else q = a * qs(u, bt[k][3]); if (o.sho) q *= 1 - o.sho * Math.exp(-Math.pow((u - 0.42) / 0.1, 2)); if (round && tb > e - 0.012 && tb < e + 0.05) q -= a * back * 3.4 * Math.pow(Math.sin((tb - e + 0.012) / 0.062 * Math.PI), 2); if (o.reg && tb > e) q -= o.reg * Math.max(0, p - 12); }
      p += DT / C * (q - (p - PV) / (o.Rt ? o.Rt(t) : R)); raw.push(round ? p + z * q : p);
    }
    if (!round) return osc(raw.slice(Math.round(warm / DT)), 32, 0.65);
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
    normal: { chip: "Normal", h: "Interpretation of each component", map: 1, name: [0.3, 1.05], p: [[S({ T: 1.5, hr: 80, sv: 38, R: 1.3, C: 0.56, off: 0.3 }), 1.5, 0, ""]], m: [],
      tags: [["Upstroke", 0.334, 0.62, 0.255, 118, "end", 1], ["Systolic peak", 0.385, 1, 0.385, 138, "middle", 0], ["Systolic decline", 0.47, 0.77, 0.575, 118, "start", -1], ["Dicrotic notch", 0.531, 0.455, 0.47, 30, "middle", -1], ["Diastolic run-off", 0.86, 0, 0.78, 11, "middle", 1], ["End-diastolic pressure", 1.048, 0, 1.485, 26, "end", -1]],
      n: ["**Upstroke:** left ventricular contractility.", "**Systolic peak** and the area under systole: stroke volume.", "**Systolic decline:** declining ejection with peripheral run-off.", "**Dicrotic notch:** aortic valve closure.", "**Diastolic run-off:** vascular resistance. Steep with low resistance.", "**End-diastolic pressure:** the diastolic pressure immediately before the next beat."], x: "MAP is the mean of the whole waveform and is least affected by damping or site." },
    over: { chip: "Overdamped", h: "Rounded, absent dicrotic notch", p: [[base, 1.2, 1, "Normal"], [function () { return steady(sim({ T: 3.6 }), function (a) { return tube(a, 1.9, 1); }); }, 3.6, 0, "Overdamped"]], m: [[1, 0.86, 14, 1]],
      n: ["**Systolic underestimated, diastolic overestimated,** MAP approximately accurate. Air bubble, clot, kink, compliant tubing, loose stopcock, tip against the vessel wall."], d: "Aspirate, then flush. Check stopcocks, wrist position and pressure bag. Use MAP and noninvasive BP until corrected." },
    under: { chip: "Underdamped", h: "Systolic overshoot and ringing", p: [[base, 1.2, 1, "Normal"], [function () { return steady(sim({ T: 3.6 }), function (a) { return tube(a, 5.6, 0.12); }); }, 3.6, 0, "Underdamped"]], m: [[1, 0.77, 14, 1]],
      n: ["**Systolic overestimated, diastolic underestimated,** MAP approximately accurate. Long or stiff tubing, extra stopcocks, tachycardia."], d: "Shorten the tubing and remove extra stopcocks. Do not treat based on this systolic value." },
    flush: { chip: "Flush test", h: "Fast flush, release, count oscillations", num: false, p: [[function () { return tube(sim({ T: 1.7, off: 0.75 }), 9, 0.32, [0.12, 0.42]); }, 1.7, 0, "Optimal"], [function () { return tube(steady(sim({ T: 1.8, off: 0.75 }), function (a) { return tube(a, 1.9, 1); }), 1.9, 1.25, [0.12, 0.42]); }, 1.8, 0, "Overdamped"], [function () { return tube(sim({ T: 1.8, off: 0.95 }), 7.5, 0.07, [0.12, 0.42]); }, 1.8, 0, "Underdamped"]], m: [[0, 0.64, -28, 1], [1, 0.84, 14, 2], [2, 1.0, 20, 3]],
      n: ["**1–2 oscillations,** then the normal waveform.", "**No oscillation,** slow return.", "**Multiple oscillations.**"], d: "Test after insertion, every shift, and whenever the waveform or values change." },
    level: { chip: "Leveling error", h: "All values shift, waveform unchanged", p: [[base, 1.2, 1, "Level"], [function () { return mapv(sim({ T: 3.6 }), function (x) { return x + 15; }); }, 3.6, 0, "20 cm too low"]], m: [[1, 0.79, 14, 1]],
      n: ["**Transducer 20 cm too low adds 15 mmHg;** too high subtracts 15. 10 cm is 7.4 mmHg."], d: "Level at the mid-chest, right atrial level, and rezero after every change in bed height. For CPP level at the tragus." },
    distal: { chip: "Foot or wrist", h: "Distal amplification", p: [[function () { return sim({ T: 1.8, aorta: 1, R: 0.94, C: 0.8 }); }, 1.8, 1, "Aorta"], [function () { return steady(sim({ T: 3.6 }), function (a) { return tube(a, 3.6, 0.24); }); }, 3.6, 0, "Dorsalis pedis"]], m: [[1, 0.8, 14, 1], [1, 1.0, -14, 2]],
      n: ["**Systolic higher, diastolic lower,** MAP nearly the same.", "**Delayed dicrotic notch.**"], d: "Follow MAP when you compare two sites or a line with a cuff." },

    ppv: { chip: "Hypovolemia on ventilation", h: "Respiratory variation in pulse pressure", num: false, W: 6.6, bands: [[1.8, 3], [4.8, 6]], p: [[S({ T: 1.2, hr: 120, sv: 31 }), 1.2, 1, "Normal"], [function () { return sim({ T: 5.4, hr: 120, sv: 25, k: function (i, t) { return 1 + 0.17 * rp(t - 0.6); } }); }, 5.4, 0, "Blue: ventilator breath"]], kv: function (D, p, f) { var l = f(D[1], D[1].length).map(function (q) { return [q[1], q[2]]; }), a = l.map(function (q) { return q[0] - q[1]; }), hi = Math.max.apply(null, a), lo = Math.min.apply(null, a); return [["Highest PP", Math.round(hi), 0], ["Lowest PP", Math.round(lo), 0], ["Variation", Math.round(200 * (Math.round(hi) - Math.round(lo)) / (Math.round(hi) + Math.round(lo))) + "%", 1]]; }, m: [[1, 1.64, 14, 1, 1], [1, 2.9, 14, 2, 1]],
      n: ["**Pulse pressure rises** with the ventilator breath,", "**then falls.** Variation = (maximum − minimum) ÷ mean."], x: "In adults more than 12–13% predicts fluid responsiveness, with tidal volume 8 mL/kg or more, no spontaneous breaths and sinus rhythm. It is unreliable in children; respiratory variation in aortic flow on echo is preferred.", d: "Large swing with poor perfusion: small bolus, then reassess." },
    paradox: { chip: "Pulsus paradoxus", h: "Inspiratory fall in systolic pressure", num: false, W: 6.6, bands: [[1.8, 3], [4.8, 6]], p: [[S({ T: 1.2, hr: 120, sv: 31 }), 1.2, 1, "Normal"], [function () { return sim({ T: 5.4, hr: 120, sv: 27, k: function (i, t) { return 1 - 0.34 * sp(t - 0.6); } }); }, 5.4, 0, "Blue: spontaneous inspiration"]], kv: function (D, p, f) { var l = f(D[1], D[1].length).map(function (q) { return [q[1], q[2]]; }), a = l.map(function (q) { return Math.round(q[0]); }), hi = Math.max.apply(null, a), lo = Math.min.apply(null, a); return [["Highest systolic", hi, 0], ["Lowest", lo, 0], ["Fall", hi - lo, 1, " mmHg"]]; }, m: [[1, 1.4, 15, 1, 1]],
      n: ["**Fall of more than 10 mmHg** in inspiration. Tamponade, severe asthma, tension pneumothorax, severe hypovolemia."], d: "Immediate echo or chest ultrasound. See **Cardiac tamponade**." },

    dilate: { chip: "Vasodilated", h: "Low dicrotic notch, steep run-off", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 125, sv: 45, R: 0.55, back: 0.041, te: 0.22 }), 3.6, 0, "Warm shock"]], m: [[1, 1.0, -13, 1]],
      n: ["**Low diastolic, wide pulse pressure.** Warm sepsis, toxic shock, anaphylaxis, premature vasopressor withdrawal."], d: "Vasopressor. Low diastolic pressure compromises coronary perfusion. See **Septic shock**." },
    constrict: { chip: "Vasoconstricted", h: "High dicrotic notch, narrow pulse pressure", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 125, sv: 20, R: 1.75, back: 0.077, te: 0.22 }), 3.6, 0, "Vasoconstriction"]], m: [[1, 0.66, 15, 1]],
      n: ["**Slow run-off.** Cold shock, high vasopressor dose, pain, hypothermia. A normal BP can mask low cardiac output."], d: "Assess capillary refill, lactate, urine output and echo in addition to BP." },
    hyper: { chip: "Hyperdynamic", h: "Rapid upstroke, wide pulse pressure", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 130, sv: 54, R: 0.6, te: 0.21, back: 0.054, pk: 0.24 }), 3.6, 0, "High output"]], m: [[1, 0.6, 14, 1]],
      n: ["**High stroke volume, low vascular resistance.** Fever, early sepsis, severe anemia, thyroid storm, arteriovenous fistula."] },
    empty: { chip: "Hypovolemia", h: "Low amplitude, narrow, tachycardic", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 160, sv: 15, R: 1.25, te: 0.15 }), 3.6, 0, "Hypovolemia"]], m: [[1, 0.52, 14, 1]],
      n: ["**Small area under systole** with tachycardia: low stroke volume."], d: "Volume or blood. Tamponade and ventricular dysfunction have a similar appearance; echo if uncertain." },
    weak: { chip: "Ventricular dysfunction", h: "Delayed upstroke", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 130, sv: 16.9, R: 1.35, te: 0.27, pk: 0.58, z: 0.11 }), 3.6, 0, "Poor contractility"]], m: [[1, 0.49, 20, 1]],
      n: ["**Delayed upstroke with a low, rounded peak.** Myocarditis, after bypass, ALCAPA."], d: "Inotrope, not only a vasopressor. Exclude overdamping with a flush test first." },

    runoff: { chip: "Run-off", h: "Bounding, very low diastolic", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 110, sv: 60, R: 0.78, reg: 1.1, back: 0, te: 0.25 }), 3.6, 0, "Diastolic run-off lesion"]], m: [[1, 1.13, -13, 1]],
      n: ["**Diastolic run-off from the aorta** with an indistinct dicrotic notch. Aortic regurgitation, large PDA, BT shunt, truncus."], d: "Low diastolic pressure risks coronary and mesenteric ischemia." },
    as: { chip: "Aortic stenosis", h: "Delayed upstroke, late low peak", p: [[base, 1.2, 1, "Normal"], [S({ T: 3.6, hr: 100, sv: 19.6, R: 1.75, te: 0.36, pk: 0.68, sho: 0.45, z: 0.13 }), 3.6, 0, "Aortic stenosis"]], m: [[1, 0.75, -15, 1], [1, 0.95, 14, 2]],
      n: ["**Anacrotic shoulder on the upstroke.**", "**Late, low peak** with a narrow pulse pressure."], d: "Avoid tachycardia, hypotension and vasodilators." },
    coarc: { chip: "Coarctation", h: "High upper-limb, low delayed lower-limb pressure", p: [[S({ T: 1.8, sv: 40, R: 1.4 }), 1.8, 1, "Right radial"], [function () { return steady(sim({ T: 3, sv: 40, R: 1.4 }), function (a) { return mapv(lag(lag(a, 0.07), 0.05), function (x) { return x - 32; }); }); }, 3, 0, "Femoral"]], m: [[1, 0.86, 14, 1]],
      n: ["**Femoral trace lower, later and rounded.** Recoarctation can occur after stenting or repair."], d: "Use the right radial artery for monitoring: it reflects cerebral and coronary perfusion pressure." },
    altern: { chip: "Pulsus alternans", h: "Alternating strong and weak beats", num: false, p: [[base, 1.2, 1, "Normal"], [S({ T: 4.2, sv: 28, k: function (i) { return i % 2 ? 0.62 : 1.2; } }), 4.2, 0, "Failing left ventricle"]], kv: function (D) { var a = Math.round(Math.max.apply(null, D[1].slice(1200, 1500))), b = Math.round(Math.max.apply(null, D[1].slice(1500, 1800))); return [["Strong beat", Math.max(a, b), 0], ["Weak beat", Math.min(a, b), 1], ["Difference", Math.abs(a - b), 1, " mmHg"]]; }, m: [[1, 0.79, 14, 1], [1, 1.39, 14, 2]],
      n: ["**Strong beat,**", "**then a weak one,** with a regular rhythm. Severe left ventricular failure."], d: "Echo, inotrope, early ECMO referral. Distinct from electrical alternans in pericardial effusion." },
    ectopic: { chip: "Ectopic beat", h: "Weak beat, pause, strong beat", num: false, p: [[function () { return sim({ T: 5, p0: 58, beats: [[0.06, 1], [0.66, 1], [1.26, 1], [1.62, 0.38], [2.46, 1.5], [3.06, 1], [3.66, 1], [4.26, 1], [4.86, 1]] }); }, 5, 0, ""]], kv: function (D) { return [["Before", Math.round(Math.max.apply(null, D[0].slice(630, 800))), 0], ["Early beat", Math.round(Math.max.apply(null, D[0].slice(850, 1100))), 1], ["After the pause", Math.round(Math.max.apply(null, D[0].slice(1230, 1500))), 1]]; }, m: [[0, 1.75, 15, 1], [0, 2.6, 14, 2]],
      n: ["**Premature beat:** reduced filling time, with a small or absent pulse.", "**Postextrasystolic beat** is stronger."], d: "Count the pulse rate from the arterial waveform, not the ECG. Frequent ectopy invalidates pulse pressure variation." },
    cpr: { chip: "CPR and ROSC", h: "Monitor the diastolic pressure", num: false, H: 1, line: [30, "Goal 30 (infant 25)"], p: [[function () {
      var b = [[0.06, 1], [0.66, 1]], i; for (i = 0; i < 6; i++) b.push([2.3 + i * 0.545, 0.72, 0.22]); for (i = 0; i < 4; i++) b.push([5.75 + i * 0.5, 0.9 + i * 0.05]);
      return sim({ T: 7.4, p0: 58, beats: b, Rt: function (t) { return t < 1.2 ? 1.12 : t < 2.3 ? 0.62 : t < 5.7 ? 1.1 : 1.2; } }); }, 7.4, 0, ""]], kv: function (D) { return [["CPR diastolic", Math.round(Math.min.apply(null, D[0].slice(2200, 2750))), 0], ["Goal, child", 30, 0], ["First ROSC beat", Math.round(Math.max.apply(null, D[0].slice(2875, 3100))), 0]]; }, lab: [[1.6, "Arrest"], [3.8, "CPR"], [6.5, "ROSC"]], m: [[0, 3.38, -17, 1], [0, 5.88, 14, 2]],
      n: ["**Diastolic during release:** aim for 25 or more in an infant and 30 or more in a child.", "**Sudden rise with organized beats:** ROSC. Complete the cycle, then check."], d: "Low diastolic pressure: increase compression depth, allow full recoil, change the compressor, give epinephrine. See **Cardiac arrest**." }
  };
  var SETS = [
    { id: "art-line", title: "Waveform quality", k: ["normal", "over", "under", "flush", "level", "distal"], ids: ["arterial-line"] },
    { id: "art-resp", title: "Respiratory variation", k: ["ppv", "paradox"], ids: ["arterial-line"] },
    { id: "art-circ", title: "Tone, volume and contractility", k: ["dilate", "constrict", "hyper", "empty", "weak"], ids: ["arterial-line"] },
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
      var d = VENTWAVE.slim(l, 0.03).map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join("");
      o += '<path d="' + d + "L" + (x + (n - 1) * DT * sc).toFixed(1) + " " + Y1 + "L" + x.toFixed(1) + " " + Y1 + 'Z" style="fill:' + c + '" opacity=".07"/>' + (s.name ? pth(d, c, 2.2, 'opacity=".3"') + pth(VENTWAVE.slim(l.filter(function (q) { var t = (q[0] - x) / sc; return t >= s.name[0] - 0.003 && t <= s.name[1] + 0.003; }), 0.02).map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(""), c, 2.6) : pth(d, c, 1.7));
      if (i) o += pth("M" + x.toFixed(1) + " " + Y0 + "V" + Y1, Q.k, 1, 'stroke-dasharray="3 3"');
      if (q[3]) o += tx(x + q[1] * sc / 2, H - 5, q[3], q[2] ? Q.m : Q.k, "middle", 11, 1);
      t0 += q[1];
    });
    o += pth("M" + X0 + " " + Y1 + "H" + X1, Q.m, 0.9);
    if (s.map) o += pth("M" + X0 + " " + Yv(R[0][2]).toFixed(1) + "H" + X1, Q.v, 1.3, 'stroke-dasharray="5 4"') + pth("M" + (X1 - 66) + " 10h16", Q.v, 1.3, 'stroke-dasharray="5 4"') + tx(X1, 14, "MAP " + R[0][2], Q.v, "end", 11, 1);
    if (s.line) o += pth("M" + X0 + " " + Yv(s.line[0]).toFixed(1) + "H" + X1, Q.h, 1.5, 'stroke-dasharray="5 4"') + tx(X1 - 2, Yv(s.line[0]) + 13, s.line[1], Q.h, "end", 11, 1);
    (s.tags || []).forEach(function (g) { // name, s, unused, label s, label mmHg, anchor
      var px = X0 + g[1] * sc, py = Yv(drawn[0][Math.round(g[1] / DT)]), lx = X0 + g[3] * sc, ly = Yv(g[4]), up = ly < py, w = g[0].length * 5.6, sx = g[5] === "start" ? lx - 3 : g[5] === "end" && px > lx ? lx - 14 : g[5] === "end" ? (px < lx - w ? lx - w - 3 : lx - w / 2) : lx, sy = g[5] === "start" ? ly - 3 : up ? ly + 4 : ly - 11;
      var dx = px - sx, dy = py - sy, n = Math.sqrt(dx * dx + dy * dy), ex = px - dx / n * 4, ey = py - dy / n * 4, r = Math.atan2(dy, dx), h = function (d) { return (ex - 5 * Math.cos(r + d)).toFixed(1) + " " + (ey - 5 * Math.sin(r + d)).toFixed(1); };
      tops += pth("M" + sx.toFixed(1) + " " + sy.toFixed(1) + "L" + ex.toFixed(1) + " " + ey.toFixed(1) + "M" + h(0.45) + "L" + ex.toFixed(1) + " " + ey.toFixed(1) + "L" + h(-0.45), Q.k, 1) + tx(lx, ly, g[0], Q.k, g[5], 11, 1).replace('style="', 'stroke-width="3" style="paint-order:stroke;stroke:' + Q.b + ';');
    });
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
  return { C: C, SETS: SETS, draw: draw, data: data, nums: nums, sim: sim, set: function (k) { return ECGWAVE.wrap(C, draw, k); }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: "Simulated from a model of the heart, vessels and tubing of a school-age child, not recorded from a patient. Values are read from the waveform. PP, pulse pressure. Gray: reference waveform." }; }) };
})();
