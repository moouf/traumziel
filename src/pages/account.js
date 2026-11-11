// Accounts and sync. cloud.js calls these functions and they call window.TZCloud.

// ═════════ Account and sync: cloud.js uses these functions ═════════
var _tzApplying = false, _tzCloudOn = false, _authMode = 'signin';
function tzGetState() {
  return { v: 1, userName, userAvatar, avaCfg: userAvaCfg, lrnW: [...lrnW], revW: [...revW], hist, wordStats, xp,
    bq: {1: bqAnswered, 2: bq2Answered, 3: bq3Answered, 4: bq4Answered, 5: bq5Answered, 6: bq6Answered,
         7: bq7Answered, 8: bq8Answered, 9: bq9Answered, 10: bq10Answered, 11: bq11Answered, 12: bq12Answered},
    fe: feAnswered };
}
function tzApplyState(st, ts) {
  if(!st || typeof st !== 'object') return;
  _tzApplying = true;
  try {
    if(st.userName) userName = st.userName;
    if(typeof st.userAvatar === 'number') userAvatar = st.userAvatar;
    if(st.avaCfg && typeof st.avaCfg === 'object') userAvaCfg = avaFix(st.avaCfg);
    lrnW = new Set(st.lrnW || []); revW = new Set(st.revW || []);
    hist = Array.isArray(st.hist) ? st.hist : []; wordStats = st.wordStats || {}; xp = Number(st.xp) || 0;
    const b = st.bq || {};
    bqAnswered = b[1] || {}; bq2Answered = b[2] || {}; bq3Answered = b[3] || {}; bq4Answered = b[4] || {};
    bq5Answered = b[5] || {}; bq6Answered = b[6] || {}; bq7Answered = b[7] || {}; bq8Answered = b[8] || {};
    bq9Answered = b[9] || {}; bq10Answered = b[10] || {}; bq11Answered = b[11] || {}; bq12Answered = b[12] || {};
    feAnswered = st.fe || {};
    saveState();
    try { localStorage.setItem('de_updatedAt', String(ts || Date.now())); } catch(e) {}
  } finally { _tzApplying = false; }
  tzRefreshScreen();
}
function tzEnterApp() {
  document.getElementById('s-welcome').classList.remove('on');
  document.getElementById('main-nav').style.display = 'flex';
  goTo('s-home');
}
function tzRefreshAccountUI() {
  const u = window.TZCloud && TZCloud.user;
  const row = document.getElementById('acc-row');
  if(row) row.style.display = _tzCloudOn ? '' : 'none';
  const lbl = document.getElementById('acc-lbl'), sub = document.getElementById('acc-sub');
  if(lbl) lbl.textContent = u ? 'تسجيل الخروج' : 'احفظ تقدمك بحساب';
  if(sub) sub.textContent = u ? (u.email || u.name || '') : 'وكمّل من أي جهاز';
  const have = document.getElementById('wlc-have-acc');
  if(have) have.style.display = (_tzCloudOn && !u) ? '' : 'none';
}
// cloud.js: accounts are ready (or unavailable)
// The welcome screen starts on the sign-in step. If accounts are unavailable (no network, for example) move on to the name and avatar step
var _tzCloudKnown = false, _tzCloudWaiters = [];
function tzWaitCloud(ms) {
  return new Promise(res => { if(_tzCloudKnown) return res(); _tzCloudWaiters.push(res); setTimeout(res, ms); });
}
function tzOnCloudReady(enabled, signedIn) {
  _tzCloudOn = !!enabled;
  _tzCloudKnown = true;
  _tzCloudWaiters.splice(0).forEach(f => f());
  if(document.getElementById('s-welcome').classList.contains('on')) {
    if(!_tzCloudOn) showWelcomeStep('profile');                       // no accounts (offline) → continue as a guest
    else if(!signedIn && _wlcStep === 'wait') showWelcomeStep('auth');
    else if(signedIn && _wlcStep !== 'profile') showWelcomeStep('wait'); // signed in → wait for their data
  }
  tzRefreshAccountUI();
}
// cloud.js: the user signed in / signed out
function tzOnAuthChanged(u, first) {
  tzRefreshAccountUI();
  if(!u) { if(_wlcStep === 'wait' && document.getElementById('s-welcome').classList.contains('on')) showWelcomeStep('auth'); return; }
  closeAuthSheet();
  if(document.getElementById('s-welcome').classList.contains('on')) {
    if(userName) { tzEnterApp(); if(!first) tzToast('أهلاً بيك تاني يا ' + userName + ' — تقدمك رجع'); }
    else {
      const inp = document.getElementById('wlc-name-inp');
      if(inp && !inp.value && u.name) { inp.value = u.name.split(' ')[0]; document.getElementById('wlc-start-btn').disabled = false; }
      showWelcomeStep('profile');
    }
  } else if(!first) {
    tzToast('تمام! تقدمك دلوقتي محفوظ في حسابك');
  }
  const onCp = (document.querySelector('.sc.on') || {}).id === 's-compete';
  if(onCp || _cpAfterAuth) { _cpAfterAuth = false; _cp = null; if(onCp) cpRender(true); else goTo('s-compete'); }
}
function tzOnAuthError(m) {
  const sheet = document.getElementById('auth-sheet');
  if(sheet && sheet.classList.contains('on')) { const e = document.getElementById('auth-err'); e.classList.remove('ok'); e.textContent = m; }
  else tzToast(m);
}
async function openAuthSheet(mode) {
  if(!window.TZCloud) await tzWaitCloud(8000);   // Still loading? Wait a little instead of showing an error
  if(!window.TZCloud) { tzToast('الحسابات مش متاحة دلوقتي — اتأكد من النت، أو جرّب من غير حساب'); return; }
  _authMode = mode || 'signin';
  renderAuthMode();
  const e = document.getElementById('auth-err'); e.textContent = ''; e.classList.remove('ok');
  document.getElementById('auth-sheet').classList.add('on');
}
function closeAuthSheet() { const sh = document.getElementById('auth-sheet'); if(sh) sh.classList.remove('on'); }
function toggleAuthMode() { _authMode = _authMode === 'signin' ? 'signup' : 'signin'; renderAuthMode(); document.getElementById('auth-err').textContent = ''; }
function renderAuthMode() {
  const up = _authMode === 'signup';
  document.getElementById('auth-ttl').textContent = up ? 'اعمل حساب جديد' : 'ادخل بحسابك';
  document.getElementById('auth-submit').textContent = up ? 'اعمل الحساب' : 'دخول';
  document.getElementById('auth-switch').textContent = up ? 'عندك حساب؟ ادخل' : 'معندكش حساب؟ اعمل حساب';
  document.getElementById('auth-forgot').style.display = up ? 'none' : '';
  const p = document.getElementById('auth-pass');
  p.setAttribute('autocomplete', up ? 'new-password' : 'current-password');
  p.placeholder = up ? 'كلمة السر (6 حروف على الأقل)' : 'كلمة السر';
}
async function tzSignIn(provider) {
  if(!window.TZCloud) await tzWaitCloud(8000);
  if(!window.TZCloud) { tzToast('الحسابات مش متاحة دلوقتي — اتأكد من النت، أو جرّب من غير حساب'); return; }
  const err = await TZCloud.signIn(provider);
  if(err) tzOnAuthError(err);
}
async function tzEmailSubmit() {
  const email = document.getElementById('auth-email').value.trim(), pass = document.getElementById('auth-pass').value;
  const e = document.getElementById('auth-err'); e.classList.remove('ok');
  if(!email || !pass) { e.textContent = 'اكتب الإيميل وكلمة السر'; return; }
  const btn = document.getElementById('auth-submit');
  btn.disabled = true; btn.textContent = 'لحظة...';
  const err = await TZCloud.emailAuth(_authMode, email, pass);
  btn.disabled = false; renderAuthMode();
  if(err) e.textContent = err;
}
async function tzForgot() {
  const email = document.getElementById('auth-email').value.trim();
  const e = document.getElementById('auth-err');
  if(!email) { e.classList.remove('ok'); e.textContent = 'اكتب الإيميل الأول وبعدين دوس "نسيت كلمة السر"'; return; }
  const err = await TZCloud.resetPassword(email);
  e.classList.toggle('ok', !err);
  e.textContent = err || 'بعتنالك إيميل فيه لينك تغيير كلمة السر';
}
async function accountRowTap() {
  const u = window.TZCloud && TZCloud.user;
  if(!u) { openAuthSheet('signup'); return; }
  if(!confirm('تسجّل خروج من ' + (u.email || 'حسابك') + '؟\nتقدمك محفوظ في حسابك وهيرجع لما تدخل تاني.')) return;
  try { await TZCloud.signOut(); } catch(e) {}
  try { const t = localStorage.getItem('de_theme'), a = localStorage.getItem('de_a2hs'), c = localStorage.getItem('de_cp_intro'); localStorage.clear(); if(t) localStorage.setItem('de_theme', t); if(a) localStorage.setItem('de_a2hs', a); if(c) localStorage.setItem('de_cp_intro', c); } catch(e) {}
  location.reload();
}
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeAuthSheet(); });
