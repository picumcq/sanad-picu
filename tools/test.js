/* node tools/test.js — checks dose arithmetic, data integrity and calculators. */
const assert = require("assert"), o = require("./load.js"), D = o.Dose;
let n = 0; const ok = (a, b, m) => { assert.deepStrictEqual(JSON.parse(JSON.stringify(a)), b, m); n++; };
const s = (l, w) => D.scan(l, w).map(h => h.text + (h.capped ? " cap" : "") + (h.uncapped ? " ?" : ""));
ok(s("Epinephrine 0.01 mg/kg IV/IO (0.1 mL/kg of 0.1 mg/mL solution; max 1 mg)", 120), ["1 mg cap", "10 mL cap"]);
ok(s("Epinephrine 0.01 mg/kg IV/IO (0.1 mL/kg of 0.1 mg/mL solution; max 1 mg)", 20), ["0.2 mg", "2 mL"]);
ok(s("calcium gluconate 10% 60 mg/kg IV (0.6 mL/kg, max 3 g) over", 70), ["3,000 mg cap", "30 mL cap"]);
ok(s("D10% 5 mL/kg IV (0.5 g/kg, max 250 mL)", 70), ["250 mL cap", "25 g cap"]);
ok(s("lorazepam 0.1 mg/kg IV (max 4 mg), or midazolam 0.2 mg/kg IV (max 10 mg)", 45), ["4 mg cap", "9 mg"]);
ok(s("atropine 20 mcg/kg IV (min 100 mcg, max 500 mcg)", 4), ["100 mcg"]);
ok(s("epinephrine 0.05–0.3 mcg/kg/min", 10), []);
ok(s("urine > 2 mL/kg and 10 mcg/kg is the cardiac ARREST dose", 10), []);
ok(s("rocuronium 1.2 mg/kg IV", 50), ["60 mg ?"]);
// pump rates: 0.1 mcg/kg/min, 20 kg, 0.05 mg/mL = 2.4 mL/h
ok(D.rate(0.1, "mcg/kg/min", 20, 0.05).toFixed(3), "2.400");
ok(D.rate(0.05, "units/kg/h", 20, 1), 1);
ok(D.rate(0.001, "units/kg/min", 10, 0.2).toFixed(3), "3.000");
ok(D.rate(2, "mcg/kg/h", 10, 0.02).toFixed(3), "1.000");
ok([4, 7, 8, 10, 13, 16, 20, 26, 33, 50].map(D.zone), ["Gray", "Pink", "Red", "Purple", "Yellow", "White", "Blue", "Orange", "Green", null]);
// normal ranges and ventilator start by age
ok([10 / 365, 0.25, 0.5, 1, 2.9, 3, 6, 12, 18].map(a => D.vitals(a, null).hr), ["100–150", "90–120", "80–120", "70–110", "70–110", "65–110", "60–95", "55–85", "55–85"]);
ok([1, 4, 10, 17, 21].map(a => D.vitals(a, null).map), [[42, 57], [46, 61], [55, 70], [66, 81], [66, 81]]);
ok([D.vitals(5 / 365, 30.7).map, D.vitals(5 / 365, 30.7).band, D.vitals(5 / 365, 38).band, D.vitals(null, null)], [[30, null], "Preterm", "0–3 months", null]);
ok([0.05, 0.9, 1, 5.9, 6, 14].map(a => D.vent(a, null).ps), [10, 10, 8, 8, 6, 6]); ok(D.vent(0.05, 32).ps, null);
ok([0.05, 0.5, 1, 6, 7, 14].map(a => [D.vent(a, null).rate.join("-"), D.vent(a, null).ti]), [["25-35", "0.3–0.4"], ["25-35", "0.4–0.7"], ["20-25", "0.6–0.9"], ["20-25", "0.6–0.9"], ["12-20", "0.6–0.9"], ["12-20", "0.8–1.2"]]);
ok([D.vol(5, 8, 12), D.vol(4, 6, 1.2), D.vol(6, 6, 20)], ["60–96 mL", "4.8–7.2 mL", "120 mL"]);
// catalogue integrity
for (const p of o.PATHWAYS) for (const k of ["presentation", "differentials", "investigations", "treatment", "escalation", "pitfalls", "sources"])
  assert(o.PATHWAY_CONTENT[p.id] && (o.PATHWAY_CONTENT[p.id][k]), p.id + "." + k);
for (const d of o.DRUGS) { assert(o.DRUG_CONTENT[d.id], d.id); assert(o.DOSING[d.id], "dosing " + d.id); }
for (const x of o.SCORES) assert(o.SCORE_DEFS[x.id], x.id);
const ids = new Set([...o.PATHWAYS, ...o.DRUGS, ...o.SCORES, ...o.CORE_CALCS, ...o.LIB_CALCS].map(x => x.id));
for (const r of o.REVISIONS) for (const i of r.ids) assert(ids.has(i), "revision id " + i);
// structured maxima never exceed range logic
for (const [id, d] of Object.entries(o.DOSING)) for (const b of d.bolus || []) { assert(b.max || b.adult, id + " has no maximum"); assert((b.lo == null || b.lo <= b.d) && (b.hi == null || b.d <= b.hi), id); }
for (const g of o.RESUS) for (const r of g.rows) { assert(r.max || r.adult, r.name); if (r.drug) assert(ids.has(r.drug), r.drug); }
// every calculator returns a finite answer for plausible input
let bad = [];
for (const c of o.LIB_CALCS) { const v = {}; let k = 0; for (const f of c.fields) { k++; const op = f.options && f.options[0]; v[f.id] = f.type === "check" ? false : op ? (Array.isArray(op) ? op[0] : op.value) : f.def != null ? f.def : f.prefill === "weight" ? 20 : f.prefill === "age" ? 5 : 10 + k; }
  try { const r = c.compute(v); if (r && /NaN|Infinity|undefined/.test(JSON.stringify(r))) bad.push(c.id); } catch (e) { bad.push(c.id + " " + e.message); } }
assert.deepStrictEqual(bad, []);
// scores: PALICC-2 and Phoenix thresholds
const ph = o.SCORE_DEFS.phoenix.compute; ok(ph({ resp: 1, vaso: 1, lactate: 0, age: 4, map: 60, gcs: 0 }).total, 2);
ok(o.SCORE_DEFS["misc-crit"].compute({ age_lt21: 1, fever: 1, hospitalized: 1, crp_high: 1, sars_link: 1, no_alt_dx: 1, sys_gi: 1, sys_haem: 1 }).total, 2);
// max energy
const e = o.PICUCalc.shockEnergy(80); assert(e.defibSecond <= 200 && e.cardioSecond <= 200);
console.log("ok:", n, "assertions,", o.PATHWAYS.length, "pathways,", o.DRUGS.length, "drugs,", o.LIB_CALCS.length + 6, "calculators,", o.SCORES.length, "scores");
// doses and limits: every pathway has rows and notes, every row exists, and a written maximum is never exceeded
const L = o.LIMITS, amt = t => t.split("–").pop();
for (const p of o.PATHWAYS) { assert(o.PATH_LIMITS[p.id], "limits " + p.id); for (const k of o.PATH_LIMITS[p.id].split(" ")) assert(L[k], p.id + " " + k); for (const k of ["n", "m", "w", "a"]) assert(o.DEPTH[p.id] && o.DEPTH[p.id][k].length > 60, "depth " + p.id + " " + k); }
for (const [k, r] of Object.entries(L)) { assert(r[0] && r[1] && r[2] && r[3], k); const cap = r[2].match(/^(\d[\d,.]*) (mg|mcg|g|mL|units|mmol)$/); if (!cap) continue;
  const x = D.limit(r, 120, 15); if (!x || x.off) continue; const h = x.hits[0], v = D.convert(+amt(h.text).replace(/[^\d.]/g, ""), h.twin.unit, cap[2]); if (v != null) assert(v <= +cap[1].replace(/,/g, "") + 1e-9, k + " " + h.text + " > " + r[2]); }
ok(D.limit(L.cagl, 120, 15).hits.map(h => h.text), ["3,000 mg", "30 mL"]); ok(D.limit(L.nac, 120, 15).hits.map(h => h.text), ["15,000 mg", "5,000 mg", "10,000 mg"]);
ok(D.limit(L.insK, 120, 15).hits.map(h => h.text), ["5 units", "25 g"]); ok(D.limit(L.scav, 30, 9), { off: true }); ok(D.limit(L.salbN, 8, 1).hits.map(h => h.text), ["2.5 mg"]);
// the shared table and the drug and emergency pages agree
for (const [k, n, i] of [["epiArrest", "Epinephrine IV/IO"], ["amio", "Amiodarone IV/IO"], ["lido", "Lidocaine IV/IO"], ["mag", "Magnesium sulfate"], ["cagl", "Calcium gluconate 10%"], ["adeno1", "Adenosine, 1st"], ["adeno2", "Adenosine, 2nd"], ["epiIM", "Epinephrine IM"], ["d10", "10% dextrose"], ["midS", "Midazolam IM/IN"], ["lora", "Lorazepam IV"], ["leve", "Levetiracetam IV"], ["hts", "3% saline"], ["mann", "Mannitol 20%"]]) {
  const r = o.RESUS.flatMap(g => g.rows).find(r => r.name === n); assert(r, n); const c = L[k][2].match(/^([\d,.]+) (\w+)/); assert.strictEqual(D.convert(+c[1].replace(/,/g, ""), c[2], r.unit), r.max, n); }
console.log("doses and limits:", Object.keys(L).length, "rows");

// toxicology: calculators, caps and the worked example of a 1.8 mg naloxone response
const K = (id, v) => o.LIB_CALCS.concat(o.CORE_CALCS).find(c => c.id === id).compute(v), txt = r => r.headline.join(" ") + " " + r.lines.join(" ");
ok(K("naloxone-infusion", { d: 1.8, c: 0.04 }).headline, ["Start", "1.2 mg/h"]);
ok([[4, 150], [4, 149], [8, 75], [12, 37], [3, 500], [30, 90]].map(x => K("paracetamol-line", { t: x[0], c: x[1], u: "mg" }).headline[0]), ["On or above the line", "Below the line", "On or above the line", "Below the line", "Too early", "Outside the nomogram"]);
ok(K("paracetamol-line", { t: 4, c: 1000, u: "um" }).headline[0], "On or above the line");
assert(/Bag 1: 4,000 mg = 20 mL.*62.5 mL\/h.*Bag 2: 2,000 mg = 10 mL/.test(txt(K("nac-bags", { w: 20, r: "2" })))); assert(/Bag 1: 15,000 mg.*Bag 2: 5,000 mg.*Bag 3: 10,000 mg/.test(txt(K("nac-bags", { w: 130, r: "3" })))); assert(/22,000 mg/.test(txt(K("nac-bags", { w: 130, r: "2" }))));
ok(K("elemental-iron", { w: 10, n: 10, mg: 300, s: "0.2" }).headline[1], "60 mg/kg"); ok(K("digoxin-fab", { w: 20, a: null, l: 8 }).headline[1], "2 vials"); ok(K("digoxin-fab", { w: 10, a: 1, l: null }).headline[1], "2 vials");
assert(/10 units\/h = \*\*1 mL\/h\*\*.*5 g\/h = \*\*25 mL\/h/.test(txt(K("high-dose-insulin", { w: 10, r: 1, c: 10, x: 20 })))); ok(K("high-dose-insulin", { w: 10, r: 12, c: 10, x: 20 }).headline[0], "Check");
ok([D.limit(L.lipid, 90, 16).hits.map(h => h.text)[0], D.limit(L.nac2, 130, 16).hits.map(h => h.text), D.limit(L.octS, 60, 14).hits.map(h => h.text)], ["100 mL", ["22,000 mg"], ["50 mcg"]]);
ok(D.scan("dantrolene 2.5 mg/kg IV repeated (total max 10 mg/kg)", 20)[0].text, "50 mg"); // a per-kg total is not a fixed cap
// blood pressure: table shape, known cells from AAP Tables 4 and 5, stages, and ages with no table
const B = o.BP, bp = (sex, age, ht, s, d, ga) => B.read({ sex, age, ht, ga }, s, d);
// boys of 13 really read 61, 60, 61 in the printed table, so a 1 mmHg dip is allowed
for (const x of ["m", "f"]) { assert.strictEqual(B.T[x].length, 17); B.T[x].forEach((r, i) => { assert(r[0].length === 7 && r.slice(1).every(v => v.length === 14), x + i); for (const v of [r[0], ...r.slice(1).flatMap(v => [v.slice(0, 7), v.slice(7)])]) v.forEach((c, k) => k && assert(c >= v[k - 1] - 1, x + (i + 1) + " order")); for (let k = 0; k < 14; k++) assert(r[1][k] < r[2][k] && r[2][k] < r[3][k], x + (i + 1) + " centiles"); }); }
ok(bp("m", 6.9, 115).ref.rows, [["50th", 94, 55], ["90th", 106, 67], ["95th", 110, 70], ["95th + 12", 122, 82]]); ok(bp("f", 12, 154.8).ref.s, [105, 118, 122, 134]); ok(bp("f", 17, 200).ref.rows[2], ["95th", 128, 82]);
ok([[105, 60], [106, 60], [110, 60], [122, 60], [105, 83], [141, 60], [80, 40]].map(v => bp("m", 6, 115, ...v).name), ["Normal range", "Elevated", "Stage 1 range", "Stage 2 range", "Stage 2 range", "Severe range", "Low"]);
ok([[119, 79], [120, 79], [118, 80], [140, 70], [181, 90], [180, 120]].map(v => bp(null, 15, null, ...v).name), ["Normal range", "Elevated", "Stage 1 range", "Stage 2 range", "Severe range", "Stage 2 range"]);
ok([bp(null, 4, 100).ref.kind, bp("m", 0.5, 60).ref.kind, bp(null, 0.06, null, 90, 50, 31).name, bp(null, 0.01, null, 90, 60, 34).level || null], ["none", "none", "99th or above", null]); assert(bp("m", 6, 115, 60, 70).bad); assert(bp("m", 6, 170).ref.odd);
// lowering plan: 25% of the planned fall by 8 h, 50% by 24 h, goal at 48 h, never rounded in the unsafe direction
const at = B.lower(180, 120, 110, 70); ok([0, 4, 8, 24, 36, 48, 72].map(h => [at(h).s, at(h).d]), [[180, 120], [172, 114], [163, 108], [145, 95], [128, 83], [110, 70], [110, 70]]); ok(at(8).map, 126);
for (let s = 120; s < 240; s += 7) for (let g = 90; g < s; g += 9) assert(s - B.lower(s, null, g, null)(8).s <= 0.25 * (s - g) + 1e-9);
const LP = v => K("bp-lowering", Object.assign({ sys: null, dia: null, gs: null, gd: null, sex: "", age: null, h: null, ga: null, t: null }, v));
ok(LP({ sys: 170, dia: 110, sex: "m", age: 6, h: 115 }).headline[1], "155/100"); ok(LP({ sys: 190, dia: 125, age: 15 }).headline[1], "175/114"); assert(/At 4 h: not below 163\/105/.test(txt(LP({ sys: 170, dia: 110, sex: "m", age: 6, h: 115, t: 4 }))));
ok([LP({}), LP({ sys: 170 }).headline[1], LP({ sys: 100, dia: 60, gs: 110, gd: 70 }).headline[1], LP({ sys: 170, dia: 180, gs: 110, gd: 70 }).headline[1], LP({ sys: 150, dia: 95, age: 0.5 }).headline[1], LP({ sys: 170, gs: 110 }).headline[1]], [null, "Enter a target BP", "Already at target", "–", "Enter a target BP", "155 systolic"]); assert(/below the 50th/.test(txt(LP({ sys: 170, dia: 110, gs: 85, gd: 50, sex: "m", age: 6, h: 115 }))));
// respiratory medicines: worked doses, ceilings, floors and age limits
const RM = (w, a, k) => o.RESP.list(w, a).flatMap(g => g.rows).find(r => r.n.startsWith(k)), rd = (w, a, k) => RM(w, a, k).dose;
ok([[10, 1], [20, 6], [60, 15]].map(x => rd(...x, "Salbutamol neb")), ["2.5 mg", "3 mg", "5 mg (max)"]); ok([rd(20, 6, "Salbutamol, con"), rd(80, 16, "Salbutamol, con")], ["10 mg/h", "30 mg/h (max)"]); assert(/\*\*0\.6 mL\*\* of 5 mg/.test(RM(20, 6, "Salbutamol neb").mix));
ok([[5, 0.5], [12, 2], [50, 14]].map(x => rd(...x, "Acetyl")), ["1–2 mL of 20%", "3–5 mL of 20%", "5–10 mL of 10% or 20%"]); ok([[4, 0.1], [12, 2]].map(x => rd(...x, "Dornase")), ["No set dose", "2.5 mg"]);
ok([rd(20, 6, "Magnesium"), rd(60, 15, "Magnesium"), rd(90, 17, "Magnesium"), rd(20, 6, "Terbutaline SC"), rd(20, 6, "Terbutaline IV"), rd(40, 12, "Terbutaline SC")], ["500–1500 mg", "1500–2000 mg", "2000 mg (max)", "0.2 mg", "80–200 mcg", "0.25 mg (max)"]);
assert(/\*\*4\.8 mL\*\*.*20–24 mg\/h/.test(RM(20, 6, "Aminoph").mix)); ok([rd(20, 6, "Glyco"), rd(12, 2, "Epinephrine neb"), rd(12, 2, "Racemic"), rd(3, 0.2, "Racemic"), rd(20, 6, "Racemic"), rd(30, 9, "Dexamethasone, c"), rd(50, 14, "Methylpred"), rd(20, 6, "Prednis")], ["0.08–0.2 mg", "2.5–5 mL", "0.5 mL (max)", "0.15–0.3 mL", "0.5 mL", "16 mg (max)", "80 mg (max)", "40 mg a day"]);
ok([rd(1.5, 0.02, "Caffeine"), rd(6, 0.6, "Sildenafil"), rd(20, 6, "Sildenafil"), rd(30, 9, "Sildenafil"), RM(20, 6, "Caffeine")], ["30 mg", "1.5 mg", "10 mg", "20 mg", null]);
for (const x of [[null, null], [null, 3], [10, null], [0.5, 0], [200, 21]]) for (const g of o.RESP.list(...x)) for (const r of g.rows) assert(!/NaN|undefined|Infinity/.test(JSON.stringify(r)) && r.dose && r.note, x + r.n);
// respiratory drug pages read their dose from the calculator
const rp = o.DRUGS.filter(d => o.DOSING[d.id].resp); ok(rp.length, 19);
for (const d of rp) { ok(o.RESP.rows(3, 0.1, o.DOSING[d.id].resp).length, o.DOSING[d.id].resp.length); const c = o.DRUG_CONTENT[d.id]; for (const k of ["infusion", "preparation", "renal", "contraindications", "sideEffects", "source"]) assert(c[k] && !/undefined/.test(c[k]), d.id + k); }
for (const g of o.RESP.list(3, 0.1)) for (const r of g.rows) assert(o.DRUG_CONTENT[o.RESP.pages[r.n]], "page for " + r.n);
// equipment: bands from the printed table, line lengths at the formula edges
const EQ = (w, a, h, k) => o.EQUIP.list(w, a, h).groups.flatMap(g => g.rows).find(r => r.n === k), ed = (...x) => EQ(...x).dose;
ok([[1.5, 0], [3.4, 0.01], [7, 0.5], [10, 1], [14, 3], [22, 5], [30, 8], [45, 13], [60, 17]].map(x => ["Central line", "Chest tube", "NG or OG tube", "Urinary catheter"].map(k => parseInt(ed(...x, null, k)))), [[3, 10, 5, 6], [3, 10, 5, 6], [4, 12, 8, 8], [4, 16, 10, 8], [4, 16, 10, 8], [5, 20, 12, 8], [5, 20, 12, 8], [7, 28, 14, 10], [7, 28, 14, 12]]);
ok([50, 100, 101, 170].map(h => ed(12, 2, h, "Neck central line length")), ["≈ 4 cm", "≈ 9 cm", "≈ 8 cm", "≈ 15 cm"]); ok([ed(12, 2, null, "Neck central line length"), ed(10, 1, null, "Femoral central line length"), ed(2, 0, null, "Femoral central line length"), ed(40, 12, null, "Femoral central line length")], ["Add height", "≈ 12.5 cm", "Measure", "Measure"]);
ok([ed(3, 0, 50, "Umbilical artery, high"), ed(3, 0, 50, "Umbilical vein"), EQ(12, 2, 90, "Umbilical vein")], ["≈ 18 cm", "≈ 10 cm", null]); ok([ed(2.5, 0, null, "Intraosseous needle"), ed(20, 6, null, "Intraosseous needle"), ed(40, 12, null, "Intraosseous needle")], ["18 G manual", "15 mm or 25 mm", "25 mm or 45 mm"]);
ok([ed(12, 2.5, 90, "Suction catheter"), ed(3.4, 0.01, 50, "Tracheal tube"), o.EQUIP.list(30, 1, null).far], ["8 Fr", "3.5 uncuffed", "About 1 year"]);
for (const x of [[null, 0], [null, 3], [0.5, 0], [10, null], [200, 21], [3, 0.2], [40, 11]]) for (const g of o.EQUIP.list(...x).groups) for (const r of g.rows) assert(r.dose && !/NaN|undefined|Infinity|null/.test(JSON.stringify(r)), x + r.n);
// coma scale: wording by age, tube, swollen eyes
const G = v => K("pgcs", Object.assign({ age: null, k: "", t: "n", e: "", vi: "", vc: "", g: "", mi: "", mc: "" }, v));
ok([G({ age: 1, e: 3, vi: 4, mi: 5 }).headline[1], G({ age: 5, e: 4, vc: 5, mc: 6 }).headline[1], G({ age: 5, k: "i", e: 1, vi: 1, mi: 1 }).headline[1]], ["12 / 15", "15 / 15", "3 / 15"]); ok([G({ age: 1, e: 3, vc: 4, mc: 5 }), G({ age: 5, e: 3, mc: 5 })], [null, null]);
ok([G({ age: 5, t: "t", e: 3, mc: 5 }).headline[1], G({ age: 5, t: "t", e: 1, mc: 1 }).headline[1], G({ e: "C", vc: 4, mc: 5 }).headline[1]], ["8T / 10", "2T / 10", "No total"]); assert(/E3 VT M5/.test(txt(G({ age: 5, t: "t", e: 3, mc: 5 }))) && !/Severe|Moderate/.test(txt(G({ age: 5, t: "t", e: 3, mc: 5 }))) && /12 \/ 15/.test(txt(G({ age: 5, t: "t", e: 3, mc: 5, g: 4 }))));
// everyday drugs carry a ceiling, a page and a source
for (const id of ["paracetamol", "ibuprofen", "ondansetron", "diphenhydramine", "naloxone", "flumazenil"]) { for (const b of o.DOSING[id].bolus) assert(b.max && b.d > 0 && (b.lo == null || b.lo <= b.d && b.d <= b.hi), id); for (const k of ["infusion", "preparation", "renal", "contraindications", "sideEffects", "source"]) assert(o.DRUG_CONTENT[id][k], id + k); }
// strengths on the dose cards: positive, unique, and the default is always one of the choices
for (const id in o.DOSING) for (const b of o.DOSING[id].bolus || []) { if (!b.concs) { assert(b.unit === "mL" || id === "epinephrine-bolus" || id === "insulin", id); continue; } const v = b.concs.map(c => c[0]); assert(v.every(x => x > 0) && new Set(v).size === v.length && (!b.conc || v.includes(b.conc)), id + " " + v); }
ok([[0.1, 100], [0.2, 50], [0.25, 40]].map(([c]) => o.Dose.bolus(o.DOSING.mannitol.bolus[0], 0.5, 20).amount / c), [100, 50, 40]); assert(o.DOSING.mannitol.bolus[0].steps.includes(o.DOSING.mannitol.bolus[0].d));
// respiratory cards give the same amounts as the respiratory calculator, at every age and size
const nums = s => (s.replace(/,/g, "").match(/\d+(\.\d+)?/g) || []).map(Number), near = (x, y) => Math.abs(x - y) <= 0.006 * Math.max(x, y) + 0.0006; let rc = 0;
for (const [w, a] of [[1.2, 0.01], [3, 0.1], [5, 0.3], [7, 0.6], [8, 1.2], [12, 2], [15, 4], [20, 6], [35, 11], [60, 15], [110, 18]]) for (const g of o.RESP.list(w, a)) for (const r of g.rows) {
  const c = o.RESP.card(r.n, w, a); if (!c) { assert(/puffs|70:30|20 ppm|No set|Not |Specialist/.test(r.dose), r.n + r.dose); continue; }
  const ds = c.fix ? [c.fix[0], c.fix[c.fix.length - 1]] : (c.d != null ? [c.d, c.d] : [c.lo, c.hi]).map(d => o.Dose.bolus(c, d, w).amount), nac = /NAC/.test(r.n) && c.unit === "mg", want = nums(r.dose), got = nac ? ds.map(x => x / 200) : ds;
  assert(near(want[0], got[0]) && near(/^[\d.]+–/.test(r.dose) ? want[1] : want[0], got[1]), [r.n, w, a, r.dose, got].join(" ")); rc++;
  if (c.concs) assert(!c.conc || c.concs.some(x => x[0] === c.conc), r.n);
}
ok(rc > 200, true);
// PICU drugs: complete pages, sane rules, age groups without gaps or overlap
ok(o.DRUGS.length, new Set(o.DRUGS.map(d => d.id)).size);
for (const d of o.DRUGS) { const c = o.DRUG_CONTENT[d.id], x = o.DOSING[d.id]; assert(x.bolus || x.inf || x.resp || x.text, d.id);
  for (const k of ["infusion", "preparation", "renal", "contraindications", "sideEffects", "source"]) assert(c[k] && !/undefined|NaN/.test(c[k]), d.id + k);
  if (x.inf) { const f = x.inf; assert(f.lo <= f.start && f.start <= f.hi && f.concs.every(v => o.Dose.rate(f.start, f.unit, 10, v) > 0), d.id); }
  for (const r of x.bolus || []) { if (r.conc && r.concs) assert(r.concs.some(v => v[0] === r.conc), d.id); if (r.steps) assert(r.steps.includes(r.d), d.id + " step"); }
  const bs = (x.bolus || []).filter(r => r.band && !r.wt).sort((p, q) => p.band[0] - q.band[0]); for (let i = 1; i < bs.length; i++) assert(bs[i].band[0] === bs[i - 1].band[1], d.id + " band"); }
const DD = (id, i, w) => o.Dose.bolus(o.DOSING[id].bolus[i], o.DOSING[id].bolus[i].d, w);
ok([DD("sugammadex", 2, 10).amount, DD("sugammadex", 2, 80).amount, DD("heparin", 0, 120).amount, DD("valproate", 0, 80).amount, DD("etomidate", 0, 70).amount, DD("lorazepam", 0, 45).amount, DD("enoxaparin", 1, 10).amount, DD("esmolol", 0, 10).volume, DD("calcium-chloride", 0, 10).volume], [160, 1000, 8000, 3000, 20, 4, 13, 0.5, 2]);
ok([o.Dose.rate(5, "mcg/kg/min", 10, 0.1), +o.Dose.rate(0.05, "mcg/kg/min", 3, 0.01).toFixed(3), +o.Dose.rate(0.5, "mcg/kg/h", 10, 0.004).toFixed(3), o.Dose.rate(28, "units/kg/h", 5, 100)], [30, 0.9, 1.25, 1.4]);
// tables under steps: every row has the columns its heading names, and an age or weight range reads low to high
for (const p of o.PATHWAYS) { const c = o.PATHWAY_CONTENT[p.id]; let cols = 0;
  for (const l of [c.treatment, c.escalation, o.DEPTH[p.id].n].join("\n").split("\n")) {
    if (l.startsWith(">>")) cols = l.split("|").length;
    else if (l.startsWith("> ")) { assert(l.split("|").length === cols, p.id + " columns: " + l); const m = l.match(/\[([\d.]+)-([\d.]*)(kg)?\]/); if (m && m[2]) assert(+m[1] < +m[2], p.id + " range: " + l); }
    else cols = 0; } }
// the new antidotes stop at their maximum
{ const x = o.DOSING.hydroxocobalamin.bolus[0]; assert(o.Dose.bolus(x, x.d, 90).amount === 5000, "hydroxocobalamin max"); const g = o.DOSING.immunoglobulin.bolus[0]; assert(o.Dose.bolus(g, g.d, 80).amount === 100, "IVIG max"); }
// a name declared twice in app.js silently replaces the first (it once wiped the sheet's sign-off line)
{ const c = {}; for (const m of require("fs").readFileSync(__dirname + "/../js/app.js", "utf8").matchAll(/^  (?:var|function) ([A-Za-z_]\w*)/gm)) { assert(!c[m[1]], "declared twice: " + m[1]); c[m[1]] = 1; } }
// tables elsewhere: every pathway section, tool formula and score note
{ const rows = (id, text) => { let cols = 0; for (const l of String(text || "").split("\n")) { if (l.startsWith(">>")) cols = l.split("|").length; else if (l.startsWith("> ")) { assert(l.split("|").length === cols, id + " columns: " + l); for (const m of l.matchAll(/(?:\[|\s)([\d.]+)-([\d.]+)(?:kg)?(?=[\]\s])/g)) if (/^> \[/.test(l) && m.index < l.indexOf("]")) assert(+m[1] < +m[2], id + " range: " + l); } else cols = 0; } };
  for (const p of o.PATHWAYS) { const c = o.PATHWAY_CONTENT[p.id], d = o.DEPTH[p.id]; [c.presentation, c.investigations, c.pitfalls, d.m, d.n, d.w, d.a].forEach(x => rows(p.id, x)); }
  for (const c of o.LIB_CALCS.concat(o.CALCULATORS)) rows(c.id, c.formula);
  for (const k in o.SCORE_DEFS) rows(k, o.SCORE_DEFS[k].note); }
// Light's criteria: any one makes an exudate; a transudate needs all three tested; limits are strict
{ const P = v => { const r = o.LIB_CALCS.find(c => c.id === "pleural").compute(v); return r && r.headline[1] + " " + r.lines.join(" "); };
  assert(P({}) === null, "pleural blank"); assert(/^Transudate/.test(P({ fp: 3, sp: 6, fl: 120, sl: 200, ul: 300 })), "exactly 0.5 and 0.6 is not an exudate");
  assert(/^Exudate/.test(P({ fp: 3.1, sp: 6, fl: 100, sl: 300, ul: 300 })), "protein alone"); assert(/^Exudate/.test(P({ fp: 1, sp: 6, fl: 201, sl: 600, ul: 300 })), "LDH 2/3 alone");
  assert(/^Insufficient values/.test(P({ fp: 1, sp: 6 })), "one test cannot call a transudate"); assert(/complicated.*pH below 7.2, glucose below 2.2 mmol\/L, LDH above 1,000/.test(P({ fp: 5, sp: 6, fl: 1200, sl: 300, ul: 300, ph: 7.1, gl: 1.5 })), "complicated"); 
  for (const p of o.PATHWAYS) for (const x of o.PATHWAY_CONTENT[p.id].extra || []) for (const l of (x[2].t || x[2]).split("\n")) if (l.startsWith(">>")) assert(l.split("|").length > 1, p.id + " " + l); }
// PALICC-2 non-invasive cut-off is S/F 250, not the 2015 value of 264
{ const P = (s, sf) => o.SCORE_DEFS["pards-sev"].compute({ support: s, fio2: 50, spo2: sf / 2 }).verdict; assert(/^PARDS oxygenation criterion met/.test(P(1, 186)), "NIV met");
  const Q = (s, fio2, spo2) => o.SCORE_DEFS["pards-sev"].compute({ support: s, fio2, spo2 }).verdict; assert(/not met/.test(Q(1, 37, 95)), "S/F 257 is not PARDS"); assert(/^Possible PARDS/.test(Q(2, 40, 95)), "nasal possible"); assert(/No PALICC-2/.test(Q(3, 40, 95)), "other oxygen"); }
// drug pages use the same tables
for (const id in o.DRUG_CONTENT) for (const k in o.DRUG_CONTENT[id]) { let cols = 0; for (const l of String(o.DRUG_CONTENT[id][k] || "").split("\n")) {
    if (/^• (>|-|#|\|)/.test(l)) assert(false, id + " bulleted table row: " + l);
    if (l.startsWith(">>")) cols = l.split("|").length;
    else if (l.startsWith("> ")) { assert(l.split("|").length === cols, id + " columns: " + l); for (const m of l.matchAll(/(?:\[|\s)([\d.]+)-([\d.]+)(?:kg)?(?=[\]\s])/g)) assert(+m[1] < +m[2], id + " range: " + l); }
    else cols = 0; } }
{ const c = o.LIB_CALCS.concat(o.CALCULATORS).find(x => x.id === "partial-exchange"); assert(/^4[67] mL$/.test(c.compute({ w: 3, band: "85", hi: 70, ht: 57 }).headline[1].replace(/\D*(\d+).*/, "$1 mL")), "partial exchange"); assert(c.compute({ w: 3, band: "85", hi: 50, ht: 55 }).headline[1] === "Not indicated", "partial exchange guard"); }
// Safari ignores CSS columns in print, which pushed the emergency sheet to a second page
{ const css = require("fs").readFileSync(__dirname + "/../css/app.css", "utf8"); assert(!/\.v-sheet \.tables \{[^}]*columns: 2/.test(css), "sheet must print with a grid"); }
{ // DKA orders, 20 kg: maintenance 62.5 + 7% deficit 1400 over 48 h = 92 mL/h
  const c = o.LIB_CALCS.find(x => x.id === "dka"), g = v => c.compute({ w: 20, g: 28, gu: "mmol", ph: 7.12, na: 134, cl: 100, b: 8, k: 4.8, bol: 0, hrs: "48", ins: "0.1", ...v }), t = v => g(v).set;
  assert(/200–400 mL.*92 mL\/h.*without dextrose \| 92 mL.*10% dextrose bag \| 0 mL.*40 mmol\/L.*2 units\/h/s.test(t({}))); assert(/without dextrose \| 46 mL.*dextrose bag \| 46 mL/s.test(t({ g: 14 }))); assert(/without dextrose \| 0 mL.*dextrose bag \| 92 mL/s.test(t({ g: 9 }))); assert(/Hold/.test(t({ k: 3.1 })) && /up to 10 mmol\/h/.test(t({ k: 3.1 }))); assert(/None until/.test(t({ k: 5.9 }))); assert(/200 mL given/.test(t({ bol: 200 }))); assert(!t({ ph: 7.38, b: 22 }) && /no DKA order/.test(g({ ph: 7.38, b: 22 }).lines.join()) && !/mL\/h/.test(g({ ph: 7.38, b: 22 }).lines.join()) && g({ ph: 7.38, b: 22 }).hold); }
{ const c = o.LIB_CALCS.find(x => x.id === "renal-angina"), g = v => c.compute({ risk: "1", cr: 40, base: 40, fo: 0, ...v }); // 60 from 40: clearance down 33% = 4; 80 from 40: 50% = 8
  const h = v => g(v).headline[1]; assert.equal(h({}), "1 of 40"); assert.equal(h({ risk: "5", cr: 60 }), "20 of 40"); assert.equal(h({ cr: 80 }), "8 of 40"); assert.equal(h({ risk: "3", fo: 12 }), "12 of 40"); assert.equal(h({ risk: "5", cr: 30 }), "5 of 40"); assert.equal(h({ risk: "5", fo: 20, cr: 50 }), "40 of 40"); assert(/positive/.test(g({ cr: 80 }).lines[0]) && /negative/.test(g({ risk: "5" }).lines[0])); assert.equal(g({ base: 0 }), null);
  assert(/221 µmol/.test(JSON.stringify(o.PATHWAY_CONTENT["aki-crrt"].extra))); }
// Peritoneal dialysis calculator, checked by hand.
(function () {
  const pd = o.LIB_CALCS.find(c => c.id === "pd-fill"), go = v => pd.compute(Object.assign({ fi: 10, dw: 40, dr: 10, hr: 24, glu: "2.5", mode: "n" }, v, v.out != null ? { mode: "r" } : {})), tx = r => r.lines.join(" ");
  const all = r => [r.headline.join(" "), r.set, r.lines.join(" ")].join(" "); let r = go({ w: 4, age: 0.1, dose: 10, k: 3.6, uf: 240 });
  assert(r.headline[1] === "40 mL" && /Cycles \| 24 in 24 h/.test(r.set) && /0\.96 L per day/.test(r.set) && /liter \| 4 mmol/.test(r.set) && /Expected drain \| 50 mL/.test(r.set) && /2\.5 mL\/kg\/h/.test(tx(r)) && /Manual exchange/.test(tx(r)) && /31–32/.test(tx(r)), "pd newborn");
  r = go({ w: 70, age: 15, dose: 40, k: 6.8 }); assert(/^2,?000 mL$/.test(r.headline[1]) && /none in dialysate/.test(tx(r)) && /immediate medical treatment/.test(tx(r)) && /40–42/.test(tx(r)), "pd teen cap");
  r = go({ w: 10, age: 1, dose: 45 }); assert(/below 800/.test(tx(r)) && /rarely needed/.test(tx(r)), "pd infant ceiling");
  assert(pd.compute({ w: 4 }) === null && go({ w: 4, dose: 10, out: -1 }) === null && /longer than the day/.test(go({ w: 4, dose: 10, hr: 0.5 }).headline[1]) && /24 at most/.test(go({ w: 4, dose: 10, hr: 30 }).headline[1]), "pd empty");
  assert.equal(go({ w: 10, dose: 20, out: 215 }).headline.join(" "), "Actual removal 1.5 mL/kg/h"); assert.equal(go({ w: 10, dose: 20, out: 150 }).headline.join(" "), "Retained volume 50 mL per cycle"); // 10 kg, 20 mL/kg: drain 215 = 15 mL a cycle, 1.5 mL/kg/h, 360 a day; drain 150 keeps 50 a cycle, 1,200 a day
  assert(/removal:\*\* 15 mL per cycle, 1\.5 mL\/kg\/h, 360 mL/.test(tx(go({ w: 10, dose: 20, out: 215 })))); assert(/Do not refill.*Retained volume: 50 mL of each cycle, 1,?200 mL per day/.test(tx(go({ w: 10, dose: 20, out: 150 })))); assert(/Exceeds the usual capacity/.test(tx(go({ w: 10, dose: 20, uf: 960 })))); assert(!/Exceeds/.test(tx(go({ w: 10, dose: 20, uf: 240 }))));
  // the dwell model stays near the 4 h test in children: urea 0.82 (SD 0.09), creatinine 0.64 (SD 0.13), glucose left 0.33 (SD 0.10); 1100 mL/m2 = 1903 per 1.73
  const e = o.PDK.run(1903, "2.5", 240).pop(); assert(Math.abs(e.urea - 0.82) < 0.09 && Math.abs(e.cr - 0.64) < 0.13 && Math.abs(e.g - 0.33) < 0.1, JSON.stringify(e)); const pk = g => o.PDK.run(1000, g, 240).reduce((m, p) => p.uf > m.uf ? p : m); assert(pk("1.5").t < pk("2.5").t && pk("2.5").t < pk("4.25").t && pk("1.5").uf < pk("2.5").uf);
  const ab = o.LIB_CALCS.find(c => c.id === "pd-abx"), am = (d, vol) => ab.compute({ d, vol }).set; assert(/500 mg\/L \| 1,?000 mg/.test(am("cefepime", 2000)) && /125 mg\/L \| 250 mg/.test(am("cefepime", 2000)) && /1,?000 mg\/L \| 500 mg/.test(am("vanc", 500)) && /25 mg\/L \| 12\.5 mg/.test(am("vanc", 500)) && /8 mg\/L \| 16 mg/.test(am("gent", 2000))); assert(ab.compute({ d: "gent", vol: 0 }) === null && ab.compute({ d: "gent", vol: 9000 }).headline[0] === "Check");
  const Z = o.PDWAVE, keys = Z.SETS.flatMap(x => x.k); assert(new Set(keys).size === Object.keys(Z.C).length); for (const k of keys) { const s = Z.draw(k); assert(!/NaN|undefined|Infinity/.test(s), k); for (const m of Z.C[k].m) assert(s.includes(">" + m + "</text>"), k + m); assert(Z.C[k].m.length === Z.C[k].n.length, k); }
  for (const w of [1, 3, 10, 30, 80]) for (const dose of [10, 40]) for (const glu of ["1.5", "4.25"]) for (const dw of [15, 60, 240]) for (const out of [undefined, 0, w * dose, w * dose * 1.1]) { const x = go({ w, dose, glu, dw, out, k: 5, uf: 100 }), s = all(x) + x.draw; assert(!/NaN|undefined|Infinity/.test(s), s); }
  console.log("peritoneal dialysis cards:", keys.length);
  const app = require("fs").readFileSync(require("path").join(__dirname, "../js/app.js"), "utf8");
  ["SYSTEMS", "PATHWAYS", "DRUGS", "CALC_GROUPS", "SCORES"].forEach(k => assert(app.indexOf("sortBy(" + k + ",") > -1, k + " sorted"));
  assert(app.indexOf("cats.sort(az)") > -1 && app.indexOf("sortBy(CORE_CALCS.concat(LIB_CALCS)") > -1, "groups and tools sorted");
})();
{ // newborn bilirubin: AAP 2022 lines and what the tool says
  const c = o.LIB_CALCS.find(c => c.id === "bilirubin"), go = v => c.compute(Object.assign({ ga: "39", by: "h", u: "mg", risk: [], more: [] }, v)), L = r => r.lines.join(" "), B = v => go(v).bili;
  // weeks, hour, risk, phototherapy, exchange: read from PediTools
  for (const [g, h, k, p, e] of [[35, 23, 0, 10.4, 17.8], [36, 47, 0, 14.6, 21.8], [38, 47, 1, 13.9, 20], [39, 23, 0, 12.7, 21.2], [40, 48, 0, 17, 24], [37, 71, 0, 18, 25.2], [38, 63, 1, 15.7, 21.4], [36, 165, 1, 17.4, 22.6], [35, 71, 1, 14.5, 20.1], [39, 280, 0, 21.8, 27], [40, 165, 1, 18.2, 23.5], [35, 293, 0, 19.5, 26.1]]) {
    const l = o.BILI.lines(g, !!k, h); assert.deepStrictEqual([l.p, l.e, l.c], [p, e, Math.round((e - 2) * 10) / 10], g + " wk " + h + " h " + k);
  }
  for (const k of ["p035", "p040", "p138", "e038", "e135"]) { const a = o.BILI.curve(k); assert.equal(a.length, 337); for (let i = 2; i < 337; i++) assert(a[i] >= a[i - 1], k + " falls at " + i); }
  assert.equal(o.BILI.lines(39, false, 48.9).p, o.BILI.lines(39, false, 48).p);
  const p = o.BILI.lines(39, false, 60); // each step of the ladder
  assert.deepStrictEqual([p.p - 7, p.p - 1.9, p.p, p.c, p.e].map(t => B({ age: 60, tsb: t }).level), [0, 1, 2, 3, 4]);
  assert.match(L(go({ age: 60, tsb: p.p - 3 })), /4–24 h/); assert.match(L(go({ age: 60, tsb: p.p - 5 })), /1–2 days/); assert.match(L(go({ age: 60, tsb: p.p - 6 })), /within 2 days/); assert.match(L(go({ age: 60, tsb: p.p - 8 })), /within 3 days/); assert.match(L(go({ age: 20, tsb: o.BILI.lines(39, false, 20).p - 1 })), /4–8 h/);
  assert.equal(B({ age: 60, tsb: Math.round(p.p * 17.1), u: "umol" }).level, 2); assert.match(go({ age: 60, tsb: 240 }).headline[1], /µmol/);
  assert.equal(B({ age: 60, tsb: 12, more: ["alb"], alb: 2.8 }).risk, true); assert.equal(B({ age: 60, tsb: 12, alb: 2.8 }).risk, false); // hidden field is ignored
  assert.match(L(go({ age: 20, tsb: 9, more: ["t0"], t0: 6, dh: 10 })), /rapid/); assert.match(L(go({ age: 60, tsb: 9, more: ["t0"], t0: 8, dh: 10 })), /Below the 0.2/); { const q = go({ age: 60, tsb: 12, more: ["t0"], t0: 7, dh: 20 }); assert.equal(q.bili.level, 1); assert.match(L(q), /4–6 h/); assert(!/1–2 days/.test(L(q))); }
  const on = go({ age: 80, tsb: p.p - 2, more: ["on"], on: 60 }); assert.equal(on.bili.verdict, "Phototherapy can be discontinued"); assert.equal(go({ age: 80, tsb: p.p - 1.9, more: ["on"], on: 60 }).bili.verdict, "Continue phototherapy"); assert.match(L(go({ age: 80, tsb: 9, more: ["on"], on: 40 })), /6–12 h/);
  assert.equal(B({ age: 60, tsb: 24, more: ["on"], on: 40 }).level, 3 + (24 >= p.e)); assert.match(L(go({ age: 60, tsb: 20, more: ["alb"], alb: 2.5, risk: [] })), /from 7.2: \*\*reached/);
  assert.equal(go({ by: "t", born: 0, taken: 60 * 36e5, tsb: p.p }).bili.level, 2); assert.match(go({ by: "t", born: 5, taken: 1, tsb: 5 }).headline[1], /before birth/);
  assert.deepStrictEqual([[29, 5, 0], [29, 7, 1], [29, 8, 2], [29, 13, 3], [29, 14, 4]].map(x => B({ ga: "34", pma: x[0], tsb: x[1] }).level), [0, 1, 2, 3, 4]); assert.equal(B({ ga: "34", pma: 29, tsb: 6, risk: ["sep"] }).level, 2);
  for (const v of [{ age: 60, tsb: 15 }, { age: 200, tsb: 31, u: "mg" }, { age: 60, tsb: 200, u: "umol" }, { ga: "34", pma: 30, tsb: 9 }]) for (const W of [256, 700]) { const h = o.BILI.svg(go(v).bili, W); assert(!/NaN|undefined|Infinity/.test(h) && /class="pt"/.test(h)); }
  assert(o.PATHWAY_CONTENT["neonatal-jaundice"].extra.length >= 6 && o.SCORE_DEFS["bind-m"].items.length === 4);
  assert(!/calcForm\(by\(CALCS, "pd-fill"/.test(require("fs").readFileSync(__dirname + "/../js/app.js", "utf8")));
}
{ const r = o.PATHWAY_CONTENT["rsi-airway"], x = r.extra[0][2]; for (const d of ["Rocuronium", "Succinylcholine", "Vecuronium", "Cisatracurium", "Atracurium", "Sugammadex", "Neostigmine"]) assert(x.includes(d), d); assert(/\[0-2\] Succinylcholine, under 2 years \| \*\*2 mg/.test(r.treatment)); }
{ // post-operative chapters
  const P = ["postop-general", "postop-neurosurgery", "tracheostomy-care"]; assert.equal(o.PATHWAYS.filter(p => p.system === "postop").length, 9);
  for (const id of P) { const c = o.PATHWAY_CONTENT[id]; assert(c && c.extra.length >= 7 && c.sources.length > 500, id); for (const k of o.PATH_LIMITS[id].split(" ")) assert(o.LIMITS[k], k); assert.equal(new Set(c.extra.map(x => x[0])).size, c.extra.length); }
  const t = o.PATHWAY_CONTENT["tracheostomy-care"].extra.map(x => x[2]).join(" "); for (const w of ["Björk", "Starplasty", "Percutaneous", "maturation", "Do not remove the tube"]) assert(t.includes(w), w);
  assert.equal(o.FIGURES.filter(f => f.ids.includes("tracheostomy-care")).length, 4);
}
{ const a = require("fs").readFileSync(__dirname + "/../js/app.js", "utf8"); assert(!/href="#\/evidence"/.test(a) && !/Changed in this edition/.test(a) && !/sign-off is still/.test(a)); } // hidden at the owner's request
{ // one QTc tool, fed by small boxes; formulas checked by hand at RR 15 boxes (0.6 s, rate 100), QT 9 boxes (360 ms)
  const all = [...o.CORE_CALCS, ...o.LIB_CALCS], q = all.filter(c => /qtc/.test(c.id)); assert.deepStrictEqual(q.map(c => c.id).join(), "qtc"); assert.deepStrictEqual([...q[0].fields].map(f => f.id).join().split(","), ["qt", "rr"]);
  const r = o.QTC.all(9, 15); assert.deepStrictEqual(["qt", "rr", "hr", "baz", "fri", "fra", "hod"].map(k => Math.round(r[k])), [360, 600, 100, 465, 427, 422, 430]);
  const one = o.QTC.all(10, 25); for (const k of ["baz", "fri", "fra", "hod"]) assert.equal(Math.round(one[k]), 400, k); // at a rate of 60 all four agree
  const c = (qt, rr) => q[0].compute({ qt, rr }); assert.equal(c(9, null), null); assert.match(c(16, 15).headline[1], /shorter/); assert.match(c(9, 2).headline[1], /4–50/); assert.match(c(11, 15).lines[0], /500 ms/); assert.match(c(9, 15).lines[0], /Prolonged/); assert.match(c(8.7, 15).lines[0], /Borderline/); assert.match(c(8, 15).lines[0], /Not prolonged/); assert.match(c(6, 15).lines[0], /Short/); assert.match(c(8.7, 15).lines[1], /Fridericia/);
  for (const [a, b] of [[null, null], [9, 15], [5, 8], [12, 40], [7.5, 9], [3, 4], [20, 50]]) { const f = o.QTC.fig({ qt: a, rr: b }); assert(!/NaN|undefined|Infinity/.test(f) && /small boxes/.test(f), a + "/" + b); }
}
{ // every tool and score explains itself
  const all = [...o.CORE_CALCS, ...o.LIB_CALCS], ids = all.map(c => c.id).concat(o.SCORES.map(s => s.id)), plainSum = ["dilution", "percent-solution", "rule-of-six", "conc-builder", "drip-rate", "electrolyte-converter", "glucose-converter", "cr-converter", "urea-converter"];
  for (const i of ids) { const g = o.GUIDE[i]; assert(g && g[1] && (g[0] || plainSum.includes(i)), "guide " + i); assert(!/!!|undefined/.test(g.join(" ")), i); }
  for (const k in o.GUIDE) assert(ids.includes(k), "stray guide " + k);
  for (const c of all) assert(c.formula && c.source, c.id);
}
{ // 2024–2026 reference updates
  const S = o.SCORE_DEFS, h = S.hlh2004, on = k => Object.fromEntries(h.items.slice(0, k).map(i => [i.id, true])); assert.equal(h.items.length, 7); assert(!h.items.some(i => /NK/.test(i.label)));
  assert.match(h.compute(on(5)).verdict, /MET — ≥ 5 of 7/); assert.match(h.compute(on(4)).verdict, /NOT yet/); assert.equal(h.compute(on(7)).max, 7);
  assert.match(S["isth-dic"].items[1].options.map(x => x[1]).join(), /3 × ULN \(2\).*7 × ULN \(3\)/);
  const d = o.LIB_CALCS.find(c => c.id === "dka"), v = { w: 60, g: 45, gu: "mmol", na: 145, cl: 105, b: 18, k: 4.5, bol: 0, hrs: "48", ins: "0.1" }, H = ph => /hyperosmolar state/.test(d.compute(Object.assign({ ph }, v)).lines.join()); assert.deepStrictEqual([H(7.28), H(7.32)], [false, true]);
  const D = x => { const r = d.compute(Object.assign({ w: 20, g: 28, gu: "mmol", ph: 7.12, na: 134, cl: 100, b: 8, k: 4.8, bol: 0, hrs: "48", ins: "0.1" }, x)); return r.lines.join("\n") + "\n" + r.set; };
  assert.match(D({}), /200–400 mL of 0\.9% saline over 20–30 min/); assert.match(D({}), /7% dehydration/); assert.doesNotMatch(D({}), /hold insulin|20–60|brain swelling/);
  assert.match(D({ k: 3.4 }), /hold insulin/); assert.match(D({ k: 3.4 }), /up to 10 mmol\/h/); assert.match(D({ k: 3.4, w: 100 }), /up to 40 mmol\/h/); assert.match(D({ k: 5.5 }), /None until K⁺ is below 5\.5/);
  const M = D({ g: 45, na: 145 }), HH = D({ g: 45, na: 145, ph: 7.35, b: 20 });
  assert.match(M, /hyperosmolar DKA \(mixed\)/); assert.match(M, /400–600 mL/); assert.match(M, /10% dehydration/); assert.match(HH, /0\.5–1 units\/h/); assert.match(HH, /12% dehydration/); assert.match(HH, /\*\*Bolus:\*\* 400 mL/);
  assert.match(o.PATHWAY_CONTENT.dka.treatment, /Hold insulin until 3\.5/); assert.doesNotMatch(JSON.stringify([o.GUIDE.dka, d.source, o.PATHWAY_CONTENT["phosphate-disorders"].sources]), /2022|not open/);
  assert.match(d.source, /Guidelines 2026/); for (const p of ["dka", "euglycemic-dka-hhs", "cerebral-edema-dka"]) if (o.PATHWAY_CONTENT[p]) assert.match(o.PATHWAY_CONTENT[p].sources, /43131056/, p);
  for (const [p, m] of [["hlh-mas", 39046779], ["dic", 40216223], ["pulmonary-embolism", 40423983], ["bronchiolitis", 40685806], ["status-asthmaticus", 40323974], ["tumor-lysis", 40903841], ["ph-crisis", 43018529], ["peds-stroke", 41582814]]) assert(o.PATHWAY_CONTENT[p].sources.includes(m), p);
}
{ // 1.21: CKiD U25, pediatric ROX, PE, PH, stroke, TAXI, dystonia
  const L = id => o.LIB_CALCS.find(c => c.id === id), u = L("egfr-u25"), e = x => u.compute(Object.assign({ unit: "mgdl" }, x)), num = r => +r.headline[1].split(" ")[0];
  assert.equal(num(e({ age: 12, sex: "m", height: 150, scr: 1 })), 59); assert.equal(num(e({ age: 12, sex: "f", height: 150, scr: 1 })), 54); assert.equal(num(e({ age: 20, sex: "m", height: 175, scr: 1 })), 89); assert.equal(num(e({ age: 20, sex: "f", height: 165, scr: 1 })), 68);
  assert.equal(num(e({ age: 5, sex: "m", height: 110, scr: 0.5 })), Math.round(39 * Math.pow(1.008, -7) * 1.1 / 0.5)); assert.equal(num(e({ age: 15, sex: "f", cys: 1 })), Math.round(79.9 * Math.pow(0.974, 3))); assert.equal(num(e({ age: 15, sex: "m", cys: 1 })), 87);
  assert.equal(num(e({ age: 12, sex: "m", height: 150, scr: 88.4, unit: "umol" })), 59); assert.equal(num(e({ age: 12, sex: "m", height: 150, scr: 1, cys: 1 })), Math.round((58.5 + 87.2 * Math.pow(1.011, -3)) / 2));
  assert.match(e({ age: 0.5, sex: "m", height: 60, scr: 0.3 }).headline[1], /1–25/); assert.equal(e({ age: 5, sex: "", height: 100, scr: 1 }), null); assert.equal(e({ age: 5, sex: "m" }), null);
  const x = v => L("rox").compute(Object.assign({ spo2: 95, fio2: 0.4, rr: 50, t: "1", age: 1 }, v)), J = r => r.lines.join("\n");
  assert.equal(x({}).headline[1], "4.75"); assert.equal(x({ fio2: 40 }).headline[1], "4.75"); assert.match(J(x({})), /Below 5\.52/); assert.match(J(x({ rr: 40 })), /Not below 5\.52/); assert.match(J(x({ t: "12" })), /Below 7\.18/); assert.doesNotMatch(J(x({ t: "12", age: 8 })), /7\.18/);
  assert.match(J(x({ hr: 170 })), /ROX-HR 2\.8: \*\*below 3/); assert.doesNotMatch(J(x({})), /4\.88/); assert.match(J(x({ age: 20 })), /Adult/); assert.match(x({ fio2: 0.1 }).headline[1], /Check/); for (const t of ["0", "1", "1.5", "6", "12"]) assert.match(J(x({ t })), /regardless of the index/);
  const P = id => o.PATHWAY_CONTENT[id]; assert.match(P("pulmonary-embolism").treatment, /3 mg\/kg \(max 100 mg\)/); assert.match(P("ph-crisis").treatment, /1–2 ng\/kg\/min/); assert.doesNotMatch(P("ph-crisis").sources, /43018529\. \(Newer/); assert.match(P("peds-stroke").treatment, /aspirin 3–5/); assert.match(P("transfusion").treatment, /No number is agreed/); assert.match(P("status-dystonicus").treatment, /no succinylcholine/i);
  assert.doesNotMatch(JSON.stringify(o.DRUG_CONTENT.sildenafil), /up to 1–2 mg|0\.5–3 mg/);
}
// Cardiac surgery algorithms: every line parses, every page has one, and doses agree with the page
{ const o = require("./load.js"), ids = o.PATHWAYS.filter(p => p.system === "surgery").map(p => p.id), P = o.PATHWAY_CONTENT;
  for (const id of ["postop-lcos", "postop-jet", "postop-pacing", "postop-bleeding", "postop-arrest", "ph-crisis", "chylothorax", "op-btt", "op-norwood", "op-glenn", "op-fontan", "op-switch", "op-coarctation", "op-tof", "op-tapvr"]) assert.equal(P[id].extra[0][0], "algo", id);
  let k = 0; for (const p of o.PATHWAYS) { const x = (P[p.id].extra || []).find(y => y[0] === "algo"); if (!x) continue; k++; const L = x[2].t.trim().split("\n"); assert(x[2].src.length > 20 && L[0][0] === "*" && L[L.length - 1][0] === "=", p.id);
    for (const l of L) { assert("*>!=?%".includes(l[0]), p.id + l); const q = l.slice(1).split("||"); if (l[0] === "?") assert.equal(q.length, 4, p.id + l); else if (l[0] === "%") { assert(q.length >= 3 && q.length <= 5, l); for (const c of q.slice(1)) assert.equal(c.split("|").length, 2, l); } else assert.equal(q.length, 1, l); } }
  for (const p of o.PATHWAYS) for (const m of JSON.stringify(P[p.id]).split("\\n")) if (/^> /.test(m) && m.includes(" | ")) assert(!m.split(" | ")[0].includes(";;"), p.id + m);
  assert(k >= 22); assert(/Henry BM/.test(P["postop-approach"].sources)); for (const id of ids) if (id.startsWith("op-")) assert(P[id].extra.some(x => x[0] === "defect"), id);
  for (const f of o.FIGURES.filter(f => f.id.startsWith("les-"))) assert(/commons\.wikimedia\.org/.test(f.credit) && require("fs").existsSync(__dirname + "/../img/" + f.id + ".webp"), f.id); }
{ const c = require("./load.js").PATHWAY_CONTENT.chylothorax, t = JSON.stringify(c); assert(!/40 mg\/kg\/day/.test(t) && !/100 mg\/dL\)/.test(c.presentation) && /Not above 1 mg\/kg/.test(t)); assert.deepEqual(c.extra.map(x => x[0]), ["algo", "addon", "feeds"]); }
// Fluids: the worked example in Harriet Lane 2026, eTable 11.1 (15 kg, 10%), with and without a 300 mL bolus
{ const o = require("./load.js"), F = o.FLUIDS, near = (a, b) => assert(Math.abs(a - b) < 0.6, a + " vs " + b); let r = F.calc({ w: 15, pct: 10 });
  near(r.m, 52); near(r.a, 146); near(r.b, 99); near(r.d24, 114.6); near(r.d48, 83.3); r = F.calc({ w: 15, pct: 10, bolus: 300 }); near(r.a, 127); near(r.b, 90);
  r = F.calc({ w: 25, ht: 125 }); near(r.day, 1600); near(r.bsa * 100, 93.2); near(r.iwl, 15.5); near(F.calc({ w: 25, ht: 125, loss: "vent" }).iwl, 11.6); near(F.calc({ w: 25, ht: 125, loss: "hot" }).iwl, 19.4);
  assert.equal(F.calc({ w: 120 }).m, 120); assert.equal(F.calc({ w: 5, pct: 5, bolus: 400 }).left, 0); assert.equal(F.compute({}), null); assert.match(F.compute({ w: 10, pct: 40 }).headline[1], /0–20/);
  const c = o.CORE_CALCS.find(x => x.id === "fluids"), t = c.compute({ w: 20, pct: 5 }).table; for (const s of ["1.5 ×", "2 ×", "First 8 h", "48 h", "Insensible"]) assert(t.includes(s), s); assert(!/NaN|undefined/.test(t + JSON.stringify(c.compute({ w: 3 })))); }
// Ventilator drawings: physics of the lung model, one scale, every card draws
{ const o = require("./load.js"), V = o.VENTWAVE, mx = (r, i) => Math.max(...r.d.map(q => q[i])), end = r => r.d[r.d.length - 1], hold = c => V.run({ T: 3, breaths: [{ t: 0.2, mode: "vc", ti: 1, hold: 0.35, vt: 160 }], ...c });
  const at = (r, t) => r.d[Math.round(t / 0.002)], n = hold({}), h = hold({ R: 48 }), s = hold({ C: 7 }); const pl = r => at(r, 1.1)[1], gap = r => mx(r, 1) - pl(r);
  assert(Math.abs(mx(n, 1) - 19.6) < 0.6 && Math.abs(pl(n) - 15.7) < 0.4, "normal " + mx(n, 1) + " " + pl(n)); assert(Math.abs(pl(h) - pl(n)) < 0.5 && gap(h) > 10, "resistance"); assert(pl(s) > 26 && Math.abs(gap(s) - gap(n)) < 0.5, "stiff");
  const c = V.run(V.S.comppc.b), p = V.run(V.S.comppc.ref); assert(mx(c, 3) < 0.55 * mx(p, 3) && Math.abs(mx(c, 1) - mx(p, 1)) < 0.5, "pc"); const lv = V.run(V.S.leak.b); assert(at(lv, 2.6)[3] > 30 && Math.abs(at(lv, 2.6)[2]) < 1, "leak"); const tr = V.run(V.S.trap.b); assert(at(tr, 2.14)[2] < -3, "trap"); assert(at(V.run(V.S.exhold.b), 4)[1] > 9, "hold");
  const keys = V.SETS.flatMap(x => x.k); assert.equal(new Set(keys).size, keys.length); for (const x of V.SETS) assert(!/NaN|undefined|Infinity/.test(V.set(x.k)), x.id);
  for (const k of Object.keys(V.S)) for (const r of [V.S[k].ref, V.S[k].b].filter(Boolean)) { const q = V.run(r); assert(mx(q, 1) <= 41 && mx(q, 3) <= (V.S[k].vm || 250), k + " off the scale " + mx(q, 1) + " " + mx(q, 3)); } for (const k of keys) { const s = V.S[k] || V.PV[k] || V.FV[k], h = V.set([k]); for (const m of s.m) assert(h.includes(">" + m[m.length - 1] + "</text>"), k + m); } { const T = V.set(["res"]), W = V.set(["anatomy"]); assert(/<b>31<\/b><i>from 20/.test(T) && /Peak 31/.test(T) && /Plateau 16/.test(T) && /<b>20<\/b>/.test(W) && /Peak 20/.test(W), "numbers agree"); assert(Math.abs(at(V.run(V.S.trap.ref), 1.12)[2]) < 2, "reference does not trap"); for (const k of Object.keys(V.S)) { const w = V.strip(V.S[k]); for (let i = 1; i < w.parts.length; i++) { const a = end(w.parts[i - 1].r), b = w.parts[i].r.d[0]; assert(Math.abs(a[1] - b[1]) < 1.5 && Math.abs(a[2] - b[2]) < 4 && Math.abs(a[3] - b[3]) < 5, k + " strip does not join"); } }; } { const r = V.run(V.S.prvc.b), q = V.S.prvc.b.breaths.map(b => Math.max(...r.d.filter(e => e[0] >= b.t && e[0] < b.t + 1.2).map(e => e[3]))); assert(Math.max(...q) - Math.min(...q) < 8, "PRVC volume is steady " + q); } console.log("ventilator cards: " + keys.length); }
// ECG: limits by age, every strip on its paper, intervals on the cards are the ones drawn
{ const o = require("./load.js"), E = o.ECGWAVE, N = o.ECGN; for (let i = 0; i < N.R.length; i++) { const r = N.R[i]; assert.equal(r[1], i ? N.R[i - 1][2] : 0); for (const q of r.slice(3)) assert(q[1] < q[0] && q[0] < q[2] && q[4] < q[3] && q[3] < q[5], r[0]); }
  assert.deepEqual([N.at(0.02, "m").hr, N.at(2, "f").pr, N.at(4, null).qrs, N.at(16.5, "m").qtc].map(x => x.join("-")), ["129-192", "78-147", "58-92", "362-449"]); assert(N.at(17, "f").old && N.at(null) === null);
  const keys = E.SETS.flatMap(x => x.k); assert.equal(new Set(keys).size, keys.length); assert.deepEqual([...keys].sort(), Object.keys(E.C).sort());
  for (const k of keys) { const c = E.C[k]; assert(!/NaN|undefined|Infinity/.test(E.draw(k)), k); c.rows.forEach(r => { const h = r.h || 18, b = r.b || (r.h ? Math.round(h * 0.68) : 12); for (let m = 0; m <= r.ms; m += 2) { const y = r.f(m) * 10; assert(y <= b + 0.2 && -y <= h - b + 0.2, k + " off the paper " + y); } });
    for (const m of c.m) assert(m[1] < c.rows[m[0]].ms, k); for (const b of c.br || []) { const n = b[3].match(/^(?:PR |QRS |QT |RR )?(\d+)/); if (n) assert(Math.abs(b[2] - b[1] - n[1]) <= 1, k + " " + b[3]); } if (c.m.length) assert(c.m.length <= c.n.length, k); }
  assert(Math.abs(320 / Math.sqrt(0.6) - 413) < 1 && Math.abs(440 / Math.sqrt(0.75) - 508) < 1); assert(/No adenosine, verapamil, digoxin, beta-blocker or IV amiodarone/.test(E.C.paf.d)); { const ext = (k, i, sg) => { let m = 0; for (let t = 0; t < E.C[k].rows[i].ms; t++) m = Math.max(m, sg * E.C[k].rows[i].f(t) * 10); return m; }, tile = (k, n) => E.C[k].kv.find(q => q[0] === n)[1]; for (const [k, i, sg, n] of [["tca", 1, 1, "R in aVR"], ["myo", 0, 1, "R height"], ["alca", 0, -1, "Q depth"], ["hcm", 0, 1, "R in V5"], ["pompe", 0, 1, "R in V4"], ["brug", 0, 1, "ST elevation"], ["alt", 0, 1, "Tall R"], ["dcm", 0, -1, "S in V1"], ["dcm", 1, 1, "R in V6"]]) assert(Math.abs(ext(k, i, sg) - tile(k, n)) < 0.35, k + " " + n + " drawn " + ext(k, i, sg)); { let q = 0; for (let t = 320; t < 380; t++) q = Math.min(q, E.C.hcm.rows[0].f(t) * 10); assert(Math.abs(q + tile("hcm", "Q depth")) < 0.2, "hcm Q " + q); } assert(Math.abs(tile("lqt", "QTc") - 440 / Math.sqrt(0.75)) < 1 && Math.abs(tile("hypoca", "QTc") - 420 / Math.sqrt(0.72)) < 1 && Math.abs(tile("tdp", "QTc") - 500 / Math.sqrt(0.7)) < 1); } for (const f of o.FIGURES) { const v = f.svg; if (/img\/[\w-]+\.webp/.test(v)) continue; assert(/class="cwa/.test(v), f.id + " not in the shared style"); assert(!/NaN|undefined|="@/.test(v), f.id + " broken drawing"); } { const y = new Set(o.FIGURES.map(f => f.id)); assert.equal(y.size, o.FIGURES.length); }
  console.log("ECG cards:", keys.length);
  // a bulleted card must not get number badges, and every label and badge sits on the paper, apart from the others
  const css = require("fs").readFileSync(__dirname + "/../css/app.css", "utf8"); assert(!/\.vgc li/.test(css) && /\.vgc ol li::before/.test(css));
  for (const k of keys) { const v = E.draw(k), pp = [...v.matchAll(/<rect x="6" y="([\d.]+)" width="328" height="([\d.]+)"/g)].map(m => [+m[1], +m[1] + +m[2]]), b = [];
    for (const m of v.matchAll(/<text x="([\d.]+)" y="([\d.]+)" font-size="11"[^>]*fill:var\(--cw-vein\)"[^>]*>([^<]+)/g)) b.push([+m[1] - m[3].length * 3, +m[1] + m[3].length * 3, +m[2] - 9, +m[2] + 1, m[3]]);
    for (const m of v.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)) b.push([+m[1] - 7, +m[1] + 7, +m[2] - 7, +m[2] + 7, "badge"]);
    b.forEach((x, i) => { assert(pp.some(p => x[2] >= p[0] - 1 && x[3] <= p[1] + 1) && x[0] >= 5 && x[1] <= 336, k + " outside the paper: " + x[4]); b.slice(0, i).forEach(y => assert(!(x[0] < y[1] && x[1] > y[0] && x[2] < y[3] && x[3] > y[2]), k + " overlap: " + x[4] + " / " + y[4])); }); } }
// Arterial line: the traces do what the words say
{ const o = require("./load.js"), A = o.ARTWAVE, keys = A.SETS.flatMap(x => x.k), q = k => A.data(k).map(A.nums), pp = x => x[0] - x[1]; assert.equal(new Set(keys).size, Object.keys(A.C).length);
  for (const k of keys) { assert(!/NaN|undefined|Infinity/.test(A.draw(k)), k); if (k !== "flush") for (const x of q(k)) assert(x[0] <= 150 && x[1] >= 0, k + x); for (const m of A.C[k].m) assert(m[1] < A.C[k].p[m[0]][1], k); }
  let [n, x] = q("over"); assert(x[0] < n[0] - 8 && x[1] > n[1] + 5 && Math.abs(x[2] - n[2]) < 2, "over"); [n, x] = q("under"); assert(x[0] > n[0] + 12 && x[1] < n[1] - 3 && Math.abs(x[2] - n[2]) < 2, "under"); [n, x] = q("level"); assert(x.every((v, i) => v - n[i] === 15)); [n, x] = q("distal"); assert(x[0] > n[0] + 5 && x[1] < n[1] && Math.abs(x[2] - n[2]) < 5, "distal " + n + " " + x);
  [n, x] = q("dilate"); assert(x[1] < n[1] - 15); [n, x] = q("constrict"); assert(pp(x) < pp(n) - 10 && x[1] > n[1]); [n, x] = q("empty"); assert(pp(x) < pp(n) - 10); [n, x] = q("runoff"); assert(pp(x) > 80 && x[1] < 45); console.log("arterial cards:", keys.length); }
{ const H = require("./load.js").HFWAVE, B = { mp: 24, dp: 50, hz: 10, T: 1 }, r = o => H.run({ ...B, ...o }), b = r({}), v = o => H.vt(r(o)), keys = H.SETS.flatMap(x => x.k), sw = (x, i) => H.ext(x, i)[1] - H.ext(x, i)[0];
  assert.equal(new Set(keys).size, Object.keys(H.C).length); for (const k of keys) { const s = H.draw(k); assert(!/NaN|undefined|Infinity/.test(s), k); for (const m of H.C[k].m) assert(s.includes(">" + m + "</text>"), k + m); assert(H.C[k].m.length === 0 || H.C[k].m.length === H.C[k].n.length, k); }
  assert(H.vt(b) / H.KG > 1 && v({ hz: 5 }) / H.KG < 4, "1-3 mL/kg"); assert(Math.abs(H.mean(b, 1) - 24) < 0.2 && Math.abs(H.mean(r({ it: 0.5 }), 1) - 24) < 0.2, "mean"); assert(Math.abs(sw(b, 1) - 50) < 1);
  assert(v({ hz: 5 }) > H.vt(b) && H.vt(b) > v({ hz: 15 })); assert(H.co2(b, r({ hz: 5 })) > 1.6 && H.co2(b, r({ hz: 15 })) < 0.8); assert(v({ dp: 80 }) > H.vt(b) * 1.2); assert(v({ R1: 40, R2: 120 }) < H.vt(b) * 0.5);
  assert(Math.abs(v({ mp: 30 }) - H.vt(b)) < 1 && H.mean(r({ mp: 30 }), 3) > H.mean(b, 3) + 30); assert(v({ it: 0.5 }) > H.vt(b) && H.mean(r({ it: 0.5 }), 5) > H.mean(b, 5) + 0.5); assert(sw(b, 1) > sw(b, 4) && sw(b, 4) > sw(b, 5) && sw(b, 5) < 6); const s = H.stair(); assert(s.close && s.set === s.close + 4); console.log("HFOV cards:", keys.length); }
{ const a = require("fs").readFileSync(__dirname + "/../js/app.js", "utf8"), f = new Function(a.match(/  function phone\(L, at\) \{[\s\S]*?\n  \}/)[0] + ";return phone")(); assert.equal(f(["| Problem | Think of this cause | Do this first of all |", "| a | b | c |"], 0), " cds"); assert.equal(f(["| Weight | Hz |"], 0), ""); assert.equal(f(["| Item | A very long line of words to read |"], 0), " fit"); }
{ const o = require("./load.js"), Z = o.CIRCWAVE, keys = Z.SETS.flatMap(x => x.k), e = k => Z.eval(Z.C[k]), up = (a, b, f) => a[f] > b[f] + 10, dn = (a, b, f) => a[f] < b[f] - 10; assert.equal(new Set(keys).size, Object.keys(Z.C).length);
  for (const k of keys) { const s = Z.draw(k); assert(!/NaN|undefined|Infinity/.test(s), k); assert.equal(Z.C[k].m.length, Z.C[k].n.length, k); for (const m of Z.C[k].m) assert(s.includes(">" + m + "</text>"), k + m); }
  for (const [n0, p] of [["vv", "vv"], ["va", "va"]]) { const b = e(n0); let a = e(p + "drain"); assert(dn(a, b, "p1") && dn(a, b, "p2") && dn(a, b, "p3") && a.dp < b.dp && a.flow < b.flow, p + " drain"); a = e(p + "ret"); assert(up(a, b, "p1") && up(a, b, "p2") && up(a, b, "p3") && a.dp < b.dp && a.flow < b.flow, p + " return"); a = e(p + "clot"); assert(up(a, b, "p1") && up(a, b, "p2") && dn(a, b, "p3") && up(a, b, "dp") && a.flow < b.flow, p + " clot"); a = e(p + "pump"); assert(up(a, b, "p1") && dn(a, b, "p2") && dn(a, b, "p3")); }
  assert(e("vvpump").flow === 0 && e("vapump").flow < 0, "backflow only on VA"); assert(e("vahigh").map > 80 && e("varet").map < 50 && e("vavaso").map < 45 && e("vavaso").flow >= 2); let c = Z.ck({}); assert.deepEqual([c.a, c.f, c.r, c.e, c.t, c.d], [-80, 150, 80, 15, 100, 70]); c = Z.ck({ Rr: 250 }); assert(c.d === 70 && c.t === 100 && c.f === 320); c = Z.ck({ T: 270 }); assert(c.d === 70 && c.f === 150 && c.e === -155);
  const go = (id, v) => { const r = o.LIB_CALCS.find(x => x.id === id).compute(v); return r.headline[1] + " " + r.lines.join(" "); }, b = { b1: -40, b2: 180, b3: 155 };
  for (const [k, w] of [["drain", "Drainage insufficiency"], ["ret", "Return-limb"], ["clot", "Oxygenator thrombosis"], ["pump", "Pump failure"]]) for (const m of ["vv", "va"]) { const r = e(m + k), z = go("ecmo-press", { mode: m, p1: r.p1, p2: Math.max(r.p2, r.p3), p3: r.p3, ...b }); assert(z.startsWith(w), m + k + z); } assert(/^No clear/.test(go("ecmo-press", { mode: "vv", p1: -40, p2: 180, p3: 155, ...b })));
  const p = (f, r, e2) => go("ckrt-press", { f, r, e: e2, t0: 100, d0: 70 }); assert(/^Clotting.*250.*220/.test(p(300, 80, -60)) && /^Clogging/.test(p(150, 80, -155)) && /^Obstruction distal/.test(p(320, 250, 185)) && /^Possible disconnection/.test(p(75, 5, -60)) && /^Filter stable/.test(p(150, 80, 15))); assert(/170 mmHg.*120 mmHg/.test(p(200, 80, -30)));
  const T = id => JSON.stringify(o.PATHWAY_CONTENT[id]); assert(/ELSO does not require a clamp/.test(T("ecmo-vv")) && !/does not require a clamp/.test(T("ecmo-va")) && !/below 200 on 100/.test(T("ecmo-vv"))); console.log("circuit cards:", keys.length); }
{ const o = require("./load.js"), Z = o.CKRTWAVE, K = o.CKRTK, keys = Z.SETS.flatMap(x => x.k), near = (a, b, d = 0.05) => assert(Math.abs(a - b) < d, a + " vs " + b); assert.equal(new Set(keys).size, Object.keys(Z.C).length);
  for (const k of keys) assert(!/NaN|undefined|Infinity/.test(Z.draw(k)), k);
  // by hand: plasma 60 x 60 x 0.6 = 2160; 600/2740, 600/2450, 600/2160
  const b = { qb: 60, hct: 40, uf: 20 }, pre = K({ ...b, pre: 580 }), both = K({ ...b, pre: 290, post: 290 }), post = K({ ...b, post: 580 }), hd = K({ ...b, dial: 580 }); near(pre.ff, 21.9); near(both.ff, 24.49); near(post.ff, 27.78); near(hd.ff, 0.93); near(pre.real, 472.99); near(both.real, 528.98); near(post.real, 600); for (const r of [pre, both, post, hd]) { assert.equal(r.eff, 600); near(r.h3, 1440 / 3580 * 100); }
  near(post.h2, 1440 / 3000 * 100); const c = K({ ...b, pre: 100, post: 100, cit: 90, ca: 36 }); near(c.ff, 346 / 2350 * 100); near(c.eff, 346); // citrate and calcium leave through the filter
  const calc = o.LIB_CALCS.find(x => x.id === "ckrt"), d = {}; calc.fields.forEach(f => { d[f.id] = f.def; }); const go = v => { const r = calc.compute({ ...d, w: 20, hct: 40, bf: 3, ac: "n", mode: "h", ...v }); return r && [r.headline.join(" "), r.set, r.lines.join(" "), r.table].join(" "); };
  assert.equal(d.site, "both"); assert(/before\*\* the filter \| 290 mL.*after\*\* the filter \| 290 mL/s.test(go({}))); assert(/before\*\* the filter \| 406 mL.*after\*\* the filter \| 174 mL/s.test(go({ split: 70 }))); assert(/Too high.*at least 45%.*70 mL\/min/s.test(go({ site: "post" }))); assert(/24%, near the limit/.test(go({})));
  const own = go({ how: "r", qb: 60, pre: 290, post: 290 }); assert(/^Effluent dose 30/.test(own) && /24%/.test(own)); assert(!/before\*\* the filter/.test(go({ mode: "hd" }))); assert(/add 126 mL\/h/.test(go({ ac: "c" }))); assert(/^Not feasible/.test(go({ how: "r", qb: 20, pre: 0, post: 900 }))); assert(/^Check Share/.test(go({ split: 120 }))); assert.equal(go({ w: 0 }), null); assert.equal(go({ how: "r", pre: -5 }), null);
  for (const w of [2.5, 5, 10, 20, 40, 80]) for (const mode of ["d", "h", "hd"]) for (const site of ["both", "pre", "post"]) for (const ac of ["c", "h", "n"]) for (const how of ["d", "r"]) { const s = go({ w, mode, site, ac, how, bf: 5 }); assert(s && !/NaN|undefined|Infinity|-\d/.test(s.replace(/[A-Z]{2,}-\w/g, "")), [w, mode, site, ac, how] + s); } }
{ const o = require("./load.js"), Z = o.PLEXWAVE, keys = Z.SETS.flatMap(x => x.k); assert.equal(new Set(keys).size, Object.keys(Z.C).length);
  for (const k of keys) { const s = Z.draw(k); assert(!/NaN|undefined|Infinity/.test(s), k); if (Z.C[k].m.length) assert.equal(Z.C[k].m.length, Z.C[k].n.length, k); for (const m of Z.C[k].m) assert(s.includes(">" + m + "</text>"), k + m); }
  let p = Z.px(); assert.deepEqual([p.f, p.r, p.t, p.e], [110, 70, 45, 45]); p = Z.px(Z.C.pxt.o); assert(p.t > 100 && p.f === 110 && p.e < 0); p = Z.px(Z.C.pxr.o); assert(p.f === 270 && p.t === 45);
  const c = id => o.LIB_CALCS.find(x => x.id === id), b = { w: 20, hct: 30, x: "1", fl: "a", tech: "c", set: 180, bf: 3, h: 2 }, go = v => { const r = c("plex").compute({ ...b, ...v }); return r.headline[1] + " " + r.lines.join(" ") + " " + r.set; };
  assert(/^980 mL.*63%.*13%.*red blood cells or albumin.*490 mL\/h.*19%.*980 mL\*\* over 2 h.*3\.9 × 250.*60 mL\/min.*4 mL\/min.*9\.8 mL/s.test(go({}))); assert(/^1,470 mL.*78%/.test(go({ x: "1.5" }))); assert(/with plasma \| 980 mL.*7\.8 mL in total/s.test(go({ fl: "p" }))); assert(/albumin 5% \| 653 mL.*with plasma \| 327 mL/s.test(go({ fl: "m" })));
  assert(/51%.*red blood cells, and do not return them/.test(go({ w: 5 }))); assert(/^208 mL/.test(go({ w: 4, hct: 35 }))); const s = go({ tech: "f", h: 1, bf: 2 }); assert(/58%.*Excessive.*at least 2 h/.test(s)); assert(/Within machine capacity/.test(go({ tech: "f", h: 2 }))); assert(/kept at 120/.test(go({ w: 50 }))); assert.equal(c("plex").compute({ ...b, w: 0 }), null); assert.equal(c("plex").compute({ ...b, hct: 80 }).headline[0], "Check");
  const k = (t, mk) => { const r = o.PLEXK.run(o.PLEXK.T[t], 1, 5, 48, mk); return r[r.length - 1][1]; }; assert(k("igm") < k("igg") && k("igg", 1) > k("igg") && Math.abs(o.PLEXK.run(o.PLEXK.T.igg, 1, 1, 24)[1][1] - Math.exp(-1)) < 1e-9);
  const T = o.PATHWAY_CONTENT["plasma-exchange"]; assert(/ANCA vasculitis \| \*\*III\./.test(T.extra[0][2]) && /TTP \| \*\*I\./.test(T.extra[0][2])); assert(!/@S/.test(JSON.stringify(T))); console.log("plasma exchange cards:", keys.length); }
{ const o = require("./load.js"), ids = {}; for (const [m, M] of Object.entries({ ECGWAVE: o.ECGWAVE, ARTWAVE: o.ARTWAVE, HFWAVE: o.HFWAVE, CIRCWAVE: o.CIRCWAVE, PLEXWAVE: o.PLEXWAVE, CKRTWAVE: o.CKRTWAVE, PDWAVE: o.PDWAVE, ACSWAVE: o.ACSWAVE, CAREWAVE: o.CAREWAVE, SEDWAVE: o.SEDWAVE, PNDWAVE: o.PNDWAVE })) for (const s of M.SETS) for (const k of s.k) for (const [, id] of M.draw(k).matchAll(/ id="([^"]+)"/g)) { assert(!ids[id], "id " + id + " in " + ids[id] + " and " + m + "." + k); ids[id] = m + "." + k; } }
{ // abdominal compartment syndrome: pediatric limits, unit change, perfusion pressure, saline
  const o = require("./load.js"), c = o.LIB_CALCS.find(c => c.id === "iap"), go = v => c.compute(Object.assign({ u: "mm", o: "n" }, v)), T = r => r.lines.join(" ");
  for (const [p, g] of [[4, ""], [10, ""], [10.4, ""], [11, "I"], [12, "I"], [13, "II"], [15, "II"], [16, "III"], [19, "III"], [20, "IV"], [35, "IV"]]) assert.equal(go({ p }).headline.join("|"), (g ? "Intra-abdominal hypertension, grade " + g : "Not elevated") + "|" + Math.round(p) + " mmHg");
  assert.equal(go({ p: 11, o: "y" }).headline[0], "Compartment syndrome"); assert.equal(go({ p: 10, o: "y" }).headline[0], "Not elevated"); assert.equal(go({ p: 20.4, u: "cm" }).headline[1], "15 mmHg");
  let r = go({ p: 20, map: 65, age: 8, w: 30, o: "y" }); assert(/APP 45 mmHg/.test(T(r)) && /50–60 or more/.test(T(r)) && /Below target/.test(T(r)) && /reading: 25 mL/.test(T(r)));
  assert(/reading: 3 mL/.test(T(go({ p: 8, w: 1.2 }))) && /reading: 7 mL/.test(T(go({ p: 8, w: 7 }))) && /: 35 or more/.test(T(go({ p: 12, map: 50, age: 0.3 }))) && /adult thresholds/.test(T(go({ p: 12, age: 19 }))));
  assert(go({}) === null && go({ p: -1 }) === null && go({ p: 90 }).headline[0] === "Check"); assert.equal(go({ p: 0 }).headline[1], "0 mmHg");
  const Z = o.ACSWAVE, keys = Z.SETS.flatMap(x => x.k); assert(new Set(keys).size === Object.keys(Z.C).length); for (const k of keys) { const s = Z.draw(k); assert(!/NaN|undefined|Infinity/.test(s), k); for (const m of Z.C[k].m) assert(s.includes(">" + m + "</text>"), k + m); if (Z.C[k].m.length) assert(Z.C[k].m.length === Z.C[k].n.length, k); }
  assert(!/@S/.test(JSON.stringify(o.PATHWAY_CONTENT["abdominal-compartment"]))); console.log("abdominal compartment cards:", keys.length); }
{ const o = require("./load.js"), L = eval("(" + require("fs").readFileSync(__dirname + "/../js/app.js", "utf8").match(/var LINKS = (\{[\s\S]*?\});/)[1] + ")"); for (const k in L) for (const x of [["p", k], ...L[k].map(l => l.split(":"))]) if (x[0] === "p") assert(o.PATHWAYS.some(p => p.id === x[1]), "link to missing chapter " + x[1]); }
{ // version 1.34: sedation plan, scores, figures
  const o = require("./load.js"), c = o.LIB_CALCS.find(x => x.id === "sedation-plan"), go = v => c.compute({ w: 12, a: 2, r: "ket", red: "1", mt: "l", ...v }), all = v => { const r = go(v); return r.headline.join(" ") + "\n" + (r.set || "") + "\n" + r.lines.join(" "); };
  assert.equal(go({}).headline[1], "12 mg"); assert(/Repeat ketamine\*\* \| \*\*6 mg/.test(all()) && /0\.24 mg/.test(all()) && /1\.2 mL of 100 mcg/.test(all())); assert.equal(go({ red: "0.5" }).headline[1], "6 mg"); assert(/\*\*18 mg\*\*, IV/.test(all({ red: "0.5" })));
  assert(/contraindicated under 3 months/.test(all({ a: 0.2, w: 5 })) && /starts at 6 months/.test(all({ a: 0.4, w: 6, r: "mf" }))); assert(/17 mg in total, reduced 30%/.test(all({ a: 0.3, w: 6 })));
  assert.equal(go({ w: 100, a: 16, r: "mf" }).headline[1], "2 mg"); assert.equal(go({ w: 100, a: 16, r: "mo" }).headline[1], "20 mg"); assert.equal(go({ w: 100, a: 16, r: "mn" }).headline[1], "10 mg"); assert(/3\.6–11 mL\/h/.test(all({ r: "pro" })) && /3–6 mL\/h/.test(all({ r: "dv" })) && /6 mL of 4 mcg/.test(all({ r: "mf" })) && /2\.5 mL of 40 mcg/.test(all({ w: 60, a: 14, r: "mf" })));
  assert(/Fasting not met/.test(all({ cl: 1 })) && /Fasting not met/.test(all({ cl: 3, mt: "b", mh: 7 })) && /Fasting met/.test(all({ cl: 2, mt: "h", mh: 4 }))); assert.equal(go({ w: null }), null);
  for (const r of ["ket", "kim", "kp", "mf", "pro", "dn", "dv", "mn", "mo"]) for (const [w, a] of [[4, 0.5], [12, 2], [30, 9], [90, 17]]) assert(!/NaN|undefined|Infinity/.test(all({ r, w, a })), r);
  const A = o.SCORE_DEFS.aldrete.compute; assert(A({ a: 2, r: 2, c: 2, k: 2, o: 1 }).total === 9 && /threshold met/.test(A({ a: 2, r: 2, c: 2, k: 2, o: 1 }).verdict) && /scores 0/.test(A({ a: 2, r: 0, c: 2, k: 2, o: 2 }).verdict)); assert(/Moderate/.test(o.SCORE_DEFS.umss.compute({ u: 2 }).verdict));
  for (const s of o.SEDWAVE.SETS) for (const k of s.k) assert(!/NaN|undefined|Infinity/.test(o.SEDWAVE.draw(k)), k); }
{ // version 1.32: arrest facts, oxygen model, liver and thyroid scores, new chapters
  const o = require("./load.js"), fs = require("fs"), C = id => o.PATHWAY_CONTENT[id], SD = o.SCORE_DEFS;
  for (const id of ["mediastinal-mass", "cord-compression", "clabsi", "vap", "cauti", "ssi", "c-difficile", "hypothyroid-infant", "thyroid-storm", "anaphylaxis", "procedural-sedation"]) { const c = C(id); assert(c, id); for (const k of ["presentation", "differentials", "investigations", "treatment", "escalation", "pitfalls", "sources"]) assert(c[k] && c[k].length > 100, id + " " + k); assert(c.extra.length >= 4 && c.extra.some(x => x[0] === "algo"), id + " algo"); assert.equal(new Set(c.extra.map(x => x[0])).size, c.extra.length); assert(!/undefined|@S/.test(JSON.stringify(c)), id); }
  assert(!C("oncologic-emergencies") && !o.PATHWAYS.some(p => p.id === "oncologic-emergencies"));
  assert.equal(o.PATHWAYS.length, new Set(o.PATHWAYS.map(p => p.id)).size);
  const b = v => SD["burch-wartofsky"].compute(Object.assign({ t: 0, cns: 0, gi: 0, hr: 0, hf: 0, af: 0, pr: 0 }, v));
  assert.equal(b({ t: 30, cns: 30, gi: 20, hr: 25, hf: 15, af: 10, pr: 10 }).total, 140); assert(/Impending/.test(b({ hr: 25 }).verdict) && /unlikely/.test(b({ hr: 20 }).verdict) && /treat immediately/.test(b({ t: 20, hr: 25 }).verdict) && /Impending/.test(b({ t: 20, hr: 20 }).verdict));
  const k = v => /^MET/.test(SD["kings-college"].compute(Object.assign({ cause: 2, inr: 0 }, v)).verdict);
  assert(k({ inr: 2 }) && !k({ inr: 1, age: 1 }) && k({ inr: 1, age: 1, bad: 1 }) && !k({ ph: 1 }) && k({ cause: 1, ph: 1 }) && !k({ cause: 1, inr: 2, cr: 1 }) && k({ cause: 1, inr: 2, cr: 1, he: 1 }) && !k({ cause: 1, inr: 2 }));
  const K = o.O2K; for (const w of [3, 10, 20, 40, 70]) { let p = 0.2; for (let l = 0.5; l <= 6; l += 0.5) { const f = K.nc(w, l); assert(f >= p - 1e-9 && f <= 1 && f >= 0.21, w + " " + l + " " + f); p = f; } }
  assert(Math.abs(K.nc(40, 1) - 0.24) < 0.011 && K.nc(3, 1) > K.nc(10, 1) && K.nc(10, 1) > K.nc(20, 1));
  // a section id is also a class name: it must not be one the app styles as a layout of its own
  { const css = fs.readFileSync(__dirname + "/../css/app.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, ""), OK = ["steps", "cases", "off"]; for (const p of o.PATHWAYS) for (const x of C(p.id).extra || []) assert(OK.includes(x[0]) || !new RegExp("\\." + x[0] + "(?![\\w-])").test(css), p.id + " section id is a style name: " + x[0]); }
  // the arrest log: facts are worked out from the events alone
  const AR = require("./load.js").ARREST, run = (log, t) => AR.facts(log, t), at = (s, k, v) => ({ t: s * 1000, k, v });
  let f = run([at(0, "start"), at(10, "rhythm", "vf"), at(20, "shock"), at(140, "pause"), at(150, "rhythm", "vf"), at(152, "shock"), at(155, "resume"), at(160, "epi"), at(300, "rosc")], 400000);
  assert(f.shocks === 2 && f.epi === 1 && f.first === "vf" && f.pauses === 1 && f.longest === 15 && f.arrest === 300 && f.ccf === 95 && !f.wait && f.epiAt === 160000);
  f = run([at(0, "start"), at(30, "rhythm", "pvt")], 60000); assert(f.wait && f.kind === "s" && f.arrest === 60 && f.shocks === 0);
  f = run([at(0, "start"), at(60, "rosc"), at(100, "rearrest")], 130000); assert.equal(f.arrest, 90);
  console.log("version 1.32 checks: ok"); }
console.log("total:", n, "assertions");
{ // version 1.35: weaning plan, scores, five chapters
  const o = require("./load.js"), c = o.LIB_CALCS.find(x => x.id === "wean-plan"), go = v => c.compute({ w: 10, a: 1, d: 12, op: "fent", or: 2, oe: "meth", rk: "std", st: "auto", ...v }), all = v => { const r = go(v); return r.headline.join(" ") + "\n" + (r.set || "") + "\n" + r.lines.join(" "); };
  // 2 mcg/kg/h x 10 kg x 24 h = 0.48 mg/day; x 2.5 = 1.2 mg/day; 0.4 mg every 8 h. Midazolam 0.1 x 10 x 24 / 8 / 4 = 0.75 mg.
  assert.equal(go({}).headline[1], "0.4 mg every 8 h"); assert.equal(go({ rk: "low" }).headline[1], "0.16 mg every 8 h"); assert.match(all({ mr: 0.1 }), /Lorazepam\*\* \| \*\*0\.75 mg/); assert.equal(go({ op: "morph", or: 30 }).headline[1], "0.6 mg every 8 h"); assert.equal(go({ op: "morph", or: 30, oe: "mpo" }).headline[1], "2.4 mg every 4 h");
  assert.equal(go({ op: "none", dr: 0.8 }).headline[1], "20 mcg every 6 h"); assert.equal(go({ op: "none", dr: 1.2 }).headline[1], "40 mcg every 6 h"); assert.equal(go({ w: 70, a: 15, op: "none", dr: 1.2 }).headline[1], "100 mcg every 6 h");
  assert.equal(go({ w: 10, or: 15 }).headline[1], "1 mg every 8 h"); assert.match(all({ or: 15 }), /Starting limit applied to methadone/); assert.equal(go({ w: 120, a: 16, or: 10 }).headline[1], "10 mg every 8 h"); assert.match(all({ w: 100, a: 16, mr: 0.3 }), /Lorazepam\*\* \| \*\*2 mg/);
  assert.match(all({ d: 4 }), /20% daily/); assert.match(all({ d: 2 }), /50%, then stop/); assert.match(all({ a: 0.05 }), /neonatal protocol/); assert.match(all({ oe: "mpo" }), /converted to methadone/); assert.match(all({ op: "morph", or: 0.03 }), /not in mg/); assert.equal(go({ op: "none" }), null); assert.equal(go({ w: null }), null);
  // two classes are never reduced on one day
  for (const d of [8, 20]) { const t = go({ d, mr: 0.1 }).set.split("\n").filter(l => /^> \*\*\d+\*\* \| Day/.test(l)); assert.equal(t.length, d === 8 ? 5 : 10); const days = t.join(" ").match(/Day \d+/g); assert.equal(new Set(days).size, days.length); }
  const D = o.SCORE_DEFS; assert.match(D.pcam.compute({ r: 2, f1: 1, f2: 1, f4: 0 }).verdict, /present, hypoactive/); assert.match(D.pcam.compute({ r: 0, f1: 1, f2: 1, f4: 0 }).verdict, /not present/); assert.match(D.pcam.compute({ r: 0, f1: 1, f2: 1, f4: 1 }).verdict, /^Delirium present/); assert.match(D.pcam.compute({ r: 1, f1: 1, f2: 0, f4: 1 }).verdict, /not present/); assert.match(D.pcam.compute({ r: 3 }).verdict, /Cannot/);
  assert.equal(D.sos.items.length, 15); for (let i = -3; i < 3; i++) assert(D.sbs.compute({ s: i }).lines[0]); for (let i = -5; i < 5; i++) assert(/RASS/.test(D.rass.compute({ s: i }).verdict)); assert.match(D.wat1.items.find(x => x.id === "yawning").label, /2 or more/);
  for (const id of ["analgesia", "sedation-delirium", "neuromuscular-blockade", "withdrawal-weaning", "delirium"]) { const p = o.PATHWAY_CONTENT[id]; assert.equal(o.PATHWAYS.filter(x => x.id === id).length, 1); assert(p.extra.length >= 5 && p.extra.some(x => x[0] === "algo"), id); for (const k of ["presentation", "differentials", "investigations", "treatment", "escalation", "pitfalls", "sources"]) assert(p[k].length > 100, id + k); assert(!/undefined/.test(JSON.stringify(p))); }
  for (const s of o.PNDWAVE.SETS) for (const k of s.k) assert(!/NaN|undefined|Infinity/.test(o.PNDWAVE.draw(k)), k);
  console.log("version 1.35 checks: ok"); }
{ // 1.36: every chapter has an algorithm, and every number in it stands on the same page (500 and 1,000 mL are the site-wide crystalloid caps)
  const o = require("./load.js"), n = s => s.replace(/(\d),(?=\d{3})/g, "$1"), num = s => n(s).match(/\d+(?:\.\d+)?/g) || []; let k = 0;
  for (const p of o.PATHWAYS) { const c = o.PATHWAY_CONTENT[p.id], all = c.extra.filter(x => x[0] === "algo"); assert.equal(all.length, 1, p.id); const a = all[0][2]; for (const l of a.t.trim().split("\n")) if (!"?%".includes(l[0])) assert(!l.includes(";;"), p.id + l); assert(!/\b(film|shadow|drowsy|suxamethonium)\b/i.test(a.t), p.id);
    if (!/^the treatment/.test(a.src)) continue; k++;
    const page = new Set(num(JSON.stringify([c.treatment, c.escalation, c.presentation, c.investigations, c.differentials, c.pitfalls, c.extra.filter(x => x[0] !== "algo"), o.DEPTH[p.id], String(o.PATH_LIMITS[p.id] || "").split(/[ ,]+/).map(q => o.LIMITS[q])])));
    for (const l of a.t.split("\n")) if (l[0] === "?") assert(l.split("||")[3].trim().length < 9, p.id + l); // long labels crowd the arrow
    for (const m of n(a.t).replace(/\(max (500|1000) mL\)/g, "").matchAll(/(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))? ?(mg|mcg|g|mL|units?|milliunits|mmol|J|mmHg|cmH₂O)\b/g)) for (const v of [m[1], m[2]]) if (v) assert(page.has(v), p.id + ": " + m[0]); }
  assert(k >= 143); assert(!/cling radiograph|uxamethonium,/.test(JSON.stringify(o.PATHWAY_CONTENT))); console.log("version 1.36 checks: ok, " + o.PATHWAYS.length + " chapters with an algorithm");
}
{ // 1.36.1: an infusion is started, or asked about, before any step changes its rate
  const o = require("./load.js"); for (const p of o.PATHWAYS) { const t = o.PATHWAY_CONTENT[p.id].extra.find(x => x[0] === "algo")[2].t, m = t.search(/\b(increase|reduce|pause)[^.;|\n]{0,25}\binfusion/i); if (m < 0) continue; assert(/running|\bstart|\d[^|\n]{0,8}(mcg|mg|units?|mL)\/kg\/(min|h)|infusion/i.test(t.slice(0, m)), p.id + ": rate change before the start"); }
  const A = i => o.PATHWAY_CONTENT[i].extra.find(x => x[0] === "algo")[2].t; for (const i of ["analgesia", "sedation-delirium"]) { const t = A(i); assert(t.indexOf("running?") > 0 && t.indexOf("running?") < t.search(/increase the/i), i); } assert(/\[0-0\.5\] First opioid bolus under 6 months/.test(A("analgesia"))); console.log("version 1.36.1 checks: ok");
}
{ // 1.37: doses for the youngest, one line per age, warnings printed as written, ICP tiers of the guideline
  const o = require("./load.js"), fs = require("fs"), D = o.Dose, app = fs.readFileSync(__dirname + "/../js/app.js", "utf8"), G = "10% dextrose 5 mL/kg IV (0.5 g/kg, max 250 mL)", M = "morphine 0.1 mg/kg IV (max 10 mg)";
  assert(/2 mL\/kg/.test(D.forAge(G, 0.03)) && !/5 mL\/kg/.test(D.forAge(G, 0.03))); assert.strictEqual(D.forAge(G, 2), G); assert(/0\.025–0\.05 mg\/kg/.test(D.forAge(M, 0.2)) && !/0\.1 mg/.test(D.forAge(M, 0.2))); assert.strictEqual(D.forAge(M, 5), M);
  const A = i => o.PATHWAY_CONTENT[i].extra.find(x => x[0] === "algo")[2].t; for (const i of ["meningitis", "febrile-infant", "foreign-body", "status-epilepticus"]) assert(/\|\| ?\[[\d.]*-[\d.]*\] /.test(A(i)), i + " has no age tag");
  assert(!/<b>Avoid<\/b>/.test(fs.readFileSync(__dirname + "/../js/ecgwave.js", "utf8")), "a warning label must not negate the sentence");
  assert(!/tier 3|third tier/i.test(JSON.stringify(o.PATHWAY_CONTENT["severe-tbi"]))); assert(o.PATHWAYS.length === 192);
  const ids = new Set([...o.PATHWAYS.map(p => "p:" + p.id), ...[...o.CORE_CALCS, ...o.LIB_CALCS].map(c => "c:" + c.id), ...o.SCORES.map(s => "s:" + s.id)]); for (const m of app.match(/var LINKS = \{[\s\S]*?\};/)[0].matchAll(/"([pcs]:[\w-]+)"/g)) assert(ids.has(m[1]), "broken link " + m[1]);
  console.log("version 1.37 checks: ok");
}
{ // 1.37.1: the Sources part holds references only; pitfalls, next steps and links are read while acting
  const a = require("fs").readFileSync(__dirname + "/../js/app.js", "utf8"); assert(/if \(k === "sources"\) return "src"; if \(\["next", "pitfalls", "related"\]\.indexOf\(k\) > -1\) return "act"/.test(a)); assert.strictEqual((a.match(/return "src"/g) || []).length, 1); console.log("version 1.37.1 checks: ok");
}

{ // 1.38: arrest decisions, input safety, one drug structure, evidence, atlas, boards
  const assert = require("assert"), G = require("./load.js"), AR = G.ARREST, K = Object.keys(AR.RH), at = (s, k, v) => ({ t: s * 1000, k, v }), app = require("fs").readFileSync(__dirname + "/../js/app.js", "utf8"), cb = require("fs").readFileSync(__dirname + "/../js/codeblue.js", "utf8");
  // every rhythm to every rhythm: the shock follows the latest rhythm only, whatever happened before
  for (const a of K) for (const b of K) for (const shocked of [0, 1]) for (const epi of [0, 1]) {
    const L = [at(0, "start"), at(20, "rhythm", a)]; if (shocked) L.push(at(25, "shock")); if (epi) L.push(at(30, "epi")); L.push(at(145, "rhythm", b)); const f = AR.facts(L, 146000), n = AR.next(f, 146000, () => "24 J"), g = AR.guard("shock", f, 146000), s = AR.shockable(b);
    assert.equal(f.kind, s ? "s" : "n"); assert.equal(f.wait, s, a + ">" + b); if (s) { assert.equal(n.a, "shock"); assert.equal(g, null); } else { assert.notEqual(n.a, "shock", a + ">" + b); assert(!/shock now/i.test(n.txt)); assert(/not shockable/.test(g.t)); assert(AR.guard("m-amio", f, 146000)); assert.equal(n.a, epi ? "pause" : "epi", a + ">" + b + epi); }
  }
  const seq = (L, t) => { const f = AR.facts(L, t * 1000); return [f, AR.next(f, t * 1000, n => "E" + n), a => AR.guard(a, f, t * 1000)]; };
  let [f, n, g] = seq([at(0, "start")], 5); assert.equal(n.a, "rhythm"); assert(/No rhythm/.test(g("shock").t));
  // refractory VF: shock, shock, epinephrine, shock, amiodarone
  const vf = [at(0, "start"), at(10, "rhythm", "vf")]; [f, n, g] = seq(vf, 12); assert(/E0/.test(n.txt) && !g("shock") && /second shock/.test(g("epi").t));
  vf.push(at(15, "shock")); [f, n, g] = seq(vf, 40); assert.equal(n.a, "e-acc"); assert(/ago/.test(g("shock").t)); [f, n] = seq(vf, 121); assert(/charge to E1/.test(n.txt)); [f, n, g] = seq(vf, 140); assert(/Check rhythm/.test(n.txt) && /not confirmed/.test(g("shock").t));
  vf.push(at(140, "rhythm", "vf"), at(143, "shock")); [f, n, g] = seq(vf, 150); assert.equal(n.a, "epi"); assert.equal(g("epi"), null); assert(/third shock/.test(g("m-amio").t)); vf.push(at(155, "epi"), at(270, "rhythm", "pvt"), at(272, "shock")); [f, n, g] = seq(vf, 280); assert.equal(n.a, "m-amio"); assert.equal(g("m-lido"), null); assert(/ago/.test(g("epi").t));
  vf.push(at(285, "amio")); [f, n, g] = seq(vf, 340); assert.equal(n.a, "epi"); assert.equal(g("epi"), null); assert(/already given/.test(g("m-lido").t)); vf.push(at(395, "rhythm", "pea")); [f, n, g] = seq(vf, 400); assert.equal(n.a, "epi"); assert(/PEA/.test(g("shock").t)); // VF to PEA
  vf.push(at(402, "epi"), at(520, "rhythm", "vf")); [f, n, g] = seq(vf, 521); assert(n.a === "shock" && /E3/.test(n.txt)); // back to VF: the energy continues
  [f, n, g] = seq([at(0, "start"), at(5, "rhythm", "asy"), at(8, "epi")], 60); assert.equal(n.a, "pause"); assert(/interval/.test(g("epi").x)); assert(g("m-ca").pick && g("m-bic").pick && g("m-atr")); [f, n, g] = seq([at(0, "start"), at(5, "rhythm", "asy"), at(100, "rhythm", "asy"), at(8, "epi"), ].sort((a, b) => a.t - b.t), 190); assert.equal(n.a, "epi"); assert.equal(g("epi"), null);
  [f, n] = seq([at(0, "start"), at(5, "rhythm", "vf"), at(6, "pause")], 14); assert.equal(n.a, "resume"); [f] = seq([at(0, "start"), at(5, "rhythm", "vf"), at(60, "rosc"), at(90, "rearrest")], 95); assert(f.kind === null && f.arrest === 65);
  assert(!/[^.]confirm\(/.test(cb), "a browser alert would stop the clocks and the metronome"); assert(/visibilitychange/.test(cb) && /ed\.old|\.old"/.test(cb));
  // patient card
  assert(/APP\.patientHours \* 36e5 \|\| CodeBlue\.running\(\)/.test(app) && /data-act="newpt"/.test(app) && /CodeBlue\.correct/.test(app)); assert(G.RANGE.check("Weight (kg)", 0.05) && G.RANGE.check("pH", 72) && !G.RANGE.check("pH", 7.2) && G.RANGE.check("Hematocrit (%)", 300));
  G.CORE_CALCS.concat(G.LIB_CALCS).forEach(c => assert(G.CALC_GROUPS.some(x => x.id === c.group), c.id + " group"));
  // one drug structure
  G.DRUGS.forEach(d => { const x = G.DRUGX[d.id]; assert(x && x.ind && x.mon, d.id); if (d.category !== "Respiratory") assert(x.crrt && x.ecmo, d.id + " CKRT and ECMO"); if (["amiodarone", "valproate", "ceftriaxone", "linezolid"].includes(d.id)) assert(x.inter, d.id); });
  // evidence: neither epinephrine nor norepinephrine is presented as the preferred first agent
  Object.keys(G.EVID.rows).forEach(id => { const e = G.EVID.by(id); assert(G.PATHWAYS.some(p => p.id === id) && e && e.rows.length > 1, id); e.rows.forEach(r => assert(G.EVID.names[r[0]] && r[1] && r[2], id)); assert(/DOI|PMID/.test(e.ref[2]), id); });
  const ss = JSON.stringify([G.PATHWAY_CONTENT["septic-shock"], G.DEPTH["septic-shock"], G.DRUG_CONTENT.norepinephrine, G.DRUG_CONTENT["epinephrine-inf"]]); assert(/insufficient to prefer either/.test(ss) && !/first-line vasopressor|epinephrine is preferred|Norepinephrine is preferred/.test(ss)); assert(G.EVID.by("septic-shock").rows.some(r => r[0] === "n" && /Epinephrine or norepinephrine/.test(r[1])));
  Object.keys(G.CASES).forEach(id => assert(G.PATHWAYS.some(p => p.id === id) && G.CASES[id].split("\n").every(l => l.split(" | ").length === 2), id));
  // atlas: every figure in one category
  const cat = G.ATLAS.CATS.flatMap(c => c.figs); assert.equal(new Set(cat).size, cat.length); G.FIGURES.forEach(f => { assert(G.ATLAS.catOf(f.id), f.id); assert(G.ATLAS.kind(f)[1]); if (/^(ecg|art|vent-m|hf)/.test(f.id)) assert.equal(G.ATLAS.kind(f)[0], "sim"); }); assert.equal(cat.length, G.FIGURES.length);
  // doses agree between chapters, limits, emergency sheet and drug pages
  const ok = new Set(require("./consistency-ok.json").reviewed), odd = require("./consistency.js")().map(x => x.slice(0, 3).join(" | ")).filter(x => !ok.has(x)); assert.deepEqual(odd, []);
  const v = require("./verify.js"); // 1.38.1: nothing may cover a field, the Print button or an algorithm label
{ const A = require("fs").readFileSync(__dirname + "/../js/app.js", "utf8"), C = require("fs").readFileSync(__dirname + "/../css/app.css", "utf8"), must = (n, x) => { if (!x) { console.error("FAIL " + n); process.exitCode = 1; } };
  must("60 minute confirmation", /patientHours: 1,/.test(require("fs").readFileSync(__dirname + "/../js/config.js", "utf8"))); must("Draft and Print share a row", /class="rxtop"><p id="rxs">/.test(A) && /\.rxtop \{ display: flex/.test(C));
  must("fields stay clear of the keyboard", /function bring\(e\)/.test(A) && /html\.kb/.test(C)); must("menu bar and pinned tabs hide while typing", /\.kb #tabs,/.test(C) && /\.kb \.path \.toc \{ position: static/.test(C)); must("algorithm labels take their own space", !/\.fz \{ position: absolute/.test(C)); must("iPhone date fields can shrink", /\[type="datetime-local"\]\) \{ -webkit-appearance: none/.test(C)); }
console.log("version 1.38 checks: ok. Independent calculations: " + v.checks + ". Calculator edge cases: " + v.runs + " over " + v.calcs + " tools, " + v.flagged + " stopped by the range check");
}
{ // 1.39: fluid record safety, mass + volume + strength + route, graded recommendations, abbreviations
  const assert = require("assert"), G = require("./load.js"), fs = require("fs"), F = G.BOARDK.fluid, D = G.Dose, V = G.VOL, read = f => fs.readFileSync(__dirname + "/../" + f, "utf8"), P = (i, o, u, h = 24) => ({ i, o, u, h });
  // urine above the total output blocks the balance of the period and every cumulative value
  let r = F(14, [P(1000, 400, 600), P(500, 100, 50)]); assert(/exceeds/.test(r.errors[0][1]) && r.pct === null && r.cum === null && r.rows[0].bal === null && r.rows[0].uo === null && r.rows[1].pct === null); assert(!F(14, [P(1000, 600, 600)]).errors.length);
  // blank is not zero: a blank gives no balance, a typed zero does
  r = F(14, [P(1000, 0, 0)]); assert(r.complete && r.sum === 1000 && r.rows[0].uo === 0 && /0 mL/.test(r.rows[0].warn[0])); r = F(14, [P(1000, null, null)]); assert(!r.complete && r.pct === null && r.gaps[0][1] === "total output" && r.rows[0].uo === null && !r.rows[0].warn.length);
  r = F(14, [P(null, 300, 200), P(700, 200, 100)]); assert(r.counted === 1 && r.sum === 500 && r.cum === null && r.rows[1].cum === null && r.rows[1].bal === 500); assert(F(14, [P(700, 200, 100, null)]).rows[0].uo === null, "hours are not assumed");
  // no percentage without a confirmed baseline weight; an unusable entry is an error, not a gap
  r = F(null, [P(1400, 0, 0)]); assert(r.complete && r.cum === 1400 && r.pct === null && r.rows[0].uo === null); r = F(14, [{ i: null, o: 200, u: 100, h: 24, x: { i: "99999999" } }]); assert(r.errors.length === 1 && r.pct === null); assert.equal(+F(14, [P(1400, 0, 0)]).pct.toFixed(6), 10); assert(/300 mL\/kg/.test(F(3, [P(1500, 100, 90)]).rows[0].warn.join()));
  const b = read("js/boards.js"); assert(/bs\.at = Date\.now\(\)/.test(b) && /at: null \}; save\(\); refresh/.test(b) && !/F\.anchor \|\| H\.st\.weight/.test(b));
  // every regimen states a route; the volume of a row equals dose / strength of the drug page
  let n = 0; for (const d of G.DRUGS) for (const x of G.DOSING[d.id].bolus || []) assert(/IV|IO|IM|SC|PO|Rectal|Intranasal|Nebulized/.test(x.route), d.id + " " + x.name); G.RESUS.forEach(g => g.rows.forEach(x => assert(x.route)));
  const num = t => t.replace(/,/g, "").match(/[\d.]+/g).map(Number); for (const k in V.map) { assert(G.LIMITS[k], k); for (const w of [4, 14, 62]) { const l = G.LIMITS[k], x = D.limit(l, w, 3), o = V.row(k, l[1], x && x.hits || [], w, {}); if (x && x.off) continue; assert(o.length, k); o.forEach(q => { assert(q.route && q.of && !/NaN|undefined/.test(JSON.stringify(q)), k); n++; }); } }
  for (const [k, w, m] of [["epiArrest", 14, "1.4 mL"], ["epiIM", 14, "0.14 mL"], ["epiInf", 14, "0.84–5.04 mL/h"], ["adeno1", 14, "0.47 mL"], ["roc", 10, "1.2 mL"], ["cagl", 10, "6 mL"], ["insK", 14, "1.4 mL"], ["vaso", 10, "0.51–24 mL/h"]]) { const x = D.limit(G.LIMITS[k], w, 3); assert.equal(V.row(k, G.LIMITS[k][1], x ? x.hits : [], w, {})[0].ml, m, k); }
  // inside a step: an IV dose of epinephrine is never given the IM strength, whatever follows in the sentence
  const line = t => { const h = D.scan(t, 14); return h.map((x, i) => V.inline(t, x, h[i - 1], "")); }; assert(/^0\.1 mg/.test(line("Epinephrine 0.01 mg/kg IV or IO (max 1 mg) every 3–5 min, not IM")[0].of)); assert(/^1 mg/.test(line("Epinephrine 0.01 mg/kg IM (max 0.5 mg)")[0].of)); assert.equal(line("Epinephrine 0.01 mg/kg (max 1 mg)")[0], null); assert.equal(line("morphine 0.05 mg/kg IV or PO")[0], null); assert(/^5 mg/.test(line("Midazolam 0.5 mg/kg PO (max 20 mg) or 0.2 mg/kg IN (max 10 mg)")[1].of));
  let seen = 0; for (const p of G.PATHWAYS) { const c = G.PATHWAY_CONTENT[p.id]; for (const l of [c.treatment, c.escalation, ...c.extra.map(x => x[2].t || x[2])].join("\n").split(/\n|\|\||;;|\|/)) { const h = D.scan(l, 14); h.forEach((x, i) => { const v = V.inline(l, x, h[i - 1], ""); if (!v) return; seen++; const after = l.slice(x.end, x.end + 24).replace(/\*/g, ""); if (/(^|[^r])epinephrine/i.test(l.slice(0, x.start)) && x.unit === "mg") assert.equal(/^0\.1 mg/.test(v.of), /^ ?(\([^)]*\) ?)?IV|^ ?IO/.test(after), p.id + l); }); } } assert(seen > 200);
  // grades: strength and certainty apart, evidence letters never shown as a strength
  const E = G.EVID; for (const id in E.rows) E.by(id).rows.forEach(x => { const q = E.read(x); assert(q.str && q.cer && E.mean[x[0]], id); if (x[0] === "s") assert(/^Strong/.test(q.str), id + x[1]); if (x[0] === "c") assert(/^(Conditional|Moderate|Weak)/.test(q.str), id + x[1]); if (x[0] === "n") assert.equal(q.str, "No recommendation"); if (/^(Evidence|Level) /.test(x[2])) assert(x[0] === "u" || x[0] === "e", id + x[1]); }); assert(E.tags.length > 100); Object.values(E.refs).forEach(x => assert(/DOI: 10\./.test(x[2]) || /PMID/.test(x[2]) || /https:\/\/(www\.chop\.edu|clinicalguidelines\.scot)/.test(x[2]) || /Fuhrman and Zimmerman.*chapter \d+/.test(x[2])) || assert(/20\d\d/.test(x[1])));
  // septic shock: vasopressin conditional, inodilator without a recommendation, percentiles are references
  const S = G.PATHWAY_CONTENT["septic-shock"], T = S.treatment, all = JSON.stringify([S, G.DEPTH["septic-shock"], G.GUIDE["map-calc"]]); assert(!/vasopressin or milrinone/i.test(all) && /Milrinone or another inodilator \| \*\*No recommendation for or against/.test(T)); const g = w => E.tag(T.split("\n").find(l => l.startsWith("> " + w)).match(/\{ev:(..)\}/)[1]).row[0]; assert.equal(g("Vasopressin"), "c"); assert.equal(g("Milrinone"), "n"); assert(!/MAP goal: at least the 5th|Usual target in septic shock/.test(all)); assert(!/\{ev:/.test(T.replace(/\{ev:[a-z]{2}\}/g, ""))); const app = read("js/app.js"); assert(/reference, 5th–50th percentile/.test(app) && !/target a MAP within/.test(app));
  for (const k in G.ABBR) { assert(G.ABBR[k].full, k); G.ABBR[k].go.filter(x => x[0] === "=").forEach(x => { const [t, i] = x.slice(1).split("/"); assert((t === "pathway" ? G.PATHWAYS : t === "drug" ? G.DRUGS : G.CORE_CALCS.concat(G.LIB_CALCS)).some(y => y.id === i), k); }); } for (const k in G.SYNO) assert(G.PATHWAYS.some(p => "p:" + p.id === k), k);
  const css = read("css/app.css"), sizes = new Set([...css.matchAll(/font-size: ([\d.]+)rem/g)].map(m => +m[1]).filter(x => x > 0.6 && x < 2)); assert(sizes.size <= 11, "type scale: " + [...sizes]);
  // found on the iPhone simulator: a tap that closes the keyboard must land, sex stays in view, no autocorrect on drug names, no button focused by default
  assert(/Date\.now\(\) < HOLD/.test(app) && /"pointerdown", "pointerup", "touchstart", "touchend"/.test(app)); assert(app.indexOf('id="psex"') > app.indexOf('f("pa", "Age"') && app.indexOf('id="psex"') < app.indexOf('f("pht"')); assert(/Add sex/.test(app)); assert(!/\$\("button", te\)\.focus/.test(app), "opening on Sex must not highlight Male"); ["pt-h", "grd-h", "rxc-h"].forEach(x => assert(app.includes('id="' + x + '" tabindex="-1" autofocus'), x));
  ["js/app.js", "js/boards.js", "js/handover.js", "js/atlas.js"].forEach(f => { for (const m of read(f).matchAll(/<(?:input|textarea)\b[^>]*?(?:type="(?:search|text)"|<textarea)[^>]*/g)) assert(/autocorrect="off"/.test(m[0]), f + " " + m[0].slice(0, 80)); }); assert(/<textarea autocorrect="off"/.test(read("js/handover.js")));
  console.log("version 1.39 checks: ok. " + n + " volumes, " + seen + " doses in steps, " + E.tags.length + " graded steps, " + Object.keys(G.ABBR).length + " abbreviations");
}
// 1.40: every post-operative chapter carries the same eleven headings, an algorithm, doses and references
{ const o = require("./load.js"), a = require("fs").readFileSync(__dirname + "/../js/app.js", "utf8"), H = eval(a.match(/var OPSEC = (\[[\s\S]*?\]);\n/)[1]);
  const want = ["Operating room-to-PICU handover", "Immediate admission checklist", "Expected postoperative course", "Hemodynamic and respiratory goals", "Analgesia and sedation", "Fluid and electrolyte management", "Drains and device management", "Common and procedure-specific complications", "Red flags and when to contact the surgeon", "Extubation and PICU discharge criteria"];
  assert.deepEqual(H.map(x => x[1]).filter(x => x !== "Management algorithm"), want); assert(/s\[1\] = "References and evidence grading"/.test(a));
  const P = o.PATHWAYS.filter(p => p.system === "postop"); let n = 0;
  for (const p of P) { const c = o.PATHWAY_CONTENT[p.id], d = o.DEPTH[p.id], x = k => (c.extra.find(y => y[0] === k) || [])[2]; assert.equal(c.std, 1, p.id);
    const S = [x("handover"), c.treatment, x("algo").t, c.presentation, d.n, x("pain"), x("fluids"), x("lines"), c.differentials, c.escalation, d.a, c.sources]; S.forEach((v, i) => { assert(v && v.length > 250, p.id + " heading " + i); n++; });
    assert(/Anesthesia\*\*/.test(S[0]) && /Surgeon\*\*/.test(S[0]) && /PICU\*\*/.test(S[0]), p.id + " handover"); assert(/### (Extubation|Weaning)/.test(d.a) && /### PICU discharge/.test(d.a), p.id + " discharge");
    assert(!/undefined|NaN/.test(JSON.stringify([c, d])), p.id); assert(!/\b(film|shadow|kids?|tummy|belly)\b/i.test(JSON.stringify([c, d])), p.id + " lay word"); assert(!/\d+(\.\d+)?% (of (?:patients|children|cases)|mortality|survival)|incidence|mortality/i.test(S.slice(0, 11).join(" ").replace(/120% of baseline|50–100% of blood/g, "")), p.id + " outcome number"); }
  for (const id of ["postop-general", "tracheostomy-care", "postop-airway", "postop-thoracic", "postop-abdominal", "postop-spine", "postop-liver", "postop-kidney"]) { const e = o.EVID.by(id); assert(e.rows.length > 2 && e.refs.length >= 1, id); e.rows.forEach(r => assert(e.of(r), id + r[1])); }
  for (const p of P) for (const l of [...Object.values(o.PATHWAY_CONTENT[p.id]).filter(v => typeof v === "string"), ...o.PATHWAY_CONTENT[p.id].extra.map(x => x[2]).filter(v => typeof v === "string"), ...Object.values(o.DEPTH[p.id])].join("\n").split("\n")) if (/^>> /.test(l)) assert(l.split(" | ").length < 3, p.id + " three columns do not fit a phone: " + l);
  const K = o.PATHWAY_CONTENT, t = id => JSON.stringify([K[id], o.DEPTH[id]]); assert(/Below 40 \| 50 units\/kg IV, raise the rate by 10%/.test(t("postop-liver")) && /Above 120 \| Stop/.test(t("postop-liver"))); assert(/300–400 mL\/m²\/day/.test(t("postop-kidney")) && /mL for mL, every hour/.test(t("postop-kidney"))); assert(/under 6 years 70–80 mmHg, from 6 years 80–100/.test(t("postop-spine"))); assert(/No codeine under 12/.test(t("postop-airway")));
  console.log("version 1.40 checks: ok.", P.length, "post-operative chapters,", n, "headings"); }
// 1.40.1: on a wide window the side menu spans two rows. The last row must take its height, else a short part gets a blank area above it
{ const css = require("fs").readFileSync(__dirname + "/../css/app.css", "utf8"); assert(/@media \(min-width: 960px\) \{ \.path \{ grid-template-rows: auto auto auto 1fr; \}/.test(css), "chapter grid: last row must be flexible"); console.log("version 1.40.1 checks: ok"); }
// 1.40.2: an update is stored only when every file matches its fingerprint in sw.js
{ const fs = require("fs"), root = __dirname + "/../", sw = fs.readFileSync(root + "sw.js", "utf8"), F = JSON.parse(sw.match(/^const FILES = (\{.*\});$/m)[1]), html = fs.readFileSync(root + "index.html", "utf8");
  for (const f in F) assert(require("crypto").createHash("sha256").update(fs.readFileSync(root + (f === "./" ? "index.html" : f))).digest("hex").slice(0, 16) === F[f], "run tools/stamp.js, changed since: " + f);
  for (const m of html.matchAll(/<script src="([^"]+)"/g)) assert(F[m[1]], "not in the offline list: " + m[1]);
  assert(F["./"] && F["css/app.css"] && !/addAll/.test(sw)); new Function(sw); console.log("version 1.40.2 checks: ok.", Object.keys(F).length, "files with a fingerprint"); }
// 1.41: figures stand inside the chapters, in Bedside and Learning, opened on the pattern that belongs to the chapter
{ const G = require("./load.js"), L = G.FIGLINK, ids = new Set(G.PATHWAYS.map(p => p.id)), app = require("fs").readFileSync(__dirname + "/../js/app.js", "utf8"); let n = 0;
  for (const id in L.MAP) { assert(ids.has(id), id); const own = G.FIGURES.filter(f => f.ids.includes(id)).map(f => f.id), l = L.list(id); assert(new Set(own.concat(l.map(x => x.f && x.f.id))).size === own.length + l.length, "figure twice in " + id);
    for (const x of l) { assert(x.f, id + ": unknown figure"); const c = L.cut(x.f, x.keys); n++; assert(!/undefined/.test(c.title + c.svg), id + " " + x.f.id); assert.equal((c.svg.match(/<div\b/g) || []).length, (c.svg.match(/<\/div>/g) || []).length, id + " " + x.f.id + " markup");
      if (x.keys) { assert.deepEqual([...c.svg.matchAll(/class="vgc" data-k="([^"]+)"/g)].map(m => m[1]), JSON.parse(JSON.stringify(x.keys)), id); assert.equal((c.svg.match(/class="vgc" data-k="[^"]+" hidden/g) || []).length, x.keys.length - 1); } } }
  // a pattern whose treatment is wrong for the chapter must stay out: sodium channel blockers, IV fluid and vasopressor before epinephrine
  for (const id of ["tca-poisoning", "local-anaesthetic-toxicity", "cardiac-drug-poisoning"]) assert(!/ecg-wide:[a-z,]*(vt|paf)/.test(L.MAP[id] || ""), id); assert(!L.MAP.anaphylaxis && !/icp/.test([L.MAP["dka-cerebral-edema"], L.MAP.hyperammonemia, L.MAP["acute-liver-failure"]].join()));
  assert(/insufficient to prefer/.test(G.FIGURES.find(f => f.id === "shock").note));
  assert(/if \(k === "figure"\) return "act";/.test(app)); G.FIGURES.forEach(f => assert(L.chapters(f).length && L.chapters(f).every(i => ids.has(i)), f.id));
  const none = G.PATHWAYS.filter(p => !L.of(p.id).length); console.log("version 1.41 checks: ok.", n, "links,", G.PATHWAYS.length - none.length, "chapters with a figure, without:", none.map(p => p.id).join(" ")); }
// 1.42: six key drawings, and figure text that no other style may hide
{ const G = require("./load.js"), K = G.KEYWAVE, css = require("fs").readFileSync(__dirname + "/../css/app.css", "utf8"), W = JSON.stringify(K.C), T = id => JSON.stringify([G.PATHWAY_CONTENT[id], G.DEPTH[id]]);
  K.SETS.forEach(s => s.k.forEach(k => { const v = K.draw(k); assert(!/NaN|undefined|Infinity/.test(v), k); assert(/aria-label="[^"]{40,}"/.test(v), k); }));
  for (const [id, re] of [["ph-crisis", /20 ppm/], ["ph-crisis", /5–10 mL\/kg/], ["caustic-battery", /10 mL every 10 min, up to 6 doses/], ["caustic-battery", /within 2 h/], ["co-methemoglobinemia", /1–2 mg\/kg/], ["hyponatremia-siadh", /3–5 mL\/kg/], ["hyponatremia-siadh", /8–10 mmol\/L/], ["hypernatremia", /0\.5 mmol\/L\/h/], ["lumbar-puncture", /28 cmH₂O/], ["lumbar-puncture", /8–10 drops/]]) assert(re.test(W) && re.test(T(id)), "drawing and chapter differ: " + id + " " + re);
  ["xr-phecho", "xr-sep0", "xr-sep1", "xr-sep2", "xr-sep3", "xr-fbasp", "xr-batap", "xr-batlat", "xr-coinap", "xr-coinlat"].forEach(f => assert(require("fs").existsSync(__dirname + "/../img/" + f + ".webp") && K.figures.some(x => x.credit && x.svg.includes(f)), f + ": radiograph with its credit")); K.figures.filter(f => f.credit).forEach(f => assert(/creativecommons\.org/.test(f.credit)));
  assert(!/(^|[}\s])\.ft( |\{|:not\(:has)[^}]*display/m.test(css), "a layout rule on .ft hides the text of the figures"); console.log("version 1.42 checks: ok.", Object.keys(K.C).length, "drawings"); }
// 1.44: every published picture in a drawing exists, belongs to a figure with a licence, and is named as a patient image
{ const G = require("./load.js"), fs = require("fs"); let n = 0; G.FIGURES.forEach(f => { const l = [...f.svg.matchAll(/<image href="(img\/[\w-]+\.webp)"/g)].map(m => m[1]); if (!l.length) return; n += l.length; l.forEach(x => assert(fs.existsSync(__dirname + "/../" + x), x)); assert(/creativecommons\.org|CC BY/.test((f.credit || "") + f.svg), f.id + " credit"); if (f.credit) assert(/^(Patient|Published)/.test(G.ATLAS.kind(f)[1]), f.id + " kind"); });
  assert(/17 and 25%/.test(G.NEWWAVE.C.dia.no) && /confirms pneumothorax/.test(G.NEWWAVE.C.lus1.n[3])); console.log("version 1.44 checks: ok.", n, "published pictures"); }
// 1.45: tamponade and IVC use credited patient images, and no text calls for fluid on the IVC alone
{ const G = require("./load.js"), f = G.FIGURES.find(x => x.id === "nw-tamp"); assert.equal((f.svg.match(/<image /g) || []).length, 6); assert(/93767/.test(f.credit) && /20106/.test(f.credit) && /596451/.test(f.credit) && /12062217/.test(f.credit)); assert(/IVC alone/.test(G.NEWWAVE.C.ivct.no)); assert(/93767/.test(G.PATHWAY_CONTENT["cardiac-tamponade"].sources) && /596451/.test(G.PATHWAY_CONTENT.pocus.sources)); console.log("version 1.45 checks: ok."); }
// 1.46: photographs and radiographs replace five drawn panels, each with its credit and its source in the chapter
{ const G = require("./load.js"), n = { "kw-mhb": [3, "94820"], "pd-alarm": [6, "pediatric17050100"], "ac-treat": [1, "s40792-021-01348-8"], "hf-bed": [2, "s13244-011-0113-4"] }, P = { "kw-mhb": "co-methemoglobinemia", "pd-alarm": "peritoneal-dialysis", "ac-treat": "abdominal-compartment", "hf-bed": "hfov" };
  for (const id in n) { const f = G.FIGURES.find(x => x.id === id); assert.equal((f.svg.match(/<image /g) || []).length, n[id][0], id); assert(f.credit.includes(n[id][1]), id); assert(G.PATHWAY_CONTENT[P[id]].sources.includes(n[id][1]), id + " source"); } console.log("version 1.46 checks: ok."); }
// 1.47: temporary pacing. Every numbered point exists in its picture, the arithmetic holds, and the rules that prevent harm are on the page
{ const G = require("./load.js"), X = G.PACEWAVE, keys = X.SETS.flatMap(s => s.k), c = G.PATHWAY_CONTENT["temporary-pacing"], all = JSON.stringify(c); assert.equal(new Set(keys).size, Object.keys(X.C).length);
  for (const k of keys) { const s = X.draw(k), q = X.C[k]; assert(!/NaN|undefined|Infinity/.test(s), k); for (const m of q.m) assert(s.includes(">" + m + "</text>"), k + " " + m); if (q.m.length) assert.equal(q.m.length, q.n.length, k); }
  assert(/193\/min/.test(X.draw("tarp")) && Math.floor(60000 / 310) === 193 && 60000 / 400 === 150); assert(/at least 2 × capture threshold/.test(c.treatment) && /half of the sensing threshold/.test(c.treatment)); assert(/A \*\*lower\*\* number is more sensitive/.test(c.pitfalls));
  assert(/Program before connecting/.test(all) && /tamponade until excluded/.test(all) && /Never through ventricular wires/.test(all)); assert(!/PMID: *\n|undefined/.test(c.sources)); assert.equal(G.FIGLINK.of("temporary-pacing").length, 3); assert.equal(G.PATHWAYS.find(p => p.id === "postop-pacing").title, "Heart Block after Cardiac Surgery");
  assert(/2 × threshold/.test(c.extra.find(x => x[0] === "algo")[2].t)); console.log("version 1.47 checks: ok.", keys.length, "pacing panels"); }
