"use strict";
/* Ventilator curves and loops, computed from the equation of motion:
   Paw = volume / compliance + resistance x flow + PEEP - effort of the child.
   Every card uses one lung (about 20 kg) and one scale per axis, so shapes can be compared. */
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
    anatomy: { chip: "Volume control", h: "One normal breath with a hold", a: null, b: { T: 3, breaths: [vc(0.3, { ti: 1.1, hold: 0.4 })] }, m: [[0, 0.98, 25, 1], [0, 1.2, 21, 2], [1, 1.62, -26, 3]], n: ["**Peak 20:** resistance + stretch.", "**Plateau 16:** flow is zero, so only stretch is left. Measure it with the hold.", "**Expiratory flow** returns to zero before the next breath."], f: ">> Work out | Formula\n> Compliance | Volume ÷ (plateau − PEEP)\n> Resistance | (Peak − plateau) ÷ flow\n> Driving pressure | Plateau − PEEP\n> Auto-PEEP | Total PEEP − set PEEP" },
    vcpc: { chip: "Volume or pressure control", h: "Which one is set?", la: "Volume control", lb: "Pressure control", a: NV, b: { T: 4.8, breaths: two(pc(0.2), 2.4) }, m: [[0, 0.6, 24, 1], [1, 0.52, 31, 2], [2, 0.98, 185, 3]], n: ["**Pressure is set** and stays flat.", "**Flow falls** as the lung fills. In volume control it is square.", "**Volume now depends** on resistance and compliance."] },
    psv: { chip: "Pressure support", h: "Child starts it, flow ends it", la: "Volume control", lb: "Pressure support", a: NV, b: { T: 4.6, eff: [[0.2, 5, 0.75], [2.5, 5, 0.75]], breaths: [ps(0.36), ps(2.66)] }, e: 1, m: [[0, 0.24, 12, 1], [1, 1.12, 22, 2]], n: ["**Small dip:** the child’s effort triggers the breath.", "**Breath ends** when flow falls to a set percent of its peak, often 25%."] },
    prvc: { chip: "PRVC", h: "Pressure steps down as the lung improves", la: "Before", lb: "Lung getting softer", a: { T: 2, C: 9, breaths: [pc(0.2, { p: 19 })] }, b: { T: 7.6, Ct: function (t) { return Math.min(16, 9 + Math.max(0, t - 0.5) * 1.6); }, breaths: [19, 17.5, 15, 13, 12, 11].map(function (p, i) { return pc(0.2 + i * 1.25, { p: p, ti: 0.7 }); }) }, m: [[0, 0.55, 30, 1], [2, 2.95, 205, 2]], n: ["**Pressure changes** breath by breath.", "**Volume stays** near the target. A strong effort also lowers the pressure, so look at the child too."] },
    aprv: { chip: "APRV", h: "Long high pressure, very short release", la: "Volume control", lb: "APRV", fm: 60, vm: 400, a: NV, b: { T: 7.2, peep: 0, C: 13, R: 26, eff: [[1.3, 4, 0.7], [2.3, 4, 0.7], [4.7, 4, 0.7], [5.7, 4, 0.7]], breaths: [{ t: 0, mode: "pc", p: 25, ti: 3.1, rb: 2, rise: 0.04 }, { t: 3.35, mode: "pc", p: 25, ti: 3.3, rb: 2, rise: 0.04, keep: 1 }] }, m: [[1, 3.5, -34, 1], [1, 2.55, 25, 2]], n: ["**Release ends early,** at 50–75% of peak expiratory flow. Flow must not reach zero.", "**Breaths on top** are the child’s own. They are expected."] },

    res: { chip: "High resistance", h: "Peak up, plateau the same", a: NH, b: { T: 7.4, R: 58, breaths: two(vc(0.2, { ti: 1, hold: 0.35 }), 3.8) }, lines: [[31, "Peak"], [16, "Plateau"]], m: [[0, 1.35, 24, 1], [1, 1.75, -24, 2]], n: ["**Wide gap.** Spasm, secretions, kinked, bitten or small tube.", "**Slow expiration.** A gap that narrows means the airway is improving."] },
    comp: { chip: "Stiff lung, volume control", h: "Peak and plateau both up", a: NH, b: { T: 5.6, C: 7, breaths: two(vc(0.2, { ti: 1, hold: 0.35 }), 2.8) }, lines: [[32, "Peak"], [28, "Plateau"]], m: [[0, 0.35, 27, 1]], n: ["**Gap is unchanged.** pARDS, pneumothorax, collapse, one-lung tube, tight abdomen. Lower the volume if plateau or driving pressure is high."] },
    comppc: { chip: "Stiff lung, pressure control", h: "Same pressure, smaller volume", a: NP, b: { T: 5, C: 6, breaths: two(pc(0.2), 2.5) }, m: [[2, 0.75, 110, 1], [1, 0.75, 12, 2]], n: ["**Volume falls, pressure does not.** The pressure alarm stays silent: set the low volume alarm.", "**Flow reaches zero early** because the stiff lung fills fast."] },
    secr: { chip: "Secretions or water", h: "Saw-tooth flow", a: NH, b: { T: 5.6, R: 40, saw: 0.22, breaths: two(vc(0.2, { ti: 1, hold: 0.35 }), 2.8) }, m: [[1, 1.75, -24, 1], [0, 0.95, 33, 2]], n: ["**Ragged flow.** Drain the circuit, then suction.", "**Peak up, plateau the same.** Measure both again after suction."] },
    si: { chip: "Stress index", h: "Shape of the pressure rise", la: "Normal", lb: "Below 1  ·  About 1  ·  Above 1", a: NV, multi: [{ T: 2.1, breaths: [vc(0.2, { ti: 0.8 })], g: function (v) { return 18 * Math.pow(Math.max(0, v) / 160, 0.5); } }, { T: 2.1, breaths: [vc(0.2, { ti: 0.8 })] }, { T: 2.1, breaths: [vc(0.2, { ti: 0.8 })], g: function (v) { return v / 20 + 14 * Math.pow(Math.max(0, v) / 160, 4); } }], m: [[0, 0.5, 29, 1], [0, 5, 33, 2]], n: ["**Curves down, below 1:** lung is opening during the breath. More PEEP may help.", "**Curves up, above 1:** overstretch. Lower volume or PEEP."], x: "Only for a relaxed child on constant flow." },

    trap: { chip: "Trapped air (auto-PEEP)", h: "Expiration does not finish", a: NV, b: { T: 5.2, R: 50, breaths: [0, 1, 2, 3, 4].map(function (i) { return vc(0.15 + i, { ti: 0.45, vt: 130 }); }) }, m: [[1, 2.08, -22, 1], [0, 3.35, 37, 2]], n: ["**Flow is still below zero** when the next breath starts.", "**Pressure climbs** breath by breath in volume control. Lower the rate, shorten inspiration, treat the spasm, watch BP."] },
    exhold: { chip: "Expiratory hold", h: "Measure total PEEP", a: NV, b: { T: 5.6, R: 50, breaths: [vc(0.15, { ti: 0.45, vt: 130 }), vc(1.15, { ti: 0.45, vt: 130 }), vc(2.15, { ti: 0.45, vt: 130 }), vc(4.75, { ti: 0.45, vt: 130 })], holds: [[3.15, 4.75]] }, lines: [[5, "Set PEEP"]], m: [[0, 4, 17, 1], [1, 4, 12, 2]], n: ["**Pressure rises** to total PEEP. Auto-PEEP = total − set.", "**Flow is held at zero** at the end of expiration. The child must be relaxed, with no leak."] },
    ti: { chip: "Inspiratory time", h: "Too short, then too long", la: "Normal", lb: "Short Ti, then long Ti", a: NP, b: { T: 5.4, breaths: [pc(0.2, { ti: 0.28 }), pc(2.2, { ti: 1.7 })] }, m: [[1, 0.65, 24, 1], [1, 3.4, 12, 2]], n: ["**Too short:** flow is cut off and volume is lost.", "**Too long:** flow sits at zero, no volume is gained and expiration is shorter."] },
    leak: { chip: "Leak", h: "Volume does not return to zero", a: NP, b: { T: 5, leak: 5.5, breaths: two(pc(0.2), 2.5) }, m: [[2, 1.95, 90, 1], [1, 2.2, 13, 2]], n: ["**Volume stays up,** then drops when the next breath resets it. Check cuff, tube size, circuit and chest drain.", "**Flow does reach zero.** In trapping it does not."] },
    active: { chip: "Active expiration", h: "The child pushes out", a: NV, vlo: -80, b: { T: 5.4, eff: [[1.35, -7, 0.6], [4.05, -7, 0.6]], breaths: two(vc(0.2), 2.7) }, e: 1, m: [[1, 1.78, -24, 1], [2, 2.1, -40, 2]], n: ["**Second wave** of expiratory flow.", "**Volume dips below zero.** Look for pain, distress or air hunger before you sedate."] },

    ineff: { chip: "Ineffective effort", h: "Effort without a breath", a: NV, b: { T: 6, R: 45, eff: [[1.35, 6, 0.4], [2.1, 6, 0.4], [4.3, 6, 0.4], [5.05, 6, 0.4]], breaths: [pc(0.2, { ti: 0.7, p: 14 }), pc(3.15, { ti: 0.7, p: 14 })] }, e: 1, m: [[1, 1.62, 11, 1], [1, 2.38, 11, 1]], n: ["**Flow bumps toward zero, no breath follows.** Treat trapping first: lower rate, less support, PEEP below auto-PEEP. Then make the trigger more sensitive."] },
    delay: { chip: "Delayed trigger", h: "Effort starts long before the breath", a: NV, b: { T: 5, eff: [[0.2, 6, 1.1], [2.7, 6, 1.1]], breaths: [ps(0.72), ps(3.22)] }, e: 1, m: [[0, 0.45, 13, 1]], n: ["**Long dip before the breath.** Trigger too stiff, or auto-PEEP to overcome."] },
    auto: { chip: "Auto-trigger", h: "Breaths without effort", a: NV, b: { T: 6, eff: [], osc: function (t) { return 1.1 * Math.sin(t * 2 * Math.PI * 2.2); }, breaths: [0, 1, 2, 3, 4, 5].map(function (i) { return ps(0.15 + i * 0.97, { p: 8 }); }) }, e: 1, m: [[3, 2.5, 6, 1], [1, 0.95, -28, 2]], n: ["**No effort at all,** but fast regular breaths.", "**Ripple on the flow** from heart beat, water or leak sets it off. It can hide apnea in brain death testing."] },
    dbl: { chip: "Double trigger", h: "Two breaths for one effort", a: NV, vm: 400, b: { T: 5.4, eff: [[0.1, 7, 1.35], [2.8, 7, 1.35]], breaths: [vc(0.25, { ti: 0.5, vt: 150 }), vc(0.85, { ti: 0.5, vt: 150, keep: 1 }), vc(2.95, { ti: 0.5, vt: 150 }), vc(3.55, { ti: 0.5, vt: 150, keep: 1 })] }, e: 1, m: [[2, 1.4, 345, 1]], n: ["**Volume stacks** to about twice the set volume. Lengthen inspiration, or give more volume within limits."] },
    rev: { chip: "Reverse trigger", h: "The machine breath starts the effort", a: NV, vm: 400, b: { T: 7.2, eff: [[0.65, 8, 0.9], [3.05, 9, 1.1], [5.85, 8, 0.9]], breaths: [vc(0.2), vc(2.6), vc(3.4, { keep: 1 }), vc(5.4)] }, e: 1, m: [[3, 1.4, 6, 1], [2, 4.15, 350, 2]], n: ["**Effort comes after** the machine breath begins, often in deep sedation.", "**It can pull a second breath** on top. Lighten sedation, or relax briefly."] },
    starve: { chip: "Flow starvation", h: "Scooped pressure", a: NV, b: { T: 5.2, eff: [[0.22, 11, 0.95], [2.82, 11, 0.95]], breaths: two(vc(0.25, { ti: 0.9 }), 2.6) }, e: 1, m: [[0, 0.62, 16, 1]], n: ["**Pressure is pulled down** because the child wants more flow than is set. Raise the flow, or change to a pressure mode. Treat pain, fever and acidosis."] },
    batman: { chip: "Batman sign", h: "Two peaks with a notch between", a: NV, b: { T: 5.2, eff: [[0.42, 12, 0.42], [3.02, 12, 0.42]], breaths: two(vc(0.25, { ti: 0.9 }), 2.6) }, e: 1, m: [[0, 0.68, 20, 1]], n: ["**A short pull in mid-breath** leaves two peaks. It is flow starvation: give more flow in small steps."] },
    rise: { chip: "Rise time", h: "Slow, right, too fast", la: "Normal", lb: "Slow  ·  Right  ·  Too fast", a: NP, b: { T: 7.2, eff: [[0.2, 7, 0.9], [2.6, 7, 0.9], [5, 7, 0.9]], breaths: [ps(0.35, { rise: 0.45, rs: 14, p: 11 }), ps(2.75, { rise: 0.1, p: 11 }), ps(5.15, { rise: 0.015, os: 0.95, p: 11 })] }, e: 1, m: [[0, 0.72, 20, 1], [0, 5.6, 27, 2]], n: ["**Too slow:** scooped pressure, the child works.", "**Too fast:** early pressure spike."] },
    early: { chip: "Early cycling", h: "Breath ends, effort goes on", a: NV, b: { T: 5, eff: [[0.2, 8, 1.25], [2.7, 8, 1.25]], breaths: [ps(0.36, { ti: 0.32, cyc: 0 }), ps(2.86, { ti: 0.32, cyc: 0 })] }, e: 1, m: [[1, 1.02, -15, 1]], n: ["**Expiratory flow is held back** by the effort. It can become a double trigger. Lower the cycle %, or lengthen inspiration."] },
    late: { chip: "Late cycling", h: "Child breathes out before the machine", a: NP, b: { T: 5.4, eff: [[0.85, -7, 0.55], [3.55, -7, 0.55]], breaths: two(pc(0.2, { ti: 1.15 }), 2.7) }, e: 1, m: [[0, 1.25, 31, 1]], n: ["**Pressure spike at the end.** Pressure control: shorten inspiration. Pressure support: raise the cycle %, for example 25 to 40–50%, above all in obstruction."] },
    cyc: { chip: "Cycle %", h: "It moves the end of the breath", la: "", lb: "Cycle at 10%  ·  Cycle at 50%", a: null, b: { T: 6.4, R: 30, eff: [], breaths: [ps(0.2, { ti: 3, cyc: 0.1, rs: 0, p: 13 }), ps(3.6, { ti: 3, cyc: 0.5, rs: 0, p: 13 })] }, m: [[1, 1.55, 13, 1], [1, 4.25, 24, 2]], n: ["**Low %:** the breath ends later. For early cycling.", "**High %:** the breath ends sooner. For late cycling and obstruction."] }
  };

  /* Loops */
  var LN = { T: 3.2, rv: 14, breaths: [vc(0.05, { ti: 0.8, vt: 160 })] }, FN = { T: 3.2, breaths: [pc(0.05, { ti: 1, p: 11 })] };
  function L(o, x) { return Object.assign({}, o, x); }
  var PV = {
    pvn: { chip: "Normal", h: "Normal", o: LN, slope: 1, m: [[14, 60, 1]], n: ["**Slope of the dashed line = compliance.** The loop runs counter-clockwise. The area inside is the work against resistance."] },
    window: { chip: "Safe window", h: "Between the two bends", win: 1, m: [[12, 32, 1], [27, 238, 2]], n: ["**Lower bend:** below it the lung closes with each breath.", "**Upper bend:** above it the lung overstretches."], x: "Drawn to teach. It needs a slow inflation in a relaxed child. At the bedside, set PEEP from the PEEP–FiO₂ table and the response." },
    beak: { chip: "Overdistension", h: "Bird’s beak", o: L(LN, { breaths: [vc(0.05, { ti: 0.8, vt: 250 })], g: function (v) { return v / 15 + 0.0021 * Math.pow(Math.max(0, v - 165), 1.95); } }), m: [[33, 268, 1]], n: ["**Pressure rises, volume hardly does.** Lower the volume or the pressure."] },
    flat: { chip: "Stiff lung", h: "Lies flat, to the right", o: L(LN, { C: 6 }), m: [[25, 60, 1]], n: ["**Lower slope:** more pressure for the same volume. Surfactant or recruitment lifts it again."] },
    wide: { chip: "High resistance", h: "Wide loop", o: L(LN, { R: 48, rv: 14, T: 6 }), m: [[25, 55, 1]], n: ["**Inspiration moves right,** the slope between its ends stays the same. Treat the airway."] },
    tail: { chip: "Triggered breath", h: "Small tail on the left", o: L(LN, { eff: [[0.05, 4.5, 0.38]], breaths: [vc(0.3, { ti: 0.8, vt: 160, keep: 1 })] }), m: [[1.6, 38, 1]], n: ["**Pressure drops below PEEP** before the breath. A big tail means a hard trigger or auto-PEEP."] },
    pvleak: { chip: "Leak", h: "Loop does not close", o: L(LN, { leak: 7 }), m: [[3.2, 48, 1]], n: ["**Expiration ends above zero volume.** Fix the leak before you read compliance."] }
  };
  var FV = {
    fvn: { chip: "Normal", h: "Normal, pressure control", o: FN, m: [[45, 31, 1], [150, -38, 2]], n: ["**Inspiration on top:** quick peak, then a steady fall. In volume control the top is flat.", "**Expiration below:** early peak, then a straight line to zero."], x: "Some machines draw it upside down." },
    fvleak: { chip: "Leak", h: "Open loop", o: L(FN, { leak: 5 }), m: [[62, 9, 1]], n: ["**Expiration stops before zero volume.** Check cuff, connections and chest drain. Do not just lower the volume."] },
    saw: { chip: "Secretions", h: "Saw-tooth", o: L(FN, { saw: 0.2, R: 22 }), m: [[100, -30, 1]], n: ["**Ragged line both ways.** Drain the water, then suction."] },
    scoop: { chip: "Bronchospasm", h: "Scooped expiration", o: L(FN, { T: 7, breaths: [pc(0.05, { ti: 1.3, p: 11 })], R: 26, rx: function (v) { return 1.6 + 5 * Math.pow(1 - Math.min(1, Math.max(0, v) / 165), 1.3); } }), m: [[85, -14, 1]], n: ["**Low peak, then a curve that sags toward zero.** Check the flow curve for trapped air."] },
    capped: { chip: "Fixed narrowing", h: "Flat top and flat bottom", o: L(FN, { cap: 0.2, T: 4, breaths: [pc(0.05, { ti: 1.3, p: 11 })] }), m: [[110, -20, 1]], n: ["**Flow cannot pass a ceiling.** Kinked or small tube, subglottic or tracheal stenosis. Check the tube before you blame the lung."] },
    bd: { chip: "After bronchodilator", h: "Before and after", o: L(FN, { T: 7, breaths: [pc(0.05, { ti: 1.3, p: 11 })], R: 26, rx: function (v) { return 1.6 + 5 * Math.pow(1 - Math.min(1, Math.max(0, v) / 165), 1.3); } }), o2: L(FN, { T: 5, breaths: [pc(0.05, { ti: 1.2, p: 11 })], R: 20, rx: function (v) { return 1.15 + 1.1 * Math.pow(1 - Math.min(1, Math.max(0, v) / 165), 1.3); } }), m: [[150, -31, 1]], n: ["**Peak expiratory flow rises and the line straightens.** Save the loop before you treat."] }
  };

  /* ---------- Drawing ---------- */
  var Y = "#ffd34e", G = "#5fe3b0", U = "#8cc4ff", E = "#ff9fb0", GR = "#8b9c96", TX = "#dfe9e5", AX = "#46605a";
  function tx(x, y, s, c, a, z) { return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + (z || 11) + '" text-anchor="' + (a || "start") + '" style="fill:' + c + '">' + s + "</text>"; }
  function pth(p, c, w, x) { return '<path d="' + p + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 1.8) + '" stroke-linejoin="round" stroke-linecap="round" ' + (x || "") + "/>"; }
  function badge(x, y, n) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="8" fill="#b3261e" stroke="#fff" stroke-width="1.2"/><text x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" class="fwt" font-size="11" text-anchor="middle" style="fill:#fff">' + n + "</text>"; }
  function line(d, i, X, Yf, step) { var s = "", j; for (j = 0; j < d.length; j += step) s += (j ? "L" : "M") + X(d[j][0]).toFixed(1) + " " + Yf(d[j][i]).toFixed(1); return s; }
  function scalars(k) {
    var s = S[k], W = 340, x0 = 34, x1 = 334, gap = 0, parts = [], total = 0, o = "", fm = s.fm || 0, vm = s.vm || 250, vlo = s.vlo || 0;
    if (s.a) parts.push([run(s.a), 1]); if (s.multi) s.multi.forEach(function (q) { parts.push([run(q), 0]); }); else parts.push([run(s.b), 0]);
    parts.forEach(function (p) { total += p[0].T; }); if (!fm) { parts.forEach(function (p) { p[0].d.forEach(function (q) { fm = Math.max(fm, Math.abs(q[2])); }); }); fm = fm <= 40 ? 40 : fm <= 60 ? 60 : 80; } var sc = (x1 - x0) / total, ton = s.a ? parts[0][0].T : 0;
    var K = [["Pressure", "cmH₂O", 1, 0, 40, Y, 78], ["Flow", "L/min", 2, -fm, fm, G, 74], ["Volume", "mL", 3, vlo, vm, U, 66]]; if (s.e) K.push(["Effort of the child", "", 4, k === "active" || k === "late" ? -9 : -1, k === "active" || k === "late" ? 3 : 14, E, 30]);
    var y = 20, map = [], H = 20; K.forEach(function (q) { H += q[6] + 18; }); H += 2;
    o += '<rect width="' + W + '" height="' + H + '" rx="10" fill="#0b1513"/>';
    var at = 0; parts.forEach(function (p, i) { p[2] = at; at += p[0].T; });
    K.forEach(function (q, qi) {
      var top = y, bot = y + q[6], f = function (v) { return bot - (Math.max(q[3], Math.min(q[4], v)) - q[3]) / (q[4] - q[3]) * (bot - top); }; map.push(f);
      parts.forEach(function (p) { p[0].bands.forEach(function (b) { o += '<rect x="' + (x0 + (p[2] + b[0]) * sc).toFixed(1) + '" y="' + top + '" width="' + ((Math.min(b[1], p[0].T) - b[0]) * sc).toFixed(1) + '" height="' + (bot - top) + '" fill="#fff" opacity=".07"/>'; }); });
      o += pth("M" + x0 + " " + f(q[2] === 1 ? 0 : 0).toFixed(1) + "H" + x1, AX, 1) + tx(x0, top - 5, q[0] + (q[1] ? ", " + q[1] : ""), q[5]);
      if (qi < 3) { o += tx(x0 - 4, top + 8, q[4], GR, "end", 10) + tx(x0 - 4, f(0) + (q[3] < 0 ? 3.5 : 0), "0", GR, "end", 10); if (q[2] === 2) o += tx(x0 - 4, bot, "−" + fm, GR, "end", 10); }
      parts.forEach(function (p) { o += pth(line(p[0].d, q[2], function (t) { return x0 + (p[2] + t) * sc; }, f, 4), p[1] ? GR : q[5], p[1] ? 1.5 : 1.9); });
      if (qi === 0 && s.lines) s.lines.forEach(function (l, li) { o += pth("M" + (x0 + ton * sc + 2).toFixed(1) + " " + f(l[0]).toFixed(1) + "H" + x1, "#fff", 1, 'stroke-dasharray="4 3" opacity=".75"') + tx(x1, f(l[0]) + (li || l[0] < 10 ? 10 : -3), l[1] + " " + l[0], TX, "end", 10); });
      y = bot + 18;
    });
    if (ton) o += pth("M" + (x0 + ton * sc).toFixed(1) + " 8V" + (H - 4), "#fff", 1, 'stroke-dasharray="3 3" opacity=".6"');
    s.m.forEach(function (m) { o += badge(x0 + (ton + m[1]) * sc, map[m[0]](m[2]), m[3]); });
    var lab = ton ? '<p class="vgl"><span>' + (s.la || "Normal") + "</span><b>" + (s.lb || s.chip) + "</b></p>" : s.lb ? '<p class="vgl"><b>' + s.lb + "</b></p>" : "";
    return svg(W, H, s, o) + lab;
  }
  function svg(W, H, s, o) { return '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="' + (s.chip + ": " + s.h + ". " + s.n.join(" ")).replace(/\*\*/g, "").replace(/"/g, "") + '">' + o + "</svg>"; }
  function arrow(d, i, fx, fy, c) { var a = d[i], b = d[i + 6], x = fx(b), y = fy(b), g = Math.atan2(y - fy(a), x - fx(a)), p = function (e) { return (x - 8 * Math.cos(g + e)).toFixed(1) + " " + (y - 8 * Math.sin(g + e)).toFixed(1); }; return '<path d="M' + x.toFixed(1) + " " + y.toFixed(1) + "L" + p(0.45) + "L" + p(-0.45) + 'Z" fill="' + c + '"/>'; }
  function loop(k, pv) {
    var s = (pv ? PV : FV)[k], W = 340, H = 236, x0 = 40, x1 = 330, y0 = 22, y1 = 200, c = pv ? Y : G, xm = pv ? 45 : 250, lo = pv ? 0 : -40, hi = pv ? 300 : 40, o = '<rect width="' + W + '" height="' + H + '" rx="10" fill="#0b1513"/>';
    var X = function (v) { return x0 + v / xm * (x1 - x0); }, Yf = function (v) { return y1 - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (y1 - y0); };
    var fx = function (q) { return X(pv ? q[1] : q[3]); }, fy = function (q) { return Yf(pv ? q[3] : q[2]); };
    if (s.win) { o += '<rect x="' + X(12) + '" y="' + y0 + '" width="' + (X(27) - X(12)) + '" height="' + (y1 - y0) + '" fill="#5fe3b0" opacity=".14"/><rect x="' + x0 + '" y="' + y0 + '" width="' + (X(12) - x0) + '" height="' + (y1 - y0) + '" fill="#ff6b5e" opacity=".13"/><rect x="' + X(27) + '" y="' + y0 + '" width="' + (x1 - X(27)) + '" height="' + (y1 - y0) + '" fill="#ff6b5e" opacity=".13"/>' + tx((x0 + X(12)) / 2, y0 + 13, "Collapse", TX, "middle", 10) + tx((X(12) + X(27)) / 2, y0 + 13, "Safe", TX, "middle", 10) + tx((X(27) + x1) / 2, y0 + 13, "Overstretch", TX, "middle", 10); }
    (pv ? [0, 10, 20, 30, 40] : [0, 50, 100, 150, 200]).forEach(function (v) { o += pth("M" + X(v).toFixed(1) + " " + y0 + "V" + y1, AX, 0.5) + tx(X(v), y1 + 13, v, GR, "middle", 10); });
    (pv ? [0, 100, 200, 300] : [-40, -20, 0, 20, 40]).forEach(function (v) { o += pth("M" + x0 + " " + Yf(v).toFixed(1) + "H" + x1, AX, v ? 0.5 : 1.2) + tx(x0 - 5, Yf(v) + 3.5, v < 0 ? "−" + -v : v, GR, "end", 10); });
    o += tx(x0, 14, pv ? "Volume, mL" : "Flow, L/min", c) + tx(x1, H - 8, pv ? "Pressure, cmH₂O" : "Volume, mL", c, "end");
    function trace(r) { var d = r.d; return d.map(function (q, j) { return j % 3 ? "" : (j ? "L" : "M") + fx(q).toFixed(1) + " " + fy(q).toFixed(1); }).join(""); }
    if (s.win) { var a = [], b = [], p, z = function (p, m, w) { return 270 / (1 + Math.exp(-(p - m) / w)); }, z0 = z(3, 19.5, 3.6), e0 = z(3, 13.5, 3.2), top = z(38, 19.5, 3.6), et = z(38, 13.5, 3.2); for (p = 3; p <= 38; p += 0.5) { a.push([0, p, 0, z(p, 19.5, 3.6) - z0]); b.unshift([0, p, 0, (z(p, 13.5, 3.2) - e0) * (top - z0) / (et - e0)]); } var pa = function (l) { return l.map(function (q, j) { return (j ? "L" : "M") + fx(q).toFixed(1) + " " + fy(q).toFixed(1); }).join(""); }; o += pth(pa(a) , c, 2) + pth(pa(b), c, 2) + arrow(a, 31, fx, fy, c) + arrow(b, 44, fx, fy, c); }
    else {
      var N = pv ? LN : FN, r = run(s.o), d = r.d, bi = r.bands[0]; if (s.o !== N) o += pth(trace(run(N)), GR, 1.4, 'stroke-dasharray="4 3"');
      if (s.slope) o += pth("M" + X(5) + " " + Yf(0) + "L" + X(5 + 160 / 15) + " " + Yf(160), "#fff", 1.2, 'stroke-dasharray="5 4" opacity=".8"');
      o += pth(trace(r), c, 2); if (s.o2) o += pth(trace(run(s.o2)), "#fff", 1.7, 'stroke-dasharray="6 4"');
      o += arrow(d, Math.round((bi[0] + (bi[1] - bi[0]) * (pv ? 0.6 : 0.3)) / DT), fx, fy, c) + arrow(d, Math.round((bi[1] + (s.o.R > 25 ? 0.5 : 0.22)) / DT), fx, fy, c);
    }
    s.m.forEach(function (m) { o += badge(X(m[0]), Yf(m[1]), m[2]); });
    var key = s.win ? "" : s.o === (pv ? LN : FN) ? "" : '<p class="vgl"><span>- - Normal</span><b>' + (s.o2 ? "Solid: before. White dashes: after" : s.chip) + "</b></p>";
    return svg(W, H, s, o) + key;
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
  return { run: run, S: S, PV: PV, FV: FV, SETS: SETS, set: set, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = set(s.k)); }, note: "Calculated from a one-compartment lung model of a 20 kg child. All cards share the same scale unless the axis says otherwise. Pale bands mark inspiration." }; }) };
})();
