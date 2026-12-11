// Accounts and sync. cloud.js calls these functions and they call window.TZCloud.

// ═════════ Account and sync: cloud.js uses these functions ═════════
var _tzApplying = false, _tzCloudOn = false, _authMode = 'signin';
// The account holds every course: German progress at the top level (where it always was), the others under `courses`
function tzGetState() {
  const courses = {};
  let xpAll = 0;
  for(const id of COURSE_ORDER) {
    const p = courseProgress(id);
    xpAll += Number(p.xp) || 0;
    if(id !== 'de' && courseHasProgress(p)) courses[id] = p;
  }
  return Object.assign({ v: 2, userName, userAvatar, avaCfg: userAvaCfg }, courseProgress('de'), { courses, xpAll });
}
function tzApplyState(st, ts) {
  if(!st || typeof st !== 'object') return;
  _tzApplying = true;
  try {
    if(st.userName) userName = st.userName;
    if(typeof st.userAvatar === 'number') userAvatar = st.userAvatar;
    if(st.avaCfg && typeof st.avaCfg === 'object') userAvaCfg = avaFix(st.avaCfg);
    tzApplyCourse('de', st);
    for(const [id, p] of Object.entries(st.courses || {})) if(COURSES[id] && id !== 'de') tzApplyCourse(id, p);
    saveState();
    try { localStorage.setItem('de_updatedAt', String(ts || Date.now())); } catch(e) {}
  } finally { _tzApplying = false; }
  tzRefreshScreen();
}
// One course's progress from the account: the active course goes to memory, any other to its saved keys
function tzApplyCourse(id, p) {
  if(!p || typeof p !== 'object') return;
  if(id !== COURSE.id) { writeCourseProgress(id, p); return; }
  lrnW = new Set(p.lrnW || []); revW = new Set(p.revW || []);
  // Learned wins: a word must never sit in both sets, or it is counted twice
  // (once as learned, once as "needs review").
  revW.forEach(de => { if(lrnW.has(de)) revW.delete(de); });
  hist = Array.isArray(p.hist) ? p.hist : []; wordStats = p.wordStats || {}; xp = Number(p.xp) || 0;
  const b = p.bq || {};
  for(let n = 1; n <= LESSON_COUNT; n++) bookQuizState.answers[n] = b[n] || {};
  feAnswered = p.fe || {};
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
