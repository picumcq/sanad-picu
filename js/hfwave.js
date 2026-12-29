"use strict";
/* HFOV drawings. The oscillator pushes for the inspiratory share of each cycle and pulls for the rest, so the mean stays at the set value.
   Gas crosses the tube and airways (resistance that grows with flow, inertance) into a stiff lung: a 15 kg child with ARDS.
   Volumes and CO2 removal printed on the cards are read from this model. */
var HFWAVE = (function () {
  var KG = 15, DT = 0.0005, OUT = 4, W = 340, X0 = 40, X1 = 332;
  /* Same look as the ECMO and CKRT cards. Blue pressure, teal flow, purple volume, red blood; orange is what changed, dashed grey is before. */
  var KIT = CIRCWAVE.kit, Q = KIT.C1, tx = KIT.tx, pth = KIT.pth, box = KIT.box, dot = KIT.dot, arr = KIT.arr, badge = KIT.badge, kv = KIT.kv, cap = KIT.cap;
  /* o: mp mean, dp amplitude, hz, it share, R1 R2 tube, Ra airway, L inertance, C mL/cmH2O, T seconds */
  function osc(o) {
    var mp = o.mp || 24, dp = o.dp || 50, hz = o.hz || 10, it = o.it || 0.33, R1 = o.R1 || 8, R2 = o.R2 || 14, Ra = 7, L = 0.12, C = (o.C || 8) / 1000, T = o.T || 0.6, warm = Math.ceil(2.4 * hz) / hz, q = 0, v = C * mp, d = [], n = Math.round((warm + T) / DT), n0 = Math.round(warm / DT), i;
    for (i = 0; i <= n; i++) {
      var ph = (i * DT * hz) % 1, p = ph < it ? mp + dp * (1 - it) * Math.sin(Math.PI * ph / it) : mp - dp * it * Math.sin(Math.PI * (ph - it) / (1 - it)), pa = v / C;
      var dq = (p - pa - q * (R1 + Ra + R2 * Math.abs(q))) / L; q += dq * DT; v += q * DT;
      if (i >= n0 && (i - n0) % OUT === 0) d.push([(i - n0) * DT, p, q * 60, v * 1000, pa + Ra * q, pa]);
    }
    return { T: T, d: d, hz: hz };
  }
  function cmv(o) { // a volume breath into the same lung
    var d = [], v = 80, C = 8, R = 0.03, i, peep = 10, T = o.T, ti = 0.7, vt = 105; for (i = 0; i <= T / 0.002; i++) { var t = i * 0.002, u = (t - 0.08) % 2.2, on = t > 0.08 && u < ti, q = on ? vt / ti : (peep - v / C) / R; if (Math.abs(q) < 0.5) q = 0; v += q * 0.002; d.push([t, on ? v / C + q * R : peep, q * 0.06, v, v / C, v / C]); } return { T: T, d: d };
  }
  function ext(r, i) { var a = 1e9, b = -1e9; r.d.forEach(function (q) { if (q[i] < a) a = q[i]; if (q[i] > b) b = q[i]; }); return [a, b]; }
  function vt(r) { var e = ext(r, 3); return e[1] - e[0]; }
  function mean(r, i) { var n = Math.round(Math.floor(r.T * r.hz + 1e-6) / r.hz / (DT * OUT)), s = 0, j; for (j = 0; j < n; j++) s += r.d[j][i]; return s / n; }
  function co2(a, b) { return b.hz * vt(b) * vt(b) / (a.hz * vt(a) * vt(a)); }
  function vol(r) { return Math.round(vt(r)) + " mL (" + (vt(r) / KG).toFixed(1) + " mL/kg)"; }
  function pct(a, b) { return Math.round(co2(a, b) * 20) * 5 + "%"; }

  var P = ["Pressure, cmH₂O", 1, 0, 80, Q.v, 62], F = ["Flow, L/min", 2, -80, 80, Q.g, 54], V = ["Lung volume, mL", 3, 140, 220, Q.p, 54];
  function row(b, o) { var r = b.slice(); Object.keys(o).forEach(function (k) { r[k] = o[k]; }); return r; }
  /* segs: [run, label, tone] with tone 0 own color, 1 before, 2 changed, 3 back to normal. o.over lays them on one axis: before dashed, now orange.
     m: [row, seconds, n, 1 above or -1 below]. o.hot: [from, to] shaded time. */
  function strips(segs, rows, m, o) {
    o = o || {}; var T = 0, y = 24, s = "", H = 10, at = [], top = "", TONE = [0, Q.m, Q.h, Q.g];
    segs.forEach(function (g) { at.push(o.over ? 0 : T); T = o.over ? g[0].T : T + g[0].T; }); rows.forEach(function (r) { H += r[5] + 23; }); H += 14;
    var sc = (X1 - X0) / T, X = function (t) { return X0 + t * sc; };
    rows.forEach(function (r, ri) {
      var a = y, b = y + r[5], f = function (v) { return b - 3 - (Math.max(r[2], Math.min(r[3], v)) - r[2]) / (r[3] - r[2]) * (b - a - 6); }, all = [], base = r[2] < 0 && r[3] > 0 ? 0 : r[2];
      s += '<rect x="' + X0 + '" y="' + a + '" width="' + (X1 - X0) + '" height="' + (b - a) + '" rx="3" style="fill:' + r[4] + '" opacity=".07"/>' + tx(X0, a - 6, r[0], Q.k, "start", 11, 1) + tx(X0 - 6, a + 9, KIT.neg(r[3]), Q.m, "end", 10) + tx(X0 - 6, b, KIT.neg(r[2]), Q.m, "end", 10) + pth("M" + X0 + " " + f(base).toFixed(1) + "H" + X1, base ? Q.l : Q.m, base ? 0.8 : 1);
      if (o.hot) s += '<rect x="' + X(o.hot[0]).toFixed(1) + '" y="' + a + '" width="' + ((o.hot[1] - o.hot[0]) * sc).toFixed(1) + '" height="' + (b - a) + '" style="fill:' + Q.h + '" opacity=".2"/>';
      segs.forEach(function (g, i) { if (g[2] === 2 && !o.over) s += '<rect x="' + X(at[i]).toFixed(1) + '" y="' + a + '" width="' + (g[0].T * sc).toFixed(1) + '" height="' + (b - a) + '" style="fill:' + Q.h + '" opacity=".14"/>'; });
      segs.forEach(function (g, i) {
        var d = g[0].d, p = "", j, st = Math.max(1, Math.floor(d.length / 420)), col = TONE[g[2] || 0] || r[4]; for (j = 0; j < d.length; j += st) { var x = X(at[i] + d[j][0]), z = f(d[j][r[1]]); p += (j ? "L" : "M") + x.toFixed(1) + " " + z.toFixed(1); all.push([x, z, i]); }
        s += pth(p, col, g[2] === 1 ? 1.7 : 2.5, g[2] === 1 && o.over ? 'stroke-dasharray="5 4"' : "");
        if (o.mean && r[1] === 1 && g[0].hz) { var u = f(mean(g[0], 1)); s += pth("M" + X(at[i]).toFixed(1) + " " + u.toFixed(1) + "H" + X(at[i] + g[0].T).toFixed(1), g[2] === 1 ? Q.m : Q.k, 1.2, 'stroke-dasharray="2 3"'); }
      });
      (r[6] || []).forEach(function (l) { s += pth("M" + X0 + " " + f(l[0]).toFixed(1) + "H" + X1, Q.g, 1.6, 'stroke-dasharray="5 4"') + tx(X1 - 3, f(l[0]) + (l[2] || -4), l[1], Q.k, "end", 10); });
      m.forEach(function (q) {
        if (q[0] !== ri) return; var x = Math.min(X1 - 9, X(q[1])), best = null, last = segs.length - 1, near = all.filter(function (e) { return Math.abs(e[0] - x) < 1.6 && (!o.over || e[2] === last); }), y0 = near.length ? near[0][1] : f(base);
        [0, -5, 5, -10, 10].forEach(function (dx) { for (var n = 0; n < 40; n++) { var cx = x + dx, cy = y0 - q[3] * (12 + n * 1.5), c = Math.abs(dx) + n * 1.5; if (cx < X0 + 9 || cx > X1 - 8 || cy < a + 2 || cy > b + 4) continue; if (best && c >= best[0]) return; var hit = all.some(function (e, k) { var e2 = all[k + 1] && all[k + 1][2] === e[2] ? all[k + 1] : e; return Math.abs(e[0] - cx) < 10 && Math.max(e[1], e2[1]) > cy - 9.5 && Math.min(e[1], e2[1]) < cy + 9.5; }); if (!hit) { best = [c, cx, cy]; return; } } });
        if (!best) best = [0, x, q[3] > 0 ? a : b + 3]; top += badge(+best[1].toFixed(1), +best[2].toFixed(1), q[2]);
      });
      y = b + 23;
    });
    if (o.over) s += tx(X0, H - 5, o.from || "0", Q.m, "start", 10) + tx(X1, H - 5, o.to || T + " s", Q.m, "end", 10);
    else segs.forEach(function (g, i) { if (i) { var yy = 24; rows.forEach(function (r) { s += pth("M" + X(at[i]).toFixed(1) + " " + yy + "V" + (yy + r[5]), Q.m, 1, 'stroke-dasharray="3 3"'); yy += r[5] + 23; }); } if (g[1]) s += tx(X(at[i] + g[0].T / 2), H - 5, g[1], g[2] === 1 ? Q.m : g[2] === 2 ? Q.h : Q.k, "middle", 11, g[2] === 1 ? 0 : 1); });
    return [H, s + top];
  }
  function fn(T, fs) { var d = [], i; for (i = 0; i <= 400; i++) { var t = i / 400 * T; d.push([t].concat(fs.map(function (f) { return f(t); }))); } return { T: T, d: d }; }
  function fall(t0, a, b, k) { return function (t) { return t < t0 ? a : b + (a - b) * Math.exp(-(t - t0) / k); }; }

  /* Lung units that open at one pressure and close at a lower one */
  function units() { var u = [], i; for (i = 0; i < 100; i++) { var z = (i + 0.5) / 100, n = Math.log(z / (1 - z)) / 1.7; u.push([25.5 + 3.6 * n, 17.5 + 2.2 * n, false]); } return u; }
  function stair() {
    var S = [20, 22, 24, 26, 28, 30, 32, 34, 32, 30, 28, 26, 24, 22, 20, 18], u = units(), d = [], t = 0, close = null, best = 0, sp = 0, i;
    function hold(p, n) { u.forEach(function (x) { if (p >= x[0]) x[2] = true; if (p < x[1]) x[2] = false; }); var f = u.filter(function (x) { return x[2]; }).length / 100, goal = Math.min(98, 70 + 29 * Math.pow(f, 0.6)); if (!sp) sp = goal; for (i = 0; i < n * 20; i++) { sp += (goal - sp) * 0.16; d.push([t, p, sp, 60 + f * 170 * p / 34]); t += 0.05; } return goal; }
    for (var k = 0; k < S.length; k++) { var g = hold(S[k], 1); best = Math.max(best, g); if (k > 8 && g < best - 3) { close = S[k]; break; } }
    hold(34, 1.4); hold(close + 4, 2.4); return { run: { T: t, d: d }, close: close, set: close + 4 };
  }

  var A = {}; function run(o) { var k = JSON.stringify(o); return A[k] || (A[k] = osc(o)); }
  var B = { mp: 24, dp: 50, hz: 10 }, B0 = function (T) { return run({ mp: 24, dp: 50, hz: 10, T: T || 0.6 }); };
  /* one knob moved: before and now on the same axis */
  function two(o, m, rows, x) { return function () { var c = { mp: 24, dp: 50, hz: 10, T: 0.4 }, n = {}; Object.keys(c).concat(Object.keys(o)).forEach(function (k) { n[k] = k in o ? o[k] : c[k]; }); x = x || {}; x.over = 1; return strips([[run(c), "", 1], [run(n), "", 2]], rows || [P, F, V], m, x); }; }
  function r1(v) { return Math.round(v * 10) / 10; }
  function tiles(o) { return function () { var a = B0(), b = run(o); return kv([["Stroke volume", Math.round(vt(b)), Math.round(vt(a)), 2, " mL"], ["mL/kg", r1(vt(b) / KG), r1(vt(a) / KG), 0.2], ["CO₂ removal", Math.round(co2(a, b) * 20) * 5, 100, 5, "%"]]); }; }
  function slow(a, b, c) { return [fn(10, a.map(function (v) { return function () { return v; }; })), fn(10, b.map(function (v, i) { return fall(c[i][0], a[i], v, c[i][1]); }))]; }
  var C = {
    signal: { chip: "Two components", h: "CPAP plus oscillation", m: [1, 2], svg: function () {
        var r = B0(0.4), flat = { T: 0.4, d: r.d.map(function (q) { return [q[0], 24, q[1] - 24, q[1]]; }) };
        return strips([[flat, ""]], [["Constant mean pressure, cmH₂O", 1, 0, 60, Q.g, 42], ["Oscillation, cmH₂O", 2, -40, 40, Q.p, 54], ["Combined: HFOV, cmH₂O", 3, 0, 60, Q.v, 60, [[24, "mean 24", -5]]]], [[0, 0.2, 1, 1], [1, 0.17, 2, 1]]); }, foot: function () { return kv([["Mean", 24], ["Amplitude", 50], ["Hz", 10], ["Ti", 33, null, 0, "%"]]); },
      n: ["**Mean pressure** maintains recruitment. With FiO₂ it determines **oxygenation**.", "**Oscillation** moves gas. Amplitude and frequency determine **CO₂ clearance**."], x: "Oxygenation and ventilation are controlled independently. Inspiration is one third of the cycle, expiration two thirds." },
    from: { chip: "From conventional", h: "From tidal ventilation to constant recruitment", m: [1, 2], svg: function () { return strips([[cmv({ T: 2.3 }), "Conventional", 1], [run({ mp: 24, dp: 50, hz: 10, T: 1 }), "HFOV"]], [P, F, row(V, { 2: 60, 3: 240 })], [[0, 2.8, 1, 1], [2, 2.8, 2, 1]]); }, foot: function () { return kv([["Breaths a minute", 600, 27, 1], ["Volume, mL/kg", r1(vt(B0()) / KG), 7, 1]]); },
      n: ["**Pressure oscillates** around a constant mean.", "**Lung volume remains high and nearly constant:** 1–3 mL/kg, less than the dead space."], x: "Expiration is active: the piston withdraws gas." },
    pv: { chip: "Safe zone", h: "A single point on the pressure–volume curve", m: [1, 2], svg: pvCard, n: ["**Conventional breath** crosses the zones: cyclic recruitment–derecruitment and overdistension.", "**HFOV** operates on the deflation limb with stable recruitment."] },
    damp: { chip: "Damping", h: "Pressure attenuation along the airway", m: [1, 2], svg: function () { var r = B0(0.4); return strips([[r, ""]], [row(P, { 0: "At the ventilator, cmH₂O", 3: 60 }), ["In the trachea, cmH₂O", 4, 0, 60, Q.p, 58], ["In the alveoli, cmH₂O", 5, 0, 60, Q.g, 54]], [[0, 0.27, 1, 1], [2, 0.27, 2, 1]]); }, foot: function () { var r = B0(), z = function (i) { var e = ext(r, i); return "±" + Math.round((e[1] - e[0]) / 2); }; return kv([["Ventilator", z(1)], ["Trachea", z(4)], ["Alveoli", z(5)]]); },
      n: ["**Amplitude 50 on the screen** is the pressure amplitude at the ventilator.", "**Alveolar amplitude is only a few cmH₂O** around the mean."], d: "A small tube, secretions and higher frequency increase attenuation." },
    circuit: { chip: "Circuit", h: "Generation of pressure", m: [1, 2, 3], svg: circuit, n: ["**Bias flow** enters beside the piston, passes the patient connection and clears CO₂.", "**Valve** at the end of the circuit constricts to increase mean pressure.", "**Piston** generates the oscillation: amplitude, frequency and inspiratory time."], d: "Mean pressure not maintained: assess for a leak, then increase the bias flow.", x: "Component order as in the manufacturer's manual, 3100B." },

    amp: { chip: "Amplitude up", h: "Amplitude 50 to 80", m: [1], svg: two({ dp: 80 }, [[2, 0.27, 1, 1]], [row(P, { 2: -10, 3: 90 }), row(F, { 2: -100, 3: 100 }), V]), foot: tiles({ mp: 24, dp: 80, hz: 10, T: 0.6 }), cap: "One parameter changed",
      n: ["**Higher amplitude, larger stroke volume.** First step for hypercapnia."], d: "Increase until chest wiggle is adequate." },
    hz: { chip: "Frequency down", h: "10 Hz to 5 Hz, same amplitude", m: [1], svg: two({ hz: 5 }, [[2, 0.27, 1, 1]]), foot: tiles({ mp: 24, dp: 50, hz: 5, T: 0.6 }), cap: "One parameter changed",
      n: ["**Longer inspiratory phase, larger stroke volume.** CO₂ removal follows frequency × volume², so volume predominates."], d: "Persistent hypercapnia at maximum amplitude: reduce frequency by 1–2 Hz. Hypocapnia: reduce amplitude, then increase frequency.", x: "Larger volumes are less lung protective, so use the highest frequency that PaCO₂ allows." },
    bars: { chip: "Frequency and CO₂", h: "Opposite to conventional ventilation", m: [], svg: bars, n: ["**Lower frequency clears more CO₂** at the same amplitude.", "**Higher frequency clears less:** shorter inspiratory phase and greater attenuation by the tube."] },
    it: { chip: "Ti 33 to 50%", h: "Longer Ti", m: [1], svg: two({ it: 0.5 }, [[2, 0.27, 1, 1]]), foot: function () { var a = B0(), b = run({ mp: 24, dp: 50, hz: 10, it: 0.5, T: 0.6 }); return kv([["Stroke volume", Math.round(vt(b)), Math.round(vt(a)), 2, " mL"], ["mL/kg", r1(vt(b) / KG), r1(vt(a) / KG), 0.2], ["Mean, alveoli", r1(mean(b, 5)), r1(mean(a, 5)), 0.5]]); }, cap: "One parameter changed",
      n: ["**Larger volume and higher mean alveolar pressure.**"], d: "Keep 33%. Use 50% only when amplitude, frequency and suction have failed; risk of air trapping." },
    leak: { chip: "Cuff leak", h: "Additional route for CO₂ clearance", m: [1, 2], svg: function () { return strips([[B0(0.4), "Inflated", 1], [run({ mp: 19, dp: 46, hz: 10, T: 0.4 }), "Partial leak", 2], [run({ mp: 24, dp: 50, hz: 10, T: 0.4 }), "Mean restored", 3]], [P, row(V, { 2: 100 })], [[0, 0.63, 1, 1], [1, 1.03, 2, 1]], { mean: 1 }); }, foot: function () { return kv([["Mean, inflated", 24], ["Partial leak", 19, 24, 1], ["Restored", 24]]); },
      n: ["**Mean pressure and lung volume fall** as the cuff is deflated.", "**Restore the mean pressure** with bias flow or the valve. CO₂ is then also cleared around the tube."], d: "For hypercapnia refractory to amplitude and frequency changes. Adult practice deflates until the mean drops by about 5." },
    plug: { chip: "Tube obstruction", h: "Unchanged display, reduced stroke volume", m: [1, 2], svg: two({ R1: 40, R2: 120 }, [[0, 0.23, 1, 1], [2, 0.27, 2, 1]]), foot: tiles({ mp: 24, dp: 50, hz: 10, R1: 40, R2: 120, T: 0.6 }), cap: "Settings unchanged",
      n: ["**Displayed pressure is unchanged.**", "**Stroke volume and wiggle fall, PaCO₂ rises.**"], d: "Assess chest wiggle, closed-system suction, check tube depth, change the tube." },

    map: { chip: "Mean pressure up", h: "24 to 30: upward shift of the whole waveform", m: [1], svg: two({ mp: 30 }, [[2, 0.27, 1, 1]], [P, F, row(V, { 3: 260 })], { mean: 1 }), foot: function () { var a = B0(), b = run({ mp: 30, dp: 50, hz: 10, T: 0.6 }); return kv([["Mean", 30, 24, 1], ["Lung volume", Math.round(mean(b, 3)), Math.round(mean(a, 3)), 5, " mL"], ["Stroke volume", Math.round(vt(b)), Math.round(vt(a)), 2, " mL"]]); }, cap: "One parameter changed",
      n: ["**Increased recruitment.** Stroke volume and therefore CO₂ clearance change little."], d: "Hypoxemia with low lung volume on radiograph: increase by 1–2, reassess, monitor BP." },
    stair: { chip: "Stepwise recruitment", h: "Recruit, identify closing pressure, re-recruit", m: [1, 2, 3], svg: function () { var s = stair(); return strips([[s.run, "Minutes to hours"]], [["Mean pressure, cmH₂O", 1, 14, 44, Q.v, 62], ["SpO₂, %", 2, 75, 100, Q.a, 58], ["Lung volume", 3, 60, 240, Q.p, 46]], [[0, 6.5, 1, 1], [1, 0, 2, -1], [0, 0, 3, 1]].map(function (q, i) { if (i === 0) return q; var d = s.run.d, t = 0, j; if (i === 1) { for (j = 0; j < d.length; j++) if (j > 200 && d[j][1] === s.close) t = d[j][0]; } else t = d[d.length - 1][0] - 1.2; return [q[0], t, q[2], q[3]]; }), { hot: s.run.d.reduce(function (h, e, j) { return j > 200 && e[1] === s.close ? [h ? h[0] : e[0], e[0] + 0.05] : h; }, null) }); },
      foot: function () { var s = stair(); return kv([["Closing pressure", s.close], ["Recruited at", 34], ["Final", s.set]]); },
      n: ["**Stepwise increase** until SpO₂ plateaus.", "**Stepwise decrease** until SpO₂ falls: this is the closing pressure.", "**Re-recruit, then set** just above the closing pressure."], d: "Stop for hypotension. Pediatric protocol: increase by 2 cmH₂O every 3–5 min.", x: "From a published pediatric protocol." },
    preload: { chip: "Hypotension", h: "Mean pressure 25 to 30", m: [1], svg: function () { var z = slow([25, 62, 120], [30, 47, 152], [[2.5, 0.05], [2.6, 1.4], [2.8, 1.6]]); return strips([[z[0], "", 1], [z[1], "", 2]], [["Mean airway pressure, cmH₂O", 1, 20, 35, Q.v, 40], ["Mean BP, mmHg", 2, 30, 80, Q.a, 50], ["Heart rate", 3, 100, 170, Q.a, 50]], [[1, 5.6, 1, 1]], { over: 1, from: "Pressure raised", to: "Minutes" }); }, foot: function () { return kv([["Airway mean", 30, 25, 1], ["Mean BP", 47, 62, 1], ["Heart rate", 152, 120, 1]]); }, cap: "Over minutes",
      n: ["**Reduced venous return** causes hypotension and tachycardia."], d: "Volume 5–10 mL/kg and vasoactive drug. Overinflation on radiograph: reduce mean pressure by 2." },

    wiggle: { chip: "Chest wiggle", h: "Bedside index of stroke volume", m: [1, 2, 3], svg: wiggle, n: ["**Nipple line:** inadequate.", "**Umbilicus:** usual target in an infant.", "**Groin to upper thigh:** older child."], d: "Check level and symmetry every hour. Bilateral reduction: tube obstruction. Unilateral reduction: pneumothorax or endobronchial intubation." },
    film: { chip: "Chest radiograph", h: "Count the posterior ribs above the dome", m: [1, 2, 3], svg: film, n: ["**7 or fewer,** the level on this radiograph. With elevated diaphragm, wide cardiac silhouette and opaque lungs: increase mean pressure by 1–2.", "**8–9,** rounded diaphragm, normal cardiac silhouette: maintain.", "**10 or more,** flattened diaphragm, narrow cardiac silhouette, hyperlucent lungs: reduce mean pressure."], d: "Also assess tube tip position, pneumothorax and pneumomediastinum.", x: "Normal newborn radiograph, not on HFOV: Cerevisae, Wikimedia Commons, CC BY-SA 4.0. Cropped, straightened; numbers and lines added. Dashed levels are drawn." },
    ptx: { chip: "Pneumothorax", h: "Acute deterioration, unilateral loss of wiggle", m: [1, 2, 3, 4], svg: function () { var g, z = slow([96, 60, 100], [72, 36, 8], [[3, 0.8], [3.2, 1], [2.9, 0.5]]); g = strips([[z[0], "", 1], [z[1], "", 2]], [["SpO₂, %", 1, 60, 100, Q.a, 50], ["Mean BP, mmHg", 2, 20, 80, Q.a, 50], ["Wiggle on the right, %", 3, 0, 120, Q.p, 50]], [[2, 4.6, 4, 1]], { over: 1, from: " ", to: "Minutes" }); return [g[0] + 250, KIT.film("ph-ptx", 50, 4, 240, 217) + tx(62, 24, "R", "#fff", "start", 13, 1) + KIT.badge(72, 92, 1) + KIT.badge(130, 118, 2) + KIT.badge(236, 98, 3) + tx(170, 240, "Trend over minutes, simulated", Q.k, "middle", 11.5, 1) + '<g transform="translate(0 250)">' + g[1] + "</g>"]; }, foot: function () { return kv([["SpO₂", 72, 96, 1, "%"], ["Mean BP", 36, 60, 1], ["Wiggle, right", 8, 100, 1, "%"]]); },
      n: ["**Air without lung markings.**", "**Collapsed lung.**", "**Mediastinum shifted** to the opposite side: tension.", "**Unilateral loss of wiggle.** Breath sounds are unreliable on HFOV."], x: "Radiograph: premature newborn with right tension pneumothorax.", d: "Ultrasound or transillumination, then needle decompression and drain. Hemodynamic collapse: do not wait for a radiograph." },
    wean: { chip: "Weaning", h: "Reduce mean pressure, then transition", m: [1, 2], svg: function () { return strips([[run({ mp: 22, dp: 50, hz: 10, T: 0.5 }), "22"], [run({ mp: 18, dp: 45, hz: 10, T: 0.5 }), "18"], [run({ mp: 15, dp: 40, hz: 10, T: 0.5 }), "15"], [cmv({ T: 2 }), "Conventional"]], [P, F, row(V, { 2: 60 })], [[0, 1.25, 1, 1], [2, 1.75, 2, 1]]); }, foot: function () { return kv([["Transition at mean", "15–20"], ["FiO₂", "below 0.5"]]); },
      n: ["**FiO₂ first,** to 0.4–0.5, then mean pressure by 1–2 at a time.", "**Transition** when mean pressure is 15–20 with FiO₂ below 0.5."], d: "Clamp the tube during transition. Early tidal volume, radiograph and blood gas.", x: "Newborn: transition at a mean of 8–10." }
  };
  var SETS = [
    { id: "hf-how", title: "Principles", k: ["signal", "from", "pv", "damp", "circuit"], ids: ["hfov"] },
    { id: "hf-co2", title: "CO₂: amplitude and frequency", k: ["amp", "hz", "bars", "it", "leak", "plug"], ids: ["hfov"] },
    { id: "hf-o2", title: "Oxygenation: mean pressure", k: ["map", "stair", "preload"], ids: ["hfov"] },
    { id: "hf-bed", title: "At the bedside", k: ["wiggle", "film", "ptx", "wean"], ids: ["hfov"], credit: 'Pneumothorax: de Lange C. Insights Imaging 2011;2(5):585-598. <a href="https://doi.org/10.1007/s13244-011-0113-4">doi.org/10.1007/s13244-011-0113-4</a>, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Cropped, numbers added. Chest radiograph: <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, see its panel.' }
  ];

  function pvCard() {
    var H = 222, y0 = 22, y1 = 178, o = "", X = function (p) { return X0 + p / 42 * (X1 - X0); }, Y = function (v) { return y1 - v * (y1 - y0 - 20); }, s = function (p, m, w) { return 1 / (1 + Math.exp(-(p - m) / w)); }, nrm = function (p, m, w) { return (s(p, m, w) - s(0, m, w)) / (s(42, m, w) - s(0, m, w)); }, up = "", dn = "", l1 = "", l2 = "", p, i;
    [[0, 12, Q.h, "Atelectasis"], [12, 28, Q.g, "Safe"], [28, 42, Q.h, "Overdistension"]].forEach(function (z) { o += '<rect x="' + X(z[0]).toFixed(1) + '" y="' + y0 + '" width="' + (X(z[1]) - X(z[0])).toFixed(1) + '" height="' + (y1 - y0) + '" style="fill:' + z[2] + '" opacity=".15"/>' + tx((X(z[0]) + X(z[1])) / 2, y0 + 13, z[3], z[2] === Q.h ? Q.h : Q.k, "middle", 11, 1); });
    for (p = 0; p <= 42; p += 0.5) { up += (p ? "L" : "M") + X(p).toFixed(1) + " " + Y(nrm(p, 25, 4)).toFixed(1); dn += (p ? "L" : "M") + X(p).toFixed(1) + " " + Y(nrm(p, 13, 4)).toFixed(1); }
    o += pth("M" + X0 + " " + y1 + "H" + X1, Q.m, 1) + pth(up, Q.m, 1.5) + pth(dn, Q.m, 1.5, 'stroke-dasharray="5 4"');
    var a = 8, b = 34, va = 0.13, vb = 0.92; for (i = 0; i <= 40; i++) { var u = i / 40, pp = a + (b - a) * u; l1 += (i ? "L" : "M") + X(pp).toFixed(1) + " " + Y(va + (vb - va) * (3 * u * u - 2 * u * u * u)).toFixed(1); l2 += (i ? "L" : "M") + X(b - (b - a) * u).toFixed(1) + " " + Y(vb - (vb - va) * (0.25 * u + 0.75 * Math.pow(u, 3))).toFixed(1); }
    o += pth(l1, Q.v, 2.6) + pth(l2, Q.v, 2.6); var hx = X(18), hy = Y(nrm(18, 13, 4));
    o += dot(hx, hy, 6, Q.g, Q.b, 2); [0, 10, 20, 30, 40].forEach(function (v) { o += tx(X(v), y1 + 14, v, Q.m, "middle", 10); });
    o += tx(X0, 14, "Lung volume", Q.k, "start", 11, 1) + tx(X1, y1 + 30, "Airway pressure, cmH₂O", Q.k, "end", 11, 1) + pth("M" + X0 + " " + (y1 + 38) + "h16", Q.m, 1.5) + tx(X0 + 21, y1 + 41.5, "inflation", Q.m, "start", 10) + pth("M" + (X0 + 76) + " " + (y1 + 38) + "h16", Q.m, 1.5, 'stroke-dasharray="5 4"') + tx(X0 + 97, y1 + 41.5, "deflation", Q.m, "start", 10);
    return [H, o + badge(X(20), Y(0.6), 1) + badge(hx - 19, hy - 9, 2)];
  }
  function bars() {
    var H = 182, y1 = 146, o = "", b = B0(), L = [5, 7, 10, 12, 15], w = (X1 - X0) / 5, mx = 2.4, R = L.map(function (h) { var r = run({ mp: 24, dp: 50, hz: h, T: 1 }); return [h, vt(r) / vt(b), co2(b, r)]; });
    o += '<rect x="' + X0 + '" y="24" width="' + (X1 - X0) + '" height="' + (y1 - 24) + '" rx="3" style="fill:' + Q.v + '" opacity=".05"/>' + tx(X0, 15, "Compared with 10 Hz", Q.k, "start", 11, 1);
    [0, 1, 2].forEach(function (v) { var y = y1 - v / mx * 118; o += pth("M" + X0 + " " + y.toFixed(1) + "H" + X1, v ? Q.l : Q.m, v ? 0.9 : 1) + tx(X0 - 6, y + 3.5, v * 100 + "%", Q.m, "end", 10); });
    R.forEach(function (r, i) { var x = X0 + i * w + w / 2; [[r[1], Q.p, -21], [r[2], Q.e, 2]].forEach(function (q) { var h = q[0] / mx * 118; o += '<path d="M' + (x + q[2]).toFixed(1) + " " + y1 + "v" + (-h + 3).toFixed(1) + "q0 -3 3 -3h13q3 0 3 3v" + (h - 3).toFixed(1) + 'z" style="fill:' + q[1] + '"/>' + tx(x + q[2] + 9.5, y1 - h - 5, Math.round(q[0] * 20) * 5, Q.k, "middle", 10); }); o += tx(x, y1 + 15, r[0] + " Hz", Q.k, "middle", 11, 1); });
    return [H, o + '<rect x="' + X0 + '" y="170" width="10" height="10" rx="2" style="fill:' + Q.p + '"/>' + tx(X0 + 15, 179, "Stroke volume", Q.k, "start", 10.5) + '<rect x="180" y="170" width="10" height="10" rx="2" style="fill:' + Q.e + '"/>' + tx(195, 179, "CO₂ removal", Q.k, "start", 10.5)];
  }
  /* Order of the parts as in the maker's manual (3100B, chapter 3): piston, bias flow inlet, inspiratory limb, Y at the child, expiratory limb, mean pressure valve. */
  function circuit() {
    var H = 250, y = 78, o = "", d = "", i, G = Q.g, E = Q.e;
    o += pth("M80 " + y + "H190", G, 3.4) + pth("M190 " + y + "H270", E, 3.4) + pth("M190 " + y + "V150", G, 3.4) + pth("M112 146V" + y, G, 3.4);
    o += arr(112, 112, -90, G) + arr(160, y, 0, G) + arr(236, y, 0, E);
    /* the vibration starts at the piston and dies in the tube */
    for (i = 0; i <= 200; i++) { var u = i / 200; d += (i ? "L" : "M") + (84 + u * 96).toFixed(1) + " " + (y - 17 + Math.sin(u * Math.PI * 12) * 6.5).toFixed(1); } o += pth(d, Q.p, 2); d = ""; for (i = 0; i <= 120; i++) { u = i / 120; d += (i ? "L" : "M") + (205 + Math.sin(u * Math.PI * 9) * 6 * (1 - 0.8 * u)).toFixed(1) + " " + (92 + u * 54).toFixed(1); } o += pth(d, Q.p, 2);
    /* piston */
    o += box(18, 52, 62, 52, 4, Q.b, Q.k, 1.6) + pth("M26 " + y + "H56", Q.k, 3) + box(24, 64, 14, 28, 2, Q.s, Q.k, 1.2) + pth("M57 57V99", Q.p, 3.4) + pth("M66 60V96", Q.p, 1.3, 'stroke-dasharray="3 3"') + tx(49, 43, "Piston", Q.k, "middle", 11.5, 1);
    /* bias flow, warmed */
    o += box(88, 146, 48, 30, 4, Q.b, Q.k, 1.6) + '<path d="M89 161q6 -4 11.500 0t11.500 0t11.500 0t11.500 0V172q0 3 -3 3H92q-3 0 -3 -3z" style="fill:' + Q.d + '" opacity=".3"/>' + tx(112, 190, "Humidifier", Q.k, "middle", 11) + pth("M40 161H82", G, 3.4) + arr(78, 161, 0, G) + tx(28, 146, "Bias flow", G, "start", 11, 1);
    /* sensor */
    o += pth("M190 74V40", Q.m, 1.2) + dot(190, y, 3.8, Q.b, Q.k) + box(163, 18, 54, 22, 6, Q.s, Q.m, 1.2) + tx(190, 33, "Sensor", Q.k, "middle", 11);
    /* valve: two triangles */
    o += '<path d="M270 66V90L302 66V90Z" style="fill:' + Q.b + ";stroke:" + Q.k + '" stroke-width="1.600" stroke-linejoin="round"/>' + pth("M286 " + y + "V58M278 58H294", Q.k, 1.6) + pth("M302 " + y + "H318V146", E, 3.4) + arr(318, 146, 90, E) + tx(290, 34, "Mean pressure", Q.k, "middle", 11, 1) + tx(290, 47, "valve", Q.k, "middle", 11, 1) + tx(314, 166, "Gas out", E, "middle", 11, 1);
    /* child */
    o += box(154, 150, 72, 60, 8, Q.s, Q.m, 1.2) + tx(190, 176, "Lungs", Q.k, "middle", 12, 1) + tx(190, 192, "of the child", Q.m, "middle", 10.5) + tx(222, 122, "Tracheal tube", Q.k, "start", 11) + tx(222, 135, "main resistance", Q.m, "start", 10);
    [[20, G, "fresh gas"], [112, E, "gas with CO₂"]].forEach(function (q) { o += pth("M" + q[0] + " 236h16", q[1], 3.4) + tx(q[0] + 21, 239.5, q[2], Q.k, "start", 10.5); }); o += pth("M224 236q2.500 -7 5 0t5 0t5 0t5 0", Q.p, 2) + tx(249, 239.5, "vibration", Q.k, "start", 10.5);
    return [H, o + badge(28, 161, 1) + badge(320, 58, 2) + badge(20, 40, 3)];
  }
  /* Levels on a plain outline of the trunk */
  function wiggle() {
    var H = 262, o = "", cx = 108, body = "M-14 14V30C-16 38 -38 40 -52 46C-60 50 -62 58 -61 68L-54 118C-51 140 -53 158 -57 178C-60 198 -58 224 -54 250H-6L-2 204H2L6 250H54C58 224 60 198 57 178C53 158 51 140 54 118L61 68C62 58 60 50 52 46C38 40 16 38 14 30V14Z";
    o += '<clipPath id="hwBody"><path d="' + body + '" transform="translate(' + cx + ' 0)"/></clipPath><g transform="translate(' + cx + ' 0)"><path d="' + body + '" style="fill:' + Q.s + '"/></g><g clip-path="url(#hwBody)"><rect x="40" y="82" width="140" height="66" style="fill:' + Q.p + '" opacity=".38"/><rect x="40" y="148" width="140" height="62" style="fill:' + Q.p + '" opacity=".2"/></g><g transform="translate(' + cx + ' 0)">' + pth("M-14 14V30C-16 38 -38 40 -52 46C-60 50 -62 58 -61 68L-54 118C-51 140 -53 158 -57 178C-60 198 -58 224 -54 250M-6 250L-2 204H2L6 250M54 250C58 224 60 198 57 178C53 158 51 140 54 118L61 68C62 58 60 50 52 46C38 40 16 38 14 30V14", Q.m, 1.5) + pth("M-44 52Q-22 46 -4 54M44 52Q22 46 4 54M-34 190L-4 204M34 190L4 204", Q.m, 1.1, 'opacity=".7"') + "</g>" + dot(cx - 27, 82, 2.4, Q.m, "none") + dot(cx, 148, 2.2, Q.m, "none");
    [[-1, 0], [1, 0]].forEach(function (z) { for (var i = 0; i < 2; i++) { var d = "M" + (cx + z[0] * (70 + i * 7)) + " 90", j; for (j = 0; j < 8; j++) d += "q" + (j % 2 ? 3.5 : -3.5) + " 3.500 0 7"; o += pth(d, Q.p, 2, i ? 'opacity=".45"' : ""); } });
    [[82, 27, "Nipple line", "inadequate", Q.h], [148, 0, "Umbilicus", "goal in an infant", Q.g], [210, 30, "Groin, upper thigh", "goal in an older child", Q.g]].forEach(function (p, n) { o += pth("M" + (cx + p[1]) + " " + p[0] + "H202", p[4], 1.8) + dot(cx + p[1], p[0], 3.4, p[4], Q.b, 1.4) + badge(212, p[0], n + 1) + tx(226, p[0] - 1, p[2], Q.k, "start", 11.5, 1) + tx(226, p[0] + 12.5, p[3], Q.m, "start", 10.2); });
    return [H, o];
  }
  /* A real newborn film (credit on the card), straightened and cropped. Rib levels were read on the film; its own dome sits under rib 7, the other two levels are drawn. */
  function film() {
    var k = 332 / 430, H = 365 * k + 8, X = function (x) { return (4 + (x - 150) * k); }, Y = function (y) { return (4 + (y - 135) * k); }, L = { h: "#ffb84d", g: "#4fe0c4" }, dark = "#0b1622";
    var o = '<defs><clipPath id="hfFilm"><rect x="4" y="4" width="332" height="' + (365 * k).toFixed(1) + '" rx="9"/></clipPath></defs><image href="img/hf-film.webp" x="4" y="4" width="332" height="' + (365 * k).toFixed(1) + '" clip-path="url(#hfFilm)" preserveAspectRatio="none"/>';
    var dome = function (dy, lat) { return "M" + [[198, 366 + lat], [214, 352 + lat * 0.5], [246, 340], [290, 338], [326, 338], [346, 342], [360, 350]].map(function (p, n) { return X(p[0]).toFixed(1) + " " + Y(p[1] + dy).toFixed(1); }).reduce(function (a, b, n, l) { if (!n) return b; if (n === l.length - 1) return a + "L" + b; var c = l[n + 1].split(" "), q = b.split(" "); return a + (n === 1 ? "" : "") + "Q" + b + " " + ((+q[0] + +c[0]) / 2).toFixed(1) + " " + ((+q[1] + +c[1]) / 2).toFixed(1); }); };
    [[0, 0, L.h, 1], [65, -2, L.g, 0], [102, -16, L.h, 0]].forEach(function (d) { var p = dome(d[0], d[1]); o += pth(p, dark, 5.5, 'stroke-linecap="round" opacity=".55"') + pth(p, d[2], 2.8, 'stroke-linecap="round"' + (d[3] ? "" : ' stroke-dasharray="7 5"')); });
    [[1, 326, 152], [2, 340, 189], [3, 340, 219], [4, 340, 248], [5, 340, 276], [6, 340, 304], [7, 340, 327], [8, 340, 364], [9, 340, 396], [10, 340, 431]].forEach(function (r) { var c = r[0] === 7 || r[0] === 10 ? L.h : r[0] > 7 ? L.g : "#fff"; o += '<text x="' + X(r[1]).toFixed(1) + '" y="' + (Y(r[2]) + 4).toFixed(1) + '" font-size="11.500" font-weight="700" text-anchor="middle" stroke-width="3" style="paint-order:stroke;stroke:' + dark + ";fill:" + c + '">' + r[0] + "</text>"; });
    [[350, 352, L.h, "7 or fewer", "too small"], [415, 408, L.g, "8–9", "right"], [452, 462, L.h, "10 or more", "too full"]].forEach(function (d, n) { var y = Y(d[1]); o += pth("M" + X(362) + " " + Y(d[0]).toFixed(1) + "L" + X(378).toFixed(1) + " " + y.toFixed(1) + "H" + X(396).toFixed(1), d[2], 1.6) + '<rect x="' + X(396).toFixed(1) + '" y="' + (y - 17).toFixed(1) + '" width="122" height="34" rx="9" style="fill:' + dark + ";stroke:" + d[2] + '" fill-opacity=".86" stroke-width="1.200"/>' + dot(X(396) + 17, y, 8.5, d[2], "none") + tx(X(396) + 17, y + 3.8, n + 1, dark, "middle", 11, 1) + tx(X(396) + 32, y - 2, d[3], "#ffffff", "start", 12, 1) + tx(X(396) + 32, y + 11, d[4], d[2], "start", 10.8, 1); });
    return [H, o + tx(X(162), Y(152), "R", "#ffffff", "start", 13, 1)];
  }
  function draw(k) { var s = C[k], r = s.svg(), c = s.cap; return '<div class="cwa">' + (c ? cap(c, 1) : "") + KIT.svg(r[0], r[1], s.chip + ": " + s.h + ". " + s.n.join(" ")) + (s.foot ? s.foot() : "") + "</div>"; }
  return { C: C, SETS: SETS, draw: draw, run: run, vt: vt, co2: co2, mean: mean, ext: ext, stair: stair, KG: KG, set: function (k) { return ECGWAVE.wrap(C, draw, k); }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.id === "hf-bed" || s.id === "hf-o2" ? "Drawn to show the pattern, for a 15 kg child. Orange marks what changed." : "Calculated for a 15 kg child with poorly compliant lungs. Interpret the direction of change, not the exact value. Orange marks what changed.", credit: s.credit }; }) };
})();
