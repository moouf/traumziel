// Word helpers: the active lesson's words and categories, gender and plural, mastery statistics, shuffling.

function catProgress(arr, key) {
  const words = arr.filter(w => w.cat === key);
  const learned = words.filter(w => lrnW.has(w.de)).length;
  return { n: words.length, learned: learned, pct: words.length ? Math.round(learned / words.length * 100) : 0 };
}
// Arabic word counts: one word / two words / 3 words / 11 words (each takes a different noun form)
function wordsAr(n) { return n === 1 ? 'كلمة واحدة' : n === 2 ? 'كلمتين' : (n >= 3 && n <= 10) ? n + ' كلمات' : n + ' كلمة'; }
/** The lesson whose category is open (currentCatSource is "lesson<n>"). */
function activeLesson() {
  const n = parseInt(String(currentCatSource || '').replace('lesson', ''), 10);
  return LESSONS[(n || 1) - 1] || LESSONS[0];
}
function getActiveW()    { return activeLesson().words; }
function getActiveCATS() { return activeLesson().cats; }
function getAllCATS()     { return LESSONS.flatMap(l => l.cats); }
/** How to read a word, for scripts that need it (Japanese kana and romaji): "せんせい · sensei", or "". */
function wordReading(w) { return [w && w.rd, w && w.ro].filter(Boolean).join(' · '); }
/** A kana card (Japanese alphabet): its reading is the answer, so quizzes do not show it. */
function isKanaCard(w) { return !!w && /^(hira|kata)/.test(w.cat || ''); }
/** Fills (or hides) a reading line under a word. */
function showWordReading(id, w) {
  const el = document.getElementById(id);
  if(!el) return;
  el.textContent = wordReading(w);
  el.style.display = el.textContent ? '' : 'none';
}
function sh(a) { return [...a].sort(()=>Math.random()-.5); }
function getDifficulty(de) {
  let st=wordStats[de];
  if(!st||(st.c===0&&st.w===0)) return {lbl:'جديدة',cls:'bdg-p',hint:'كلمة جديدة، ركز فيها! 👀'};
  if(st.w>st.c) return {lbl:'صعبة 🔴',cls:'bdg-r',hint:'دي كلمة محتاجة تركيز 👀'};
  if(st.c>st.w) return {lbl:'متعلم 🟢',cls:'bdg-g',hint:'أنت ممتاز فيها 💪'};
  return {lbl:'متوسطة 🟡',cls:'bdg-y',hint:'قربت تتقنها، استمر! 🔥'};
}
function getMastery(de) {
  let st=wordStats[de];
  if(!st||(st.c===0&&st.w===0)) return 0;
  return Math.round((st.c/(st.c+st.w))*100);
}
function updateStats(de, isCorrect) {
  if(!wordStats[de]) wordStats[de]={c:0,w:0};
  if(isCorrect) wordStats[de].c++; else wordStats[de].w++;
  wordStats[de].lastSeen=Date.now();
  if(wordStats[de].w>=2&&!revW.has(de)) {
    revW.add(de);
    if(lrnW.has(de)){lrnW.delete(de);sessionMovedToRev++;}
  }
}
function getStreak() {
  if(!hist||!hist.length) return 0;
  // Counted in calendar days (not 24-hour periods), so daylight-saving changes do not break the streak
  const dayKey = d => d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
  const days = new Set(hist.filter(h=>h.ts).map(h=>dayKey(new Date(h.ts))));
  const d = new Date(); d.setHours(12,0,0,0);
  if(!days.has(dayKey(d))) { d.setDate(d.getDate()-1); if(!days.has(dayKey(d))) return 0; }
  let streak = 0;
  while(days.has(dayKey(d))) { streak++; d.setDate(d.getDate()-1); }
  return streak;
}
function shWeighted(arr) {
  return sh([...arr]).sort((a,b)=>((wordStats[b.de]?.w||0)-(wordStats[b.de]?.c||0))-((wordStats[a.de]?.w||0)-(wordStats[a.de]?.c||0)));
}
function todayKey() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
// Nouns that only exist in the plural (or are not nouns at all). They are not feminine even though they start with "die"
const PLURAL_ONLY_DE = new Set(['die Leute','die Eltern','die Geschwister','die Großeltern','die Nebenkosten','die Medien','die meisten','die ...schmerzen','die Möbel','die Nachrichten','die Klamotten','die Öffnungszeiten','die Handschuhe','die Papiere','die Nudeln']);
function isPluralOnly(w) {
  return PLURAL_ONLY_DE.has(w.de) || /\(Pl\.?\)/.test(w.artikel||'');
}
function wordGender(w) {
  // A plural is not feminine, and der/die Verwandte and similar words have no single article
  if(isPluralOnly(w) || /^(der|die|das)\/(der|die|das)\s/.test(w.de||'')) return null;
  if(w.art) return w.art;
  const m = /^(der|die|das)\s/.exec(w.de||'');
  return m ? m[1] : null;
}
function wordPlural(w) {
  return w.pl || w.plural || '';
}
const GENDER_PILLS = [
  {key:'__GENDER_DER__', label:'🔵 مذكر فقط (der)'},
  {key:'__GENDER_DIE__', label:'🌸 مؤنث فقط (die)'},
  {key:'__GENDER_DAS__', label:'⚪ محايد فقط (das)'},
  {key:'__GENDER_PL__',  label:'🔢 الجمع فقط (Plural)'},
  {key:'__VERBS_ALL__',  label:'🔤 كل الأفعال وتصريفها'}
];
// Finds the quiz word in any lesson (not only the open one), so mistakes are recorded even when the words come from the Words tab or from review
function findQuizWord(de) {
  return (typeof quizW !== 'undefined' && quizW.find(x => x.de === de)) || fullWordPool().find(x => x.de === de);
}
function lessonArrOf(w) {
  return LESSONS.map(l => l.words).find(a => a.some(x => x.de === w.de)) || (w.isVerb ? ALL_VERBS_EXTRA : getActiveW());
}
function dedupeWords(arr) {
  // The same word can appear in more than one lesson. Keep it once (preferring the copy that has a conjugation)
  const m = new Map();
  for (const w of arr) {
    const ex = m.get(w.de);
    if (!ex) m.set(w.de, w);
    else if (!(ex.conj && ex.conj.length) && w.conj && w.conj.length) m.set(w.de, w);
  }
  return [...m.values()];
}
function lessonWordPool() {
  return dedupeWords(LESSONS.flatMap(l => l.words));
}
function fullWordPool() {
  return dedupeWords([...LESSONS.flatMap(l => l.words), ...ALL_VERBS_EXTRA]);
}
const VERB_EXTRA_KEYS = new Set(ALL_VERBS_EXTRA.map(v => v.de));
