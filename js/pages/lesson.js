/* Lesson page (Видео хичээл): animated lesson video or presentation slides,
   formulas, a worked example and the unit's lesson list. */
(function () {
  'use strict';
  var esc = PH.esc, tr = PH.tr;
  var U = LESSONS.units, TM = LESSONS.themes, ALL = Object.keys(U), CODES = Object.keys(TM);
  var KINDS = { l: { mn: 'Видео хичээл', en: 'Video lesson' }, p: { mn: 'Туршилт', en: 'Practical' }, a: { mn: 'Үнэлгээ', en: 'Assessment' } };
  var NARRATED = 'https://claude.ai/artifact/5cJameZuGj6U1jK5oegXp6';
  var COMING = { mn: 'Энэ хэсэг удахгүй нэмэгдэнэ.', en: 'This section is coming soon.' };

  var params = new URLSearchParams(window.location.search);
  var state = {
    lesson: null, si: null, tab: 0,
    mode: params.get('mode') === 'slides' ? 'slides' : 'video',
    vkey: null, vt: 0, vstart: false, vplay: false,
    busy: false, // an admin upload is in progress
    uploads: {} // lesson key -> { url, kind, name }, only for this visit
  };
  var timer = null;

  function unitId() {
    var s = PH.store.get('physics-unit');
    return ALL.indexOf(s) >= 0 ? s : ALL[0];
  }

  // Everything the page shows, worked out from the saved unit/lesson and state.
  function ctx(l) {
    var id = unitId(), u = U[id], li = state.lesson;
    if (li === null || !u.det[li]) {
      li = u.featn;
      var sv = (PH.store.get('physics-lesson') || '').split(':');
      if (sv[0] === id && u.det[sv[1]]) li = parseInt(sv[1], 10);
    }
    var deck = null, dkey = '';
    if (id === 'A.1' && SLIDES.a1[li]) { deck = SLIDES.a1[li]; dkey = 'sp_' + li; }
    else if (SLIDES.units[id]) { deck = SLIDES.units[id]; dkey = 'un_' + id.replace('.', ''); }
    var ns = (deck || SLIDES.a1['0']).mn.length;
    var si = typeof state.si === 'number' ? state.si : (u.start ? 2 + li : 0);
    si = Math.max(0, Math.min(si, ns - 1));
    var txt = PH.lessonText(id, li, u.lessons[li].t, u.det[li].intro);
    var cur = Object.assign({}, u.lessons[li], { t: txt.title }), f = Object.assign({}, u.det[li], { intro: txt.intro });
    return { id: id, th: id.charAt(0), u: u, li: li, f: f, cur: cur, deck: deck, dkey: dkey, ns: ns, si: si, lang: l, key: id + ':' + li };
  }

  function frame(c, time) {
    return LessonScene.build({ lang: c.lang, time: time, custom: c.id === 'A.1' && c.li === 0, id: c.id, li: c.li, cur: c.cur, u: c.u, f: c.f });
  }

  /* ---------- video ---------- */

  function sceneHTML(c) {
    var custom = c.id === 'A.1' && c.li === 0, mn = c.lang === 'mn';
    var mine = state.vkey === c.key, on = mine && state.vstart;
    var fr = frame(c, mine ? Math.max(0, state.vt) : 0);
    var prog = on ? (fr.t / fr.DUR * 100).toFixed(1) + '%' : '0%';
    var h = '';
    if (!on) {
      var thumb = c.f.cards.length ? tr(c.f.cards[c.f.cards.length - 1].f, c.lang) : c.cur.t[c.lang];
      h += '<div class="player-cover"><div class="code">' + esc(c.id + (mn ? ' · Хичээл ' : ' · Lesson ') + (c.li + 1)) + '</div>' +
        '<div class="thumb">' + esc(thumb) + '</div></div>';
    } else {
      var o = fr.o, B = fr.B, s = '';
      h += '<div class="player-scene" style="background: ' + (custom ? '#F2C38F' : '#16224A') + '">';
      if (custom) {
        var track = 'M510 337 L810 337 A112 112 0 0 0 810 113 L510 113 A112 112 0 0 0 510 337 Z';
        s = '<path d="' + track + '" fill="#A9CC8A" stroke="#FBEBD5" stroke-width="46"></path>' +
          '<path d="' + track + '" fill="none" stroke="#C4553A" stroke-width="40"></path>' +
          '<line x1="510" y1="316" x2="510" y2="358" stroke="#FBEBD5" stroke-width="5"></line>' +
          '<path d="' + track + '" fill="none" stroke="#2A2440" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + o.dash + '"></path>' +
          '<path d="' + track + '" fill="none" stroke="#F4B400" stroke-width="6" stroke-linecap="round" stroke-dasharray="' + o.dash + '"></path>' +
          '<g opacity="' + o.aop + '"><line x1="510" y1="337" x2="' + o.ax + '" y2="' + o.ay + '" stroke="#FBEBD5" stroke-width="11" stroke-linecap="round"></line>' +
          '<line x1="510" y1="337" x2="' + o.ax + '" y2="' + o.ay + '" stroke="#1E7FA6" stroke-width="6" stroke-linecap="round"></line>' +
          '<polygon points="' + o.head + '" fill="#1E7FA6" stroke="#FBEBD5" stroke-width="2"></polygon></g>' +
          '<circle cx="510" cy="337" r="21" fill="none" stroke="#1E7FA6" stroke-width="5" opacity="' + o.rop + '"></circle>' +
          '<circle cx="' + o.bx + '" cy="' + o.by + '" r="11" fill="#FFE9B8" stroke="#2A2440" stroke-width="3"></circle>';
      } else {
        ['#FFFFFF', '#FFD166', '#8FA5FF', '#FF8A70', '#7BD389', '#C9D2F0'].forEach(function (col, i) {
          if (B['g' + i]) s += '<path d="' + B['g' + i] + '" fill="' + col + '" opacity="0.3"></path>';
          if (B['f' + i]) s += '<path d="' + B['f' + i] + '" fill="' + col + '"></path>';
          if (B['d' + i]) s += '<path d="' + B['d' + i] + '" fill="none" stroke="' + col + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.4"></path>';
          if (B['s' + i]) s += '<path d="' + B['s' + i] + '" fill="none" stroke="' + col + '" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"></path>';
        });
        if (B.da) s += '<path d="' + B.da + '" fill="none" stroke="#C9D2F0" stroke-width="2.5" stroke-dasharray="7 7"></path>';
        fr.TX.forEach(function (x) {
          s += '<text x="' + x.x + '" y="' + x.y + '" fill="' + x.c + '" font-size="20" font-weight="700" font-family="Inter, sans-serif">' + esc(x.t) + '</text>';
        });
      }
      h += '<svg aria-hidden="true" viewBox="0 0 960 540" preserveAspectRatio="xMidYMid slice">' + s + '</svg>';
      h += '<div class="player-lines" style="width: ' + (custom ? '33%' : '44%') + '">' + fr.lines.map(function (x) {
        return '<div style="font-size: ' + x.fs + '; font-weight: ' + x.fw + '; margin-top: ' + x.mt + '; color: ' + x.c + '; opacity: ' + x.op + '">' + esc(x.x) + '</div>';
      }).join('') + '</div>';
      if (fr.cap) {
        h += '<div class="player-cap" aria-live="polite" style="background: ' + (custom ? '#101A3A' : '#FFFFFF') + '; color: ' + (custom ? '#FFFFFF' : '#101A3A') + '">' + esc(fr.cap) + '</div>';
      }
      h += '</div>';
    }
    h += '<div class="player-bar"><div class="track" aria-hidden="true"><div style="width: ' + prog + '"></div></div><span>1.0×</span><span>' + esc(I18N.lesson[c.lang].k15) + '</span></div>';
    return h;
  }

  var PLUS = '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2447D8" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"></path></svg>';
  function isAdmin() { return !!PH.auth.profile && PH.auth.profile.role === 'admin'; }

  // Admin controls under the player or the slides: files are saved for everyone.
  function adminBar(c, kind, saved) {
    var mn = c.lang === 'mn', video = kind === 'video';
    var add = video ? (mn ? 'Видео эсвэл зураг оруулах' : 'Upload video or photo') : (mn ? 'Презентац оруулах (PPT, PDF)' : 'Upload presentation (PPT, PDF)');
    var swap = video ? (mn ? 'Бичлэгийг солих' : 'Replace the video') : (mn ? 'Презентацыг солих' : 'Replace the presentation');
    var note = state.busy ? (mn ? 'Хуулж байна… Хуудсаа бүү хаагаарай.' : 'Uploading… Please keep this page open.')
      : saved ? (mn ? 'Хадгалагдсан файл: ' : 'Saved file: ') + saved.name + (mn ? ' · бүх хэрэглэгчид харагдана.' : ' · visible to everyone.')
      : (mn ? 'Оруулсан файл хадгалагдаж, бүх хэрэглэгчид харагдана. 50 MB хүртэл.' : 'The file is saved and shown to everyone. Up to 50 MB.');
    return '<div class="row" style="align-items: center; gap: 10px 14px">' +
      '<label class="upload">' + PLUS + '<span>' + (saved ? swap : add) + '</span><input type="file" accept="' + (video ? 'video/*,image/*' : '.pptx,.ppt,.ppsx,.pps,.pdf,application/pdf,image/*') + '" data-change="saveMedia" data-arg="' + kind + '"' + (state.busy ? ' disabled' : '') + '></label>' +
      (saved ? '<button type="button" class="btn btn-quiet" data-click="removeMedia" data-arg="' + kind + '"' + (state.busy ? ' disabled' : '') + '>' + (mn ? 'Устгах' : 'Delete') + '</button>' : '') +
      '<span role="status" style="flex: 1 1 240px; font-size: 13px" class="muted">' + esc(note) + '</span></div>';
  }

  function videoHTML(c, t) {
    var mn = c.lang === 'mn', saved = PH.media(c.id, c.li, 'video'), local = state.uploads[c.key];
    // A file the admin saved wins; otherwise a file picked just for this visit.
    var up = saved ? { url: saved.url, kind: saved.mime.indexOf('image') === 0 ? 'image' : 'video', name: saved.name } : local;
    var playing = state.vkey === c.key && state.vstart && state.vplay && !up;
    var h = '<div class="player"><div id="scene">' + sceneHTML(c) + '</div>';
    if (!playing && !up) h += '<button type="button" class="play-btn" data-click="play" aria-label="' + esc(t.k14) + '"><svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#2447D8"></path></svg></button>';
    if (playing) h += '<button type="button" class="pause-btn" data-click="pause" aria-label="' + (mn ? 'Түр зогсоох' : 'Pause') + '"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="#FFFFFF"></path></svg></button>';
    if (up && up.kind === 'video') h += '<video class="player-media" src="' + esc(up.url) + '" controls playsinline preload="metadata"></video>';
    if (up && up.kind === 'image') h += '<img class="player-media" src="' + esc(up.url) + '" alt="' + esc(up.name) + '">';
    h += '</div>';
    if (isAdmin()) h += adminBar(c, 'video', saved);
    else if (!saved) {
      h += '<div class="row" style="align-items: center; gap: 10px 14px">' +
        '<label class="upload">' + PLUS + '<span>' + (mn ? 'Видео эсвэл зураг нэмэх' : 'Add video or photo') + '</span><input type="file" accept="video/*,image/*" data-change="upload"></label>' +
        (local ? '<button type="button" class="btn btn-quiet" data-click="removeUpload">' + (mn ? 'Нэмснийг хасах' : 'Remove it') + '</button>' : '') +
        '<span style="flex: 1 1 240px; font-size: 13px" class="muted">' + esc(local ? (mn ? 'Нэмсэн файл: ' : 'Added file: ') + local.name : (mn ? 'Өөрийн бичсэн хичээлийн бичлэгийг энэ хичээлд нэмнэ. Зөвхөн танд, энэ удаа харагдана.' : 'Add your own recording to this lesson. Only you see it, for this visit.')) + '</span></div>';
    }
    if (c.id === 'A.1' && c.li === 0) {
      h += '<a href="' + NARRATED + '" target="_blank" rel="noopener" style="align-self: flex-start; display: flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">' +
        (mn ? 'Англи өгүүлэмж, хөгжимтэй хувилбарыг шинэ цонхонд нээх' : 'Open the narrated version with music in a new tab') + '</a>';
    }
    return h;
  }

  /* ---------- slides ---------- */

  // A presentation file the admin saved for this lesson.
  function savedSlidesHTML(c, m) {
    var mn = c.lang === 'mn', open = mn ? 'Презентацыг шинэ цонхонд нээх' : 'Open the presentation in a new tab';
    var link = '<a href="' + esc(m.url) + '" target="_blank" rel="noopener" style="align-self: flex-start; display: flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">' + open + '</a>';
    if (m.mime.indexOf('image') === 0) return '<div class="slide-frame"><img src="' + esc(m.url) + '" alt="' + esc(m.name) + '"></div>';
    // PowerPoint: shown through Microsoft's free online viewer, which reads the public file link.
    if (/\.(pptx?|ppsx?)$/i.test(m.path) || /powerpoint|presentationml/i.test(m.mime)) {
      var office = 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(m.url);
      return '<div class="slide-frame ppt"><iframe src="' + esc(office) + '" title="' + esc(m.name) + '" allowfullscreen></iframe></div>' +
        '<div class="row" style="gap: 6px 20px">' + link.replace(esc(m.url), esc(office)) +
        '<a href="' + esc(m.url) + '" download style="display: flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">' + (mn ? 'Файлыг татаж авах' : 'Download the file') + '</a></div>';
    }
    if (m.mime === 'application/pdf') {
      return '<div class="slide-frame pdf"><iframe src="' + esc(m.url) + '#view=FitH" title="' + esc(m.name) + '"></iframe></div>' + link;
    }
    return '<div class="no-slides"><div style="font-family: var(--display); font-weight: 700; font-size: 22px">' + esc(m.name) + '</div>' +
      '<div class="muted" style="font-size: 15px">' + (mn ? 'Энэ төрлийн файлыг хуудсан дээр шууд үзүүлэх боломжгүй. Татаж аваад нээнэ үү.' : 'This file type cannot be shown on the page. Download it to open.') + '</div>' +
      '<a class="btn btn-primary" href="' + esc(m.url) + '" target="_blank" rel="noopener">' + (mn ? 'Татаж авах' : 'Download') + '</a></div>';
  }

  function slidesHTML(c, t) {
    var saved = PH.media(c.id, c.li, 'slides');
    return (saved ? savedSlidesHTML(c, saved) : builtInSlidesHTML(c, t)) + (isAdmin() ? adminBar(c, 'slides', saved) : '');
  }

  function builtInSlidesHTML(c, t) {
    if (!c.deck) {
      return '<div class="no-slides"><div style="font-family: var(--display); font-weight: 700; font-size: 22px">' + esc(t.k19) + '</div><div class="muted" style="font-size: 15px">' + esc(t.k20) + '</div></div>';
    }
    var sc = c.deck[c.lang][c.si], mn = c.lang === 'mn';
    // Slide pictures are optional: put the design's exported slide strips in
    // assets/slides/ (see README). Without them each slide is drawn from its title.
    var img = 'assets/slides/' + c.dkey + '_' + c.lang + '.jpg';
    return '<div class="col" style="gap: 12px">' +
      '<div class="row" style="align-items: center; justify-content: space-between; gap: 12px">' +
      '<div style="font-size: 16px; font-weight: 600" aria-live="polite">' + (c.si + 1) + ' / ' + c.ns + ' · ' + esc(sc.t) + '</div>' +
      '<div class="row" style="gap: 10px"><button type="button" class="btn btn-md btn-quiet" data-click="prevSlide">' + esc(t.k16) + '</button>' +
      '<button type="button" class="btn btn-md btn-primary" data-click="nextSlide">' + esc(t.k17) + '</button></div></div>' +
      '<div class="bar" aria-hidden="true"><div style="width: ' + Math.round((c.si + 1) / c.ns * 100) + '%"></div></div>' +
      '<div class="slide-frame">' +
      '<div class="slide-html"><div class="s-kicker">' + esc(c.id + ' ' + c.u.t[c.lang]) + '</div><div class="s-rule"></div>' +
      '<div class="s-title">' + esc(sc.t) + '</div>' +
      '<div class="s-foot"><span>' + esc(I18N.lesson[c.lang].k0) + '</span><span>' + (mn ? 'Слайд ' : 'Slide ') + (c.si + 1) + ' / ' + c.ns + '</span></div></div>' +
      '<img src="' + img + '" alt="' + esc(sc.t) + '" style="position: relative; transform: translateY(-' + (c.si / c.ns * 100).toFixed(4) + '%)" onerror="this.remove()">' +
      '</div></div>' +
      '<div class="card col" style="gap: 6px"><div class="eyebrow">' + esc(t.k18) + '</div><div style="font-size: 15px; line-height: 1.55">' + esc(sc.n || '—') + '</div></div>';
  }

  /* ---------- page ---------- */

  function render(l) {
    var t = I18N.lesson[l], mn = l === 'mn', c = ctx(l), u = c.u, f = c.f, n = u.lessons.length;
    var isDone = PH.isDone(c.id, c.li), doneN = PH.doneCount(c.id);
    var mark = PH.auth.profile
      ? '<button type="button" class="btn ' + (isDone ? 'btn-dark' : 'btn-quiet') + '" data-click="toggleDone" aria-pressed="' + isDone + '">' + (isDone ? (mn ? '✓ Дууссан' : '✓ Done') : (mn ? 'Дууссан гэж тэмдэглэх' : 'Mark as done')) + '</button>'
      : '';
    var sty = function (on) { return on; };

    var themes = PH.pills(CODES.map(function (code) { return { id: code, label: code + ' · ' + TM[code].t[l], on: sty(code === c.th) }; }), t.k9, t.k8, 'pickTheme');
    var units = PH.pills(TM[c.th].ids.map(function (k) { return { id: k, label: k, on: k === c.id }; }), t.k2, t.k10, 'pickUnit');
    var crumb = (mn ? 'Сэдэв ' : 'Theme ') + c.th + '  /  ' + c.id + ' ' + u.t[l] + (mn ? '  /  Хичээл ' : '  /  Lesson ') + (c.li + 1);

    var seg = '<div class="seg" role="group" aria-label="' + esc(t.k11) + '">' +
      '<button type="button" data-click="setMode" data-arg="video" aria-pressed="' + (state.mode === 'video') + '">' + esc(t.k12) + '</button>' +
      '<button type="button" data-click="setMode" data-arg="slides" aria-pressed="' + (state.mode === 'slides') + '">' + esc(t.k13) + '</button></div>';

    var tabs = [t.k21, t.k22, t.k23, t.k24].map(function (name, i) {
      return '<button type="button" role="tab" data-click="setTab" data-arg="' + i + '" aria-selected="' + (state.tab === i) + '">' + esc(name) + '</button>';
    }).join('');

    var tabBody;
    if (state.tab === 0) {
      tabBody = '<div class="row" style="gap: 16px">' + f.cards.map(function (cd) {
        return '<div class="formula-card"><div class="l">' + esc(cd.l[l]) + '</div><div class="f">' + esc(tr(cd.f, l)) + '</div></div>';
      }).join('') + '</div>';
      if (f.exq) {
        tabBody += '<div class="card col" style="gap: 10px"><div class="eyebrow">' + esc(t.k25) + '</div>' +
          '<div style="font-size: 17px; font-weight: 600; line-height: 1.45">' + esc(f.exq[l]) + '</div>' +
          '<div class="col" style="gap: 4px">' + (f.exs || []).map(function (s) { return '<div style="font-size: 16px; line-height: 1.5">' + esc(s[l]) + '</div>'; }).join('') + '</div>' +
          (f.hw ? '<div class="muted" style="font-size: 14px">' + esc(f.hw[l]) + '</div>' : '') + '</div>';
      }
    } else {
      tabBody = '<div class="card muted" style="font-size: 15px">' + esc(COMING[l]) + '</div>';
    }

    var next = '<div class="row" style="gap: 16px">' +
      (u.sim ? '<a class="next-card" href="lab.html" style="background: var(--orange-soft)"><div class="k" style="color: var(--orange-ink)">' + esc(t.k26) + '</div><div class="v">' + esc(t.k27) + '</div></a>' : '') +
      '<a class="next-card" href="' + (u.quiz ? 'quiz.html' : (c.th === 'A' || c.th === 'B') ? 'theory.html' : 'lesson.html?mode=slides') + '" data-click="goNext" style="background: var(--blue-soft)">' +
      '<div class="k" style="color: var(--blue-dark)">' + esc(u.quiz ? (mn ? 'Дараагийн алхам · Асуултын сан' : 'Next step · Question bank') : (mn ? 'Дараагийн алхам · Онол' : 'Next step · Theory')) + '</div>' +
      '<div class="v">' + esc(u.quiz ? (mn ? c.id + '-ийн асуултуудыг бодох' : 'Practise ' + c.id + ' questions') : (mn ? c.id + '-ийн онолыг бүтнээр унших' : 'Read the full theory for ' + c.id)) + '</div></a></div>';

    var items = u.lessons.map(function (r, i) {
      var done = PH.isDone(c.id, i), now = i === c.li, has = !!u.det[i], rt = PH.lessonText(c.id, i, r.t).title;
      var inner = '<div class="dot' + (done ? ' done' : now ? ' now' : '') + '">' + (done ? '✓' : (i + 1)) + '</div>' +
        '<div class="col" style="flex: 1 1 auto; min-width: 0; gap: 2px"><div class="t">' + esc(rt[l]) + '</div>' +
        '<div class="s' + (has && !now ? ' open' : '') + '">' + esc(now ? (mn ? 'Одоо үзэж байна' : 'Watching now') : has ? (mn ? 'Нээх · видео, презентац' : 'Open · video, presentation') : KINDS[r.k][l]) + '</div></div>';
      return has
        ? '<button type="button" class="lesson-item' + (now ? ' now' : '') + '" data-click="pickLesson" data-arg="' + i + '" aria-pressed="' + now + '">' + inner + '</button>'
        : '<div class="lesson-item' + (now ? ' now' : '') + '">' + inner + '</div>';
    }).join('');

    var progText = (PH.auth.configured && !PH.auth.profile) ? (mn ? 'Ахицаа хадгалахын тулд нэвтэрнэ үү' : 'Log in to save your progress')
      : mn ? (n + ' хичээлийн ' + doneN + ' нь дууссан') : (doneN + ' of ' + n + ' lessons done');

    return PH.header('lesson') +
      '<main class="wrap page">' +
      '<div class="col" style="gap: 10px">' + themes + units + '</div>' +
      '<div class="crumb">' + esc(crumb) + '</div>' +
      '<div class="split"><div class="split-main"><div class="row" style="gap: 10px; align-items: center; justify-content: space-between">' + seg + mark + '</div>' +
      (state.mode === 'video' ? videoHTML(c, t) : slidesHTML(c, t)) +
      '<div class="col" style="gap: 10px"><h1 class="page-title">' + esc(c.cur.t[l]) + '</h1><p class="lead">' + esc(f.intro[l]) + '</p></div>' +
      '<div class="tabs" role="tablist">' + tabs + '</div>' + tabBody + next + '</div>' +
      '<aside class="split-side card" style="padding: 20px; gap: 8px">' +
      '<div class="col" style="gap: 8px; padding-bottom: 6px">' +
      '<a href="' + (u.quiz ? 'unit.html' : (c.th === 'A' || c.th === 'B') ? 'theory.html' : 'lesson.html?mode=slides') + '" data-click="goNext" style="font-family: var(--display); font-weight: 700; font-size: 19px; line-height: 1.3; text-decoration: none; color: var(--ink); min-height: 44px; display: flex; align-items: center">' + esc(c.id + ' ' + u.t[l]) + '</a>' +
      '<div class="bar" aria-hidden="true"><div style="width: ' + Math.round(doneN / n * 100) + '%"></div></div>' +
      '<div class="muted" style="font-size: 14px">' + esc(progText) + '</div></div>' + items + '</aside></div></main>';
  }

  function stop() { if (timer) { window.clearTimeout(timer); timer = null; } }
  function resetVideo() { stop(); state.vstart = false; state.vplay = false; state.vt = 0; }

  PH.loadContent(['overrides', 'media']);

  var app = PH.page({
    title: function (l) { var c = ctx(l); return c.cur.t[l] + ' · ' + I18N.lesson[l].k0; },
    render: render,
    actions: {
      pickTheme: function (code) { PH.store.set('physics-unit', TM[code].ids[0]); state.lesson = null; state.si = null; resetVideo(); app.refresh(); },
      pickUnit: function (id) { PH.store.set('physics-unit', id); state.lesson = null; state.si = null; resetVideo(); app.refresh(); },
      pickLesson: function (i) {
        PH.store.set('physics-lesson', unitId() + ':' + i);
        state.lesson = parseInt(i, 10); state.si = null; resetVideo(); app.refresh();
      },
      setMode: function (m) { if (m !== 'video') { stop(); state.vplay = false; } state.mode = m; app.refresh(); },
      setTab: function (i) { state.tab = parseInt(i, 10); app.refresh(); },
      prevSlide: function () { var c = ctx(PH.lang()); state.si = (c.si + c.ns - 1) % c.ns; app.refresh(); },
      nextSlide: function () { var c = ctx(PH.lang()); state.si = (c.si + 1) % c.ns; app.refresh(); },
      goNext: function () { PH.store.set('physics-theory', unitId()); },
      play: function () {
        var c = ctx(PH.lang()), dur = frame(c, 0).DUR;
        var from = (state.vkey === c.key && state.vt < dur) ? state.vt : 0;
        stop();
        state.vkey = c.key; state.vstart = true;
        if (PH.reducedMotion()) { // show the finished frame, no motion
          state.vt = (c.id === 'A.1' && c.li === 0) ? 26 : dur; state.vplay = false; app.refresh(); return;
        }
        state.vplay = true; state.vt = from; app.refresh();
        var t0 = Date.now() - from * 1000, step = (c.id === 'A.1' && c.li === 0) ? 50 : 100;
        var tick = function () {
          var now = (Date.now() - t0) / 1000, el = document.getElementById('scene');
          if (now >= dur) { state.vt = dur; state.vplay = false; timer = null; app.refresh(); PH.markLesson(c.id, c.li, true); return; }
          state.vt = now;
          if (el) el.innerHTML = sceneHTML(ctx(PH.lang())); // only the picture changes
          timer = window.setTimeout(tick, step);
        };
        timer = window.setTimeout(tick, 50);
      },
      toggleDone: function () { var c = ctx(PH.lang()); PH.markLesson(c.id, c.li, !PH.isDone(c.id, c.li)); },
      pause: function () { stop(); state.vplay = false; app.refresh(); },
      upload: function (_, e) {
        var fl = e.target.files && e.target.files[0];
        if (!fl) return;
        var key = ctx(PH.lang()).key;
        stop(); state.vplay = false;
        state.uploads[key] = { url: URL.createObjectURL(fl), kind: (fl.type || '').indexOf('image') === 0 ? 'image' : 'video', name: fl.name || '' };
        app.refresh();
      },
      saveMedia: function (kind, e) {
        var fl = e.target.files && e.target.files[0], c = ctx(PH.lang());
        if (!fl || state.busy) return;
        stop(); state.vplay = false; state.busy = true; app.refresh();
        PH.saveMedia(c.id, c.li, kind, fl).then(function (ok) {
          state.busy = false; app.refresh();
          if (ok) PH.notify(PH.lang() === 'mn' ? 'Хадгалагдлаа. Одоо бүх хэрэглэгчид харагдана.' : 'Saved. Everyone can see it now.');
        });
      },
      removeMedia: function (kind) {
        var c = ctx(PH.lang());
        if (!window.confirm(PH.lang() === 'mn' ? 'Хадгалсан файлыг устгах уу? Бүх хэрэглэгчээс алга болно.' : 'Delete the saved file? It disappears for everyone.')) return;
        PH.removeMedia(c.id, c.li, kind).then(function (ok) { if (ok) PH.notify(PH.lang() === 'mn' ? 'Устгагдлаа.' : 'Deleted.'); });
      },
      removeUpload: function () {
        var key = ctx(PH.lang()).key, up = state.uploads[key];
        if (up) URL.revokeObjectURL(up.url);
        delete state.uploads[key]; app.refresh();
      }
    }
  });
})();
