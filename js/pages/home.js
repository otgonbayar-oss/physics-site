/* Home page (Нүүр хуудас). */
(function () {
  'use strict';
  var esc = PH.esc;

  var ICONS = {
    video: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2447D8" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"></rect><path d="M10 9.5v5l4.5-2.5z" fill="#2447D8"></path></svg>',
    lab: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9A3A07" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6"></path><path d="M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"></path><path d="M7.5 15h9"></path></svg>',
    pencil: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2447D8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"></path><path d="M14 7l3 3"></path></svg>',
    list: '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9A3A07" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6.5l1.5 1.5L8 5"></path><path d="M4 12.5l1.5 1.5L8 11"></path><path d="M4 18.5l1.5 1.5L8 17"></path><path d="M11 6.5h9M11 12.5h9M11 18.5h9"></path></svg>'
  };

  function heroFigure(t) {
    return '<div class="hero-figure">' +
      '<svg role="img" aria-label="' + esc(t.m11) + '" viewBox="0 0 480 320">' +
      '<line x1="50" y1="270" x2="455" y2="270" stroke="#101A3A" stroke-width="1.5"></line>' +
      '<line x1="50" y1="270" x2="50" y2="24" stroke="#101A3A" stroke-width="1.5"></line>' +
      '<path d="M455 270 l-9 -5 v10 z" fill="#101A3A"></path><path d="M50 24 l-5 9 h10 z" fill="#101A3A"></path>' +
      '<path d="M50 270 Q240 -110 430 270" fill="none" stroke="#2447D8" stroke-width="2.5" stroke-dasharray="7 6"></path>' +
      '<line x1="240" y1="80" x2="240" y2="270" stroke="#8A93AD" stroke-width="1.2" stroke-dasharray="4 4"></line>' +
      '<line x1="50" y1="270" x2="88" y2="194" stroke="#C2410C" stroke-width="3"></line>' +
      '<path d="M92 186 l-10 7 l9 5 z" fill="#C2410C"></path>' +
      '<path d="M82 270 A32 32 0 0 0 64 241" fill="none" stroke="#101A3A" stroke-width="1.2"></path>' +
      '<circle cx="240" cy="80" r="11" fill="#F08C3A" stroke="#C2410C" stroke-width="2"></circle>' +
      '<circle cx="50" cy="270" r="5" fill="#101A3A"></circle><circle cx="430" cy="270" r="5" fill="#101A3A"></circle>' +
      '<g font-family="Inter, sans-serif" font-size="15">' +
      '<text x="98" y="196" font-size="16" font-weight="600" fill="#9A3A07">u</text>' +
      '<text x="88" y="258" fill="#101A3A">θ</text>' +
      '<text x="250" y="182" fill="#4B5675">h max</text>' +
      '<text x="208" y="298" fill="#4B5675">' + esc(t.m12) + '</text>' +
      '<text x="460" y="290" fill="#101A3A">x</text><text x="30" y="34" fill="#101A3A">y</text></g>' +
      '</svg>' +
      '<div class="hero-caption"><span>' + esc(t.m13) + '</span><strong>R = u² · sin 2θ / g</strong></div>' +
      '</div>';
  }

  function render(l) {
    var t = I18N.main[l];
    var features = [
      ['lesson.html', 'video', '', t.m1, t.m15],
      ['lab.html', 'lab', ' orange', t.m16, t.m17],
      ['quiz.html', 'pencil', '', t.m3, t.m18],
      ['quiz.html', 'list', ' orange', t.m4, t.m19]
    ].map(function (f) {
      return '<a class="feature" href="' + f[0] + '"><div class="feature-icon' + f[2] + '">' + ICONS[f[1]] + '</div>' +
        '<h3>' + esc(f[3]) + '</h3><p>' + esc(f[4]) + '</p></a>';
    }).join('');

    var steps = [[t.m21, t.m22], [t.m23, t.m24], [t.m25, t.m26], [t.m27, t.m28]].map(function (s, i) {
      return '<div class="step"><div class="step-num">' + (i + 1) + '</div><h3>' + esc(s[0]) + '</h3><p>' + esc(s[1]) + '</p></div>';
    }).join('');

    var units = [[t.m30, t.m31, 'unit.html', 'A.1'], [t.m32, t.m33, 'unit.html', 'A.2'], [t.m34, t.m35, 'unit.html', 'A.3'], [t.m36, t.m37, 'unit.html', 'B.1'], [t.m38, t.m39, 'unit.html', 'B.3']].map(function (u) {
      var title = u[2]
        ? '<a href="' + u[2] + '" data-click="openUnit" data-arg="' + u[3] + '" style="color: inherit">' + esc(u[0]) + '</a>'
        : esc(u[0]);
      return '<div class="unit-card"><h3>' + title + '</h3><p>' + esc(u[1]) + '</p></div>';
    }).join('') + '<div class="unit-card dark"><h3>' + esc(t.m40) + '</h3><p>' + esc(t.m41) + '</p></div>';

    return PH.header('home') +
      '<main>' +
      '<section class="wrap hero">' +
      '<div class="hero-text"><div class="hero-badge">' + esc(t.m6) + '</div>' +
      '<h1>' + esc(t.m7) + '</h1><p class="hero-lead">' + esc(t.m8) + '</p>' +
      '<div class="row" style="gap: 12px">' +
      '<a id="start" class="btn btn-lg btn-primary" href="unit.html">' + esc(t.m9) + '</a>' +
      '<a class="btn btn-lg btn-ghost" href="lab.html">' + esc(t.m10) + '</a></div></div>' +
      heroFigure(t) + '</section>' +
      '<section class="wrap section"><h2 class="section-title">' + esc(t.m14) + '</h2><div class="row" style="gap: 20px">' + features + '</div></section>' +
      '<section class="band"><div class="wrap section"><h2 class="section-title">' + esc(t.m20) + '</h2><div class="row" style="gap: 20px">' + steps + '</div></div></section>' +
      '<section id="units" class="wrap section" style="padding-top: 64px"><h2 class="section-title">' + esc(t.m29) + '</h2><div class="row" style="gap: 20px">' + units + '</div></section>' +
      '<section class="wrap" style="padding-bottom: 64px"><div class="cta"><div class="col" style="flex: 1 1 420px; min-width: 0; gap: 8px">' +
      '<h2>' + esc(t.m42) + '</h2><p>' + esc(t.m43) + '</p></div>' +
      '<a class="btn btn-lg" href="' + (PH.auth.configured && !PH.auth.profile ? 'login.html?mode=up' : 'lesson.html') + '">' + esc(PH.auth.profile ? t.m9 : t.m44) + '</a></div></section>' +
      '</main>' +
      '<footer class="site-footer"><div class="wrap"><span>' + esc(t.m45) + '</span><span>' + esc(t.m46) + '</span></div></footer>';
  }

  PH.page({
    title: function (l) { return I18N.main[l].m0; },
    render: render,
    actions: { openUnit: function (id) { PH.store.set('physics-unit', id); } }
  });
})();
