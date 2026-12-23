"use strict";
/* Arrest timer. All clocks come from timestamps, so a locked screen or a reload does not lose time. */
var CodeBlue = (function () {
  var KEY = APP.store + ".arrest", S = null, tick = null, el = null, ctx = null, lock = null, lastBeep = 0, h = null;
  var CYCLE = 120, EPI_MIN = 180, EPI_MAX = 300;
  function fresh() { return { start: null, end: null, cycle: null, rhythm: null, shocks: 0, epi: 0, epiAt: null, anti: 0, log: [], sound: true, rosc: false }; }
  function load() { try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} if (!S || (S.start && Date.now() - S.start > 6 * 36e5)) S = fresh(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function mmss(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function since(t) { return t ? ((S.end || Date.now()) - t) / 1000 : 0; }
  function log(text) { S.log.unshift({ t: Date.now(), at: since(S.start), text: text }); save(); }
  function beep(n) {
    if (!S.sound) return;
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); for (var i = 0; i < n; i++) { var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + i * 0.28; o.frequency.value = 880; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.22); } } catch (e) {}
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }
  function awake(on) { try { if (on && navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { lock = l; }, function () {}); else if (lock) { lock.release(); lock = null; } } catch (e) {} }
  function energy() { var w = h.weight(); if (!w) return S.shocks === 0 ? "2 J/kg" : S.shocks === 1 ? "4 J/kg" : "4–10 J/kg"; var e = PICUCalc.shockEnergy(w); return S.shocks === 0 ? e.defibFirst + " J" : S.shocks === 1 || e.defibMax === e.defibSecond ? e.defibSecond + " J" : e.defibSecond + "–" + e.defibMax + " J"; }
  function epiDose() { var w = h.weight(); if (!w) return "0.01 mg/kg"; var mg = Math.min(1, 0.01 * w); return Dose.num(mg) + " mg = " + Dose.num(mg / 0.1) + " mL"; }
  function antiDose() { var w = h.weight(); return w ? Dose.num(Math.min(S.anti ? 150 : 300, 5 * w)) + " mg" : "5 mg/kg"; }
  function lidoDose() { var w = h.weight(); return w ? Dose.num(Math.min(100, w)) + " mg" : "1 mg/kg"; }
  function next() {
    if (S.end) return S.rosc ? "ROSC. Avoid hypotension, fever and high oxygen." : "Stopped.";
    if (!S.start) return "Start CPR, then press start.";
    if (!S.rhythm) return "Attach the monitor and choose the rhythm.";
    if (since(S.cycle) >= CYCLE) return "Two minutes up. Check the rhythm, swap compressor.";
    var due = S.epiAt && since(S.epiAt) >= EPI_MIN;
    if (S.rhythm === "s") {
      if (S.wait) return "Shock now, " + energy() + ". Straight back to CPR.";
      if (S.shocks >= 2 && !S.epi) return "Give epinephrine now.";
      if (S.shocks >= 3 && !S.anti) return "Give amiodarone or lidocaine.";
      if (due) return "Epinephrine is due.";
      return S.shocks < 2 ? "CPR. Get IV or IO access." : "CPR. Hunt for a reversible cause.";
    }
    if (!S.epi) return "Give epinephrine now.";
    return due ? "Epinephrine is due." : "CPR. Hunt for a reversible cause.";
  }
  function epiLine() {
    if (!S.epiAt) return ["–", "Epinephrine not given"];
    var s = since(S.epiAt); return [mmss(s), s >= EPI_MAX ? "Overdue since " + mmss(EPI_MAX) : s >= EPI_MIN ? "Due now" : "Next from 3:00"];
  }
  function btn(act, main, sub, cls) { return '<button class="cb-b ' + (cls || "") + '" data-cb="' + act + '"' + (S.start && !S.end ? "" : " disabled") + "><b>" + main + "</b><span>" + sub + "</span></button>"; }
  function view() {
    var live = S.start && !S.end, w = h.weight();
    return '<div class="cb' + (live ? " live" : "") + '"><div class="cb-head"><div><h1>Arrest</h1><button class="link" data-act="patient">' + (w ? Dose.num(w) + " kg" : "Set weight for doses") + '</button></div><button class="ib" data-cb="sound" aria-pressed="' + S.sound + '">' + (S.sound ? "Sound on" : "Sound off") + "</button></div>" +
      '<div class="cb-clock"><div class="cb-main"><span id="cb-cycle" class="num">2:00</span><span id="cb-cyclab">to rhythm check</span><div class="cb-bar"><i id="cb-bar"></i></div></div><dl><div><dt>Total</dt><dd id="cb-total" class="num">0:00</dd></div><div><dt id="cb-epilab">Epinephrine</dt><dd id="cb-epi" class="num">–</dd></div><div><dt>Shocks</dt><dd class="num">' + S.shocks + "</dd></div></dl></div>" +
      '<p id="cb-next" class="cb-next" aria-live="polite"></p>' +
      (S.start ? "" : '<button class="btn danger big" data-cb="start">Start CPR timer</button>') +
      (S.end ? '<div class="row2"><button class="btn" data-cb="copy">Copy record</button><button class="btn ghost" data-cb="resume">Re-arrest, resume</button><button class="btn ghost" data-cb="reset">New event</button></div>' : "") +
      '<fieldset class="cb-rh"' + (live ? "" : " disabled") + '><legend>Rhythm at this check</legend><button data-cb="r-s" aria-pressed="' + (S.rhythm === "s") + '">VF / pVT</button><button data-cb="r-n" aria-pressed="' + (S.rhythm === "n") + '">Asystole / PEA</button></fieldset>' +
      '<div class="cb-grid">' + btn("shock", "Shock " + (S.shocks + 1), energy(), "d") + btn("epi", "Epinephrine", epiDose(), "a") + btn("amio", "Amiodarone", S.anti >= 3 ? "3 doses given" : antiDose()) + btn("lido", "Lidocaine", lidoDose()) + btn("airway", "Airway in", "then 20–30 breaths/min") + btn("access", "IV / IO in", "flush after each drug") + "</div>" +
      '<button class="btn rosc big" data-cb="rosc"' + (live ? "" : " disabled") + '>ROSC</button>' + (live ? '<button class="link center" data-cb="stop">Stop the timer</button>' : "") +
      '<details class="cb-ht"' + (live ? " open" : "") + '><summary>Reversible causes</summary><div class="ht"><ul><li>Hypoxia</li><li>Hypovolaemia</li><li>Hydrogen ion (acidosis)</li><li>Hypo / hyperkalaemia</li><li>Hypoglycaemia</li><li>Hypothermia</li></ul><ul><li>Tension pneumothorax</li><li>Tamponade</li><li>Toxins</li><li>Thrombosis, pulmonary</li><li>Thrombosis, coronary</li></ul></div></details>' +
      '<section><h2>Record</h2>' + (S.log.length ? '<ol class="cb-log">' + S.log.map(function (l) { return '<li><span class="num">' + mmss(l.at) + "</span>" + h.esc(l.text) + "</li>"; }).join("") + "</ol>" : '<p class="muted">Every button you press is written here with its time.</p>') + '</section><p class="muted small">Sequence and doses follow AHA/AAP PALS 2025. <a href="#/pathway/cardiac-arrest">Open the pathway</a></p></div>';
  }
  function paint() {
    if (!el || !document.getElementById("cb-cycle")) return stop();
    var left = S.start ? CYCLE - since(S.cycle) : CYCLE, over = left <= 0;
    document.getElementById("cb-cycle").textContent = over ? "+" + mmss(-left) : mmss(Math.ceil(left));
    document.getElementById("cb-cyclab").textContent = S.end ? "timer stopped" : over ? "past the rhythm check" : "to rhythm check";
    document.getElementById("cb-bar").style.transform = "scaleX(" + Math.max(0, Math.min(1, left / CYCLE)) + ")";
    document.getElementById("cb-total").textContent = mmss(since(S.start));
    var e = epiLine(); document.getElementById("cb-epi").textContent = e[0]; document.getElementById("cb-epilab").textContent = e[1];
    el.firstChild.classList.toggle("due", !!(over && S.start && !S.end));
    var n = document.getElementById("cb-next"), x = next(); if (n.textContent !== x) n.textContent = x;
    if (over && S.start && !S.end && lastBeep !== S.cycle) { lastBeep = S.cycle; beep(3); }
  }
  function render() { el.innerHTML = view(); paint(); }
  function stop() { clearInterval(tick); tick = null; }
  function record() {
    var d = new Date(S.start), out = ["Arrest record, started " + d.toLocaleString("en-GB"), "Weight: " + (h.weight() ? h.weight() + " kg" : "not entered"), "Duration: " + mmss(since(S.start)) + (S.rosc ? ", ROSC" : ""), "Shocks: " + S.shocks + ". Epinephrine doses: " + S.epi + "."];
    return out.concat(S.log.slice().reverse().map(function (l) { return mmss(l.at) + "  " + new Date(l.t).toLocaleTimeString("en-GB") + "  " + l.text; })).join("\n");
  }
  function act(a) {
    var now = Date.now();
    if (a === "start") { S = Object.assign(fresh(), { sound: S.sound, start: now, cycle: now }); log("CPR started"); awake(true); beep(1); }
    else if (a === "sound") { S.sound = !S.sound; save(); if (S.sound) beep(1); }
    else if (a === "copy") { h.copy(record()); return; }
    else if (a === "reset") { if (!confirm("Clear this record and start a new event? Copy it first if you need it.")) return; S = fresh(); save(); }
    else if (a === "resume") { S.start += now - S.end; S.cycle = now; if (S.epiAt) S.epiAt += now - S.end; S.end = null; S.rosc = false; log("CPR resumed"); awake(true); }
    else if (!S.start || S.end) return;
    else if (a === "r-s" || a === "r-n") { S.rhythm = a.slice(2); S.wait = S.rhythm === "s"; S.cycle = now; log("Rhythm check: " + (S.rhythm === "s" ? "VF / pulseless VT" : "asystole / PEA")); }
    else if (a === "shock") { var j = energy(); S.shocks++; S.wait = false; S.cycle = now; if (S.rhythm !== "s") S.rhythm = "s"; log("Shock " + S.shocks + ", " + j); }
    else if (a === "epi") { S.epi++; S.epiAt = now; log("Epinephrine " + S.epi + ", " + epiDose()); }
    else if (a === "amio") { if (S.anti >= 3) return h.toast("Three amiodarone doses already recorded"); var d = antiDose(); S.anti++; log("Amiodarone " + S.anti + ", " + d); }
    else if (a === "lido") { S.anti = S.anti || 0; log("Lidocaine, " + lidoDose()); S.anti = Math.max(S.anti, 1); save(); }
    else if (a === "airway") log("Advanced airway placed");
    else if (a === "access") log("IV / IO access");
    else if (a === "rosc") { log("ROSC"); S.end = now; S.rosc = true; save(); awake(false); }
    else if (a === "stop") { if (!confirm("Stop the arrest timer?")) return; log("Timer stopped"); S.end = now; save(); awake(false); }
    render();
  }
  return {
    mount: function (node, helpers) { h = helpers; el = node; if (!S) load(); render(); stop(); tick = setInterval(paint, 250); if (S.start && !S.end) awake(true); },
    unmount: function () { stop(); el = null; },
    act: act,
    running: function () { if (!S) load(); return !!(S.start && !S.end); }
  };
})();
