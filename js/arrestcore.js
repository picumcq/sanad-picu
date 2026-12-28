"use strict";
/* Arrest decisions, without the page: what the record says, what comes next, and whether an entry fits the rhythm.
   Pure functions, so every rhythm transition is tested in tools/test.js. Sequence: AHA/AAP PALS 2025. Times in ms. */
var ARREST = (function () {
  var CYCLE = 120, EPI_MIN = 180, EPI_MAX = 300, RH = { vf: "VF", pvt: "Pulseless VT", pea: "PEA", asy: "Asystole" };
  function shockable(r) { return r === "vf" || r === "pvt"; }
  function mmss(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  // Everything the page shows, read from the record. L: entries in time order. t: now, or the end of the event.
  function facts(L, t) {
    var f = { shocks: 0, epi: 0, amio: 0, lido: 0, epiAt: null, shockAt: null, cycle: null, rh: null, rhAt: null, first: null, kind: null, wait: false, paused: false, pauses: 0, longest: 0, off: 0, arrest: 0, firstShock: null, firstEpi: null, air: false, line: false, outside: 0 }, on = null, down = null;
    function gap(x) { var d = (x - down) / 1000; f.pauses++; f.off += d; f.longest = Math.max(f.longest, d); }
    L.forEach(function (l) {
      var k = l.k; if (l.dev) f.outside++;
      if (k === "start" || k === "rearrest") { f.cycle = l.t; on = l.t; down = null; f.paused = false; f.rh = f.kind = f.rhAt = null; f.wait = false; }
      else if (k === "rhythm") { f.cycle = l.t; f.rh = l.v; f.rhAt = l.t; f.first = f.first || l.v; f.kind = shockable(l.v) ? "s" : "n"; f.wait = f.kind === "s"; }
      else if (k === "shock") { f.shocks++; f.cycle = f.shockAt = l.t; f.firstShock = f.firstShock || l.t; f.wait = false; }
      else if (k === "epi") { f.epi++; f.epiAt = l.t; f.firstEpi = f.firstEpi || l.t; }
      else if (k === "amio") f.amio++; else if (k === "lido") f.lido++;
      else if (k === "event" && (l.v === "ett" || l.v === "sga")) f.air = true; else if (k === "event" && l.v === "acc") f.line = true;
      else if (k === "pause" && down == null && on != null) { down = l.t; f.paused = true; }
      else if ((k === "resume" || k === "rosc" || k === "stop") && down != null) { gap(l.t); down = null; f.paused = false; }
      if ((k === "rosc" || k === "stop") && on != null) { f.arrest += (l.t - on) / 1000; on = null; }
    });
    if (down != null) { f.downAt = down; gap(t); }
    if (on != null) f.arrest += (t - on) / 1000;
    f.ccf = f.pauses && f.arrest > 0 ? Math.round(100 * (1 - Math.min(f.off, f.arrest) / f.arrest)) : null;
    return f;
  }
  // The recommended action now. a: the button that carries it out; txt: the instruction; tone: how it is shown.
  function next(f, t, e) {
    var s = function (x) { return (t - x) / 1000; }, en = e || function () { return ""; };
    if (f.paused) return { a: "resume", tone: "red", txt: "Compressions paused " + mmss(s(f.downAt)) + ". Resume within 10 seconds." };
    if (!f.kind) return { a: "rhythm", tone: "ink", txt: "CPR in progress. Attach the monitor and select the rhythm." };
    if (f.wait) return { a: "shock", tone: "red", txt: "Shock now, " + en(f.shocks) + ". Resume CPR immediately." };
    var left = CYCLE - s(f.cycle), due = f.epiAt && s(f.epiAt) >= EPI_MIN;
    if (left <= 0) return { a: "rhythm", tone: "red", txt: "2 minutes complete. Check rhythm and change compressor." };
    if (left <= 15) return { a: "rhythm", tone: "amb", txt: "Prepare: rhythm check, next compressor" + (f.kind === "s" ? ", charge to " + en(f.shocks) : "") + "." };
    if (f.kind === "s") {
      if (f.shocks >= 2 && !f.epi) return { a: "epi", tone: "amb", txt: "Give epinephrine now." };
      if (f.shocks >= 3 && !f.amio && !f.lido) return { a: "m-amio", tone: "amb", txt: "Give amiodarone or lidocaine." };
      if (due) return { a: "epi", tone: "amb", txt: "Epinephrine is due." };
      if (f.shocks < 2 && !f.line) return { a: "e-acc", tone: "ink", txt: "CPR. Obtain IV or IO access." };
    } else {
      if (!f.epi) return { a: "epi", tone: "amb", txt: "Give epinephrine now. No shock in " + RH[f.rh] + "." };
      if (due) return { a: "epi", tone: "amb", txt: "Epinephrine is due." };
    }
    return { a: "pause", tone: "ink", txt: "CPR. " + (f.air ? "One breath every 2–3 seconds. " : "") + "Identify reversible causes." };
  }
  // Does this entry fit the rhythm and the interval? Returns nothing when it does, else the reason. It can still be recorded.
  var WHY = {
    ca: ["Calcium: select the indication", "Not recommended routinely in cardiac arrest.", ["Hyperkalemia", "Hypocalcemia", "Calcium-channel blocker toxicity"]],
    bic: ["Bicarbonate: select the indication", "Not recommended routinely in cardiac arrest.", ["Hyperkalemia", "Sodium-channel blocker toxicity"]],
    mg: ["Magnesium: select the indication", "Reserved for torsades de pointes or hypomagnesemia.", ["Torsades de pointes", "Hypomagnesemia"]]
  };
  function guard(a, f, t) {
    var s = function (x) { return (t - x) / 1000; }, r = f.rh && RH[f.rh];
    if (a === "shock") {
      if (!f.kind) return { t: "No rhythm selected", x: "Select VF or pulseless VT before a shock." };
      if (f.kind === "n") return { t: r + " is not shockable", x: "Defibrillation is not indicated. Continue CPR, give epinephrine and treat the cause.", c: true };
      if (!f.wait) return CYCLE - s(f.cycle) > 15 ? { t: "Shock given " + mmss(s(f.shockAt || f.cycle)) + " ago", x: "Complete 2 minutes of CPR, then check the rhythm." } : { t: "Rhythm not confirmed", x: "Check the rhythm and select VF or pulseless VT before the next shock." };
    }
    if (a === "epi") {
      if (f.epiAt && s(f.epiAt) < EPI_MIN - 5) return { t: "Last epinephrine " + mmss(s(f.epiAt)) + " ago", x: "The interval is 3 to 5 minutes." };
      if (f.kind === "s" && f.shocks < 2 && !f.epi) return { t: "Before the second shock", x: "In " + r + ", defibrillate first. Epinephrine follows the second shock, or earlier only if defibrillation is delayed." };
    }
    if (a === "m-amio" || a === "m-lido") {
      if (f.kind === "n") return { t: "Not indicated in " + r, x: "Amiodarone and lidocaine are for VF or pulseless VT refractory to shocks." };
      if (!f.kind) return { t: "No rhythm selected", x: "Amiodarone and lidocaine are for VF or pulseless VT refractory to shocks." };
      if (f.shocks < 3) return { t: "Before the third shock", x: "Amiodarone or lidocaine follows the third shock. Shocks recorded: " + f.shocks + "." };
      if (a === "m-amio" ? f.lido : f.amio) return { t: (a === "m-amio" ? "Lidocaine" : "Amiodarone") + " already given", x: "Either drug is an alternative to the other." };
    }
    if (a === "m-atr") return { t: "Not part of arrest treatment", x: "Atropine is for bradycardia with a pulse, from increased vagal tone or AV block." };
    var k = WHY[a.slice(2)]; if (a.slice(0, 2) === "m-" && k) return { t: k[0], x: k[1], pick: k[2] };
    return null;
  }
  return { CYCLE: CYCLE, EPI_MIN: EPI_MIN, EPI_MAX: EPI_MAX, RH: RH, shockable: shockable, mmss: mmss, facts: facts, next: next, guard: guard };
})();
