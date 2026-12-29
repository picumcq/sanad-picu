"use strict";
/* Every dose in mass, volume, concentration and route. The volume always comes from the strength on the drug page, so two pages cannot disagree. */
var VOL = (function () {
  /* ---------- Route of every regimen ---------- */
  var R = {
    diphenhydramine: ["IV or PO"], adenosine: ["IV", "IV", "IV"], amiodarone: ["IV/IO", "IV"], atropine: ["IV/IO", "IV"], esmolol: ["IV"], procainamide: ["IV"], fentanyl: ["IV"], midazolam: ["IV"], morphine: ["IV", "IV"], dexmedetomidine: ["IV"], propofol: ["IV"], etomidate: ["IV", "IV"],
    rocuronium: ["IV/IO", "IV"], cisatracurium: ["IV"], vecuronium: ["IV", "IV/IO"], atracurium: ["IV"], levetiracetam: ["IV", "IV"], fosphenytoin: ["IV"], lorazepam: [0, "IV"], lacosamide: [0, "IV or PO"], brivaracetam: ["IV or PO"], pentobarbital: ["IV"], mannitol: ["IV"], "hypertonic-saline": ["IV", "IV"],
    naloxone: ["IV/IO or IM", "IV"], flumazenil: ["IV"], sugammadex: ["IV", "IV", "IV"], neostigmine: ["IV"], salbutamol: ["Nebulized"], "calcium-gluconate": ["IV/IO"], "sodium-bicarbonate": ["IV/IO"], dextrose: ["IV/IO", "IV"], magnesium: ["IV/IO"], fomepizole: [0, "IV", "IV"], "ammonia-scavengers": ["IV"], arginine: ["IV", "IV"],
    "carglumic-acid": ["PO", "PO"], insulin: ["IV"], hydrocortisone: ["IV/IO", "IV"], bumetanide: ["IV", "IV"], heparin: ["IV"], immunoglobulin: ["IV", "IV", "IV"], "factor-viia": ["IV", "IV"], ceftriaxone: ["IV"], vancomycin: ["IV", "IV"], meropenem: ["IV", "IV"], ampicillin: ["IV", "IV"], "ampicillin-sulbactam": ["IV"], cefazolin: ["IV"], oxacillin: ["IV"],
    cefotaxime: ["IV"], ceftazidime: ["IV", "IV"], cefepime: ["IV"], "ceftazidime-avibactam": ["IV"], "pip-tazo": ["IV", "IV", "IV"], imipenem: ["IV"], gentamicin: ["IV", "IV"], amikacin: ["IV"], clindamycin: ["IV"], metronidazole: ["IV"], linezolid: ["IV or PO"], teicoplanin: ["IV", "IV"], colistin: ["IV"], levofloxacin: ["IV", "IV"], azithromycin: ["IV or PO", "IV or PO"],
    "co-trimoxazole": ["IV"], aciclovir: ["IV", "IV", "IV"], fluconazole: ["IV"], micafungin: ["IV"], ambisome: ["IV"], octreotide: ["IV"], ketamine: ["IV"], suxamethonium: ["IV", "IV", "IM"], glucagon: ["IM", "IV", "IV"]
  };
  function route(s) { // read from the regimen’s own name
    s = String(s || "").replace(/\b(no|without) IV access\b/gi, ""); var m = s.match(/\b(IV\/IO|IV or IM|IV or PO|PO or IV|IM or intranasal|IV\/IM\/IN|IM\/IN|IV\/IM|PO\/IV|IV\/PO|PO\/NG|SC\/IV|SC\/IM|PO\/PR|IV|IO|IM|SC|PO|PR|IN|[Ii]ntranasal|[Rr]ectal|[Nn]ebuli[sz]ed|[Nn]ebulizer|[Ii]ntratracheal)\b/);
    if (!m) return ""; var q = /^[a-z]{6,}$/i.test(m[1]) ? m[1].toLowerCase() : m[1];
    return { intranasal: "Intranasal", rectal: "Rectal", nebulized: "Nebulized", nebulizer: "Nebulized", intratracheal: "Intratracheal", IN: "Intranasal", "IM/IN": "IM or intranasal", "IV/IM/IN": "IV, IM or intranasal", "PO/IV": "PO or IV", "IV/PO": "IV or PO", "IV/IM": "IV or IM", "SC/IV": "SC or IV", "SC/IM": "SC or IM", "PO/NG": "PO or NG", "PO/PR": "PO or PR" }[q] || q;
  }
  Object.keys(DOSING).forEach(function (id) { (DOSING[id].bolus || []).forEach(function (b, i) { b.route = b.route || R[id] && R[id][i] || route(b.name + " " + (b.note || "")); }); });
  // Respiratory cards: the name of the card carries the route, except for these.
  var RC = { "Salbutamol, continuous": "Nebulized", "Dornase alfa (Pulmozyme)": "Nebulized", "Racemic epinephrine 2.25%": "Nebulized", "Dexamethasone, croup or asthma": "PO, IM or IV", "Dexamethasone, around extubation": "IV", "Caffeine citrate, preterm apnea": "IV or PO" }, card = RESP.card;
  RESP.card = function (n, w, a) { var k = card(n, w, a); if (k) k.route = RC[n] || route(n); return k; };
  RESUS.forEach(function (g) { g.rows.forEach(function (r) { r.route = r.route || route(r.name) || "IV/IO"; }); });
  DOSING.insulin.bolus.forEach(function (b) { b.conc = 1; b.concName = "1 unit/mL, diluted"; b.concs = [[1, "1 unit/mL, diluted"], [10, "10 units/mL, diluted"]]; });

  /* ---------- Row of the doses-and-limits table: regimen of the drug page that carries its strength ----------
     drug:number of the regimen, drug:inf for the infusion, resp:card name. "@" replaces the route. */
  var M = {}; ("epiArrest epinephrine-bolus:0|epiPush epinephrine-bolus:2|epiIM epinephrine-bolus:1|epiInf epinephrine-inf:inf|norInf norepinephrine:inf|vaso vasopressin:inf|dobut dobutamine:inf|milr milrinone:inf|levo levosimendan:inf|adeno1 adenosine:0|adeno2 adenosine:1|adeno3 adenosine:2|adeWct adenosine:0|amio amiodarone:0|lido lidocaine:0|lidWct lidocaine:0,lidocaine:inf|pslid lidocaine:0@Infiltration|atro atropine:0|atrOP atropine:1|procain procainamide:0|esmo esmolol:0,esmolol:inf|pge alprostadil:inf|" +
    "mag magnesium:0|magA magnesium:0|mgLow magnesium:0|mgTdp magnesium:0|ket ketamine:0|ketA ketamine:0,ketamine:inf|ketS ketamine:0,ketamine:inf|pskIV ketamine:0|pskIM ketamine:2|anKet ketamine:inf|etom etomidate:0|fent fentanyl:0|psfIV fentanyl:0|psfIN fentanyl:0@Intranasal|fentInf fentanyl:inf|roc rocuronium:0|nmRoc rocuronium:1,rocuronium:inf|vecRsi vecuronium:1|vec vecuronium:0,vecuronium:inf|sux suxamethonium:1|pssIV suxamethonium:1|pssIM suxamethonium:2|nmCis cisatracurium:0,cisatracurium:inf|neost neostigmine:0|nmSug sugammadex:0|nmSugD sugammadex:1|" +
    "mida midazolam:inf|midR midazolam:0,midazolam:inf|midS midazolam:1@IV, IM or intranasal|psmIV midazolam:0|psmPO midazolam:2|psmIN midazolam:1|eolMi midazolam:0|dex dexmedetomidine:inf|psdIV dexmedetomidine:0,dexmedetomidine:inf|psdIN dexmedetomidine:1|morph morphine:0|wdRes morphine:0@IV|eolMo morphine:0|anMor morphine:inf|anMpo morphine:2|anHm hydromorphone:0|para paracetamol:1,paracetamol:0|ibuP ibuprofen:0|ketoP ketorolac:0|meth methadone:0|wdMet methadone:0|clon clonidine:0|wdClo clonidine:0|anGab gabapentin:0|" +
    "pspIV propofol:0|pspLS propofol:0|pspINF propofol:inf|sdPro propofol:inf|propS propofol:0,propofol:inf|pentoS pentobarbital:0,pentobarbital:inf|salbN salbutamol:0|amin resp:Aminophylline IV|terb resp:Terbutaline IV|dexC resp:Dexamethasone, croup or asthma|dexE resp:Dexamethasone, around extubation|dexExt resp:Dexamethasone, around extubation|dexaA resp:Dexamethasone, around extubation|dexM resp:Dexamethasone, around extubation|dexO resp:Dexamethasone, around extubation|dexCord resp:Dexamethasone, around extubation|psgly resp:Glycopyrrolate IV or IM|caff resp:Caffeine citrate, preterm apnea|" +
    "ceftr ceftriaxone:0|ieCtx ceftriaxone:0|ceftaz ceftazidime:0|cefep cefepime:0|cefaz cefazolin:0|cefazP cefazolin:0|piptaz pip-tazo:0|piptazA pip-tazo:0|vanc vancomycin:0|vancM vancomycin:1|vancP vancomycin:0|ieVanc vancomycin:0|clinda clindamycin:0|clindaP clindamycin:0|metro metronidazole:0|metroCDf metronidazole:1|genta gentamicin:1|amik amikacin:0|linez linezolid:0|cotri co-trimoxazole:0|aciN aciclovir:0|aciC aciclovir:1|fluc fluconazole:0|vori voriconazole:0|ambi ambisome:0|" +
    "lora lorazepam:0|diaz diazepam:0|leve levetiracetam:0|levNeo levetiracetam:0|fos fosphenytoin:0|phtNeo fosphenytoin:0|valp valproate:0|pheno phenobarbital:0|pbNeo phenobarbital:0|mann mannitol:0|ivig immunoglobulin:0|ivigHdn immunoglobulin:0|mgIg immunoglobulin:0|nica nicardipine:inf|nitro nitroprusside:inf|labe labetalol:0|labeI labetalol:inf|hydra hydralazine:0|furo furosemide:0|hep heparin:0|hepSh heparin:0|ecmoHep heparin:0|hepI heparin:inf|enox2 enoxaparin:1|enox6 enoxaparin:2|" +
    "gluc glucagon:0|glucT glucagon:1|gluB glucagon:1|hydro hydrocortisone:0@IV or IM|cagl calcium-gluconate:0|caMg calcium-gluconate:0|caNeo calcium-gluconate:0|cacl calcium-chloride:0|insK insulin:0|insD insulin:inf|insH insulin:inf|bicK sodium-bicarbonate:2|bicT sodium-bicarbonate:1|bicS sodium-bicarbonate:1|kcl potassium-chloride:0|phos potassium-phosphate:0|carni levocarnitine:0|scav ammonia-scavengers:0|argi arginine:0|txa tranexamic-acid:0|rasb rasburicase:0|nalo naloxone:0|naloC naloxone:2|naloT naloxone:1|psnal naloxone:1|flum flumazenil:0|" +
    "defe deferoxamine:inf|prali pralidoxime:0,pralidoxime:inf|mblue methylene-blue:0|hocb hydroxocobalamin:0|fome fomepizole:0|dant dantrolene:0|octr octreotide:0,octreotide:inf|octC octreotide:inf|octS octreotide:0@SC|octSu octreotide:0@SC|acetaz acetazolamide:0#1|ondP ondansetron:1|psond ondansetron:0|anaInf epinephrine-inf:inf|epiLA epinephrine-bolus:2").split("|").forEach(function (l) { var i = l.indexOf(" "); M[l.slice(0, i)] = l.slice(i + 1).split(/,(?=[a-z-]+:)/); });
  var ALONE = {}; Object.keys(M).forEach(function (k) { ALONE[k] = M[k].length === 1; });
  var SAME = { mmol: "mEq", mEq: "mmol" };
  function conv(v, a, b) { return SAME[a] === b ? v : Dose.convert(v, a, b); }
  function get(ref) {
    var cut = ref.match(/#(\d)/), at = ref.replace(/#\d/, "").split("@"), i = at[0].indexOf(":"), id = at[0].slice(0, i), n = at[0].slice(i + 1), r;
    if (id === "resp") { r = RESP.card(n, 20, 5); return { unit: r.unit, route: at[1] || (/IV or IM/.test(n) ? "IV or IM" : /Dexamethasone, croup/.test(n) ? "" : "IV"), list: /croup or asthma/.test(n) ? [r.concs[0], r.concs[2]] : (r.concs || (r.conc ? [[r.conc, r.concName]] : [])).slice(0, 2) }; }
    r = DOSING[id]; if (n === "inf") return { id: id, inf: r.inf, route: "IV infusion", unit: r.inf.unit.indexOf("units") === 0 ? "units" : "mg" };
    r = r.bolus[+n]; var L = r.concs && r.concs.length ? r.concs : r.conc ? [[r.conc, r.concName]] : []; if (r.conc) L = L.filter(function (c) { return c[0] === r.conc; }); return { id: id, unit: r.unit, own: at[1], route: at[1] || r.route, all: (r.concs || []).slice(0, 2), list: L.slice(0, cut ? +cut[1] : 2) };
  }
  function rng(a, b) { a = Dose.num(a); b = b == null ? a : Dose.num(b); return a === b ? a : a + "–" + b; }
  // One amount as a volume: "1.4 mL of 0.1 mg/mL (1:10,000)".
  function ml(g, lo, hi, unit) { return g.list.map(function (c) { var a = conv(lo, unit, g.unit), b = hi == null ? null : conv(hi, unit, g.unit); return a == null ? null : { ml: rng(a / c[0], b == null ? null : b / c[0]) + " mL", of: c[1], small: a / c[0] < 0.1 }; }).filter(Boolean); }
  // Rates written in a row: milliunits and units, mcg and mg, each minute or hour.
  function rate(text) { var m = text.match(/(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))?\s*(mcg|mg|units?|milliunits)\/kg\/(min|h)\b/); if (!m) return null; var k = m[3] === "milliunits" ? 0.001 : 1; return { lo: m[1] * k, hi: m[2] ? m[2] * k : null, unit: m[3] === "mcg" || m[3] === "mg" ? m[3] : "units", per: m[4], raw: m[3] }; }
  function flow(d, per, unit, w, c) { return d * w * (per === "min" ? 60 : 1) * (unit === "mcg" ? 0.001 : 1) / c; }
  // conc: strengths the unit has saved (mg/mL or units/mL).
  function row(key, text, hits, w, conc) {
    var out = [], used = 0; if (!M[key] || !(w > 0)) return out;
    M[key].forEach(function (ref) {
      var g = get(ref); if (g.inf) { var q = rate(text); if (!q) return; var c = conc && conc[g.id] || g.inf.concs[0], u = g.unit + "/mL"; out.push({ mass: rng(q.lo * w / (q.raw === "milliunits" ? 0.001 : 1), q.hi == null ? null : q.hi * w / (q.raw === "milliunits" ? 0.001 : 1)) + " " + q.raw + "/" + q.per, ml: rng(flow(q.lo, q.per, q.unit, w, c), q.hi == null ? null : flow(q.hi, q.per, q.unit, w, c)) + " mL/h", of: c + " " + u, route: g.route }); return; }
      var h = hits.find(function (x, i) { return i >= (M[key].length > 1 && /^paracetamol/.test(ref) ? 0 : used) && x.unit !== "mL" && conv(1, x.unit, g.unit) != null; }); if (!h) return; used = hits.indexOf(h) + 1;
      var V = ml(g, h.lo, h.hi, h.unit); if (V[0] && V[0].small && g.all && g.all.length > 1) { g.list = g.all; V = ml(g, h.lo, h.hi, h.unit); }
      V.forEach(function (v) { out.push({ mass: h.text, ml: v.ml, of: v.of, route: g.own || ALONE[key] && route(text) || g.route, small: v.small }); });
    });
    return out;
  }

  /* ---------- Doses inside a step ----------
     Only drugs with one usual strength. The drug named last before the dose decides, then the route written after it. */
  var N = [
    [/norepinephrine|noradrenaline/i, null], [/epinephrine|adrenaline/i, function (r, u) { var im = /IM/.test(r), iv = /IV|IO/.test(r); return im === iv ? null : u === "mcg" ? iv ? "epinephrine-bolus:2" : null : im ? "epinephrine-bolus:1" : "epinephrine-bolus:0"; }],
    [/adenosine/i, "adenosine:0"], [/amiodarone/i, "amiodarone:0"], [/lidocaine/i, null], [/calcium gluconate/i, "calcium-gluconate:0"], [/calcium chloride/i, "calcium-chloride:0"], [/bicarbonate/i, "sodium-bicarbonate:0"], [/magnesium/i, "magnesium:0"],
    [/dexmedetomidine/i, null], [/ketamine/i, function (r) { return /\bIM\b/.test(r) ? "ketamine:2" : /\bIV|\bIO/.test(r) ? "ketamine:0" : null; }], [/fentanyl/i, function (r) { return /intranasal|\bIN\b|\/h/.test(r) ? null : "fentanyl:0"; }], [/rocuronium/i, "rocuronium:0"], [/cisatracurium/i, "cisatracurium:0"], [/vecuronium/i, "vecuronium:0"], [/succinylcholine|suxamethonium/i, "suxamethonium:0"], [/etomidate/i, "etomidate:0"], [/propofol/i, "propofol:0"],
    [/midazolam/i, function (r) { return /IV or PO|PO or IV|PO\/IV|IV\/PO/.test(r) ? null : /\bPO\b/.test(r) ? "midazolam:2" : /\bIM\b|\bIN\b|intranasal|buccal/.test(r) ? "midazolam:1" : /\bIV\b/.test(r) ? "midazolam:0" : null; }], [/hydromorphone/i, null], [/morphine/i, function (r) { return /IV or PO|PO or IV|PO\/IV|IV\/PO/.test(r) ? null : /\bPO\b/.test(r) ? "morphine:2" : /\bIV\b/.test(r) ? "morphine:0" : null; }], [/lorazepam/i, function (r) { return /\bIV\b/.test(r) ? "lorazepam:0" : null; }], [/diazepam/i, "diazepam:0"],
    [/levetiracetam/i, "levetiracetam:0"], [/fosphenytoin/i, "fosphenytoin:0"], [/phenytoin/i, null], [/valproate/i, "valproate:0"], [/mannitol/i, "mannitol:0"], [/methylprednisolone|prednisolone|dexamethasone/i, null], [/hydrocortisone/i, "hydrocortisone:0"], [/furosemide/i, function (r) { return /\bPO\b/.test(r) ? null : "furosemide:0"; }],
    [/naloxone/i, function (r, u) { return u === "mcg" ? "naloxone:1" : "naloxone:0"; }], [/flumazenil/i, "flumazenil:0"], [/sugammadex/i, "sugammadex:0"], [/tranexamic acid/i, "tranexamic-acid:0"], [/labetalol/i, "labetalol:0"], [/ondansetron/i, "ondansetron:0"], [/paracetamol|acetaminophen/i, null], [/insulin/i, null], [/hydroxocobalamin/i, "hydroxocobalamin:0"], [/glucagon/i, "glucagon:0"]
  ];
  var RT = /IV, IM or intranasal|IV\/IO\/IM|IV or PO|PO or IV|PO\/IV|IV\/PO|IV or IO|IV\/IO|IV or IM|IV\/IM|IM or intranasal|\bIV\b|\bIO\b|\bIM\b|\bIN\b|\bPO\b|\bPR\b|\bSC\b|intranasal|nebuli[sz]ed|rectal|buccal|enteral/i;
  // The route written first after the dose. Only when none is written there: the last one between the drug and the dose.
  function told(tail, mid) { var m = tail.match(RT), a; if (m) return m[0]; a = mid.match(new RegExp(RT.source, "gi")); return a ? a[a.length - 1] : ""; }
  var OTHER = null; // any other drug name between ends the search, so its dose is never read as the drug before it
  function names() { return OTHER || (OTHER = DRUGS.map(function (d) { return d.name.replace(/ ?\(.*/, "").split(/[ –]/)[0]; }).concat("dextrose saline crystalloid thiopental clevidipine penicillin atropine glycopyrrolate vitamin heparin enoxaparin ketorolac ibuprofen aspirin".split(" ")).filter(function (n) { return n.length > 4; }).map(function (n) { return n.toLowerCase(); })); }
  function inline(line, hit, prev, head) {
    if (["mg", "mcg", "g", "units", "mmol", "mEq"].indexOf(hit.unit) < 0) return null;
    var pre = (head ? head + " | " : "") + line.slice(0, hit.start), low = pre.toLowerCase(), best = null, at = -1; if (/insulin/i.test(pre.slice(-60)) && hit.unit === "g") return null;
    N.forEach(function (x) { var re = new RegExp(x[0].source, "gi"), m; while ((m = re.exec(pre))) if (m.index + m[0].length > at || m.index + m[0].length === at && best && m[0].length > best.len) { if (m.index + m[0].length === at && best.len >= m[0].length) continue; at = m.index + m[0].length; best = { x: x, len: m[0].length }; } });
    if (!best || !best.x[1]) return null; var cut = 0; names().forEach(function (n) { var i = low.lastIndexOf(n); if (i > cut && i >= at) cut = i; }); if (cut) return null;
    if (/[;.]\s|\bor\b|,\s+then\b|\bthen\b/i.test(pre.slice(at)) && /[a-z]{5,}/i.test(pre.slice(at).replace(/\b(IV|then|first|dose|bolus|slowly|infusion|repeat|over|every)\b/gi, "")) ) return null;
    var tail = line.slice(hit.end, hit.end + 60).replace(/\*/g, "").split(/[;.]\s|\bthen\b|\d\s*(?:mg|mcg)\/kg/)[0], way = told(tail, pre.slice(at).replace(/\b(no|without) IV( access| line)?\b/gi, "")), ref = typeof best.x[1] === "function" ? best.x[1](way, hit.unit) : /\bPO\b|enteral|nebul|intranasal|rectal|\bIN\b/i.test(way) ? null : best.x[1];
    if (/\b(total|at|up to|in all)\s*\**$/i.test(pre.trim())) return null;
    if (!ref || /\/(?:day|h)\b|per day|a day/.test(tail.slice(0, 14)) || /\d\s*mL\/kg/.test(line.slice(hit.end, hit.end + 30))) return null;
    var g = get(ref); if (conv(1, hit.unit, g.unit) == null || !g.list.length) return null; if (g.id === "lorazepam") g.list = g.list.slice(0, 1); var v = ml(g, hit.lo, hit.hi, hit.unit)[0]; if (v && v.small && g.all[1]) { g.list = [g.all[1]]; v = ml(g, hit.lo, hit.hi, hit.unit)[0]; } return v || null;
  }
  return { row: row, inline: inline, map: M, get: get, routeOf: route, rate: rate };
})();
