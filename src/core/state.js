// Shared app state: the user, their progress, and the session that is currently running.
// Declared first so every other file can read and update it.

// Book-quiz progress for every lesson: answers[n] = { questionIndex: chosenOption }, step[n] = question on screen.
// The older per-lesson globals (bqAnswered, bq2Answered … bq12Step) stay available as live aliases of this store.
const LESSON_COUNT = LESSONS.length;
const bookQuizState = { answers: {}, step: {} };
const bookQuizSuffix = n => (n === 1 ? '' : String(n)); // lesson 1 names carry no number (bqAnswered, de_bqa)
for(let n = 1; n <= LESSON_COUNT; n++) {
  bookQuizState.answers[n] = {};
  bookQuizState.step[n] = 0;
  Object.defineProperty(window, `bq${bookQuizSuffix(n)}Answered`, { get: () => bookQuizState.answers[n], set: v => { bookQuizState.answers[n] = v; }, configurable: true });
  Object.defineProperty(window, `bq${bookQuizSuffix(n)}Step`, { get: () => bookQuizState.step[n], set: v => { bookQuizState.step[n] = v; }, configurable: true });
}
// ────────────────────────────────────────────
// STATE
// ────────────────────────────────────────────
let selW = new Set(), curCat = "الكل";
let currentCatSource = 'lesson1';
let lastCatsScreen = 's-lesson-cats';
let revW = new Set(), lrnW = new Set(), hist = [];
let selRevW = new Set(), wordStats = {}, xp = 0, soundEnabled = true, themeMode = 'light';
let sesW = [], si = 0, sesType = 'new';
const appState = {
  sessionType: null,
  entryPoint: null,
  hasMistakes: false,
  currentLesson: 1,
  currentCategoryIndex: 0
};
let quizW = [], qi = 0, qs = 0, qBad = [], quizSkips = 0;
let revTab = 'wrong', flipTimer = null, audioDelayTimer = null;
let userName = '', quizInserted = new Set();
let userAvatar = -1; // avatar number (0-5), or -1 if none was chosen
let sessionXP = 0, sessionNewLearned = 0, sessionMovedToRev = 0;
// Words already known when a session starts (learned or in review): a word
// re-learned in this session is not "new" — only words outside this set count.
let sessionKnown = new Set();
// spell state
let spellShuffled = [], tileHistory = [], spellCurrentWord = '';
let currentCatKey = null, currentSpkWord = '', currentSpkObj = null;
window.inQuiz = false;
// ── The user's avatar ──
// userAvatar: -1 not chosen · 0–7 one of the ready-made ones (AVATARS) · 99 made in the maker (userAvaCfg)
const AVA_CUSTOM = 99;
let userAvaCfg = null;
var feAnswered = {}, feStep = 0;
