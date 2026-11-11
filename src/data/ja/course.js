// Japanese course: shared pieces for the lesson files that follow (kana.js, lesson-01.js … lesson-18.js).
// The syllabus follows "Irodori: Japanese for Life in Japan — Starter (A1)" (The Japan Foundation);
// the explanations, examples and quizzes are written for Arabic speakers.
//
// A word: de = the word in Japanese script (field name shared with the German course), rd = kana reading when
// the word has kanji, ro = romaji (long vowels written as in the book: oo, ee, uu), ar = Arabic meaning,
// ex/exar = example sentence and its Arabic, exro = example in romaji.
// Book recordings live in audio/ja/book/<id>.mp3 (id as in the book, e.g. "01-12").

/** Accent colours the lessons cycle through, with the light tint used behind each category icon. */
const JA_PALETTE = [
  ['#6366f1', '#e0e7ff'], ['#ec4899', '#fce7f3'], ['#10b981', '#d1fae5'],
  ['#0ea5e9', '#e0f2fe'], ['#f59e0b', '#fef3c7'], ['#8b5cf6', '#ede9fe'], ['#ef4444', '#fee2e2'],
];

/** A category card: the icon is a short Japanese label drawn in the accent colour. */
function jaCat(key, name, label, i) {
  const [color, bg] = JA_PALETTE[i % JA_PALETTE.length];
  return { key, name, color, bg, icon: `<span class="cat-glyph" style="color:${color}">${label}</span>` };
}

/**
 * Adds one lesson to LESSONS.
 * cats: [[key, Arabic name, icon label], …]; words carry `cat` = one of those keys.
 */
function jaLesson({ title, topic, cats, words, grammar = [], reading = [], bookQuiz = [], grammarSummary, readingSummary }) {
  const n = LESSONS.length + 1;
  LESSONS.push({
    n, title, topic, color: JA_PALETTE[(n - 1) % JA_PALETTE.length][0],
    cats: cats.map(([key, name, label], i) => jaCat(key, name, label, i)),
    words, grammar, reading, bookQuiz, grammarSummary, readingSummary,
  });
}

/** A reading text built from a book recording: lines are [speaker, Japanese, romaji, Arabic]. */
function jaDialog(scene, title, audio, lines) {
  return { scene, title, audio, lines: lines.map(([spk, de, ro, ar]) => ({ spk, de, rd: ro, ar })) };
}

// Nothing in this course uses these German-only lists
const ALL_VERBS_EXTRA = [];
// Placement exam and level summary: filled at the end of the course (see final-exam.js when it exists)
const FINAL_EXAM = [];
const SUMMARY_CATS = [];
const SUMMARY_DATA = {};
