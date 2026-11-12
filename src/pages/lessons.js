// Lessons list and each lesson's section list. One engine serves all 12 lessons.

function renderLessonsList() {
  const container = document.getElementById('lessons-list-container');
  const here = hmCurrentLesson(); // the avatar stands on this one
  let html = '';
  const ACCENT_TINT = { '#6366f1': '#e0e7ff', '#ec4899': '#fce7f3', '#10b981': '#d1fae5', '#0ea5e9': '#e0f2fe', '#f59e0b': '#fef3c7' };
  for(let i = 1; i <= LESSONS.length; i++) {
    const { words, topic, color, title } = LESSONS[i - 1];
    const totalW = words.length, learnedW = words.filter(w => lrnW.has(w.de)).length;
    const pct = totalW ? Math.round(learnedW / totalW * 100) : 0;
    const countText = `${topic} · ${totalW} كلمة`;
    const learnedText = `<span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${learnedW}/${totalW}</span>`;
    const iconBg = ACCENT_TINT[color] || '#f3f4f6', iconColor = color;
    html += `<div class="ls-cat-card${i === here ? ' here' : ''}" onclick="vibe(); openLesson(${i})" style="border-right-color:${color}">
      ${i === here ? `<div class="ls-here${avaRound() ? ' round' : ''}" aria-hidden="true">${avaFigure('wave')}</div><span class="ls-here-tag">انت هنا</span>` : ''}
      <div class="ls-cat-ico" style="background:${iconBg}; font-size: 20px; font-weight: 900; color:${iconColor}">${i}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${title}</div>
        <div class="ls-cat-count">${countText}</div>
        <div class="ls-cat-prog">
          <div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${pct}%;background:${color}"></div></div>
          ${learnedText}
        </div>
      </div>
      <div style="color:${color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`;
  }
  const feTotal = FINAL_EXAM.length;
  const feCorrect = Object.entries(feAnswered).filter(([i,a])=>a===FINAL_EXAM[i]?.a).length;
  const feDone = Object.keys(feAnswered).length === feTotal && feTotal>0;
  if(feTotal) html += `<div class="ls-cat-card" onclick="vibe(); goTo('s-final-exam-intro')" style="border-right-color:var(--text-primary);margin-top:8px">
    <div class="ls-cat-ico" style="background:#fef9c3"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name">امتحان تحديد المستوى 🎓</div>
      <div class="ls-cat-count">${feDone ? `نتيجتك: ${Math.round(feCorrect/feTotal*100)}%` : `امتحان شامل على كل الدروس — ${feTotal} سؤال`}</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#fef9c3"><div class="ls-cat-bar-f" style="width:${feDone?Math.round(feCorrect/feTotal*100):0}%;background:#b45309"></div></div></div>
    </div>
    <div style="color:#b45309"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  // Courses still being written have no exam or summary yet: their cards stay hidden until they do
  if(SUMMARY_CATS.length) html += `<div class="ls-cat-card" onclick="vibe(); renderSummaryCats(); goTo('s-summary-cats')" style="border-right-color:#8b5cf6;margin-top:8px">
    <div class="ls-cat-ico" style="background:#f3e8ff;font-size:22px">📋</div>
    <div class="ls-cat-info">
      <div class="ls-cat-name">ملخص المستوى الشامل</div>
      <div class="ls-cat-count">كل القواعد والمفردات في مرجع واحد${COURSE.id === 'de' ? ' — Grammatikübersicht' : ''}</div>
    </div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  container.innerHTML = html;
}
function lessonCatsBack() {
  const t = _lessonBack;
  _lessonBack = 's-lesson';
  goTo(t);
  if(t !== 's-lesson') { const sc = document.querySelector('#' + t + ' .profbody, #' + t + ' .home-body'); if(sc) sc.scrollTop = _profScroll; }
}
function openLesson(num, from) {
  tzTrack('lesson_open', { lesson: num, from: from === 's-profile' ? 'profile' : from === 's-home' ? 'home' : 'lessons' });
  _lessonBack = (from === 's-profile' || from === 's-home') ? from : 's-lesson';
  if(_lessonBack !== 's-lesson') { const sc = document.querySelector('#' + from + ' .profbody, #' + from + ' .home-body'); _profScroll = sc ? sc.scrollTop : 0; }
  appState.currentLesson = num;
  if(COURSE.id !== 'de') { courseOpenLesson(num); return; }
  if(num === 1) { currentCatSource='lesson1'; lastCatsScreen='s-lesson-cats'; goTo('s-lesson-cats'); }
  else if(num === 2) { currentCatSource='lesson2'; lastCatsScreen='s-lesson2-cats'; renderLesson2Cats(); goTo('s-lesson2-cats'); }
  else if(num === 3) { currentCatSource='lesson3'; lastCatsScreen='s-lesson3-cats'; renderLesson3Cats(); goTo('s-lesson3-cats'); }
  else if(num === 4) { currentCatSource='lesson4'; lastCatsScreen='s-lesson4-cats'; renderLesson4Cats(); goTo('s-lesson4-cats'); }
  else if(num === 5) { currentCatSource='lesson5'; lastCatsScreen='s-lesson5-cats'; renderLesson5Cats(); goTo('s-lesson5-cats'); }
  else if(num === 6) { currentCatSource='lesson6'; lastCatsScreen='s-lesson6-cats'; renderLesson6Cats(); goTo('s-lesson6-cats'); }
  else if(num === 7) { currentCatSource='lesson7'; lastCatsScreen='s-lesson7-cats'; renderLesson7Cats(); goTo('s-lesson7-cats'); }
  else if(num === 8) { currentCatSource='lesson8'; lastCatsScreen='s-lesson8-cats'; renderLesson8Cats(); goTo('s-lesson8-cats'); }
  else if(num === 9) { currentCatSource='lesson9'; lastCatsScreen='s-lesson9-cats'; renderLesson9Cats(); goTo('s-lesson9-cats'); }
  else if(num === 10) { currentCatSource='lesson10'; lastCatsScreen='s-lesson10-cats'; renderLesson10Cats(); goTo('s-lesson10-cats'); }
  else if(num === 11) { currentCatSource='lesson11'; lastCatsScreen='s-lesson11-cats'; renderLesson11Cats(); goTo('s-lesson11-cats'); }
  else if(num === 12) { currentCatSource='lesson12'; lastCatsScreen='s-lesson12-cats'; renderLesson12Cats(); goTo('s-lesson12-cats'); }
  else {
    document.getElementById('placeholder-title').textContent = 'Lesson ' + num;
    goTo('s-lesson-placeholder');
  }
  if(num >= 1 && num <= 12) _resetScroll(lastCatsScreen);
}
function renderLessonCats() {
  const container = document.getElementById('ls-cats-container');
  let html = CATS.map(cat => {
    const words = W.filter(w => w.cat === cat.key);
    const learned = words.filter(w => lrnW.has(w.de)).length;
    const pct = words.length ? Math.round(learned/words.length*100) : 0;
    return `<div class="ls-cat-card" onclick="vibe(); openCategory('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${words.length} كلمة / تعبير</div>
        <div class="ls-cat-prog">
          <div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${pct}%;background:${cat.color}"></div></div>
          <span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${learned}/${words.length}</span>
        </div>
      </div>
      <div style="color:var(--text-tertiary)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`;
  }).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">محادثتان — تعارف وتحيات</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:var(--text-primary)">القواعد</div>
      <div class="ls-cat-count">W-Fragen — السؤال والإجابة</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.2"></div></div></div>
    </div>
    <div style="color:var(--text-tertiary)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge1()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div>
      <div class="ls-cat-count">اختبار ذكي — der / die / das</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#ede9fe"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.25"></div></div></div>
    </div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); goTo('s-bookquiz')" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div>
      <div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ.length} سؤال</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#fef3c7"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.25"></div></div></div>
    </div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  container.innerHTML = html;
}
function renderLesson2Cats() {
  const container = document.getElementById('ls2-cats-container');
  let html = CATS2.map(cat => {
    const words = W2.filter(w => w.cat === cat.key);
    const learned = words.filter(w => lrnW.has(w.de)).length;
    const pct = words.length ? Math.round(learned/words.length*100) : 0;
    return `<div class="ls-cat-card" onclick="vibe(); openCategory2('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${words.length} كلمة / تعبير</div>
        <div class="ls-cat-prog">
          <div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${pct}%;background:${cat.color}"></div></div>
          <span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${learned}/${words.length}</span>
        </div>
      </div>
      <div style="color:var(--text-tertiary)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`;
  }).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar2-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٥ قواعد — أفعال، Artikel، أرقام، sein/haben</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd2-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٤ نصوص — مهن مختلفة</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge2()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div>
      <div class="ls-cat-count">اختبار ذكي — der / die / das</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#ede9fe"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.25"></div></div></div>
    </div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz2()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div>
      <div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ2.length} سؤال</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#fef3c7"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.25"></div></div></div>
    </div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  container.innerHTML = html;
}
function openCategory2(catKey) {
  currentCatSource = 'lesson2';
  lastCatsScreen = 's-lesson2-cats';
  openCategory(catKey);
}
function goToNextCat() {
  const cats = getActiveCATS();
  const idx = cats.findIndex(c => c.key === currentCatKey);
  if(idx >= 0 && idx < cats.length - 1) {
    appState.currentCategoryIndex = idx + 1;
    openCategory(cats[idx + 1].key);
    goTo('s-catdetail');
  } else {
    goTo('s-home');
  }
}
// ────────────────────────────────────────────
// LESSON ENGINE (lessons 3–12)
// One implementation of the lesson page, grammar/reading openers and the book quiz.
// Everything that differs between lessons lives in LESSON_PAGES; lessons 1 and 2 still have
// their own code because their book quizzes have extra question types (spelling, speaking).
// ────────────────────────────────────────────
const LESSON_PAGES = COURSE.id !== 'de' ? {} : {
  3: { words: W3, cats: CATS3, bookQuiz: BOOK_QUIZ3, grammar: GR_DATA3, reading: _RD_L3,
       grammarSummary: '٣ قواعد — Artikel · Imperativ · Adjektiv',
       readingSummary: '٧ نصوص — مدن وفعاليات وفصول' },
  4: { words: W4, cats: CATS4, bookQuiz: BOOK_QUIZ4, grammar: GR_DATA4, reading: _RD_L4,
       grammarSummary: '٤ قواعد — Akkusativ · mögen · möchten · Satzposition',
       readingSummary: '٥ نصوص — أكل وطبخ ومطاعم' },
  5: { words: W5, cats: CATS5, bookQuiz: BOOK_QUIZ5, grammar: GR_DATA5, reading: _RD_L5,
       grammarSummary: '٤ قواعد — Uhrzeit · Termine · Possessivartikel · Modalverben',
       readingSummary: '٣ نصوص — رسائل ومحادثات وأدب الكلام' },
  6: { words: W6, cats: CATS6, bookQuiz: BOOK_QUIZ6, grammar: GR_DATA6, reading: _RD_L6,
       grammarSummary: '٤ قواعد — Ordinalzahlen · Präteritum · Akkusativ · Trennbare Verben',
       readingSummary: '٥ نصوص — حفلات، رسائل، مطعم، فعاليات' },
  7: { words: W7, cats: CATS7, bookQuiz: BOOK_QUIZ7, grammar: GR_DATA7, reading: _RD_L7,
       grammarSummary: '٤ قواعد — Dativ · Ortsangaben · und/oder/aber · ja/nein/doch',
       readingSummary: '٤ نصوص — تدريب عمل، يوم شغل، نادي، أدب الحديث' },
  8: { words: W8, cats: CATS8, bookQuiz: BOOK_QUIZ8, grammar: GR_DATA8, reading: _RD_L8,
       grammarSummary: 'قاعدتين — Imperativ · dürfen/müssen/sollen',
       readingSummary: '٦ نصوص — فيتنس، حادثة، عند الدكتور، المستشفى' },
  9: { words: W9, cats: CATS9, bookQuiz: BOOK_QUIZ9, grammar: GR_DATA9, reading: _RD_L9,
       grammarSummary: '٣ قواعد — sein+Adjektiv · Wechselpräpositionen، أماكن',
       readingSummary: '٤ نصوص — عربية كامبينج، إيميل ماريو، منتدى، دعوة حفلة' },
  10: { words: W10, cats: CATS10, bookQuiz: BOOK_QUIZ10, grammar: GR_DATA10, reading: _RD_L10,
       grammarSummary: '٣ قواعد — Partizip II · Perfekt mit haben · Perfekt mit sein',
       readingSummary: '٤ نصوص — طريق الوظيفة، يوم لوكاس، شغل الصيف، مكالمة تليفون' },
  11: { words: W11, cats: CATS11, bookQuiz: BOOK_QUIZ11, grammar: GR_DATA11, reading: _RD_L11,
       grammarSummary: '٣ قواعد — Welcher/dieser · Dativpronomen · Partizip II',
       readingSummary: '٤ نصوص — المعطف والچاكيت، شات، في المحل، لغز المول' },
  12: { words: W12, cats: CATS12, bookQuiz: BOOK_QUIZ12, grammar: GR_DATA12, reading: _RD_L12,
       grammarSummary: '٤ قواعد — man · denn · Fragewörter · Präpositionen mit Dativ',
       readingSummary: '٤ نصوص — الإجازة في ألمانيا، تقارير رحلات، الشنطة الغلط، تهاني الإجازة' }
};
function lessonRenderCats(n) {
  const L = LESSON_PAGES[n];
  let html = L.cats.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); lessonOpenCategory(${n},'${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(L.words,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(L.words,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(L.words,cat.key).learned}/${catProgress(L.words,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar${n}-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">${L.grammarSummary}</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd${n}-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">${L.readingSummary}</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); lessonStartArtikel(${n})" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); bookQuizStart(${n})" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${L.bookQuiz.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById(`ls${n}-cats-container`).innerHTML = html;
}
// The lesson page to return to: German has a screen per lesson, the other courses share s-course-lesson
function lessonScreenOf(n) { return COURSE.id === 'de' ? (n === 1 ? 's-lesson-cats' : `s-lesson${n}-cats`) : 's-course-lesson'; }
function lessonOpenCategory(n, catKey) {
  currentCatSource = 'lesson' + n;
  lastCatsScreen = lessonScreenOf(n);
  openCategory(catKey);
}
function lessonStartArtikel(n) {
  currentCatSource = 'lesson' + n;
  lastCatsScreen = lessonScreenOf(n);
  startArtikelChallenge();
}
function lessonGrammarOpen(n, idx) {
  const back = COURSE.id === 'de' ? `s-grammar${n}-list` : 's-course-list';
  grCurrent = LESSONS[n - 1].grammar[idx];
  _grBackScreen = back;
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
    if(sec.rules) {
      h += '<div class="gr-rule"><div class="gr-rule-title">أمثلة</div>';
      sec.rules.forEach(function(r) {
        h += '<div class="gr-row"><span class="gr-de">' + r.de + '</span></div>';
        if(r.rd) h += '<div class="gr-rd">' + r.rd + '</div>';
        h += '<div style="font-size:12px;color:var(--text-secondary);direction:rtl;margin-bottom:8px;">' + r.ar + '</div>';
      });
      h += '</div>';
    }
    if(sec.table) {
      h += '<table class="gr-table"><thead><tr>';
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo(back); };
  goTo('s-grammar');
}
function lessonReadingOpen(n, textIdx) {
  const item = LESSONS[n - 1].reading[textIdx];
  if(!item) return;
  _rdActiveDlg = [item];
  _rdDlgTitle = '📖 نص ' + item.scene + ' — ' + item.title;
  _rdBackScreen = COURSE.id === 'de' ? `s-rd${n}-menu` : 's-course-list';
  rdOpen();
}
// Open a lesson page (used by the "next lesson" buttons)
function goToLesson(n) {
  if(COURSE.id !== 'de') { courseOpenLesson(n); return; }
  currentCatSource = 'lesson' + n;
  appState.currentLesson = n;
  window[`renderLesson${n}Cats`]();
  goTo(`s-lesson${n}-cats`);
  _resetScroll(`s-lesson${n}-cats`);
}
