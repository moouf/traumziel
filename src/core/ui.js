// Small UI helpers shared by every screen: theme, haptics, animations, XP display, toasts, text formatting.

// Every newly opened screen starts at the top. Before, it opened at the previous scroll position
function _resetScroll(id) {
  const el = document.getElementById(id);
  const sc = el && (el.classList.contains('sc') ? el : el.closest('.sc'));
  if(!sc) return;
  sc.querySelectorAll('*').forEach(e => { if(e.scrollTop) e.scrollTop = 0; });
}
// ── Global error suppressor for sandboxed iframe (localStorage SecurityError etc.) ──
window.addEventListener('error', function(e) {
  if(e.message && (e.message.includes('localStorage') || e.message.includes('SecurityError') || e.message.includes('Access is denied'))) {
    e.preventDefault(); return true;
  }
});
window.addEventListener('unhandledrejection', function(e) { e.preventDefault(); });
function toggleSound() {
  soundEnabled = !soundEnabled; saveState();
  document.getElementById('snd-lbl').textContent = soundEnabled?'مفعل':'مغلق';
  document.getElementById('snd-lbl').style.color = soundEnabled?'var(--ok-text)':'var(--bad-text)';
}
function applyTheme() {
  document.documentElement.setAttribute('data-theme', themeMode==='dark' ? 'dark' : 'light');
  const mc = document.querySelector('meta[name="theme-color"]');
  if(mc) mc.setAttribute('content', themeMode==='dark' ? '#000000' : '#eef2ff');
  _syncWelcomeThemeBtn();
  const lbl = document.getElementById('theme-lbl');
  const ico = document.getElementById('theme-ico');
  if(lbl){ lbl.textContent = themeMode==='dark' ? 'ليلي' : 'نهاري'; lbl.style.color = themeMode==='dark' ? '#818cf8' : '#6366f1'; }
  if(ico){ ico.innerHTML = themeMode==='dark'
    ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    : '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'; }
}
function _syncWelcomeThemeBtn() {
  const b = document.getElementById('wlc-theme'), i = document.getElementById('wlc-theme-ico');
  if(!b || !i) return;
  const dark = themeMode === 'dark';
  i.innerHTML = dark
    ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
    : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  b.setAttribute('aria-label', dark ? 'فعّل الوضع النهاري' : 'فعّل الوضع الليلي');
}
function toggleTheme() {
  themeMode = themeMode==='dark' ? 'light' : 'dark';
  saveState(); applyTheme();
}
function vibe(dur=30) { if(navigator.vibrate) navigator.vibrate(dur); }
function triggerAnim(id) {
  const el=document.getElementById(id);
  if(el){ el.classList.remove('fade-up'); void el.offsetWidth; el.classList.add('fade-up'); }
}
function updateXPUI() {
  const pXp = document.getElementById('prof-xp-val');
  if(pXp) pXp.textContent = xp;
  // The value is the active course's XP (the leaderboard shows the total
  // across courses), so say which course it belongs to.
  const pXl = document.getElementById('prof-xp-lbl');
  if(pXl) pXl.textContent = 'XP في ' + (typeof COURSE !== 'undefined' && COURSE.name ? COURSE.name : '');
}
function showFloatingXP(btn, amount=10) {
  const el=document.createElement('div'); el.className='floating-xp'; el.textContent=`+${amount} XP 🔥`;
  const rect=btn.getBoundingClientRect();
  el.style.left=(rect.left+rect.width/2-30)+'px';
  el.style.top=(rect.top-20)+'px';
  document.body.appendChild(el); setTimeout(()=>el.remove(),1000);
}
const msgs = ["ممتاز 🔥","كده تمام 👌","شغل عالي جداً 🚀","أسطورة! 💪","استمر يا بطل 🏆"];
function _btn(cls, label, fn) {
  return `<button class="btn ${cls}" onclick="vibe();${fn}" style="width:100%">${label}</button>`;
}
function getQTypeName(type) { return {mc:"اختيار متعدد",fill:"أكمل الفراغ",conj:"تصريف فعل",sentence:"رتّب الجملة",spell:"تهجئة ✏️",speak:"نطق 🎤"}[type]||type; }
// ── Format bilingual question text ──
// Isolates German/Turkish text inside Arabic sentences, so punctuation (? ! .) and quotes do not end up on the wrong side.
// The Latin run must include Turkish letters (ç ğ ı İ ö ş ü): without them a word like "adım" splits into
// "ad" + "ım" and the fragments reorder in RTL ("Benim ad ım Sara." reads as "m Sara.iBenim ad").
const _LATIN_RE = /[A-Za-zÄÖÜäöüßÇçĞğİıŞşÀ-ÖØ-öø-ÿĀ-ſƀ-ɏ]/;
function bidiFix(text) {
  if(text == null) return text;
  text = String(text);
  if(!_LATIN_RE.test(text) || /<[a-z]/i.test(text)) return text;
  const L = 'A-Za-zÄÖÜäöüßÇçĞğİıŞşÀ-ÖØ-öø-ÿĀ-ſƀ-ɏ';
  const re = new RegExp(`'[^'\\u0600-\\u06FF]*?[${L}][^'\\u0600-\\u06FF]*?'|[${L}][${L}0-9 ,\\-'’\\/_.]*[${L}0-9_](?:\\s*(?:\\.{3}|…))?[.?!]*|[${L}][.?!]*`, 'g');
  return text.replace(re, m => '<span dir="ltr">' + m + '</span>');
}
// Bubble HTML: isolate EVERY Latin/Japanese run with dir="ltr", even when the
// bubble has no Arabic at all (e.g. "Hallo" before a <span>), including
// accented Latin letters (é etc.). Tags already carrying dir="ltr" are left
// alone (their contents are not re-wrapped).
function avaBidiHtml(html) {
  const L = 'A-Za-zÄÖÜäöüßÇçĞğİıŞşÀ-ÖØ-öø-ÿĀ-ſƀ-ɏ';
  const latinRe = new RegExp(`[${L}][${L}0-9 ,\\-'’\\/_.]*[${L}0-9_](?:\\s*(?:\\.{3}|…))?[.?!]*|[${L}][.?!]*`, 'g');
  let ltrDepth = 0;
  return String(html).split(/(<[^>]+>)/g).map(part => {
    if(part.startsWith('<')) {
      const m = /^<\s*(\/?)\s*([a-zA-Z][\w-]*)/.exec(part);
      if(m) {
        if(m[1]) { if(ltrDepth > 0) ltrDepth--; }
        else if(/dir\s*=\s*["']ltr["']/i.test(part) && !/\/>$/.test(part)) ltrDepth++;
      }
      return part;
    }
    if(ltrDepth > 0) return part;
    return part
      .replace(latinRe, m => '<span dir="ltr">' + m + '</span>')
      .replace(/([\u3040-\u30FF\u4E00-\u9FFF][\u3040-\u30FF\u4E00-\u9FFF ]*)/g, '<bdi dir="ltr">$1</bdi>');
  }).join('');
}
const AVA_SPK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
// Arabic counted nouns: 1 → singular, 2 → dual, 3–10 → plural, 11+ → singular again
// (e.g. 1 سطر، 2 سطران، 3 أسطر، 11 سطر — 1 سؤال، 2 سؤالان، 3 أسئلة، 11 سؤال).
function arPlural(n, one, two, few, many) {
  return n === 1 ? one : n === 2 ? two : (n >= 3 && n <= 10) ? n + ' ' + few : n + ' ' + many;
}
function formatQText(text) {
  if(!text) return text;
  // Pattern 1: Arabic intro: 'German sentence' (optional trailing Arabic)
  const m1 = text.match(/^([^']*?:)\s*('[\s\S]*?')(.*)$/);
  if(m1) {
    const arabic = m1[1].trim();
    const trailing = (m1[3]||'').replace(/^[\s—–-]+/,'').trim();
    const trailingHtml = trailing ? `<span style="display:block;margin-top:4px;text-align:right">${bidiFix(trailing)}</span>` : '';
    return `<span style="display:block;text-align:right;margin-bottom:4px">${bidiFix(arabic)}</span><span class="bq-german-block">${m1[2]}</span>${trailingHtml}`;
  }
  // Pattern 2: 'German sentence' — Arabic
  const m2 = text.match(/^('[\s\S]*?')\s*[—–-]\s*(.+)$/);
  if(m2) {
    return `<span style="display:block;text-align:right;margin-bottom:4px">${bidiFix(m2[2])}</span><span class="bq-german-block">${m2[1]}</span>`;
  }
  return bidiFix(text);
}
// ── Word images via loremflickr ──
function getWordImg(w) {
  const kwMap = {
    grüßen:'greeting wave', befinden:'emotions happy', vorstellen:'meeting introduction',
    verben:'action people', wfragen:'question thinking', laender:'world travel',
    imkurs:'classroom study', wendungen:'speech conversation', zahlen:'numbers math',
    buchstaben:'alphabet letters', hobbys:'hobby sport leisure', berufe:'work profession job',
    zahlen2:'counting numbers', wochentage:'calendar week', zeit2:'clock time watch',
    persinfo:'identity document', verben2:'people activity', wendungen2:'friends talking',
  };
  const wkw = {
    'Hallo':'greeting wave hands','Guten Morgen':'sunrise morning coffee','Guten Abend':'evening sunset dusk',
    'Gute Nacht':'night stars sleep','Deutschland':'berlin germany','Österreich':'austria vienna',
    'die Schweiz':'switzerland mountain','der Arzt':'doctor medical hospital','das Krankenhaus':'hospital building',
    'das Restaurant':'restaurant dining food','das Auto':'car automobile','das Taxi':'taxi yellow cab',
    'die Schule':'school children classroom','die Universität':'university campus students',
    'das Schwimmbad':'swimming pool water','kochen':'cooking kitchen chef','reisen':'travel suitcase luggage',
    'das Wochenende':'weekend relax park','der Kurs':'course learning class','die Firma':'office business work',
    'spielen':'playing sport fun','singen':'singing music concert','tanzen':'dancing music party',
    'fotografieren':'photography camera','der Friseur':'hairdresser salon','das Foto':'photo camera',
    'Montag':'monday start week','Freitag':'friday celebration','der Abend':'evening night city',
    'der Name':'name tag identity','die Stadt':'city skyline urban',
  };
  const de = w.de.replace(/^(der|die|das)\s+/i,'').split(/[,\s]/)[0];
  const kw = wkw[w.de] || wkw[de] || kwMap[w.cat] || de;
  return `https://loremflickr.com/300/180/${encodeURIComponent(kw)}`;
}
function tzToast(t) {
  let el = document.getElementById('tz-toast');
  if(!el) { el = document.createElement('div'); el.id = 'tz-toast'; el.className = 'tz-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = t; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 3400);
}
