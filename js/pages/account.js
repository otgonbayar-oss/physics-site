/* My progress (Миний ахиц): lessons done and quiz scores of the signed-in user. */
(function () {
  'use strict';
  var esc = PH.esc, U = LESSONS.units, quiz = null, asked = false;

  var T = {
    mn: { title: 'Миний ахиц', need: 'Ахицаа харахын тулд нэвтэрнэ үү.', login: 'Нэвтрэх', load: 'Ачаалж байна…',
      lessons: 'Дууссан хичээл', attempts: 'Хариулсан асуулт', correct: 'Зөв хариулт', unit: 'Бүлэг', quiz: 'Асуултын сан',
      none: '—', open: 'Нээх', hint: 'Хичээлийн хуудсан дээр «Дууссан гэж тэмдэглэх» товчийг дарж, асуултын санд хариултаа шалгахад энд нэмэгдэнэ.' },
    en: { title: 'My progress', need: 'Log in to see your progress.', login: 'Log in', load: 'Loading…',
      lessons: 'Lessons done', attempts: 'Questions answered', correct: 'Correct answers', unit: 'Unit', quiz: 'Question bank',
      none: '—', open: 'Open', hint: 'Mark lessons as done on the lesson page and check answers in the question bank to see them here.' }
  };

  function render(l) {
    var t = T[l], p = PH.auth.profile, body;
    if (!PH.auth.ready && !p) body = '<p class="lead">' + t.load + '</p>';
    else if (!p) body = '<p class="lead">' + t.need + '</p><a class="btn btn-md btn-primary" style="align-self: flex-start" href="login.html?next=account.html">' + t.login + '</a>';
    else {
      if (!asked && PH.auth.ready) {
        asked = true;
        PH.sb.rpc('my_quiz_summary').then(function (r) {
          quiz = {};
          if (PH.ok(r.error)) r.data.forEach(function (x) { quiz[x.unit] = x; });
          app.refresh();
        });
      }
      var totalDone = 0, totalAtt = 0, totalOk = 0;
      var rows = Object.keys(U).map(function (id) {
        var n = U[id].lessons.length, d = PH.doneCount(id), q = (quiz && quiz[id]) || { attempts: 0, correct: 0 };
        totalDone += d; totalAtt += Number(q.attempts); totalOk += Number(q.correct);
        return '<tr><th scope="row">' + esc(id + ' ' + U[id].t[l]) + '</th>' +
          '<td><div class="progress-line"><span>' + d + ' / ' + n + '</span><div class="bar" aria-hidden="true"><div style="width: ' + Math.round(d / n * 100) + '%"></div></div></div></td>' +
          '<td>' + (Number(q.attempts) ? q.correct + ' / ' + q.attempts + ' (' + Math.round(q.correct / q.attempts * 100) + '%)' : t.none) + '</td>' +
          '<td><a href="lesson.html" data-click="open" data-arg="' + id + '">' + t.open + '</a></td></tr>';
      }).join('');
      body = '<div class="crumb">' + esc((p.full_name || p.email) + ' · ' + PH.ROLE[p.role][l]) + '</div>' +
        '<div class="row" style="gap: 12px">' +
        '<div class="stat dark"><div class="label">' + t.lessons + '</div><div class="value">' + totalDone + '</div></div>' +
        '<div class="stat"><div class="label">' + t.attempts + '</div><div class="value">' + (quiz ? totalAtt : '…') + '</div></div>' +
        '<div class="stat"><div class="label">' + t.correct + '</div><div class="value">' + (quiz ? totalOk : '…') + '</div></div></div>' +
        '<div class="card table-wrap"><table class="table"><thead><tr><th scope="col">' + t.unit + '</th><th scope="col">' + t.lessons + '</th><th scope="col">' + t.quiz + '</th><th scope="col"><span class="visually-hidden">' + t.open + '</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
        '<p class="muted" style="font-size: 14px">' + t.hint + '</p>';
    }
    return PH.header('account') + '<main class="wrap page"><h1 class="page-title">' + t.title + '</h1>' + body + '</main>';
  }

  var app = PH.page({
    title: function (l) { return T[l].title; },
    render: render,
    actions: { open: function (id) { PH.store.set('physics-unit', id); } }
  });
})();
