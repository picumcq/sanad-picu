/* node tools/consistency.js — compares every weight-based dose and maximum written in a chapter, the limits table and the emergency sheet
   with the drug page. Prints each difference. tools/test.js fails on any difference that is not in tools/consistency-ok.json. */
const G = require("./load.js"), fs = require("fs"), path = require("path");
const F = { mcg: 0.001, mg: 1, g: 1000 }, U = u => (u = u === "unit" ? "units" : u === "mEq" ? "mmol" : u);
const same = (v, u, t) => { u = U(u); t = U(t); return u === t ? v : F[u] && F[t] ? v * F[u] / F[t] : null; };
const NAMES = { "epinephrine-bolus": "epinephrine|adrenaline", "epinephrine-inf": null, "calcium-gluconate": "calcium gluconate(?: 10%)?", "calcium-chloride": "calcium chloride(?: 10%)?", "sodium-bicarbonate": "(?:sodium )?bicarbonate", "hypertonic-saline": "3% (?:saline|sodium chloride)", dextrose: "(?:10% dextrose|D10%?)", magnesium: "magnesium(?: sulfate)?", salbutamol: null, suxamethonium: "succinylcholine|suxamethonium", aciclovir: "acyclovir|aciclovir", "co-trimoxazole": "co-trimoxazole|trimethoprim.sulfamethoxazole", "pip-tazo": "piperacillin.tazobactam", "tranexamic-acid": "tranexamic acid", "vitamin-k": null, "potassium-chloride": "potassium chloride", "potassium-phosphate": null, "methylene-blue": "methylene blue", immunoglobulin: "IVIG", ambisome: "liposomal amphotericin(?: B)?", "ceftazidime-avibactam": "ceftazidime.avibactam", ceftazidime: "ceftazidime(?!.avibactam)", ampicillin: "ampicillin(?!.sulbactam)", "ampicillin-sulbactam": "ampicillin.sulbactam", "enalaprilat": "enalaprilat", "factor-viia": null };
function range(d) { // per-kg range and maxima over all regimens of a drug page
  const o = {}; (G.DOSING[d.id].bolus || []).forEach(r => { if (r.fix) return; const u = U(r.unitName === "mg PE" ? "mg" : r.unit), lo = r.lo != null ? r.lo : r.d, hi = r.hi != null ? r.hi : r.d, k = F[u] ? "mg" : u, c = x => F[u] ? x * F[u] : x; const e = o[k] = o[k] || { lo: 1e9, hi: 0, max: [] }; e.lo = Math.min(e.lo, c(lo)); e.hi = Math.max(e.hi, c(hi), c(r.d || 0)); if (r.max) e.max.push(c(r.max)); }); return o;
}
const RE = /(\d+(?:\.\d+)?)(?:\s*(?:–|-|to)\s*(\d+(?:\.\d+)?))?\s*(mcg|mg|g|mL|units?|mEq|mmol)(?: PE)?\/kg(?!\s*\/|\w|\/)/, MX = /max(?:imum)?\s*(?:of )?(\d[\d,]*(?:\.\d+)?)\s*(mcg|mg|g|mL|units?|mEq|mmol)\b(?!\/)/i;
const WORDS = {}, OTHER = G.DRUGS.map(d => d.id); G.DRUGS.forEach(d => { WORDS[d.id] = new RegExp(d.name.replace(/ \(.*/, '').split(/[ –-]/)[0], 'i'); });
function run() {
  const out = [], drugs = G.DRUGS.filter(d => G.DOSING[d.id] && G.DOSING[d.id].bolus && NAMES[d.id] !== null).map(d => ({ d, re: new RegExp("(^|[^a-z-])(" + (NAMES[d.id] || d.name.replace(/ \(.*/, "").toLowerCase().replace(/[–-]/g, ".")) + ")(?![a-z-])([^.;\\n|]{0,48}?)(?=\\d)", "gi"), r: range(d) }));
  const texts = [];
  G.PATHWAYS.forEach(p => { const c = G.PATHWAY_CONTENT[p.id]; [c.treatment, c.escalation].concat((c.extra || []).map(x => x[2].t || (typeof x[2] === "string" ? x[2] : ""))).forEach(t => String(t || "").split("\n").forEach(l => texts.push([p.id, l]))); });
  Object.keys(G.LIMITS).forEach(k => { const r = G.LIMITS[k]; texts.push(["limits:" + k, r[0] + " " + r[1] + (/^\d/.test(r[2]) ? " (max " + r[2] + ")" : "")]); });
  G.RESUS.forEach(g => g.rows.forEach(r => texts.push(["sheet", r.name + " " + r.d + " " + r.unit + "/kg" + (r.max ? " (max " + r.max + " " + r.unit + ")" : "")])));
  texts.forEach(([id, raw]) => { const l = raw.replace(/\*\*/g, "").replace(/\s*\|\s*/g, " ");
    drugs.forEach(({ d, re, r }) => { let m; re.lastIndex = 0; while ((m = re.exec(l))) { if (OTHER.some(o => o !== d.id && WORDS[o] && WORDS[o].test(m[3]))) continue; const at = m.index + m[0].length, s = l.slice(at, at + 90), q = s.match(RE); if (!q || q.index > 0) continue; const u = U(q[3]), k = F[u] ? "mg" : u, e = r[k]; if (!e) continue; const c = x => F[u] ? x * F[u] : x, lo = c(+q[1]), hi = c(+(q[2] || q[1])), mx = s.slice(q[0].length).split(/[;.]\s|·/)[0].match(MX), out1 = w => out.push([id, d.id, w, l.trim().slice(0, 150)]);
        if (lo < e.lo * 0.999 || hi > e.hi * 1.001) out1("dose " + (lo === hi ? lo : lo + "–" + hi) + " " + k + "/kg, page " + e.lo + "–" + e.hi);
        if (mx && e.max.length) { const v = same(+mx[1].replace(/,/g, ""), mx[2], k); if (v != null && !e.max.some(z => Math.abs(z - v) < 1e-6 * z + 1e-9)) out1("max " + v + " " + k + ", page " + e.max.join(" / ")); } } }); });
  return out;
}
module.exports = run;
if (require.main === module) { const o = run(); o.forEach(x => console.log(x.join(" | "))); console.log(o.length, "differences"); }
