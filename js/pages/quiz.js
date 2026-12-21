/* Question bank (Асуултын сан): one multiple-choice question at a time. */
(function () {
  'use strict';
  var esc = PH.esc;
  var ORDER = Object.keys(QUIZ); // A.1 … B.5
  var LETTERS = ['A', 'B', 'C', 'D'];
  var state = { i: 0, picked: null, checked: false };

  function unitId() {
    var s = PH.store.get('physics-unit');
    return ORDER.indexOf(s) >= 0 ? s : ORDER[0];
  }

  // Wrong answers go to a review list kept in this browser.
  function remember(id, i) {
    var list = [];
    try { list = JSON.parse(PH.store.get('physics-review') || '[]'); } catch (e) { list = []; }
    var key = id + ':' + i;
    if (list.indexOf(key) < 0) { list.push(key); PH.store.set('physics-review', JSON.stringify(list)); }
  }

  // Built-in questions first, then the ones teachers added.
  function questions(id) {
    return QUIZ[id].qs.map(function (q, i) { q.key = 'b:' + i; return q; }).concat(
      PH.content.questions.filter(function (q) { return q.unit === id; }).map(PH.questionShape));
  }

  function render(l) {
    var t = I18N.quiz[l], mn = l === 'mn';
    var id = unitId(), u = QUIZ[id], qs = questions(id);
    var i = Math.min(state.i, qs.length - 1), cur = qs[i];
    var checked = state.checked && state.picked !== null, hl = !!u.hl;

    var options = cur.o.map(function (o, j) {
      var on = j === state.picked, right = checked && j === cur.right, wrong = checked && on && !right;
      var note = right ? (mn ? 'Зөв' : 'Correct') : wrong ? (mn ? 'Буруу' : 'Wrong') : '';
      return '<button type="button" class="option' + (right ? ' right' : wrong ? ' wrong' : '') + '" data-click="pick" data-arg="' + j + '" aria-pressed="' + on + '"' + (checked ? ' aria-disabled="true"' : '') + '>' +
        '<span class="letter">' + LETTERS[j] + '</span><span class="text">' + esc(o[l]) + '</span><span class="note">' + esc(note) + '</span></button>';
    }).join('');

    var verdict = state.picked === cur.right ? (mn ? 'Зөв хариуллаа.' : 'Correct.')
      : (mn ? 'Зөв хариулт: ' : 'The correct answer is ') + LETTERS[cur.right] + '.';

    var back = u.sim
      ? '<a href="lab.html" style="display: flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">' + (mn ? 'Симуляцаар шалгаж үзэх' : 'Check it in the simulation') + '</a>'
      : '<a href="lesson.html" style="display: flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600">' + (mn ? 'Хичээлээ давтах' : 'Review the lesson') + '</a>';

    return PH.header('quiz') +
      '<main class="wrap page">' +
      '<div class="col" style="gap: 10px">' + PH.themePills(ORDER, id, l) +
      PH.pills(ORDER.filter(function (k) { return k.charAt(0) === id.charAt(0); }).map(function (k) { return { id: k, label: k, on: k === id }; }), t.k2, t.k8, 'pickUnit') + '</div>' +
      '<div class="col" style="gap: 8px"><div class="crumb">' + esc((mn ? 'IB DP Физик  /  ' : 'IB DP Physics  /  ') + id + ' ' + u.t[l]) + '</div>' +
      '<h1 class="page-title">' + esc(id + (mn ? ' асуултын сан' : ' question bank')) + '</h1><p class="lead">' + esc(t.k10) + '</p></div>' +
      '<div class="row" style="gap: 24px; align-items: flex-start">' +
      '<aside class="card col" style="flex: 1 1 260px; min-width: 0; gap: 22px">' +
      '<div class="col" style="gap: 10px"><div style="font-size: 15px; font-weight: 700">' + esc(t.k11) + '</div>' +
      '<div class="row" style="gap: 8px"><span class="level' + (hl ? '' : ' on') + '">SL</span><span class="level' + (hl ? ' on' : '') + '">HL</span></div></div>' +
      '<fieldset class="col" style="gap: 4px; border: none; margin: 0; padding: 0"><legend style="font-size: 15px; font-weight: 700; padding: 0 0 6px">' + esc(t.k12) + '</legend>' +
      '<label class="check"><input type="checkbox" checked> ' + esc(t.k13) + '</label>' +
      '<label class="check"><input type="checkbox"> ' + esc(t.k14) + '</label>' +
      '<label class="check"><input type="checkbox"> ' + esc(t.k15) + '</label></fieldset>' +
      '<button type="button" class="btn btn-md btn-dark" data-click="build">' + esc(t.k16) + '</button></aside>' +
      '<section class="col" style="flex: 999 1 520px; min-width: 0; gap: 16px">' +
      '<div class="card col" style="padding: 28px; gap: 20px">' +
      '<div class="row" style="align-items: center; justify-content: space-between; gap: 12px">' +
      '<div style="font-size: 15px; font-weight: 600" class="muted">' + esc(t.k17) + ' ' + (i + 1) + ' / ' + qs.length + '</div>' +
      '<div class="row" style="gap: 8px"><span class="tag">' + esc(cur.tag[l]) + '</span><span class="tag tag-orange">Paper 1A · ' + (hl ? 'HL' : 'SL') + '</span></div></div>' +
      '<div class="bar" aria-hidden="true"><div style="width: ' + Math.round((i + 1) / qs.length * 100) + '%"></div></div>' +
      '<h2 class="question">' + esc(cur.q[l]) + '</h2>' +
      '<div class="col" style="gap: 10px">' + options + '</div>' +
      (checked ? '<div class="feedback" role="status"><div style="font-size: 16px; font-weight: 700">' + esc(verdict) + '</div>' +
        '<div style="font-size: 15px; line-height: 1.55" class="muted">' + esc(cur.ex[l]) + '</div></div>' : '') +
      '<div class="row" style="align-items: center; justify-content: space-between; gap: 12px">' + back +
      '<div class="row" style="gap: 10px"><button type="button" class="btn btn-md btn-outline" data-click="check">' + esc(t.k18) + '</button>' +
      '<button type="button" class="btn btn-md btn-primary" data-click="next">' + esc(t.k19) + '</button></div></div></div>' +
      '<div style="font-size: 14px" class="muted">' + esc(t.k20) + (PH.auth.configured && !PH.auth.profile ? ' <a href="login.html?next=quiz.html">' + (mn ? 'Оноогоо хадгалахын тулд нэвтэрнэ үү.' : 'Log in to save your score.') + '</a>' : '') + '</div></section></div></main>';
  }

  PH.loadContent(['questions']);

  var app = PH.page({
    title: function (l) { return unitId() + (l === 'mn' ? ' асуултын сан' : ' question bank'); },
    render: render,
    actions: {
      pickUnit: function (id) { PH.store.set('physics-unit', id); state = { i: 0, picked: null, checked: false }; app.refresh(); },
      pickTheme: function (c) { var k = ORDER.filter(function (x) { return x.charAt(0) === c; })[0]; if (k) { PH.store.set('physics-unit', k); state = { i: 0, picked: null, checked: false }; app.refresh(); } },
      pick: function (j) { if (!state.checked) { state.picked = parseInt(j, 10); app.refresh(); } },
      check: function () {
        if (state.picked === null) return;
        var qs = questions(unitId()), i = Math.min(state.i, qs.length - 1);
        if (state.picked !== qs[i].right) remember(unitId(), i);
        PH.saveAttempt(unitId(), qs[i].key, state.picked === qs[i].right);
        state.checked = true; app.refresh();
      },
      next: function () {
        var n = questions(unitId()).length;
        state = { i: (Math.min(state.i, n - 1) + 1) % n, picked: null, checked: false }; app.refresh();
      },
      build: function () { state = { i: 0, picked: null, checked: false }; app.refresh(); }
    }
  });
})();
