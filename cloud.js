// ═══════════════════════════════════════════════════════════════
// Traumziel: accounts and progress sync (Firebase Auth + Firestore)
// This file is self-contained: with no Firebase config or no network,
// the app carries on normally and progress is saved on the device only.
// ═══════════════════════════════════════════════════════════════
import { firebaseConfig } from './firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/10.12.2';
const PUSH_DELAY = 2500;        // wait two and a half seconds after the last change before uploading
const HIST_LIMIT = 1000;        // only the last 1000 sessions are kept in the cloud
const BOARD_LIMIT = 10;         // the competition shows only the top 10 (each entry costs one Firestore read)

const configured = !!(firebaseConfig && firebaseConfig.apiKey && !/^PASTE/.test(firebaseConfig.apiKey));

const ERRORS = {
  'auth/invalid-email': 'الإيميل مش مكتوب صح',
  'auth/missing-email': 'اكتب الإيميل',
  'auth/missing-password': 'اكتب كلمة السر',
  'auth/weak-password': 'كلمة السر لازم تبقى 6 حروف على الأقل',
  'auth/invalid-credential': 'الإيميل أو كلمة السر غلط',
  'auth/invalid-login-credentials': 'الإيميل أو كلمة السر غلط',
  'auth/wrong-password': 'الإيميل أو كلمة السر غلط',
  'auth/user-not-found': 'مفيش حساب بالإيميل ده — اعمل حساب جديد',
  'auth/email-already-in-use': 'الإيميل ده عليه حساب بالفعل — ادخل بيه',
  'auth/too-many-requests': 'محاولات كتير — استنى شوية وجرّب تاني',
  'auth/network-request-failed': 'مفيش إنترنت — اتأكد من الاتصال وجرّب تاني',
  'auth/unauthorized-domain': 'الدومين ده مش مضاف في إعدادات Firebase (Authorized domains)',
  'auth/operation-not-allowed': 'طريقة الدخول دي مش مفعلة في Firebase',
  'auth/account-exists-with-different-credential': 'الإيميل ده مسجل بطريقة دخول تانية',
};
const SILENT = new Set(['auth/popup-closed-by-user', 'auth/cancelled-popup-request', 'auth/user-cancelled']);
const msg = e => SILENT.has(e && e.code) ? '' : (ERRORS[e && e.code] || 'حصلت مشكلة، جرّب تاني');

const call = (name, ...args) => { try { if (typeof window[name] === 'function') return window[name](...args); } catch (e) { console.error(name, e); } };
const ls = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} },
};

// Usage statistics (Google Analytics through Firebase): on the published site only, not while we are testing
// No names or emails are sent. The events themselves are recorded by the app through tzTrack()
const IS_LIVE = /(^|\.)traumziel\.(web\.app|firebaseapp\.com)$/.test(location.hostname);
async function startAnalytics(app) {
  if (!IS_LIVE || !firebaseConfig.measurementId) return;
  try {
    const an = await import(`${SDK}/firebase-analytics.js`);
    if (!(await an.isSupported())) return;
    const analytics = an.getAnalytics(app);
    const installed = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
    an.setUserProperties(analytics, { display_mode: installed ? 'installed_app' : 'browser', theme: document.documentElement.dataset.theme || 'light' });
    window._tzLog = (name, params) => { try { an.logEvent(analytics, name, params); } catch (e) {} };
    (window._tzq || []).splice(0).forEach(([n, p]) => window._tzLog(n, p));   // whatever was recorded before Analytics loaded
  } catch (e) { console.warn('Traumziel: analytics unavailable', e); }
}
const track = (name, params) => { try { if (typeof window.tzTrack === 'function') window.tzTrack(name, params); } catch (e) {} };

async function start() {
  if (!configured) { call('tzOnCloudReady', false); return; }
  let A, F, auth, db;
  try {
    const [appMod, authMod, fsMod] = await Promise.all([
      import(`${SDK}/firebase-app.js`), import(`${SDK}/firebase-auth.js`), import(`${SDK}/firebase-firestore.js`)]);
    A = authMod; F = fsMod;
    const app = appMod.initializeApp(firebaseConfig);
    auth = A.getAuth(app);
    auth.languageCode = 'ar';
    db = F.getFirestore(app);
    startAnalytics(app);
  } catch (e) {
    console.warn('Traumziel: cloud unavailable (offline?)', e);
    call('tzOnCloudReady', false);
    return;
  }

  let user = null, pushTimer = null, pushing = Promise.resolve(), lastPushed = '';
  const ref = () => F.doc(db, 'users', user.uid);

  function snapshot() {
    const st = call('tzGetState') || {};
    if (Array.isArray(st.hist) && st.hist.length > HIST_LIMIT) st.hist = st.hist.slice(-HIST_LIMIT);
    for (const c of Object.values(st.courses || {})) if (Array.isArray(c.hist) && c.hist.length > HIST_LIMIT) c.hist = c.hist.slice(-HIST_LIMIT);
    return st;
  }

  function push() {
    if (!user) return pushing;
    clearTimeout(pushTimer); pushTimer = null;
    const st = snapshot();
    const json = JSON.stringify(st);
    if (json === lastPushed) return pushing;
    const ts = Number(ls.get('de_updatedAt')) || Date.now();
    const u = user;
    pushing = pushing.then(() => F.setDoc(F.doc(db, 'users', u.uid), {
      state: json, updatedAt: ts, savedAt: F.serverTimestamp(),
      name: st.userName || '', avatar: st.userAvatar ?? -1, email: u.email || '',
      xp: st.xpAll ?? st.xp ?? 0, learned: (st.lrnW || []).length, appVersion: window.APP_VERSION || '',
    })).then(() => { lastPushed = json; call('tzOnSynced', true); syncBoard().catch(e => console.warn('Traumziel: board sync failed', e)); })
      .catch(e => { console.warn('Traumziel: push failed', e); call('tzOnSynced', false); });
    return pushing;
  }

  // Competition: one row per user with only the name, avatar and points. Written when one of them changes
  async function syncBoard() {
    if (!user) return;
    const st = snapshot(), name = String(st.userName || '').trim().slice(0, 30);
    if (!name) return;
    const row = { name, avatar: Number.isInteger(st.userAvatar) ? st.userAvatar : -1, xp: Math.min(10000000, Math.max(0, Math.floor(Number(st.xpAll ?? st.xp) || 0))) };
    if (st.userAvatar === 99 && st.avaCfg) row.avaCfg = JSON.stringify(st.avaCfg); // the avatar made in the maker
    const sig = user.uid + JSON.stringify(row);
    if (sig === ls.get('de_lb_sent')) return;
    await F.setDoc(F.doc(db, 'leaderboard', user.uid), { ...row, updatedAt: Date.now() });
    ls.set('de_lb_sent', sig);
  }

  function schedulePush() {
    if (!user) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(push, PUSH_DELAY);
  }

  // Merge a guest's progress into an existing account (without losing anything)
  function mergeProgress(cloud, local) {
    cloud = cloud || {}; local = local || {};
    const out = { ...cloud };
    const uni = (a, b) => [...new Set([...(a || []), ...(b || [])])];
    out.lrnW = uni(cloud.lrnW, local.lrnW);
    out.revW = uni(cloud.revW, local.revW).filter(w => !out.lrnW.includes(w));
    out.wordStats = { ...(cloud.wordStats || {}) };
    for (const [k, v] of Object.entries(local.wordStats || {})) {
      const c = out.wordStats[k];
      if (!c || (v.c || 0) + (v.w || 0) > (c.c || 0) + (c.w || 0)) out.wordStats[k] = v;
    }
    const seen = new Set((cloud.hist || []).map(h => h.ts));
    out.hist = [...(cloud.hist || []), ...(local.hist || []).filter(h => !seen.has(h.ts))].sort((a, b) => (a.ts || 0) - (b.ts || 0));
    out.xp = Math.max(cloud.xp || 0, local.xp || 0);
    out.bq = {};
    for (const i of new Set([...Object.keys(local.bq || {}), ...Object.keys(cloud.bq || {})])) out.bq[i] = { ...((local.bq || {})[i] || {}), ...((cloud.bq || {})[i] || {}) };
    out.fe = { ...(local.fe || {}), ...(cloud.fe || {}) };
    return out;
  }
  // Merge a guest's progress into an existing account (without losing anything), course by course
  function merge(cloud, local) {
    const out = mergeProgress(cloud, local);
    out.courses = {};
    for (const id of new Set([...Object.keys(cloud.courses || {}), ...Object.keys(local.courses || {})]))
      out.courses[id] = mergeProgress((cloud.courses || {})[id], (local.courses || {})[id]);
    if (!out.userName) out.userName = local.userName;
    if (!(out.userAvatar >= 0)) { out.userAvatar = local.userAvatar; out.avaCfg = local.avaCfg; }
    if (!out.avaCfg && local.avaCfg) out.avaCfg = local.avaCfg; // the avatar made in the maker
    return out;
  }

  const oneHas = st => !!st && ((st.lrnW || []).length + (st.hist || []).length + (st.xp || 0)) > 0;
  const hasProgress = st => oneHas(st) || Object.values((st && st.courses) || {}).some(oneHas);

  // As soon as the user signs in (or opens the app already signed in)
  async function syncOnLogin() {
    const snap = await F.getDoc(ref());
    const localUid = ls.get('de_uid');
    const local = snapshot();
    const localTs = Number(ls.get('de_updatedAt')) || 0;
    ls.set('de_uid', user.uid);
    if (!snap.exists()) {
      if (local.userName) await push();     // New account: upload what is on the device (in case they were studying as a guest)
      return;
    }
    const data = snap.data();
    let cloud = {};
    try { cloud = JSON.parse(data.state || '{}'); } catch (e) {}
    const cloudTs = Number(data.updatedAt) || 0;
    lastPushed = data.state || '';
    if (localUid === user.uid) {
      if (cloudTs > localTs) call('tzApplyState', cloud, cloudTs);
      else if (localTs > cloudTs) await push();
    } else if (!localUid && hasProgress(local)) {
      call('tzApplyState', merge(cloud, local), Date.now());
      await push();
    } else {
      call('tzApplyState', cloud, cloudTs);
    }
  }

  // On returning to the app: if another device has newer progress, fetch it
  async function pullIfNewer() {
    if (!user || window.inQuiz) return;
    try {
      const snap = await F.getDoc(ref());
      if (!snap.exists()) return;
      const data = snap.data();
      const cloudTs = Number(data.updatedAt) || 0;
      if (cloudTs > (Number(ls.get('de_updatedAt')) || 0) && !pushTimer) {
        lastPushed = data.state || '';
        call('tzApplyState', JSON.parse(data.state || '{}'), cloudTs);
      }
    } catch (e) {}
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { if (pushTimer) push(); }
    else pullIfNewer();
  });
  window.addEventListener('pagehide', () => { if (pushTimer) push(); });

  const api = {
    enabled: true,
    get user() { return user ? { uid: user.uid, email: user.email, name: user.displayName } : null; },
    schedulePush, pushNow: push,
    async signIn(provider) {
      try {
        if (provider === 'google') {
          const p = new A.GoogleAuthProvider();
          p.setCustomParameters({ prompt: 'select_account' });
          try {
            const cred = await A.signInWithPopup(auth, p);
            track(A.getAdditionalUserInfo(cred)?.isNewUser ? 'sign_up' : 'login', { method: 'google' });
          } catch (e) {
            if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) await A.signInWithRedirect(auth, p);
            else throw e;
          }
        }
        return '';
      } catch (e) { return msg(e); }
    },
    async emailAuth(mode, email, pass) {
      try {
        if (mode === 'signup') { await A.createUserWithEmailAndPassword(auth, email, pass); track('sign_up', { method: 'email' }); }
        else { await A.signInWithEmailAndPassword(auth, email, pass); track('login', { method: 'email' }); }
        return '';
      } catch (e) { return msg(e); }
    },
    async resetPassword(email) {
      try { await A.sendPasswordResetEmail(auth, email); return ''; } catch (e) { return msg(e); }
    },
    async signOut(opts) {
      if (!(opts && opts.skipPush)) { try { await push(); } catch (e) {} }
      clearTimeout(pushTimer); pushTimer = null;
      await A.signOut(auth);
    },
    async deleteData() {
      if (!user) return;
      clearTimeout(pushTimer); pushTimer = null;
      await F.deleteDoc(F.doc(db, 'leaderboard', user.uid)).catch(e => console.warn('Traumziel: board delete failed', e));
      await F.deleteDoc(ref());
    },
    // Ranking: the top 10 + the user's own rank (even beyond the top 10) + the number of participants
    async leaderboard() {
      if (!user) throw new Error('not signed in');
      await syncBoard().catch(e => console.warn('Traumziel: board sync failed', e));
      const col = F.collection(db, 'leaderboard'), snap = snapshot();
      // Rank must use the same total as the leaderboard rows (xpAll, all
      // courses). It used to use snapshot().xp, which is German only, so a
      // user studying Turkish/Japanese ranked lower than their shown XP.
      const myXp = Math.max(0, Math.floor(Number(snap.xpAll ?? snap.xp) || 0));
      const [top, total, above] = await Promise.all([
        F.getDocs(F.query(col, F.orderBy('xp', 'desc'), F.limit(BOARD_LIMIT))),
        F.getCountFromServer(col),
        F.getCountFromServer(F.query(col, F.where('xp', '>', myXp))),
      ]);
      return {
        rows: top.docs.map(d => ({ ...d.data(), me: d.id === user.uid })),
        total: total.data().count, myRank: above.data().count + 1, myXp, uid: user.uid,
      };
    },
  };
  window.TZCloud = api;

  try {
    const cred = await A.getRedirectResult(auth);
    if (cred) track(A.getAdditionalUserInfo(cred)?.isNewUser ? 'sign_up' : 'login', { method: 'google' });
  } catch (e) { const m = msg(e); if (m) call('tzOnAuthError', m); }

  let first = true;
  A.onAuthStateChanged(auth, async u => {
    user = u;
    if (first) call('tzOnCloudReady', true, !!u);   // First time: find out whether they are signed in before showing the sign-in buttons
    if (u) {
      try { await syncOnLogin(); } catch (e) { console.warn('Traumziel: sync failed', e); }
      syncBoard().catch(e => console.warn('Traumziel: board sync failed', e)); // so they enter the ranking even with no new progress
    }
    call('tzOnAuthChanged', api.user, first);
    first = false;
  });
}

start();
