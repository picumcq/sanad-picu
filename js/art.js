"use strict";
/* Anatomical illustrations, drawn for this app. Schematic, not traced from any source. */
var ART = (function () {
  function el(d, a) { return '<path d="' + d + '" ' + a + "/>"; }
  function line(d, c, w, x) { return el(d, 'fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (x || "")); }
  function txt(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="' + (c || "ft") + '" text-anchor="' + (a || "middle") + '">' + s + "</text>"; }
  function wrap(h, label, body, defs) { return '<svg viewBox="0 0 360 ' + h + '" role="img" aria-label="' + label + '"><defs>' + (defs || "") + "</defs>" + body + "</svg>"; }
  function stops(a) { return a.map(function (s) { return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] != null ? ' stop-opacity="' + s[2] + '"' : "") + "/>"; }).join(""); }
  function lin(id, a, v) { return '<linearGradient id="' + id + '" ' + (v || 'x1="0" y1="0" x2="0" y2="1"') + ">" + stops(a) + "</linearGradient>"; }
  function rad(id, a, v) { return '<radialGradient id="' + id + '" ' + (v || "") + ">" + stops(a) + "</radialGradient>"; }
  function blur(id, s) { return '<filter id="' + id + '" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="' + s + '"/></filter>'; }
  function badge(x, y, n) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#b3261e" stroke="#fff" stroke-width="1.5"/><text x="' + x + '" y="' + (y + 4.5) + '" class="fwt" text-anchor="middle">' + n + "</text>"; }

  /* ---------- Facial palsy ---------- */
  var HEAD = "M0 -74C38 -74 56 -46 55 -8C54 24 40 50 18 65C8 71 -8 71 -18 65C-40 50 -54 24 -55 -8C-56 -46 -38 -74 0 -74Z";
  function eye(s, wide) {
    var x = 22 * s, up = wide ? -17 : -13, dn = wide ? 9 : 3, o = "";
    var sh = "M" + (x - 12) + " -3Q" + x + " " + up + " " + (x + 12) + " -3Q" + x + " " + dn + " " + (x - 12) + " -3Z";
    o += el(sh, 'fill="#fff"') + '<circle cx="' + x + '" cy="-4.500" r="5" fill="#5b3b27"/><circle cx="' + x + '" cy="-4.500" r="2.400" fill="#1a1210"/><circle cx="' + (x + 1.8) + '" cy="-6.300" r="1.200" fill="#fff"/>';
    o += line("M" + (x - 12.5) + " -2.500Q" + x + " " + up + " " + (x + 12.5) + " -2.500", "#4a2e22", 2.1) + line("M" + (x - 11) + " -2Q" + x + " " + dn + " " + (x + 11) + " -2", "#b07a5f", 1) + line("M" + (x - 10) + " " + (up + 2) + "Q" + x + " " + (up - 5) + " " + (x + 10) + " " + (up + 2), "#c08a6d", 1);
    return o;
  }
  function face(cx, bell) {
    var skin = "#edbd98", dk = "#b9805f", o = '<g transform="translate(' + cx + ' 104) scale(1.1)">';
    o += el("M-74 100C-70 82 -44 78 -23 72V48H23V72C44 78 70 82 74 100Z", 'fill="#dfa983"') + el("M-76 100C-72 84 -50 78 -31 74C-20 90 20 90 31 74C50 78 72 84 76 100Z", 'fill="#4f8f86"') + line("M-31 74C-20 90 20 90 31 74", "#3a7169", 2.5);
    o += el("M-23 56C-12 72 12 72 23 56V66C10 78 -10 78 -23 66Z", 'fill="#c48863" opacity=".6"');
    [-1, 1].forEach(function (s) { o += '<ellipse cx="' + 56 * s + '" cy="0" rx="8" ry="13" fill="#e4ae88"/>' + line("M" + 58 * s + " -7Q" + 53 * s + " 0 " + 58 * s + " 7", dk, 1.2); });
    o += el(HEAD, 'fill="url(#pf)"') + '<g clip-path="url(#pc)"><ellipse cx="-34" cy="22" rx="14" ry="10" fill="#e58f7c" opacity=".3"/><ellipse cx="34" cy="22" rx="14" ry="10" fill="#e58f7c" opacity=".3"/>';
    o += bell ? '<rect x="0" y="-80" width="60" height="160" fill="#c8322a" opacity=".2"/>' : '<rect x="0" y="10" width="60" height="70" fill="url(#po)"/>';
    o += "</g>";
    o += el("M-57 -6C-68 -62 -38 -92 2 -91C44 -90 66 -58 57 -6C54 -20 51 -32 45 -42C30 -56 18 -50 2 -57C-14 -50 -32 -56 -45 -42C-51 -32 -54 -20 -57 -6Z", 'fill="url(#ph)"') + line("M-40 -66C-26 -80 -8 -84 8 -83M-30 -58C-20 -68 -6 -73 6 -73M22 -80C36 -74 46 -62 50 -48", "#7a5138", 1.6, 'opacity=".7"');
    [-1, 1].forEach(function (s) { if (s > 0 && bell) return; [-42, -36, -30].forEach(function (y, i) { o += line("M" + (6 + i) * s + " " + (y + 1) + "Q" + 20 * s + " " + (y - 4) + " " + (36 - i * 2) * s + " " + (y + 2), "#a9704f", 1.5); }); });
    o += line("M-36 -17Q-25 -26 -11 -20", "#4d3122", 3.6) + line(bell ? "M11 -13Q24 -18 36 -11" : "M11 -20Q25 -26 36 -17", "#4d3122", 3.6);
    o += eye(-1) + eye(1, bell);
    o += line("M-4 4C-5 11 -10 15 -9 20Q-7 24 -3 23Q0 25 3 23Q7 24 9 20C10 15 5 11 4 4", dk, 1.4, 'opacity=".85"') + '<ellipse cx="-4" cy="21.500" rx="2" ry="1.200" fill="#8c5238"/><ellipse cx="4" cy="21.500" rx="2" ry="1.200" fill="#8c5238"/>';
    o += line("M-13 20Q-26 26 -27 40", "#b2755a", 1.6);
    o += el("M-22 34C-14 38 -7 38 -3 40Q0 41 3 41C9 43 15 48 20 55C12 51 5 49 0 47.500C-9 46 -16 41 -22 34Z", 'fill="#c4635a"') + el("M-22 34C-16 41 -9 46 0 47.500C5 49 12 51 20 55C13 60 3 59 -4 56C-13 52 -19 43 -22 34Z", 'fill="#d67c70"') + line("M-22 34C-16 41 -9 46 0 47.500C5 49 12 51 20 55", "#7d2f2b", 1.5) + line("M-25 32Q-23 32 -22 35M20 55Q22 57 22 60", "#a4634a", 1.4);
    o += line("M0 -86V72", "#8c1d17", 1, 'stroke-dasharray="3 4" opacity=".55"');
    return o + "</g>";
  }
  var palsy = wrap(298, "Two faces, each raising the eyebrows and smiling. In stroke only the lower half of one side is weak and the forehead still wrinkles. In Bell palsy the whole side is weak, the forehead is smooth and the eye opens too wide.",
    face(92, false) + face(268, true) + txt(92, 238, "Stroke (central)", "ftb") + txt(92, 256, "Forehead still wrinkles") + txt(92, 273, "Lower face droops") + txt(268, 238, "Bell palsy (peripheral)", "ftb") + txt(268, 256, "Forehead is smooth") + txt(268, 273, "Eye will not close fully") + '<rect x="103" y="283" width="12" height="10" rx="2" fill="#c8322a" opacity=".4"/>' + txt(121, 292, "Weak side of the face", "fts", "start"),
    lin("pf", [[0, "#f3cba9"], [0.7, "#edbd98"], [1, "#dda47d"]]) + lin("ph", [[0, "#5d3c2a"], [1, "#3e271b"]]) + lin("po", [[0, "#c8322a", 0], [0.2, "#c8322a", 0.24], [1, "#c8322a", 0.24]]) + '<clipPath id="pc"><path d="' + HEAD + '"/></clipPath>');

  /* ---------- Chest and needle sites ---------- */
  var needle = (function () {
    var W = [[40, 72], [63, 88], [78, 106], [87, 126], [92, 146], [94, 166], [94, 186], [91, 204], [85, 219], [77, 231]];      // rib at the side wall
    var J = [[24, 84], [36, 103], [44, 122], [49, 141], [54, 160], [60, 179], [66, 198], [69, 213], [68, 226], [64, 236]];      // bone meets cartilage
    var T = [[11, 82], [11, 95], [10, 111], [10, 126], [9, 139], [8, 149], [6, 156], [58, 200], [62, 214], [62, 226]];           // cartilage meets sternum, or the rib above
    function q(a, c, b, t) { return (1 - t) * (1 - t) * a + 2 * t * (1 - t) * c + t * t * b; }
    function ctl(i) { return [W[i][0] - 2, J[i][1] + 1]; }
    function yAt(i, off) { var c = ctl(i), t = 0; for (var k = 0; k <= 1; k += 0.004) if (q(W[i][0], c[0], J[i][0], k) >= off) t = k; return q(W[i][1], c[1], J[i][1], t); }
    function X(s, v) { return (150 + s * v).toFixed(1); }
    var body = "M126 20C127 36 124 44 108 50C84 58 58 58 46 78C38 92 34 122 30 150L50 156C53 140 56 128 60 116C62 150 58 178 60 204C61 226 60 240 57 262H243C240 240 239 226 240 204C242 178 238 150 240 116C244 128 247 140 250 156L270 150C266 122 262 92 254 78C242 58 216 58 192 50C176 44 173 36 174 20Z";
    var o = '<g transform="translate(0 10) scale(.93)">' + el(body, 'fill="url(#nk)" stroke="#c08a68" stroke-width="1.200"') + '<g clip-path="url(#nc)">';
    [-1, 1].forEach(function (s) { o += el("M" + X(s, 8) + " 78C" + X(s, 30) + " 56 " + X(s, 62) + " 78 " + X(s, 78) + " 118C" + X(s, 90) + " 150 " + X(s, 90) + " 178 " + X(s, 82) + " 194C" + X(s, 60) + " 180 " + X(s, 34) + " 176 " + X(s, 12) + " 182Z", 'fill="#d98c86" opacity=".42"'); });
    o += '<rect x="144" y="72" width="12" height="178" fill="#d8c4a2" opacity=".55"/>';
    for (var i = 0; i < 10; i++) [-1, 1].forEach(function (s) { var w = W[i]; o += line("M" + X(s, 6) + " " + (w[1] - 16 + i * 0.6) + "C" + X(s, w[0] * 0.5) + " " + (w[1] - 26) + " " + X(s, w[0] * 0.95) + " " + (w[1] - 16) + " " + X(s, w[0]) + " " + w[1], "#b59873", 5.5, 'opacity=".5"'); });
    o += "</g>";
    for (i = 9; i >= 0; i--) [-1, 1].forEach(function (s) {
      var c = ctl(i), t = T[i], j = J[i], car = "M" + X(s, j[0]) + " " + j[1] + (i < 7 ? "Q" + X(s, j[0] * 0.62) + " " + (j[1] + 3 - i) + " " + X(s, t[0]) + " " + t[1] : "Q" + X(s, j[0] - 9) + " " + (j[1] + 1) + " " + X(s, t[0] - 8) + " " + (t[1] - 3)), rib = "M" + X(s, W[i][0]) + " " + W[i][1] + "Q" + X(s, c[0]) + " " + c[1] + " " + X(s, j[0]) + " " + j[1];
      o += line(car, "#8fa3a8", 8) + line(car, "#d3e0e2", 6) + line(rib, "#a58560", 9) + line(rib, "#f3e6cb", 7) + line(rib, "#fffaf0", 2, 'opacity=".7" transform="translate(0 -1.300)"');
    });
    o += el("M138 74Q150 80 162 74L163 90Q160 95 158 97L159 146Q157 154 154 157L152 170H148L146 157Q143 154 141 146L142 97Q140 95 137 90Z", 'fill="#f3e6cb" stroke="#a58560" stroke-width="1.200"') + line("M140 95.500H160", "#a58560", 1.2);
    [-1, 1].forEach(function (s) { var d = "M" + X(s, 12) + " 74C" + X(s, 34) + " 62 " + X(s, 54) + " 76 " + X(s, 88) + " 62"; o += line(d, "#a58560", 9) + line(d, "#f3e6cb", 7) + line(d, "#fffaf0", 2, 'opacity=".7" transform="translate(0 -1.300)"'); });
    var a = [98, (yAt(1, 52) + yAt(2, 52)) / 2], b = [64, (yAt(3, 86) + yAt(4, 86)) / 2], c2 = [64, (yAt(4, 86) + yAt(5, 86)) / 2];
    o += line("M98 60V250", "#1f3a33", 1.1, 'stroke-dasharray="4 4"') + line("M64 112V250", "#1f3a33", 1.1, 'stroke-dasharray="4 4"');
    [a, b, c2].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.500" fill="#b3261e" stroke="#fff" stroke-width="1.500"/>'; });
    o += line("M98 " + (a[1] - 6) + "L98 34L60 34", "#b3261e", 1.4) + badge(56, 34, 1) + line("M58 " + b[1] + "L22 " + (b[1] + 8) + "M58 " + c2[1] + "L22 " + (b[1] + 12), "#b3261e", 1.4) + badge(17, b[1] + 10, 2);
    o += txt(98, 274, "MCL", "fts") + txt(64, 274, "AAL", "fts");
    for (i = 1; i < 6; i++) o += '<text x="' + (150 + (W[i][0] + J[i][0]) / 2) + '" y="' + (yAt(i, (W[i][0] + J[i][0]) / 2) + 3) + '" class="frn" text-anchor="middle">' + (i + 1) + "</text>";
    o += "</g>";
    // Inset: section through the chest wall, needle over the top of the lower rib
    var x = 276; o += '<rect x="274" y="74" width="82" height="150" rx="8" fill="#fbeee3" stroke="#c9b29c"/><g clip-path="url(#ni)"><rect x="274" y="74" width="12" height="150" fill="#edbd98"/><rect x="286" y="74" width="10" height="150" fill="#f3d98d"/><rect x="296" y="74" width="34" height="150" fill="#c9675d"/>';
    for (i = 0; i < 9; i++) o += line("M296 " + (80 + i * 18) + "L330 " + (92 + i * 18), "#a94c44", 1, 'opacity=".6"');
    o += '<rect x="330" y="74" width="3" height="150" fill="#f7f1ea"/><rect x="333" y="74" width="24" height="150" fill="#cfe3ea"/>';
    o += '<ellipse cx="313" cy="104" rx="10" ry="17" fill="#f3e6cb" stroke="#a58560" stroke-width="1.500"/><ellipse cx="313" cy="104" rx="5" ry="11" fill="#dcb48b"/><ellipse cx="313" cy="196" rx="10" ry="17" fill="#f3e6cb" stroke="#a58560" stroke-width="1.500"/><ellipse cx="313" cy="196" rx="5" ry="11" fill="#dcb48b"/>';
    o += '<circle cx="318" cy="127" r="3.600" fill="#3f66b5"/><circle cx="318" cy="135" r="3.600" fill="#c02a23"/><circle cx="318" cy="142.500" r="3" fill="#e9c93b"/></g>';
    o += line("M262 169H345", "#5c6a70", 4.5) + line("M262 169H345", "#dfe7ea", 2.4) + el("M343 166.700L352 169L343 171.300Z", 'fill="#8b989d"') + '<rect x="250" y="162" width="14" height="14" rx="2" fill="#e08a2c"/>';
    o += txt(312, 66, "Side cut", "ftb") + txt(312, 242, "Vessels lie") + txt(312, 258, "under each rib") ;
    return wrap(338, "Front of the chest with the ribs shown. Site 1 is the second intercostal space in the mid-clavicular line. Site 2 is the fourth or fifth space in the anterior axillary line. An inset shows the needle passing over the top of the lower rib, away from the vessels under the rib above.",
      o + txt(10, 300, "1", "ftb", "start") + txt(26, 300, "2nd space, mid-clavicular line (MCL)", "ft", "start") + txt(10, 320, "2", "ftb", "start") + txt(26, 320, "4th or 5th space, anterior axillary line (AAL)", "ft", "start"),
      lin("nk", [[0, "#f3cba9"], [1, "#e6b48d"]]) + '<clipPath id="nc"><path d="' + body + '"/></clipPath><clipPath id="ni"><rect x="275" y="75" width="80" height="148" rx="7"/></clipPath>');
  })();

  /* ---------- Neck films ---------- */
  var airway = (function () {
    var f = function (id, s) { return blur(id, s); };
    // Frontal view: the air column tapers UP to a point at the cords.
    var o = '<rect x="4" y="4" width="172" height="222" rx="10" fill="#0a0d0f"/><g clip-path="url(#xa)">';
    o += '<g filter="url(#x6)"><path d="M46 4C44 50 46 96 40 126C30 146 6 150 -6 156V240H186V156C174 150 150 146 140 126C134 96 136 50 134 4Z" fill="#6d777c"/><path d="M34 -10C36 26 60 44 90 44C120 44 144 26 146 -10Z" fill="#c3cbce"/><path d="M4 186C30 160 62 176 66 240H-6ZM176 186C150 160 118 176 114 240H186Z" fill="#15191c"/></g>';
    o += '<g filter="url(#x2)">';
    for (var i = 0; i < 9; i++) o += '<rect x="70" y="' + (46 + i * 20) + '" width="40" height="15" rx="4" fill="#aab4b8" opacity=".5"/><circle cx="90" cy="' + (55 + i * 20) + '" r="3.500" fill="#dfe5e7" opacity=".45"/>';
    o += line("M-4 172C24 156 50 170 78 168M184 172C156 156 130 170 102 168", "#cfd6d8", 8, 'opacity=".75"') + line("M2 200C30 178 52 184 66 192M178 200C150 178 128 184 114 192", "#aab3b6", 6, 'opacity=".5"') + "</g>";
    o += '<g filter="url(#x1)"><path d="M66 40C64 56 72 66 74 74C78 82 88 84 89 92L91 92C92 84 102 82 106 74C108 66 116 56 114 40C104 46 76 46 66 40Z" fill="#101417" opacity=".9"/><path d="M89.300 93C88 112 81 128 78 146L77 240H103L102 146C99 128 92 112 90.700 93Z" fill="#050708"/></g></g>';
    o += line("M52 112L76 118M128 112L104 118", "#ffcf5c", 2) + el("M80 119L73 114L72 121Z", 'fill="#ffcf5c"') + el("M100 119L107 114L108 121Z", 'fill="#ffcf5c"');
    // Lateral view, child facing left
    o += '<rect x="184" y="4" width="172" height="222" rx="10" fill="#0a0d0f"/><g clip-path="url(#xb)"><g filter="url(#x6)"><path d="M224 60C222 90 236 110 240 136C242 170 238 200 236 240H352C350 180 356 120 350 -10H190C190 30 196 56 224 60Z" fill="#697378"/><path d="M180 26C204 52 244 50 262 22L270 -10H180Z" fill="#c5cdd0"/></g>';
    o += '<g filter="url(#x2)">';
    for (i = 0; i < 9; i++) { var vx = 306 - 5 * Math.sin(i / 8 * Math.PI) + i * 0.6, vy = 26 + i * 23; o += '<rect x="' + vx + '" y="' + vy + '" width="25" height="17" rx="4" fill="#d3dadc" opacity=".82"/>' + line("M" + (vx + 27) + " " + (vy + 8) + "L" + (vx + 45) + " " + (vy + 16), "#c2cacd", 6, 'opacity=".55"'); }
    o += line("M238 88L252 82", "#d9dfe1", 5) + "</g>";
    o += '<g filter="url(#x1)"><path d="M272 6C284 30 296 60 295 92C294 116 288 128 284 142C282 172 284 204 284 240H262C262 204 262 172 262 146C258 134 254 126 256 114C258 104 252 96 254 84C262 60 262 30 260 6Z" fill="#07090a"/>';
    o += '<path d="M255 118C254 104 256 88 264 78C272 69 286 72 288 84C290 98 280 114 266 124C260 127 256 125 255 118Z" fill="#a9b3b7"/><path d="M262 128C272 122 282 126 288 134L284 142C276 138 268 138 262 142Z" fill="#8b969a"/></g></g>';
    o += line("M226 104L250 99", "#ffcf5c", 2) + el("M256 98L248 95L249 103Z", 'fill="#ffcf5c"');
    o += '<text x="14" y="216" class="fxr">Frontal</text><text x="194" y="216" class="fxr">Lateral</text>';
    return wrap(292, "Drawn neck films. Croup on the frontal view: the tracheal air column tapers upward to a point below the cords, the steeple sign. Epiglottitis on the lateral view: a swollen, thumb-shaped epiglottis projects into the airway.",
      o + txt(90, 248, "Croup: steeple sign", "ftb") + txt(90, 266, "Airway narrows to a point") + txt(90, 283, "just below the cords") + txt(270, 248, "Epiglottitis: thumb sign", "ftb") + txt(270, 266, "Swollen, rounded epiglottis") + txt(270, 283, "fills the airway"),
      f("x6", 6) + f("x2", 1.7) + f("x1", 0.9) + '<clipPath id="xa"><rect x="4" y="4" width="172" height="222" rx="10"/></clipPath><clipPath id="xb"><rect x="184" y="4" width="172" height="222" rx="10"/></clipPath>');
  })();

  /* ---------- Burns ---------- */
  var burns = (function () {
    var sk = 'fill="url(#bk)" stroke="#a9765a" stroke-width="1.200" stroke-linejoin="round"', hot = 'fill="url(#bh)" stroke="#a9765a" stroke-width="1.200" stroke-linejoin="round"';
    function m(s) { return s + '<g transform="scale(-1 1)">' + s + "</g>"; }
    function head(r, k) { return '<ellipse cx="' + -r + '" cy="2" rx="' + r * 0.17 + '" ry="' + r * 0.26 + '" ' + hot + '/><ellipse cx="' + r + '" cy="2" rx="' + r * 0.17 + '" ry="' + r * 0.26 + '" ' + hot + '/><path d="M0 ' + -r * 1.1 + "C" + r * 0.8 + " " + -r * 1.1 + " " + r * 1.05 + " " + -r * 0.5 + " " + r + " 0C" + r * 0.95 + " " + r * 0.65 + " " + r * 0.5 + " " + r * 1.08 + " 0 " + r * 1.08 + "C" + -r * 0.5 + " " + r * 1.08 + " " + -r * 0.95 + " " + r * 0.65 + " " + -r + " 0C" + -r * 1.05 + " " + -r * 0.5 + " " + -r * 0.8 + " " + -r * 1.1 + " 0 " + -r * 1.1 + 'Z" ' + hot + "/>" + (k ? el("M" + -r + " -2C" + -r * 1.2 + " " + -r * 0.9 + " " + -r * 0.6 + " " + -r * 1.35 + " 0 " + -r * 1.3 + "C" + r * 0.6 + " " + -r * 1.35 + " " + r * 1.2 + " " + -r * 0.9 + " " + r + " -2C" + r * 0.85 + " " + -r * 0.5 + " " + r * 0.5 + " " + -r * 0.65 + " 0 " + -r * 0.66 + "C" + -r * 0.5 + " " + -r * 0.65 + " " + -r * 0.85 + " " + -r * 0.5 + " " + -r + " -2Z", 'fill="#5d3c2a"') : line("M-3 " + -r * 1.08 + "q3 -6 7 -2q-1 4 -4 3", "#5d3c2a", 1.6)); }
    // Infant: big head, short legs
    var baby = '<g transform="translate(94 48)">' + m(el("M-26 42C-40 46 -50 62 -57 82C-60 92 -58 99 -52 100C-46 101 -43 95 -41 88C-37 76 -32 68 -25 64Z", sk) + el("M-57 88C-64 92 -66 100 -61 104C-55 108 -48 104 -46 98", sk)) +
      m(el("M-25 100C-34 114 -38 134 -32 148C-31 154 -34 158 -40 161C-44 165 -40 169 -33 168C-24 168 -19 164 -18 156C-16 140 -10 126 0 116V98Z", hot)) + el("M-11 28C-12 36 -18 38 -27 41C-32 56 -28 74 -28 88C-28 100 -24 108 0 118C24 108 28 100 28 88C28 74 32 56 27 41C18 38 12 36 11 28Z", sk) + line("M-28 90C-18 104 18 104 28 90", "#a9765a", 1) + '<circle cx="0" cy="84" r="1.500" fill="#a9765a"/>' + head(33, 0) + "</g>";
    var kid = '<g transform="translate(262 34)">' + m(el("M-25 32C-34 36 -38 52 -42 70C-46 84 -50 96 -52 106L-43 109C-37 97 -32 86 -29 74C-27 66 -26 58 -25 52Z", sk) + el("M-52 105C-57 112 -58 122 -53 125C-47 127 -43 118 -43 108Z", sk)) +
      m(el("M-23 98C-28 118 -26 134 -23 150C-24 168 -21 182 -19 194C-20 199 -27 201 -29 204C-29 208 -22 209 -13 208C-9 207 -9 202 -9 196C-8 180 -6 166 -7 150C-5 134 -2 122 0 112V96Z", hot)) + el("M-8 18C-8 26 -12 28 -25 31C-28 46 -23 62 -22 74C-22 84 -25 92 -24 100C-16 108 -6 110 0 114C6 110 16 108 24 100C25 92 22 84 22 74C23 62 28 46 25 31C12 28 8 26 8 18Z", sk) + line("M-24 96C-14 104 14 104 24 96", "#a9765a", 1) + '<circle cx="0" cy="80" r="1.300" fill="#a9765a"/>' + head(19, 1) + "</g>";
    function n(x, y, s) { return '<text x="' + x + '" y="' + y + '" class="fbn" text-anchor="middle">' + s + "</text>"; }
    var o = baby + kid + n(94, 54, "18%") + n(94, 118, "36%") + n(73, 178, "14") + n(116, 178, "14") + txt(22, 122, "9%", "ftb") + txt(166, 122, "9%", "ftb") + n(262, 41, "10%") + n(262, 98, "36%") + n(247, 162, "18") + n(278, 162, "18") + txt(202, 108, "9%", "ftb") + txt(322, 108, "9%", "ftb");
    o += txt(94, 268, "Infant", "ftb") + txt(262, 268, "About 10 years", "ftb") + '<rect x="34" y="280" width="12" height="10" rx="2" fill="#e2917b"/>' + txt(52, 289, "Changes with age: the head shrinks, the legs grow", "fts", "start");
    return wrap(296, "Body surface area by region, front and back combined. Infant: head 18 percent, trunk 36, each arm 9, each leg 14. About ten years: head 10, trunk 36, each arm 9, each leg 18.", o, lin("bk", [[0, "#f5d0b1"], [1, "#e9b894"]]) + lin("bh", [[0, "#efa893"], [1, "#df8a74"]]));
  })();

  /* ---------- ECMO ---------- */
  var ecmo = (function () {
    var B = "#3f66b5", BD = "#2b4a8a", R = "#c8322a", RD = "#8e1f19";
    function tube(d, c, dk, w) { return line(d, dk, w + 2) + line(d, c, w) + line(d, "#fff", w * 0.22, 'opacity=".35"'); }
    function panel(x, va) {
      var o = '<g transform="translate(' + x + ' 0)">';
      o += el("M44 58C40 78 38 104 40 122C54 134 70 130 72 112C76 96 74 72 70 56Z M100 58C116 62 134 84 136 118C122 130 104 126 98 112Z", 'fill="#e9a9a2" opacity=".35"');
      o += tube("M88 92C84 56 92 42 104 42C118 42 122 54 121 72L120 126", R, RD, 13) + tube("M98 36V24M108 36V26", R, RD, 5) + tube("M70 26V80", B, BD, 12) + tube("M70 100V142", B, BD, 12);
      o += el("M68 76C76 66 100 64 112 76C126 90 130 116 118 130C106 140 84 128 72 116C62 104 60 88 68 76Z", 'fill="url(#eh)" stroke="#7d2420" stroke-width="1.200"');
      o += tube("M88 104C90 84 96 74 108 68", B, BD, 10) + el("M66 70C56 76 54 96 62 108C70 114 80 108 80 92C80 78 74 68 66 70Z", 'fill="#7a5f9d" stroke="#4c3a6b" stroke-width="1.200"') + line("M98 92C104 104 110 114 114 128M104 104C100 110 98 116 98 122", "#f0b8a8", 1.5, 'opacity=".8"');
      // drainage: right atrium -> pump, always the same
      o += tube("M70 104V150H22V196H34", B, BD, 6);
      o += '<circle cx="50" cy="196" r="18" fill="#eef3f4" stroke="#71828a" stroke-width="1.500"/><circle cx="50" cy="196" r="12" fill="' + B + '" stroke="' + BD + '"/>'; for (var a = 0; a < 5; a++) o += '<path d="M50 196q6 -3 5 -10" fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" transform="rotate(' + a * 72 + ' 50 196)"/>';
      o += tube("M68 196H92", B, BD, 6) + '<rect x="90" y="176" width="42" height="40" rx="6" fill="url(#eo)" stroke="#71828a" stroke-width="1.500"/>'; for (a = 0; a < 6; a++) o += line("M" + (98 + a * 5.2) + " 183V209", "#fff", 1.2, 'opacity=".75"');
      o += va ? tube("M132 196H156V16H104V28", R, RD, 6) : tube("M132 196H156V12H70V86", R, RD, 6);
      o += el(va ? "M100.500 36L104 44L107.500 36Z" : "M66.500 88L70 96L73.500 88Z", 'fill="#fff" stroke="' + RD + '"');
      return o + "</g>";
    }
    return wrap(294, "ECMO circuits. In both, blood drains from the right atrium to a pump and an oxygenator. In VV it returns to the right atrium and supports the lungs only. In VA it returns to the aorta and supports the heart and lungs.",
      panel(2, false) + panel(182, true) + txt(52, 230, "Pump", "fts") + txt(113, 230, "Oxygenator", "fts") + txt(232, 230, "Pump", "fts") + txt(293, 230, "Oxygenator", "fts") + txt(88, 254, "Veno-venous (VV)", "ftb") + txt(88, 271, "Back to the right atrium") + txt(88, 288, "Supports the lungs only") + txt(270, 254, "Veno-arterial (VA)", "ftb") + txt(270, 271, "Back to the aorta") + txt(270, 288, "Supports heart and lungs"),
      lin("eh", [[0, "#d8685d"], [1, "#a8362f"]], 'x1="0" y1="0" x2="1" y2="1"') + lin("eo", [[0, B], [1, R]], 'x1="0" y1="0" x2="1" y2="0"'));
  })();

  return { palsy: palsy, needle: needle, airway: airway, burns: burns, ecmo: ecmo };
})();
if (typeof window !== "undefined") window.ART = ART;
