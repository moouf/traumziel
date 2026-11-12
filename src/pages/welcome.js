// Welcome screen: sign in or continue as a guest, then name and avatar.

var _wlcStep = 'wait';
// While the language step is open, a step asked for by sign-in waits until a language is picked
var _wlcLangOpen = false, _wlcPending = 'wait';
function showWelcomeStep(step) {
  if(_wlcLangOpen && step !== 'lang') { _wlcPending = step; return; }
  _wlcStep = step;
  document.getElementById('wlc-step-lang').style.display = step === 'lang' ? '' : 'none';
  document.getElementById('wlc-step-wait').style.display = step === 'wait' ? '' : 'none';
  document.getElementById('wlc-step-auth').style.display = step === 'auth' ? '' : 'none';
  document.getElementById('wlc-step-profile').style.display = step === 'profile' ? '' : 'none';
}
// Is there a saved sign-in on this device (or are we just back from the Google page)? We look where Firebase stores the session, without waiting for it to load
function tzHasSavedSession() {
  return new Promise(res => {
    const done = v => { if(done.d) return; done.d = true; res(v); };
    setTimeout(() => done(false), 400);
    try { for(let i = 0; i < sessionStorage.length; i++) if(/^firebase:pendingRedirect:/.test(sessionStorage.key(i))) return done(true); } catch(e) {}
    try { for(let i = 0; i < localStorage.length; i++) if(/^firebase:authUser:/.test(localStorage.key(i))) return done(true); } catch(e) {}
    try {
      const rq = indexedDB.open('firebaseLocalStorageDb');
      rq.onupgradeneeded = () => { try { rq.transaction.abort(); } catch(e) {} done(false); };   // no database: do not create it ourselves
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
// When the welcome screen opens: if signed in, wait for their data (logo + loading), otherwise show sign-in straight away
async function tzDecideWelcomeStart() {
  const saved = await tzHasSavedSession();
  if(_wlcStep !== 'wait') return;                 // cloud.js got there first and already decided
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
