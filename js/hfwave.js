"use strict";
/* HFOV drawings. The oscillator pushes for the inspiratory share of each cycle and pulls for the rest, so the mean stays at the set value.
   Gas crosses the tube and airways (resistance that grows with flow, inertance) into a stiff lung: a 15 kg child with ARDS.
   Volumes and CO2 removal printed on the cards are read from this model. */
var HFWAVE = (function () {
  var KG = 15, DT = 0.0005, OUT = 4, YE = "#ffd34e", G = "#5fe3b0", U = "#8cc4ff", E = "#ff9fb0", GR = "#8b9c96", TX = "#dfe9e5", AX = "#46605a", W = 340, X0 = 38, X1 = 334;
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

  function tx(x, y, s, c, a, z, b) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + (z || 11) + '" text-anchor="' + (a || "start") + '"' + (b ? ' font-weight="650"' : "") + ' style="fill:' + (c || TX) + '">' + s + "</text>"; }
  function pth(p, c, w, x) { return '<path d="' + p + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 1.8) + '" stroke-linejoin="round" stroke-linecap="round" ' + (x || "") + "/>"; }
  function bg(h) { return '<rect width="' + W + '" height="' + h + '" rx="10" fill="#0b1513"/>'; }
  var badge = function (x, y, n) { return ECGWAVE.badge(x, y, n); };
  var P = ["Pressure, cmH₂O", 1, 0, 80, YE, 66], F = ["Flow, L/min", 2, -80, 80, G, 58], V = ["Lung volume, mL", 3, 100, 260, U, 58];
  function row(b, o) { var r = b.slice(); Object.keys(o).forEach(function (k) { r[k] = o[k]; }); return r; }
  /* segs: [run, label, grey]. rows as P, F, V. m: [row, seconds, n, 1 above or -1 below] on the whole time axis. */
  function strips(segs, rows, m, o) {
    o = o || {}; var T = 0, y = 22, s = "", H = 8, at = [], top = ""; segs.forEach(function (g) { at.push(T); T += g[0].T; }); rows.forEach(function (r) { H += r[5] + 19; }); H += 16;
    var sc = (X1 - X0) / T, X = function (t) { return X0 + t * sc; }; s += bg(H);
    rows.forEach(function (r, ri) {
      var a = y, b = y + r[5], f = function (v) { return b - (Math.max(r[2], Math.min(r[3], v)) - r[2]) / (r[3] - r[2]) * (b - a); }, all = [], base = r[2] < 0 && r[3] > 0 ? 0 : r[2];
      s += pth("M" + X0 + " " + f(base).toFixed(1) + "H" + X1, AX, 1) + tx(X0, a - 5, r[0], r[4]) + tx(X0 - 4, a + 8, r[3], GR, "end", 10) + tx(X0 - 4, b, r[2] < 0 ? "−" + -r[2] : r[2], GR, "end", 10);
      (o.push || []).forEach(function (q) { s += '<rect x="' + X(q[0]).toFixed(1) + '" y="' + a + '" width="' + ((q[1] - q[0]) * sc).toFixed(1) + '" height="' + (b - a) + '" fill="#fff" opacity=".09"/>'; });
      segs.forEach(function (g, i) { var d = g[0].d, p = "", j, st = Math.max(1, Math.floor(d.length / 420)); for (j = 0; j < d.length; j += st) { var x = X(at[i] + d[j][0]), z = f(d[j][r[1]]); p += (j ? "L" : "M") + x.toFixed(1) + " " + z.toFixed(1); all.push([x, z]); } s += pth(p, g[2] ? GR : r[4], g[2] ? 1.5 : 1.9); if (o.mean && r[1] === 1 && g[0].hz) { var u = f(mean(g[0], 1)); s += pth("M" + X(at[i]).toFixed(1) + " " + u.toFixed(1) + "H" + X(at[i] + g[0].T).toFixed(1), "#fff", 1, 'stroke-dasharray="4 3" opacity=".8"'); } });
      (r[6] || []).forEach(function (l) { s += pth("M" + X0 + " " + f(l[0]).toFixed(1) + "H" + X1, "#fff", 1, 'stroke-dasharray="4 3" opacity=".75"') + tx(X1, f(l[0]) + (l[2] || -4), l[1], TX, "end", 10); });
      m.forEach(function (q) { if (q[0] !== ri) return; var x = Math.min(X1 - 9, X(q[1])), best = null; [0, -5, 5, -10, 10].forEach(function (dx) { for (var n = 0; n < 40; n++) { var cx = x + dx, near = all.filter(function (e) { return Math.abs(e[0] - x) < 1.6; }), y0 = near.length ? near[0][1] : f(base), cy = y0 - q[3] * (11 + n * 1.5), c = Math.abs(dx) + n * 1.5; if (cx < X0 + 9 || cx > X1 - 8 || cy < a + 1 || cy > b + 4) continue; if (best && c >= best[0]) return; var hit = all.some(function (e, k) { var e2 = all[k + 1] || e; return Math.abs(e[0] - cx) < 9 && Math.max(e[1], e2[1]) > cy - 8.5 && Math.min(e[1], e2[1]) < cy + 8.5; }); if (!hit) { best = [c, cx, cy]; return; } } }); if (!best) best = [0, x, q[3] > 0 ? a - 1 : b + 3]; top += badge(best[1], best[2], q[2]); });
      y = b + 19;
    });
    segs.forEach(function (g, i) { if (i) { var yy = 22; rows.forEach(function (r) { s += pth("M" + X(at[i]).toFixed(1) + " " + (yy - 1) + "V" + (yy + r[5] + 2), "#fff", 1, 'stroke-dasharray="3 3" opacity=".55"'); yy += r[5] + 19; }); } if (g[1]) s += tx(X(at[i] + g[0].T / 2), H - 6, g[1], g[2] ? GR : TX, "middle", 10.5, !g[2]); });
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
  function two(o, la, lb, m, rows, x) { return function () { return strips([[B0(), la, 1], [run(o), lb]], rows || [P, F, V], m, x); }; }
  function key(a, b) { return function () { return '<p class="vgl"><span>Volume ' + vol(a()) + "</span><b>" + vol(b()) + '</b></p><p class="vgl"><span>CO₂ removal 100%</span><b>' + pct(a(), b()) + "</b></p>"; }; }
  var K = function (o) { return key(B0, function () { return run(o); }); };
  var C = {
    signal: { chip: "Two parts", h: "CPAP plus a vibration", d: null, m: [1, 2], svg: function () {
        var r = B0(0.5), flat = { T: 0.5, d: r.d.map(function (q) { return [q[0], 24, q[1] - 24, q[1]]; }) };
        return strips([[flat, ""]], [["Steady mean pressure, cmH₂O", 1, 0, 60, G, 44], ["Vibration, cmH₂O", 2, -40, 40, E, 56], ["Together: HFOV around a mean of 24, cmH₂O", 3, 0, 60, YE, 60, [[24, "", -4]]]], [[0, 0.25, 1, 1], [1, 0.28, 2, -1]]); },
      n: ["**Mean pressure** holds the lung open. With FiO₂ it sets **oxygen**.", "**Vibration** moves gas. Amplitude and Hz set **CO₂**."], x: "Two jobs, two sets of knobs. Push lasts one third of the cycle, pull two thirds." },
    from: { chip: "From conventional", h: "From big breaths to a held lung", m: [1, 2], svg: function () { return strips([[cmv({ T: 2.3 }), "Conventional", 1], [run({ mp: 24, dp: 50, hz: 10, T: 1.2 }), "HFOV"]], [P, F, row(V, { 2: 60, 3: 260 })], [[0, 2.8, 1, 1], [2, 2.8, 2, 1]]); },
      n: ["**Pressure swings** around one steady mean.", "**Volume stays high and almost still:** 1–3 mL/kg, less than the dead space."], x: "Expiration is active: the piston pulls the gas back." },
    pv: { chip: "Safe zone", h: "One point instead of a loop", m: [1, 2], svg: pvCard, n: ["**Conventional breath** crosses the zones: units open and close, others stretch.", "**HFOV** sits on the deflation curve, open and still."] },
    damp: { chip: "Damping", h: "The swing dies on its way in", m: [1, 2], svg: function () { var r = B0(); return strips([[r, ""]], [row(P, { 0: "At the machine, cmH₂O", 3: 60 }), ["In the trachea, cmH₂O", 4, 0, 60, "#ffb36b", 58], ["In the alveoli, cmH₂O", 5, 0, 60, "#fff", 50]], [[0, 0.33, 1, 1], [2, 0.33, 2, 1]]); },
      foot: function () { var r = B0(), z = function (i) { var e = ext(r, i); return "±" + Math.round((e[1] - e[0]) / 2); }; return '<p class="vgl"><span>Swing: machine ' + z(1) + "</span><span>trachea " + z(4) + "</span><b>alveoli " + z(5) + "</b></p>"; },
      n: ["**Amplitude 50 on the screen** is the swing at the machine.", "**The alveoli feel only a few cmH₂O** around the mean."], d: "Small tube, secretions and higher Hz damp it more." },
    circuit: { chip: "Circuit", h: "Where the pressure is made", m: [1, 2, 3], svg: circuit, n: ["**Bias flow** brings fresh gas, washes CO₂ out and holds the mean pressure.", "**Valve** sets the mean pressure.", "**Piston** adds the vibration: amplitude, Hz and inspiratory time."], d: "Mean pressure will not hold: look for a leak, then raise the bias flow." },

    amp: { chip: "Amplitude up", h: "Amplitude 50 to 80", m: [1], svg: two({ mp: 24, dp: 80, hz: 10, T: 0.6 }, "ΔP 50", "ΔP 80", [[2, 0.94, 1, 1]], [row(P, { 2: -10, 3: 100 }), row(F, { 2: -100, 3: 100 }), V]), foot: K({ mp: 24, dp: 80, hz: 10, T: 0.6 }), n: ["**Bigger push, bigger volume.** The first step for a high CO₂."], d: "Raise until the wiggle is right." },
    hz: { chip: "Hz down", h: "10 Hz to 5 Hz, same amplitude", m: [1], svg: two({ mp: 24, dp: 50, hz: 5, T: 0.6 }, "10 Hz", "5 Hz", [[2, 0.88, 1, 1]]), foot: K({ mp: 24, dp: 50, hz: 5, T: 0.6 }), n: ["**Longer push, more gas each time.** CO₂ removal follows Hz × volume², so volume wins."], d: "CO₂ still high at full amplitude: Hz down by 1–2. CO₂ too low: amplitude down, then Hz up.", x: "The larger volume protects the lung less, so keep Hz as high as the CO₂ allows." },
    bars: { chip: "Hz against CO₂", h: "The opposite of a normal ventilator", m: [], svg: bars, n: ["**Lower Hz clears more CO₂** at the same amplitude.", "**Higher Hz clears less:** each push is shorter and the tube damps it more."] },
    it: { chip: "Ti 33 to 50%", h: "Longer push", m: [1], svg: function () { var a = B0(), b = run({ mp: 24, dp: 50, hz: 10, it: 0.5, T: 0.6 }), q = [], i; for (i = 0; i < 6; i++) q.push([i * 0.1, i * 0.1 + 0.033], [0.6 + i * 0.1, 0.65 + i * 0.1]); return strips([[a, "Ti 33%", 1], [b, "Ti 50%"]], [P, F, V], [[2, 0.94, 1, 1]], { push: q }); }, foot: function () { var a = B0(), b = run({ mp: 24, dp: 50, hz: 10, it: 0.5, T: 0.6 }); return '<p class="vgl"><span>Volume ' + vol(a) + "</span><b>" + vol(b) + '</b></p><p class="vgl"><span>Mean in the alveoli ' + mean(a, 5).toFixed(0) + "</span><b>" + mean(b, 5).toFixed(0) + " cmH₂O</b></p>"; },
      n: ["**More volume, and a higher mean pressure in the alveoli.** Pale bands are the push."], d: "Keep 33%. Try 50% only when amplitude, Hz and suction have failed; it can trap gas." },
    leak: { chip: "Cuff leak", h: "A second way out for CO₂", m: [1, 2], svg: function () { return strips([[B0(0.4), "Cuff up", 1], [run({ mp: 19, dp: 46, hz: 10, T: 0.4 }), "Cuff partly down"], [run({ mp: 24, dp: 50, hz: 10, T: 0.4 }), "Mean restored"]], [P, V], [[0, 0.63, 1, 1], [1, 1.03, 2, 1]], { mean: 1 }); },
      n: ["**Mean pressure and lung volume fall** as the cuff goes down.", "**Bring the mean back** with bias flow or the valve. CO₂ now also leaves around the tube."], d: "For a high CO₂ after amplitude and Hz. Adult practice lets it down until the mean drops by about 5." },
    plug: { chip: "Blocked tube", h: "Same screen, smaller breath", m: [1, 2], svg: two({ mp: 24, dp: 50, hz: 10, R1: 40, R2: 120, T: 0.6 }, "Clear", "Secretions", [[0, 0.93, 1, 1], [2, 0.95, 2, 1]]), foot: K({ mp: 24, dp: 50, hz: 10, R1: 40, R2: 120, T: 0.6 }), n: ["**The pressure looks the same.**", "**Volume and wiggle fall, CO₂ climbs.**"], d: "Look at the chest, suction with a closed system, check the depth, change the tube." },

    map: { chip: "Mean pressure up", h: "24 to 30: the whole trace moves up", m: [1], svg: two({ mp: 30, dp: 50, hz: 10, T: 0.6 }, "Mean 24", "Mean 30", [[2, 0.9, 1, 1]], [P, F, row(V, { 3: 300 })], { mean: 1 }), n: ["**More open lung.** The volume of each push hardly changes, so CO₂ hardly changes."], d: "SpO₂ low and the lung small on film: raise by 1–2, wait, look at BP." },
    stair: { chip: "Staircase", h: "Open, find the closing point, open again", m: [1, 2, 3], svg: function () { var s = stair(); return strips([[s.run, "Minutes to hours"]], [["Mean pressure, cmH₂O", 1, 14, 44, YE, 62], ["SpO₂, %", 2, 75, 100, E, 58], ["Lung volume", 3, 60, 240, U, 46]], [[0, 6.5, 1, 1], [1, 0, 2, -1], [0, 0, 3, 1]].map(function (q, i) { if (i === 0) return q; var d = s.run.d, t = 0, j; if (i === 1) { for (j = 0; j < d.length; j++) if (j > 200 && d[j][1] === s.close) t = d[j][0]; } else t = d[d.length - 1][0] - 1.2; return [q[0], t, q[2], q[3]]; })); },
      n: ["**Up in steps** until SpO₂ stops rising.", "**Down in steps** until SpO₂ falls: this is the closing pressure.", "**Open again, then settle** a little above the closing pressure."], d: "Stop if BP falls. In the pediatric protocol: 2 cmH₂O every 3–5 min on the way up.", x: "From a published pediatric protocol. It was a feasibility study, not proof of better outcome." },
    preload: { chip: "BP falls", h: "Mean pressure 25 to 30", m: [1], svg: function () { return strips([[fn(10, [fall(2.5, 25, 30, 0.05), fall(2.6, 62, 47, 1.4), fall(2.8, 120, 152, 1.6)]), "Minutes"]], [["Mean airway pressure, cmH₂O", 1, 20, 35, YE, 40], ["Mean BP, mmHg", 2, 30, 80, E, 50], ["Heart rate", 3, 100, 170, G, 50]], [[1, 5.6, 1, 1]]); },
      n: ["**Less blood returns to the chest,** so BP falls and the heart speeds up."], d: "Volume 5–10 mL/kg and vasoactive drug. Full lung on film: mean pressure down by 2." },

    wiggle: { chip: "Wiggle", h: "Your volume monitor", m: [1, 2, 3], svg: wiggle, n: ["**Nipple line:** it starts here. Not enough yet.", "**Umbilicus:** usual goal in an infant.", "**Groin to upper thigh:** older child."], d: "Check level and symmetry every hour. Less on both sides: tube. Less on one side: pneumothorax or tube too deep." },
    film: { chip: "Chest film", h: "Count the posterior ribs", m: [], svg: film, n: ["**8–9 ribs, domed diaphragm:** hold.", "**Fewer ribs, high diaphragm:** mean pressure up by 1–2.", "**10 or more, flat diaphragm, narrow heart:** mean pressure down."], x: "Also look at the tube tip and for new air around the lung or heart." },
    ptx: { chip: "Pneumothorax", h: "Sudden fall, one side stops moving", m: [1], svg: function () { return strips([[fn(10, [fall(3, 96, 72, 0.8), fall(3.2, 60, 36, 1), fall(2.9, 100, 8, 0.5)]), "Minutes"]], [["SpO₂, %", 1, 60, 100, E, 50], ["Mean BP, mmHg", 2, 20, 80, YE, 50], ["Wiggle on the left, %", 3, 0, 120, U, 50]], [[2, 4.6, 1, 1]]); },
      n: ["**Wiggle lost on one side.** Breath sounds do not help on HFOV."], d: "Ultrasound or light, then needle and drain. Collapsing child: do not wait for a film." },
    wean: { chip: "Going back", h: "Mean pressure down, then change over", m: [1, 2], svg: function () { return strips([[run({ mp: 22, dp: 50, hz: 10, T: 0.5 }), "22", 1], [run({ mp: 18, dp: 45, hz: 10, T: 0.5 }), "18", 1], [run({ mp: 15, dp: 40, hz: 10, T: 0.5 }), "15"], [cmv({ T: 2 }), "Conventional"]], [P, F, row(V, { 2: 60 })], [[0, 1.25, 1, 1], [2, 1.75, 2, 1]]); },
      n: ["**FiO₂ first,** to 0.4–0.5, then mean pressure by 1–2 at a time.", "**Change over** when mean pressure is 15–20 with FiO₂ below 0.5."], d: "Clamp the tube for the switch. Check volume, film and gas soon after.", x: "Newborn: change over at a mean of 8–10." }
  };
  var SETS = [
    { id: "hf-how", title: "How it works", k: ["signal", "from", "pv", "damp", "circuit"], ids: ["hfov"] },
    { id: "hf-co2", title: "CO₂: amplitude and Hz", k: ["amp", "hz", "bars", "it", "leak", "plug"], ids: ["hfov"] },
    { id: "hf-o2", title: "Oxygen: mean pressure", k: ["map", "stair", "preload"], ids: ["hfov"] },
    { id: "hf-bed", title: "At the bedside", k: ["wiggle", "film", "ptx", "wean"], ids: ["hfov"] }
  ];

  function pvCard() {
    var H = 226, y0 = 20, y1 = 190, o = bg(H), X = function (p) { return X0 + p / 42 * (X1 - X0); }, Y = function (v) { return y1 - v * (y1 - y0 - 18); }, s = function (p, m, w) { return 1 / (1 + Math.exp(-(p - m) / w)); }, nrm = function (p, m, w) { return (s(p, m, w) - s(0, m, w)) / (s(42, m, w) - s(0, m, w)); }, up = "", dn = "", l1 = "", l2 = "", p, i;
    [[0, 12, "#ff6b5e", "Collapse"], [12, 28, "#5fe3b0", "Safe"], [28, 42, "#ff6b5e", "Overstretch"]].forEach(function (z) { o += '<rect x="' + X(z[0]).toFixed(1) + '" y="' + y0 + '" width="' + (X(z[1]) - X(z[0])).toFixed(1) + '" height="' + (y1 - y0) + '" fill="' + z[2] + '" opacity=".14"/>' + tx((X(z[0]) + X(z[1])) / 2, y0 + 12, z[3], TX, "middle", 10); });
    for (p = 0; p <= 42; p += 0.5) { up += (p ? "L" : "M") + X(p).toFixed(1) + " " + Y(nrm(p, 25, 4)).toFixed(1); dn += (p ? "L" : "M") + X(p).toFixed(1) + " " + Y(nrm(p, 13, 4)).toFixed(1); }
    o += pth(up, GR, 1.5) + pth(dn, GR, 1.5, 'stroke-dasharray="5 4"');
    var a = 8, b = 34, va = 0.13, vb = 0.92; for (i = 0; i <= 40; i++) { var u = i / 40, pp = a + (b - a) * u; l1 += (i ? "L" : "M") + X(pp).toFixed(1) + " " + Y(va + (vb - va) * (3 * u * u - 2 * u * u * u)).toFixed(1); l2 += (i ? "L" : "M") + X(b - (b - a) * u).toFixed(1) + " " + Y(vb - (vb - va) * (0.25 * u + 0.75 * Math.pow(u, 3))).toFixed(1); }
    o += pth(l1, YE, 2.2) + pth(l2, YE, 2.2); var hx = X(18), hy = Y(nrm(18, 13, 4));
    o += '<ellipse cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" rx="8" ry="3.500" transform="rotate(-48 ' + hx.toFixed(1) + " " + hy.toFixed(1) + ')" fill="' + U + '" stroke="#fff" stroke-width="1.200"/>';
    [0, 10, 20, 30, 40].forEach(function (v) { o += tx(X(v), y1 + 13, v, GR, "middle", 10); }); o += tx(X0, 13, "Lung volume", U) + tx(X1, H - 6, "Airway pressure, cmH₂O", YE, "end") + tx(X0, H - 6, "– – deflation", GR, "start", 10);
    return [H, o + badge(X(29), Y(0.52), 1) + badge(hx - 20, hy - 8, 2)];
  }
  function bars() {
    var H = 190, y1 = 150, o = bg(H), b = B0(), L = [5, 7, 10, 12, 15], w = (X1 - X0) / 5, R = L.map(function (h) { var r = run({ mp: 24, dp: 50, hz: h, T: 1 }); return [h, vt(r) / vt(b), co2(b, r)]; }), mx = 2.4;
    [0, 1, 2].forEach(function (v) { var y = y1 - v / mx * 118; o += pth("M" + X0 + " " + y.toFixed(1) + "H" + X1, AX, v === 1 ? 1.2 : 0.6) + tx(X0 - 4, y + 3.5, v * 100 + "%", GR, "end", 10); });
    R.forEach(function (r, i) { var x = X0 + i * w + w / 2; [[r[1], U, -21], [r[2], E, 2]].forEach(function (q) { var h = q[0] / mx * 118; o += '<rect x="' + (x + q[2]).toFixed(1) + '" y="' + (y1 - h).toFixed(1) + '" width="19" height="' + h.toFixed(1) + '" rx="3" fill="' + q[1] + '"/>' + tx(x + q[2] + 9.5, y1 - h - 4, Math.round(q[0] * 20) * 5, q[1], "middle", 10); }); o += tx(x, y1 + 14, r[0] + " Hz", TX, "middle", 11, 1); });
    o += '<rect x="' + X0 + '" y="173" width="10" height="10" rx="2" fill="' + U + '"/>' + tx(X0 + 15, 182, "Volume of a push", U) + '<rect x="190" y="173" width="10" height="10" rx="2" fill="' + E + '"/>' + tx(205, 182, "CO₂ removal", E);
    return [H, o + tx(X0, 14, "Same amplitude. 10 Hz = 100%", TX)];
  }
  function circuit() {
    var H = 190, o = bg(H), pipe = function (d) { return pth(d, "#7d918a", 15) + pth(d, "#24332f", 10.5); };
    o += pipe("M70 70H262") + pipe("M142 70V122") + pipe("M206 70V38");
    o += '<rect x="8" y="46" width="64" height="48" rx="8" fill="#1f3a5a" stroke="' + U + '"/>' + tx(40, 67, "Bias flow", "#fff", "middle", 11, 1) + tx(40, 82, "warm gas", "#fff", "middle", 10);
    o += '<rect x="180" y="16" width="52" height="24" rx="7" fill="#234a3b" stroke="' + G + '"/>' + tx(206, 32, "Valve", "#fff", "middle", 11, 1) + pth("M234 24H262M257 20l5 4-5 4", GR, 1.5) + tx(268, 28, "out", GR, "start", 10);
    o += '<rect x="262" y="42" width="66" height="56" rx="8" fill="#4a3d16" stroke="' + YE + '"/><rect x="272" y="50" width="9" height="40" rx="3" fill="' + YE + '"/><path d="M281 70H318" stroke="' + YE + '" stroke-width="4"/>' + pth("M292 56h20M308 52l4 4-4 4M312 84h-20M296 80l-4 4 4 4", "#fff", 1.4) + tx(295, 113, "Piston", YE, "middle", 11, 1);
    o += pth("M84 70h22M101 66l5 4-5 4M160 70h22M177 66l5 4-5 4", U, 1.6);
    o += '<path d="M138 122c-26 -4 -34 22 -32 44c10 6 26 2 32 -6zM146 122c26 -4 34 22 32 44c-10 6 -26 2 -32 -6z" fill="#c98a86" stroke="#f0c4bf" stroke-width="1.200"/>' + tx(190, 140, "Child: the tube is the", TX) + tx(190, 154, "main resistance", TX);
    return [H, o + badge(40, 36, 1) + badge(170, 28, 2) + badge(295, 32, 3)];
  }
  function wiggle() {
    var H = 250, o = bg(H), S = "#c4d3cd";
    o += '<path d="M96 40c-2 12 -34 8 -38 26c-3 16 -6 48 -8 74h14l8 -52c2 20 2 40 -2 62c-4 22 -3 54 -1 88h28l4 -72l4 72h28c2 -34 3 -66 -1 -88c-4 -22 -4 -42 -2 -62l8 52h14c-2 -26 -5 -58 -8 -74c-4 -18 -36 -14 -38 -26z" fill="#22312d" stroke="' + S + '" stroke-width="1.600" stroke-linejoin="round"/><ellipse cx="101" cy="24" rx="14" ry="17" fill="#22312d" stroke="' + S + '" stroke-width="1.600"/>';
    [[78, 118, U, 0.2], [118, 150, U, 0.34], [150, 182, G, 0.3]].forEach(function (z) { o += '<rect x="70" y="' + z[0] + '" width="62" height="' + (z[1] - z[0]) + '" fill="' + z[2] + '" opacity="' + z[3] + '"/>'; });
    o += '<circle cx="101" cy="118" r="1.800" fill="' + S + '"/>'; for (var i = 0; i < 9; i++) { var y = 82 + i * 11; o += pth("M60 " + y + "q-3 3 0 6M142 " + y + "q3 3 0 6", YE, 1.3, 'opacity="' + (1 - i * 0.08).toFixed(2) + '"'); }
    [[78, "Nipple line", "starts here"], [118, "Umbilicus", "goal, infant"], [176, "Groin, upper thigh", "goal, older child"]].forEach(function (q, k) { o += pth("M132 " + q[0] + "H196", TX, 1, 'stroke-dasharray="3 3"') + tx(222, q[0] - 1, q[1], TX, "start", 11.5, 1) + tx(222, q[0] + 13, q[2], GR, "start", 11) + badge(207, q[0], k + 1); });
    return [H, o];
  }
  function film() {
    var H = 226, o = bg(H), D = [["Too small", 7, 11, "#ffb36b", "7 ribs", 22], ["Right", 9, 11, G, "8–9 ribs", 19], ["Too full", 11, 2, "#ff8a80", "10 or more", 12]];
    D.forEach(function (q, k) {
      var cx = 58 + k * 112, t = 30, sp = 12, dy = t + 10 + q[1] * sp, dome = q[2], hw = q[5], j;
      o += '<rect x="' + (cx - 50) + '" y="10" width="100" height="176" rx="8" fill="#55625e"/>';
      [-1, 1].forEach(function (z) { var a = cx + z * 6, b = cx + z * 43; o += '<path d="M' + a + " " + (t + 6) + "C" + (cx + z * 12) + " " + (t - 10) + " " + (cx + z * 34) + " " + (t - 6) + " " + b + " " + (t + 50) + "V" + (dy + 9) + "Q" + (cx + z * 25) + " " + (dy - dome * 1.6) + " " + a + " " + (dy + 2) + 'Z" fill="#111c19"/>'; });
      o += '<path d="M' + (cx - 5) + " " + (t + 34) + "C" + (cx - 9) + " " + (t + 50) + " " + (cx - hw * 0.7) + " " + (dy - 26) + " " + (cx - 7) + " " + (dy + 3) + "H" + (cx + hw * 0.8) + "C" + (cx + hw * 1.6) + " " + (dy - 24) + " " + (cx + hw * 0.7) + " " + (t + 48) + " " + (cx + 6) + " " + (t + 34) + 'Z" fill="#a9b6b1"/>';
      o += '<rect x="' + (cx - 5) + '" y="16" width="10" height="' + (dy - 10) + '" fill="#a9b6b1" opacity=".6"/>';
      for (j = 1; j <= q[1]; j++) { var y = t + j * sp - 4, w = Math.min(41, 23 + j * 4.5); [-1, 1].forEach(function (z) { o += pth("M" + (cx + z * 6) + " " + y + "Q" + (cx + z * w * 0.6) + " " + (y - 5) + " " + (cx + z * w) + " " + (y + 6), "#dfe9e5", 2, 'opacity=".5"'); }); if (j === 1 || j === q[1] || j === 5) o += tx(cx - 26, y + 1.5, j, YE, "middle", 10, 1); }
      o += pth("M" + (cx - 43) + " " + (dy + 9) + "Q" + (cx - 25) + " " + (dy - dome * 1.6) + " " + (cx - 6) + " " + (dy + 2) + "M" + (cx + 43) + " " + (dy + 9) + "Q" + (cx + 25) + " " + (dy - dome * 1.6) + " " + (cx + 6) + " " + (dy + 2), q[3], 2.4) + tx(cx, 203, q[0], q[3], "middle", 11.5, 1) + tx(cx, 218, q[4], TX, "middle", 11);
    });
    return [H, o];
  }
  function draw(k) { var s = C[k], r = s.svg(); return '<svg viewBox="0 0 ' + W + " " + r[0] + '" role="img" aria-label="' + (s.chip + ": " + s.h + ". " + s.n.join(" ")).replace(/\*\*/g, "").replace(/"/g, "") + '">' + r[1] + "</svg>" + (s.foot ? s.foot() : ""); }
  return { C: C, SETS: SETS, draw: draw, run: run, vt: vt, co2: co2, mean: mean, ext: ext, stair: stair, KG: KG, set: function (k) { return ECGWAVE.wrap(C, draw, k); }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.id === "hf-bed" || s.id === "hf-o2" ? "Drawn to show the pattern, for a 15 kg child." : "Calculated for a 15 kg child with stiff lungs. Read the direction, not the exact number." }; }) };
})();
