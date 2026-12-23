"use strict";
/* Ventilator simulator. A one-compartment lung solved from the equation of motion:
   airway pressure + muscle pull = volume / compliance + resistance x flow + PEEP.
   It teaches patterns. It is not a patient monitor and must not set a real ventilator. */
var Vent = (function () {
  /* ---------- diseases and faults ---------- */
  // c: compliance factor, ri/re: resistance factors, sh: shunt, vd: dead space fraction added, co2: production factor, hco3
  var DIS = {
    normal: ["Healthy lung", { c: 1, ri: 1, re: 1, sh: 0.04, vd: 0, hco3: 24 }],
    ards: ["pARDS", { c: 0.36, ri: 1.1, re: 1.1, sh: 0.5, vd: 0.1, hco3: 25, rec: 1 }],
    asthma: ["Asthma", { c: 0.9, ri: 4.5, re: 10, sh: 0.1, vd: 0.02, hco3: 24 }],
    bronch: ["Bronchiolitis", { c: 0.65, ri: 2.4, re: 3.6, sh: 0.2, vd: 0.1, hco3: 25 }],
    ph: ["Right heart or PH", { c: 0.85, ri: 1, re: 1, sh: 0.1, vd: 0.1, hco3: 24, rv: 1 }],
    brain: ["Raised ICP", { c: 1, ri: 1, re: 1, sh: 0.06, vd: 0, hco3: 24, icp: 1 }],
    acid: ["Metabolic acidosis", { c: 1, ri: 1, re: 1, sh: 0.04, vd: 0, hco3: 9 }],
    preterm: ["Preterm lung", { c: 0.4, ri: 1.6, re: 1.6, sh: 0.34, vd: 0.05, hco3: 22, rec: 1, small: 1 }]
  };
  var FAULT = {
    none: ["No fault", "", ""],
    kink: ["Kinked or bitten tube", "Peak pressure jumps, plateau stays. Volume falls in pressure control.", "Straighten the tube, bite block, pass a suction catheter."],
    secr: ["Secretions", "Saw-tooth on the flow curve and on the flow–volume loop.", "Suction, drain water from the circuit, humidify."],
    spasm: ["Bronchospasm", "Long scooped expiration that does not reach zero. Peak minus plateau widens.", "Bronchodilator. Rate down, inspiratory time down."],
    leak: ["Cuff or circuit leak", "Volume does not come back to zero. Loops stay open.", "Check cuff, tube size and connections."],
    ptx: ["Pneumothorax", "Plateau up, volume down, BP and SpO₂ fall together.", "Needle, then chest drain. Do not wait for a film."],
    main: ["Tube in one lung", "Plateau up, SpO₂ falls slowly, one side silent.", "Pull back to the right depth, then film."],
    out: ["Tube out or disconnected", "Pressure and end-tidal CO₂ go to zero.", "Mask ventilation now. Check every joint, then reintubate."],
    weak: ["Missed efforts", "Small bumps on expiratory flow that start no breath.", "Treat trapping, sensitive trigger, less support."],
    hunger: ["Flow hunger", "Pressure curve is scooped during inspiration.", "More flow, shorter Ti, or pressure control. Look for pain and hypoxia."],
    dbl: ["Double trigger", "Two breaths with almost no expiration between: stacked volume.", "Longer Ti, treat drive, sedate if needed."],
    auto: ["Auto-trigger", "Breaths faster than set, without effort.", "Drain water, fix the leak, make the trigger less sensitive."],
    late: ["Late cycling", "Pressure spike at the end of the breath: the child is already breathing out.", "Shorten the inspiratory time."],
    rev: ["Reverse trigger", "An effort follows each machine breath, in deep sedation.", "Lighten sedation, or relax briefly."]
  };
  var HF_OK = { none: 1, kink: 1, secr: 1, leak: 1, ptx: 1, main: 1, out: 1 };
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function sat(p) { p = Math.max(p, 1); return 1 / (23400 / (p * p * p + 150 * p) + 1); }
  function normRate(a) { return a < 0.1 ? 40 : a < 1 ? 30 : a < 6 ? 22 : a < 12 ? 18 : 15; }
  function normTi(a) { return a < 0.1 ? 0.35 : a < 1 ? 0.5 : a < 6 ? 0.7 : a < 12 ? 0.8 : 1; }

  /* ---------- engine ---------- */
  function Sim(w, age) {
    this.w = w; this.age = age; this.dis = "normal"; this.fault = "none"; this.t = 0; this.V = 0; this.phase = "exp"; this.tp = 9; this.volV = 0; this.hold = null;
    this.set = { mode: "vc", vt: 7, dp: 12, rr: normRate(age), ti: normTi(age), peep: 5, fio2: 40, ps: 8, map: 16, amp: 40, hz: 10, hti: 33, relax: false };
    this.pt = 0; this.m = { peak: 0, plat: 0, vti: 0, vte: 0, auto: 0, mean: 0, rr: 0 }; this.acc = { p: 0, n: 0, pk: 0, mx: 0, pv: 0, vi: 0, ve: 0 }; this.breaths = []; this.loop = []; this.last = []; this.gas = null; this.update(true);
  }
  Sim.prototype.mech = function () {
    var d = DIS[this.dis][1], f = this.fault, s = this.set, c = 1.0 * d.c * this.w, r = 6 + 140 / (this.w + 1), ri = r * d.ri, re = r * 1.15 * d.re;
    if (d.rec) { var pe = s.mode === "hfov" ? s.map - 6 : s.peep; c *= 0.8 + 0.4 / (1 + Math.exp(-(pe - 8) / 2)); }
    var q0 = 0.007 * this.w / normTi(this.age); if (f === "kink") { ri += 36 / q0; re += 9 / q0; } if (f === "secr") { ri *= 1.7; re *= 1.8; } if (f === "spasm") { ri += 13 / q0; re += 22 / q0; } if (f === "weak") re *= 4.5;
    if (f === "ptx") c *= 0.4; if (f === "main") { c *= 0.5; ri *= 1.5; re *= 1.5; }
    return { c: c / 1000, ri: ri, re: re, leak: f === "leak" ? 0.0006 * Math.sqrt(this.w) : 0 }; // L/cmH2O, cmH2O/L/s, L/s/cmH2O
  };
  Sim.prototype.pel = function (V) { var c = this.k.c, x = V / c; return x + Math.pow(Math.max(0, x - 23), 2) * 0.1; };
  // muscle pull (cmH2O): positive helps inspiration
  Sim.prototype.mus = function (dt) {
    var f = this.fault, s = this.set; if (s.relax || f === "out") return 0;
    if (f === "rev") { if (this.phase === "insp" && this.tp > s.ti * 0.55 && !this.eff) this.eff = 1e-6; if (this.eff) { this.eff += dt; var x = this.eff / Math.max(0.5, s.ti * 1.1); if (x >= 1) { this.eff = 0; return 0; } return 9 * Math.sin(Math.PI * x); } return 0; }
    if (f === "late") { var h = s.ti * 0.72; return this.phase === "insp" && this.tp > h && s.ti > 0.6 * normTi(this.age) ? -9 * Math.min(1, (this.tp - h) / 0.08) : 0; }
    var amp = { weak: 3.4, hunger: 9, dbl: 13 }[f] || (s.mode === "ps" ? 6 : 0); if (!amp) return 0;
    var per = 60 / (f === "weak" ? s.rr * 1.5 : f === "dbl" ? s.rr * 1.05 : s.mode === "ps" ? normRate(this.age) : s.rr * 1.15), len = f === "dbl" ? s.ti * 1.9 : f === "hunger" ? s.ti * 0.95 : normTi(this.age) * 0.9;
    len = Math.min(len, per * 0.75); this.pt += dt; if (this.pt >= per) this.pt -= per; return this.pt < len ? amp * Math.sin(Math.PI * Math.pow(this.pt / len, 0.8)) : 0;
  };
  Sim.prototype.begin = function () {
    var a = this.acc; if (a.n) { this.m.mean = a.p / a.n; this.m.peak = Math.max(a.pk, this.pk0 || 0); this.pk0 = a.pk; this.m.plat = Math.max(a.mx, this.mx0 || 0); this.mx0 = a.mx; this.m.vti = a.vi * 1000; this.m.vte = (a.ve + (this.ve0 == null ? a.ve : this.ve0)) * 500; this.ve0 = a.ve; this.m.vp = (a.pv + (this.pv0 == null ? a.pv : this.pv0)) * 500; this.pv0 = a.pv; }
    this.breaths.push(this.t); while (this.breaths.length > 1 && this.t - this.breaths[0] > 12) this.breaths.shift();
    if (this.breaths.length > 1) this.m.rr = 60 * (this.breaths.length - 1) / (this.t - this.breaths[0]);
    this.m.auto = Math.max(0, this.pel(this.V) - this.set.peep); this.acc = { p: 0, n: 0, pk: 0, mx: 0, pv: 0, vi: 0, ve: 0 };
    this.volV = 0; this.last = this.loop; this.loop = []; this.phase = "insp"; this.tp = 0; this.pkQ = 0; this.update();
  };
  Sim.prototype.step = function (dt) {
    if (this.set.mode === "hfov") return this.stepHF(dt);
    var s = this.set, k = this.k, f = this.fault, pm = this.mus(dt), Pel = this.pel(this.V), Q = 0, P = s.peep, ps = s.mode === "ps";
    this.t += dt; this.tp += dt;
    if (f === "out") { Q = -Pel / k.re; this.V = Math.max(0, this.V + Q * dt); if (this.tp > 60 / s.rr) this.begin(); this.phase = "exp"; return this.out(0, 0, dt, 0); }
    if (this.hold === "exp" && this.phase === "exp" || this.hold === "expH") { this.hold = "expH"; P = Pel - pm; this.phase = "exp"; return this.out(P, 0, dt, 0); }
    if (this.phase === "insp") {
      var rise = Math.min(1, this.tp / 0.08);
      if (s.mode === "vc") { Q = s.vt * this.w / 1000 / s.ti * (1 - Math.exp(-this.tp / 0.025)); P = Pel + k.ri * Q - pm; if (P > 70) { P = 70; Q = Math.max(0, (70 + pm - Pel) / k.ri); } }
      else { P = s.peep + (ps ? s.ps : s.dp) * rise; Q = (P + pm - Pel) / k.ri; if (f === "late" && pm < 0) P += -pm * 0.5; }
      this.pkQ = Math.max(this.pkQ || 0, Q);
      if (ps ? (this.tp > 0.15 && Q < 0.25 * this.pkQ) || this.tp > 1.6 : this.tp >= s.ti) { if (this.hold === "insp" || s.pause) this.phase = "hold"; else this.phase = "exp"; this.tp = 0; this.pend = Math.min(P, Pel + 1); }
    } else if (this.phase === "hold") { P = Pel - pm; if (this.hold !== "insp" && this.tp >= (s.pause || 0)) { this.phase = "exp"; this.tp = 0; } return this.out(P, 0, dt, 0); }
    else {
      if (f === "dbl" && this.tp <= 0.1) pm = 0;
      var vz = (Math.max(this.pend || 0, s.peep) - s.peep) * Math.exp(-this.tp / 0.045); Q = (s.peep + vz + pm - Pel) / k.re; P = s.peep + vz + (Q < 0 ? Math.min(3, -Q * k.re * 0.04) : -Math.min(2, Q * k.re * 0.25));
      var per = 60 / s.rr, trig = 0.0015 * Math.sqrt(this.w) * 2, go = !ps && this.tp + s.ti >= per;
      if (this.tp > (f === "dbl" ? 0.1 : 0.18) && Q > trig && pm > 1) { go = true; if (f === "dbl") Q = 0; }
      if (f === "auto" && this.tp > 0.25 && Math.sin(this.t * 7.3) > 0.985) go = true;
      if (ps && this.tp > 15) go = true;
      if (go) this.begin();
    }
    this.V = Math.max(0, this.V + Q * dt);
    var L = k.leak * Math.max(0, P), Qv = Q + L, n = f === "secr" ? 0.16 * Qv * Math.sin(2 * Math.PI * (11 + 2 * Math.sin(this.t * 3)) * this.t) : f === "auto" ? 0.0035 * Math.sqrt(this.w) * Math.sin(2 * Math.PI * 4 * this.t) : 0;
    return this.out(P, Qv + n, dt, Pel, Q);
  };
  Sim.prototype.out = function (P, Q, dt, Pel, Qp) {
    var a = this.acc; a.mx = Math.max(a.mx, Pel || 0); if (Qp > 0) a.pv += Qp * dt; a.p += P; a.n++; a.pk = Math.max(a.pk, P); if (Q > 0) a.vi += Q * dt; else a.ve -= Q * dt; this.volV += Q * dt;
    var o = { t: this.t, p: P, q: Q * 60, v: this.volV * 1000, a: this.pel(this.V) }; this.ld = (this.ld || 0) + dt; if (this.ld > 0.008) { this.ld = 0; this.loop.push(o); if (this.loop.length > 900) this.loop.shift(); } return o;
  };
  Sim.prototype.hf = function () { // stroke volume (mL) and pressure transmitted to the lung
    var s = this.set, k = this.k, om = 2 * Math.PI * s.hz, I = 0.045 / Math.sqrt(this.w), R = 1.35 * (k.ri + k.re) / 2, X = om * I - 1 / (om * k.c), Z = Math.sqrt(R * R + X * X);
    var vt = s.amp / (om * Z) * 1000 * (0.75 + s.hti / 132) * (this.fault === "leak" ? 0.8 : 1); return { vt: vt, dpl: vt / 1000 / k.c };
  };
  Sim.prototype.stepHF = function (dt) {
    var s = this.set, h = this.h, w = 2 * Math.PI * s.hz, off = this.fault === "out", mp = off ? 0 : this.fault === "leak" ? s.map * 0.75 : s.map, V0 = mp <= 28 ? mp * this.k.c : 0; this.t += dt; if (!V0) V0 = this.k.c * (28 + (mp - 28) / 2.6);
    this.V += (V0 - this.V) * Math.min(1, dt * 3); var ph = w * this.t, y = off ? 0 : Math.sin(ph) + 0.12 * Math.sin(2 * ph), P = mp + s.amp / 2 * y * (off ? 0 : 1), v = off ? 0 : h.vt / 2 * Math.sin(ph - 1.3), q = off ? 0 : h.vt / 2000 * w * Math.cos(ph - 1.3) * 60, a = mp + h.dpl / 2 * Math.sin(ph - 1.3);
    if (this.fault === "secr") q += 0.12 * Math.abs(q) * Math.sin(97 * this.t);
    var o = { t: this.t, p: P, q: q, v: v + h.vt / 2, a: off ? 0 : a }; this.ld = (this.ld || 0) + dt; if (this.ld > 0.002) { this.ld = 0; this.loop.push(o); if (this.loop.length > 260) this.loop.shift(); this.last = this.loop; }
    this.m.mean = mp; this.m.peak = mp + s.amp / 2; this.m.plat = mp; this.m.auto = 0; this.m.vti = h.vt; this.m.vte = h.vt; this.m.rr = s.hz * 60; this.tk = (this.tk || 0) + dt; if (this.tk > 0.3) { this.tk = 0; this.update(); } return o;
  };
  // gas exchange and circulation: steady state for these settings, approached over a few breaths
  Sim.prototype.update = function (now) {
    this.k = this.mech(); var s = this.set, d = DIS[this.dis][1], m = this.m, w = this.w, f = this.fault, hf = s.mode === "hfov", vco2 = (w < 5 ? 8.4 : w < 25 ? 5 : 3.6) * w, va, pm, tot;
    if (hf) { this.h = this.hf(); pm = s.map; tot = s.map - 6; var vk = this.h.vt / w; va = s.hz * vk * vk / 58 * vco2 * 0.863 / 40 * (1 - d.vd); }
    else { var vt = Math.max(0.5 * w, m.vp || (s.mode === "vc" ? s.vt * w : 7 * w)), rr = m.rr || s.rr, vd = 2.1 * w + (d.vd + Math.min(0.3, m.auto * 0.015)) * vt; va = Math.max(0.12, (vt - vd) / vt) * vt * rr / 1000; pm = m.mean || s.peep + 4; tot = s.peep + m.auto; if (m.plat > 30) va *= 1 - Math.min(0.35, (m.plat - 30) * 0.03); }
    if (f === "out") va = 0.02 * w / 10; if (f === "ptx") va *= 0.75;
    var pco2 = clamp(0.863 * vco2 / Math.max(va, 1e-4), 12, f === "out" ? 95 : 150), sh = d.sh;
    if (d.rec) sh = 0.07 + (sh - 0.02) / (1 + Math.exp((tot - 9) / 1.7)); else if (tot < 3) sh += 0.1; if (tot > 18) sh += (tot - 18) * 0.012;
    if (f === "ptx") sh = Math.max(sh + 0.25, 0.42); if (f === "main") sh = Math.max(sh + 0.18, 0.36); if (f === "secr") sh += 0.1; if (f === "out") sh = 0.9; sh = Math.min(sh, 0.9);
    var F = f === "out" ? 0.21 : s.fio2 / 100, PA = Math.max(20, F * 713 - pco2 / 0.8), hb = 11.5, cc = 1.34 * hb * sat(PA) + 0.003 * PA, over = Math.max(0, pm - (hf ? 20 : 13)) + 1.7 * m.auto, co = clamp(1 - over * (d.rv ? 0.045 : 0.028), 0.25, 1) * (f === "ptx" ? 0.5 : 1), ca = cc - 4.2 / co * sh / (1 - sh), lo = 18, hi = 700, i, x;
    for (i = 0; i < 40; i++) { x = (lo + hi) / 2; if (1.34 * hb * sat(x) + 0.003 * x > ca) hi = x; else lo = x; }
    var g = { co2: pco2, o2: lo, map: clamp((this.age < 0.1 ? 45 : 58 + 1.5 * Math.min(this.age, 14)) * (0.2 + 0.8 * co), 18, 90) };
    if (now || !this.gas) this.gas = g; else for (x in g) this.gas[x] += (g[x] - this.gas[x]) * 0.22;
    this.gas.ph = 6.1 + Math.log(d.hco3 / (0.0307 * this.gas.co2)) / Math.LN10 + (Math.max(0, this.gas.co2 - 40) * 0.0008); this.gas.sat = 100 * sat(this.gas.o2); this.gas.et = f === "out" ? 0 : hf ? null : Math.max(5, this.gas.co2 * (1 - 0.05 - d.vd * 1.1)); this.sh = sh;
  };
  Sim.prototype.run = function (sec, cb, dt) { var h = dt || (this.set.mode === "hfov" ? 0.001 : 0.002), n = Math.round(sec / h); for (var i = 0; i < n; i++) { var o = this.step(h); if (cb) cb(o); } };
  Sim.prototype.targets = function () {
    var g = this.gas, m = this.m, s = this.set, d = this.dis, hf = s.mode === "hfov", pre = DIS[d][1].small, ob = d === "asthma" || d === "bronch";
    var T = [["SpO₂", Math.round(g.sat) + "%", pre ? g.sat >= 89 && (g.sat <= 95.5 || s.fio2 <= 21) : g.sat >= (d === "ards" ? 88 : d === "brain" ? 94 : 92), pre ? "90–94" : d === "ards" ? "88 or more" : d === "brain" ? "94 or more" : "92 or more"],
      ["PaCO₂", Math.round(g.co2) + "", d === "brain" ? g.co2 >= 34 && g.co2 <= 41 : d === "acid" ? g.co2 <= 30 : g.co2 >= 32, d === "brain" ? "35–40" : d === "acid" ? "Below 30" : "Follow pH"],
      ["pH", g.ph.toFixed(2), g.ph >= (d === "ph" ? 7.35 : d === "acid" ? 7.1 : ob ? 7.15 : 7.2) && g.ph <= 7.5, d === "ph" ? "7.35–7.50" : d === "acid" ? "7.10 or more" : ob ? "7.15 or more" : "7.20–7.50"],
      ["Mean BP", Math.round(g.map) + "", g.map >= (this.age < 0.1 ? 34 : 45 + 1.5 * Math.min(this.age, 14)), "Age"]];
    if (hf) T.push(["Volume/kg", (this.h.vt / this.w).toFixed(1), this.h.vt / this.w >= 0.9 && this.h.vt / this.w <= 3.2, "1–3 mL"], ["Mean paw", Math.round(s.map) + "", s.map <= 30, "30 or less"]);
    else T.push(["Plateau", Math.round(m.plat) + "", m.plat <= 28.5, "28 or less"], ["Driving", Math.round(m.plat - s.peep - m.auto) + "", m.plat - s.peep - m.auto <= 15.5, "15 or less"], ["Volume/kg", (m.vte / this.w).toFixed(1), m.vte / this.w >= 3.8 && m.vte / this.w <= 8.6, "5–8 mL"], ["Trapped", m.auto.toFixed(1), m.auto <= (ob ? 5 : 2), ob ? "5 or less" : "2 or less"]);
    T.push(["FiO₂", s.fio2 + "%", s.fio2 <= 60, "60 or less"]); return T;
  };
  Sim.prototype.coach = function () {
    var m = this.m, s = this.set, g = this.gas, d = this.dis, L = [], f = FAULT[this.fault], hf = s.mode === "hfov";
    if (this.fault !== "none") L.push(["See: " + f[1], "a"], ["Do: " + f[2], "b"]);
    if (hf) {
      if (g.sat < 88) L.push([s.map < 14 && DIS[d][1].rec ? "Oxygen is low and the lung is under-filled: raise the mean pressure." : "Oxygen is low: check FiO₂, mean pressure and the film.", "b"]);
      if (g.ph < 7.2) L.push([s.amp < 85 ? "CO₂ is high: raise the amplitude." : "Amplitude is at its limit: lower the frequency.", "b"]);
      if (s.map > 26) L.push(["High mean pressure squeezes the heart. Watch BP.", "a"]);
      if (!L.length) L.push(["The yellow line is pressure at the tube. The white line is what the lung feels: most of the swing is lost on the way.", "a"]); return L;
    }
    if (m.auto > 2) L.push(["Flow does not reach zero before the next breath: " + m.auto.toFixed(1) + " cmH₂O of trapped air. Lower the rate or shorten Ti.", "b"]);
    if (m.peak - m.plat > 10 && s.mode === "vc") L.push(["Peak is " + Math.round(m.peak - m.plat) + " above plateau: the problem is the airway or tube, not the lung.", "a"]);
    if (m.plat > 28) L.push(["Plateau is above 28: the loop bends into a beak. Lower the volume or pressure.", "b"]);
    if (s.mode !== "vc" && m.vti / this.w < 4.5) L.push(["Volume is only " + (m.vti / this.w).toFixed(1) + " mL/kg: resistance or stiffness is eating the pressure.", "a"]);
    if (m.vti / this.w > 9) L.push(["Volume is above 9 mL/kg: lower the pressure.", "b"]);
    if (g.sat < 88 && DIS[d][1].rec && s.peep < 9) L.push(["Oxygen is low from collapsed lung: raise PEEP rather than FiO₂.", "b"]);
    if (d === "brain" && g.co2 < 34) L.push(["PaCO₂ below 35 cuts blood flow to the brain. Lower the rate.", "b"]); if (d === "brain" && g.co2 > 41) L.push(["PaCO₂ above 40 raises brain pressure. Raise the rate.", "b"]);
    if (d === "acid" && g.ph < 7.1) L.push(["The child was blowing off CO₂. Raise the rate to match it.", "b"]); if (g.ph < 7.2 && d !== "acid" && m.auto <= 2) L.push(["pH is below 7.20: raise the rate, or the volume if the plateau allows.", "b"]);
    if (!L.length) L.push(["Everything is within target. Change one setting and watch what moves.", "ok"]); return L.slice(0, 4);
  };

  /* ---------- practice cases ---------- */
  var CASES = [
    ["Asthma, BP falling", "Six-year-old, just intubated. Rate 24, long Ti. BP drops.", { dis: "asthma", w: 20, age: 6, set: { mode: "vc", vt: 8, rr: 24, ti: 0.9, peep: 5, fio2: 60 } }, { rr: 14, ti: 0.6, vt: 8, peep: 4 }, "Air was trapped. Time to breathe out is the treatment."],
    ["pARDS, SpO₂ 80%", "FiO₂ is 0.8 with PEEP 5.", { dis: "ards", w: 15, age: 3, set: { mode: "vc", vt: 9, rr: 24, ti: 0.7, peep: 5, fio2: 80 } }, { vt: 5.5, rr: 32, peep: 13, fio2: 50 }, "PEEP opened the lung; a smaller volume keeps it safe."],
    ["High pressure alarm", "Volume control. Peak jumps to 50, plateau does not move.", { dis: "normal", w: 12, age: 2, fault: "kink", set: { mode: "vc", vt: 7, rr: 24, ti: 0.6, peep: 5, fio2: 40 } }, { fault: "none" }, "Wide gap between peak and plateau: tube first."],
    ["Sudden collapse", "Pressure control. Volume halves, SpO₂ and BP fall.", { dis: "ards", w: 10, age: 1, fault: "ptx", set: { mode: "pc", dp: 14, rr: 30, ti: 0.6, peep: 10, fio2: 60 } }, { fault: "none" }, "Pneumothorax. Needle first, film later."],
    ["Head injury", "PaCO₂ is 28. The nurse asks if this is good.", { dis: "brain", w: 25, age: 8, set: { mode: "vc", vt: 8, rr: 24, ti: 0.8, peep: 5, fio2: 40 } }, { rr: 17, vt: 7 }, "Low CO₂ closes brain vessels. Aim for 35–40."],
    ["DKA after intubation", "pH falls after the tube at a 'normal' rate.", { dis: "acid", w: 30, age: 10, set: { mode: "vc", vt: 7, rr: 16, ti: 0.8, peep: 5, fio2: 40 } }, { rr: 28, vt: 8, ti: 0.7 }, "The child's own fast breathing was keeping the pH up."],
    ["HFOV, CO₂ 90", "Infant on 14 Hz with a weak wiggle.", { dis: "ards", w: 6, age: 0.5, set: { mode: "hfov", map: 20, amp: 34, hz: 14, fio2: 60 } }, { amp: 44, hz: 11 }, "More amplitude and a lower frequency both raise the volume."],
    ["Fighting the machine", "Two breaths stack again and again.", { dis: "normal", w: 14, age: 3, fault: "dbl", set: { mode: "vc", vt: 5, rr: 24, ti: 0.45, peep: 5, fio2: 40 } }, { fault: "none", ti: 0.75, vt: 7 }, "Give the breath the child asks for, then treat the cause of the drive."]
  ];

  /* ---------- screen ---------- */
  var live = null;
  function e(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  var CTL = {
    vt: ["Tidal volume", "mL/kg", 3, 12, 0.5], dp: ["Pressure above PEEP", "cmH₂O", 5, 35, 1], ps: ["Pressure support", "cmH₂O", 4, 24, 1], rr: ["Rate", "/min", 6, 60, 1], ti: ["Inspiratory time", "s", 0.25, 1.5, 0.05], peep: ["PEEP", "cmH₂O", 0, 24, 1], fio2: ["FiO₂", "%", 21, 100, 1],
    map: ["Mean pressure", "cmH₂O", 8, 38, 1], amp: ["Amplitude", "cmH₂O", 15, 90, 1], hz: ["Frequency", "Hz", 4, 15, 0.5], hti: ["Inspiratory time", "%", 30, 50, 1]
  };
  var USE = { vc: ["vt", "rr", "ti", "peep", "fio2"], pc: ["dp", "rr", "ti", "peep", "fio2"], ps: ["ps", "peep", "fio2"], hfov: ["map", "amp", "hz", "hti", "fio2"] }, MODE = { vc: "Volume", pc: "Pressure", ps: "Support", hfov: "HFOV" };
  function preset(sim) { // sensible first settings for the lung chosen
    var s = sim.set, r = normRate(sim.age), t = normTi(sim.age), P = { normal: [7, 5, r, t, 30], ards: [6, 10, Math.round(r * 1.35), t, 55], asthma: [8, 4, Math.max(10, Math.round(r * 0.55)), t * 0.85, 45], bronch: [7, 6, Math.round(r * 0.8), t * 0.9, 45], ph: [7, 5, Math.round(r * 1.15), t * 0.9, 45], brain: [7, 5, r, t, 35], acid: [8, 5, Math.round(r * 1.7), t * 0.75, 30], preterm: [5.5, 7, 50, 0.35, 35] }[sim.dis];
    s.vt = P[0]; s.peep = P[1]; s.rr = clamp(P[2], 6, 60); s.ti = Math.round(P[3] * 20) / 20; s.fio2 = P[4]; var k = sim.mech(); s.dp = clamp(Math.round(s.vt * sim.w / 1000 / k.c / (1 - Math.exp(-(s.ti - 0.05) / k.ri / k.c))), 5, 35); s.ps = clamp(s.dp - 5, 4, 20);
    s.hz = sim.w < 2 ? 13 : sim.w <= 12 ? 11 : sim.w <= 20 ? 9 : sim.w <= 30 ? 8 : 6; s.map = sim.dis === "ards" ? 20 : sim.dis === "preterm" ? 13 : 14; s.amp = clamp(Math.round(sim.w < 4 ? 26 : 44 + sim.w * 0.8), 20, 88); s.hti = 33;
  }

  function mount(main, o) {
    unmount(); var w = o.weight() || 12, a = o.age(); if (a == null || !isFinite(a)) a = Math.max(0, (w - 7) / 3 - 1 > 0 ? (w - 7) / 3 : w < 4 ? 0.05 : 0.5); w = clamp(w, 0.6, 90);
    var S = { sim: new Sim(w, a), buf: [], play: !matchMedia("(prefers-reduced-motion: reduce)").matches, ghost: null, kase: null }, sim = S.sim, start = DIS[o.start] ? o.start : o.start === "hfov" ? "ards" : "normal"; sim.dis = start; if (start === "preterm" && !(o.weight() < 3)) sim.w = 1.2; if (start === "preterm") sim.age = 0; preset(sim); if (o.start === "hfov") sim.set.mode = "hfov"; sim.update(true); sim.run(12); sim.update(true);
    function opts(m, v) { return Object.keys(m).map(function (k) { return '<option value="' + k + '"' + (k === v ? " selected" : "") + ">" + e(m[k][0]) + "</option>"; }).join(""); }
    main.innerHTML = '<div class="ph"><div><a class="crumb" href="#/pathway/vent-cmv">Ventilation chapter</a><h1>Ventilator Simulator</h1><p class="muted" id="v-who"></p></div></div>' +
      '<div class="vs"><div class="vs-mon"><div class="vs-num" id="v-num"></div><canvas id="v-w" role="img" aria-label="Live pressure, flow and volume curves"></canvas><div class="vs-bar"><button data-v="play" id="v-play"></button><button data-v="insp" aria-pressed="false">Hold in</button><button data-v="exp" aria-pressed="false">Hold out</button><button data-v="ghost" aria-pressed="false">Keep loop</button></div></div>' +
      '<div class="vs-side"><div class="seg" role="group" aria-label="Mode">' + Object.keys(MODE).map(function (k) { return '<button data-m="' + k + '">' + MODE[k] + "</button>"; }).join("") + '</div><div id="v-ctl"></div><label class="ck vs-rx"><input type="checkbox" id="v-rx"> Relaxed (no breathing effort)</label></div>' +
      '<div class="vs-co" id="v-co" aria-live="polite"></div>' +
      '<div class="vs-lp"><canvas id="v-l" role="img" aria-label="Pressure–volume and flow–volume loops"></canvas></div>' +
      '<div class="vs-pick"><label>Lung<select id="v-d">' + opts(DIS, sim.dis) + '</select></label><label>Fault<select id="v-f">' + opts(FAULT, "none") + '</select></label><label>Weight (kg)<input id="v-wt" inputmode="decimal" autocomplete="off" value="' + Math.round(sim.w * 10) / 10 + '"></label></div>' +
      '<section class="vs-tg"><h2>Targets</h2><ul id="v-tg"></ul></section>' +
      '<section class="vs-cs"><h2>Fix the patient</h2><p class="muted small">Each case opens with a wrong setting or a fault. Bring the targets to green.</p><ul class="rows">' + CASES.map(function (c, i) { return '<li><button class="r" data-c="' + i + '"><span><b>' + e(c[0]) + "</b><small>" + e(c[1]) + "</small></span></button></li>"; }).join("") + "</ul></section></div>" +
      '<p class="sign">A teaching model of one lung compartment. Gas and pressure numbers show direction, not a prediction for a real child. Set real ventilators from the child, the gas and the chapter.</p>';
    var $ = function (q) { return main.querySelector(q); }, cw = $("#v-w"), cl = $("#v-l"), gx = cw.getContext("2d"), gl = cl.getContext("2d"), dpr = Math.min(2, window.devicePixelRatio || 1), W, H, LW, LH, raf = 0, lastT = 0, tick = 0, scale = { p: 40, q: 30, v: 100 };
    function size() { W = cw.clientWidth; H = cw.clientHeight; cw.width = W * dpr; cw.height = H * dpr; gx.setTransform(dpr, 0, 0, dpr, 0, 0); LW = cl.clientWidth; LH = cl.clientHeight; cl.width = LW * dpr; cl.height = LH * dpr; gl.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function span() { var s = sim.set; return s.mode === "hfov" ? 0.8 : clamp(60 / (s.mode === "ps" ? normRate(sim.age) : s.rr) * 3.4, 4, 14); }
    function ctl() {
      var s = sim.set; $("#v-ctl").innerHTML = USE[s.mode].map(function (k) { var c = CTL[k], id = "v-" + k; return '<div class="vs-c"><label for="' + id + '">' + c[0] + '</label><output class="num" id="' + id + 'o"></output><button data-s="' + k + '" data-n="-1" aria-label="Lower ' + c[0] + '">−</button><input type="range" id="' + id + '" data-k="' + k + '" min="' + c[2] + '" max="' + c[3] + '" step="' + c[4] + '" value="' + s[k] + '"><button data-s="' + k + '" data-n="1" aria-label="Raise ' + c[0] + '">+</button></div>'; }).join("");
      main.querySelectorAll("[data-m]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.m === s.mode); });
      ["insp", "exp"].forEach(function (h) { $('[data-v="' + h + '"]').disabled = s.mode === "hfov"; });
      Array.prototype.forEach.call($("#v-f").options, function (p) { p.disabled = s.mode === "hfov" && !HF_OK[p.value]; }); if (s.mode === "hfov" && !HF_OK[sim.fault]) sim.fault = "none"; $("#v-f").value = sim.fault; $("#v-d").value = sim.dis; $("#v-rx").checked = s.relax; $("#v-rx").parentNode.hidden = s.mode === "hfov"; vals();
    }
    function vals() { var s = sim.set; USE[s.mode].forEach(function (k) { var x = s[k], u = CTL[k][1]; $("#v-" + k).value = x; $("#v-" + k + "o").textContent = (k === "ti" ? x.toFixed(2) : Math.round(x * 10) / 10) + " " + u + (k === "vt" ? " · " + Math.round(x * sim.w) + " mL" : k === "ti" ? " · 1:" + Math.max(0, (60 / s.rr - s.ti) / s.ti).toFixed(1) : ""); }); $("#v-who").textContent = Math.round(sim.w * 10) / 10 + " kg, " + DIS[sim.dis][0] + (S.kase != null ? ". Case: " + CASES[S.kase][0] : ""); }
    function txt() {
      var m = sim.m, g = sim.gas, hf = sim.set.mode === "hfov", N = hf ? [["Mean", Math.round(m.mean), "p"], ["Volume", m.vti < 20 ? m.vti.toFixed(1) : Math.round(m.vti), "v"], ["SpO₂", Math.round(g.sat), "s"], ["PaCO₂", Math.round(g.co2), "c"]] : [["Peak", Math.round(m.peak), "p"], ["Plateau", Math.round(m.plat), "p"], ["Volume", m.vte < 20 ? m.vte.toFixed(1) : Math.round(m.vte), "v"], ["Rate", Math.round(m.rr || sim.set.rr), "q"], ["SpO₂", Math.round(g.sat), "s"], ["EtCO₂", Math.round(g.et), "c"]];
      $("#v-num").innerHTML = N.map(function (n) { return '<span class="' + n[2] + '"><small>' + n[0] + "</small><b>" + n[1] + "</b></span>"; }).join("");
      var T = sim.targets(); $("#v-tg").innerHTML = T.map(function (t) { return '<li class="' + (t[2] ? "ok" : "no") + '"><small>' + t[0] + '</small><b class="num">' + t[1] + "</b><i>" + (t[2] ? "OK" : "Off") + " · " + t[3] + "</i></li>"; }).join("");
      var C = sim.coach(), won = S.kase != null && sim.t - S.t0 > 6 && sim.fault === "none" && T.every(function (t) { return t[2]; }), h = (S.kase != null ? "<p><b>" + (won ? "Solved. " + e(CASES[S.kase][4]) : e(CASES[S.kase][1])) + "</b>" + (won ? "" : ' <button class="link" data-v="fix">Show the fix</button>') + "</p>" : "") + C.map(function (c) { return '<p class="' + c[1] + '">' + e(c[0]) + "</p>"; }).join("");
      if (h !== S.html) { S.html = h; $("#v-co").innerHTML = h; }
    }
    function nice(x) { var a = [5, 10, 15, 20, 30, 40, 50, 60, 80, 100, 150, 200, 300, 400, 600, 800, 1200]; for (var i = 0; i < a.length; i++) if (x <= a[i]) return a[i]; return 2000; }
    function scales() { var p = 1, q = 1, v = 1; S.buf.concat(sim.last).forEach(function (o) { if (o) { p = Math.max(p, o.p); q = Math.max(q, Math.abs(o.q)); v = Math.max(v, o.v); } }); scale = { p: nice(Math.max(20, p * 1.08)), q: nice(Math.max(5, q * 1.08)), v: nice(Math.max(5, v * 1.08)) }; }
    function draw() {
      gx.clearRect(0, 0, W, H); var sp = span(), rows = [["p", "Pressure cmH₂O", "#ffd34e", 0], ["q", "Flow L/min", "#5fe3b0", 1], ["v", "Volume mL", "#74b8ff", 0]], h = H / 3, x0 = 34, ww = W - x0 - 6, head = sim.t % sp; gx.font = "11px -apple-system, Segoe UI, sans-serif"; gx.lineJoin = "round";
      rows.forEach(function (r, i) {
        var top = i * h + 17, bot = (i + 1) * h - 7, mid = r[3] ? (top + bot) / 2 : bot, mx = scale[r[0]], k = (r[3] ? (bot - top) / 2 : bot - top) / mx, y = function (v) { return clamp(mid - v * k, top - 3, bot + 3); };
        gx.strokeStyle = "rgba(255,255,255,.14)"; gx.lineWidth = 1; gx.beginPath(); [mx, 0].concat(r[3] ? [-mx] : [mx / 2]).forEach(function (v) { gx.moveTo(x0, y(v)); gx.lineTo(W - 6, y(v)); }); gx.stroke();
        gx.fillStyle = "#b9c6c1"; gx.textAlign = "right"; gx.fillText(mx, x0 - 5, y(mx) + 4); gx.fillText("0", x0 - 5, y(0) + 4); gx.textAlign = "left"; gx.fillStyle = r[2]; gx.fillText(r[1], x0 + 4, i * h + 12);
        function line(key, col, lw) { gx.strokeStyle = col; gx.lineWidth = lw; gx.beginPath(); var on = false, px = -1; for (var j = 0; j < S.buf.length; j++) { var o = S.buf[j], tt = o.t % sp, age = sim.t - o.t; if (age > sp * 0.96) continue; var x = x0 + tt / sp * ww; if (!on || x < px) gx.moveTo(x, y(o[key])); else gx.lineTo(x, y(o[key])); on = true; px = x; } gx.stroke(); }
        line(r[0], r[2], 2.1); if (!i && sim.set.mode === "hfov") line("a", "rgba(255,255,255,.85)", 1.4);
      });
      gx.fillStyle = "rgba(255,255,255,.5)"; gx.fillRect(x0 + head / sp * ww, 14, 1.5, H - 18);
    }
    function loops() {
      gl.clearRect(0, 0, LW, LH); var hw = LW / 2, hf = sim.set.mode === "hfov"; gl.font = "11px -apple-system, Segoe UI, sans-serif";
      [["p", "v", "Pressure–volume", "Pressure", "Volume"], ["v", "q", "Flow–volume", "Volume", "Flow"]].forEach(function (g, i) {
        var L = i * hw + 30, R = (i + 1) * hw - 10, T = 24, B = LH - 22, fl = g[1] === "q", mx = scale[g[0]], my = scale[g[1]], X = function (v) { return clamp(L + v / mx * (R - L), L - 6, R + 6); }, Y = function (v) { return fl ? (T + B) / 2 - v / my * (B - T) / 2 : B - v / my * (B - T); };
        gl.strokeStyle = "rgba(255,255,255,.2)"; gl.lineWidth = 1; gl.beginPath(); gl.moveTo(L, T); gl.lineTo(L, B); gl.moveTo(L, Y(0)); gl.lineTo(R, Y(0)); gl.stroke(); gl.fillStyle = "#e6efeb"; gl.textAlign = "left"; gl.fillText(g[2], L, 14); gl.fillStyle = "#b9c6c1"; gl.textAlign = "right"; gl.fillText(g[3] + " " + mx, R, B + 15); gl.textAlign = "left"; gl.fillText(g[4] + " " + my, L + 4, T + 9);
        function path(a, col, lw, dash) { if (!a || a.length < 3) return; gl.strokeStyle = col; gl.lineWidth = lw; gl.setLineDash(dash || []); gl.beginPath(); a.forEach(function (o, j) { gl[j ? "lineTo" : "moveTo"](X(o[g[0]]), clamp(Y(o[g[1]]), T - 4, B + 4)); }); gl.stroke(); gl.setLineDash([]); }
        path(S.ghost, "rgba(255,255,255,.6)", 1.4, [4, 4]); if (!hf) path(sim.last, i ? "#5fe3b0" : "#ffd34e", 1.2); path(sim.loop, i ? "#5fe3b0" : "#ffd34e", 2.4);
      });
    }
    function adv(sec) { var sp = span(), st = sim.set.mode === "hfov" ? 0.002 : 0.012, ac = 0; sim.run(sec, function (o) { ac += sim.set.mode === "hfov" ? 0.001 : 0.002; if (ac >= st) { ac = 0; S.buf.push(o); } }); while (S.buf.length && sim.t - S.buf[0].t > sp) S.buf.shift(); }
    function frame(t) { raf = 0; if (!main.contains(cw)) { unmount(); return; } if (!S.play) return; var d = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0.016; lastT = t; adv(sim.set.mode === "hfov" ? d * 0.12 : d); if (sim.set.mode === "hfov") { sim.update(); } if (++tick % 12 === 0) { scales(); txt(); } draw(); if (tick % 2) loops(); raf = requestAnimationFrame(frame); }
    function still() { adv(span() * 2.4); for (var i = 0; i < 20; i++) sim.update(); scales(); txt(); draw(); loops(); }
    function go() { var b = $("#v-play"); b.textContent = S.play ? "Pause" : "Play"; lastT = 0; if (S.play && !raf) raf = requestAnimationFrame(frame); }
    function changed(reset) { if (reset) { S.buf = []; sim.loop = []; sim.last = []; sim.V = sim.set.peep * sim.mech().c; sim.phase = "exp"; sim.tp = 9; sim.breaths = []; sim.m.rr = 0; sim.m.vp = 0; sim.m.auto = 0; sim.m.mean = 0; sim.m.plat = 0; sim.pv0 = sim.ve0 = null; sim.pk0 = sim.mx0 = 0; sim.update(true); sim.run(12); sim.update(true); S.t0 = sim.t; sim.loop = []; } sim.update(); if (!S.play) still(); }
    function load(k) { var c = CASES[k][2]; S.kase = k; sim.w = c.w; sim.age = c.age; sim.dis = c.dis; preset(sim); sim.fault = c.fault || "none"; sim.set.relax = false; Object.assign(sim.set, c.set); $("#v-wt").value = c.w; S.ghost = null; $('[data-v="ghost"]').setAttribute("aria-pressed", "false"); ctl(); changed(true); sim.update(true); main.querySelector(".vs-mon").scrollIntoView({ block: "start", behavior: S.play ? "smooth" : "auto" }); }
    S.click = function (ev) {
      var b = ev.target.closest("button"); if (!b) return; var d = b.dataset;
      if (d.m) { sim.set.mode = d.m; S.ghost = null; ctl(); changed(true); } else if (d.s) { var c = CTL[d.s]; sim.set[d.s] = clamp(Math.round((sim.set[d.s] + d.n * c[4]) * 100) / 100, c[2], c[3]); fitTi(); vals(); changed(); } else if (d.c) load(+d.c);
      else if (d.v === "play") { S.play = !S.play; go(); } else if (d.v === "insp" || d.v === "exp") { var on = b.getAttribute("aria-pressed") !== "true"; main.querySelectorAll('[data-v="insp"],[data-v="exp"]').forEach(function (x) { x.setAttribute("aria-pressed", "false"); }); b.setAttribute("aria-pressed", on); sim.hold = on ? d.v : null; if (!S.play) still(); }
      else if (d.v === "ghost") { S.ghost = S.ghost ? null : (sim.last.length > 3 ? sim.last : sim.loop).slice(); b.setAttribute("aria-pressed", !!S.ghost); loops(); }
      else if (d.v === "fix") { var x = CASES[S.kase][3], q; for (q in x) if (q === "fault") sim.fault = x[q]; else sim.set[q] = x[q]; ctl(); changed(); }
    };
    function fitTi() { var s = sim.set; if (s.mode === "vc" || s.mode === "pc") s.ti = Math.min(s.ti, Math.floor(60 / s.rr * 0.7 * 20) / 20); }
    S.input = function (ev) { var t = ev.target; if (t.dataset.k) { sim.set[t.dataset.k] = +t.value; fitTi(); vals(); changed(); } else if (t.id === "v-wt") { var x = parseFloat(t.value); if (x >= 0.5 && x <= 120) { sim.w = x; preset(sim); vals(); changed(true); sim.update(true); } } };
    S.change = function (ev) { var t = ev.target; if (t.id === "v-d") { S.kase = null; sim.dis = t.value; preset(sim); ctl(); changed(true); sim.update(true); } else if (t.id === "v-f") { sim.fault = t.value; if (sim.fault === "weak" || sim.fault === "dbl" || sim.fault === "hunger" || sim.fault === "late" || sim.fault === "rev") sim.set.relax = false; if (sim.fault === "late") sim.set.ti = Math.max(sim.set.ti, Math.round(normTi(sim.age) * 24) / 20); if (sim.fault === "dbl") sim.set.ti = Math.min(sim.set.ti, Math.round(normTi(sim.age) * 14) / 20); ctl(); changed(); } else if (t.id === "v-rx") { sim.set.relax = t.checked; changed(); } };
    main.addEventListener("click", S.click); main.addEventListener("input", S.input); main.addEventListener("change", S.change); S.main = main; S.ro = new ResizeObserver(function () { size(); draw(); loops(); }); S.ro.observe(cw); S.ro.observe(cl); S.stop = function () { if (raf) cancelAnimationFrame(raf); raf = 0; }; live = S;
    size(); ctl(); adv(span() * 2.5); for (var i = 0; i < 20; i++) sim.update(); scales(); txt(); draw(); loops(); go();
  }
  function unmount() { if (!live) return; live.stop(); live.ro.disconnect(); live.main.removeEventListener("click", live.click); live.main.removeEventListener("input", live.input); live.main.removeEventListener("change", live.change); live = null; }
  return { mount: mount, unmount: unmount, Sim: Sim, preset: preset, CASES: CASES, DIS: DIS, FAULT: FAULT, sat: sat };
})();
