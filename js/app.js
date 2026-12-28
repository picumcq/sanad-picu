"use strict";
(function () {
  /* ---------- State ---------- */
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var main = $("#main"), ST = { weight: null, age: null, ga: null, ht: null, sex: null, at: null, pins: [], recent: [], use: {} };
  var RD = { sys: null, dia: null };   // the BP reading being checked, never stored
  function forget() { RD.sys = RD.dia = null; ST.weight = ST.age = ST.ga = ST.ht = ST.sex = ST.at = null; }
  try { ST = Object.assign(ST, JSON.parse(localStorage.getItem(APP.store) || "{}")); } catch (e) {}
  // The three old QTc tools are one page now: carry favorites and use counts over.
  var OLDQT = /^#\/calc\/qtc-(bazett|fridericia|hodges)$/, QT = "#/calc/qtc";
  ["pins", "recent"].forEach(function (k) { ST[k] = (ST[k] || []).map(function (h) { return OLDQT.test(h) ? QT : h === "#/pathway/oncologic-emergencies" ? "#/pathway/mediastinal-mass" : h; }).filter(function (h, i, a) { return a.indexOf(h) === i; }); });
  Object.keys(ST.use || {}).forEach(function (h) { if (OLDQT.test(h)) { ST.use[QT] = (ST.use[QT] || 0) + ST.use[h]; delete ST.use[h]; } });
  if (ST.at && Date.now() - ST.at > APP.patientHours * 36e5) forget();
  function save() { try { localStorage.setItem(APP.store, JSON.stringify(ST)); } catch (e) {} }
  save();
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function by(list, id) { return list.find(function (x) { return x.id === id; }); }
  // Every list reads from A to Z: systems, topics, drug groups, drugs, tools and scores.
  function az(x, y) { return x.localeCompare(y, "en", { sensitivity: "base", numeric: true, ignorePunctuation: true }); }
  function sortBy(list, k) { return list.sort(function (x, y) { return az(x[k], y[k]); }); }
  sortBy(SYSTEMS, "name"); sortBy(PATHWAYS, "title"); sortBy(DRUGS, "name"); sortBy(CALC_GROUPS, "name"); sortBy(SCORES, "name");
  var CALCS = sortBy(CORE_CALCS.concat(LIB_CALCS), "name"), COUNT = PATHWAYS.length + " pathways, " + DRUGS.length + " drugs, " + CALCS.length + " calculators and " + SCORES.length + " scores";
  function ageText(a) { if (a == null) return ""; if (a < 1 / 12) return Math.round(a * 365) + " d"; if (a < 2) return Math.round(a * 12) + " mo"; return Dose.num(a) + " y"; }
  // Newborn helpers. Postmenstrual age is kept for the first year; after that prematurity no longer changes a dose here.
  function pma() { return ST.ga != null && ST.age != null && ST.age < 1 ? ST.ga + ST.age * 365 / 7 : null; }
  function newborn() { var m = pma(); return ST.age != null && ST.age <= 28 / 365 + 1e-6 || m != null && m < 44; }
  function who() { var m = pma(); return ageText(ST.age) + (m != null && ST.ga < 37 ? ", " + Math.floor(m + 0.02) + " wk PMA" : ""); }
  function neoNote() { return newborn() ? '<div class="neo">' + ic("kid") + '<p><b>Newborn' + (ST.ga != null && ST.ga < 37 ? ", born at " + ST.ga + " weeks" : "") + '.</b> Amounts here follow doses for 1 month and over unless a line says newborn. Many drugs require longer intervals. Use <a href="#/calc/neo-abx">newborn antibiotic doses</a>, <a href="#/pathway/preterm-picu">the preterm page</a> and your neonatal formulary.</p></div>' : ""; }

  /* ---------- Icons ---------- */
  var IC = { print: "M7 8V3h10v5M7 17H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-3M7 14h10v7H7z", ruler: "M3 16.5 16.5 3 21 7.5 7.5 21zM7 12.5l2 2M10 9.5l3 3M13 6.5l2 2",
    cuff: "M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 13.500l3.500-5M12 6v1.500M6.500 12H8M16 12h1.500M9.500 17h5",
    star: "M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900-4.300-4.100 5.900-.8z", lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z",
    home: "M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z", list: "M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01", pill: "M10.5 20.5a5 5 0 0 1-7-7l7-7a5 5 0 0 1 7 7zM7 10l7 7", calc: "M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8.500 7h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01", pulse: "M3 12h4l2.500-7 5 14 2.500-7h4", search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4", pin: "M12 17v4M8 3h8l-1 6 3 4v1H6v-1l3-4z", back: "M15 5l-7 7 7 7", go: "M9 5l7 7-7 7", x: "M6 6l12 12M18 6L6 18", sheet: "M6 3h9l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8.500 12h7M8.500 16h5", check: "M5 12.500l4.500 4.500L19 7.500", book: "M5 4h10a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h10", figure: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4", kid: "M12 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21v-7a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v7",
    respiratory: "M12 3v9M12 9c-2 0-3 1.500-3 3.500V17c0 2-1.500 3-3.500 3S3 18.500 3 16.500C3 12 5 7 7.500 7 9 7 9 8.500 9 10M12 9c2 0 3 1.500 3 3.500V17c0 2 1.500 3 3.500 3s2.500-1.500 2.500-3.500C21 12 19 7 16.500 7 15 7 15 8.500 15 10", cardiovascular: "M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11z", neurology: "M12 5a3 3 0 0 0-5.500 1.500A3.500 3.500 0 0 0 4.500 12 3.500 3.500 0 0 0 7 18a3 3 0 0 0 5 1zM12 5a3 3 0 0 1 5.500 1.500 3.500 3.500 0 0 1 2 5.500 3.500 3.500 0 0 1-2.500 6 3 3 0 0 1-5 1z", renal: "M12 3.500s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z", endocrine: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9", infectious: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 7V3M12 21v-4M7 12H3M21 12h-4M8.500 8.500L5.500 5.500M18.500 18.500l-3-3M15.500 8.500l3-3M5.500 18.500l3-3", trauma: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z", gi: "M9 3v5c0 2-4 3-4 7a5 5 0 0 0 5 5c6 0 9-4 9-9a4 4 0 0 0-7-2.500", hemeonc: "M7 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM16 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM16.500 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", toxicology: "M9 3h6v4l2 3v10a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V10l2-3zM10 13l4 4M14 13l-4 4", postop: "M8 3.500h8a1.500 1.500 0 0 1 1.500 1.500v14a1.500 1.500 0 0 1-1.500 1.500H8A1.500 1.500 0 0 1 6.500 19V5A1.500 1.500 0 0 1 8 3.500zM6.500 8.500h11M6.500 15.500h11M10.500 11h.01M13.500 11h.01M10.500 13.200h.01M13.500 13.200h.01", surgery: "M12 20S4 15 4 9a4 4 0 0 1 8-1.500A4 4 0 0 1 20 9c0 6-8 11-8 11zM12 9v7M10 10.500h4M10 13h4", wave: "M3 17c2 0 2-10 5-10s3 10 5 10 2-6 4-6 2 6 4 6", support: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 15.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM5.700 5.700l3.800 3.800M14.500 14.500l3.800 3.800M18.300 5.700l-3.800 3.800M9.500 14.500l-3.800 3.800"
  };
  function ic(n, c) { return '<svg class="ic ' + (c || "") + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (IC[n] || IC.list) + '"/></svg>'; }

  /* ---------- Text: weight-based amounts appear beside every per-kg dose ---------- */
  function rich(line, dose) {
    var hits = dose && ST.weight ? Dose.scan(line, ST.weight) : [], out = "", at = 0;
    hits.forEach(function (h, i) { out += line.slice(at, h.end) + "\u0001" + i + "\u0002"; at = h.end; });
    out = esc(out + line.slice(at)).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*\*/g, "");
    return out.replace(/\u0001(\d+)\u0002/g, function (_, i) { var h = hits[i]; return ' <span class="dose' + (h.capped ? " cap" : "") + '">' + esc(h.text) + (h.capped ? "<i>max</i>" : h.uncapped ? "<i>check adult max</i>" : "") + "</span>"; });
  }
  function limits(id) {
    return '<p class="muted small">The dose in green is calculated for this patient and capped at the maximum. Source under each dose; “usual practice” means the value is widely used but not stated in the references consulted.</p><ul class="lim">' + PATH_LIMITS[id].split(" ").map(function (k) {
      var r = LIMITS[k], x = Dose.limit(r, ST.weight, ST.age);
      return "<li><b>" + esc(r[0]) + "</b><span>" + esc(r[1]) + (x && x.off ? ' <em class="off">Not indicated for this age or weight</em>' : x ? " " + x.hits.map(function (h) { return '<span class="dose' + (h.capped ? " cap" : "") + '">' + esc(h.text) + (h.capped ? "<i>max</i>" : h.uncapped ? "<i>check adult max</i>" : "") + "</span>"; }).join(" ") : "") + "<small>" + esc(r[3]) + '</small></span><span class="mx"><i>Max</i> ' + esc(r[2]) + "</span></li>";
    }).join("") + "</ul>";
  }
  function lead(s) { return s.replace(/^([A-Z][^:<.]{2,34}):\s/, "<b>$1:</b> "); }
  // Lines under a step: ">> head | head", "> [age or kg range] label | item ;; item", "- point". A row outside this child's range is dimmed and shows no amount.
  function fits(tag) { if (tag && tag.indexOf(" ") > 0) { var all = tag.split(" ").map(fits); return all.indexOf(false) > -1 ? false : all.indexOf(null) > -1 ? null : true; } var m = tag && tag.match(/^([\d.]+)-([\d.]*)(kg)?$/), v = m && (m[3] ? ST.weight : ST.age); return !m || v == null || !(v >= 0) ? null : v >= +m[1] - 1e-6 && (!m[2] || v < +m[2] - 1e-6); }
  function sub(lines, dose) {
    var out = "", rows = [], pts = [], heads = null;
    function flush() {
      if (rows.length) { out += '<table class="rx' + (heads && heads.length > 2 ? " rx3" : "") + (heads && heads.length > 3 ? " rx4" : "") + '">' + (heads ? "<thead><tr>" + heads.map(function (h) { return '<th scope="col">' + esc(h) + "</th>"; }).join("") + "</tr></thead>" : "") + "<tbody>" + rows.join("") + "</tbody></table>"; rows = []; heads = null; }
      if (pts.length) { out += '<ul class="pts">' + pts.join("") + "</ul>"; pts = []; }
    }
    lines.forEach(function (l) {
      if (l.slice(0, 2) === "- ") { if (rows.length) flush(); pts.push("<li>" + rich(l.slice(2), dose) + "</li>"); return; }
      if (pts.length) flush();
      if (l.slice(0, 2) === ">>") { heads = l.slice(2).split("|").map(function (x) { return x.trim(); }); return; }
      var m = l.match(/^>\s*(?:\[([\d.]+-[\d. kg-]*)\]\s*)?(.*)/), c = m[2].split("|").map(function (x) { return x.trim(); }), ok = fits(m[1]);
      rows.push("<tr" + (ok == null ? "" : ok ? ' class="me"' : ' class="no"') + '><th scope="row">' + rich(c[0]) + (ok ? "<em>This patient</em>" : "") + "</th>" + c.slice(1).map(function (x) { return "<td>" + x.split(";;").map(function (y) { return "<div>" + rich(y.trim(), dose && ok !== false) + "</div>"; }).join("") + "</td>"; }).join("") + "</tr>");
    });
    flush(); return out;
  }
  // How a table fits a phone: two columns wrap, three to six become one card per row, and a wide grid of numbers scrolls.
  function phone(L, at) {
    var w = []; for (var i = at; i < L.length && (/^\|.*\|$/.test(L[i].trim()) || !L[i].trim()); i++) L[i].trim().slice(1, -1).split("|").forEach(function (c, k) { w[k] = Math.max(w[k] || 6, Math.min(34, c.replace(/\*\*/g, "").trim().length)); });
    var px = w.reduce(function (a, c) { return a + c * 7.4 + 24; }, 0); return px < 285 ? "" : w.length === 2 ? " fit" : w.length < 7 ? " cds" : "";
  }
  function prose(text, o) {
    o = o || {}; var html = "", open = "", n = 0, heads = [];
    function to(tag) { if (open === tag) return; if (open) html += open === "table" ? "</tbody></table></div>" : "</" + open + ">"; open = tag; if (tag) html += "<" + tag + (tag === "ol" ? ' class="steps"' : tag === "ul" ? ' class="pts"' : "") + ">"; }
    var L = String(text || "").split("\n"), SUB = /^(>|- )/, held = false; // "---" ends a step, so the table after it stands alone
    L.forEach(function (l, at) {
      l = l.trim(); if (!l) return; if (l === "---") { held = false; return; } var m, kids = [];
      if (SUB.test(l)) { if (!held) { for (var j = at; j < L.length && SUB.test(L[j].trim()); j++) kids.push(L[j].trim()); held = true; to(""); html += sub(kids, o.dose); } return; }
      held = !/^(### |\|)/.test(l); for (var k = at + 1; k < L.length && SUB.test(L[k].trim()); k++) kids.push(L[k].trim()); kids = kids.length ? sub(kids, o.dose) : "";
      if (/^\|.*\|$/.test(l)) { var cells = l.slice(1, -1).split("|").map(function (x) { return rich(x.trim(), o.dose); }), first = open !== "table"; to("table"); if (first) html = html.replace(/<table>$/, '<div class="tb' + phone(L, at) + '"><table>') + "<thead>"; html += "<tr>" + cells.map(function (x, i) { if (first) heads[i] = l.slice(1, -1).split("|")[i].trim(); return first ? '<th scope="col">' + x + "</th>" : i ? '<td data-h="' + esc(heads[i] || "") + '">' + x + "</td>" : '<th scope="row">' + x + "</th>"; }).join("") + "</tr>" + (first ? "</thead><tbody>" : ""); return; }
      if (/^### /.test(l)) { to(""); n = 0; html += "<h3>" + esc(l.slice(4)) + "</h3>"; return; }
      if ((m = l.match(/^(\d+)\.\s+(.*)/))) { to("ol"); n++; html += '<li><button class="sn" data-act="step" aria-pressed="false" aria-label="Mark step ' + n + ' done"><span>' + m[1] + "</span>" + ic("check") + "</button><div>" + lead(rich(m[2], o.dose)) + kids + "</div></li>"; }
      else if (/^•\s*/.test(l)) { to("ul"); html += "<li>" + lead(rich(l.replace(/^•\s*/, ""), o.dose)) + kids + "</li>"; }
      else { to("ul"); html += "<li>" + lead(rich(l, o.dose)) + kids + "</li>"; }
    });
    to(""); return html;
  }
  // Long notes under a tool: each sentence is its own point, unless the text already has rows.
  function facts(text) {
    text = String(text || "").trim(); if (!text) return "";
    if (/^[>-]/m.test(text)) return prose(text.split("\n").map(function (l) { return /^(>|- |---)/.test(l) ? l : l.replace(/([.!])\s+(?=[A-Z])/g, "$1\n"); }).join("\n"));
    var L = text.split(/(?<=[a-z0-9)%\]²]{2}[.;])\s+(?=[A-Z])/); return L.length < 2 ? "<p>" + esc(text) + "</p>" : '<ul class="pts">' + L.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>";
  }
  function sources(text) {
    return '<ul class="src">' + String(text || "").split(/\n|;\s(?=[A-Z][\w-]+ (?:et al|&|[A-Z]{1,3}\b))/).filter(Boolean).map(function (l) {
      return "<li>" + esc(l.trim()).replace(/(?:DOI:\s*|doi:)(10\.\d{4,}\/[^\s;]+?)([).;]*)(?=\s|;|$)/gi, function (_, d, t) { var o = (d.match(/\(/g) || []).length - (d.match(/\)/g) || []).length; if (o > 0 && t[0] === ")") { d += ")"; t = t.slice(1); } return '<a href="https://doi.org/' + d + '" target="_blank" rel="noopener">DOI</a>' + t; }).replace(/PMID:?\s*(\d{6,8})/g, '<a href="https://pubmed.ncbi.nlm.nih.gov/$1/" target="_blank" rel="noopener">PubMed</a>').replace(/(^|\s)(https:\/\/[^\s<]+)/g, '$1<a href="$2" target="_blank" rel="noopener">Web page</a>') + "</li>";
    }).join("") + "</ul>";
  }

  /* ---------- Search ---------- */
  var ALIAS = { "mediastinal-mass": "anterior mediastinal mass svc superior vena cava syndrome obstruction lymphoma airway oncologic emergencies biopsy steroid orthopnea", "cord-compression": "spinal cord compression mscc back pain weak legs paraplegia epidural tumor oncologic emergencies neuroblastoma cauda equina dexamethasone", "clabsi": "crbsi central line infection bloodstream catheter sepsis lock salvage hospital acquired infection hai nosocomial bundle port hickman picc", "vap": "ventilator associated pneumonia hap hospital acquired pneumonia tracheitis vat vae pedvae aspirate hai nosocomial bundle", "cauti": "catheter urinary tract infection uti foley candiduria hai nosocomial hospital acquired bundle", "ssi": "surgical site wound infection mediastinitis sternal necrotizing fasciitis prophylaxis cefazolin hai nosocomial hospital acquired", "c-difficile": "cdiff c diff cdi clostridium clostridioides pseudomembranous colitis diarrhea megacolon oral vancomycin hai nosocomial hospital acquired", "hypothyroid-infant": "congenital hypothyroidism neonatal ch tsh screen cretinism myxedema coma crisis levothyroxine baby newborn", "thyroid-storm": "thyrotoxicosis hyperthyroid graves crisis methimazole iodine lugol sski neonatal graves", "burch-wartofsky": "bwps thyroid storm score", "anaphylaxis": "allergic allergy reaction anaphylactic shock hives urticaria angioedema epipen autoinjector adrenaline im bee sting peanut latex tryptase biphasic refractory", "kings-college": "kch kcc liver transplant alf paracetamol acetaminophen criteria king college", "fio2-device": "fio2 oxygen nasal cannula prongs litre liter lpm mask simple venturi non-rebreather nrb hfnc bvm o2", "acute-liver-failure": "alf palf hepatic encephalopathy grade west haven kings college plex ammonia", "resp-failure": "oxygen fio2 nasal cannula mask venturi non-rebreather interface device litre", "abdominal-compartment": "acs iah iap app intra-abdominal hypertension pressure bladder pressure intravesical tense abdomen distension decompressive laparotomy open abdomen silo bogota vac", "iap": "acs iah app bladder pressure intravesical intra-abdominal pressure perfusion cmh2o mmhg", "plasma-exchange": "plex tpe plasmapheresis apheresis exchange albumin ffp citrate acd-a ttp tma gbs guillain myasthenia nmdar anti-gbm goodpasture adem tamof asfa centrifuge membrane", "plex": "plex tpe plasmapheresis plasma volume albumin", "plex-course": "plex tpe igg igm rebound sessions", "hfov": "oscillator oscillation 3100a 3100b amplitude delta p hertz hz frequency wiggle bias flow mean airway pressure cuff leak recruitment staircase", "ecg": "ekg electrocardiogram 12 lead rhythm strip arrhythmia pr qrs qt qtc intervals axis wpw delta wave svt vt torsades brugada pericarditis alcapa long qt u wave osborn av block mobitz wenckebach flutter fibrillation tricyclic digoxin pacing capture sensing", "arterial-line": "a-line aline art line invasive bp blood pressure waveform trace damping overdamped underdamped dicrotic notch fast flush square wave transducer level zero pulse pressure variation ppv pulsus paradoxus alternans", "postop-general": "post op postoperative surgery surgical recovery handover bleeding drain laparotomy epidural pca fever ileus pain ponv", "postop-neurosurgery": "post op postoperative neurosurgery craniotomy brain tumor tumour evd external ventricular drain diabetes insipidus di triphasic posterior fossa cerebellar mutism craniopharyngioma pituitary craniosynostosis chiari avm moyamoya shunt spine", "tracheostomy-care": "trach trache tracheotomy stoma cannula decannulation bjork koltai starplasty percutaneous speaking valve passy muir cuff suction granuloma innominate fistula blocked tube dislodged", "tube-line-sizes": "equipment central line cvc cvl length depth size chest tube drain ngt ng og nasogastric foley urinary catheter cannula iv arterial io intraosseous blade laryngoscope lma suction umbilical uvc uac dialysis bp cuff pads", "fluids": "maintenance iv fluid holliday segar 421 4-2-1 dehydration deficit replacement 1.5 twice double insensible water loss iwl evaporation rate", "pgcs": "coma pediatric pediatric infant intubated tube grimace verbal consciousness", "paracetamol": "acetaminophen panadol adol tylenol fever pain", "ibuprofen": "brufen fever pain nsaid", "ondansetron": "zofran vomiting antiemetic", "diphenhydramine": "benadryl antihistamine allergy dystonia", "naloxone": "narcan opioid antidote", "flumazenil": "benzodiazepine antidote", "ipratropium": "atrovent nebulizer", "levalbuterol": "xopenex nebulizer", "terbutaline": "bricanyl", "aminophylline": "theophylline", "heliox": "helium", "acetylcysteine-neb": "nac n-acetylcysteine mucomyst mucolytic nebulizer", "dornase": "dornase alpha dnase mucolytic nebulizer", "saline-neb": "3% saline 7% saline nebulizer hypertonic", "glycopyrrolate": "robinul secretions drooling", "epinephrine-neb": "racemic adrenaline nebulizer croup stridor", "dexamethasone": "decadron croup extubation", "budesonide": "pulmicort nebulizer croup", "methylprednisolone": "solumedrol steroid", "prednisolone": "prednisone steroid", "tobramycin-neb": "tobi inhaled", "aztreonam-neb": "cayston inhaled", "nitric-oxide": "ino pulmonary hypertension", "sildenafil": "revatio viagra pulmonary hypertension", "caffeine": "cafcit apnea apnea preterm", "resp-meds": "respiratory nebulizer nebulizer nebs mucolytic nac n-acetylcysteine acetylcysteine mucomyst dornase alpha alfa dnase pulmozyme ipratropium atrovent albuterol ventolin levalbuterol xopenex terbutaline aminophylline theophylline magnesium heliox hypertonic saline 3% 7% racemic epinephrine budesonide pulmicort dexamethasone methylprednisolone prednisolone tobramycin aztreonam caffeine nitric oxide sildenafil glycopyrrolate", "bp-lowering": "hypertension hypertensive emergency crisis drop reduce reduction 25% 8 hours 24 hours target map ", "bp-percentile": "bp hypertension htn high blood pressure percentile centile aap flynn stage", "epinephrine": "adrenaline epi", "norepinephrine": "noradrenaline levophed norad", "salbutamol": "albuterol ventolin", "dka": "diabetic ketoacidosis ketones", "cardiac-arrest": "arrest cpr code blue pals", "rsi-airway": "intubation rsi ett tube airway", "status-epilepticus": "seizure fits convulsion", "status-asthmaticus": "asthma wheeze", "upper-airway": "croup epiglottitis stridor", "septic-shock": "sepsis", "severe-tbi": "head injury trauma icp", "hyperkalemia": "potassium high k hyperkalemia", "hyponatremia-siadh": "sodium low na", "aki-crrt": "aki kidney injury renal failure creatinine kdigo", "organophosphate-poisoning": "op pesticide insecticide", "scorpion-envenomation": "scorpion sting", "sodium-bicarbonate": "nahco3 bicarb", "levetiracetam": "keppra", "fosphenytoin": "phenytoin", "rocuronium": "paralysis nmb relaxant", "hypertonic-saline": "3% saline hts", "dextrose": "glucose d10 sugar", "hypoglycemia": "low glucose sugar hypo hypoglycemia", "co-methemoglobinemia": "carbon monoxide methylene blue", "burns": "parkland tbsa", "post-rosc": "after arrest cooling ttm", "svt": "tachycardia", "high-risk-poisonings": "antidote antidotes octreotide sulfonylurea pyridoxine isoniazid flumazenil physostigmine contraindicated", "poisoned-child": "overdose ingestion toxidrome toxidromes toxicology tox", "paracetamol-poisoning": "acetaminophen tylenol panadol nac acetylcysteine nomogram rumack", "salicylate-poisoning": "aspirin wintergreen", "toxic-alcohols": "methanol ethylene glycol antifreeze fomepizole isopropanol", "tca-poisoning": "tricyclic amitriptyline wide qrs sodium channel diphenhydramine bicarbonate", "cardiac-drug-poisoning": "ccb verapamil diltiazem amlodipine propranolol digoxin fab hdi high dose insulin glucagon", "opioid-sedative-poisoning": "morphine fentanyl methadone naloxone benzodiazepine flumazenil phenobarbital rigid chest", "iron-poisoning": "ferrous deferoxamine desferrioxamine", "caustic-battery": "corrosive alkali acid bleach drain cleaner button battery honey", "agitated-toxidrome": "anticholinergic antimuscarinic sympathomimetic cocaine amphetamine antihistamine", "local-anaesthetic-toxicity": "last lipid intralipid bupivacaine lidocaine", "picu-drug-emergencies": "pris propofol infusion syndrome magnesium nitroprusside vancomycin heparin bleeding error", "ph-crisis": "pulmonary hypertension nitric", "duct-dependent": "prostaglandin alprostadil blue baby coarctation", "necrotizing-enterocolitis": "nec", "peds-stroke": "stroke facial palsy", "brain-death-pathway": "apnea test dnc", "ett": "intubation endotracheal", "fluids": "maintenance 421 holliday", "energy": "joules shock defib cardioversion", "bilirubin": "jaundice bili tsb tcb hyperbilirubinemia phototherapy light exchange nomogram bhutani aap newborn neonatal", "neonatal-jaundice": "bilirubin bili hyperbilirubinemia hyperbili icterus kernicterus phototherapy lights exchange transfusion g6pd coombs dat rh abo hemolytic disease ivig cholestasis biliary", "bind-m": "kernicterus bilirubin jaundice encephalopathy", "peritoneal-dialysis": "pd acute tenckhoff dialysate exchange dwell leak drain pleural hydrothorax cfpd continuous flow tidal cycler burette omentum sieving", "pd-fill": "pd tenckhoff dialysate drain ultrafiltration", "renal-angina": "rai aki risk prediction kidney injury", "pd-abx": "peritonitis intraperitoneal cefepime vancomycin ceftazidime cefazolin gentamicin dialysate", "ckrt": "crrt cvvh cvvhdf dialysis citrate hemofilter access alarm return alarm tmp transmembrane pressure filter pressure clotting clogging filtration fraction blood leak air alarm effluent replacement predilution postdilution pre filter post filter before after split cvvhd epoprostenol ammonia zbuf prime", "cerebral-salt-wasting": "csw", "ecmo-vv": "oxygenator recirculation alarm chatter suction low flow sweep gas pump stop hand crank pressure drop membrane lung air clamp", "ecmo-va": "harlequin north south limb perfusion alarm chatter low flow lv distension left ventricle vent pump stop clamp flat arterial trace tamponade differential hypoxemia", "vent-cmv": "ventilator settings mechanical ventilation peep tidal volume", "vent-trouble": "dope high pressure alarm auto-peep loops asynchrony waveform graphics scalar curve flow volume plateau peak stress index batman sign double trigger reverse trigger flow starvation leak saw-tooth sawtooth aprv prvc bird beak scooping", "hfov": "oscillator amplitude map hertz", "super-refractory-se": "ketamine pentobarbital midazolam infusion burst suppression", "preterm-picu": "premature nicu neonate newborn", "meningitis": "csf lumbar puncture", "op-tof": "tetralogy fallot", "op-switch": "tga transposition arterial switch", "op-norwood": "hlhs stage 1", "op-glenn": "bcps stage 2", "op-fontan": "stage 3 single ventricle", "op-btt": "blalock shunt mbts", "op-coarctation": "coa arch", "postop-approach": "cardiac surgery handover csicu", "postop-jet": "junctional ectopic tachycardia", "postop-lcos": "low cardiac output milrinone", "postop-pacing": "pacemaker wires", "pgcs": "coma scale gcs" };
  function alias(id) { var a = ""; Object.keys(ALIAS).forEach(function (k) { if (id === k || (id.indexOf(k) === 0 && k.length > 8)) a += " " + ALIAS[k]; }); return a; }
  function plain(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/haem/g, "hem").replace(/aemi/g, "emi").replace(/anaes/g, "anes").replace(/oe(?=dem|soph|str)/g, "e").replace(/(rrh|pn)oea/g, "$1ea").replace(/paed/g, "ped").replace(/aciclo/g, "acyclo").replace(/(tum|col|behavi|fav)our/g, "$1or").replace(/(cent|lit)re\b/g, "$1er").replace(/([lmnrtgcd])iz/g, "$1is").replace(/[–—]/g, "-"); }
  // Tools that end in an order: listed first in Tools, linked from the top of their chapter.
  var RX = ["bp-lowering", "ckrt", "digoxin-fab", "dka", "ecmo-start", "exchange-volume", "fluid-plan", "fluids", "hfov-start", "high-dose-insulin", "nac-bags", "naloxone-infusion", "neo-abx", "parkland", "partial-exchange", "pd-abx", "pd-fill", "plex", "resp-meds", "vent-start"];
  var INDEX = [].concat(
    [{ t: "Arrest timer", k: "Tool", h: "#/arrest", a: "cpr code blue cardiac arrest rosc metronome compressions record document print events", w: 3 }, { t: "Emergency drug sheet", k: "Tool", h: "#/sheet", a: "resus doses weight tube size defib crash card", w: 3 }, { t: "Normal vital signs by age", k: "Tool", h: "#/vitals", a: "heart rate hr respiratory rate rr blood pressure bp map mean arterial pressure normal range tachycardia hypotension", w: 3 }, { t: "Figures", k: "Tool", h: "#/figures", a: "images pictures ecg", w: 0 }],
    PATHWAYS.map(function (p) { return { t: p.title, k: "Pathway", h: "#/pathway/" + p.id, a: alias(p.id) + " " + p.id, b: PATHWAY_CONTENT[p.id].treatment + (PATHWAY_CONTENT[p.id].differentials || "") + (PATHWAY_CONTENT[p.id].extra || []).map(function (x) { return x[1] + " " + (x[2].t ? x[2].title + " " + x[2].t : x[2]); }).join(" "), w: p.star ? 2 : 1 }; }),
    DRUGS.map(function (d) { return { t: d.name, k: "Drug", h: "#/drug/" + d.id, a: alias(d.id) + " " + d.category + " " + (d.aka || ""), w: 2 }; }),
    CALCS.map(function (c) { return { t: c.name, k: "Calculator", h: "#/calc/" + c.id, a: alias(c.id) + " calculator" + (RX.indexOf(c.id) > -1 ? " prescription print " : " ") + (c.blurb || ""), w: 0 }; }),
    SCORES.map(function (s) { return { t: s.name, k: "Score", h: "#/score/" + s.id, a: s.id, w: 1 }; })
  ).map(function (x) { x.pt = plain(x.t); x.pa = plain(x.a || ""); x.pb = plain(x.b || ""); x.pk = plain(alias(x.h.split("/")[2] || "")).split(" "); return x; });
  function find(q) {
    var ws = plain(q).split(/[^a-z0-9%+.]+/).filter(Boolean); if (!ws.length) return [];
    return INDEX.map(function (x) {
      var s = 0; for (var i = 0; i < ws.length; i++) { var w = ws[i], n = 0, r = new RegExp("(^|[^a-z0-9])" + w.replace(/[^a-z0-9]/g, "\\$&"));
        if (x.pt === w) n = 120; else if (x.pk.indexOf(w) > -1) n = 95; else if (x.pt.indexOf(w) === 0) n = 90; else if (r.test(x.pt)) n = 70; else if (r.test(x.pa)) n = 62; else if (w.length > 2 && x.pt.indexOf(w) > -1) n = 40; else if (w.length > 3 && r.test(x.pb)) n = 12; if (!n) return null; s += n; }
      return { x: x, s: s / ws.length + x.w * 3 - x.t.length / 60 };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 40).map(function (r) { return r.x; });
  }
  var KI = { Pathway: "list", Drug: "pill", Calculator: "calc", Score: "check", Tool: "sheet" }, sel = 0;
  function results(q) {
    var r = q ? find(q) : ST.recent.map(function (h) { return INDEX.find(function (x) { return x.h === h; }); }).filter(Boolean); sel = 0;
    $("#sr").innerHTML = r.length ? (q ? "" : '<p class="muted small pad">Opened recently</p>') + "<ul>" + r.map(function (x, i) { return '<li><a href="' + x.h + '"' + (i ? "" : ' class="on"') + ">" + ic(KI[x.k]) + "<span>" + esc(x.t) + "</span><small>" + x.k + "</small></a></li>"; }).join("") + "</ul>" : q ? '<p class="empty">Nothing matches “' + esc(q) + '”. Try a drug name, a diagnosis or a short form such as DKA.</p>' : '<p class="empty">Search ' + COUNT + '.</p>';
  }
  function openSearch() { var d = $("#search"); d.innerHTML = '<form method="dialog" class="sbox">' + ic("search") + '<input id="sq" type="search" placeholder="Diagnosis, drug or score" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="go" aria-label="Search"><button class="link" value="x">Close</button></form><div id="sr"></div>'; if (!d.open) d.showModal(); $("#sq").focus(); results(""); }

  /* ---------- Patient ---------- */
  var HUE = { Gray: "#8b9490", Pink: "#ee8fb4", Red: "#d8433b", Purple: "#8a5bb5", Yellow: "#f0c52e", White: "#ffffff", Blue: "#3f7fd0", Orange: "#ee8a2b", Green: "#3d9a55" };
  function tape(w, tap) {
    return '<div class="tape" role="' + (tap ? "group" : "img") + '" aria-label="' + (tap ? "Length-tape zones" : "Tape zone " + (Dose.zone(w) || "outside range")) + '">' + Dose.ZONES.map(function (z) {
      var on = w && Dose.zone(w) === z[0], tag = tap ? "button" : "span", mid = Math.round((z[1] + z[2]) / 2 * 2) / 2;
      return "<" + tag + (tap ? ' type="button" data-act="zone" data-w="' + mid + '" aria-label="' + z[0] + " zone, " + mid + ' kg"' : "") + ' class="' + (on ? "on" : "") + '" style="--z:' + HUE[z[0]] + '"><i></i>' + (tap || on ? "<em>" + (tap ? z[0] : Dose.num(w) + " kg") + "</em>" : "") + "</" + tag + ">";
    }).join("") + "</div>";
  }
  // Wristband card: the strap takes the length-tape color of the weight.
  function bsa(p) { return p.weight && p.ht ? Math.sqrt(p.weight * p.ht / 3600) : null; }
  function band(p, sheet) {
    var z = Dose.zone(p.weight), any = p.weight || p.age != null, m = p === ST ? pma() : null, b = bsa(p), a = ageText(p.age).split(" ");
    var st = [["Weight", p.weight ? Dose.num(p.weight) : "", "kg", "pw"], ["Age", a[0], a[1] || "", "pa"], ["Height", p.ht ? Dose.num(p.ht) : "", "cm", "pht"], ["BSA", b ? b.toFixed(2) : "", "m²", p.weight ? "pht" : "pw"]];
    var sub = !any ? "Enter weight and age once. All doses and formulas are calculated." : [m != null && ST.ga < 37 ? Math.floor(m + 0.02) + " weeks PMA" : "", p.sex ? (p.sex === "m" ? "Male" : "Female") : "", z ? z + " on the length tape" : ""].filter(Boolean).join(" · ") || (p.weight ? "Doses use this weight" : "Enter a weight for doses");
    return '<div class="band' + (z ? "" : " nz") + '" style="--z:' + (HUE[z] || "var(--sunk)") + '"><div class="strap" aria-hidden="true"><i></i><i></i><i></i></div><div class="bb"><div class="bh"><span class="av">' + ic("kid") + "</span><div><b>" + (any ? "This patient" : "No patient yet") + "</b><span>" + sub + "</span></div></div><" + (sheet ? "div" : 'div role="group" aria-label="Patient numbers"') + ' class="st">' + st.map(function (x) { var v = x[1] ? '<b class="num">' + x[1] + "<i>" + x[2] + "</i></b>" : '<b class="no">' + (sheet || x[0] === "BSA" ? "–" : "Add") + "</b>"; return sheet ? "<div><small>" + x[0] + "</small>" + v + "</div>" : '<button data-act="patient" data-to="' + x[3] + '"><small>' + x[0] + "</small>" + v + "</button>"; }).join("") + "</div></div></div>";
  }
  function openPatient(to) {
    var d = $("#patient"), a = ST.age, u = a == null || a >= 2 ? "y" : a < 60 / 365 ? "d" : "m", k = { y: 1, m: 12, d: 365 }[u];
    function f(id, lab, v, unit) { return '<label class="pr"><span>' + lab + '</span><input id="' + id + '" inputmode="decimal" autocomplete="off" placeholder="–" value="' + v + '">' + unit + "</label>"; }
    d.innerHTML = '<form method="dialog"><header><h2 id="pt-h">Patient</h2><button class="ib" value="x" aria-label="Close">' + ic("x") + '</button></header><div id="pcard"></div><div class="pg">' + f("pw", "Weight", ST.weight || "", "<em>kg</em>") + '</div><p class="hint">Measured weight is preferred. <button type="button" class="link" data-act="est">Estimate from age</button></p><p class="lab">No scale available? Select the length-tape color.</p>' + tape(ST.weight, true) +
      '<div class="pg">' + f("pa", "Age", a == null ? "" : u === "d" ? Math.round(a * 365) : Dose.num(a * k), '<select id="pu" aria-label="Age unit">' + [["y", "years"], ["m", "months"], ["d", "days"]].map(function (o) { return '<option value="' + o[0] + '"' + (u === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>") + f("pht", "Height or length", ST.ht || "", "<em>cm</em>") +
      '<p class="hint" id="dobw"><button type="button" class="link" data-act="dob">Use date of birth</button></p>' +
      '<div class="seg" role="group" aria-label="Sex">' + [["m", "Male"], ["f", "Female"]].map(function (s) { return '<button type="button" data-act="sex" data-s="' + s[0] + '" aria-pressed="' + (ST.sex === s[0]) + '">' + s[1] + "</button>"; }).join("") + '</div></div><div class="pg" id="gaw"' + (a != null && a < 1 ? "" : " hidden") + ">" + f("pg", "Gestational age (weeks)", ST.ga == null ? "" : ST.ga, "<em>weeks</em>") + '</div><p class="hint">Height and sex are optional. Used for BP limits, BSA, renal and energy formulas.</p><div class="pfoot"><p id="perr" class="err" role="alert"></p><div class="row2"><button type="button" class="btn" data-act="psave">Use for all doses</button><button type="button" class="btn ghost" data-act="pclear">Clear</button></div><p class="muted small keep">' + ic("lock") + "Numbers only. Stored on this device only, deleted after " + APP.patientHours + " hours.</p></div></form>";
    preview(); if (!d.open) d.showModal(); if (to && $("#" + to)) { $("#" + to).focus(); $("#" + to).select(); }
  }
  function pSex() { var s = $('#patient [data-act="sex"][aria-pressed="true"]'); return s ? s.dataset.s : null; }
  function preview() {
    function ok(v, lo, hi) { return v != null && v >= lo && v <= hi ? v : null; }
    var w = ok(readNum($("#pw").value), 0.4, 200); $("#pcard").innerHTML = band({ weight: w, age: ok(pAge(), 0, 21), ht: ok(readNum($("#pht").value), 20, 220), sex: pSex() }, true);
    var z = Dose.zone(w); $$("#patient .tape button").forEach(function (b, i) { b.classList.toggle("on", Dose.ZONES[i][0] === z); });
  }
  function readNum(v) { v = String(v).trim().replace(",", ".").replace(/[٠-٩]/g, function (c) { return "٠١٢٣٤٥٦٧٨٩".indexOf(c); }).replace("٫", "."); if (v === "") return null; return /^-?\d*\.?\d+$/.test(v) || /^-?\d+\.$/.test(v) ? parseFloat(v) : NaN; }
  function pAge() { var a = readNum($("#pa").value); return a == null || isNaN(a) ? a : a / { y: 1, m: 12, d: 365 }[$("#pu").value]; }
  function dobAsk() { $("#dobw").innerHTML = '<label>Date of birth <input type="date" id="pdob" max="' + new Date().toISOString().slice(0, 10) + '"></label> Not saved, only the age is.'; $("#pdob").focus(); $("#pdob").addEventListener("change", function (e) { var y = (Date.now() - new Date(e.target.value + "T00:00").getTime()) / 31557600000; if (!(y >= 0 && y <= 21)) { $("#perr").textContent = "Enter a date of birth within the last 21 years."; return; } $("#perr").textContent = ""; var u = y >= 2 ? "y" : y < 60 / 365 ? "d" : "m"; $("#pu").value = u; $("#pa").value = u === "y" ? Dose.num(y) : Math.floor(y * (u === "m" ? 12 : 365.25)); gaShow(); preview(); }); }
  function gaShow() { var a = pAge(); $("#gaw").hidden = !(a != null && a < 1); }
  function savePatient() {
    var w = readNum($("#pw").value), a = pAge(), g = a != null && a < 1 ? readNum($("#pg").value) : null, l = readNum($("#pht").value), e = "";
    if (w != null && !(w >= 0.4 && w <= 200)) e = "Enter a weight between 0.4 and 200 kg."; else if (a != null && !(a >= 0 && a <= 21)) e = "Enter an age between 0 and 21 years."; else if (g != null && !(g >= 22 && g <= 43)) e = "Enter a gestational age of 22 to 43 weeks, or leave empty."; else if (l != null && !(l >= 20 && l <= 220)) e = "Enter a height between 20 and 220 cm, or leave empty."; else if (w == null && a == null) e = "Enter a weight, or select a color.";
    if (e) { $("#perr").textContent = e; return; }
    if (a !== ST.age || w !== ST.weight) RD.sys = RD.dia = null; ST.weight = w; ST.age = a; ST.ga = g; ST.ht = l; ST.sex = pSex(); ST.at = Date.now(); save(); $("#patient").close(); chrome(); route(true); toast(w ? "Doses now use " + Dose.num(w) + " kg" : "Age saved");
  }

  /* ---------- Chrome ---------- */
  var NAV = [["#/", "home", "Home"], ["#/pathways", "list", "Pathways"], ["#/drugs", "pill", "Drugs"], ["#/tools", "calc", "Tools"], ["#/arrest", "pulse", "Arrest"]];
  function here(h) { var c = location.hash || "#/", seg = c.split("/")[1] || ""; if (h === "#/") return seg === ""; var m = { pathway: "pathways", drug: "drugs", calc: "tools", score: "tools", calculators: "tools", scores: "tools" }; return "#/" + (m[seg] || seg) === h; }
  function chrome() {
    var links = NAV.map(function (n) { return '<a href="' + n[0] + '"' + (here(n[0]) ? ' aria-current="page"' : "") + (n[1] === "pulse" ? ' class="red"' : "") + ">" + ic(n[1]) + "<span>" + n[2] + "</span></a>"; }).join("");
    $("#tabs").innerHTML = links;
    $("#side").innerHTML = '<a class="brand" href="#/">' + mark() + "<span><b>" + APP.name + "</b><small>" + APP.tagline + '</small></span></a><button class="sbtn" data-act="search">' + ic("search") + "<span>Search</span><kbd>/</kbd></button>" + '<div class="nav">' + links + '</div><div class="nav minor"><a href="#/sheet"' + (here("#/sheet") ? ' aria-current="page"' : "") + ">" + ic("sheet") + '<span>Emergency sheet</span></a><a href="#/pathway/vent-cmv"' + (here("#/pathway/vent-cmv") ? ' aria-current="page"' : "") + ">" + ic("wave") + '<span>Ventilator</span></a><a href="#/figures"' + (here("#/figures") ? ' aria-current="page"' : "") + ">" + ic("figure") + '<span>Figures</span></a></div>';
    var seg = (location.hash || "#/").split("/")[1] || "", deep = ["pathway", "drug", "calc", "score", "sheet", "vitals", "figures", "evidence"].indexOf(seg) > -1, z = Dose.zone(ST.weight);
    $("#top").innerHTML = (deep ? '<button class="ib back" data-act="back" aria-label="Back">' + ic("back") + "</button>" : '<a class="brand sm" href="#/">' + mark() + "<b>" + APP.name + "</b></a>") + '<button class="pt' + (ST.weight ? "" : " none") + '" data-act="patient">' + (ST.weight ? '<i style="--z:' + (HUE[z] || "transparent") + '" class="' + (z ? "" : "nz") + '"></i><b class="num">' + Dose.num(ST.weight) + " kg</b>" + (ST.age != null ? '<span class="num">' + who() + "</span>" : "") : ic("kid") + "<b>Set weight</b>") + '</button><button class="ib find" data-act="search" aria-label="Search">' + ic("search") + "</button>";
  }
  function mark() { return '<img class="mark" src="icons/icon.svg" width="30" height="30" alt="">'; }
  function toast(m) { var t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove("on"); }, 2400); }
  function copy(s) { (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(function () { toast("Copied"); }, function () { toast("Copy is blocked in this browser"); }); }

  /* ---------- Shared pieces ---------- */
  function row(href, title, sub, right, icon) { return '<li><a class="r" href="' + href + '">' + (icon ? ic(icon) : "") + "<span><b>" + esc(title) + "</b>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</span>" + (right || "") + ic("go", "go") + "</a></li>"; }
  function pinBtn() { var h = location.hash, on = ST.pins.indexOf(h) > -1; return '<button class="ib" data-act="pin" aria-pressed="' + on + '" aria-label="' + (on ? "Remove from favorites" : "Add to favorites") + '">' + ic("star") + "</button>"; }
  /* ---------- Normal range and ventilator start for this child ---------- */
  function cells(c) { return '<dl class="quick">' + c.map(function (q) { return "<div><dt>" + q[0] + '</dt><dd class="num">' + q[1] + "</dd><dd>" + q[2] + "</dd></div>"; }).join("") + "</dl>"; }
  function vitalCells() {
    var v = Dose.vitals(ST.age, pma()); if (!v) return "";
    // Use the height table when it applies, so this range never disagrees with the BP scales below it.
    var r = BP.ref(bpChild()), hi = r && r.s && !r.early, b = !hi ? [v.sbp, v.dbp] : r.nomid ? ["< " + r.s[1], "< " + r.d[1]] : [r.s[0] + "–" + (r.s[1] - 1), r.d[0] + "–" + (r.d[1] - 1)];
    return cells([["Heart rate", v.hr, "per min"], ["Respiratory rate", v.rr, "per min"], ["Blood pressure", b.join("<br>/ "), v.low ? "low: systolic < " + v.low : "mmHg"], ["Mean BP (MAP)", v.map[1] ? v.map[0] + "–" + v.map[1] : v.map[0] + " or more", v.map[1] ? "5th–50th centile" : "mmHg, weeks rule"]]);
  }
  // Two scales, one per pressure. Every zone has the same width, so close limits stay readable.
  function bpView(b, full) {
    var r = b.ref; if (!r.s) return "";
    function bar(lab, cut, v, g) {
      var n = cut.map(function (x, i) { return [x, r.marks[i], i]; }).filter(function (x, i) { return !(i && cut[i + 1] === x[0]) && !(r.nomid && !x[2]); }), k = n.length + 1, tint = r.kind === "neo" ? [0, 0, 2, 3] : [0, 0, 1, 2, 3], at = null;
      if (v != null) { var lo = n[0][0] - 25, e = [lo].concat(n.map(function (x) { return x[0]; }), [n[n.length - 1][0] + 25]), i = 0; while (i < k - 1 && v >= e[i + 1]) i++; at = Math.max(1.5, Math.min(98.5, (i + Math.max(0, Math.min(1, (v - e[i]) / (e[i + 1] - e[i])))) / k * 100)); }
      return '<div class="bpb"><p><span>' + lab + '</span>' + (v != null ? '<b class="num">' + v + "</b>" : "") + (g != null ? "<em>" + (g ? r.names[g] : b.low && lab === "Systolic" ? "Low" : "Not elevated") + "</em>" : "") + '</p><div class="tr" aria-hidden="true">' + [0].concat(n.map(function (x) { return x[2] + 1; })).map(function (z) { return '<i class="z' + tint[z] + '"></i>'; }).join("") + (at != null ? '<u style="left:' + at.toFixed(1) + '%"></u>' : "") + '</div><div class="tk">' + n.map(function (x, i) { return '<span style="left:' + ((i + 1) / k * 100).toFixed(2) + '%"><b class="num">' + x[0] + "</b>" + x[1] + "</span>"; }).join("") + "</div></div>";
    }
    var ok = !b.bad && !r.early;
    return '<div class="bpv">' + bar("Systolic", r.s, ok ? b.sys : null, ok ? b.gs : null) + bar("Diastolic", r.d, ok ? b.dia : null, ok ? b.gd : null) + "</div>" + (full && r.rows ? '<table class="bpt"><thead><tr><th scope="col">Centile</th><th scope="col">Systolic</th><th scope="col">Diastolic</th></tr></thead><tbody>' + r.rows.map(function (x) { return '<tr><th scope="row">' + x[0] + '</th><td class="num">' + x[1] + '</td><td class="num">' + x[2] + "</td></tr>"; }).join("") + "</tbody></table>" : "") + (full && b.severe ? '<p><a href="#/pathway/hypertensive-emergency">Open Hypertensive Emergency</a></p>' : "");
  }
  function planView(p) {
    return '<div class="plan"><p>Lower BP limits</p><ol>' + p.map(function (x, i) { return "<li><small>" + ["By 8 h", "By 24 h", "By 48 h"][i] + '</small><b class="num">' + x.s + (x.d == null ? "" : "/" + x.d) + "</b><small>" + (x.map ? "MAP " + x.map : "") + "</small><em>" + ["25% of the reduction", "50% of the reduction", "Goal"][i] + "</em></li>"; }).join("") + "</ol></div>";
  }
  function bpChild() { return { sex: ST.sex, age: ST.age, ht: ST.ht, ga: ST.ga }; }
  function medsView(g) {
    return g.map(function (x) { return '<section class="meds"><h3>' + x.name + "</h3>" + x.rows.map(function (r) { return "<details><summary><b>" + r.n + '</b><span class="num">' + r.dose + "</span><small>" + r.how + "</small></summary>" + (r.mix ? "<p>" + rich(r.mix) + "</p>" : "") + (r.note ? "<p>" + rich(r.note) + "</p>" : "") + (r.warn ? '<p class="w">' + rich(r.warn) + "</p>" : "") + (RESP.pages[r.n] ? '<p><a href="#/drug/' + RESP.pages[r.n] + '">Drug page</a></p>' : "") + "</details>"; }).join("") + "</section>"; }).join("");
  }
  function ask(t) { return '<button class="ask" data-act="patient">' + ic("kid") + "<span>" + t + "</span></button>"; }
  var VNOTE = '<p class="muted small">Values at rest. Fever, pain, agitation and drugs alter them. In shock target a MAP within or above this range. Under 1 year the MAP range is an estimate. <a href="#/calc/bp-percentile">BP by height</a> · <a href="#/vitals">All ages and sources</a></p>';
  function vitalsPage() {
    return '<h1>Normal vital signs</h1><p class="muted">Heart rate, respiratory rate, blood pressure and MAP by age.</p>' + (ST.age != null ? '<section class="kid"><div class="kid-h"><div><b>This patient</b><span>' + who() + '</span></div><button class="link" data-act="patient">Change</button></div>' + vitalCells() + VNOTE + "</section>" : ask("<b>Enter the age</b> for the age-specific range.")) +
      '<section class="sec" id="s-vitals"><h2>All ages</h2>' + prose("| Age | Heart rate | Resp. rate | BP | MAP |\n" + Dose.VITALS.map(function (v, i) { var lo = [0, 0, .25, .5, 1, 3, 6, 12][i], hi = Math.min(v[1], 17); return "| **" + v[0] + "** | " + v[2] + " | " + v[3] + " | " + v[4] + " / " + v[5] + " | " + (i ? Math.round(40 + 1.5 * lo) + "–" + Math.round(55 + 1.5 * hi) : "Weeks") + " |"; }).join("\n")) +
      '<p class="muted small">Preterm: normal MAP is about the gestational age in weeks. MAP in the table runs from the 5th centile at the youngest age to the 50th at the oldest. Low systolic BP: below 60 in a newborn, 70 at 1–12 months, 70 + 2 × age at 1–10 years, 90 after that.</p></section><section class="sec sources"><h2>Sources</h2>' + sources("Harriet Lane Handbook, 2026: normal vital signs by age.\nHaque IU, Zaritsky AL. Pediatr Crit Care Med. 2007;8(2):138-144. PMID: 17273118. MAP 5th centile = 40 + 1.5 × age; 50th = 55 + 1.5 × age, from healthy children aged 1–17 years.\nFlynn JT, et al. Pediatrics. 2017;140(3):e20171904. PMID: 28827377. With sex entered, this child's BP range runs from the 50th centile to just under the elevated limit for age and height.") + "</section>";
  }
  // Weight far above the usual for age: volumes must follow ideal weight.
  function heavy() { var e = ST.age != null && ST.age >= 1 ? Dose.weightFromAge(ST.age) : null; return ST.weight && (e && ST.weight > 1.4 * e ? e : !e && ST.weight > 70 ? -1 : 0) || 0; }
  function mvMode() { return ST.mv === "pc" ? "pc" : "prvc"; }
  function mvPick() { var m = mvMode(); return '<p class="mv-l" id="mv-l">Choose the mode</p><div class="seg mv" role="group" aria-labelledby="mv-l">' + [["prvc", "PRVC", "Volume is set"], ["pc", "Pressure control", "Pressure is set"]].map(function (x) { return '<button type="button" data-act="mv" data-m="' + x[0] + '" aria-pressed="' + (m === x[0]) + '"><b>' + x[1] + "</b><small>" + x[2] + "</small></button>"; }).join("") + "</div>"; }
  function ventChild() {
    if (!ST.weight && ST.age == null) return ask("<b>Set weight and age</b> for tidal volume, rate and normal ranges.");
    var s = Dose.vent(ST.age, pma()), w = ST.weight, ml = s ? s.ml : [5, 8], h = heavy(), pc = mvMode() === "pc", mv = w ? Dose.vol(ml[0], ml[1], w) : "–", mk = w ? ml.join("–") + " mL/kg" : "add weight";
    var first = pc ? [["Pressure", "10–15", "cmH₂O above PEEP"], ["Target tidal volume", mv, mk + (w ? ", measured" : "")]] : [["Set volume", mv, mk], ["High pressure alarm", "35", "cmH₂O; inspiration limited 5 below"]];
    return '<div class="kid"><div class="kid-h"><div>' + (w ? '<b class="num">' + Dose.num(w) + " kg</b>" : "<b>No weight yet</b>") + "<span>" + (ST.age != null ? who() : "No age yet") + '</span></div><button class="link" data-act="patient">Change</button></div>' +
      mvPick() + cells(first.concat([["Set rate", s ? s.rate.join("–") : "–", s ? "per min" : "add age"], ["Insp. time", s ? s.ti : "–", s ? "seconds" : "add age"], ["PEEP", s ? s.peep : "5", "cmH₂O, higher with low compliance"], ["Pressure support", s ? (s.ps ? "" + s.ps : "By volume") : "–", s ? (s.ps ? "cmH₂O above PEEP, SIMV" : "4–6 mL/kg, in SIMV") : "add age"], ["Plateau", "≤ 28", "driving ≤ 15"]])) +
      (s && s.ps ? '<p class="muted small">Pressure support of ' + s.ps + " compensates for tube resistance at this age. Increase by 2 until spontaneous tidal volume reaches 5–7 mL/kg without increased work of breathing.</p>" : "") +
      (h ? '<p class="call"><b>Weight high for age.</b> Use ideal body weight for tidal volume' + (h > 0 ? ": about " + h + " kg at this age gives " + Dose.vol(ml[0], ml[1], h) : ", estimated from height") + ".</p>" : "") +
      (ST.age != null ? '<h3>Normal range for this age</h3>' + vitalCells() + VNOTE : ask("<b>Enter the age</b> for the ventilator rate and the normal heart rate, respiratory rate and BP.")) + "</div>";
  }
  // One disease at a time: chips to choose, then only its settings.
  var DZ = null;
  function oneDisease(rows) {
    var nm = function (c) { return c[0].replace(/\*/g, ""); }, hd = rows[0], l = rows.slice(1), on = l.find(function (c) { return nm(c) === DZ; }) || l[0];
    var unit = { PEEP: " cmH₂O", Rate: " /min" };
    return '<div class="vgp" role="group" aria-label="Choose the disease">' + l.map(function (c) { var k = nm(c); return '<button type="button" data-act="dz" data-k="' + esc(k) + '" aria-pressed="' + (c === on) + '">' + esc(k.length > 18 ? k.split(",")[0] : k) + "</button>"; }).join("") + "</div>" +
      '<div class="kid vd" aria-live="polite"><h3>' + esc(nm(on)) + "</h3><dl>" + on.slice(1).map(function (v, i) { return "<div><dt>" + hd[i + 1] + (unit[hd[i + 1]] || (/^Pressure/.test(hd[i + 1]) ? ", cmH₂O" : "")) + "</dt><dd>" + rich(v) + "</dd></div>"; }).join("") + "</dl></div>";
  }
  function dzDraw() { $("#mvt").innerHTML = ventTable(PATHWAY_CONTENT["vent-cmv"].extra.find(function (x) { return x[0] === "disease"; })[2]); }
  // Fills the disease table with this child's milliliters and rates.
  // Question first, answer on tap.
  function cases(t) { return '<p class="muted small cases-note">Identify the agent and first action, then select.</p><div class="cases">' + t.split("\n").map(function (l) { var x = l.split(" | "); return "<details><summary><span>" + rich(x[0]) + "</span></summary><p>" + rich(x[1]) + "</p></details>"; }).join("") + "</div>"; }
  function ventTable(t) {
    var s = Dose.vent(ST.age, pma()), w = ST.weight, a = ST.age, pc = mvMode() === "pc", r = s && s.rate, n = r && r.join("–");
    var R = r && { pARDS: r[1] < 35 ? n + ", up to 35" : n, Raised: n + ", then by PaCO₂", Glenn: "Low end: " + r[0], Severe: "**" + r[1] + " or more**, match the patient’s minute ventilation", Air: r[1] + " or more" };
    var rows = t.split("\n").map(function (l, i) {
      var c = l.split("|").slice(1, -1).map(function (x) { return x.trim(); }), k = c[0].replace(/\*/g, "");
      if (!i) { c[1] = pc ? "Target tidal volume" : "Set volume"; if (pc) c.splice(1, 0, "Pressure above PEEP"); return c; }
      if (/^Preterm/.test(k) && a != null && a >= 0.25 || /^Bronchiolitis/.test(k) && a != null && a >= 3) return null;
      c[1] = w ? c[1].replace(/(\d+)(?:–(\d+))?/g, function (m, x, y) { return Dose.vol(+x, +(y || x), w); }) : c[1].replace(/^([\d–]+)/, "$1 mL/kg");
      if (r && !s.pre) { var f = k.split(/[ ,]/)[0]; if (R[f]) c[2 + 1] = R[f]; else if (/^Normal/.test(c[3])) c[3] = n; if (c[4] === "1:2") c[4] = s.ti + " s, 1:2"; }
      if (pc) c.splice(1, 0, /^pARDS/.test(k) ? "10–15, maximum" : /^Asthma/.test(k) ? "10–15, often higher" : /^(Air|Glenn)/.test(k) ? "Lowest achieving target volume" : "10–15");
      return c;
    }).filter(Boolean);
    if (s && s.pre) { var p = rows.findIndex(function (c) { return /Preterm/.test(c[0]); }); rows.splice(1, 0, rows.splice(p, 1)[0]); }
    return (w && heavy() ? '<p class="call"><b>Volumes below use the entered weight.</b> Weight is high for age: use ideal body weight.</p>' : "") + oneDisease(rows);
  }
  function setWeight() { return ST.weight ? "" : '<button class="ask" data-act="patient">' + ic("kid") + "<span><b>Set the weight</b> to calculate all doses.</span></button>"; }
  function revItem(r) { return '<div class="ri"><b>' + esc(r.title) + "</b><dl><dt>Before</dt><dd>" + esc(r.was) + "</dd><dt>Now</dt><dd>" + esc(r.now) + "</dd><dt>Basis</dt><dd>" + esc(r.src) + "</dd></dl></div>"; }

  /* ---------- Views ---------- */
  function home() {
    var stars = PATHWAYS.filter(function (p) { return p.star; }), rec = ST.recent.filter(function (h) { return ST.pins.indexOf(h) < 0; }).slice(0, 5).map(function (h) { return INDEX.find(function (x) { return x.h === h; }); }).filter(Boolean);
    var first = ["septic-shock", "status-epilepticus", "status-asthmaticus", "rsi-airway", "dka", "severe-tbi", "svt", "hyperkalemia"];
    return '<div class="home"><h1 class="vh">' + APP.name + '</h1><button class="hero-s" data-act="search">' + ic("search") + "<span>Search a diagnosis, drug or score</span></button>" +
      '<div class="hc">' + band(ST) + (ST.weight || ST.age != null ? "" : '<p class="lab">No scale available? Select the length-tape color.</p>') + (ST.weight ? "" : tape(null, true)) + (ST.weight ? quick() : "") + (ST.age != null ? pane("Normal for this age", vitalCells(), "#/vitals", "pulse", "Normal vital signs", "All ages, with sources") : "") + "</div>" + favBlock() +
      '<div class="now"><a class="act red" href="#/arrest">' + ic("pulse") + "<b>" + (CodeBlue.running() ? "Arrest running" : "Arrest timer") + '</b><span>Metronome, events, printed record</span></a><a class="act" href="#/sheet">' + ic("sheet") + "<b>Emergency sheet</b><span>Drug doses, tube size, defibrillation energies</span></a>" + '<a class="act v" href="#/calc/bp-percentile">' + ic("cuff") + "<b>Blood pressure</b><span>Limits, interpretation, reduction</span></a>" + '<a class="act v" href="#/pathway/vent-cmv">' + ic("wave") + "<b>Ventilator settings</b><span>Initial settings by diagnosis</span></a></div>" +
      '<section><h2>First ten minutes</h2><ul class="tiles">' + first.map(function (id) { var p = by(PATHWAYS, id); return '<li><a href="#/pathway/' + id + '">' + ic(p.system) + "<b>" + esc(TILE[id] || short(p.title)) + "</b></a></li>"; }).join("") + "</ul></section>" +
      (rec.length ? '<section><h2>Recent</h2><ul class="rows">' + rec.map(function (x) { return row(x.h, x.t, "", "", KI[x.k]); }).join("") + "</ul></section>" : "") +
      '<section><h2>Browse by system</h2><ul class="rows cols">' + SYSTEMS.map(function (s) { var n = PATHWAYS.filter(function (p) { return p.system === s.id || (p.also || []).indexOf(s.id) > -1; }).length; return row("#/pathways/" + s.id, s.name, "", '<em class="num">' + n + "</em>", s.id); }).join("") + "</ul></section>" + '<p class="foot"><a href="#/figures">Figures</a><span>Version ' + APP.version + '</span></p><p class="dev">Developer contact, for suggestions and comments: <a href="mailto:' + APP.email + '?subject=' + encodeURIComponent(APP.name) + '">' + APP.email + "</a></p></div>";
  }
  var TILE = { "rsi-airway": "Intubation (RSI)", "dka": "DKA", "severe-tbi": "Severe TBI", "hyperkalemia": "Hyperkalemia" };
  function short(t) { return t.replace(/\s*[(:].*$/, "").replace(/ & Escalation of Support/, "").replace(/^Severe Traumatic Brain Injury.*/, "Severe TBI"); }
  // Four numbers in a card, with the page behind them as its last row.
  function pane(title, body, href, icon, name, sub) { return '<section class="pane"><h2>' + title + "</h2>" + body + '<a class="more" href="' + href + '">' + ic(icon) + "<span><b>" + name + "</b><small>" + sub + "</small></span>" + ic("go", "go") + "</a></section>"; }
  function quick() {
    var w = ST.weight, a = PICUCalc.shockEnergy(w), t = tube(ST.age, w), f = PICUCalc.hollidaySegar(w);
    var c = [["Epinephrine IV", Dose.num(Math.min(1, 0.01 * w) * 10) + " mL", "of 0.1 mg/mL"], ["First shock", a.defibFirst + " J", "then " + a.defibSecond + " J"], ["Tracheal tube", t ? t.cuffed === "–" ? t.un : t.cuffed : "–", t ? (t.cuffed === "–" ? "uncuffed, " : "cuffed, ") + t.depth : "add age"], ["Maintenance", f.mlHr + "", "mL/h"]];
    var e = [].concat.apply([], EQUIP.list(w, ST.age, ST.ht).groups.map(function (g) { return g.rows; })), z = function (n) { return e.find(function (r) { return r.n === n; }).dose; };
    return pane("Initial values", cells(c), "#/calc/tube-line-sizes", "ruler", "Equipment sizes", "Central line " + z("Central line") + " · Chest tube " + z("Chest tube"));
  }
  function pathways(sys) {
    var list = SYSTEMS.filter(function (s) { return !sys || s.id === sys; });
    return '<h1>Pathways</h1><div class="chips" role="group" aria-label="System"><a href="#/pathways"' + (sys ? "" : ' aria-current="true"') + ">All</a>" + SYSTEMS.map(function (s) { return '<a href="#/pathways/' + s.id + '"' + (sys === s.id ? ' aria-current="true"' : "") + ">" + esc(s.name) + "</a>"; }).join("") + "</div>" + list.map(function (s) { return "<section><h2>" + ic(s.id) + esc(s.name) + '</h2><ul class="rows cols">' + PATHWAYS.filter(function (p) { return p.system === s.id || (p.also || []).indexOf(s.id) > -1; }).map(function (p) { return row("#/pathway/" + p.id, p.title); }).join("") + "</ul></section>"; }).join("");
  }
  var LINKS = { "mediastinal-mass": ["p:tumor-lysis", "p:cord-compression", "p:cardiac-tamponade", "p:rsi-airway", "p:ecmo-va", "p:leukostasis"], "cord-compression": ["p:mediastinal-mass", "p:tumor-lysis", "p:gbs-weakness", "p:febrile-neutropenia"], "clabsi": ["p:septic-shock", "p:febrile-neutropenia", "p:vap", "p:cauti", "p:ssi", "p:c-difficile", "s:phoenix"], "vap": ["p:pards", "p:bacterial-tracheitis", "p:pneumonia-empyema", "p:clabsi", "p:cauti", "p:ssi", "p:c-difficile", "c:oi"], "cauti": ["p:septic-shock", "p:clabsi", "p:vap", "p:ssi", "p:c-difficile"], "ssi": ["p:toxic-shock", "p:postop-general", "p:vp-shunt-emergencies", "p:septic-shock", "p:clabsi", "p:vap", "p:cauti", "p:c-difficile"], "c-difficile": ["p:abdominal-compartment", "p:severe-dehydration", "p:clabsi", "p:vap", "p:cauti", "p:ssi"], "hypothyroid-infant": ["p:adrenal-crisis", "p:neonatal-jaundice", "p:hypoglycemia", "p:thyroid-storm"], "abdominal-compartment": ["c:iap", "c:map-calc", "p:septic-shock", "p:severe-pancreatitis", "p:burns", "p:trauma-survey", "p:ckrt", "p:ecmo-va", "p:peritoneal-dialysis"], "severe-pancreatitis": ["p:plasma-exchange", "p:abdominal-compartment"], "trauma-survey": ["p:abdominal-compartment"], "necrotizing-enterocolitis": ["p:abdominal-compartment"], "dengue-malaria": ["p:abdominal-compartment"], "thyroid-storm": ["s:burch-wartofsky", "p:hypothyroid-infant", "p:plasma-exchange"], "gbs-weakness": ["p:plasma-exchange"], "plasma-exchange": ["s:kings-college", "p:ckrt", "p:acute-liver-failure", "c:plex", "c:plex-course", "c:citrate-ratio"], "ecg": ["p:svt", "p:bradycardia-block", "p:postop-jet", "p:hyperkalemia", "p:cardiac-arrest", "c:qtc", "c:energy"], "bradycardia-block": ["p:ecg"], "postop-jet": ["p:ecg"], "hyperkalemia": ["p:ecg"], "arterial-line": ["p:septic-shock", "p:cardiac-tamponade", "p:postop-lcos", "c:tube-line-sizes", "c:map-calc"], "cardiac-tamponade": ["p:arterial-line", "p:ecg"], "postop-lcos": ["p:arterial-line"], "cardiogenic-shock": ["p:ecg", "p:arterial-line"], "postop-general": ["p:postop-neurosurgery", "p:abdominal-compartment", "p:transfusion", "p:sedation-delirium", "p:malignant-hyperthermia", "s:flacc", "c:fluids"], "postop-neurosurgery": ["p:vp-shunt-emergencies", "p:hyponatremia-siadh", "p:cerebral-salt-wasting", "p:severe-tbi", "c:pgcs", "c:csf", "c:sodium-type"], "tracheostomy-care": ["p:rsi-airway", "p:bacterial-tracheitis", "c:tube-line-sizes", "c:ett"], "chylothorax": ["c:pleural"], "hypertensive-emergency": ["c:bp-lowering", "c:bp-percentile"], "pards": ["c:oi", "c:osi", "c:vt-targets", "s:pards-sev"], "septic-shock": ["p:plasma-exchange", "p:abdominal-compartment", "p:arterial-line", "s:phoenix", "s:psofa", "s:pelod2"], "status-asthmaticus": ["p:anaphylaxis", "c:resp-meds", "s:pram", "s:pass"], "upper-airway": ["p:anaphylaxis", "c:resp-meds", "s:westley"], "bronchiolitis": ["c:resp-meds", "c:hfnc-flow", "c:rox"], "pneumonia-empyema": ["c:pleural", "c:resp-meds"], "resp-failure": ["c:fio2-device", "c:resp-meds", "c:hfnc-flow", "c:rox", "c:oi"], "rsi-airway": ["p:tracheostomy-care", "c:tube-line-sizes", "c:ett"], "vp-shunt-emergencies": ["p:postop-neurosurgery", "c:csf"], "hyponatremia-siadh": ["p:postop-neurosurgery"], "bacterial-tracheitis": ["p:tracheostomy-care"], "cardiac-arrest": ["c:energy", "c:tube-line-sizes", "c:ett"], "svt": ["p:ecg", "c:energy"], "sedation-delirium": ["s:comfortb", "s:capd", "s:wat1", "s:flacc"], "encephalopathy-coma": ["c:pgcs", "s:four"], "severe-tbi": ["p:postop-neurosurgery", "c:pgcs", "s:four"], "brain-death-pathway": ["s:brain-death-crit"], "aki-crrt": ["c:renal-angina", "s:kdigo", "c:egfr-u25", "p:ckrt", "p:peritoneal-dialysis"], "neonatal-jaundice": ["c:bilirubin", "s:bind-m", "c:exchange-volume", "c:ivig-volume", "p:febrile-infant"], "peritoneal-dialysis": ["c:pd-fill", "c:pd-abx", "c:ckrt-choose", "p:ckrt", "p:aki-crrt", "p:abdominal-compartment"], "kawasaki": ["s:kawasaki"], "misc-pathway": ["s:misc-crit"], "hlh-mas": ["p:plasma-exchange", "s:hlh2004"], "tumor-lysis": ["s:cairo-bishop"], "dic": ["p:plasma-exchange", "s:isth-dic"], "burns": ["c:lund-browder", "p:abdominal-compartment"], "ckrt": ["p:plasma-exchange", "p:peritoneal-dialysis", "c:ckrt", "c:ckrt-press", "c:ckrt-choose", "c:citrate-ratio"], "cerebral-salt-wasting": ["p:postop-neurosurgery", "c:sodium-type"], "meningitis": ["c:csf"], "ecmo-vv": ["p:abdominal-compartment", "c:ecmo-press", "c:ecmo-start", "c:ecmo-recirc"], "ecmo-va": ["p:abdominal-compartment", "c:ecmo-press", "c:ecmo-start", "p:arterial-line"], "vent-cmv": ["c:vent-start", "c:vt-targets", "c:oi"], "vent-trouble": ["c:vent-start"], "hfov": ["c:hfov-start", "c:oi"], "op-btt": ["c:qpqs"], "op-norwood": ["c:qpqs"], "op-glenn": ["c:qpqs"], "op-fontan": ["c:qpqs"], "preterm-picu": ["c:neo-abx", "c:ett"], "severe-dehydration": ["c:fluids"], "dka": ["c:dka", "c:abg"], "euglycemic-dka-hhs": ["c:abg"], "poisoned-child": ["p:high-risk-poisonings", "c:abg", "c:anion-gap", "c:osmolar-gap"], "high-risk-poisonings": ["p:poisoned-child", "c:nac-bags", "c:naloxone-infusion", "c:high-dose-insulin", "c:digoxin-fab", "c:elemental-iron"], "paracetamol-poisoning": ["c:nac-bags", "c:paracetamol-line", "p:acute-liver-failure"], "acute-liver-failure": ["s:kings-college", "c:plex", "p:plasma-exchange", "p:ckrt", "p:hyperammonemia", "p:paracetamol-poisoning", "c:nac-bags"], "anaphylaxis": ["p:undifferentiated-shock", "p:upper-airway", "p:status-asthmaticus", "p:rsi-airway", "p:cardiac-arrest", "p:transfusion-reactions", "p:ecmo-va", "c:resp-meds"], "undifferentiated-shock": ["p:anaphylaxis"], "transfusion-reactions": ["p:anaphylaxis"], "snake-bite": ["p:anaphylaxis"], "salicylate-poisoning": ["c:abg", "c:anion-gap"], "toxic-alcohols": ["c:osmolar-gap", "c:anion-gap", "c:abg"], "cardiac-drug-poisoning": ["c:high-dose-insulin", "c:digoxin-fab", "p:ecmo-va"], "opioid-sedative-poisoning": ["c:naloxone-infusion"], "iron-poisoning": ["c:elemental-iron", "c:anion-gap"], "agitated-toxidrome": ["p:serotonin-nms", "p:heat-stroke", "p:rhabdomyolysis"], "co-methemoglobinemia": ["p:cyanide-poisoning", "p:burns"], "cyanide-poisoning": ["p:co-methemoglobinemia"], "local-anaesthetic-toxicity": ["p:cardiac-arrest", "p:ecmo-va"] };
  function related(p) {
    var t = plain(PATHWAY_CONTENT[p.id].treatment + PATHWAY_CONTENT[p.id].escalation), out = [];
    DRUGS.forEach(function (d) { if (d.near && p.system !== "respiratory" || d.notox && p.system === "toxicology") return; var n = plain(d.name).replace(/ \(.*/, "").replace(/ (sulfate|10%|3%).*/, ""); if (d.id === "epinephrine-inf" || d.id === "epinephrine-bolus") { var inf = /(epinephrine|adrenaline)[^\n]{0,40}(mcg\/kg\/min|infusion)/.test(t.replace(/norepinephrine|noradrenaline/g, "")), bol = /(epinephrine|adrenaline) (im |iv |io )?\**0?\.?\d[^\n]{0,8}mg\/kg/.test(t.replace(/\*/g, "")); if (d.id === "epinephrine-inf" ? inf : bol) out.push(row("#/drug/" + d.id, d.name, "", "", "pill")); return; } if (new RegExp("(^|[^a-z])(" + n + (d.also ? "|" + d.also : "") + ")").test(t) || (d.id === "norepinephrine" && /noradrenaline/.test(t)) || (d.id === "dextrose" && /d10%/.test(t))) out.push(row("#/drug/" + d.id, d.name, "", "", "pill")); });
    (LINKS[p.id] || []).forEach(function (l) { if (l[0] === "p") { var q = by(PATHWAYS, l.slice(2)); out.push(row("#/pathway/" + q.id, q.title, "", "", q.system)); return; } var c = l[0] === "c", x = by(c ? CALCS : SCORES, l.slice(2)); if (x) out.push(row("#/" + (c ? "calc/" : "score/") + x.id, x.name, "", "", c ? "calc" : "check")); });
    return out;
  }
  // Flowchart from plain lines. Plain HTML, so it wraps on a phone and prints.
  function algo(a) {
    function acts(s) { var x = s.split(";;").map(function (y) { return rich(y.trim(), 1); }); return x.length > 1 ? '<ul class="pts">' + x.map(function (y) { return "<li>" + y + "</li>"; }).join("") + "</ul>" : "<p>" + x[0] + "</p>"; }
    return '<p class="fh">' + esc(a.title) + '</p><ol class="alg">' + a.t.trim().split("\n").map(function (l) {
      l = l.trim(); var k = l[0], p = l.slice(1).split("||").map(function (x) { return x.trim(); });
      if (k === "?") return '<li class="fq"><p class="fb1">' + rich(p[0]) + '</p><div class="fy"><b class="ft1">' + esc(p[1]) + "</b>" + acts(p[2]) + '</div><b class="fz">' + esc(p[3]) + "</b></li>";
      if (k === "%") return '<li class="fs"><p class="fb1">' + rich(p[0]) + '</p><div class="fo n' + (p.length - 1) + '">' + p.slice(1).map(function (x) { var c = x.split("|"); return '<div><b>' + rich(c[0].trim()) + "</b>" + acts(c.slice(1).join("|")) + "</div>"; }).join("") + "</div></li>";
      return '<li class="' + ({ "*": "fa1", ">": "fa2", "!": "fa3", "=": "fa4" })[k] + '"><p>' + rich(p[0], 1) + "</p></li>";
    }).join("") + '</ol><p class="cred">Built from: ' + esc(a.src) + "</p>";
  }
  function figs(id) { return FIGURES.filter(function (f) { return f.ids.indexOf(id) > -1; }).map(figure).join(""); }
  function figure(f) { return '<figure id="fig-' + f.id + '"><figcaption><b>' + esc(f.title) + "</b></figcaption>" + f.svg + (f.note ? '<p class="muted small">' + esc(f.note) + "</p>" : "") + (f.credit ? '<p class="cred">Source: ' + f.credit + "</p>" : "") + "</figure>"; }
  var MIMICS = { "abdominal-compartment": "Differential features", "plasma-exchange": "Prerequisites", "ckrt": "Prerequisites", "ecg": "Pattern interpretation", "arterial-line": "Waveform interpretation", "postop-general": "Troubleshooting", "postop-neurosurgery": "Troubleshooting", "tracheostomy-care": "Troubleshooting", "peritoneal-dialysis": "Contraindications", "high-risk-poisonings": "Toxicological differential by sign", "toxic-alcohols": "Toxic alcohol differentiation", "cardiac-drug-poisoning": "Drug selection", "opioid-sedative-poisoning": "Drug selection", "picu-drug-emergencies": "Drug selection", "ecmo-vv": "Differential features", "ecmo-va": "Differential features", "vent-cmv": "Differential features", "vent-trouble": "Differential features", "ecmo": "Initial checks" };
  function goTool(href, icon, name, sub) { return '<a class="more" href="' + href + '">' + ic(icon) + "<span><b>" + name + "</b><small>" + sub + "</small></span>" + ic("go", "go") + "</a>"; }
  // First-day dialysis numbers for this child. The full form lives in Tools.
  function pdCard() {
    var w = ST.weight, link = goTool("#/calc/pd-fill", "calc", "Prescription calculator", w ? "Adjust fill volume, cycle times, glucose and ultrafiltration target" : "Fill volume, cycles, daily volume, heparin and potassium"); if (!w) return '<div class="pane one">' + link + "</div>";
    var lo = Math.min(2000, 10 * w), hi = Math.min(2000, 20 * w), n = 24, l = function (f) { return Dose.num(f * n / 1000); }, a = ST.age;
    return '<div class="pane one">' + cells([["Fill volume", (lo === hi ? Dose.num(lo) : Dose.num(lo) + "–" + Dose.num(hi)) + " mL", "10–20 mL/kg" + (hi === 2000 ? ", 2 L at most" : "")], ["Cycles", n + " a day", "60 min each: fill 10, dwell 40, drain 10"], ["Fluid", (lo === hi ? l(lo) : l(lo) + "–" + l(hi)) + " L", "per day, 2.5% glucose, heparin 500 units/L"], ["Tenckhoff", a == null ? "–" : a < 0.5 ? "31–32 cm" : a <= 5 ? "37–38 cm" : "40–42 cm", a == null ? "add the age" : "15 Fr, length for age"]]) + link + "</div>";
  }
  function iapCard() {
    var w = ST.weight, a = ST.age; return '<div class="pane one">' + (w || a != null ? cells([["Saline per measurement", w ? Dose.num(Math.round(IAPK.fill(w))) + " mL" : "–", w ? "1 mL/kg, at least 3, at most 25" : "add the weight"], ["Intervention threshold", a >= 18 ? "12 mmHg" : "10 mmHg", a >= 18 ? "adult threshold; ACS above 20" : "with new organ dysfunction: ACS"]]) : "") + goTool("#/calc/iap", "calc", "Bladder pressure calculator", "Grade, perfusion pressure, and cmH₂O to mmHg") + "</div>";
  }
  function biliCard() {
    var g = ST.ga == null ? null : Math.floor(ST.ga + 1e-6), h = [24, 48, 72, 96];
    return '<div class="pane one">' + (g >= 35 && newborn() ? '<p class="pl">Phototherapy starts at, mg/dL. Born at ' + (g > 39 ? "40 weeks or more" : g + " weeks") + ", no risk factor.</p>" + cells(h.map(function (x) { return [x + " h old", BILI.lines(g, false, x).p.toFixed(1), "with a risk factor " + BILI.lines(g, true, x).p.toFixed(1)]; })) : "") + goTool("#/calc/bilirubin", "calc", "Open the bilirubin chart", "Threshold for the exact hour, with management") + "</div>";
  }
  function front(parts, keys) { keys.map(function (k) { return parts.splice(parts.findIndex(function (x) { return x[0] === k; }), 1)[0]; }).reverse().forEach(function (x) { parts.unshift(x); }); }
  // Normal ECG limits for the age and sex on screen.
  function ecgChild() {
    if (ST.age == null) return ask("<b>Set the age</b> for the normal rate, PR, QRS and QTc.");
    var e = ECGN.at(ST.age, ST.sex), sx = ST.sex === "m" ? "boys" : ST.sex === "f" ? "girls" : "boys and girls", d = function (a) { return a.map(function (x) { return x < 0 ? "−" + -x : x; }).join(" to "); };
    return '<div class="pane one"><p class="pl">Normal at ' + e.age + ", " + sx + ". 2nd to 98th centile.</p>" + cells([["Heart rate", e.hr.join("–"), "a minute"], ["PR", e.pr.join("–"), "ms"], ["QRS", e.qrs.join("–"), "ms"], ["QTc, Bazett", "up to " + e.qtc[1], "ms"], ["QRS axis", d(e.ax), "degrees"]]) + (e.old ? '<p class="muted small">Reference data end at 16 years. The oldest group is shown.</p>' : "") + goTool("#/calc/qtc", "calc", "QTc calculator", "From small-square counts") + "</div>";
  }
  function pathway(id) {
    var p = by(PATHWAYS, id); if (!p) return missing(); var c = PATHWAY_CONTENT[id], s = by(SYSTEMS, p.system), fg = figs(id), rel = related(p);
    var ex = (c.extra || []).map(function (x) { return [x[0], x[1], x[0] === "disease" ? '<div id="mvt">' + ventTable(x[2]) + "</div>" : x[0] === "algo" ? algo(x[2]) : x[0] === "cases" ? cases(x[2]) : prose(x[2], { dose: 1 }) + (x[3] ? '<div class="pane one">' + x[3].map(function (t) { return goTool(t[0], t[1], t[2], t[3]); }).join("") + "</div>" : "")]; }), parts = [["treat", "Immediate treatment", prose(c.treatment, { dose: 1 })], ["limits", "Doses and limits", limits(id)], ["escalate", "Escalation", prose(c.escalation, { dose: 1 })], ["watch", "Monitoring", prose(DEPTH[id].m)], ["numbers", "Key values", prose(DEPTH[id].n)], fg && ["figure", "Figure", fg], ["recognize", "Recognition", prose(c.presentation)], ["tests", "Investigations", prose(c.investigations)], c.differentials && ["mimics", MIMICS[id] || "Differentials", prose(c.differentials)], ["why", "Pathophysiology", prose(DEPTH[id].w)], ["next", "Next steps", prose(DEPTH[id].a)], ["pitfalls", "Pitfalls", prose(c.pitfalls)], rel.length && ["related", "Linked tools", '<ul class="rows cols">' + rel.join("") + "</ul>"], ["sources", "Sources", sources(c.sources)]].filter(Boolean); parts.splice.apply(parts, [1, 0].concat(ex));
    if (id === "peritoneal-dialysis") { parts[0][1] = "Initiation"; parts.splice(1, 0, ["first-day", "24-hour prescription", pdCard()]); front(parts, ["treat", "first-day", "figure", "adjust", "enough", "trouble", "pressure", "infect"]); parts[2][1] = "Drawings"; }
    if (id === "abdominal-compartment") { parts.splice(1, 0, ["child", "For this patient", iapCard()]); front(parts, ["treat", "child", "algo", "figure", "bladder", "gradesx", "lowerit", "surgery", "afterdl", "recognize", "whogets"]); parts[3][1] = "Drawings"; }
    if (id === "acute-liver-failure") front(parts, ["treat", "algo", "hegrade", "kings", "alfplex"]);
    if (id === "resp-failure") { front(parts, ["treat", "o2dev", "o2nc", "figure", "o2step"]); parts[3][1] = "Oxygen drawings"; }
    if (id === "anaphylaxis") { front(parts, ["treat", "algo", "refract", "airwayx", "anarrest", "limits", "recognize", "after", "figure"]); parts[8][1] = "Timing"; }
    if (id === "mediastinal-mass") front(parts, ["treat", "algo", "risk", "tissue", "ga", "crash", "recognize", "tests", "svc", "afterbx", "limits"]);
    if (id === "cord-compression") front(parts, ["treat", "algo", "recognize", "tests", "choice", "neurochart", "neuroshock", "cordcare", "limits"]);
    if (id === "clabsi") front(parts, ["treat", "algo", "recognize", "tests", "lineout", "days", "limits", "bundle", "care"]);
    if (id === "vap") front(parts, ["treat", "algo", "recognize", "tests", "day3", "trach", "limits", "vbundle", "hap"]);
    if (id === "cauti") front(parts, ["treat", "algo", "recognize", "tests", "limits", "need", "cbundle", "yeast"]);
    if (id === "ssi") front(parts, ["treat", "algo", "recognize", "nec", "tests", "medias", "limits", "proph", "sbundle"]);
    if (id === "c-difficile") front(parts, ["treat", "algo", "recognize", "tests", "fulm", "again", "limits", "cdbundle"]);
    if (id === "thyroid-storm") front(parts, ["treat", "algo", "recognize", "bws", "order", "stormwatch", "limits", "neograves"]);
    if (id === "hypothyroid-infant") front(parts, ["treat", "algo", "recognize", "tests", "limits", "follow", "nil", "sick"]);
    if (id === "tracheostomy-care") { var fi = parts.splice(parts.findIndex(function (x) { return x[0] === "figure"; }), 1)[0]; parts.splice(parts.findIndex(function (x) { return x[0] === "types"; }) + 1, 0, fi); }
    if (id === "neonatal-jaundice") parts.splice(1, 0, ["chart", "Bilirubin chart", biliCard()]);
    if (id === "hypertensive-emergency") parts.splice(1, 0, ["lower", "BP reduction targets", calcForm(by(CALCS, "bp-lowering"))]);
    if (id === "ecg") { parts[0][1] = "Seven-step approach"; parts.unshift(["child", "Normal values for this patient", ecgChild()]); front(parts, ["child", "treat", "sorter", "figure", "mimics", "limits", "ages"]); parts[3][1] = "Patterns"; }
    if (id === "arterial-line") { parts[0][1] = "Interpretation"; front(parts, ["treat", "figure", "mimics", "check"]); parts[1][1] = "Traces"; }
    if (id === "ecmo-vv" || id === "ecmo-va") { front(parts, ["treat", "first", "figure", "trouble", "emergency"].concat(id === "ecmo-va" ? ["flat", "lv", "harlequin"] : [])); parts[2][1] = "Alarms"; }
    if (id === "ckrt") { front(parts, ["treat", "replace", "figure", "trouble", "ff", "anticoag", "press"]); parts[2][1] = "Circuit and alarms"; }
    if (id === "plasma-exchange") { front(parts, ["treat", "when", "figure", "trouble", "ca", "fluid"]); parts[2][1] = "Circuit and alarms"; }
    if (id === "hfov") { front(parts, ["treat", "figure", "trouble", "knobs"]); parts[1][1] = "Graphs"; }
    if (id === "vent-cmv") { var at = function (k) { return parts.splice(parts.findIndex(function (x) { return x[0] === k; }), 1)[0]; }, dz = at("disease"), fx = at("figure"); parts[0][1] = "Initial settings"; parts.unshift(["child", "Mode and settings", '<div id="mvc">' + ventChild() + "</div>"], dz); parts.splice(3, 0, fx); }
    return '<article class="path' + (p.system === "toxicology" || (p.also || []).indexOf("toxicology") > -1 ? " tox" : "") + '"><header class="ph"><div><a class="crumb" href="#/pathways/' + s.id + '">' + esc(s.name) + "</a><h1>" + esc(p.title) + "</h1></div>" + pinBtn() + "</header>" + rxLinks(id) + '<nav class="toc" aria-label="Sections">' + parts.map(function (x, i) { return '<button data-act="jump" data-to="' + x[0] + '"' + (i ? "" : ' aria-current="true"') + ">" + x[1] + "</button>"; }).join("") + '</nav><div class="secs">' + parts.map(function (x) { return '<section id="s-' + x[0] + '" class="sec ' + x[0] + '"><h2>' + x[1] + "</h2>" + (x[0] === "treat" ? (id === "vent-cmv" ? "" : setWeight()) + neoNote() : "") + x[2] + "</section>"; }).join("") + "</div></article>";
  }
  function drugs() {
    var cats = []; DRUGS.forEach(function (d) { if (cats.indexOf(d.category) < 0) cats.push(d.category); }); cats.sort(az);
    return "<h1>Drugs</h1>" + setWeight() + '<label class="filter">' + ic("search") + '<input id="df" type="search" placeholder="Filter ' + DRUGS.length + ' drugs" autocomplete="off" aria-label="Filter drugs"></label><div class="chips" role="group" aria-label="Drug group">' + cats.map(function (c) { return '<button type="button" data-g="' + esc(c) + '" aria-pressed="false">' + esc(c) + "</button>"; }).join("") + '</div><p class="muted" id="dn" hidden>No drug matches.</p>' + cats.map(function (c) { return '<section data-g="' + esc(c) + '"><h2>' + esc(c) + '</h2><ul class="rows cols">' + (c === "Respiratory" ? row("#/calc/resp-meds", "All respiratory medications", "Nebulized and systemic agents, calculated on one page", "", "") : "") + DRUGS.filter(function (d) { return d.category === c; }).map(function (d) { return [d.name, row("#/drug/" + d.id, d.name, summary(d.id), d.highAlert ? '<em class="ha">High alert</em>' : "")]; }).concat(c === "Respiratory" ? [["Magnesium sulfate (asthma)", row("#/drug/magnesium", "Magnesium sulfate (asthma)", RESP.rows(ST.weight, ST.age, ["Magnesium sulfate IV"])[0].dose + ", once, over 20 min", "", "")]] : []).sort(function (x, y) { return az(x[0], y[0]); }).map(function (x) { return x[1]; }).join("") + "</ul></section>"; }).join("");
  }
  function amount(r, per, w) { var b = Dose.bolus(r, per, w), hi = null; if (r === undefined) return ""; return { b: b, main: Dose.pretty(b.amount, r.unit).text + (r.unitName ? " PE" : ""), vol: b.volume != null ? Dose.num(b.volume) + " mL" : "", hi: hi }; }
  function summary(id) {
    var d = DOSING[id], w = ST.weight; if (!d) return "";
    if (d.resp) { var qs = RESP.rows(w, ST.age, d.resp), q = qs.find(function (r) { return !/^No/.test(r.dose); }) || qs[0]; return q ? q.dose + (q.how ? ", " + q.how : "") : "Not for this age"; }
    if (d.text) return d.text;
    if (d.bolus) { var r = d.bolus.find(function (q) { return !off(q); }); if (!r) return "See the dose table"; if (r.fix) return r.fix.join("–") + " " + r.unit + ", " + low(r.name); if (young(r)) return r.from[1]; if (!w) return r.d + " " + (r.unitName || r.unit) + "/kg"; var a = amount(r, r.d, w); return a.main + (a.vol ? " = " + a.vol : "") + (a.b.capped ? " (max)" : "") + ", " + low(r.name); }
    var f = d.inf, st = start(f); if (!w) return st + " " + f.unit; return st + " " + f.unit + " = " + Dose.num(inf(f, st, w, f.concs[0]).ml) + " mL/h at " + f.concs[0] + (f.unit.indexOf("units") === 0 ? " units/mL" : " mg/mL");
  }
  function low(s) { return s.toLowerCase().replace(/\b(iv|io|im|po|sc|icp|vf|vt|bp)\b/g, function (x) { return x.toUpperCase(); }).replace("k⁺", "K⁺"); }
  // A regimen for another age or weight group. Shown when the age or weight is not known.
  function off(r) { var a = ST.age, w = ST.weight; return !!(r.band && a != null && (a < r.band[0] || a >= r.band[1]) || r.wt && w && (w < r.wt[0] || w >= r.wt[1])); }
  function start(f) { return f.infant && ST.age != null && ST.age < 1 ? f.infant : f.start; }
  // Infusion with a fixed ceiling per hour or minute in a large child.
  function inf(f, d, w, c) { var t = d * w, held = f.cap && t > f.cap; if (held) t = f.cap; return { total: t, held: held, ml: Dose.rate(t / w, f.unit, w, c) }; }
  function young(r) { return r.from && ST.age != null && ST.age < r.from[0]; }
  var CARDS = [];
  function cardText(mix, note) { return (mix ? '<p class="mx">' + rich(mix) + "</p>" : "") + (note ? '<p class="muted small">' + rich(note) + "</p>" : ""); }
  function drug(id) {
    CARDS = [];
    var d = by(DRUGS, id); if (!d) return missing(); var c = DRUG_CONTENT[id], x = DOSING[id], w = ST.weight;
    var calc = '<section class="dosebox"><h2 class="vh">Dose</h2>' + (w ? "" : setWeight()) + (d.category === "Antimicrobials" ? neoNote() : "");
    if (x.resp) { if (w && ST.age == null) calc += ask("<b>Enter the age</b> for the age-specific dose."); var rr = RESP.rows(w, ST.age, x.resp); calc += rr.length ? rr.map(function (r, i) { var k = RESP.card(r.n, w, ST.age); if (!k) return '<div class="db dc"><h3>' + r.n + '</h3><div class="dv"><div class="dg one"><p><b class="num">' + r.dose + "</b><small>" + r.how + "</small></p></div></div>" + cardText(r.mix, r.note) + "</div>"; k.name = r.n; k.note = r.how; k.after = cardText(k.mix != null ? k.mix : (r.mix || "").replace(/^(Load )?\*\*[^*]+\*\* of [\d.]+ mg\/mL(, diluted)?\. /, ""), r.note); CARDS[i] = k; return doseCard(k, i); }).join("") : '<div class="db"><p class="big">Not for this age</p><p class="how">Used in preterm and young infants.</p></div>'; }
    (x.bolus || []).forEach(function (r, i) {
      if (off(r)) return;
      if (young(r)) { calc += '<div class="db"><h3>' + esc(r.name) + '</h3><p class="how"><strong>' + r.from[1] + "</strong></p></div>"; return; }
      CARDS[i] = r; calc += doseCard(r, i);
    });
    if (x.inf) { var f = x.inf, units = f.unit.indexOf("units") === 0;
      calc += '<div class="db inf"><h3>Infusion</h3><p class="big num" id="inf-out"></p><p class="how" id="inf-how"></p><label class="rng"><span>Rate <b class="num" id="inf-d">' + start(f) + "</b> " + f.unit + '</span><input type="range" id="inf-r" min="' + f.lo + '" max="' + f.hi + '" step="' + step(f.lo, f.hi, f.start) + '" value="' + start(f) + '"></label><label class="conc">Syringe concentration<span class="unit"><input id="inf-c" inputmode="decimal" value="' + f.concs[0] + '"><b>' + (units ? "units/mL" : "mg/mL") + "</b></span></label>" + (f.concs.length > 1 ? '<div class="seg">' + f.concs.map(function (k) { return '<button data-act="conc" data-c="' + k + '">' + k + "</button>"; }).join("") + "</div>" : "") + '<p class="muted small">Verify the concentration on the syringe label.' + (f.note ? " " + esc(f.note) : "") + "</p></div>"; }
    calc += "</section>";
    var secs = [["infusion", "Dosing"], ["preparation", "Preparation"], ["renal", "Renal and hepatic impairment"], ["contraindications", "Contraindications and cautions"], ["sideEffects", "Adverse effects"]];
    return '<article class="drug"><header class="ph"><div><a class="crumb" href="#/drugs">' + esc(d.category) + "</a><h1>" + esc(d.name) + "</h1>" + (d.highAlert ? '<p class="hab">High-alert drug. Independent double check.</p>' : "") + "</div>" + pinBtn() + "</header>" + calc + '<div class="secs">' + secs.map(function (s) { return '<section class="sec"><h2>' + s[1] + "</h2>" + prose(c[s[0]], { dose: s[0] === "infusion" && !x.resp && d.notox == null }) + "</section>"; }).join("") + '<section class="sec sources"><h2>Source</h2>' + sources(c.source) + "</section></div></article>";
  }
 // Largest round step that still lands exactly on the low end, the usual dose and the high end.
  function step(lo, hi, mid) {
    for (var k = 3; k > -6; k--) for (var i = 0; i < 3; i++) { var s = [5, 2, 1][i] * Math.pow(10, k), ok = [mid - lo, hi - lo].every(function (x) { var q = x / s; return Math.abs(q - Math.round(q)) < 1e-6; }); if (ok && (hi - lo) / s >= 8) return +s.toPrecision(1); }
    return "any";
  }
  // One dose, worked out: what to give, what to draw up, and the sum between them.
  function doseCard(r, i) {
    var st = r.fix || r.steps || [r.lo, r.d, r.hi].filter(function (v, k, l) { return v != null && l.indexOf(v) === k; }), u = r.unitName || r.unit, per = r.per ? "/" + r.per : "", d0 = r.fix ? r.fix.length === 1 ? r.fix[0] : "" : r.d != null ? r.d : "";
    return '<div class="db dc" data-b="' + i + '" data-d="' + d0 + '" data-c="' + (r.conc || "") + '"><h3>' + esc(r.name) + "</h3>" +
      (st.length > 1 ? '<div class="seg" role="group" aria-label="' + (r.fix ? "Dose" : "Dose per kg") + '">' + st.map(function (v) { return '<button type="button" data-dose="' + v + '"><span><b class="num">' + (r.fix ? Dose.num(v) : v) + "</b> " + u + (r.fix ? "" : "/kg") + per + "</span></button>"; }).join("") + "</div>" : "") +
      '<div class="dv" aria-live="polite"></div>' +
      (r.concs ? '<p class="lab">Concentration on the label</p><div class="cs" role="group" aria-label="Strength">' + r.concs.map(function (c) { return '<button type="button" data-conc="' + c[0] + '"><span>' + esc(c[1]) + '</span><b class="num"></b></button>'; }).join("") + '<label><span>' + (r.concs.length ? "Other" : "Type it") + '</span><span class="unit"><input inputmode="decimal" autocomplete="off" placeholder="–" aria-label="Other concentration, ' + u + ' per mL"><i>' + u + "/mL</i></span></label></div>" : "") + (r.after || "") + "</div>";
  }
  function doseFill(box, r) {
    var w = ST.weight, set = box.dataset.d !== "", ds = set ? [+box.dataset.d] : r.fix ? [r.fix[0], r.fix[r.fix.length - 1]] : [r.lo, r.hi], c = +box.dataset.c || null, u = r.unitName || r.unit, per = r.per ? "/" + r.per : "", un = " " + (r.unitName || Dose.pretty(1, r.unit).unit) + per;
    var am = r.fix ? ds.map(function (v) { return { amount: v }; }) : w ? ds.map(function (v) { return Dose.bolus(r, v, w); }) : null, ml0 = r.unit === "mL", only = ml0 || !r.concs && !r.conc && !r.vol;
    function rng(l) { var s = l.map(Dose.num); return s[1] == null || s[0] === s[1] ? s[0] : s[0] + "–" + s[1]; }
    function vols(k) { return am.map(function (x) { return x.amount / k; }); }
    var main = am ? rng(am.map(function (x) { return x.amount; })) + un : ds.join("–") + " " + u + "/kg" + per, ml = am && c ? vols(c) : null, z = am && am[am.length - 1], str = c ? "<b>" + Dose.num(c) + " " + u + "/mL</b>" : "";
    var cap = !am ? "" : am[0].capped ? '<strong class="cp">Capped at the maximum, ' + main + "</strong>" : z.capped ? '<strong class="cp">Upper dose capped at the maximum, ' + Dose.num(z.amount) + un + "</strong>" : am[0].floored ? '<strong class="cp">Raised to the minimum, ' + main + "</strong>" : "", label = r.concs && c ? (r.concs.find(function (x) { return x[0] === c; }) || [0, Dose.num(c) + " " + u + "/mL"])[1] : r.concName;
    var sum = r.fix ? (r.sum || (ml ? "<b>" + main + "</b> ÷ " + str : "Fixed dose, not weight-based")) : am ? "<b>" + ds.join("–") + " " + u + "/kg" + per + "</b> × <b>" + Dose.num(w) + " kg</b>" + (cap ? " = " + rng(ds.map(function (v) { return v * w; })) + un : "") + (ml ? (cap ? "; " + main : "") + " ÷ " + str : "") : "Enter a weight to calculate.";
    $(".dv", box).innerHTML = '<div class="dg' + (only ? " one" : "") + '"><p><small>' + (ml0 ? "Volume" : "Dose") + '</small><b class="num' + (main.length > 10 ? " lg" : "") + '">' + main + "</b><small>to administer</small></p>" + (only ? "" : '<p class="v"><small>Volume</small><b class="num">' + (r.vol || (ml ? rng(ml) + " mL" + (r.per === "h" ? per : "") : "–")) + "</b><small>" + (r.volBy || (ml ? "of " + esc(label) : !am ? "set a weight" : "choose a strength")) + "</small></p>") + '</div><p class="sum num">' + sum + "</p>" +
      '<p class="how">' + [cap || (r.max ? "Max " + Dose.num(r.max) + un : r.adult && w >= 40 ? '<strong class="cp">Check the adult maximum</strong>' : ""), ml && ml[0] < 0.1 ? '<strong class="cp">Volume too small to measure accurately. Dilute first</strong>' : "", r.note ? esc(r.note.replace(/^./, function (s) { return s.toUpperCase(); })) : ""].filter(Boolean).map(function (s) { return s.replace(/\.$/, "") + "."; }).join(" ") + "</p>";
    $$("[data-dose]", box).forEach(function (b) { b.setAttribute("aria-pressed", set && b.dataset.dose === box.dataset.d); });
    $$("[data-conc]", box).forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.conc === c); $("b", b).textContent = am ? rng(vols(+b.dataset.conc)) + " mL" : ""; });
  }
  function wireDrug(id) {
    var x = DOSING[id], w = ST.weight;
    $$(".dc[data-b]").forEach(function (box) {
      var r = CARDS[+box.dataset.b], o = $(".cs input", box); doseFill(box, r);
      box.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.dataset.dose) box.dataset.d = r.d == null && box.dataset.d === b.dataset.dose ? "" : b.dataset.dose; else if (b.dataset.conc) { box.dataset.c = b.dataset.conc; o.value = ""; } doseFill(box, r); });
      if (o) o.addEventListener("input", function () { var v = readNum(o.value); o.setAttribute("aria-invalid", v != null && !(v > 0)); box.dataset.c = v > 0 ? v : o.value.trim() ? "" : r.conc || ""; doseFill(box, r); });
    });
    if (!x.inf) return; var f = x.inf, u = f.unit.split("/")[0];
    function go() { var d = +$("#inf-r").value, c = readNum($("#inf-c").value); $("#inf-d").textContent = +d.toPrecision(3); $$(".inf .seg button").forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.c === c); }); var z = inf(f, d, w || 1, c), ml = z.ml; $("#inf-out").textContent = !w ? "Enter a weight" : !(c > 0) ? "Enter the concentration" : Dose.num(ml) + " mL/h"; $("#inf-how").textContent = w && c > 0 ? (z.held ? "Capped at the maximum, " : "") + Dose.num(z.total) + " " + u + "/" + f.unit.split("/")[2] + " for " + Dose.num(w) + " kg." + (ml < 0.5 ? " Very low pump rate. Use a more dilute syringe." : "") : ""; }
    $("#inf-r").addEventListener("input", go); $("#inf-c").addEventListener("input", go); go();
  }
  var RXP = { "dka": ["dka"], "ckrt": ["ckrt"], "peritoneal-dialysis": ["pd-fill", "pd-abx"], "plasma-exchange": ["plex"], "hfov": ["hfov-start"], "ecmo-vv": ["ecmo-start"], "ecmo-va": ["ecmo-start"], "burns": ["parkland"], "severe-dehydration": ["fluid-plan"], "paracetamol-poisoning": ["nac-bags"] };
  function rxLinks(id) { return RXP[id] ? '<div class="pane one rxl">' + RXP[id].map(function (k) { var c = by(CALCS, k); return goTool("#/calc/" + k, "calc", esc(c.name), "Calculate for this patient, then print on one page"); }).join("") + "</div>" : ""; }
  var LAST = null;
  function rxOff() { document.body.classList.remove("rxp", "rxm"); }
  function rxVal(f, v) {
    var nm = function (x) { var o = f.options.find(function (o) { return String(o[0]) === String(x); }); return o ? o[1] : x; };
    return f.type === "dt" ? new Date(v).toLocaleString() : f.options ? [].concat(v).map(nm).join(", ") : Dose.num(v);
  }
  // One page for the notes: what was typed, the order, lines to sign. The name is written by hand and never stored.
  function rxMeds(g, one) {
    return g.map(function (x) { return "<section><h3>" + esc(x.name) + "</h3>" + prose((one ? "| Drug | Dose | Administration | Preparation |\n" : "| Drug | Dose | Administration |\n") + x.rows.filter(function (r) { return !/^Add /.test(r.dose); }).map(function (r) { return "| " + [r.n, "**" + r.dose + "**", r.how].concat(one ? [r.mix || ""] : []).join(" | ") + " |"; }).join("\n")) + "</section>"; }).join("");
  }
  function rxEl() { var el = $("#rxp"); if (!el) { el = document.createElement("div"); el.id = "rxp"; document.body.appendChild(el); } return el; }
  function rxShow(x) { if (!x) return false; rxEl().innerHTML = x; return rxFit(rxEl()); }
  function rxBuild() {
    if (!LAST || !$("#res")) return false; var c = LAST.c, v = LAST.v, r = LAST.r, el = rxEl(), d = new Date();
    var typed = c.fields.filter(function (f) { return !(f.show && !f.show(v)) && v[f.id] != null && v[f.id] !== "" && !(Array.isArray(v[f.id]) && !v[f.id].length); }).map(function (f) { return "<div><dt>" + esc(f.label.replace(/, if (known|set)$/, "")) + "</dt><dd>" + esc(rxVal(f, v[f.id])) + "</dd></div>"; }).join("");
    var plain_ = !(r.bili || r.meds || r.bp || r.plan), out = plain_ ? (r.headline ? '<p class="rxh"><span>' + esc(r.headline[0]) + "</span> <b>" + esc(r.headline[1]) + "</b></p>" : "") + (r.set || r.draw ? '<div class="rxg' + (r.set && r.draw ? " two" : "") + '">' + (r.set ? "<div>" + prose(r.set) + "</div>" : "") + (r.draw ? "<div>" + r.draw + "</div>" : "") + "</div>" : "") + (r.lines && r.lines.length ? '<ul class="pts">' + r.lines.map(function (l) { return "<li>" + rich(l) + "</li>"; }).join("") + "</ul>" : "") + (r.table && RX.indexOf(c.id) < 0 ? prose(r.table) : "") : r.meds ? rxMeds(r.meds, v.g) : $("#res").innerHTML;
    out = out.replace(/ id="([^"]+)"/g, ' id="$1-p"').replace(/url\(#([^)]+)\)/g, "url(#$1-p)");
    el.innerHTML = '<header><div><small>Sanad PICU</small><h1>' + esc(c.name) + "</h1></div><p>" + d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) + ", " + d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) + '</p></header><div class="rxw"><span>Name</span><span>MRN</span><span>Allergies</span></div><h2>Entered</h2><dl>' + typed + "</dl><h2>" + (RX.indexOf(c.id) > -1 ? "Prescription" : "Result") + '</h2><div class="rxb">' + out + '</div>' + (RX.indexOf(c.id) > -1 ? '<div class="rxn"><span>Changes and notes</span></div>' : "") + '<div class="rxw sign"><span>Prescribed by</span><span>Checked by</span><span>Date and time</span></div><footer>Calculated from the values above. Not an order until a prescriber checks and signs it. Sanad PICU version ' + esc(APP.version) + ", " + esc(location.host) + ". Sources are in the tool.</footer>";
    $$("button, .rxbtn", el).forEach(function (b) { b.remove(); }); $$("details", el).forEach(function (x) { x.open = true; });
    return rxFit(el);
  }
  // Shrink until it fits one page of A4 or letter.
  function rxFit(el) {
    var z = 1; el.style.zoom = 1; document.body.classList.add("rxm"); var big = function () { return el.getBoundingClientRect().height > 252 * 96 / 25.4; }, nt = $(".rxn", el); el.style.width = "188mm"; if (nt && big()) nt.remove(); while (big() && z > 0.45) { z -= 0.03; el.style.zoom = z; el.style.width = 188 / z + "mm"; } document.body.classList.remove("rxm"); document.body.classList.add("rxp"); return true;
  }
  window.addEventListener("beforeprint", function () { if (document.body.classList.contains("rxp")) return; if (LAST) rxBuild(); else if (location.hash === "#/arrest") rxShow(CodeBlue.sheet()); }); window.addEventListener("afterprint", rxOff);
  function tools(tab) {
    var sc = tab === "scores";
    return '<h1>Tools</h1><div class="seg wide"><a href="#/tools"' + (sc ? "" : ' aria-current="true"') + ">Calculators</a><a href=\"#/tools/scores\"" + (sc ? ' aria-current="true"' : "") + ">Scores and criteria</a></div>" + (sc ? [["score", "Scores"], ["criteria", "Diagnostic criteria"]].map(function (k) { return "<section><h2>" + k[1] + '</h2><ul class="rows cols">' + SCORES.filter(function (s) { return s.kind === k[0]; }).map(function (s) { return row("#/score/" + s.id, s.name); }).join("") + "</ul></section>"; }).join("") : (ST.pins.some(isTool) ? favBlock(true) : "") + '<label class="filter">' + ic("search") + '<input id="cf" type="search" placeholder="Filter ' + CALCS.length + ' calculators" autocomplete="off" aria-label="Filter calculators"></label><div class="chips" role="group" aria-label="Calculator group"><button type="button" data-cg="rx" aria-pressed="false">Prescriptions</button>' + CALC_GROUPS.map(function (g) { return '<button type="button" data-cg="' + g.id + '" aria-pressed="false">' + esc(g.name) + "</button>"; }).join("") + '</div><div id="cl">' + calcList("") + "</div>");
  }
  function calcList(q, only) {
    var w = plain(q).split(/\s+/).filter(Boolean), n = 0, h = (!w.length && !only || only === "rx" ? '<section><h2>Prescriptions</h2><p class="muted small">Complete the fields, then print on one page.</p><ul class="rows cols">' + CALCS.filter(function (c) { return RX.indexOf(c.id) > -1; }).map(function (c) { n++; return row("#/calc/" + c.id, c.name, c.blurb); }).join("") + "</ul></section>" : "") + CALC_GROUPS.filter(function (g) { return !only || g.id === only; }).map(function (g) { var l = CALCS.filter(function (c) { var t = plain(c.name + " " + c.blurb + " " + alias(c.id) + (RX.indexOf(c.id) > -1 ? " prescription order print" : "")); return c.group === g.id && w.every(function (x) { return t.indexOf(x) > -1; }); }); n += l.length; return l.length ? "<section><h2>" + esc(g.name) + '</h2><ul class="rows cols">' + l.map(function (c) { return row("#/calc/" + c.id, c.name, c.blurb); }).join("") + "</ul></section>" : ""; }).join("");
    return n ? h : '<p class="empty">No calculator matches “' + esc(q) + "”.</p>";
  }
  function clean(s) { return String(s).replace(/^PREREQUISITE: |^EXAMINATION: |^Organ system: /, "").replace(/^./, function (c) { return c.toUpperCase(); }); }
  // What the patient card already answers in a formula.
  function known(f) {
    if (f.prefill === "weight") return ST.weight || null; if (f.prefill === "age") return ST.age != null ? +ST.age.toFixed(2) : null; if (f.prefill === "ga") return ST.ga; if (f.reading) return RD[f.reading];
    if (f.type !== "select" && /^(Height|Length) \(cm\)/.test(f.label)) return ST.ht; if (f.id === "sex" && f.type === "select") return ST.sex; return null;
  }
  // Answer for a favorite tile, only when the card holds every input.
  function live(c) {
    var v = {}; for (var i = 0; i < c.fields.length; i++) { var k = known(c.fields[i]); if (k == null && !c.fields[i].opt) return ""; v[c.fields[i].id] = k; }
    try { var r = c.compute(v), h = r && r.headline && String(r.tile != null ? r.tile : r.headline[1]); return h && h.length <= 22 && !/NaN|Infinity|undefined/.test(h) && h !== Dose.num(ST.weight) + " kg" ? h : ""; } catch (e) { return ""; }
  }
  function need(c) {
    var m = c.fields.filter(function (f) { return known(f) == null && !f.opt && f.def == null && f.type !== "select"; }).map(function (f) { return f.label.replace(/\s*[(,].*$/, ""); });
    return m.length && m.length < 4 && m.join().length < 44 ? "Needs " + m.join(", ").replace(/^[A-Z](?=[a-z])/, function (x) { return x.toLowerCase(); }) : c.blurb;
  }
  var START = ["pgcs", "fluids", "resp-meds", "vis", "oi"].map(function (x) { return "#/calc/" + x; }), isTool = function (h) { return /^#\/(calc|score)\//.test(h); };
  function entry(h) { return INDEX.find(function (x) { return x.h === h; }); }
  function formulas() {
    var fav = ST.pins.filter(isTool), used = Object.keys(ST.use).filter(function (h) { return isTool(h) && ST.use[h] > 1; }).sort(function (a, b) { return ST.use[b] - ST.use[a]; }), l = fav.slice();
    used.concat(fav.length ? [] : START).forEach(function (h) { if (l.length < 5 && l.indexOf(h) < 0) l.push(h); });
    return l.filter(entry);
  }
  function favTiles() {
    return '<ul class="fav">' + formulas().map(function (h) { var x = entry(h), c = x.k === "Calculator" && by(CALCS, h.split("/")[2]), v = c ? live(c) : "", on = ST.pins.indexOf(h) > -1; return '<li><a href="' + h + '">' + (on ? ic("star", "on") : "") + "<b>" + esc(x.t.replace(/\s*\([^)]*\)$/, "")) + "</b>" + (v ? '<span class="num">' + esc(v) + "</span>" : "<small>" + esc(c ? need(c) : "Score") + "</small>") + "</a></li>"; }).join("") + '<li><button data-act="favs">' + ic("star") + "<b>Choose favorites</b></button></li></ul>";
  }
  function favBlock(tools) {
    var other = ST.pins.filter(function (h) { return !isTool(h); }).map(entry).filter(Boolean), mine = ST.pins.some(isTool);
    return '<section class="favs"><h2>Favorites</h2>' + (mine ? "" : '<p class="muted small">Common formulas. Frequently used formulas appear here, or choose your own.</p>') + favTiles() + (other.length && !tools ? '<ul class="rows">' + other.map(function (x) { return row(x.h, x.t, "", "", KI[x.k]); }).join("") + "</ul>" : "") + "</section>";
  }
  function favList(q) {
    var w = plain(q).split(/\s+/).filter(Boolean), l = INDEX.filter(function (x) { var on = ST.pins.indexOf(x.h) > -1; return w.length ? isTool(x.h) && w.every(function (s) { return (x.pt + " " + x.pa).indexOf(s) > -1; }) : isTool(x.h) || on; });
    l = l.filter(function (x) { return ST.pins.indexOf(x.h) > -1; }).concat(l.filter(function (x) { return ST.pins.indexOf(x.h) < 0; }));
    return l.length ? l.map(function (x) { return '<li><button data-act="fav" data-h="' + x.h + '" aria-pressed="' + (ST.pins.indexOf(x.h) > -1) + '">' + ic("star") + "<span>" + esc(x.t) + "</span><small>" + x.k + "</small></button></li>"; }).join("") : '<li class="empty">No formula matches “' + esc(q) + "”.</li>";
  }
  function openFavs() {
    var d = $("#favs"); d.innerHTML = '<form method="dialog"><header><h2 id="fv-h">Choose favorites</h2><button class="btn" value="x">Done</button></header><label class="filter">' + ic("search") + '<input id="fq" type="search" placeholder="Find a formula or score" autocomplete="off" aria-label="Find a formula or score"></label></form><ul id="fl">' + favList("") + "</ul>";
    d.onclose = function () { route(true); }; if (!d.open) d.showModal();
  }
  function calcForm(c) {
    return '<div class="tw' + (c.live ? " live" : "") + (c.wide ? " wide" : "") + '"><form class="fields' + (c.duo ? " duo" : "") + '" onsubmit="return false">' + c.fields.map(function (f) {
      var k = known(f), v = k != null ? k : f.def != null ? f.def : "";
      if (f.tap) return '<div class="tap' + (f.tap === 2 ? " two" : "") + '" role="group" aria-label="' + esc(f.label) + '" data-l="' + f.id + '"><b>' + esc(f.label) + '</b><select data-f="' + f.id + '" hidden><option value=""></option>' + f.options.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? " selected" : "") + "></option>"; }).join("") + "</select>" + f.options.map(function (o) { return '<button type="button" data-v="' + esc(o[0]) + '">' + (f.tap === 2 ? "" : "<i>" + esc(o[0]) + "</i>") + "<span>" + esc(o[1]) + "</span></button>"; }).join("") + "</div>";
      if (f.type === "chips") { v = f.prefill && k != null ? f.map(k) : f.def || ""; return '<div class="chp" role="group" aria-label="' + esc(f.label) + '" data-l="' + f.id + '"' + (f.one ? ' data-one="' + (f.keep ? 2 : 1) + '"' : "") + "><b>" + esc(f.label) + '</b><input type="hidden" data-f="' + f.id + '" value="' + esc(v) + '"><div>' + f.options.map(function (o) { return '<button type="button" data-v="' + o[0] + '">' + esc(o[1]) + "</button>"; }).join("") + "</div></div>"; }
      if (f.type === "dt") return '<label data-l="' + f.id + '">' + esc(f.label) + '<input type="datetime-local" data-f="' + f.id + '"></label>';
      if (f.type === "select") return '<label data-l="' + f.id + '">' + esc(f.label) + '<select data-f="' + f.id + '">' + f.options.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(v) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></label>";
      return '<label data-l="' + f.id + '">' + esc(f.label) + '<input data-f="' + f.id + '" inputmode="decimal" autocomplete="off" value="' + esc(v) + '">' + (f.hint ? "<small>" + esc(f.hint) + "</small>" : "") + "</label>";
    }).join("") + '</form><div class="res" id="res" aria-live="polite"></div></div>';
  }
  // Below every tool and score: formula, how to read the answer, good to know, references.
  function about(id, head, formula, src) {
    var g = GUIDE[id] || [], sec = function (h, t, c) { return t ? '<section class="sec' + (c || "") + '"><h2>' + h + "</h2>" + t + "</section>" : ""; };
    return sec(head, formula) + sec("Interpretation", g[0] && prose(g[0])) + sec("Clinical notes", g[1] && prose(g[1])) + sec("References", sources(src + (g[2] ? "\n" + g[2] : "")), " sources");
  }
  function calc(id) {
    var c = by(CALCS, id); if (!c) return missing();
    return '<article class="tool"><header class="ph"><div><a class="crumb" href="#/tools">' + esc(by(CALC_GROUPS, c.group).name) + "</a><h1>" + esc(c.name) + '</h1><p class="muted">' + esc(c.blurb) + "</p></div>" + pinBtn() + '</header>' + (/^bp-/.test(id) ? '<div class="seg wide"><a href="#/calc/bp-percentile"' + (id === "bp-percentile" ? ' aria-current="true"' : "") + '>Limits and interpretation</a><a href="#/calc/bp-lowering"' + (id === "bp-lowering" ? ' aria-current="true"' : "") + '>Reduction plan</a></div>' : "") + (c.fig ? '<figure class="ecg" id="cfig"></figure>' : "") + calcForm(c) + about(id, "Formula", facts(c.formula), c.source) + "</article>";
  }
  function show(r) { return r ? (r.bili ? BILI.view(r.bili) : r.headline ? '<p class="lab">' + esc(r.headline[0]) + '</p><p class="big num' + (String(r.headline[1]).length > 16 ? " long" : "") + '">' + esc(r.headline[1]) + "</p>" : "") + (r.bp ? bpView(r.bp, true) : "") + (r.plan ? planView(r.plan) : "") + (r.meds ? medsView(r.meds) : "") + (r.set ? '<div class="rset">' + prose(r.set) + "</div>" : "") + (r.draw || "") + (r.lines && r.lines.length ? '<ul class="pts">' + r.lines.map(function (l) { return "<li>" + rich(l) + "</li>"; }).join("") + "</ul>" : "") + (r.table ? prose(r.table) : "") : ""; }
  function wireCalc(id) {
    var c = by(CALCS, id);
    function go() {
      var v = {}, bad = false; $$("[data-f]").forEach(function (i) { var f = by(c.fields, i.dataset.f); if (f.type === "chips") v[f.id] = f.one ? i.value || null : i.value ? i.value.split(",") : []; else if (f.type === "dt") { var ms = i.value ? new Date(i.value).getTime() : NaN; v[f.id] = isNaN(ms) ? null : ms; } else if (f.type === "select") { var o = f.options.find(function (o) { return String(o[0]) === i.value; }); v[f.id] = o ? o[0] : i.value; } else { var n = readNum(i.value); i.setAttribute("aria-invalid", n != null && isNaN(n)); if (n != null && isNaN(n)) { bad = true; n = null; } v[f.id] = n; } });
      c.fields.forEach(function (f) { if (f.show) $('[data-l="' + f.id + '"]').hidden = !f.show(v); if (f.reading) RD[f.reading] = v[f.id]; });
      var r = null; try { r = bad ? null : c.compute(v); } catch (e) {}
      if (c.fig && $("#cfig")) $("#cfig").innerHTML = c.fig(v);
      $("#res").innerHTML = bad ? '<p class="err">Use numbers only.</p>' : r && /NaN|Infinity|undefined/.test(JSON.stringify(r)) ? '<p class="err">These values are incompatible. Check each field.</p>' : show(r) || '<p class="muted">Complete the fields to display the result.</p>'; rxOff(); LAST = r && !bad && !r.hold && !$("#res .err") && !(r.headline && /^(Check|Cannot)/.test(r.headline[0])) ? { c: c, v: v, r: r } : null; if (LAST) $("#res").insertAdjacentHTML("afterbegin", '<button type="button" class="rxbtn" data-act="rxprint">' + ic("print") + "Print" + (RX.indexOf(id) > -1 ? "<span>prescription</span>" : "") + "</button>"); if (r && r.bili) BILI.wire($("#res"), r.bili);
    }
    $$("[data-f]").forEach(function (i) { i.addEventListener("input", go); i.addEventListener("change", go); });
    $$(".chp").forEach(function (b) { var s = $("input", b), one = b.dataset.one, has = function () { return s.value ? s.value.split(",") : []; }, sync = function () { $$("button", b).forEach(function (x) { x.setAttribute("aria-pressed", has().indexOf(x.dataset.v) > -1); }); }; b.addEventListener("click", function (e) { var x = e.target.closest("button"); if (!x) return; var a = has(), on = a.indexOf(x.dataset.v) > -1; s.value = one ? (on && one === "1" ? "" : x.dataset.v) : (on ? a.filter(function (q) { return q !== x.dataset.v; }) : a.concat(x.dataset.v)).join(","); sync(); go(); }); sync(); });
    $$(".tap").forEach(function (b) { var s = $("select", b), sync = function () { $$("button", b).forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.v === s.value); }); }; b.addEventListener("click", function (e) { var x = e.target.closest("button"); if (!x) return; s.value = s.value === x.dataset.v && b.className === "tap" ? "" : x.dataset.v; sync(); go(); }); sync(); }); go();
  }
  function score(id) {
    var s = by(SCORES, id); if (!s) return missing(); var d = SCORE_DEFS[id], m = d.note;
    return '<article class="tool score"><header class="ph"><div><a class="crumb" href="#/tools/scores">' + (s.kind === "score" ? "Scores" : "Diagnostic criteria") + "</a><h1>" + esc(s.name) + "</h1></div>" + pinBtn() + '</header><div class="tw"><form class="items" onsubmit="return false">' + d.items.map(function (i) {
      if (i.type === "check") return '<label class="ck"><input type="checkbox" data-i="' + i.id + '"><span>' + esc(clean(i.label)) + "</span></label>";
      if (i.type === "number") return '<label class="nm">' + esc(i.label) + '<input data-i="' + i.id + '" inputmode="decimal" autocomplete="off">' + (i.hint ? "<small>" + esc(i.hint) + "</small>" : "") + "</label>";
      return '<fieldset data-i="' + i.id + '"><legend>' + esc(i.label.replace(/\s*\((?:Never = 4|REVERSE-scored)[^)]*\)/, "")) + "</legend>" + i.options.map(function (o, k) { return '<label><input type="radio" name="' + i.id + '" value="' + o[0] + '"' + (k === 0 && o[0] === 0 ? " checked" : "") + "><span>" + esc(o[1]) + "</span></label>"; }).join("") + "</fieldset>";
    }).join("") + '</form><div class="res" id="res" aria-live="polite"></div></div>' + about(id, "Formula", facts(d.formula) + facts(m), s.source) + "</article>";
  }
  function wireScore(id) {
    var d = SCORE_DEFS[id];
    function go() {
      var v = {}, left = 0, sum = 0, bad = false;
      d.items.forEach(function (i) { if (i.type === "check") { v[i.id] = $('[data-i="' + i.id + '"]').checked ? 1 : 0; sum += v[i.id]; } else if (i.type === "number") { var n = readNum($('[data-i="' + i.id + '"]').value); if (n != null && isNaN(n)) { bad = true; n = null; } v[i.id] = n; } else { var r = $('input[name="' + i.id + '"]:checked'); v[i.id] = r ? +r.value : null; if (r) sum += +r.value; else left++; } });
      var h = "", r;
      if (bad) h = '<p class="err">Use numbers only.</p>';
      else if (left) h = '<p class="lab">' + esc(d.resultLabel || "Total") + '</p><p class="big num">–</p><p class="muted">' + left + (left === 1 ? " item" : " items") + " left to score.</p>";
      else if (d.compute) { r = d.compute(v) || {}; h = (r.total != null ? '<p class="lab">' + esc(d.resultLabel || "Total") + '</p><p class="big num">' + Dose.num(r.total) + (r.max ? "<small> / " + r.max + "</small>" : "") + "</p>" : "") + (r.verdict ? '<p class="verdict">' + esc(r.verdict) + "</p>" : "") + (r.lines && r.lines.length ? '<ul class="pts">' + r.lines.map(function (l) { return "<li>" + esc(l) + "</li>"; }).join("") + "</ul>" : ""); }
      else { var b = (d.bands || []).find(function (b) { return sum >= b[0] && sum <= b[1]; }); h = '<p class="lab">' + esc(d.resultLabel || "Total") + '</p><p class="big num">' + sum + (d.max ? "<small> / " + d.max + "</small>" : "") + "</p>" + (b ? '<p class="verdict">' + esc(b[2]) + "</p>" : ""); }
      $("#res").innerHTML = h;
    }
    $(".items").addEventListener("input", go); $(".items").addEventListener("change", go); go();
  }
  function sheet() {
    var w = ST.weight; if (!w) return '<h1>Emergency sheet</h1><p class="muted">Resuscitation drugs, intubation, seizure treatment and defibrillation energies, calculated for one patient.</p><div class="kid"><div class="kid-h"><div><b>Set a weight to complete the sheet</b><span>Or select the length-tape color.</span></div><button class="btn" data-act="patient">Set weight</button></div>' + tape(null) + "</div>";
    var e = PICUCalc.shockEnergy(w), t = tube(ST.age, w), sb = Dose.sbpFloor(ST.age), EQ = [].concat.apply([], EQUIP.list(w, ST.age, ST.ht).groups.map(function (g) { return g.rows; })), q = function (n) { return EQ.find(function (r) { return r.n === n; }).dose; }, lma = w < 5 ? "1" : w < 10 ? "1.5" : w < 20 ? "2" : w < 30 ? "2.5" : w < 50 ? "3" : "4";
    var eq = [["Defibrillation", e.defibFirst + " J, then " + e.defibSecond + " J" + (e.defibMax > e.defibSecond ? " (up to " + e.defibMax + ")" : "")], ["Cardioversion", e.cardioLow + "–" + e.cardioHigh + " J, then " + e.cardioSecond + " J"], ["Tracheal tube", t ? (t.cuffed !== "–" ? t.cuffed + " cuffed, " : "") + t.un + " uncuffed" : "Add age"], ["Depth at lip", t ? t.depth : "Add age"], ["Laryngeal mask airway", "Size " + lma], ["Central line", q("Central line") + (ST.ht ? ", neck " + q("Neck central line length") : "")], ["Chest tube", q("Chest tube")], ["NG and urinary", q("NG or OG tube") + ", " + q("Urinary catheter")], ["Low systolic BP", pma() != null && pma() < 37 ? "Mean below " + Math.floor(pma()) + " mmHg" : sb ? "Below " + sb + " mmHg" : "Add age"]];
    return '<div class="sheet"><header class="ph"><div><h1>Emergency sheet</h1><p class="who"><b class="num">' + Dose.num(w) + " kg</b>" + (ST.age != null ? " " + who() : "") + (Dose.zone(w) ? '<span class="po"> Length tape: ' + Dose.zone(w) + "</span>" : "") + '<span class="po fill">Name / MRN</span><span class="po fill">Date</span></p></div><button class="btn ghost" data-act="print">Print</button></header>' + tape(w) + (e.capped || 10 * w > e.adult ? '<p class="muted small">Energies stop at ' + e.adult + " J. Use your defibrillator’s own adult dose.</p>" : "") + '<dl class="equip">' + eq.map(function (x) { return "<div><dt>" + x[0] + '</dt><dd class="num">' + x[1] + "</dd></div>"; }).join("") + "</dl>" +
      '<div class="tables">' + RESUS.map(function (g) { return "<section><h2>" + g.group + '</h2><table><thead><tr><th scope="col">Drug</th><th scope="col">Dose</th><th scope="col">Draw up</th></tr></thead><tbody>' + g.rows.map(function (r) { var a = amount(r, r.d, w), top = r.hi ? Dose.bolus(r, r.hi, w) : null; return "<tr><th scope=\"row\">" + (r.drug ? '<a href="#/drug/' + r.drug + '">' + r.name + "</a>" : r.name) + "<small>" + r.note + '</small></th><td class="num">' + (top && top.amount > a.b.amount ? Dose.range(a.b.amount, top.amount, r.unit) : a.main) + (a.b.capped ? "<small>max</small>" : r.adult && w >= 40 ? "<small>check adult max</small>" : "") + '</td><td class="num"><b>' + (r.unit === "mL" ? "" : a.vol) + "</b><small>" + (r.concName || "") + "</small></td></tr>"; }).join("") + "</tbody></table></section>"; }).join("") + '</div><p class="muted small">Arrest and peri-arrest doses were checked against Harriet Lane Handbook 2026, Table 1.1, and AHA/AAP PALS 2025. Concentrations differ between hospitals; verify the ampoule before using the mL column.</p>' + "</div>";
  }
  function figuresPage() { return '<h1>Figures</h1><p class="muted">Tap a figure to enlarge. Published figures show their source; the others were drawn for this app. Tap a pathway name to see the figure in context.</p><div class="figs">' + FIGURES.map(function (f) { return "<div>" + figure(f) + '<p class="figl">' + f.ids.map(function (i) { return '<a href="#/pathway/' + i + '">' + esc(short(by(PATHWAYS, i).title)) + "</a>"; }).join("") + "</p></div>"; }).join("") + "</div>"; }
  var UNSIGNED = [
    ["Maximum caps", "procainamide 1,000 mg; aminophylline 500 mg; dexamethasone 10 mg in meningitis; prazosin 0.5 mg; octreotide 100 mcg/h; lacosamide 400 mg in children; aspirin"],
    ["First doses", "furosemide 40 mg; metoclopramide under 1 year; dexamethasone 0.5 mg/kg, max 10 mg, for ICANS; potassium chloride 20 mmol per run"],
    ["Sedation and weaning", "oral clonidine; methadone weaning; remifentanil rates in PICU"],
    ["Preparation and rates", "levosimendan dilution; bivalirudin rates, taken from reported practice and not a guideline"],
    ["Support", "first ventilator rate of 35 in an infant on VA ECMO; the items on the equipment lists"],
    ["Drug pages", "practical points that carry no source"]
  ];
  function evidence() {
    var g = [["correction", "Corrected"], ["update", "Updated or made consistent"], ["reference", "References"]];
    return '<div class="ev"><h1>What was checked</h1><p>' + APP.name + ' is a rebuilt edition of the PICU Pathways app. Before the redesign, the content was reviewed and the points that looked doubtful were compared with textbooks and guidelines. It holds ' + COUNT + '. Version 1.2 added post-cardiac surgery, ECMO, ventilation, CKRT, preterm care and more antibiotics.</p><p class="call"><b>Not yet signed off.</b> No clinician has approved this edition. Use it as decision support, never as the only check on a dose.</p><section><h2>Checked against a source</h2><ul class="pts"><li>Every weight-based dose in the pathways was read against Harriet Lane Handbook 2026 where it lists the drug, then the PICU textbooks. Each pathway now has a “Doses and limits” table that names the source of each row.</li><li>Resuscitation drugs, energies and arrest sequence: AHA/AAP PALS 2025 and Harriet Lane Handbook 2026.</li><li>pARDS definitions and ventilator limits: PALICC-2 (2023).</li><li>Blood products: TAXI 2018 and TAXI-CAB 2022 for when to transfuse, BSH 2016 for volumes and maximums. A 2026 BSH edition exists; its full text was not available.</li><li>Sepsis: Surviving Sepsis Campaign Children 2026 executive summary. Phoenix score thresholds: SCCM Comprehensive Critical Care, Pediatric, 3rd ed.</li><li>DKA thresholds: ISPAD 2022. The 2026 chapter is published; its abstract supports the 2026 statements used here, but the full text was not available.</li><li>Brain death examination, limits and intervals: Saudi SCOT national protocol.</li><li>Kawasaki disease: AHA Scientific Statement 2024. MIS-C: CSTE/CDC 2023.</li><li>Every PMID in the app was looked up in PubMed, and DOIs were matched to their articles.</li><li>Calculator formulas were recalculated and pass automated tests.</li></ul></section><section><h2>Still needs a clinician’s eye</h2><ul class="pts"><li>Rows marked “usual practice” in the dose tables: no source we could open stated that figure. The list below names them.</li><li>The Monitor, Key numbers, Why it happens and Next steps sections. Key thresholds were spot-checked in the library, not every line.</li><li>Coefficients of PELOD-2, PIM3 and pSOFA, and the cut-offs of the bedside scales, against the original papers.</li><li>Hydroxyurea in leukostasis (adult data) and push-dose epinephrine (expert survey and small series): the published evidence is weak.</li><li>Post-cardiac surgery targets, ventilator starting settings, HFOV frequency by weight and ECMO troubleshooting: built from textbooks and common practice, so units differ.</li><li>Local choices: antibiotics, infusion strengths, transfusion triggers and referral rules.</li></ul></section><section><h2>Doses that need a signature</h2><p>No source we could open prints these figures. A senior physician or pharmacist should accept or change each one.</p><ul class="pts">' + UNSIGNED.map(function (x) { return "<li><b>" + x[0] + ":</b> " + x[1] + "</li>"; }).join("") + '</ul></section>' + g.map(function (k) { return "<section><h2>" + k[1] + "</h2>" + REVISIONS.filter(function (r) { return r.kind === k[0]; }).map(function (r) { return revItem(r); }).join("") + "</section>"; }).join("") + '<section><h2>Figures and privacy</h2><p>' + FIGURES.filter(function (f) { return f.credit; }).length + ' of ' + FIGURES.length + ' figures are published pictures; the rest were drawn for this app. Brain death pictures come from the Saudi national protocol (SCOT), which keeps its own copyright. The others carry open licenses; some were cropped, converted or relabeled.</p><ul class="pts">' + FIGURES.filter(function (f) { return f.credit; }).map(function (f) { return "<li><b>" + esc(f.title) + ".</b> " + f.credit + "</li>"; }).join("") + '</ul><p> Weight and age stay on this device and are never sent anywhere.</p></section><p class="muted small">Version ' + APP.version + ", " + APP.updated + ".</p></div>";
  }
  function missing() { return '<h1>Not found</h1><p class="muted">That page does not exist in this edition.</p><button class="btn" data-act="search">Search</button>'; }

  /* ---------- Router ---------- */
  var pos = {}, prev = null;
  function route(keep) {
    var h = location.hash || "#/", p = h.slice(2).split("/"), v = p[0], id = p[1], y = window.scrollY;
    if (!keep && prev) pos[prev] = y;
    CodeBlue.unmount();
    if (v === "vent") { location.replace(id === "hfov" ? "#/pathway/hfov" : "#/pathway/vent-cmv"); return; } // old simulator links
    if (OLDQT.test(h)) { location.replace(QT); return; }
    if (id === "oncologic-emergencies") { location.replace("#/pathway/mediastinal-mass"); return; } // split into two chapters
    var html = v === "" ? home() : v === "pathways" ? pathways(id) : v === "pathway" ? pathway(id) : v === "drugs" ? drugs() : v === "drug" ? drug(id) : v === "tools" ? tools(id) : v === "calculators" ? tools() : v === "scores" ? tools("scores") : v === "calc" ? calc(id) : v === "score" ? score(id) : v === "sheet" ? sheet() : v === "vitals" ? vitalsPage() : v === "figures" ? figuresPage() : v === "evidence" ? evidence() : v === "arrest" || v === "codeblue" ? "" : missing();
    rxOff(); LAST = null; main.className = "v-" + (v || "home"); main.innerHTML = html;
    if (v === "arrest" || v === "codeblue") CodeBlue.mount(main, { weight: function () { return ST.weight; }, esc: esc, copy: copy, toast: toast, print: function (x) { if (rxShow(x)) window.print(); } });
    if (v === "drug" && by(DRUGS, id)) wireDrug(id); if (v === "calc" && by(CALCS, id)) wireCalc(id); if (id === "hypertensive-emergency" && v === "pathway") wireCalc("bp-lowering"); if (v === "score" && by(SCORES, id)) wireScore(id);
    var df = $("#df"); if (df) { var g = "", show = function () {
      var q = plain(df.value.trim()), any = false;
      $$("section[data-g]").forEach(function (s) { var n = 0; $$("li", s).forEach(function (li) { var d = by(DRUGS, li.querySelector("a").getAttribute("href").replace("#/drug/", "")), hit = (!g || s.dataset.g === g) && (!q || plain(li.textContent + " " + (d ? alias(d.id) + " " + (d.aka || "") : "")).indexOf(q) > -1); li.hidden = !hit; if (hit) n++; }); s.hidden = !n; if (n) any = true; });
      $("#dn").hidden = any; $$(".chips [data-g]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.g === g); });
    }; df.addEventListener("input", function () { g = ""; show(); }); $$(".chips [data-g]").forEach(function (b) { b.addEventListener("click", function () { g = g === b.dataset.g ? "" : b.dataset.g; df.value = ""; show(); }); }); }
    var cf = $("#cf"); if (cf) { var cg = "", list = function () { $("#cl").innerHTML = calcList(cf.value, cg); $$("[data-cg]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.cg === cg); }); }; cf.addEventListener("input", function () { cg = ""; list(); }); $$("[data-cg]").forEach(function (b) { b.addEventListener("click", function () { cg = cg === b.dataset.cg ? "" : b.dataset.cg; cf.value = ""; list(); }); }); }
    if (["pathway", "drug", "calc", "score"].indexOf(v) > -1 && INDEX.some(function (x) { return x.h === h; })) { ST.recent = [h].concat(ST.recent.filter(function (x) { return x !== h; })).slice(0, 8); save(); }
    if (!keep && h !== prev && isTool(h) && entry(h)) { ST.use[h] = (ST.use[h] || 0) + 1; save(); }
    var h1 = $("h1", main); document.title = (h1 && v ? h1.textContent + " · " : "") + APP.name + " PICU";
    chrome(); spy();
    if (keep) window.scrollTo(0, y); else { window.scrollTo(0, route.back ? pos[h] || 0 : 0); if (prev !== null) main.focus({ preventScroll: true }); }
    route.back = false; prev = h; var cur = $('.chips [aria-current="true"]'); if (cur) cur.parentNode.scrollLeft = cur.offsetLeft - 40;
  }
  var ob = null;
  function spy() {
    if (ob) ob.disconnect(); var toc = $(".toc"); if (!toc) return;
    ob = new IntersectionObserver(function () { var best = null; $$(".sec[id]").forEach(function (s) { if (s.getBoundingClientRect().top < 190) best = s; }); best = best || $(".sec[id]"); if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) best = $$(".sec[id]").pop(); $$("button", toc).forEach(function (b) { var on = "s-" + b.dataset.to === best.id; if (on !== (b.getAttribute("aria-current") === "true")) { if (on) { b.setAttribute("aria-current", "true"); toc.scrollTo({ left: b.offsetLeft - 60, behavior: "auto" }); } else b.removeAttribute("aria-current"); } }); }, { rootMargin: "-120px 0px -40% 0px", threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });
    $$(".sec[id]").forEach(function (s) { ob.observe(s); });
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", function (e) {
    var cb = e.target.closest("[data-cb]"); if (cb) return CodeBlue.act(cb.dataset.cb);
    var a = e.target.closest("[data-act]"); if (!a) { if (e.target.tagName === "DIALOG") e.target.close(); var l = e.target.closest("#search a"); if (l) $("#search").close(); return; }
    var t = a.dataset.act;
    if (t === "search") openSearch(); else if (t === "patient") openPatient(a.dataset.to); else if (t === "favs") openFavs();
    else if (t === "fav") { var fh = a.dataset.h, fi = ST.pins.indexOf(fh); if (fi > -1) ST.pins.splice(fi, 1); else ST.pins.push(fh); save(); a.setAttribute("aria-pressed", fi < 0); }
    else if (t === "sex") { var was = a.getAttribute("aria-pressed") === "true"; $$('#patient [data-act="sex"]').forEach(function (b) { b.setAttribute("aria-pressed", b === a && !was); }); preview(); }
    else if (t === "mv") { ST.mv = a.dataset.m; save(); $("#mvc").innerHTML = ventChild(); dzDraw(); $('#mvc [data-m="' + ST.mv + '"]').focus(); }
    else if (t === "dz") { DZ = a.dataset.k; dzDraw(); $('#mvt [aria-pressed="true"]').focus({ preventScroll: true }); }
    else if (t === "psave") savePatient(); else if (t === "dob") dobAsk();
    else if (t === "pclear") { forget(); save(); $("#patient").close(); chrome(); route(true); }
    else if (t === "zone") { if (!$("#patient").open) openPatient(); $("#pw").value = a.dataset.w; $("#perr").textContent = ""; preview(); }
    else if (t === "est") { var y = pAge(), w = y == null || isNaN(y) ? null : Dose.weightFromAge(y); if (w) { $("#pw").value = Dose.num(w); preview(); $("#perr").textContent = "Estimate from age. Measure the weight as soon as possible."; } else $("#perr").textContent = "Enter an age up to 12 years first."; }
    else if (t === "back") { if (prev && history.length > 1 && route.n > 1) { route.back = true; history.back(); } else location.hash = "#/"; }
    else if (t === "pin") { var h = location.hash, i = ST.pins.indexOf(h); if (i > -1) ST.pins.splice(i, 1); else ST.pins.unshift(h); save(); a.setAttribute("aria-pressed", i < 0); a.setAttribute("aria-label", i < 0 ? "Remove from favorites" : "Add to favorites"); toast(i < 0 ? "Added to favorites" : "Removed from favorites"); }
    else if (t === "step") { var on = a.getAttribute("aria-pressed") !== "true"; a.setAttribute("aria-pressed", on); a.closest("li").classList.toggle("done", on); }
    else if (t === "jump") { var s = $("#s-" + a.dataset.to); window.scrollTo({ top: s.getBoundingClientRect().top + window.scrollY - ($(".toc").getBoundingClientRect().height + $("#top").getBoundingClientRect().height + 12) * (innerWidth < 960 ? 1 : 0) - (innerWidth < 960 ? 0 : 72), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    else if (t === "conc") { $("#inf-c").value = a.dataset.c; $("#inf-c").dispatchEvent(new Event("input")); }
    else if (t === "print") window.print(); else if (t === "rxprint") { rxBuild(); window.print(); } else if (t === "reload") location.reload();
  });
  document.addEventListener("input", function (e) { if (e.target.id === "sq") results(e.target.value); if (e.target.id === "pa" || e.target.id === "pu") gaShow(); if (e.target.closest("#patient")) preview(); if (e.target.id === "fq") $("#fl").innerHTML = favList(e.target.value); });
  document.addEventListener("submit", function (e) { if (e.submitter && e.submitter.value === "x" && !(e.target.closest("#favs") && document.activeElement.id === "fq")) return; e.preventDefault(); if (e.target.closest("#search")) { var l = $("#sr a.on"); if (l) { $("#search").close(); location.hash = l.getAttribute("href"); } } else if (e.target.closest("#patient")) savePatient(); });
  document.addEventListener("keydown", function (e) {
    var typing = /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
    if ((e.key === "/" && !typing) || ((e.metaKey || e.ctrlKey) && e.key === "k")) { e.preventDefault(); openSearch(); }
    if (e.target.id === "sq" && (e.key === "ArrowDown" || e.key === "ArrowUp")) { e.preventDefault(); var l = $$("#sr a"); if (!l.length) return; l[sel].classList.remove("on"); sel = (sel + (e.key === "ArrowDown" ? 1 : l.length - 1)) % l.length; l[sel].classList.add("on"); l[sel].scrollIntoView({ block: "nearest" }); }
    if (e.key === "Enter" && e.target.closest && e.target.closest("#patient") && e.target.tagName === "INPUT") { e.preventDefault(); savePatient(); }
    if (e.key === "Enter" && e.target.id === "sq") { e.preventDefault(); var x = $("#sr a.on"); if (x) { $("#search").close(); location.hash = x.getAttribute("href"); } }
  });
  route.n = 1; window.addEventListener("popstate", function () { route.back = true; });
  window.addEventListener("hashchange", function () { route.n++; route(); });
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  route();
  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").then(function (r) { r.addEventListener("updatefound", function () { var w = r.installing; w.addEventListener("statechange", function () { if (w.state === "installed" && navigator.serviceWorker.controller) { var t = $("#toast"); t.innerHTML = 'New edition ready <button class="link" data-act="reload">Reload</button>'; t.classList.add("on"); } }); }); }, function () {});
})();
