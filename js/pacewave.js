"use strict";
/* Temporary pacing: the external generator and each of its functions, connection and threshold tests, and the common faults.
   Strips are simulated on true ECG paper from the event times written in each panel. The arterial line is computed from the same beats, so a spike without
   capture gives no pressure wave. AP, VP: atrial or ventricular pacing. AS, VS: atrial or ventricular sensing. */
var PACEWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, box = Z.box, dot = Z.dot, arr = Z.arr, badge = Z.badge, svg = Z.svg, W = 332, X0 = 4;
  function f1(v) { return v.toFixed(1); }
  function halo(s) { return s.replace('style="', 'stroke-width="3.2" stroke-linejoin="round" style="paint-order:stroke;stroke:' + Q.b + ";"); }
  function rng(a, step, n) { var l = [], i; for (i = 0; i < n; i++) l.push(a + i * step); return l; }
  function ev(ts, k) { return ts.map(function (t) { return [t, k]; }); }
  var NB = { pr: 110, qt: 270, d: 64, tw: 26, r: 0.8 }, JB = { p: 0, qt: 270, d: 64, tw: 26, r: 0.8 }, WB = { p: 0, wide: 1, d: 124, r: 0.72, t: -0.28, qt: 330, tw: 32 };
  /* o.e events [ms, kind]: N conducted sinus beat, J narrow QRS without a P, W wide escape or ectopic beat, P sinus P wave, R retrograde P,
     A atrial spike with capture, a atrial spike without, V ventricular spike with capture, v ventricular spike without. */
  function strip(y, o) {
    var ms = o.ms || 2800, px = W / ms, u = W / (ms / 40), up = o.up || 11, dn = o.dn || 5, top = y + (o.t ? 17 : 3), H = (up + dn) * u, base = top + up * u, k = u * 10, X = function (t) { return X0 + t * px; }, s = "", i, m, t, beats = [], ps = [], ej = [], sp = [], mk = [];
    o.e.forEach(function (e) {
      var c = e[1]; t = e[0];
      if (c === "N") { beats.push([t, NB]); ej.push([t, 1]); mk.push([t - 118, "AS"], [t, "VS"]); }
      if (c === "J") { beats.push([t, JB]); ej.push([t, 1]); mk.push([t, "VS"]); }
      if (c === "W") { beats.push([t, WB]); ej.push([t, 0.85]); mk.push([t, "VS"]); }
      if (c === "P") { ps.push([t, 0.14]); mk.push([t, "AS"]); }
      if (c === "p") ps.push([t, 0.14]);
      if (c === "R") { ps.push([t, -0.13]); mk.push([t, "AS"]); }
      if (c === "r") ps.push([t, -0.13]);
      if (c === "A") { ps.push([t + 34, 0.14]); sp.push([t, "A"]); mk.push([t, "AP"]); }
      if (c === "a") { sp.push([t, "A"]); mk.push([t, "AP"]); }
      if (c === "V") { beats.push([t + 68, WB]); ej.push([t + 40, e[2] || 0]); sp.push([t, "V"]); mk.push([t, "VP"]); }
      if (c === "v") { sp.push([t, "V"]); mk.push([t, "VP"]); }
    });
    var atr = ps.map(function (q) { return q[0]; }), sum = ECGWAVE.sum(beats), vn = ECGWAVE.vn;
    function f(x) {
      var v = 0, j; for (j = 0; j < ps.length; j++) { var z = (x - ps[j][0]) / 16; if (z * z < 18) v += ps[j][1] * Math.exp(-z * z / 2); }
      if (o.vf && x > o.vf) return Math.min(1, (x - o.vf) / 90) * ((0.3 + 0.26 * vn(x / 380 + 3)) * Math.sin(2 * Math.PI * x / 178 + 2.9 * vn(x / 210)) + 0.17 * Math.sin(2 * Math.PI * x / 121 + 3 * vn(x / 180 + 40)));
      if (o.fl && x > o.fl[0] && x < o.fl[1]) { var w = x / o.fl[2] * 2 * Math.PI; v += 0.12 * (Math.sin(w) + 0.42 * Math.sin(2 * w + 0.15) + 0.2 * Math.sin(3 * w + 0.3)); }
      if (o.nz && x > o.nz[0] && x < o.nz[1]) v += 0.16 * vn(x / 7) + 0.12 * vn(x / 13 + 9);
      return v + sum(x) + 0.018 * vn(x / 760) + 0.006 * vn(x / 9.5 + 90);
    }
    /* paper */
    var a = "", b = ""; for (i = 1; i * u < W - 0.1; i++) { var ln = "M" + (X0 + i * u).toFixed(2) + " " + f1(top) + "v" + f1(H); if (i % 5) a += ln; else b += ln; } for (i = 1; i < up + dn; i++) { ln = "M" + X0 + " " + (top + i * u).toFixed(2) + "h" + W; if (i % 5) a += ln; else b += ln; }
    if (o.t) s += tx(X0, y + 11, o.t, o.tc || Q.k, "start", 11.5, 1); if (o.r) s += tx(X0 + W, y + 11, o.r, Q.m, "end", 10.5);
    s += '<rect x="' + X0 + '" y="' + f1(top) + '" width="' + W + '" height="' + f1(H) + '" rx="2" style="fill:var(--ec-paper)"/>' + pth(a, "var(--ec-fine)", 0.45) + pth(b, "var(--ec-bold)", 0.75);
    (o.hot || []).forEach(function (h) { s += '<rect x="' + f1(X(h[0])) + '" y="' + f1(top) + '" width="' + f1((h[1] - h[0]) * px) + '" height="' + f1(H) + '" style="fill:' + Q.h + '" opacity=".24"/>'; });
    var d = [], st = 3; for (m = 0; m <= ms; m += st) d.push([X(m), base - f(m) * k]); s += pth(VENTWAVE.slim(d, 0.06).map(function (q, n) { return (n ? "L" : "M") + f1(q[0]) + " " + f1(q[1]); }).join(""), "var(--ec-ink)", 1.3);
    sp.forEach(function (q) { var hi = (o.big && q[0] > o.big ? 1.02 : q[1] === "V" ? 0.92 : 0.62) * k; s += pth("M" + f1(X(q[0])) + " " + f1(base + 3) + "V" + f1(base - hi), q[1] === "V" ? Q.a : Q.d, 2.2); });
    y = top + H;
    if (o.mk !== 0) { (o.mk || []).forEach(function (q) { mk.push(q); }); mk.filter(function (q) { return q[0] > 0 && q[0] < ms && !(o.hide && o.hide(q)); }).forEach(function (q) { var c = q[1] === "AP" ? Q.d : q[1] === "VP" ? Q.a : q[2] || Q.m; s += pth("M" + f1(X(q[0])) + " " + f1(y + 2) + "v4", c, 1.6) + tx(X(q[0]), y + (q[1][0] === "A" ? 15.5 : 26), q[1], c, "middle", 10, 1); }); y += 29; }
    if (o.art !== 0) {
      var AH = o.ah || 40, p = 32, P = [], E = ej.slice().sort(function (g, h) { return g[0] - h[0]; }).filter(function (q) { return !(o.vf && q[0] > o.vf); }), last = (E[0] ? E[0][0] : 0) - 480, w8 = E.map(function (q) { var gap = Math.min(1500, q[0] - last), kick = atr.some(function (z) { return q[0] - z > 40 && q[0] - z < 260; }); last = q[0]; return [q[0] + 60, (q[1] || 1) * (kick ? 1 : 0.8) * Math.min(1.35, 0.35 + 0.65 * gap / 500)]; });
      for (m = -1600; m <= ms; m += 4) { var qin = 0; w8.forEach(function (q) { var z = m - q[0]; if (z > 0 && z < 150) qin += q[1] * Math.sin(Math.PI * z / 150); }); if (m < 60 && o.pre !== 0) { var zz = ((m - w8[0][0]) % 500 + 500) % 500; if (m < w8[0][0] && zz < 150) qin += 0.95 * Math.sin(Math.PI * zz / 150); } p += 4 * (qin * 0.62 - (p - 12) / 420); if (m >= 0 && m % 8 === 0) P.push([X(m), p]); }
      s += tx(X0, y + 9, "Arterial pressure", Q.k, "start", 10.5); y += 13; s += box(X0, y, W, AH, 4, Q.s) + pth(P.map(function (q, n) { return (n ? "L" : "M") + f1(q[0]) + " " + f1(y + AH - 3 - Math.max(0, Math.min(1, (q[1] - 14) / 82)) * (AH - 6)); }).join(""), Q.a, 1.7) + ""; y += AH + 4;
    }
    (o.b || []).forEach(function (q) { s += badge(X(q[0]), base - q[1] * k, q[2]); });
    if (o.x) s += o.x(X, base, k, top, H);
    return [y, s];
  }
  function one(o, label) { var r = strip(0, o); return svg(Math.ceil(r[0] + 2), r[1], label); }
  function stack(l, label) { var y = 0, s = ""; l.forEach(function (o) { var r = strip(y, o); y = r[0] + 7; s += r[1]; }); return svg(Math.ceil(y), s, label); }

  var C = {
    front: { chip: "All controls", h: "Dual-chamber external generator", m: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], n: ["**Connectors:** atrial cable, usually blue. Ventricular cable, usually white.", "**Pace and sense lights:** one pair for each chamber.", "**Mode:** chamber paced, chamber sensed, response.", "**Rate:** the lowest rate the generator allows.", "**Output, mA:** current of each spike, set for each chamber.", "**Sensitivity, mV:** smallest signal that is detected, set for each chamber.", "**AV delay:** interval from the atrial event to the ventricular spike.", "**PVARP and upper rate:** limit how fast the ventricle follows the atrium.", "**Rapid atrial pacing:** short bursts for reentrant atrial tachycardia.", "**Lock:** prevents accidental changes.", "**Pause:** stops pacing while the key is held.", "**Emergency:** asynchronous pacing at maximum output.", "**Battery:** replace at the first low-battery warning."], no: "Power-on values are adult values. Program the generator before connecting the child.", x: "Generic layout with example settings for an infant. Key names and position differ between models." },
    lights: { chip: "Lights", h: "Reading the pace and sense lights", m: [], n: ["**Pace light:** a spike was delivered. It does not prove capture.", "**Sense light:** an intrinsic signal was detected, and pacing was inhibited.", "Compare the lights with the **arterial waveform**, not with the ECG rate alone."], d: "Sense light flashing without a QRS complex: oversensing. Pace light flashing on top of intrinsic beats: undersensing." },
    rate: { chip: "Rate", h: "Lower rate, and how a sensed beat resets it", m: [1, 2, 3], n: ["**Paced interval** = 60,000 ÷ rate. At 120/min the generator waits 500 ms.", "**An intrinsic beat** is sensed: the spike is inhibited and the timer restarts.", "**The next spike** follows 500 ms after the sensed beat."], d: "Pace at a rate that gives the best arterial pressure for age. Backup only: set at least 20/min below the intrinsic rate." },
    ma: { chip: "Output, mA", h: "Current against the capture threshold", m: [1, 2, 3, 4], n: ["**Below threshold:** a spike without capture.", "**Threshold:** lowest current with capture of every beat, here 6 mA. No safety margin.", "**At least twice the threshold:** the working setting, here 12 mA.", "**Excessive:** diaphragmatic stimulation, and faster fibrosis at the wire."], d: "Usual maximum: 20 mA atrial, 25 mA ventricular.", no: "Threshold above 10 mA: the wire is likely to fail. Arrange alternative pacing." },
    mv: { chip: "Sensitivity, mV", h: "A lower number is more sensitive", m: [1, 2, 3], n: ["**Too high, 8 mV:** the 5 mV QRS is not detected. The generator paces regardless: undersensing.", "**Correct, 2.5 mV:** half of the sensing threshold. Only the QRS is detected.", "**Too low, 0.8 mV:** T wave and muscle signals are detected. Pacing is inhibited: oversensing."], d: "Undersensing: reduce the mV value. Oversensing: increase the mV value.", x: "Ventricular wire signal with a QRS of 5 mV." },
    av: { chip: "AV delay", h: "Time for atrial contraction to fill the ventricle", m: [1, 2, 3], n: ["**Too short:** the ventricle contracts before atrial emptying is complete.", "**Usual range in children: 100–140 ms.**", "**Too long:** late filling is lost, and at high rates P waves are no longer tracked."], d: "Adjust in steps of 10–20 ms and keep the value with the highest arterial pressure. Shorten it at rates above 140–150/min.", x: "DDD. Example of an individual response." },
    tarp: { chip: "PVARP, upper rate", h: "How fast the ventricle can follow the atrium", m: [1, 2], n: ["**PVARP:** atrial signals after a ventricular beat are ignored, so a retrograde P wave cannot start a tachycardia.", "**AV delay + PVARP** is the total atrial refractory period. Tracking limit = 60,000 ÷ total, in ms. Above it every second P wave is blocked."], d: "Infant with a sinus rate of 180/min: the total must be below 330 ms. Shorten the PVARP, then the AV delay.", no: "PVARP too short: pacemaker-mediated tachycardia. PVARP too long: sudden 2:1 block and a halved rate." },
    pause: { chip: "Pause", h: "Looking for the underlying rhythm", m: [1, 2], n: ["**Key held:** no spikes. The intrinsic rhythm appears, here complete AV block with a slow escape rhythm.", "**Key released:** pacing resumes at once."], d: "Watch the arterial waveform. Release immediately if the pressure falls. A gradual reduction of the rate is safer than a pause.", no: "Do not disconnect the cable to test the rhythm. Pacing suppresses the escape rhythm: asystole can follow." },
    emer: { chip: "Emergency key", h: "Asynchronous pacing at maximum output", m: [1, 2], n: ["**Loss of pacing:** no ventricular output.", "**Emergency key:** DOO. Both chambers are paced at a fixed rate and maximum output; nothing is sensed."], d: "Use for asystole, loss of capture or inhibition by interference. Then confirm a pulse, find the fault and return to a demand mode.", no: "Check the rate after pressing: it can be an adult value. With an intrinsic rhythm, asynchronous spikes can fall on the T wave and cause ventricular fibrillation." },
    rap: { chip: "Rapid atrial pacing", h: "Terminating a reentrant atrial tachycardia", m: [1, 2, 3], n: ["**Atrial flutter.**", "**Burst:** atrial pacing 10–20/min faster than the atrial rate, for seconds. Repeat faster if unsuccessful.", "**Abrupt stop:** sinus rhythm returns."], d: "Cardiologist or electrophysiologist, defibrillator at the bedside. Confirm that only the atrium is captured.", no: "Never through the ventricular wires: ventricular fibrillation. Not effective in JET or ectopic atrial tachycardia." },

    wires: { chip: "Wires", h: "Which wire is which", m: [1, 2, 3], n: ["**Atrial wires** leave the skin on the **right** of the sternum.", "**Ventricular wires** leave on the **left**.", "**Unused ends:** insulate each pair separately, label and secure it."], d: "Confirm with the operation note and the labels. The side is reversed in dextrocardia or situs inversus.", no: "Bare ends conduct directly to the myocardium. Wear gloves, and keep mains-powered equipment and fluids away." },
    circ: { chip: "Connection", h: "Bipolar, reversed, unipolar", m: [1, 2, 3], n: ["**Bipolar:** both wires on the heart. The negative pole stimulates.", "**Reversed polarity:** exchange the two wires. The other wire becomes the stimulating pole and may have a lower threshold.", "**Unipolar rescue:** working epicardial wire to negative, a skin or subcutaneous electrode to positive."], d: "One wire broken or not capturing: reverse polarity first, then unipolar." },
    mode: { chip: "Mode", h: "AAI, VVI or DDD", m: [], n: ["**AAI:** sinus or slow junctional bradycardia with intact AV conduction. Keeps the normal QRS.", "**VVI:** AV block without reliable atrial wires, or backup. No AV synchrony.", "**DDD:** AV block with working atrial and ventricular wires. The ventricle follows the atrium.", "**DDI or VVI** in atrial flutter or fibrillation, to prevent tracking.", "**DOO or VOO:** emergency, or surgical diathermy in a pacing-dependent child."], no: "No AAI in high-grade AV block. No asynchronous mode when there is an intrinsic rhythm." },
    capt: { chip: "Capture test", h: "Lowest output that captures every beat", m: [1, 2, 3], n: ["Pace **10–20/min above** the intrinsic rate. Lower the output step by step.", "**Capture lost** at 5 mA: spike without QRS and without an arterial wave. Increase the output at once.", "**Threshold is 6 mA.** Set at least twice: 12 mA."], d: "Test the ventricular wire first. Hold each step for several beats.", no: "Without an escape rhythm: experienced operator, transcutaneous pads applied, hand on the output control. Not in an unstable child." },
    senst: { chip: "Sensing test", h: "Highest mV value that still detects every beat", m: [1, 2, 3], n: ["Set the rate **20/min below** the intrinsic rate and the output to the minimum, 0.1 mA. Raise the mV value step by step.", "**Sensing lost** at 6 mV: the pace light starts to flash.", "Reduce until every beat is sensed again. **Threshold is 5 mV.** Set half: 2.5 mV."], d: "Then restore rate and output. Repeat for the atrial wire.", no: "Only with an adequate intrinsic rhythm. Ventricular threshold below 2 mV, or atrial below 1 mV: sensing is unreliable." },

    noout: { chip: "No spike", h: "Failure to pace", m: [1, 2], n: ["**No spike** although the rate is below the set rate.", "**Slow escape rhythm:** falling arterial pressure."], d: "Emergency key. Follow the circuit from the skin to the generator: wire, cable, connector, battery, mode. Replace the cable, then the generator. Sense light flashing: treat as oversensing." },
    nocap: { chip: "No capture", h: "Failure to capture", m: [1, 2], n: ["**Spike without a QRS complex** and without an arterial wave.", "**Escape beat.**"], d: "Maximum output. Check connections. Reverse polarity, then unipolar. Correct hypoxia, acidosis and potassium. Echo for effusion. Persistent: transcutaneous pacing and epinephrine infusion.", no: "The monitor can count spikes as QRS complexes. Trust the arterial waveform or the pulse oximeter." },
    under: { chip: "Undersensing", h: "Spikes ignore the intrinsic rhythm", m: [1, 2, 3], n: ["**Spikes at a fixed rate** among intrinsic beats.", "**Spike on the T wave.**", "**Ventricular fibrillation.**"], d: "Reduce the mV value. Check connections, reverse polarity. Adequate intrinsic rhythm: reduce the rate or stop pacing.", no: "Ventricular fibrillation: pause or disconnect the generator, defibrillate, CPR. Correct sensing before pacing again." },
    over: { chip: "Oversensing", h: "Pacing inhibited by another signal", m: [1, 2], n: ["**Muscle activity** is read as QRS complexes: the sense light flashes and spikes stop.", "**Pacing resumes** when the interference ends."], d: "Pacing-dependent: emergency key or asynchronous mode at once. Then increase the mV value. Treat shivering, remove the source, check for a loose or broken wire." },
    cross: { chip: "Crosstalk", h: "The atrial spike inhibits the ventricle", m: [1, 2], n: ["**The atrial spike** is sensed by the ventricular wire.", "**No ventricular spike:** P waves without QRS complexes."], d: "Asynchronous mode if there is no output. Reduce the atrial output, increase the ventricular mV value, or change to VVI." },
    pmt: { chip: "Pacemaker tachycardia", h: "Endless loop in DDD", m: [1, 2, 3], n: ["**Ventricular ectopic beat.**", "**Retrograde P wave** is sensed after the PVARP has ended.", "**Paced ventricle** conducts back to the atrium: wide complex tachycardia near the upper rate."], d: "Press pause, or change to VVI: the loop stops. Then lengthen the PVARP, or use DDI.", no: "No change with pause: treat as ventricular tachycardia." },
    track: { chip: "Atrial tachycardia tracked", h: "The ventricle follows flutter in DDD", m: [1, 2], n: ["**Atrial flutter** is sensed.", "**Fast ventricular pacing** up to the upper rate."], d: "Change to VVI or DDI. Then treat the flutter: rapid atrial pacing or cardioversion.", no: "In sinus tachycardia fast pacing is correct. Treat the cause, not the generator." },
    upper: { chip: "Sudden half rate", h: "2:1 block at the tracking limit", m: [1, 2], n: ["**Sinus rate rises** above the tracking limit.", "**Every second P wave** falls in the PVARP and is not followed: the paced rate halves."], d: "Shorten the PVARP and the AV delay, and raise the upper rate. Treat fever, pain and hypovolemia.", x: "AV delay 120 ms and PVARP 280 ms: limit 150/min." }
  };
  var P = {};

  /* ---------- the generator ---------- */
  var BODY = "#22303f", SCR = "#dfeee6", INK = "#13241c", KEY = "#3d4f61", LT = "#eef3f8";
  function wt(x, y, s, a, z, b, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || "middle") + '" font-size="' + (z || 10.5) + '"' + (b ? ' font-weight="700"' : "") + ' style="fill:' + (c || LT) + '">' + s + "</text>"; }
  function rr(x, y, w, h, r, f, s, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" style="fill:' + f + ";stroke:" + (s || "none") + '" stroke-width="' + (sw || 1) + '"/>'; }
  function led(x, y, c, on) { return '<circle cx="' + x + '" cy="' + y + '" r="5" style="fill:' + (on ? c : "#0f1822") + ";stroke:" + (on ? "#fff" : "#5d7084") + '" stroke-width="1"/>'; }
  function knob(x, y, r, deg) { var t = "", i, a = deg * Math.PI / 180; for (i = 0; i < 24; i++) { var q = i * Math.PI / 12; t += "M" + f1(x + Math.cos(q) * r) + " " + f1(y + Math.sin(q) * r) + "L" + f1(x + Math.cos(q) * (r - 3)) + " " + f1(y + Math.sin(q) * (r - 3)); } return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:#5a6d80;stroke:#0f1822" stroke-width="1.5"/>' + pth(t, "#22303f", 1.2) + '<circle cx="' + x + '" cy="' + y + '" r="' + (r - 6) + '" style="fill:#76899c"/>' + pth("M" + f1(x + Math.cos(a) * 3) + " " + f1(y + Math.sin(a) * 3) + "L" + f1(x + Math.cos(a) * (r - 4)) + " " + f1(y + Math.sin(a) * (r - 4)), "#fff", 2.4); }
  P.front = function () {
    var s = rr(34, 26, 272, 424, 20, BODY, Q.k, 1.5);
    /* sockets and cables */
    s += pth("M104 0V18", "#3f8fd6", 7) + pth("M236 0V18", "#cfd8e1", 7) + rr(84, 14, 40, 22, 5, "#2f7fc4", "#0f1822", 1.2) + rr(216, 14, 40, 22, 5, "#e8edf2", "#0f1822", 1.2) + wt(104, 29.5, "A", "middle", 12, 1) + wt(236, 29.5, "V", "middle", 12, 1, INK);
    /* lights */
    s += wt(74, 60, "PACE", "middle", 10, 1) + led(104, 56, "#ffb84d", 1) + led(236, 56, "#ffb84d", 1) + wt(74, 78, "SENSE", "middle", 10, 1) + led(104, 74, "#4fe0a4", 0) + led(236, 74, "#4fe0a4", 0);
    /* upper screen */
    s += rr(52, 92, 236, 76, 7, SCR, "#0f1822", 1.5) + wt(64, 114, "DDD", "start", 19, 1, INK) + wt(276, 113, "130 /min", "end", 19, 1, INK) + pth("M60 122H280", "#a9c2b4", 1) + wt(64, 139, "A output", "start", 11, 0, INK) + wt(162, 139, "10 mA", "end", 12, 1, INK) + wt(178, 139, "V output", "start", 11, 0, INK) + wt(276, 139, "10 mA", "end", 12, 1, INK);
    s += rr(64, 149, 22, 11, 2, "none", INK, 1.3) + rr(86, 152, 2.5, 5, 1, INK) + rr(66, 151, 5.2, 7, 1, INK) + rr(72.4, 151, 5.2, 7, 1, INK) + rr(78.8, 151, 5.2, 7, 1, INK) + pth("M264 154V151a4 4 0 0 1 8 0V154", INK, 1.6) + rr(262, 154, 12, 8, 1.5, INK);
    /* knobs */
    s += knob(92, 199, 19, -60) + knob(170, 199, 19, -110) + knob(248, 199, 19, -110) + wt(92, 230, "RATE") + wt(170, 230, "A mA") + wt(248, 230, "V mA");
    /* lower screen */
    s += rr(52, 242, 236, 104, 7, SCR, "#0f1822", 1.5);
    [["Sensitivity A", "0.5 mV"], ["Sensitivity V", "2.0 mV"], ["AV delay", "110 ms"], ["PVARP", "200 ms"], ["Upper rate", "190 /min"], ["Rapid atrial pacing", "off"]].forEach(function (r, i) { s += wt(82, 259 + i * 16, r[0], "start", 11, 0, INK) + wt(262, 259 + i * 16, r[1], "end", 11.5, 1, INK); });
    s += '<path d="M60 251.500L66 255L60 258.500Z" style="fill:' + INK + '"/>';
    /* keys */
    s += rr(52, 360, 72, 30, 7, KEY, "#0f1822", 1.2) + wt(88, 379, "ON / OFF", "middle", 11, 1) + rr(134, 360, 72, 30, 7, KEY, "#0f1822", 1.2) + wt(170, 379, "LOCK", "middle", 11, 1) + rr(216, 360, 72, 30, 7, KEY, "#0f1822", 1.2) + wt(252, 379, "PAUSE", "middle", 11, 1) + rr(52, 402, 154, 34, 8, "#c4162f", "#0f1822", 1.4) + wt(129, 423, "EMERGENCY", "middle", 13, 1) + rr(216, 402, 72, 34, 7, "#16212c", "#5d7084", 1.2) + wt(252, 423, "BATTERY", "middle", 11, 1);
    [[142, 25, 1], [142, 65, 2], [116, 108, 3], [58, 190, 4], [209, 199, 5], [70, 271, 6], [70, 287, 7], [70, 311, 8], [70, 335, 9], [208, 362, 10], [290, 362, 11], [208, 404, 12], [290, 404, 13]].forEach(function (b) { s += badge(b[0], b[1], b[2]); });
    return svg(456, s, "Front panel of a dual-chamber external pacemaker: connectors, pace and sense lights, mode and rate, output controls, sensitivity, AV delay, PVARP, upper rate, rapid atrial pacing, lock, pause, emergency and battery");
  };
  P.lights = function () {
    var R = [["Pacing with capture", 1, 0, "Arterial wave after every flash", Q.g], ["Intrinsic rhythm sensed", 0, 1, "Pacing inhibited: correct", Q.g], ["Failure to capture", 1, 0, "Flash without an arterial wave", Q.a], ["Undersensing", 1, 0, "Flashes among intrinsic beats", Q.a], ["Oversensing", 0, 1, "Flashes without a QRS complex", Q.a], ["Failure to pace", 0, 0, "Rate below the set rate", Q.a]], s = tx(24, 12, "Pace", Q.m, "middle", 10.5) + tx(62, 12, "Sense", Q.m, "middle", 10.5);
    R.forEach(function (r, i) { var y = 34 + i * 38; if (i) s += pth("M4 " + (y - 19) + "H336", Q.l, 1); s += rr(8, y - 12, 70, 24, 6, BODY) + led(24, y, "#ffb84d", r[1]) + led(62, y, "#4fe0a4", r[2]) + (r[1] ? '<circle cx="24" cy="' + y + '" r="9" style="fill:#ffb84d" opacity=".28"/>' : "") + (r[2] ? '<circle cx="62" cy="' + y + '" r="9" style="fill:#4fe0a4" opacity=".28"/>' : "") + tx(92, y - 2, r[0], r[4], "start", 12, 1) + tx(92, y + 12, r[3], Q.k, "start", 11); });
    return svg(250, s, "Six patterns of the pace and sense lights: capture, sensing, failure to capture, undersensing, oversensing and failure to pace");
  };
  P.rate = function () { return one({ ms: 2900, t: "VVI 120/min", r: "25 mm/s · 10 mm/mV", e: ev([150, 650, 1150], "V").concat([[1420, "J"]], ev([1920, 2420], "V")), hide: function (q) { return q[1] === "AS"; }, b: [[1325, 0.95, 2], [2035, 0.98, 3]], x: function (X, b, k, top) { function br(a, z, t) { var y = top + 9; return pth("M" + f1(X(a)) + " " + (y + 5) + "V" + y + "H" + f1(X(z)) + "V" + (y + 5), Q.v, 1.6) + halo(tx((X(a) + X(z)) / 2, y + 13, t, Q.v, "middle", 10.5, 1)).replace(Q.b, "var(--ec-paper)"); } return br(150, 650, "500 ms") + br(1420, 1920, "500 ms") + badge(X(400), top + 32, 1); } }, "Ventricular pacing at 120 per minute. An intrinsic beat is sensed, inhibits the next spike and restarts the 500 ms timer"); };
  P.ma = function () {
    var Y = function (v) { return 176 - v * 6.4; }, D = [[58, 4, Q.m, "4", 1, "No capture"], [136, 6, Q.h, "6", 2, "Threshold"], [214, 12, Q.g, "12", 3, "Set here"], [292, 22, Q.a, "22", 4, "Excessive"]], s = "";
    [0, 5, 10, 15, 20, 25].forEach(function (v) { s += pth("M30 " + f1(Y(v)) + "H334", Q.l, 1) + tx(25, Y(v) + 4, v, Q.m, "end", 10.5); }); s += tx(2, 9, "mA", Q.m, "start", 10.5);
    D.forEach(function (d) { s += box(d[0] - 20, Y(d[1]), 40, d[1] * 6.4, 5, d[2]) + tx(d[0], Y(Math.max(6, d[1])) - 6, d[3] + " mA", Q.k, "middle", 12, 1) + tx(d[0], 193, d[5], Q.k, "middle", 11, 1) + badge(d[0], Y(0) - 13, d[4]); });
    s += pth("M30 " + f1(Y(6)) + "H334", Q.a, 1.6, 'stroke-dasharray="5 4"') + pth("M46 24H70", Q.a, 1.6, 'stroke-dasharray="5 4"') + halo(tx(76, 28, "capture threshold, 6 mA", Q.a, "start", 11, 1));
    return svg(200, s, "Output of 4 mA does not capture, 6 mA is the capture threshold, 12 mA is the working setting, 22 mA is excessive");
  };
  P.mv = function () {
    var Y = function (v) { return 168 - v * 16.5; }, s = "", i, X = function (t) { return 30 + t * 206 / 2400; }, d = "", m, vn = ECGWAVE.vn;
    function g(x, c, w, a) { var z = (x - c) / w; return z * z > 30 ? 0 : a * Math.exp(-z * z / 2); }
    [0, 2, 4, 6, 8].forEach(function (v) { s += tx(24, Y(v) + 4, v, Q.m, "end", 10.5); }); s += tx(4, 12, "mV", Q.m, "start", 10.5) + pth("M30 " + Y(0) + "H236", Q.l, 1);
    for (m = 0; m <= 2400; m += 4) { var v = 0.16 * vn(m / 11) + 0.1 * vn(m / 23 + 5); [320, 920, 1520, 2120].forEach(function (r) { v += g(m, r, 13, 5) + g(m, r + 210, 40, 1.25) + g(m, r - 120, 22, 0.45); }); if (m > 1180 && m < 1400) v += 0.55 + 0.55 * vn(m / 9); d += (m ? "L" : "M") + f1(X(m)) + " " + f1(Y(Math.max(0, v))); }
    s += pth(d, Q.k, 1.7);
    [[8, Q.a, "8 mV", "undersensing", 1], [2.5, Q.g, "2.5 mV", "correct", 2], [0.8, Q.t || Q.h, "0.8 mV", "oversensing", 3]].forEach(function (l) { var y = Y(l[0]); s += pth("M30 " + f1(y) + "H240", l[1], 2, 'stroke-dasharray="6 4"') + badge(252, y, l[4]) + tx(265, y - 1, l[2], l[1], "start", 11.5, 1) + tx(265, y + 11, l[3], l[1], "start", 10.5); });
    s += halo(tx(X(320) + 8, Y(5) + 6, "QRS 5 mV", Q.k, "start", 10.5, 1)) + halo(tx(X(1290), Y(1.9), "muscle", Q.m, "middle", 10.5)) + halo(tx(X(530), Y(1.6), "T", Q.m, "middle", 10.5));
    return svg(182, s, "Signal of the ventricular wire with three sensitivity levels: 8 mV misses the QRS, 2.5 mV detects only the QRS, 0.8 mV also detects T waves and muscle activity");
  };
  P.av = function () {
    var e = []; [[100, 50, 0.72], [600, 50, 0.72], [1100, 110, 1.05], [1600, 110, 1.05], [2100, 230, 0.8], [2600, 230, 0.8]].forEach(function (q) { e.push([q[0], "A"], [q[0] + q[1], "V", q[2]]); });
    return one({ ms: 3100, t: "DDD 120/min", r: "25 mm/s · 10 mm/mV", ah: 46, e: e, hot: [[1040, 2040]], x: function (X, b, k, top) { return [[550, "50 ms", 1], [1540, "110 ms", 2], [2560, "230 ms", 3]].map(function (q) { return halo(tx(X(q[0]) + 8, top + 13, q[1], Q.v, "middle", 11.5, 1)).replace(Q.b, "var(--ec-paper)") + badge(X(q[0]) - 26, top + 9, q[2]); }).join(""); } }, "Sequential pacing with AV delays of 50, 110 and 230 ms. The arterial pressure is highest at 110 ms");
  };
  P.tarp = function () {
    var s = tx(4, 13, "One cycle at 150/min, 400 ms", Q.k, "start", 11.5, 1), x = 14, k = 0.76; // px per ms
    s += box(x, 40, 110 * k, 26, 5, Q.d) + tx(x + 55 * k, 57, "AV 110", Q.b, "middle", 11.5, 1) + box(x + 110 * k, 40, 200 * k, 26, 5, Q.v) + tx(x + 210 * k, 57, "PVARP 200", Q.b, "middle", 11.5, 1) + box(x + 310 * k, 40, 90 * k, 26, 5, Q.g) + tx(x + 355 * k, 57, "sensing", Q.b, "middle", 11, 1);
    s += pth("M" + x + " 34V24M" + f1(x + 110 * k) + " 34V24", Q.k, 1.6) + tx(x, 34, "", Q.k) + halo(tx(x + 12, 32, "atrium", Q.k, "start", 10.5)) + halo(tx(x + 110 * k + 6, 32, "ventricle", Q.k, "start", 10.5)) + badge(x + 292 * k, 34, 1);
    s += pth("M" + x + " 72V78H" + f1(x + 310 * k) + "V72", Q.k, 1.4) + tx(x + 155 * k, 92, "total 310 ms: tracks up to 193/min", Q.k, "middle", 11.5, 1);
    s += tx(4, 120, "AV + PVARP", Q.m, "start", 10.5) + tx(336, 120, "Tracking limit", Q.m, "end", 10.5) + badge(170, 117, 2);
    [[100, 150, Q.g], [110, 200, Q.g], [120, 280, Q.a]].forEach(function (r, i) { var t = r[0] + r[1], y = 130 + i * 27; s += box(104, y, r[0] * 0.4, 18, 3, Q.d) + box(104 + r[0] * 0.4, y, r[1] * 0.4, 18, 3, Q.v) + tx(4, y + 13.5, r[0] + " + " + r[1], Q.k, "start", 12, 1) + tx(336, y + 13.5, Math.floor(60000 / t) + "/min", r[2], "end", 13, 1); });
    return svg(214, s, "Timing cycle: AV delay 110 ms and PVARP 200 ms give a total of 310 ms and a tracking limit of 193 per minute. 250 ms allows 240 per minute, 400 ms only 150 per minute");
  };
  P.pause = function () { return one({ ms: 3400, t: "Pause key", r: "held for 1.7 s", e: rng(50, 430, 8).map(function (t) { return [t, "p"]; }).concat(ev([120, 620, 1120], "V"), ev([1960], "W"), ev([3020], "V")), hot: [[1300, 2960]], b: [[1560, 0.8, 1], [3150, 0.92, 2]] }, "Pacing stops while the pause key is held. P waves continue without conduction and a slow wide escape beat appears. Pacing resumes on release"); };
  P.emer = function () { var e = rng(50, 430, 4).map(function (t) { return [t, "p"]; }).concat([[120, "V"], [560, "v"], [1000, "v"]]); rng(1560, 460, 4).forEach(function (t) { e.push([t, "A"], [t + 110, "V"]); }); return one({ ms: 3200, t: "Emergency key", r: "DOO, 130/min", big: 1500, e: e, hot: [[480, 1480]], b: [[780, 0.8, 1], [1500, 0.92, 2]] }, "Loss of ventricular capture, then asynchronous pacing of both chambers at maximum output restores the arterial pressure"); };
  P.rap = function () { var e = ev([210, 610, 1010], "J").concat(ev(rng(1130, 188, 6), "a"), ev([1420, 1900], "J"), ev([2820, 3300], "N")); return one({ ms: 3600, t: "Rapid atrial pacing", r: "flutter 300, burst 320/min", e: e, fl: [0, 1130, 200], hide: function (q) { return q[1] !== "AP"; }, hot: [[1100, 2200]], b: [[420, 0.85, 1], [1650, 0.95, 2], [2480, 0.7, 3]] }, "Atrial flutter, a burst of rapid atrial pacing, an abrupt stop, then sinus rhythm"); };

  /* ---------- connection and tests ---------- */
  /* the heart is a cut-out of a medical illustration (credit on the figure set); wires, skin and connectors are drawn over it */
  function heart(x, y, w) { return '<image href="img/ph-heart.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + f1(w * 819 / 700) + '"/>'; }
  function wire(d, c) { return pth(d, "#17212c", 4.4, 'stroke-linecap="round"') + pth(d, c, 2.9, 'stroke-linecap="round"') + pth(d, "#fff", 0.8, 'opacity=".6" stroke-linecap="round"'); }
  function lead(x, y, c, hot) { return (hot ? '<circle cx="' + x + '" cy="' + y + '" r="11" style="fill:' + c + '" opacity=".3"/><circle cx="' + x + '" cy="' + y + '" r="11" style="fill:none;stroke:#fff" stroke-width="1.2"/>' : "") + '<circle cx="' + x + '" cy="' + y + '" r="5" style="fill:#e8edf3;stroke:#17212c" stroke-width="1.2"/><circle cx="' + x + '" cy="' + y + '" r="2.7" style="fill:' + c + '"/>'; }
  function onh(x, y, s, z) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (z || 12) + '" font-weight="700" stroke-width="3" stroke-linejoin="round" style="fill:#fff;paint-order:stroke;stroke:#3a1712">' + s + "</text>"; }
  function skin(x, y, w, h) {
    var a = f1(y + h * 0.56), b = f1(y + h * 0.86), e = 'M' + x + " ", z = "H" + (x + w);
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="4" style="fill:#efd6a4"/>' + pth(e + f1(y + h * 0.2) + z + "M" + x + " " + f1(y + h * 0.38) + z, "#d9b674", 0.8, 'opacity=".55"') + '<path d="' + e + a + z + "V" + b + "H" + x + 'Z" style="fill:#dfa08a"/><path d="' + e + b + z + "V" + f1(y + h - 3) + "q0 3 -4 3H" + (x + 4) + 'q-4 0 -4 -3Z" style="fill:#a9634b"/>';
  }
  function cap(x, y, w, s, c) { return rr(x, y, w, 24, 6, "#22303f", "#0f1822", 1.2) + rr(x + 3, y + 3, w - 6, 5, 2.5, "#4b5e72") + '<rect x="' + x + '" y="' + (y + 19) + '" width="' + w + '" height="5" rx="2.500" style="fill:' + c + '"/>' + wt(x + w / 2, y + 16.5, s, "middle", 10.5, 1, "#fff"); }
  P.wires = function () {
    var A = Q.d, V = Q.a, s = heart(100, 2, 183);
    s += skin(4, 226, 332, 30) + pth("M170 226V256", "#17212c", 1.3, 'stroke-dasharray="4 3"') + wt(170, 277, "Midline", "middle", 11, 1, Q.k);
    s += wire("M128 122C112 158 78 176 74 226V286", A) + wire("M133 141C120 172 92 188 88 226V286", A) + wire("M176 164C196 200 250 196 254 230V286", V) + wire("M196 160C214 188 264 186 268 230V286", V);
    s += lead(128, 122, A) + lead(133, 141, A) + lead(176, 164, V) + lead(196, 160, V);
    s += cap(50, 284, 62, "Atrial", A) + cap(222, 284, 78, "Ventricular", V);
    s += onh(140, 104, "RA") + onh(180, 132, "RV") + tx(4, 16, "Patient’s right", Q.k, "start", 11.5, 1) + tx(336, 16, "Patient’s left", Q.k, "end", 11.5, 1) + tx(8, 219, "Skin", Q.k, "start", 11, 1);
    s += badge(62, 196, 1) + badge(276, 200, 2) + badge(318, 296, 3);
    return svg(312, s, "Heart from the front. Two atrial wires are fixed to the right atrium and leave the skin on the patient's right. Two ventricular wires are fixed to the right ventricle and leave on the patient's left. Each pair ends in a labeled insulated connector");
  };
  P.circ = function () {
    var s = "", N = Q.v, O = Q.h, GR = "#8b98a6";
    [["Bipolar", 0], ["Reversed polarity", 1], ["Unipolar rescue", 2]].forEach(function (r, i) {
      var y = i * 118, a = y + 48, b = y + 78, e1 = [282, y + 68], e2 = [272, y + 90], c = r[1];
      if (i) s += pth("M4 " + (y - 3) + "H336", Q.l, 1);
      s += tx(4, y + 14, r[0], Q.k, "start", 12.5, 1) + badge(326, y + 14, i + 1) + heart(236, y + 4, 92);
      /* ventricular terminals of the generator */
      s += rr(4, y + 26, 84, 74, 9, BODY, "#0f1822", 1.4) + rr(8, y + 30, 76, 5, 2.5, "#4b5e72") + wt(30, y + 62, "V", "middle", 17, 1, "#fff") + wt(30, y + 76, "output", "middle", 10.5, 0, "#d5dee8");
      [[a, N, "−"], [b, O, "+"]].forEach(function (t) { s += '<circle cx="74" cy="' + t[0] + '" r="12" style="fill:#0f1822"/><circle cx="74" cy="' + t[0] + '" r="10" style="fill:' + t[1] + ';stroke:#e8edf3" stroke-width="1.3"/>' + wt(74, t[0] + 5, t[2], "middle", 15, 1, "#fff"); });
      if (c === 0) s += wire("M86 " + a + "C150 " + a + " 200 " + (y + 50) + " " + e1[0] + " " + e1[1], N) + wire("M86 " + b + "C150 " + b + " 200 " + (y + 98) + " " + e2[0] + " " + e2[1], O) + lead(e2[0], e2[1], O) + lead(e1[0], e1[1], N, 1);
      if (c === 1) s += wire("M86 " + b + "C120 " + b + " 122 " + a + " 160 " + a + "S230 " + (y + 54) + " " + e1[0] + " " + e1[1], O) + wire("M86 " + a + "C120 " + a + " 122 " + (b + 6) + " 160 " + (b + 8) + "S230 " + (y + 96) + " " + e2[0] + " " + e2[1], N) + lead(e1[0], e1[1], O) + lead(e2[0], e2[1], N, 1);
      if (c === 2) s += wire("M86 " + a + "C150 " + a + " 200 " + (y + 50) + " " + e1[0] + " " + e1[1], N) + skin(126, y + 80, 62, 20) + wire("M86 " + b + "C104 " + b + " 104 " + (y + 106) + " 126 " + (y + 106) + "S146 " + (y + 98) + " 154 " + (y + 90), O) + lead(154, y + 89, O) + wire("M" + e2[0] + " " + e2[1] + "C250 " + (y + 98) + " 232 " + (y + 98) + " 214 " + (y + 92), GR) + lead(e2[0], e2[1], GR) + lead(e1[0], e1[1], N, 1);
      s += tx(172, y + 40, "wire 1", Q.k, "middle", 11, 1) + (c === 2 ? tx(157, y + 74, "skin", Q.k, "middle", 11, 1) + tx(212, y + 111, "wire 2: failed", Q.k, "middle", 10.5) : tx(172, y + 106, "wire 2", Q.k, "middle", 11, 1));
    });
    s += dot(12, 365, 5.5, Q.v, Q.b, 1) + tx(23, 369, "negative pole: stimulates", Q.k, "start", 11) + dot(188, 365, 5.5, Q.h, Q.b, 1) + tx(199, 369, "positive pole: return", Q.k, "start", 11);
    return svg(376, s, "Three connections of the ventricular wires. Bipolar: wire 1 to the negative terminal, wire 2 to the positive. Reversed polarity: the wires are exchanged at the terminals. Unipolar: the working wire to negative, a skin electrode to positive");
  };
  P.mode = function () {
    var a = [], d = []; rng(120, 500, 6).forEach(function (t) { a.push([t, "A"], [t + 150, "J"]); }); rng(150, 460, 6).forEach(function (t, i) { d.push([t, i % 2 ? "A" : "P"], [t + 115, "V"]); });
    return stack([{ t: "AAI", r: "atrial spike, normal QRS", e: a, ms: 2800, dn: 4, up: 10, art: 0, hide: function (q) { return q[1] === "VS"; } }, { t: "VVI", r: "ventricular spike, wide QRS, P unrelated", e: rng(60, 410, 7).map(function (t) { return [t, "p"]; }).concat(ev(rng(150, 500, 6), "V")), ms: 2800, dn: 4, up: 10, art: 0 }, { t: "DDD", r: "every P wave, sensed or paced, is followed", e: d, ms: 2800, dn: 4, up: 10, art: 0 }], "Paced rhythms: AAI with an atrial spike and normal QRS, VVI with a ventricular spike and wide QRS, DDD with a ventricular spike after every P wave");
  };
  function steps(l, X, top, c) { return l.map(function (q) { return halo(tx(X(q[0]), top - 5, q[1], q[2] ? Q.a : c || Q.k, "middle", 11.5, 1)); }).join(""); }
  P.capt = function () {
    var T = rng(160, 480, 7), v = [10, 8, 7, 6, 5, 5, 12], e = [], s = "", r;
    T.forEach(function (t, i) { e.push([t, i === 4 || i === 5 ? "v" : "V"]); });
    r = strip(31, { ms: 3400, e: e, hot: [[1980, 2960]], b: [[640, 0.98, 1], [2320, 0.75, 2], [3200, 0.95, 3]], x: function (X, b, k, top) { return steps(T.map(function (t, i) { return [t + 40, v[i], i === 4 || i === 5]; }), X, top); } });
    s = tx(4, 11, "Ventricular output, mA", Q.m, "start", 10.5) + r[1];
    return svg(Math.ceil(r[0] + 2), s, "Output is lowered from 10 to 6 mA with capture of every beat. At 5 mA capture and the arterial wave are lost. The threshold is 6 mA and the output is set to 12 mA");
  };
  P.senst = function () {
    var T = rng(200, 480, 7), v = [2, 3, 4, 6, 6, 5, 2.5], e = ev(T, "N").concat(ev([1500, 2070], "v")), r, s;
    r = strip(31, { ms: 3400, e: e, art: 0, hot: [[1420, 2360]], hide: function (q) { return q[1] === "AS" || (q[1] === "VS" && q[0] > 1420 && q[0] < 2360); }, b: [[430, 0.75, 1], [1790, 0.98, 2], [2840, 0.75, 3]], x: function (X, b, k, top) { return steps(T.map(function (t, i) { return [t, v[i], i === 3 || i === 4]; }), X, top); } });
    s = tx(4, 11, "Ventricular sensitivity, mV", Q.m, "start", 10.5) + r[1];
    return svg(Math.ceil(r[0] + 2), s, "The sensitivity value is raised from 2 to 4 mV with every beat sensed. At 6 mV sensing is lost and spikes appear. At 5 mV sensing returns: the threshold is 5 mV and the setting is 2.5 mV");
  };

  /* ---------- faults ---------- */
  function sinusP(a, rr2, n) { return rng(a, rr2, n).map(function (t) { return [t, "p"]; }); }
  P.noout = function () { return one({ ms: 3200, t: "VVI 120/min", r: "25 mm/s · 10 mm/mV", e: sinusP(50, 430, 8).concat(ev([130, 630, 1130], "V"), ev([2420], "W")), hot: [[1480, 2340]], b: [[1900, 0.7, 1], [2640, 0.85, 2]] }, "Ventricular spikes stop. P waves continue, the arterial pressure falls and a wide escape beat follows"); };
  P.nocap = function () { return one({ ms: 3200, t: "VVI 120/min", r: "25 mm/s · 10 mm/mV", e: sinusP(50, 430, 8).concat(ev([130, 630], "V"), ev([1130, 1630, 2130], "v"), ev([2480], "W"), ev([2980], "v")), hot: [[1060, 2300]], b: [[1380, 0.75, 1], [2690, 0.85, 2]] }, "Ventricular spikes continue at the set rate but are not followed by a QRS complex or an arterial wave"); };
  P.under = function () { return one({ ms: 3200, t: "VVI 100/min, intrinsic rate 125/min", e: ev([260, 740, 1220, 1700], "N").concat(ev([100, 700, 1300, 1900], "v")), vf: 1960, hide: function (q) { return q[1] === "AS" || q[1] === "VS"; }, hot: [[1830, 2010]], b: [[480, 0.9, 1], [1900, 1.02, 2], [2600, 0.85, 3]] }, "Spikes fall at a fixed rate among intrinsic beats. A spike on the T wave starts ventricular fibrillation and the arterial pressure is lost"); };
  P.over = function () { return one({ ms: 3200, t: "VVI 120/min", r: "25 mm/s · 10 mm/mV", e: sinusP(50, 430, 8).concat(ev([130, 630, 1130], "V"), ev([2500, 3000], "V")), nz: [1400, 2150], mk: [[1500, "VS", Q.h], [1660, "VS", Q.h], [1820, "VS", Q.h], [1980, "VS", Q.h]], hot: [[1400, 2150]], b: [[1780, 0.75, 1], [2380, 0.85, 2]] }, "Muscle activity is sensed as ventricular beats. Pacing is inhibited, the arterial pressure falls, and pacing resumes afterward"); };
  P.cross = function () { var e = [[120, "A"], [240, "V"], [620, "A"], [740, "V"]]; rng(1120, 500, 4).forEach(function (t) { e.push([t, "A"]); }); e.push([2360, "W"]); return one({ ms: 3000, t: "DDD 120/min", r: "25 mm/s · 10 mm/mV", big: 1000, e: e, mk: rng(1160, 500, 4).map(function (t) { return [t, "VS", Q.h]; }), hide: function (q) { return q[1] === "VS" && Math.abs(q[0] - 2360) < 5; }, hot: [[1080, 2240]], b: [[1230, 0.92, 1], [1450, 0.5, 2]] }, "Atrial spikes are sensed by the ventricular wire, so ventricular spikes are inhibited and P waves are not followed by QRS complexes"); };
  P.pmt = function () { var e = [[70, "P"], [185, "V"], [570, "P"], [685, "V"], [980, "W"]], t = 1200; while (t < 3000) { e.push([t, "R"], [t + 112, "V"]); t += 318; } return one({ ms: 3000, t: "DDD, upper rate 190/min", r: "25 mm/s · 10 mm/mV", e: e, hot: [[1170, 3000]], b: [[980, 1.0, 1], [1205, 0.62, 2], [2140, 1.0, 3]], hide: function (q) { return q[1] === "VS"; } }, "A ventricular ectopic beat conducts back to the atrium. The retrograde P wave is sensed and triggers a ventricular spike, and the cycle repeats as a wide complex tachycardia at 190 per minute"); };
  P.track = function () { return one({ ms: 3000, t: "DDD, upper rate 190/min", r: "25 mm/s · 10 mm/mV", fl: [900, 3000, 210], e: [[70, "P"], [185, "V"], [530, "P"], [645, "V"]].concat(ev(rng(1080, 320, 6), "V")), mk: rng(1010, 210, 10).map(function (t) { return [t, "AS"]; }), hot: [[900, 3000]], b: [[830, 0.8, 1], [1560, 1.0, 2]] }, "Atrial flutter is sensed in DDD mode and the ventricle is paced fast, near the upper rate"); };
  P.upper = function () { var p = [100, 520, 940, 1290, 1620, 1950, 2280, 2610, 2940], v = [0, 1, 2, 4, 6, 8]; return one({ ms: 3200, t: "DDD, sinus rate 143 then 182/min", e: p.map(function (t, i) { return [t, v.indexOf(i) < 0 ? "p" : "P"]; }).concat(v.map(function (i) { return [p[i] + 120, "V"]; })), hot: [[1240, 1340], [1900, 2000], [2560, 2660]], b: [[1290, 0.5, 1], [1950, 0.5, 2]] }, "When the sinus rate rises to 182 per minute every second P wave falls in the refractory period and the paced rate halves"); };

  function draw(k) { return '<div class="cwa ecgp">' + P[k]() + "</div>"; }
  var KEYN = "Simulated tracings and a generic generator. AP and VP: atrial and ventricular pacing. AS and VS: atrial and ventricular sensing. Orange marks the event.";
  var SETS = [
    { id: "pace-box", title: "External pacemaker: every function", k: ["front", "lights", "rate", "ma", "mv", "av", "tarp", "pause", "emer", "rap"], ids: ["temporary-pacing"], note: KEYN },
    { id: "pace-set", title: "Connect, choose the mode, test", k: ["wires", "circ", "mode", "capt", "senst"], ids: ["temporary-pacing"], note: KEYN, credit: 'Heart: Patrick J. Lynch, <a href="https://commons.wikimedia.org/wiki/File:Heart_anterior_exterior_view.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/2.5/">CC BY 2.5</a>. Background removed; wires, skin and labels added.' },
    { id: "pace-fix", title: "Pacing problems", k: ["noout", "nocap", "under", "over", "cross", "pmt", "track", "upper"], ids: ["temporary-pacing"], note: KEYN }];
  return { C: C, SETS: SETS, draw: draw, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note, credit: s.credit }; }) };
})();
