// ═══════════════════════════════════════════════════════════════
// Traumziel — Service Worker
// • بيخلي التطبيق يفتح بسرعة ويشتغل من غير نت (بعد أول مرة)
// • كل ما ننشر نسخة جديدة، VERSION بيتغير لوحده (tools/build.mjs)
//   فالمستخدم يشوف "فيه نسخة جديدة — حدّث دلوقتي"
// ═══════════════════════════════════════════════════════════════
const VERSION = '__APP_VERSION__';
const CACHE = 'traumziel-' + VERSION;
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'cloud.js', 'firebase-config.js', 'privacy.html',
  'icons/favicon.svg', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
  // مش بنعمل skipWaiting لوحدنا: المستخدم هو اللي يدوس "حدّث" عشان مايتقطعش في نص اختبار
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('traumziel-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           // Firebase / Google: من النت عادي
  if (url.pathname.startsWith('/__/')) return;               // صفحات تسجيل الدخول
  if (req.mode === 'navigate') {
    // صفحة التطبيق نفسها بتفتح من النسخة المحفوظة؛ أي صفحة تانية (زي privacy.html) من الكاش لو موجودة وإلا من النت
    const scope = new URL(self.registration.scope).pathname;
    const isApp = url.pathname === scope || url.pathname === scope + 'index.html';
    e.respondWith(
      caches.match(req, { ignoreSearch: true })
        .then(r => r || (isApp ? caches.match('index.html') : null))
        .then(r => r || fetch(req))
    );
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
});
