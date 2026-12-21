/* Users (Хэрэглэгчид): the admin sets roles and removes accounts. */
(function () {
  'use strict';
  var esc = PH.esc, users = null, asked = false;

  var T = {
    mn: { title: 'Хэрэглэгчид', no: 'Энэ хуудсыг зөвхөн админ харна.', load: 'Ачаалж байна…', name: 'Нэр', email: 'И-мэйл', role: 'Үүрэг',
      since: 'Бүртгүүлсэн', remove: 'Хасах', you: '(та)', roleOf: 'үүрэг', saved: 'Үүрэг хадгалагдлаа.', removed: 'Хэрэглэгч хасагдлаа.',
      ask: ' хэрэглэгчийг хасах уу? Түүний ахиц, оноо хамт устах бөгөөд буцаах боломжгүй.',
      how: 'Шинэ хүн «Бүртгүүлэх» хэсгээр өөрөө бүртгүүлж, сурагчийн эрхтэй болно. Багш эсвэл админ болгохдоо эндээс үүргийг нь солино.' },
    en: { title: 'Users', no: 'Only an admin can see this page.', load: 'Loading…', name: 'Name', email: 'Email', role: 'Role',
      since: 'Joined', remove: 'Remove', you: '(you)', roleOf: 'role', saved: 'Role saved.', removed: 'User removed.',
      ask: ' will be removed. Their progress and scores are deleted too and this cannot be undone. Continue?',
      how: 'New people sign up themselves and start as students. Change the role here to make someone a teacher or an admin.' }
  };

  function load() {
    PH.sb.from('profiles').select('id, email, full_name, role, created_at').order('created_at').then(function (r) {
      if (PH.ok(r.error)) users = r.data;
      app.refresh();
    });
  }

  function render(l) {
    var t = T[l], p = PH.auth.profile, body;
    if (!PH.auth.ready) body = '<p class="lead">' + t.load + '</p>';
    else if (!p || p.role !== 'admin') body = '<p class="lead">' + t.no + '</p>';
    else {
      if (!asked) { asked = true; load(); }
      if (!users) body = '<p class="lead">' + t.load + '</p>';
      else {
        body = '<p class="lead">' + t.how + '</p><div class="card table-wrap"><table class="table"><thead><tr>' +
          '<th scope="col">' + t.name + '</th><th scope="col">' + t.email + '</th><th scope="col">' + t.role + '</th><th scope="col">' + t.since + '</th><th scope="col"><span class="visually-hidden">' + t.remove + '</span></th></tr></thead><tbody>' +
          users.map(function (u) {
            var me = u.id === p.id, who = u.full_name || u.email;
            return '<tr><th scope="row">' + esc(u.full_name || '—') + (me ? ' <span class="muted">' + t.you + '</span>' : '') + '</th><td>' + esc(u.email) + '</td>' +
              '<td><select id="role-' + u.id + '" data-change="setRole" data-arg="' + u.id + '" aria-label="' + esc(who + ': ' + t.roleOf) + '">' +
              ['student', 'teacher', 'admin'].map(function (r) { return '<option value="' + r + '"' + (u.role === r ? ' selected' : '') + '>' + PH.ROLE[r][l] + '</option>'; }).join('') + '</select></td>' +
              '<td>' + esc(String(u.created_at).slice(0, 10)) + '</td>' +
              '<td>' + (me ? '' : '<button type="button" class="btn btn-quiet" data-click="remove" data-arg="' + u.id + '" aria-label="' + esc(t.remove + ': ' + who) + '">' + t.remove + '</button>') + '</td></tr>';
          }).join('') + '</tbody></table></div>';
      }
    }
    return PH.header('admin') + '<main class="wrap page"><h1 class="page-title">' + t.title + '</h1>' + body + '</main>';
  }

  var app = PH.page({
    title: function (l) { return T[l].title; },
    render: render,
    actions: {
      setRole: function (id, e) {
        PH.sb.from('profiles').update({ role: e.target.value }).eq('id', id).then(function (r) {
          if (PH.ok(r.error)) PH.notify(T[PH.lang()].saved);
          if (id === PH.auth.profile.id) { window.location.reload(); return; }
          load(); // also puts the old value back if the change was refused
        });
      },
      remove: function (id) {
        var u = users.filter(function (x) { return x.id === id; })[0];
        if (!u || !window.confirm((u.full_name || u.email) + T[PH.lang()].ask)) return;
        PH.sb.rpc('admin_delete_user', { target: id }).then(function (r) {
          if (PH.ok(r.error)) PH.notify(T[PH.lang()].removed);
          load();
        });
      }
    }
  });
})();
