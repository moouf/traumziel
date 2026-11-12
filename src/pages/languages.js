// Choosing the language to learn:
//  • first launch: the welcome screen opens on a language step, before sign-in and the name;
//  • users from before Turkish and Japanese: the avatar tells them once that new languages are here;
//  • home: the flag next to the avatar opens the language switcher (each course with its progress).
// Switching saves the choice and reloads (setCourse); each course keeps its own progress.

// Drawn flags: emoji flags show as two letters on Windows
const LANG_FLAGS = {
  de: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#FFCE00"/><rect width="30" height="13.34" fill="#DD0000"/><rect width="30" height="6.67" fill="#000"/></svg>',
  tr: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.25" cy="10" r="4" fill="#E30A17"/><polygon fill="#fff" points="14.80,10.00 16.55,9.38 16.60,7.53 17.72,9.00 19.50,8.47 18.45,10.00 19.50,11.53 17.72,11.00 16.60,12.47 16.55,10.62"/></svg>',
  ja: '<svg viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/></svg>',
};
// What each course offers, for the language cards
const LANG_INFO = {
  de: { units: '12 درس', blurb: 'من الصفر لحد مستوى A1' },
  tr: { units: '8 وحدات', blurb: 'التحيات والأرقام والحياة اليومية' },
  ja: { units: '18 درس', blurb: 'الهيراجانا والكاتاكانا والمحادثات اليومية' },
};
const LANG_SEEN_KEY = 'tz_langs_seen';
const LANG_CHEVRON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>';

function langFlag(id, cls) { return `<span class="lang-flag ${cls || ''}">${LANG_FLAGS[id] || ''}</span>`; }
function langHasChosen() { try { return !!localStorage.getItem(COURSE_KEY); } catch(e) { return true; } }
// Courses this user has not been told about yet. Users from before the language step were all learning German
function langUnseen() {
  let seen = null;
  try { seen = JSON.parse(localStorage.getItem(LANG_SEEN_KEY) || 'null'); } catch(e) {}
  if(!Array.isArray(seen)) seen = ['de'];
  return COURSE_ORDER.filter(id => id !== COURSE.id && !seen.includes(id));
}
function langMarkSeen() { try { localStorage.setItem(LANG_SEEN_KEY, JSON.stringify(COURSE_ORDER)); } catch(e) {} }
// How far along a course is (any course, not only the active one): words learned out of the course's words when known
function langProgress(id) {
  const p = courseProgress(id);
  return { words: (p.lrnW || []).length, xp: Number(p.xp) || 0, started: courseHasProgress(p) };
}
function langSwitch(id) {
  if(id === COURSE.id) { langCloseSheet(); return; }
  vibe(30);
  tzTrack('course_switch', { from: COURSE.id, to: id });
  langMarkSeen();
  if(window.TZCloud && TZCloud.user) { try { TZCloud.pushNow(); } catch(e) {} } // the account has the latest progress before reloading
  setTimeout(() => setCourse(id), 120);
}
// A course card: flag, name, what it covers. `extra` goes at the end (progress, a check mark, an arrow)
function langCard(id, onclick, extra, cls) {
  const c = COURSES[id], info = LANG_INFO[id] || {};
  return `<button type="button" class="lang-card ${cls || ''}" onclick="${onclick}">
    ${langFlag(id)}
    <span class="lang-txt"><span class="lang-name">${c.name} <bdi class="lang-native">${c.native}</bdi></span>
      <span class="lang-blurb">${info.blurb || ''}</span>
      <span class="lang-meta">${info.units || ''} · <bdi>${c.level}</bdi></span></span>
    ${extra || ''}
  </button>`;
}

// ── First launch: the language step of the welcome screen ──
function renderWelcomeLangs() {
  const el = document.getElementById('wlc-lang-list');
  if(el) el.innerHTML = COURSE_ORDER.map(id => langCard(id, `pickWelcomeLang('${id}')`, `<span class="lang-go">${LANG_CHEVRON}</span>`)).join('');
}
// The welcome screen's way back to the language step (shows the language picked)
function paintWelcomeLangBack() {
  const b = document.getElementById('wlc-lang-back');
  if(b) b.innerHTML = `${langFlag(COURSE.id, 'sm')} بتتعلم ${COURSE.name} · غيّر اللغة`;
}
function wlcBackToLang() {
  renderWelcomeLangs();
  _wlcPending = _wlcStep;
  showWelcomeStep('lang');
  _wlcLangOpen = true;
}
function pickWelcomeLang(id) {
  vibe(30);
  tzTrack('course_pick', { course: id });
  langMarkSeen();
  try { localStorage.setItem(COURSE_KEY, id); } catch(e) {}
  if(id !== COURSE.id) { location.reload(); return; } // the welcome screen opens again on the next step
  _wlcLangOpen = false;
  showWelcomeStep(_wlcPending);
  tzDecideWelcomeStart();
}

// ── Home: the switcher ──
function paintLangChip() {
  const b = document.getElementById('home-lang');
  if(b) b.innerHTML = langFlag(COURSE.id) + '<span class="lang-chip-caret">' + LANG_CHEVRON + '</span>';
}
function openLangSheet() {
  const mine = COURSE_ORDER.filter(id => id === COURSE.id || langProgress(id).started);
  const others = COURSE_ORDER.filter(id => !mine.includes(id));
  const row = id => {
    const pr = langProgress(id), cur = id === COURSE.id;
    const extra = cur ? '<span class="lang-check" aria-label="بتذاكرها دلوقتي">✓</span>'
      : `<span class="lang-prog">${pr.words} كلمة</span>`;
    return langCard(id, `langSwitch('${id}')`, extra, cur ? 'on' : '');
  };
  let html = '<div class="lang-sec">بتتعلمها</div>' + mine.map(row).join('');
  if(others.length) html += '<div class="lang-sec">ضيف لغة جديدة</div>' + others.map(id => langCard(id, `langSwitch('${id}')`, '<span class="lang-add">ابدأ</span>')).join('');
  document.getElementById('lang-sheet-list').innerHTML = html;
  document.getElementById('lang-sheet').classList.add('on');
  tzTrack('course_menu_open', { course: COURSE.id });
}
function langCloseSheet() { const s = document.getElementById('lang-sheet'); if(s) s.classList.remove('on'); }

// ── Users from before: the avatar tells them about the new languages (once) ──
function langAnnounceDue() { return !!userName && langUnseen().length > 0; }
function langAnnounceMaybe(tries) {
  tries = tries || 0;
  if(!langAnnounceDue()) return;
  const cur = document.querySelector('.sc.on');
  if(document.getElementById('splash') || window.inQuiz || !cur || RV_BUSY.test(cur.id) || document.querySelector('.ava-sheet.on')) {
    if(tries < 20) setTimeout(() => langAnnounceMaybe(tries + 1), 1500);
    return;
  }
  const ids = langUnseen();
  langMarkSeen();
  const names = ids.map(id => COURSES[id].name);
  const list = names.length > 1 ? names.slice(0, -1).join(' و') + ' و' + names[names.length - 1] : names[0];
  const hello = /[؀-ۿ]/.test(userName) ? `أهلاً يا ${rvEsc(userName)}!` : `أهلاً يا <bdi>${rvEsc(userName)}</bdi>!`;
  rvSay(`${hello} 🎉 عندي ليك خبر حلو<small>${list} ${ids.length > 1 ? 'بقوا موجودين' : 'بقى موجود'} في Traumziel. ${ids.length > 1 ? 'تحب تذاكرهم كمان؟' : 'تحب تذاكره كمان؟'} تقدمك في ${COURSE.name} هيفضل محفوظ زي ما هو.</small>`, 'cheer');
  document.getElementById('rv-body').innerHTML =
    ids.map(id => langCard(id, `langAnnounceClose(); langSwitch('${id}')`, '<span class="lang-add">جرّب</span>')).join('') +
    `<button class="ava-sheet-close" onclick="vibe(); langAnnounceClose()">مش دلوقتي، هكمّل ${COURSE.name}</button>` +
    '<div class="lang-hint">تقدر تغيّر اللغة في أي وقت من العلم اللي جنب صورتك في الرئيسية</div>';
  document.getElementById('rv-sheet').classList.add('on');
  tzTrack('course_announce_shown', { courses: ids.join(',') });
}
function langAnnounceClose() { document.getElementById('rv-sheet').classList.remove('on'); }
window.addEventListener('load', () => setTimeout(langAnnounceMaybe, 1000));
