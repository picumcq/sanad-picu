"use strict";
/* Equipment for one child. Size bands: Harriet Lane 2026, front table, unless a row says otherwise. */
var EQUIP = (function () {
  // weight below, age below (years), name, bag-mask, oral airway, nasal airway Fr, blade, video blade, cannula, central line Fr, NG Fr, chest tube Fr, urinary Fr
  var B = [
    [2.5, 0, "Preterm", "Infant", "Infant, 50 mm", "12", "Miller 0", "1", "22–24", "3", "5", "10–12", "6"],
    [5, 0.25, "Newborn", "Infant", "Small, 60 mm", "12", "Miller 0", "1–2", "22–24", "3–4", "5–8", "10–12", "6–8"],
    [9, 0.75, "About 6 months", "Small child", "Small, 60 mm", "14–16", "Miller 1", "2", "20–24", "4", "8", "12–18", "8"],
    [12, 2, "About 1 year", "Small child", "Small, 60 mm", "14–16", "Miller 1 or Mac 2", "2", "20–24", "4–5", "10", "16–20", "8"],
    [18, 4, "2–3 years", "Child", "Small, 70 mm", "14–18", "Miller 1 or Mac 2", "3", "18–22", "4–5", "10–12", "16–24", "8"],
    [25, 7, "4–6 years", "Child", "Small, 70–80 mm", "14–18", "Miller 2 or Mac 2", "3", "18–22", "5", "12–14", "20–28", "8"],
    [37, 11, "7–10 years", "Child or small adult", "Medium, 80–90 mm", "16–20", "Miller 2 or Mac 2", "3", "18–22", "5", "12–14", "20–32", "8"],
    [50.01, 16, "11–15 years", "Adult", "Medium, 90 mm", "18–22", "Miller 2 or Mac 3", "3–4", "18–20", "7", "14–18", "28–38", "10"],
    [Infinity, Infinity, "16 years and over", "Adult", "Medium, 90 mm", "22–36", "Miller 2 or Mac 3", "3–4", "18–20", "7", "14–18", "28–42", "12"]];
  function idx(w, a) { var i = w > 0 ? B.findIndex(function (b) { return w < b[0]; }) : -1, j = a != null ? B.findIndex(function (b) { return a < b[1]; }) : -1; return { i: i > -1 ? i : j, far: i > -1 && j > -1 && Math.abs(i - j) > 1 ? B[j][2] : "" }; }
  function n1(x) { return String(+x.toFixed(1)); }
  function neck(h) { return h > 100 ? h / 10 - 2 : h / 10 - 1; }
  function femoral(w) { return 0.45 * w + 8.13; }
  function suction(id) { var s = [5, 6, 8, 10, 12, 14].filter(function (x) { return x <= 2 * id; }); return s[s.length - 1] || 5; }
  function dial(w) { return w < 6 ? "7 Fr" : w < 12 ? "8 Fr" : w < 20 ? "9 Fr" : w < 30 ? "10 Fr" : "10–11.5 Fr"; }
  function list(w, a, h) {
    var k = idx(w, a), b = B[k.i], G = [], cur; if (!b) return null;
    function group(id, name) { G.push(cur = { id: id, name: name, rows: [] }); }
    function add(n, dose, how, mix, note, warn) { cur.rows.push({ n: n, dose: dose, how: how || "", mix: mix || "", note: note || "", warn: warn || "" }); }
    var t = typeof tube === "function" ? tube(a, w) : null, id = t ? parseFloat(t.cuffed === "–" ? t.un : t.cuffed) : null;
    group("air", "Airway");
    if (t) { add("Tracheal tube", t.cuffed === "–" ? t.un + " uncuffed" : t.cuffed + " cuffed", t.cuffed === "–" ? "" : "or " + t.un + " uncuffed", "Have one half-size above and below available.", "From 1 year: cuffed = age ÷ 4 + 3.5. Keep cuff pressure under 20–25 cmH₂O.");
      add("Depth at the lip", t.depth, "confirm on radiograph", "", "From 1 year: age ÷ 2 + 12. Cross-check: 3 × tube size."); add("Suction catheter", suction(id) + " Fr", "for this tube", "", "At most 2 × the tube size in mm, rounded down to an available size."); }
    add("Laryngoscope blade", b[6], "", "", "Straight under 2 years or for a difficult airway. Have the next size available."); add("Video laryngoscope", "Size " + b[7], "GlideScope", "", "Sizing differs between manufacturers.");
    if (w) add("Laryngeal mask airway", "Size " + (w < 5 ? "1" : w < 10 ? "1.5" : w < 20 ? "2" : w < 30 ? "2.5" : w < 50 ? "3" : "4"), "by weight", "", "Manufacturer's weight bands. Verify on the packaging.");
    add("Oropharyngeal airway", b[4], "", "", "Measure from the incisors to the angle of the mandible. Only if the gag reflex is absent."); add("Nasopharyngeal airway", b[5] + " Fr", "", "", "Measure from the nostril to the tragus.", "Contraindicated with suspected skull base fracture or coagulopathy."); add("Bag and mask", b[3], "", "", "The mask extends from the nasal bridge to the chin, without covering the eyes.");
    group("line", "Lines");
    add("Central line", b[9] + " Fr", "smallest that does the job", "Ultrasound first. Catheter diameter below about 45% of vein diameter: higher thrombosis risk above this.", "7 Fr sizes start at about 40 kg.");
    add("Neck central line length", h ? "≈ " + n1(Math.floor(neck(h) * 2 + 1e-9) / 2) + " cm" : "Add height", h ? h + (h > 100 ? " ÷ 10 − 2" : " ÷ 10 − 1") + ", right jugular or subclavian" : "to work out the length", h ? "Choose a catheter at least this long. Common packs: 5, 8, 13, 16 and 20 cm." : "", "**Approximate.** Up to 100 cm tall: height ÷ 10 − 1. Taller: height ÷ 10 − 2. ", "Right side only. A left-sided line requires greater length. Confirm on radiograph before use.");
    add("Femoral central line length", !w ? "Add weight" : w < 3 || w > 34 ? "Measure" : "≈ " + n1(Math.round(femoral(w) * 2) / 2) + " cm", !w ? "" : w < 3 || w > 34 ? "formula studied from 3 to 34 kg" : "0.45 × " + w + " + 8.13, right side, tip at L3", "", "**Approximate.** 0.45 × weight + 8.13. This depth places the tip below the renal veins; a shorter catheter is acceptable.");
    add("Peripheral cannula", b[8] + " G", "", "", "Two of the largest possible gauge in shock."); if (w) add("Arterial line", w < 10 ? "24 G" : w <= 40 ? "22 G" : "20 G", "", "", "Under 10 kg 24 G, 10–40 kg 22 G, over 40 kg 20 G. Femoral arterial catheters are longer.");
    if (w) add("Intraosseous needle", w < 3 ? "18 G manual" : w < 40 ? "15 mm or 25 mm" : "25 mm or 45 mm", w < 3 ? "drill needles start at 3 kg" : "EZ-IO", w < 3 ? "" : "Insert the needle through the skin to bone first. If the 5 mm mark is not visible, use the longer needle.", "15 mm: 3–39 kg. 25 mm: from 3 kg. 45 mm: from 40 kg, or excess soft tissue.", "Contraindicated in a fractured bone or IO access in the same bone within 48 h.");
    if (w) add("Dialysis catheter", dial(w), "double lumen", "", "Right internal jugular vein preferred.  See the CKRT pathway.");
    if (w && w < 5 && (a == null || a < 0.05)) { var u = 3 * w + 9; add("Umbilical artery, high", "≈ " + n1(u) + " cm", "tip T6–T9", "", "3 × birth weight + 9. Add the umbilical stump length."); add("Umbilical vein", "≈ " + n1(u / 2 + 1) + " cm", "tip T8–T9, above the diaphragm", "", "Half the arterial length + 1. In an emergency: 3–5 cm, until blood return."); }
    group("tube", "Tubes and drains");
    add("NG or OG tube", b[10] + " Fr", "", "Length: nose or mouth to ear, then to midway between xiphoid and umbilicus.", "Confirm by pH or radiograph before use.", "Orogastric route with suspected skull base fracture.");
    add("Urinary catheter", b[12] + " Fr", "", "", "Newborn 6 Fr, infant 6–8, child 8–10, adolescent up to 12.", "Contraindicated with blood at the meatus after trauma.");
    add("Chest tube", b[11] + " Fr", "large end for blood or pus", "Air or low-viscosity fluid: smaller size, or an 8–14 Fr pigtail catheter.", "4th–5th intercostal space, anterior to the mid-axillary line, above the superior border of the rib.");
    add("Needle decompression", "14–22 G", "by size and chest wall depth", "2nd intercostal space, mid-clavicular line, or 5th space, axillary line. Above the superior border of the rib.", "Temporary measure before chest tube insertion.");
    group("mon", "Monitoring and shock");
    add("Defibrillator pads", (w ? w >= 10 : a >= 1) ? "Adult pads" : "Infant pads", "", "", "Adult pads from about 10 kg or 1 year if they fit without contact. Otherwise anteroposterior placement."); add("BP cuff", "Measure the arm", "", "", "Bladder width at least 40% of the mid-arm circumference, length 80–100%. An undersized cuff overestimates BP.");
    return { band: b[2], far: k.far, groups: G };
  }
  addCalc({ id: "tube-line-sizes", group: "resuscitation", name: "Equipment Sizes", blurb: "Airway, central line size and length, chest tube, NG, urinary catheter and more", duo: true,
    fields: [field("w", "Weight (kg)", { prefill: "weight", opt: true }), field("a", "Age (years)", { prefill: "age", opt: true }), field("h", "Height (cm)", { prefill: "ht", opt: true, hint: "For central line length" }), pick("g", "Show", [["", "All"], ["air", "Airway"], ["line", "Lines"], ["tube", "Tubes and drains"], ["mon", "Pads and cuff"]], "")],
    compute: function (v) {
      if (v.w == null && v.a == null) return null;
      if (v.w != null && !(v.w >= 0.4 && v.w <= 200) || v.a != null && !(v.a >= 0 && v.a <= 21) || v.h != null && !(v.h >= 20 && v.h <= 220)) return { headline: ["Check", "Check the values"], lines: ["Weight 0.4–200 kg, age 0–21 years, height 20–220 cm."] };
      var r = list(v.w, v.a, v.h), L = []; if (v.w == null || v.a == null) L.push("Add " + (v.w == null ? "weight" : "age") + " for more accurate sizing."); if (r.far) L.push("**Weight and age do not match** (" + r.far + " by age). Sizes follow weight, the tracheal tube follows age. Check both.");
      return { tile: r.band, meds: r.groups.filter(function (g) { return !v.g || g.id === v.g; }), lines: L.concat("Initial sizes. Adjust to clinical assessment.") }; },
    formula: "Line lengths are approximate, rounded to half a centimeter: confirm on radiograph. Size band by weight, or by age if there is no weight.\n>> Line | Length, cm\n> Neck, height up to 100 cm | height ÷ 10 − 1\n> Neck, taller | height ÷ 10 − 2\n> Femoral | 0.45 × weight + 8.13\n> Umbilical artery | 3 × birth weight + 9\n> Umbilical vein | half of the artery + 1",
    source: "Harriet Lane Handbook, 2026: Pediatric Parameters and Equipment table; airway section; chapter 4, procedures.\nAndropoulos DB, Bent ST, Skjonsby B, Stayer SA. The optimal length of insertion of central venous catheters for pediatric patients. Anesth Analg. 2001;93(4):883-886. DOI: 10.1097/00000539-200110000-00016. PMID: 11574350.\nShinohara Y, Arai T, Yamasita M. The optimal insertion length of central venous catheter via the femoral route for open-heart surgery in infants and children. Paediatr Anaesth. 2005;15(2):122-124. DOI: 10.1111/j.1460-9592.2005.01380.x. PMID: 15675928.\nCitla Sridhar D, Abou-Ismail MY, Ahuja SP. Central venous catheter-related thrombosis in children and adults. Thromb Res. 2020;187:103-112. DOI: 10.1016/j.thromres.2020.01.017. PMID: 31981840.\nArrow EZ-IO pocket guide, Teleflex: needle by weight.\nFlynn JT, et al. Pediatrics. 2017;140(3):e20171904: BP cuff. DOI: 10.1542/peds.2017-1904.\nSuction catheter, pads, dialysis catheter, pigtail and landmarks for masks and airways: usual practice." });
  return { list: list, neck: neck, femoral: femoral };
})();
