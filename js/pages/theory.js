/* Theory page (Онол): written notes for units A.1–A.5 with definitions,
   formulas, exam tips, worked examples and a few drawn figures.
   Content lives in js/data/theory/A*.js. */
(function () {
  'use strict';
  var esc = PH.esc, tr = PH.tr;
  var ORDER = ['A.1', 'A.2', 'A.3', 'A.4', 'A.5'];
  var THEME = { mn: 'IB DP Физик  /  Сэдэв A. Орон зай, цаг хугацаа, хөдөлгөөн', en: 'IB DP Physics  /  Theme A. Space, time and motion' };
  var W = {
    mn: { title: 'Онол', pick: 'Бүлэг', group: 'Бүлэг сонгох', know: 'Мэдэх ёстой', skills: 'Чадах ёстой', toc: 'Энэ бүлэгт', tip: 'Шалгалтын зөвлөгөө', ex: 'Жишээ бодлого', sol: 'Бодолт', lesson: 'Видео хичээл', quiz: 'Асуултын сан', unit: 'Бүлгийн хуудас', top: 'Дээш буцах', prev: 'Өмнөх бүлэг', next: 'Дараагийн бүлэг', hl: 'Зөвхөн HL', src: 'Эх сурвалж: «Physics — IB Prepared» (Oxford University Press), A.1–A.5 бүлгийн агуулгыг үндэслэн өөрсдийн үгээр товчлон бичив. Бодлогын тоон утгыг өөрчилсөн.' },
    en: { title: 'Theory', pick: 'Unit', group: 'Choose unit', know: 'You must know', skills: 'You should be able to', toc: 'In this unit', tip: 'Exam tip', ex: 'Worked example', sol: 'Solution', lesson: 'Video lessons', quiz: 'Question bank', unit: 'Unit page', top: 'Back to top', prev: 'Previous unit', next: 'Next unit', hl: 'HL only', src: 'Source: summarised in our own words from units A.1–A.5 of "Physics — IB Prepared" (Oxford University Press). Numbers in the examples have been changed.' }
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
      '<text x="' + (x - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="13" fill="' + MUTED + '">' + esc(yl) + '</text>';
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
    var picker = PH.pills(ORDER.map(function (k) { return { id: k, label: k + ' · ' + THEORY[k].t[l], on: k === id }; }), w.pick, w.group, 'pickUnit');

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
      '<div class="col" style="gap: 10px"><div class="crumb">' + esc(THEME[l]) + '</div>' +
      '<h1 class="page-title">' + esc(w.title + ': ' + id + ' ' + u.t[l]) + '</h1>' +
      (u.hl ? '<div><span class="tag tag-orange">' + esc(w.hl) + '</span></div>' : '') +
      '<p class="lead">' + esc(u.intro[l]) + '</p></div>' + lists +
      '<div class="split"><div class="split-main">' + sections + nav +
      '<p class="muted" style="font-size: 13px; line-height: 1.5">' + esc(w.src) + '</p>' +
      '<a href="#top" class="th-top">↑ ' + esc(w.top) + '</a></div>' + toc + '</div></main>';
  }

  var app = PH.page({
    title: function (l) { var id = unitId(); return W[l].title + ' · ' + id + ' ' + THEORY[id].t[l]; },
    render: render,
    actions: {
      pickUnit: function (id) {
        chosen = id;
        PH.store.set('physics-unit', id);
        try { window.history.replaceState(null, '', 'theory.html?unit=' + encodeURIComponent(id)); } catch (e) { /* file:// */ }
        app.refresh();
        window.scrollTo(0, 0);
      },
      goUnit: function () { PH.store.set('physics-unit', unitId()); }
    }
  });
})();
