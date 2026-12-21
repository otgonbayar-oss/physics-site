/* Theory page (Онол): written notes for units A.1–A.5 with definitions,
   formulas, exam tips, worked examples and a few drawn figures.
   Content lives in js/data/theory/A*.js. */
(function () {
  'use strict';
  var esc = PH.esc, tr = PH.tr;
  var ORDER = Object.keys(THEORY); // A.1 … B.5, in the order the data files load
  var THEMES = {
    A: { mn: 'Орон зай, цаг хугацаа, хөдөлгөөн', en: 'Space, time and motion' },
    B: { mn: 'Бодисын бөөмлөг шинж', en: 'The particulate nature of matter' },
    C: { mn: 'Долгионы шинж', en: 'Wave behaviour' },
    D: { mn: 'Орон', en: 'Fields' },
    E: { mn: 'Цөмийн ба квант физик', en: 'Nuclear and quantum physics' }
  };
  var CODES = Object.keys(THEMES).filter(function (c) { return ORDER.some(function (k) { return k.charAt(0) === c; }); });
  var SRC = {
    A: { mn: 'Эх сурвалж: «Physics — IB Prepared» (Oxford University Press), A.1–A.5 бүлгийн агуулгыг үндэслэн өөрсдийн үгээр товчлон бичив. Бодлогын тоон утгыг өөрчилсөн.',
         en: 'Source: summarised in our own words from units A.1–A.5 of "Physics — IB Prepared" (Oxford University Press). Numbers in the examples have been changed.' },
    B: { mn: 'Эх сурвалж: «Physics — IB Prepared» (Oxford University Press), B.1–B.5 бүлгийн агуулгыг үндэслэн өөрсдийн үгээр товчлон бичив. Шилжилтийн хурд ба Кирхгофын хуулиудыг «Cambridge International AS & A Level Physics» (2-р хэвлэл, Hodder)-оос нэмэв. Бодлогын тоон утгыг зарим газар өөрчилсөн.',
         en: 'Source: summarised in our own words from units B.1–B.5 of "Physics — IB Prepared" (Oxford University Press). Drift speed and Kirchhoff\'s laws are added from "Cambridge International AS & A Level Physics" (2nd ed., Hodder). Some numbers in the examples have been changed.' },
    C: { mn: 'Эх сурвалж: «Physics — IB Prepared» (Oxford University Press), C.1–C.5 бүлгийн агуулгыг үндэслэн өөрсдийн үгээр товчлон бичив. Бодлогын тоон утгыг өөрчилсөн.',
         en: 'Source: summarised in our own words from units C.1–C.5 of "Physics — IB Prepared" (Oxford University Press). Numbers in the examples have been changed.' },
    D: { mn: 'Эх сурвалж: «Physics — IB Prepared» (Oxford University Press), D.1–D.4 бүлгийн агуулгыг үндэслэн өөрсдийн үгээр товчлон бичив. Бодлогын тоон утгыг өөрчилсөн.',
         en: 'Source: summarised in our own words from units D.1–D.4 of "Physics — IB Prepared" (Oxford University Press). Numbers in the examples have been changed.' },
    E: { mn: 'Эх сурвалж: «Physics — IB Prepared» (Oxford University Press), E.1–E.5 бүлгийн агуулгыг үндэслэн өөрсдийн үгээр товчлон бичив. Бодлогын тоон утгыг өөрчилсөн.',
         en: 'Source: summarised in our own words from units E.1–E.5 of "Physics — IB Prepared" (Oxford University Press). Numbers in the examples have been changed.' }
  };
  var W = {
    mn: { title: 'Онол', theme: 'Сэдэв', tgroup: 'Сэдэв сонгох', pick: 'Бүлэг', group: 'Бүлэг сонгох', know: 'Мэдэх ёстой', skills: 'Чадах ёстой', toc: 'Энэ бүлэгт', tip: 'Шалгалтын зөвлөгөө', ex: 'Жишээ бодлого', sol: 'Бодолт', lesson: 'Видео хичээл', quiz: 'Асуултын сан', unit: 'Бүлгийн хуудас', top: 'Дээш буцах', prev: 'Өмнөх бүлэг', next: 'Дараагийн бүлэг', hl: 'Зөвхөн HL' },
    en: { title: 'Theory', theme: 'Theme', tgroup: 'Choose theme', pick: 'Unit', group: 'Choose unit', know: 'You must know', skills: 'You should be able to', toc: 'In this unit', tip: 'Exam tip', ex: 'Worked example', sol: 'Solution', lesson: 'Video lessons', quiz: 'Question bank', unit: 'Unit page', top: 'Back to top', prev: 'Previous unit', next: 'Next unit', hl: 'HL only' }
  };

  var chosen = null; // unit picked on this page (wins over the address)
  function unitId() {
    if (chosen) return chosen;
    var q = new URLSearchParams(window.location.search).get('unit');
    if (ORDER.indexOf(q) >= 0) return q;
    var s = PH.store.get('physics-unit');
    return ORDER.indexOf(s) >= 0 ? s : ORDER[0];
  }

  /* ---------- figures (inline SVG, labels follow the language) ---------- */

  var INK = '#101A3A', BLUE = '#2447D8', ORANGE = '#F08C3A', MUTED = '#4B5675', LINE = '#B9C0D6';

  function axes(x, y, w, hgt, xl, yl) {
    return '<line x1="' + x + '" y1="' + (y + hgt) + '" x2="' + (x + w) + '" y2="' + (y + hgt) + '" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<line x1="' + x + '" y1="' + (y + hgt) + '" x2="' + x + '" y2="' + y + '" stroke="' + INK + '" stroke-width="1.5"/>' +
      '<text x="' + (x + w) + '" y="' + (y + hgt + 18) + '" text-anchor="end" font-size="13" fill="' + MUTED + '">' + esc(xl) + '</text>' +
      '<text x="' + (x + 8) + '" y="' + (y + 6) + '" font-size="13" fill="' + MUTED + '">' + esc(yl) + '</text>';
  }

  var FIGS = {
    graphs: function (l) {
      var mn = l === 'mn';
      var g = function (ox, yl, body, cap1, cap2) {
        return axes(ox, 20, 170, 120, 't', yl) + body +
          '<text x="' + (ox + 85) + '" y="172" text-anchor="middle" font-size="13" font-weight="600" fill="' + INK + '">' + esc(cap1) + '</text>' +
          '<text x="' + (ox + 85) + '" y="190" text-anchor="middle" font-size="13" fill="' + MUTED + '">' + esc(cap2) + '</text>';
      };
      return '<svg viewBox="0 0 700 200" role="img" aria-label="' + esc(mn ? 'Хөдөлгөөний гурван график' : 'Three motion graphs') + '">' +
        g(40, 's', '<path d="M40 140 Q120 135 210 30" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/><line x1="120" y1="118" x2="200" y2="58" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="5 4"/>',
          mn ? 'налуу = хурд' : 'gradient = velocity', mn ? '(шүргэгчийн налуу)' : '(tangent gradient)') +
        g(270, 'v', '<path d="M270 130 L440 50 L440 140 L270 140 Z" fill="' + BLUE + '" fill-opacity="0.15"/><line x1="270" y1="130" x2="440" y2="50" stroke="' + BLUE + '" stroke-width="2.5"/>',
          mn ? 'налуу = хурдац' : 'gradient = acceleration', mn ? 'талбай = шилжилт' : 'area = displacement') +
        g(500, 'a', '<rect x="500" y="80" width="170" height="60" fill="' + ORANGE + '" fill-opacity="0.2"/><line x1="500" y1="80" x2="670" y2="80" stroke="' + ORANGE + '" stroke-width="2.5"/>',
          mn ? 'талбай = Δv' : 'area = Δv', mn ? '(хурдны өөрчлөлт)' : '(change in velocity)') +
        '</svg>';
    },
    drag: function (l) {
      var mn = l === 'mn', vac = '', air = '';
      for (var i = 0; i <= 40; i++) {
        var t = i / 40, x = 60 + 560 * t, y = 210 - 640 * t * (1 - t) * 0.55;
        vac += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
      }
      air = 'M60 210 C160 80 300 70 360 110 S410 190 420 210';
      return '<svg viewBox="0 0 680 250" role="img" aria-label="' + esc(mn ? 'Вакуум ба агаар дахь траектор' : 'Path in a vacuum and in air') + '">' +
        axes(60, 20, 590, 190, mn ? 'хэвтээ байрлал' : 'horizontal position', mn ? 'өндөр' : 'height') +
        '<path d="' + vac + '" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        '<path d="' + air + '" fill="none" stroke="' + ORANGE + '" stroke-width="2.5" stroke-dasharray="7 5"/>' +
        '<text x="470" y="70" font-size="14" font-weight="600" fill="' + BLUE + '">' + esc(mn ? 'вакуум (парабол)' : 'vacuum (parabola)') + '</text>' +
        '<text x="250" y="150" font-size="14" font-weight="600" fill="' + ORANGE + '">' + esc(mn ? 'агаарт (эсэргүүцэлтэй)' : 'in air (with drag)') + '</text>' +
        '</svg>';
    },
    sankey: function (l) {
      var mn = l === 'mn', y = 40, out = '';
      var lab = function (x, yy, a, b, c, anchor) { return '<text x="' + x + '" y="' + yy + '" font-size="13" text-anchor="' + (anchor || 'start') + '" fill="' + (c || INK) + '"><tspan font-weight="700">' + esc(a) + '</tspan> ' + esc(b) + '</text>'; };
      // 1% of the energy = 1 px of band width; input band runs from y = 40 to 140
      var useful = 23, losses = [[33, mn ? 'яндан' : 'exhaust'], [30, mn ? 'хөргөлт' : 'cooling'], [8, mn ? 'цацраг' : 'radiated'], [6, mn ? 'араа' : 'gears']];
      out += '<rect x="20" y="40" width="110" height="100" fill="' + BLUE + '" fill-opacity="0.9"/>';
      out += '<path d="M130 ' + (y + useful / 2) + ' L560 ' + (y + useful / 2) + '" stroke="' + BLUE + '" stroke-opacity="0.9" stroke-width="' + useful + '" fill="none"/>';
      out += '<path d="M560 ' + y + ' L590 ' + (y + useful / 2) + ' L560 ' + (y + useful) + ' Z" fill="' + BLUE + '" fill-opacity="0.9"/>';
      y += useful;
      var cx = 170;
      losses.forEach(function (ls, i) {
        var t = ls[0], mid = y + t / 2, r = 24 + t / 2, x = cx + (losses.length - 1 - i) * 120;
        out += '<path d="M130 ' + mid + ' L' + x + ' ' + mid + ' Q' + (x + r) + ' ' + mid + ' ' + (x + r) + ' ' + (mid + r) + ' L' + (x + r) + ' 222" stroke="' + ORANGE + '" stroke-opacity="' + (0.9 - i * 0.12) + '" stroke-width="' + t + '" fill="none"/>';
        out += '<path d="M' + (x + r - t / 2 - 5) + ' 222 L' + (x + r + t / 2 + 5) + ' 222 L' + (x + r) + ' 240 Z" fill="' + ORANGE + '" fill-opacity="' + (0.9 - i * 0.12) + '"/>';
        out += lab(x + r, 260, ls[0] + '%', ls[1], MUTED, 'middle');
        y += t;
      });
      return '<svg viewBox="0 0 680 270" role="img" aria-label="' + esc(mn ? 'Санкейн диаграм' : 'Sankey diagram') + '">' + out +
        lab(20, 28, '100%', mn ? 'түлшний химийн энерги' : 'chemical energy in fuel') +
        lab(590, 28, '23%', mn ? 'ашигтай (дугуйд)' : 'useful (to wheels)', BLUE, 'end') + '</svg>';
    },
    heating: function (l) {
      var mn = l === 'mn';
      var lab = function (x, y, t, c, a) { return '<text x="' + x + '" y="' + y + '" font-size="13" text-anchor="' + (a || 'middle') + '" fill="' + (c || MUTED) + '">' + esc(t) + '</text>'; };
      return '<svg viewBox="0 0 640 250" role="img" aria-label="' + esc(mn ? 'Халаалтын муруй' : 'Heating curve') + '">' +
        axes(60, 20, 560, 190, mn ? 'өгсөн энерги (эсвэл хугацаа)' : 'energy supplied (or time)', mn ? 'температур' : 'temperature') +
        '<polyline points="60,200 140,150 260,150 330,90 500,90 600,30" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        '<line x1="60" y1="150" x2="140" y2="150" stroke="' + LINE + '" stroke-dasharray="4 4"/><line x1="60" y1="90" x2="330" y2="90" stroke="' + LINE + '" stroke-dasharray="4 4"/>' +
        lab(54, 154, mn ? 'хайлах' : 'melting', INK, 'end') + lab(54, 94, mn ? 'буцлах' : 'boiling', INK, 'end') +
        lab(122, 192, mn ? 'хатуу' : 'solid') + lab(200, 142, mn ? 'хатуу + шингэн' : 'solid + liquid', ORANGE) +
        lab(318, 140, mn ? 'шингэн' : 'liquid') + lab(415, 82, mn ? 'шингэн + хий' : 'liquid + gas', ORANGE) + lab(575, 82, mn ? 'хий' : 'gas') +
        '</svg>';
    },
    blackbody: function (l) {
      var mn = l === 'mn', out = '';
      [[6000, BLUE, 1], [5000, ORANGE, 0.55], [4000, INK, 0.25]].forEach(function (c) {
        var T = c[0], d = '', peak = 2.9e-3 / T;
        for (var i = 1; i <= 120; i++) {
          var lam = i * 25e-9, x = 60 + i * 4.5;
          var B = 1 / (Math.pow(lam, 5) * (Math.exp(1.4388e-2 / (lam * T)) - 1));
          var Bmax = 1 / (Math.pow(peak, 5) * (Math.exp(1.4388e-2 / (peak * T)) - 1));
          var y = 210 - 160 * c[2] * B / Bmax;
          d += (i > 1 ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
        }
        out += '<path d="' + d + '" fill="none" stroke="' + c[1] + '" stroke-width="2.5"/>' +
          '<text x="' + (60 + peak / 25e-9 * 4.5 + 6).toFixed(0) + '" y="' + (210 - 160 * c[2] - 6).toFixed(0) + '" font-size="13" font-weight="600" fill="' + c[1] + '">' + T + ' K</text>';
      });
      return '<svg viewBox="0 0 640 250" role="img" aria-label="' + esc(mn ? 'Хар биеийн цацрагийн спектр' : 'Black-body spectra') + '">' +
        axes(60, 20, 560, 190, mn ? 'долгионы урт λ / нм (0–3000)' : 'wavelength λ / nm (0–3000)', mn ? 'харьцангуй эрчим' : 'relative intensity') + out + '</svg>';
    },
    gaslaws: function (l) {
      var mn = l === 'mn';
      var iso = function (k, c) { var d = ''; for (var v = 20; v <= 170; v += 5) { d += (v > 20 ? 'L' : 'M') + (30 + v) + ' ' + (190 - k / v).toFixed(1); } return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2.5"/>'; };
      var cap = function (x, t) { return '<text x="' + x + '" y="236" text-anchor="middle" font-size="13" font-weight="600" fill="' + INK + '">' + esc(t) + '</text>'; };
      return '<svg viewBox="0 0 660 245" role="img" aria-label="' + esc(mn ? 'Хийн хуулиудын график' : 'Gas-law graphs') + '">' +
        axes(30, 20, 170, 170, 'V', 'P') + iso(2600, BLUE) + iso(4600, ORANGE) +
        '<text x="150" y="150" font-size="12" fill="' + BLUE + '">T₁</text><text x="175" y="125" font-size="12" fill="' + ORANGE + '">T₂ > T₁</text>' + cap(115, mn ? 'Бойль: PV = тогтмол' : 'Boyle: PV = constant') +
        axes(260, 20, 170, 170, 'T / K', 'V') + '<line x1="260" y1="190" x2="420" y2="50" stroke="' + BLUE + '" stroke-width="2.5"/>' + cap(345, mn ? 'Шарль: V ∝ T' : 'Charles: V ∝ T') +
        axes(480, 20, 170, 170, 'θ / °C', 'P') + '<line x1="500" y1="160" x2="640" y2="60" stroke="' + BLUE + '" stroke-width="2.5"/><line x1="480" y1="174" x2="500" y2="160" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="4 4"/>' +
        '<line x1="530" y1="190" x2="530" y2="196" stroke="' + INK + '"/><text x="530" y="206" text-anchor="middle" font-size="11" fill="' + MUTED + '">0</text>' +
        '<text x="480" y="206" text-anchor="middle" font-size="11" fill="' + MUTED + '">−273</text>' + cap(565, mn ? 'Даралтын хууль: P ∝ T' : 'Pressure law: P ∝ T') +
        '</svg>';
    },
    pv: function (l) {
      var mn = l === 'mn', ox = 60, oy = 210;
      var curve = function (k, n, c) { var d = ''; for (var v = 100; v <= 300; v += 5) { d += (v > 100 ? 'L' : 'M') + (ox + v) + ' ' + (oy - k / Math.pow(v, n)).toFixed(1); } return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="2.5"/>'; };
      var k1 = 160 * 100, k2 = 160 * Math.pow(100, 5 / 3);
      var tag = function (x, y, t, c) { return '<text x="' + x + '" y="' + y + '" font-size="13" font-weight="600" fill="' + c + '">' + esc(t) + '</text>'; };
      return '<svg viewBox="0 0 640 240" role="img" aria-label="' + esc(mn ? 'P–V диаграм' : 'P–V diagram') + '">' +
        axes(ox, 20, 540, 190, 'V', 'P') +
        curve(k1, 1, BLUE) + curve(k2, 5 / 3, ORANGE) +
        '<line x1="' + (ox + 100) + '" y1="' + (oy - 160) + '" x2="' + (ox + 300) + '" y2="' + (oy - 160) + '" stroke="' + INK + '" stroke-width="2.5"/>' +
        '<line x1="' + (ox + 100) + '" y1="' + (oy - 160) + '" x2="' + (ox + 100) + '" y2="' + (oy - 30) + '" stroke="' + MUTED + '" stroke-width="2.5"/>' +
        tag(ox + 305, oy - 156, mn ? 'изобар' : 'isobaric', INK) + tag(ox + 305, oy - 48, mn ? 'изотерм' : 'isothermal', BLUE) +
        tag(ox + 305, oy - 14, mn ? 'адиабат' : 'adiabatic', ORANGE) + tag(ox + 106, oy - 30, mn ? 'изохор' : 'isovolumetric', MUTED) +
        '</svg>';
    },
    iv: function (l) {
      var mn = l === 'mn';
      var g = function (ox, body, cap) {
        return '<line x1="' + (ox - 80) + '" y1="110" x2="' + (ox + 80) + '" y2="110" stroke="' + INK + '" stroke-width="1.5"/>' +
          '<line x1="' + ox + '" y1="200" x2="' + ox + '" y2="20" stroke="' + INK + '" stroke-width="1.5"/>' +
          '<text x="' + (ox + 82) + '" y="114" font-size="13" fill="' + MUTED + '">V</text><text x="' + (ox + 6) + '" y="28" font-size="13" fill="' + MUTED + '">I</text>' + body +
          '<text x="' + ox + '" y="226" text-anchor="middle" font-size="13" font-weight="600" fill="' + INK + '">' + esc(cap) + '</text>';
      };
      return '<svg viewBox="0 0 640 240" role="img" aria-label="' + esc(mn ? 'V–I шинж чанар' : 'I–V characteristics') + '">' +
        g(110, '<line x1="40" y1="180" x2="180" y2="40" stroke="' + BLUE + '" stroke-width="2.5"/>', mn ? 'омын резистор' : 'ohmic resistor') +
        g(320, '<path d="M240 160 C270 160 290 140 320 110 C350 80 370 60 400 60" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>', mn ? 'чийдэнгийн утас' : 'filament lamp') +
        g(530, '<path d="M450 110 L560 110 C575 108 585 80 595 30" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>', mn ? 'диод' : 'diode') +
        '</svg>';
    },
    shm: function (l) {
      var mn = l === 'mn';
      var wave = function (ox, oy, fn, col) {
        var d = '';
        for (var i = 0; i <= 80; i++) { var t = i / 80 * 4 * Math.PI; d += (i ? ' L' : 'M') + (ox + i * 2).toFixed(1) + ' ' + (oy - 40 * fn(t)).toFixed(1); }
        return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.5"/>';
      };
      var g = function (ox, yl, fn, col, cap) {
        return '<line x1="' + ox + '" y1="75" x2="' + (ox + 170) + '" y2="75" stroke="' + INK + '" stroke-width="1.5"/>' +
          '<line x1="' + ox + '" y1="125" x2="' + ox + '" y2="20" stroke="' + INK + '" stroke-width="1.5"/>' +
          '<text x="' + (ox + 172) + '" y="79" font-size="13" fill="' + MUTED + '">t</text><text x="' + (ox + 8) + '" y="26" font-size="13" fill="' + MUTED + '">' + yl + '</text>' +
          wave(ox, 75, fn, col) +
          '<text x="' + (ox + 85) + '" y="150" text-anchor="middle" font-size="13" font-weight="600" fill="' + INK + '">' + esc(cap) + '</text>';
      };
      return '<svg viewBox="0 0 700 160" role="img" aria-label="' + esc(mn ? 'Гармоник хэлбэлзлийн графикууд' : 'Graphs of simple harmonic motion') + '">' +
        g(30, 'x', Math.sin, BLUE, mn ? 'шилжилт' : 'displacement') +
        g(260, 'v', Math.cos, ORANGE, mn ? 'хурд (π/2 түрүүлнэ)' : 'velocity (leads by π/2)') +
        g(490, 'a', function (t) { return -Math.sin(t); }, INK, mn ? 'хурдац (эсрэг фаз)' : 'acceleration (antiphase)') +
        '</svg>';
    },
    standing: function (l) {
      var mn = l === 'mn';
      var row = function (y, n, cap) {
        var up = '', dn = '', L0 = 300, x0 = 40;
        for (var i = 0; i <= 90; i++) {
          var x = x0 + i / 90 * L0, s = 22 * Math.sin(n * Math.PI * i / 90);
          up += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + (y - s).toFixed(1);
          dn += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + (y + s).toFixed(1);
        }
        var nodes = '';
        for (var k = 0; k <= n; k++) nodes += '<circle cx="' + (x0 + k * L0 / n) + '" cy="' + y + '" r="4" fill="' + INK + '"/>';
        return '<path d="' + up + '" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/><path d="' + dn + '" fill="none" stroke="' + BLUE + '" stroke-width="1.5" stroke-dasharray="5 4"/>' + nodes +
          '<text x="370" y="' + (y + 5) + '" font-size="13" fill="' + INK + '">' + esc(cap) + '</text>';
      };
      return '<svg viewBox="0 0 620 230" role="img" aria-label="' + esc(mn ? 'Утасны гармоникууд' : 'Harmonics of a string') + '">' +
        row(40, 1, (mn ? '1-р гармоник: ' : '1st harmonic: ') + 'λ = 2L,  f₁') +
        row(110, 2, (mn ? '2-р гармоник: ' : '2nd harmonic: ') + 'λ = L,  2f₁') +
        row(180, 3, (mn ? '3-р гармоник: ' : '3rd harmonic: ') + 'λ = 2L/3,  3f₁') +
        '<text x="40" y="222" font-size="13" fill="' + MUTED + '">' + esc(mn ? '● зангилаа; гогцооны дунд нь гүдгэр' : '● node; the middle of each loop is an antinode') + '</text>' +
        '</svg>';
    },
    resonance: function (l) {
      var mn = l === 'mn';
      var curve = function (g, shift) {
        var d = '';
        for (var i = 0; i <= 100; i++) {
          var f = 0.2 + i / 100 * 1.8, f0 = 1 - shift;
          var a = 1 / Math.sqrt(Math.pow(f0 * f0 - f * f, 2) + g * g * f * f);
          d += (i ? ' L' : 'M') + (60 + i * 3.6).toFixed(1) + ' ' + (200 - Math.min(a, 10) * 17).toFixed(1);
        }
        return d;
      };
      return '<svg viewBox="0 0 520 250" role="img" aria-label="' + esc(mn ? 'Резонансын муруй' : 'Resonance curves') + '">' +
        axes(60, 15, 400, 185, mn ? 'албадах давтамж' : 'driving frequency', mn ? 'далайц' : 'amplitude') +
        '<line x1="204" y1="200" x2="204" y2="20" stroke="' + LINE + '" stroke-dasharray="4 4"/>' +
        '<text x="204" y="218" text-anchor="middle" font-size="13" fill="' + INK + '">f₀</text>' +
        '<path d="' + curve(0.1, 0) + '" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        '<path d="' + curve(0.3, 0.02) + '" fill="none" stroke="' + ORANGE + '" stroke-width="2.5"/>' +
        '<path d="' + curve(0.8, 0.08) + '" fill="none" stroke="' + MUTED + '" stroke-width="2.5"/>' +
        '<text x="230" y="40" font-size="13" fill="' + BLUE + '">' + esc(mn ? 'сул унтралт' : 'light damping') + '</text>' +
        '<text x="250" y="140" font-size="13" fill="' + ORANGE + '">' + esc(mn ? 'дунд унтралт' : 'more damping') + '</text>' +
        '<text x="350" y="160" font-size="13" fill="' + MUTED + '">' + esc(mn ? 'хүчтэй унтралт' : 'heavy damping') + '</text>' +
        '</svg>';
    },
    doppler: function (l) {
      var mn = l === 'mn', c = '';
      for (var i = 0; i < 5; i++) c += '<circle cx="' + (230 + i * 14) + '" cy="110" r="' + (95 - i * 20) + '" fill="none" stroke="' + BLUE + '" stroke-width="1.8"/>';
      return '<svg viewBox="0 0 560 220" role="img" aria-label="' + esc(mn ? 'Хөдөлж буй үүсгэврийн долгионы фронт' : 'Wavefronts from a moving source') + '">' + c +
        '<circle cx="300" cy="110" r="5" fill="' + ORANGE + '"/>' +
        '<line x1="300" y1="110" x2="336" y2="110" stroke="' + ORANGE + '" stroke-width="2.5"/><path d="M336 104 L348 110 L336 116 Z" fill="' + ORANGE + '"/>' +
        '<text x="30" y="60" font-size="13" fill="' + INK + '">' + esc(mn ? 'ард: λ урт,' : 'behind: longer λ,') + '</text>' +
        '<text x="30" y="78" font-size="13" fill="' + INK + '">' + esc(mn ? 'f бага' : 'lower f') + '</text>' +
        '<text x="400" y="60" font-size="13" fill="' + INK + '">' + esc(mn ? 'урд: λ богино,' : 'in front: shorter λ,') + '</text>' +
        '<text x="400" y="78" font-size="13" fill="' + INK + '">' + esc(mn ? 'f их' : 'higher f') + '</text>' +
        '<text x="354" y="115" font-size="13" fill="' + ORANGE + '">' + esc(mn ? 'үүсгэвэр' : 'source') + '</text>' +
        '</svg>';
    },
    photo: function (l) {
      var mn = l === 'mn';
      return '<svg viewBox="0 0 520 260" role="img" aria-label="' + esc(mn ? 'Фотоэффектийн график' : 'Photoelectric graph') + '">' +
        '<line x1="70" y1="150" x2="470" y2="150" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<line x1="70" y1="245" x2="70" y2="15" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<text x="472" y="168" text-anchor="end" font-size="13" fill="' + MUTED + '">f</text>' +
        '<text x="78" y="22" font-size="13" fill="' + MUTED + '">E_max</text>' +
        '<line x1="70" y1="230" x2="210" y2="150" stroke="' + BLUE + '" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<line x1="210" y1="150" x2="420" y2="30" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        '<circle cx="210" cy="150" r="4" fill="' + ORANGE + '"/><text x="210" y="170" text-anchor="middle" font-size="13" fill="' + ORANGE + '">f₀</text>' +
        '<circle cx="70" cy="230" r="4" fill="' + ORANGE + '"/><text x="62" y="234" text-anchor="end" font-size="13" fill="' + ORANGE + '">−Φ</text>' +
        '<text x="330" y="110" font-size="13" fill="' + BLUE + '">' + esc(mn ? 'налуу = h' : 'gradient = h') + '</text>' +
        '<text x="90" y="140" font-size="13" fill="' + MUTED + '">' + esc(mn ? 'электрон гарахгүй' : 'no emission') + '</text>' +
        '</svg>';
    },
    binding: function (l) {
      var mn = l === 'mn';
      var pts = [[1, 0], [2, 1.1], [3, 2.6], [4, 7.1], [6, 5.3], [7, 5.6], [9, 6.5], [12, 7.7], [16, 8.0], [20, 8.0], [30, 8.5], [40, 8.6], [56, 8.8], [80, 8.7], [100, 8.6], [120, 8.5], [140, 8.4], [160, 8.2], [180, 8.0], [200, 7.9], [220, 7.7], [238, 7.6]];
      var X = function (a) { return 60 + a * 1.7; }, Y = function (b) { return 220 - b * 21; };
      var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ');
      var ticks = '';
      [2, 4, 6, 8].forEach(function (b) { ticks += '<line x1="56" y1="' + Y(b) + '" x2="60" y2="' + Y(b) + '" stroke="' + INK + '"/><text x="50" y="' + (Y(b) + 4) + '" text-anchor="end" font-size="12" fill="' + MUTED + '">' + b + '</text>'; });
      [50, 100, 150, 200].forEach(function (a) { ticks += '<line x1="' + X(a) + '" y1="220" x2="' + X(a) + '" y2="224" stroke="' + INK + '"/><text x="' + X(a) + '" y="237" text-anchor="middle" font-size="12" fill="' + MUTED + '">' + a + '</text>'; });
      return '<svg viewBox="0 0 520 262" role="img" aria-label="' + esc(mn ? 'Холбоос энергийн муруй' : 'Binding energy curve') + '">' +
        axes(60, 15, 420, 205, '', mn ? 'нэг нуклонд ногдох холбоос энерги / МэВ' : 'binding energy per nucleon / MeV') + ticks +
        '<text x="480" y="256" text-anchor="end" font-size="13" fill="' + MUTED + '">' + esc(mn ? 'нуклоны тоо A' : 'nucleon number A') + '</text>' +
        '<path d="' + d + '" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        '<circle cx="' + X(56) + '" cy="' + Y(8.8) + '" r="4" fill="' + ORANGE + '"/><text x="' + (X(56) + 4) + '" y="' + (Y(8.8) + 20) + '" font-size="13" fill="' + ORANGE + '">Fe-56</text>' +
        '<text x="' + (X(4) + 8) + '" y="' + (Y(7.1) + 4) + '" font-size="12" fill="' + INK + '">He-4</text>' +
        '<text x="100" y="150" font-size="13" fill="' + INK + '">' + esc(mn ? 'нэгдэл →' : 'fusion →') + '</text>' +
        '<text x="360" y="100" font-size="13" fill="' + INK + '">' + esc(mn ? '← хуваагдал' : '← fission') + '</text>' +
        '</svg>';
    },
    decay: function (l) {
      var mn = l === 'mn', d = '';
      for (var i = 0; i <= 100; i++) { var t = i / 100 * 4; d += (i ? ' L' : 'M') + (60 + t * 100).toFixed(1) + ' ' + (210 - 180 * Math.pow(0.5, t)).toFixed(1); }
      var marks = '';
      [1, 2, 3].forEach(function (n) {
        var x = 60 + n * 100, y = 210 - 180 * Math.pow(0.5, n);
        marks += '<line x1="60" y1="' + y + '" x2="' + x + '" y2="' + y + '" stroke="' + LINE + '" stroke-dasharray="4 4"/><line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="210" stroke="' + LINE + '" stroke-dasharray="4 4"/>' +
          '<text x="' + x + '" y="227" text-anchor="middle" font-size="13" fill="' + INK + '">' + (n > 1 ? n : '') + 'T½</text>' +
          '<text x="52" y="' + (y + 4) + '" text-anchor="end" font-size="12" fill="' + INK + '">N₀/' + Math.pow(2, n) + '</text>';
      });
      return '<svg viewBox="0 0 520 250" role="img" aria-label="' + esc(mn ? 'Задралын муруй' : 'Decay curve') + '">' +
        axes(60, 15, 420, 195, '', 'N') + marks +
        '<text x="480" y="244" text-anchor="end" font-size="13" fill="' + MUTED + '">' + esc(mn ? 'хугацаа' : 'time') + '</text>' +
        '<text x="52" y="34" text-anchor="end" font-size="12" fill="' + INK + '">N₀</text>' +
        '<path d="' + d + '" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        '</svg>';
    },
    hr: function (l) {
      var mn = l === 'mn';
      return '<svg viewBox="0 0 560 320" role="img" aria-label="' + esc(mn ? 'Герцшпрунг–Расселын диаграм' : 'Hertzsprung–Russell diagram') + '">' +
        '<line x1="80" y1="270" x2="520" y2="270" stroke="' + INK + '" stroke-width="1.5"/><line x1="80" y1="270" x2="80" y2="20" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<text x="88" y="26" font-size="13" fill="' + MUTED + '">' + esc(mn ? 'гэрэлтэлт / L☉' : 'luminosity / L☉') + '</text>' +
        '<text x="520" y="308" text-anchor="end" font-size="13" fill="' + MUTED + '">' + esc(mn ? '← гадаргын температур / K' : '← surface temperature / K') + '</text>' +
        [['10⁴', 60], ['10²', 110], ['1', 160], ['10⁻²', 210], ['10⁻⁴', 260]].map(function (t) { return '<text x="72" y="' + (t[1] + 4) + '" text-anchor="end" font-size="12" fill="' + MUTED + '">' + t[0] + '</text>'; }).join('') +
        [['30 000', 110], ['10 000', 230], ['6 000', 330], ['3 000', 470]].map(function (t) { return '<text x="' + t[1] + '" y="287" text-anchor="middle" font-size="12" fill="' + MUTED + '">' + t[0] + '</text>'; }).join('') +
        '<path d="M105 50 C200 110 300 150 380 190 S470 240 500 258" fill="none" stroke="' + BLUE + '" stroke-width="14" stroke-linecap="round" stroke-opacity="0.35"/>' +
        '<text x="150" y="130" font-size="13" font-weight="600" fill="' + BLUE + '" transform="rotate(27 150 130)">' + esc(mn ? 'гол дараалал' : 'main sequence') + '</text>' +
        '<ellipse cx="420" cy="105" rx="55" ry="22" fill="' + ORANGE + '" fill-opacity="0.3"/><text x="420" y="109" text-anchor="middle" font-size="13" fill="' + INK + '">' + esc(mn ? 'улаан аварга' : 'red giants') + '</text>' +
        '<ellipse cx="380" cy="45" rx="110" ry="14" fill="' + ORANGE + '" fill-opacity="0.18"/><text x="380" y="49" text-anchor="middle" font-size="13" fill="' + INK + '">' + esc(mn ? 'хэт аварга' : 'supergiants') + '</text>' +
        '<ellipse cx="200" cy="235" rx="55" ry="15" fill="' + LINE + '" fill-opacity="0.6"/><text x="200" y="239" text-anchor="middle" font-size="13" fill="' + INK + '">' + esc(mn ? 'цагаан одой' : 'white dwarfs') + '</text>' +
        '<circle cx="335" cy="160" r="5" fill="' + ORANGE + '"/><text x="345" y="150" font-size="13" fill="' + INK + '">' + esc(mn ? 'Нар' : 'Sun') + '</text>' +
        '</svg>';
    },
    spacetime: function (l) {
      var mn = l === 'mn', ox = 120, oy = 250, len = 210, th = Math.atan(0.5); // v = 0.5c
      var tx = ox + len * Math.sin(th), ty = oy - len * Math.cos(th);
      var xx = ox + len * Math.cos(th), xy = oy - len * Math.sin(th);
      return '<svg viewBox="0 0 520 290" role="img" aria-label="' + esc(mn ? 'Орон зай-цаг хугацааны диаграм' : 'Spacetime diagram') + '">' +
        '<path d="M' + ox + ' ' + oy + ' L' + (ox + 230) + ' ' + (oy - 230) + ' L' + (ox - 110) + ' ' + (oy - 230) + ' L' + (ox - 110) + ' ' + (oy - 110) + ' Z" fill="' + BLUE + '" fill-opacity="0.06"/>' +
        '<line x1="' + (ox - 100) + '" y1="' + oy + '" x2="' + (ox + 360) + '" y2="' + oy + '" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<line x1="' + ox + '" y1="' + (oy + 20) + '" x2="' + ox + '" y2="18" stroke="' + INK + '" stroke-width="1.5"/>' +
        '<text x="' + (ox + 366) + '" y="' + (oy + 5) + '" font-size="15" font-weight="700" fill="' + INK + '">x</text>' +
        '<text x="' + (ox - 8) + '" y="16" text-anchor="end" font-size="15" font-weight="700" fill="' + INK + '">ct</text>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox + 230) + '" y2="' + (oy - 230) + '" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + (ox - 110) + '" y2="' + (oy - 110) + '" stroke="' + ORANGE + '" stroke-width="2" stroke-dasharray="6 5"/>' +
        '<text x="' + (ox + 236) + '" y="' + (oy - 226) + '" font-size="13" fill="' + ORANGE + '">' + esc(mn ? 'гэрэл (45°)' : 'light (45°)') + '</text>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + tx.toFixed(1) + '" y2="' + ty.toFixed(1) + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        '<line x1="' + ox + '" y1="' + oy + '" x2="' + xx.toFixed(1) + '" y2="' + xy.toFixed(1) + '" stroke="' + BLUE + '" stroke-width="2.5"/>' +
        '<text x="' + (tx + 6).toFixed(1) + '" y="' + (ty - 4).toFixed(1) + '" font-size="15" font-weight="700" fill="' + BLUE + '">ct′</text>' +
        '<text x="' + (xx + 6).toFixed(1) + '" y="' + (xy + 4).toFixed(1) + '" font-size="15" font-weight="700" fill="' + BLUE + '">x′</text>' +
        '<path d="M' + ox + ' ' + (oy - 60) + ' A60 60 0 0 1 ' + (ox + 60 * Math.sin(th)).toFixed(1) + ' ' + (oy - 60 * Math.cos(th)).toFixed(1) + '" fill="none" stroke="' + MUTED + '"/>' +
        '<text x="' + (ox + 10) + '" y="' + (oy - 66) + '" font-size="14" fill="' + MUTED + '">θ</text>' +
        '<path d="M' + (ox + 60) + ' ' + oy + ' A60 60 0 0 0 ' + (ox + 60 * Math.cos(th)).toFixed(1) + ' ' + (oy - 60 * Math.sin(th)).toFixed(1) + '" fill="none" stroke="' + MUTED + '"/>' +
        '<text x="' + (ox + 66) + '" y="' + (oy - 10) + '" font-size="14" fill="' + MUTED + '">θ</text>' +
        '<circle cx="' + (ox + 150) + '" cy="' + (oy - 120) + '" r="5" fill="' + INK + '"/>' +
        '<text x="' + (ox + 160) + '" y="' + (oy - 120) + '" font-size="13" fill="' + INK + '">' + esc(mn ? 'үзэгдэл' : 'event') + '</text>' +
        '<text x="' + (ox - 104) + '" y="' + (oy - 150) + '" font-size="13" fill="' + MUTED + '">' + esc(mn ? 'гэрлийн конус' : 'light cone') + '</text>' +
        '<text x="' + (ox + 210) + '" y="' + (oy + 28) + '" font-size="13" fill="' + MUTED + '">' + esc(mn ? 'v = 0.5c, tan θ = v/c' : 'v = 0.5c, tan θ = v/c') + '</text>' +
        '</svg>';
    }
  };

  /* ---------- blocks ---------- */

  function block(b, l, w) {
    switch (b.k) {
      case 'p':
        return '<p class="th-p">' + esc(b[l]) + '</p>';
      case 'def':
        return '<div class="th-def"><div class="th-term">' + esc(b.term[l]) + '</div><div>' + esc(b[l]) + '</div></div>';
      case 'eq':
        return '<div class="row" style="gap: 12px">' + b.items.map(function (it) {
          return '<div class="formula-card"><div class="l">' + esc(it.l[l]) + '</div><div class="f">' + esc(tr(it.f, l)) + '</div></div>';
        }).join('') + '</div>';
      case 'list':
        return '<ul class="th-list">' + b.items.map(function (it) { return '<li>' + esc(it[l]) + '</li>'; }).join('') + '</ul>';
      case 'tip':
        return '<div class="th-tip"><div class="th-label">' + esc(w.tip) + '</div><div>' + esc(b[l]) + '</div></div>';
      case 'ex':
        return '<div class="th-ex"><div class="th-label">' + esc(w.ex) + '</div><div class="th-q">' + esc(b.q[l]) + '</div>' +
          '<details><summary>' + esc(w.sol) + '</summary><ol>' + b.s.map(function (s) { return '<li>' + esc(s[l]) + '</li>'; }).join('') + '</ol></details></div>';
      case 'fig':
        return '<figure class="th-fig">' + (FIGS[b.id] ? FIGS[b.id](l) : '') + '<figcaption>' + esc(b.cap[l]) + '</figcaption></figure>';
      case 'table':
        return '<div class="table-wrap card" style="padding: 4px 16px"><table class="table"><thead><tr>' +
          b.head.map(function (x) { return '<th scope="col">' + esc(tr(x, l)) + '</th>'; }).join('') + '</tr></thead><tbody>' +
          b.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(tr(x, l)) + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div>';
      default:
        return '';
    }
  }

  function render(l) {
    var w = W[l], id = unitId(), u = THEORY[id], idx = ORDER.indexOf(id);
    var th = id.charAt(0);
    var picker = '<div class="col" style="gap: 10px">' +
      PH.pills(CODES.map(function (c) { return { id: c, label: c + ' · ' + THEMES[c][l], on: c === th }; }), w.theme, w.tgroup, 'pickTheme') +
      PH.pills(ORDER.filter(function (k) { return k.charAt(0) === th; }).map(function (k) { return { id: k, label: k + ' · ' + THEORY[k].t[l], on: k === id }; }), w.pick, w.group, 'pickUnit') + '</div>';

    var lists = '<div class="row" style="gap: 16px">' +
      '<div class="card col th-box" style="gap: 8px"><h2 class="card-title">' + esc(w.know) + '</h2><ul class="th-list">' + u.know.map(function (x) { return '<li>' + esc(x[l]) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card col th-box" style="gap: 8px"><h2 class="card-title">' + esc(w.skills) + '</h2><ul class="th-list">' + u.skills.map(function (x) { return '<li>' + esc(x[l]) + '</li>'; }).join('') + '</ul></div></div>';

    var sections = u.sections.map(function (s, i) {
      return '<section class="th-sec card" id="sec-' + esc(s.id) + '">' +
        '<h2 class="th-h"><span class="th-num">' + (i + 1) + '</span>' + esc(s.t[l]) + '</h2>' +
        s.blocks.map(function (b) { return block(b, l, w); }).join('') + '</section>';
    }).join('');

    var nav = '<div class="row" style="gap: 12px; justify-content: space-between">' +
      (idx > 0 ? '<button type="button" class="btn btn-quiet" data-click="pickUnit" data-arg="' + ORDER[idx - 1] + '">← ' + esc(w.prev + ': ' + ORDER[idx - 1]) + '</button>' : '<span></span>') +
      (idx < ORDER.length - 1 ? '<button type="button" class="btn btn-primary" data-click="pickUnit" data-arg="' + ORDER[idx + 1] + '">' + esc(w.next + ': ' + ORDER[idx + 1]) + ' →</button>' : '') + '</div>';

    var toc = '<aside class="split-side th-side"><div class="card col" style="gap: 4px; padding: 20px">' +
      '<div class="eyebrow" style="padding-bottom: 6px">' + esc(w.toc) + '</div>' +
      u.sections.map(function (s, i) { return '<a class="th-toc" href="#sec-' + esc(s.id) + '"><span>' + (i + 1) + '</span>' + esc(s.t[l]) + '</a>'; }).join('') +
      '<div class="row" style="gap: 8px; padding-top: 12px">' +
      '<a class="btn btn-dark" href="lesson.html" data-click="goUnit">' + esc(w.lesson) + '</a>' +
      '<a class="btn btn-primary" href="quiz.html" data-click="goUnit">' + esc(w.quiz) + '</a>' +
      '<a class="btn btn-outline" href="unit.html" data-click="goUnit">' + esc(w.unit) + '</a></div></div></aside>';

    return PH.header('theory') +
      '<main class="wrap page" id="top">' + picker +
      '<div class="col" style="gap: 10px"><div class="crumb">' + esc((l === 'mn' ? 'IB DP Физик  /  Сэдэв ' : 'IB DP Physics  /  Theme ') + th + '. ' + THEMES[th][l]) + '</div>' +
      '<h1 class="page-title">' + esc(w.title + ': ' + id + ' ' + u.t[l]) + '</h1>' +
      (u.hl ? '<div><span class="tag tag-orange">' + esc(w.hl) + '</span></div>' : '') +
      '<p class="lead">' + esc(u.intro[l]) + '</p></div>' + lists +
      '<div class="split"><div class="split-main">' + sections + nav +
      '<p class="muted" style="font-size: 13px; line-height: 1.5">' + esc(SRC[th][l]) + '</p>' +
      '<a href="#top" class="th-top">↑ ' + esc(w.top) + '</a></div>' + toc + '</div></main>';
  }

  function pickUnit(id) {
    chosen = id;
    PH.store.set('physics-unit', id);
    try { window.history.replaceState(null, '', 'theory.html?unit=' + encodeURIComponent(id)); } catch (e) { /* file:// */ }
    app.refresh();
    window.scrollTo(0, 0);
  }

  var app = PH.page({
    title: function (l) { var id = unitId(); return W[l].title + ' · ' + id + ' ' + THEORY[id].t[l]; },
    render: render,
    actions: {
      pickUnit: pickUnit,
      pickTheme: function (c) {
        var first = ORDER.filter(function (k) { return k.charAt(0) === c; })[0];
        if (first) pickUnit(first);
      },
      goUnit: function () { PH.store.set('physics-unit', unitId()); }
    }
  });
})();
