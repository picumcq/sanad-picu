"use strict";
/* Anatomical illustrations, drawn for this app. Schematic, not traced from any source.
   Colors are tokens (@k ink, @m mute, @l line, @b paper, @s tissue, @v vein, @a artery, @p mixed, @h what matters, @g gas, @o opening, @r hair) that pal() turns into the shared card colors. */
var ART = (function () {
  function el(d, a) { return '<path d="' + d + '" ' + a + "/>"; }
  function line(d, c, w, x) { return el(d, 'fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" ' + (x || "")); }
  function txt(x, y, s, c, a) { return '<text x="' + x + '" y="' + y + '" class="' + (c || "ft") + '" text-anchor="' + (a || "middle") + '">' + s + "</text>"; }
  function pal(o) { return o.replace(/<([a-z]+)([^>]*?)(\/?)>/gi, function (_, n, at, z) { var st = ""; at = at.replace(/ (fill|stroke)="@(\w+)"/g, function (m, k, t) { st += k + ":" + { k: "var(--cw-ink)", m: "var(--cw-mute)", l: "var(--cw-line)", b: "var(--cw-bg)", s: "var(--cw-sunk)", v: "var(--cw-vein)", a: "var(--cw-art)", p: "var(--cw-mid)", h: "var(--cw-hot)", hx: "var(--cw-hots)", g: "var(--cw-ok)", o: "#0c1626", r: "#52657c" }[t] + ";"; return ""; }); return "<" + n + at + (st ? ' style="' + st + '"' : "") + z + ">"; }); }
  function wrap(h, label, body, defs) { return '<div class="cwa">' + pal('<svg viewBox="0 0 360 ' + h + '" role="img" aria-label="' + label + '"><defs>' + (defs || "") + "</defs>" + body + "</svg>") + "</div>"; }
  function badge(x, y, n) { return '<circle cx="' + x + '" cy="' + y + '" r="10" fill="@k" stroke="@b" stroke-width="1.5"/><text x="' + x + '" y="' + (y + 4.5) + '" fill="@b" font-size="12.500" font-weight="700" text-anchor="middle">' + n + "</text>"; }

  /* ---------- Facial palsy ---------- */
  var HEAD = "M0 -74C38 -74 56 -46 55 -8C54 24 40 50 18 65C8 71 -8 71 -18 65C-40 50 -54 24 -55 -8C-56 -46 -38 -74 0 -74Z";
  function eye(s, wide) {
    var x = 22 * s, up = wide ? -17 : -13, dn = wide ? 9 : 3, o = "";
    var sh = "M" + (x - 12) + " -3Q" + x + " " + up + " " + (x + 12) + " -3Q" + x + " " + dn + " " + (x - 12) + " -3Z";
    o += el(sh, 'fill="@b"') + '<circle cx="' + x + '" cy="-4.500" r="5" fill="@m"/><circle cx="' + x + '" cy="-4.500" r="2.400" fill="@k"/><circle cx="' + (x + 1.8) + '" cy="-6.300" r="1.200" fill="@b"/>';
    o += line("M" + (x - 12.5) + " -2.500Q" + x + " " + up + " " + (x + 12.5) + " -2.500", "@k", 1.8) + line("M" + (x - 11) + " -2Q" + x + " " + dn + " " + (x + 11) + " -2", "@m", 1) + line("M" + (x - 10) + " " + (up + 2) + "Q" + x + " " + (up - 5) + " " + (x + 10) + " " + (up + 2), "@m", 1);
    return o;
  }
  function face(cx, bell) {
    var dk = "@m", o = '<g transform="translate(' + cx + ' 104) scale(1.1)">';
    o += el("M-74 100C-70 82 -44 78 -23 72V48H23V72C44 78 70 82 74 100Z", 'fill="@s" stroke="@k" stroke-width="1.3"') + el("M-76 100C-72 84 -50 78 -31 74C-20 90 20 90 31 74C50 78 72 84 76 100Z", 'fill="@b" stroke="@k" stroke-width="1.3"') + line("M-31 74C-20 90 20 90 31 74", "@k", 1.3);
    o += el("M-23 56C-12 72 12 72 23 56V66C10 78 -10 78 -23 66Z", 'fill="@m" opacity=".22"');
    [-1, 1].forEach(function (s) { o += '<ellipse cx="' + 56 * s + '" cy="0" rx="8" ry="13" fill="@s" stroke="@k" stroke-width="1.3"/>' + line("M" + 58 * s + " -7Q" + 53 * s + " 0 " + 58 * s + " 7", dk, 1.2); });
    o += el(HEAD, 'fill="@s" stroke="@k" stroke-width="1.5"') + '<g clip-path="url(#pc)">';
    o += bell ? '<rect x="0" y="-80" width="60" height="160" fill="@hx"/>' : '<rect x="0" y="10" width="60" height="70" fill="@hx"/>';
    o += "</g>";
    o += el("M-57 -6C-68 -62 -38 -92 2 -91C44 -90 66 -58 57 -6C54 -20 51 -32 45 -42C30 -56 18 -50 2 -57C-14 -50 -32 -56 -45 -42C-51 -32 -54 -20 -57 -6Z", 'fill="@r" stroke="@k" stroke-width="1.3"') + line("M-40 -66C-26 -80 -8 -84 8 -83M-30 -58C-20 -68 -6 -73 6 -73M22 -80C36 -74 46 -62 50 -48", "@s", 1.2, 'opacity=".6"');
    [-1, 1].forEach(function (s) { if (s > 0 && bell) return; [-42, -36, -30].forEach(function (y, i) { o += line("M" + (6 + i) * s + " " + (y + 1) + "Q" + 20 * s + " " + (y - 4) + " " + (36 - i * 2) * s + " " + (y + 2), "@k", 1.4); }); });
    o += line("M-36 -17Q-25 -26 -11 -20", "@k", 3) + line(bell ? "M11 -13Q24 -18 36 -11" : "M11 -20Q25 -26 36 -17", "@k", 3);
    o += eye(-1) + eye(1, bell);
    o += line("M-4 4C-5 11 -10 15 -9 20Q-7 24 -3 23Q0 25 3 23Q7 24 9 20C10 15 5 11 4 4", dk, 1.4, 'opacity=".85"') + '<ellipse cx="-4" cy="21.500" rx="2" ry="1.200" fill="@m"/><ellipse cx="4" cy="21.500" rx="2" ry="1.200" fill="@m"/>';
    o += line("M-13 20Q-26 26 -27 40", "@k", 1.4);
    o += el("M-22 34C-14 38 -7 38 -3 40Q0 41 3 41C9 43 15 48 20 55C12 51 5 49 0 47.500C-9 46 -16 41 -22 34Z", 'fill="@a" opacity=".5"') + el("M-22 34C-16 41 -9 46 0 47.500C5 49 12 51 20 55C13 60 3 59 -4 56C-13 52 -19 43 -22 34Z", 'fill="@a" opacity=".34"') + line("M-22 34C-16 41 -9 46 0 47.500C5 49 12 51 20 55", "@k", 1.5) + line("M-25 32Q-23 32 -22 35M20 55Q22 57 22 60", "@k", 1.4);
    o += line("M0 -86V72", "@k", 1, 'stroke-dasharray="3 4" opacity=".55"');
    return o + "</g>";
  }
  var palsy = wrap(298, "Two faces, each raising the eyebrows and smiling. In stroke only the lower half of one side is weak and the forehead still wrinkles. In Bell palsy the whole side is weak, the forehead is smooth and the eye opens too wide.",
    face(92, false) + face(268, true) + txt(92, 238, "Stroke (central)", "ftb") + txt(92, 256, "Forehead still wrinkles") + txt(92, 273, "Lower face droops") + txt(268, 238, "Bell palsy (peripheral)", "ftb") + txt(268, 256, "Forehead is smooth") + txt(268, 273, "Eye will not close fully") + '<rect x="103" y="283" width="12" height="10" rx="2" fill="@hx" stroke="@k"/>' + txt(121, 292, "Weak side of the face", "fts", "start"),
    '<clipPath id="pc"><path d="' + HEAD + '"/></clipPath>');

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
    var o = '<g transform="translate(0 10) scale(.93)">' + el(body, 'fill="@s" stroke="@k" stroke-width="1.200"') + '<g clip-path="url(#nc)">';
    [-1, 1].forEach(function (s) { o += el("M" + X(s, 8) + " 78C" + X(s, 30) + " 56 " + X(s, 62) + " 78 " + X(s, 78) + " 118C" + X(s, 90) + " 150 " + X(s, 90) + " 178 " + X(s, 82) + " 194C" + X(s, 60) + " 180 " + X(s, 34) + " 176 " + X(s, 12) + " 182Z", 'fill="@v" opacity=".14"'); });
    o += '<rect x="144" y="72" width="12" height="178" fill="@l"/>';
    for (var i = 0; i < 10; i++) [-1, 1].forEach(function (s) { var w = W[i]; o += line("M" + X(s, 6) + " " + (w[1] - 16 + i * 0.6) + "C" + X(s, w[0] * 0.5) + " " + (w[1] - 26) + " " + X(s, w[0] * 0.95) + " " + (w[1] - 16) + " " + X(s, w[0]) + " " + w[1], "@l", 5.5); });
    o += "</g>";
    for (i = 9; i >= 0; i--) [-1, 1].forEach(function (s) {
      var c = ctl(i), t = T[i], j = J[i], car = "M" + X(s, j[0]) + " " + j[1] + (i < 7 ? "Q" + X(s, j[0] * 0.62) + " " + (j[1] + 3 - i) + " " + X(s, t[0]) + " " + t[1] : "Q" + X(s, j[0] - 9) + " " + (j[1] + 1) + " " + X(s, t[0] - 8) + " " + (t[1] - 3)), rib = "M" + X(s, W[i][0]) + " " + W[i][1] + "Q" + X(s, c[0]) + " " + c[1] + " " + X(s, j[0]) + " " + j[1];
      o += line(car, "@m", 7.6) + line(car, "@l", 6) + line(rib, "@k", 8.4) + line(rib, "@b", 6.4);
    });
    o += el("M138 74Q150 80 162 74L163 90Q160 95 158 97L159 146Q157 154 154 157L152 170H148L146 157Q143 154 141 146L142 97Q140 95 137 90Z", 'fill="@b" stroke="@k" stroke-width="1.200"') + line("M140 95.500H160", "@k", 1.2);
    [-1, 1].forEach(function (s) { var d = "M" + X(s, 12) + " 74C" + X(s, 34) + " 62 " + X(s, 54) + " 76 " + X(s, 88) + " 62"; o += line(d, "@k", 8.4) + line(d, "@b", 6.4); });
    var a = [98, (yAt(1, 52) + yAt(2, 52)) / 2], b = [64, (yAt(3, 86) + yAt(4, 86)) / 2], c2 = [64, (yAt(4, 86) + yAt(5, 86)) / 2];
    o += line("M98 60V250", "@v", 1.1, 'stroke-dasharray="4 4"') + line("M64 112V250", "@v", 1.1, 'stroke-dasharray="4 4"');
    [a, b, c2].forEach(function (p) { o += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.500" fill="@h" stroke="@b" stroke-width="1.500"/>'; });
    o += line("M98 " + (a[1] - 6) + "L98 34L60 34", "@h", 1.6) + badge(56, 34, 1) + line("M58 " + b[1] + "L22 " + (b[1] + 8) + "M58 " + c2[1] + "L22 " + (b[1] + 12), "@h", 1.6) + badge(17, b[1] + 10, 2);
    o += txt(98, 274, "MCL", "fts") + txt(64, 274, "AAL", "fts");
    for (i = 1; i < 6; i++) o += '<text x="' + (150 + (W[i][0] + J[i][0]) / 2) + '" y="' + (yAt(i, (W[i][0] + J[i][0]) / 2) + 3) + '" class="frn" text-anchor="middle">' + (i + 1) + "</text>";
    o += "</g>";
    // Inset: section through the chest wall, needle over the top of the lower rib
    var x = 276; o += '<rect x="274" y="74" width="82" height="150" rx="8" fill="@b" stroke="@k"/><g clip-path="url(#ni)"><rect x="274" y="74" width="12" height="150" fill="@m" opacity=".45"/><rect x="286" y="74" width="10" height="150" fill="@l"/><rect x="296" y="74" width="34" height="150" fill="@a" opacity=".22"/>';
    for (i = 0; i < 9; i++) o += line("M296 " + (80 + i * 18) + "L330 " + (92 + i * 18), "@a", 1, 'opacity=".45"');
    o += '<rect x="330" y="74" width="3" height="150" fill="@k"/><rect x="333" y="74" width="24" height="150" fill="@v" opacity=".14"/>';
    o += '<ellipse cx="313" cy="104" rx="10" ry="17" fill="@b" stroke="@k" stroke-width="1.500"/><ellipse cx="313" cy="104" rx="5" ry="11" fill="@l"/><ellipse cx="313" cy="196" rx="10" ry="17" fill="@b" stroke="@k" stroke-width="1.500"/><ellipse cx="313" cy="196" rx="5" ry="11" fill="@l"/>';
    o += '<circle cx="318" cy="127" r="3.600" fill="@v"/><circle cx="318" cy="135" r="3.600" fill="@a"/><circle cx="318" cy="142.500" r="3" fill="@h"/></g>';
    o += line("M262 169H345", "@k", 4.6) + line("M262 169H345", "@b", 2.2) + el("M343 166.700L352 169L343 171.300Z", 'fill="@k"') + '<rect x="250" y="162" width="14" height="14" rx="2" fill="@k"/>';
    o += txt(312, 66, "Side cut", "ftb") + txt(312, 242, "Vessels lie") + txt(312, 258, "under each rib") ;
    return wrap(338, "Front of the chest with the ribs shown. Site 1 is the second intercostal space in the mid-clavicular line. Site 2 is the fourth or fifth space in the anterior axillary line. An inset shows the needle passing over the top of the lower rib, away from the vessels under the rib above.",
      o + txt(10, 300, "1", "ftb", "start") + txt(26, 300, "2nd space, mid-clavicular line (MCL)", "ft", "start") + txt(10, 320, "2", "ftb", "start") + txt(26, 320, "4th or 5th space, anterior axillary line (AAL)", "ft", "start"),
      '<clipPath id="nc"><path d="' + body + '"/></clipPath><clipPath id="ni"><rect x="275" y="75" width="80" height="148" rx="7"/></clipPath>');
  })();

  /* ---------- Neck films ---------- */

  /* ---------- Burns ---------- */
  var burns = (function () {
    var sk = 'fill="@s" stroke="@k" stroke-width="1.200" stroke-linejoin="round"', hot = 'fill="@hx" stroke="@k" stroke-width="1.200" stroke-linejoin="round"';
    function m(s) { return s + '<g transform="scale(-1 1)">' + s + "</g>"; }
    function head(r, k) { return '<ellipse cx="' + -r + '" cy="2" rx="' + r * 0.17 + '" ry="' + r * 0.26 + '" ' + hot + '/><ellipse cx="' + r + '" cy="2" rx="' + r * 0.17 + '" ry="' + r * 0.26 + '" ' + hot + '/><path d="M0 ' + -r * 1.1 + "C" + r * 0.8 + " " + -r * 1.1 + " " + r * 1.05 + " " + -r * 0.5 + " " + r + " 0C" + r * 0.95 + " " + r * 0.65 + " " + r * 0.5 + " " + r * 1.08 + " 0 " + r * 1.08 + "C" + -r * 0.5 + " " + r * 1.08 + " " + -r * 0.95 + " " + r * 0.65 + " " + -r + " 0C" + -r * 1.05 + " " + -r * 0.5 + " " + -r * 0.8 + " " + -r * 1.1 + " 0 " + -r * 1.1 + 'Z" ' + hot + "/>" + (k ? el("M" + -r + " -2C" + -r * 1.2 + " " + -r * 0.9 + " " + -r * 0.6 + " " + -r * 1.35 + " 0 " + -r * 1.3 + "C" + r * 0.6 + " " + -r * 1.35 + " " + r * 1.2 + " " + -r * 0.9 + " " + r + " -2C" + r * 0.85 + " " + -r * 0.5 + " " + r * 0.5 + " " + -r * 0.65 + " 0 " + -r * 0.66 + "C" + -r * 0.5 + " " + -r * 0.65 + " " + -r * 0.85 + " " + -r * 0.5 + " " + -r + " -2Z", 'fill="@r" stroke="@k" stroke-width="1.2"') : line("M-3 " + -r * 1.08 + "q3 -6 7 -2q-1 4 -4 3", "@k", 1.6)); }
    // Infant: big head, short legs
    var baby = '<g transform="translate(94 48)">' + m(el("M-26 42C-40 46 -50 62 -57 82C-60 92 -58 99 -52 100C-46 101 -43 95 -41 88C-37 76 -32 68 -25 64Z", sk) + el("M-57 88C-64 92 -66 100 -61 104C-55 108 -48 104 -46 98", sk)) +
      m(el("M-25 100C-34 114 -38 134 -32 148C-31 154 -34 158 -40 161C-44 165 -40 169 -33 168C-24 168 -19 164 -18 156C-16 140 -10 126 0 116V98Z", hot)) + el("M-11 28C-12 36 -18 38 -27 41C-32 56 -28 74 -28 88C-28 100 -24 108 0 118C24 108 28 100 28 88C28 74 32 56 27 41C18 38 12 36 11 28Z", sk) + line("M-28 90C-18 104 18 104 28 90", "@k", 1) + '<circle cx="0" cy="84" r="1.500" fill="@k"/>' + head(33, 0) + "</g>";
    var kid = '<g transform="translate(262 34)">' + m(el("M-25 32C-34 36 -38 52 -42 70C-46 84 -50 96 -52 106L-43 109C-37 97 -32 86 -29 74C-27 66 -26 58 -25 52Z", sk) + el("M-52 105C-57 112 -58 122 -53 125C-47 127 -43 118 -43 108Z", sk)) +
      m(el("M-23 98C-28 118 -26 134 -23 150C-24 168 -21 182 -19 194C-20 199 -27 201 -29 204C-29 208 -22 209 -13 208C-9 207 -9 202 -9 196C-8 180 -6 166 -7 150C-5 134 -2 122 0 112V96Z", hot)) + el("M-8 18C-8 26 -12 28 -25 31C-28 46 -23 62 -22 74C-22 84 -25 92 -24 100C-16 108 -6 110 0 114C6 110 16 108 24 100C25 92 22 84 22 74C23 62 28 46 25 31C12 28 8 26 8 18Z", sk) + line("M-24 96C-14 104 14 104 24 96", "@k", 1) + '<circle cx="0" cy="80" r="1.300" fill="@k"/>' + head(19, 1) + "</g>";
    function n(x, y, s) { return '<text x="' + x + '" y="' + y + '" class="ftb" text-anchor="middle">' + s + "</text>"; }
    var o = baby + kid + n(94, 54, "18%") + n(94, 118, "36%") + n(73, 178, "14") + n(116, 178, "14") + txt(22, 122, "9%", "ftb") + txt(166, 122, "9%", "ftb") + n(262, 41, "10%") + n(262, 98, "36%") + n(247, 162, "18") + n(278, 162, "18") + txt(202, 108, "9%", "ftb") + txt(322, 108, "9%", "ftb");
    o += txt(94, 268, "Infant", "ftb") + txt(262, 268, "About 10 years", "ftb") + '<rect x="34" y="280" width="12" height="10" rx="2" fill="@hx" stroke="@k"/>' + txt(52, 289, "Changes with age: the head shrinks, the legs grow", "fts", "start");
    return wrap(296, "Body surface area by region, front and back combined. Infant: head 18 percent, trunk 36, each arm 9, each leg 14. About ten years: head 10, trunk 36, each arm 9, each leg 18.", o);
  })();

  /* ---------- Raised pressure: coronal section. 0 normal, 1 bleed with shift, 2 herniating ---------- */
  function brain(n) {
    var sh = n ? 5 : 0, o = '<g transform="translate(58 54)">' + el("M-46 30C-58 -4 -36 -44 0 -44S58 -4 46 30C40 42 24 44 14 46L12 60H-12L-14 46C-24 44 -40 42 -46 30Z", 'fill="@b" stroke="@k" stroke-width="1.6"') + el("M-40 26C-50 -4 -32 -37 0 -37S50 -4 40 26C34 36 20 37 9 38L8 60H-8L-9 38C-20 37 -34 36 -40 26Z", 'fill="@v" opacity=".2"');
    function hemi(s) { return '<g transform="translate(' + (s > 0 ? sh * 0.2 : -sh) + " 0) scale(" + s * (n && s < 0 ? 0.94 : 1) + ' 1)">' + el("M1.500 -33C22 -36 40 -20 42 2C43 20 34 29 22 28C12 27 6 22 1.500 20Z", 'fill="@s" stroke="@k" stroke-width="1.2"') + line("M12 -34q-2 7 4 9M26 -28q-6 5 -1 10M36 -17q-8 1 -7 8M42 -2q-9 -3 -11 5M40 13q-8 -5 -12 2M27 27q-1 -8 -8 -8", "@m", 1.2) + el("M3 -8C10 -12 14 -8 12 -3C10 2 6 3 3 3Z", 'fill="@v" transform="scale(' + (n ? (s > 0 ? 0.55 : 1.05) : 1) + ')"') + "</g>"; }
    o += hemi(-1) + hemi(1);
    if (n) o += el("M31 -23C46 -14 49 8 39 22C28 12 24 -8 31 -23Z", 'fill="@a"') + line("M" + -sh + " -34Q" + (-sh - 5) + " -6 " + -sh + " 20", "@h", 1.8, 'stroke-dasharray="3 3"');
    o += el("M-7 21H7L6 58H-6Z", 'fill="@s" stroke="@k" stroke-width="1.2"' + (n > 1 ? ' transform="translate(-4 0)"' : "")) + line("M-40 28Q-22 32 -10 26M40 28Q22 32 10 26", "@k", 2);
    if (n > 1) o += el("M20 24C12 26 5 32 5 41C12 42 20 36 26 28Z", 'fill="@h" stroke="@k" stroke-width="1.1"') + line("M26 6C24 16 18 24 13 31", "@b", 5) + line("M26 6C24 16 18 24 13 31M12 23L12.500 32L21 30", "@h", 2.6);
    return pal('<svg viewBox="8 8 100 108" aria-hidden="true">' + o + "</g></svg>");
  }

  return { palsy: palsy, needle: needle, burns: burns, brain: brain, pal: pal, el: el, line: line };
})();
if (typeof window !== "undefined") window.ART = ART;
