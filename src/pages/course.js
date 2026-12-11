// Lesson pages for the courses built on the shared lesson list (Turkish, Japanese).
// German keeps its own per-lesson screens (lessons.js); here one screen serves every lesson:
//   s-course-lesson  the lesson's sections, grammar, reading and textbook quiz
//   s-course-list    the lesson's grammar topics or reading texts
//   s-course-bq      the textbook quiz (shared engine in book-quiz.js)

let _courseLesson = 1;           // lesson shown on s-course-lesson
let _courseListKind = 'grammar'; // what s-course-list shows: 'grammar' | 'reading'

const COURSE_ICONS = {
  grammar: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  reading: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
  quiz: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  chevron: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg>',
};

/** One row on a lesson page or list (the same card the German lesson pages use). */
function courseCard({ onclick, color, bg, icon, name, sub, pct, count }) {
  const bar = pct === undefined ? '' : `<div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${pct}%;background:${color}"></div></div>${count ? `<span class="ls-cat-num">${count}</span>` : ''}</div>`;
  return `<div class="ls-cat-card" onclick="vibe(); ${onclick}" style="border-right-color:${color}">
    <div class="ls-cat-ico" style="background:${bg}">${icon}</div>
    <div class="ls-cat-info"><div class="ls-cat-name">${name}</div><div class="ls-cat-count">${sub}</div>${bar}</div>
    <div style="color:${color}">${COURSE_ICONS.chevron}</div>
  </div>`;
}

function courseOpenLesson(n) {
  _courseLesson = n;
  appState.currentLesson = n; // the lesson's city map and the avatar's place depend on it
  oaPrefetchLesson(n);
  currentCatSource = 'lesson' + n;
  lastCatsScreen = 's-course-lesson';
  try { localStorage.setItem(progressKey('last_lesson'), n); } catch(e) {}
  goTo('s-course-lesson');
  _resetScroll('s-course-lesson');
}

function courseRenderLesson() {
  const L = LESSONS[_courseLesson - 1];
  if(!L) return;
  document.getElementById('cl-title').textContent = `${L.title} · ${L.topic}`;
  let html = L.cats.map(cat => {
    const p = catProgress(L.words, cat.key);
    return courseCard({ onclick: `lessonOpenCategory(${L.n},'${cat.key}')`, color: cat.color, bg: cat.bg, icon: cat.icon,
      name: cat.name, sub: wordsAr(p.n), pct: p.pct, count: `${p.learned}/${p.n}` });
  }).join('');
  if(L.grammar && L.grammar.length) html += courseCard({ onclick: "courseShowList('grammar')", color: 'var(--text-primary)', bg: 'var(--card-soft)',
    icon: COURSE_ICONS.grammar, name: 'القواعد', sub: L.grammarSummary || `${L.grammar.length} ${L.grammar.length > 2 ? 'قواعد' : 'قاعدة'}` });
  if(L.reading && L.reading.length) html += courseCard({ onclick: "courseShowList('reading')", color: '#06b6d4', bg: '#ecfeff',
    icon: COURSE_ICONS.reading, name: 'القراءة والاستماع', sub: L.readingSummary || `${L.reading.length} ${L.reading.length > 2 ? 'نصوص' : 'نص'}` });
  if(COURSE.features.articles) html += courseCard({ onclick: `lessonStartArtikel(${L.n})`, color: '#8b5cf6', bg: '#f3e8ff',
    icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    name: 'Artikel Challenge', sub: 'اختبار ذكي — der / die / das' });
  // German lessons 1 and 2 keep their own quiz screens (they have spelling and speaking questions)
  const bqOpen = COURSE.id === 'de' && L.n === 1 ? "goTo('s-bookquiz')" : COURSE.id === 'de' && L.n === 2 ? 'startBookQuiz2()' : `bookQuizStart(${L.n})`;
  if(L.bookQuiz && L.bookQuiz.length) html += courseCard({ onclick: bqOpen, color: '#f59e0b', bg: 'var(--tint-orange)',
    icon: COURSE_ICONS.quiz, name: 'اختبر نفسك', sub: (COURSE.id === 'de' && L.n === 4) ? `${L.bookQuiz.length} سؤال — أطول اختبار في المستوى (بيجمع قواعد الأكل)` : `${L.bookQuiz.length} سؤال على الدرس` });
  document.getElementById('cl-cats').innerHTML = lessonMap(html, 'lesson');
  document.getElementById('bqc-title').textContent = `اختبر نفسك — ${L.title}`;
}

function courseShowList(kind) {
  _courseListKind = kind;
  goTo('s-course-list');
  _resetScroll('s-course-list');
}

function courseRenderList() {
  const L = LESSONS[_courseLesson - 1];
  if(!L) return;
  const reading = _courseListKind === 'reading';
  document.getElementById('clist-title').textContent = (reading ? '📖 القراءة والاستماع — ' : '📘 القواعد — ') + L.title;
  const items = (reading ? L.reading : L.grammar) || [];
  document.getElementById('clist-body').innerHTML = items.map((item, i) => reading
    ? courseCard({ onclick: `lessonReadingOpen(${L.n},${i})`, color: '#06b6d4', bg: '#ecfeff', icon: COURSE_ICONS.reading,
        name: item.title ? `${item.scene ? item.scene + ' — ' : ''}<span dir="ltr">${item.title}</span>` : `مشهد ${item.scene}`, sub: arPlural(item.lines.length, 'سطر واحد', 'سطران', 'أسطر', 'سطر') })
    : courseCard({ onclick: `lessonGrammarOpen(${L.n},${i})`, color: 'var(--text-primary)', bg: 'var(--card-soft)', icon: COURSE_ICONS.grammar,
        name: item.title, sub: item.sub || `${item.sections.length} ${item.sections.length > 2 ? 'أجزاء' : 'جزء'}` })
  ).join('');
}

// ── Textbook audio ──
// The book's own recordings (audio/<course>/book/<file>.mp3): one shared player, one track at a time.
let _bookTrack = null;

function bookTrackButton(file) {
  const f = String(file).replace(/'/g, '');
  return `<button type="button" class="book-track" data-track="${f}" onclick="event.stopPropagation(); vibe(); playBookTrack('${f}', this)">
    <span class="book-track-ico">▶</span><span>اسمع التسجيل من الكتاب</span></button>`;
}

function playBookTrack(file, btn) {
  const playing = _bookTrack && !_bookTrack.paused && _bookTrack.dataset.file === file;
  stopBookTrack();
  if(playing) return; // a second tap stops it
  try { window.speechSynthesis.cancel(); } catch(e) {}
  const a = new Audio(), url = `audio/${COURSE.id}/book/${file}.mp3`;
  a.dataset.file = file;
  a.onended = a.onpause = () => setBookTrackButtons(file, false);
  a.onerror = () => { setBookTrackButtons(file, false); tzToast(navigator.onLine ? 'التسجيل مش متاح دلوقتي' : 'التسجيل ده لسه مش متنزّل — نزّل الأصوات من «حسابي»'); };
  _bookTrack = a;
  setBookTrackButtons(file, true);
  fetch(url).then(r => { if(!r.ok) throw new Error(r.status); return r.blob(); }).then(b => {
    if(_bookTrack !== a) return;
    a.src = URL.createObjectURL(b);
    return a.play();
  }).catch(() => { if(_bookTrack === a) a.onerror(); });
}

function stopBookTrack() {
  if(!_bookTrack) return;
  const f = _bookTrack.dataset.file;
  _bookTrack.pause();
  _bookTrack = null;
  setBookTrackButtons(f, false);
}

function setBookTrackButtons(file, on) {
  document.querySelectorAll(`.book-track[data-track="${file}"]`).forEach(b => {
    b.classList.toggle('on', on);
    b.querySelector('.book-track-ico').textContent = on ? '■' : '▶';
  });
}
