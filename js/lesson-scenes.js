/* Animated "video" scenes for the lesson page, drawn as SVG paths.
   Ported from the design canvas. build() returns everything one frame needs
   for lesson `li` of unit `id` at time `time` (seconds). */
(function () {
  'use strict';
  function build(c) {
    var lang = c.lang, mn = lang === 'mn', t = c.time, custom = c.custom;
    var id = c.id, li = c.li, cur = c.cur, u = c.u, f = c.f;
    var fx = function (x) { return typeof x === 'string' ? x : x[lang]; };
var INK = '#2A2440', WH = '#FFFFFF', SOFT = '#C9D2F0', GOLD = '#FFD166';
var L1 = function (x, fs, fw, c, mt, op) { return { x: x, fs: fs, fw: fw, c: c, mt: mt || '0px', op: op === undefined ? '1' : String(op) }; };
var lines = [], cap = '', DUR = 29, o = { dash: '0 9999', ax: '510', ay: '337', head: '0 0 0 0 0 0', aop: '0', rop: '0', bx: '510', by: '337' };
if (custom) {
t = Math.min(DUR, t);
var cx = 660, cy = 225, a = 150, r = 112, arc = Math.PI * r, L = 4 * a + 2 * arc;
var P = function (q) { var s = Math.max(0, Math.min(1, q)) * L, th;
if (s <= 2 * a) return [cx - a + s, cy + r];
if (s <= 2 * a + arc) { th = (s - 2 * a) / r; return [cx + a + r * Math.sin(th), cy + r * Math.cos(th)]; }
if (s <= 4 * a + arc) return [cx + a - (s - 2 * a - arc), cy - r];
th = (s - 4 * a - arc) / r; return [cx - a - r * Math.sin(th), cy - r * Math.cos(th)]; };
var q = Math.max(0, Math.min(1, (t - 4) / 7.3)), p = P(q), S = P(0), dx = p[0] - S[0], dy = p[1] - S[1], len = Math.sqrt(dx * dx + dy * dy);
var h = Math.min(20, len * 0.5), ux = len ? dx / len : 1, uy = len ? dy / len : 0, bx = S[0] + ux * (len - h), by = S[1] + uy * (len - h);
o = { dash: (q * L).toFixed(1) + ' ' + (L + 20).toFixed(0), ax: bx.toFixed(1), ay: by.toFixed(1),
head: [p[0], p[1], bx - uy * h * 0.5, by + ux * h * 0.5, bx + uy * h * 0.5, by - ux * h * 0.5].map(function (v) { return v.toFixed(1); }).join(' '),
aop: (t >= 6.5 && len > 8) ? '1' : '0', rop: (t >= 23) ? '1' : '0', bx: p[0].toFixed(1), by: p[1].toFixed(1) };
var m = mn ? ' м' : ' m', sec = mn ? ' с' : ' s', ms = mn ? ' м/с' : ' m/s';
var lab = function (x, top) { return L1(x, '13px', '700', INK, top ? '10px' : '0px'); };
var big = function (x) { return L1(x, '30px', '800', INK); };
var mid = function (x) { return L1(x, '16px', '600', INK); };
var ttl = function (x) { return L1(x, '22px', '800', INK); };
if (t < 4) { lines = [ttl(mn ? 'Зам ба шилжилт' : 'Distance vs displacement')]; if (t >= 1) lines.push(mid(mn ? '400 м · нэг тойрог 50 с' : '400 m · one lap in 50 s'));
cap = mn ? '400 м-ийн замыг 50 секундэд нэг бүтэн тойрно.' : 'One lap of a 400 metre track, run in 50 seconds.'; }
else if (t < 15.5) { lines = [lab(mn ? 'Зам' : 'Distance'), big(Math.round(400 * q) + m)];
if (t >= 6.5) { lines.push(lab(mn ? 'Шилжилт' : 'Displacement', true)); lines.push(big(Math.round(len / L * 400) + m)); }
cap = t < 11.3 ? (mn ? 'Зам нь туулсан метр бүрийг тоолно. Шилжилт бол эхлэлээс татсан шулуун сум.' : 'Distance counts every metre of the path. Displacement is the straight arrow from the start.')
: (mn ? 'Эхлэл дээрээ буцаж ирэхэд зам 400 м, харин шилжилт тэг.' : 'Back at the start, the distance is 400 metres, but the displacement is zero.'); }
else if (t < 20.5) { lines = [lab(mn ? 'Дундаж хурдны хэмжээ' : 'Average speed'), mid('400' + m + ' ÷ 50' + sec)]; if (t >= 17.5) lines.push(big('= 8' + ms));
cap = mn ? 'Дундаж хурдны хэмжээ = зам ÷ хугацаа: 8 м/с.' : 'Average speed is distance over time: 8 metres per second.'; }
else if (t < 26) { lines = [lab(mn ? 'Дундаж хурд' : 'Average velocity'), mid('0' + m + ' ÷ 50' + sec)]; if (t >= 23) lines.push(big('= 0' + ms));
cap = mn ? 'Дундаж хурд = шилжилт ÷ хугацаа, тиймээс энэ тойрогт тэг.' : 'Average velocity is displacement over time, so for this lap it is zero.'; }
else { lines = [ttl(mn ? 'Зам ба шилжилт' : 'Distance vs displacement'), mid(mn ? 'IB DP Физик · A.1 Кинематик · Хичээл 1' : 'IB DP Physics · A.1 Kinematics · Lesson 1')]; }
} else {
// drawn animation for the unit (or, in A.1, for the lesson)
var B = {}, TX = [], TAU = Math.PI * 2, N = function (v) { return v.toFixed(1); };
var add = function (k2, d) { B[k2] = (B[k2] || '') + d; };
var ln = function (x1, y1, x2, y2, c, m2) { add((m2 || 's') + c, 'M' + N(x1) + ' ' + N(y1) + 'L' + N(x2) + ' ' + N(y2)); };
var pl = function (pts, c, m2, close) { if (pts.length < 2) return; add((m2 || 's') + c, 'M' + pts.map(function (q2) { return N(q2[0]) + ' ' + N(q2[1]); }).join('L') + (close ? 'Z' : '')); };
var ci = function (x, y, r2, c, m2) { r2 = Math.max(0.5, r2); add((m2 || 'f') + c, 'M' + N(x - r2) + ' ' + N(y) + 'a' + N(r2) + ' ' + N(r2) + ' 0 1 0 ' + N(2 * r2) + ' 0a' + N(r2) + ' ' + N(r2) + ' 0 1 0 ' + N(-2 * r2) + ' 0Z'); };
var rc = function (x, y, w, h2, c, m2) { add((m2 || 's') + c, 'M' + N(x) + ' ' + N(y) + 'h' + N(w) + 'v' + N(h2) + 'h' + N(-w) + 'Z'); };
var ar = function (x1, y1, x2, y2, c) { var ddx = x2 - x1, ddy = y2 - y1, l2 = Math.sqrt(ddx * ddx + ddy * ddy); if (l2 < 4) return; var vx = ddx / l2, vy = ddy / l2, hh = Math.min(14, l2 * 0.5);
ln(x1, y1, x2 - vx * hh, y2 - vy * hh, c); pl([[x2, y2], [x2 - vx * hh - vy * hh * 0.55, y2 - vy * hh + vx * hh * 0.55], [x2 - vx * hh + vy * hh * 0.55, y2 - vy * hh - vx * hh * 0.55]], c, 'f', true); };
var tx = function (x, y, str, c) { if (TX.length < 8) TX.push({ x: N(x), y: N(y), t: str, c: ['#FFFFFF', '#FFD166', '#8FA5FF', '#FF8A70', '#7BD389', '#C9D2F0'][c === undefined ? 0 : c] }); };
var axs = function (xl, yl) { ln(540, 90, 540, 380, 5); ln(540, 380, 910, 380, 5); tx(514, 100, yl, 5); tx(892, 406, xl, 5); };
var cyc = function (T) { return (t % T) / T; };
var wav = function (x1, y1, x2, y2, c) { var ddx = x2 - x1, ddy = y2 - y1, l2 = Math.sqrt(ddx * ddx + ddy * ddy) || 1, vx = ddx / l2, vy = ddy / l2, pts = [], i2, n2 = Math.max(2, Math.round(l2 / 4));
for (i2 = 0; i2 <= n2; i2++) { var d2 = l2 * i2 / n2, o2 = 7 * Math.sin(d2 / 22 * TAU); pts.push([x1 + vx * d2 - vy * o2, y1 + vy * d2 + vx * o2]); } pl(pts, c); };
var tri = function (v) { v = ((v % 2) + 2) % 2; return v < 1 ? v : 2 - v; };
var ANI = {
st: function () { axs('t', 's'); var p = cyc(6), pts = [], i, n2 = Math.max(1, Math.round(p * 40)); for (i = 0; i <= n2; i++) pts.push([540 + i / 40 * 350, 380 - (i / 40) * (i / 40) * 270]); pl(pts, 1);
var x = 540 + p * 350, y = 380 - p * p * 270, sl = 2 * p * 270 / 350; ln(x - 60, y + 60 * sl, x + 60, y - 60 * sl, 2); ci(x, y, 8, 1); tx(x - 90, y - 14, mn ? 'налуу = v' : 'slope = v', 2); },
vt: function () { axs('t', 'v'); var p = Math.max(0.03, cyc(6)), x = 540 + p * 350, y = 340 - p * 220; pl([[540, 380], [540, 340], [x, y], [x, 380]], 1, 'g', true); ln(540, 340, x, y, 1); ci(x, y, 8, 1); tx(552, 330, 'u', 5); tx(x + 12, y + 4, 'v', 1); if (p > 0.25) tx(540 + p * 150, 366, mn ? 'талбай = s' : 'area = s', 0); },
toss: function () { var p = cyc(4), x = 715, y = 370 - 1120 * p * (1 - p), i; ln(600, 384, 830, 384, 5); for (i = 1; i <= 9; i++) { var q2 = i / 10; if (q2 < p) ci(x, 370 - 1120 * q2 * (1 - q2), 5, 0, 'g'); } ci(x, y, 13, 1);
ar(x + 34, y, x + 34, y - 80 * (1 - 2 * p), 2); tx(x + 46, y - 20, 'v', 2); ar(x - 40, y, x - 40, y + 46, 3); tx(x - 66, y + 30, 'g', 3); },
drop: function () { var p = cyc(3.5), x = 715, y = 96 + 270 * p * p, i; ln(600, 384, 830, 384, 5); for (i = 0; i <= 8; i++) { ln(640, 96 + i * 34, 654, 96 + i * 34, 5, 'd'); var q2 = i / 8; if (q2 < p) ci(x, 96 + 270 * q2 * q2, 5, 0, 'g'); } ci(x, y, 13, 1);
ar(x + 34, y, x + 34, y + 12 + 80 * p, 2); tx(x + 46, y + 30, 'v', 2); tx(600, 80, 'g = 9.81', 3); },
proj: function () { var p = cyc(4), pts = [], i, n2 = Math.max(1, Math.round(p * 40)); ln(520, 384, 920, 384, 5); for (i = 0; i <= n2; i++) { var q2 = i / 40; pts.push([540 + 350 * q2, 380 - 880 * q2 * (1 - q2)]); } pl(pts, 5, 'd');
var x = 540 + 350 * p, y = 380 - 880 * p * (1 - p); ar(x, y, x + 56, y, 2); ar(x, y, x, y - 84 * (1 - 2 * p), 4); ci(x, y, 11, 1); tx(x + 60, y + 6, 'vₓ', 2); tx(x - 30, y - 50 * (1 - 2 * p), 'vᵧ', 4); },
hproj: function () { var p = cyc(3.5), pts = [], i, n2 = Math.max(1, Math.round(p * 40)); rc(520, 120, 60, 264, 5, 'g'); ln(520, 384, 920, 384, 5); for (i = 0; i <= n2; i++) { var q2 = i / 40; pts.push([580 + 310 * q2, 108 + 262 * q2 * q2]); } pl(pts, 5, 'd');
var x = 580 + 310 * p, y = 108 + 262 * p * p; ar(x, y, x + 56, y, 2); ar(x, y, x, y + 8 + 80 * p, 4); ci(x, y, 11, 1); tx(x + 60, y - 6, 'vₓ', 2); tx(x + 10, y + 60 + 60 * p, 'vᵧ', 4); },
drag: function () { var p = cyc(6), k2 = 1 - Math.exp(-4 * p), x = 715, y = 110 + 250 * p; rc(630, 80, 170, 310, 2, 'g'); rc(630, 80, 170, 310, 2, 'd'); ci(x, y, 14, 1); ar(x, y, x, y + 66, 3); ar(x, y, x, y - 66 * k2, 2); tx(x + 14, y + 60, 'mg', 3); tx(x + 14, y - 40, mn ? 'эсэргүүцэл' : 'drag', 2); if (p > 0.6) tx(520, 420, mn ? 'v = тогтмол (terminal)' : 'v = constant (terminal)', 1); },
force: function () { var p = cyc(5), x1, x2 = 730, sh = 0; ln(510, 332, 920, 332, 5); if (p < 0.5) { x1 = 520 + (p / 0.5) * (p / 0.5) * 140; ar(x1 - 50, 296, x1 - 4, 296, 3); tx(x1 - 46, 280, 'F', 3); } else { sh = (p - 0.5) / 0.5 * 110; x1 = 660 + sh; x2 = 730 + sh; }
rc(x1, 262, 70, 68, 1, 'f'); rc(x2, 272, 58, 58, 2, 'f'); ar(x1 + 20, 240, x1 + 20 + (p < 0.5 ? 20 + 80 * p / 0.5 : 55), 240, 1); tx(x1, 222, 'p = mv', 1); if (p >= 0.5) tx(600, 400, mn ? 'нийт импульс хадгалагдана' : 'total momentum is conserved', 0); },
energy: function () { var p = cyc(4), pts = [], i; for (i = 0; i <= 40; i++) { var X = 540 + i * 8.75, u2 = (X - 715) / 175; pts.push([X, 370 - 210 * u2 * u2]); } pl(pts, 5);
var bx2 = 715 + 160 * Math.cos(TAU * p), w2 = (bx2 - 715) / 175, by2 = 370 - 210 * w2 * w2 - 13, pe = (w2 * w2) / 0.836; ci(bx2, by2, 13, 1);
rc(680, 110 - 0, 26, 0.1, 5, 'd'); rc(672, 150 - 70 * pe, 30, 70 * pe + 1, 2, 'f'); rc(728, 150 - 70 * (1 - pe), 30, 70 * (1 - pe) + 1, 4, 'f'); ln(660, 151, 770, 151, 5); tx(674, 176, 'Eₚ', 2); tx(730, 176, 'Eₖ', 4); },
rot: function () { var p = cyc(5), th = TAU * 1.5 * p * p, cx2 = 715, cy2 = 235, R = 120; ci(cx2, cy2, R, 2, 'g'); ci(cx2, cy2, R, 2, 's'); ci(cx2, cy2, 7, 0); var x = cx2 + R * Math.cos(th), y = cy2 + R * Math.sin(th); ln(cx2, cy2, x, y, 0); ci(x, y, 10, 1);
ar(cx2 + R, cy2 + 40, cx2 + R, cy2 - 60, 3); tx(cx2 + R + 12, cy2 - 30, 'F', 3); tx(cx2 + 40, cy2 - 12, 'r', 0); tx(560, 400, 'τ = F r = I α', 1); },
rel: function () { var p = cyc(5); ln(600, 380, 600, 90, 5); ln(600, 380, 910, 380, 5); tx(576, 100, 'ct', 5); tx(894, 406, 'x', 5); add('da', 'M600 380L890 90'); tx(866, 84, 'c', 5); ln(600, 380, 745, 90, 2); ln(600, 380, 890, 235, 2); tx(716, 84, "ct'", 2); tx(894, 232, "x'", 2);
ci(600 + 145 * p, 380 - 290 * p, 9, 1); tx(600 + 145 * p + 14, 380 - 290 * p + 6, mn ? 'хөдөлж буй цаг' : 'moving clock', 1); },
therm: function () { var p = cyc(6), i, ah = 9 - 4 * p, ac = 2 + 3 * p; rc(540, 150, 170, 180, 3, 'g'); rc(540, 150, 170, 180, 3, 's'); rc(720, 150, 170, 180, 2, 'g'); rc(720, 150, 170, 180, 2, 's');
for (i = 0; i < 12; i++) { var gx = 565 + (i % 4) * 40, gy = 180 + Math.floor(i / 4) * 60; ci(gx + ah * Math.sin(t * 9 + i * 2.1), gy + ah * Math.cos(t * 8 + i * 1.3), 7, 3); ci(gx + 180 + ac * Math.sin(t * 9 + i * 1.7), gy + ac * Math.cos(t * 8 + i * 2.9), 7, 2); }
ar(690 + 20 * ((t * 0.8) % 1), 120, 740 + 20 * ((t * 0.8) % 1), 120, 1); tx(700, 104, 'Q', 1); tx(560, 360, mn ? 'халуун' : 'hot', 3); tx(740, 360, mn ? 'хүйтэн' : 'cold', 2); },
green: function () { var q2 = (t * 0.35) % 1; ci(560, 112, 36, 1); ci(760, 640, 300, 2, 'g'); ci(760, 640, 300, 2, 's'); add('da', 'M470 470A360 360 0 0 1 960 400'); ln(590, 138, 700, 340, 1, 'd'); ci(590 + 110 * q2, 138 + 202 * q2, 7, 1);
ar(760, 336, 760, 290, 3); ar(800, 290, 800, 336, 3); ar(850, 330, 880, 190 + 0, 3); tx(602, 250, mn ? 'нарны цацраг' : 'sunlight', 1); tx(770, 280, 'IR', 3); tx(560, 420, mn ? 'хүлэмжийн хий IR-ийг буцаана' : 'greenhouse gases re-radiate IR', 0); },
gas: function () { var p = cyc(6), px2 = 860 - 90 * (0.5 - 0.5 * Math.cos(TAU * p)), i; pl([[px2, 130], [560, 130], [560, 350], [px2, 350]], 0); rc(px2, 126, 16, 228, 5, 'f'); ln(px2 + 16, 240, 920, 240, 5);
for (i = 0; i < 14; i++) ci(570 + (px2 - 582) * tri(i * 0.37 + t * (0.5 + (i % 5) * 0.17)), 140 + 200 * tri(i * 0.61 + t * (0.4 + (i % 4) * 0.15)), 6, 1); tx(560, 400, 'pV = nRT', 1); tx(px2 - 20, 116, 'V', 5); },
pv: function () { axs('V', 'p'); var p = cyc(6), q2, x, y, bz = function (a2, c2, b2, u2) { return (1 - u2) * (1 - u2) * a2 + 2 * u2 * (1 - u2) * c2 + u2 * u2 * b2; }; add('g1', 'M620 150Q700 175 840 235L840 320Q700 285 620 260Z'); add('s1', 'M620 150Q700 175 840 235L840 320Q700 285 620 260Z');
if (p < 0.3) { q2 = p / 0.3; x = bz(620, 700, 840, q2); y = bz(150, 175, 235, q2); } else if (p < 0.5) { q2 = (p - 0.3) / 0.2; x = 840; y = 235 + 85 * q2; } else if (p < 0.8) { q2 = (p - 0.5) / 0.3; x = bz(840, 700, 620, q2); y = bz(320, 285, 260, q2); } else { q2 = (p - 0.8) / 0.2; x = 620; y = 260 - 110 * q2; }
ci(x, y, 9, 0); tx(700, 240, 'W', 1); tx(600, 140, 'A', 5); tx(850, 228, 'B', 5); },
circuit: function () { var i, P2 = function (u2) { u2 = ((u2 % 1) + 1) % 1; var d2 = u2 * 1100; if (d2 < 320) return [560 + d2, 120]; if (d2 < 550) return [880, 120 + d2 - 320]; if (d2 < 870) return [880 - (d2 - 550), 350]; return [560, 350 - (d2 - 870)]; };
rc(560, 120, 320, 230, 5, 's'); pl([[660, 120], [672, 104], [696, 136], [720, 104], [744, 136], [768, 104], [780, 120]], 1); ln(540, 222, 580, 222, 0); ln(550, 246, 570, 246, 0); ci(880, 235, 22, 4, 'g'); ci(880, 235, 22, 4, 's');
for (i = 0; i < 10; i++) { var q2 = P2(i / 10 + t * 0.12); ci(q2[0], q2[1], 6, 2); } tx(700, 92, 'R', 1); tx(500, 240, 'ε', 0); tx(660, 250, 'V = I R', 1); tx(690, 380, 'I →', 2); },
shm: function () { var p = cyc(3), x = 700 + 70 * Math.cos(TAU * p), pts = [], i; ln(540, 150, 540, 250, 5); for (i = 0; i <= 12; i++) pts.push([540 + (x - 540) * i / 12, 200 + (i === 0 || i === 12 ? 0 : (i % 2 ? -14 : 14))]); pl(pts, 5); rc(x, 172, 56, 56, 1, 'f'); ln(540, 250, 900, 250, 5, 'd'); add('da', 'M728 150L728 250');
var tr = []; for (i = 0; i <= 60; i++) tr.push([560 + i * 5.6, 340 - 36 * Math.cos(TAU * (p - i / 60 * 1.5))]); pl(tr, 2); ci(560, 340 - 36 * Math.cos(TAU * p), 7, 1); tx(560, 400, 'a = −ω² x', 1); tx(880, 330, 't', 5); },
wave: function () { var pts = [], X, f2 = function (X2) { return 235 - 60 * Math.sin(TAU * ((X2 - 530) / 180 - t / 2)); }; for (X = 530; X <= 920; X += 5) pts.push([X, f2(X)]); pl(pts, 2); for (X = 545; X <= 920; X += 30) ci(X, f2(X), 5, 0); add('da', 'M725 165L725 305'); ci(725, f2(725), 9, 1);
ln(530, 330, 710, 330, 5); ln(530, 322, 530, 338, 5); ln(710, 322, 710, 338, 5); tx(612, 356, 'λ', 5); ar(790, 120, 870, 120, 1); tx(800, 104, 'v = f λ', 1); },
slit: function () { var k2, s2 = [190, 280], q2 = (t * 0.6) % 1, i; ln(600, 90, 600, 176, 0); ln(600, 204, 600, 266, 0); ln(600, 294, 600, 380, 0); for (i = 0; i < 2; i++) ln(535 + i * 30 + q2 * 30, 120, 535 + i * 30 + q2 * 30, 350, 2, 'd');
for (k2 = 0; k2 < 4; k2++) { var r2 = k2 * 44 + q2 * 44 + 6; for (i = 0; i < 2; i++) add((k2 > 1 ? 'd' : 's') + '2', 'M600 ' + N(s2[i] - r2) + 'A' + N(r2) + ' ' + N(r2) + ' 0 0 1 600 ' + N(s2[i] + r2)); }
ln(912, 90, 912, 380, 5); for (i = -3; i <= 3; i++) rc(900, 235 + i * 42 - 9, 10, 18, 1, i % 2 === 0 ? 'f' : 'g'); tx(630, 410, 'n λ = d sin θ', 1); },
stand: function () { var pts = [], e1 = [], e2 = [], i, am = Math.cos(TAU * t / 1.6); for (i = 0; i <= 74; i++) { var u2 = i / 74, X = 540 + 370 * u2, sv = 70 * Math.sin(3 * Math.PI * u2); pts.push([X, 235 + sv * am]); e1.push([X, 235 + sv]); e2.push([X, 235 - sv]); } pl(e1, 5, 'd'); pl(e2, 5, 'd'); pl(pts, 2);
for (i = 0; i <= 3; i++) ci(540 + 370 * i / 3, 235, 7, 3); tx(596, 140, 'A', 1); tx(719, 140, 'A', 1); tx(842, 140, 'A', 1); tx(657, 270, 'N', 3); tx(780, 270, 'N', 3); tx(660, 400, 'λ = 2L / n', 1); },
dopp: function () { var p = cyc(6), i, xs = 620 + 200 * p; for (i = 0; i < 9; i++) { var tk = i * 0.11; if (tk < p) { var r2 = (p - tk) * 380; if (r2 < 165) ci(620 + 200 * tk, 235, r2, 2, r2 > 110 ? 'd' : 's'); } } ci(xs, 235, 10, 1); ar(xs + 16, 235, xs + 60, 235, 1);
tx(520, 420, mn ? 'ард: λ урт' : 'behind: longer λ', 5); tx(760, 420, mn ? 'урд: λ богино' : 'ahead: shorter λ', 0); },
orbit: function () { var p = cyc(6), a2 = TAU * p, x = 715 + 175 * Math.cos(a2), y = 235 + 115 * Math.sin(a2); add('d5', 'M540 235A175 115 0 1 0 890 235A175 115 0 1 0 540 235Z'); ci(715, 235, 36, 2); ci(x, y, 9, 0);
var ddx = 715 - x, ddy = 235 - y, l2 = Math.sqrt(ddx * ddx + ddy * ddy); ar(x, y, x + ddx / l2 * 50, y + ddy / l2 * 50, 3); var vx = -175 * Math.sin(a2), vy = 115 * Math.cos(a2), l3 = Math.sqrt(vx * vx + vy * vy); ar(x, y, x + vx / l3 * 54, y + vy / l3 * 54, 1);
tx(540, 410, 'F = G M m / r²', 3); tx(790, 410, 'v', 1); },
field: function () { var k2, q2 = (t * 0.3) % 1; for (k2 = -2; k2 <= 2; k2++) { var cyv = 235 + k2 * 120; add('d5', 'M600 235Q715 ' + cyv + ' 830 235'); var u2 = (q2 + (k2 + 2) * 0.13) % 1, bx2 = (1 - u2) * (1 - u2) * 600 + 2 * u2 * (1 - u2) * 715 + u2 * u2 * 830, by2 = (1 - u2) * (1 - u2) * 235 + 2 * u2 * (1 - u2) * cyv + u2 * u2 * 235; ci(bx2, by2, 5, 1); }
ci(600, 235, 22, 3); ci(830, 235, 22, 2); tx(593, 242, '+', 0); tx(823, 242, '−', 0); tx(630, 410, 'F = q E', 1); },
bfield: function () { var i, j, p = cyc(4), a2 = TAU * p, x = 715 + 100 * Math.cos(a2), y = 235 + 100 * Math.sin(a2); for (i = 0; i < 7; i++) for (j = 0; j < 5; j++) { var gx = 565 + i * 50, gy = 115 + j * 60; ln(gx - 5, gy - 5, gx + 5, gy + 5, 5, 'd'); ln(gx - 5, gy + 5, gx + 5, gy - 5, 5, 'd'); }
ci(715, 235, 100, 2, 'd'); ar(x, y, x - 60 * Math.sin(a2), y + 60 * Math.cos(a2), 1); ar(x, y, x - 46 * Math.cos(a2), y - 46 * Math.sin(a2), 3); ci(x, y, 10, 0); tx(540, 410, 'F = q v B', 3); tx(800, 410, mn ? '× : B дотогш' : '× : B into page', 5); },
induct: function () { var p = cyc(4), mx = 540 + 100 * (0.5 - 0.5 * Math.cos(TAU * p)), i, vel = Math.sin(TAU * p); for (i = 0; i < 6; i++) add('s1', 'M' + (716 + i * 22) + ' 165a14 70 0 1 0 0.1 0Z'); rc(mx, 213, 55, 44, 3, 'f'); rc(mx + 55, 213, 55, 44, 2, 'f'); tx(mx + 18, 242, 'N', 0); tx(mx + 74, 242, 'S', 0);
ci(880, 340, 34, 5, 's'); ln(880, 340, 880 + 28 * Math.sin(vel * 0.9), 340 - 28 * Math.cos(vel * 0.9), 1); ln(716, 305, 716, 340, 5, 'd'); ln(716, 340, 846, 340, 5, 'd'); tx(540, 410, 'ε = −N ΔΦ / Δt', 1); },
atom: function () { var p = cyc(4), ys = [330, 170, 110], i, ey = p < 0.3 ? 110 : (p < 0.5 ? 110 + 220 * (p - 0.3) / 0.2 : 330); for (i = 0; i < 3; i++) { ln(560, ys[i], 780, ys[i], 5); tx(520, ys[i] + 6, 'n=' + (i + 1), 5); } ci(670, ey, 10, 1);
if (p >= 0.5) wav(790, 220, 790 + 130 * Math.min(1, (p - 0.5) / 0.35), 220, 3); if (p >= 0.3) { ar(700, 116, 700, 322, 2); tx(800, 196, 'hf = ΔE', 3); } },
photo: function () { var i; rc(540, 330, 370, 40, 5, 'f'); for (i = 0; i < 3; i++) { var p = ((t / 3) + i * 0.33) % 1, hx = 620 + i * 110, sx2 = hx - 110, sy2 = 110; if (p < 0.5) { var q2 = p / 0.5, x2 = sx2 + 110 * q2, y2 = sy2 + 220 * q2; wav(x2 - 28, y2 - 56, x2, y2, 1); } else { var q3 = (p - 0.5) / 0.5; ci(hx + 60 * q3, 326 - 150 * q3, 7, 2); ar(hx + 60 * q3, 326 - 150 * q3, hx + 60 * q3 + 14, 326 - 150 * q3 - 34, 2); } }
tx(540, 100, 'hf', 1); tx(540, 410, 'Eₖ max = hf − Φ', 1); tx(850, 200, 'e⁻', 2); },
decay: function () { axs('t', 'N'); var p = Math.max(0.03, cyc(6)), pts = [], i, n2 = Math.round(p * 60); for (i = 0; i <= n2; i++) { var u2 = i / 60; pts.push([540 + 350 * u2, 380 - 270 * Math.pow(0.5, u2 * 4)]); } pl(pts, 1); ci(540 + 350 * p, 380 - 270 * Math.pow(0.5, p * 4), 8, 1);
if (p > 0.25) { add('da', 'M540 245L627.5 245L627.5 380'); tx(606, 406, 'T½', 5); tx(500, 250, '½', 5); } if (p > 0.5) { add('da', 'M540 312.5L715 312.5L715 380'); tx(690, 406, '2T½', 5); tx(500, 318, '¼', 5); } },
fission: function () { var p = cyc(5), i; if (p < 0.3) { ci(540 + 120 * p / 0.3, 235, 6, 0); ci(715, 235, 44, 2); tx(540, 210, 'n', 0); } else if (p < 0.45) { var s2 = (p - 0.3) / 0.15 * 22; ci(715 - s2, 235, 38, 2); ci(715 + s2, 235, 38, 2); } else { var q2 = (p - 0.45) / 0.55, d2 = 30 + 130 * q2; ci(715 - d2, 235 + d2 * 0.25, 30, 2); ci(715 + d2, 235 - d2 * 0.25, 26, 3); ci(715, 235, 20 + 120 * q2, 1, 'd');
for (i = 0; i < 3; i++) { var a2 = -1 + i * 1.0; ci(715 + (40 + 190 * q2) * Math.cos(a2) * 0.6, 235 + (40 + 190 * q2) * Math.sin(a2) * 0.75, 6, 0); } tx(560, 410, 'ΔE = Δm c²', 1); } },
star: function () { axs('T ←', 'L'); var i, p = cyc(6); for (i = 0; i < 12; i++) { var u2 = i / 11; ci(575 + 300 * u2 + 8 * Math.sin(i * 2.3), 120 + 230 * u2 + 8 * Math.cos(i * 1.7), 9 - 5 * u2, u2 < 0.35 ? 2 : (u2 < 0.7 ? 1 : 3)); }
for (i = 0; i < 4; i++) ci(800 + (i % 2) * 44, 120 + Math.floor(i / 2) * 36, 13, 3); for (i = 0; i < 4; i++) ci(585 + i * 26, 340 + (i % 2) * 12, 4, 0);
ci(725 + 95 * p, 235 - 100 * p, 10, 0, 's'); tx(590, 106, mn ? 'үндсэн дараалал' : 'main sequence', 5); tx(800, 196, mn ? 'улаан аварга' : 'red giants', 3); tx(570, 322, mn ? 'цагаан одой' : 'white dwarfs', 0); } };
var AMAP = { 'A.2': 'force', 'A.3': 'energy', 'A.4': 'rot', 'A.5': 'rel', 'B.1': 'therm', 'B.2': 'green', 'B.3': 'gas', 'B.4': 'pv', 'B.5': 'circuit', 'C.1': 'shm', 'C.2': 'wave', 'C.3': 'slit', 'C.4': 'stand', 'C.5': 'dopp', 'D.1': 'orbit', 'D.2': 'field', 'D.3': 'bfield', 'D.4': 'induct', 'E.1': 'atom', 'E.2': 'photo', 'E.3': 'decay', 'E.4': 'fission', 'E.5': 'star' };
var A1 = [null, 'st', 'vt', 'vt', 'toss', 'drop', 'hproj', 'proj', 'proj', 'drag', 'st'];
var akey = id === 'A.1' ? (A1[li] || 'st') : (AMAP[id] || 'wave');
// every other lesson: the lesson's own content, built up step by step
var cs = f.cards.map(function (c) { return { l: c.l[lang], f: fx(c.f) }; }), ex = (f.exs || []).map(function (x) { return x[lang]; });
var segs = [{ k: 'title', d: 5 }];
cs.forEach(function (c, i) { segs.push({ k: 'card', i: i, d: 4.5 }); });
if (f.exq) { segs.push({ k: 'exq', d: 6 }); ex.forEach(function (x, i) { segs.push({ k: 'step', i: i, d: 4 }); }); }
segs.push({ k: 'sum', d: 6 });
DUR = 0; segs.forEach(function (g) { g.t0 = DUR; DUR += g.d; });
t = Math.min(DUR, t);
ANI[akey]();
var g = segs[segs.length - 1]; for (var gi = 0; gi < segs.length; gi++) { if (t < segs[gi].t0 + segs[gi].d) { g = segs[gi]; break; } }
var fade = Math.max(0.05, Math.min(1, (t - g.t0) / 0.5)).toFixed(2);
var hd = function (x) { return L1(x, '12px', '700', SOFT); };
lines = [hd(id + (mn ? ' · Хичээл ' : ' · Lesson ') + (li + 1) + ' · ' + cur.t[lang])];
if (g.k === 'title') { lines = [hd(id + ' ' + u.t[lang] + (mn ? ' · Хичээл ' : ' · Lesson ') + (li + 1)), L1(cur.t[lang], '22px', '800', WH, '6px', fade)]; cap = f.intro[lang]; }
else if (g.k === 'card') {
cs.slice(0, g.i).forEach(function (c) { lines.push(L1(c.f, '13px', '600', WH, '2px', 0.6)); });
lines.push(L1(cs[g.i].l, '13px', '700', GOLD, '10px', fade)); lines.push(L1(cs[g.i].f, '21px', '800', WH, '0px', fade));
cap = (mn ? 'Томьёо ' : 'Formula ') + (g.i + 1) + ' / ' + cs.length; }
else if (g.k === 'exq' || g.k === 'step') {
lines.push(L1(mn ? 'Жишээ бодлого' : 'Worked example', '13px', '700', GOLD, '8px'));
lines.push(L1(f.exq[lang], '13px', '600', WH, '0px', g.k === 'exq' ? fade : 1));
if (g.k === 'step') { var from = g.i; for (var j = from; j <= g.i; j++) lines.push(L1(ex[j], j === g.i ? '14px' : '12px', j === g.i ? '700' : '600', WH, '6px', j === g.i ? fade : 0.6)); }
cap = g.k === 'exq' ? (mn ? 'Эхлээд өөрөө бодоод үзээрэй.' : 'Try it yourself first.') : ((mn ? 'Алхам ' : 'Step ') + (g.i + 1) + ' / ' + ex.length); }
else { lines.push(L1(mn ? 'Дүгнэлт' : 'Summary', '13px', '700', GOLD, '8px')); lines.push(L1(cur.t[lang], '18px', '800', WH, '0px', fade));
cs.slice(0, 4).forEach(function (c) { lines.push(L1(c.f, '13px', '600', WH, '4px', fade)); });
cap = f.hw ? f.hw[lang] : ''; }
}
    return { lines: lines, cap: cap, DUR: DUR, t: t, o: o,
      B: (typeof B === 'undefined' || !B) ? {} : B, TX: (typeof TX === 'undefined' || !TX) ? [] : TX };
  }
  window.LessonScene = { build: build };
})();
