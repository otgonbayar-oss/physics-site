/* Accounts and saved data (Supabase). Fills PH.auth and re-renders the page
   whenever the signed-in user changes. Without a configured project the site
   works as before, with no accounts. */
(function () {
  'use strict';
  var cfg = window.PH_CONFIG || {}, A = PH.auth, CACHE = 'physics-profile';
  var sb = (cfg.supabaseUrl && cfg.supabaseKey && window.supabase)
    ? window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey) : null;

  PH.sb = sb;
  A.configured = !!sb;
  PH.content = { questions: [], overrides: {}, media: {} };
  var BUCKET = 'lesson-media', MAX_MB = 50;

  function fail(error) {
    if (error) { PH.notify((PH.lang() === 'mn' ? 'Алдаа: ' : 'Error: ') + error.message); }
    return !error;
  }
  PH.ok = fail;

  PH.isDone = function (unit, i) { return !!(A.done[unit] && A.done[unit][i]); };
  PH.doneCount = function (unit) { return A.done[unit] ? Object.keys(A.done[unit]).length : 0; };

  // Saved video or presentation of a lesson (kind: 'video' | 'slides'), or undefined.
  PH.media = function (unit, i, kind) { return PH.content.media[unit + ':' + i + ':' + kind]; };

  // A teacher's question in the same shape as the built-in ones.
  PH.questionShape = function (q) {
    var pair = function (mn, en) { return { mn: mn, en: en || mn }; };
    return {
      key: 'q:' + q.id, right: q.right_index,
      tag: pair(q.tag_mn || '—', q.tag_en), q: pair(q.q_mn, q.q_en), ex: pair(q.ex_mn, q.ex_en),
      o: (q.options || []).map(function (o) { return pair(String(o.mn || ''), o.en); })
    };
  };

  // Title and intro of a lesson, with a teacher's edits applied.
  PH.lessonText = function (unit, i, title, intro) {
    var o = PH.content.overrides[unit + ':' + i];
    if (!o) return { title: title, intro: intro };
    return {
      title: { mn: o.title_mn || title.mn, en: o.title_en || title.en },
      intro: intro ? { mn: o.intro_mn || intro.mn, en: o.intro_en || intro.en } : intro
    };
  };

  PH.markLesson = PH.saveAttempt = function () {};
  PH.loadContent = function () { return Promise.resolve(); };

  if (!sb) { A.ready = true; return; }

  // Show the last known profile straight away, then confirm it with the server.
  try {
    var c = JSON.parse(PH.store.get(CACHE) || 'null');
    if (c && c.id && PH.ROLE[c.role]) A.profile = c;
  } catch (e) { /* ignore a broken cache */ }

  function setSession(session) {
    if (!session) {
      A.user = null; A.profile = null; A.done = {}; A.ready = true;
      PH.store.set(CACHE, ''); PH.refreshAll(); return;
    }
    // Tab focus and token refresh fire again for the same user: nothing to reload.
    if (A.ready && A.profile && A.user && session.user.id === A.profile.id) { A.user = session.user; return; }
    A.user = session.user;
    Promise.all([
      sb.from('profiles').select('id, email, full_name, role').eq('id', session.user.id).maybeSingle(),
      sb.from('lesson_views').select('unit, lesson').eq('user_id', session.user.id)
    ]).then(function (r) {
      if (r[0].data && PH.ROLE[r[0].data.role]) {
        A.profile = r[0].data;
        PH.store.set(CACHE, JSON.stringify(A.profile));
      } else if (!r[0].error) {
        A.profile = null; PH.store.set(CACHE, ''); // account was removed
      }
      A.done = {};
      (r[1].data || []).forEach(function (v) { (A.done[v.unit] = A.done[v.unit] || {})[v.lesson] = true; });
      A.ready = true; PH.refreshAll();
    });
  }

  sb.auth.onAuthStateChange(function (event, session) {
    A.event = event;
    // Supabase must not be called from inside this callback, so wait a tick.
    window.setTimeout(function () { setSession(session); }, 0);
  });

  PH.signOut = function () {
    sb.auth.signOut().then(function () { window.location.href = 'index.html'; });
  };

  // Mark a lesson as done (or not) for the signed-in user.
  PH.markLesson = function (unit, i, on) {
    if (!A.profile) return;
    var set = (A.done[unit] = A.done[unit] || {});
    if (on === !!set[i]) return;
    if (on) set[i] = true; else delete set[i];
    PH.refreshAll();
    var q = on
      ? sb.from('lesson_views').upsert({ user_id: A.profile.id, unit: unit, lesson: i }, { onConflict: 'user_id,unit,lesson', ignoreDuplicates: true })
      : sb.from('lesson_views').delete().eq('user_id', A.profile.id).eq('unit', unit).eq('lesson', i);
    q.then(function (r) { fail(r.error); });
  };

  // Admin: store a file for a lesson so every visitor sees it. Resolves true on success.
  PH.saveMedia = function (unit, i, kind, file) {
    var mn = PH.lang() === 'mn';
    if (file.size > MAX_MB * 1024 * 1024) {
      PH.notify(mn ? 'Файл ' + MAX_MB + ' MB-аас том байна. Жижигрүүлээд дахин оруулна уу.' : 'The file is larger than ' + MAX_MB + ' MB. Make it smaller and try again.');
      return Promise.resolve(false);
    }
    var old = PH.media(unit, i, kind);
    var ext = (/\.([A-Za-z0-9]{1,8})$/.exec(file.name || '') || [])[1] || 'bin';
    var path = unit + '/' + i + '/' + kind + '-' + Date.now() + '.' + ext.toLowerCase();
    var notReady = function (e) {
      if (!e || !/bucket not found|lesson_media|schema cache/i.test(e.message)) return false;
      PH.notify(mn ? 'Файл хадгалах хэсэг Supabase дээр хараахан тохируулагдаагүй байна: supabase/media.sql-ийг SQL Editor дээр ажиллуулна уу.'
        : 'File storage is not set up in Supabase yet: run supabase/media.sql in the SQL Editor.');
      return true;
    };
    return sb.storage.from(BUCKET).upload(path, file, { contentType: file.type || undefined, cacheControl: '3600' }).then(function (r) {
      if (notReady(r.error)) return false;
      if (!fail(r.error)) return false;
      return sb.from('lesson_media').upsert({ unit: unit, lesson: i, kind: kind, path: path, name: (file.name || '').slice(0, 200), mime: (file.type || '').slice(0, 100) }, { onConflict: 'unit,lesson,kind' }).then(function (r2) {
        if (!fail(r2.error)) { sb.storage.from(BUCKET).remove([path]); return false; }
        if (old) sb.storage.from(BUCKET).remove([old.path]);
        return PH.loadContent(['media']).then(function () { return true; });
      });
    });
  };

  PH.removeMedia = function (unit, i, kind) {
    var old = PH.media(unit, i, kind);
    if (!old) return Promise.resolve(false);
    return sb.from('lesson_media').delete().eq('unit', unit).eq('lesson', i).eq('kind', kind).then(function (r) {
      if (!fail(r.error)) return false;
      sb.storage.from(BUCKET).remove([old.path]);
      return PH.loadContent(['media']).then(function () { return true; });
    });
  };

  PH.saveAttempt = function (unit, key, correct) {
    if (!A.profile) return;
    sb.from('quiz_attempts').insert({ unit: unit, q_key: key, correct: correct }).then(function (r) { fail(r.error); });
  };

  // Teacher-made content, readable by everyone. what: 'questions' and/or 'overrides'.
  PH.loadContent = function (what) {
    var jobs = [];
    if (what.indexOf('questions') >= 0) {
      jobs.push(sb.from('questions').select('*').order('created_at').then(function (r) {
        if (r.data) PH.content.questions = r.data;
      }));
    }
    if (what.indexOf('overrides') >= 0) {
      jobs.push(sb.from('lesson_overrides').select('*').then(function (r) {
        if (!r.data) return;
        PH.content.overrides = {};
        r.data.forEach(function (o) { PH.content.overrides[o.unit + ':' + o.lesson] = o; });
      }));
    }
    if (what.indexOf('media') >= 0) {
      jobs.push(sb.from('lesson_media').select('*').then(function (r) {
        if (!r.data) return; // table missing until supabase/media.sql has been run
        PH.content.media = {};
        r.data.forEach(function (m) {
          m.url = sb.storage.from(BUCKET).getPublicUrl(m.path).data.publicUrl;
          PH.content.media[m.unit + ':' + m.lesson + ':' + m.kind] = m;
        });
      }));
    }
    return Promise.all(jobs).then(PH.refreshAll);
  };

})();
