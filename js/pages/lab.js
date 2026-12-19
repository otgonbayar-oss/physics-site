/* Simulation page (Симуляц): projectile launched at an angle, no air resistance. */
(function () {
  'use strict';
  var esc = PH.esc;
  var G = 9.81, K = 5.9, X0 = 40, Y0 = 300; // metres → SVG units, launch point
  var state = { u: 20, th: 40, show45: true };

  function model() {
    var rad = state.th * Math.PI / 180, u = state.u;
    var R = u * u * Math.sin(2 * rad) / G;
    var h = Math.pow(u * Math.sin(rad), 2) / (2 * G);
    var T = 2 * u * Math.sin(rad) / G;
    var arc = function (r, hh) {
      return 'M' + X0 + ' ' + Y0 + ' Q' + (X0 + r * K / 2).toFixed(1) + ' ' + (Y0 - 2 * hh * K).toFixed(1) + ' ' + (X0 + r * K).toFixed(1) + ' ' + Y0;
    };
    return {
      R: R.toFixed(1), h: h.toFixed(1), T: T.toFixed(2),
      path: arc(R, h), ref: arc(u * u / G, u * u / (4 * G)),
      px: (X0 + R * K / 2).toFixed(1), py: (Y0 - h * K).toFixed(1), lx: (X0 + R * K).toFixed(1),
      ax: (X0 + 46 * Math.cos(rad)).toFixed(1), ay: (Y0 - 46 * Math.sin(rad)).toFixed(1)
    };
  }

  function plot(t) {
    var m = model(), ticks = '', labels = '';
    [158, 276, 394, 512].forEach(function (x, i) {
      ticks += '<line x1="' + x + '" y1="300" x2="' + x + '" y2="306"></line>';
      labels += '<text x="' + x + '" y="324" text-anchor="middle">' + (20 * (i + 1)) + '</text>';
    });
    return '<svg role="img" aria-label="' + esc(t.k16) + '" viewBox="0 0 600 340" style="width: 100%; height: auto; display: block">' +
      '<g stroke="#101A3A" stroke-width="1.5"><line x1="20" y1="300" x2="590" y2="300"></line><line x1="40" y1="300" x2="40" y2="20"></line>' + ticks +
      '<line x1="34" y1="182" x2="40" y2="182"></line><line x1="34" y1="64" x2="40" y2="64"></line></g>' +
      '<g font-family="Inter, sans-serif" font-size="13" fill="#4B5675">' + labels +
      '<text x="28" y="186" text-anchor="end">20</text><text x="28" y="68" text-anchor="end">40</text>' +
      '<text x="588" y="324" text-anchor="end" fill="#101A3A">x / ' + esc(t.k17) + '</text>' +
      '<text x="48" y="28" fill="#101A3A">y / ' + esc(t.k17) + '</text></g>' +
      (state.show45 ? '<path d="' + m.ref + '" fill="none" stroke="#8A93AD" stroke-width="2" stroke-dasharray="5 6"></path>' : '') +
      '<line x1="' + m.px + '" y1="' + m.py + '" x2="' + m.px + '" y2="300" stroke="#8A93AD" stroke-width="1.2" stroke-dasharray="4 4"></line>' +
      '<path d="' + m.path + '" fill="none" stroke="#2447D8" stroke-width="3"></path>' +
      '<line x1="40" y1="300" x2="' + m.ax + '" y2="' + m.ay + '" stroke="#C2410C" stroke-width="4" stroke-linecap="round"></line>' +
      '<circle cx="' + m.px + '" cy="' + m.py + '" r="9" fill="#F08C3A" stroke="#C2410C" stroke-width="2"></circle>' +
      '<circle cx="' + m.lx + '" cy="300" r="5" fill="#101A3A"></circle><circle cx="40" cy="300" r="5" fill="#101A3A"></circle>' +
      '</svg>';
  }

  function stats(t) {
    var m = model();
    return '<div class="stat dark"><div class="label">' + esc(t.k21) + '</div><div class="value">' + m.R + ' ' + esc(t.k17) + '</div></div>' +
      '<div class="stat"><div class="label">' + esc(t.k22) + '</div><div class="value">' + m.h + ' ' + esc(t.k17) + '</div></div>' +
      '<div class="stat"><div class="label">' + esc(t.k23) + '</div><div class="value">' + m.T + ' ' + esc(t.k24) + '</div></div>';
  }

  function render(l) {
    var t = I18N.lab[l];
    return PH.header('lab') +
      '<main class="wrap page">' +
      '<div class="col" style="gap: 8px"><div class="crumb">' + esc(t.k8) + '</div>' +
      '<h1 class="page-title">' + esc(t.k9) + '</h1><p class="lead">' + esc(t.k10) + '</p></div>' +
      '<div class="row" style="gap: 24px; align-items: flex-start">' +
      '<div class="card lab-controls"><h2 class="card-title">' + esc(t.k11) + '</h2>' +
      '<div class="col" style="gap: 8px"><label for="spd" class="slider-label"><span>' + esc(t.k12) + '</span><span id="spd-val">' + state.u + ' ' + esc(t.k13) + '</span></label>' +
      '<input id="spd" type="range" min="5" max="30" step="1" value="' + state.u + '" data-input="setU">' +
      '<div class="slider-range" aria-hidden="true"><span>5</span><span>30</span></div></div>' +
      '<div class="col" style="gap: 8px"><label for="ang" class="slider-label"><span>' + esc(t.k14) + '</span><span id="ang-val">' + state.th + '°</span></label>' +
      '<input id="ang" type="range" min="10" max="80" step="1" value="' + state.th + '" data-input="setTh">' +
      '<div class="slider-range" aria-hidden="true"><span>10°</span><span>80°</span></div></div>' +
      '<label class="check"><input id="show45" type="checkbox"' + (state.show45 ? ' checked' : '') + ' data-change="toggle45"> ' + esc(t.k15) + '</label>' +
      '</div>' +
      '<div class="lab-stage"><div class="card" style="padding: 12px"><div id="plot">' + plot(t) + '</div>' +
      '<div class="legend"><span><span style="color: #2447D8; font-weight: 700">—</span> ' + esc(t.k18) + '</span>' +
      '<span><span style="font-weight: 700">- - -</span> ' + esc(t.k19) + '</span>' +
      '<span><span style="color: #9A3A07; font-weight: 700">—</span> ' + esc(t.k20) + '</span></div></div>' +
      '<div id="stats" class="row" style="gap: 12px" aria-live="polite">' + stats(t) + '</div></div>' +
      '<div class="lab-side"><div class="card col" style="gap: 6px"><div class="muted" style="font-size: 14px">' + esc(t.k25) + '</div>' +
      '<div style="font-size: 17px; font-weight: 700; line-height: 1.8">R = u² · sin 2θ / g<br>h = u² · sin² θ / 2g<br>t = 2u · sin θ / g</div></div>' +
      '<div class="task"><div class="task-title">' + esc(t.k26) + '</div><p>' + esc(t.k27) + '</p><p>' + esc(t.k28) + '</p><p>' + esc(t.k29) + '</p>' +
      '<a class="btn btn-dark" style="align-self: flex-start" href="quiz.html">' + esc(t.k30) + '</a></div></div>' +
      '</div></main>';
  }

  // Sliders update only the plot and numbers, so dragging is never interrupted.
  function update() {
    var t = I18N.lab[PH.lang()];
    document.getElementById('plot').innerHTML = plot(t);
    document.getElementById('stats').innerHTML = stats(t);
    document.getElementById('spd-val').textContent = state.u + ' ' + t.k13;
    document.getElementById('ang-val').textContent = state.th + '°';
  }

  PH.page({
    title: function (l) { return I18N.lab[l].k9; },
    render: render,
    actions: {
      setU: function (_, e) { state.u = parseFloat(e.target.value); update(); },
      setTh: function (_, e) { state.th = parseFloat(e.target.value); update(); },
      toggle45: function (_, e) { state.show45 = e.target.checked; update(); }
    }
  });
})();
