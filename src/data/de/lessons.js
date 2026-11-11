// The German lessons as one list (LESSONS), built from the per-lesson arrays above (W, CATS, BOOK_QUIZ, …).
// Shared code reads LESSONS; the German-only screens for lessons 1 and 2 still use the arrays directly.

const DE_LESSON_META = [
  ['التحيات والتعارف', '#6366f1'], ['الهوايات والمهن', '#ec4899'], ['المدينة والمواصلات', '#10b981'],
  ['الأكل والتسوق', '#0ea5e9'], ['اليوم والعيلة', '#f59e0b'], ['وقت الفراغ والمطعم', '#ec4899'],
  ['العمل والبنك', '#0ea5e9'], ['الصحة والجسم', '#10b981'], ['السكن والأثاث', '#6366f1'],
  ['الشغل والجامعة', '#0ea5e9'], ['اللبس والتسوق', '#ec4899'], ['الإجازة والسفر', '#0ea5e9'],
];

[
  { words: W, cats: CATS, bookQuiz: BOOK_QUIZ, grammar: GR_DATA, reading: [..._RD, ..._RD2] },
  { words: W2, cats: CATS2, bookQuiz: BOOK_QUIZ2, grammar: GR_DATA2, reading: _RD_L2 },
  { words: W3, cats: CATS3, bookQuiz: BOOK_QUIZ3, grammar: GR_DATA3, reading: _RD_L3 },
  { words: W4, cats: CATS4, bookQuiz: BOOK_QUIZ4, grammar: GR_DATA4, reading: _RD_L4 },
  { words: W5, cats: CATS5, bookQuiz: BOOK_QUIZ5, grammar: GR_DATA5, reading: _RD_L5 },
  { words: W6, cats: CATS6, bookQuiz: BOOK_QUIZ6, grammar: GR_DATA6, reading: _RD_L6 },
  { words: W7, cats: CATS7, bookQuiz: BOOK_QUIZ7, grammar: GR_DATA7, reading: _RD_L7 },
  { words: W8, cats: CATS8, bookQuiz: BOOK_QUIZ8, grammar: GR_DATA8, reading: _RD_L8 },
  { words: W9, cats: CATS9, bookQuiz: BOOK_QUIZ9, grammar: GR_DATA9, reading: _RD_L9 },
  { words: W10, cats: CATS10, bookQuiz: BOOK_QUIZ10, grammar: GR_DATA10, reading: _RD_L10 },
  { words: W11, cats: CATS11, bookQuiz: BOOK_QUIZ11, grammar: GR_DATA11, reading: _RD_L11 },
  { words: W12, cats: CATS12, bookQuiz: BOOK_QUIZ12, grammar: GR_DATA12, reading: _RD_L12 },
].forEach((lesson, i) => {
  const [topic, color] = DE_LESSON_META[i];
  LESSONS.push({ n: i + 1, title: 'Lesson ' + (i + 1), topic, color, ...lesson });
});
