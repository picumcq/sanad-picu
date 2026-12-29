"use strict";
/* Key drawings of version 1.42: pulmonary hypertensive crisis, button battery, dyshemoglobins, sodium, inhaled foreign body and lumbar puncture.
   Every number restates the text of the chapter the drawing stands in. The radiographs are published pictures of real patients under an open license, cropped and evened, with numbers added. */
var KEYWAVE = (function () {
  var Z = CIRCWAVE.kit, Q = Z.C1, tx = Z.tx, pth = Z.pth, box = Z.box, dot = Z.dot, arr = Z.arr, badge = Z.badge, svg = Z.svg, f1 = function (v) { return (+v).toFixed(1); };
  function shape(d, fill, stroke, w, more) { return '<path d="' + d + '" style="fill:' + (fill || "none") + ";stroke:" + (stroke || "none") + '" stroke-width="' + (w || 1.5) + '" stroke-linejoin="round" ' + (more || "") + "/>"; }
  function sig(t, m, w) { return 1 / (1 + Math.exp(-(t - m) / w)); }
  function curve(x0, x1, n, X, Y) { var d = "", i, t; for (i = 0; i <= n; i++) { t = x0 + (x1 - x0) * i / n; d += (i ? "L" : "M") + f1(X(t)) + " " + f1(Y(t)); } return d; }
  // A published radiograph in a tile with rounded corners.
  var uid = 0;
  function film(f, x, y, w, h) { var k = "kwx" + (++uid); return '<clipPath id="' + k + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9"/></clipPath><g clip-path="url(#' + k + ')"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" style="fill:#14181d"/><image href="img/' + f + '.webp" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid slice"/></g>'; }
  function lead(d) { return pth(d, "#14181d", 4.4, 'stroke-linecap="round" opacity=".55"') + pth(d, "#ffb84d", 2, 'stroke-linecap="round"'); }

  var C = {
    phm: { chip: "Monitor", h: "Pulmonary pressure reaches systemic pressure", m: [1], n: ["**Trigger:** suction, pain, hypoxia or acidosis.", "**Crisis:** BP and SpO₂ fall together and CVP rises.", "**Response** to oxygen, sedation, neuromuscular blockade, normal pH and nitric oxide 20 ppm."], d: "Stop all stimulation. Hand-ventilate with 100% oxygen and exclude a tube problem or pneumothorax.", no: "Bradycardia during a crisis is preterminal.", x: "Simulated trend with example values. Without a pulmonary artery line, rely on BP, SpO₂ and CVP." },
    phe: { chip: "Echo", h: "Short-axis view: the septum shifts left", m: [1], n: ["**Right ventricle** dilates and its contraction fails.", "**Septum** flattens, so the left ventricle becomes D-shaped.", "**Left ventricle** underfills. Output, BP and coronary perfusion fall."], d: "Norepinephrine or vasopressin to maintain BP. Volume only if clearly underfilled: 5–10 mL/kg.", no: "Look for effusion and a residual lesion in the same study.", x: "Schematic, in systole." },
    batx: { chip: "Radiograph", h: "Battery or coin", m: [1], n: ["**Double ring** on the frontal view.", "**Step at the edge** on the lateral view. It marks the negative pole, the side of the deepest injury.", "**Coin:** uniform density and a straight edge without a step."], d: "Battery in the esophagus: removal within 2 h, regardless of fasting.", no: "Two stacked coins can look the same, and a battery under 20 mm can lack the double ring. If uncertain, treat as a battery.", x: "Patient radiographs of two children." },
    batt: { chip: "Timeline", h: "What is due, and when", m: [1], n: ["**Injury starts within 2 h** and continues after removal.", "**Remove first.** Honey only while waiting, above 1 year and able to swallow: 10 mL every 10 min, up to 6 doses.", "**After 12 h:** CT angiogram before removal.", "**Fistula bleeding** can occur weeks after removal."], no: "Any hematemesis or melena in the following weeks is an aorto-esophageal fistula until excluded.", x: "Time from ingestion. The axis is not to scale." },
    mhg: { chip: "Saturation gap", h: "SpO₂ against the measured fractions", m: [1], n: ["**Carbon monoxide:** carboxyhemoglobin is read as oxyhemoglobin. SpO₂ is falsely normal.", "**Methemoglobin:** SpO₂ approaches 85% and does not rise with oxygen.", "PaO₂ and the calculated saturation stay normal in both. Only **co-oximetry** shows the fractions."], d: "100% oxygen, and co-oximetry on the blood gas.", x: "Example values, percent of total hemoglobin." },
    mhl: { chip: "MetHb level", h: "Blood color and threshold for treatment", m: [], n: ["**Chocolate-brown blood** that does not redden in air.", "Treat **any symptoms, or a level above 30%**.", "With anemia, heart or lung disease: treat above **10–20%**."], d: "Remove the oxidant. Methylene blue 1–2 mg/kg IV over 5 min, repeat 1 mg/kg after 30–60 min if needed.", no: "No methylene blue in G6PD deficiency or with a serotonergic drug.", x: "Colors are approximate." },
    nav: { chip: "Volume", h: "Volume status separates the three", m: [], n: ["**SIADH:** water retained, volume normal or increased. Low urine output with high urine Na⁺.", "**Cerebral salt wasting:** sodium and water lost, volume reduced. High urine output with high urine Na⁺.", "**Diabetes insipidus:** water lost, Na⁺ rises. Urine above 4 mL/kg/h and dilute."], no: "Volume status uncertain after brain injury: do not restrict fluid.", x: "Water level: extracellular volume, dashed line normal. Dots: sodium. Yellow: urine." },
    nau: { chip: "Raise Na⁺", h: "Fast at first, then slow", m: [1], n: ["**Seizure or coma:** 3% saline 3–5 mL/kg over 10–15 min (max 150 mL), for an acute rise of 4–6 mmol/L.", "**Then slow:** no more than 8–10 mmol/L in 24 h, the bolus included.", "**Too fast:** risk of osmotic demyelination."], d: "Na⁺ 30 min after each bolus, then every 2 h until stable.", no: "Sudden dilute polyuria warns of overcorrection.", x: "Example from 118 mmol/L." },
    nad: { chip: "Lower Na⁺", h: "Slowly, over 48 h or longer", m: [1], n: ["**Safe fall:** 0.5 mmol/L/h at most, 10–12 mmol/L in 24 h.", "**Too fast:** water enters the brain cells, with risk of cerebral edema."], d: "Na⁺ at 2 h, then every 4 h. Above 170 mmol/L: correct over 72 h or longer.", no: "Seizure during correction: 3% saline 3–5 mL/kg over 10–15 min (max 150 mL).", x: "Example from 168 mmol/L." },
    fbx: { chip: "Radiograph", h: "Air trapping in the right lung", m: [1], n: ["**Affected lung:** hyperlucent and overinflated. Air enters past the foreign body and cannot leave.", "**Diaphragm** low on the same side.", "**Mediastinum** shifted to the opposite side."], d: "Witnessed choking with any persistent sign or focal finding: rigid bronchoscopy.", no: "A normal radiograph does not exclude a foreign body: most are radiolucent, and an inspiratory image can look normal. Add an expiratory or lateral decubitus image.", x: "Patient radiograph. The foreign body itself is not visible. The child's right is on the left." },
    fbs: { chip: "Site", h: "The site determines the signs", m: [1], n: ["**Larynx or trachea:** stridor, brassy cough.", "**Main bronchus:** unilateral wheeze, reduced air entry.", "**Lobar bronchus:** often few signs, later recurrent pneumonia in one lobe."], d: "Effective cough: do not intervene. Keep upright and calm, NPO, continuous monitoring.", no: "Ineffective cough, silent chest or cyanosis: treat as complete obstruction at once.", x: "Front view. Child's right is on the left." },
    lpl: { chip: "Level", h: "L3–L4 or L4–L5, aimed at the umbilicus", m: [1], n: ["**Conus in a child:** L1–L2.", "**Conus in a newborn:** as low as L3, so use L4–L5.", "**Needle:** midline, stylet in place, slightly toward the head.", "**Iliac crest line:** near L4–L5, approximate only. In a newborn the palpated level is often wrong: count again or use ultrasound."], no: "Do not flex the neck of an infant: airway obstruction.", x: "Midline section, front of the body on the left. Schematic, not to scale." },
    lpt: { chip: "Samples", h: "Pressure first, then four tubes", m: [1], n: ["**Opening pressure:** lateral position, legs extended. Up to 28 cmH₂O is normal in a child.", "**Collect by drip,** 8–10 drops per tube. Do not aspirate."], d: "Serum glucose before the procedure. Replace the stylet before withdrawing the needle." }
  };
  var P = {};

  P.phm = function () {
    var X = function (t) { return 34 + t * 21.2; }, Y = function (p) { return 142 - p * 1.12; }, S = function (v) { return 226 - (v - 50) * 1.0; }, o = "", up = function (t) { return sig(t, 4.1, 0.32) * (1 - sig(t, 8.6, 0.75)); };
    var j = function (t, k) { return Math.sin(t * 5.1 + k) * 0.9 + Math.sin(t * 11.3 + k * 2) * 0.6; }, pa = function (t) { return 42 + 48 * up(t) + j(t, 1); }, sy = function (t) { return 88 - 31 * sig(t, 4.7, 0.4) * (1 - sig(t, 9, 0.7)) + j(t, 2); }, cv = function (t) { return 8 + 11 * sig(t, 4.7, 0.5) * (1 - sig(t, 9.6, 0.8)) + j(t, 3) * 0.4; }, sa = function (t) { return 96 - 34 * sig(t, 5, 0.45) * (1 - sig(t, 9.1, 0.65)) + j(t, 4) * 0.5; };
    [0, 50, 100].forEach(function (v) { o += pth("M34 " + Y(v) + "H332", Q.l, 1) + tx(28, Y(v) + 4, v, Q.m, "end", 10.5); });
    var a = 4.35, b = 8.95; o += shape(curve(a, b, 60, X, function (t) { return Y(pa(t)); }) + curve(b, a, 60, X, function (t) { return Y(sy(t)); }).replace("M", "L") + "Z", Q.ht);
    o += pth(curve(0, 14, 170, X, function (t) { return Y(sy(t)); }), Q.a, 2.6) + pth(curve(0, 14, 170, X, function (t) { return Y(pa(t)); }), Q.v, 2.6) + pth(curve(0, 14, 170, X, function (t) { return Y(cv(t)); }), Q.p, 2.2);
    o += tx(38, Y(88) + 16, "Systemic", Q.a, "start", 11, 1) + tx(38, Y(42) - 7, "Pulmonary", Q.v, "start", 11, 1) + tx(40, Y(8) - 6, "CVP", Q.p, "start", 11, 1);
    [60, 80, 100].forEach(function (v) { o += pth("M34 " + S(v) + "H332", Q.l, 1) + tx(28, S(v) + 4, v, Q.m, "end", 10.5); });
    o += pth(curve(0, 14, 170, X, function (t) { return S(sa(t)); }), Q.d, 2.6) + tx(40, S(96) + 17, "SpO₂, %", Q.d, "start", 11, 1);
    [[3.3, 1], [6.6, 2], [9.4, 3]].forEach(function (m) { o += pth("M" + f1(X(m[0])) + " 20V236", Q.m, 1, 'stroke-dasharray="2 4"') + badge(+f1(X(m[0])), 12, m[1]); });
    [0, 5, 10].forEach(function (t) { o += tx(X(t), 252, t, Q.m, "middle", 10.5); }); o += tx(332, 252, "minutes", Q.m, "end", 10.5);
    return svg(276, tx(34, 11, "Systolic pressures and CVP, mmHg", Q.m, "start", 10.5) + '<g transform="translate(0 18)">' + o + "</g>", "Trend of a pulmonary hypertensive crisis. After suction the pulmonary systolic pressure rises above the systemic pressure, SpO2 falls and CVP rises, then all recover with treatment");
  };

  P.phe = function () {
    var o = "", musc = "color-mix(in srgb, var(--cw-art) 30%, var(--cw-bg))", lv = "color-mix(in srgb, var(--cw-art) 9%, var(--cw-bg))", rv = "color-mix(in srgb, var(--cw-vein) 26%, var(--cw-bg))";
    function heart(crisis) {
      var x = crisis ? 262 : 92, y = 104, s = "";
      if (!crisis) {
        s += shape("M" + (x + 8) + " " + (y - 48) + "C" + (x - 46) + " " + (y - 60) + " " + (x - 82) + " " + (y - 20) + " " + (x - 74) + " " + (y + 14) + "C" + (x - 68) + " " + (y + 40) + " " + (x - 40) + " " + (y + 56) + " " + (x + 4) + " " + (y + 47) + "Z", musc, Q.a, 1.5);
        s += shape("M" + (x - 14) + " " + (y - 44) + "C" + (x - 48) + " " + (y - 52) + " " + (x - 75) + " " + (y - 18) + " " + (x - 68) + " " + (y + 12) + "C" + (x - 63) + " " + (y + 34) + " " + (x - 40) + " " + (y + 47) + " " + (x - 18) + " " + (y + 43) + "Z", rv);
        s += dot(x + 14, y, 50, musc, Q.a, 1.5) + dot(x + 14, y, 29, lv, Q.a, 1.3);
        s += shape("M" + (x + 2) + " " + (y + 25) + "q6 -10 13 -2M" + (x + 24) + " " + (y + 26) + "q2 -11 12 -9", musc, Q.a, 1.1);
        s += tx(x - 52, y + 4, "RV", Q.v, "middle", 13, 1) + tx(x + 14, y + 5, "LV", Q.a, "middle", 13, 1);
      } else {
        s += shape("M" + (x + 16) + " " + (y - 46) + "C" + (x - 18) + " " + (y - 80) + " " + (x - 88) + " " + (y - 56) + " " + (x - 90) + " " + (y + 2) + "C" + (x - 90) + " " + (y + 60) + " " + (x - 24) + " " + (y + 80) + " " + (x + 16) + " " + (y + 46) + "Z", musc, Q.a, 1.5);
        s += shape("M" + (x + 10) + " " + (y - 47) + "C" + (x - 22) + " " + (y - 68) + " " + (x - 78) + " " + (y - 48) + " " + (x - 79) + " " + (y + 2) + "C" + (x - 79) + " " + (y + 50) + " " + (x - 22) + " " + (y + 68) + " " + (x + 10) + " " + (y + 47) + "Z", rv);
        s += shape("M" + (x + 4) + " " + (y - 47) + "C" + (x + 44) + " " + (y - 62) + " " + (x + 70) + " " + (y - 30) + " " + (x + 70) + " " + y + "C" + (x + 70) + " " + (y + 30) + " " + (x + 44) + " " + (y + 62) + " " + (x + 4) + " " + (y + 47) + "C" + (x + 1) + " " + (y + 20) + " " + (x + 1) + " " + (y - 20) + " " + (x + 4) + " " + (y - 47) + "Z", musc, Q.a, 1.5);
        s += shape("M" + (x + 22) + " " + (y - 28) + "C" + (x + 40) + " " + (y - 34) + " " + (x + 50) + " " + (y - 16) + " " + (x + 50) + " " + y + "C" + (x + 50) + " " + (y + 16) + " " + (x + 40) + " " + (y + 34) + " " + (x + 22) + " " + (y + 28) + "Z", lv, Q.a, 1.3);
        s += [-22, 0, 22].map(function (d) { return pth("M" + (x - 30) + " " + (y + d) + "H" + (x - 10), Q.h, 2.4) + arr(x - 7, y + d, 0, Q.h); }).join("");
        s += tx(x - 52, y + 5, "RV", Q.v, "middle", 13, 1) + tx(x + 37, y + 5, "LV", Q.a, "middle", 13, 1) + badge(x - 62, y - 38, 1) + badge(x + 12, y + 60, 2) + badge(x + 58, y - 42, 3);
      }
      return s;
    }
    o = tx(82, 16, "Normal", Q.g, "middle", 12, 1) + tx(252, 16, "Crisis", Q.h, "middle", 12, 1) + heart(false) + heart(true);
    return svg(190, o, "Short-axis echo schematic. Normal: round left ventricle and crescent-shaped right ventricle. Crisis: dilated right ventricle, flat septum and a small D-shaped left ventricle");
  };

  P.batx = function () {
    var o = tx(86, 14, "Button battery", Q.h, "middle", 12.5, 1) + tx(254, 14, "Coin", Q.k, "middle", 12.5, 1) + tx(6, 34, "Frontal", Q.m, "start", 11) + tx(6, 178, "Lateral", Q.m, "start", 11);
    o += film("xr-batap", 6, 40, 160, 120) + film("xr-coinap", 174, 40, 160, 120) + film("xr-batlat", 6, 184, 160, 120) + film("xr-coinlat", 174, 184, 160, 120);
    o += lead("M128 72L108 86") + badge(135, 67, 1) + lead("M108 272L88 260") + badge(115, 276, 2) + badge(312, 62, 3) + badge(312, 206, 3);
    return svg(308, o, "Patient radiographs. Button battery: double ring on the frontal view and a step at the edge on the lateral view. Coin: uniform disc on the frontal view and a straight edge on the lateral view");
  };

  P.batt = function () {
    var X = { 0: 14, 2: 84, 12: 168, w1: 232, w4: 326 }, o = "", Y = [54, 102, 172, 220], halo = function (t) { return '<g style="paint-order:stroke;stroke:var(--cw-bg);stroke-width:4px;stroke-linejoin:round">' + t + "</g>"; };
    function row(i, n, t, c) { return badge(22, Y[i] - 12, n) + halo(tx(36, Y[i] - 8, t, c || Q.k, "start", 11.5, 1)); }
    [["0", X[0], "start"], ["2 h", X[2]], ["12 h", X[12]], ["days", X.w1], ["4 weeks", X.w4, "end"]].forEach(function (a) { o += pth("M" + a[1] + " 26V240", Q.l, 1.2) + tx(a[1], 18, a[0], Q.m, a[2] || "middle", 11, 1); });
    o += row(0, 1, "Tissue injury", Q.h) + shape("M14 " + (Y[0] + 14) + "C40 " + (Y[0] + 12) + " 60 " + (Y[0] - 1) + " 84 " + Y[0] + "H168C220 " + Y[0] + " 270 " + (Y[0] + 10) + " 326 " + (Y[0] + 14) + "Z", Q.h, "none", 0, 'opacity=".55"');
    o += row(1, 2, "Removal within 2 h", Q.k) + box(14, Y[1], 70, 15, 7.5, Q.g) + tx(49, Y[1] + 11.4, "remove", Q.b, "middle", 11, 1) + box(14, Y[1] + 20, 154, 15, 7.5, "color-mix(in srgb, var(--cw-ok) 24%, var(--cw-bg))", Q.g) + tx(91, Y[1] + 31.4, "honey while waiting", Q.k, "middle", 11);
    o += row(2, 3, "Found late: CT angiogram first", Q.k) + box(168, Y[2], 158, 14, 7, "color-mix(in srgb, var(--cw-dia) 28%, var(--cw-bg))", Q.d) + tx(247, Y[2] + 10.8, "before removal", Q.k, "middle", 10.5);
    o += row(3, 4, "Fistula bleeding", Q.a) + shape("M200 " + (Y[3] + 14) + "C224 " + (Y[3] + 12) + " 238 " + Y[3] + " 256 " + Y[3] + "H326V" + (Y[3] + 14) + "Z", Q.a, "none", 0, 'opacity=".62"') + arr(330, Y[3] + 7, 0, Q.a);
    return svg(242, o, "Button battery timeline from ingestion. Injury from the first two hours, removal within 2 hours, honey up to 12 hours, CT angiogram first after 12 hours, fistula bleeding for weeks");
  };

  P.mhg = function () {
    var o = "", X = function (v) { return 14 + v * 2.2; }, B = "#6d3f2b", rows = [["Normal", 97, null, 0, 98, 0], ["Carbon monoxide", 68, ["COHb 30", Q.h], 30, 98, 1], ["Methemoglobinemia", 62, ["MetHb 35", B], 35, 85, 2]];
    o += badge(22, 11, 3) + tx(36, 15, "Co-oximetry, % of hemoglobin", Q.m, "start", 10.5) + tx(293, 14, "Monitor", Q.m, "middle", 10.5);
    rows.forEach(function (r, i) {
      var y = 30 + i * 72; o += (r[5] ? badge(22, y + 8, r[5]) : "") + tx(r[5] ? 36 : 14, y + 12, r[0], Q.k, "start", 12, 1);
      o += box(14, y + 24, 220, 22, 5, Q.s) + shape("M19 " + (y + 24) + "H" + f1(X(r[1])) + "V" + (y + 46) + "H19Q14 " + (y + 46) + " 14 " + (y + 41) + "V" + (y + 29) + "Q14 " + (y + 24) + " 19 " + (y + 24) + "Z", Q.a) + tx(22, y + 39, "O₂Hb " + r[1], "#fff", "start", 11.5, 1);
      if (r[2]) o += box(f1(X(r[1])), y + 24, f1(r[3] * 2.2), 22, 0, r[2][1]) + tx(X(r[1] + r[3] / 2), y + 39, r[2][0], "#fff", "middle", 11, 1);
      o += box(254, y + 4, 78, 46, 8, "#0d141d") + tx(262, y + 18, "SpO₂", "#8fd8cb", "start", 10) + tx(324, y + 41, r[4], "#3fe0c5", "end", 25, 1);
      if (r[5]) o += pth("M" + f1(X(r[1])) + " " + (y + 50) + "v5H" + f1(X(r[4])) + "v-5", Q.k, 1.4) + tx((X(r[1]) + X(r[4])) / 2, y + 67, "gap " + (r[4] - r[1]), Q.k, "middle", 11, 1);
    });
    return svg(248, o, "Measured hemoglobin fractions against the monitor. Normal: oxyhemoglobin 97, SpO2 98. Carbon monoxide: oxyhemoglobin 68, carboxyhemoglobin 30, SpO2 98. Methemoglobinemia: oxyhemoglobin 62, methemoglobin 35, SpO2 85");
  };

  P.mhl = function () {
    var X = function (v) { return 24 + v * 3.5; }, o = "", D = [[2, "#c4121f"], [15, "#8c1f22"], [30, "#6f2a22"], [50, "#5a2f20"], [70, "#47291b"]];
    D.forEach(function (d) { var x = X(d[0]); o += shape("M" + f1(x) + " 12C" + f1(x + 7) + " 25 " + f1(x + 14) + " 33 " + f1(x + 14) + " 43A14 14 0 0 1 " + f1(x - 14) + " 43C" + f1(x - 14) + " 33 " + f1(x - 7) + " 25 " + f1(x) + " 12Z", d[1]) + shape("M" + f1(x - 7) + " 42a8 8 0 0 0 4 7", "none", "#fff", 1.8, 'opacity=".55" stroke-linecap="round"') + pth("M" + f1(x) + " 62V74", Q.m, 1.2); });
    o += box(X(0), 76, 85 * 3.5, 16, 4, Q.s) + shape("M" + X(15) + " 76H" + X(30) + "V92H" + X(15) + "Z", Q.ht) + shape("M" + X(30) + " 76H" + X(70) + "V92H" + X(30) + "Z", Q.h, "none", 0, 'opacity=".62"') + shape("M" + X(70) + " 76H" + X(85) + "V92H" + X(70) + "Z", Q.a);
    [0, 15, 30, 50, 70].forEach(function (v) { o += tx(X(v), 107, v + (v ? "%" : ""), Q.k, "middle", 11.5, 1); });
    o += tx(X(15), 124, "cyanosis", Q.m, "middle", 11) + tx(X(42), 124, "symptoms", Q.t, "middle", 11, 1) + tx(X(74), 124, "often lethal", Q.a, "middle", 11, 1);
    o += pth("M" + X(30) + " 134V150H" + X(85), Q.g, 2) + arr(X(85), 150, 0, Q.g) + tx(X(33), 145, "treat: symptoms, or above 30%", Q.g, "start", 11, 1);
    return svg(162, o, "Methemoglobin level. From about 15 percent cyanosis, above 30 percent symptoms and treatment, above 70 percent often lethal. Blood turns from red to chocolate brown");
  };

  P.nav = function () {
    var o = "", T = [["SIADH", 58, 44, 12, "low", 5, 8, Q.d, ["Na⁺ low", "Volume normal or up"], "Restrict fluid"], ["Salt wasting", 170, 94, 5, "low", 9, 10, Q.h, ["Na⁺ low", "Volume low"], "Salt and volume"], ["Diabetes insipidus", 282, 88, 30, "high", 14, 2, Q.a, ["Na⁺ high", "Volume low"], "Free water, vasopressin"]];
    T.forEach(function (t, n) {
      var x = t[1], top = t[2], i, r = 0, s = 7 + n * 13, rnd = function () { s = (s * 73 + 41) % 997; return s / 997; }, L = [];
      o += tx(x, 14, t[0], Q.k, "middle", 12, 1);
      o += shape("M" + (x - 37) + " " + top + "H" + (x + 37) + "V126Q" + (x + 37) + " 134 " + (x + 29) + " 134H" + (x - 29) + "Q" + (x - 37) + " 134 " + (x - 37) + " 126Z", "color-mix(in srgb, var(--cw-vein) 24%, var(--cw-bg))") + pth("M" + (x - 37) + " " + top + "H" + (x + 37), Q.v, 2);
      while (L.length < t[3] && r++ < 4000) { var px = x - 30 + rnd() * 60, py = top + 8 + rnd() * (126 - top - 8); if (L.every(function (q) { return Math.hypot(q[0] - px, q[1] - py) > 8.4; })) L.push([px, py]); }
      o += L.map(function (q) { return dot(q[0], q[1], 2.7, Q.k, "none", 0); }).join("");
      o += pth("M" + (x - 40) + " 26V124Q" + (x - 40) + " 137 " + (x - 28) + " 137H" + (x - 8) + "M" + (x + 8) + " 137H" + (x + 28) + "Q" + (x + 40) + " 137 " + (x + 40) + " 124V26", Q.k, 2.4) + pth("M" + (x - 46) + " 54H" + (x + 46), Q.m, 1.2, 'stroke-dasharray="3 3"');
      o += shape("M" + (x - t[5] / 2) + " 134H" + (x + t[5] / 2) + "V178H" + (x - t[5] / 2) + "Z", "color-mix(in srgb, #d9b526 72%, var(--cw-bg))");
      for (i = 0; i < t[6]; i++) o += dot(x + (i % 2 ? 1 : -1) * (t[5] > 6 ? t[5] / 4.5 : 0.1), 141 + i * (36 / t[6]), 2, Q.k, "none", 0);
      o += pth("M" + (x - 8) + " 137V144M" + (x + 8) + " 137V144", Q.k, 2.4);
      o += tx(x, 196, t[8][0], n === 2 ? Q.a : Q.t, "middle", 11.5, 1) + tx(x, 211, t[8][1], Q.k, "middle", 10.5) ;
      var w = t[9].length > 16 ? 2 : 1, l = w === 2 ? t[9].replace(", ", ",|").split("|") : [t[9]]; o += box(x - 50, 220, 100, w === 2 ? 34 : 34, 8, "color-mix(in srgb, var(--cw-ok) 16%, var(--cw-bg))") + l.map(function (z, k) { return tx(x, (w === 2 ? 234 : 241) + k * 14, z, Q.g, "middle", 11, 1); }).join("");
    });
    return svg(262, o, "Three vessels. SIADH: volume normal or increased, low sodium, little urine with much sodium: restrict fluid. Cerebral salt wasting: low volume, low sodium, much urine with much sodium: replace salt and volume. Diabetes insipidus: low volume, high sodium, large volume of dilute urine: free water and vasopressin");
  };

  function naChart(lo, hi, step, hrs, plan, fast, band, marks, words, label) {
    var X = function (t) { return 40 + t * (288 / hrs); }, Y = function (v) { return 176 - (v - lo) * (150 / (hi - lo)); }, o = "", v, L = function (p) { return p.map(function (q, i) { return (i ? "L" : "M") + f1(X(q[0])) + " " + f1(Y(q[1])); }).join(""); };
    o += shape(L(band) + "Z", Q.g, "none", 0, 'opacity=".17"');
    for (v = lo; v <= hi; v += step) o += pth("M40 " + f1(Y(v)) + "H328", Q.l, 1) + tx(34, Y(v) + 4, v, Q.m, "end", 10.5);
    for (v = 0; v <= hrs; v += 24) o += pth("M" + X(v) + " 22V180", Q.l, 1) + tx(X(v), 194, v, Q.m, "middle", 10.5);
    o += tx(40, 14, "Serum Na⁺, mmol/L", Q.m, "start", 10.5) + tx(328, 208, "hours", Q.m, "end", 10.5);
    o += pth(L(fast), Q.h, 2.4, 'stroke-dasharray="6 4"') + pth(L(plan), Q.g, 3, 'stroke-linecap="round"') + plan.slice(0, 1).map(function (q) { return dot(X(q[0]), Y(q[1]), 4, Q.g, Q.b, 1.5); }).join("");
    words.forEach(function (w) { o += tx(X(w[0]), Y(w[1]), w[2], w[3], w[4] || "start", 11, 1); }); marks.forEach(function (m) { o += badge(+f1(X(m[0])), +f1(Y(m[1])), m[2]); });
    return svg(212, o, label);
  }
  P.nau = function () { return naChart(115, 140, 5, 48, [[0, 118], [0.5, 123], [6, 123.6], [24, 126.5], [48, 135]], [[0.5, 123], [8, 128], [24, 138]], [[0, 118], [0, 123], [24, 128], [48, 138], [48, 118]], [[4.2, 120.3, 1], [32, 126.3, 2], [15, 135.4, 3]], [[36, 122.6, "safe range", Q.g, "middle"], [26, 138.4, "too fast", Q.t]], "Raising a low sodium from 118. An early rise of 5 with 3 percent saline, then no more than 8 to 10 in 24 hours. A dashed line shows a rise that is too fast"); };
  P.nad = function () { return naChart(140, 170, 5, 72, [[0, 168], [24, 157.5], [48, 147.5], [54, 145], [72, 145]], [[0, 168], [12, 153], [22, 144]], [[0, 168], [24, 156], [46, 145], [72, 145], [72, 168]], [[34, 157.6, 1], [9.5, 149.6, 2]], [[58, 162, "safe range", Q.g, "middle"], [24, 141.6, "too fast", Q.t]], "Lowering a high sodium from 168. A fall of 10 to 12 in 24 hours over 48 hours or longer. A dashed line shows a fall that is too fast"); };

  P.fbx = function () {
    var o = film("xr-fbasp", 6, 4, 328, 287.7);
    o += badge(94, 132, 1) + lead("M66 278L92 264") + badge(58, 282, 2) + lead("M182 176H232") + arr(236, 176, 0, "#ffb84d") + badge(250, 176, 3);
    return svg(296, o, "Patient chest radiograph after foreign body aspiration. The right lung is dark and overinflated, the right side of the diaphragm is low and the mediastinum is shifted to the left");
  };

  P.fbs = function () {
    var o = "", c = 104, i, wall = "color-mix(in srgb, var(--cw-mid) 13%, var(--cw-bg))", tube = function (d, w) { return pth(d, Q.k, w + 3, 'stroke-linecap="round"') + pth(d, wall, w, 'stroke-linecap="round"'); };
    var B = [["M" + c + " 126Q90 142 66 154", 17], ["M" + c + " 126Q122 140 152 150", 15], ["M72 151Q50 146 38 128", 10], ["M66 154Q46 164 28 164", 9], ["M68 153Q56 178 44 202", 11], ["M146 148Q170 140 180 122", 10], ["M150 150Q164 172 174 200", 11], ["M38 128Q32 116 22 110", 6], ["M39 130Q42 114 50 104", 6], ["M48 194Q36 204 24 208", 6], ["M46 198Q52 212 58 220", 6], ["M179 124Q176 108 168 100", 6], ["M179 123Q190 112 198 108", 6], ["M172 194Q184 202 194 206", 6], ["M173 197Q166 212 158 220", 6]];
    o += B.map(function (b) { return pth(b[0], Q.k, b[1] + 3, 'stroke-linecap="round"'); }).join("") + pth("M" + c + " 58V128", Q.k, 27) + B.map(function (b) { return pth(b[0], wall, b[1], 'stroke-linecap="round"'); }).join("") + pth("M" + c + " 56V128", wall, 24);
    for (i = 0; i < 6; i++) o += pth("M" + (c - 12) + " " + (66 + i * 10.5) + "Q" + c + " " + (71 + i * 10.5) + " " + (c + 12) + " " + (66 + i * 10.5), Q.m, 3.2, 'opacity=".55"');
    [["M95 134L87 126", 0], ["M84 142L77 133", 0], ["M116 137L123 129", 0], ["M130 144L136 135", 0]].forEach(function (r) { o += pth(r[0], Q.m, 2.6, 'opacity=".5"'); });
    o += shape("M" + (c - 22) + " 16L" + (c - 25) + " 34Q" + (c - 24) + " 46 " + (c - 14) + " 52H" + (c + 14) + "Q" + (c + 24) + " 46 " + (c + 25) + " 34L" + (c + 22) + " 16Q" + (c + 8) + " 26 " + c + " 26Q" + (c - 8) + " 26 " + (c - 22) + " 16Z", "color-mix(in srgb, var(--cw-dia) 22%, var(--cw-bg))", Q.k, 1.6) + box(c - 16, 52, 32, 8, 4, "color-mix(in srgb, var(--cw-dia) 30%, var(--cw-bg))", Q.k, 1.5) + pth("M" + c + " 27V44", Q.k, 1.2, 'opacity=".6"');
    function nut(x, y, a, s) { return '<g transform="translate(' + x + " " + y + ") rotate(" + a + ") scale(" + (s || 1) + ')">' + shape("M-9 0C-9 -6 -3 -6.500 0 -4C3 -6.500 9 -6 9 0C9 6 3 6.500 0 4C-3 6.500 -9 6 -9 0Z", "#d9962f", "#7a4a00", 1.4) + pth("M-5 -2q2 2 4 0M2 2q2 -2 4 0", "#7a4a00", 1) + "</g>"; }
    o += nut(c, 84, 78, 1) + nut(83, 144, -28, 0.9) + nut(172, 192, 68, 0.66);
    [[1, c, 84, 34, "Larynx or trachea", "stridor"], [3, 172, 192, 178, "Lobar bronchus", "pneumonia later"]].forEach(function (l) { var y = l[3]; o += pth("M" + (l[1] + (l[0] === 3 ? 8 : 11)) + " " + l[2] + "L206 " + y, Q.h, 1.5) + badge(214, y, l[0]) + tx(227, y - 1, l[4], Q.k, "start", 11.5, 1) + tx(227, y + 13, l[5], Q.m, "start", 11); });
    o += pth("M86 151L97 166", Q.h, 1.5) + badge(104, 174, 2) + tx(104, 196, "Main bronchus", Q.k, "middle", 11.5, 1) + tx(108, 210, "unilateral wheeze", Q.m, "middle", 10.5);
    return svg(230, o, "Airway seen from the front with three foreign body sites: larynx or trachea with stridor, main bronchus with unilateral wheeze, lobar bronchus with later pneumonia");
  };

  P.lpl = function () {
    var o = "", N = ["L1", "L2", "L3", "L4", "L5"], dx = [8, 3, 0, 1, 7], y0 = 16, st = 41, bone = "color-mix(in srgb, #e9d8b4 74%, var(--cw-bg))", edge = "#8a7448", disc = "color-mix(in srgb, var(--cw-dia) 26%, var(--cw-bg))", i, y, x, canal, back;
    var pt = function (off) { return N.map(function (n, k) { return [92 + dx[k] + off, y0 + 14 + k * st]; }).concat([[92 + 24 + off, y0 + 14 + 5 * st]]); }, flow = function (p, start) { var d = start + p[0][0] + " " + p[0][1], k, mx, my; for (k = 1; k < p.length - 1; k++) { mx = (p[k][0] + p[k + 1][0]) / 2; my = (p[k][1] + p[k + 1][1]) / 2; d += "Q" + p[k][0] + " " + p[k][1] + " " + mx + " " + my; } k = p.length - 1; return d + "L" + p[k][0] + " " + p[k][1]; }, ext = function (p) { return [[p[0][0] + 3, -8]].concat(p); };
    // skin and soft tissue at the back
    o += shape("M232 0Q246 60 240 118Q236 170 262 262H168V246L150 200V0Z", "color-mix(in srgb, #e3a88f 34%, var(--cw-bg))") + pth("M232 0Q246 60 240 118Q236 170 262 262", "#b5765c", 2.4);
    canal = pt(40); back = pt(60); o += shape(flow(ext(canal), "M") + flow(ext(back).reverse(), "L") + "Z", "color-mix(in srgb, var(--cw-vein) 30%, var(--cw-bg))", Q.v, 1.4);
    // cauda equina, then the cord
    [44, 48, 52, 56].forEach(function (k, j) { var q = pt(k).slice(1); o += pth(flow([[q[0][0] + 1, q[0][1] - 14]].concat(q), "M"), "#c69a2b", 1.2, 'opacity=".85"'); });
    o += shape("M" + (92 + 8 + 44) + " -2H" + (92 + 8 + 57) + "L" + (92 + 5 + 56) + " 34Q" + (92 + 4 + 52) + " 56 " + (92 + 4 + 50) + " 60Q" + (92 + 5 + 46) + " 52 " + (92 + 6 + 44) + " 34Z", "#e6b93c", "#8a6500", 1.4);
    o += pth("M" + (92 + 3 + 45) + " 62Q" + (92 + 2 + 46) + " 104 " + (92 + 50) + " 124Q" + (92 + 1 + 55) + " 104 " + (92 + 4 + 55) + " 62", Q.h, 2, 'stroke-dasharray="3 3"');
    for (i = 0; i < 6; i++) { y = y0 + i * st; x = 92 + (i < 5 ? dx[i] : 20);
      if (i < 5) { o += shape("M" + x + " " + y + "Q" + (x + 18) + " " + (y + 4) + " " + (x + 37) + " " + y + "Q" + (x + 34) + " " + (y + 15) + " " + (x + 37) + " " + (y + 30) + "Q" + (x + 18) + " " + (y + 26) + " " + x + " " + (y + 30) + "Q" + (x + 4) + " " + (y + 15) + " " + x + " " + y + "Z", bone, edge, 1.5) + tx(x + 18.5, y + 19, N[i], "#4a3b18", "middle", 11.5, 1);
        var nx = i < 4 ? dx[i + 1] - dx[i] : 11; o += shape("M" + (x + 1) + " " + (y + 31.5) + "Q" + (x + 18) + " " + (y + 28) + " " + (x + 36) + " " + (y + 31.5) + "L" + (x + 36 + nx) + " " + (y + 39.5) + "Q" + (x + 18 + nx) + " " + (y + 43) + " " + (x + 1 + nx) + " " + (y + 39.5) + "Z", disc, Q.d, 1); }
      else o += shape("M" + x + " " + y + "Q" + (x + 20) + " " + (y + 4) + " " + (x + 38) + " " + (y - 2) + "L" + (x + 58) + " " + (y + 24) + "H" + (x + 14) + "Z", bone, edge, 1.5) + tx(x + 25, y + 17, "S1", "#4a3b18", "middle", 11, 1);
      // spinous process
      if (i < 5) o += shape("M" + (x + 62) + " " + (y + 9) + "C" + (x + 82) + " " + (y + 10) + " " + (x + 102) + " " + (y + 13) + " " + (x + 114) + " " + (y + 18) + "Q" + (x + 121) + " " + (y + 26) + " " + (x + 113) + " " + (y + 32) + "C" + (x + 96) + " " + (y + 33) + " " + (x + 78) + " " + (y + 29) + " " + (x + 62) + " " + (y + 25) + "Z", bone, edge, 1.5);
    }
    // needles: solid L3–L4, ghost L4–L5
    function needle(x1, y1, x2, y2, op) { var a = Math.atan2(y2 - y1, x2 - x1), hx = x1 - Math.cos(a) * 15, hy = y1 - Math.sin(a) * 15; return "<g" + (op ? ' opacity="' + op + '"' : "") + ">" + pth("M" + x1 + " " + y1 + "L" + x2 + " " + y2, Q.k, 3.6, 'stroke-linecap="round"') + pth("M" + x1 + " " + y1 + "L" + x2 + " " + y2, "#dfe6ec", 1.5) + pth("M" + f1(hx) + " " + f1(hy) + "L" + x1 + " " + y1, Q.k, 10, 'stroke-linecap="butt"') + "</g>"; }
    o += needle(262, 160, 141, 134, 0) + needle(266, 201, 147, 176, 0.4);
    o += pth("M14 " + (y0 + 3 * st + 30) + "H318", Q.g, 1.6, 'stroke-dasharray="6 4"');
    o += badge(66, 57, 1) + pth("M75 57H146", Q.k, 1.1) + badge(66, 124, 2) + pth("M75 124H141", Q.k, 1.1, 'stroke-dasharray="3 3"') + badge(292, 154, 3) + badge(26, y0 + 3 * st + 30, 4);
    o += tx(20, 40, "front", Q.m, "start", 10.5) + tx(286, 40, "skin", Q.m, "start", 10.5) + pth("M282 37H246", Q.m, 1) + tx(287, 181, "iliac crest", Q.g, "start", 10.5, 1);
    return svg(256, o, "Midline section of the lumbar spine. The cord ends at L1 to L2 in a child and as low as L3 in a newborn. The needle enters at L3 to L4, or L4 to L5, near the iliac crest line, aimed slightly toward the head");
  };

  P.lpt = function () {
    var o = "", Y = function (v) { return 176 - v * 3.7; }, v, T = [["1", ["Culture,", "Gram stain"]], ["2", ["Glucose,", "protein"]], ["3", ["Cell", "count"]], ["4", ["PCR"]]], fl = "color-mix(in srgb, var(--cw-dia) 24%, var(--cw-bg))";
    o += box(40, 20, 13, 160, 4, Q.b, Q.k, 1.6) + box(41.5, Y(17), 10, 178 - Y(17), 2, "color-mix(in srgb, var(--cw-dia) 55%, var(--cw-bg))");
    for (v = 0; v <= 40; v += 10) o += pth("M34 " + Y(v) + "H40", Q.m, 1.2) + tx(30, Y(v) + 4, v, Q.m, "end", 10.5);
    o += pth("M36 " + Y(28) + "H74", Q.h, 2.2) + tx(58, Y(28) - 6, "28, upper limit", Q.t, "start", 11, 1) + tx(58, 26, "cmH₂O", Q.m, "start", 10.5) + badge(66, Y(17), 1) + pth("M53 178V184Q53 190 60 190H76", Q.k, 1.8);
    T.forEach(function (t, i) { var x = 118 + i * 58, k; o += shape("M" + (x - 13) + " 100V170Q" + (x - 13) + " 184 " + x + " 184Q" + (x + 13) + " 184 " + (x + 13) + " 170V100Z", Q.b, Q.k, 1.7) + shape("M" + (x - 11.5) + " 152H" + (x + 11.5) + "V170Q" + (x + 11.5) + " 182 " + x + " 182.500Q" + (x - 11.5) + " 182 " + (x - 11.5) + " 170Z", fl) + pth("M" + (x - 11.5) + " 152H" + (x + 11.5), Q.d, 1.6) + box(x - 15.5, 94, 31, 8, 3, Q.s, Q.k, 1.5) + tx(x, 134, t[0], Q.k, "middle", 17, 1); t[1].forEach(function (l, n) { o += tx(x, 202 + n * 14, l, Q.k, "middle", 11, n ? 0 : 0); });
      o += shape("M" + x + " 74q5.500 8 0 12q-5.500 -4 0 -12Z", Q.d); });
    o += badge(258, 58, 2) + tx(272, 62, "8–10 drops", Q.k, "start", 11, 1);
    return svg(222, o, "Manometer with the upper limit of 28 centimeters of water, then four tubes: culture and Gram stain, glucose and protein, cell count, PCR. Eight to ten drops in each");
  };

  function draw(k) { return '<div class="cwa">' + P[k]() + "</div>"; }
  var SETS = [
    { id: "kw-ph", title: "Pulmonary hypertensive crisis", k: ["phm", "phe"], ids: ["ph-crisis"], note: "" },
    { id: "kw-bat", title: "Button battery", k: ["batx", "batt"], ids: ["caustic-battery"], note: "", credit: 'Battery radiographs: Banhidy NF, et al. Cureus 2022;14(6):e25721. <a href="https://doi.org/10.7759/cureus.25721">doi.org/10.7759/cureus.25721</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. Coin radiographs: James Heilman, MD, Wikimedia Commons, <a href="https://commons.wikimedia.org/wiki/File:CoinAP.jpg">frontal</a> and <a href="https://commons.wikimedia.org/wiki/File:CoinL.jpg">lateral</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Cropped, contrast adjusted, numbers added. The adapted coin radiographs keep the same license.' },
    { id: "kw-mhb", title: "Carbon monoxide and methemoglobin", k: ["mhg", "mhl"], ids: ["co-methemoglobinemia"], note: "" },
    { id: "kw-na", title: "Sodium: volume and rate of correction", k: ["nav", "nau", "nad"], ids: ["hyponatremia-siadh"], note: "" },
    { id: "kw-fb", title: "Foreign body aspiration", k: ["fbx", "fbs"], ids: ["foreign-body"], note: "", credit: 'Radiograph: Hellerhoff, <a href="https://commons.wikimedia.org/wiki/File:Fremdkoerperaspiration_mit_Ventilmechanismus_und_Ueberblaehung_der_rechten_Lunge_2M_-_CR_ap_-_001.jpg">Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Cropped, numbers added. The adapted radiograph keeps the same license.' },
    { id: "kw-lp", title: "Lumbar puncture", k: ["lpl", "lpt"], ids: ["lumbar-puncture"], note: "" }];
  return { C: C, SETS: SETS, draw: draw, figures: SETS.map(function (s) { var c; return { id: s.id, title: s.title, ids: s.ids, get svg() { return c || (c = ECGWAVE.wrap(C, draw, s.k)); }, note: s.note, credit: s.credit }; }) };
})();
