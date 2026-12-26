"use strict";
/* ECMO and CKRT alarms drawn on the circuit. Pressures and flows come from a small flow model:
   ECMO: a centrifugal pump at fixed speed against the drainage, oxygenator, return line and child of 20 kg.
   CKRT: roller pumps at fixed flow, so each resistance changes only the pressures before it.
   Saturations, PaO2 and pulse pressure on the ECMO cards are typical examples, not calculated. */
var CIRCWAVE = (function () {
  var YE = "#ffd34e", G = "#5fe3b0", GR = "#a9c3d4", TX = "#ffffff", RD = "#ff8a80", W = 340;
  function tx(x, y, s, c, a, z, b) { return '<text x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" font-size="' + (z || 11) + '" text-anchor="' + (a || "start") + '"' + (b ? ' font-weight="650"' : "") + ' style="fill:' + (c || TX) + '">' + s + "</text>"; }
  function pth(p, c, w, x) { return '<path d="' + p + '" fill="none" stroke="' + c + '" stroke-width="' + (w || 1.8) + '" stroke-linejoin="round" stroke-linecap="round" ' + (x || "") + "/>"; }
  function neg(v) { return v < 0 ? "−" + -v : "" + v; }
  function badge(x, y, n) { return ECGWAVE.badge(x, y, n); }
  var DARK = ["#08245c", "#2566d6", "#a9ccff"], RED = ["#5e0709", "#e5322e", "#ffb5ab"], MID = ["#2d1452", "#7d45b8", "#d3b4f7"], VEN = ["#43102a", "#b43b66", "#f5b0c6"], YEL = ["#5a4709", "#d9b532", "#fff0a8"], BLU = ["#123a56", "#4c97cc", "#c4e4fa"], PNK = ["#5a1a1e", "#c8554e", "#ffb9ae"], VIO = ["#3d2352", "#9a6cc0", "#dfc6f2"];
  function hose(d, c, w) { w = w || 8; return pth(d, c[1], w + 6, 'opacity=".16"') + pth(d, "#020b14", w + 3) + pth(d, c[0], w + 1.4) + pth(d, c[1], w - 1) + '<g transform="translate(-' + (w * 0.12).toFixed(1) + " -" + (w * 0.14).toFixed(1) + ')">' + pth(d, c[2], w * 0.34, 'opacity=".35"') + pth(d, c[2], w * 0.15, 'opacity=".95"') + "</g>"; }
  function flow(x, y, a, c) { return '<path d="M-6 -1.300H0V-4.200L6.500 0L0 4.200V1.300H-6Z" stroke="#0b1c2c" stroke-width=".5" fill="' + (c || "#fff") + '" transform="translate(' + x + " " + y + ") rotate(" + a + ')"/>'; }
  function ring(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 15) + '" fill="#ff5a4d" fill-opacity=".16" stroke="#ff5a4d" stroke-width="2" stroke-dasharray="5 3"/>'; }
  function cross(x, y) { return pth("M" + (x - 6) + " " + (y - 6) + "l12 12M" + (x + 6) + " " + (y - 6) + "l-12 12", "#ff5a4d", 3.4); }
  var DEFS = '<defs><radialGradient id="cwBg" cx=".5" cy=".42" r=".85"><stop offset="0" stop-color="#0a2c45"/><stop offset="1" stop-color="#020f1b"/></radialGradient><linearGradient id="cwS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f9fa"/><stop offset=".5" stop-color="#c2ced3"/><stop offset="1" stop-color="#7d8e95"/></linearGradient><linearGradient id="cwH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8d9ea5"/><stop offset=".25" stop-color="#f2f6f7"/><stop offset=".7" stop-color="#b9c6cb"/><stop offset="1" stop-color="#72838a"/></linearGradient><linearGradient id="cwG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1f6b4f"/><stop offset=".35" stop-color="#7fdcb3"/><stop offset="1" stop-color="#1c5c45"/></linearGradient><linearGradient id="cwF" x1="0" y1="0" x2="0" y2="1"><stop offset=".82" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="cwM"><rect x="0" y="40" width="110" height="175" fill="url(#cwF)"/></mask><radialGradient id="cwP" cx=".36" cy=".3" r=".9"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#cbd6da"/><stop offset="1" stop-color="#6d7f86"/></radialGradient></defs>';
  function frame(h) { return DEFS + '<rect width="' + W + '" height="' + h + '" rx="12" fill="url(#cwBg)"/><rect x="1" y="1" width="' + (W - 2) + '" height="' + (h - 2) + '" rx="11" fill="none" stroke="#5f8fbf" stroke-width="1.300" opacity=".75"/>'; }
  function child() { return '<image href="img/ec-kid.webp" x="15" y="34" width="73" height="208"/>'; }
  /* A reading: name, value now, value before. It lights up when it moved enough to matter. */
  function pill(x, y, name, now, was, lim, w, sfx) {
    w = w || 68; var num = typeof now === "number", d = num && was != null ? now - was : 0, on = num ? was != null && Math.abs(d) >= lim : was != null && now !== was, c = on ? "#ffb3b3" : TX, o = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="33" rx="7" fill="' + (on ? "#3d1018" : "#06212f") + '" stroke="' + (on ? "#ff4d55" : "#3a7f93") + '" stroke-width="' + (on ? 1.6 : 1.1) + '"/>'; if (on) o = '<rect x="' + (x - 2) + '" y="' + (y - 2) + '" width="' + (w + 4) + '" height="37" rx="9" fill="#ff4d55" opacity=".22"/>' + o;
    o += tx(x + 6, y + 12, name, on ? "#ffdcdc" : GR, "start", 10); o += tx(x + 6, y + 27, (num ? neg(now) : now) + (sfx || ""), c, "start", 14, 1);
    if (on) { var up = d > 0; if (num) o += '<path d="' + (up ? "M0 4L4.500 -3.500L9 4Z" : "M0 -3.500L4.500 4L9 -3.500Z") + '" fill="#ff6b70" transform="translate(' + (x + w - 14) + " " + (y + 22) + ')"/>'; if (num && name.replace("₂", "").length * 5.4 + ("was " + neg(was)).length * 4.7 + 15 < w) o += tx(x + w - 5, y + 12, "was " + neg(was), "#f0b9bb", "end", 9.5); }
    return o;
  }

  /* ---------- ECMO ---------- */
  var VV0 = { cvp: 8, Rd: 12, Rm: 12.5, Rr: 36.75, H: 280 }, VA0 = { va: 1, cvp: 8, Rd: 12, Rm: 12.5, Rr: 23.75, H: 280, svr: 22.6, nat: 0.3 };
  function solve(o) {
    var q2 = function (r, q) { return r * q * Math.abs(q); }, at = function (q) { var a = o.va ? Math.max(o.cvp, o.cvp + o.svr * (q + o.nat)) : o.cvp, p1 = o.cvp - q2(o.Rd, q), p2 = p1 + o.H - q2(15, q), p3 = p2 - o.Rm * q; return { q: q, p1: p1, p2: p2, p3: p3, map: a, e: p3 - q2(o.Rr, q) - a }; }, lo = -4, hi = 6, i, m;
    for (i = 0; i < 60; i++) { m = (lo + hi) / 2; if (at(m).e > 0) lo = m; else hi = m; }
    var r = at((lo + hi) / 2), n = Math.round; return { flow: Math.abs(r.q) < 0.05 ? 0 : Math.round(r.q * 10) / 10, p1: n(r.p1), p2: n(r.p2), p3: n(r.p3), dp: n(r.p2) - n(r.p3), map: n(r.map) };
  }
  function mix(a, b) { var r = {}; [a, b].forEach(function (x) { Object.keys(x || {}).forEach(function (k) { r[k] = x[k]; }); }); return r; }
  function eval_(s) { return solve(mix(s.va ? VA0 : VV0, s.o)); }
  var N = "Pressures in mmHg, pump speed unchanged.";
  var E = {
    vv: { chip: "Normal", h: "Normal on VV", at: 0, m: [1, 2, 3], n: ["**P1, before the pump:** suction. It shows how easily blood drains.", "**P2, before the oxygenator:** the highest pressure in the circuit.", "**P3, after it.** P2 − P3 is the **pressure drop**: the oxygenator alone."], x: N + " P1 down to −100, P2 below 300. Learn the child's own numbers; the trend matters more." },
    vvdrain: { chip: "Poor drainage", h: "P1 very negative, line shaking", o: { Rd: 62, cvp: 3 }, s: [72, 50, 380], at: "drain", m: [1], n: ["**Not enough blood reaches the pump.** Every pressure after it falls. Low volume, tamponade, tension pneumothorax, tight belly, cough, kink, or cannula against the wall."], d: "**Pump speed down** until the line is still. Look for a kink. Small volume if empty. Echo and lung ultrasound.", no: "Do not turn the pump up. The vein collapses on the cannula, with hemolysis and air.", x: "A bolus that helps for one minute only: look again for tamponade or pneumothorax." },
    vvret: { chip: "Return blocked", h: "P2 and P3 both high", o: { Rr: 165 }, s: [73, 51, 380], at: "ret", m: [1], n: ["**The block is after the oxygenator:** kink, clot, or cannula moved. The pressure drop is not raised."], d: "Trace the line from the oxygenator to the skin. Straighten the neck. Film and echo for the tip.", no: "Do not change the oxygenator." },
    vvclot: { chip: "Oxygenator clot", h: "P2 up, P3 down, pressure drop up", o: { Rm: 100 }, s: [71, 50, 160], at: "oxy", m: [1], n: ["**The block is inside the oxygenator.** Later, PaO₂ after it falls below 300 on 100% oxygen and PaCO₂ no longer falls with more sweep."], d: "Gases before and after. Flush the sweep for a few seconds. **Plan the change** while the child is stable.", no: "Do not wait for a full stop. Do not pass the maker's top sweep: the membrane can rupture." },
    vvpump: { chip: "Pump stop", h: "Flow zero", o: { H: 0 }, s: [58, 48, "–"], at: "pump", m: [1], n: ["**No gas exchange, but no backflow:** both cannulas are in veins, so ELSO does not require a clamp. Follow your unit drill."], d: "Ventilator to full settings, FiO₂ 1.0. Power or console failure: hand crank or backup motor.", no: "Do not hand crank a clotted or air-filled pump head. Change it or de-air it." },
    vvgas: { chip: "Gas supply off", h: "Both lines dark, all pressures normal", s: [64, 46, 45], gas: 1, at: "gas", m: [1], n: ["**The sweep gas is not reaching the oxygenator:** tube off, empty cylinder after a trip, blender off. It is sudden; an oxygenator fails over hours to days."], d: "Follow the gas tube from the oxygenator to the wall. Full cylinder. Ventilator up while you look.", no: "Do not wait for an alarm. No pressure alarm will sound." },
    vvrec: { chip: "Recirculation", h: "Both lines bright, SpO₂ low", s: [75, 85, 380], at: "rec", m: [1], n: ["**Oxygenated blood goes straight back into the drain.** Cannula tips too close, flow too high, or low cardiac output."], d: "**Flow down** and watch SpO₂: it rises if this is the cause. Echo: return jet toward the tricuspid valve. Move the tips apart.", no: "Do not raise the flow. It helps for a moment, then makes it worse." },
    vvdem: { chip: "Child needs more", h: "Before the oxygenator low, after it good", s: [74, 46, 380], at: "child", m: [1], n: ["**The circuit works; the child uses more than it gives.** Fever, seizures, high cardiac output in sepsis, low Hb."], d: "More flow if drainage allows. Treat fever, sedate or relax, red cells.", no: "Do not raise ventilator pressure to chase SpO₂ if lactate, urine and NIRS are good." },

    va: { va: 1, chip: "Normal", h: "Normal on VA", at: 0, m: [1, 2, 3], n: ["**P1, before the pump:** suction.", "**P2, before the oxygenator:** the highest pressure.", "**P3, after it:** this side pushes against the child's own blood pressure."], x: N + " On VA the circuit makes most of the blood pressure, so every flow alarm is a blood pressure alarm." },
    vadrain: { va: 1, chip: "Poor drainage", h: "P1 very negative, flow and BP fall", o: { Rd: 62, cvp: 3 }, s: [9, 380], at: "drain", m: [1], n: ["**Not enough blood reaches the pump.** Bleeding, sepsis, tension pneumothorax, tight belly, cannula. After heart surgery think of **tamponade** first, above all if the drains stop."], d: "**Pump speed down** until the line is still. Volume or blood if empty. Echo now. Ventilator and drugs hold the BP.", no: "Do not turn the pump up. Do not keep giving volume for a tamponade." },
    vahigh: { va: 1, chip: "High BP", h: "P2, P3 and MAP all high", o: { svr: 40 }, s: [6, 380], at: "child", m: [1], n: ["**The pump pushes against a tight child:** pain, seizure, cold, too much vasopressor, too much fluid. Rarely aortic dissection."], d: "Wean the vasopressor, then sedate, then a vasodilator.", no: "Do not raise the pump speed. It loads the left ventricle and breaks red cells." },
    varet: { va: 1, chip: "Return blocked", h: "P2 and P3 high, MAP low", o: { Rr: 130 }, s: [18, 380], at: "ret", m: [1], n: ["**Same circuit picture as high BP, but the child's MAP is low.** So the block is in the line or the arterial cannula."], d: "Trace the line. Film and echo for the cannula tip. Call the surgeon early.", no: "Do not change the oxygenator: the pressure drop is not raised." },
    vaclot: { va: 1, chip: "Oxygenator clot", h: "P2 up, P3 down, pressure drop up", o: { Rm: 100 }, s: [18, 160], at: "oxy", m: [1], n: ["**The block is inside the oxygenator.** The pressure drop usually rises before the gases fall."], d: "Gases before and after. Plan the change as a short, rehearsed arrest: ventilator up, epinephrine drawn up, roles named, time off flow called aloud.", no: "Do not wait for a full stop. Time off flow is time without cardiac output." },
    vavaso: { va: 1, chip: "Low resistance", h: "MAP low, flow good", o: { svr: 11 }, s: [12, 380], at: "child", m: [1], n: ["**The pump is fine; the vessels are open:** sepsis, too much vasodilator, inflammation after surgery."], d: "Vasopressor and treat the cause. Then judge flow by SvO₂ and lactate.", no: "Do not give volume by reflex if P1 is normal and the lungs are wet." },
    vapump: { va: 1, chip: "Pump stop", h: "Flow reversed: clamp the return line", o: { H: 0, svr: 45, nat: 1 }, s: [18, "–"], at: "pump", back: 1, m: [1], n: ["**Blood runs backward** from the aorta to the vein. A centrifugal pump has no valve."], d: "**Clamp the return line** (and the left ventricle vent). Ventilator full, epinephrine, CPR if no output. Hand crank for power or console failure. **Speed up first, then unclamp.**", no: "Do not leave the line open, and do not unclamp at low speed." }
  };
  function ecmo(k) {
    var s = E[k], H = 304, r = eval_(s), b = eval_({ va: s.va }), o = frame(H) + child(), norm = k === "vv" || k === "va", at = s.at, sat = s.s || [], bad = s.gas, dr = at === "rec" ? ["#5e0709", "#d2504f", "#ffc4bc"] : DARK, rt = bad ? DARK : at === "oxy" ? MID : RED, bk = s.back ? 180 : 0, y = 236;
    /* lines */
    o += hose("M46 176V226Q46 236 56 236H150", dr) + hose("M182 236H214", dr) + hose("M238 206V36Q238 26 228 26H92Q82 26 82 36V84Q82 92 74 92H60", rt);
    o += (r.flow ? flow(100, y, bk) + flow(200, y, bk) + flow(238, 100, s.back ? 90 : -90) + flow(200, 26, s.back ? 0 : 180) + flow(82, 60, s.back ? -90 : 90) : "");
    /* pump */
    o += '<circle cx="166" cy="236" r="23" fill="#0b1513"/><circle cx="166" cy="236" r="21.500" fill="url(#cwP)" stroke="#5d7078"/><circle cx="166" cy="236" r="14.500" fill="' + dr[1] + '" stroke="' + dr[0] + '"/>'; for (var i = 0; i < 6; i++) o += '<path d="M166 236q7 -3 6 -12" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" opacity=".85" transform="rotate(' + i * 60 + ' 166 236)"/>'; o += '<circle cx="166" cy="236" r="3" fill="#f6f9fa"/>';
    /* oxygenator: a diamond with fibers */
    o += '<g transform="translate(238 236)"><path d="M0 -31L31 0L0 31L-31 0Z" fill="url(#cwS)" stroke="#5d7078" stroke-linejoin="round"/><path d="M0 -23L23 0L0 23L-23 0Z" fill="' + dr[1] + '"/><path d="M0 -23L23 0L0 23Z" fill="' + rt[1] + '"/>'; for (i = -4; i <= 4; i++) { var h = 21 - Math.abs(i) * 4.6; o += '<path d="M' + i * 4.6 + " " + -h + "V" + h + '" stroke="#fff" stroke-width="1" opacity=".45"/>'; } if (at === "oxy") o += '<path d="M-14 3q4 -8 9 -3t8 2q4 6 -2 10t-10 1q-7 -3 -5 -10z" fill="#140507"/><path d="M4 -13q5 -3 8 2t-3 6q-6 0 -5 -8z" fill="#140507"/>'; o += "</g>";
    /* sweep gas */
    o += '<rect x="190" y="118" width="17" height="44" rx="7" fill="url(#cwG)" stroke="#0e3b2b"/><rect x="194.500" y="110" width="8" height="9" rx="2" fill="url(#cwS)"/>' + tx(198, 176, "gas", GR, "middle", 10);
    o += bad ? pth("M203 114H214V178", "#7fdcb3", 2.4) + pth("M217 208l5 10", "#7fdcb3", 2.4) + cross(214, 192) : pth("M203 114H214V200L222 218", "#7fdcb3", 2.4);
    /* faults */
    if (at === "drain") o += pth("M52 226q6 -5 12 0t12 0t12 0t12 0t12 0", "#ffd34e", 1.6) + pth("M52 247q6 5 12 0t12 0t12 0t12 0t12 0", "#ffd34e", 1.6) + ring(46, 200, 13) + badge(24, 200, 1);
    if (at === "ret") o += '<path d="M229 62l18 10M229 74l18 -10" stroke="#050b0a" stroke-width="5"/>' + cross(238, 68) + ring(238, 68, 15) + badge(214, 68, 1);
    if (at === "oxy") o += ring(238, 236, 34) + badge(238, 276, 1);
    if (at === "pump") o += cross(166, 236) + ring(166, 236, 27) + badge(166, 203, 1);
    if (at === "gas") o += ring(214, 192, 13) + badge(191, 196, 1);
    if (at === "rec") o += pth("M66 100Q84 136 56 168", RED[2], 3) + '<path d="M50 174l3 -11l8 6z" fill="' + RED[2] + '"/>' + badge(84, 134, 1);
    if (at === "child") o += ring(52, 118, 24) + badge(84, 118, 1);
    if (norm) o += badge(118, y - 18, 1) + badge(199, y - 18, 2) + badge(256, 84, 3);
    /* readings */
    var B = s.va ? [15, 380] : [88, 65, 380], w = norm ? null : 1, was = function (v) { return w ? v : null; };
    o += pill(62, 262, "P1", r.p1, was(b.p1), 20) + pill(136, 262, "P2", r.p2, was(b.p2), 15) + pill(268, 220, "Drop", r.dp, was(b.dp), 20) + pill(258, 118, "P3", r.p3, was(b.p3), 15);
    o += pill(102, 38, "Flow", r.flow, was(b.flow), 0.3, 82, " L");
    if (s.va) o += pill(102, 76, "MAP", r.map, was(b.map), 10, 82) + pill(102, 114, "Pulse", norm ? B[0] : sat[0], was(B[0]), 6, 82) + pill(102, 152, "PaO₂ after", norm ? B[1] : sat[1], was(B[1]), 80, 82);
    else o += pill(102, 76, "SpO₂", norm ? B[0] : sat[0], was(B[0]), 6, 82, "%") + pill(102, 114, "Sat before", norm ? B[1] : sat[1], was(B[1]), 10, 82, "%") + pill(102, 152, "PaO₂ after", norm ? B[2] : sat[2], was(B[2]), 80, 82);
    o += tx(334, 30, s.va ? "to the artery" : "to the vein", TX, "end", 10.5);
    return [H, o];
  }

  /* ---------- CKRT ---------- */
  var K0 = { Ra: 80, Rf: 70, Rr: 80, T: 100 };
  function ck(o) { o = mix(K0, o); var f = o.Rr + o.Rf, e = (f + o.Rr) / 2 - o.T; return { a: -o.Ra, f: f, r: o.Rr, e: e, t: o.T, d: f - o.Rr }; }
  var C = {
    ckn: { chip: "Normal", h: "Four pressures, two sums", m: [1, 2, 3, 4], at: 0, n: ["**Access:** suction from the catheter, so negative.", "**Filter:** before the filter, the highest.", "**Return:** what the blood meets on the way back.", "**Effluent:** the fluid side of the membrane."], x: "Drop = filter − return: the hollow fibers. TMP = (filter + return) ÷ 2 − effluent: the membrane wall. Pressures in mmHg; write the starting values and compare every hour." },
    cka: { chip: "Access low", h: "Access very negative", o: { Ra: 260 }, m: [1], at: "acc", n: ["**Blood does not come out easily.** Kink, clamp, tip on the wall, bent hip or neck, cough, dry child, or flow too high for the catheter. The rest hardly moves."], d: "Catheter first: trace, reposition, aspirate. Then volume, and less removal if dry. Swapping lumens is a rescue; it recirculates.", no: "Do not give a bolus by reflex. Cutting the blood flow quiets the alarm but raises the filtration fraction and clots the filter." },
    ckr: { chip: "Return high", h: "Filter and return rise together", o: { Rr: 250 }, m: [1], at: "ret", n: ["**The block is after the filter:** kink, clamp, clot in the chamber or in the catheter. Drop and TMP do not change, so the filter is fine."], d: "Trace from the chamber to the catheter. Look in the chamber for clot. Aspirate the lumen.", no: "Do not blame the filter. Do not flush a clot into the child." },
    ckd: { chip: "Return drops", h: "Return near zero: a disconnection until you have seen it", o: { Rr: 5 }, m: [1], at: "off", n: ["**The line may be off, and the pump is emptying the child into the bed.**"], d: "Look at the catheter now. If off: stop the pump, clamp both sides, press, call for help, replace the blood lost.", no: "Do not silence it. Keep every connection above the covers." },
    ckt: { chip: "Filter clotting", h: "Drop and TMP both rise", o: { Rf: 220, T: 250 }, m: [1], at: "clot", n: ["**The hollow fibers are blocked by clot.** Filter pressure is high and return is normal."], d: "Return the blood early and plan a new set. Then fix the reason: anticoagulation, filtration fraction, pump stops, catheter.", no: "Do not wait until the blood cannot be returned." },
    ckg: { chip: "Filter clogging", h: "TMP rises, drop stays flat", o: { T: 270 }, m: [1], at: "clog", n: ["**The pores of the wall are blocked by protein.** Blood still runs through the fibers, but clearance falls."], d: "Over hours: more fluid before the filter, plan a new set. **Within minutes:** look for a clamped or kinked dialysate line, often after a bag change." },
    cktr: { chip: "Clog or clot?", h: "Follow two lines, not one", m: [1, 2], n: ["**Clogging:** TMP climbs alone.", "**Clotting:** TMP and drop climb together."], x: "Example trends. Both start from the values at the beginning of the set." },
    ckair: { chip: "Air", h: "Pumps stop, return clamp shuts", m: [1, 2], at: "air", n: ["**Air in the chamber.** Loose connection, empty bag or syringe, poor priming.", "**The clamp is the last barrier** between the air and the child."], d: "Find the source and remove the air by the screen steps. Air along the whole return line: change the set. If air reached the child: clamp, 100% oxygen, resuscitate.", no: "Do not open the clamp to restart the flow." },
    ckb: { chip: "Blood leak", h: "Effluent red or brown", m: [1], at: "leak", n: ["**A torn membrane, or only a colored effluent:** myoglobin, free hemoglobin, bilirubin, hydroxocobalamin, bubbles or a dirty detector."], d: "Send effluent for a red cell count. **Cells present: stop and change the set.** Return of the blood by unit policy.", no: "Do not override it without a cell count." },
    ckf: { chip: "Where fluids enter", h: "Citrate, replacement, dialysate, calcium", m: [1, 2, 3, 4, 5], at: "fluid", n: ["**Citrate** before the pump: it takes up calcium, so the circuit cannot clot.", "**Fluid before the filter** thins the blood. The filter lasts longer; clearance drops a little.", "**Dialysate** runs against the blood: small molecules leave by diffusion.", "**Fluid after the filter** clears more but thickens the blood.", "**Calcium** goes back to the child by a separate central line."], x: "Heparin, if used, goes in at the citrate point and needs no calcium line." }
  };
  function ckrt(k) {
    if (k === "cktr") return trend();
    var s = C[k], H = 304, r = ck(s.o), b = ck({}), at = s.at, o = frame(H) + child(), i, stop = at === "air", fl = at === "fluid", ef = at === "leak" ? PNK : YEL, was = function (v) { return s.o ? v : null; };
    o += hose("M56 92H66Q74 92 74 84V34Q74 24 84 24H218Q226 24 226 32V58", VEN) + hose(at === "off" ? "M226 180V206Q226 216 216 216H98" : "M226 180V206Q226 216 216 216H96Q86 216 86 206V108Q86 101 78 101H60", RED);
    /* effluent */
    o += hose("M242 166H258Q266 166 266 174V196", ef, 6) + '<path d="M250 206h32q4 0 4 5v48q0 6 -6 6h-28q-6 0 -6 -6v-48q0 -5 4 -5z" fill="#e9f1f3" fill-opacity=".16" stroke="#b9cbd3"/><path d="M247 224h38v35q0 5 -5 5h-28q-5 0 -5 -5z" fill="' + ef[1] + '" opacity=".85"/><circle cx="266" cy="186" r="10" fill="url(#cwP)" stroke="#5d7078"/>' + pth("M260 186h12", "#5d7078", 3) + tx(266, 277, "effluent", GR, "middle", 10);
    /* dialysate */
    if (!fl) o += hose("M194 262V170Q194 156 202 156H212", BLU, 5) + '<path d="M180 250h28v26q0 5 -5 5h-18q-5 0 -5 -5z" fill="' + BLU[1] + '" stroke="' + BLU[2] + '" stroke-width="1"/>' + tx(194, 294, "dialysate", GR, "middle", 10);
    /* blood pump */
    o += '<circle cx="146" cy="24" r="16" fill="#0b1513"/><circle cx="146" cy="24" r="14.500" fill="url(#cwP)" stroke="#5d7078"/><rect x="133.500" y="20" width="25" height="8" rx="4" fill="#64767d"/><circle cx="137.500" cy="24" r="3" fill="#f2f6f7"/><circle cx="154.500" cy="24" r="3" fill="#f2f6f7"/>';
    /* filter */
    o += '<rect x="210" y="58" width="32" height="122" rx="7" fill="#17262a" stroke="#8fa4ab" stroke-width="1.500"/>'; for (i = 0; i < 6; i++) { var c = at === "clot" ? (i % 5 ? "#3a0a0d" : "#a8332f") : "#d23b34"; o += '<path d="M' + (214.5 + i * 4.6) + ' 70V168" stroke="' + c + '" stroke-width="2.800" stroke-linecap="round"/>'; if (at === "clog") o += '<path d="M' + (212.2 + i * 4.6) + ' 74V164" stroke="#f3cf57" stroke-width="1.300" stroke-dasharray="2.500 2"/>'; }
    if (at === "clot") o += '<path d="M213 92q8 -7 15 0t11 3q-2 14 -13 12t-13 -4zM213 132q7 -5 13 1t13 -2v12q-13 6 -26 0z" fill="#140507"/>';
    o += '<rect x="206" y="52" width="40" height="14" rx="4" fill="url(#cwS)" stroke="#5d7078"/><rect x="206" y="172" width="40" height="14" rx="4" fill="url(#cwS)" stroke="#5d7078"/>';
    /* deaeration chamber and clamp */
    o += '<path d="M146 198q0 -5 5 -5h12q5 0 5 5v33q0 6 -6 6h-10q-6 0 -6 -6z" fill="#e9f1f3" fill-opacity=".14" stroke="#b9cbd3"/><path d="M147 ' + (stop ? 220 : 206) + "h20v" + (stop ? 11 : 25) + 'q0 5 -5 5h-10q-5 0 -5 -5z" fill="' + RED[1] + '"/>'; if (stop) o += [[153, 203, 2.4], [160, 208, 3], [155, 212, 1.8], [162, 199, 1.6], [130, 216, 1.8], [138, 215, 2.2]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#dff3ff" stroke="#fff" stroke-width=".700"/>'; }).join("");
    o += '<rect x="112" y="' + (stop ? 206 : 201) + '" width="8" height="' + (stop ? 20 : 8) + '" rx="2" fill="' + (stop ? "#ff5a4d" : "url(#cwS)") + '" stroke="#5d7078"/>' + (stop ? "" : '<rect x="112" y="223" width="8" height="8" rx="2" fill="url(#cwS)" stroke="#5d7078"/>');
    if (!stop) o += flow(100, 24, 0) + flow(186, 24, 0) + flow(186, 216, 180) + (at === "off" ? "" : flow(86, 160, -90));
    if (at === "acc") o += cross(74, 52) + ring(74, 52, 13) + badge(56, 34, 1);
    if (at === "ret") o += '<path d="M147 222q6 -8 11 -1t9 -3v14q0 5 -5 5h-10q-5 0 -5 -5z" fill="#140507"/>' + ring(157, 215, 25) + badge(130, 196, 1);
    if (at === "off") o += '<path d="M60 101h12" stroke="' + RED[1] + '" stroke-width="6" stroke-linecap="round"/>' + [[92, 224], [87, 233], [94, 240], [89, 250]].map(function (p, j) { return '<path d="M' + p[0] + " " + p[1] + 'q-4.500 6 0 8.500q4.500 -2.500 0 -8.500z" fill="#d23b34" opacity="' + (1 - j * 0.15) + '"/>'; }).join("") + ring(88, 218, 14) + badge(112, 240, 1);
    if (at === "clot" || at === "clog") o += '<rect x="203" y="49" width="46" height="140" rx="10" fill="none" stroke="#ff5a4d" stroke-width="2" stroke-dasharray="5 3"/>' + badge(200, 118, 1);
    if (at === "air") o += ring(157, 210, 23) + badge(182, 196, 1) + badge(116, 240, 2);
    if (at === "leak") o += ring(266, 240, 30) + badge(302, 226, 1);
    if (fl) {
      var bag = function (x, y, c, w) { return '<path d="M' + x + " " + y + "h" + (w || 26) + "v22q0 5 -5 5h" + (10 - (w || 26)) + 'q-5 0 -5 -5z" fill="' + c[1] + '" stroke="' + c[2] + '" stroke-width="1"/>'; };
      o += hose("M112 72V32", YEL, 4) + bag(99, 72, YEL) + tx(112, 112, "citrate", GR, "middle", 10) + hose("M178 72V32", BLU, 4) + bag(165, 72, BLU) + tx(178, 112, "before", GR, "middle", 10) + hose("M290 122H242", BLU, 4) + bag(290, 109, BLU) + tx(303, 149, "dialysate", GR, "middle", 10) + hose("M194 262V224", BLU, 4) + bag(181, 252, BLU) + tx(194, 294, "after", GR, "middle", 10) + hose("M30 262V112Q30 106 38 104", VIO, 4) + bag(17, 252, VIO) + tx(30, 294, "calcium", GR, "middle", 10);
      o += badge(132, 86, 1) + badge(198, 86, 2) + badge(303, 98, 3) + badge(216, 266, 4) + badge(52, 266, 5); return [H, o];
    }
    if (stop || at === "leak") return [H, o + (stop ? tx(146, 56, "stopped", RD, "middle", 11, 1) + cross(146, 24) : "")];
    o += pill(98, 46, "Access", r.a, was(b.a), 40, 90) + pill(98, 92, "Return", r.r, was(b.r), 40, 90) + pill(98, 138, "Effluent", r.e, was(b.e), 40, 90) + pill(259, 46, "Filter", r.f, was(b.f), 40, 77) + pill(259, 84, "Drop", r.d, was(b.d), 40, 77) + pill(259, 122, "TMP", r.t, was(b.t), 40, 77);
    if (!at) o += badge(196, 62, 1) + badge(296, 36, 2) + badge(196, 108, 3) + badge(196, 146, 4);
    return [H, o];
  }
  function trend() {
    var H = 208, o = frame(H);
    [["Clogging", 34, function (t) { return 80 + 190 * Math.pow(t / 5, 1.7); }, function (t) { return 70 + 3 * t; }, 1], ["Clotting", 202, function (t) { return 80 + 200 * Math.pow(t / 5, 2); }, function (t) { return 70 + 165 * Math.pow(t / 5, 2.2); }, 2]].forEach(function (q) {
      var x0 = q[1], X = function (t) { return x0 + t * 24; }, Y = function (v) { return 168 - v * 0.44; }, l = function (f) { var d = "", t; for (t = 0; t <= 5.01; t += 0.125) d += (t ? "L" : "M") + X(t).toFixed(1) + " " + Y(f(t)).toFixed(1); return d; };
      o += tx(x0 + 4, 20, q[0], "#fff", "start", 13, 1); [0, 100, 200, 300].forEach(function (v) { o += pth("M" + x0 + " " + Y(v) + "h122", "#3a6a86", v ? 0.6 : 1.2) + tx(x0 - 5, Y(v) + 3.5, v, GR, "end", 10); }); [0, 1, 2, 3, 4, 5].forEach(function (t) { o += tx(X(t), 182, t, GR, "middle", 10); }); o += tx(x0 + 60, 198, "hours", GR, "middle", 10);
      o += pth(l(q[2]), RD, 2.4) + pth(l(q[3]), "#7cc0ff", 2.4) + tx(X(2.6), Y(q[2](3)) - 14, "TMP", RD, "end", 11.5, 1) + tx(X(4.9), Y(q[3](q[4] === 1 ? 5 : 3.4)) + 17, "Drop", "#7cc0ff", "end", 11.5, 1) + badge(x0 + 112, q[4] === 1 ? 16 : 16, q[4]);
    });
    return [H, o];
  }

  /* ---------- Flat arterial trace on VA ---------- */
  var F = {
    flv: { chip: "Left ventricle full", h: "Big ventricle, valve shut, wet lungs", lv: 1.26, la: 1.34, rv: 0.98, ra: 1.05, z: 1, shut: 1, img: "full", r: ["8–14", "same", "same"], m: [1, 2], n: ["**The ventricle cannot open its valve** against the pump. Blood keeps coming from the lungs, so it stretches.", "**Edema or blood from the tube.** Smoke on echo: clot can form."], d: "**Flow down** to the least that keeps lactate and SvO₂ good. MAP low-normal, milrinone or low epinephrine, PEEP 8–12. No answer in hours: vent the left side.", no: "Do not raise the flow." },
    ftam: { chip: "Tamponade", h: "Chambers squeezed, CVP high", lv: 1, la: 0.95, rv: 0.86, ra: 0.86, z: 0.76, fluid: 1, img: "tamp", r: ["high", "more −", "falls"], m: [1], n: ["**Blood or clot around the heart.** Drainage fails too: P1 more negative, flow down. Chest drains that suddenly stop are the warning."], d: "Surgeon now. Clear the drains, echo, open or drain the chest.", no: "Do not keep giving volume and wait." },
    femp: { chip: "Empty heart", h: "Small chambers, CVP low", lv: 0.9, la: 0.95, rv: 0.92, ra: 0.95, z: 0.8, img: "empty", r: ["low", "more −", "falls"], m: [1], n: ["**Not enough blood in the child.** The drainage line shakes."], d: "Volume or red cells. Look for bleeding: chest, belly, cannula sites." },
    fmuch: { chip: "Too much flow", h: "The pump takes everything", lv: 0.98, la: 1, rv: 1, ra: 1, z: 0.9, img: "much", r: ["low", "same", "high"], m: [1], n: ["**Little blood is left for the heart to eject.** SvO₂ is high and lactate normal. Lungs are clear."], d: "Lower the flow in steps under echo and watch the pulse return." }
  };
  function flat(k) {
    var s = F[k], H = 238, o = frame(H), i, d = "", z = 0.62, fr = 'width="' + 236 * z + '" height="' + 252 * z + '"', wet = k === "flv", lung = '<image href="img/ec-lung.webp" width="' + 100 * z + '" height="' + 252 * z + '"' + (wet ? ' filter="url(#cwW)"' : "") + "/>";
    if (wet) o += '<defs><filter id="cwW"><feColorMatrix type="matrix" values=".5 .5 .4 0 .28 .5 .5 .4 0 .32 .5 .5 .4 0 .36 0 0 0 1 0"/></filter></defs>';
    o += '<g transform="translate(18 8)">' + lung + '</g><g transform="translate(' + (18 + 290 * z) + ' 8) scale(-1 1)">' + lung + "</g>";
    if (wet) for (i = 0; i < 18; i++) o += '<circle cx="' + (i % 2 ? 180 + (i * 7) % 16 : 26 + (i * 5) % 18) + '" cy="' + (84 + (i * 23) % 40) + '" r="' + (1.4 + i % 3 * 0.7) + '" fill="#f58f8a" stroke="#fff" stroke-width=".4"/>';
    if (s.fluid) o += '<defs><radialGradient id="cwT" cx=".5" cy=".45" r=".6"><stop offset=".6" stop-color="#5c0a10"/><stop offset="1" stop-color="#a51e25"/></radialGradient></defs><path d="M110 50C150 44 178 78 172 118C167 150 146 172 116 172C80 172 50 146 48 110C46 76 72 54 110 50Z" fill="url(#cwT)" stroke="#f0a8a0" stroke-width="2"/>';
    o += '<g transform="translate(' + (18 + 150 * z) + ' 112) scale(' + s.z + ') translate(' + -150 * z + ' -104)"><image href="img/ec-' + s.img + '.webp" ' + fr + "/></g>";
    if (k === "flv") o += badge(139, 126, 1) + badge(188, 78, 2); if (k === "ftam") o += badge(64, 146, 1); if (k === "femp" || k === "fmuch") o += badge(132, 122, 1);
    /* aortic valve seen from above */
    o += '<image href="img/ec-' + (s.shut ? "shut" : "open") + '.webp" x="26" y="174" width="56" height="56"/>' + tx(92, 198, "Aortic valve", GR, "start", 11) + tx(92, 215, s.shut ? "stays shut" : "still opens", s.shut ? "#ffb3b3" : "#8ff0c8", "start", 14, 1);
    /* trace and readings */
    var X0 = 224, y = function (v) { return 92 - v * 0.62; }; o += '<rect x="216" y="14" width="114" height="66" rx="8" fill="#06212f" stroke="#3a7f93"/>' + tx(X0, 29, "Arterial pressure", GR, "start", 10.5) + tx(X0, 45, "Pulse below 10", "#ffb3b3", "start", 12.5, 1); for (i = 0; i <= 98; i++) { var ph = i % 24.5 / 24.5, w = Math.exp(-Math.pow((ph - 0.25) / 0.12, 2)); d += (i ? "L" : "M") + (X0 + i) + " " + y(34 + w * 8).toFixed(1); } o += pth(d, "#ff6b70", 2);
    [["CVP", s.r[0]], ["P1", s.r[1]], ["Flow", s.r[2]]].forEach(function (q, j) { var hot = q[1] !== "same" && q[1] !== "8–14", Y = 90 + j * 46; o += (hot ? '<rect x="214" y="' + (Y - 2) + '" width="118" height="42" rx="10" fill="#ff4d55" opacity=".22"/>' : "") + '<rect x="216" y="' + Y + '" width="114" height="38" rx="8" fill="' + (hot ? "#3d1018" : "#06212f") + '" stroke="' + (hot ? "#ff4d55" : "#3a7f93") + '" stroke-width="1.300"/>' + tx(X0, Y + 14, q[0], hot ? "#ffdcdc" : GR, "start", 10.5) + tx(X0, Y + 30, { "8–14": "Normal or up", same: "Unchanged", "more −": "More negative", high: "High", low: "Low", falls: "Falls" }[q[1]], hot ? "#ffb3b3" : TX, "start", 13, 1); });
    return [H, o];
  }

  var ALL = {}; [[E, ecmo], [C, ckrt], [F, flat]].forEach(function (g) { Object.keys(g[0]).forEach(function (k) { g[0][k].fn = g[1]; ALL[k] = g[0][k]; }); });
  function draw(k) { var s = ALL[k], r = s.fn(k); return '<svg viewBox="0 0 ' + W + " " + r[0] + '" role="img" aria-label="' + (s.chip + ": " + s.h + ". " + s.n.join(" ")).replace(/\*\*/g, "").replace(/"/g, "") + '">' + r[1].replace(/(id="|url\(#)(cw\w+)/g, "$1$2-" + k) + "</svg>"; } // own ids: a gradient inside a hidden card does not paint
  var EN = "Pressures and flow are calculated for a 20 kg child. SpO₂, PaO₂ and pulse are examples. A red box has moved. Blue is dark blood, red is bright, purple is in between.";
  var SETS = [
    { id: "vv-press", title: "Flow alarms on the circuit", k: ["vv", "vvdrain", "vvret", "vvclot", "vvpump"], ids: ["ecmo-vv"], note: EN },
    { id: "vv-sat", title: "SpO₂ low, pressures normal", k: ["vvgas", "vvrec", "vvdem"], ids: ["ecmo-vv"], note: EN },
    { id: "va-press", title: "Flow and BP alarms on the circuit", k: ["va", "vadrain", "vahigh", "varet", "vaclot", "vavaso", "vapump"], ids: ["ecmo-va"], note: EN },
    { id: "va-flat", title: "Flat arterial trace: four causes", k: ["flv", "ftam", "femp", "fmuch"], ids: ["ecmo-va"], note: "The console gives no alarm for these. Only echo separates them." },
    { id: "ck-press", title: "Pressure alarms on the circuit", k: ["ckn", "cka", "ckr", "ckd", "ckt", "ckg", "cktr"], ids: ["ckrt"], note: "Example values at a fixed blood flow. A red box has moved by 40 mmHg or more." },
    { id: "ck-safe", title: "Safety alarms and fluids", k: ["ckair", "ckb", "ckf"], ids: ["ckrt"], note: "The screen names differ between machines; the causes do not." }
  ];
  return { C: ALL, SETS: SETS, draw: draw, solve: solve, VV0: VV0, VA0: VA0, eval: eval_, ck: ck, set: function (k) { return ECGWAVE.wrap(ALL, draw, k); }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(ALL, draw, s.k)); }, note: s.note }; }) };
})();
