// Saving and loading progress in localStorage (all keys start with "de_").

// ────────────────────────────────────────────
// STORAGE & HELPERS
// ────────────────────────────────────────────
function loadState() {
  try {
    userName = localStorage.getItem('de_userName')||'';
    userAvatar = parseInt(localStorage.getItem('de_avatar'), 10);
    userAvaCfg = JSON.parse(localStorage.getItem('de_ava_cfg') || 'null');
    if(userAvaCfg) userAvaCfg = avaFix(userAvaCfg);
    if(!((userAvatar >= 0 && userAvatar < AVATARS.length) || (userAvatar === AVA_CUSTOM && userAvaCfg))) userAvatar = -1;
    lrnW = new Set(JSON.parse(localStorage.getItem('de_lrnW')||'[]'));
    revW = new Set(JSON.parse(localStorage.getItem('de_revW')||'[]'));
    hist = JSON.parse(localStorage.getItem('de_hist')||'[]');
    wordStats = JSON.parse(localStorage.getItem('de_stats')||'{}');
    xp = Number(localStorage.getItem('de_xp')||0);
    let s = localStorage.getItem('de_sound');
    soundEnabled = s===null ? true : (s==='true');
    themeMode = localStorage.getItem('de_theme') || 'light';
    for(let n = 1; n <= LESSON_COUNT; n++) bookQuizState.answers[n] = JSON.parse(localStorage.getItem('de_bqa' + bookQuizSuffix(n)) || '{}');
    feAnswered = JSON.parse(localStorage.getItem('de_fea')||'{}');
  } catch(e) {
    userName=''; userAvatar=-1; userAvaCfg=null; lrnW=new Set(); revW=new Set(); hist=[]; wordStats={}; xp=0; soundEnabled=true; themeMode='light'; bqAnswered={}; bq2Answered={}; bq3Answered={}; bq4Answered={}; bq5Answered={}; bq6Answered={}; bq7Answered={}; bq8Answered={}; bq9Answered={}; bq10Answered={}; bq11Answered={}; bq12Answered={}; feAnswered={};
  }
}
function saveState() {
  try {
    if(userName) localStorage.setItem('de_userName',userName);
    localStorage.setItem('de_avatar', String(userAvatar));
    if(userAvaCfg) localStorage.setItem('de_ava_cfg', JSON.stringify(userAvaCfg));
    localStorage.setItem('de_lrnW',JSON.stringify([...lrnW]));
    localStorage.setItem('de_revW',JSON.stringify([...revW]));
    localStorage.setItem('de_hist',JSON.stringify(hist));
    localStorage.setItem('de_stats',JSON.stringify(wordStats));
    localStorage.setItem('de_xp',xp);
    localStorage.setItem('de_sound',soundEnabled);
    for(let n = 1; n <= LESSON_COUNT; n++) localStorage.setItem('de_bqa' + bookQuizSuffix(n), JSON.stringify(bookQuizState.answers[n]));
    localStorage.setItem('de_fea',JSON.stringify(feAnswered));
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
