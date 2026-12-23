/* Weight-based dose arithmetic. Pure functions, no DOM. Tested in tools/test.js */
(function (g) {
  "use strict";
  var FACTOR = { mcg: 0.001, mg: 1, g: 1000 };          // to mg
  function norm(u) { return u === "unit" ? "units" : u; }
  function convert(v, from, to) {
    from = norm(from); to = norm(to);
    if (from === to) return v;
    if (FACTOR[from] && FACTOR[to]) return v * FACTOR[from] / FACTOR[to];
    return null;
  }
  // Round to a precision that can be drawn up: 3 significant figures, never more than 2 decimals above 1.
  function num(v) {
    if (!isFinite(v)) return "–";
    var a = Math.abs(v), r;
    if (a === 0) return "0";
    if (a >= 100) r = Math.round(v);
    else if (a >= 10) r = Math.round(v * 10) / 10;
    else if (a >= 1) r = Math.round(v * 100) / 100;
    else r = Number(v.toPrecision(2));
    return r >= 1000 ? r.toLocaleString("en-US") : String(r);
  }
  function pretty(v, unit) {
    unit = norm(unit);
    // The unit never changes from the one written in the text, so mg is never read as g or mcg.
    return { v: v, unit: unit, text: num(v) + " " + unit };
  }
  function range(lo, hi, unit) {
    if (hi == null || hi === lo) return pretty(lo, unit).text;
    var top = pretty(hi, unit), bottom = convert(lo, unit, top.unit);
    if (bottom == null) bottom = lo;
    return num(bottom) + "–" + num(top.v) + " " + top.unit;
  }

  // Reads "0.01 mg/kg ... (max 1 mg)" out of one line of prose. Rates (/kg/min, /kg/h, /kg/day) are left alone.
  var RE = /(^|[^\d.<>≥≤])(\d+(?:\.\d+)?)(?:\s*(?:–|-|to)\s*(\d+(?:\.\d+)?))?\s*(mcg|mg|g|mL|units?|mEq|mmol|J)(?: PE)?\/kg(?!\s*\/|\w)/g;
  var ANY = /\d\s*(?:mcg|mg|g|mL|units?|mEq|mmol|J)(?: PE)?\/kg/;
  // The text that still belongs to this dose: up to the next dose, semicolon or sentence, unless inside its brackets.
  function clause(s) {
    var depth = 0;
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (c === "(") depth++;
      else if (c === ")") { if (depth === 0) return s.slice(0, i); depth--; if (/max/i.test(s.slice(0, i))) return s.slice(0, i); }
      else if (depth === 0 && (c === ";" || (c === "." && s[i + 1] === " ") || (/\d/.test(c) && ANY.test(s.slice(i, i + 14))))) return s.slice(0, i);
    }
    return s;
  }
  function scan(line, weight) {
    var out = [], m;
    if (!(weight > 0)) return out;
    RE.lastIndex = 0;
    while ((m = RE.exec(line))) {
      var start = m.index + m[1].length, end = RE.lastIndex, before = line.slice(Math.max(0, start - 14), start).replace(/\*/g, "");
      if (/[<>≥≤]\s*$/.test(before) || /(over|above|exceed(ing|s)?|than|≈)\s*$/i.test(before)) continue;
      var tail = line.slice(end, end + 160).replace(/\*/g, "");
      if (/^\s*(per|a)\s+(day|hour|min)/i.test(tail) || /^\s*[×x]\s*%/.test(tail) || /^ is the cardiac ARREST/.test(tail)) continue;
      if (weight > 10 && /^(?: IV)? in infants/.test(tail)) continue;
      tail = clause(tail);
      var unit = m[4], lo = +m[2] * weight, hi = m[3] ? +m[3] * weight : null, cap = null, floor = null;
      var mx = tail.match(/max(?:imum)?(?: dose| single dose)?\s*(\d[\d,]*(?:\.\d+)?)\s*(mcg|mg|g|mL|units?|mEq|mmol|J)\b(?!\/(?:day|h|24))/i);
      if (mx) cap = convert(+mx[1].replace(/,/g, ""), mx[2], unit);
      var mn = tail.match(/min(?:imum)?\s*(\d+(?:\.\d+)?)\s*(mcg|mg|g|mL)\b/i);
      if (mn) floor = convert(+mn[1], mn[2], unit);
      var capped = false;
      if (floor != null) { if (lo < floor) lo = floor; if (hi != null && hi < floor) hi = floor; }
      if (cap != null) {
        if (hi != null && hi >= cap) { hi = cap; capped = true; }
        if (lo >= cap) { lo = cap; capped = true; }
        if (hi === lo) hi = null;
      }
      // "60 mg/kg (0.6 mL/kg, max 3 g)": the bracketed twin carries the cap in the other unit, so scale it.
      var pair = tail.match(/^[^()]*\([^()]*?(\d+(?:\.\d+)?)\s*(mcg|mg|g|mL|mmol|mEq)\/kg[^()]*max(?:imum)?\s*(\d[\d,]*(?:\.\d+)?)\s*(mcg|mg|g|mL|mmol|mEq)\b/i);
      if (cap == null && pair) {
        var pc = convert(+pair[3].replace(/,/g, ""), pair[4], pair[2]);
        if (pc != null) { cap = pc * +m[2] / +pair[1]; }
      }
      if (cap == null && out.length && out[out.length - 1].twin && mx) {
        var prev = out[out.length - 1].twin, back = convert(+mx[1].replace(/,/g, ""), mx[2], prev.unit);
        if (back != null) cap = back * +m[2] / prev.per;
      }
      // A bracketed equivalent of the previous dose ("1 mg/kg (0.1 mL/kg of ...)") shares that dose's cap.
      var last = out[out.length - 1];
      if (cap == null && last && last.twin.cap != null && /^[^()]*\([^()]*$/.test(line.slice(last.end, start).replace(/\*/g, ""))) cap = last.twin.cap * +m[2] / last.twin.per;
      if (cap != null && !capped) {
        if (hi != null && hi >= cap) { hi = cap; capped = true; }
        if (lo >= cap) { lo = cap; capped = true; }
        if (hi === lo) hi = null;
      }
      out.push({ twin: { unit: unit, per: +m[2], cap: cap }, start: start, end: end, text: range(lo, hi, unit), capped: capped, uncapped: cap == null && weight >= 40 });
    }
    return out;
  }

  // Infusion pump rate in mL/h. conc is mg/mL (units/mL for unit-based drugs).
  function rate(dose, unit, weight, conc) {
    if (!(dose >= 0 && weight > 0 && conc > 0)) return null;
    switch (unit) {
      case "mcg/kg/min": return dose * weight * 60 / 1000 / conc;
      case "mcg/kg/h": return dose * weight / 1000 / conc;
      case "mg/kg/h": return dose * weight / conc;
      case "units/kg/min": return dose * weight * 60 / conc;
      case "units/kg/h": return dose * weight / conc;
    }
    return null;
  }
  function bolus(reg, dosePerKg, weight) {
    var raw = dosePerKg * weight, v = raw, capped = false, floored = false;
    if (reg.min != null && v < reg.min) { v = reg.min; floored = true; }
    if (reg.max != null && v > reg.max) { v = reg.max; capped = true; }
    return { amount: v, capped: capped, floored: floored, volume: reg.conc ? v / reg.conc : null };
  }
  var ZONES = [["Grey", 3, 5.5], ["Pink", 5.5, 7.5], ["Red", 7.5, 9.5], ["Purple", 9.5, 11.5], ["Yellow", 11.5, 14.5], ["White", 14.5, 18.5], ["Blue", 18.5, 23.5], ["Orange", 23.5, 29.5], ["Green", 29.5, 36.5]];
  function zone(w) { for (var i = 0; i < ZONES.length; i++) if (w >= ZONES[i][1] && w < ZONES[i][2]) return ZONES[i][0]; return null; }
  function weightFromAge(y) {
    if (!(y >= 0) || y > 12) return null;
    if (y < 1) return Math.round((0.5 * y * 12 + 4) * 10) / 10;
    return y <= 5 ? 2 * y + 8 : 3 * y + 7;
  }
  function sbpFloor(y) { if (y == null) return null; if (y < 1 / 12) return 60; if (y < 1) return 70; if (y < 10) return Math.round(70 + 2 * y); return 90; }
  // One row of the doses-and-limits table: the dose text, its written maximum and who the row is for.
  function limit(row, weight, age) {
    var d = row[1], cap = /^\d[\d,.]* (mg|mcg|g|mL|units|mmol)$/.test(row[2]) ? row[2] : null, who = row[4] || {};
    if (!(weight > 0) || /J\/kg/.test(d)) return null;
    if ((who.maxW && weight > who.maxW) || (who.minW && weight < who.minW) || (who.minAge != null && age != null && age < who.minAge) || (who.maxAge != null && age != null && age >= who.maxAge)) return { off: true };
    if (cap && !/max \d/.test(d.split("/kg")[1] || "")) {
      if (/\(min /.test(d)) d = d.replace(/\((min [^)]*)\)/, "($1, max " + cap + ")");
      else { var u = d.match(/(mcg|mg|g|mL|units|mmol)\/kg/), t = d.match(/^[^(]*\/kg[^(]*\([\d.]+ (mcg|mg|g|mL)\/kg\)/); d = t && u && t[1] !== u[1] ? d.replace(/\/kg\)/, "/kg, max " + cap + ")") : d.replace("/kg", "/kg (max " + cap + ")"); }
    }
    var hits = scan(d, weight); if (!hits.length) return null;
    return { hits: hits.filter(function (h, i) { return i === 0 || h.twin.unit !== hits[0].twin.unit || /^\s*\(max/.test(d.slice(h.end)); }) };
  }
  var api = { limit: limit, scan: scan, num: num, pretty: pretty, range: range, convert: convert, rate: rate, bolus: bolus, zone: zone, ZONES: ZONES, weightFromAge: weightFromAge, sbpFloor: sbpFloor };
  g.Dose = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
