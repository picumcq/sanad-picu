"use strict";
/* PICU Visual Atlas: the figures of the app in categories, with search, comparison with normal, full-screen zoom, download and a self-test. */
var ATLAS = (function () {
  var H = null, CAT = "", Q = "", MODE = "see", cur = null;
  var CATS = [
    ["vent", "Mechanical ventilation", "vent-modes vent-mech vent-exp vent-sync vent-async vent-pv vent-fv pards ox-deliver"], ["hfov", "HFOV", "hf-how hf-co2 hf-o2 hf-bed"], ["capno", "Capnography", "capno sed-capno"],
    ["ecg", "ECG and arrhythmias", "ecg-normal ecg-narrow ecg-wide ecg-slow ecg-met ecg-heart svt block kecg jet-strip arrest pace-box pace-set pace-fix"], ["hemo", "Hemodynamic monitoring", "art-line art-resp art-circ art-heart shock nw-tamp kw-ph"],
    ["chd", "Congenital heart disease", "les-pda les-asd les-vsd les-avsd les-tapvr les-truncus les-ross les-tof les-paivs les-mitral les-ebstein"], ["postop", "Postoperative cardiac physiology", "sv-balance sv-norwood sv-glenn sv-fontan coarct-patch"],
    ["ecmo", "ECMO", "ecmo ecmo-sites vv-press vv-sat va-press ecmo-harlequin"], ["ckrt", "CKRT", "ck-how ck-press ck-safe"], ["pd", "Peritoneal dialysis", "pd-how pd-alarm"], ["plex", "Plasma exchange", "px-how px-alarm"],
    ["neuro", "Neurological emergencies", "status icp nw-icp palsy bd-order bd-apnoea bd-types bd-coma bd-pupils bd-cornea bd-dolls bd-caloric bd-gag"], ["tox", "Toxicology", "nw-tox rumack kw-bat kw-mhb"],
    ["proc", "Procedures and airway", "airway kw-fb needle nw-lung nw-dia kw-lp trach-types trach-side trach-stay trach-star sed-onset pnd-tof pnd-overlap"], ["other", "Metabolic, abdomen, burns, allergy", "dka nw-dka kw-na ac-what ac-measure ac-treat burns nw-burn ana-time"]
  ].map(function (c) { return { id: c[0], name: c[1], figs: c[2].split(" ") }; });
  var SIM = /^(vent-(?!async)|hf-|ecg-|art-|capno|sed-capno|svt$|block$|kecg|jet-strip|pnd-tof|pace-)/;
  // The reference panel shown beside each abnormal set.
  var NORMAL = { "vent-mech": ["vent-modes", 0], "vent-exp": ["vent-modes", 0], "vent-sync": ["vent-modes", 0], "vent-pv": ["vent-pv", 0], "vent-fv": ["vent-fv", 0], "ecg-narrow": ["ecg-normal", 0], "ecg-wide": ["ecg-normal", 0], "ecg-slow": ["ecg-normal", 0], "ecg-met": ["ecg-normal", 0], "ecg-heart": ["ecg-normal", 0], "art-line": ["art-line", 0], "art-resp": ["art-line", 0], "art-circ": ["art-line", 0], "art-heart": ["art-line", 0], "sed-capno": ["sed-capno", 0] };
  var QUIZ = ["ecg-narrow", "ecg-wide", "ecg-slow", "ecg-met", "ecg-heart", "vent-mech", "vent-exp", "vent-sync", "vent-pv", "vent-fv", "art-line", "art-circ", "art-heart", "sed-capno"];
  function fig(id) { return FIGURES.find(function (f) { return f.id === id; }); }
  function cat(id) { return CATS.find(function (c) { return c.figs.indexOf(id) > -1; }); }
  function catOf(id) { var c = cat(id); return c ? c.name : ""; }
  // Figures built from published patient images say so.
  var REAL = { "pace-box": "Generic device and simulated tracings", "pace-set": "Published heart illustration and simulated tracings", "kw-ph": "Patient echo images and simulated trend", "kw-bat": "Patient radiographs and drawing", "kw-fb": "Patient radiographs and drawing", "kw-mhb": "Patient photographs and drawing", "pd-alarm": "Patient images and drawings", "ac-treat": "Patient photograph and drawings", "hf-bed": "Patient radiographs and simulated waveforms", "nw-tamp": "Patient ultrasound images", "nw-lung": "Patient ultrasound images", "nw-dia": "Patient ultrasound images", "vent-async": "Published patient recording", "airway": "Published radiograph" };
  function kind(f) { return REAL[f.id] ? [SIM.test(f.id) && /simulated/.test(REAL[f.id]) ? "sim" : "pub", REAL[f.id]] : f.credit ? ["pub", "Published illustration"] : SIM.test(f.id) ? ["sim", "Simulated waveform, not a patient recording"] : ["draw", "Schematic drawing"]; }
  function panels(f) { var d = document.createElement("div"); d.innerHTML = f.svg; var vg = d.querySelector(".vg"); if (!vg) return []; return Array.prototype.map.call(vg.querySelectorAll(".vgp [data-vg]"), function (b) { return { k: b.dataset.vg, name: b.textContent, el: vg.querySelector('.vgc[data-k="' + b.dataset.vg + '"]') }; }).filter(function (x) { return x.el; }); }

  /* ---------- Page ---------- */
  function page(id) {
    if (id && !fig(id)) { var c = CATS.find(function (x) { return x.id === id; }); if (c) CAT = id; } else if (id) { CAT = ""; Q = ""; MODE = "see"; }
    return '<div class="atlas"><header class="ph"><div><h1>PICU Visual Atlas</h1><p class="muted">' + FIGURES.length + ' figures in ' + CATS.length + ' categories.</p></div></header><div class="seg wide" role="group" aria-label="Atlas mode"><button type="button" data-at="see" aria-pressed="' + (MODE === "see") + '">Browse</button><button type="button" data-at="quiz" aria-pressed="' + (MODE === "quiz") + '">Identify the pattern</button></div><div id="atb">' + body() + "</div></div>";
  }
  function body() {
    if (MODE === "quiz") return quiz();
    return '<label class="filter">' + H.ic("search") + '<input autocorrect="off" id="atq" type="search" value="' + H.esc(Q) + '" placeholder="Filter figures" autocomplete="off" aria-label="Filter figures"></label><div class="chips" role="group" aria-label="Category"><button type="button" data-ac="" aria-pressed="' + !CAT + '">All</button>' + CATS.map(function (c) { return '<button type="button" data-ac="' + c.id + '" aria-pressed="' + (CAT === c.id) + '">' + c.name + "</button>"; }).join("") + '</div><div id="atl-l">' + list() + "</div>";
  }
  function list() {
    var w = Q.toLowerCase().split(/\s+/).filter(Boolean), n = 0, h = CATS.filter(function (c) { return !CAT || c.id === CAT; }).map(function (c) {
      var l = c.figs.map(fig).filter(Boolean).filter(function (f) { var t = (f.title + " " + c.name + " " + FIGLINK.chapters(f).map(H.title).join(" ") + " " + (f.svg.match(/data-vg="[^"]*"[^>]*>([^<]*)/g) || []).join(" ").replace(/data-vg="[^"]*"[^>]*>/g, "")).toLowerCase(); return w.every(function (x) { return t.indexOf(x) > -1; }); }); n += l.length;
      return l.length ? '<section><h2>' + c.name + '<em class="num">' + l.length + '</em></h2><ul class="ag">' + l.map(function (f) { var k = kind(f), p = (f.svg.match(/data-vg=/g) || []).length; return '<li><button type="button" data-act="zoom" data-id="' + f.id + '"><span class="th" data-th="' + f.id + '" aria-hidden="true"></span><b>' + H.esc(f.title) + "</b><small>" + (p > 1 ? p + " patterns. " : "") + { sim: "Simulated", draw: "Schematic", pub: "Published" }[k[0]] + "</small></button></li>"; }).join("") + "</ul></section>" : "";
    }).join(""); return n ? h : '<p class="empty">No figure matches “' + H.esc(Q) + "”.</p>";
  }
  // Thumbnails are drawn when they come near the screen, a few at a time, so the page opens at once.
  var io = null;
  function fill(e) { if (!e.dataset.th) return; var f = fig(e.dataset.th); delete e.dataset.th; if (f) { e.innerHTML = thumb(f); var i = e.querySelector("img"); if (i) watch(i); else e.classList.add("in"); } }
  function lazy() {
    if (io) io.disconnect(); var l = H.$$(".th[data-th]"); if (typeof IntersectionObserver === "undefined") return l.forEach(fill);
    io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { io.unobserve(x.target); fill(x.target); } }); }, { rootMargin: "300px 0px" }); l.forEach(function (e) { io.observe(e); });
  }
  // A picture fades in when it is decoded. One that fails is requested once more, then offers a retry instead of a broken frame.
  function watch(i) {
    var box = i.closest(".th, .zf, figure") || i.parentNode, done = function () { box.classList.add("in"); box.classList.remove("bad", "ld"); };
    if (i.complete && i.naturalWidth) return done(); if (!box.classList.contains("th")) box.classList.add("ld"); i.addEventListener("load", done);
    i.addEventListener("error", function () { if (!i.dataset.r) { i.dataset.r = 1; setTimeout(function () { i.src = i.getAttribute("src").replace(/\?.*$/, "") + "?r=1"; }, 600); return; } box.classList.remove("ld"); box.classList.add("bad", "in"); if (!box.classList.contains("th") && !box.querySelector(".imx")) i.insertAdjacentHTML("afterend", '<p class="imx" role="status">The picture did not load. <button type="button" class="link" data-at="again">Try again</button></p>'); });
  }
  function thumb(f) { var m = f.svg.match(/img\/[\w-]+\.webp/); if (m) return '<img src="' + m[0] + '" alt="" decoding="async">'; var s = f.svg.match(/<svg[\s\S]*?<\/svg>/); return s ? '<span class="cwa' + (/ecgp/.test(f.svg) ? " ecgp" : "") + '">' + s[0].replace(/ role="img" aria-label="[^"]*"/, "") + "</span>" : H.ic("figure"); }

  /* ---------- Viewer ---------- */
  function order() { var l = [].concat.apply([], CATS.filter(function (c) { return !CAT || c.id === CAT; }).map(function (c) { return c.figs; })).filter(fig); return l; }
  function open(id, from, key) {
    var f = fig(id), d = H.$("#atl"); if (!f) return; var bare = cur && cur.bare && d.open; cur = { f: f, z: 1, x: 0, y: 0, cmp: false, back: cur && d.open ? cur.back : document.activeElement };
    var P = panels(f), k = kind(f), nm = NORMAL[id], scot = /SCOT|Saudi Center for Organ/.test(f.credit || ""), c = cat(id), l = order(); if (l.indexOf(id) < 0) l = [].concat.apply([], CATS.map(function (x) { return x.figs; })).filter(fig); var at = l.indexOf(id); cur.list = l;
    var nav = function (to, a, t, i) { return '<button type="button" class="ib znav ' + a + '" data-at="' + a + '"' + (to ? ' aria-label="' + t + ": " + H.esc(fig(to).title) + '"' : ' disabled aria-label="' + t + '"') + ">" + H.ic(i) + "</button>"; };
    d.setAttribute("aria-labelledby", "atl-h"); d.removeAttribute("aria-label");
    d.innerHTML = '<header><div><h2 id="atl-h" tabindex="-1">' + H.esc(f.title) + "</h2><small>" + (c ? c.name + ". " : "") + k[1] + '</small></div><button type="button" class="ib" data-at="close" aria-label="Close the figure">' + H.ic("x") + '</button></header><div class="zw"><div class="zv" id="zv" tabindex="0" role="group" aria-label="Figure. Plus and minus keys zoom, arrow keys move or change the figure"><div class="zi" id="zi"><div class="zn" id="zn" hidden></div><div class="zf">' + f.svg.replace(/<a class="pha"[^>]*>/g, '<span class="pha">').replace(/<\/a>/g, "</span>").replace(/ loading="lazy"/g, "") + "</div></div></div>" + nav(l[at - 1], "prev", "Previous figure", "back") + nav(l[at + 1], "nextf", "Next figure", "go") + '</div><footer><div class="zb" role="toolbar" aria-label="Figure tools"><span class="zg zpg">' + nav(l[at - 1], "prev", "Previous figure", "back") + '<span class="zc num">' + (at + 1) + " of " + l.length + "</span>" + nav(l[at + 1], "nextf", "Next figure", "go") + '</span><span class="zg"><button type="button" class="ib" data-at="out" aria-label="Zoom out">−</button><output class="num" id="zo" aria-live="polite">100%</output><button type="button" class="ib" data-at="in" aria-label="Zoom in">+</button><button type="button" class="ib" data-at="fit" id="zfit" hidden>Fit</button></span><span class="zg">' + (nm ? '<button type="button" class="ib cmp" data-at="cmp" aria-pressed="false" aria-label="Compare with normal">Compare<span class="zl"> with normal</span></button>' : "") + '<button type="button" class="ib" data-at="bare" aria-pressed="false">Figure only</button>' + (scot ? "" : '<button type="button" class="ib" data-at="save">Download</button>') + '</span></div><details class="zt"' + (innerWidth >= 900 ? " open" : "") + "><summary>About this figure</summary>" + (f.note ? "<p>" + H.esc(f.note) + "</p>" : "") + (P.length > 1 ? "<p><b>Patterns:</b> " + P.map(function (x) { return H.esc(x.name); }).join(", ") + ".</p>" : "") + '<p class="lic">' + (f.credit ? "Source and license: " + f.credit + (scot ? " Copyright of the publisher: download is not offered." : "") : k[0] === "sim" ? "Calculated for teaching. Not recorded from a patient. Drawn for Sanad PICU." : "Drawn for Sanad PICU.") + '</p><p class="lk">' + FIGLINK.chapters(f).map(function (i) { return '<a href="#/pathway/' + i + '">' + H.esc(H.title(i)) + "</a>"; }).join("") + "</p></details></footer>";
    d.classList.toggle("bare", !!bare); cur.bare = !!bare; if (bare) d.querySelector('[data-at="bare"]').setAttribute("aria-pressed", "true"); var kb = key && d.querySelector('[data-vg="' + key + '"]'); if (kb) kb.click(); // opens on the pattern shown in the chapter
    if (!d.open) { d.showModal(); d.onclose = function () { var b = cur && cur.back; if (b && b.isConnected) b.focus({ preventScroll: true }); }; } apply(); drag(H.$("#zv")); H.$$("#atl .zf img").forEach(watch); (from ? H.$("#zv") : H.$("#atl-h")).focus({ preventScroll: true });
    [l[at + 1], l[at - 1]].forEach(function (n) { var m = n && fig(n).credit && fig(n).svg.match(/img\/[\w-]+\.webp/); if (m) new Image().src = m[0]; }); // the neighbors are ready before the swipe
  }
  function step(n) { var i = cur.list.indexOf(cur.f.id) + n; if (cur.list[i]) open(cur.list[i], true); }
  function apply() { var i = H.$("#zi"); if (!i) return; i.style.transform = "translate(" + cur.x + "px," + cur.y + "px) scale(" + cur.z + ")"; H.$("#zo").textContent = Math.round(cur.z * 100) + "%"; H.$("#zv").classList.toggle("on", cur.z > 1.01); H.$("#zfit").hidden = cur.z <= 1.01; }
  function zoom(z, px, py) { var v = H.$("#zv").getBoundingClientRect(), o = cur.z; z = Math.max(1, Math.min(6, z)); px = px == null ? v.width / 2 : px - v.left; py = py == null ? v.height / 2 : py - v.top; cur.x = px - (px - cur.x) * z / o; cur.y = py - (py - cur.y) * z / o; cur.z = z; if (z <= 1.01) { cur.z = 1; cur.x = cur.y = 0; } apply(); }
  // One finger moves when zoomed in, two fingers pinch, the page scrolls normally at 100%.
  function drag(v) {
    var pt = {}, base = null, sw = null, ids = function () { return Object.keys(pt); };
    v.addEventListener("pointerdown", function (e) { if (e.target.closest("button,a")) return; pt[e.pointerId] = [e.clientX, e.clientY]; base = null; sw = cur.z <= 1.01 && ids().length === 1 && e.pointerType !== "mouse" ? [e.clientX, e.clientY, Date.now()] : null; if (cur.z > 1.01 || ids().length > 1) try { v.setPointerCapture(e.pointerId); } catch (x) {} });
    v.addEventListener("pointermove", function (e) {
      if (!pt[e.pointerId]) return; var o = pt[e.pointerId]; pt[e.pointerId] = [e.clientX, e.clientY]; var k = ids();
      if (k.length === 2) { var a = pt[k[0]], b = pt[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (!base) base = { d: d, z: cur.z }; else zoom(base.z * d / base.d, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
      else if (cur.z > 1.01) { cur.x += e.clientX - o[0]; cur.y += e.clientY - o[1]; apply(); }
    });
    ["pointerup", "pointercancel"].forEach(function (n) { v.addEventListener(n, function (e) { delete pt[e.pointerId]; base = null; var q = sw; sw = null; if (q && n === "pointerup") { var dx = e.clientX - q[0], dy = e.clientY - q[1]; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy) && Date.now() - q[2] < 700) step(dx < 0 ? 1 : -1); } }); });
    v.addEventListener("keydown", function (e) {
      var z = cur.z > 1.01, m = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key]; if (e.target.closest("button")) return;
      if (e.key === "+" || e.key === "=") zoom(cur.z * 1.5); else if (e.key === "-") zoom(cur.z / 1.5); else if (e.key === "0") zoom(1); else if (m && z) { cur.x += m[0]; cur.y += m[1]; apply(); } else if (e.key === "ArrowLeft") return step(-1); else if (e.key === "ArrowRight") return step(1); else return; e.preventDefault();
    });
    v.addEventListener("wheel", function (e) { if (!e.ctrlKey && !e.metaKey && cur.z <= 1.01) return; e.preventDefault(); zoom(cur.z * (e.deltaY < 0 ? 1.12 : 0.89), e.clientX, e.clientY); }, { passive: false });
    v.addEventListener("dblclick", function (e) { if (!e.target.closest("button")) zoom(cur.z > 1.01 ? 1 : 2.4, e.clientX, e.clientY); });
  }
  function compare() {
    var n = H.$("#zn"), b = H.$('#atl [data-at="cmp"]'), q = NORMAL[cur.f.id], P = panels(fig(q[0]))[q[1]]; cur.cmp = !cur.cmp; b.setAttribute("aria-pressed", cur.cmp); n.hidden = !cur.cmp; H.$("#zi").classList.toggle("two", cur.cmp);
    if (cur.cmp) { n.innerHTML = '<p class="fh">Normal: ' + H.esc(P.name) + "</p>"; P.el.hidden = false; n.appendChild(P.el); }
  }
  // Published open-license pictures are saved as they are; drawings are exported at high resolution with their label.
  function save() {
    var f = cur.f, img = H.$("#atl .zf img"); if (f.credit && img) { var a = document.createElement("a"); a.href = img.getAttribute("src"); a.download = "sanad-" + f.id + ".webp"; a.click(); H.toast("Saved. Keep the credit line when you reuse it"); return; }
    var g = Array.prototype.find.call(H.$$("#atl .zf svg"), function (s) { return s.getBoundingClientRect().width > 0 && !s.classList.contains("ic"); }); if (!g) return;
    var ext = g.querySelector('image[href^="img/"]'); if (ext) return Promise.all(Array.prototype.map.call(g.querySelectorAll('image[href^="img/"]'), function (i) { return fetch(i.getAttribute("href")).then(function (r) { return r.blob(); }).then(function (b) { return new Promise(function (ok) { var R = new FileReader(); R.onload = function () { i.setAttribute("href", R.result); ok(); }; R.readAsDataURL(b); }); }); })).then(save, function () { H.toast("The picture could not be saved"); }); // the radiograph goes into the saved file
    var c = g.cloneNode(true), vb = g.viewBox.baseVal, S = Math.max(4, Math.round(2400 / vb.width)), src = g.querySelectorAll("*"), dst = c.querySelectorAll("*"), pr = ["fill", "stroke", "stroke-width", "opacity", "fill-opacity", "stroke-opacity", "font-size", "font-weight", "stop-color", "stroke-dasharray", "stroke-linecap", "stroke-linejoin", "text-anchor"];
    Array.prototype.forEach.call(src, function (e, i) { var cs = getComputedStyle(e); pr.forEach(function (p) { var v = cs.getPropertyValue(p); if (v) dst[i].style.setProperty(p, v); }); });
    c.setAttribute("xmlns", "http://www.w3.org/2000/svg"); c.setAttribute("width", vb.width * S); c.setAttribute("height", vb.height * S); c.style.fontFamily = "Helvetica, Arial, sans-serif";
    var im = new Image(); im.onload = function () { var cv = document.createElement("canvas"), w = cv.width = vb.width * S, h = vb.height * S, x = cv.getContext("2d"), rows = [f.title + ". " + kind(f)[1] + ". Sanad PICU"], ln = ""; if (f.credit) { x.font = 8 * S + "px Helvetica, Arial"; f.credit.replace(/<[^>]+>/g, "").split(" ").forEach(function (t) { if (x.measureText(ln + t).width > w - 14 * S) { rows.push(ln); ln = ""; } ln += t + " "; }); rows.push(ln); } cv.height = h + (6 + 10 * rows.length) * S; x.fillStyle = getComputedStyle(g.closest(".cwa") || g).backgroundColor; if (/rgba\(0, 0, 0, 0\)|transparent/.test(x.fillStyle)) x.fillStyle = "#fff"; x.fillRect(0, 0, w, cv.height); x.drawImage(im, 0, 0, w, h); x.fillStyle = "#6b7b8c"; x.font = 8 * S + "px Helvetica, Arial"; rows.forEach(function (t, i) { x.fillText(t, 6 * S, h + (11 + 10 * i) * S); }); cv.toBlob(function (b) { var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "sanad-" + f.id + ".png"; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); H.toast("Saved as a high-resolution picture"); }); };
    im.onerror = function () { H.toast("This browser cannot export the drawing"); }; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(c));
  }

  /* ---------- Self-test ---------- */
  var T = { n: 0, ok: 0, q: null, seen: [] };
  function deck() { var l = []; QUIZ.forEach(function (id) { var P = panels(fig(id)); P.forEach(function (p, i) { l.push([id, i]); }); }); return l; }
  function ask() {
    var D = deck(), l = D.filter(function (x) { return T.seen.indexOf(x.join()) < 0; }); if (!l.length) { T.seen = []; l = D; } var x = l[Math.floor(Math.random() * l.length)]; T.seen.push(x.join());
    var P = panels(fig(x[0])), right = P[x[1]].name, o = P.map(function (p) { return p.name; }).filter(function (n) { return n !== right; }); if (o.length < 3) QUIZ.forEach(function (id) { if (id !== x[0] && id.split("-")[0] === x[0].split("-")[0]) panels(fig(id)).forEach(function (p) { if (o.length < 6 && o.indexOf(p.name) < 0 && p.name !== right) o.push(p.name); }); });
    o.sort(function () { return Math.random() - 0.5; }); o = o.slice(0, 3).concat(right).sort(function () { return Math.random() - 0.5; }); T.q = { f: x[0], i: x[1], right: right, o: o, pick: null };
  }
  function quiz() {
    if (!T.q) ask(); var q = T.q, f = fig(q.f), P = panels(f)[q.i], s = P.el.querySelector(".cwa"), d = q.pick != null, box = document.createElement("div"); P.el.hidden = false; box.appendChild(P.el); if (s) Array.prototype.forEach.call(s.querySelectorAll("svg"), function (g) { g.setAttribute("aria-label", d ? P.name : "Pattern to identify"); });
    return '<div class="qz' + (d ? " done" : "") + '"><p class="lab">' + catOf(q.f) + '. Simulated waveform</p><div class="qf">' + (d ? box.innerHTML : s ? s.outerHTML : "") + '</div><h2>' + (d ? q.pick === q.right ? "Correct: " + H.esc(q.right) : "This is " + H.esc(q.right) : "What is this pattern?") + '</h2><div class="qo">' + q.o.map(function (o) { return '<button type="button" data-aq="' + H.esc(o) + '"' + (d ? " disabled" : "") + ' class="' + (d ? o === q.right ? "yes" : o === q.pick ? "no" : "" : "") + '">' + H.esc(o) + "</button>"; }).join("") + "</div>" + (d ? '<button type="button" class="btn big" data-at="next">Next pattern</button>' : '<button type="button" class="link" data-aq="?">Show the answer</button>') + '<p class="muted small num">' + (T.n ? T.ok + " of " + T.n + " correct in this session" : "The interpretation appears after your answer.") + "</p></div>";
  }
  function redraw(id) { var b = H.$("#atb"); if (b) { b.innerHTML = body(); lazy(); } H.$$('.atlas > .seg [data-at]').forEach(function (x) { x.setAttribute("aria-pressed", x.dataset.at === MODE); }); if (id) { var f = H.$(id); if (f) f.focus({ preventScroll: true }); } }
  if (typeof document !== "undefined") document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-at],[data-ac],[data-aq]"); if (!t || !H) { if (e.target.closest && e.target.closest("#atl .lk a")) H.$("#atl").close(); return; }
    if (t.dataset.ac != null) { CAT = t.dataset.ac; redraw('[data-ac="' + CAT + '"]'); return; }
    if (t.dataset.aq != null) { T.q.pick = t.dataset.aq; if (T.q.pick !== "?") { T.n++; if (T.q.pick === T.q.right) T.ok++; } redraw('[data-at="next"]'); return; }
    var a = t.dataset.at;
    if (a === "see" || a === "quiz") { MODE = a; redraw(); } else if (a === "next") { ask(); redraw(); window.scrollTo(0, 0); }
    else if (a === "prev") step(-1); else if (a === "nextf") step(1); else if (a === "bare") { cur.bare = !cur.bare; H.$("#atl").classList.toggle("bare", cur.bare); t.setAttribute("aria-pressed", cur.bare); zoom(1); }
    else if (a === "again") { var im = t.closest("figure, .zf").querySelector("img"); t.closest(".imx").remove(); delete im.dataset.r; im.src = im.getAttribute("src").replace(/\?.*$/, "") + "?r=" + Date.now(); }
    else if (a === "close") H.$("#atl").close(); else if (a === "in") zoom(cur.z * 1.5); else if (a === "out") zoom(cur.z / 1.5); else if (a === "fit") zoom(1); else if (a === "cmp") compare(); else if (a === "save") save();
  });
  if (typeof document !== "undefined") document.addEventListener("input", function (e) { if (e.target.id === "atq") { Q = e.target.value; H.$("#atl-l").innerHTML = list(); lazy(); } });
  return { boot: function (h) { H = h; }, page: page, wire: function (m, id) { lazy(); if (id && fig(id)) open(id); }, watch: watch, open: open, kind: kind, catOf: catOf, CATS: CATS, QUIZ: QUIZ, NORMAL: NORMAL };
})();
