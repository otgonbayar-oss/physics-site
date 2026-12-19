/* Shared helpers for every page: language, saved progress, header, and a tiny
   render loop. Pages call PH.page({ render, actions }) and re-render on change. */
(function () {
  'use strict';

  var LANG_KEY = 'physics-lang';

  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };

  function lang() {
    var s = store.get(LANG_KEY);
    return s === 'en' ? 'en' : 'mn';
  }

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // Pick the right language from {mn, en} objects; plain strings pass through.
  function tr(x, l) { return (x && typeof x === 'object') ? x[l || lang()] : x; }

  var LOGO = '<svg aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2447D8" stroke-width="1.6">' +
    '<circle cx="12" cy="12" r="1.8" fill="#2447D8"></circle><ellipse cx="12" cy="12" rx="10" ry="4"></ellipse>' +
    '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"></ellipse>' +
    '<ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"></ellipse></svg>';

  // Pages of the site. "Course" goes to the unit list on the home page and
  // "Theory" opens the lesson page in presentation mode.
  var NAV = [
    { key: 'k1', href: 'index.html#units', id: 'course' },
    { key: 'k2', href: 'unit.html', id: 'unit' },
    { key: 'k3', href: 'lesson.html?mode=slides', id: 'theory' },
    { key: 'k4', href: 'lesson.html', id: 'lesson' },
    { key: 'k5', href: 'lab.html', id: 'lab' },
    { key: 'k6', href: 'quiz.html', id: 'quiz' }
  ];

  function header(active, opts) {
    var t = window.I18N.unit[lang()], mn = lang() === 'mn';
    var nav = NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.id === active ? ' aria-current="page"' : '') + '>' + esc(t[n.key]) + '</a>';
    }).join('');
    var right = opts && opts.login
      ? '<a class="btn btn-outline" href="#start">' + esc(window.I18N.main[lang()].m5) + '</a>'
      : '<div class="avatar" aria-hidden="true">СБ</div>';
    return '<header class="site-header"><div class="wrap">' +
      '<a class="brand" href="index.html">' + LOGO + esc(t.k0) + '</a>' +
      '<nav class="nav" aria-label="' + (mn ? 'Үндсэн цэс' : 'Main menu') + '">' + nav + '</nav>' +
      '<div class="lang" role="group" aria-label="' + esc(t.k7) + '">' +
      '<button type="button" data-click="setLang" data-arg="mn" aria-pressed="' + mn + '">МН</button>' +
      '<button type="button" data-click="setLang" data-arg="en" aria-pressed="' + !mn + '">EN</button>' +
      '</div>' + right + '</div></header>';
  }

  // Mount a page: render() returns HTML for #app; actions are looked up by the
  // data-click / data-change / data-input attributes of the element acted on.
  function page(spec) {
    var root = document.getElementById('app');
    var actions = spec.actions || {};
    actions.setLang = function (l) { store.set(LANG_KEY, l); refresh(); };

    function refresh() {
      var l = lang();
      document.documentElement.lang = l;
      if (spec.title) document.title = spec.title(l);
      // Keep keyboard focus on the same control across re-renders.
      var a = document.activeElement, sel = null;
      if (a && root.contains(a)) {
        if (a.id) sel = '#' + a.id;
        else if (a.getAttribute('data-click')) {
          sel = '[data-click="' + a.getAttribute('data-click') + '"]' +
            (a.hasAttribute('data-arg') ? '[data-arg="' + a.getAttribute('data-arg') + '"]' : '');
        }
      }
      root.innerHTML = spec.render(l);
      if (sel) {
        var again = root.querySelector(sel);
        if (again) again.focus();
      }
      if (spec.after) spec.after(l);
    }

    function bind(type, attr) {
      root.addEventListener(type, function (e) {
        var el = e.target.closest('[' + attr + ']');
        if (!el || !root.contains(el)) return;
        var fn = actions[el.getAttribute(attr)];
        if (!fn) return;
        if (type === 'click' && el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault();
        fn(el.getAttribute('data-arg'), e, el);
      });
    }
    bind('click', 'data-click');
    bind('change', 'data-change');
    bind('input', 'data-input');

    // Another tab changed the language: follow it.
    window.addEventListener('storage', function (e) { if (e.key === LANG_KEY) refresh(); });
    refresh();
    return { refresh: refresh };
  }

  function reducedMotion() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }

  // Unit picker pills shared by the unit, quiz and lesson pages.
  function pills(items, label, groupLabel, action) {
    return '<div class="picker" role="group" aria-label="' + esc(groupLabel) + '">' +
      '<span class="picker-label">' + esc(label) + '</span>' +
      items.map(function (it) {
        return '<button type="button" class="pill" data-click="' + action + '" data-arg="' + esc(it.id) + '" aria-pressed="' + !!it.on + '">' + esc(it.label) + '</button>';
      }).join('') + '</div>';
  }

  window.PH = { store: store, lang: lang, esc: esc, tr: tr, header: header, page: page, pills: pills, reducedMotion: reducedMotion };
})();
