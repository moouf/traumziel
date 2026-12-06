// ═══════════════════════════════════════════════════════════════
// Traumziel — Service Worker
// • Lets the app work offline (after the first visit)
// • Updates install on their own: every launch fetches the latest version from the network, and with no network
//   (or a slow one) the saved copy opens. VERSION changes with every release (tools/build.mjs)
// ═══════════════════════════════════════════════════════════════
const VERSION = '__APP_VERSION__';
const CACHE = 'traumziel-' + VERSION;
const FILES = [
  './', 'index.html', 'manifest.webmanifest', 'cloud.js', 'firebase-config.js', 'privacy.html',
  'icons/favicon.svg', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  // Every course's data, so switching language works offline too (index.html asks for courses/<id>.js?v=…)
  'courses/de.js', 'courses/tr.js', 'courses/ja.js',
  // each course's list of recorded sounds: without it no recording plays offline
  'audio/index.json', 'audio/tr/index.json', 'audio/ja/index.json',
  // fonts and the lessons globe's world map: loaded as files, kept for offline
  'world.js', 'fonts/thmanyah-sans-400.woff2', 'fonts/thmanyah-sans-500.woff2', 'fonts/thmanyah-sans-700.woff2', 'fonts/thmanyah-sans-900.woff2', 'fonts/thmanyah-display-400.woff2', 'fonts/thmanyah-display-700.woff2', 'fonts/thmanyah-display-900.woff2', 'fonts/tz-ruqaa-700.woff2',
];
const AUDIO_CACHE = 'tz-audio';     // Clips never change: a cache of their own that is not cleared with each release
const SLOW_NET_MS = 3500; // after this, open from the saved copy instead of making the user wait

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

// Old pages (from before auto-update) still have an "update now" button. If it is pressed, open the new version for them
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

// Network first (and refresh the saved copy). With no network or a slow one: the saved copy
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
  if (url.origin !== self.location.origin) return;           // Firebase / Google: straight from the network
  if (url.pathname.startsWith('/__/')) return;               // sign-in pages
  if (url.pathname.includes('/icons/')) {                    // Icons never change: from the saved copy
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req)));
    return;
  }
  if (url.pathname.includes('/audio/') && url.pathname.endsWith('.mp3')) {   // anything heard once plays offline
    e.respondWith(caches.open(AUDIO_CACHE).then(c => c.match(req).then(r => r || fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; }))));
    return;
  }
  const scope = new URL(self.registration.scope).pathname;
  const isApp = req.mode === 'navigate' && (url.pathname === scope || url.pathname === scope + 'index.html');
  e.respondWith(networkFirst(req, isApp ? 'index.html' : req));
});
