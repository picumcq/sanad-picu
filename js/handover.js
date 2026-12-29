"use strict";
/* PICU handover in SBAR order. Part of the boards: same storage on this device, cleared by New patient.
   No name or record number is asked for: the printed page leaves lines for them. An empty field is written as "not recorded", never as normal. */
var SBAR = (function () {
  var X = null, H = null, F = function () { return X.b().sbar; };
  var SEV = [["stable", "Stable"], ["watch", "At risk"], ["unstable", "Unstable"]];
  // key, label, what to write, chips (tap to add), kind: "set" keeps a list of chips, "t" is free text
  var S = {
    S: ["Situation", "Who, why and how sick now", [
      ["sit", "Current problem", "Reason for PICU care and the main problem of this shift", [], "t"],
      ["day", "PICU day", "", [], "n"],
      ["sup", "Current support", "", ["Invasive ventilation", "Noninvasive ventilation", "High-flow cannula", "HFOV", "Nitric oxide", "Vasoactive infusion", "ECMO", "CKRT", "Peritoneal dialysis", "ICP monitoring"], "set"]]],
    B: ["Background", "What the next team must know", [
      ["dx", "Diagnosis and relevant history", "Diagnosis, comorbidity, baseline function", [], "t"],
      ["alg", "Allergies", "Drug and reaction", ["No known allergies"], "t"],
      ["ops", "Surgery and procedures", "Procedure and date", ["None"], "t"],
      ["ev", "Events in the last 24 h", "Deterioration, intervention, response", ["No event"], "t"],
      ["ln", "Lines, tubes, drains", "", ["Tracheal tube", "Tracheostomy", "Central line", "Arterial line", "Urinary catheter", "Chest drain", "Peritoneal drain", "EVD", "Pacing wires", "Feeding tube"], "set"],
      ["iso", "Precautions", "", ["Standard", "Contact", "Droplet", "Airborne", "Neutropenic"], "set"]]],
    A: ["Assessment", "By system: status, settings, trend", [
      ["re", "Respiratory", "Mode, FiO₂, PEEP, SpO₂ goal, last blood gas", [], "t"],
      ["cv", "Cardiovascular", "Rhythm, BP and individual goal, vasoactive doses, lactate, echo", [], "t"],
      ["ne", "Neurology, analgesia, sedation", "GCS or sedation score and goal, pupils, seizures, withdrawal score", [], "t"],
      ["fl", "Fluid, kidney, electrolytes", "Balance goal, urine output, creatinine, electrolytes", [], "t"],
      ["id", "Infection", "Antimicrobial and day number, cultures, stop date", [], "t"],
      ["nu", "Nutrition, blood, thrombosis", "Feeds, hemoglobin, platelets, prophylaxis", [], "t"]]],
    R: ["Recommendation", "What to do, who does it, and when", [
      ["pe", "Results pending", "Test and the action if abnormal", ["None"], "t"],
      ["fam", "Family and level of care", "Last update, questions, consent", ["Full treatment", "Limits of care documented", "Family updated today"], "t"]]]
  };
  function esc(t) { return H.esc(t); }
  function has(v) { return Array.isArray(v) ? v.length > 0 : !!String(v == null ? "" : v).trim(); }
  function rows(k) { var a = F()[k]; return Array.isArray(a) ? a : (F()[k] = []); }

  // Lines the app already holds. Each can be left out with one tap.
  function auto() {
    var b = X.b(), o = [], c = b.card.rows[b.card.rows.length - 1], f = b.fluid.rows.length ? X.fluid() : null, off = F().off || [];
    if (c && Date.now() - c.t < 12 * 36e5) o.push(["card", "cv", "Cardiac board at " + X.hm(c.t), [c.hr != null ? "HR " + c.hr + "/min" : "", c.sbp != null ? "BP " + c.sbp + "/" + (c.dbp == null ? "–" : c.dbp) : "", c.map != null ? "MAP " + c.map + " mmHg" + (b.card.goal ? " (goal " + b.card.goal + ")" : "") : "", c.cvp != null ? "CVP " + c.cvp + " mmHg" : "", c.lac != null ? "lactate " + c.lac + " mmol/L" : "", c.svo2 != null ? "SvO₂ " + c.svo2 + "%" : "", X.vis(c) !== "–" ? "VIS " + X.vis(c) : ""].filter(Boolean).join(", ")]);
    if (f) o.push(["fluid", "fl", "Fluid tracker", f.errors.length ? "not calculated, error in the record" : f.pct == null ? f.complete ? "baseline weight not confirmed" : "incomplete record" : X.sgn(f.pct, 1) + "% cumulative, " + X.sgn(f.cum) + " mL. " + X.base()]);
    var g = X.goals().filter(function (x) { return !x.d; }); if (g.length) o.push(["goals", "ta", "Open goals from rounding", g.map(function (x) { return x.t + ": " + x.g + (x.w ? " (" + x.w + ")" : ""); }).join("; ")]);
    return o.map(function (x) { return { id: x[0], to: x[1], t: x[2], v: x[3], on: off.indexOf(x[0]) < 0 }; });
  }
  function missing() {
    var m = []; if (!F().sev) m.push("Illness severity"); ["S", "B", "A"].forEach(function (k) { S[k][2].forEach(function (f) { if (["day", "sup", "iso", "ops"].indexOf(f[0]) < 0 && !has(F()[f[0]]) && !auto().some(function (a) { return a.on && a.to === f[0]; })) m.push(f[1]); }); }); if (!rows("ta").some(function (x) { return has(x.t); }) && !auto().some(function (a) { return a.on && a.to === "ta"; })) m.push("Actions"); return m;
  }

  /* ---------- Page ---------- */
  function field(f) {
    var v = F()[f[0]], ch = f[3].length ? '<div class="chips" role="group" aria-label="' + f[1] + '">' + f[3].map(function (c) { var on = f[4] === "set" ? (v || []).indexOf(c) > -1 : String(v || "").indexOf(c) > -1; return '<button type="button" data-bd="sc:' + f[0] + '" data-q="' + esc(c) + '" aria-pressed="' + on + '">' + esc(c) + "</button>"; }).join("") + "</div>" : "";
    if (f[4] === "set") return '<div class="hf"><span class="hl">' + f[1] + "</span>" + ch + "</div>";
    if (f[4] === "n") return '<label class="hf hn"><span class="hl">' + f[1] + '</span><input inputmode="numeric" autocomplete="off" maxlength="4" data-sb="' + f[0] + '" value="' + esc(v || "") + '" placeholder="–"></label>';
    return '<div class="hf"><label><span class="hl">' + f[1] + '</span><textarea autocorrect="off" rows="1" maxlength="600" data-sb="' + f[0] + '" placeholder="' + f[2] + '">' + esc(v || "") + "</textarea></label>" + ch + autoOf(f[0]) + "</div>";
  }
  function autoOf(k) { return auto().filter(function (a) { return a.to === k; }).map(function (a) { return '<button type="button" class="hau" data-bd="sa:' + a.id + '" aria-pressed="' + a.on + '">' + H.ic("check") + "<span><b>" + esc(a.t) + "</b> " + esc(a.v) + "<small>" + (a.on ? "Included. Tap to leave out" : "Left out. Tap to include") + "</small></span></button>"; }).join(""); }
  function acts() {
    return '<div class="hf"><span class="hl">Actions</span>' + rows("ta").map(function (r, i) { return '<div class="hrow"><input type="text" autocorrect="off" autocomplete="off" maxlength="160" data-sr="ta:' + i + ':t" value="' + esc(r.t || "") + '" placeholder="Action" aria-label="Action ' + (i + 1) + '"><input type="text" autocorrect="off" autocomplete="off" maxlength="30" data-sr="ta:' + i + ':w" value="' + esc(r.w || "") + '" placeholder="Responsible" aria-label="Responsible for action ' + (i + 1) + '"><input type="text" autocorrect="off" autocomplete="off" maxlength="20" data-sr="ta:' + i + ':b" value="' + esc(r.b || "") + '" placeholder="Due" aria-label="Due time of action ' + (i + 1) + '"><button type="button" class="ib" data-bd="sd:ta-' + i + '" aria-label="Delete action ' + (i + 1) + '">' + H.ic("x") + "</button></div>"; }).join("") + '<button type="button" class="btn ghost" data-bd="sn:ta">Add an action</button>' + autoOf("ta") + "</div>" +
      '<div class="hf"><span class="hl">If this happens, then do</span>' + rows("co").map(function (r, i) { return '<div class="hrow two"><input type="text" autocorrect="off" autocomplete="off" maxlength="120" data-sr="co:' + i + ':t" value="' + esc(r.t || "") + '" placeholder="If" aria-label="If, line ' + (i + 1) + '"><input type="text" autocorrect="off" autocomplete="off" maxlength="160" data-sr="co:' + i + ':w" value="' + esc(r.w || "") + '" placeholder="Then" aria-label="Then, line ' + (i + 1) + '"><button type="button" class="ib" data-bd="sd:co-' + i + '" aria-label="Delete line ' + (i + 1) + '">' + H.ic("x") + "</button></div>"; }).join("") + '<button type="button" class="btn ghost" data-bd="sn:co">Add a contingency</button></div>';
  }
  function page() {
    var m = missing();
    return X.head("PICU handover", "SBAR. Complete, copy, or print on one page.") + X.who() + '<p class="muted small hpr">' + "No name or record number here: write them by hand on the printed page. Stored on this device only and cleared by New patient.</p>" +
      ["S", "B", "A", "R"].map(function (k) { return '<section class="hs" id="h-' + k + '"><header><b aria-hidden="true">' + k + "</b><div><h2>" + S[k][0] + "</h2><small>" + S[k][1] + "</small></div></header>" + (k === "S" ? '<div class="hf"><span class="hl">Illness severity</span><div class="seg sev" role="group" aria-label="Illness severity">' + SEV.map(function (q) { return '<button type="button" class="' + q[0] + '" data-bd="sv:' + q[0] + '" aria-pressed="' + (F().sev === q[0]) + '">' + q[1] + "</button>"; }).join("") + "</div></div>" : "") + (k === "R" ? acts() : "") + S[k][2].map(field).join("") + "</section>"; }).join("") +
      '<div class="hend"><p id="hmiss">' + missText(m) + '</p><div class="row2"><button type="button" class="btn" data-bd="print">Print one page</button><button type="button" class="btn ghost" data-bd="scopy">Copy as text</button></div><button type="button" class="link" data-bd="sclr">Clear this handover</button></div><p class="muted small">The receiving clinician reads back the severity, the actions and the contingencies.</p><section class="sec sources"><h2>References</h2>' + H.sources(SRC) + "</section>";
  }
  function missText(m) { return m.length ? "<b>Not recorded:</b> " + m.join(", ") + "." : "<b>All parts are recorded.</b>"; }
  var SRC = "Institute for Healthcare Improvement. SBAR Tool: Situation-Background-Assessment-Recommendation.\nStarmer AJ, Spector ND, Srivastava R, et al. Changes in medical errors after implementation of a handoff program. N Engl J Med. 2014;371(19):1803-1812. DOI: 10.1056/NEJMsa1405556. PMID: 25372088. Illness severity, action list, contingency and read-back.";

  /* ---------- Output ---------- */
  var NR = "not recorded";
  function val(k, list) { var v = F()[k], a = auto().filter(function (x) { return x.on && x.to === k; }).map(function (x) { return x.t + ": " + x.v; }), t = Array.isArray(v) ? v.join(", ") : String(v || "").trim(); return [t].concat(a).filter(Boolean).join(list || ". ") || NR; }
  function sevName() { var q = SEV.find(function (x) { return x[0] === F().sev; }); return q ? q[1] : NR; }
  function taskList() { var g = auto().find(function (x) { return x.on && x.id === "goals"; }); return rows("ta").filter(function (r) { return has(r.t); }).map(function (r) { return [r.t, r.w || "", r.b || ""]; }).concat(g ? X.goals().filter(function (x) { return !x.d; }).map(function (x) { return [x.t + ": " + x.g, "", x.w || ""]; }) : []); }
  function print() {
    var sec = function (k, h) { return '<section class="hp"><h3><b>' + k + "</b> " + S[k][0] + "</h3>" + h + "</section>"; }, tb = function (k) { return "<table><tbody>" + S[k][2].map(function (f) { var v = val(f[0]); return "<tr><th>" + f[1] + "</th><td" + (v === NR ? ' class="nr"' : "") + ">" + esc(v) + "</td></tr>"; }).join("") + "</tbody></table>"; }, T = taskList(), C = rows("co").filter(function (r) { return has(r.t) || has(r.w); });
    return '<p class="hsev ' + (F().sev || "") + '"><span>Illness severity</span> <b>' + sevName() + "</b></p>" + sec("S", tb("S")) + sec("B", tb("B")) + sec("A", tb("A")) + sec("R", (T.length ? '<table class="ht2"><thead><tr><th>☐</th><th>Action</th><th>Responsible</th><th>Due</th></tr></thead><tbody>' + T.map(function (r) { return "<tr><td>☐</td><td><b>" + esc(r[0]) + "</b></td><td>" + esc(r[1]) + "</td><td>" + esc(r[2]) + "</td></tr>"; }).join("") + "</tbody></table>" : '<p class="nr">Actions ' + NR + "</p>") + (C.length ? "<table><tbody>" + C.map(function (r) { return "<tr><th>If " + esc(r.t || "–") + "</th><td>" + esc(r.w || NR) + "</td></tr>"; }).join("") + "</tbody></table>" : "") + tb("R"));
  }
  function text() {
    var s = H.st, d = new Date(), L = ["PICU HANDOVER (SBAR) " + d.toLocaleDateString("en-GB") + " " + X.hm(d), "Patient: " + ([s.weight ? Dose.num(s.weight) + " kg, " + H.src() : "", s.age != null ? H.who() : ""].filter(Boolean).join(", ") || NR), "Illness severity: " + sevName()], add = function (k) { L.push("", k + " - " + S[k][0].toUpperCase()); S[k][2].forEach(function (f) { L.push(f[1] + ": " + val(f[0])); }); };
    add("S"); add("B"); add("A"); L.push("", "R - RECOMMENDATION"); var T = taskList(); if (!T.length) L.push("Actions: " + NR); T.forEach(function (r) { L.push("[ ] " + r[0] + (r[1] ? ", " + r[1] : "") + (r[2] ? ", " + r[2] : "")); }); rows("co").forEach(function (r) { if (has(r.t) || has(r.w)) L.push("IF " + (r.t || "–") + " THEN " + (r.w || NR)); }); S.R[2].forEach(function (f) { L.push(f[1] + ": " + val(f[0])); }); return L.join("\n");
  }

  /* ---------- Events ---------- */
  function act(a, x, b) {
    var o = F(), q = b.dataset.q; if (!/^s(v|c|a|n|d|copy|clr)$/.test(a)) return false;
    if (a === "sv") o.sev = o.sev === x ? "" : x;
    if (a === "sc") { var f = [].concat(S.S[2], S.B[2], S.A[2], S.R[2]).find(function (z) { return z[0] === x; }), v = o[x]; if (f[4] === "set") { v = Array.isArray(v) ? v : []; o[x] = v.indexOf(q) > -1 ? v.filter(function (z) { return z !== q; }) : v.concat(q); } else { v = String(v || ""); o[x] = v.indexOf(q) > -1 ? v.replace(q, "").replace(/^[\s.,;]+|[\s,;]+$/g, "").replace(/([.;,])\s*[.;,]/g, "$1") : v.trim() ? v.trim().replace(/[.;,]$/, "") + ". " + q : q; } }
    if (a === "sa") { o.off = o.off || []; o.off = o.off.indexOf(x) > -1 ? o.off.filter(function (z) { return z !== x; }) : o.off.concat(x); }
    if (a === "sn") rows(x).push({ t: "", w: "", b: "" });
    if (a === "sd") { var p = x.split("-"); rows(p[0]).splice(+p[1], 1); }
    if (a === "scopy") { if (H.st.held) H.toast("Confirm the patient first"); else H.copy(text(), "Handover copied. Paste only into an approved clinical system"); return true; }
    if (a === "sclr") { var old = X.b().sbar; X.b().sbar = {}; X.save(); X.draw(false); window.scrollTo(0, 0); H.toast('Handover cleared <button class="link" data-bd="sundo">Undo</button>', 1); SBAR.old = old; return true; }
    X.save(); X.draw(); grow(); var e = a === "sn" ? document.querySelectorAll('[data-sr^="' + x + '"][data-sr$=":t"]') : null; if (e && e.length) e[e.length - 1].focus(); else { var k = document.querySelector('[data-bd="' + a + ":" + x + '"]' + (q ? '[data-q="' + q + '"]' : "")); if (k) k.focus({ preventScroll: true }); } return true;
  }
  function grow() { if (typeof document === "undefined") return; Array.prototype.forEach.call(document.querySelectorAll(".hs textarea"), function (t) { t.style.height = "auto"; t.style.height = Math.max(48, t.scrollHeight + 2) + "px"; }); }
  if (typeof document !== "undefined") {
    document.addEventListener("input", function (e) {
      var d = e.target.dataset; if (!d || !X) return; if (d.sb) F()[d.sb] = e.target.value; else if (d.sr) { var k = d.sr.split(":"); rows(k[0])[+k[1]][k[2]] = e.target.value; } else return;
      X.save(); if (e.target.tagName === "TEXTAREA") grow(); var m = document.getElementById("hmiss"); if (m) m.innerHTML = missText(missing());
    });
    document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest('[data-bd="sundo"]'); if (b && SBAR.old) { X.b().sbar = SBAR.old; SBAR.old = null; X.save(); X.draw(); grow(); H.toast("Handover restored"); e.stopImmediatePropagation(); } }, true);
  }
  return { boot: function (x) { X = x; H = x.h; }, page: page, print: print, text: text, act: act, grow: grow, missing: missing, parts: S };
})();
