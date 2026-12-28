"use strict";
/* Blood pressure by age, sex and height: AAP 2017, Tables 4 and 5 (reprinted in Harriet Lane 2026, Tables 19.5 and 19.6).
   One line per year of age, 1 to 17: heights in cm at the 5, 10, 25, 50, 75, 90 and 95th percentile, then the 50th, 90th and 95th BP percentile,
   each as seven systolic values followed by seven diastolic values. */
var BP = (function () {
  var T = { m: [
    [[77.2,78.3,80.2,82.4,84.6,86.7,87.9],[85,85,86,86,87,88,88,40,40,40,41,41,42,42],[98,99,99,100,100,101,101,52,52,53,53,54,54,54],[102,102,103,103,104,105,105,54,54,55,55,56,57,57]],
    [[86.1,87.4,89.6,92.1,94.7,97.1,98.5],[87,87,88,89,89,90,91,43,43,44,44,45,46,46],[100,100,101,102,103,103,104,55,55,56,56,57,58,58],[104,105,105,106,107,107,108,57,58,58,59,60,61,61]],
    [[92.5,93.9,96.3,99.0,101.8,104.3,105.8],[88,89,89,90,91,92,92,45,46,46,47,48,49,49],[101,102,102,103,104,105,105,58,58,59,59,60,61,61],[106,106,107,107,108,109,109,60,61,61,62,63,64,64]],
    [[98.5,100.2,102.9,105.9,108.9,111.5,113.2],[90,90,91,92,93,94,94,48,49,49,50,51,52,52],[102,103,104,105,105,106,107,60,61,62,62,63,64,64],[107,107,108,108,109,110,110,63,64,65,66,67,67,68]],
    [[104.4,106.2,109.1,112.4,115.7,118.6,120.3],[91,92,93,94,95,96,96,51,51,52,53,54,55,55],[103,104,105,106,107,108,108,63,64,65,65,66,67,67],[107,108,109,109,110,111,112,66,67,68,69,70,70,71]],
    [[110.3,112.2,115.3,118.9,122.4,125.6,127.5],[93,93,94,95,96,97,98,54,54,55,56,57,57,58],[105,105,106,107,109,110,110,66,66,67,68,68,69,69],[108,109,110,111,112,113,114,69,70,70,71,72,72,73]],
    [[116.1,118.0,121.4,125.1,128.9,132.4,134.5],[94,94,95,97,98,98,99,56,56,57,58,58,59,59],[106,107,108,109,110,111,111,68,68,69,70,70,71,71],[110,110,111,112,114,115,116,71,71,72,73,73,74,74]],
    [[121.4,123.5,127.0,131.0,135.1,138.8,141.0],[95,96,97,98,99,99,100,57,57,58,59,59,60,60],[107,108,109,110,111,112,112,69,70,70,71,72,72,73],[111,112,112,114,115,116,117,72,73,73,74,75,75,75]],
    [[126.0,128.3,132.1,136.3,140.7,144.7,147.1],[96,97,98,99,100,101,101,57,58,59,60,61,62,62],[107,108,109,110,112,113,114,70,71,72,73,74,74,74],[112,112,113,115,116,118,119,74,74,75,76,76,77,77]],
    [[130.2,132.7,136.7,141.3,145.9,150.1,152.7],[97,98,99,100,101,102,103,59,60,61,62,63,63,64],[108,109,111,112,113,115,116,72,73,74,74,75,75,76],[112,113,114,116,118,120,121,76,76,77,77,78,78,78]],
    [[134.7,137.3,141.5,146.4,151.3,155.8,158.6],[99,99,101,102,103,104,106,61,61,62,63,63,63,63],[110,111,112,114,116,117,118,74,74,75,75,75,76,76],[114,114,116,118,120,123,124,77,78,78,78,78,78,78]],
    [[140.3,143.0,147.5,152.7,157.9,162.6,165.5],[101,101,102,104,106,108,109,61,62,62,62,62,63,63],[113,114,115,117,119,121,122,75,75,75,75,75,76,76],[116,117,118,121,124,126,128,78,78,78,78,78,79,79]],
    [[147.0,150.0,154.9,160.3,165.7,170.5,173.4],[103,104,105,108,110,111,112,61,60,61,62,63,64,65],[115,116,118,121,124,126,126,74,74,74,75,76,77,77],[119,120,122,125,128,130,131,78,78,78,78,80,81,81]],
    [[153.8,156.9,162.0,167.5,172.7,177.4,180.1],[105,106,109,111,112,113,113,60,60,62,64,65,66,67],[119,120,123,126,127,128,129,74,74,75,77,78,79,80],[123,125,127,130,132,133,134,77,78,79,81,82,83,84]],
    [[159.0,162.0,166.9,172.2,177.2,181.6,184.2],[108,110,112,113,114,114,114,61,62,64,65,66,67,68],[123,124,126,128,129,130,130,75,76,78,79,80,81,81],[127,129,131,132,134,135,135,78,79,81,83,84,85,85]],
    [[162.1,165.0,169.6,174.6,179.5,183.8,186.4],[111,112,114,115,115,116,116,63,64,66,67,68,69,69],[126,127,128,129,131,131,132,77,78,79,80,81,82,82],[130,131,133,134,135,136,137,80,81,83,84,85,86,86]],
    [[163.8,166.5,170.9,175.8,180.7,184.9,187.5],[114,115,116,117,117,118,118,65,66,67,68,69,70,70],[128,129,130,131,132,133,134,78,79,80,81,82,82,83],[132,133,134,135,137,138,138,81,82,84,85,86,86,87]]
  ], f: [
    [[75.4,76.6,78.6,80.8,83.0,84.9,86.1],[84,85,86,86,87,88,88,41,42,42,43,44,45,46],[98,99,99,100,101,102,102,54,55,56,56,57,58,58],[101,102,102,103,104,105,105,59,59,60,60,61,62,62]],
    [[84.9,86.3,88.6,91.1,93.7,96.0,97.4],[87,87,88,89,90,91,91,45,46,47,48,49,50,51],[101,101,102,103,104,105,106,58,58,59,60,61,62,62],[104,105,106,106,107,108,109,62,63,63,64,65,66,66]],
    [[91.0,92.4,94.9,97.6,100.5,103.1,104.6],[88,89,89,90,91,92,93,48,48,49,50,51,53,53],[102,103,104,104,105,106,107,60,61,61,62,63,64,65],[106,106,107,108,109,110,110,64,65,65,66,67,68,69]],
    [[97.2,98.8,101.4,104.5,107.6,110.5,112.2],[89,90,91,92,93,94,94,50,51,51,53,54,55,55],[103,104,105,106,107,108,108,62,63,64,65,66,67,67],[107,108,109,109,110,111,112,66,67,68,69,70,70,71]],
    [[103.6,105.3,108.2,111.5,114.9,118.1,120.0],[90,91,92,93,94,95,96,52,52,53,55,56,57,57],[104,105,106,107,108,109,110,64,65,66,67,68,69,70],[108,109,109,110,111,112,113,68,69,70,71,72,73,73]],
    [[110.0,111.8,114.9,118.4,122.1,125.6,127.7],[92,92,93,94,96,97,97,54,54,55,56,57,58,59],[105,106,107,108,109,110,111,67,67,68,69,70,71,71],[109,109,110,111,112,113,114,70,71,72,72,73,74,74]],
    [[115.9,117.8,121.1,124.9,128.8,132.5,134.7],[92,93,94,95,97,98,99,55,55,56,57,58,59,60],[106,106,107,109,110,111,112,68,68,69,70,71,72,72],[109,110,111,112,113,114,115,72,72,73,73,74,74,75]],
    [[121.0,123.0,126.5,130.6,134.7,138.5,140.9],[93,94,95,97,98,99,100,56,56,57,59,60,61,61],[107,107,108,110,111,112,113,69,70,71,72,72,73,73],[110,111,112,113,115,116,117,72,73,74,74,75,75,75]],
    [[125.3,127.6,131.3,135.6,140.1,144.1,146.6],[95,95,97,98,99,100,101,57,58,59,60,60,61,61],[108,108,109,111,112,113,114,71,71,72,73,73,73,73],[112,112,113,114,116,117,118,74,74,75,75,75,75,75]],
    [[129.7,132.2,136.3,141.0,145.8,150.2,152.8],[96,97,98,99,101,102,103,58,59,59,60,61,61,62],[109,110,111,112,113,115,116,72,73,73,73,73,73,73],[113,114,114,116,117,119,120,75,75,76,76,76,76,76]],
    [[135.6,138.3,142.8,147.8,152.8,157.3,160.0],[98,99,101,102,104,105,106,60,60,60,61,62,63,64],[111,112,113,114,116,118,120,74,74,74,74,74,75,75],[115,116,117,118,120,123,124,76,77,77,77,77,77,77]],
    [[142.8,145.5,149.9,154.8,159.6,163.8,166.4],[102,102,104,105,107,108,108,61,61,61,62,64,65,65],[114,115,116,118,120,122,122,75,75,75,75,76,76,76],[118,119,120,122,124,125,126,78,78,78,78,79,79,79]],
    [[148.1,150.6,154.7,159.2,163.7,167.8,170.2],[104,105,106,107,108,108,109,62,62,63,64,65,65,66],[116,117,119,121,122,123,123,75,75,75,76,76,76,76],[121,122,123,124,126,126,127,79,79,79,79,80,80,81]],
    [[150.6,153.0,156.9,161.3,165.7,169.7,172.1],[105,106,107,108,109,109,109,63,63,64,65,66,66,66],[118,118,120,122,123,123,123,76,76,76,76,77,77,77],[123,123,124,125,126,127,127,80,80,80,80,81,81,82]],
    [[151.7,154.0,157.9,162.3,166.7,170.6,173.0],[105,106,107,108,109,109,109,64,64,64,65,66,67,67],[118,119,121,122,123,123,124,76,76,76,77,77,78,78],[124,124,125,126,127,127,128,80,80,80,81,82,82,82]],
    [[152.1,154.5,158.4,162.8,167.1,171.1,173.4],[106,107,108,109,109,110,110,64,64,65,66,66,67,67],[119,120,122,123,124,124,124,76,76,76,77,78,78,78],[124,125,125,127,127,128,128,80,80,80,81,82,82,82]],
    [[152.4,154.7,158.7,163.0,167.4,171.3,173.7],[107,108,109,110,110,110,111,64,64,65,66,66,66,67],[120,121,123,124,124,125,125,76,76,77,77,78,78,78],[125,125,126,127,128,128,128,80,80,80,81,82,82,82]]
  ] };
  // Dionne 2012, after 2 weeks of age, by postmenstrual week: systolic then diastolic at the 50, 95 and 99th percentile.
  var NEO = [[26, [55, 72, 77], [30, 50, 56]], [28, [60, 75, 80], [38, 50, 54]], [30, [65, 80, 85], [40, 55, 60]], [32, [68, 83, 88], [40, 55, 60]], [34, [70, 85, 90], [40, 55, 60]], [36, [72, 87, 92], [50, 65, 70]], [38, [77, 92, 97], [50, 65, 70]], [40, [80, 95, 100], [50, 65, 70]], [42, [85, 98, 102], [50, 65, 70]], [44, [88, 105, 110], [50, 68, 73]]];
  var PC = ["5th", "10th", "25th", "50th", "75th", "90th", "95th"], OLD = ["Normal range", "Elevated", "Stage 1", "Stage 2"];
  function near(l, x) { var k = 0; l.forEach(function (v, i) { if (Math.abs(v - x) < Math.abs(l[k] - x) - 1e-9) k = i; }); return k; }
  // Limits for one child. kind: child (1-12 y), teen (13 y and over), neo (26-44 weeks), or none.
  function ref(p) {
    var a = p.age; if (a == null || !(a >= 0)) return null;
    if (a < 1) {
      var m = (p.ga == null ? 40 : p.ga) + a * 365 / 7; if (m >= 45 || m < 25) return { kind: "none" };
      var n = NEO[near(NEO.map(function (r) { return r[0]; }), m)];
      return { kind: "neo", early: a < 13 / 365, week: n[0], pma: m, term: p.ga == null, names: ["Normal range", "95th to 99th", "99th or above"], marks: ["50th", "95th", "99th"], s: n[1], d: n[2], rows: [["50th", n[1][0], n[2][0]], ["95th", n[1][1], n[2][1]], ["99th", n[1][2], n[2][2]]] };
    }
    var teen = a >= 13, r = p.sex && a < 18 ? T[p.sex][Math.floor(a + 1e-6) - 1] : null; if (!r && !teen) return { kind: "none", sex: true };
    var o = { kind: teen ? "teen" : "child", names: OLD, marks: ["50th", "Elevated", "Stage 1", "Stage 2"] };
    if (r) {
      var c = p.ht ? near(r[0], p.ht) : 3, g = function (i, k) { return r[i][c + 7 * k]; };
      o.col = PC[c]; o.h = r[0][c]; o.guess = !p.ht; o.odd = !!p.ht && (p.ht < 0.85 * r[0][0] || p.ht > 1.12 * r[0][6]); o.out = !p.ht ? 0 : p.ht < r[0][0] ? -1 : p.ht > r[0][6] ? 1 : 0;
      o.rows = [["50th", g(1, 0), g(1, 1)], ["90th", g(2, 0), g(2, 1)], ["95th", g(3, 0), g(3, 1)], ["95th + 12", g(3, 0) + 12, g(3, 1) + 12]];
    }
    var x = o.rows, mid = x ? [x[0][1], x[0][2]] : [110, 65];
    if (teen) { o.s = [mid[0], 120, 130, 140]; o.d = [mid[1], 80, 80, 90]; o.severe = [180, 120]; if (!x) o.nomid = true; }
    else { o.s = [mid[0], Math.min(x[1][1], 120), Math.min(x[2][1], 130), Math.min(x[3][1], 140)]; o.d = [mid[1], Math.min(x[1][2], 80), Math.min(x[2][2], 80), Math.min(x[3][2], 90)]; o.severe = [x[2][1] + 30, x[2][2] + 30]; }
    return o;
  }
  function grade(cut, v) { var g = 0; for (var i = 1; i < cut.length; i++) if (v >= cut[i]) g = i; return g; }
  // Reads one measurement. level: 0 usual, then up; low and severe are separate flags.
  function read(p, s, d) {
    var r = ref(p); if (!r) return null; var out = { ref: r, sys: s, dia: d }; if (s == null) return out;
    if (!(s >= 20 && s <= 300) || d != null && !(d >= 5 && d < s)) { out.bad = true; return out; }
    var map = d == null ? null : (s + 2 * d) / 3; out.map = map;
    out.low = r.kind === "neo" && r.pma < 37 ? map != null && map < Math.floor(r.pma) : s < Dose.sbpFloor(p.age);
    if (r.s && !r.early) { out.gs = grade(r.s, s); out.gd = d == null ? null : grade(r.d, d); out.level = Math.max(out.gs, out.gd || 0); }
    out.severe = !!r.severe && (s > r.severe[0] || d != null && d > r.severe[1]);
    out.name = out.severe ? "Severe range" : out.level ? r.names[out.level] + (r.kind === "neo" ? "" : out.level > 1 ? " range" : "") : out.low ? "Low" : r.s && !r.early ? "Normal range" : "Not hypotensive";
    if (out.low && out.level) out.name += ", low systolic";
    return out;
  }
  var AAP = "Flynn JT, Kaelber DC, Baker-Smith CM, et al. Clinical practice guideline for screening and management of high blood pressure in children and adolescents. Pediatrics. 2017;140(3):e20171904. DOI: 10.1542/peds.2017-1904. PMID: 28827377. Tables 3, 4 and 5.";
  var SRC = AAP + "\nHarriet Lane Handbook, 2026: Tables 19.5, 19.6 and 19.8, and normal vital signs by age.\nDionne JM, Abitbol CL, Flynn JT. Hypertension in infancy: diagnosis, management and outcome. Pediatr Nephrol. 2012;27(1):17-32. Newborns after 2 weeks of age.";
  addCalc({ id: "bp-percentile", group: "cardiovascular", name: "Blood Pressure by Age and Height (AAP)", blurb: "50th, 90th, 95th percentile and stage",
    fields: [{ id: "sex", label: "Sex", type: "select", options: [["", "Choose"], ["m", "Male"], ["f", "Female"]], show: function (v) { return !(v.age < 1); } }, field("age", "Age (years)", { prefill: "age" }), field("h", "Height (cm)", { hint: "Empty: average height is used", opt: true, show: function (v) { return !(v.age < 1); } }), field("ga", "Gestational age (weeks)", { prefill: "ga", hint: "Empty: 40 weeks is used", opt: true, show: function (v) { return v.age != null && v.age < 1; } }), field("sys", "Systolic BP (mmHg)", { opt: true, reading: "sys" }), field("dia", "Diastolic BP (mmHg)", { opt: true, reading: "dia" })],
    compute: function (v) {
      if (v.age == null || v.age < 0 || v.age > 21) return null;
      var b = read({ sex: v.sex, age: v.age, ht: v.h, ga: v.ga }, v.sys, v.dia), r = b.ref, l = [];
      if (r.sex) return null;
      if (r.kind === "none") { var n = Dose.vitals(v.age, null); return { headline: ["Normal range at this age", n.sbp + " / " + n.dbp], lines: [b.low ? "**Systolic " + v.sys + " is low** for this age: below " + n.low + "." : "", "No height table exists between 1 and 12 months. This range is by age only."].filter(Boolean) }; }
      if (b.bad) return { headline: ["Check the reading", "–"], lines: ["Systolic must be above diastolic."] };
      if (b.low) l.push("**Low.** " + (r.kind === "neo" && r.pma < 37 ? "MAP is below the gestational age in weeks." : "Systolic is below " + Dose.sbpFloor(v.age) + ", about the 5th percentile.") + " Assess for shock.");
      if (b.severe) l.push("**" + (r.kind === "teen" ? "Above 180/120" : "More than 30 mmHg above the 95th percentile") + ".** Repeat now and assess for cerebral, retinal, cardiac and renal injury.");
      if (r.kind === "neo") l.push("Row used: " + r.week + " weeks postmenstrual" + (r.term ? ", assuming term birth at 40 weeks" : "") + ".", r.early ? "The table starts at 2 weeks of age, so this value is not classified." : "Persistently at or above the 99th percentile: assess for a cause and consider treatment.");
      else {
        if (r.rows) l.push(r.guess ? "Height not entered: the average for age is used, " + r.h + " cm. Enter the height for the exact row." : "Height column used: " + r.col + " percentile, " + r.h + " cm" + (r.out ? ". This child is " + (r.out < 0 ? "shorter than the 5th" : "taller than the 95th") + " percentile." : "."));
        if (r.odd) l.push("**Check the height and age.** The values are inconsistent.");
        if (r.kind === "teen") l.push("From 13 years the stages use fixed limits, 120, 130/80 and 140/90, not percentiles.");
      }
      if (b.level > 0) l.push("A single elevated reading is not diagnostic. Check cuff size, treat pain and agitation, and repeat by auscultation.");
      return { tile: r.kind === "neo" ? "" : "High ≥" + r.s[2] + "/" + r.d[2], headline: v.sys == null ? [r.kind === "neo" ? "95th percentile" : "High from", r.s[r.kind === "neo" ? 1 : 2] + "/" + r.d[r.kind === "neo" ? 1 : 2]] : [v.sys + (v.dia == null ? "" : "/" + v.dia) + " mmHg" + (b.map ? ", MAP about " + Math.round(b.map) : ""), b.name], bp: b, lines: l }; },
    formula: "Read from the AAP 2017 tables by sex, whole years of age and the nearest height column. Weight is not part of these tables.\n---\nUnder 13 years, whichever limit is lower:\n>> Stage | Centile | or BP\n> Elevated | From the 90th | 120/80\n> Stage 1 | From the 95th | 130/80\n> Stage 2 | From the 95th + 12 | 140/90\n- The higher of the systolic and diastolic stage counts.", source: SRC });
  // Lowering plan. Each value is the lowest BP allowed at that hour, rounded up so the fall never exceeds the share.
  var STEP = [[0, 0], [8, 0.25], [24, 0.5], [48, 1]];
  function share(h) { for (var i = 1; i < STEP.length; i++) if (h <= STEP[i][0]) { var a = STEP[i - 1], b = STEP[i]; return a[1] + (b[1] - a[1]) * (h - a[0]) / (b[0] - a[0]); } return 1; }
  function lower(s, d, gs, gd) {
    var fs = Math.max(0, s - gs), fd = d == null || gd == null ? null : Math.max(0, d - gd), up = function (x) { return Math.ceil(x - 1e-9); };
    return function (h) { var k = share(h), x = s - k * fs, y = d == null ? null : fd == null ? null : d - k * fd; return { h: h, s: up(x), d: y == null ? null : up(y), map: y == null ? null : up((x + 2 * y) / 3) }; };
  }
  var under1 = function (v) { return v.age != null && v.age < 1; };
  addCalc({ id: "bp-lowering", group: "cardiovascular", duo: true, name: "Lowering BP in Hypertensive Emergency", blurb: "Lower BP limits at 8, 24 and 48 h",
    fields: [field("sys", "Initial systolic BP (mmHg)", { reading: "sys" }), field("dia", "Initial diastolic BP (mmHg)", { opt: true, reading: "dia" }), field("gs", "Target systolic BP", { opt: true, hint: "Empty: 95th percentile" }), field("gd", "Target diastolic BP", { opt: true, hint: "Empty: 95th percentile" }), { id: "sex", label: "Sex", type: "select", options: [["", "Choose"], ["m", "Male"], ["f", "Female"]], show: function (v) { return !under1(v); } }, field("age", "Age (years)", { prefill: "age", opt: true }), field("h", "Height (cm)", { opt: true, show: function (v) { return !under1(v); } }), field("ga", "Gestational age (weeks)", { prefill: "ga", opt: true, show: under1 }), field("t", "Hours since treatment began", { opt: true, hint: "Optional: current limit" })],
    compute: function (v) {
      if (v.sys == null) return null; var bad = function (t) { return { headline: ["Check the values", "–"], lines: [t] }; };
      if (v.sys < 40 || v.sys > 300 || v.dia != null && (v.dia < 10 || v.dia >= v.sys)) return bad("Systolic must be above diastolic, and both in mmHg.");
      if (v.gs != null && v.gd != null && v.gd >= v.gs || v.t != null && v.t < 0) return bad("Target systolic must be above target diastolic, and hours cannot be negative.");
      var p = { sex: v.sex, age: v.age, ht: v.h, ga: v.ga }, b = v.age != null && v.age >= 0 && v.age <= 21 ? read(p, v.sys, v.dia) : null, r = b && b.ref, i = r && r.kind === "neo" ? 1 : 2, has = r && r.s && !r.early;
      var gs = v.gs != null ? v.gs : has ? r.s[i] : null, gd = v.gd != null ? v.gd : has ? r.d[i] : null, own = v.gs != null || v.gd != null;
      if (gs == null || v.dia != null && gd == null) return { headline: ["Target required", "Enter a target BP"], lines: ["Enter the target" + (gs == null ? "" : " diastolic") + ", or add age and sex to use the 95th percentile." + (r && r.kind === "none" && !r.sex ? " No percentile table exists between 1 and 12 months." : "")] };
      if (gs < 40 || gd != null && (gd < 10 || gd >= gs)) return bad("Check the goal BP.");
      if (v.sys <= gs && (v.dia == null || v.dia <= gd)) return { headline: ["Goal " + gs + (v.dia == null ? "" : "/" + gd), "Already at target"], lines: ["No planned reduction."] };
      var at = lower(v.sys, v.dia, gs, v.dia == null ? null : gd), a = at(8), bp = function (x) { return x.s + (x.d == null ? "" : "/" + x.d); }, l = [];
      var f = [v.sys - a.s, v.dia == null ? null : v.dia - a.d];
      l.push("Goal " + gs + (v.dia == null ? "" : "/" + gd) + (own ? ", as entered." : r.kind === "teen" ? ": the stage 1 limit from 13 years." : ": the 95th percentile limit for this patient" + (r.guess ? ", at average height." : ".")));
      l.push("Maximum reduction in the first 8 h: **" + f[0] + " mmHg systolic" + (f[1] == null ? "" : ", " + f[1] + " diastolic") + "**.");
      if (v.t != null) { var n = at(v.t); l.unshift("**At " + (+v.t.toFixed(1)) + " h: not below " + bp(n) + "**" + (n.map ? ", MAP " + n.map : "") + "."); }
      if (r && r.rows && (gs < r.rows[0][1] || gd != null && gd < r.rows[0][2])) l.push("**The target is below the 50th percentile.** Verify.");
      if (b && r.severe && !b.severe) l.push("This BP is below the severe range for age. This plan is for acute severe hypertension.");
      l.push("BP below the limit early: reduce or stop the infusion, and reassess neurological status, vision and urine output.", "Exclude raised ICP first: hypertension may be maintaining cerebral perfusion.");
      return { headline: ["At 8 h, not below", bp(a) + (a.map ? "" : " systolic")], plan: [a, at(24), at(48)], lines: l }; },
    formula: "Planned reduction = initial BP − target. By 8 h, no more than 25% of the planned reduction (AAP 2017). By 24 h, 50%. The remainder by 48 h (MSD Manual schedule). Values between these times are linearly interpolated and rounded up. Some references, including Harriet Lane, use 25% of the BP itself, which allows a larger reduction; the smaller reduction is used here.",
    source: "Flynn JT, Kaelber DC, Baker-Smith CM, et al. Clinical practice guideline for screening and management of high blood pressure in children and adolescents. Pediatrics. 2017;140(3):e20171904. DOI: 10.1542/peds.2017-1904. PMID: 28827377. Acute severe hypertension: no more than 25% of the planned reduction over the first 8 hours.\nMSD/Merck Manual, professional version: Acute Severe Hypertension in Children. 25% over 8–12 h, a further 25% over the next 8–12 h, the final 50% over the following 24 h.\nHarriet Lane Handbook, 2026: hypertensive crisis, chapter 1." });
  return { ref: ref, read: read, lower: lower, T: T, NEO: NEO };
})();
