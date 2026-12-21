/* Teacher dashboard (Багшийн самбар): class results, question editor, lesson text editor. */
(function () {
  'use strict';
  var esc = PH.esc, U = LESSONS.units;
  var QUIZ_UNITS = ['A.1', 'A.2', 'A.3', 'A.4', 'A.5', 'B.1', 'B.2', 'B.3', 'B.4', 'B.5', 'C.1', 'C.2', 'C.3', 'C.4', 'C.5', 'D.1', 'D.2', 'D.3', 'D.4', 'E.1', 'E.2', 'E.3', 'E.4', 'E.5'], LETTERS = ['A', 'B', 'C', 'D'];
  var state = { tab: 'results', unit: '', rows: null, asked: false, editing: null, qUnit: 'A.1', lUnit: 'A.1', lLesson: 0 };

  var T = {
    mn: { title: 'Багшийн самбар', no: 'Энэ хуудсыг зөвхөн багш, админ харна.', load: 'Ачаалж байна…',
      results: 'Ангийн дүн', questions: 'Асуулт', lessons: 'Хичээлийн мэдээлэл', all: 'Бүгд', unit: 'Бүлэг', pickUnit: 'Бүлэг сонгох',
      name: 'Нэр', email: 'И-мэйл', role: 'Үүрэг', done: 'Дууссан хичээл', answered: 'Хариулсан', correct: 'Зөв', score: 'Хувь', last: 'Сүүлд идэвхтэй', nobody: 'Одоогоор хэрэглэгч алга.',
      builtIn: 'Сайтад анхнаасаа байгаа асуултууд энд харагдахгүй. Доорх нь багш нарын нэмсэн асуултууд бөгөөд асуултын санд тэдгээрийн ард гарна.',
      noQ: 'Энэ бүлэгт нэмсэн асуулт алга.', add: 'Шинэ асуулт нэмэх', edit: 'Засах', del: 'Устгах', editing: 'Асуулт засах', cancel: 'Болих', save: 'Хадгалах',
      topic: 'Сэдэв (шошго)', q: 'Асуулт', opt: 'Хариулт', right: 'Зөв хариулт', ex: 'Тайлбар', mnL: 'монгол', enL: 'англи (заавал биш)',
      enNote: 'Англи талбарыг хоосон орхивол англи хувилбарт монгол бичвэр харагдана.', saved: 'Хадгалагдлаа.', deleted: 'Устгагдлаа.', askDel: 'Энэ асуултыг устгах уу?',
      lesson: 'Хичээл', ltitle: 'Гарчиг', lintro: 'Танилцуулга', reset: 'Анхны бичвэрт буцаах', lNote: 'Энд зассан гарчиг, танилцуулга хичээлийн хуудсан дээр харагдана.', resetDone: 'Анхны бичвэр сэргээгдлээ.' },
    en: { title: 'Teacher dashboard', no: 'Only teachers and admins can see this page.', load: 'Loading…',
      results: 'Class results', questions: 'Questions', lessons: 'Lesson text', all: 'All', unit: 'Unit', pickUnit: 'Choose unit',
      name: 'Name', email: 'Email', role: 'Role', done: 'Lessons done', answered: 'Answered', correct: 'Correct', score: 'Score', last: 'Last active', nobody: 'No users yet.',
      builtIn: 'Questions that ship with the site are not listed here. These are the questions teachers added; they appear after the built-in ones in the question bank.',
      noQ: 'No added questions in this unit.', add: 'Add a question', edit: 'Edit', del: 'Delete', editing: 'Edit question', cancel: 'Cancel', save: 'Save',
      topic: 'Topic (tag)', q: 'Question', opt: 'Option', right: 'Correct answer', ex: 'Explanation', mnL: 'Mongolian', enL: 'English (optional)',
      enNote: 'If an English field is left empty, the Mongolian text is shown in the English version.', saved: 'Saved.', deleted: 'Deleted.', askDel: 'Delete this question?',
      lesson: 'Lesson', ltitle: 'Title', lintro: 'Introduction', reset: 'Restore the original text', lNote: 'The title and introduction you edit here are shown on the lesson page.', resetDone: 'Original text restored.' }
  };

  function loadResults() {
    state.rows = null;
    PH.sb.rpc('class_summary', { p_unit: state.unit || null }).then(function (r) {
      state.rows = PH.ok(r.error) ? r.data : [];
      app.refresh();
    });
  }

  function input(id, label, value, opts) {
    opts = opts || {};
    var attrs = ' id="' + id + '" name="' + id + '"' + (opts.required ? ' required' : '') + (opts.lang ? ' lang="' + opts.lang + '"' : '');
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label>' +
      (opts.area ? '<textarea rows="3"' + attrs + '>' + esc(value || '') + '</textarea>' : '<input type="text"' + attrs + ' value="' + esc(value || '') + '">') + '</div>';
  }
  function pair(id, label, mnVal, enVal, t, opts) {
    opts = opts || {};
    return '<div class="pair">' + input(id + '_mn', label + ' · ' + t.mnL, mnVal, { required: opts.required, area: opts.area, lang: 'mn' }) +
      input(id + '_en', label + ' · ' + t.enL, enVal, { area: opts.area, lang: 'en' }) + '</div>';
  }

  function resultsTab(t, l) {
    var units = [{ id: '', label: t.all, on: !state.unit }].concat(QUIZ_UNITS.map(function (k) { return { id: k, label: k, on: state.unit === k }; }));
    var h = PH.pills(units, t.unit, t.pickUnit, 'resUnit');
    if (!state.rows) return h + '<p class="lead">' + t.load + '</p>';
    if (!state.rows.length) return h + '<p class="lead">' + t.nobody + '</p>';
    return h + '<div class="card table-wrap"><table class="table"><thead><tr>' +
      [t.name, t.email, t.role, t.done, t.answered, t.correct, t.score, t.last].map(function (x) { return '<th scope="col">' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
      state.rows.map(function (r) {
        var a = Number(r.attempts), c = Number(r.correct);
        return '<tr><th scope="row">' + esc(r.full_name || '—') + '</th><td>' + esc(r.email) + '</td><td>' + PH.ROLE[r.role][l] + '</td>' +
          '<td>' + r.lessons_done + '</td><td>' + a + '</td><td>' + c + '</td><td>' + (a ? Math.round(c / a * 100) + '%' : '—') + '</td>' +
          '<td>' + (r.last_active ? esc(String(r.last_active).slice(0, 10)) : '—') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }

  function questionForm(t, q) {
    q = q || { unit: state.qUnit, options: [{}, {}, {}, {}], right_index: 0 };
    return '<form class="card col" style="gap: 16px" data-submit="saveQuestion"><h2 class="card-title">' + (q.id ? t.editing : t.add) + '</h2>' +
      '<div class="field"><label for="q_unit">' + t.unit + '</label><select id="q_unit" name="q_unit">' +
      QUIZ_UNITS.map(function (k) { return '<option' + (k === q.unit ? ' selected' : '') + '>' + k + '</option>'; }).join('') + '</select></div>' +
      pair('tag', t.topic, q.tag_mn, q.tag_en, t) + pair('q', t.q, q.q_mn, q.q_en, t, { required: true, area: true }) +
      LETTERS.map(function (L, i) { return pair('o' + i, t.opt + ' ' + L, q.options[i].mn, q.options[i].en, t, { required: true }); }).join('') +
      '<div class="field"><label for="q_right">' + t.right + '</label><select id="q_right" name="q_right">' +
      LETTERS.map(function (L, i) { return '<option value="' + i + '"' + (i === q.right_index ? ' selected' : '') + '>' + L + '</option>'; }).join('') + '</select></div>' +
      pair('ex', t.ex, q.ex_mn, q.ex_en, t, { area: true }) +
      '<p class="muted" style="font-size: 14px">' + t.enNote + '</p>' +
      '<div class="row" style="gap: 10px"><button type="submit" class="btn btn-md btn-primary">' + t.save + '</button>' +
      '<button type="button" class="btn btn-md btn-quiet" data-click="cancelEdit">' + t.cancel + '</button></div></form>';
  }

  function questionsTab(t) {
    if (state.editing) return questionForm(t, state.editing === 'new' ? null : state.editing);
    var list = PH.content.questions.filter(function (q) { return q.unit === state.qUnit; });
    return PH.pills(QUIZ_UNITS.map(function (k) { return { id: k, label: k, on: state.qUnit === k }; }), t.unit, t.pickUnit, 'qUnit') +
      '<p class="lead">' + t.builtIn + '</p>' +
      '<button type="button" class="btn btn-md btn-primary" style="align-self: flex-start" data-click="newQuestion">' + t.add + '</button>' +
      (list.length ? list.map(function (q) {
        return '<div class="card col" style="gap: 8px"><div class="row" style="gap: 8px"><span class="tag">' + esc(q.tag_mn || '—') + '</span></div>' +
          '<div style="font-size: 16px; font-weight: 600; line-height: 1.45">' + esc(q.q_mn) + '</div>' +
          '<div class="muted" style="font-size: 14px">' + q.options.map(function (o, i) { return (i === q.right_index ? '✓ ' : '') + LETTERS[i] + '. ' + esc(o.mn); }).join(' · ') + '</div>' +
          '<div class="row" style="gap: 10px"><button type="button" class="btn btn-quiet" data-click="editQuestion" data-arg="' + q.id + '">' + t.edit + '</button>' +
          '<button type="button" class="btn btn-quiet" data-click="delQuestion" data-arg="' + q.id + '">' + t.del + '</button></div></div>';
      }).join('') : '<p class="muted">' + t.noQ + '</p>');
  }

  function lessonsTab(t, l) {
    var u = U[state.lUnit], ids = Object.keys(u.det).map(Number).sort(function (a, b) { return a - b; });
    if (ids.indexOf(state.lLesson) < 0) state.lLesson = ids[0];
    var i = state.lLesson, o = PH.content.overrides[state.lUnit + ':' + i] || {}, cur = u.lessons[i], det = u.det[i];
    return '<p class="lead">' + t.lNote + '</p><form class="card col" style="gap: 16px" data-submit="saveLesson">' +
      '<div class="pair"><div class="field"><label for="l_unit">' + t.unit + '</label><select id="l_unit" data-change="lUnit">' +
      Object.keys(U).map(function (k) { return '<option value="' + k + '"' + (k === state.lUnit ? ' selected' : '') + '>' + esc(k + ' ' + U[k].t[l]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="l_lesson">' + t.lesson + '</label><select id="l_lesson" data-change="lLesson">' +
      ids.map(function (k) { return '<option value="' + k + '"' + (k === i ? ' selected' : '') + '>' + esc((k + 1) + '. ' + u.lessons[k].t[l]) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="pair">' + input('title_mn', t.ltitle + ' · ' + t.mnL, o.title_mn || cur.t.mn, { required: true, lang: 'mn' }) + input('title_en', t.ltitle + ' · English', o.title_en || cur.t.en, { required: true, lang: 'en' }) + '</div>' +
      '<div class="pair">' + input('intro_mn', t.lintro + ' · ' + t.mnL, o.intro_mn || det.intro.mn, { required: true, area: true, lang: 'mn' }) + input('intro_en', t.lintro + ' · English', o.intro_en || det.intro.en, { required: true, area: true, lang: 'en' }) + '</div>' +
      '<div class="row" style="gap: 10px"><button type="submit" class="btn btn-md btn-primary">' + t.save + '</button>' +
      (o.unit ? '<button type="button" class="btn btn-md btn-quiet" data-click="resetLesson">' + t.reset + '</button>' : '') + '</div></form>';
  }

  function render(l) {
    var t = T[l], p = PH.auth.profile, body;
    if (!PH.auth.ready) body = '<p class="lead">' + t.load + '</p>';
    else if (!p || (p.role !== 'teacher' && p.role !== 'admin')) body = '<p class="lead">' + t.no + '</p>';
    else {
      if (!state.asked) { state.asked = true; loadResults(); PH.loadContent(['questions', 'overrides']); }
      body = '<div class="seg" role="group" aria-label="' + t.title + '">' + ['results', 'questions', 'lessons'].map(function (k) {
        return '<button type="button" data-click="tab" data-arg="' + k + '" aria-pressed="' + (state.tab === k) + '">' + t[k] + '</button>';
      }).join('') + '</div>' +
        (state.tab === 'results' ? resultsTab(t, l) : state.tab === 'questions' ? questionsTab(t) : lessonsTab(t, l));
    }
    return PH.header('teacher') + '<main class="wrap page"><h1 class="page-title">' + t.title + '</h1>' + body + '</main>';
  }

  function v(form, name) { return form.elements[name].value.trim(); }
  function byId(id) { return PH.content.questions.filter(function (q) { return q.id === id; })[0]; }
  function afterSave(r, msg) {
    if (!PH.ok(r.error)) return;
    PH.notify(msg); state.editing = null;
    PH.loadContent(['questions', 'overrides']);
  }

  var app = PH.page({
    title: function (l) { return T[l].title; },
    render: render,
    actions: {
      tab: function (k) { state.tab = k; state.editing = null; app.refresh(); },
      resUnit: function (k) { state.unit = k; loadResults(); app.refresh(); },
      qUnit: function (k) { state.qUnit = k; app.refresh(); },
      newQuestion: function () { state.editing = 'new'; app.refresh(); },
      editQuestion: function (id) { state.editing = byId(id) || null; app.refresh(); },
      cancelEdit: function () { state.editing = null; app.refresh(); },
      delQuestion: function (id) {
        if (!window.confirm(T[PH.lang()].askDel)) return;
        PH.sb.from('questions').delete().eq('id', id).then(function (r) { afterSave(r, T[PH.lang()].deleted); });
      },
      saveQuestion: function (_, e, form) {
        var row = {
          unit: v(form, 'q_unit'), tag_mn: v(form, 'tag_mn'), tag_en: v(form, 'tag_en'), q_mn: v(form, 'q_mn'), q_en: v(form, 'q_en'),
          options: [0, 1, 2, 3].map(function (i) { return { mn: v(form, 'o' + i + '_mn'), en: v(form, 'o' + i + '_en') }; }),
          right_index: parseInt(v(form, 'q_right'), 10), ex_mn: v(form, 'ex_mn'), ex_en: v(form, 'ex_en')
        };
        state.qUnit = row.unit;
        var q = state.editing && state.editing.id
          ? PH.sb.from('questions').update(row).eq('id', state.editing.id)
          : PH.sb.from('questions').insert(row);
        q.then(function (r) { afterSave(r, T[PH.lang()].saved); });
      },
      lUnit: function (_, e) { state.lUnit = e.target.value; state.lLesson = -1; app.refresh(); },
      lLesson: function (_, e) { state.lLesson = parseInt(e.target.value, 10); app.refresh(); },
      saveLesson: function (_, e, form) {
        PH.sb.from('lesson_overrides').upsert({
          unit: state.lUnit, lesson: state.lLesson, title_mn: v(form, 'title_mn'), title_en: v(form, 'title_en'),
          intro_mn: v(form, 'intro_mn'), intro_en: v(form, 'intro_en'), updated_at: new Date().toISOString()
        }, { onConflict: 'unit,lesson' }).then(function (r) { afterSave(r, T[PH.lang()].saved); });
      },
      resetLesson: function () {
        PH.sb.from('lesson_overrides').delete().eq('unit', state.lUnit).eq('lesson', state.lLesson).then(function (r) { afterSave(r, T[PH.lang()].resetDone); });
      }
    }
  });
})();
