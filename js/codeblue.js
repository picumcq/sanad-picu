"use strict";
/* Arrest timer, metronome and record. The record is the only source: counts, clocks and the next step are all worked out
   from it, so a corrected or deleted line corrects everything else. Clocks come from timestamps, so a locked screen or a
   reload does not lose time. No name or MRN is stored: those lines are printed blank. */
var CodeBlue = (function () {
  var KEY = APP.store + ".arrest2", S = null, tick = null, el = null, ctx = null, lock = null, cued = {}, h = null, ed = null;
  var CYCLE = 120, EPI_MIN = 180, EPI_MAX = 300, BPM = [100, 120], RH = { vf: "VF", pvt: "Pulseless VT", pea: "PEA", asy: "Asystole" };
  function fresh() { return { start: null, end: null, rosc: false, sound: true, bpm: S && S.bpm || 110, log: [], n: 0 }; }
  function load() { try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {} if (!S || !S.log || (S.start && !S.end && Date.now() - S.start > 6 * 36e5)) S = fresh(); S.met = false; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function mmss(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function clock(t) { return new Date(t).toLocaleTimeString("en-GB"); }
  function now() { return S.end || Date.now(); }
  function since(t) { return t ? (now() - t) / 1000 : 0; }
  function asc() { return S.log.slice().sort(function (a, b) { return a.t - b.t || a.id - b.id; }); }
  function log(k, text, v) { S.log.push({ id: ++S.n, t: Date.now(), k: k, text: text, v: v }); save(); }
  // Everything the page shows, read from the record.
  function facts() {
    var f = { shocks: 0, epi: 0, amio: 0, lido: 0, epiAt: null, shockAt: null, cycle: null, rh: null, first: null, kind: null, wait: false, paused: false, pauses: 0, longest: 0, off: 0, arrest: 0, firstShock: null, firstEpi: null }, on = null, down = null;
    asc().forEach(function (l) {
      var k = l.k;
      if (k === "start" || k === "rearrest") { f.cycle = l.t; on = l.t; down = null; f.paused = false; f.rh = f.kind = null; f.wait = false; }
      else if (k === "rhythm") { f.cycle = l.t; f.rh = l.v; f.first = f.first || l.v; f.kind = l.v === "vf" || l.v === "pvt" ? "s" : "n"; f.wait = f.kind === "s"; }
      else if (k === "shock") { f.shocks++; f.cycle = f.shockAt = l.t; f.firstShock = f.firstShock || l.t; f.kind = "s"; f.wait = false; }
      else if (k === "epi") { f.epi++; f.epiAt = l.t; f.firstEpi = f.firstEpi || l.t; }
      else if (k === "amio") f.amio++; else if (k === "lido") f.lido++;
      else if (k === "pause" && down == null && on != null) { down = l.t; f.paused = true; }
      else if ((k === "resume" || k === "rosc" || k === "stop") && down != null) { gap(l.t); down = null; f.paused = false; }
      if ((k === "rosc" || k === "stop") && on != null) { f.arrest += (l.t - on) / 1000; on = null; }
    });
    function gap(t) { var d = (t - down) / 1000; f.pauses++; f.off += d; f.longest = Math.max(f.longest, d); f.downAt = null; }
    if (down != null) { f.downAt = down; f.off += (now() - down) / 1000; f.longest = Math.max(f.longest, (now() - down) / 1000); f.pauses++; }
    if (on != null) f.arrest += (now() - on) / 1000;
    f.ccf = f.pauses && f.arrest > 0 ? Math.round(100 * (1 - Math.min(f.off, f.arrest) / f.arrest)) : null;
    return f;
  }

  /* ---------- Sound ---------- */
  function audio() { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); } catch (e) {} return ctx; }
  function tone(t, hz, len, vol) { var o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = hz; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + len + 0.02); }
  function beep(n, hz) {
    if (!S.sound) return;
    if (audio()) for (var i = 0; i < n; i++) tone(ctx.currentTime + 0.02 + i * 0.28, hz || 880, 0.2, 0.4);
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
  }
  // Metronome: beats are booked a little ahead on the audio clock, so a busy page cannot make them uneven.
  var beat = { id: null, next: 0 };
  function metOn() { return S.met && !S.end && !(S.start && facts().paused); }
  function met() {
    var on = metOn(); if (!on || beat.id) { if (!on) { clearInterval(beat.id); beat.id = null; } return; }
    if (!audio()) return; beat.next = ctx.currentTime + 0.06;
    beat.id = setInterval(function () { if (beat.next < ctx.currentTime - 0.2) beat.next = ctx.currentTime + 0.03; while (beat.next < ctx.currentTime + (document.hidden ? 1.6 : 0.15)) { tone(beat.next, 1250, 0.045, 0.55); beat.next += 60 / S.bpm; } }, 40);
  }
  function awake(on) { try { if (on && navigator.wakeLock) navigator.wakeLock.request("screen").then(function (l) { lock = l; }, function () {}); else if (lock) { lock.release(); lock = null; } } catch (e) {} }

  /* ---------- Doses: from the emergency sheet table ---------- */
  function energy(n) { var w = h.weight(); if (!w) return n === 0 ? "2 J/kg" : n === 1 ? "4 J/kg" : "4–10 J/kg"; var e = PICUCalc.shockEnergy(w); return n === 0 ? e.defibFirst + " J" : n === 1 || e.defibMax === e.defibSecond ? e.defibSecond + " J" : e.defibSecond + "–" + e.defibMax + " J"; }
  function row(name) { var r = RESUS[0].rows.concat(RESUS[1].rows).find(function (r) { return r.name === name; }); r = Dose.neoRow(r, h.age && h.age()); return r; }
  function dose(name, max) {
    var r = row(name), w = h.weight(); if (!w) return r.d + " " + r.unit + "/kg";
    var b = Dose.bolus(max ? Object.assign({}, r, { max: max }) : r, r.d, w), v = r.unit !== "mL" && b.volume != null && !/dilute/.test(r.concName || "") ? " = " + Dose.num(b.volume) + " mL" : "";
    return Dose.num(b.amount) + " " + r.unit + v;
  }
  var MED = [["amio", "Amiodarone", "Amiodarone IV/IO"], ["lido", "Lidocaine", "Lidocaine IV/IO"], ["ca", "Calcium gluconate", "Calcium gluconate 10%", "hyperkalemia, hypocalcemia"], ["bic", "Bicarbonate", "Sodium bicarbonate 8.4%", "hyperkalemia, Na-channel toxin"], ["mg", "Magnesium", "Magnesium sulfate", "torsades"], ["atr", "Atropine", "Atropine IV/IO", "bradycardia"], ["dex", "10% dextrose", "10% dextrose", "hypoglycemia"], ["bol", "Fluid bolus", "Fluid bolus", "10 mL/kg"]];
  var EV = [["acc", "IV / IO access", "IV / IO access"], ["ett", "Intubated", "Tracheal intubation, position confirmed by capnography"], ["sga", "Supraglottic airway", "Supraglottic airway placed"], ["swap", "New compressor", "Compressor changed"], ["team", "Team arrived", "Arrest team arrived"], ["gas", "Gas / labs", "Blood gas and laboratory tests sent"], ["echo", "Echo", "Echo during pulse check"], ["ptx", "Chest decompression", "Pleural decompression performed"], ["blood", "RBC transfusion", "Red blood cells given"], ["open", "Resternotomy", "Resternotomy performed"], ["ecls", "ECMO called", "ECMO team called"], ["ecmo", "On ECMO", "ECMO flow started"], ["fam", "Family informed", "Family informed"]];
  function epiDose() { return dose("Epinephrine IV/IO"); }
  function amioDose(f) { return dose("Amiodarone IV/IO", f.amio ? 150 : 0); }

  function next(f) {
    if (S.end) return S.rosc ? "ROSC. Avoid hypotension, hyperthermia and hyperoxia." : "Stopped.";
    if (!S.start) return "Start CPR, then press Start.";
    if (f.paused) return "Compressions paused " + mmss(since(f.downAt)) + ". Resume within 10 seconds.";
    if (!f.kind) return "Attach the monitor and select the rhythm.";
    var left = CYCLE - since(f.cycle);
    if (f.wait) return "Shock now, " + energy(f.shocks) + ". Resume CPR immediately.";
    if (left <= 0) return "2 minutes complete. Check rhythm and change compressor.";
    if (left <= 15) return "Prepare: pulse check, next compressor, charge" + (f.kind === "s" ? " to " + energy(f.shocks) : " if needed") + ".";
    var due = f.epiAt && since(f.epiAt) >= EPI_MIN;
    if (f.kind === "s") {
      if (f.shocks >= 2 && !f.epi) return "Give epinephrine now.";
      if (f.shocks >= 3 && !f.amio && !f.lido) return "Give amiodarone or lidocaine.";
      if (due) return "Epinephrine is due.";
      return f.shocks < 2 ? "CPR. Obtain IV or IO access." : "CPR. Identify reversible causes.";
    }
    if (!f.epi) return "Give epinephrine now.";
    return due ? "Epinephrine is due." : "CPR. Identify reversible causes.";
  }

  /* ---------- Page ---------- */
  function line(id, lab, act, main, sub, cls, live) { return '<div class="cb-r ' + cls + '"><div><span id="' + id + '" class="num">–</span><small id="' + id + '-l">' + lab + '</small></div><button data-cb="' + act + '"' + (live ? "" : " disabled") + "><b>" + main + "</b><span>" + sub + "</span></button></div>"; }
  function chip(act, main, sub, live) { return '<button data-cb="' + act + '"' + (live ? "" : " disabled") + "><b>" + main + "</b>" + (sub ? "<span>" + sub + "</span>" : "") + "</button>"; }
  function entry(l) {
    var at = mmss((l.t - S.start) / 1000);
    if (ed !== l.id) return '<li><button data-cb="ed-' + l.id + '" aria-label="Correct this entry"><span class="num">' + at + '</span><span class="num">' + clock(l.t).slice(0, 5) + "</span><span>" + h.esc(l.text) + "</span></button></li>";
    return '<li class="on"><p class="num" id="cb-et">' + at + " min, " + clock(l.t) + '</p><input id="cb-tx" type="text" value="' + h.esc(l.text).replace(/"/g, "&quot;") + '" aria-label="Event description"><div class="cb-ed"><button data-cb="mv--60">−1 min</button><button data-cb="mv--10">−10 s</button><button data-cb="mv-10">+10 s</button>' + (l.k === "start" ? "" : '<button data-cb="del" class="x">Delete</button>') + '<button data-cb="done" class="ok">Done</button></div></li>';
  }
  function view() {
    var f = facts(), live = !!(S.start && !S.end), w = h.weight(), on = S.met;
    return '<div class="cb' + (live ? " live" : "") + '"><div class="cb-head"><div><h1>Arrest</h1><button class="link" data-act="patient">' + (w ? Dose.num(w) + " kg" : "Set weight for doses") + '</button></div><button class="ib" data-cb="sound" aria-pressed="' + S.sound + '">' + (S.sound ? "Alerts on" : "Alerts off") + "</button></div>" +
      '<div class="cb-top"><div class="cb-r t"><div><span id="cb-total" class="num">0:00</span><small id="cb-total-l">' + (S.end ? S.rosc ? "ROSC" : "stopped" : "since the start") + "</small></div>" + (live ? '<button data-cb="rosc"><b>ROSC</b><span>ends the timer</span></button>' : S.end ? '<button data-cb="rearrest"><b>Re-arrest</b><span>same record</span></button>' : '<button data-cb="start"><b>Start</b><span>CPR on</span></button>') + '</div><div class="cb-ev"><button data-cb="reset"' + (S.start ? "" : " disabled") + '>New event</button><button data-cb="stop" class="x"' + (live ? "" : " disabled") + ">Stop event</button></div></div>" +
      '<div class="cb-met"><button class="cb-pl" data-cb="met" aria-pressed="' + on + '" aria-label="' + (on ? "Stop" : "Start") + ' the metronome"><svg viewBox="0 0 24 24" aria-hidden="true">' + (on ? '<path d="M8 6v12M16 6v12"/>' : '<path d="M8 5.500v13l11-6.500z"/>') + '</svg></button><div><b>Metronome</b><small>' + (on ? '<i class="cb-dot" style="animation-duration:' + (60 / S.bpm).toFixed(3) + 's"></i>' + (metOn() ? "Compress on each beat" : "Silent while paused") : "Turn off silent mode") + '</small></div><button class="cb-st" data-cb="bpm-dn" aria-label="Slower"' + (S.bpm <= BPM[0] ? " disabled" : "") + '>−</button><output class="num">' + S.bpm + '</output><button class="cb-st" data-cb="bpm-up" aria-label="Faster"' + (S.bpm >= BPM[1] ? " disabled" : "") + ">+</button></div>" +
      '<p id="cb-next" class="cb-next" aria-live="polite"></p>' +
      '<div class="cb-rows">' +
      line("cb-cycle", "to rhythm check", f.paused ? "resume" : "pause", f.paused ? "Resume CPR" : "Pause CPR", f.paused ? "compressions on" : "under 10 seconds", "c" + (f.paused ? " off" : ""), live) + '<div class="cb-bar"><i id="cb-bar"></i></div>' +
      line("cb-shock", "no shock yet", "shock", "Shock " + (f.shocks + 1), energy(f.shocks), "d", live) + line("cb-epi", "not given yet", "epi", "Epinephrine " + (f.epi + 1), epiDose(), "a", live) + "</div>" +
      '<fieldset class="cb-rh"' + (live ? "" : " disabled") + "><legend>Rhythm at this check</legend>" + Object.keys(RH).map(function (k) { return '<button data-cb="r-' + k + '" aria-pressed="' + (f.rh === k) + '">' + (k === "pvt" ? "pVT" : RH[k]) + "</button>"; }).join("") + "</fieldset>" +
      '<h2>Other drugs</h2><div class="cb-chips m">' + MED.map(function (m) { return chip("m-" + m[0], m[1] + (m[0] === "amio" && f.amio ? " " + (f.amio + 1) : ""), m[0] === "amio" ? f.amio >= 3 ? "3 doses given" : amioDose(f) : dose(m[2]) + (m[3] && m[0] !== "bol" ? "<em>" + m[3] + "</em>" : ""), live); }).join("") + "</div>" +
      '<h2>Events</h2><div class="cb-chips e">' + EV.map(function (e) { return chip("e-" + e[0], e[1], "", live); }).join("") + "</div>" +
      '<div class="cb-in"><label><span>EtCO₂, mmHg</span><input id="cb-co2" type="text" inputmode="numeric" autocomplete="off"></label><label><span>Diastolic BP</span><input id="cb-dbp" type="text" inputmode="numeric" autocomplete="off"></label><button data-cb="read"' + (live ? "" : " disabled") + '>Add</button></div><div class="cb-in n"><label><span>Note, or another drug and dose</span><input id="cb-note" type="text" autocomplete="off"></label><button data-cb="note"' + (S.start ? "" : " disabled") + ">Add</button></div>" +
      '<details class="cb-ht"' + (live ? " open" : "") + '><summary>Reversible causes</summary><div class="ht"><ul><li>Hypoxia</li><li>Hypovolemia</li><li>Hydrogen ion (acidosis)</li><li>Hypo / hyperkalemia</li><li>Hypoglycemia</li><li>Hypothermia</li></ul><ul><li>Tension pneumothorax</li><li>Tamponade</li><li>Toxins</li><li>Thrombosis, pulmonary</li><li>Thrombosis, coronary</li></ul></div></details>' +
      '<section><h2>Record</h2>' + (S.log.length ? '<p class="muted small">Tap an entry to correct its time or text.</p>' + sums(f) + '<ol class="cb-log">' + asc().reverse().map(entry).join("") + '</ol><div class="cb-act"><button class="btn" data-cb="print">Print record</button><button class="btn ghost" data-cb="copy">Copy</button><button class="btn ghost" data-cb="undo"' + (S.log.length > 1 ? "" : " disabled") + ">Undo last</button></div>" : '<p class="muted">Each action is recorded here with its time, ready to print.</p>') + '</section><p class="muted small">Sequence and doses follow AHA/AAP PALS 2025. <a href="#/pathway/cardiac-arrest">Open the pathway</a></p></div>';
  }
  function sumList(f) {
    var at = function (t) { return t ? mmss((t - S.start) / 1000) : "–"; };
    return [["First rhythm", f.first ? RH[f.first] : "–"], ["Shocks", f.shocks + (f.shocks ? ", first at " + at(f.firstShock) : "")], ["Epinephrine", f.epi + (f.epi ? ", first at " + at(f.firstEpi) : "")], ["Compressions on", f.ccf == null ? "no pause logged" : f.ccf + "%, longest pause " + Math.round(f.longest) + "\u00a0s"]];
  }
  function sums(f) { return '<dl class="cb-sum">' + sumList(f).map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>"; }).join("") + "</dl>"; }
  function put(id, s) { var n = document.getElementById(id); if (n && n.textContent !== s) n.textContent = s; }
  function paint() {
    if (!el || !document.getElementById("cb-cycle")) return stop();
    var f = facts(), live = S.start && !S.end, left = live ? CYCLE - since(f.cycle) : CYCLE, over = live && left <= 0, e = f.epiAt ? since(f.epiAt) : 0;
    put("cb-total", mmss(since(S.start))); put("cb-cycle", S.end ? "–" : over ? "+" + mmss(-left) : mmss(Math.ceil(left))); put("cb-cycle-l", S.end ? "clock stopped" : over ? "past the rhythm check" : "to rhythm check");
    document.getElementById("cb-bar").style.transform = "scaleX(" + Math.max(0, Math.min(1, S.end ? 0 : left / CYCLE)) + ")";
    put("cb-shock", f.shockAt ? mmss(since(f.shockAt)) : "–"); put("cb-shock-l", f.shockAt ? "since shock " + f.shocks : "no shock yet");
    put("cb-epi", f.epiAt ? mmss(e) : "–"); put("cb-epi-l", !f.epiAt ? "not given yet" : S.end ? "since dose " + f.epi : e >= EPI_MAX ? "overdue since 5:00" : e >= EPI_MIN ? "due now" : "since dose " + f.epi + ", next from 3:00");
    el.firstChild.classList.toggle("due", !!over); el.firstChild.classList.toggle("edue", !!(live && f.epiAt && e >= EPI_MIN));
    put("cb-next", next(f));
    if (live) cue("c" + f.cycle, over, 3, 880); if (live && f.epiAt) cue("e" + f.epiAt, e >= EPI_MIN, 2, 620); if (live && f.kind) cue("r" + f.cycle, left <= 15 && left > 0, 1, 880);
  }
  function cue(k, on, n, hz) { if (on && !cued[k]) { cued[k] = 1; beep(n, hz); } }
  function render() {
    var keep = {}, a = document.activeElement && document.activeElement.id; ["cb-co2", "cb-dbp", "cb-note"].forEach(function (i) { var n = document.getElementById(i); if (n) keep[i] = n.value; });
    el.innerHTML = view(); Object.keys(keep).forEach(function (i) { document.getElementById(i).value = keep[i]; }); if (a && /^cb-/.test(a) && document.getElementById(a)) document.getElementById(a).focus({ preventScroll: true });
    paint(); met();
  }
  function stop() { clearInterval(tick); tick = null; }

  /* ---------- Record on paper ---------- */
  function outcome() { return !S.end ? "CPR in progress" : S.rosc ? "ROSC at " + clock(S.end).slice(0, 5) : "Stopped at " + clock(S.end).slice(0, 5); }
  function record() {
    var d = new Date(S.start), f = facts(), w = h.weight();
    return ["Arrest record, " + d.toLocaleDateString("en-GB") + ", started " + clock(S.start), "Weight: " + (w ? Dose.num(w) + " kg" : "not entered"), "Total time: " + mmss(since(S.start)) + ". " + outcome()].concat(sumList(f).map(function (x) { return x[0] + ": " + x[1]; }), "", asc().map(function (l) { return mmss((l.t - S.start) / 1000) + "  " + clock(l.t) + "  " + l.text; })).join("\n");
  }
  function sheet() {
    if (!S || !S.start) return ""; var f = facts(), w = h.weight(), L = asc(), two = L.length > 16, mid = two ? Math.ceil(L.length / 2) : L.length, e = h.esc, wr = function (a, c) { return '<div class="rxw ' + (c || "") + '">' + a.map(function (x) { return "<span>" + x + "</span>"; }).join("") + "</div>"; };
    var tb = function (a) { return '<table><thead><tr><th>Clock</th><th>Min</th><th>Intervention</th></tr></thead><tbody>' + a.map(function (l) { return "<tr" + (/^(start|shock|epi|rosc|stop|rearrest)$/.test(l.k) ? ' class="k"' : "") + "><td>" + clock(l.t) + "</td><td>" + mmss((l.t - S.start) / 1000) + "</td><td>" + e(l.text) + "</td></tr>"; }).join("") + "</tbody></table>"; };
    return '<header><div><small>Sanad PICU</small><h1>Cardiac arrest record</h1></div><p>' + new Date(S.start).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) + "</p></header>" + wr(["Name", "MRN", "Unit and bed"]) + wr(["Witnessed: ☐ yes ☐ no", "Intubated: ☐ yes ☐ no", "Likely cause"], "x") +
      "<h2>Summary</h2><dl>" + [["CPR started", clock(S.start)], ["Total time", mmss(since(S.start)) + " min"], ["Outcome", outcome()], ["Weight", w ? Dose.num(w) + " kg" : "not entered"]].concat(sumList(f)).map(function (x) { return "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>"; }).join("") + "</dl><h2>Event log</h2>" +
      '<div class="cbt' + (two ? " two" : "") + '">' + tb(L.slice(0, mid)) + (two ? tb(L.slice(mid)) : "") + "</div><h2>After ROSC, or at the end</h2>" + wr(["BP", "Heart rate", "SpO₂ and FiO₂", "EtCO₂", "Temperature", "Glucose", "Pupils", "Moved to"], "p") + '<div class="rxn"><span>Notes, reversible cause found, family</span></div>' + wr(["Team leader, sign", "Recorder, sign", "Date and time"], "sign") +
      "<footer>Times come from the phone or computer that ran the timer. Entries may have been corrected by the recorder. Check against the monitor before filing. Sanad PICU version " + e(APP.version) + ".</footer>";
  }

  function act(a) {
    var f, t, i, l, live = S.start && !S.end;
    if (a === "met") { S.met = !S.met; audio(); render(); return; }
    if (a === "bpm-up" || a === "bpm-dn") { S.bpm = Math.max(BPM[0], Math.min(BPM[1], S.bpm + (a === "bpm-up" ? 5 : -5))); save(); render(); return; }
    if (a === "sound") { S.sound = !S.sound; save(); if (S.sound) beep(1); render(); return; }
    if (a === "start") { if (S.start) return; t = S.met; S = Object.assign(fresh(), { sound: S.sound, met: t, start: Date.now() }); cued = {}; log("start", "CPR started"); S.start = S.log[0].t; save(); awake(true); beep(1); render(); return; }
    if (!S.start) return;
    if (a === "print") { h.print(sheet()); return; } if (a === "copy") { h.copy(record()); return; }
    if (a === "reset") { if (!confirm((live ? "This event is still running. " : "") + "Clear this record and open a new event? Print or copy it first if it is needed.")) return; t = S.sound; S = fresh(); S.sound = t; ed = null; cued = {}; awake(false); save(); render(); return; }
    if (a === "rearrest") { if (!S.end) return; S.end = null; S.rosc = false; log("rearrest", "Re-arrest, CPR started again"); awake(true); render(); return; }
    if (a === "undo") { l = asc().pop(); if (S.log.length < 2 || !confirm("Remove the last entry? " + l.text)) return; drop(l); render(); return; }
    if (a.indexOf("ed-") === 0) { keepText(); ed = +a.slice(3); render(); return; }
    if (a === "done") { keepText(); ed = null; save(); render(); return; }
    if (a === "del") { l = S.log.find(function (x) { return x.id === ed; }); if (l && confirm("Delete this entry? " + l.text)) { drop(l); ed = null; } render(); return; }
    if (a.indexOf("mv-") === 0) { keepText(); move(+a.slice(3)); render(); return; }
    if (a === "note") { i = document.getElementById("cb-note"); if (!i.value.trim()) return i.focus(); log("note", i.value.trim()); i.value = ""; render(); return; }
    if (!live) return; f = facts();
    if (a.indexOf("r-") === 0) { t = a.slice(2); log("rhythm", "Rhythm: " + RH[t], t); }
    else if (a === "pause" && !f.paused) log("pause", "Compressions paused"); else if (a === "resume" && f.paused) log("resume", "Compressions on, after " + Math.round(since(f.downAt)) + " s");
    else if (a === "shock") log("shock", "Shock " + (f.shocks + 1) + ", " + energy(f.shocks));
    else if (a === "epi") log("epi", "Epinephrine " + (f.epi + 1) + ", " + epiDose());
    else if (a === "m-amio") { if (f.amio >= 3) return h.toast("Three amiodarone doses already recorded"); log("amio", "Amiodarone " + (f.amio + 1) + ", " + amioDose(f)); }
    else if (a.indexOf("m-") === 0) { l = MED.find(function (m) { return m[0] === a.slice(2); }); log(l[0] === "lido" ? "lido" : "med", l[1] + ", " + dose(l[2])); }
    else if (a.indexOf("e-") === 0) { l = EV.find(function (m) { return m[0] === a.slice(2); }); log("event", l[2]); }
    else if (a === "read") { t = [["cb-co2", "EtCO₂ ", " mmHg"], ["cb-dbp", "Diastolic BP ", " mmHg"]].map(function (q) { var n = document.getElementById(q[0]), v = parseFloat(n.value); n.value = ""; return v >= 0 && v < 300 ? q[1] + v + q[2] : ""; }).filter(Boolean); if (!t.length) return document.getElementById("cb-co2").focus(); log("event", t.join(", ")); }
    else if (a === "rosc") { log("rosc", "ROSC"); S.end = S.log[S.log.length - 1].t; S.rosc = true; S.met = false; save(); awake(false); }
    else if (a === "stop") { if (!confirm("Stop this event? The record is kept.")) return; log("stop", "CPR stopped"); S.end = S.log[S.log.length - 1].t; S.met = false; save(); awake(false); }
    else return;
    if (navigator.vibrate) navigator.vibrate(30); render();
  }
  function keepText() { var i = document.getElementById("cb-tx"), l = ed && S.log.find(function (x) { return x.id === ed; }); if (i && l && i.value.trim()) { l.text = i.value.trim(); save(); } }
  // The end of the clock follows the last ROSC or stop line, wherever it is moved.
  function sync() { var q = asc(), last = null; q.forEach(function (l) { if (l.k === "rosc" || l.k === "stop") last = l; else if (l.k === "rearrest") last = null; }); S.end = last ? last.t : null; S.rosc = !!last && last.k === "rosc"; S.start = q[0].t; save(); }
  function drop(l) { S.log = S.log.filter(function (x) { return x !== l; }); sync(); if (!S.end) awake(true); }
  function move(s) {
    var l = S.log.find(function (x) { return x.id === ed; }), o = asc(); if (!l) return; var t = l.t + s * 1000;
    if (l.k === "start") t = Math.min(t, o[1] ? o[1].t : Date.now()); else if (l.k === "rosc" || l.k === "stop" || l.k === "rearrest") { var at = o.indexOf(l); t = Math.max(t, o[at - 1].t); t = Math.min(t, o[at + 1] ? o[at + 1].t : Date.now()); } else t = Math.min(Math.max(t, S.start), S.end && l.k !== "note" ? S.end : Date.now());
    l.t = t; sync();
  }
  return {
    mount: function (node, helpers) { h = helpers; el = node; ed = null; if (!S) load(); render(); stop(); tick = setInterval(paint, 250); if (S.start && !S.end) awake(true); },
    // A running arrest keeps its beat while the team opens the drug sheet. Otherwise leaving the page is silence.
    unmount: function () { stop(); el = null; if (S && S.met && !(S.start && !S.end)) { S.met = false; met(); } },
    act: act, sheet: function () { return S && h ? sheet() : ""; },
    running: function () { if (!S) load(); return !!(S.start && !S.end); }
  };
})();
