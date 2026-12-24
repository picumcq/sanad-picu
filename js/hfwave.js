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
    circuit: { chip: "Circuit", h: "Where the pressure is made", m: [1, 2, 3], svg: circuit, n: ["**Bias flow** enters beside the piston, passes the child and washes CO₂ out.", "**Valve** at the end of the circuit narrows to raise the mean pressure.", "**Piston** adds the vibration: amplitude, Hz and inspiratory time."], d: "Mean pressure will not hold: look for a leak, then raise the bias flow.", x: "Order of the parts as in the maker's manual, 3100B." },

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
    film: { chip: "Chest film", h: "Count the posterior ribs", m: [], svg: film, n: ["**8–9 ribs, domed diaphragm:** hold.", "**Fewer ribs, high diaphragm:** mean pressure up by 1–2.", "**10 or more, flat diaphragm, narrow heart:** mean pressure down."], x: "Simulated films, for teaching. On the real film also look at the tube tip and for new air around the lung or heart." },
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
  /* Order of the parts as in the maker's manual (3100B, chapter 3): piston, bias flow inlet, inspiratory limb, Y at the child, expiratory limb, mean pressure valve. */
  function circuit() {
    var H = 292, o = bg(H), i, ty = 84, d = "", cx = 196, LT = "#eef4f2";
    var lg = function (id, st, v) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="' + (v ? 0 : 1) + '" y2="' + (v ? 1 : 0) + '">' + st.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] == null ? "" : ' stop-opacity="' + s[2] + '"') + "/>"; }).join("") + "</linearGradient>"; };
    var TU = [[0, "#d5e0e4"], [0.14, "#8fa4ab"], [0.32, "#3c4d53"], [0.6, "#2b393e"], [0.88, "#6d828a"], [1, "#aebdc3"]];
    o += "<defs>" + lg("hcT", TU, 1) + lg("hcU", TU, 0) + lg("hcS", [[0, "#f4f7f8"], [0.5, "#c3cfd4"], [1, "#7f9097"]], 1) + lg("hcC", [[0, "#f0b27a"], [0.5, "#b8702f"], [1, "#7c4517"]], 1) + lg("hcW", [[0, "#7fc4f5"], [1, "#2c6ea6"]], 1) + lg("hcG", [[0, "#ffffff", 0.5], [0.25, "#ffffff", 0.1], [0.8, "#ffffff", 0.06], [1, "#ffffff", 0.35]], 0) + lg("hcM", [[0, "#8fe3bf"], [1, "#2f7d5f"]], 1) + '<radialGradient id="hcL" cx=".42" cy=".34" r=".8"><stop offset="0" stop-color="#f7c9c2"/><stop offset=".55" stop-color="#e29a92"/><stop offset="1" stop-color="#a95a55"/></radialGradient></defs>';
    var hose = function (x, y, w, h, v) { var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="url(#' + (v ? "hcU" : "hcT") + ')"/>', p = ""; for (i = 5; i < (v ? h : w) - 2; i += 6) p += v ? "M" + x + " " + (y + i) + "h" + w : "M" + (x + i) + " " + y + "v" + h; return s + '<path d="' + p + '" stroke="#0b1513" stroke-opacity=".28" stroke-width="1.400"/>'; };
    /* limbs, bias flow inlet, tube to the child */
    o += hose(105, 94, 14, 62, 1) + hose(90, ty - 11, 94, 22) + hose(208, ty - 11, 76, 22);
    o += '<path d="M192 116h8v48h-8z" fill="url(#hcU)"/><path d="M180 71h32a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4h-6v16a3 3 0 0 1-3 3h-14a3 3 0 0 1-3-3V97h-6a4 4 0 0 1-4-4V75a4 4 0 0 1 4-4z" fill="url(#hcS)"/><path d="M184 113h24" stroke="#66777e" stroke-width="1"/>';
    /* oscillator, cut open */
    o += '<rect x="12" y="44" width="80" height="80" rx="9" fill="url(#hcS)"/><rect x="17" y="49" width="70" height="70" rx="6" fill="#18242a"/><rect x="80" y="73" width="12" height="22" fill="#2b393e"/>';
    o += '<rect x="21" y="56" width="26" height="56" rx="3" fill="#59686f"/><rect x="25" y="60" width="18" height="16" rx="2" fill="url(#hcC)"/><rect x="25" y="92" width="18" height="16" rx="2" fill="url(#hcC)"/>'; for (i = 0; i < 4; i++) d += "M" + (28 + i * 4) + " 60v16M" + (28 + i * 4) + " 92v16"; o += '<path d="' + d + '" stroke="#5e330f" stroke-width="1"/>';
    o += '<rect x="24" y="80" width="38" height="8" rx="2" fill="url(#hcS)"/><path d="M64 52q-7 8 0 14l-3 5v26l3 5q-7 6 0 14" fill="none" stroke="#f3cf57" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M71 60q-6 6 0 11v26q-6 5 0 11" fill="none" stroke="#f3cf57" stroke-width="1.300" stroke-dasharray="3 3" opacity=".7"/>';
    /* humidifier */
    o += '<path d="M92 160q0-6 6-6h28q6 0 6 6v32h-40z" fill="#16262e"/><path d="M92 174q10-3 20 0t20 0v18h-40z" fill="url(#hcW)"/><path d="M92 160q0-6 6-6h28q6 0 6 6v32h-40z" fill="url(#hcG)" stroke="#b9cbd3" stroke-width="1.200"/><rect x="86" y="192" width="52" height="8" rx="3" fill="url(#hcS)"/>';
    /* mean pressure valve */
    o += '<path d="M282 70h28a4 4 0 0 1 4 4v34h-20v-10h-12z" fill="url(#hcS)"/><path d="M286 76h20v28h-6V92h-14z" fill="#22302f"/><path d="M279 66q0-14 19-14t19 14v4h-38z" fill="url(#hcM)"/><rect x="276" y="67" width="44" height="5" rx="2.500" fill="#d9f5e8"/><path d="M298 52V45" stroke="#8fe3bf" stroke-width="3" stroke-linecap="round"/>';
    /* pressure sensor at the Y */
    o += '<path d="M196 71V52" stroke="#dfe9e5" stroke-width="2"/><circle cx="196" cy="38" r="15" fill="#f6f9f8" stroke="#8fa4ab" stroke-width="2.500"/><path d="M187 43a10.500 10.500 0 1 1 18 0" fill="none" stroke="#9fb0b6" stroke-width="2" stroke-dasharray="1 3.200"/><path d="M196 39l6-6" stroke="#b3261e" stroke-width="2" stroke-linecap="round"/><circle cx="196" cy="39" r="2" fill="#22302f"/>';
    /* lungs */
    var r = "M-6 26C-9 11-18-1-27 1C-43 6-54 42-57 72C-58 85-50 89-40 85C-29 80-15 81-8 86C-5 72-5 42-6 26Z", l = "M6 26C9 11 18-1 27 1C43 6 54 42 57 72C58 87 48 91 38 86C30 82 26 78 25 70C24 61 14 59 10 50C7 42 6 34 6 26Z", br = "";
    (function twig(x, y, a, n, w) { if (!n) return; var x2 = x + Math.cos(a) * n * 4.3, y2 = y + Math.sin(a) * n * 4.3; br += '<path d="M' + x.toFixed(1) + " " + y.toFixed(1) + "L" + x2.toFixed(1) + " " + y2.toFixed(1) + '" stroke-width="' + w + '"/>'; twig(x2, y2, a - 0.42, n - 1, w * 0.68); twig(x2, y2, a + 0.46, n - 1, w * 0.68); })(-9, 33, 2.05, 5, 3);
    o += '<clipPath id="hcR"><path d="' + r + '"/></clipPath><clipPath id="hcV"><path d="' + l + '"/></clipPath><g transform="translate(' + cx + ' 168)"><path d="' + r + '" fill="url(#hcL)" stroke="#8d4642" stroke-width="1"/><path d="' + l + '" fill="url(#hcL)" stroke="#8d4642" stroke-width="1"/><path d="M-55 50Q-30 34-8 47M-52 52Q-38 66-28 81M18 8Q34 40 53 62" fill="none" stroke="#8d4642" stroke-opacity=".5" stroke-width="1"/><g fill="none" stroke="#fdeeea" stroke-linecap="round" opacity=".85"><g clip-path="url(#hcR)">' + br + '</g><g clip-path="url(#hcV)"><g transform="translate(2 0) scale(-.94 .92)">' + br + '</g></g></g><path d="M0-22V20M0 20L-10 34M0 20L11 33" fill="none" stroke="#c9d6da" stroke-width="7" stroke-linecap="round"/><path d="M-3.500-20h7M-3.500-15h7M-3.500-10h7M-3.500 9h7M-3.500 14h7" stroke="#7f9097" stroke-width="1"/><path d="M0-52V4" stroke="#f8fbfb" stroke-width="4.200" stroke-linecap="round"/><path d="M0-52V4" stroke="#8fb8d6" stroke-width="1.600" stroke-linecap="round"/></g>';
    /* the vibration travels and shrinks; the bias flow is steady */
    d = ""; for (i = 0; i <= 160; i++) { var u = i / 160; d += (i ? "L" : "M") + (92 + u * 87).toFixed(1) + " " + (ty + Math.sin(u * Math.PI * 11) * (7 - 1.5 * u)).toFixed(1); } o += pth(d, YE, 1.9);
    var ar = function (x, y, x2, y2) { var g = Math.atan2(y2 - y, x2 - x), p = function (e) { return (x2 - 7 * Math.cos(g + e)).toFixed(1) + " " + (y2 - 7 * Math.sin(g + e)).toFixed(1); }; return pth("M" + x + " " + y + "L" + (x2 - 5 * Math.cos(g)).toFixed(1) + " " + (y2 - 5 * Math.sin(g)).toFixed(1), U, 2.2) + '<path d="M' + x2 + " " + y2 + "L" + p(0.5) + "L" + p(-0.5) + 'Z" fill="' + U + '"/>'; };
    o += ar(112, 146, 112, 112) + ar(218, ty, 240, ty) + ar(250, ty, 272, ty) + ar(304, 112, 304, 134);
    o += tx(52, 36, "Piston", LT, "middle", 12, 1) + tx(108, 214, "Bias flow", LT, "middle", 12, 1) + tx(108, 227, "warm gas", GR, "middle", 10.5) + tx(290, 22, "Mean pressure", LT, "middle", 11.5, 1) + tx(290, 36, "valve", LT, "middle", 12, 1) + tx(304, 147, "gas out", GR, "middle", 10.5) + tx(176, 42, "Sensor", LT, "end", 11);
    o += pth("M203 140H244", GR, 1) + '<circle cx="203" cy="140" r="1.800" fill="' + LT + '"/>' + tx(248, 166, "Tracheal tube", LT, "start", 12, 1) + tx(248, 180, "main resistance", GR, "start", 10.5) + pth("M244 140L254 154", GR, 1);
    o += pth("M66 277H88", U, 2.4) + tx(94, 281, "steady flow", TX, "start", 11) + pth("M186 277q3-8 6 0t6 0t6 0t6 0", YE, 1.9) + tx(216, 281, "vibration", TX, "start", 11);
    return [H, o + badge(76, 178, 1) + badge(328, 60, 2) + badge(20, 32, 3)];
  }
  /* The author's figure of the body; levels and labels are drawn on top. */
  function wiggle() {
    var H = 318, k = 0.5, x0 = 22, y0 = 6, X = function (x) { return x0 + (x - 30) * k; }, Y = function (y) { return y0 + y * k; }, o = bg(H), i, j;
    o += '<defs><linearGradient id="hwF" x1="0" y1="0" x2="0" y2="1"><stop offset=".84" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="hwM"><rect width="340" height="' + (H - 2) + '" fill="url(#hwF)"/></mask><clipPath id="hwB"><path d="M' + [[118, 262], [125, 300], [128, 395], [118, 490], [124, 560], [180, 560], [200, 512], [214, 512], [232, 560], [290, 560], [296, 490], [286, 395], [289, 300], [297, 262]].map(function (p) { return X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1); }).join("L") + 'Z"/></clipPath><linearGradient id="hwZ" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f8f78" stop-opacity=".62"/><stop offset=".48" stop-color="#1f8f78" stop-opacity=".45"/><stop offset="1" stop-color="#1f8f78" stop-opacity=".14"/></linearGradient></defs>';
    o += '<g mask="url(#hwM)"><image href="img/hf-body.webp" x="' + x0 + '" y="' + y0 + '" width="' + 350 * k + '" height="' + 640 * k + '"/></g>';
    var q = function (a) { return a.replace(/(-?[\d.]+) (-?[\d.]+)/g, function (_, a, b) { return X(+a).toFixed(1) + " " + Y(+b).toFixed(1); }); };
    o += pth(q("M196 196Q160 184 126 200M218 196Q254 184 288 200M207 200L207 312M190 322Q168 348 134 338M224 322Q246 348 280 338"), "#8ea1ab", 1.3, 'opacity=".8"') + pth(q("M188 222Q160 224 130 240M226 222Q254 224 284 240M188 250Q158 254 132 270M226 250Q256 254 282 270M188 280Q160 284 134 302M226 280Q254 284 280 302"), "#b4c2c9", 1.1, 'opacity=".85"');
    o += '<g clip-path="url(#hwB)"><rect x="' + X(110) + '" y="' + Y(262) + '" width="' + 195 * k + '" height="' + 290 * k + '" fill="url(#hwZ)"/></g>';
    [[162, 262], [252, 262]].forEach(function (p) { o += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="2.600" fill="#c08478"/>'; }); o += '<ellipse cx="' + X(207) + '" cy="' + Y(408) + '" rx="2" ry="3" fill="#a9756b"/>';
    for (i = 0; i < 3; i++) [[-1, 46], [1, 368]].forEach(function (z) { var d = "M" + X(z[1] + z[0] * i * 11).toFixed(1) + " " + Y(268); for (j = 0; j < 10; j++) d += "q" + (j % 2 ? 4 : -4) + " " + 7 * k * 0.99 + " 0 " + 14 * k; o += pth(d, "#5fe3b0", 1.7, 'opacity="' + (0.95 - i * 0.3).toFixed(2) + '"'); });
    [[262, 252, "Nipple line", "starts here", "#dfe9e5"], [408, 207, "Umbilicus", "goal in an infant", G], [540, 262, "Groin, upper thigh", "goal in an older child", YE]].forEach(function (p, n) { var y = Y(p[0]); o += pth("M" + X(p[1]) + " " + y + "H208", p[4], 1.3) + '<circle cx="' + X(p[1]) + '" cy="' + y + '" r="3" fill="#0b1513" stroke="' + p[4] + '" stroke-width="1.600"/>' + badge(217, y, n + 1) + tx(230, y - 1, p[2], "#fff", "start", 11.5, 1) + tx(230, y + 13, p[3], GR, "start", 10.5); });
    return [H, o];
  }
  /* The author's simulated films. Numbers sit at the outer end of each right posterior rib, read from the film. */
  function film() {
    var D = [["low", "Too small", "7 ribs above the dome", ["Dome high", "Heart wide, lungs gray"], "#ffb36b", [[113, 90], [100, 118], [83, 148], [70, 176], [58, 206], [57, 234], [56, 262]], [246, 292, 285]], ["ok", "Right", "9 ribs above the dome", ["Dome round", "Heart normal size"], G, [[112, 90], [98, 120], [83, 150], [68, 182], [56, 213], [54, 243], [53, 274], [53, 304], [54, 332]], [301, 338, 336]], ["high", "Too full", "10 ribs above the dome", ["Dome flat", "Heart narrow, lungs black"], "#ff8a80", [[110, 90], [93, 122], [77, 154], [63, 187], [50, 220], [48, 253], [48, 286], [47, 318], [47, 352], [54, 380]], [377, 382, 382]]];
    var k = 0.42, w = 471 * k, h = 436 * k, H = 3 * h + 38, o = bg(H);
    D.forEach(function (q, n) {
      var y = 9 + n * (h + 10), x = 9, X = function (v) { return (x + v * k).toFixed(1); }, Y = function (v) { return (y + v * k).toFixed(1); };
      o += '<clipPath id="hfC' + n + '"><rect x="' + x + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="8"/></clipPath><image href="img/hf-film-' + q[0] + '.webp" x="' + x + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" clip-path="url(#hfC' + n + ')"/><rect x="' + x + '" y="' + y.toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="8" fill="none" stroke="#3a4a46"/>' + tx(x + 8, y + 15, "R", "#fff", "start", 11, 1);
      q[5].forEach(function (p, i) { var e = i === q[5].length - 1; o += '<text x="' + (x + p[0] * k - 4).toFixed(1) + '" y="' + (y + p[1] * k + 3.5).toFixed(1) + '" font-size="' + (e ? 12.5 : 10) + '" font-weight="650" text-anchor="end" style="fill:' + (e ? q[4] : "#fff") + '">' + (i + 1) + "</text>"; });
      var tX = x + w + 13; o += tx(tX, y + 42, q[1], q[4], "start", 15, 1) + tx(tX, y + 62, q[2].split(" above")[0], "#fff", "start", 12, 1) + tx(tX, y + 77, "above the dome", GR, "start", 11); q[3].forEach(function (s, i) { s.split(", ").forEach(function (z, j) { o += tx(tX, y + 101 + (i + j) * 15, z.charAt(0).toUpperCase() + z.slice(1), TX, "start", 11); }); });
    });
    return [H, o];
  }
  function draw(k) { var s = C[k], r = s.svg(); return '<svg viewBox="0 0 ' + W + " " + r[0] + '" role="img" aria-label="' + (s.chip + ": " + s.h + ". " + s.n.join(" ")).replace(/\*\*/g, "").replace(/"/g, "") + '">' + r[1] + "</svg>" + (s.foot ? s.foot() : ""); }
  return { C: C, SETS: SETS, draw: draw, run: run, vt: vt, co2: co2, mean: mean, ext: ext, stair: stair, KG: KG, set: function (k) { return ECGWAVE.wrap(C, draw, k); }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.id === "hf-bed" || s.id === "hf-o2" ? "Drawn to show the pattern, for a 15 kg child." : "Calculated for a 15 kg child with stiff lungs. Read the direction, not the exact number." }; }) };
})();
