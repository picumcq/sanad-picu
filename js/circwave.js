"use strict";
/* ECMO and CKRT alarms drawn on the circuit. Pressures and flows come from a small flow model:
   ECMO: a centrifugal pump at fixed speed against the drainage, oxygenator, return line and child of 20 kg.
   CKRT: roller pumps at fixed flow, so each resistance changes only the pressures before it.
   Saturations, PaO2 and pulse pressure on the ECMO cards are typical examples, not calculated. */
var CIRCWAVE = (function () {
  /* Colors live in app.css (.cwa) so light and dark each have their own: vein, art, mid blood; hot = what is wrong; eff, dia = fluids. */
  var W = 340, C1 = { k: "var(--cw-ink)", m: "var(--cw-mute)", l: "var(--cw-line)", v: "var(--cw-vein)", a: "var(--cw-art)", p: "var(--cw-mid)", h: "var(--cw-hot)", t: "var(--cw-hott)", ht: "var(--cw-hots)", e: "var(--cw-eff)", d: "var(--cw-dia)", g: "var(--cw-ok)", b: "var(--cw-bg)", s: "var(--cw-sunk)" };
  function tx(x, y, s, c, a, z, b) { return '<text x="' + (+x).toFixed(1) + '" y="' + (+y).toFixed(1) + '" font-size="' + (z || 11) + '" text-anchor="' + (a || "start") + '"' + (b ? ' font-weight="' + (b === 1 ? 650 : b) + '"' : "") + ' style="fill:' + (c === C1.h ? C1.t : c || C1.k) + '">' + s + "</text>"; }
  function pth(p, c, w, x) { return '<path d="' + p + '" fill="none" style="stroke:' + c + '" stroke-width="' + (w || 1.4) + '" stroke-linejoin="round" ' + (x || "") + "/>"; }
  function box(x, y, w, h, r, f, s, sw) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" style="fill:' + f + ";stroke:" + (s || "none") + '" stroke-width="' + (sw || 1.3) + '"/>'; }
  function dot(x, y, r, f, s, sw) { return '<circle cx="' + (+x).toFixed(1) + '" cy="' + (+y).toFixed(1) + '" r="' + r + '" style="fill:' + f + ";stroke:" + s + '" stroke-width="' + (sw || 1.4) + '"/>'; }
  function arr(x, y, a, c) { return '<path d="M5 0L-4.500 -4V4Z" style="fill:' + c + '" transform="translate(' + x + " " + y + ") rotate(" + a + ')"/>'; }
  function neg(v) { return v < 0 ? "−" + -v : "" + v; }
  // A published picture in a tile with rounded corners, and a pointer that stays readable on it.
  var uid = 0;
  function film(f, x, y, w, h) { var k = "pic" + (++uid); return '<clipPath id="' + k + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/></clipPath><g clip-path="url(#' + k + ')"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:#14181d"/><image href="img/' + f + '.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid slice"/></g>'; }
  function lead(d) { return pth(d, "#14181d", 4.4, 'stroke-linecap="round" opacity=".55"') + pth(d, "#ffb84d", 2, 'stroke-linecap="round"'); }
  function badge(x, y, n) { return dot(x, y, 8.5, C1.k, C1.b, 1.5) + tx(x, y + 3.8, n, C1.b, "middle", 11, 1); }
  function svg(h, o, label) { return '<svg viewBox="0 0 ' + W + " " + h + '" role="img" aria-label="' + label.replace(/\*\*/g, "").replace(/"/g, "") + '">' + o + "</svg>"; }
  /* name, value now, value before, change that counts; centered on x, value baseline at y */
  function val(x, y, name, now, was, lim) { var on = was != null && Math.abs(now - was) >= lim; return (on ? box(x - 27, y - 32, 54, 47, 8, C1.ht) : "") + tx(x, y - 19, name, on ? C1.h : C1.m, "middle", 10.5, on ? 1 : 0) + tx(x, y - 1, neg(now), on ? C1.h : C1.k, "middle", 17, 1) + (on ? tx(x, y + 11, "from " + neg(was), C1.m, "middle", 9.8) : ""); }
  function pump(x, y, c, dir) { return dot(x, y, 16, C1.b, c, 1.8) + '<path d="M-7.500 -9L14.500 0L-7.500 9Z" style="fill:' + C1.s + ";stroke:" + c + '" stroke-width="1.500" stroke-linejoin="round" transform="translate(' + x + " " + y + ") rotate(" + (dir || 0) + ')"/>'; }
  function narrow(x, y) { return box(x - 13, y - 13, 26, 26, 6, C1.ht) + pth("M" + (x - 8) + " " + (y - 9) + "Q" + x + " " + (y - 1.500) + " " + (x + 8) + " " + (y - 9) + "M" + (x - 8) + " " + (y + 9) + "Q" + x + " " + (y + 1.500) + " " + (x + 8) + " " + (y + 9), C1.h, 2.2); }
  function cut(x, y) { return box(x - 9, y - 9, 18, 18, 5, C1.ht) + pth("M" + (x - 5) + " " + (y + 6) + "l4 -12M" + (x + 1) + " " + (y + 6) + "l4 -12", C1.h, 2.2); }
  function kv(list) { return '<div class="cwk">' + list.map(function (q) { var on = q[2] != null && (typeof q[1] === "number" ? Math.abs(q[1] - q[2]) >= q[3] : q[1] !== q[2]); return "<div" + (on ? ' class="h"' : "") + "><span>" + q[0] + "</span><b>" + (typeof q[1] === "number" ? neg(q[1]) : q[1]) + (q[4] && typeof q[1] === "number" ? "<small>" + q[4] + "</small>" : "") + "</b><i>" + (on ? "from " + neg(q[2]) : "") + "</i></div>"; }).join("") + "</div>"; }
  function cap(s, two) { return '<p class="cwc"><span>' + s + "</span>" + (two ? '<em class="b">before</em><em class="n">now</em>' : "") + "</p>"; }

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
    vv: { chip: "Normal", h: "Normal on VV", at: 0, m: [1, 2, 3], n: ["**P1, before the pump:** negative pressure. It reflects adequacy of venous drainage.", "**P2, before the oxygenator:** the highest pressure in the circuit.", "**P3, after the oxygenator.** P2 − P3 is the **pressure drop** across the oxygenator."], x: N + " P1 down to −100, P2 below 300. Establish the patient's baseline; the trend is more informative." },
    vvdrain: { chip: "Poor drainage", h: "P1 very negative, line chatter", o: { Rd: 62, cvp: 3 }, s: [72, 50, 380], at: "drain", m: [1], n: ["**Inadequate venous return to the pump.** All downstream pressures fall. Hypovolemia, tamponade, tension pneumothorax, abdominal compartment syndrome, cough, kink, or cannula against the vessel wall."], d: "**Reduce pump speed** until chatter resolves. Assess for kinking. Small volume bolus for hypovolemia. Echo and lung ultrasound.", no: "Do not increase pump speed: venous collapse around the cannula causes hemolysis and air entrainment.", x: "Transient response to a bolus: reassess for tamponade or pneumothorax." },
    vvret: { chip: "Return obstruction", h: "P2 and P3 both high", o: { Rr: 165 }, s: [73, 51, 380], at: "ret", m: [1], n: ["**Obstruction distal to the oxygenator:** kink, clot, or cannula displacement. The pressure drop is not raised."], d: "Trace the line from the oxygenator to the skin. Correct neck position. Radiograph and echo for tip position.", no: "Do not change the oxygenator." },
    vvclot: { chip: "Oxygenator thrombosis", h: "P2 up, P3 down, pressure drop up", o: { Rm: 100 }, s: [71, 50, 160], at: "oxy", m: [1], n: ["**Obstruction within the oxygenator.** Later, post-oxygenator PaO₂ falls below 300 on 100% oxygen and PaCO₂ no longer responds to increased sweep."], d: "Pre- and post-oxygenator gases. Brief sweep flush. **Plan the exchange** while the patient is stable.", no: "Do not wait for complete occlusion. Do not exceed the manufacturer's maximum sweep: risk of membrane rupture." },
    vvpump: { chip: "Pump failure", h: "Flow zero", o: { H: 0 }, s: [58, 48, "–"], at: "pump", m: [1], n: ["**Loss of gas exchange without retrograde flow:** both cannulas are venous, so ELSO does not require a clamp. Follow the unit protocol."], d: "Full ventilator support, FiO₂ 1.0. Power or console failure: hand crank or backup motor.", no: "Do not hand crank a thrombosed or air-filled pump head. Exchange or de-air it." },
    vvgas: { chip: "Sweep gas failure", h: "Both lines dark, all pressures normal", s: [64, 46, 45], gas: 1, at: "gas", m: [1], n: ["**Interrupted sweep gas supply to the oxygenator:** disconnected tubing, empty cylinder after transport, blender off. Onset is sudden; oxygenator failure develops over hours to days."], d: "Trace the gas tubing from the oxygenator to the source. Full cylinder. Increase ventilator support meanwhile.", no: "Do not wait for an alarm. Pressure alarms are not triggered." },
    vvrec: { chip: "Recirculation", h: "Both lines bright, SpO₂ low", s: [75, 85, 380], at: "rec", m: [1], n: ["**Oxygenated return blood is withdrawn into the drainage cannula.** Close cannula tips, high flow, or low cardiac output."], d: "**Reduce flow** and monitor SpO₂: improvement confirms recirculation. Echo: return jet directed toward the tricuspid valve. Increase cannula separation.", no: "Do not increase flow: transient improvement, then worsening recirculation." },
    vvdem: { chip: "Demand exceeds flow", h: "Low pre-oxygenator SO₂, normal post-oxygenator PaO₂", s: [74, 46, 380], at: "child", m: [1], n: ["**Normal circuit function; oxygen demand exceeds delivery.** Fever, seizures, high cardiac output in sepsis, anemia."], d: "Increase flow if drainage allows. Treat fever, sedation or neuromuscular blockade, RBC transfusion.", no: "Do not increase ventilator pressure to target SpO₂ if lactate, urine output and NIRS are normal." },

    va: { va: 1, chip: "Normal", h: "Normal on VA", at: 0, m: [1, 2, 3], n: ["**P1, before the pump:** negative pressure.", "**P2, before the oxygenator:** the highest pressure.", "**P3, after it:** this limb works against systemic arterial pressure."], x: N + " On VA the circuit generates most of the systemic pressure, so every flow alarm is a hemodynamic alarm." },
    vadrain: { va: 1, chip: "Poor drainage", h: "P1 very negative, flow and BP fall", o: { Rd: 62, cvp: 3 }, s: [9, 380], at: "drain", m: [1], n: ["**Inadequate venous return to the pump.** Bleeding, sepsis, tension pneumothorax, abdominal compartment syndrome, cannula malposition. After cardiac surgery consider **tamponade** first, especially with cessation of drainage."], d: "**Reduce pump speed** until chatter resolves. Volume or blood products for hypovolemia. Immediate echo. Support BP with ventilation and vasoactive drugs.", no: "Do not increase pump speed. Do not give repeated volume for tamponade." },
    vahigh: { va: 1, chip: "Hypertension", h: "P2, P3 and MAP all high", o: { svr: 40 }, s: [6, 380], at: "child", m: [1], n: ["**Increased systemic vascular resistance:** pain, seizure, hypothermia, excess vasopressor, fluid overload. Rarely aortic dissection."], d: "Wean the vasopressor, then sedation, then a vasodilator.", no: "Do not increase pump speed: it raises left ventricular afterload and causes hemolysis." },
    varet: { va: 1, chip: "Return obstruction", h: "P2 and P3 high, MAP low", o: { Rr: 130 }, s: [18, 380], at: "ret", m: [1], n: ["**Same circuit pattern as hypertension, but MAP is low.** The obstruction is in the return line or arterial cannula."], d: "Trace the line. Radiograph and echo for the cannula tip. Early surgical review.", no: "Do not change the oxygenator: the pressure drop is not raised." },
    vaclot: { va: 1, chip: "Oxygenator thrombosis", h: "P2 up, P3 down, pressure drop up", o: { Rm: 100 }, s: [18, 160], at: "oxy", m: [1], n: ["**Obstruction within the oxygenator.** The pressure drop usually rises before gas exchange deteriorates."], d: "Pre- and post-oxygenator gases. Plan the exchange as a brief rehearsed arrest: full ventilator support, epinephrine prepared, assigned roles, time off flow announced.", no: "Do not wait for complete occlusion. Time off flow is time without cardiac output." },
    vavaso: { va: 1, chip: "Low resistance", h: "MAP low, flow good", o: { svr: 11 }, s: [12, 380], at: "child", m: [1], n: ["**Normal pump function with vasoplegia:** sepsis, excess vasodilator, postoperative inflammation."], d: "Vasopressor and treatment of the cause. Then assess flow by SvO₂ and lactate.", no: "Do not give routine volume if P1 is normal and pulmonary edema is present." },
    vapump: { va: 1, chip: "Pump failure", h: "Flow reversed: clamp the return line", o: { H: 0, svr: 45, nat: 1 }, s: [18, "–"], at: "pump", back: 1, m: [1], n: ["**Retrograde flow** from the aorta to the venous side. A centrifugal pump is non-occlusive."], d: "**Clamp the return line** (and the left ventricle vent). Full ventilator support, epinephrine, CPR if no cardiac output. Hand crank for power or console failure. **Increase speed first, then unclamp.**", no: "Do not leave the line unclamped, and do not unclamp at low speed." }
  };
  function ecmo(k) {
    var s = E[k], r = eval_(s), b = eval_({ va: s.va }), norm = k === "vv" || k === "va", at = s.at, sat = s.s || [], back = s.back, L = s.chip + ": " + s.h + ". " + s.n.join(" "), was = function (v) { return norm ? null : v; };
    var dc = at === "rec" ? C1.a : C1.v, rc = s.gas ? C1.v : at === "oxy" ? C1.p : C1.a, Y = 176, o = "", hc = at === "child";
    o += box(12, 40, 62, 172, 8, hc ? C1.ht : C1.s, hc ? C1.h : C1.m, hc ? 2 : 1.2) + tx(43, 30, "Child", C1.k, "middle", 12, 1) + tx(43, 62, s.va ? "Carotid" : "Jugular", C1.m, "middle", 10.5) + tx(43, 75, s.va ? "artery" : "vein", C1.m, "middle", 10.5) + tx(43, 180, "Femoral", C1.m, "middle", 10.5) + tx(43, 193, "vein", C1.m, "middle", 10.5);
    o += pth("M238 140V66H74", rc, 3.4) + pth("M74 " + Y + "H126M158 " + Y + "H214", dc, 3.4);
    if (r.flow) o += arr(156, 66, back ? 0 : 180, rc) + arr(238, 124, back ? 90 : -90, rc) + arr(203, Y, back ? 180 : 0, dc) + (at === "drain" ? "" : arr(88, Y, back ? 180 : 0, dc));
    o += pump(142, Y, at === "pump" ? C1.h : C1.k, back ? 180 : 0) + tx(142, 208, "Pump", C1.k, "middle", 11);
    /* oxygenator: rectangle with a diagonal, blood side by color */
    o += '<path d="M214 140H262L214 212Z" style="fill:' + dc + '" opacity=".16"/><path d="M262 140V212H214Z" style="fill:' + rc + '" opacity=".2"/>' + box(214, 140, 48, 72, 3, "none", at === "oxy" ? C1.h : C1.k, at === "oxy" ? 2.4 : 1.6) + pth("M214 212L262 140", at === "oxy" ? C1.h : C1.k, 1.1);
    if (at === "oxy") o += [[226, 160, 4.5], [234, 170, 6], [227, 180, 3.5], [246, 182, 5], [240, 192, 3.5], [250, 166, 3]].map(function (q) { return dot(q[0], q[1], q[2], C1.h, "none"); }).join("");
    o += tx(238, 227, "Oxygenator", C1.k, "middle", 11);
    o += pth("M306 200H268", C1.g, 1.8) + arr(268, 200, 180, C1.g) + tx(310, 203.500, "Gas", C1.g, "start", 11, 1);
    /* measuring points */
    o += pth("M104 162V172M186 162V172M242 104H252", C1.m, 1) + dot(104, Y, 3.6, C1.b, C1.k) + dot(186, Y, 3.6, C1.b, C1.k) + dot(238, 104, 3.6, C1.b, C1.k);
    o += val(104, 144, "P1", r.p1, was(b.p1), 20) + val(184, 144, "P2", r.p2, was(b.p2), 15) + val(286, 108, "P3", r.p3, was(b.p3), 15);
    if (at === "drain") o += narrow(84, Y) + badge(84, 200, 1);
    if (at === "ret") o += narrow(196, 66) + badge(196, 42, 1);
    if (at === "oxy") o += badge(278, 170, 1);
    if (at === "pump") o += pth("M131 165l22 22M153 165l-22 22", C1.h, 2.6) + badge(170, 198, 1);
    if (at === "gas") o += cut(288, 200) + badge(288, 178, 1);
    if (at === "rec") o += pth("M43 86V160", C1.a, 3) + arr(43, 160, 90, C1.a) + badge(43, 122, 1);
    if (hc) o += badge(43, 122, 1);
    if (norm) o += badge(104, 196, 1) + badge(186, 196, 2) + badge(222, 104, 3);
    var h = '<div class="cwa">' + svg(236, o, L), B = s.va ? [15, 380] : [88, 65, 380], sv = norm ? B : sat;
    h += ["gas", "rec", "child"].indexOf(at) > -1 && !s.va ? cap("Oxygen saturation, %", 1) + svg(136, satline([sat[1], s.gas ? 47 : 100, sat[0]], [65, 100, 88]), "Saturation before the oxygenator, after it, and in the child") : cap("Circuit pressure, mmHg", !norm) + svg(158, profile([[8, r.p1, r.p2, r.p3, s.va ? r.map : 8], norm ? null : [8, b.p1, b.p2, b.p3, s.va ? b.map : 8]], { drain: 0, pump: 1, oxy: 2, ret: 3 }[at], ["Child", "P1", "P2", "P3", "Child"], ["drainage", "pump", "oxygenator", "return"]), "Pressure from the child through the circuit and back");
    h += kv(s.va ? [["Flow", r.flow, was(b.flow), 0.3, " L"], ["Drop", r.dp, was(b.dp), 20], ["MAP", r.map, was(b.map), 10], ["Pulse", sv[0], was(B[0]), 6]] : [["Flow", r.flow, was(b.flow), 0.3, " L"], ["Drop", r.dp, was(b.dp), 20], ["SpO₂", sv[0], was(B[0]), 6, "%"], ["PaO₂ after", sv[2], was(B[2]), 80]]);
    return h + "</div>";
  }
  /* B: the shape of the line is the diagnosis. v = [now, before]; bad = index of the faulty part */
  function profile(v, bad, names, parts, eff) {
    var X = [58, 122, 190, 256, 322], z = eff ? 0.168 : 0.21, y0 = eff ? 73 : 90, y = function (p) { return y0 - p * z; }, o = "", T = [C1.v, C1.m, C1.p, C1.a];
    parts.forEach(function (q, i) { o += '<rect x="' + X[i] + '" y="12" width="' + (X[i + 1] - X[i]) + '" height="112" style="fill:' + (i === bad ? C1.h : T[i]) + '" opacity="' + (i === bad ? 0.2 : 0.07) + '"/>' + tx((X[i] + X[i + 1]) / 2, 153, q, i === bad ? C1.h : C1.m, "middle", 10, i === bad ? 1 : 0); });
    (eff ? [-200, -100, 0, 100, 200, 300] : [-100, 0, 100, 200, 300]).forEach(function (p) { o += pth("M58 " + y(p).toFixed(1) + "H322", p ? C1.l : C1.m, p ? 0.8 : 1) + tx(50, y(p) + 3.500, neg(p), C1.m, "end", 10); });
    names.forEach(function (q, i) { o += tx(X[i], 139, q, i && i < 4 ? C1.k : C1.m, i === 4 ? "end" : "middle", 11, i && i < 4 ? 1 : 0).replace('x="322.0"', 'x="334"'); });
    var ln = function (a) { return a.map(function (p, i) { return (i ? "L" : "M") + X[i] + " " + y(p).toFixed(1); }).join(""); }, c = v[1] ? C1.h : C1.g;
    if (v[1]) o += pth(ln(v[1]), C1.m, 1.8, 'stroke-dasharray="5 4"') + [1, 2, 3].map(function (i) { return dot(X[i], y(v[1][i]), 3, C1.b, C1.m, 1.6); }).join("");
    o += '<path d="' + ln(v[0]) + "L322 " + y(0) + "H58Z" + '" style="fill:' + c + '" opacity=".1"/>' + pth(ln(v[0]), c, 2.8) + [1, 2, 3].map(function (i) { return dot(X[i], y(v[0][i]), 4.2, c, C1.b, 1.8); }).join("");
    if (eff) { var mid = function (a) { return (a[2] + a[3]) / 2; }, E0 = eff[0], m = mid(v[0]); o += pth("M190 " + y(E0).toFixed(1) + "H256", C1.e, 3) + pth("M223 " + y(m).toFixed(1) + "V" + y(E0).toFixed(1), C1.e, 1.6, 'stroke-dasharray="2 2"') + dot(223, y(E0), 3, C1.e, C1.b, 1) + tx(223, y(E0) + 12, eff[3] || "effluent", C1.e, "middle", 10, 1).replace('style="', 'stroke-width="3" style="paint-order:stroke;stroke:' + C1.b + ';'); }
    return o;
  }
  function satline(a, b) {
    var X = [84, 190, 296], y = function (v) { return 104 - (v - 40) * 1.4; }, o = "", ln = function (q) { return q.map(function (v, i) { return (i ? "L" : "M") + X[i] + " " + y(v).toFixed(1); }).join(""); };
    [40, 60, 80, 100].forEach(function (v) { o += pth("M58 " + y(v) + "H322", C1.l, 0.8) + tx(50, y(v) + 3.500, v, C1.m, "end", 10); }); ["Before oxygenator", "After", "Child"].forEach(function (n, i) { o += tx(X[i] + (i ? 0 : 12), 124, n, C1.k, "middle", 11, 1); });
    o += pth(ln(b), C1.m, 1.8, 'stroke-dasharray="5 4"') + b.map(function (v, i) { return dot(X[i], y(v), 3, C1.b, C1.m, 1.6); }).join("") + pth(ln(a), C1.h, 2.8);
    return o + a.map(function (v, i) { return dot(X[i], y(v), 4.2, v === b[i] ? C1.g : C1.h, C1.b, 1.8) + (v === b[i] ? "" : tx(X[i] + (i - 1) * 10, y(v) + (i === 1 ? -9 : 4), v, C1.h, ["end", "middle", "start"][i], 12.5, 1)); }).join("");
  }

  /* ---------- CKRT ---------- */
  var K0 = { Ra: 80, Rf: 70, Rr: 80, T: 100 };
  function ck(o) { o = mix(K0, o); var f = o.Rr + o.Rf, e = (f + o.Rr) / 2 - o.T; return { a: -o.Ra, f: f, r: o.Rr, e: e, t: o.T, d: f - o.Rr }; }
  var C = {
    ckn: { chip: "Normal", h: "Four pressures, two calculated values", m: [1, 2, 3, 4], at: 0, n: ["**Access:** aspiration from the catheter, therefore negative.", "**Filter:** before the filter, the highest.", "**Return:** resistance in the return limb.", "**Effluent:** the fluid side of the membrane."], x: "Drop = filter − return: hollow-fiber resistance. TMP = (filter + return) ÷ 2 − effluent: gradient across the membrane. Pressures in mmHg; document baseline values and compare hourly." },
    cka: { chip: "Access low", h: "Access very negative", o: { Ra: 260 }, m: [1], at: "acc", n: ["**Impaired access flow.** Kink, clamp, tip against the vessel wall, hip or neck flexion, cough, hypovolemia, or blood flow excessive for the catheter. Other pressures change little."], d: "Catheter first: trace, reposition, aspirate. Then volume, and reduced fluid removal for hypovolemia. Lumen reversal is a rescue measure; it causes recirculation.", no: "Do not give a routine bolus. Reducing blood flow resolves the alarm but increases filtration fraction and filter clotting." },
    ckr: { chip: "Return high", h: "Filter and return rise together", o: { Rr: 250 }, m: [1], at: "ret", n: ["**Obstruction distal to the filter:** kink, clamp, clot in the chamber or catheter. Drop and TMP are unchanged, so the filter is patent."], d: "Trace from the chamber to the catheter. Inspect the chamber for clot. Aspirate the lumen.", no: "Do not attribute this to the filter. Do not flush clot into the patient." },
    ckd: { chip: "Return drops", h: "Return near zero: disconnection until excluded", o: { Rr: 5 }, m: [1], at: "off", n: ["**Possible return-line disconnection with ongoing hemorrhage driven by the pump.**"], d: "Inspect the catheter immediately. If disconnected: stop the pump, clamp both sides, apply pressure, call for help, replace blood loss.", no: "Do not silence the alarm. Keep all connections visible." },
    ckt: { chip: "Filter clotting", h: "Drop and TMP both rise", o: { Rf: 220, T: 250 }, m: [1], at: "clot", n: ["**Thrombosis of the hollow fibers.** Filter pressure is high and return is normal."], d: "Early blood return and planned set change. Then correct the cause: anticoagulation, filtration fraction, pump interruptions, catheter.", no: "Do not delay until blood return is impossible." },
    ckg: { chip: "Membrane clogging", h: "TMP rises, drop stays flat", o: { T: 270 }, m: [1], at: "clog", n: ["**Protein deposition occludes the membrane pores.** Blood flow through the fibers is preserved, but clearance falls."], d: "Over hours: increase prefilter replacement, plan a set change. **Within minutes:** assess for a clamped or kinked dialysate line, often after a bag change." },
    cktr: { chip: "Clogging or clotting", h: "Follow both TMP and pressure drop", m: [1, 2], n: ["**Clogging:** isolated rise in TMP.", "**Clotting:** TMP and drop rise together."], x: "Example trends from baseline values at the start of the set." },
    ckair: { chip: "Air", h: "Pumps stop, return clamp shuts", m: [1, 2], at: "air", n: ["**Air in the chamber.** Loose connection, empty bag or syringe, poor priming.", "**The clamp is the last barrier** against air embolism."], d: "Identify the source and remove air following the on-screen steps. Air throughout the return line: change the set. Suspected air embolism: clamp, 100% oxygen, resuscitate.", no: "Do not release the clamp to restart flow." },
    ckb: { chip: "Blood leak", h: "Effluent red or brown", m: [1], at: "leak", n: ["**Membrane rupture, or discolored effluent:** myoglobin, free hemoglobin, bilirubin, hydroxocobalamin, bubbles or a dirty detector."], d: "Send effluent for a red blood cell count. **Cells present: stop and change the set.** Return of the blood by unit policy.", no: "Do not override it without a cell count." },
    ckf: { chip: "Fluid infusion sites", h: "Citrate, replacement, dialysate, calcium", m: [1, 2, 3, 4, 5], at: "fluid", n: ["**Citrate** before the pump: it chelates calcium, preventing circuit clotting.", "**Prefilter replacement** dilutes the blood. Longer filter life; slightly lower clearance.", "**Dialysate** flows countercurrent to blood: small-solute clearance by diffusion.", "**Postfilter replacement** gives higher clearance but causes hemoconcentration.", "**Calcium** is replaced through a separate central line."], x: "Heparin, if used, is infused at the citrate port and requires no calcium line." }
  };
  function ckrt(k) {
    if (k === "cktr") return trend();
    var s = C[k], r = ck(s.o), b = ck({}), at = s.at, o = "", stop = at === "air", fl = at === "fluid", plain = fl || stop || at === "leak", was = function (v) { return s.o ? v : null; }, L = s.chip + ": " + s.h + ". " + s.n.join(" "), ec = at === "leak" ? C1.h : C1.e;
    o += box(12, 44, 62, 168, 8, C1.s, C1.m, 1.2) + tx(43, 34, "Child", C1.k, "middle", 12, 1) + tx(43, 118, "Dialysis", C1.m, "middle", 10.5) + tx(43, 131, "catheter", C1.m, "middle", 10.5);
    o += pth("M74 70H120M152 70H234V94", C1.v, 3.4) + (at === "off" ? pth("M234 166V190H96", C1.a, 3.4) + pth("M74 190H80", C1.a, 3.4) : pth("M234 166V190H74", C1.a, 3.4));
    if (!stop) o += arr(170, 70, 0, C1.v) + arr(196, 190, 180, C1.a);
    o += pump(136, 70, stop ? C1.h : C1.k) + tx(136, 100, stop ? "Stopped" : "Pump", stop ? C1.h : C1.k, "middle", 11, stop ? 1 : 0);
    /* filter: hollow fibers */
    var hot = at === "clot" || at === "clog"; o += box(212, 94, 44, 72, 4, C1.b, hot ? C1.h : C1.k, hot ? 2.4 : 1.6); for (var i = 0; i < 5; i++) o += pth("M" + (218 + i * 8) + " 98V162", at === "clot" ? C1.h : C1.a, at === "clot" ? 5 : 3, at === "clog" ? 'opacity=".45"' : "") + (at === "clog" ? pth("M" + (221.5 + i * 8) + " 99V162", C1.h, 1.8, 'stroke-dasharray="3 2.500"') : ""); o += tx(206, 134, "Filter", C1.k, "end", 11);
    /* fluids */
    o += pth("M256 110H318", ec, 2.6) + arr(300, 110, 0, ec) + (plain ? tx(334, 100, "Effluent", ec, "end", 11, 1) : "") + pth("M318 152H256", C1.d, 2.6) + arr(278, 152, 180, C1.d) + tx(334, 168, "Dialysate", C1.d, "end", 11, 1);
    /* chamber with air detector and clamp */
    o += box(140, 176, 22, 28, 4, C1.b, stop || at === "ret" ? C1.h : C1.k, 1.5) + '<rect x="141" y="' + (stop ? 194 : 183) + '" width="20" height="' + (stop ? 9 : 20) + '" rx="2" style="fill:' + C1.a + '" opacity=".35"/>' + tx(154, 220, "Chamber", C1.k, "middle", 11) + pth("M112 180V200", stop ? C1.h : C1.k, stop ? 5 : 1.6, stop ? "" : 'stroke-dasharray="4 12"') + tx(110, 220, "Clamp", stop ? C1.h : C1.k, "middle", 11, stop ? 1 : 0);
    if (!plain) o += dot(96, 70, 3.6, C1.b, C1.k) + dot(200, 70, 3.6, C1.b, C1.k) + dot(90, 190, 3.6, C1.b, C1.k) + dot(280, 110, 3.6, C1.b, C1.k) + val(104, 41, "Access", r.a, was(b.a), 40) + val(200, 41, "Filter", r.f, was(b.f), 40) + val(106, 156, "Return", r.r, was(b.r), 40) + val(300, 84, "Effluent", r.e, was(b.e), 40);
    if (!at) o += badge(96, 92, 1) + badge(188, 92, 2) + badge(84, 210, 3) + badge(280, 130, 4);
    if (at === "acc") o += narrow(84, 70) + badge(84, 94, 1);
    if (at === "ret") o += [[147, 192, 4], [155, 197, 4.5], [152, 187, 3]].map(function (q) { return dot(q[0], q[1], q[2], C1.h, "none"); }).join("") + badge(180, 200, 1);
    if (at === "off") o += cut(88, 190) + badge(84, 210, 1);
    if (hot) o += badge(272, 131, 1);
    if (stop) o += [[147, 182, 2.4], [154, 187, 3], [149, 190, 1.8], [156, 180, 1.6]].map(function (q) { return dot(q[0], q[1], q[2], C1.b, C1.h, 1.3); }).join("") + badge(180, 200, 1) + badge(94, 172, 2);
    if (at === "leak") o += badge(300, 82, 1);
    if (fl) o += [[98, "citrate", 1, C1.e, 70, 44], [188, "before filter", 2, C1.d, 70, 44]].map(function (q) { return pth("M" + q[0] + " 46V64", q[3], 2.6) + arr(q[0], 61, 90, q[3]) + tx(q[0], 38, q[1], C1.k, "middle", 11) + badge(q[0], 18, q[2]); }).join("") + badge(306, 134, 3) + pth("M196 228V197", C1.d, 2.6) + arr(196, 201, -90, C1.d) + tx(208, 224, "after filter", C1.k, "start", 11) + badge(276, 220, 4) + pth("M43 232V216", C1.p, 2.6) + arr(43, 216, -90, C1.p) + tx(52, 234, "calcium, central line", C1.k, "start", 11) + badge(24, 230, 5);
    var h = '<div class="cwa">' + svg(fl ? 242 : 230, o, L); if (plain) return h + "</div>";
    h += cap("Circuit pressure, mmHg", !!s.o) + svg(158, profile([[5, r.a, r.f, r.r, at === "off" ? 0 : 5], s.o ? [5, b.a, b.f, b.r, 5] : null], { acc: 0, clot: 2, clog: 2, ret: 3, off: 3 }[at], ["Child", "Access", "Filter", "Return", "Child"], ["catheter", "pump", "filter", "return"], [r.e, s.o ? b.e : null, b.t]), "Pressure from the catheter through the filter and back; TMP is the distance from the blood line to the effluent line");
    return h + kv([["Drop, filter − return", r.d, was(b.d), 40], ["TMP, blood to effluent", r.t, was(b.t), 40]]) + "</div>";
  }
  function trend() {
    var H = 186, o = "";
    [["Clogging", 38, function (t) { return 80 + 190 * Math.pow(t / 5, 1.7); }, function (t) { return 70 + 3 * t; }, 1], ["Clotting", 206, function (t) { return 80 + 200 * Math.pow(t / 5, 2); }, function (t) { return 70 + 165 * Math.pow(t / 5, 2.2); }, 2]].forEach(function (q) {
      var x0 = q[1], X = function (t) { return x0 + t * 23.6; }, Y = function (v) { return 148 - v * 0.38; }, l = function (f) { var d = "", t; for (t = 0; t <= 5.01; t += 0.125) d += (t ? "L" : "M") + X(t).toFixed(1) + " " + Y(f(t)).toFixed(1); return d; };
      o += badge(x0 + 8, 14, q[4]) + tx(x0 + 22, 18, q[0], C1.k, "start", 13, 1); [0, 100, 200, 300].forEach(function (v) { o += pth("M" + x0 + " " + Y(v) + "h122", v ? C1.l : C1.m, v ? 0.8 : 1) + tx(x0 - 6, Y(v) + 3.500, v, C1.m, "end", 10); }); [0, 1, 2, 3, 4, 5].forEach(function (t) { o += tx(X(t), 162, t, C1.m, "middle", 10); }); o += tx(x0 + 60, 178, "hours", C1.m, "middle", 10.5);
      o += pth(l(q[2]), C1.h, 2.8) + pth(l(q[3]), C1.v, 2.8) + tx(X(2.7), Y(q[2](3)) - 12, "TMP", C1.h, "end", 12, 1) + tx(X(4.9), Y(q[3](q[4] === 1 ? 5 : 3.4)) + 18, "Drop", C1.v, "end", 12, 1);
    });
    return '<div class="cwa">' + svg(H, o, "Clogging: TMP rises alone. Clotting: TMP and drop rise together.") + "</div>";
  }

  var ALL = {}; [[E, ecmo], [C, ckrt]].forEach(function (g) { Object.keys(g[0]).forEach(function (k) { g[0][k].fn = g[1]; ALL[k] = g[0][k]; }); });
  function draw(k) { return ALL[k].fn(k); }
  var EN = "Pressures in mmHg and flow in L/min are calculated for a 20 kg child; SpO₂, PaO₂ and pulse pressure are examples. Orange marks what changed. Blue: deoxygenated blood; red: oxygenated; purple: mixed.";
  var SETS = [
    { id: "vv-press", title: "Flow alarms on the circuit", k: ["vv", "vvdrain", "vvret", "vvclot", "vvpump"], ids: ["ecmo-vv"], note: EN },
    { id: "vv-sat", title: "SpO₂ low, pressures normal", k: ["vvgas", "vvrec", "vvdem"], ids: ["ecmo-vv"], note: EN },
    { id: "va-press", title: "Flow and BP alarms on the circuit", k: ["va", "vadrain", "vahigh", "varet", "vaclot", "vavaso", "vapump"], ids: ["ecmo-va"], note: EN },
    { id: "ck-press", title: "Pressure alarms on the circuit", k: ["ckn", "cka", "ckr", "ckd", "ckt", "ckg", "cktr"], ids: ["ckrt"], note: "Example values at a fixed blood flow. Orange marks a change of 40 mmHg or more. TMP is the distance from the blood line down to the effluent line." },
    { id: "ck-safe", title: "Safety alarms and fluids", k: ["ckair", "ckb", "ckf"], ids: ["ckrt"], note: "Alarm names vary by machine; the causes are the same." }
  ];
  return { kit: { film: film, lead: lead, C1: C1, tx: tx, pth: pth, box: box, dot: dot, arr: arr, badge: badge, svg: svg, kv: kv, cap: cap, narrow: narrow, neg: neg, val: val, pump: pump, cut: cut, profile: profile }, C: ALL, SETS: SETS, draw: draw, solve: solve, VV0: VV0, VA0: VA0, eval: eval_, ck: ck, set: function (k) { return ECGWAVE.wrap(ALL, draw, k); }, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(ALL, draw, s.k)); }, note: s.note }; }) };
})();
