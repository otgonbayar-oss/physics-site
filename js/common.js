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
  // "Theory" opens the written notes (theory.html).
  var NAV = [
    { key: 'k1', href: 'index.html#units', id: 'course' },
    { key: 'k2', href: 'unit.html', id: 'unit' },
    { key: 'k3', href: 'theory.html', id: 'theory' },
    { key: 'k4', href: 'lesson.html', id: 'lesson' },
    { key: 'k5', href: 'lab.html', id: 'lab' },
    { key: 'k6', href: 'quiz.html', id: 'quiz' }
  ];

  // Signed-in state, filled in by js/auth.js.
  var auth = { configured: false, ready: false, user: null, profile: null, done: {} };
  var ROLE = { admin: { mn: 'Админ', en: 'Admin' }, teacher: { mn: 'Багш', en: 'Teacher' }, student: { mn: 'Сурагч', en: 'Student' } };

  function initials(p) {
    var parts = String(p.full_name || p.email || '?').trim().split(/\s+/);
    return ((parts[0] || '?').charAt(0) + (parts.length > 1 ? parts[1].charAt(0) : '')).toUpperCase();
  }

  function userMenu(mn) {
    var p = auth.profile;
    if (!p && !auth.configured) return ''; // accounts not connected yet
    if (!p) return '<a class="btn btn-outline" href="login.html">' + (mn ? 'Нэвтрэх' : 'Log in') + '</a>';
    var l = mn ? 'mn' : 'en', staff = p.role === 'teacher' || p.role === 'admin';
    return '<details class="user-menu"><summary class="avatar" aria-label="' + (mn ? 'Миний цэс' : 'My menu') + '">' + esc(initials(p)) + '</summary>' +
      '<div class="menu"><div class="menu-head"><strong>' + esc(p.full_name || p.email) + '</strong><span>' + ROLE[p.role][l] + '</span></div>' +
      '<a href="account.html">' + (mn ? 'Миний ахиц' : 'My progress') + '</a>' +
      (staff ? '<a href="teacher.html">' + (mn ? 'Багшийн самбар' : 'Teacher dashboard') + '</a>' : '') +
      (p.role === 'admin' ? '<a href="admin.html">' + (mn ? 'Хэрэглэгчид' : 'Users') + '</a>' : '') +
      '<button type="button" data-click="signOut">' + (mn ? 'Гарах' : 'Sign out') + '</button></div></details>';
  }

  var refreshers = [];
  function refreshAll() { refreshers.forEach(function (f) { f(); }); }

  // Short message at the bottom of the screen, read out by screen readers.
  function notify(msg) {
    var el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    window.clearTimeout(notify.t); notify.t = window.setTimeout(function () { el.classList.remove('show'); }, 5000);
  }

  function header(active) {
    var t = window.I18N.unit[lang()], mn = lang() === 'mn';
    var nav = NAV.map(function (n) {
      return '<a href="' + n.href + '"' + (n.id === active ? ' aria-current="page"' : '') + '>' + esc(t[n.key]) + '</a>';
    }).join('');
    var right = userMenu(mn);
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
    actions.signOut = function () { if (window.PH.signOut) window.PH.signOut(); };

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
    root.addEventListener('submit', function (e) {
      var fn = actions[e.target.getAttribute('data-submit')];
      if (fn) { e.preventDefault(); fn(e.target.getAttribute('data-arg'), e, e.target); }
    });
    refreshers.push(refresh);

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

  // Theme (A, B, …) and unit pills for pages that list units by id like "B.3".
  var THEME_NAMES = {
    A: { mn: 'Орон зай, цаг хугацаа, хөдөлгөөн', en: 'Space, time and motion' },
    B: { mn: 'Бодисын бөөмлөг шинж', en: 'The particulate nature of matter' },
    C: { mn: 'Долгионы шинж', en: 'Wave behaviour' },
    D: { mn: 'Орон', en: 'Fields' },
    E: { mn: 'Цөмийн ба квант физик', en: 'Nuclear and quantum physics' }
  };
  function themePills(ids, current, l) {
    var mn = l === 'mn', th = current.charAt(0);
    var codes = [];
    ids.forEach(function (k) { if (codes.indexOf(k.charAt(0)) < 0) codes.push(k.charAt(0)); });
    if (codes.length < 2) return '';
    return pills(codes.map(function (c) { return { id: c, label: c + (THEME_NAMES[c] ? ' · ' + THEME_NAMES[c][l] : ''), on: c === th }; }),
      mn ? 'Сэдэв' : 'Theme', mn ? 'Сэдэв сонгох' : 'Choose theme', 'pickTheme');
  }
  function themeCrumb(id, l) {
    var th = id.charAt(0);
    return (l === 'mn' ? 'IB DP Физик  /  Сэдэв ' : 'IB DP Physics  /  Theme ') + th + '. ' + (THEME_NAMES[th] ? THEME_NAMES[th][l] : '');
  }

  window.PH = { themePills: themePills, themeCrumb: themeCrumb, THEME_NAMES: THEME_NAMES, auth: auth, ROLE: ROLE, refreshAll: refreshAll, notify: notify, store: store, lang: lang, esc: esc, tr: tr, header: header, page: page, pills: pills, reducedMotion: reducedMotion };
})();
