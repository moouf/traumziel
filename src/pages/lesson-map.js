// The lessons list as a globe and each lesson as a metro line through its city.
//  • Lessons list: every lesson sits in a real city of the country whose language it teaches; the journey starts
//    in Cairo. The globe turns with a finger, zooms, and flies (with a little plane) to the next lesson once you
//    reach it. Tapping a pin shows that lesson in the sheet at the bottom.
//  • Inside a lesson: the city's street map with the lesson's sections as stations on one line; the avatar stands at
//    the first unfinished one and walks there when you come back having finished the one before.
// The screens still build their usual cards (lessons.js, course.js); lessonMap() reads those cards (tap action, icon,
// title, progress) so what each item opens never changes. World outlines: src/data/world.js (LMAP_WORLD).

const LMAP_HOME = ['القاهرة', 31.24, 30.04];
// One city per lesson, ordered as a tour whose legs never cross: [name, lon, lat]
const LMAP_CITIES = {
  de: [['هامبورج', 9.99, 53.55], ['هانوفر', 9.73, 52.37], ['كولونيا', 6.96, 50.94], ['فرانكفورت', 8.68, 50.11], ['شتوتجارت', 9.18, 48.78], ['زيورخ', 8.54, 47.38], ['ميونخ', 11.58, 48.14], ['سالزبورج', 13.05, 47.81], ['فيينا', 16.37, 48.21], ['دريسدن', 13.74, 51.05], ['لايبزيج', 12.37, 51.34], ['برلين', 13.40, 52.52]],
  tr: [['إسطنبول', 28.98, 41.01], ['إزمير', 27.14, 38.42], ['أنطاليا', 30.71, 36.90], ['قونية', 32.48, 37.87], ['أنقرة', 32.85, 39.93], ['كابادوكيا', 34.84, 38.64], ['سامسون', 36.33, 41.29], ['طرابزون', 39.72, 41.00]],
  ja: [['سابورو', 141.35, 43.06], ['هاكوداتي', 140.73, 41.77], ['أكيتا', 140.10, 39.72], ['موريوكا', 141.15, 39.70], ['سينداي', 140.87, 38.27], ['نيجاتا', 139.04, 37.92], ['نيكو', 139.60, 36.75], ['طوكيو', 139.69, 35.69], ['ماتسوموتو', 137.97, 36.24], ['كانازاوا', 136.66, 36.56], ['ناجويا', 136.91, 35.18], ['كيوتو', 135.77, 35.01], ['أوكاياما', 133.92, 34.66], ['كوتشي', 133.53, 33.56], ['هيروشيما', 132.46, 34.39], ['فوكوكا', 130.40, 33.59], ['ناجازاكي', 129.87, 32.75], ['كاجوشيما', 130.56, 31.60], ['أوكيناوا', 127.68, 26.21]],
};
const LMAP_ISO = { de: [276, 40, 756], tr: [792], ja: [392] }; // countries coloured on the globe
const LMAP_NEAR = { de: 24, tr: 13, ja: 20 };                  // camera distance on a lesson: neighbours ~80–120 px apart
// Landmarks written on a city's map; any other city gets the generic names
const LMAP_PLACES = {
  'هامبورج': ['الميناء', 'نهر الإلبه', 'بحيرة ألستر', 'سانت باولي', 'دار الأوبرا'], 'كولونيا': ['الكاتدرائية', 'نهر الراين', 'المدينة القديمة', 'حديقة الشعب', 'نويماركت'],
  'ميونخ': ['مارينبلاتس', 'الحديقة الإنجليزية', 'نهر إيزار', 'شفابينج', 'أولمبيا بارك'], 'برلين': ['بوابة براندنبورج', 'ألكسندر بلاتس', 'نهر شبري', 'تيرجارتن', 'كرويتسبيرج'],
  'فيينا': ['كاتدرائية شتيفان', 'قصر شونبرون', 'نهر الدانوب', 'براتر', 'الأوبرا'], 'إسطنبول': ['السلطان أحمد', 'تقسيم', 'البوسفور', 'جالاتا', 'قاضي كوي'],
  'أنطاليا': ['كاليتشي', 'شلالات دودن', 'الميناء القديم', 'شاطئ كونيالتي', 'بوابة هادريان'], 'أنقرة': ['أنيت قبر', 'القلعة', 'كيزيلاي', 'حديقة جينتشليك', 'أولوس'],
  'طوكيو': ['شيبويا', 'شينجوكو', 'نهر سوميدا', 'أساكوسا', 'حديقة أوينو'], 'كيوتو': ['معبد كينكاكوجي', 'جيون', 'نهر كامو', 'أراشيياما', 'فوشيمي إناري'],
  'أكيتا': ['قلعة كوبوتا', 'نهر أوموني', 'حديقة سينشو', 'سوق أكيتا', 'محطة أكيتا'], 'سابورو': ['حديقة أودوري', 'برج التلفزيون', 'سوسوكينو', 'نهر تويوهيرا', 'جبل موإيوا'],
};
// Previous points right and next points left, as reading goes in Arabic. Drawn, because ‹ › flip inside Arabic text
const LMAP_ARROW_PREV = '<svg class="lg-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LMAP_ARROW_NEXT = '<svg class="lg-arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LMAP_BOSS = /bookQuiz|BookQuiz|s-bookquiz|s-final-exam/; // the test at the end of a lesson's line
/** Is a boss station (book quiz / final exam) finished? From the saved answers, not the card. */
function lmBossDone(it) {
  if(/s-final-exam/.test(it.on)) return FINAL_EXAM.length > 0 && Object.keys(feAnswered || {}).length >= FINAL_EXAM.length;
  let n = null, m;
  if((m = /bookQuizStart\((\d+)\)/.exec(it.on))) n = +m[1];
  else if(/startBookQuiz2\(\)/.test(it.on)) n = 2;
  else if(/startBookQuiz\(\)/.test(it.on)) n = 1;
  else if((m = /s-bookquiz(\d*)/.exec(it.on))) n = +(m[1] || 1);
  if(n === null) return false;
  const total = ((LESSONS[n - 1] || {}).bookQuiz || []).length;
  const ans = (typeof bookQuizState !== 'undefined' && bookQuizState.answers[n]) || {};
  return total > 0 && Object.keys(ans).length >= total;
}
const LMAP_REDUCE = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e) { return false; } })();

/** The cards a screen built, as plain data. */
function lessonMapItems(cardsHtml) {
  const box = document.createElement('div');
  box.innerHTML = cardsHtml;
  const items = [...box.children].filter(c => c.classList.contains('ls-cat-card')).map(card => {
    const q = s => card.querySelector(s), txt = s => (q(s) ? q(s).textContent.trim() : '');
    const ico = q('.ls-cat-ico'), count = /(\d+)\s*\/\s*(\d+)/.exec(txt('.ls-cat-prog'));
    return {
      on: card.getAttribute('onclick') || '', here: card.classList.contains('here'), boss: LMAP_BOSS.test(card.getAttribute('onclick') || ''),
      color: card.style.borderRightColor || '#6366f1', icon: ico ? ico.innerHTML : '', iconBg: ico ? ico.style.background || ico.style.backgroundColor : '',
      name: txt('.ls-cat-name'), sub: txt('.ls-cat-count'),
      tracked: !!count, learned: count ? +count[1] : 0, total: count ? +count[2] : 0,
    };
  });
  items.forEach(it => { it.pct = it.total ? Math.round(it.learned / it.total * 100) : 0; it.done = it.tracked && it.total > 0 && it.learned >= it.total; });
  // A book-quiz ("boss") station has no word count, so it can never be done
  // from the card — it is done when all its questions are answered.
  items.forEach(it => { if(it.boss && !it.done) it.done = lmBossDone(it); });
  return items;
}
/** kind: 'lessons' (the list of lessons → globe) or 'lesson' (the sections of one lesson → its city). */
function lessonMap(cardsHtml, kind) {
  const items = lessonMapItems(cardsHtml);
  if(!items.length) return cardsHtml;
  if(kind === 'lessons') { Promise.resolve().then(lglobeMount); return lglobeHtml(items); }
  Promise.resolve().then(lcityMount);
  return lcityHtml(items);
}
const lmEsc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lmCss = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const lmSeen = { get(k) { try { return JSON.parse(localStorage.getItem(progressKey('map_' + k)) || 'null'); } catch(e) { return null; } }, set(k, v) { try { localStorage.setItem(progressKey('map_' + k), JSON.stringify(v)); } catch(e) {} } };

// ═════════ Globe math (orthographic projection, no library) ═════════
const LM_RAD = Math.PI / 180;
function lmVec(lon, lat) { const a = lon * LM_RAD, b = lat * LM_RAD; return [Math.cos(b) * Math.cos(a), Math.cos(b) * Math.sin(a), Math.sin(b)]; }
function lmLL(v) { return [Math.atan2(v[1], v[0]) / LM_RAD, Math.asin(Math.max(-1, Math.min(1, v[2]))) / LM_RAD]; }
function lmDist(a, b) { const p = lmVec(a[0], a[1]), q = lmVec(b[0], b[1]); return Math.acos(Math.max(-1, Math.min(1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2]))); }
// Point at fraction t of the great circle from a to b (both [lon, lat])
function lmSlerp(a, b, t) {
  const p = lmVec(a[0], a[1]), q = lmVec(b[0], b[1]), d = lmDist(a, b);
  if(d < 1e-6) return a.slice();
  const s1 = Math.sin((1 - t) * d) / Math.sin(d), s2 = Math.sin(t * d) / Math.sin(d);
  return lmLL([p[0] * s1 + q[0] * s2, p[1] * s1 + q[1] * s2, p[2] * s1 + q[2] * s2]);
}
const lmEase = k => (k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

// ═════════ Lessons list: the globe ═════════
const _lg = { items: [], lon: LMAP_HOME[1], lat: LMAP_HOME[2], zoom: 1, sel: 0, at: 0, anim: null, plane: null, pins: [], loop: 0, cv: null };
function lglobeHtml(items) {
  const n = LESSONS.length, lessons = items.slice(0, n), extras = items.slice(n);
  _lg.items = lessons; _lg.extras = extras;
  _lg.at = Math.max(0, lessons.findIndex(it => it.here));
  if(lessons.every(it => it.done)) _lg.at = n - 1;
  _lg.sel = _lg.at;
  return `<div class="lg" id="lg"><canvas class="lg-cv" id="lg-cv" aria-label="كرة أرضية عليها الدروس — اسحب عشان تلفها ودوس على أي درس"></canvas>
    <div class="lg-tools"><button type="button" onclick="vibe(); lgZoom(1.7)" aria-label="قرّب">＋</button><button type="button" onclick="vibe(); lgZoom(1 / 1.7)" aria-label="بعّد">－</button><button type="button" onclick="vibe(); lgGo(_lg.at)" aria-label="روح للدرس اللي انت فيه">◎</button><button type="button" onclick="vibe(); lgWorld()" aria-label="شوف العالم كله">🌐</button></div>
    <div class="lg-coord" id="lg-coord" aria-hidden="true"></div>
    <div class="lg-sheet" id="lg-sheet"></div></div>`;
}
function lgCity(i) { const c = (LMAP_CITIES[COURSE.id] || [])[i]; return c ? { name: c[0], ll: [c[1], c[2]] } : { name: '', ll: [LMAP_HOME[1], LMAP_HOME[2]] }; }
function lgSheet() {
  const el = document.getElementById('lg-sheet'); if(!el) return;
  const i = _lg.sel, it = _lg.items[i], c = lgCity(i), L = LESSONS[i] || {};
  const prev = i ? lgCity(i - 1) : { name: LMAP_HOME[0], ll: [LMAP_HOME[1], LMAP_HOME[2]] };
  const km = Math.round(lmDist(prev.ll, c.ll) * 6371).toLocaleString('en');
  const state = it.done ? 'خلصته ✓' : i === _lg.at ? 'انت هنا' : it.pct ? 'بدأته' : 'لسه جاي';
  const ll = `${Math.abs(c.ll[1]).toFixed(2)}°${c.ll[1] >= 0 ? 'N' : 'S'} ${Math.abs(c.ll[0]).toFixed(2)}°${c.ll[0] >= 0 ? 'E' : 'W'}`;
  const extras = (_lg.extras || []).map(x => `<button type="button" class="lg-chip" onclick="vibe(); ${lmEsc(x.on)}">${lmEsc(x.boss ? '🎓 ' + x.name.replace(/🎓/g, '').trim() : x.name)}</button>`).join('');
  // at the lesson you are on the card shows your avatar; elsewhere the lesson's number
  const badge = i === _lg.at ? `<div class="lg-ava" style="--c:${it.color}">${avaFigure('wave')}</div>` : `<div class="lg-num" style="--c:${it.color}">${it.done ? '✓' : i + 1}</div>`;
  el.innerHTML = `<div class="lg-row">${badge}<div class="lg-info">
      <div class="lg-kick">${lmEsc(L.title || it.name)} · ${state}</div><h3>${lmEsc(L.topic || it.sub)}</h3>
      <div class="lg-meta"><span>📍 ${c.name}</span><span dir="ltr" class="lg-mono">${ll}</span><span>${km} كم من ${prev.name}</span></div></div></div>
    <div class="lg-bar"><i style="width:${it.pct}%;background:${it.color}"></i></div>
    <div class="lg-btns"><button type="button" class="lg-go" onclick="vibe(); ${lmEsc(it.on)}">${it.done ? 'ادخل وراجع' : 'ادخل الدرس'} <span class="lg-sub">${it.learned}/${it.total}</span></button>
      </div>
    <div class="lg-nav"><button type="button" class="lg-alt" onclick="vibe(); lgPick(${i - 1})" ${i > 0 ? '' : 'disabled'}>${LMAP_ARROW_PREV}<span>الدرس اللي قبله</span></button><button type="button" class="lg-alt" onclick="vibe(); lgPick(${i + 1})" ${i < _lg.items.length - 1 ? '' : 'disabled'}><span>الدرس اللي بعده</span>${LMAP_ARROW_NEXT}</button></div>
    ${extras ? `<div class="lg-extras">${extras}</div>` : ''}`;
}
// The world outlines (src/data/world.js, ~90 KB) load the first time the globe is shown, not with the app
let _lgWorld = null;
function lgLoadWorld() {
  if(typeof LMAP_WORLD !== 'undefined') return Promise.resolve();
  if(_lgWorld) return _lgWorld;
  const bundled = !/^__/.test(window.APP_VERSION || '__');
  _lgWorld = new Promise(res => { const s = document.createElement('script'); s.src = bundled ? `world.js?v=${encodeURIComponent(window.APP_VERSION)}` : 'src/data/world.js'; s.onload = res; s.onerror = () => { _lgWorld = null; res(); }; document.head.appendChild(s); });
  return _lgWorld;
}
function lglobeMount() {
  lgLoadWorld().then(() => { if(_lg.cv) lgDraw(); }); // draw the countries once they arrive
  const cv = document.getElementById('lg-cv'); if(!cv || cv === _lg.cv) return;
  _lg.cv = cv; _lg.ctx = cv.getContext('2d');
  // Where we were last time: if you have moved on since, the camera starts at the old lesson and flies to the new one
  const seen = lmSeen.get('globe'), near = LMAP_NEAR[COURSE.id] || 14;
  lgSize(); lgSheet();
  if(seen === null) { const h = [LMAP_HOME[1], LMAP_HOME[2]]; _lg.lon = h[0]; _lg.lat = h[1]; _lg.zoom = .95; lgFly(lgCity(_lg.at).ll, near, 2600, 400); }
  else if(seen !== _lg.at && seen >= 0 && seen < _lg.items.length) { const a = lgCity(seen).ll, b = lgCity(_lg.at).ll; _lg.lon = a[0]; _lg.lat = a[1]; _lg.zoom = near; lgFly(b, near, 0, 500, true); }
  else { const b = lgCity(_lg.sel).ll; _lg.lon = b[0]; _lg.lat = b[1]; _lg.zoom = near; }
  lmSeen.set('globe', _lg.at);
  lgBind(cv); lgTick();
}
function lgSize() {
  const cv = _lg.cv; if(!cv) return false;
  const r = cv.getBoundingClientRect(); if(!r.width || !r.height) return false;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if(cv.width !== Math.round(r.width * dpr) || cv.height !== Math.round(r.height * dpr)) { cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr); }
  _lg.W = r.width; _lg.H = r.height; _lg.dpr = dpr; _lg.base = Math.min(r.width, r.height) * .42;
  const sh = document.getElementById('lg-sheet'); _lg.cy = (r.height - (sh ? sh.offsetHeight + 24 : 200)) / 2 + 20;
  return true;
}
// Redraw while the screen is showing; stop when it is gone (another render made a new canvas, or the screen closed)
function lgTick() {
  cancelAnimationFrame(_lg.loop);
  const step = () => {
    if(!_lg.cv || !_lg.cv.isConnected) return;
    if(_lg.cv.offsetParent !== null && lgSize()) lgDraw();
    _lg.loop = requestAnimationFrame(step);
  };
  _lg.loop = requestAnimationFrame(step);
}
function lgProject(lon, lat) { // → [x, y, visible]
  const R = _lg.base * _lg.zoom, l0 = _lg.lon * LM_RAD, p0 = _lg.lat * LM_RAD, l = lon * LM_RAD, p = lat * LM_RAD;
  const x = Math.cos(p) * Math.sin(l - l0), y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l - l0);
  const z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l - l0);
  return [_lg.W / 2 + R * x, _lg.cy - R * y, z, x, y];
}
function lgDraw() {
  const c = _lg.ctx, W = _lg.W, H = _lg.H, R = _lg.base * _lg.zoom, cx = W / 2, cy = _lg.cy;
  c.setTransform(_lg.dpr, 0, 0, _lg.dpr, 0, 0); c.clearRect(0, 0, W, H);
  // halo and ocean
  const halo = c.createRadialGradient(cx, cy, R * .92, cx, cy, R * 1.16); halo.addColorStop(0, lmCss('--lg-halo')); halo.addColorStop(1, 'rgba(0,0,0,0)');
  c.fillStyle = halo; c.beginPath(); c.arc(cx, cy, R * 1.16, 0, 7); c.fill();
  const sea = c.createRadialGradient(cx - R * .35, cy - R * .4, R * .1, cx, cy, R); sea.addColorStop(0, lmCss('--lg-ocean')); sea.addColorStop(1, lmCss('--lg-ocean2'));
  c.fillStyle = sea; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
  // graticule every 10°
  c.strokeStyle = lmCss('--lg-grat'); c.lineWidth = .7;
  for(let lon = -180; lon < 180; lon += 10) lgLine(c, Array.from({ length: 37 }, (_, k) => [lon, -90 + k * 5]));
  for(let lat = -80; lat <= 80; lat += 10) lgLine(c, Array.from({ length: 73 }, (_, k) => [-180 + k * 5, lat]));
  // countries: the ones of this course highlighted
  const iso = LMAP_ISO[COURSE.id] || [], land = lmCss('--lg-land'), focus = lmCss('--lg-focus');
  c.lineWidth = .6; c.strokeStyle = lmCss('--lg-edge');
  const WORLD = typeof LMAP_WORLD !== 'undefined' ? LMAP_WORLD : []; // empty until world.js has loaded
  for(const [id, pts] of WORLD) { c.fillStyle = iso.includes(id) ? focus : land; if(lgRing(c, pts)) { c.fill(); c.stroke(); } }
  c.lineWidth = 1.4; c.strokeStyle = lmCss('--lg-focus-edge');
  for(const [id, pts] of WORLD) if(iso.includes(id) && lgRing(c, pts)) c.stroke();
  // the route: Cairo → lesson 1 → …; the travelled part solid
  const route = [[LMAP_HOME[1], LMAP_HOME[2]], ..._lg.items.map((_, i) => lgCity(i).ll)];
  c.lineCap = 'round';
  for(let i = 0; i < route.length - 1; i++) {
    const walked = i <= _lg.at; c.setLineDash(walked ? [] : [2, 7]);
    c.strokeStyle = walked ? lmCss('--lg-accent') : lmCss('--lg-todo'); c.lineWidth = walked ? 3.2 : 2.2;
    lgLine(c, Array.from({ length: 33 }, (_, k) => lmSlerp(route[i], route[i + 1], k / 32)));
  }
  c.setLineDash([]);
  // home
  const hp = lgProject(LMAP_HOME[1], LMAP_HOME[2]);
  if(hp[2] > .02) { c.fillStyle = '#fff'; c.beginPath(); c.arc(hp[0], hp[1], 12, 0, 7); c.fill(); c.fillStyle = '#0f766e'; c.beginPath(); c.arc(hp[0], hp[1], 9.5, 0, 7); c.fill(); c.font = '11px "Segoe UI Emoji","Apple Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('🏠', hp[0], hp[1] + .5); }
  // pins: touching ones spread apart around their real place, tied to it by a thin line
  const P = _lg.items.map((it, i) => { const ll = lgCity(i).ll, p = lgProject(ll[0], ll[1]); return p[2] > .02 ? { i, x0: p[0], y0: p[1], x: p[0], y: p[1], r: i === _lg.sel || i === _lg.at ? 15 : 11.5 } : null; }).filter(Boolean);
  for(let it = 0; it < 60; it++) { let moved = false;
    for(let a = 0; a < P.length; a++) for(let b = a + 1; b < P.length; b++) {
      const A = P[a], B = P[b], dx = B.x - A.x, dy = B.y - A.y, d = Math.hypot(dx, dy), need = A.r + B.r + 7;
      if(d < need) { const k = (need - d) / 2, ux = d > .02 ? dx / d : Math.cos(b), uy = d > .02 ? dy / d : Math.sin(b); A.x -= ux * k; A.y -= uy * k; B.x += ux * k; B.y += uy * k; moved = true; }
    }
    P.forEach(q => { q.x += (q.x0 - q.x) * .04; q.y += (q.y0 - q.y) * .04; });
    if(!moved) break; }
  _lg.pins = P;
  P.forEach(q => { if(Math.hypot(q.x - q.x0, q.y - q.y0) < 2) return;
    c.strokeStyle = lmCss('--lg-muted'); c.globalAlpha = .7; c.lineWidth = 1.2; c.beginPath(); c.moveTo(q.x0, q.y0); c.lineTo(q.x, q.y); c.stroke(); c.globalAlpha = 1;
    c.fillStyle = lmCss('--lg-text'); c.beginPath(); c.arc(q.x0, q.y0, 2.4, 0, 7); c.fill(); });
  const t = performance.now();
  [...P].sort((a, b) => (a.i === _lg.sel) - (b.i === _lg.sel)).forEach(q => {
    const it = _lg.items[q.i], on = it.done || q.i <= _lg.at || it.pct > 0, fill = on ? it.color : lmCss('--lg-todo');
    if(q.i === _lg.at && !_lg.anim) { c.fillStyle = lmCss('--lg-halo'); c.beginPath(); c.arc(q.x, q.y, q.r + 9 + (LMAP_REDUCE ? 0 : 3 * Math.sin(t / 300)), 0, 7); c.fill(); }
    if(q.i === _lg.sel) { c.strokeStyle = lmCss('--lg-accent'); c.lineWidth = 3; c.beginPath(); c.arc(q.x, q.y, q.r + 6, 0, 7); c.stroke(); }
    c.fillStyle = '#fff'; c.beginPath(); c.arc(q.x, q.y, q.r + 2.5, 0, 7); c.fill();
    c.fillStyle = fill; c.beginPath(); c.arc(q.x, q.y, q.r, 0, 7); c.fill();
    c.fillStyle = '#fff'; c.font = `900 ${q.r > 12 ? 13 : 11}px "thmanyah-sans",Cairo,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(it.done ? '✓' : String(q.i + 1), q.x, q.y + .5);
  });
  // city names beside their pins, the selected and current first, never covering a pin or another name
  if(_lg.zoom > 2.2) {
    c.font = '800 11.5px "thmanyah-sans",Cairo,sans-serif'; c.textBaseline = 'middle';
    const boxes = P.map(q => [q.x - q.r - 3, q.y - q.r - 3, q.x + q.r + 3, q.y + q.r + 3]);
    const order = [...P].sort((a, b) => ((b.i === _lg.sel) * 2 + (b.i === _lg.at)) - ((a.i === _lg.sel) * 2 + (a.i === _lg.at)));
    order.forEach(q => {
      const name = lgCity(q.i).name, w = c.measureText(name).width + 14, h = 19;
      const tries = [[q.x + q.r + 5, q.y - h / 2], [q.x - q.r - 5 - w, q.y - h / 2], [q.x - w / 2, q.y - q.r - 6 - h], [q.x - w / 2, q.y + q.r + 6]];
      const spot = tries.find(([x, y]) => x > 4 && x + w < W - 52 && y > 4 && y + h < _lg.cy * 2 - 20 && !boxes.some(b => x < b[2] && x + w > b[0] && y < b[3] && y + h > b[1]));
      if(!spot) return; const [x, y] = spot; boxes.push([x, y, x + w, y + h]);
      c.fillStyle = lmCss('--lg-card'); c.globalAlpha = .93; c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, 9) : c.rect(x, y, w, h); c.fill(); c.globalAlpha = 1;
      c.fillStyle = q.i === _lg.sel ? lmCss('--lg-accent') : lmCss('--lg-text'); c.textAlign = 'center'; c.fillText(name, x + w / 2, y + h / 2 + 1);
    });
  }
  // the plane while flying
  if(_lg.plane) { const p = lgProject(_lg.plane[0], _lg.plane[1]); if(p[2] > 0) { c.font = '22px "Segoe UI Emoji","Apple Color Emoji",sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('✈️', p[0], p[1]); } }
  const el = document.getElementById('lg-coord'); if(el) el.innerHTML = `LAT ${Math.abs(_lg.lat).toFixed(2)}°${_lg.lat >= 0 ? 'N' : 'S'}<br>LON ${Math.abs(_lg.lon).toFixed(2)}°${_lg.lon >= 0 ? 'E' : 'W'}`;
}
// A path through points; points on the far side are left out (lines), or pushed onto the horizon (rings, for filling)
function lgLine(c, pts) {
  c.beginPath(); let pen = false;
  for(const [lon, lat] of pts) { const p = lgProject(lon, lat); if(p[2] <= 0) { pen = false; continue; } if(pen) c.lineTo(p[0], p[1]); else { c.moveTo(p[0], p[1]); pen = true; } }
  c.stroke();
}
function lgRing(c, pts) {
  const R = _lg.base * _lg.zoom; let any = false, minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
  c.beginPath();
  for(let k = 0; k < pts.length; k += 2) {
    let p = lgProject(pts[k] / 10, pts[k + 1] / 10), x = p[0], y = p[1];
    if(p[2] <= 0) { const m = Math.hypot(p[3], p[4]) || 1; x = _lg.W / 2 + R * p[3] / m; y = _lg.cy - R * p[4] / m; } else any = true;
    if(x < minx) minx = x; if(x > maxx) maxx = x; if(y < miny) miny = y; if(y > maxy) maxy = y;
    if(k) c.lineTo(x, y); else c.moveTo(x, y);
  }
  c.closePath();
  return any && maxx > 0 && minx < _lg.W && maxy > 0 && miny < _lg.H;
}
// ── Camera: a flight turns along the great circle, zooming out on the way and back in at the end ──
function lgFly(ll, endZoom, ms, delay, withPlane) {
  if(_lg.anim) cancelAnimationFrame(_lg.anim.id);
  const from = [_lg.lon, _lg.lat], z0 = _lg.zoom, dist = lmDist(from, ll);
  const peak = Math.max(1, Math.min(z0, endZoom) / (1 + dist * 2.6));
  const dur = LMAP_REDUCE ? 1 : (ms || Math.max(900, Math.min(2600, dist * 3800)));
  const pa = withPlane ? from.slice() : null;
  const anim = _lg.anim = { id: 0 };
  const start = performance.now() + (LMAP_REDUCE ? 0 : delay || 0);
  const step = now => {
    if(_lg.anim !== anim) return;
    const k = Math.max(0, Math.min(1, (now - start) / dur)), e = lmEase(k);
    [_lg.lon, _lg.lat] = lmSlerp(from, ll, e);
    _lg.zoom = k < .5 ? z0 + (peak - z0) * (1 - Math.pow(1 - k * 2, 3)) : peak + (endZoom - peak) * Math.pow((k - .5) * 2, 3);
    _lg.plane = pa && k > 0 && k < 1 ? lmSlerp(pa, ll, e) : null;
    if(k < 1) anim.id = requestAnimationFrame(step); else { _lg.anim = null; _lg.plane = null; }
  };
  anim.id = requestAnimationFrame(step);
}
function lgPick(i) { _lg.sel = i; lgSheet(); lgSize(); lgFly(lgCity(i).ll, Math.max(_lg.zoom, LMAP_NEAR[COURSE.id] || 14)); }
function lgGo(i) { lgPick(i); }
function lgZoom(f) { lgFly([_lg.lon, _lg.lat], Math.max(.9, Math.min(40, _lg.zoom * f)), 420); }
function lgWorld() { lgFly(lgCity(_lg.sel).ll, .95, 1400); }
// ── Touch: drag turns the globe, two fingers or the wheel zoom, a tap on a pin selects that lesson ──
function lgBind(cv) {
  const pts = new Map(); let downAt = null, moved = 0, pinch = 0;
  cv.addEventListener('pointerdown', e => { try { cv.setPointerCapture(e.pointerId); } catch(err) {} pts.set(e.pointerId, [e.clientX, e.clientY]); downAt = [e.clientX, e.clientY]; moved = 0; if(_lg.anim) { cancelAnimationFrame(_lg.anim.id); _lg.anim = null; _lg.plane = null; } });
  cv.addEventListener('pointermove', e => {
    if(!pts.has(e.pointerId)) return;
    const last = pts.get(e.pointerId), dx = e.clientX - last[0], dy = e.clientY - last[1]; pts.set(e.pointerId, [e.clientX, e.clientY]);
    if(pts.size === 2) { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if(pinch) _lg.zoom = Math.max(.9, Math.min(40, _lg.zoom * d / pinch)); pinch = d; moved = 99; return; }
    moved = Math.max(moved, downAt ? Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) : 99);
    if(moved < 10) return; // still a tap, not a drag: do not turn the globe yet
    const k = 57.3 / (_lg.base * _lg.zoom);
    _lg.lon = ((_lg.lon - dx * k / Math.max(.2, Math.cos(_lg.lat * LM_RAD)) + 540) % 360) - 180;
    _lg.lat = Math.max(-80, Math.min(80, _lg.lat + dy * k));
  });
  const up = e => {
    pts.delete(e.pointerId); if(pts.size < 2) pinch = 0;
    if(moved < 10 && downAt) { const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top; let best = -1, bd = 34;
      _lg.pins.forEach(q => { const d = Math.hypot(q.x - x, q.y - y); if(d < bd) { bd = d; best = q.i; } });
      if(best >= 0) { vibe(); lgPick(best); } }
    downAt = null;
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); _lg.zoom = Math.max(.9, Math.min(40, _lg.zoom * (e.deltaY < 0 ? 1.12 : .89))); }, { passive: false });
}

// ═════════ Inside a lesson: its city, the sections as stations on one line ═════════
const _lc = { pts: [], at: 0, key: '' };
// First station that is not finished: a word station with words left, else the
// first untracked non-boss station, else the last station (the boss).
const firstOpen = items => { let k = items.findIndex(it => it.tracked && !it.done); if(k < 0) k = items.findIndex(it => !it.tracked && !it.boss); return k < 0 ? items.length - 1 : k; };
function lcityHtml(items) {
  const n = appState.currentLesson || 1, city = (LMAP_CITIES[COURSE.id] || [])[n - 1] || ['', 0, 0], key = 'city' + n;
  // The "next station" label stays on the first unfinished one (PR #7):
  // it must not park on a station merely peeked at. The AVATAR, though,
  // stands where the user last was: the station they last opened
  // (lmSeen 'cityN_last'), falling back to the first unfinished one
  // when nothing was opened yet in this lesson. The boss counts too:
  // if it was opened, the avatar stands there.
  const next = firstOpen(items);
  const last = lmSeen.get(key + '_last');
  const at = (typeof last === 'number' && last >= 0 && last < items.length) ? last : next;
  _lc.items = items; _lc.at = at; _lc.key = key; _lc.city = city[0];
  const gap = 118, top = 124, H = top + (items.length - 1) * gap + 90;
  _lc.gap = gap; _lc.top = top; _lc.H = H;
  // the summary on top: words learned across the lesson's sections, and stations left
  const tracked = items.filter(it => it.tracked), total = tracked.reduce((s, it) => s + it.total, 0), learned = tracked.reduce((s, it) => s + it.learned, 0);
  const pct = total ? Math.round(learned / total * 100) : 0, left = items.filter(it => !it.done).length;
  const allDone = items.length > 0 && items.every(it => it.done);
  const hero = `<div class="lc-hero"><div class="lc-ring" style="--p:${pct}"><b>${pct}%</b></div><div class="lc-hero-t"><b>${city[0] ? `📍 ${city[0]} · ` : ''}${allDone ? 'خلصت الدرس 🎉' : pct >= 100 ? 'خلصت كلمات الدرس 🎉' : learned ? 'كمّل من حيث وقفت' : 'يلا نبدأ الدرس'}</b><span>${allDone ? 'كل المحطات خلصت ✓ — راجع أي محطة تحب' : `المحطة الجاية: ${lmEsc(items[next].name)} · باقي ${left} ${left > 2 && left < 11 ? 'محطات' : 'محطة'}`}</span></div></div>`;
  return hero + `<div class="lc" style="height:${H}px"><svg class="lc-map" aria-hidden="true"></svg><div class="lc-layer"></div></div>`;
}
// A station was tapped and opened: remember it, so the avatar stands
// there next time the map is shown. The lesson key is embedded in the
// tap so it still records the right lesson even if another map was
// rendered in between. This records the AVATAR's place only — the
// "next station" label never reads this key (see lcityHtml).
function lcTap(key, k) { lmSeen.set(key + '_last', k); }
function lcityMount() {
  // German lessons each have their own screen, so several maps can exist: mount the one just rendered
  const box = [...document.querySelectorAll('.lc')].find(b => !b.dataset.ready); if(!box) return;
  box.dataset.ready = '1';
  const w = box.clientWidth || 360, items = _lc.items, n = items.length, gap = _lc.gap, top = _lc.top, H = _lc.H;
  _lc.pts = items.map((_, k) => [w - (k % 2 ? 78 : 50), top + k * gap]);
  const P = _lc.pts, d = `M${P[0][0]} ${P[0][1]} ` + P.slice(1).map((p, k) => `C${P[k][0]} ${P[k][1] + gap * .5} ${p[0]} ${p[1] - gap * .5} ${p[0]} ${p[1]}`).join(' ');
  // a stylised street map: blocks, a park, a river and two main roads
  let s = `<rect width="${w}" height="${H}" class="lc-land"/>`;
  for(let y = -20, r = 0; y < H; y += 78, r++) for(let x = -30 + (r % 2) * 22; x < w; x += 74) s += `<rect x="${x}" y="${y}" width="62" height="64" rx="7" class="lc-block"/>`;
  s += `<path d="M-10 ${H * .28} Q${w * .3} ${H * .24} ${w * .45} ${H * .31} L${w * .45} ${H * .42} Q${w * .2} ${H * .46} -10 ${H * .42} Z" class="lc-park"/>`;
  s += `<path d="M${w + 20} ${H * .08} Q${w * .7} ${H * .2} ${w * .62} ${H * .38} T${w * .28} ${H * .7} Q${w * .1} ${H * .86} ${w * .3} ${H + 20}" class="lc-river"/>`;
  for(let x = 36; x < w; x += 74) s += `<path d="M${x} -10 V${H + 10}" class="lc-road-c"/><path d="M${x} -10 V${H + 10}" class="lc-road"/>`;
  for(let y = 50; y < H; y += 78) s += `<path d="M-10 ${y} H${w + 10}" class="lc-road-c"/><path d="M-10 ${y} H${w + 10}" class="lc-road"/>`;
  s += `<path d="M-10 ${H * .62} L${w + 10} ${H * .52}" class="lc-major-c"/><path d="M-10 ${H * .62} L${w + 10} ${H * .52}" class="lc-major"/><path d="M${w * .18} -10 L${w * .82} ${H + 10}" class="lc-major-c"/><path d="M${w * .18} -10 L${w * .82} ${H + 10}" class="lc-major"/>`;
  s += `<path d="${d}" class="lc-line-c"/><path d="${d}" class="lc-line"/><path d="${d}" class="lc-walked"/>`;
  const svg = box.querySelector('.lc-map'); svg.setAttribute('viewBox', `0 0 ${w} ${H}`); svg.innerHTML = s;
  // stations, their signs, landmark names between them, and the avatar
  const names = LMAP_PLACES[_lc.city] || ['الميدان الكبير', 'حديقة المدينة', 'النهر', 'السوق القديم', 'المحطة الرئيسية'];
  let h = '';
  names.forEach((t, k) => { const j = k * 2 + 1; if(j < n) h += `<span class="lc-place" style="top:${(top + (j - .5) * gap).toFixed(0)}px">📍 ${t}</span>`; });
  items.forEach((it, k) => {
    const [x, y] = P[k], isNow = k === _lc.at, cls = it.boss ? 'end' : it.done ? 'done' : isNow ? 'now' : it.tracked ? 'todo' : 'open';
    const tap = `onclick="vibe(); lcTap('${_lc.key}', ${k}); ${lmEsc(it.on)}"`;
    h += `<button type="button" class="lc-st ${cls}" style="left:${x}px;top:${y}px;--c:${it.color}" ${tap} aria-label="${lmEsc(it.name)}">${it.boss ? '🏁' : ''}</button>`;
    const bar = it.tracked && (it.done || it.pct || isNow) ? `<i class="lc-bar"><u style="width:${it.pct}%;background:${it.color}"></u></i>` : '';
    h += `<div class="lc-sign ${cls === 'todo' ? 'todo' : ''}" style="top:${y}px;right:${(w - x + 30).toFixed(0)}px;--c:${it.color};--bg:${it.iconBg || 'var(--card-soft)'}" ${tap}><div class="lc-ico">${it.boss ? '🏁' : it.icon}</div><div class="lc-txt"><b>${lmEsc(it.name)}</b><span>${lmEsc(it.sub)}${it.done ? ' · ✓' : ''}</span>${bar}</div></div>`;
  });
  h += `<div class="lc-walker" aria-hidden="true">${avaFigure(_lc.at >= n - 1 ? 'cheer' : 'idle')}</div>`;
  box.querySelector('.lc-layer').innerHTML = h;
  // the avatar walks from where it stood last time, if you have moved on since
  const seen = lmSeen.get(_lc.key), from = typeof seen === 'number' && seen >= 0 && seen < n ? seen : _lc.at;
  lmSeen.set(_lc.key, _lc.at);
  lcWalk(box, from, _lc.at);
}
function lcLenAt(path, k) { const tot = path.getTotalLength(), ty = _lc.pts[k][1]; let lo = 0, hi = tot;
  for(let j = 0; j < 28; j++) { const mid = (lo + hi) / 2; if(path.getPointAtLength(mid).y < ty - .5) lo = mid; else hi = mid; } return hi; }
function lcWalk(box, from, to) {
  const path = box.querySelector('.lc-walked'), wk = box.querySelector('.lc-walker'); if(!path || !wk) return;
  const tot = path.getTotalLength(), a = lcLenAt(path, from), b = lcLenAt(path, to), sc = path.closest('.ls-cats');
  path.style.strokeDasharray = tot;
  const set = L => { const p = path.getPointAtLength(L); wk.style.left = p.x + 'px'; wk.style.top = p.y + 'px'; path.style.strokeDashoffset = tot - L; };
  const mid = path.getPointAtLength((a + b) / 2), off = box.offsetTop;
  if(sc) sc.scrollTop = Math.max(0, off + mid.y - sc.clientHeight * .45);
  set(a);
  if(a === b || LMAP_REDUCE) { set(b); return; }
  const t0 = performance.now() + 450, dur = 1000 + 320 * Math.abs(to - from);
  wk.classList.add('walking');
  const step = now => { if(!path.isConnected) return; const k = Math.max(0, Math.min(1, (now - t0) / dur)), L = a + (b - a) * lmEase(k); set(L); if(k < 1) requestAnimationFrame(step); else wk.classList.remove('walking'); };
  requestAnimationFrame(step);
}
