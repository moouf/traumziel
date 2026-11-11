// Service worker registration and silent auto-update of an open page.

// ═════════ التحديثات: بتنزل لوحدها من غير ما نسأل المستخدم ═════════
// كل فتحة بتجيب آخر نسخة من النت (sw.js). ولو الصفحة المفتوحة طلعت أقدم من اللي نزل
// (التطبيق فضل مفتوح، أو النت كان بطيء) بنعمل reload في وقت مايضايقش:
// أول ما يفتح وهو لسه في الرئيسية، أو والتطبيق في الخلفية — وأبداً مش في نص اختبار أو مذاكرة
(function() {
  if(!('serviceWorker' in navigator) || !window.isSecureContext) return;
  const BUSY = /^s-(study|quiz|artikel-challenge|bookquiz\d*|final-exam|grammar-quiz|rd)$/;
  let outdated = false, reloading = false;
  const safe = () => {
    const cur = document.querySelector('.sc.on'), inp = document.getElementById('wlc-name-inp');
    if(!cur || window.inQuiz || document.querySelector('.ava-sheet.on')) return false;
    if(cur.id === 's-welcome') return !(inp && inp.value.trim());
    return !BUSY.test(cur.id);
  };
  const tryReload = () => {
    if(!outdated || reloading || !safe()) return;
    let last = 0; try { last = +sessionStorage.getItem('tz_upd_at') || 0; } catch(e) {}
    if(Date.now() - last < 60000) return; // لسه عاملين reload — مانلفّش في دايرة
    const cur = document.querySelector('.sc.on').id;
    if(document.visibilityState !== 'hidden' && !(performance.now() < 20000 && (cur === 's-home' || cur === 's-welcome'))) return;
    reloading = true;
    tzTrack('app_auto_update');
    try { sessionStorage.setItem('tz_upd_at', String(Date.now())); } catch(e) {} // من غير شاشة البداية تاني
    location.reload();
  };
  navigator.serviceWorker.addEventListener('controllerchange', async () => {
    try {
      // نستنى النسخة الجديدة تخلص (هي اللي بتمسح الكاش القديم) وبعدين نشوف الصفحة دي أقدم منها ولا لأ
      const c = navigator.serviceWorker.controller;
      if(c && c.state !== 'activated') await new Promise(r => c.addEventListener('statechange', () => { if(c.state === 'activated' || c.state === 'redundant') r(); }));
      outdated = !(await caches.keys()).includes('traumziel-' + window.APP_VERSION);
    } catch(e) {}
    tryReload();
  });
  document.addEventListener('visibilitychange', tryReload);
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('sw.js');
      setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
      document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible') reg.update().catch(() => {}); });
    } catch(e) {}
  });
})();
