"use strict";
/* Decision drawings of version 1.37: tamponade and lung ultrasound, burn area by age, toxidromes, the ICP ladder and the DKA timeline. Schematics, in the shared card style. */
var NEWWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, box = Z.box, dot = Z.dot, svg = Z.svg;
  function shape(d, fill, stroke, w, more) { return '<path d="' + d + '" style="fill:' + (fill || "none") + ";stroke:" + (stroke || "none") + '" stroke-width="' + (w || 1.5) + '" stroke-linejoin="round" ' + (more || "") + "/>"; }
  var BURN = [["Under 1 y", 19, 5.5, 5], ["1–4 y", 17, 6.5, 5], ["5–9 y", 13, 8, 5.5], ["10–14 y", 11, 8.5, 6], ["15 y and over", 9, 9, 6.5]];
  var C = {
    tamp: { chip: "Wall motion", h: "Which wall folds inward, and when", m: [], n: ["**Right atrial wall** folds inward in systole: early and sensitive.", "**Right ventricular free wall** folds inward in diastole: specific. It can be absent with pulmonary hypertension or a hypertrophied right ventricle.", "Size does not decide. A small, rapid effusion can cause arrest."], no: "Postoperative clot may lie behind the heart and be invisible from the front." },
    ivct: { chip: "IVC", h: "Inferior vena cava with breathing", m: [], n: ["**Distended without variation** supports tamponade, right heart failure or tension.", "**Collapsing** supports hypovolemia.", "Positive pressure ventilation distends the vein: interpret with the heart and lungs."], x: "Schematic of the diameter over two breaths." },
    lus1: { chip: "Air", h: "Normal lung or pneumothorax", m: [1], n: ["**A-lines:** horizontal reflections at equal distances. They occur in normal lung and in pneumothorax.", "**Seashore sign** in M-mode: the lung slides, so there is no pneumothorax at this point.", "**Barcode sign:** no sliding. Pneumothorax, but also apnea, a tube in the opposite main bronchus, or pleurodesis.", "**Lung point:** both patterns alternate with breathing. It confirms pneumothorax."], no: "Unstable child with no sliding on one side: check tube depth, then decompress." },
    lus2: { chip: "Fluid", h: "B-lines or effusion", m: [1], n: ["**B-lines:** vertical lines from the pleural line to the bottom of the image. Three or more in one space are abnormal. Focal: pneumonia or contusion.", "**Diffuse, bilateral B-lines:** pulmonary edema.", "**Simple effusion:** anechoic space above the diaphragm.", "**Septations:** complicated effusion or empyema."], d: "Mark the depth and the diaphragm before inserting a drain." },
    dia: { chip: "Diaphragm", h: "Thickening and excursion", m: [1], n: ["**Thickness:** linear probe at the right 8th or 9th space, between the anterior axillary and midaxillary lines. Measure between the pleura and the peritoneum.", "**Thickening fraction** = (end-inspiration − end-expiration) ÷ end-expiration.", "**Excursion:** low-frequency probe below the right costal margin in the midclavicular line. In inspiration the diaphragm moves toward the probe."], d: "Measure during the spontaneous breathing trial, together with lung ultrasound for B-lines, consolidation and effusion.", no: "Do not decide extubation on thickening alone: pediatric cutoffs vary between 17 and 25%. Sedation and high ventilator support also reduce it.", x: "Tdi: diaphragm thickness. The small white figures are caliper marks of the original images." },
    burn: { chip: "By age", h: "Head shrinks, legs grow", m: [], n: ["Each figure is the **whole part, front and back**. Use half for one side.", "From 15 years the head and each thigh are both **9%**.", "Scattered burns: the child's palm with fingers is about **1%**."], no: "Do not count simple erythema.", x: "Lund and Browder." },
    burnfix: { chip: "Fixed parts", h: "Same percentage at every age", m: [], n: ["Add these to the age-dependent parts.", "Count only partial-thickness and full-thickness burns."], x: "Lund and Browder." },
    toxi: { chip: "Six toxidromes", h: "Read pupils, skin and bowel", m: [], n: ["**Diaphoresis separates** sympathomimetic from antimuscarinic: both cause agitation, tachycardia and large pupils.", "**Clonus** identifies serotonin toxicity.", "Mixed ingestion can mask every pattern: glucose, ECG and paracetamol level in all."], x: "Arrows: increased, decreased, or no change." },
    icpl: { chip: "ICP ladder", h: "Treat ICP of 20 or more for over 5 min", m: [], n: ["Work upward within a tier; several treatments may run together.", "**Repeat CT** before the second tier, to exclude a surgical lesion.", "Second-tier treatments are chosen for the patient, not given in a fixed order."], no: "Dilated pupil, or hypertension with bradycardia: 100% oxygen, hyperosmolar bolus and hyperventilation at once, at any step." },
    cppa: { chip: "CPP by age", h: "Lowest perfusion pressure by age", m: [], n: ["CPP = MAP − ICP, with both transducers at the same level.", "Never below **40 mmHg** at any age.", "Correct ICP first, then volume, then start a vasoactive infusion."], x: "Minimum from the Brain Trauma Foundation 2019; age bands from the textbook under Sources." },
    dkat: { chip: "48 hours", h: "What starts when", m: [], n: ["**Insulin starts 1 h after fluid,** and only with K⁺ of 3.5 mmol/L or more.", "**Dextrose is added** when glucose reaches 17 mmol/L (300 mg/dL). Insulin continues.", "**Cerebral edema** is most likely in the first 12 h: hourly GCS and pupils."], x: "The time axis is not to scale." }
  };
  var P = {};
  // Wall motion against the ECG, as on an M-mode strip: when each wall folds inward tells tamponade from a harmless effusion.
  P.tamp = function () {
    var X = function (t) { return 92 + t * 120; }, o = "", k, t;
    [0, 1].forEach(function (b) { o += box(X(b + 0.1), 24, 0.36 * 120, 176, 4, Q.s) + tx(X(b + 0.28), 16, "systole", Q.m, "middle", 10.5) + (b ? "" : tx(X(b + 0.75), 16, "diastole", Q.m, "middle", 10.5)); });
    function line(f, y, c, w) { var d = ""; for (k = 0; k <= 240; k++) { t = k / 120; d += (k ? "L" : "M") + X(t).toFixed(1) + " " + (y + f(t % 1)).toFixed(1); } return pth(d, c, w || 2.2, 'stroke-linejoin="round"'); }
    function g(t, m, w, h) { return h * Math.exp(-Math.pow((t - m) / w, 2)); }
    o += tx(2, 50, "ECG", Q.k, "start", 11.5, 1) + line(function (t) { return -g(t, 0.93, 0.03, 4) - g(t, 0.1, 0.012, 24) + g(t, 0.125, 0.01, 7) - g(t, 0.38, 0.045, 7); }, 50, Q.k, 1.8);
    o += tx(2, 98, "RA wall", Q.k, "start", 11.5, 1) + line(function (t) { return -g(t, 0.6, 0.2, 5); }, 90, Q.m, 1.6) + line(function (t) { return g(t, 0.26, 0.12, 24) - g(t, 0.7, 0.16, 4); }, 90, Q.a, 2.6);
    o += tx(2, 158, "RV wall", Q.k, "start", 11.5, 1) + line(function (t) { return g(t, 0.3, 0.14, 9); }, 150, Q.m, 1.6) + line(function (t) { return g(t, 0.3, 0.12, 8) + g(t, 0.64, 0.1, 24); }, 150, Q.a, 2.6);
    o += tx(X(0.28), 132, "inward", Q.a, "middle", 10.5, 1) + tx(X(0.66), 193, "inward", Q.a, "middle", 10.5, 1);
    o += pth("M92 214H112", Q.a, 2.6) + tx(118, 218, "tamponade", Q.k, "start", 11) + pth("M200 214H220", Q.m, 1.6) + tx(226, 218, "no tamponade", Q.m, "start", 11);
    return svg(226, o, "Wall motion against the ECG. In tamponade the right atrial wall folds inward in systole and the right ventricular wall folds inward in diastole");
  };
  P.ivct = function () {
    var o = "", R = [["Tamponade: distended, fixed", Q.a, function () { return 17; }], ["Normal: varies by about half", Q.d, function (t) { return 11 - 4 * Math.sin(t); }], ["Hypovolemia: collapses", Q.v, function (t) { return Math.max(1.2, 5.5 - 5 * Math.sin(t)); }]];
    R.forEach(function (r, i) { var y = 44 + i * 62, a = "", b = "", k, x, h; for (k = 0; k <= 80; k++) { x = 14 + k * 3.9; h = r[2](k / 80 * Math.PI * 4 - 1.2); a += (k ? "L" : "M") + x.toFixed(1) + " " + (y - h).toFixed(1); b = "L" + x.toFixed(1) + " " + (y + h).toFixed(1) + b; } o += tx(14, y - 24, r[0], Q.k, "start", 11.5, 1) + '<path d="' + a + b + 'Z" style="fill:' + r[1] + '" opacity=".28"/>' + pth(a, r[1], 2.2) + pth("M" + b.slice(1), r[1], 2.2); });
    return svg(200, o, "Inferior vena cava width over two breaths: wide and fixed in tamponade, moderate variation when normal, collapsing in hypovolemia");
  };
  // Four published pictures, two by two, with a caption over each.
  function four(l, label) {
    var o = l.map(function (q, i) { var x = i % 2 ? 174 : 6, y = i < 2 ? 22 : 178; return tx(x + 2, y - 7, q[1], q[2] || Q.k, "start", 11.5, 1) + Z.film(q[0], x, y, 160, 129.7) + Z.badge(x + 146, y + 115, i + 1); }).join("");
    return svg(312, o, label);
  }
  P.lus1 = function () { return four([["us-aline", "A-lines", Q.g], ["us-sea", "Seashore: sliding", Q.g], ["us-bar", "Barcode: no sliding", Q.a], ["us-lpoint", "Lung point", Q.a]], "Lung ultrasound images. A-lines, seashore sign with sliding, barcode sign without sliding, and the lung point where both alternate"); };
  P.lus2 = function () { return four([["us-bline", "B-lines"], ["us-edema", "Pulmonary edema"], ["us-eff", "Simple effusion"], ["us-empy", "Empyema, septations", Q.a]], "Lung ultrasound images. Separate B-lines, diffuse B-lines in pulmonary edema, simple effusion above the diaphragm, and empyema with septations"); };
  P.dia = function () {
    var o = tx(8, 15, "Thickness, M-mode", Q.k, "start", 11.5, 1) + Z.film("us-dthick", 6, 22, 328, 120) + Z.badge(298, 36, 1) + Z.badge(320, 36, 2);
    o += tx(8, 163, "Excursion, view", Q.k, "start", 11.5, 1) + tx(176, 163, "Excursion, M-mode", Q.k, "start", 11.5, 1) + Z.film("us-dview", 6, 170, 160, 129.9) + Z.film("us-dexc", 174, 170, 160, 129.9);
    o += Z.badge(320, 184, 3);
    return svg(304, o, "Diaphragm ultrasound images of critically ill children. M-mode of the thickness at end-expiration and end-inspiration, the subcostal view of the diaphragm behind the liver, and M-mode of its excursion");
  };
  P.burn = function () {
    var X = [58, 118, 178, 238, 298], Y = function (v) { return 206 - v * 9; }, o = "", L = ["<1", "1–4", "5–9", "10–14", "15+"];
    [0, 5, 10, 15, 20].forEach(function (v) { o += pth("M40 " + Y(v) + "H316", Q.l, 1) + tx(33, Y(v) + 4, v, Q.m, "end", 11); });
    o += tx(2, 12, "% of body surface", Q.m, "start", 11) + L.map(function (l, i) { return tx(X[i], 224, l, Q.m, "middle", 11); }).join("") + tx(316, 240, "age, years", Q.m, "end", 11);
    [[1, "Head", Q.a, -10], [2, "Each thigh", Q.v, -10], [3, "Each lower leg", Q.d, 18]].forEach(function (r) { var d = BURN.map(function (b, i) { return (i ? "L" : "M") + X[i] + " " + Y(b[r[0]]); }).join(""); o += pth(d, r[2], 2.6, 'stroke-linejoin="round"'); BURN.forEach(function (b, i) { var up = r[0] === 1 && i === 4 ? 18 : r[0] === 1 && i === 3 ? -10 : r[0] === 2 && i === 4 ? -12 : r[0] === 2 && i === 3 ? -7 : r[3]; if (r[0] === 1 && i === 4) return void (o += dot(X[i], Y(b[1]), 4, r[2], Q.b, 1.5)); o += dot(X[i], Y(b[r[0]]), 4, r[2], Q.b, 1.5) + tx(X[i], Y(b[r[0]]) + up, b[r[0]], Q.k, "middle", 11.5, 1); }); });
    o += tx(X[1] + 14, Y(17) + 1, "Head", Q.a, "start", 12, 1) + tx(122, Y(6.5) - 24, "Each thigh", Q.v, "middle", 12, 1) + tx(178, Y(5.5) + 34, "Each lower leg", Q.d, "middle", 12, 1);
    return svg(246, o, "Burn area by age. Head 19, 17, 13, 11 and 9 percent; each thigh 5.5, 6.5, 8, 8.5 and 9; each lower leg 5, 5, 5.5, 6 and 6.5");
  };
  P.burnfix = function () {
    var R = [["Trunk, front", 13], ["Trunk, back", 13], ["Buttocks", 5], ["Upper arm, each", 4], ["Foot, each", 3.5], ["Forearm, each", 3], ["Hand, each", 2.5], ["Neck", 2], ["Genitalia", 1]], o = "";
    R.forEach(function (r, i) { var y = 6 + i * 25; o += tx(2, y + 13, r[0], Q.k, "start", 11.5) + box(118, y + 2, r[1] * 14, 14, 4, Q.d) + tx(124 + r[1] * 14, y + 13.5, r[1] + "%", Q.k, "start", 12, 1); });
    return svg(234, o, "Parts that do not change with age: trunk 13 front and 13 back, buttocks 5, upper arm 4, foot 3.5, forearm 3, hand 2.5, neck 2, genitalia 1 percent");
  };
  P.toxi = function () {
    var X = [150, 196, 234, 272, 312], o = "", R = [["Opioid", 2, 0, -1, -1, -1, "bradypnea"], ["Cholinergic", 2, 2, -1, 0, 1, "bronchorrhea, weakness"], ["Antimuscarinic", 8, 1, 1, 1, -1, "urinary retention"], ["Sympathomimetic", 8, 2, 1, 1, 1, "agitation"], ["Serotonin", 7, 2, 1, 1, 1, "clonus"], ["Sedative", 5, 0, -1, -1, -1, "coma, near-normal signs"]];
    ["Pupil", "Skin", "HR", "Temp", "Bowel"].forEach(function (h, i) { o += tx(X[i], 14, h, Q.m, "middle", 11); });
    function ar(x, y, d) { return d ? pth("M" + x + " " + (y + 8 * d) + "V" + (y - 7 * d) + "M" + (x - 5) + " " + (y - 2 * d) + "L" + x + " " + (y - 8 * d) + "L" + (x + 5) + " " + (y - 2 * d), d > 0 ? Q.a : Q.v, 2.4, 'stroke-linecap="round" stroke-linejoin="round"') : pth("M" + (x - 6) + " " + y + "H" + (x + 6), Q.m, 2.2, 'stroke-linecap="round"'); }
    R.forEach(function (r, i) { var y = 42 + i * 40; if (i) o += pth("M4 " + (y - 20) + "H336", Q.l, 1); o += tx(4, y - 1, r[0], Q.k, "start", 12, 1) + tx(4, y + 13, r[6], Q.m, "start", 10.5) + dot(X[0], y, 11, Q.b, Q.k, 1.5) + dot(X[0], y, r[1], Q.k, Q.k, 0.5);
      o += r[2] === 2 ? shape("M" + (X[1] - 6) + " " + (y + 4) + "Q" + (X[1] - 6) + " " + (y - 2) + " " + X[1] + " " + (y - 10) + "Q" + (X[1] + 6) + " " + (y - 2) + " " + (X[1] + 6) + " " + (y + 4) + "A6 6 0 0 1 " + (X[1] - 6) + " " + (y + 4) + "Z", Q.v) : r[2] === 1 ? tx(X[1], y + 4, "dry", Q.t || Q.h, "middle", 12, 1) : pth("M" + (X[1] - 6) + " " + y + "H" + (X[1] + 6), Q.m, 2.2, 'stroke-linecap="round"');
      o += ar(X[2], y, r[3]) + ar(X[3], y, r[4]) + ar(X[4], y, r[5]); });
    o += shape("M8 " + 276 + "Q8 272 12 266Q16 272 16 276A4 4 0 0 1 8 276Z", Q.v) + tx(22, 279, "diaphoresis", Q.m, "start", 10.5) + pth("M104 275H116", Q.m, 2.2) + tx(122, 279, "no change or variable", Q.m, "start", 10.5);
    return svg(286, o, "Six toxidromes compared by pupil size, skin, heart rate, temperature and bowel sounds");
  };
  P.icpl = function () {
    var S = [["Baseline", ["Head 30°, midline", "Analgesia, sedation", "PaCO₂ about 35, below 38 °C"], Q.g, 60], ["First tier", ["Drain CSF", "3% saline or mannitol bolus", "More analgesia, sedation", "Neuromuscular blockade, EEG", "3% saline infusion"], Q.h, 88], ["Second tier", ["Repeat CT first", "Craniectomy", "Barbiturate infusion", "Hypothermia, 32–34 °C", "PaCO₂ 28–34, monitored"], Q.a, 88]], o = "", y = 254;
    S.forEach(function (s, i) { var x = 6 + i * 26, w = 328 - i * 26, h = s[3], top; y -= h; top = y; y -= 7; o += box(x, top, w, h, 9, Q.s) + box(x, top, 7, h, 3, s[2]) + tx(x + 18, top + 22, s[0], Q.k, "start", 13.5, 1); s[1].forEach(function (t, k) { o += tx(164, top + 18 + k * 15.5, t, Q.k, "start", 11.5); }); if (i) o += pth("M" + (x - 13) + " " + (top + h + 2) + "V" + (top + 34) + "M" + (x - 18) + " " + (top + 41) + "L" + (x - 13) + " " + (top + 33) + "L" + (x - 8) + " " + (top + 41), Q.m, 2, 'stroke-linecap="round" stroke-linejoin="round"'); });
    return svg(258, o, "Three steps for raised intracranial pressure: baseline care; first tier with CSF drainage, hyperosmolar therapy, sedation and neuromuscular blockade; second tier with repeat CT, craniectomy, barbiturate, hypothermia or monitored hyperventilation");
  };
  P.cppa = function () {
    var o = "", X = function (v) { return 104 + (v - 30) * 6.4; }; [30, 40, 50, 60].forEach(function (v) { o += pth("M" + X(v) + " 20V144", Q.l, 1) + tx(X(v), 14, v, Q.m, "middle", 11); });
    [["Up to 5 years", 40, "at least 40"], ["6–11 years", 50, "above 50"], ["From 12 years", 50, "50–60", 60]].forEach(function (r, i) { var y = 32 + i * 40, e = r[3] || 65; o += tx(4, y + 15, r[0], Q.k, "start", 11.5, 1) + box(X(r[1]), y, X(e) - X(r[1]), 22, 5, Q.d) + tx(X(r[1]) + 7, y + 15.5, r[2], Q.b, "start", 11, 1); });
    o += tx(336, 162, "CPP, mmHg", Q.m, "end", 11);
    return svg(168, o, "Lowest cerebral perfusion pressure by age: at least 40 mmHg to 5 years, above 50 from 6 to 11 years, 50 to 60 from 12 years");
  };
  P.dkat = function () {
    var T = [["0", 96], ["1 h", 140], ["4", 184], ["12", 232], ["24", 280], ["48 h", 330]], o = "", R = [["Fluid bolus", 96, 118, Q.v, "10–20 mL/kg"], ["Deficit and", 118, 330, Q.v, "evenly over 24–48 h", "maintenance"], ["Potassium", 118, 330, Q.g, "once below 5.5 mmol/L"], ["Insulin", 140, 330, Q.p, "0.05–0.1 unit/kg/h"], ["Dextrose", 196, 330, Q.h, "from 17 mmol/L"], ["GCS, pupils", 96, 280, Q.a, "every hour"]];
    o += shape("M96 22H232V252H96Z", Q.a, "none", 0, 'opacity=".07"') + T.map(function (t, i) { return pth("M" + t[1] + " 22V252", Q.l, 1) + tx(i === 5 ? 338 : t[1], 14, t[0], Q.m, i === 5 ? "end" : "middle", 11); }).join("");
    R.forEach(function (r, i) { var y = 32 + i * 37; o += tx(2, y + (r[5] ? 9 : 14), r[0], Q.k, "start", 11.5, 1) + (r[5] ? tx(2, y + 22, r[5], Q.k, "start", 11.5, 1) : "") + box(r[1], y, r[2] - r[1], 11, 4, r[3]) + tx(r[1] + (i ? 2 : 0), y + 24, r[4], Q.m, "start", 11); });
    o += tx(164, 268, "highest risk of cerebral edema", Q.a, "middle", 11, 1);
    return svg(274, o, "DKA timeline: bolus at 0, deficit and maintenance to 48 hours, potassium with the fluid, insulin from 1 hour, dextrose when glucose reaches 17, hourly neurologic checks");
  };
  function draw(k) { return '<div class="cwa">' + P[k]() + "</div>"; }
  var SETS = [
    { id: "nw-tamp", title: "Tamponade on ultrasound", k: ["tamp", "ivct"], ids: ["cardiac-tamponade", "pocus"], note: "Schematic, not a patient image." },
    { id: "nw-lung", title: "Pleural and lung ultrasound", k: ["lus1", "lus2"], ids: ["pocus", "tension-pneumothorax", "pneumonia-empyema", "chest-drain"], note: "", credit: 'A-lines, M-mode signs, B-lines, edema, empyema: Di Sarno L, et al. Diagnostics 2026;16(19):3079. <a href="https://doi.org/10.3390/diagnostics16193079">doi.org/10.3390/diagnostics16193079</a>. Lung point: Ammirabile A, et al. Healthcare 2021;9(8):1015. <a href="https://doi.org/10.3390/healthcare9081015">doi.org/10.3390/healthcare9081015</a>. Simple effusion: Colares PFB, et al. J Bras Pneumol 2024;50(4):e20230395. <a href="https://doi.org/10.36416/1806-3756/e20230395">doi.org/10.36416/1806-3756/e20230395</a>. All <a href="https://creativecommons.org/licenses/by/4.0/">CC BY</a>. Cropped, contrast adjusted, numbers added.' },
    { id: "nw-dia", title: "Diaphragm ultrasound", k: ["dia"], ids: ["vent-weaning"], note: "", credit: 'Xue Y, et al. BMC Pulm Med 2019;19:270. <a href="https://doi.org/10.1186/s12890-019-1034-0">doi.org/10.1186/s12890-019-1034-0</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Cropped, contrast adjusted, numbers added.' },
    { id: "nw-burn", title: "Burn area by age", k: ["burn", "burnfix"], ids: ["burns"], note: "The Lund and Browder calculator in Tools adds the parts for you." },
    { id: "nw-tox", title: "Toxidromes at a glance", k: ["toxi"], ids: ["poisoned-child", "high-risk-poisonings"], note: "" },
    { id: "nw-icp", title: "Raised ICP: steps and perfusion pressure", k: ["icpl", "cppa"], ids: ["severe-tbi"], note: "Brain Trauma Foundation 2019 guideline and algorithm." },
    { id: "nw-dka", title: "DKA: first 48 hours", k: ["dkat"], ids: ["dka"], note: "ISPAD 2026 sequence, as in the detailed steps." }];
  return { C: C, SETS: SETS, draw: draw, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note, credit: s.credit }; }) };
})();
