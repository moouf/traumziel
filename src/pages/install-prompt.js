// One-time "add to home screen" sheet on phones and tablets.

// ═════════ Add the app to the home screen: shown once only, and only on phones and tablets ═════════
// Android: a button opens the browser's install prompt · iPhone/iPad: steps (Safari has no install button)
// The name and logo come from manifest.webmanifest and apple-touch-icon
var _a2hsEvt = null;
const A2HS_SHARE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>`;
function a2hsPlatform() {
  const ua = navigator.userAgent || '';
  if(/FBAN|FBAV|FB_IAB|Instagram|Line\/|Snapchat|musical_ly|Bytedance|; wv\)/i.test(ua)) return ''; // in-app browsers cannot add to the home screen
  if(/iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios'; // newer iPads report themselves as a Mac
  if(/Android/i.test(ua)) return 'android'; // phone and tablet
  return ''; // desktop or laptop
}
function a2hsInstalled() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
function a2hsSeen() { try { return !!localStorage.getItem('de_a2hs'); } catch(e) { return true; } }
function a2hsMark() { try { localStorage.setItem('de_a2hs', '1'); } catch(e) {} }
function a2hsRender(p) {
  const canPrompt = p === 'android' && !!_a2hsEvt;
  const steps = canPrompt ? [] : p === 'ios'
    ? [`دوس على زرار المشاركة ${A2HS_SHARE} — ولو مش باين دوس على ⋯ الأول`, 'اختار «إضافة إلى الشاشة الرئيسية» <bdi dir="ltr">(Add to Home Screen)</bdi>', 'دوس «إضافة» <bdi dir="ltr">(Add)</bdi> — وهتلاقي Traumziel على الشاشة']
    : ['افتح قايمة المتصفح ⋮', 'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»', 'دوس «تثبيت» — وهتلاقي Traumziel على الشاشة'];
  document.getElementById('a2hs-steps').innerHTML = steps.map((s, i) => `<div class="a2hs-step"><span class="a2hs-num">${i + 1}</span><span>${s}</span></div>`).join('');
  document.getElementById('a2hs-add').style.display = canPrompt ? '' : 'none';
  document.getElementById('a2hs-close').textContent = canPrompt ? 'مش دلوقتي' : 'تمام';
}
function openA2hs(p) {
  a2hsMark(); // Already shown: it will not appear again even if it was closed
  a2hsRender(p);
  document.getElementById('a2hs-sheet').classList.add('on');
  tzTrack('a2hs_shown', { platform: p, mode: p === 'android' && _a2hsEvt ? 'prompt' : 'steps' });
}
function closeA2hs() { const sh = document.getElementById('a2hs-sheet'); if(sh) sh.classList.remove('on'); }
async function a2hsInstall() {
  const e = _a2hsEvt;
  if(!e) return;
  _a2hsEvt = null; // the install prompt works only once
  try { e.prompt(); const r = await e.userChoice; tzTrack('a2hs_result', { outcome: (r && r.outcome) || '' }); } catch(err) {}
  closeA2hs();
}
async function a2hsMaybeShow(tries) {
  const p = a2hsPlatform();
  if(!p || a2hsSeen()) return;
  if(a2hsInstalled()) { a2hsMark(); return; }
  // Splash still visible, in the middle of a quiz, or another sheet open? Wait a little
  if(document.getElementById('splash') || window.inQuiz || document.querySelector('.ava-sheet.on')) {
    tries = (tries || 0) + 1;
    if(tries < 20) setTimeout(() => a2hsMaybeShow(tries), 3000);
    return;
  }
  // Android with no install prompt? It may already be installed and opened from the browser
  if(p === 'android' && !_a2hsEvt && navigator.getInstalledRelatedApps) {
    try { if((await navigator.getInstalledRelatedApps()).length) { a2hsMark(); return; } } catch(e) {}
  }
  openA2hs(p);
}
window.addEventListener('beforeinstallprompt', e => {
  if(!a2hsPlatform()) return; // on a laptop let the browser behave normally
  e.preventDefault(); _a2hsEvt = e;
  const sh = document.getElementById('a2hs-sheet');
  if(sh && sh.classList.contains('on')) a2hsRender('android'); // Arrived late while the steps are showing? Turn them into a button
});
window.addEventListener('appinstalled', () => { a2hsMark(); closeA2hs(); });
window.addEventListener('load', () => setTimeout(a2hsMaybeShow, a2hsPlatform() === 'android' ? 3500 : 2000));
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeA2hs(); });
