// The courses the app teaches, and loading the active course's data.
// Loaded before any course data or app code. Each course's data files fill LESSONS (see docs/multi-course.md).
//
// Switching course: setCourse(id) saves the choice and reloads, so every global starts fresh.
// In development the course's files load one by one from src/data/<id>/. In a release build
// (APP_VERSION is stamped) they come merged and minified from courses/<id>.js (tools/build.mjs).

const COURSES = {
  de: {
    id: 'de',
    name: 'الألماني',           // "I'm learning German"
    adjective: 'الألمانية',      // "the German language", "German words"
    native: 'Deutsch',
    flag: '🇩🇪',
    level: 'A1',
    speechLang: 'de-DE',
    audioIndex: 'audio/index.json',
    lessonLabel: 'Lesson',
    features: { articles: true, spelling: true, readingTokens: true },
    specialKeys: ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'],
    files: ['final-exam', 'lesson-01', 'lesson-02', 'lesson-03', 'lesson-04', 'lesson-05', 'lesson-06', 'lesson-07',
      'lesson-08', 'lesson-09', 'lesson-10', 'lesson-11', 'lesson-12', 'lessons', 'summary', 'verbs'],
  },
  tr: {
    id: 'tr',
    name: 'التركي',
    adjective: 'التركية',
    native: 'Türkçe',
    flag: '🇹🇷',
    level: 'A1',
    speechLang: 'tr-TR',
    audioIndex: 'audio/tr/index.json',
    lessonLabel: 'Ünite',
    features: { articles: false, spelling: true, readingTokens: true },
    specialKeys: ['ç', 'ğ', 'ı', 'İ', 'ö', 'ş', 'ü'],
    files: ['course', 'unit-01', 'unit-02', 'unit-03', 'unit-04', 'unit-05', 'unit-06', 'unit-07', 'unit-08'],
  },
  ja: {
    id: 'ja',
    name: 'الياباني',
    adjective: 'اليابانية',
    native: '日本語',
    flag: '🇯🇵',
    level: 'A1',
    speechLang: 'ja-JP',
    audioIndex: 'audio/ja/index.json',
    lessonLabel: 'Lesson',
    features: { articles: false, spelling: false, readingTokens: true, kana: true },
    specialKeys: [],
    files: ['course', 'kana', 'lesson-01', 'lesson-02', 'lesson-03', 'lesson-04', 'lesson-05', 'lesson-06', 'lesson-07', 'lesson-08', 'lesson-09', 'lesson-10', 'lesson-11', 'lesson-12', 'lesson-13', 'lesson-14', 'lesson-15', 'lesson-16', 'lesson-17', 'lesson-18'], // grows as each lesson is written,
  },
};
const COURSE_ORDER = ['de', 'tr', 'ja'];
const COURSE_KEY = 'tz_course';

/** The active course. Defaults to German, which is what every existing user is learning. */
const COURSE = (() => {
  let id = 'de';
  try { id = localStorage.getItem(COURSE_KEY) || 'de'; } catch (e) {}
  return COURSES[id] || COURSES.de;
})();

/**
 * One entry per lesson, filled by the course's data files:
 * { n, title, topic, color, words, cats, grammar, reading, bookQuiz, grammarSummary?, readingSummary? }
 */
const LESSONS = [];

/** Saves the course choice and reloads the app on it. */
function setCourse(id) {
  if (!COURSES[id] || id === COURSE.id) return;
  try { localStorage.setItem(COURSE_KEY, id); } catch (e) {}
  location.reload();
}

// Load the active course's data now, before the app code that follows this script.
(function loadCourseData() {
  const bundled = !/^__/.test(window.APP_VERSION || '__');
  const files = bundled
    ? [`courses/${COURSE.id}.js?v=${encodeURIComponent(window.APP_VERSION)}`]
    : COURSE.files.map(f => `src/data/${COURSE.id}/${f}.js`);
  document.documentElement.setAttribute('data-course', COURSE.id);
  for (const src of files) document.write(`<script src="${src}"><\/script>`);
})();
