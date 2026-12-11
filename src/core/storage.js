// Saving and loading progress in localStorage.
// The profile (name, avatar, theme, sound) is shared by every course and keeps its original "de_" keys.
// Progress is per course: "<course>_lrnW", "<course>_xp", … German is "de_", so existing progress is untouched.

// ────────────────────────────────────────────
// STORAGE & HELPERS
// ────────────────────────────────────────────
/** localStorage key for a piece of the active course's progress. */
function progressKey(name) { return COURSE.id + '_' + name; }
function loadState() {
  try {
    userName = localStorage.getItem('de_userName')||'';
    userAvatar = parseInt(localStorage.getItem('de_avatar'), 10);
    userAvaCfg = JSON.parse(localStorage.getItem('de_ava_cfg') || 'null');
    if(userAvaCfg) userAvaCfg = avaFix(userAvaCfg);
    if(!((userAvatar >= 0 && userAvatar < AVATARS.length) || (userAvatar === AVA_CUSTOM && userAvaCfg))) userAvatar = -1;
    lrnW = new Set(JSON.parse(localStorage.getItem(progressKey('lrnW'))||'[]'));
    revW = new Set(JSON.parse(localStorage.getItem(progressKey('revW'))||'[]'));
    // Learned wins: a word must never sit in both sets, or it is counted twice
    // (once as learned, once as "needs review") — cloud sync used to assign the
    // two sets independently and could create the overlap.
    revW.forEach(de => { if(lrnW.has(de)) revW.delete(de); });
    hist = JSON.parse(localStorage.getItem(progressKey('hist'))||'[]');
    wordStats = JSON.parse(localStorage.getItem(progressKey('stats'))||'{}');
    xp = Number(localStorage.getItem(progressKey('xp'))||0);
    let s = localStorage.getItem('de_sound');
    soundEnabled = s===null ? true : (s==='true');
    themeMode = localStorage.getItem('de_theme') || 'light';
    for(let n = 1; n <= LESSON_COUNT; n++) bookQuizState.answers[n] = JSON.parse(localStorage.getItem(progressKey('bqa' + bookQuizSuffix(n))) || '{}');
    feAnswered = JSON.parse(localStorage.getItem(progressKey('fea'))||'{}');
  } catch(e) {
    userName=''; userAvatar=-1; userAvaCfg=null; lrnW=new Set(); revW=new Set(); hist=[]; wordStats={}; xp=0; soundEnabled=true; themeMode='light'; bqAnswered={}; bq2Answered={}; bq3Answered={}; bq4Answered={}; bq5Answered={}; bq6Answered={}; bq7Answered={}; bq8Answered={}; bq9Answered={}; bq10Answered={}; bq11Answered={}; bq12Answered={}; feAnswered={};
  }
}
function saveState() {
  try {
    if(userName) localStorage.setItem('de_userName',userName);
    localStorage.setItem('de_avatar', String(userAvatar));
    if(userAvaCfg) localStorage.setItem('de_ava_cfg', JSON.stringify(userAvaCfg));
    localStorage.setItem(progressKey('lrnW'),JSON.stringify([...lrnW]));
    localStorage.setItem(progressKey('revW'),JSON.stringify([...revW]));
    localStorage.setItem(progressKey('hist'),JSON.stringify(hist));
    localStorage.setItem(progressKey('stats'),JSON.stringify(wordStats));
    localStorage.setItem(progressKey('xp'),xp);
    localStorage.setItem('de_sound',soundEnabled);
    for(let n = 1; n <= LESSON_COUNT; n++) localStorage.setItem(progressKey('bqa' + bookQuizSuffix(n)), JSON.stringify(bookQuizState.answers[n]));
    localStorage.setItem(progressKey('fea'),JSON.stringify(feAnswered));
    localStorage.setItem('de_theme', themeMode);
    if(!_tzApplying) {
      localStorage.setItem('de_updatedAt', String(Date.now()));
      if(window.TZCloud && TZCloud.user) TZCloud.schedulePush(); // sync with the account (after two and a half seconds)
    }
  } catch(e) { /* localStorage blocked in sandboxed iframe — data kept in memory */ }
}
async function clearMyData() {
  const u = window.TZCloud && TZCloud.user;
  if(!confirm(u ? 'متأكد إنك عايز تمسح كل تقدمك من الجهاز ومن حسابك وتبدأ من الصفر؟' : 'متأكد إنك عايز تمسح كل تقدمك وتبدأ من الصفر؟')) return;
  if(u) { try { await TZCloud.deleteData(); await TZCloud.signOut({skipPush: true}); } catch(e) {} }
  try { const a = localStorage.getItem('de_a2hs'), c = localStorage.getItem('de_cp_intro'); localStorage.clear(); if(a) localStorage.setItem('de_a2hs', a); if(c) localStorage.setItem('de_cp_intro', c); } catch(e) {} // one-time messages must not come back
  location.reload();
}
// Removes saved words from older versions whose name has changed (such as "der Name, -n"), so the counters stay correct
function pruneStaleWords() {
  try {
    const keys = new Set(fullWordPool().map(w => w.de));
    let changed = false;
    [lrnW, revW].forEach(set => [...set].forEach(k => { if(!keys.has(k)) { set.delete(k); changed = true; } }));
    if(changed) saveState();
  } catch(e) {}
}

// ── Progress of every course (for the account sync and the language switcher) ──
// One course's progress as a plain object: { lrnW, revW, hist, wordStats, xp, bq: {lesson: answers}, fe }.
// The active course comes from memory; any other course is read from its saved keys.
function courseProgress(id) {
  if(id === COURSE.id) {
    const bq = {};
    for(let n = 1; n <= LESSON_COUNT; n++) bq[n] = bookQuizState.answers[n] || {};
    return { lrnW: [...lrnW], revW: [...revW], hist, wordStats, xp, bq, fe: feAnswered };
  }
  const get = (k, d) => { try { const v = localStorage.getItem(id + '_' + k); return v === null ? d : JSON.parse(v); } catch(e) { return d; } };
  const bq = {}, re = new RegExp('^' + id + '_bqa([0-9]*)$');
  // NOTE: this used to be '(\d*)' — but '\d' inside a string literal collapses
  // to just 'd', so the regex only matched 'bqa' (lesson 1) and silently
  // dropped every lesson 2+ book-quiz answer for any course read from
  // localStorage (i.e. every course except the active one). German looked
  // fine because it is usually the active course and comes from memory.
  try {
    for(let i = 0; i < localStorage.length; i++) {
      const m = re.exec(localStorage.key(i) || '');
      if(m) bq[m[1] || '1'] = get('bqa' + m[1], {});
    }
  } catch(e) {}
  return { lrnW: get('lrnW', []), revW: get('revW', []), hist: get('hist', []), wordStats: get('stats', {}),
    xp: Number(get('xp', 0)) || 0, bq, fe: get('fea', {}) };
}
function courseHasProgress(p) { return !!p && ((p.lrnW || []).length + (p.hist || []).length + (Number(p.xp) || 0)) > 0; }
// Saves another course's progress to its keys (the active course is applied to memory instead: tzApplyState)
function writeCourseProgress(id, p) {
  if(id === COURSE.id || !p) return;
  try {
    const set = (k, v) => localStorage.setItem(id + '_' + k, typeof v === 'string' ? v : JSON.stringify(v));
    set('lrnW', p.lrnW || []); set('revW', p.revW || []); set('hist', p.hist || []); set('stats', p.wordStats || {});
    set('xp', String(Number(p.xp) || 0)); set('fea', p.fe || {});
    for(const [n, a] of Object.entries(p.bq || {})) set('bqa' + (n === '1' ? '' : n), a || {});
  } catch(e) {}
}
