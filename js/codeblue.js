"use strict";
/* Arrest timer, metronome and record. The record is the only source: counts, clocks and the next step are all worked out
   from it, so a corrected or deleted line corrects everything else. Clocks come from timestamps, so a locked screen or a
   reload does not lose time. No name or MRN is stored: those lines are printed blank. */
var CodeBlue = (function () {
  var KEY = APP.store + ".arrest2", S = null, tick = null, el = null, ctx = null, lock = null, cued = {}, h = null, ed = null;
  var CYCLE = ARREST.CYCLE, EPI_MIN = ARREST.EPI_MIN, EPI_MAX = ARREST.EPI_MAX, BPM = [100, 120], RH = ARREST.RH;
  var facts_ = ARREST.facts, ask_ = null, full = false, bar = null;
  function fresh() { return { start: null, end: null, rosc: false, sound: S ? S.sound : true, voice: S ? !!S.voice : false, bpm: S && S.bpm || 110, log: [], n: 0, w: null, src: null, age: null }; }
  function load() {
    try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} if (!S || !S.log) S = fresh();
    if (S.start && !S.end && Date.now() - S.start > 6 * 36e5) { archive(); S = fresh(); }   // left running for hours: kept as an earlier record
    S.met = false;
  }
  var bad = false;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); bad = false; } catch (e) { bad = true; } }
  // Finished records stay on this device for 24 hours, so a new event never destroys the last one.
  function old() { var l = []; try { l = JSON.parse(localStorage.getItem(KEY + ".old")) || []; } catch (e) {} return l.filter(function (x) { return Date.now() - (x.end || x.start) < 24 * 36e5; }); }
  function setOld(l) { try { localStorage.setItem(KEY + ".old", JSON.stringify(l.slice(0, 3))); } catch (e) {} }
  function archive() { if (S && S.start && S.log.length) setOld([S].concat(old())); }
  var mmss = ARREST.mmss;
  function clock(t) { return new Date(t).toLocaleTimeString("en-GB"); }
  function now() { return S.end || Date.now(); }
  function live() { return !!(S.start && !S.end); }
  function since(t) { return t ? (now() - t) / 1000 : 0; }
  function asc() { return S.log.slice().sort(function (a, b) { return a.t - b.t || a.id - b.id; }); }
  // t: the moment the button was pressed, so time spent on a warning is not added to the record.
  function log(k, text, v, x) { x = x || {}; S.log.push(Object.assign({ id: ++S.n, t: x.t || Date.now(), k: k, text: text + (x.dev ? " (outside sequence: " + x.dev + ")" : "") + (x.why ? ", for " + x.why.toLowerCase() : ""), v: v }, x.dev ? { dev: 1 } : {})); save(); }
  function facts() { return facts_(asc(), now()); }
  function weight() { return S.start ? S.w : h.weight(); }

  /* ---------- Sound ---------- */
  function audio() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback";   // iPhone: sound even with the silent switch on
      if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); ctx.onstatechange = function () { if (el) paintSound(); }; }
      if (ctx.state !== "running") ctx.resume().catch(function () {});       // suspended, or interrupted by a call
    } catch (e) {} return ctx;
  }
  function muted() { return !ctx || ctx.state !== "running"; }
  function paintSound() { var n = document.getElementById("cb-snd"); if (n) n.hidden = !(live() && (S.sound || S.met) && muted() && Date.now() - S.start > 1500); }
  function say(t) { try { if (!S.voice || !window.speechSynthesis) return; var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = 1.05; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
  function tone(t, hz, len, vol) { var o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = hz; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + len + 0.02); }
  function beep(n, hz) {
    if (!S.sound) return;
    if (audio()) for (var i = 0; i < n; i++) tone(ctx.currentTime + 0.02 + i * 0.28, hz || 880, 0.2, 0.4);
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }
  // Metronome: beats are booked a little ahead on the audio clock, so a busy page cannot make them uneven.
  var beat = { id: null, next: 0 };
  function metOn() { return S.met && !S.end && !(S.start && facts().paused); }
  function pump() { if (!ctx || !beat.id) return; if (beat.next < ctx.currentTime - 0.2) beat.next = ctx.currentTime + 0.03; while (beat.next < ctx.currentTime + (document.hidden ? 1.6 : 0.25)) { tone(beat.next, 1250, 0.045, 0.55); beat.next += 60 / S.bpm; } }
  function met() {
    var on = metOn(); if (!on || beat.id) { if (!on) { clearInterval(beat.id); beat.id = null; } return; }
    if (!audio()) return; beat.next = ctx.currentTime + 0.06;
    beat.id = setInterval(pump, 40);
  }
  function awake(on) { try { if (on && navigator.wakeLock && !document.hidden) navigator.wakeLock.request("screen").then(function (l) { if (lock) lock.release(); lock = l; }, function () {}); else if (!on && lock) { lock.release(); lock = null; } } catch (e) {} }
  // Coming back from another app, a call or a locked screen: sound, screen lock and clocks are restored at once.
  document.addEventListener("visibilitychange", function () { if (!S) return; pump(); if (document.hidden) { lock = null; return; } if (live()) { awake(true); if (S.sound || S.met) audio(); paint(); } });
  window.addEventListener("storage", function (e) { if (e.key !== KEY || !S) return; var m = S.met; load(); S.met = m; if (el) render(); });

  /* ---------- Doses: from the emergency sheet table ---------- */
  function energy(n) { var w = weight(); if (!w) return n === 0 ? "2 J/kg" : n === 1 ? "4 J/kg" : "4–10 J/kg"; var e = PICUCalc.shockEnergy(w); return n === 0 ? e.defibFirst + " J" : n === 1 || e.defibMax === e.defibSecond ? e.defibSecond + " J" : e.defibSecond + "–" + e.defibMax + " J"; }
  function row(name) { var r = RESUS[0].rows.concat(RESUS[1].rows).find(function (r) { return r.name === name; }); r = Dose.neoRow(r, S.start && S.age != null ? S.age : h.age && h.age()); return r; }
  function dose(name, max) {
    var r = row(name), w = weight(); if (!w) return r.d + " " + r.unit + "/kg";
    var b = Dose.bolus(max ? Object.assign({}, r, { max: max }) : r, r.d, w), v = r.unit !== "mL" && b.volume != null && !/dilute/.test(r.concName || "") ? " = " + Dose.num(b.volume) + " mL" : "";
    return Dose.num(b.amount) + " " + r.unit + v;
  }
  var MED = [["amio", "Amiodarone", "Amiodarone IV/IO"], ["lido", "Lidocaine", "Lidocaine IV/IO"], ["ca", "Calcium gluconate", "Calcium gluconate 10%", "hyperkalemia, hypocalcemia"], ["bic", "Bicarbonate", "Sodium bicarbonate 8.4%", "hyperkalemia, Na-channel toxin"], ["mg", "Magnesium", "Magnesium sulfate", "torsades"], ["atr", "Atropine", "Atropine IV/IO", "bradycardia"], ["dex", "10% dextrose", "10% dextrose", "hypoglycemia"], ["bol", "Fluid bolus", "Fluid bolus", "10 mL/kg"]];
  var EV = [["acc", "IV / IO access", "IV / IO access"], ["ett", "Intubated", "Tracheal intubation, position confirmed by capnography"], ["sga", "Supraglottic airway", "Supraglottic airway placed"], ["swap", "New compressor", "Compressor changed"], ["team", "Team arrived", "Arrest team arrived"], ["gas", "Gas / labs", "Blood gas and laboratory tests sent"], ["echo", "Echo", "Echo during pulse check"], ["ptx", "Chest decompression", "Pleural decompression performed"], ["blood", "RBC transfusion", "Red blood cells given"], ["open", "Resternotomy", "Resternotomy performed"], ["ecls", "ECMO called", "ECMO team called"], ["ecmo", "On ECMO", "ECMO flow started"], ["fam", "Family informed", "Family informed"]];
  function epiDose() { return dose("Epinephrine IV/IO"); }
  function amioDose(f) { return dose("Amiodarone IV/IO", f.amio ? 150 : 0); }

  function next(f) {
    if (S.end) return { txt: S.rosc ? "ROSC. Avoid hypotension, hyperthermia and hyperoxia." : "Event stopped.", tone: "ink" };
    if (!S.start) return { a: "start", tone: "ink", txt: "Start CPR, then press Start." };
    return ARREST.next(f, Date.now(), energy);
  }

  /* ---------- Page ---------- */
  function line(id, lab, act, main, sub, cls, live) { return '<div class="cb-r ' + cls + '"><div><span id="' + id + '" class="num">–</span><small id="' + id + '-l">' + lab + '</small></div><button data-cb="' + act + '"' + (live ? "" : " disabled") + "><b>" + main + "</b><span>" + sub + "</span></button></div>"; }
  function chip(act, main, sub, live, cls) { return '<button data-cb="' + act + '"' + (cls ? ' class="' + cls + '"' : "") + (live ? "" : " disabled") + "><b>" + main + "</b>" + (sub ? "<span>" + sub + "</span>" : "") + "</button>"; }
  function entry(l) {
    var at = mmss((l.t - S.start) / 1000);
    if (ed !== l.id) return '<li><button data-cb="ed-' + l.id + '" aria-label="Correct this entry"><span class="num">' + at + '</span><span class="num">' + clock(l.t).slice(0, 5) + '</span><span' + (l.dev ? ' class="dev"' : "") + ">" + h.esc(l.text) + "</span></button></li>";
    return '<li class="on"><p class="num" id="cb-et">' + at + " min, " + clock(l.t) + '</p><input autocorrect="off" id="cb-tx" type="text" value="' + h.esc(l.text).replace(/"/g, "&quot;") + '" aria-label="Event description"><div class="cb-ed"><button data-cb="mv--60">−1 min</button><button data-cb="mv--10">−10 s</button><button data-cb="mv-10">+10 s</button>' + (l.k === "start" ? "" : '<button data-cb="del" class="x">Delete</button>') + '<button data-cb="done" class="ok">Done</button></div></li>';
  }
  function wText() { return S.start ? S.w ? Dose.num(S.w) + " kg" + (S.src ? ", " + S.src : "") : "Set weight for doses" : h.weight() ? Dose.num(h.weight()) + " kg" + (h.source() ? ", " + h.source() : "") : "Set weight for doses"; }
  // The one button that matters now, repeated within thumb reach.
  function primary(n, f) {
    var a = n.a, t = { resume: ["Resume CPR", ""], rhythm: ["Select rhythm", "at this check"], shock: ["Shock " + (f.shocks + 1), energy(f.shocks)], epi: ["Epinephrine " + (f.epi + 1), epiDose()], "m-amio": ["Amiodarone 1", amioDose(f)], "e-acc": ["IV / IO access", "record when placed"], pause: ["Pause CPR", "under 10 seconds"] }[a];
    return t ? '<button data-cb="' + (a === "rhythm" ? "go-rh" : a) + '" class="t-' + n.tone + (a === "pause" ? " q" : "") + '"><b>' + t[0] + "</b>" + (t[1] ? "<span>" + t[1] + "</span>" : "") + "</button>" : "";
  }
  function shockRow(f, lv) {
    if (lv && f.kind === "n") return '<div class="cb-no"><p><b>No shock in ' + RH[f.rh] + '</b><span>Continue CPR, give epinephrine, treat the cause.</span></p><button class="link" data-cb="shock">Record a shock given</button></div>';
    return line("cb-shock", "no shock yet", "shock", "Shock " + (f.shocks + 1), energy(f.shocks), "d" + (f.wait ? " hot" : ""), lv && !!f.kind);
  }
  function view() {
    var f = facts(), lv = live(), on = S.met, n = next(f), ox = f.kind === "n";
    var meds = function (ids) { return MED.filter(function (m) { return ids.indexOf(m[0]) > -1; }).map(function (m) { var anti = m[0] === "amio" || m[0] === "lido"; return chip("m-" + m[0], m[1] + (m[0] === "amio" && f.amio ? " " + (f.amio + 1) : ""), anti && ox ? "VF or pulseless VT only" : m[0] === "amio" ? f.amio >= 3 ? "3 doses given" : amioDose(f) : dose(m[2]) + (m[3] && m[0] !== "bol" ? "<em>" + m[3] + "</em>" : ""), lv, anti && ox ? "dim" : ""); }).join(""); };
    var rhy = '<fieldset class="cb-rh' + (n.a === "rhythm" && lv ? " rnow" : "") + '" id="cb-rh"' + (lv ? "" : " disabled") + "><legend>Rhythm at this check</legend>" + Object.keys(RH).map(function (k) { return '<button data-cb="r-' + k + '" aria-pressed="' + (f.rh === k) + '">' + (k === "pvt" ? "pVT" : RH[k]) + "<small>" + (ARREST.shockable(k) ? "shockable" : "no shock") + "</small></button>"; }).join("") + "</fieldset>";
    return '<div class="cb' + (lv ? " live" : "") + '"><div class="cb-head"><div><h1>Arrest</h1><button class="link' + (lv && !S.w ? " warn" : "") + '" data-act="patient">' + (lv && S.w ? '<svg class="ic lk" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z"/></svg><span class="vh">Locked: </span>' : "") + wText() + '</button></div><div class="cb-hb"><button class="ib" data-cb="sound" aria-pressed="' + S.sound + '">' + (S.sound ? "Alerts on" : "Alerts off") + '</button><button class="ib" data-cb="full" aria-pressed="' + full + '">' + (full ? "Exit full screen" : "Full screen") + "</button></div></div>" +
      '<button id="cb-snd" class="cb-warn" data-cb="unmute" hidden>Sound is blocked. Tap to restore alerts and the metronome.</button>' + (bad ? '<p class="cb-warn">This browser is not saving the record. Do not close or reload this page. Print before leaving.</p>' : "") +
      '<div class="cb-top"><div class="cb-r t"><div><span id="cb-total" class="num">0:00</span><small id="cb-total-l">' + (S.end ? S.rosc ? "ROSC" : "stopped" : "since the start") + "</small></div>" + (lv ? '<button data-cb="rosc"><b>ROSC</b><span>pulse has returned</span></button>' : S.end ? '<button data-cb="rearrest"><b>Re-arrest</b><span>same record</span></button>' : '<button data-cb="start"><b>Start</b><span>CPR on</span></button>') + '</div><div class="cb-ev">' + (S.end ? '<button data-cb="unend">Undo ' + (S.rosc ? "ROSC" : "stop") + '</button><button data-cb="reset">New event</button>' : '<button data-cb="reset" disabled>New event</button><button data-cb="stop" class="x"' + (lv ? "" : " disabled") + ">Stop event</button>") + "</div></div>" +
      '<p id="cb-next" class="cb-next t-' + n.tone + '" aria-live="polite"></p>' + rhy +
      '<div class="cb-rows">' +
      line("cb-cycle", "to rhythm check", f.paused ? "resume" : "pause", f.paused ? "Resume CPR" : "Pause CPR", f.paused ? "compressions on" : "under 10 seconds", "c" + (f.paused ? " off" : ""), lv) + '<div class="cb-bar"><i id="cb-bar"></i></div>' +
      (ox ? line("cb-epi", "not given yet", "epi", "Epinephrine " + (f.epi + 1), epiDose(), "a", lv) + shockRow(f, lv) : shockRow(f, lv) + line("cb-epi", "not given yet", "epi", "Epinephrine " + (f.epi + 1), epiDose(), "a", lv)) + "</div>" +
      (ox ? "" : '<h2>After the third shock</h2><div class="cb-chips m">' + meds(["amio", "lido"]) + "</div>") +
      '<div class="cb-met"><button class="cb-pl" data-cb="met" aria-pressed="' + on + '" aria-label="' + (on ? "Stop" : "Start") + ' the metronome"><svg viewBox="0 0 24 24" aria-hidden="true">' + (on ? '<path d="M8 6v12M16 6v12"/>' : '<path d="M8 5.500v13l11-6.500z"/>') + '</svg></button><div><b>Metronome</b><small>' + (on ? '<i class="cb-dot" style="animation-duration:' + (60 / S.bpm).toFixed(3) + 's"></i>' + (metOn() ? "Compress on each beat" : "Silent while paused") : "Raise the volume first") + '</small></div><button class="cb-st" data-cb="bpm-dn" aria-label="Slower"' + (S.bpm <= BPM[0] ? " disabled" : "") + '>−</button><output class="num">' + S.bpm + '</output><button class="cb-st" data-cb="bpm-up" aria-label="Faster"' + (S.bpm >= BPM[1] ? " disabled" : "") + ">+</button></div>" +
      '<div class="cb-more"><label class="ck cb-vo"><input type="checkbox" data-cbv="voice"' + (S.voice ? " checked" : "") + '><span>Spoken alerts: rhythm check and epinephrine</span></label>' +
      '<h2>Other drugs</h2><div class="cb-chips m">' + meds(["ca", "bic", "mg", "dex", "bol", "atr"].concat(ox ? ["amio", "lido"] : [])) + "</div>" +
      '<h2>Events</h2><div class="cb-chips e">' + EV.map(function (e) { return chip("e-" + e[0], e[1], "", lv); }).join("") + "</div>" +
      '<div class="cb-in"><label><span>EtCO₂, mmHg</span><input id="cb-co2" type="text" inputmode="numeric" autocomplete="off"></label><label><span>Diastolic BP</span><input id="cb-dbp" type="text" inputmode="numeric" autocomplete="off"></label><button data-cb="read"' + (lv ? "" : " disabled") + '>Add</button></div><div class="cb-in n"><label><span>Note, or another drug and dose</span><input autocorrect="off" id="cb-note" type="text" autocomplete="off"></label><button data-cb="note"' + (S.start ? "" : " disabled") + ">Add</button></div>" +
      '<details class="cb-ht"' + (lv ? " open" : "") + '><summary>Reversible causes</summary><div class="ht"><ul><li>Hypoxia</li><li>Hypovolemia</li><li>Hydrogen ion (acidosis)</li><li>Hypo / hyperkalemia</li><li>Hypoglycemia</li><li>Hypothermia</li></ul><ul><li>Tension pneumothorax</li><li>Tamponade</li><li>Toxins</li><li>Thrombosis, pulmonary</li><li>Thrombosis, coronary</li></ul></div></details>' +
      '<section><h2>Record</h2>' + (S.log.length ? '<p class="muted small">Tap an entry to correct its time or text.</p>' + sums(f) + '<ol class="cb-log">' + asc().reverse().map(entry).join("") + '</ol><div class="cb-act"><button class="btn" data-cb="print">Print record</button><button class="btn ghost" data-cb="copy">Copy</button><button class="btn ghost" data-cb="undo"' + (S.log.length > 1 ? "" : " disabled") + ">Undo last</button></div>" : '<p class="muted">Each action is recorded here with its time, ready to print.</p>') + "</section>" + oldView() + '<p class="muted small">Sequence and doses follow AHA/AAP PALS 2025. The record contains no name and is stored on this device only. <a href="#/pathway/cardiac-arrest">Open the pathway</a></p></div>' +
      (lv ? '<div class="cb-dock"><div><span id="cb-dk" class="num">–</span><small id="cb-dkl">to rhythm check</small></div>' + primary(n, f) + "</div>" : "") + "</div>";
  }
  function oldView() {
    var l = old(); if (!l.length) return "";
    return '<section><h2>Earlier records</h2><p class="muted small">Deleted from this device after 24 hours.</p><ul class="cb-old">' + l.map(function (x, i) { return "<li><span><b>" + new Date(x.start).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) + ", " + clock(x.start).slice(0, 5) + "</b><small>" + (x.w ? Dose.num(x.w) + " kg, " : "") + x.log.length + " entries" + (x.end ? x.rosc ? ", ROSC" : ", stopped" : ", not closed") + '</small></span><button class="link" data-cb="op-' + i + '">Print</button><button class="link" data-cb="od-' + i + '">Delete</button></li>'; }).join("") + "</ul></section>";
  }
  function sumList(f) {
    var at = function (t) { return t ? mmss((t - S.start) / 1000) : "–"; };
    return [["First rhythm", f.first ? RH[f.first] : "–"], ["Shocks", f.shocks + (f.shocks ? ", first at " + at(f.firstShock) : "")], ["Epinephrine", f.epi + (f.epi ? ", first at " + at(f.firstEpi) : "")], ["Compressions on", f.ccf == null ? "no pause logged" : f.ccf + "%, longest pause " + Math.round(f.longest) + "\u00a0s"]].concat(f.outside ? [["Outside PALS sequence", f.outside + (f.outside === 1 ? " entry" : " entries") + ", marked in the log"]] : []);
  }
  function sums(f) { return '<dl class="cb-sum">' + sumList(f).map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>"; }).join("") + "</dl>"; }
  function put(id, s) { var n = document.getElementById(id); if (n && n.textContent !== s) n.textContent = s; }
  function paint() {
    if (!S) return; var f = facts(), lv = live(), left = lv ? CYCLE - since(f.cycle) : CYCLE, over = lv && left <= 0, e = f.epiAt ? since(f.epiAt) : 0, n = next(f);
    var ct = S.end ? "–" : over ? "+" + mmss(-left) : mmss(Math.ceil(left)), cl = S.end ? "clock stopped" : over ? "past the rhythm check" : "to rhythm check";
    if (lv) {
      cue("c" + f.cycle, over, 3, 880, "Two minutes. Check rhythm."); if (f.epiAt) cue("e" + f.epiAt, e >= EPI_MIN, 2, 620, "Epinephrine is due."); if (f.kind) cue("r" + f.cycle, left <= 15 && left > 0, 1, 880, "Fifteen seconds to rhythm check.");
    }
    showBar(lv && !el, n, ct);
    if (!el || !document.getElementById("cb-cycle")) { if (!lv) stop(); return; }
    put("cb-total", mmss(since(S.start))); put("cb-cycle", ct); put("cb-cycle-l", cl); put("cb-dk", ct); put("cb-dkl", cl);
    document.getElementById("cb-bar").style.transform = "scaleX(" + Math.max(0, Math.min(1, S.end ? 0 : left / CYCLE)) + ")";
    put("cb-shock", f.shockAt ? mmss(since(f.shockAt)) : "–"); put("cb-shock-l", f.shockAt ? "since shock " + f.shocks : "no shock yet");
    put("cb-epi", f.epiAt ? mmss(e) : "–"); put("cb-epi-l", !f.epiAt ? "not given yet" : S.end ? "since dose " + f.epi : e >= EPI_MAX ? "overdue since 5:00" : e >= EPI_MIN ? "due now" : "since dose " + f.epi + ", next from 3:00");
    var c = el.firstChild.classList; c.toggle("due", !!over); c.toggle("soon", !!(lv && left > 0 && left <= 15)); c.toggle("edue", !!(lv && f.epiAt && e >= EPI_MIN));
    put("cb-next", n.txt); paintSound();
    var k = n.a + n.tone; if (k !== paint.k) { paint.k = k; var p = document.getElementById("cb-next"), d = el.querySelector(".cb-dock"), rh = document.getElementById("cb-rh"); p.className = "cb-next t-" + n.tone; rh.classList.toggle("rnow", lv && n.a === "rhythm"); if (d) { var bt = d.querySelector("button"); if (bt) bt.remove(); d.insertAdjacentHTML("beforeend", primary(n, f)); } }
  }
  function cue(k, on, n, hz, t) { if (on && !cued[k]) { cued[k] = 1; beep(n, hz); if (S.sound) say(t); } }
  // A running arrest is visible, and still alerts, from every other page.
  function showBar(on, n, ct) {
    if (!on) { if (bar) { bar.remove(); bar = null; document.body.classList.remove("cbon"); } return; }
    if (!bar) { bar = document.createElement("a"); bar.id = "cbbar"; bar.href = "#/arrest"; bar.innerHTML = '<b class="num"></b><span></span><em>Return</em>'; document.body.appendChild(bar); document.body.classList.add("cbon"); }
    var t = "Arrest " + mmss(since(S.start)), x = n.txt.split(". ")[0].replace(/\.$/, ""); if (bar.children[0].textContent !== t) bar.children[0].textContent = t; if (bar.children[1].textContent !== x) bar.children[1].textContent = x; bar.className = "t-" + n.tone;
  }
  function run() { stop(); tick = setInterval(paint, 250); }
  function render() {
    var keep = {}, a = document.activeElement && document.activeElement.id; ["cb-co2", "cb-dbp", "cb-note"].forEach(function (i) { var n = document.getElementById(i); if (n) keep[i] = n.value; });
    el.innerHTML = view(); paint.k = null; Object.keys(keep).forEach(function (i) { document.getElementById(i).value = keep[i]; }); if (a && /^cb-/.test(a) && document.getElementById(a)) document.getElementById(a).focus({ preventScroll: true });
    if (live() && !tick) run(); paint(); met();
  }
  function stop() { clearInterval(tick); tick = null; }

  /* ---------- Record on paper ---------- */
  function outcome() { return !S.end ? "CPR in progress" : S.rosc ? "ROSC at " + clock(S.end).slice(0, 5) : "Stopped at " + clock(S.end).slice(0, 5); }
  function record() {
    var d = new Date(S.start), f = facts(), w = S.w;
    return ["Arrest record, " + d.toLocaleDateString("en-GB") + ", started " + clock(S.start), "Weight: " + (w ? Dose.num(w) + " kg" + (S.src ? ", " + S.src : "") : "not entered"), "Total time: " + mmss(since(S.start)) + ". " + outcome()].concat(sumList(f).map(function (x) { return x[0] + ": " + x[1]; }), "", asc().map(function (l) { return mmss((l.t - S.start) / 1000) + "  " + clock(l.t) + "  " + l.text; })).join("\n");
  }
  function sheet() {
    if (!S || !S.start) return ""; var f = facts(), w = S.w, L = asc(), two = L.length > 16, mid = two ? Math.ceil(L.length / 2) : L.length, e = h.esc, wr = function (a, c) { return '<div class="rxw ' + (c || "") + '">' + a.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>"; };
    var tb = function (a) { return '<table><thead><tr><th>Clock</th><th>Min</th><th>Intervention</th></tr></thead><tbody>' + a.map(function (l) { return "<tr" + (/^(start|shock|epi|rosc|stop|rearrest)$/.test(l.k) ? ' class="k"' : "") + "><td>" + clock(l.t) + "</td><td>" + mmss((l.t - S.start) / 1000) + "</td><td>" + e(l.text) + "</td></tr>"; }).join("") + "</tbody></table>"; };
    return '<header><div><small>Sanad PICU</small><h1>Cardiac arrest record</h1></div><p>' + new Date(S.start).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) + "</p></header>" + wr(["Name", "MRN", "Unit and bed"]) + wr(["Witnessed: ☐ yes ☐ no", "Intubated: ☐ yes ☐ no", "Likely cause"], "x") +
      "<h2>Summary</h2><dl>" + [["CPR started", clock(S.start)], ["Total time", mmss(since(S.start)) + " min"], ["Outcome", outcome()], ["Weight", w ? Dose.num(w) + " kg" + (S.src ? ", " + S.src : "") : "not entered"]].concat(sumList(f)).map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>"; }).join("") + "</dl><h2>Event log</h2>" +
      '<div class="cbt' + (two ? " two" : "") + '">' + tb(L.slice(0, mid)) + (two ? tb(L.slice(mid)) : "") + "</div><h2>After ROSC, or at the end</h2>" + wr(["BP", "Heart rate", "SpO₂ and FiO₂", "EtCO₂", "Temperature", "Glucose", "Pupils", "Moved to"], "p") + '<div class="rxn"><span>Notes, reversible cause found, family</span></div>' + wr(["Team leader, sign", "Recorder, sign", "Date and time"], "sign") +
      "<footer>Times come from the phone or computer that ran the timer. Entries may have been corrected by the recorder. Check against the monitor before filing. Sanad PICU version " + e(APP.version) + ".</footer>";
  }

  /* ---------- Questions. A page dialog, not a browser alert: an alert would freeze the clocks and the metronome. ---------- */
  function box() { var d = document.getElementById("cbd"); if (!d) { d = document.createElement("dialog"); d.id = "cbd"; d.setAttribute("aria-labelledby", "cbd-h"); document.body.appendChild(d); d.addEventListener("close", function () { if (!d.open) ask_ = null; }); } return d; }
  function ask(o) {
    var d = box(); ask_ = o;
    d.innerHTML = '<h2 id="cbd-h">' + h.esc(o.t) + "</h2>" + (o.x ? "<p>" + h.esc(o.x) + "</p>" : "") + '<p class="num muted">Time recorded: ' + clock(o.at) + "</p>" + (o.pick ? '<div class="cbd-p">' + o.pick.concat("Other indication").map(function (q, i) { return '<button data-cb="dlg-' + i + '">' + h.esc(q) + "</button>"; }).join("") + "</div>" : "") +
      '<div class="cbd-b">' + (o.pick ? "" : '<button class="' + (o.red ? "x" : "") + '" data-cb="dlg-ok">' + h.esc(o.ok) + "</button>") + '<button class="k" data-cb="dlg-no" autofocus>' + h.esc(o.no || "Cancel") + "</button></div>";
    if (!d.open) d.showModal();
  }
  function answer(a) { var o = ask_; box().close(); if (!o || a === "no") return; if (a === "ok") o.then({ t: o.at }); else o.then({ t: o.at, why: o.pick[+a] || "other indication" }); if (el) render(); }

  function act(a) {
    var f, t, i, l, lv = live(), at = Date.now();
    if (a.indexOf("dlg-") === 0) return answer(a.slice(4));
    if (a === "met") { S.met = !S.met; audio(); render(); return; }
    if (a === "unmute") { audio(); beep(1); setTimeout(paintSound, 300); return; }
    if (a === "full") { setFull(!full); return; }
    if (a === "bpm-up" || a === "bpm-dn") { S.bpm = Math.max(BPM[0], Math.min(BPM[1], S.bpm + (a === "bpm-up" ? 5 : -5))); save(); render(); return; }
    if (a === "sound") { S.sound = !S.sound; save(); if (S.sound) beep(1); render(); return; }
    if (a.indexOf("op-") === 0) { l = old()[+a.slice(3)]; if (l) h.print(other(l, sheet)); return; }
    if (a.indexOf("od-") === 0) { i = +a.slice(3); l = old()[i]; if (l) ask({ t: "Delete this record?", x: "It cannot be recovered.", ok: "Delete", red: 1, at: l.start, then: function () { setOld(old().filter(function (x, k) { return k !== i; })); } }); return; }
    if (a === "start") { if (S.start) return; t = S.met; S = Object.assign(fresh(), { met: t, start: at, w: h.weight() || null, src: h.source(), age: h.age() }); cued = {}; log("start", "CPR started", null, { t: at }); awake(true); audio(); beep(1); run(); render(); return; }
    if (!S.start) return;
    if (a === "print") { h.print(sheet()); return; } if (a === "copy") { h.copy(record()); return; }
    if (a === "reset") { if (lv) return h.toast("Record ROSC or stop this event first"); ask({ t: "Open a new event?", x: "This record stays under Earlier records for 24 hours. Print it if it is needed for the notes.", ok: "New event", at: at, then: function () { archive(); S = fresh(); ed = null; cued = {}; awake(false); save(); } }); return; }
    if (a === "unend") { ask({ t: S.rosc ? "Remove the ROSC entry?" : "Remove the stop entry?", x: "The clock continues from the original start, as if it had not been pressed.", ok: "Remove and continue", at: S.end, then: function () { l = asc().filter(function (x) { return x.k === "rosc" || x.k === "stop"; }).pop(); if (l) drop(l); } }); return; }
    if (a === "rearrest") { if (!S.end) return; S.end = null; S.rosc = false; log("rearrest", "Re-arrest, CPR started again"); awake(true); audio(); run(); render(); return; }
    if (a === "undo") { l = asc().pop(); if (S.log.length < 2) return; ask({ t: "Remove the last entry?", x: l.text, ok: "Remove", red: 1, at: l.t, then: function () { drop(l); } }); return; }
    if (a.indexOf("ed-") === 0) { keepText(); ed = +a.slice(3); render(); return; }
    if (a === "done") { keepText(); ed = null; save(); render(); return; }
    if (a === "del") { l = S.log.find(function (x) { return x.id === ed; }); if (l) ask({ t: "Delete this entry?", x: l.text, ok: "Delete", red: 1, at: l.t, then: function () { drop(l); ed = null; } }); return; }
    if (a.indexOf("mv-") === 0) { keepText(); move(+a.slice(3)); render(); return; }
    if (a === "note") { i = document.getElementById("cb-note"); if (!i.value.trim()) return i.focus(); log("note", i.value.trim()); i.value = ""; render(); return; }
    if (!lv) return; f = facts();
    if (a === "go-rh") { l = document.getElementById("cb-rh"); l.scrollIntoView({ block: "center" }); l.querySelector("button").focus({ preventScroll: true }); return; }
    if (a === "rosc") return ask({ t: "Record ROSC?", x: "This ends the arrest clock. If the pulse is lost again, press Re-arrest.", ok: "Record ROSC", at: at, then: function (x) { finish("rosc", "ROSC", x); } });
    if (a === "stop") return ask({ t: "Stop resuscitation?", x: "This ends the event. The record is kept.", ok: "Stop event", red: 1, no: "Continue CPR", at: at, then: function (x) { finish("stop", "CPR stopped", x); } });
    var g = ARREST.guard(a, f, at);
    if (g) return ask({ t: g.t, x: g.x, pick: g.pick, ok: "Record anyway", red: 1, no: g.c ? "Continue CPR" : "Cancel", at: at, then: function (x) { put_(a, facts(), g.pick ? x : { t: x.t, dev: g.t.toLowerCase().replace(/^(pea|vf)\b/, function (q) { return q.toUpperCase(); }).replace("pulseless vt", "pulseless VT") }); } });
    if (put_(a, f, { t: at }) === false) return;
    if (navigator.vibrate) navigator.vibrate(30); render();
  }
  function finish(k, t, x) { log(k, t, null, x); S.end = x.t; S.rosc = k === "rosc"; S.met = false; if (bar) showBar(false); setFull(false, 1); save(); awake(false); }
  // Writes one entry. x.t is when the button was pressed.
  function put_(a, f, x) {
    var t, l;
    if (a.indexOf("r-") === 0) { t = a.slice(2); log("rhythm", "Rhythm: " + RH[t], t, x); }
    else if (a === "pause" && !f.paused) log("pause", "Compressions paused", null, x); else if (a === "resume" && f.paused) log("resume", "Compressions on, after " + Math.round(since(f.downAt)) + " s", null, x);
    else if (a === "shock") log("shock", "Shock " + (f.shocks + 1) + ", " + energy(f.shocks), null, x);
    else if (a === "epi") log("epi", "Epinephrine " + (f.epi + 1) + ", " + epiDose(), null, x);
    else if (a === "m-amio") { if (f.amio >= 3) { h.toast("Three amiodarone doses already recorded"); return false; } log("amio", "Amiodarone " + (f.amio + 1) + ", " + amioDose(f), null, x); }
    else if (a.indexOf("m-") === 0) { l = MED.find(function (m) { return m[0] === a.slice(2); }); log(l[0] === "lido" ? "lido" : "med", l[1] + ", " + dose(l[2]), l[0], x); }
    else if (a.indexOf("e-") === 0) { l = EV.find(function (m) { return m[0] === a.slice(2); }); log("event", l[2], l[0], x); }
    else if (a === "read") { t = [["cb-co2", "EtCO₂ ", " mmHg"], ["cb-dbp", "Diastolic BP ", " mmHg"]].map(function (q) { var n = document.getElementById(q[0]), v = parseFloat(n.value); n.value = ""; return v >= 0 && v < 300 ? q[1] + v + q[2] : ""; }).filter(Boolean); if (!t.length) { document.getElementById("cb-co2").focus(); return false; } log("event", t.join(", "), null, x); }
    else return false;
  }
  // Full screen: the clocks, the rhythm and the first-line actions only. iPhone has no full-screen call, so the page frame is hidden instead.
  function setFull(on, quiet) {
    if (full === on) return; full = on; document.body.classList.toggle("cbfull", on);
    try { if (on && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () {}); else if (!on && document.fullscreenElement) document.exitFullscreen().catch(function () {}); } catch (e) {}
    if (el && !quiet) { render(); window.scrollTo(0, 0); }
  }
  document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement && full) setFull(false); });
  document.addEventListener("change", function (e) { if (e.target.dataset && e.target.dataset.cbv === "voice") { S.voice = e.target.checked; save(); if (S.voice) say("Spoken alerts on"); } });
  function other(rec, fn) { var k = S, x; S = rec; x = fn(); S = k; return x; }
  function keepText() { var i = document.getElementById("cb-tx"), l = ed && S.log.find(function (x) { return x.id === ed; }); if (i && l && i.value.trim()) { l.text = i.value.trim(); save(); } }
  // The end of the clock follows the last ROSC or stop line, wherever it is moved.
  function sync() { var q = asc(), last = null; q.forEach(function (l) { if (l.k === "rosc" || l.k === "stop") last = l; else if (l.k === "rearrest") last = null; }); S.end = last ? last.t : null; S.rosc = !!last && last.k === "rosc"; S.start = q[0].t; save(); }
  function drop(l) { S.log = S.log.filter(function (x) { return x !== l; }); sync(); if (!S.end) { awake(true); run(); } }
  function move(s) {
    var l = S.log.find(function (x) { return x.id === ed; }), o = asc(); if (!l) return; var t = l.t + s * 1000;
    if (l.k === "start") t = Math.min(t, o[1] ? o[1].t : Date.now()); else if (l.k === "rosc" || l.k === "stop" || l.k === "rearrest") { var at = o.indexOf(l); t = Math.max(t, o[at - 1].t); t = Math.min(t, o[at + 1] ? o[at + 1].t : Date.now()); } else t = Math.min(Math.max(t, S.start), S.end && l.k !== "note" ? S.end : Date.now());
    l.t = t; sync();
  }
  return {
    // Called once when the app opens: a running event is recovered after a refresh, a crash or a closed tab.
    boot: function (helpers) { h = helpers; load(); if (S.start && S.w === undefined) { S.w = h.weight() || null; S.src = h.source(); S.age = h.age(); } save(); if (live()) { awake(true); run(); paint(); } },
    mount: function (node) { el = node; ed = null; showBar(false); render(); if (live()) { run(); awake(true); } },
    // A running arrest keeps its beat and its alerts while the team opens another page. Otherwise leaving the page is silence.
    unmount: function () { setFull(false, 1); el = null; if (S && S.met && !live()) { S.met = false; met(); } if (!live()) stop(); else paint(); },
    act: act, sheet: function () { return S && h ? sheet() : ""; },
    running: function () { if (!S) load(); return live(); },
    locked: function () { return live() ? { w: S.w } : null; },
    // Weight is fixed while the event runs. A correction is deliberate and becomes part of the record.
    correct: function (w, src, age) { if (!live()) return; if (w && w !== S.w) log("note", S.w ? "Weight corrected from " + Dose.num(S.w) + " to " + Dose.num(w) + " kg" + (src ? ", " + src : "") + ". Later doses use the new weight" : "Weight set, " + Dose.num(w) + " kg" + (src ? ", " + src : "")); if (w) { S.w = w; S.src = src; } S.age = age; save(); }
  };
})();
