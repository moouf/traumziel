// Turkish course: shared pieces for the unit files that follow (unit-01.js … unit-08.js).
// The syllabus follows "Yedi İklim Türkçe A1" (Yunus Emre Enstitüsü): its eight units, topics and grammar order.
// The words, examples, reading texts and explanations are written for Arabic speakers.
//
// A word: de = the Turkish word (field name shared with the German course), ar = Arabic meaning,
// ex/exar = example sentence and its Arabic.
// Book recordings live in audio/tr/book/<NN>.mp3 (NN = track number in the book, "01" … "33").

/** Accent colours the units cycle through, with the light tint used behind each category icon. */
const TR_PALETTE = [
  ['#ef4444', '#fee2e2'], ['#0ea5e9', '#e0f2fe'], ['#10b981', '#d1fae5'], ['#f59e0b', '#fef3c7'],
  ['#8b5cf6', '#ede9fe'], ['#ec4899', '#fce7f3'], ['#6366f1', '#e0e7ff'],
];

/** One picture per category key: Turkish labels like "Merhaba" are too long for the icon square. */
const TR_CAT_ICONS = {
  greet: '👋', letters: '🔤', countries: '🌍', numbers: '🔢', class: '🏫', info: '🪪',
  family: '👨‍👩‍👧', people: '🙋', home: '🏠', furniture: '🛋️', address: '📍', verbs: '🏃',
  time: '⏰', days: '📅', routine: '☀️', market: '🍅', shop: '💵', colors: '🎨',
  places: '🏙️', position: '↔️', directions: '🧭', phone: '📞', plans: '🗓️',
  jobs: '👩‍⚕️', work: '💼', dreams: '⭐', hobbies: '🎸', describe: '💬',
  transport: '🚌', travel: '🎫', hotel: '🏨', traffic: '🚦', weather: '🌦️', order: '🥇',
  computer: '💻', school: '📝', opinion: '💭', compare: '⚖️',
  weekend: '🎉', holiday: '🏖️', nature: '🌊', bayram: '🌙', wishes: '🎁',
};
/** A category card: its picture (TR_CAT_ICONS), or the short label in the accent colour when there is none. */
function trCat(key, name, label, i) {
  const [color, bg] = TR_PALETTE[i % TR_PALETTE.length];
  const icon = TR_CAT_ICONS[key] ? `<span class="cat-emoji" aria-hidden="true">${TR_CAT_ICONS[key]}</span>`
    : `<span class="cat-glyph" style="color:${color}">${label}</span>`;
  return { key, name, color, bg, icon };
}

/**
 * Adds one unit to LESSONS.
 * cats: [[key, Arabic name, icon label], …]; words carry `cat` = one of those keys.
 */
function trUnit({ title, topic, cats, words, grammar = [], reading = [], bookQuiz = [], grammarSummary, readingSummary }) {
  const n = LESSONS.length + 1;
  LESSONS.push({
    n, title, topic, color: TR_PALETTE[(n - 1) % TR_PALETTE.length][0],
    cats: cats.map(([key, name, label], i) => trCat(key, name, label, i)),
    words, grammar, reading, bookQuiz, grammarSummary, readingSummary,
  });
}

/** A reading text: lines are [speaker, Turkish, Arabic]. `audio` is a book track when the text has one. */
function trText(scene, title, lines, audio) {
  return { scene, title, audio, lines: lines.map(([spk, de, ar]) => ({ spk, de, ar })) };
}

/**
 * A listening exercise from the book: the recording plays from the book; the lines are the key phrases to listen
 * for (the book does not print the recordings' text).
 */
function trListen(scene, title, audio, phrases) {
  return { scene, title, audio, sub: '🎧 استماع من الكتاب', lines: phrases.map(([de, ar]) => ({ spk: '🎧', de, ar })) };
}

// Nothing in this course uses these German-only lists
const ALL_VERBS_EXTRA = [];
// Placement exam and level summary: filled at the end of the course
const FINAL_EXAM = [];
const SUMMARY_CATS = [];
const SUMMARY_DATA = {};
