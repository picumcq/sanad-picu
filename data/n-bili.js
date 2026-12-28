"use strict";
/* Newborn jaundice: AAP 2022 hour-by-hour lines, the chart, the calculator, BIND-M and the chapter. */
var BILI = (function () {
  // Each curve: first value (hour 1) in tenths of mg/dL, then the step up for every next hour to hour 336. "z12." = twelve hours with no step.
  // Key: p phototherapy or e exchange, 0 no risk factor or 1 any risk factor, then weeks at birth.
  var RAW = {"p040": "89:22322221222222221222212212212212212121212112121121121112111121111112101111111111011110111011011z240.",
    "p039": "84:22232221222222222122221221221221221212121212112112112112111121111111112110111111111011110111011z13.1z23.1z22.1z179.",
    "p038": "79:222222222222221222212221221221221212121212121121121121112111111211111111111111011111011101110101z17.1z22.1z23.1z22.1z22.1z22.1z23.1z22.1z23.1z22.1z11.",
    "p037": "74:222222222222122221222122212122121212121212121121121112111121111111111111111111110111101110110101z22.1z23.1z22.1z22.1z23.1z22.1z22.1z23.1z22.1z23.1z5.",
    "p036": "69:2222222221222221222122212212122121212121121211211121112111112111111111111110111110111101101101z5.1z22.1z22.1z23.1z22.1z22.1z23.1z22.1z23.1z23.1z22.10",
    "p035": "64:2222222122222122221221221221212121212121211211211121111211111111111111111111110111011101101101z10.1z22.1z22.1z22.1z23.1z22.1z22.1z23.1z22.1z23.1z20.",
    "p138": "64:2222122222212222122122121221212121212112112112111211111211111111111111101111101110110110110101z241.",
    "p137": "59:22222122222122221221221221212121212121121211121121111211111111111111111111110111101101101101101z15.1z18.1z19.1z185.",
    "p136": "54:22221222221222122122121221212121211212112112111211111211111111111111111011110111011101101010101z7.1z19.1z19.1z20.1z16.1z19.1z18.1z19.1z18.1z19.1z18.1z19.1z17.",
    "p135": "49:222122221222122122122121212121211212112111211121111112111111111111011111101110110110110101011001z18.1z18.1z19.1z18.1z19.1z18.1z19.1z17.1z20.1z19.1z19.1z18.1z5.",
    "e038": "180:221212121212112121121121112111112111111111111111111111011111011101101101011010101010100101001z242.",
    "e037": "170:1221212121211212112121121112111211112111111111111111111111111011110111011101101011010101010101z11.1z14.1z15.1z12.1z185.",
    "e036": "159:212121121212112112112111211121112111111211111111111111111111011111101110111011011011011010101z4.1z11.1z12.1z12.1z12.1z13.1z13.1z14.1z14.1z15.1z16.1z15.1z19.1z19.1z20.1z18.",
    "e035": "149:1121211211211211211121112111211111211111111121111111111110111111111011111011101110110110110101z8.1z10.1z9.1z10.1z10.1z11.1z10.1z11.1z12.1z11.1z12.1z11.1z14.1z13.1z14.1z14.1z16.1z14.1z13.",
    "e138": "148:211211211121111211111121111111121111111111110111111111011111011110111011011101101011010110101z242.",
    "e137": "143:1211211211121112111121111121111111111111111111111110111111011110111011101101101101101011010101z12.1z15.1z17.1z13.1z180.",
    "e136": "137:2112112112111211121111121111111111111111111111110111110111101101110110101101011010101010101001z10.1z12.1z10.1z13.1z11.1z14.1z13.1z16.1z16.1z18.1z14.1z21.1z21.1z23.1z15.",
    "e135": "131:2121121211121112111211111111211111111101111111101111011101101101101011010110100100101001001001z9.1z9.1z9.1z9.1z12.1z8.1z12.1z8.1z14.1z8.1z14.1z8.1z17.1z6.1z17.1z20.1z17.1z14.1z12."};
  var K = 17.1, cache = {};
  // Born before 35 weeks: by weeks now. [from, to, lights low, lights high, exchange low, exchange high]
  var PRE = [[0, 28, 5, 6, 11, 14], [28, 30, 6, 8, 12, 14], [30, 32, 8, 10, 13, 16], [32, 34, 10, 12, 15, 18], [34, 99, 12, 14, 17, 19]];
  function curve(k) {
    if (cache[k]) return cache[k]; var s = RAW[k], i = s.indexOf(":"), v = +s.slice(0, i), out = [null, v / 10];
    s.slice(i + 1).replace(/z(\d+)\.|\d/g, function (m, n) { if (n) for (n = +n; n--;) out.push(v / 10); else { v += +m; out.push(v / 10); } return ""; });
    return (cache[k] = out);
  }
  function keyOf(kind, ga, risk) { var g = Math.max(35, Math.min(kind === "p" && !risk ? 40 : 38, ga)); return kind + (risk ? 1 : 0) + g; }
  // Lines at one hour. Hours are read down to the whole hour, which is the lower, safer line.
  function lines(ga, risk, h) { h = Math.floor(h); if (!(h >= 1 && h <= 336)) return null; var p = curve(keyOf("p", ga, risk))[h], e = curve(keyOf("e", ga, risk))[h]; return { p: p, c: r1(e - 2), e: e }; }
  function pre(pma) { return PRE.find(function (r) { return pma < r[1]; }); }
  function txt(mg, u) { return u === "umol" ? String(Math.round(mg * K)) : r1(mg, 1).toFixed(1); }
  function unit(u) { return u === "umol" ? "µmol/L" : "mg/dL"; }

  function svg(b, W) {
    var H = W < 480 ? 300 : 360, L = 34, R = 10, T = 14, B = 30, w = W - L - R, h = H - T - B, u = b.u, um = u === "umol";
    var ptsv = [b.tsb, b.t0].filter(function (x) { return x != null; });
    var lo = Math.max(0, Math.min.apply(null, [4].concat(ptsv.map(function (x) { return Math.floor(x - 2); })))), hi = Math.max.apply(null, [b.pre ? 22 : 30].concat(ptsv.map(function (x) { return Math.ceil(x + 2); })));
    var x0 = b.pre ? 24 : 0, x1 = b.pre ? 37 : b.h > 160 ? 336 : 168;
    function X(v) { return L + (Math.max(x0, Math.min(x1, v)) - x0) / (x1 - x0) * w; }
    function Y(v) { return T + (hi - v) / (hi - lo) * h; }
    function f(n) { return n.toFixed(1); }
    var s = "", i;
    if (b.pre) {
      s += '<rect class="z0" x="' + L + '" y="' + T + '" width="' + w + '" height="' + h + '"/>';
      PRE.forEach(function (r) { var a = X(r[0]), z = X(r[1]), q = function (c, top, bot) { s += '<rect class="' + c + '" x="' + f(a) + '" y="' + f(Y(top)) + '" width="' + f(z - a) + '" height="' + f(Y(bot) - Y(top)) + '"/>'; }; q("z1", r[4], r[2]); q("z3", hi, r[4]); });
      PRE.forEach(function (r) { var a = X(r[0]), z = X(r[1]); [[2, "lp"], [3, "lp d"], [4, "le"], [5, "le d"]].forEach(function (k) { s += '<path class="' + k[1] + '" d="M' + f(a) + " " + f(Y(r[k[0]])) + "H" + f(z) + '"/>'; }); });
    } else {
      var P = curve(keyOf("p", b.ga, b.risk)), E = curve(keyOf("e", b.ga, b.risk)), path = function (c, d, from, to) { var o = ""; for (i = from; i <= to; i++) o += (o ? "L" : "M") + f(X(i)) + " " + f(Y(c[i] - d)); return o; }, area = function (c, d) { return path(c, d, 1, x1) + "L" + f(X(x1)) + " " + f(Y(hi)) + "L" + f(X(1)) + " " + f(Y(hi)) + "Z"; };
      s += '<rect class="z0" x="' + L + '" y="' + T + '" width="' + w + '" height="' + h + '"/><path class="z1" d="' + area(P, 0) + '"/><path class="z2" d="' + area(E, 2) + '"/><path class="z3" d="' + area(E, 0) + '"/>';
    }
    // grid and axes
    (um ? [100, 200, 300, 400, 500, 600] : [5, 10, 15, 20, 25, 30, 35, 40]).forEach(function (t) { var m = um ? t / K : t; if (m < lo || m > hi) return; s += '<path class="g" d="M' + L + " " + f(Y(m)) + "H" + (W - R) + '"/><text class="ax" x="' + (L - 6) + '" y="' + f(Y(m) + 4) + '" text-anchor="end">' + t + "</text>"; });
    if (b.pre) for (i = 24; i <= 36; i += 2) s += '<text class="ax" x="' + f(X(i)) + '" y="' + (H - B + 16) + '" text-anchor="' + (i === 24 ? "start" : "middle") + '">' + i + "</text>";
    else for (i = 0; i <= x1; i += x1 > 168 ? 48 : 24) s += '<path class="g" d="M' + f(X(i)) + " " + T + "V" + (H - B) + '"/><text class="ax" x="' + f(X(i)) + '" y="' + (H - B + 16) + '" text-anchor="' + (i === x1 ? "end" : "middle") + '">' + (i ? i / 24 + " d" : "Birth") + "</text>";
    if (!b.pre) {
      s += '<path class="lp d" d="' + path(P, 0, 1, 24) + '"/><path class="lp" d="' + path(P, 0, 24, x1) + '"/><path class="lc" d="' + path(E, 2, 1, x1) + '"/><path class="le d" d="' + path(E, 0, 1, 24) + '"/><path class="le" d="' + path(E, 0, 24, x1) + '"/>';
      var at = Math.round(x1 * 0.985), tx = W - R - 6;
      s += [["Exchange", Y(E[at]) - 7], ["Escalate care", Y(E[at] - 1) + 4], ["Phototherapy", Y((P[at] + E[at] - 2) / 2) + 4], ["Below the line", Y(P[at]) + 20]].map(function (t) { return '<text class="zl" x="' + tx + '" y="' + f(t[1]) + '" text-anchor="end">' + t[0] + "</text>"; }).join("");
    } else s += [["Exchange", Y(20.2)], ["Phototherapy", Y(15.2)], ["Below the line", Y(lo) - 6]].map(function (t) { return '<text class="zl" x="' + (W - R - 6) + '" y="' + f(t[1]) + '" text-anchor="end">' + t[0] + "</text>"; }).join("");
    s += '<path class="cx" d="M0 0" visibility="hidden"/>';
    var bx = b.pre ? b.pma : b.h;
    if (bx != null) {
      s += '<path class="at" d="M' + f(X(bx)) + " " + (b.tsb != null ? f(Y(b.tsb)) : T) + "V" + (H - B) + '"/>';
      if (b.t0 != null && b.h0 >= 0) s += '<path class="tr0" d="M' + f(X(b.h0)) + " " + f(Y(b.t0)) + "L" + f(X(b.h)) + " " + f(Y(b.tsb)) + '"/><circle class="p0" cx="' + f(X(b.h0)) + '" cy="' + f(Y(b.t0)) + '" r="4.5"/>';
      if (b.tsb != null) {
        var px = X(bx), py = Y(b.tsb), v = txt(b.tsb, u), bw = v.length * 8.6 + 14, left = px + bw + 12 > W - R, rx = left ? px - bw - 11 : px + 11, ry = Math.max(T + 1, Math.min(H - B - 25, py - 12));
        s += '<circle class="pt" cx="' + f(px) + '" cy="' + f(py) + '" r="6.5"/><rect class="tag" x="' + f(rx) + '" y="' + f(ry) + '" width="' + f(bw) + '" height="24" rx="7"/><text class="tv" x="' + f(rx + bw / 2) + '" y="' + f(ry + 16.5) + '" text-anchor="middle">' + v + "</text>";
      }
    }
    b.X = X; b.span = [Math.max(1, x0), x1]; b.box = [L, R, T, B, W, H];
    return '<svg viewBox="0 0 ' + W + " " + H + '" tabindex="0" role="img" aria-label="' + (b.pre ? "Bilirubin ranges by postmenstrual age" : "Bilirubin lines by age in hours, born at " + (b.ga > 39 ? "40 weeks or more" : b.ga + " weeks") + (b.risk ? ", with a risk factor" : ", no risk factor")) + (b.tsb != null ? ". This infant: " + txt(b.tsb, u) + " " + unit(u) + ". " + b.verdict : "") + '">' + s + "</svg>";
  }
  function readout(b, at) {
    if (b.pre) { var r = pre(at); return "<b>" + Math.floor(at) + " weeks now</b> Phototherapy " + txt(r[2], b.u) + "–" + txt(r[3], b.u) + " · Exchange " + txt(r[4], b.u) + "–" + txt(r[5], b.u); }
    var l = lines(b.ga, b.risk, at); return "<b>" + Math.floor(at) + " h</b> Phototherapy " + txt(l.p, b.u) + " · Escalate " + txt(l.c, b.u) + " · Exchange " + txt(l.e, b.u);
  }
  function gap(x, line, u) { var d = r1(line - x, 1); return d > 0 ? txt(d, u) + " below" : d < 0 ? txt(-d, u) + " above" : "at the line"; }
  function view(b) {
    var u = b.u, c = [], day = "";
    if (b.pre && b.pma != null) { var r = pre(b.pma); c = [["Phototherapy", txt(r[2], u) + "–" + txt(r[3], u), "start range"], ["Exchange", txt(r[4], u) + "–" + txt(r[5], u), "range"]]; }
    else if (!b.pre && b.h != null) { var l = lines(b.ga, b.risk, b.h); c = [["Phototherapy", l.p], ["Escalate care", l.c], ["Exchange", l.e]].map(function (x) { return [x[0], txt(x[1], u), b.tsb != null ? gap(b.tsb, x[1], u) : "at " + Math.floor(b.h) + " h"]; }); }
    if (!b.pre) day = '<details class="bdt"><summary>Lines by age, ' + unit(u) + '</summary><table><thead><tr><th scope="col">Age</th><th scope="col">Phototherapy</th><th scope="col">Escalate</th><th scope="col">Exchange</th></tr></thead><tbody>' + [12, 24, 36, 48, 60, 72, 96, 120, 168, 336].map(function (h) { var l = lines(b.ga, b.risk, h); return '<tr><th scope="row">' + h + " h</th>" + [l.p, l.c, l.e].map(function (x) { return '<td class="num">' + txt(x, u) + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></details>";
    else day = '<details class="bdt"><summary>Ranges by weeks postmenstrual age, ' + unit(u) + '</summary><table><thead><tr><th scope="col">Weeks now</th><th scope="col">Phototherapy</th><th scope="col">Exchange</th></tr></thead><tbody>' + PRE.map(function (r, i) { return '<tr><th scope="row">' + ["Under 28", "28–29", "30–31", "32–33", "34 and over"][i] + '</th><td class="num">' + txt(r[2], u) + "–" + txt(r[3], u) + '</td><td class="num">' + txt(r[4], u) + "–" + txt(r[5], u) + "</td></tr>"; }).join("") + "</tbody></table></details>";
    return '<div class="bv v' + (b.level == null ? "n" : b.level) + '"><b>' + b.verdict + "</b><span>" + b.sub + "</span></div>" + (c.length ? '<dl class="quick bq">' + c.map(function (q) { return "<div><dt>" + q[0] + '</dt><dd class="num">' + q[1] + "</dd><dd>" + q[2] + "</dd></div>"; }).join("") + "</dl>" : "") + '<div class="bch"><p class="bro num">' + (b.pre ? "Tap the chart for any week" : "Tap or drag the chart for any hour") + '</p><div class="bsv"></div><p class="bk"><span>' + unit(u) + (b.pre ? " against postmenstrual age. Solid line: lower end, for a risk factor" : " against age") + "</span></p></div>" + day;
  }
  function wire(root, b) {
    var box = root.querySelector(".bsv"), out = root.querySelector(".bro"), cur = null; if (!box) return;
    function draw() { var W = Math.round(Math.max(256, Math.min(900, box.clientWidth || 340))); box.innerHTML = svg(b, W); }
    function mark(v) { v = Math.max(b.span[0], Math.min(b.span[1], v)); cur = v; out.innerHTML = readout(b, v); var c = box.querySelector(".cx"), x = b.X(v).toFixed(1); c.setAttribute("d", "M" + x + " " + b.box[2] + "V" + (b.box[5] - b.box[3])); c.setAttribute("visibility", "visible"); }
    function move(e) { var s = box.querySelector("svg"), q = s.getBoundingClientRect(), x = (e.clientX - q.left) / q.width * b.box[4], g = b.box; mark((b.pre ? 24 : 0) + (x - g[0]) / (g[4] - g[0] - g[1]) * (b.span[1] - (b.pre ? 24 : 0))); }
    box.addEventListener("pointerdown", move); box.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse" || e.buttons) move(e); });
    box.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); mark((cur == null ? (b.pre ? b.pma : b.h) || b.span[0] : cur) + d * (b.pre ? 1 : e.shiftKey ? 12 : 1)); });
    draw(); if (window.ResizeObserver) { var last = box.clientWidth; new ResizeObserver(function () { if (Math.abs(box.clientWidth - last) > 4) { last = box.clientWidth; draw(); } }).observe(box); }
  }

  var RISK = [["dat", "Immune hemolysis (DAT+)"], ["g6pd", "G6PD deficiency"], ["hem", "Other hemolysis"], ["sep", "Sepsis"], ["ill", "Clinical instability in last 24 h"], ["alb", "Albumin below 3 g/dL"]];
  function compute(v) {
    var ga = +v.ga, u = v.u === "umol" ? "umol" : "mg", k = u === "umol" ? 1 / K : 1; if (!v.ga) return null;
    var arr = function (x) { return Array.isArray(x) ? x.slice() : []; }, more = arr(v.more), has = function (x) { return more.indexOf(x) > -1; }, risks = arr(v.risk), tsb = v.tsb == null ? null : v.tsb * k, L = [], b = { u: u, ga: ga, tsb: tsb };
    var bad = function (t) { return { headline: ["Check", t], lines: [] }; };
    if (tsb != null && !(tsb > 0 && tsb <= 60)) return bad(u === "umol" ? "Bilirubin in µmol/L" : tsb > 60 ? "Is this µmol/L? Change the unit" : "Bilirubin must be above 0");
    var alb = has("alb") ? v.alb : null; if (alb != null && !(alb > 0 && alb < 7)) return bad("Albumin in g/dL, not g/L");
    if (alb != null && alb < 3 && risks.indexOf("alb") < 0) risks.push("alb");
    b.risk = risks.length > 0; var hemo = risks.some(function (x) { return x === "dat" || x === "g6pd" || x === "hem"; });
    if (ga < 35) {
      b.pre = true; b.pma = v.pma == null ? null : v.pma; if (b.pma != null && !(b.pma >= 22 && b.pma <= 44)) return bad("Weeks now, 22 to 44");
      if (b.pma == null) { b.verdict = "Add the weeks now"; b.sub = "Weeks at birth plus age in weeks"; return { headline: [b.verdict, "–"], bili: b, lines: [] }; }
      var q = pre(b.pma);
      if (tsb == null) { b.verdict = "Thresholds for this infant"; b.sub = Math.floor(b.pma) + " weeks now"; }
      else if (tsb >= (b.risk ? q[4] : q[5])) { b.level = 4; b.verdict = "Exchange transfusion range"; b.sub = "Immediate neonatology referral"; L.push("**Now:** intensive phototherapy, urgent crossmatch, and prepare for exchange."); }
      else if (tsb >= q[4]) { b.level = 3; b.verdict = "Inside the exchange range"; b.sub = "Immediate discussion with neonatology"; L.push("**Now:** intensive phototherapy, crossmatch, repeat TSB within hours. The lower end is for an infant with a risk factor."); }
      else if (tsb >= (b.risk ? q[2] : q[3])) { b.level = 2; b.verdict = "Start phototherapy"; b.sub = "At or above the range for " + Math.floor(b.pma) + " weeks now"; }
      else if (tsb >= q[2]) { b.level = 1; b.verdict = "Inside the phototherapy range"; b.sub = "The lower end applies with a risk factor"; }
      else { b.level = 0; b.verdict = "Below the phototherapy range"; b.sub = "Continue monitoring"; }
      L.push("Ranges are expert opinion. Move toward the lower end for hypoalbuminemia, a rapid rise, hemolysis or clinical instability.");
      L.push("Continue using this table after 35 weeks if birth was before 35 weeks.");
      return { headline: [b.verdict, tsb == null ? "–" : txt(tsb, u) + " " + unit(u)], bili: b, lines: L };
    }
    var h = v.by === "t" ? (v.born != null && v.taken != null ? (v.taken - v.born) / 36e5 : null) : v.age;
    if (h != null && h < 0) return bad("Sample time is before birth"); if (h != null && h < 1) return bad("The lines start at 1 hour");
    if (h != null && h >= 337) return bad("The lines stop at 14 days");
    b.h = h; var ageT = h == null ? "" : Math.floor(h) + " h" + (h >= 24 ? " (day " + (Math.floor(h / 24) + 1) + ")" : "");
    var who = (ga >= 40 ? "40 weeks or more" : ga + " weeks") + ", " + (b.risk ? "with a risk factor" : "no risk factor");
    if (h == null || tsb == null) { b.verdict = h == null ? "Add the age in hours" : "Lines at " + ageT; b.sub = who; return { headline: [b.verdict, "–"], bili: b, lines: h == null ? [] : ["Add the TSB to place this infant on the chart."] }; }
    var l = lines(ga, b.risk, h), d = r1(l.p - tsb, 1), t1 = r1(tsb, 1), T = function (x) { return txt(x, u) + " " + unit(u); }, on = has("on");
    b.level = t1 >= l.e ? 4 : t1 >= l.c ? 3 : t1 >= l.p ? 2 : 0;
    b.sub = "TSB " + T(tsb) + " at " + ageT + " · " + who;
    var rise = null, dh = has("t0") ? v.dh : null, t0 = has("t0") && v.t0 != null ? v.t0 * k : null;
    if (t0 != null && dh != null) { if (!(dh > 0) || dh > h) return bad("Hours between the two samples"); b.t0 = t0; b.h0 = h - dh; rise = (tsb - t0) / dh; }
    if (b.level === 4) { b.verdict = "Exchange transfusion level"; L.push("**Now:** continuous intensive phototherapy, neonatology referral, and preparation for exchange.", "**Stat:** total and direct bilirubin, CBC, albumin, chemistry, DAT, G6PD, type and crossmatch.", "TSB every 2 h. If it falls below the line before the exchange starts and there are no signs of encephalopathy, the exchange may be deferred."); }
    else if (b.level === 3) { b.verdict = "Escalate care immediately"; L.push("**Medical emergency:** within 2 mg/dL of exchange. Move to NICU or PICU.", "Continuous intensive phototherapy, and IV fluid.", "**Stat:** total and direct bilirubin, CBC, albumin, chemistry, DAT, G6PD, type and crossmatch. TSB every 2 h.", "DAT positive and TSB rising despite phototherapy: consider IVIG 0.5–1 g/kg over 2 h."); }
    else if (on) {
      var st = v.on; if (st != null && !(st >= 1 && st <= h)) return bad("Age at start of phototherapy");
      if (st == null) { b.level = b.level || 1; b.verdict = "On phototherapy"; L.push("Enter the age at start of phototherapy for the stopping threshold."); }
      else { var stop = r1(lines(ga, b.risk, st).p - 2, 1), wait = st < 48 || hemo; b.level = t1 <= stop ? 0 : 1; b.verdict = t1 <= stop ? "Phototherapy can be discontinued" : "Continue phototherapy"; L.push("**Stopping threshold: " + T(stop) + "**, 2 mg/dL below the threshold at the start of phototherapy (" + Math.floor(st) + " h)." + (t1 <= stop ? " Continue longer if the risk of rebound is high." : ""), "**Rebound check:** " + (wait ? "TSB 6–12 h after stopping, and again the next day (" + (hemo ? "hemolysis" : "started before 48 h of age") + ")." : "bilirubin about 24 h after stopping. TcB is acceptable after 24 h."), "During phototherapy, repeat TSB within 12 h, or 4–6 h with hemolysis or a risk factor."); }
    }
    else if (b.level === 2) { b.verdict = "Start intensive phototherapy"; L.push("**Phototherapy:** 460–490 nm, at least 30 µW/cm²/nm, maximal skin exposure.", "**Repeat TSB:** " + (b.risk || h < 24 ? "in 4–6 h." : "within 12 h."), "**Tests:** CBC, DAT, G6PD. Frequent feeding; interruptions of up to 30 min for feeding are acceptable at this level."); }
    else {
      b.verdict = "Below the phototherapy threshold";
      var fu = h < 12 ? "Repeat within hours: jaundice in the first 24 h requires investigation." : d < 2 ? (h < 24 ? "Do not discharge. Consider phototherapy, and repeat TSB in 4–8 h." : "Repeat TSB in 4–24 h. Consider phototherapy, or close follow-up.") : d < 3.5 ? "Repeat TSB or TcB in 4–24 h." : d < 5.5 ? "Repeat TSB or TcB in 1–2 days." : d < 7 ? (h < 72 ? "Reassess within 2 days; repeat by clinical judgment." : "Follow-up by clinical judgment.") : h < 72 ? "Reassess within 3 days; repeat by clinical judgment." : "Follow-up by clinical judgment.";
      b.level = d < 2 ? 1 : 0; if (rise != null && rise >= (h <= 24 ? 0.3 : 0.2) - 1e-9) { b.level = 1; b.verdict = "Below threshold with rapid rise"; fu = "Repeat TSB in 4–6 h. Do not discharge."; } L.push("**Next check:** " + fu);
      if (d <= 3 || t1 >= 15) L.push("If measured transcutaneously, confirm with a serum TSB.");
    }
    if (rise != null) {
      var lim = h <= 24 ? 0.3 : 0.2, fast = rise >= lim - 1e-9, rt = u === "umol" ? r1(rise * K, 1) + " µmol/L" : r1(rise, 2) + " mg/dL"; b.fast = fast;
      L.push(rise <= 0 ? "**Not rising:** " + rt + " per hour." : "**Rising " + rt + " per hour" + (fast ? ": rapid.** Consider hemolysis. Send DAT, CBC and G6PD." : ".** Below the " + lim + " mg/dL per hour that suggests hemolysis."));
      if (rise > 0 && b.level < 2 && !on) for (var n = 1; n <= 48 && h + n < 337; n++) if (tsb + rise * n >= lines(ga, b.risk, h + n).p) { L.push("At this rate the phototherapy threshold is reached in about " + n + " h."); break; }
    }
    if (h < 24 && b.level < 3) L.push("**Jaundice in the first 24 h** is hemolysis until proven otherwise.");
    if (alb != null) { var cut = ga >= 38 && !b.risk ? 8 : ga >= 38 || !b.risk ? 7.2 : 6.8, ra = tsb / alb; L.push("**Bilirubin to albumin ratio " + r1(ra, 1) + ".** Exchange is considered from " + cut.toFixed(1) + (r1(ra, 1) >= cut ? ": **reached.**" : ".") + " Use with the TSB, never alone."); }
    if (ga >= 35 && ga < 38 && !b.risk) L.push("Under 38 weeks is already included in these thresholds and is not an additional risk factor.");
    L.push("Arching, retrocollis, high-pitched cry, fever or apnea: exchange regardless of TSB.");
    return { headline: [b.verdict, T(tsb)], bili: b, lines: L.filter(Boolean) };
  }
  var AAP = "Kemper AR, Newman TB, Slaughter JL, et al. Clinical practice guideline revision: management of hyperbilirubinemia in the newborn infant 35 or more weeks of gestation. Pediatrics. 2022;150(3):e2022058859. DOI: 10.1542/peds.2022-058859. PMID: 35927462. The journal page could not be opened: the hourly lines come from published copies and were compared with the PediTools calculator at about 90 points.",
    AFP = "Par EJ, Hughes CA, DeRico P. Neonatal hyperbilirubinemia: evaluation and treatment. Am Fam Physician. 2023;107(5):525-534. PMID: 37192079. Follow-up, escalation, stopping and rebound.",
    MAI = "Maisels MJ, Watchko JF, Bhutani VK, Stevenson DK. An approach to the management of hyperbilirubinemia in the preterm infant less than 35 weeks of gestation. J Perinatol. 2012;32(9):660-664. PMID: 22678141. Table read as reproduced in a hospital guideline.",
    BAR = "Children's Hospital of Philadelphia, Double Volume Exchange Transfusion pathway: bilirubin to albumin ratios, quoting AAP 2022.";
  var pr = function (v) { return +v.ga === 34; }, gaOk = function (v) { return v.ga && !pr(v); }, inc = function (x) { return function (v) { return gaOk(v) && [].concat(v.more || []).indexOf(x) > -1; }; };
  addCalc({ id: "bilirubin", wide: true, duo: true, group: "hematology", name: "Newborn Bilirubin Chart", blurb: "Hour-specific phototherapy, escalation and exchange thresholds, with management",
    fields: [
      { id: "ga", type: "chips", one: true, label: "Gestational age (weeks)", options: [["34", "<35"], ["35", "35"], ["36", "36"], ["37", "37"], ["38", "38"], ["39", "39"], ["40", "40+"]], prefill: "ga", map: function (g) { return String(Math.max(34, Math.min(40, Math.floor(g + 1e-6)))); } },
      field("pma", "Postmenstrual age (weeks)", { hint: "Gestational plus postnatal age", show: pr }),
      { id: "by", type: "chips", one: true, keep: true, label: "Age at sampling", options: [["h", "In hours"], ["t", "From birth time"]], def: "h", show: function (v) { return !pr(v); } },
      field("age", "Age (hours)", { hint: "Day 3 is 48–71 h", show: function (v) { return !pr(v) && v.by !== "t"; } }),
      { id: "born", type: "dt", label: "Born", show: function (v) { return !pr(v) && v.by === "t"; } }, { id: "taken", type: "dt", label: "Sample taken", show: function (v) { return !pr(v) && v.by === "t"; } },
      field("tsb", "Total bilirubin (TSB)", { hint: "Do not subtract direct bilirubin" }),
      { id: "u", type: "chips", one: true, keep: true, label: "Unit", options: [["mg", "mg/dL"], ["umol", "µmol/L"]], def: "mg" },
      { id: "risk", type: "chips", label: "Risk factors", options: RISK, def: "" },
      { id: "more", type: "chips", label: "Additional data, if available", options: [["t0", "Earlier TSB"], ["alb", "Albumin"], ["on", "On phototherapy"]], def: "", show: function (v) { return !pr(v); } },
      field("t0", "Earlier TSB", { hint: "Same unit", show: inc("t0") }), field("dh", "Hours between them", { show: inc("t0") }), field("alb", "Albumin (g/dL)", { hint: "Below 3 is a risk factor", show: inc("alb") }), field("on", "Age at start of phototherapy (h)", { show: inc("on") })
    ],
    compute: compute,
    formula: "**Phototherapy and exchange lines** are the AAP 2022 values for the exact hour, by gestational age in whole weeks and risk factors. 38 weeks and above share one threshold, except phototherapy without a risk factor, which extends to 40 weeks.\n**Escalation** starts 2 mg/dL below the exchange line.\n**Risk factors** for the lower lines: albumin below 3.0 g/dL, immune hemolysis, G6PD deficiency or other hemolysis, sepsis, or significant clinical instability in the last 24 h.\n---\n>> TSB minus albumin check | Ratio for exchange\n> 38 weeks or more, no risk factor | 8.0\n> 35–37 weeks with none, or 38 and more with one | 7.2\n> 35–37 weeks with a risk factor | 6.8\nµmol/L = mg/dL × 17.1. Birth and sample times stay on this screen and are not saved.",
    source: AAP + "\n" + AFP + "\n" + MAI + "\n" + BAR });

  SCORES.push({ id: "bind-m", kind: "score", name: "BIND-M (Acute Bilirubin Encephalopathy)", source: "Radmacher PG, Groves FD, Owa JA, et al. A modified Bilirubin-induced neurologic dysfunction (BIND-M) algorithm is useful in evaluating severity of jaundice in a resource-limited setting. BMC Pediatr. 2015;15:28. DOI: 10.1186/s12887-015-0355-2. PMID: 25884571. Open access.", formula: null });
  SCORE_DEFS["bind-m"] = { formula: "BIND-M = mental status + muscle tone + cry + gaze, each 0 to 3. Total 0–12.", note: "Score the most severe sign observed. The severity bands are predictive, not validated outcome cut-offs. Sedation, sepsis and asphyxia can raise the score.", max: 12, resultLabel: "BIND-M total",
    items: [
      { id: "ms", label: "Mental status", type: "select", options: [[0, "Normal (0)"], [1, "Somnolent, difficult to arouse for feeds (1)"], [2, "Very somnolent, or very irritable (2)"], [3, "Semi-coma, apnea or seizures (3)"]] },
      { id: "tone", label: "Muscle tone", type: "select", options: [[0, "Normal (0)"], [1, "Mild hypotonia that persists (1)"], [2, "Moderate hypotonia or hypertonia; retrocollis and truncal arching on stimulation (2)"], [3, "Constant retrocollis or opisthotonus; limbs crossing or scissoring (3)"]] },
      { id: "cry", label: "Cry", type: "select", options: [[0, "Normal (0)"], [1, "High-pitched (1)"], [2, "Shrill (2)"], [3, "Inconsolable; or weak or absent after a shrill cry (3)"]] },
      { id: "gaze", label: "Gaze", type: "select", options: [[0, "Normal (0)"], [3, "Sunsetting sign, or upward gaze palsy (3)"]] }
    ],
    bands: [[0, 0, "No current sign of acute bilirubin encephalopathy. Repeat with every examination."], [1, 4, "Mild. Usually reversible with prompt, aggressive treatment."], [5, 6, "Moderate. May be reversible: lower the bilirubin urgently."], [7, 12, "Severe. Permanent injury is likely. Immediate exchange transfusion, with neonatology."]] };

  Object.assign(LIMITS, { ivigHdn: ["IVIG, immune hemolysis of the newborn", "0.5–1 g/kg IV over 2 h", "1 g/kg", "AAP 2022, as given in Am Fam Physician 2023"] });
  var tab = function (risk) { return "| Age | " + [35, 36, 37, 38].concat(risk ? [] : [39, 40]).map(function (g) { return g + (g === (risk ? 38 : 40) ? "+" : ""); }).join(" | ") + " |\n" + [24, 48, 72, 96, 120].map(function (h) { return "| **" + h + " h** | " + [35, 36, 37, 38].concat(risk ? [] : [39, 40]).map(function (g) { return lines(g, risk, h).p.toFixed(1); }).join(" | ") + " |"; }).join("\n"); };
  var tabE = function (risk) { return "| Age | " + ["35", "36", "37", "38+"].join(" | ") + " |\n" + [24, 48, 72, 96, 120].map(function (h) { return "| **" + h + " h** | " + [35, 36, 37, 38].map(function (g) { return lines(g, risk, h).e.toFixed(1); }).join(" | ") + " |"; }).join("\n"); };

  addPath("neonatal-jaundice", "gi", "Neonatal Jaundice (Hyperbilirubinemia)", "ivigHdn cagl", {
    treatment: "1. **Plot** TSB against age in **hours**, gestational age and risk factors. Use the chart below. Do not rely on visual assessment.\n2. **Assess for encephalopathy:** poor feeding, somnolence, retrocollis or opisthotonus, high-pitched cry, fever, apnea. Any intermediate or advanced sign requires immediate exchange regardless of TSB.\n3. **At or above the phototherapy threshold:** start intensive phototherapy immediately, without waiting for results.\n4. **Send:** total and direct bilirubin, CBC, DAT, G6PD. Add blood group, smear and reticulocytes if hemolysis is likely; a sepsis screen if clinically unwell.\n5. **Feed** every 2–3 h. Give IV fluid only for dehydration or at the escalation level.\n6. **Repeat TSB:** within 12 h, or in 4–6 h with hemolysis or a risk factor.\n7. **Within 2 mg/dL of the exchange threshold:** medical emergency. See Escalate.",
    escalation: "**When:** TSB at or above the exchange threshold minus 2 mg/dL.\n1. **Move** to NICU or PICU. Call neonatology and the blood bank together.\n2. **Stat:** total and direct bilirubin, CBC, albumin, chemistry, DAT, G6PD, type and crossmatch.\n3. **Continuous intensive phototherapy**, plus IV fluid.\n4. **TSB every 2 h** until it is below the escalation level.\n5. **Immune hemolysis and still rising:** IVIG 0.5–1 g/kg over 2 h. Benefit is uncertain, and necrotizing enterocolitis has been reported.\n6. **At the exchange threshold, or any intermediate or advanced sign:** exchange transfusion.\n• If TSB falls below the threshold before exchange without neurological signs, the exchange may be deferred. Keep TSB every 2 h.",
    presentation: "Jaundice of skin and sclera with cephalocaudal progression. Visual assessment is unreliable, especially with darker skin and during phototherapy.\n### Acute bilirubin encephalopathy\n>> Stage | Signs\n> **Early** | Somnolence, reduced alertness ;; Poor suck ;; Hypotonia\n> **Intermediate** | Stupor or irritability ;; Hypertonia, retrocollis and opisthotonus ;; High-pitched cry ;; Fever\n> **Advanced** | Coma ;; Apnea ;; Inability to feed ;; Pronator spasms of the upper limbs\n### Red flags\n• Jaundice in the first 24 h.\n• Rise of 0.3 mg/dL per hour or more in the first 24 h, or 0.2 or more thereafter.\n• Pale stools, dark urine, or a direct bilirubin above 2 mg/dL.\n• Jaundice past 2 weeks on formula, or 3–4 weeks on breast milk.",
    investigations: "---\n>> Situation | Send\n> **Every infant on phototherapy** | Total and direct bilirubin ;; CBC ;; DAT ;; G6PD\n> **First 24 h, or a rapid rise** | Maternal and infant blood group ;; Smear, reticulocytes ;; Repeat TSB in 4–6 h\n> **Unwell** | Blood culture and sepsis screen ;; Glucose, blood gas ;; Albumin\n> **Escalation level** | Add albumin, chemistry, type and crossmatch\n> **Direct above 2 mg/dL and over 10–20% of total** | Cholestasis evaluation: liver function tests, coagulation profile, urine culture, ultrasound ;; Same-day gastroenterology referral for pale stools\n• **G6PD deficiency** is common around the Arabian Gulf. Enzyme activity can be falsely normal during hemolysis or after transfusion: repeat it at about 3 months.\n• **Transcutaneous bilirubin (TcB):** confirm with TSB if 15 mg/dL or more, or within 3 mg/dL of the phototherapy threshold. Unreliable during phototherapy.",
    differentials: "---\n>> Timing | Consider\n> **First 24 h** | Rh or ABO hemolysis ;; G6PD deficiency ;; Sepsis ;; Congenital infection\n> **Day 2–7** | Physiological ;; Poor intake ;; Ecchymosis or cephalohematoma ;; G6PD deficiency ;; Polycythemia\n> **After 2 weeks, indirect** | Breast milk jaundice ;; Hypothyroidism ;; Ongoing hemolysis ;; Pyloric stenosis ;; Crigler-Najjar\n> **Any age, direct** | **Biliary atresia** ;; Sepsis or urinary infection ;; Galactosemia ;; Parenteral nutrition ;; Hepatitis",
    pitfalls: "• Using age in days. Thresholds are hour-specific.\n• Subtracting direct bilirubin. Use the total. If direct exceeds half of the total, seek expert advice.\n• Counting gestation under 38 weeks as an additional risk factor. It is already included in the thresholds.\n• Interrupting phototherapy for feeding at the escalation level.\n• Relying on visual assessment or TcB during phototherapy.\n• Sunlight as treatment.\n• Omitting hearing assessment after severe hyperbilirubinemia.\n• Diagnosing breast milk jaundice without a direct bilirubin.",
    sources: AAP + "\n" + AFP + "\n" + MAI + "\n" + BAR + "\nUniversity of North Carolina Newborn Critical Care Center. Exchange transfusion guidelines, 2024. Volumes per cycle, access, tests.\nBhutani VK, Wong RJ, Turkewitz D, et al. Phototherapy to prevent severe neonatal hyperbilirubinemia: technical report. Pediatrics. 2024;154(3):e2024068026. DOI: 10.1542/peds.2024-068026. PMID: 39183672. Abstract read.\nHarriet Lane Handbook, 2026, chapter 18.\nFeeding interval, repeat G6PD timing and the list of causes by age are usual practice.",
    extra: [
      ["bline", "Phototherapy thresholds", "Start at or above this TSB, mg/dL. Columns are gestational age in weeks. For hour-specific values use the chart.\n### No risk factor\n" + tab(0) + "\n### With a risk factor\n" + tab(1) + "\n### What counts as a risk factor\n• Albumin below 3.0 g/dL.\n• Immune hemolysis (DAT positive), G6PD deficiency or other hemolysis.\n• Sepsis.\n• Marked instability in the last 24 h."],
      ["eline", "Exchange thresholds", "Exchange at or above this TSB, mg/dL. Escalate care 2 mg/dL below it. Columns are gestational age in weeks.\n### No risk factor\n" + tabE(0) + "\n### With a risk factor\n" + tabE(1) + "\n### Bilirubin to albumin ratio\nmg/dL divided by g/dL. An adjunct to the exchange decision, never used alone.\n---\n>> Infant | Consider exchange from\n> 38 weeks or more, no risk factor | 8.0\n> 35–37 weeks with none, or 38 and more with one | 7.2\n> 35–37 weeks with a risk factor | 6.8"],
      ["light", "Intensive phototherapy", "---\n>> Item | Aim\n> **Light** | Blue-green, 460–490 nm\n> **Irradiance** | At least 30 µW/cm²/nm, measured at the skin\n> **Skin exposure** | Maximal: overhead lights with a fiberoptic pad, minimal diaper, eye protection\n> **Interruptions** | Up to 30 min to feed. None at the escalation level\n> **Expected fall** | About 0.5 mg/dL per hour in the first hours\n• **Not falling after 4–6 h:** check lamp distance and skin exposure, then consider hemolysis.\n• **Monitoring:** temperature, fluid balance, stools, skin.\n• **Bronze skin** with direct hyperbilirubinemia is benign. Continue phototherapy.\n### Stop\n• TSB at least 2 mg/dL below the phototherapy threshold **at the start of phototherapy**.\n### Rebound check\n>> Infant | Check\n> Started before 48 h of age, DAT positive or hemolysis | TSB 6–12 h after stopping, and the next day\n> All others | Bilirubin about 24 h after stopping\n### Home phototherapy\nOnly if all criteria are met: 38 weeks or more, at least 48 h old, feeding well and clinically stable, no risk factor, no previous phototherapy, TSB no more than 1 mg/dL above the threshold, an LED device the same day, and a daily TSB."],
      ["exch", "Exchange transfusion", "---\n>> Step | Detail\n> **Volume** | Twice the blood volume: about 160 mL/kg at term, up to 200 mL/kg preterm. Order an additional 30–50 mL to prime the tubing\n> **Blood** | Under 7 days old, irradiated, hematocrit 40–45%, warmed. Preparation takes hours: notify the blood bank early\n> **Access** | Isovolumetric: simultaneous arterial withdrawal and venous infusion. Or push–pull through a single umbilical venous catheter\n> **Each cycle** | 5 mL/kg at most, over about 5 min. Smaller volumes and slower rate if unstable\n> **Before** | NPO, gastric decompression, two additional IV lines, consent\n### Tests\n>> Time | Send\n> Before | Blood gas, ionized Ca²⁺, glucose, electrolytes, CBC, bilirubin, coagulation profile ;; Newborn screen and G6PD, if not sent\n> During | Glucose and ionized Ca²⁺ every 30 min; vital signs every 15 min\n> Halfway, end, and 4 h later | Blood gas, Ca²⁺, glucose, electrolytes, CBC, bilirubin\n### After\n• Restart intensive phototherapy immediately: bilirubin rebounds with tissue re-equilibration.\n• Glucose every 2–4 h for 24 h. NPO for at least 4 h, then monitor the abdomen.\n### Complications\n• Hypocalcemia, hypoglycemia, hyperkalemia, acidosis.\n• Thrombocytopenia, bleeding, thrombosis, air embolism.\n• Apnea, bradycardia, hypotension.\n• Infection, necrotizing enterocolitis."],
      ["preterm", "Born before 35 weeks", "By **postmenstrual age**, mg/dL. Expert opinion. Use the lower end for hypoalbuminemia, rapid rise, hemolysis or clinical instability.\n---\n>> PMA, weeks | Phototherapy | Exchange\n> Under 28 | 5–6 | 11–14\n> 28–29 | 6–8 | 12–14\n> 30–31 | 8–10 | 13–16\n> 32–33 | 10–12 | 15–18\n> 34 and over | 12–14 | 17–19\n• Continue with this table after 35 weeks if birth was before 35 weeks."],
      ["follow", "Below threshold: follow-up", "For infants without previous phototherapy. Calculate the phototherapy threshold minus the TSB.\n---\n>> Below threshold by | Next step\n> **0.1–1.9 mg/dL** | Under 24 h old: do not discharge, consider phototherapy, TSB in 4–8 h ;; 24 h or older: TSB in 4–24 h, consider phototherapy\n> **2.0–3.4** | TSB or TcB in 4–24 h\n> **3.5–5.4** | TSB or TcB in 1–2 days\n> **5.5–6.9** | Discharge before 72 h: review within 2 days ;; Later: by clinical judgment\n> **7.0 or more** | Discharge before 72 h: review within 3 days ;; Later: by clinical judgment"],
      ["late", "Prolonged or direct hyperbilirubinemia", "• **Past 2 weeks on formula, or 3–4 weeks on breast milk:** total and direct bilirubin, and check the newborn screen for thyroid and G6PD.\n• **Direct above 2 mg/dL and over 10–20% of the total** is always pathological.\n• **Pale stools:** biliary atresia until excluded. Early surgery is essential, so refer the same day.\n• **Clinically unwell with direct hyperbilirubinemia:** treat sepsis, assess for galactosemia, tyrosinemia and liver failure.\n• **Breast milk jaundice:** thriving infant, normal stools, indirect bilirubin only. Continue breastfeeding."]
    ]
  }, {
    n: "Escalation: exchange threshold minus 2 mg/dL.\nRapid rise: 0.3 mg/dL per hour or more in the first 24 h, 0.2 or more after.\nDiscontinuation: 2 mg/dL below the threshold at the start of phototherapy.\nPhototherapy: 460–490 nm, 30 µW/cm²/nm or more.\nmg/dL × 17.1 = µmol/L.",
    m: "**During phototherapy:** TSB within 12 h, or 4–6 h with hemolysis or a risk factor.\n**Escalation level:** TSB every 2 h, continuous monitoring.\n**Every feed:** alertness, suck, tone, cry.\n**Daily:** weight, wet diapers, stools.",
    w: "Newborns have increased red blood cell turnover and reduced bilirubin conjugation because of immature hepatic UGT1A1.\nFree indirect bilirubin crosses the blood–brain barrier with hypoalbuminemia or saturated binding, sepsis, acidosis or prematurity. It injures the basal ganglia, auditory pathway and oculomotor nuclei.\nPhototherapy converts bilirubin to photoisomers excreted in bile and urine without conjugation.",
    a: "Rebound check, then follow-up in 1–2 days after discharge.\nHearing test (ABR) after an exchange-level bilirubin or any sign of encephalopathy.\nHemolysis: check hemoglobin over the next weeks for late anemia.\nG6PD deficiency: give the family the list of drugs and foods to avoid, fava beans included."
  });
  return { curve: curve, lines: lines, compute: compute, view: view, svg: svg, wire: wire, pre: pre };
})();
