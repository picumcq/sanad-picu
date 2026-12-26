"use strict";
/* Ventilator curves and loops, computed from the equation of motion:
   Paw = volume / compliance + resistance x flow + PEEP - effort of the child.
   Every card uses one lung (about 20 kg) and one scale per axis, so shapes can be compared.
   Look shared with the ECMO, CKRT and HFOV cards: dashed is the normal breath, orange is this child, red is the effort of the child. */
var VENTWAVE = (function () {
  var DT = 0.002, R0 = 16, C0 = 15, PEEP = 5;
  /* o: R, C (mL/cmH2O), peep, T, g(v) elastic pressure, rx(v) expiratory resistance factor, rv valve resistance,
        cap flow limit L/s, leak, osc(t), saw, holds [[from,to]], breaths [{t,mode,ti,vt,hold,p,rise,cyc,rs,os,rb,keep,stop}], eff [[start,size,length]] */
  function run(o) {
    var R = (o.R || R0) / 1000, C = o.C || C0, pe = o.peep == null ? PEEP : o.peep, rv = (o.rv == null ? 5 : o.rv) / 1000, g = o.g || function (v) { return v / C; };
    var v = 0, m = 0, f = 0, out = [], bands = [], k = 0, b = null, t0 = 0, pk = 0, stage = 0, epk = 0, B = o.breaths, n = Math.round(o.T / DT), i, c = o.cap ? o.cap * 1000 : 1e9;
    for (i = 0; i <= n; i++) {
      var t = i * DT, mus = 0, P, F, C1 = o.Ct ? o.Ct(t) : 0;
      (o.eff || []).forEach(function (e) { var x = (t - e[0]) / e[2]; if (x > 0 && x < 1) mus += e[1] * (x < 0.65 ? Math.sin(x / 0.65 * Math.PI / 2) : Math.cos((x - 0.65) / 0.35 * Math.PI / 2)); });
      if (k < B.length && t >= B[k].t - 1e-9) { b = B[k++]; t0 = t; pk = 0; stage = 1; if (!b.keep) m = 0; bands.push([t, t + b.ti]); }
      var a = pe + (C1 ? v / C1 : g(v)) - mus + (o.osc ? o.osc(t) : 0), x = t - t0, wob = o.saw ? 1 + o.saw * Math.sin(t * 2 * Math.PI * 14) : 1, hold = (o.holds || []).some(function (h) { return t >= h[0] && t < h[1]; });
      if (stage === 1 && x >= b.ti - 1e-9) stage = 2;
      if (stage === 1) {
        if (b.mode === "vc") { var on = b.ti - (b.hold || 0); F = x < on ? b.vt / on * Math.min(1, x / 0.03) * wob : 0; if (x >= on) F = Math.max(0, f - f * DT / 0.008); P = a + R * F; }
        else {
          var up = b.p * (1 - Math.exp(-x / (b.rise || 0.05))) * (1 + (b.os || 0) * Math.exp(-x / 0.07)) + (b.lo || 0), rs = (b.rs || 0) / 1000; P = (b.abs ? 0 : pe) + up; F = (P - a) / (R + rs) * wob;
          if (F < 0) rs = (b.rb == null ? 30 : b.rb) / 1000, F = (P - a) / (R + rs);
          if (F > c) { F = c; rs = 0; } P -= rs * F; pk = Math.max(pk, F);
          if (b.cyc && x > 0.12 && F < b.cyc * pk) { stage = 2; bands[bands.length - 1][1] = t; }
        }
      }
      if (stage !== 1) {
        if (hold) { F = 0; P = a; }
        else {
          var r = R * (o.rx ? o.rx(v) : 1), rr = rv; F = (pe - a) / (r + rr) * wob; if (F > 0) { rr = 0.04; F = (pe - a) / (R + rr); }
          if (F < -c) F = -c; P = pe - rr * F;
          if (stage === 2) { var s = Math.min(1, (t - bands[bands.length - 1][1]) / 0.03); if (s < 1) { F *= s; P = P + (f > 0 || s < 1 ? (out[out.length - 1][1] - P) * (1 - s) : 0); } }
        }
      }
      if (hold) F = 0; f = F;
      /* Volume control delivers the set volume and the leak takes its share; pressure control adds flow to feed the leak. */
      var lk = o.leak && stage === 1 ? Math.max(0, P - pe) * o.leak : 0, vcm = stage === 1 && b.mode === "vc"; if (vcm) lk = Math.min(lk, F); v += (vcm ? F - lk : F) * DT; F += vcm ? 0 : lk; m += F * DT;
      out.push([t, P, F * 0.06, m, mus]);
    }
    return { d: out, bands: bands, T: o.T };
  }
  function vc(t, x) { return Object.assign({ t: t, mode: "vc", ti: 0.7, vt: 160 }, x); }
  function pc(t, x) { return Object.assign({ t: t, mode: "pc", ti: 0.8, p: 11 }, x); }
  function ps(t, x) { return Object.assign({ t: t, mode: "ps", ti: 1.5, p: 9, cyc: 0.25, rs: 3 }, x); }
  var NV = { T: 2.6, breaths: [vc(0.2)] }, NH = { T: 2.8, breaths: [vc(0.2, { ti: 1, hold: 0.35 })] }, NP = { T: 2.6, breaths: [pc(0.2)] };
  function two(b, gap) { return [b, Object.assign({}, b, { t: b.t + gap })]; }

  /* Scalars: id, chip, title, before, after, marks [strip, seconds, value, number], notes, options */
  var S = {
    anatomy: { chip: "Volume control", h: "One normal breath with a hold", b: { T: 3, breaths: [vc(0.3, { ti: 1.1, hold: 0.4 })] }, m: [[0, 0.98, 25, 1], [0, 1.2, 21, 2], [1, 1.62, -26, 3]], kv: function (r, z) { return [["Peak", P(r)], ["Plateau", at(r, 1.38, 1)], ["PEEP", 5], ["Driving", at(r, 1.38, 1) - 5]]; }, n: ["**Peak 19:** resistance + stretch.", "**Plateau 16:** flow is zero, so only stretch is left. Measure it with the hold.", "**Expiratory flow** returns to zero before the next breath."], f: ">> Work out | Formula\n> Compliance | Volume ÷ (plateau − PEEP)\n> Resistance | (Peak − plateau) ÷ flow\n> Driving pressure | Plateau − PEEP\n> Auto-PEEP | Total PEEP − set PEEP" },
    vcpc: { chip: "Volume or pressure control", h: "Which one is set?", b: { T: 2.6, breaths: [pc(0.2)] }, m: [[0, 0.6, 24, 1], [1, 0.52, 31, 2], [2, 0.98, 185, 3]], ref: NV, nm: ["volume", "pressure"], kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Peak flow", Math.round(top(r, 2)), Math.round(top(z, 2)), 2], ["Volume", VT(r), VT(z), 8, " mL"]]; }, n: ["**Pressure is set** and stays flat.", "**Flow falls** as the lung fills. In volume control it is square.", "**Volume now depends** on resistance and compliance."] },
    psv: { chip: "Pressure support", h: "Child starts it, flow ends it", b: { T: 2.4, eff: [[0.2, 5, 0.75]], breaths: [ps(0.36)] }, e: 1, m: [[0, 0.24, 12, 1], [1, 0.95, 16, 2]], kv: function (r, z) { return [["Above PEEP", 9], ["Ends at", 25, null, 0, "%"], ["Volume", VT(r), null, 0, " mL"]]; }, n: ["**Small dip:** the child’s effort triggers the breath.", "**Breath ends** when flow falls to a set percent of its peak, often 25%."] },
    prvc: { chip: "PRVC", h: "Pressure steps down as the lung improves", b: { T: 7.6, Ct: function (t) { return Math.min(16, 9 + Math.max(0, t - 0.5) * 1.6); }, breaths: [19, 17.5, 15, 13, 12, 11].map(function (p, i) { return pc(0.2 + i * 1.25, { p: p, ti: 0.7 }); }) }, m: [[0, 0.55, 30, 1], [2, 2.95, 205, 2]], lab: [[3.8, "Lung getting softer"]], kv: function (r, z) { return [["Pressure, breath 1", Math.round(top(r, 1, 0, 1))], ["Breath 6", Math.round(top(r, 1, 6.4, 7.2)), Math.round(top(r, 1, 0, 1)), 1]]; }, n: ["**Pressure changes** breath by breath.", "**Volume stays** near the target. A strong effort also lowers the pressure, so look at the child too."] },
    aprv: { chip: "APRV", h: "Long high pressure, very short release", fm: 60, vm: 400, b: { T: 7.2, peep: 0, C: 13, R: 26, eff: [[1.3, 4, 0.7], [2.3, 4, 0.7], [4.7, 4, 0.7], [5.7, 4, 0.7]], breaths: [{ t: 0, mode: "pc", p: 25, ti: 3.1, rb: 2, rise: 0.04 }, { t: 3.35, mode: "pc", p: 25, ti: 3.3, rb: 2, rise: 0.04, keep: 1 }] }, m: [[1, 3.5, -34, 1], [1, 2.55, 25, 2]], kv: function (r, z) { return [["High pressure", 25], ["Time high", 3.1, null, 0, " s"], ["Release", 0.25, null, 0, " s"]]; }, n: ["**Release ends early,** at 50–75% of peak expiratory flow. Flow must not reach zero.", "**Breaths on top** are the child’s own. They are expected."] },

    res: { chip: "High resistance", h: "Peak up, plateau the same", b: { T: 3.4, R: 58, breaths: NH.breaths }, lines: [[30, "Peak"], [16, "Plateau"]], m: [[0, 1.42, 24, 1], [1, 1.75, -24, 2]], ref: NH, kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Plateau", at(r, 1.17, 1), at(z, 1.17, 1), 1], ["Gap", P(r) - at(r, 1.17, 1), P(z) - at(z, 1.17, 1), 1]]; }, n: ["**Wide gap.** Spasm, secretions, kinked, bitten or small tube.", "**Slow expiration.** A gap that narrows means the airway is improving."] },
    comp: { chip: "Stiff lung, volume control", h: "Peak and plateau both up", b: { T: 2.8, C: 7, breaths: NH.breaths }, lines: [[31, "Peak"], [28, "Plateau"]], m: [[0, 0.35, 27, 1]], ref: NH, kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Plateau", at(r, 1.17, 1), at(z, 1.17, 1), 1], ["Driving", at(r, 1.17, 1) - 5, at(z, 1.17, 1) - 5, 1]]; }, n: ["**Gap is unchanged.** pARDS, pneumothorax, collapse, one-lung tube, tight abdomen. Lower the volume if plateau or driving pressure is high."] },
    comppc: { chip: "Stiff lung, pressure control", h: "Same pressure, smaller volume", b: { T: 2.6, C: 6, breaths: NP.breaths }, m: [[2, 0.75, 110, 1], [1, 0.75, 12, 2]], ref: NP, kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Volume", VT(r), VT(z), 8, " mL"]]; }, n: ["**Volume falls, pressure does not.** The pressure alarm stays silent: set the low volume alarm.", "**Flow reaches zero early** because the stiff lung fills fast."] },
    secr: { chip: "Secretions or water", h: "Saw-tooth flow", b: { T: 2.8, R: 40, saw: 0.22, breaths: NH.breaths }, m: [[1, 1.75, -24, 1], [0, 0.95, 33, 2]], ref: NH, kv: function (r, z) { return [["Peak", P(r), P(z), 1], ["Plateau", at(r, 1.17, 1), at(z, 1.17, 1), 1]]; }, n: ["**Ragged flow.** Drain the circuit, then suction.", "**Peak up, plateau the same.** Measure both again after suction."] },
    si: { chip: "Stress index", h: "Shape of the pressure rise", multi: [{ T: 2.1, breaths: [vc(0.2, { ti: 0.8 })], g: function (v) { return 18 * Math.pow(Math.max(0, v) / 160, 0.5); } }, { T: 2.1, breaths: [vc(0.2, { ti: 0.8 })] }, { T: 2.1, breaths: [vc(0.2, { ti: 0.8 })], g: function (v) { return v / 20 + 14 * Math.pow(Math.max(0, v) / 160, 4); } }], m: [[0, 0.5, 29, 1], [0, 5, 33, 2]], nm: ["about 1", "this breath"], lab: [[1.05, "Below 1"], [3.15, "About 1"], [5.25, "Above 1"]], n: ["**Curves down, below 1:** lung is opening during the breath. More PEEP may help.", "**Curves up, above 1:** overstretch. Lower volume or PEEP."], x: "Only for a relaxed child on constant flow." },

    trap: { chip: "Trapped air (auto-PEEP)", h: "Expiration does not finish", b: { T: 5.2, R: 50, breaths: [0, 1, 2, 3, 4].map(function (i) { return vc(0.15 + i, { ti: 0.45, vt: 130 }); }) }, m: [[1, 2.08, -22, 1], [0, 3.35, 37, 2]], nm: ["open airway", "now"], ref: { T: 5.2, R: 3, breaths: [0, 1, 2, 3, 4].map(function (i) { return vc(0.15 + i, { ti: 0.45, vt: 130 }); }) }, kv: function (r, z) { return [["Peak, breath 1", Math.round(top(r, 1, 0, 0.7))], ["Peak, breath 5", Math.round(top(r, 1, 4, 5)), Math.round(top(r, 1, 0, 0.7)), 1], ["Flow at the end", at(r, 2.14, 2), at(z, 2.14, 2), 1]]; }, n: ["**Flow is still below zero** when the next breath starts.", "**Pressure climbs** breath by breath in volume control. Lower the rate, shorten inspiration, treat the spasm, watch BP."] },
    exhold: { chip: "Expiratory hold", h: "Measure total PEEP", b: { T: 5.6, R: 50, breaths: [vc(0.15, { ti: 0.45, vt: 130 }), vc(1.15, { ti: 0.45, vt: 130 }), vc(2.15, { ti: 0.45, vt: 130 }), vc(4.75, { ti: 0.45, vt: 130 })], holds: [[3.15, 4.75]] }, m: [[0, 4, 17, 1], [1, 4, 12, 2]], kv: function (r, z) { return [["Set PEEP", 5], ["Total PEEP", at(r, 4.5, 1), 5, 1], ["Auto-PEEP", at(r, 4.5, 1) - 5]]; }, n: ["**Pressure rises** to total PEEP. Auto-PEEP = total − set.", "**Flow is held at zero** at the end of expiration. The child must be relaxed, with no leak."] },
    ti: { chip: "Inspiratory time", h: "Too short, then too long", b: { T: 5.4, breaths: [pc(0.2, { ti: 0.28 }), pc(2.2, { ti: 1.7 })] }, m: [[1, 0.65, 24, 1], [1, 3.4, 12, 2]], ref: { T: 5.4, breaths: [pc(0.2), pc(2.2)] }, lab: [[0.9, "Too short"], [3.6, "Too long"]], kv: function (r, z) { return [["Volume, short", Math.round(top(r, 3, 0, 2)), VT(z), 5, " mL"], ["Volume, long", Math.round(top(r, 3, 2.2, 5)), VT(z), 8, " mL"]]; }, n: ["**Too short:** flow is cut off and volume is lost.", "**Too long:** flow sits at zero, no volume is gained and expiration is shorter."] },
    leak: { chip: "Leak", h: "Volume does not return to zero", b: { T: 5, leak: 5.5, breaths: two(pc(0.2), 2.5) }, m: [[2, 1.95, 90, 1], [1, 2.2, 13, 2]], ref: { T: 5, breaths: two(pc(0.2), 2.5) }, kv: function (r, z) { return [["In", Math.round(top(r, 3, 0, 2.6)), null, 0, " mL"], ["Back", Math.round(top(r, 3, 0, 2.6)) - at(r, 2.66, 3), null, 0, " mL"], ["Lost", at(r, 2.66, 3), 0, 5, " mL"]]; }, n: ["**Volume stays up,** then drops when the next breath resets it. Check cuff, tube size, circuit and chest drain.", "**Flow does reach zero.** In trapping it does not."] },
    active: { chip: "Active expiration", h: "The child pushes out", vlo: -80, b: { T: 2.7, eff: [[1.35, -7, 0.6]], breaths: [vc(0.2)] }, e: 1, m: [[1, 1.78, -24, 1], [2, 2.1, -40, 2]], ref: { T: 2.7, breaths: [vc(0.2)] }, kv: function (r, z) { return [["Volume falls to", Math.round(-top(r, 3, 0, 2.7, -1)), 0, 5, " mL"]]; }, n: ["**Second wave** of expiratory flow.", "**Volume dips below zero.** Look for pain, distress or air hunger before you sedate."] },

    ineff: { chip: "Ineffective effort", h: "Effort without a breath", b: { T: 6, R: 45, eff: [[1.35, 6, 0.4], [2.1, 6, 0.4], [4.3, 6, 0.4], [5.05, 6, 0.4]], breaths: [pc(0.2, { ti: 0.7, p: 14 }), pc(3.15, { ti: 0.7, p: 14 })] }, e: 1, m: [[1, 1.62, 11, 1], [1, 2.38, 11, 1]], ref: { T: 6, R: 45, breaths: [pc(0.2, { ti: 0.7, p: 14 }), pc(3.15, { ti: 0.7, p: 14 })] }, nm: ["no effort", "this child"], kv: function (r, z) { return [["Efforts", 4], ["Breaths they start", 0, 4, 1]]; }, n: ["**Flow bumps toward zero, no breath follows.** Treat trapping first: lower rate, less support, PEEP below auto-PEEP. Then make the trigger more sensitive."] },
    delay: { chip: "Delayed trigger", h: "Effort starts long before the breath", b: { T: 2.5, eff: [[0.2, 6, 1.1]], breaths: [ps(0.72)] }, e: 1, m: [[0, 0.45, 13, 1]], ref: { T: 2.5, eff: [[0.2, 6, 1.1]], breaths: [ps(0.28)] }, hot: [[0.2, 0.72]], nm: ["prompt", "this child"], kv: function (r, z) { return [["Wait", 0.52, 0.08, 0.1, " s"]]; }, n: ["**Long dip before the breath.** Trigger too stiff, or auto-PEEP to overcome."] },
    auto: { chip: "Auto-trigger", h: "Breaths without effort", b: { T: 6, eff: [], osc: function (t) { return 1.1 * Math.sin(t * 2 * Math.PI * 2.2); }, breaths: [0, 1, 2, 3, 4, 5].map(function (i) { return ps(0.15 + i * 0.97, { p: 8 }); }) }, e: 1, m: [[3, 2.5, 6, 1], [1, 0.95, -28, 2]], bad: 1, kv: function (r, z) { return [["Efforts", 0], ["Breaths a minute", 62]]; }, n: ["**No effort at all,** but fast regular breaths.", "**Ripple on the flow** from heart beat, water or leak sets it off. It can hide apnea in brain death testing."] },
    dbl: { chip: "Double trigger", h: "Two breaths for one effort", vm: 400, b: { T: 2.7, eff: [[0.1, 7, 1.35]], breaths: [vc(0.25, { ti: 0.5, vt: 150 }), vc(0.85, { ti: 0.5, vt: 150, keep: 1 })] }, e: 1, m: [[2, 1.4, 345, 1]], ref: { T: 2.7, breaths: [vc(0.25, { ti: 0.5, vt: 150 })] }, nm: ["one breath", "this child"], kv: function (r, z) { return [["Volume", VT(r), VT(z), 8, " mL"], ["Efforts", 1], ["Breaths", 2, 1, 1]]; }, n: ["**Volume stacks** to about twice the set volume. Lengthen inspiration, or give more volume within limits."] },
    rev: { chip: "Reverse trigger", h: "The machine breath starts the effort", vm: 400, b: { T: 7.2, eff: [[0.65, 8, 0.9], [3.05, 9, 1.1], [5.85, 8, 0.9]], breaths: [vc(0.2), vc(2.6), vc(3.4, { keep: 1 }), vc(5.4)] }, e: 1, m: [[3, 1.4, 6, 1], [2, 4.15, 350, 2]], ref: { T: 7.2, breaths: [vc(0.2), vc(2.6), vc(5.4)] }, nm: ["no effort", "this child"], kv: function (r, z) { return [["Volume, stacked", VT(r), VT(z), 8, " mL"]]; }, n: ["**Effort comes after** the machine breath begins, often in deep sedation.", "**It can pull a second breath** on top. Lighten sedation, or relax briefly."] },
    starve: { chip: "Flow starvation", h: "Scooped pressure", b: { T: 2.6, eff: [[0.22, 11, 0.95]], breaths: [vc(0.25, { ti: 0.9 })] }, e: 1, m: [[0, 0.62, 16, 1]], ref: { T: 2.6, breaths: [vc(0.25, { ti: 0.9 })] }, nm: ["no effort", "this child"], kv: function (r, z) { return [["Pressure, mid-breath", at(r, 0.8, 1), at(z, 0.8, 1), 1], ["Volume", VT(r), VT(z), 8, " mL"]]; }, n: ["**Pressure is pulled down** because the child wants more flow than is set. Raise the flow, or change to a pressure mode. Treat pain, fever and acidosis."] },
    batman: { chip: "Batman sign", h: "Two peaks with a notch between", b: { T: 2.6, eff: [[0.42, 12, 0.42]], breaths: [vc(0.25, { ti: 0.9 })] }, e: 1, m: [[0, 0.68, 20, 1]], ref: { T: 2.6, breaths: [vc(0.25, { ti: 0.9 })] }, nm: ["no effort", "this child"], kv: function (r, z) { return [["Pressure in the notch", at(r, 0.69, 1), at(z, 0.69, 1), 1]]; }, n: ["**A short pull in mid-breath** leaves two peaks. It is flow starvation: give more flow in small steps."] },
    rise: { chip: "Rise time", h: "Slow, right, too fast", b: { T: 7.2, eff: [[0.2, 7, 0.9], [2.6, 7, 0.9], [5, 7, 0.9]], breaths: [ps(0.35, { rise: 0.45, rs: 14, p: 11 }), ps(2.75, { rise: 0.1, p: 11 }), ps(5.15, { rise: 0.015, os: 0.95, p: 11 })] }, e: 1, m: [[0, 0.72, 20, 1], [0, 5.6, 27, 2]], ref: { T: 7.2, eff: [[0.2, 7, 0.9], [2.6, 7, 0.9], [5, 7, 0.9]], breaths: [0.35, 2.75, 5.15].map(function (t) { return ps(t, { rise: 0.1, p: 11 }); }) }, nm: ["right", "this setting"], lab: [[1.2, "Slow"], [3.6, "Right"], [6, "Too fast"]], n: ["**Too slow:** scooped pressure, the child works.", "**Too fast:** early pressure spike."] },
    early: { chip: "Early cycling", h: "Breath ends, effort goes on", b: { T: 2.7, eff: [[0.2, 8, 1.25]], breaths: [ps(0.36, { ti: 0.32, cyc: 0 })] }, e: 1, m: [[1, 1.02, -15, 1]], ref: { T: 2.7, eff: [[0.2, 8, 1.25]], breaths: [ps(0.36)] }, nm: ["on time", "too early"], kv: function (r, z) { return [["Inspiration", 0.3, r1(z.bands[0][1] - z.bands[0][0]), 0.1, " s"], ["Volume", VT(r), VT(z), 8, " mL"]]; }, n: ["**Expiratory flow is held back** by the effort. It can become a double trigger. Lower the cycle %, or lengthen inspiration."] },
    late: { chip: "Late cycling", h: "Child breathes out before the machine", b: { T: 2.7, eff: [[0.85, -7, 0.55]], breaths: [pc(0.2, { ti: 1.15 })] }, e: 1, m: [[0, 1.25, 31, 1]], ref: { T: 2.7, breaths: [pc(0.2, { ti: 1.15 })] }, nm: ["no push", "this child"], kv: function (r, z) { return [["Peak", P(r), P(z), 1]]; }, n: ["**Pressure spike at the end.** Pressure control: shorten inspiration. Pressure support: raise the cycle %, for example 25 to 40–50%, above all in obstruction."] },
    cyc: { chip: "Cycle %", h: "It moves the end of the breath", b: { T: 6.4, R: 30, eff: [], breaths: [ps(0.2, { ti: 3, cyc: 0.1, rs: 0, p: 13 }), ps(3.6, { ti: 3, cyc: 0.5, rs: 0, p: 13 })] }, m: [[1, 1.55, 13, 1], [1, 4.25, 24, 2]], ref: { T: 6.4, R: 30, breaths: [ps(0.2, { ti: 3, cyc: 0.25, rs: 0, p: 13 }), ps(3.6, { ti: 3, cyc: 0.25, rs: 0, p: 13 })] }, nm: ["at 25%", "this setting"], lab: [[1.7, "At 10%"], [5, "At 50%"]], kv: function (r, z) { return [["Inspiration at 10%", r1(r.bands[0][1] - r.bands[0][0]), null, 0, " s"], ["At 50%", r1(r.bands[1][1] - r.bands[1][0]), null, 0, " s"]]; }, n: ["**Low %:** the breath ends later. For early cycling.", "**High %:** the breath ends sooner. For late cycling and obstruction."] }
  };

  /* Loops */
  var LN = { T: 3.2, rv: 14, breaths: [vc(0.05, { ti: 0.8, vt: 160 })] }, FN = { T: 3.2, breaths: [pc(0.05, { ti: 1, p: 11 })] };
  function L(o, x) { return Object.assign({}, o, x); }
  var PV = {
    pvn: { chip: "Normal", h: "Normal", o: LN, slope: 1, m: [[14, 60, 1]], kv: function (r, z) { return [["Compliance", 15], ["Volume", VT(r), null, 0, " mL"], ["Peak", P(r)]]; }, n: ["**Slope of the dotted line = compliance.** The loop runs counter-clockwise. The area inside is the work against resistance."] },
    window: { chip: "Safe window", h: "Between the two bends", win: 1, m: [[12, 32, 1], [27, 238, 2]], n: ["**Lower bend:** below it the lung closes with each breath.", "**Upper bend:** above it the lung overstretches."], x: "Drawn to teach. It needs a slow inflation in a relaxed child. At the bedside, set PEEP from the PEEP–FiO₂ table and the response." },
    beak: { chip: "Overdistension", h: "Bird’s beak", o: L(LN, { breaths: [vc(0.05, { ti: 0.8, vt: 250 })], g: function (v) { return v / 15 + 0.0021 * Math.pow(Math.max(0, v - 165), 1.95); } }), m: [[33, 268, 1]], kv: function (r, z) { return [["Volume", VT(r), VT(z), 8, " mL"], ["Peak", P(r), P(z), 1]]; }, n: ["**Pressure rises, volume hardly does.** Lower the volume or the pressure."] },
    flat: { chip: "Stiff lung", h: "Lies flat, to the right", o: L(LN, { C: 6 }), m: [[25, 60, 1]], kv: function (r, z) { return [["Compliance", 6, 15, 1], ["Peak", P(r), P(z), 1]]; }, n: ["**Lower slope:** more pressure for the same volume. Surfactant or recruitment lifts it again."] },
    wide: { chip: "High resistance", h: "Wide loop", o: L(LN, { R: 48, rv: 14, T: 6 }), m: [[25, 55, 1]], kv: function (r, z) { return [["Compliance", 15], ["Peak", P(r), P(z), 1]]; }, n: ["**Inspiration moves right,** the slope between its ends stays the same. Treat the airway."] },
    tail: { chip: "Triggered breath", h: "Small tail on the left", o: L(LN, { eff: [[0.05, 4.5, 0.38]], breaths: [vc(0.3, { ti: 0.8, vt: 160, keep: 1 })] }), m: [[1.6, 38, 1]], kv: function (r, z) { return [["Lowest pressure", r1(-top(r, 1, 0, 0.32, -1)), 5, 0.5]]; }, n: ["**Pressure drops below PEEP** before the breath. A big tail means a hard trigger or auto-PEEP."] },
    pvleak: { chip: "Leak", h: "Loop does not close", o: L(LN, { leak: 7 }), m: [[3.2, 48, 1]], kv: function (r, z) { return [["Lost", at(r, 3.1, 3), 0, 5, " mL"]]; }, n: ["**Expiration ends above zero volume.** Fix the leak before you read compliance."] }
  };
  var FV = {
    fvn: { chip: "Normal", h: "Normal, pressure control", o: FN, m: [[45, 31, 1], [150, -38, 2]], kv: function (r, z) { return [["Peak flow in", Math.round(top(r, 2))], ["Peak flow out", Math.round(top(r, 2, 0, 9, -1))]]; }, n: ["**Inspiration on top:** quick peak, then a steady fall. In volume control the top is flat.", "**Expiration below:** early peak, then a straight line to zero."], x: "Some machines draw it upside down." },
    fvleak: { chip: "Leak", h: "Open loop", o: L(FN, { leak: 5 }), m: [[62, 9, 1]], kv: function (r, z) { return [["Lost", at(r, 3.1, 3), 0, 5, " mL"]]; }, n: ["**Expiration stops before zero volume.** Check cuff, connections and chest drain. Do not just lower the volume."] },
    saw: { chip: "Secretions", h: "Saw-tooth", o: L(FN, { saw: 0.2, R: 22 }), m: [[100, -30, 1]], n: ["**Ragged line both ways.** Drain the water, then suction."] },
    scoop: { chip: "Bronchospasm", h: "Scooped expiration", o: L(FN, { T: 7, breaths: [pc(0.05, { ti: 1.3, p: 11 })], R: 26, rx: function (v) { return 1.6 + 5 * Math.pow(1 - Math.min(1, Math.max(0, v) / 165), 1.3); } }), m: [[85, -14, 1]], kv: function (r, z) { return [["Peak flow in", Math.round(top(r, 2)), Math.round(top(z, 2)), 2], ["Peak flow out", Math.round(top(r, 2, 0, 9, -1)), Math.round(top(z, 2, 0, 9, -1)), 2]]; }, n: ["**Low peak, then a curve that sags toward zero.** Check the flow curve for trapped air."] },
    capped: { chip: "Fixed narrowing", h: "Flat top and flat bottom", o: L(FN, { cap: 0.2, T: 4, breaths: [pc(0.05, { ti: 1.3, p: 11 })] }), m: [[110, -20, 1]], kv: function (r, z) { return [["Peak flow in", Math.round(top(r, 2)), Math.round(top(z, 2)), 2], ["Peak flow out", Math.round(top(r, 2, 0, 9, -1)), Math.round(top(z, 2, 0, 9, -1)), 2]]; }, n: ["**Flow cannot pass a ceiling.** Kinked or small tube, subglottic or tracheal stenosis. Check the tube before you blame the lung."] },
    bd: { chip: "After bronchodilator", h: "Before and after", o: L(FN, { T: 7, breaths: [pc(0.05, { ti: 1.3, p: 11 })], R: 26, rx: function (v) { return 1.6 + 5 * Math.pow(1 - Math.min(1, Math.max(0, v) / 165), 1.3); } }), o2: L(FN, { T: 5, breaths: [pc(0.05, { ti: 1.2, p: 11 })], R: 20, rx: function (v) { return 1.15 + 1.1 * Math.pow(1 - Math.min(1, Math.max(0, v) / 165), 1.3); } }), m: [[150, -31, 1]], good: 1, nm: ["before", "after"], kv: function (r, z) { return [["Peak flow out", Math.round(top(r, 2, 0, 9, -1)), Math.round(top(z, 2, 0, 9, -1)), 1]]; }, n: ["**Peak expiratory flow rises and the line straightens.** Save the loop before you treat."] }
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
  function pathOf(l) { return l.map(function (q, j) { return (j ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join(""); }
  function scalars(k) {
    var Z = K(), Q = Z.C1, tx = Z.tx, pth = Z.pth, s = S[k], x0 = 40, x1 = 332, parts = [], T = 0, o = "", tops = "", fm = s.fm || 0, vm = s.vm || 250, vlo = s.vlo || 0, cmp = !!(s.ref || s.multi), out = k === "active" || k === "late";
    (s.multi || [s.b]).forEach(function (q) { var r = run(q); parts.push({ r: r, z: s.multi ? run(s.multi[1]) : s.ref ? run(s.ref) : null, at: T }); T += r.T; });
    if (!fm) { parts.forEach(function (p) { [p.r, p.z].forEach(function (r) { if (r) r.d.forEach(function (q) { fm = Math.max(fm, Math.abs(q[2])); }); }); }); fm = fm <= 40 ? 40 : fm <= 60 ? 60 : 80; }
    var sc = (x1 - x0) / T, rows = [["Pressure, cmH₂O", 1, 0, 40, Q.v, 74], ["Flow, L/min", 2, -fm, fm, Q.g, 70], ["Volume, mL", 3, vlo, vm, Q.p, 60]]; if (s.e) rows.push(["Effort of the child", 4, out ? -9 : -1, out ? 3 : 14, Q.a, 30]);
    var y = 24, H = 24; rows.forEach(function (q) { H += q[5] + 23; }); H += s.lab ? 14 : 4;
    rows.forEach(function (q, qi) {
      var a = y, b = y + q[5], f = function (v) { return b - 2 - (Math.max(q[2], Math.min(q[3], v)) - q[2]) / (q[3] - q[2]) * (b - a - 4); }, all = [[[x0, f(0)], [x1, f(0)]]];
      o += '<rect x="' + x0 + '" y="' + a + '" width="' + (x1 - x0) + '" height="' + (b - a) + '" rx="3" style="fill:' + q[4] + '" opacity=".07"/>';
      parts.forEach(function (p) { p.r.bands.forEach(function (w) { o += '<rect x="' + (x0 + (p.at + w[0]) * sc).toFixed(1) + '" y="' + a + '" width="' + ((Math.min(w[1], p.r.T) - w[0]) * sc).toFixed(1) + '" height="' + (b - a) + '" style="fill:' + q[4] + '" opacity=".1"/>'; }); });
      (s.hot || []).forEach(function (w) { o += '<rect x="' + (x0 + w[0] * sc).toFixed(1) + '" y="' + a + '" width="' + ((w[1] - w[0]) * sc).toFixed(1) + '" height="' + (b - a) + '" style="fill:' + Q.h + '" opacity=".2"/>'; });
      o += tx(x0, a - 6, q[0], Q.k, "start", 11, 1) + pth("M" + x0 + " " + f(0).toFixed(1) + "H" + x1, Q.m, 1);
      if (qi < 3) { o += tx(x0 - 6, a + 9, q[3], Q.m, "end", 10); if (q[2] < 0) o += tx(x0 - 6, b, Z.neg(q[2]), Q.m, "end", 10); if (f(0) - a > 22 && (q[2] === 0 || b - f(0) > 22)) o += tx(x0 - 6, f(0) + (q[2] < 0 ? 3.5 : 0), "0", Q.m, "end", 10); }
      parts.forEach(function (p, pi) {
        var pts = function (r) { var l = []; r.d.forEach(function (e, j) { if (j % 4 === 0) l.push([x0 + (p.at + e[0]) * sc, f(e[q[1]])]); }); return l; }, now = pts(p.r), same = s.multi && pi === 1;
        if (qi === 3) { o += '<path d="' + pathOf(now) + "L" + (x0 + (p.at + p.r.T) * sc).toFixed(1) + " " + f(0).toFixed(1) + "L" + (x0 + p.at * sc).toFixed(1) + " " + f(0).toFixed(1) + 'Z" style="fill:' + Q.a + '" opacity=".22"/>' + pth(pathOf(now), Q.a, 2.2); all.push(now); return; }
        o += pth(pathOf(now), (cmp && !same) || s.bad ? Q.h : q[4], 2.5); all.push(now); if (p.z && !same) { var was = pts(p.z); o += pth(pathOf(was), Q.m, 1.7, 'stroke-dasharray="5 4"'); all.push(was); }
      });
      if (qi === 0 && s.lines) s.lines.forEach(function (l, li) { var yy = f(l[0]); all.push([[x0, yy], [x1, yy]]); o += pth("M" + x0 + " " + yy.toFixed(1) + "H" + x1, Q.m, 1, 'stroke-dasharray="2 3"') + tx(x1 - 4, yy + (li || l[0] < 10 ? 11 : -4), l[1] + " " + l[0], Q.k, "end", 10.5, 1); });
      s.m.forEach(function (m) { if (m[0] !== qi) return; var c = place(x0 + m[1] * sc, f(m[2]), all, [x0, a, x1, b]); tops += Z.badge(c[0], c[1], m[3]); });
      parts.forEach(function (p, i) { if (i) o += pth("M" + (x0 + p.at * sc).toFixed(1) + " " + a + "V" + b, Q.m, 1, 'stroke-dasharray="3 3"'); });
      y = b + 23;
    });
    (s.lab || []).forEach(function (l) { o += tx(x0 + l[0] * sc, H - 4, l[1], Q.k, "middle", 11, 1); });
    var tail = s.lab ? "" : tx(x1, y - 11, r1(T) + " s", Q.m, "end", 10); H = s.lab ? H : y - 6;
    return '<div class="cwa">' + (cmp ? legend("Same scale", s.nm || ["normal", "now"]) : "") + Z.svg(H, o + tail + tops, words(s)) + (s.kv ? Z.kv(s.kv(parts[0].r, parts[0].z)) : "") + "</div>";
  }
  function arrow(d, i, fx, fy, c) { var a = d[i], b = d[i + 6], x = fx(b), y = fy(b), g = Math.atan2(y - fy(a), x - fx(a)); return '<path d="M5 0L-5 -4.500V4.500Z" style="fill:' + c + '" transform="translate(' + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + (g * 180 / Math.PI).toFixed(1) + ')"/>'; }
  function loop(k, pv) {
    var Z = K(), Q = Z.C1, tx = Z.tx, pth = Z.pth, s = (pv ? PV : FV)[k], H = 236, x0 = 42, x1 = 330, y0 = 24, y1 = 198, own = pv ? Q.v : Q.g, xm = pv ? 45 : 250, lo = pv ? 0 : -40, hi = pv ? 300 : 40, o = "", all = [], tiles = "", tags = "", bx = [x0, y0, x1, y1];
    var X = function (v) { return x0 + v / xm * (x1 - x0); }, Yf = function (v) { return y1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (y1 - y0); }, fx = function (q) { return X(pv ? q[1] : q[3]); }, fy = function (q) { return Yf(pv ? q[3] : q[2]); };
    if (s.win) [[0, 12, Q.h, "Collapse"], [12, 27, Q.g, "Safe"], [27, 45, Q.h, "Overstretch"]].forEach(function (z) { o += '<rect x="' + X(z[0]).toFixed(1) + '" y="' + y0 + '" width="' + (X(z[1]) - X(z[0])).toFixed(1) + '" height="' + (y1 - y0) + '" style="fill:' + z[2] + '" opacity=".15"/>'; tags += tx((X(z[0]) + X(z[1])) / 2, y0 + 14, z[3], z[2] === Q.h ? Q.h : Q.k, "middle", 11, 1).replace('style="', 'stroke-width="4" style="paint-order:stroke;stroke:' + Q.b + ';'); });
    else o += '<rect x="' + x0 + '" y="' + y0 + '" width="' + (x1 - x0) + '" height="' + (y1 - y0) + '" rx="3" style="fill:' + own + '" opacity=".06"/>';
    (pv ? [0, 10, 20, 30, 40] : [0, 50, 100, 150, 200]).forEach(function (v) { if (v) o += pth("M" + X(v).toFixed(1) + " " + y0 + "V" + y1, Q.l, 0.8); o += tx(X(v), y1 + 14, v, Q.m, "middle", 10); });
    (pv ? [0, 100, 200, 300] : [-40, -20, 0, 20, 40]).forEach(function (v) { o += pth("M" + x0 + " " + Yf(v).toFixed(1) + "H" + x1, v ? Q.l : Q.m, v ? 0.8 : 1) + tx(x0 - 6, Yf(v) + 3.5, Z.neg(v), Q.m, "end", 10); });
    o += tx(x0, 15, pv ? "Volume, mL" : "Flow, L/min", Q.k, "start", 11, 1) + tx(x1, H - 6, pv ? "Pressure, cmH₂O" : "Volume, mL", Q.k, "end", 11, 1);
    var pts = function (d, st) { var l = []; d.forEach(function (q, j) { if (j % st === 0) l.push([fx(q), fy(q)]); }); return l; }, cap = "";
    if (s.win) { var a = [], b = [], p, z = function (p, m, w) { return 270 / (1 + Math.exp(-(p - m) / w)); }, z0 = z(3, 19.5, 3.6), e0 = z(3, 13.5, 3.2), tp = z(38, 19.5, 3.6), et = z(38, 13.5, 3.2); for (p = 3; p <= 38; p += 0.5) { a.push([0, p, 0, z(p, 19.5, 3.6) - z0]); b.unshift([0, p, 0, (z(p, 13.5, 3.2) - e0) * (tp - z0) / (et - e0)]); } all.push(pts(a, 1), pts(b, 1)); o += pth(pathOf(all[0]), own, 2.6) + pth(pathOf(all[1]), own, 2.6) + arrow(a, 31, fx, fy, own) + arrow(b, 44, fx, fy, own); }
    else {
      var N = pv ? LN : FN, cmp = s.o !== N, r = run(s.o2 || s.o), ref = run(s.o2 ? s.o : N), d = r.d, bi = r.bands[0], c = s.good ? Q.g : cmp ? Q.h : own, l = pts(d, 3); all.push(l);
      if (s.slope) o += pth("M" + X(5) + " " + Yf(0) + "L" + X(5 + 160 / 15) + " " + Yf(160), Q.k, 1.4, 'stroke-dasharray="2 3"');
      o += '<path d="' + pathOf(l) + '" style="fill:' + c + '" opacity=".1"/>'; if (cmp) { var w = pts(ref.d, 3); all.push(w); o += pth(pathOf(w), Q.m, 1.7, 'stroke-dasharray="5 4"'); }
      o += pth(pathOf(l), c, 2.7) + arrow(d, Math.round((bi[0] + (bi[1] - bi[0]) * (pv ? 0.6 : 0.3)) / DT), fx, fy, c) + arrow(d, Math.round((bi[1] + ((s.o2 || s.o).R > 25 ? 0.5 : 0.22)) / DT), fx, fy, c);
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
    { id: "vent-mech", title: "Airway or lung?", k: ["res", "comp", "comppc", "secr", "si"], ids: ["vent-trouble", "vent-cmv"] },
    { id: "vent-exp", title: "Expiration and leak", k: ["trap", "exhold", "ti", "leak", "active"], ids: ["vent-trouble"] },
    { id: "vent-sync", title: "Child and machine out of step", k: ["ineff", "delay", "auto", "dbl", "rev", "starve", "batman", "rise", "early", "late", "cyc"], ids: ["vent-trouble"] },
    { id: "vent-pv", title: "Pressure–volume loops", k: Object.keys(PV), ids: ["vent-trouble", "vent-cmv"] },
    { id: "vent-fv", title: "Flow–volume loops", k: Object.keys(FV), ids: ["vent-trouble", "vent-cmv"] }
  ];
  if (typeof document !== "undefined") document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-vg]"); if (!b) return; var w = b.closest(".vg");
    w.querySelectorAll("[data-vg]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
    w.querySelectorAll(".vgc").forEach(function (c) { c.hidden = c.dataset.k !== b.dataset.vg; });
  });
  return { run: run, S: S, PV: PV, FV: FV, SETS: SETS, set: set, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = set(s.k)); }, note: "Calculated from a one-compartment lung model of a 20 kg child. All cards share the same scale unless the axis says otherwise. Darker bands mark inspiration. Orange is this child, dashed is the breath to compare with, red is the effort of the child." }; }) };
})();
