"use strict";
/* Ventilator curves and loops, simulated the way a bedside screen records them. Airway pressure and flow come from a lung with
   flow-dependent resistance, tissue that relaxes under stretch, gas with inertia, a circuit that stretches, a PEEP valve that
   overshoots, the heartbeat and small differences between breaths. Every card uses one lung (about 20 kg) and one scale per axis.
   Grey is the breath before the change, colour is this child, red is the effort of the child. */
var VENTWAVE = (function () {
  var DT = 0.002, SUB = 4, R0 = 16, C0 = 15, PEEP = 5, CC = 0.4, IN = 6e-5, PI2 = Math.PI * 2;
  function rip(t) { return (Math.sin(PI2 * 6.3 * t + 1) + Math.sin(PI2 * 9.7 * t + 2.1) + Math.sin(PI2 * 15.1 * t + 0.5)) / 3; }
  function gurgle(t) { return 0.55 * Math.sin(PI2 * 11.3 * t) + 0.35 * Math.sin(PI2 * 17.9 * t + 1.3) + 0.3 * Math.sin(PI2 * 7.1 * t + 0.4); }
  function heart(t) { var x = (t * 1.85) % 1; return Math.exp(-Math.pow((x - 0.2) / 0.09, 2)) - 0.45 * Math.exp(-Math.pow((x - 0.45) / 0.13, 2)); }
  function vary(i, k) { return 1 + k * Math.sin(i * 2.4 + 0.9); }
  /* o: R, C (mL/cmH2O), peep, T, g(v) elastic pressure, rx(v) expiratory resistance factor, rv valve resistance,
        cap flow limit L/s, leak, osc(t), saw, holds [[from,to]], breaths [{t,mode,ti,vt,hold,p,rise,cyc,rs,os,rb,keep,stop,ramp}], eff [[start,size,length]].
     s0: end state of the run before it, so that strips join. */
  function run(o, s0) {
    var R = (o.R || R0) / 1000, C = o.C || C0, pe = o.peep == null ? PEEP : o.peep, rv = (o.rv == null ? 5 : o.rv) / 1000, g = o.g || function (v) { return v / C; };
    var z = s0 || { v: 0, q: 0, m: 0, f: 0, p: pe, t: 0 }, v = z.v, q = z.q, m = z.m, f = z.f, p = z.p, t00 = z.t, fp = p, ff = f;
    var out = [], bands = [], k = 0, b = null, t0 = 0, te = -9, pk = 0, stage = 0, bi = 0, fv = 0, pd = 0, B = o.breaths, n = Math.round(o.T / DT), i, j, h = DT / SUB, calm = o.calm ? 0.2 : 1, open = o.calm ? o.calm : 0.022, c = o.cap ? o.cap * 1000 : 1e9;
    for (i = 0; i <= n; i++) {
      var t = i * DT, T = t + t00, mus = 0, C1 = o.Ct ? o.Ct(t) : 0, hold = (o.holds || []).some(function (w) { return t >= w[0] && t < w[1]; });
      (o.eff || []).forEach(function (e, ei) { var x = (t - e[0]) / e[2]; if (x > 0 && x < 1) mus += e[1] * vary(ei, 0.05) * (x < 0.65 ? Math.pow(Math.sin(x / 0.65 * Math.PI / 2), 1.35) : Math.pow(Math.cos((x - 0.65) / 0.35 * Math.PI / 2), 1.35)); });
      if (k < B.length && t >= B[k].t - 1e-9) { b = B[k++]; bi = k; t0 = t; pk = 0; stage = 1; if (!b.keep) m = 0; bands.push([t, t + b.ti]); }
      var x = t - t0; if (stage === 1 && x >= b.ti - 1e-9) { stage = 2; te = t; }
      for (j = 0; j < SUB; j++) {
        var el = pe + (C1 ? v / C1 : g(v)) + q - mus + (o.osc ? o.osc(T) : 0) + 0.3 * calm * heart(T), af = Math.abs(f), lk = o.leak && stage === 1 ? Math.max(0, p - pe) * o.leak : 0;
        /* airway: laminar + turbulent part, narrower on the way out */
        var r = R * (0.6 + 0.4 * af / 230) * (f < 0 ? 1.15 * (o.rx ? o.rx(v) : 1) : 1) + (af > c ? 0.25 * (af - c) / af : 0);
        if (o.saw) el += o.saw * 14 * af / (af + 120) * gurgle(T);
        if (hold) { f *= 0.94; p += (el - p) * 0.03; }
        else {
          if (stage === 1 && b.mode === "vc") { var on = b.ti - (b.hold || 0), u = x / on, w = b.ramp ? 1 + b.ramp * (1 - 2 * u) : 1; fv += ((x < on ? b.vt * vary(bi, 0.006) / on * w : 0) - fv) * h / (o.calm ? (x < on ? 0.09 : 0.03) : x < on ? 0.018 : 0.009); }
          else if (stage === 1) {
            var up = b.p * vary(bi, 0.012) * (1 - Math.exp(-x / (b.rise || 0.05))) * (1 + (b.os || 0) * Math.exp(-x / 0.07)) + 0.045 * b.p * Math.sin(Math.min(1, x / 0.3) * Math.PI) * (b.rise > 0.2 ? 0 : 1), tg = (b.abs ? 0 : pe) + up;
            fv = p < tg ? (tg - p) / ((2 + (b.rs == null ? 2 : b.rs)) / 1000) : (tg - p) / ((b.rb == null ? 30 : b.rb) / 1000);
          } else {
            var y = t - te, ve = 1 - Math.exp(-y / open), dip = (o.calm ? 0.4 : 3) * Math.exp(-y / 0.06) * Math.cos(PI2 * y / 0.17) - 0.5 * Math.exp(-Math.pow((y - 0.16) / 0.07, 2)), pt = pe - (te < 0 ? 0 : dip) - 0.12;
            fv = p > pt ? -(p - pt) * (0.04 + 0.96 * ve) / (rv * (0.5 + af / 480) + 0.0012) : (pt - p) / 0.03;
          }
          var P1 = p + h / CC * (fv - f - lk), a = h / IN; f = (f + a * (P1 - el)) / (1 + a * r); p += h / CC * (fv - f - lk);
        }
        v += f * h; q += h * (0.22 / (C1 || C) * f - q / 0.55); m += (f + lk) * h;
      }
      if (stage === 1) { var fm = f + lk; pk = Math.max(pk, fm); if (b.cyc && x > 0.12 && fm < b.cyc * pk) { stage = 2; te = t; bands[bands.length - 1][1] = t; } }
      pd += ((p - fp) / DT * 0.16 * calm - pd) * 0.12; fp += (p - fp) * 0.24; ff += (f + lk + (hold ? 0 : pd) - ff) * 0.24;
      out.push([t, fp + 0.16 * calm * rip(T), (ff + (hold ? 0 : 7 * calm * rip(T + 3) + (o.saw || 0) * 0.55 * Math.abs(ff) * gurgle(T + 0.02))) * 0.06, m, mus]);
    }
    return { d: out, bands: bands, T: o.T, end: { v: v, q: q, m: m, f: f, p: p, t: t00 + o.T } };
  }
  /* the same pattern again, one period later */
  function again(o, n) { var r = Object.assign({}, o, { T: o.T * n, breaths: [], eff: o.eff ? [] : null }); for (var i = 0; i < n; i++) { o.breaths.forEach(function (b) { r.breaths.push(Object.assign({}, b, { t: b.t + i * o.T })); }); (o.eff || []).forEach(function (e) { r.eff.push([e[0] + i * o.T, e[1], e[2]]); }); } return r; }
  function vc(t, x) { return Object.assign({ t: t, mode: "vc", ti: 0.7, vt: 160 }, x); }
  function pc(t, x) { return Object.assign({ t: t, mode: "pc", ti: 0.8, p: 11 }, x); }
  function ps(t, x) { return Object.assign({ t: t, mode: "ps", ti: 1.5, p: 9, cyc: 0.25, rs: 3 }, x); }
  var NV = { T: 2.2, breaths: [vc(0.2)] }, NH = { T: 2.5, breaths: [vc(0.2, { ti: 1, hold: 0.35 })] }, NP = { T: 2.2, breaths: [pc(0.2)] };
  function two(b, gap) { return [b, Object.assign({}, b, { t: b.t + gap })]; }

  /* Scalars: id, chip, title, before, after, marks [strip, seconds, value, number], notes, options */
  var S = {
    anatomy: { chip: "Volume control", h: "Normal breath with inspiratory hold", b: { T: 5, breaths: [vc(0.2), vc(2.3, { ti: 1.15, hold: 0.45 })] }, m: [[0, 2.95, 25, 1], [0, 3.3, 21, 2], [1, 3.75, -26, 3]], lab: [[0.9, "Breath"], [3.1, "With a hold"]], kv: function (r, z) { return [["Peak", P(r)], ["Plateau", at(r, 3.4, 1)], ["PEEP", 5], ["Driving", at(r, 3.4, 1) - 5]]; }, n: ["**Peak 20:** resistive + elastic pressure + PEEP.", "**Plateau 16:** at zero flow only elastic pressure and PEEP remain. Measure with an inspiratory hold.", "**Expiratory flow** returns to zero before the next breath."], f: ">> Variable | Formula\n> Compliance | Volume ÷ (plateau − PEEP)\n> Resistance | (Peak − plateau) ÷ flow\n> Driving pressure | Plateau − PEEP\n> Auto-PEEP | Total PEEP − set PEEP" },
    vcpc: { chip: "Volume or pressure control", h: "Which variable is set?", rep: 2, b: { T: 2.2, breaths: [pc(0.2)] }, m: [[0, 0.6, 24, 1], [1, 0.52, 31, 2], [2, 0.98, 185, 3]], ref: NV, nm: ["Volume control", "Pressure control"], kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Peak flow", Math.round(top(r, 2)), Math.round(top(z, 2)), 2], ["Volume", VT(r), VT(z), 8, " mL"]]; }, n: ["**Pressure is set** and stays flat.", "**Flow falls** as the lung fills. In volume control the flow is square.", "**Volume now depends** on resistance and compliance."] },
    psv: { chip: "Pressure support", h: "Patient triggered, flow cycled", rep: 2, b: { T: 2.4, eff: [[0.2, 5, 0.75]], breaths: [ps(0.36)] }, e: 1, m: [[0, 0.24, 12, 1], [1, 0.95, 16, 2]], kv: function (r, z) { return [["Above PEEP", 9], ["Ends at", 25, null, 0, "%"], ["Volume", VT(r), null, 0, " mL"]]; }, n: ["**Small deflection:** inspiratory effort triggers the breath.", "**Breath ends** when flow falls to a set percent of its peak, often 25%."] },
    prvc: { chip: "PRVC", h: "Pressure decreases as compliance improves", b: { T: 7.6, Ct: function (t) { return Math.min(16, 7 + Math.max(0, t - 0.5) * 1.5); }, breaths: [21.2, 17.4, 14.6, 13.1, 11.9].map(function (p, i) { return pc(0.2 + i * 1.5, { p: p, ti: 0.7 }); }) }, m: [[0, 0.55, 34, 1], [2, 3.9, 195, 2]], lab: [[3.8, "Improving compliance"]], kv: function (r, z) { return [["Breath 1", Math.round(top(r, 1, 0, 1))], ["Breath 5", Math.round(top(r, 1, 6.2, 7)), Math.round(top(r, 1, 0, 1)), 1], ["Volume, each", Math.round(top(r, 3, 6.2, 7.5)), null, 0, " mL"]]; }, n: ["**Pressure changes** breath by breath.", "**Volume stays** near the target. Strong inspiratory effort also lowers the pressure, so assess the patient."] },
    aprv: { chip: "APRV", h: "Prolonged high pressure, brief release", fm: 60, vm: 400, b: { T: 7.2, peep: 0, C: 13, R: 26, eff: [[1.3, 4, 0.7], [2.3, 4, 0.7], [4.7, 4, 0.7], [5.7, 4, 0.7]], breaths: [{ t: 0, mode: "pc", p: 25, ti: 3.1, rb: 2, rise: 0.04 }, { t: 3.35, mode: "pc", p: 25, ti: 3.3, rb: 2, rise: 0.04, keep: 1 }] }, m: [[1, 3.5, -34, 1], [1, 2.55, 25, 2]], kv: function (r, z) { return [["High pressure", 25], ["Time high", 3.1, null, 0, " s"], ["Release", 0.25, null, 0, " s"]]; }, n: ["**Release ends early,** at 50–75% of peak expiratory flow. Flow must not reach zero.", "**Superimposed breaths** are spontaneous and expected."] },

    res: { chip: "High resistance", h: "Raised peak, normal plateau", rep: 2, b: { T: 2.9, R: 58, breaths: NH.breaths }, lines: 1, m: [[0, 1.42, 24, 1], [1, 1.75, -24, 2]], ref: NH, kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Plateau", at(r, 1.17, 1), at(z, 1.17, 1), 1], ["Gap", P(r) - at(r, 1.17, 1), P(z) - at(z, 1.17, 1), 1]]; }, n: ["**Wide peak–plateau gradient.** Bronchospasm, secretions, kinked, bitten or small tube.", "**Prolonged expiration.** A narrowing gradient indicates improving resistance."] },
    comp: { chip: "Poorly compliant lungs, volume control", h: "Raised peak and plateau", rep: 2, b: { T: 2.5, C: 7, breaths: NH.breaths }, lines: 1, m: [[0, 0.35, 27, 1]], ref: NH, kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Plateau", at(r, 1.17, 1), at(z, 1.17, 1), 1], ["Driving", at(r, 1.17, 1) - 5, at(z, 1.17, 1) - 5, 1]]; }, n: ["**Gradient is unchanged.** pARDS, pneumothorax, atelectasis, endobronchial intubation, abdominal compartment syndrome. Reduce the volume if plateau or driving pressure is high."] },
    comppc: { chip: "Poorly compliant lungs, pressure control", h: "Constant pressure, reduced volume", rep: 2, b: { T: 2.2, C: 6, breaths: NP.breaths }, m: [[2, 0.75, 110, 1], [1, 0.75, 12, 2]], ref: NP, kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Volume", VT(r), VT(z), 8, " mL"]]; }, n: ["**Volume falls, pressure does not.** The pressure alarm is not triggered: set the low volume alarm.", "**Flow reaches zero early** because of the short time constant."] },
    secr: { chip: "Secretions or condensation", h: "Saw-tooth flow", rep: 2, b: { T: 2.6, R: 40, saw: 0.22, breaths: NH.breaths }, m: [[1, 1.75, -24, 1], [0, 0.95, 33, 2]], ref: NH, kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Plateau", at(r, 1.17, 1), at(z, 1.17, 1), 1]]; }, n: ["**Irregular flow.** Drain the circuit, then suction.", "**Raised peak, normal plateau.** Measure both again after suction."] },
    si: { chip: "Stress index", h: "Shape of the pressure–time curve", multi: [{ T: 2.1, breaths: [vc(0.2, { ti: 0.8 })], g: function (v) { return 18 * Math.pow(Math.max(0, v) / 160, 0.5); } }, { T: 2.1, breaths: [vc(0.2, { ti: 0.8 })] }, { T: 2.1, breaths: [vc(0.2, { ti: 0.8 })], g: function (v) { return v / 20 + 14 * Math.pow(Math.max(0, v) / 160, 4); } }], m: [[0, 0.5, 29, 1], [0, 5, 33, 2]], lab: [[1.05, "Below 1"], [3.15, "About 1"], [5.25, "Above 1"]], n: ["**Downward concavity, below 1:** tidal recruitment. Higher PEEP may help.", "**Upward concavity, above 1:** overdistension. Reduce volume or PEEP."], x: "Valid only with constant flow and no spontaneous effort." },

    trap: { chip: "Air trapping (auto-PEEP)", h: "Incomplete expiration", b: { T: 5.2, R: 50, breaths: [0, 1, 2, 3, 4].map(function (i) { return vc(0.15 + i, { ti: 0.45, vt: 130 }); }) }, m: [[1, 2.08, -22, 1], [0, 3.35, 37, 2]], nm: ["Normal airway", "Now"], ref: { T: 2, R: 3, breaths: [0, 1].map(function (i) { return vc(0.15 + i, { ti: 0.45, vt: 130 }); }) }, kv: function (r, z) { return [["Peak, breath 1", Math.round(top(r, 1, 0, 0.7))], ["Peak, breath 5", Math.round(top(r, 1, 4, 5)), Math.round(top(r, 1, 0, 0.7)), 1], ["Flow at the end", at(r, 2.14, 2), at(z, 1.12, 2), 1]]; }, n: ["**Flow is still below zero** when the next breath starts.", "**Pressure rises** breath by breath in volume control. Reduce the rate, shorten inspiration, treat bronchospasm, monitor BP."] },
    exhold: { chip: "Expiratory hold", h: "Measure total PEEP", b: { T: 5.6, R: 50, breaths: [vc(0.15, { ti: 0.45, vt: 130 }), vc(1.15, { ti: 0.45, vt: 130 }), vc(2.15, { ti: 0.45, vt: 130 }), vc(4.75, { ti: 0.45, vt: 130 })], holds: [[3.15, 4.75]] }, m: [[0, 4, 17, 1], [1, 4, 12, 2]], kv: function (r, z) { return [["Set PEEP", 5], ["Total PEEP", at(r, 4.5, 1), 5, 1], ["Auto-PEEP", at(r, 4.5, 1) - 5]]; }, n: ["**Pressure rises** to total PEEP. Auto-PEEP = total − set.", "**Flow is held at zero** at the end of expiration. Requires absent spontaneous effort and no leak."] },
    ti: { chip: "Inspiratory time", h: "Too short, then too long", b: { T: 5.4, breaths: [pc(0.2, { ti: 0.28 }), pc(2.2, { ti: 1.7 })] }, m: [[1, 0.65, 24, 1], [1, 3.4, 12, 2]], nm: ["Adequate", ""], ref: NP, lab: [[0.9, "Too short"], [3.6, "Too long"]], kv: function (r, z) { return [["Volume, short", Math.round(top(r, 3, 0, 2)), VT(z), 5, " mL"], ["Volume, long", Math.round(top(r, 3, 2.2, 5)), VT(z), 8, " mL"]]; }, n: ["**Too short:** premature flow termination with reduced volume.", "**Too long:** zero flow, no additional volume and shorter expiration."] },
    leak: { chip: "Leak", h: "Volume does not return to zero", b: { T: 5, leak: 5.5, breaths: two(pc(0.2), 2.5) }, m: [[2, 1.95, 90, 1], [1, 2.2, 13, 2]], ref: NP, kv: function (r, z) { return [["In", Math.round(top(r, 3, 0, 2.6)), null, 0, " mL"], ["Back", Math.round(top(r, 3, 0, 2.6)) - at(r, 2.66, 3), null, 0, " mL"], ["Lost", at(r, 2.66, 3), 0, 5, " mL"]]; }, n: ["**Volume does not return to baseline,** then resets with the next breath. Check cuff, tube size, circuit and chest drain.", "**Flow does reach zero.** In air trapping it does not."] },
    active: { chip: "Active expiration", h: "Expiratory muscle effort", vlo: -80, rep: 2, b: { T: 2.6, eff: [[1.35, -7, 0.6]], breaths: [vc(0.2)] }, e: 1, m: [[1, 1.78, -24, 1], [2, 2.1, -40, 2]], ref: NV, kv: function (r, z) { return [["Volume falls to", Math.round(-top(r, 3, 0, 2.7, -1)), 0, 5, " mL"]]; }, n: ["**Second wave** of expiratory flow.", "**Volume falls below zero.** Assess for pain, distress or air hunger before sedation."] },

    ineff: { chip: "Ineffective effort", h: "Effort without a breath", b: { T: 6, R: 45, eff: [[1.35, 6, 0.4], [2.1, 6, 0.4], [4.3, 6, 0.4], [5.05, 6, 0.4]], breaths: [pc(0.2, { ti: 0.7, p: 14 }), pc(3.15, { ti: 0.7, p: 14 })] }, e: 1, m: [[1, 1.62, 11, 1], [1, 2.38, 11, 1]], ref: { T: 2.6, R: 45, breaths: [pc(0.2, { ti: 0.7, p: 14 })] }, nm: ["No effort", "Patient"], kv: function (r, z) { return [["Efforts", 4], ["Triggered breaths", 0, 4, 1]]; }, n: ["**Flow deflection toward zero without a breath.** Treat air trapping first: lower rate, less support, PEEP below auto-PEEP. Then increase trigger sensitivity."] },
    delay: { chip: "Delayed trigger", h: "Prolonged interval from effort to breath", rep: 2, b: { T: 2.5, eff: [[0.2, 6, 1.1]], breaths: [ps(0.72)] }, e: 1, m: [[0, 0.45, 13, 1]], ref: { T: 2.5, eff: [[0.2, 6, 1.1]], breaths: [ps(0.28)] }, hot: [[0.2, 0.72]], nm: ["Prompt", "Patient"], kv: function (r, z) { return [["Delay", 0.52, 0.08, 0.1, " s"]]; }, n: ["**Prolonged negative deflection before the breath.** Insensitive trigger, or auto-PEEP."] },
    auto: { chip: "Auto-trigger", h: "Breaths without effort", b: { T: 6, eff: [], osc: function (t) { return 1.1 * Math.sin(t * 2 * Math.PI * 2.2); }, breaths: [0, 1, 2, 3, 4, 5].map(function (i) { return ps(0.15 + i * 0.97, { p: 8 }); }) }, e: 1, m: [[3, 2.5, 6, 1], [1, 0.95, -28, 2]], bad: 1, kv: function (r, z) { return [["Efforts", 0], ["Breaths a minute", 62]]; }, n: ["**No patient effort,** with rapid regular breaths.", "**Flow oscillation** from cardiac activity, condensation or leak triggers breaths. It can mask apnea in brain death testing."] },
    dbl: { chip: "Double trigger", h: "Two breaths for one effort", vm: 400, rep: 2, b: { T: 2.8, eff: [[0.1, 7, 1.35]], breaths: [vc(0.25, { ti: 0.5, vt: 150 }), vc(0.85, { ti: 0.5, vt: 150, keep: 1 })] }, e: 1, m: [[2, 1.4, 345, 1]], ref: { T: 2.2, breaths: [vc(0.25, { ti: 0.5, vt: 150 })] }, nm: ["One breath", "Patient"], kv: function (r, z) { return [["Volume", VT(r), VT(z), 8, " mL"], ["Efforts", 1], ["Breaths", 2, 1, 1]]; }, n: ["**Volume stacks** to about twice the set volume. Lengthen inspiration, or increase volume within limits."] },
    rev: { chip: "Reverse trigger", h: "Mandatory breath triggers the effort", vm: 400, b: { T: 5.6, eff: [[0.65, 8, 0.9], [3.05, 9, 1.1]], breaths: [vc(0.2), vc(2.6), vc(3.4, { keep: 1 })] }, e: 1, m: [[3, 1.4, 6, 1], [2, 4.15, 350, 2]], ref: NV, nm: ["No effort", "Patient"], kv: function (r, z) { return [["Volume, stacked", VT(r), VT(z), 8, " mL"]]; }, n: ["**Effort follows** the onset of the mandatory breath, often in deep sedation.", "**It can trigger a second, stacked breath.** Reduce sedation, or brief neuromuscular blockade."] },
    starve: { chip: "Flow starvation", h: "Concave pressure waveform", rep: 2, b: { T: 2.4, eff: [[0.22, 11, 0.95]], breaths: [vc(0.25, { ti: 0.9 })] }, e: 1, m: [[0, 0.62, 16, 1]], ref: { T: 2.3, breaths: [vc(0.25, { ti: 0.9 })] }, nm: ["No effort", "Patient"], kv: function (r, z) { return [["Pressure, mid-breath", at(r, 0.8, 1), at(z, 0.8, 1), 1], ["Volume", VT(r), VT(z), 8, " mL"]]; }, n: ["**Pressure is reduced** because inspiratory demand exceeds set flow. Increase the flow, or change to a pressure mode. Treat pain, fever and acidosis."] },
    batman: { chip: "Batman sign", h: "Two peaks with a notch between", rep: 2, b: { T: 2.4, eff: [[0.42, 12, 0.42]], breaths: [vc(0.25, { ti: 0.9 })] }, e: 1, m: [[0, 0.68, 20, 1]], ref: { T: 2.3, breaths: [vc(0.25, { ti: 0.9 })] }, nm: ["No effort", "Patient"], kv: function (r, z) { return [["Pressure in the notch", at(r, 0.69, 1), at(z, 0.69, 1), 1]]; }, n: ["**A brief mid-inspiratory effort** produces two peaks. This is flow starvation: increase flow in small increments."] },
    rise: { chip: "Rise time", h: "Slow, adequate, too fast", b: { T: 7.2, eff: [[0.2, 7, 0.9], [2.6, 7, 0.9], [5, 7, 0.9]], breaths: [ps(0.35, { rise: 0.45, rs: 14, p: 11 }), ps(2.75, { rise: 0.1, p: 11 }), ps(5.15, { rise: 0.015, os: 0.95, p: 11 })] }, e: 1, m: [[0, 0.72, 20, 1], [0, 5.6, 27, 2]], lab: [[1.2, "Slow"], [3.6, "Adequate"], [6, "Too fast"]], n: ["**Too slow:** concave pressure waveform, increased work of breathing.", "**Too fast:** early pressure spike."] },
    early: { chip: "Early cycling", h: "Effort persists after the breath", rep: 2, b: { T: 2.6, eff: [[0.2, 8, 1.25]], breaths: [ps(0.36, { ti: 0.32, cyc: 0 })] }, e: 1, m: [[1, 1.02, -15, 1]], ref: { T: 2.7, eff: [[0.2, 8, 1.25]], breaths: [ps(0.36)] }, nm: ["On time", "Too early"], kv: function (r, z) { return [["Inspiration", 0.3, r1(z.bands[0][1] - z.bands[0][0]), 0.1, " s"], ["Volume", VT(r), VT(z), 8, " mL"]]; }, n: ["**Expiratory flow is reduced** by persistent effort. It can cause double triggering. Reduce the cycle %, or lengthen inspiration."] },
    late: { chip: "Late cycling", h: "Active exhalation before cycling", rep: 2, b: { T: 2.6, eff: [[0.85, -7, 0.55]], breaths: [pc(0.2, { ti: 1.15 })] }, e: 1, m: [[0, 1.25, 24, 1]], ref: { T: 2.4, breaths: [pc(0.2, { ti: 1.15 })] }, nm: ["No effort", "Patient"], kv: function (r, z) { return [["Peak", P(r), P(z), 1]]; }, n: ["**Pressure spike at the end.** Pressure control: shorten inspiration. Pressure support: raise the cycle %, for example 25 to 40–50%, especially in obstruction."] },
    cyc: { chip: "Cycle %", h: "Determines the end of inspiration", b: { T: 6.4, R: 30, eff: [], breaths: [ps(0.2, { ti: 3, cyc: 0.1, rs: 0, p: 13 }), ps(3.6, { ti: 3, cyc: 0.5, rs: 0, p: 13 })] }, m: [[1, 1.55, 13, 1], [1, 4.25, 24, 2]], ref: { T: 3, R: 30, breaths: [ps(0.2, { ti: 3, cyc: 0.25, rs: 0, p: 13 })] }, nm: ["At 25%", ""], lab: [[1.7, "At 10%"], [5, "At 50%"]], kv: function (r, z) { return [["Inspiration at 10%", r1(r.bands[0][1] - r.bands[0][0]), null, 0, " s"], ["At 50%", r1(r.bands[1][1] - r.bands[1][0]), null, 0, " s"]]; }, n: ["**Low %:** the breath ends later. For early cycling.", "**High %:** the breath ends sooner. For late cycling and obstruction."] }
  };

  /* Loops */
  var LN = { T: 3.6, rv: 26, calm: 0.12, breaths: [vc(0.05, { ti: 0.8, vt: 172, ramp: 0.55 })] }, FN = { T: 3.6, calm: 0.035, breaths: [pc(0.05, { ti: 1, p: 11.5, rise: 0.09 })] };
  function L(o, x) { return Object.assign({}, o, x); }
  var PV = {
    pvn: { chip: "Normal", h: "Normal", o: LN, slope: 1, m: [[14, 60, 1]], kv: function (r, z) { return [["Compliance", 15], ["Volume", VT(r), null, 0, " mL"], ["Peak", P(r)]]; }, n: ["**Slope of the dotted line = compliance.** The loop runs counter-clockwise. The loop area represents resistive work."], x: "Volume control with falling flow." },
    window: { chip: "Safe window", h: "Between the two inflection points", win: 1, m: [[12, 32, 1], [27, 238, 2]], n: ["**Lower inflection point:** below it, cyclic derecruitment occurs.", "**Upper inflection point:** above it, overdistension occurs."], x: "Teaching illustration. Requires slow inflation without spontaneous effort. At the bedside, set PEEP from the PEEP–FiO₂ table and the response." },
    beak: { chip: "Overdistension", h: "Bird’s beak", o: L(LN, { breaths: [vc(0.05, { ti: 0.8, vt: 262, ramp: 0.55 })], g: function (v) { return v / 15 + 0.0021 * Math.pow(Math.max(0, v - 165), 1.95); } }), m: [[33, 268, 1]], kv: function (r, z) { return [["Volume", VT(r), VT(z), 8, " mL"], ["Peak", P(r), P(z), 1]]; }, n: ["**Pressure rises with minimal volume gain.** Reduce the volume or the pressure."] },
    flat: { chip: "Poorly compliant lungs", h: "Flattened, shifted right", o: L(LN, { C: 6 }), m: [[25, 60, 1]], kv: function (r, z) { return [["Compliance", 6, 15, 1], ["Peak", P(r), P(z), 1]]; }, n: ["**Lower slope:** more pressure for the same volume. Surfactant or recruitment restores the slope."] },
    wide: { chip: "High resistance", h: "Widened loop", o: L(LN, { R: 48, T: 6 }), m: [[25, 55, 1]], kv: function (r, z) { return [["Compliance", 15], ["Peak", P(r), P(z), 1]]; }, n: ["**The inspiratory limb shifts right,** with unchanged slope. Treat the airway cause."] },
    tail: { chip: "Triggered breath", h: "Small negative deflection", o: L(LN, { eff: [[0.05, 4.5, 0.38]], breaths: [vc(0.3, { ti: 0.8, vt: 172, keep: 1, ramp: 0.55 })] }), m: [[1.6, 38, 1]], kv: function (r, z) { return [["Lowest pressure", r1(-top(r, 1, 0, 0.32, -1)), 5, 0.5]]; }, n: ["**Pressure drops below PEEP** before the breath. A large deflection indicates an insensitive trigger or auto-PEEP."] },
    pvleak: { chip: "Leak", h: "Open loop", o: L(LN, { leak: 7 }), m: [[3.2, 48, 1]], kv: function (r, z) { return [["Lost", at(r, 3.1, 3), 0, 5, " mL"]]; }, n: ["**Expiration ends above zero volume.** Correct the leak before interpreting compliance."] }
  };
  var FV = {
    fvn: { chip: "Normal", h: "Normal, pressure control", o: FN, m: [[45, 24, 1], [150, -25, 2]], kv: function (r, z) { return [["Peak flow in", Math.round(top(r, 2))], ["Peak flow out", Math.round(top(r, 2, 0, 9, -1))]]; }, n: ["**Inspiration on top:** quick peak, then a steady fall. In volume control the top is flat.", "**Expiration below:** early peak, then a straight line to zero."], x: "Some ventilators display it inverted." },
    fvleak: { chip: "Leak", h: "Open loop", o: L(FN, { leak: 5 }), m: [[62, 9, 1]], kv: function (r, z) { return [["Lost", at(r, 3.1, 3), 0, 5, " mL"]]; }, n: ["**Expiration stops before zero volume.** Check cuff, connections and chest drain. Do not only reduce the volume."] },
    saw: { chip: "Secretions", h: "Saw-tooth", o: L(FN, { saw: 0.2, R: 22 }), m: [[100, -21, 1]], n: ["**Irregular inspiratory and expiratory limbs.** Drain condensation, then suction."] },
    scoop: { chip: "Bronchospasm", h: "Concave expiratory limb", o: L(FN, { T: 7, breaths: [pc(0.05, { ti: 1.3, p: 11.5, rise: 0.09 })], R: 26, rx: function (v) { return 1.6 + 5 * Math.pow(1 - Math.min(1, Math.max(0, v) / 165), 1.3); } }), m: [[85, -14, 1]], kv: function (r, z) { return [["Peak flow in", Math.round(top(r, 2)), Math.round(top(z, 2)), 2], ["Peak flow out", Math.round(top(r, 2, 0, 9, -1)), Math.round(top(z, 2, 0, 9, -1)), 2]]; }, n: ["**Reduced peak flow with a concave expiratory limb.** Check the flow waveform for air trapping."] },
    capped: { chip: "Fixed obstruction", h: "Flattened inspiratory and expiratory limbs", o: L(FN, { cap: 0.2, T: 4, breaths: [pc(0.05, { ti: 1.3, p: 11.5, rise: 0.09 })] }), m: [[110, -20, 1]], kv: function (r, z) { return [["Peak flow in", Math.round(top(r, 2)), Math.round(top(z, 2)), 2], ["Peak flow out", Math.round(top(r, 2, 0, 9, -1)), Math.round(top(z, 2, 0, 9, -1)), 2]]; }, n: ["**Flow limitation in both phases.** Kinked or small tube, subglottic or tracheal stenosis. Exclude tube obstruction before a pulmonary cause."] },
    bd: { chip: "After bronchodilator", h: "Before and after", o: L(FN, { T: 7, breaths: [pc(0.05, { ti: 1.3, p: 11.5, rise: 0.09 })], R: 26, rx: function (v) { return 1.6 + 5 * Math.pow(1 - Math.min(1, Math.max(0, v) / 165), 1.3); } }), o2: L(FN, { T: 5, breaths: [pc(0.05, { ti: 1.2, p: 11.5, rise: 0.09 })], R: 20, rx: function (v) { return 1.15 + 1.1 * Math.pow(1 - Math.min(1, Math.max(0, v) / 165), 1.3); } }), m: [[150, -22, 1]], good: 1, nm: ["before", "after"], kv: function (r, z) { return [["Peak flow out", Math.round(top(r, 2, 0, 9, -1)), Math.round(top(z, 2, 0, 9, -1)), 1]]; }, n: ["**Peak expiratory flow rises and the limb straightens.** Save a reference loop before treatment."] }
  };

  /* ---------- Drawing ---------- */
  function top(r, i, a, b, sg) { var m = -1e9; sg = sg || 1; r.d.forEach(function (q) { if (q[0] >= (a || 0) && q[0] <= (b == null ? 1e9 : b)) m = Math.max(m, sg * q[i]); }); return m; }
  function at(r, t, i) { return Math.round(r.d[Math.min(r.d.length - 1, Math.round(t / DT))][i]) || 0; }
  function P(r) { return Math.round(top(r, 1)); }
  function VT(r) { return Math.round(top(r, 3)); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function K() { return CIRCWAVE.kit; }
  function legend(title, nm, good) { return '<p class="cwc"><span>' + title + '</span><em class="b">' + nm[0] + '</em><em class="n' + (good ? " g" : "") + '">' + nm[1] + "</em></p>"; }
  function words(s) { return s.chip + ": " + s.h + ". " + s.n.join(" "); }
  /* nearest free place for a number: away from every line, inside the panel */
  function place(x, y, lines, b) {
    var best = null; function hits(cx, cy) { return lines.some(function (l) { for (var i = 0; i < l.length - 1; i++) { var p = l[i], q = l[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], L = dx * dx + dy * dy, u = L ? Math.max(0, Math.min(1, ((cx - p[0]) * dx + (cy - p[1]) * dy) / L)) : 0; if (Math.hypot(p[0] + u * dx - cx, p[1] + u * dy - cy) < 10.5) return true; } return false; }); }
    for (var d = 0; d < 46 && !best; d += 2) for (var a = 0; a < 24; a++) { var cx = x + d * Math.cos(a * Math.PI / 12), cy = y + d * Math.sin(a * Math.PI / 12); if (cx < b[0] + 10 || cx > b[2] - 10 || cy < b[1] + 4 || cy > b[3] - 4) continue; if (!hits(cx, cy)) { best = [cx, cy]; break; } }
    best = best || [Math.max(b[0] + 10, Math.min(b[2] - 10, x)), y]; return [+best[0].toFixed(1), +best[1].toFixed(1)];
  }
  /* drop points that lie on a straight line, so that corners and ripples stay and the file does not grow */
  function slim(l, e) {
    var keep = new Uint8Array(l.length), st = [[0, l.length - 1]]; keep[0] = keep[l.length - 1] = 1;
    while (st.length) { var w = st.pop(), p = l[w[0]], q = l[w[1]], dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1e-9, md = 0, mi = 0; for (var i = w[0] + 1; i < w[1]; i++) { var d = L < 1e-6 ? Math.hypot(l[i][0] - p[0], l[i][1] - p[1]) : Math.abs(dy * (l[i][0] - p[0]) - dx * (l[i][1] - p[1])) / L; if (d > md) { md = d; mi = i; } } if (md > e) { keep[mi] = 1; st.push([w[0], mi], [mi, w[1]]); } }
    return l.filter(function (x, i) { return keep[i]; });
  }
  function pathOf(l) { return slim(l, 0.09).map(function (q, j) { return (j ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(""); }
  function strip(s) {
    var parts = [], T = 0, end = null; function add(o, old, nm) { var r = run(o, end); parts.push({ r: r, old: old, nm: nm, at: T }); T += r.T; end = r.end; }
    if (s.multi) s.multi.forEach(function (q) { add(q); }); else { if (s.ref) add(s.ref, 1, (s.nm || ["Normal"])[0]); add(s.rep ? again(s.b, s.rep) : s.b, 0, s.ref ? (s.nm || [0, "Now"])[1] : ""); }
    return { parts: parts, T: T, now: parts[s.ref && !s.multi ? 1 : 0].r, was: s.ref ? parts[0].r : null, off: s.ref && !s.multi ? parts[1].at : 0 };
  }
  function scalars(k) {
    var Z = K(), Q = Z.C1, tx = Z.tx, pth = Z.pth, s = S[k], x0 = 36, x1 = 334, w = strip(s), parts = w.parts, T = w.T, off = w.off, o = "", tops = "", fm = s.fm || 0, vm = s.vm || 250, vlo = s.vlo || 0, out = k === "active" || k === "late";
    if (!fm) { parts.forEach(function (p) { p.r.d.forEach(function (q) { fm = Math.max(fm, Math.abs(q[2])); }); }); fm = fm <= 41 ? 40 : fm <= 61 ? 60 : 80; }
    var labs = (s.lab || []).map(function (l) { return [off + l[0], l[1]]; }); if (s.ref) parts.forEach(function (p) { if (p.nm) labs.push([p.at + p.r.T / 2, p.nm, p.old]); });
    var sc = (x1 - x0) / T, rows = [["Pressure, cmH₂O", 1, 0, 40, Q.v, 80, 20], ["Flow, L/min", 2, -fm, fm, Q.g, 78, fm / 2], ["Volume, mL", 3, vlo, vm, Q.p, 62, vm / 2]]; if (s.e) rows.push(["Patient effort", 4, out ? -9 : -1, out ? 3 : 14, Q.a, 30, 0]);
    var y = 22, H = 22, sec; rows.forEach(function (q) { H += q[5] + 23; }); H += labs.length ? -7 : 4;
    var X = function (t) { return x0 + t * sc; };
    rows.forEach(function (q, qi) {
      var a = y, b = y + q[5], f = function (v) { return b - 2 - (Math.max(q[2], Math.min(q[3], v)) - q[2]) / (q[3] - q[2]) * (b - a - 4); }, z = f(qi ? 0 : 0), all = [[[x0, z], [x1, z]]], grid = "";
      for (sec = 1; sec < T; sec++) grid += "M" + X(sec).toFixed(1) + " " + a + "V" + b; if (q[6]) for (var gv = q[2] < 0 && qi === 1 ? -q[6] : q[6]; gv <= q[3]; gv += q[6]) if (gv) grid += "M" + x0 + " " + f(gv).toFixed(1) + "H" + x1;
      o += pth(grid, Q.l, 0.6);
      parts.forEach(function (p) { p.r.bands.forEach(function (w) { o += '<rect x="' + X(p.at + w[0]).toFixed(1) + '" y="' + a + '" width="' + ((Math.min(w[1], p.r.T) - w[0]) * sc).toFixed(1) + '" height="' + (b - a) + '" style="fill:' + Q.m + '" opacity=".07"/>'; }); });
      (s.hot || []).forEach(function (w) { for (var i = 0; i < (s.rep || 1); i++) o += '<rect x="' + X(off + i * s.b.T + w[0]).toFixed(1) + '" y="' + a + '" width="' + ((w[1] - w[0]) * sc).toFixed(1) + '" height="' + (b - a) + '" style="fill:' + Q.h + '" opacity=".22"/>'; });
      o += tx(x0, a - 5, q[0], Q.k, "start", 11, 1);
      if (qi < 3) { o += tx(x0 - 5, a + 8, q[3], Q.m, "end", 10); if (q[2] < 0) o += tx(x0 - 5, b, Z.neg(q[2]), Q.m, "end", 10); if (z - a > 22 && (q[2] === 0 || b - z > 22)) o += tx(x0 - 5, z + (q[2] < 0 ? 3.5 : 0), "0", Q.m, "end", 10); }
      parts.forEach(function (p) {
        var l = [], c = p.old ? Q.m : q[4], base = qi ? z : f(p.r.d[0] && 5 || 0); p.r.d.forEach(function (e, j) { if (j % 2 === 0) l.push([X(p.at + e[0]), f(e[q[1]])]); }); all.push(l); var d = pathOf(l);
        o += '<path d="' + d + "L" + X(p.at + p.r.T).toFixed(1) + " " + z.toFixed(1) + "L" + X(p.at).toFixed(1) + " " + z.toFixed(1) + 'Z" style="fill:' + c + '" opacity="' + (qi === 3 ? ".2" : ".11") + '"/>' + pth(d, c, 1.7);
      });
      o += pth("M" + x0 + " " + z.toFixed(1) + "H" + x1, Q.m, 0.9);
      if (qi === 0 && s.lines) s.kv(w.now, w.was).slice(0, 2).forEach(function (l, li) { var yy = f(l[1]); all.push([[X(off), yy], [x1, yy]]); o += pth("M" + X(off).toFixed(1) + " " + yy.toFixed(1) + "H" + x1, Q.k, 0.9, 'stroke-dasharray="2 3"') + (li && l[1] < 24 ? tx(x1 - 2, yy + 12, l[0] + " " + l[1], Q.k, "end", 10.5, 1) : tx(X(off) - 4, yy + (li ? 9 : 0), l[0] + " " + l[1], Q.k, "end", 10.5, 1)); });
      s.m.forEach(function (m) { if (m[0] !== qi) return; var c = place(X(off + m[1]), f(m[2]), all, [x0, a, x1, b]); tops += Z.badge(c[0], c[1], m[3]); });
      parts.forEach(function (p, i) { if (i) o += pth("M" + X(p.at).toFixed(1) + " " + a + "V" + b, Q.k, 1, 'stroke-dasharray="3 3"'); });
      y = b + 23;
    });
    labs.forEach(function (l) { o += tx(X(l[0]), H - 3, l[1], l[2] ? Q.m : Q.k, "middle", 11, 1); });
    var tail = labs.length ? "" : tx(x1, y - 10, r1(T) + " s", Q.m, "end", 10); H = labs.length ? H : y - 6;
    return '<div class="cwa">' + Z.svg(H, o + tail + tops, words(s)) + (s.kv ? Z.kv(s.kv(w.now, w.was)) : "") + "</div>";
  }
  function arrow(d, i, fx, fy, c) { var a = d[i], b = d[i + 6], x = fx(b), y = fy(b), g = Math.atan2(y - fy(a), x - fx(a)); return '<path d="M5 0L-5 -4.500V4.500Z" style="fill:' + c + '" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (g * 180 / Math.PI).toFixed(1) + ')"/>'; }
  function loop(k, pv) {
    var Z = K(), Q = Z.C1, tx = Z.tx, pth = Z.pth, s = (pv ? PV : FV)[k], H = 236, x0 = 42, x1 = 330, y0 = 24, y1 = 198, own = pv ? Q.v : Q.g, xm = pv ? (s.win ? 45 : 40) : 220, lo = pv ? 0 : -30, hi = pv ? (s.win ? 300 : 250) : 30, o = "", all = [], tiles = "", tags = "", bx = [x0, y0, x1, y1];
    var X = function (v) { return x0 + v / xm * (x1 - x0); }, Yf = function (v) { return y1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (y1 - y0); }, fx = function (q) { return X(pv ? q[1] : q[3]); }, fy = function (q) { return Yf(pv ? q[3] : q[2]); };
    if (s.win) [[0, 12, Q.h, "Atelectasis"], [12, 27, Q.g, "Safe"], [27, 45, Q.h, "Overdistension"]].forEach(function (z) { o += '<rect x="' + X(z[0]).toFixed(1) + '" y="' + y0 + '" width="' + (X(z[1]) - X(z[0])).toFixed(1) + '" height="' + (y1 - y0) + '" style="fill:' + z[2] + '" opacity=".15"/>'; tags += tx((X(z[0]) + X(z[1])) / 2, y0 + 14, z[3], z[2] === Q.h ? Q.h : Q.k, "middle", 11, 1).replace('style="', 'stroke-width="4" style="paint-order:stroke;stroke:' + Q.b + ';'); });
    else o += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" rx="3" style="fill:' + own + '" opacity=".06"/>';
    (pv ? [0, 10, 20, 30, 40] : [0, 50, 100, 150, 200]).forEach(function (v) { if (v) o += pth("M" + X(v).toFixed(1) + " " + y0 + "V" + y1, Q.l, 0.8); o += tx(X(v), y1 + 14, v, Q.m, "middle", 10); });
    (pv ? (s.win ? [0, 100, 200, 300] : [0, 50, 100, 150, 200, 250]) : [-30, -20, -10, 0, 10, 20, 30]).forEach(function (v) { o += pth("M" + x0 + " " + Yf(v).toFixed(1) + "H" + x1, v ? Q.l : Q.m, v ? 0.8 : 1) + tx(x0 - 6, Yf(v) + 3.5, Z.neg(v), Q.m, "end", 10); });
    o += tx(x0, 15, pv ? "Volume, mL" : "Flow, L/min", Q.k, "start", 11, 1) + tx(x1, H - 6, pv ? "Pressure, cmH₂O" : "Volume, mL", Q.k, "end", 11, 1);
    var pts = function (d, st) { var l = []; d.forEach(function (q, j) { if (j % 2 === 0) l.push([fx(q), fy(q)]); }); return l; }, cap = "";
    if (s.win) { var a = [], b = [], p, z = function (p, m, w) { return 270 / (1 + Math.exp(-(p - m) / w)); }, z0 = z(3, 19.5, 3.6), e0 = z(3, 13.5, 3.2), tp = z(38, 19.5, 3.6), et = z(38, 13.5, 3.2); for (p = 3; p <= 38; p += 0.5) { a.push([0, p, 0, z(p, 19.5, 3.6) - z0]); b.unshift([0, p, 0, (z(p, 13.5, 3.2) - e0) * (tp - z0) / (et - e0)]); } all.push(pts(a, 1), pts(b, 1)); o += pth(pathOf(all[0]), own, 2) + pth(pathOf(all[1]), own, 2) + arrow(a, 31, fx, fy, own) + arrow(b, 44, fx, fy, own); }
    else {
      var N = pv ? LN : FN, cmp = s.o !== N, r = run(s.o2 || s.o), ref = run(s.o2 ? s.o : N), d = r.d, bi = r.bands[0], c = s.good ? Q.g : cmp ? Q.h : own, l = pts(d, 3); all.push(l);
      if (s.slope) o += pth("M" + X(5) + " " + Yf(0) + "L" + X(5 + 160 / 15) + " " + Yf(160), Q.k, 1.4, 'stroke-dasharray="2 3"');
      o += '<path d="' + pathOf(l) + '" style="fill:' + c + '" opacity=".1"/>'; if (cmp) { var w = pts(ref.d, 3); all.push(w); o += pth(pathOf(w), Q.m, 1.4, 'stroke-dasharray="4 3"'); }
      o += pth(pathOf(l), c, 2) + arrow(d, Math.round((bi[0] + (bi[1] - bi[0]) * (pv ? 0.6 : 0.3)) / DT), fx, fy, c) + arrow(d, Math.round((bi[1] + ((s.o2 || s.o).R > 25 ? 0.5 : 0.22)) / DT), fx, fy, c);
      if (cmp) cap = legend("Same scale", s.nm || ["normal", "now"], s.good); if (s.kv) tiles = Z.kv(s.kv(r, ref));
    }
    s.m.forEach(function (m) { var q = place(X(m[0]), Yf(m[1]), all, bx); o += Z.badge(q[0], q[1], m[2]); }); o += tags;
    return '<div class="cwa">' + cap + Z.svg(H, o, words(s)) + tiles + "</div>";
  }
  function bold(t) { return t.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>"); }
  function table(f) { return '<dl class="vgf">' + f.split("\n").slice(1).map(function (l) { var c = l.slice(2).split(" | "); return "<div><dt>" + c[0] + "</dt><dd>" + c[1] + "</dd></div>"; }).join("") + "</dl>"; }
  function def(k) { return S[k] || PV[k] || FV[k]; }
  function card(k, i) { var s = def(k); return '<div class="vgc" data-k="' + k + '"' + (i ? " hidden" : "") + '><p class="vgh">' + s.h + "</p>" + (S[k] ? scalars(k) : loop(k, !!PV[k])) + "<ol>" + s.n.map(function (n) { return "<li><span>" + bold(n) + "</span></li>"; }).join("") + "</ol>" + (s.x ? '<p class="muted small">' + s.x + "</p>" : "") + (s.f ? table(s.f) : "") + "</div>"; }
  function set(keys) { return '<div class="vg"><div class="vgp" role="group" aria-label="Pick a pattern">' + keys.map(function (k, i) { return '<button type="button" data-vg="' + k + '" aria-pressed="' + !i + '">' + def(k).chip + "</button>"; }).join("") + "</div>" + keys.map(card).join("") + "</div>"; }
  var SETS = [
    { id: "vent-modes", title: "Normal breath and modes", k: ["anatomy", "vcpc", "psv", "prvc", "aprv"], ids: ["vent-trouble", "vent-cmv"] },
    { id: "vent-mech", title: "Resistance or compliance", k: ["res", "comp", "comppc", "secr", "si"], ids: ["vent-trouble", "vent-cmv"] },
    { id: "vent-exp", title: "Expiration and leak", k: ["trap", "exhold", "ti", "leak", "active"], ids: ["vent-trouble"] },
    { id: "vent-sync", title: "Patient–ventilator asynchrony", k: ["ineff", "delay", "auto", "dbl", "rev", "starve", "batman", "rise", "early", "late", "cyc"], ids: ["vent-trouble"] },
    { id: "vent-pv", title: "Pressure–volume loops", k: Object.keys(PV), ids: ["vent-trouble", "vent-cmv"] },
    { id: "vent-fv", title: "Flow–volume loops", k: Object.keys(FV), ids: ["vent-trouble", "vent-cmv"] }
  ];
  if (typeof document !== "undefined") document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-vg]"); if (!b) return; var w = b.closest(".vg");
    w.querySelectorAll("[data-vg]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    w.querySelectorAll(".vgc").forEach(function (c) { c.hidden = c.dataset.k !== b.dataset.vg; });
  });
  return { run: run, strip: strip, def: def, slim: slim, S: S, PV: PV, FV: FV, SETS: SETS, set: set, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = set(s.k)); }, note: "Simulated, not recorded from a patient: a 20 kg child on a lung model with tissue recoil, circuit, valve and heartbeat. Shaded bands mark inspiration. Gray: reference breath; color: patient; red: patient effort. In the loops, dashed is normal." }; }) };
})();
