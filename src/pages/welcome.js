// Welcome screen: sign in or continue as a guest, then name and avatar.

var _wlcStep = 'wait';
function showWelcomeStep(step) {
  _wlcStep = step;
  document.getElementById('wlc-step-wait').style.display = step === 'wait' ? '' : 'none';
  document.getElementById('wlc-step-auth').style.display = step === 'auth' ? '' : 'none';
  document.getElementById('wlc-step-profile').style.display = step === 'profile' ? '' : 'none';
}
// فيه تسجيل دخول محفوظ على الجهاز؟ (أو راجع لسه من صفحة Google) — بنبص في مكان ما Firebase بيحفظ الجلسة من غير ما نستنى تحميله
function tzHasSavedSession() {
  return new Promise(res => {
    const done = v => { if(done.d) return; done.d = true; res(v); };
    setTimeout(() => done(false), 400);
    try { for(let i = 0; i < sessionStorage.length; i++) if(/^firebase:pendingRedirect:/.test(sessionStorage.key(i))) return done(true); } catch(e) {}
    try { for(let i = 0; i < localStorage.length; i++) if(/^firebase:authUser:/.test(localStorage.key(i))) return done(true); } catch(e) {}
    try {
      const rq = indexedDB.open('firebaseLocalStorageDb');
      rq.onupgradeneeded = () => { try { rq.transaction.abort(); } catch(e) {} done(false); };   // مفيش قاعدة — مانعملهاش احنا
      rq.onerror = () => done(false);
      rq.onsuccess = () => {
        const db = rq.result;
        try {
          if(!db.objectStoreNames.contains('firebaseLocalStorage')) { db.close(); return done(false); }
          const g = db.transaction('firebaseLocalStorage', 'readonly').objectStore('firebaseLocalStorage').getAllKeys();
          g.onsuccess = () => { db.close(); done((g.result || []).some(k => /^firebase:authUser:/.test(String(k)))); };
          g.onerror = () => { db.close(); done(false); };
        } catch(e) { try { db.close(); } catch(_) {} done(false); }
      };
    } catch(e) { done(false); }
  });
}
// أول ما شاشة الترحيب تفتح: لو مسجل دخول نستنى بياناته (لوجو + تحميل)، غير كده نوري تسجيل الدخول على طول
async function tzDecideWelcomeStart() {
  const saved = await tzHasSavedSession();
  if(_wlcStep !== 'wait') return;                 // cloud.js سبقنا وقرر خلاص
  if(!saved) { showWelcomeStep('auth'); return; }
  setTimeout(() => { if(_wlcStep === 'wait') showWelcomeStep(window.TZCloud ? 'auth' : 'profile'); }, 8000);
}
function submitWelcome() {
  const inp=document.getElementById('wlc-name-inp');
  const name=inp?inp.value.trim():'';
  if(!name) return;
  userName=name;
  userAvatar=_wlcAva;
  lrnW=new Set(); revW=new Set(); hist=[]; wordStats={}; xp=0; soundEnabled=true; bqAnswered={};
  saveState();
  tzTrack(window.TZCloud && TZCloud.user ? 'profile_created' : 'guest_start', { avatar: userAvatar });
  if(window.TZCloud && TZCloud.user) TZCloud.pushNow();
  document.getElementById('s-welcome').classList.remove('on');
  document.getElementById('main-nav').style.display='flex';
  goTo('s-home'); vibe(40);
}
