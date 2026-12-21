/* Log in, sign up and password reset. */
(function () {
  'use strict';
  var esc = PH.esc, sb = PH.sb;
  var params = new URLSearchParams(window.location.search);
  var mode = params.get('mode') === 'up' ? 'up' : 'in'; // in | up | forgot | newpass
  var recovering = false;

  var T = {
    mn: { in: 'Нэвтрэх', up: 'Бүртгүүлэх', name: 'Овог нэр', email: 'И-мэйл', pass: 'Нууц үг', passHint: 'Доод тал нь 8 тэмдэгт.',
      forgot: 'Нууц үгээ мартсан уу?', send: 'Сэргээх холбоос илгээх', back: 'Нэвтрэх хэсэг рүү буцах', newpass: 'Шинэ нууц үг', save: 'Хадгалах',
      introIn: 'Ахиц, оноогоо хадгалахын тулд нэвтэрнэ үү.', introUp: 'Шинэ бүртгэл сурагчийн эрхтэй үүснэ. Багшийн эрхийг админ олгоно.',
      introForgot: 'И-мэйлээ оруулбал нууц үг сэргээх холбоос илгээнэ.', introNew: 'Шинэ нууц үгээ оруулна уу.',
      wait: 'Түр хүлээнэ үү…', confirm: 'Бүртгэл үүслээ. И-мэйлээ шалгаж, баталгаажуулах холбоос дээр дараад нэвтэрнэ үү.',
      sent: 'Холбоос илгээлээ. И-мэйлээ шалгана уу.', saved: 'Нууц үг шинэчлэгдлээ.', bad: 'И-мэйл эсвэл нууц үг буруу байна. Энэ и-мэйлээр бүртгүүлээгүй бол «Бүртгүүлэх» хэсгээр эхлээд бүртгүүлнэ үү.',
      rate: 'Одоогоор и-мэйл илгээх хязгаарт хүрлээ. Нэг цагийн дараа дахин оролдоно уу.',
      unconfirmed: 'И-мэйл хаяг баталгаажаагүй байна. Ирсэн и-мэйл доторх холбоос дээр дараад дахин нэвтэрнэ үү.',
      off: 'Бүртгэлийн систем хараахан холбогдоогүй байна. Сайтын эзэн README.md дэх зааврын дагуу Supabase төслөө холбох хэрэгтэй.',
      already: 'Та нэвтэрсэн байна.', go: 'Миний ахиц руу очих' },
    en: { in: 'Log in', up: 'Sign up', name: 'Full name', email: 'Email', pass: 'Password', passHint: 'At least 8 characters.',
      forgot: 'Forgot your password?', send: 'Send reset link', back: 'Back to log in', newpass: 'New password', save: 'Save',
      introIn: 'Log in to save your progress and scores.', introUp: 'New accounts start as students. An admin grants teacher access.',
      introForgot: 'Enter your email and we will send a link to reset your password.', introNew: 'Enter your new password.',
      wait: 'Please wait…', confirm: 'Account created. Check your email, open the confirmation link, then log in.',
      sent: 'Link sent. Check your email.', saved: 'Password updated.', bad: 'The email or password is wrong. If you have not signed up with this email yet, use Sign up first.',
      rate: 'The email limit has been reached for now. Please try again in an hour.',
      unconfirmed: 'This email is not confirmed yet. Open the link in the email we sent, then log in again.',
      off: 'Accounts are not connected yet. The site owner needs to connect a Supabase project by following README.md.',
      already: 'You are logged in.', go: 'Go to my progress' }
  };

  function field(id, label, type, auto, hint) {
    return '<div class="field"><label for="' + id + '">' + esc(label) + '</label>' +
      '<input id="' + id + '" name="' + id + '" type="' + type + '" autocomplete="' + auto + '" required' +
      (type === 'password' ? ' minlength="8"' : '') + (hint ? ' aria-describedby="' + id + '-hint"' : '') + '>' +
      (hint ? '<div class="hint" id="' + id + '-hint">' + esc(hint) + '</div>' : '') + '</div>';
  }

  function render(l) {
    var t = T[l], body;
    if (!PH.auth.configured) {
      body = '<h1 class="page-title">' + t.in + '</h1><p class="lead">' + t.off + '</p>';
    } else if (PH.auth.profile && mode !== 'newpass') {
      body = '<h1 class="page-title">' + t.already + '</h1><a class="btn btn-md btn-primary" href="account.html">' + t.go + '</a>';
    } else if (mode === 'forgot') {
      body = '<h1 class="page-title">' + t.forgot + '</h1><p class="lead">' + t.introForgot + '</p>' +
        '<form class="col" style="gap: 16px" data-submit="forgot">' + field('email', t.email, 'email', 'email') +
        '<button class="btn btn-md btn-primary" type="submit">' + t.send + '</button></form>' +
        '<button type="button" class="link" data-click="mode" data-arg="in">' + t.back + '</button>';
    } else if (mode === 'newpass') {
      body = '<h1 class="page-title">' + t.newpass + '</h1><p class="lead">' + t.introNew + '</p>' +
        '<form class="col" style="gap: 16px" data-submit="newpass">' + field('password', t.newpass, 'password', 'new-password', t.passHint) +
        '<button class="btn btn-md btn-primary" type="submit">' + t.save + '</button></form>';
    } else {
      var up = mode === 'up';
      body = '<div class="seg" role="group" aria-label="' + t.in + ' / ' + t.up + '">' +
        '<button type="button" data-click="mode" data-arg="in" aria-pressed="' + !up + '">' + t.in + '</button>' +
        '<button type="button" data-click="mode" data-arg="up" aria-pressed="' + up + '">' + t.up + '</button></div>' +
        '<h1 class="page-title">' + (up ? t.up : t.in) + '</h1><p class="lead">' + (up ? t.introUp : t.introIn) + '</p>' +
        '<form class="col" style="gap: 16px" data-submit="' + (up ? 'signUp' : 'signIn') + '">' +
        (up ? field('name', t.name, 'text', 'name') : '') + field('email', t.email, 'email', 'email') +
        field('password', t.pass, 'password', up ? 'new-password' : 'current-password', up ? t.passHint : '') +
        '<button class="btn btn-md btn-primary" type="submit">' + (up ? t.up : t.in) + '</button></form>' +
        (up ? '' : '<button type="button" class="link" data-click="mode" data-arg="forgot">' + t.forgot + '</button>');
    }
    return PH.header('login') + '<main class="wrap page"><div class="card col auth-card">' + body +
      '<div id="form-msg" class="form-msg" role="status"></div></div></main>';
  }

  function msg(text, good) {
    var el = document.getElementById('form-msg');
    if (el) { el.textContent = text; el.className = 'form-msg' + (good ? ' good' : text ? ' bad' : ''); }
  }
  function val(form, name) { return form.elements[name] ? form.elements[name].value.trim() : ''; }
  function busy(form, on) { var b = form.querySelector('button[type=submit]'); if (b) b.disabled = on; if (on) msg(T[PH.lang()].wait, true); }
  function here() { return window.location.origin + window.location.pathname; }
  function done() {
    var next = params.get('next');
    window.location.href = (next && /^[a-z]+\.html$/.test(next)) ? next : 'account.html';
  }

  var app = PH.page({
    title: function (l) { return T[l].in + ' · ' + I18N.unit[l].k0; },
    render: function (l) {
      // Arriving from a password-reset email.
      if (PH.auth.event === 'PASSWORD_RECOVERY' && !recovering) { recovering = true; mode = 'newpass'; }
      return render(l);
    },
    actions: {
      mode: function (m) { mode = m; app.refresh(); },
      signIn: function (_, e, form) {
        busy(form, true);
        sb.auth.signInWithPassword({ email: val(form, 'email'), password: form.elements.password.value }).then(function (r) {
          busy(form, false);
          if (r.error) { msg(/not confirmed/i.test(r.error.message) ? T[PH.lang()].unconfirmed : /invalid/i.test(r.error.message) ? T[PH.lang()].bad : r.error.message); return; }
          done();
        });
      },
      signUp: function (_, e, form) {
        busy(form, true);
        sb.auth.signUp({ email: val(form, 'email'), password: form.elements.password.value,
          options: { data: { full_name: val(form, 'name') }, emailRedirectTo: here() } }).then(function (r) {
          busy(form, false);
          if (r.error) { msg(/rate limit/i.test(r.error.message) ? T[PH.lang()].rate : r.error.message); return; }
          if (r.data.session) done(); else { form.reset(); msg(T[PH.lang()].confirm, true); }
        });
      },
      forgot: function (_, e, form) {
        busy(form, true);
        sb.auth.resetPasswordForEmail(val(form, 'email'), { redirectTo: here() }).then(function (r) {
          busy(form, false);
          if (r.error) msg(/rate limit/i.test(r.error.message) ? T[PH.lang()].rate : r.error.message); else msg(T[PH.lang()].sent, true);
        });
      },
      newpass: function (_, e, form) {
        busy(form, true);
        sb.auth.updateUser({ password: form.elements.password.value }).then(function (r) {
          busy(form, false);
          if (r.error) { msg(r.error.message); return; }
          PH.notify(T[PH.lang()].saved); mode = 'in'; done();
        });
      }
    }
  });
})();
