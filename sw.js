// ═══════════════════════════════════════════════════════════════
// Traumziel — Service Worker
// • بيخلي التطبيق يشتغل من غير نت (بعد أول مرة)
// • التحديثات بتنزل لوحدها: كل فتحة بتجيب آخر نسخة من النت، ولو مفيش نت
//   (أو النت بطيء) بتفتح النسخة المحفوظة. VERSION بيتغير مع كل نشر (tools/build.mjs)
// ═══════════════════════════════════════════════════════════════
const VERSION = '__APP_VERSION__';
const CACHE = 'traumziel-' + VERSION;
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'cloud.js', 'firebase-config.js', 'privacy.html',
  'icons/favicon.svg', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
];
const AUDIO_CACHE = 'tz-audio';     // المقاطع مابتتغيرش: كاش لوحده مايتمسحش مع كل إصدار
const SLOW_NET_MS = 3500; // بعدها نفتح من النسخة المحفوظة بدل ما المستخدم يستنى

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

// الصفحات القديمة (قبل التحديث التلقائي) لسه فيها زرار "حدّث دلوقتي" — لو داسوا عليه نفتحلهم النسخة الجديدة
self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING' && e.source && 'navigate' in e.source) e.source.navigate(e.source.url).catch(() => {});
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('traumziel-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// من النت الأول (وبنحدّث النسخة المحفوظة)؛ ولو مفيش نت أو النت بطيء: من النسخة المحفوظة
function networkFirst(req, key) {
  const net = fetch(req).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)).catch(() => {}); }
    return res;
  });
  const slow = new Promise(r => setTimeout(() => r('slow'), SLOW_NET_MS));
  return Promise.race([net.catch(() => null), slow]).then(r => {
    if (r && r !== 'slow' && r.ok) return r;
    return caches.match(key, { ignoreSearch: true }).then(c => c || (r && r !== 'slow' ? r : net));
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           // Firebase / Google: من النت عادي
  if (url.pathname.startsWith('/__/')) return;               // صفحات تسجيل الدخول
  if (url.pathname.includes('/icons/')) {                    // الأيقونات مابتتغيرش: من النسخة المحفوظة
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
    return;
  }
  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {   // اللي اتسمع مرة يشتغل من غير نت
    e.respondWith(caches.open(AUDIO_CACHE).then(c => c.match(req).then(r => r || fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  const scope = new URL(self.registration.scope).pathname;
  const isApp = req.mode === 'navigate' && (url.pathname === scope || url.pathname === scope + 'index.html');
  e.respondWith(networkFirst(req, isApp ? 'index.html' : req));
});
