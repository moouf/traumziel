// Competition tab: podium, ranking, and the one-time announcement.

// ═════════ Competition: everyone with an account, ranked by points (XP) ═════════
// This data comes from other users: the name must pass through rvEsc and the avatar through avaFix (cpCfg) before drawing
const CP_MAX_AGE = 120000; // Do not fetch the ranking more than once every two minutes (each fetch costs about 12 Firestore reads)
let _cp = null, _cpLoading = false, _cpAfterAuth = false;
function cpSignedIn() { return !!(window.TZCloud && TZCloud.user); }
function cpCfg(e) {
  if(Number.isInteger(e.avatar) && AVATARS[e.avatar]) return AVATARS[e.avatar].cfg; // a ready-made avatar
  if(e.avatar !== AVA_CUSTOM || typeof e.avaCfg !== 'string') return null;
  try { return avaFix(JSON.parse(e.avaCfg)); } catch(err) { return null; }
}
function cpAva(e) {
  const c = cpCfg(e), a = Number.isInteger(e.avatar) ? AVATARS[e.avatar] : null;
  if(c) return `<span class="cp-ava" style="background:${avaBg(c)}">${avaDraw(c)}</span>`;
  if(a) return `<span class="cp-ava" style="background:${a.bg}">${avaSVG(e.avatar)}</span>`;
  return `<span class="cp-ava cp-ava-txt">${rvEsc([...String(e.name || '؟')][0].toUpperCase())}</span>`;
}
// On the podium the avatar stands with its body; with no avatar, the first letter in a circle
function cpFig(e, pose) {
  const c = cpCfg(e);
  return c ? `<div class="cp-fig">${avaDraw(c, { mode: 'body', pose })}</div>` : `<div class="cp-fig round">${cpAva(e)}</div>`;
}
function cpXp(n) { return `<span class="cp-xp" dir="ltr">${(Number(n) || 0).toLocaleString('en')} XP</span>`; }
function cpCol(e, place) {
  if(!e) return `<div class="cp-col p${place} empty" aria-hidden="true"><div class="cp-step"><b class="cp-num">${place}</b></div></div>`; // nobody in this place yet
  return `<div class="cp-col p${place}${e.me ? ' me' : ''}">${place === 1 ? '<span class="cp-crown" aria-hidden="true">👑</span>' : ''}${cpFig(e, place === 1 ? 'cheer' : 'idle')}<div class="cp-step"><b class="cp-num">${e.rank}</b><bdi class="cp-name">${rvEsc(e.name)}</bdi>${cpXp(e.xp)}</div></div>`;
}
// Order from the right: second · first in the middle · third
function cpPodium(top) { return `<div class="cp-podium">${cpCol(top[1], 2)}${cpCol(top[0], 1)}${cpCol(top[2], 3)}</div>`; }
function cpBoardHtml(d) {
  // Users with the same points share the same rank
  const rows = d.rows.map(r => Object.assign({}, r));
  rows.forEach((r, i) => { r.rank = i && rows[i - 1].xp === r.xp ? rows[i - 1].rank : i + 1; });
  if(!rows.length) return `<div class="cp-center">لسه محدش دخل المنافسة — كن أول واحد! 💪</div>`;
  return `<div class="cp-me"><b>#${d.myRank}</b><span>ترتيبك من ${d.total.toLocaleString('en')}</span>${cpXp(d.myXp)}</div>`
    + cpPodium(rows)
    + `<div class="cp-list">${rows.slice(3).map(r => `<div class="cp-row${r.me ? ' me' : ''}"><span class="cp-rank">${r.rank}</span>${cpAva(r)}<bdi class="cp-name">${rvEsc(r.name)}${r.me ? ' (انت)' : ''}</bdi>${cpXp(r.xp)}</div>`).join('')}</div>`;
}
function cpGuestHtml() {
  return `<div class="cp-empty"><span class="cp-empty-ico" aria-hidden="true">🏆</span><b>المنافسة للي عندهم حساب</b><span>اتنافس مع اللي بيتعلموا معاك بالنقط (XP)</span></div>`
    + `<div class="cp-center" style="padding-top:8px">سجّل بالإيميل وشوف ترتيبك الكام 🔥<button class="wlc-btn" onclick="vibe(); cpJoin()">سجّل دلوقتي</button></div>`;
}
async function cpRender(force) {
  const box = document.getElementById('cp-body');
  if(!box) return;
  if(!_tzCloudKnown) { box.innerHTML = '<div class="cp-center"><div class="wlc-spinner"></div></div>'; await tzWaitCloud(6000); }
  if(!cpSignedIn()) { _cp = null; box.innerHTML = cpGuestHtml(); return; }
  const uid = TZCloud.user.uid, have = _cp && _cp.uid === uid;
  if(have) box.innerHTML = cpBoardHtml(_cp.data);
  if((have && !force && Date.now() - _cp.at < CP_MAX_AGE) || _cpLoading) return;
  if(!have) box.innerHTML = '<div class="cp-center"><div class="wlc-spinner"></div></div>';
  _cpLoading = true;
  try {
    const data = await Promise.race([TZCloud.leaderboard(), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 15000))]);
    _cp = { uid, at: Date.now(), data };
    box.innerHTML = cpBoardHtml(data);
  } catch(e) {
    console.warn('Traumziel: leaderboard failed', e);
    if(!have) box.innerHTML = `<div class="cp-center">مش عارفين نجيب الترتيب دلوقتي — اتأكد من النت وجرّب تاني<button class="auth-link" onclick="vibe(); cpRender(true)">جرّب تاني</button></div>`;
  } finally { _cpLoading = false; }
}
function cpJoin() { _cpAfterAuth = true; openAuthSheet('signup'); }
// The announcement is shown once to everyone. With an account: see your rank. Without one: sign up and see your rank
function cpIntroDue() { try { return !localStorage.getItem('de_cp_intro'); } catch(e) { return false; } }
function cpIntroMaybe(tries) {
  tries = tries || 0;
  if(!cpIntroDue() || !userName) return;
  const cur = document.querySelector('.sc.on');
  if(document.getElementById('splash') || !_tzCloudKnown || window.inQuiz || !cur || RV_BUSY.test(cur.id) || document.querySelector('.ava-sheet.on')) {
    if(tries < 20) setTimeout(() => cpIntroMaybe(tries + 1), 1500);
    return;
  }
  if(!_tzCloudOn) return; // Accounts are unavailable right now (offline): show it next time
  try { localStorage.setItem('de_cp_intro', '1'); } catch(e) {}
  const signed = cpSignedIn();
  document.getElementById('cp-sub').textContent = (signed ? 'شوف انت الكام في الترتيب 🔥' : 'سجّل بالإيميل وشوف ترتيبك الكام 🔥') + ' اسمك وأفتارك ونقطك هيظهروا في الترتيب، والإيميل لأ.';
  document.getElementById('cp-go').textContent = signed ? 'شوف ترتيبك' : 'سجّل دلوقتي';
  document.getElementById('cp-sheet').classList.add('on');
  tzTrack('compete_intro_shown', { signed_in: signed });
}
function cpIntroClose() { const el = document.getElementById('cp-sheet'); if(el) el.classList.remove('on'); }
function cpIntroGo() {
  cpIntroClose();
  if(cpSignedIn()) goTo('s-compete'); else cpJoin();
}
window.addEventListener('load', () => setTimeout(cpIntroMaybe, 1000));
document.addEventListener('keydown', e => { if(e.key === 'Escape') cpIntroClose(); });
