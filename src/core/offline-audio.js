// Sounds that work offline and start at once.
//  • Every recorded word / sentence of the active course (audio/<folder>/<key>.mp3) and the textbook's recordings
//    (audio/<course>/book/<id>.mp3) are stored in the "tz-audio" cache, which the service worker serves from before
//    the network. Once stored, a sound plays instantly and with no connection.
//  • When a lesson opens, its own sounds are fetched first (small: a few hundred KB).
//  • The whole course downloads by itself in the background when the connection looks unmetered (not on mobile data
//    or "data saver"); otherwise the profile's "sounds offline" row starts it by hand and shows the progress.
const OA_CACHE = 'tz-audio';
const _oa = { running: false, done: 0, total: 0, stop: false, listeners: [] };

/** URLs of every sound the course can play: recorded clips, then the textbook's recordings. */
function oaCourseUrls(withBook) {
  const urls = [];
  if(_clips) for(const k of _clips.keys) urls.push(`audio/${_clips.v}/${k}.mp3`);
  if(withBook && COURSE.id !== 'de') {
    const ids = new Set();
    for(const L of LESSONS) {
      for(const r of L.reading || []) if(r.audio) ids.add(r.audio);
      for(const q of L.bookQuiz || []) if(q.audio) ids.add(q.audio);
    }
    for(const id of ids) urls.push(`audio/${COURSE.id}/book/${id}.mp3`);
  }
  return urls;
}
/** Sounds of one lesson: its words and examples, its reading lines, its textbook recordings. */
function oaLessonUrls(n) {
  const L = LESSONS[n - 1]; if(!L || !_clips) return [];
  const out = new Set(), clip = t => { if(!t) return; const k = tzClipKey(ttsClean(t)); if(_clips.keys.has(k)) out.add(`audio/${_clips.v}/${k}.mp3`); };
  for(const w of L.words || []) { clip(w.de); clip(w.ex); }
  for(const r of L.reading || []) { if(r.audio && COURSE.id !== 'de') out.add(`audio/${COURSE.id}/book/${r.audio}.mp3`); for(const l of r.lines || []) clip(l.de); }
  return [...out];
}
/** Stores the given sounds in the cache, a few at a time, skipping what is already there. */
async function oaFetchAll(urls, onStep) {
  if(!('caches' in window)) return 0;
  const cache = await caches.open(OA_CACHE);
  const have = new Set((await cache.keys()).map(r => new URL(r.url).pathname));
  const base = new URL('.', location.href);
  const todo = urls.filter(u => !have.has(new URL(u, base).pathname));
  let i = 0, stored = 0, failures = 0;
  const worker = async () => {
    while(i < todo.length && !_oa.stop && failures < 20) {
      const u = todo[i++];
      try { const r = await fetch(u, { cache: 'no-cache' }); if(r.ok) { await cache.put(new URL(u, base).href, r); stored++; } else failures++; }
      catch(e) { failures++; if(!navigator.onLine) { _oa.stop = true; } }
      if(onStep) onStep(urls.length - todo.length + i);
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  return stored;
}
/** How many of the course's sounds are stored already. */
async function oaCount(withBook) {
  if(!('caches' in window)) return { have: 0, total: 0 };
  const urls = oaCourseUrls(withBook), cache = await caches.open(OA_CACHE);
  const have = new Set((await cache.keys()).map(r => new URL(r.url).pathname)), base = new URL('.', location.href);
  return { have: urls.filter(u => have.has(new URL(u, base).pathname)).length, total: urls.length };
}
/** Downloads the whole course (and the textbook's recordings). Shows progress in the profile row. */
async function oaDownloadCourse(manual) {
  if(_oa.running || !_clips) return;
  _oa.running = true; _oa.stop = false;
  try { if(navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch(e) {}
  const urls = oaCourseUrls(true); _oa.total = urls.length; _oa.done = 0;
  oaPaint();
  await oaFetchAll(urls, d => { _oa.done = d; if(d % 25 === 0) oaPaint(); });
  _oa.running = false;
  const c = await oaCount(true); _oa.done = c.have; _oa.total = c.total;
  try { if(c.have >= c.total) localStorage.setItem(progressKey('audio_offline'), String(c.total)); } catch(e) {}
  oaPaint();
  if(manual) tzToast(c.have >= c.total ? 'تمام! كل الأصوات بقت شغالة من غير نت 🎧' : 'نزّلت جزء من الأصوات — كمّل لما النت يرجع');
}
/** The profile row: what is stored, and a button to download the rest. */
async function oaPaint() {
  const lbl = document.getElementById('oa-lbl'); if(!lbl) return;
  if(_oa.running) { lbl.textContent = `بينزّل… ${Math.min(100, Math.round(_oa.done / Math.max(1, _oa.total) * 100))}%`; lbl.style.color = '#6366f1'; return; }
  const c = await oaCount(true);
  const full = c.total && c.have >= c.total;
  lbl.textContent = !c.total ? '—' : full ? 'جاهزة ✓' : c.have ? `${Math.round(c.have / c.total * 100)}% — نزّل الباقي` : 'نزّلها';
  lbl.style.color = full ? 'var(--ok-text)' : '#6366f1';
}
function oaTap() { if(_oa.running) { tzToast('الأصوات بتنزل دلوقتي…'); return; } if(!navigator.onLine) { tzToast('محتاج نت عشان تنزّل الأصوات'); return; } vibe(); oaDownloadCourse(true); }
// A lesson's own sounds, fetched as soon as the lesson opens (even on mobile data: they are small)
function oaPrefetchLesson(n) { if(!navigator.onLine) return; setTimeout(() => oaFetchAll(oaLessonUrls(n)), 600); }
// The whole course in the background, once the app has settled, only on a connection that is not metered
function oaAutoStart() {
  const c = navigator.connection || {};
  const metered = c.saveData || c.type === 'cellular' || /(^|-)2g|3g/.test(c.effectiveType || '');
  if(!navigator.onLine || metered || !_clips) return;
  const idle = window.requestIdleCallback || (f => setTimeout(f, 1500));
  idle(() => oaDownloadCourse(false), { timeout: 8000 });
}
window.addEventListener('load', () => setTimeout(() => { if(_clips) oaAutoStart(); else setTimeout(oaAutoStart, 4000); }, 6000));
window.addEventListener('online', () => setTimeout(oaAutoStart, 3000));
