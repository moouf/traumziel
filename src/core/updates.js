// Service worker registration and silent auto-update of an open page.

// ═════════ Updates: installed on their own, without asking the user ═════════
// Every launch fetches the latest version from the network (sw.js). If the open page turns out to be older than what was downloaded
// (the app stayed open, or the network was slow) we reload at a moment that does not disturb the user:
// right after launch while still on the home screen, or while the app is in the background. Never in the middle of a quiz or a study session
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
    if(Date.now() - last < 60000) return; // we have just reloaded, do not loop
    const cur = document.querySelector('.sc.on').id;
    if(document.visibilityState !== 'hidden' && !(performance.now() < 20000 && (cur === 's-home' || cur === 's-welcome'))) return;
    reloading = true;
    tzTrack('app_auto_update');
    try { sessionStorage.setItem('tz_upd_at', String(Date.now())); } catch(e) {} // without the splash screen again
    location.reload();
  };
  navigator.serviceWorker.addEventListener('controllerchange', async () => {
    try {
      // Wait for the new version to finish installing (it is the one that clears the old cache), then check whether this page is older than it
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
