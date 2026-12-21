/* Unit page (Бүлэг): lessons of one unit, key equations, practicals, resources. */
(function () {
  'use strict';
  var esc = PH.esc, tr = PH.tr;
  var ORDER = ['A.1', 'A.2', 'A.3', 'A.4', 'A.5'];
  var THEME = { mn: 'IB DP Физик  /  Сэдэв A. Орон зай, цаг хугацаа, хөдөлгөөн', en: 'IB DP Physics  /  Theme A. Space, time and motion' };
  var KIND = { l: { mn: 'Хичээл', en: 'Lesson' }, p: { mn: 'Туршилт', en: 'Practical' }, a: { mn: 'Үнэлгээ', en: 'Assessment' } };
  var PAGE = { 'Lesson.dc.html': 'lesson.html', 'Lab.dc.html': 'lab.html', 'Quiz.dc.html': 'quiz.html' };

  function unitId() {
    var s = PH.store.get('physics-unit');
    return ORDER.indexOf(s) >= 0 ? s : ORDER[0];
  }

  function render(l) {
    var t = I18N.unit[l], mn = l === 'mn';
    var id = unitId(), u = UNITS[id], n = u.lessons.length;

    var picker = PH.pills(ORDER.map(function (k) { return { id: k, label: k, on: k === id }; }), t.k2, t.k8, 'pickUnit');

    var rows = u.lessons.map(function (r, i) {
      var done = PH.isDone(id, i), now = i === u.feat.n, title = PH.lessonText(id, i, r.t).title;
      return '<a class="lesson-row' + (now ? ' now' : '') + '" href="' + (PAGE[r.href] || 'lesson.html') + '" data-click="openLesson" data-arg="' + i + '"' + (now ? ' aria-current="step"' : '') + '>' +
        '<div class="dot' + (done ? ' done' : now ? ' now' : '') + '">' + (done ? '✓' : (i + 1)) + '</div>' +
        '<div class="info"><div class="title">' + esc(title[l]) + '</div><div class="desc">' + esc(r.d[l]) + '</div></div>' +
        '<div class="formula">' + esc(r.f[l]) + '</div>' +
        '<span class="kind kind-' + r.k + '">' + esc(KIND[r.k][l]) + '</span>' +
        '<span class="week">' + esc(r.w[l]) + '</span></a>';
    }).join('');

    var doneN = PH.doneCount(id);
    var progText = (PH.auth.configured && !PH.auth.profile) ? (mn ? 'Ахицаа хадгалахын тулд нэвтэрнэ үү' : 'Log in to save your progress')
      : mn ? (n + ' хичээлийн ' + doneN + ' нь дууссан') : (doneN + ' of ' + n + ' lessons done');

    var side =
      '<div class="card-dark col" style="gap: 6px"><h2 class="card-title" style="padding-bottom: 6px">' + esc(t.k11) + '</h2>' +
      u.eq.map(function (e) { return '<div class="eq">' + esc(e) + '</div>'; }).join('') +
      '<div style="font-size: 14px; color: var(--on-dark); padding-top: 6px">' + esc(t.k12) + '</div></div>' +
      '<div class="card col" style="gap: 12px"><h2 class="card-title">' + esc(t.k13) + '</h2>' +
      u.pr.map(function (p) {
        return '<div class="col" style="gap: 4px"><div style="font-size: 15px; font-weight: 600">' + esc(p.t[l]) + '</div>' +
          '<div style="font-size: 14px; line-height: 1.45" class="muted">' + esc(p.d[l]) + '</div></div>';
      }).join('') + '</div>' +
      '<div class="card col" style="gap: 6px"><h2 class="card-title" style="padding-bottom: 4px">' + esc(t.k14) + '</h2>' +
      u.res.map(function (x) { return '<div style="font-size: 14px; line-height: 1.5" class="muted">' + esc(tr(x, l)) + '</div>'; }).join('') +
      '<div class="row" style="gap: 8px; padding-top: 8px">' +
      '<a class="btn btn-dark" href="lesson.html?mode=slides">' + esc(t.k3) + '</a>' +
      '<a class="btn btn-primary" href="quiz.html">' + esc(t.k6) + '</a>' +
      (u.sim ? '<a class="btn btn-outline" href="lab.html">' + esc(t.k15) + '</a>' : '') +
      '</div></div>';

    return PH.header('unit') +
      '<main class="wrap page">' + picker +
      '<div class="col" style="gap: 10px"><div class="crumb">' + esc(THEME[l]) + '</div>' +
      '<h1 class="page-title">' + esc(id + ' ' + u.t[l] + (u.hl ? ' · HL' : '')) + '</h1>' +
      '<p class="lead">' + esc(u.intro[l]) + '</p>' +
      '<div class="row" style="gap: 8px">' + u.chips.map(function (c) { return '<span class="tag">' + esc(c[l]) + '</span>'; }).join('') + '</div></div>' +
      '<div class="split">' +
      '<section class="split-main" style="gap: 10px">' +
      '<div class="row" style="align-items: center; justify-content: space-between; gap: 12px; padding-bottom: 4px">' +
      '<h2 class="card-title">' + esc(t.k10) + '</h2>' +
      '<div class="progress-line"><span>' + esc(progText) + '</span><div class="bar" aria-hidden="true"><div style="width: ' + Math.round(doneN / n * 100) + '%"></div></div></div></div>' +
      rows + '</section>' +
      '<aside class="split-side">' + side + '</aside></div></main>';
  }

  PH.loadContent(['overrides']);

  var app = PH.page({
    title: function (l) { return unitId() + ' ' + UNITS[unitId()].t[l]; },
    render: render,
    actions: {
      pickUnit: function (id) { PH.store.set('physics-unit', id); app.refresh(); },
      openLesson: function (i) { PH.store.set('physics-lesson', unitId() + ':' + i); }
    }
  });
})();
