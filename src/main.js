// App start-up. Loaded last, after the data, the core files and every page.

// Numbered names (openCategory7, nextBookQ7 …) are what the HTML onclick handlers and the test tools call
for(let n = 2; n <= LESSON_COUNT; n++) window[`goToLesson${n}`] = () => goToLesson(n);
for(const n of Object.keys(LESSON_PAGES).map(Number)) {
  Object.assign(window, {
    [`renderLesson${n}Cats`]: () => lessonRenderCats(n),
    [`openCategory${n}`]: catKey => lessonOpenCategory(n, catKey),
    [`startArtikelChallenge${n}`]: () => lessonStartArtikel(n),
    [`grOpen${n}`]: idx => lessonGrammarOpen(n, idx),
    [`rdOpenL${n}`]: textIdx => lessonReadingOpen(n, textIdx),
    [`startBookQuiz${n}`]: () => bookQuizStart(n),
    [`renderBookQuiz${n}`]: () => bookQuizRender(n),
    [`renderBq${n}Step`]: idx => bookQuizRenderStep(n, idx),
    [`ansBq${n}`]: (idx, chosen, correct) => bookQuizAnswer(n, idx, chosen, correct),
    [`nextBookQ${n}`]: () => bookQuizNext(n),
    [`showBq${n}FinalScore`]: () => bookQuizShowScore(n)
  });
}
loadState();
pruneStaleWords();
applyTheme();
if(document.getElementById('splash')) setTimeout(hideSplash, Math.max(400, 2500 - performance.now())); // the splash screen stays for 2.5 seconds
// Lessons 1 and 2 keep their own book-quiz code, so their score screens are wrapped here to report the result
if(COURSE.id === 'de') {
  [[1, 'showBqFinalScore', BOOK_QUIZ], [2, 'showBq2FinalScore', BOOK_QUIZ2]].forEach(([lesson, fn, quiz]) => {
    const orig = window[fn];
    window[fn] = function() {
      const r = orig.apply(this, arguments);
      bookQuizReport(lesson, quiz, bookQuizState.answers[lesson]);
      return r;
    };
  });
}
(function() { const q = document.getElementById('br-q'); if(q) q.placeholder = `دوّر على كلمة بال${COURSE.name.replace(/^ال/, '')} أو بالعربي`; })();
// Voice credit for the active course (the Turkish and Japanese voices' licence, CC BY-NC-SA 4.0, asks for it)
(function() {
  const c = document.getElementById('voice-credit'); if(!c) return;
  c.textContent = ({
    de: 'الصوت: Thorsten · Piper (CC0)',
    tr: 'الصوت: dfki · Piper — بيانات DFKI MaryTTS (CC BY-NC-SA 4.0)',
    ja: 'الصوت: hi-fi-captain · Piper — بيانات NICT (CC BY-NC-SA 4.0)',
  })[COURSE.id] || '';
})();
(function() { const v = document.getElementById('app-ver'); if(v) v.textContent = /^__/.test(window.APP_VERSION || '') ? 'تجريبي' : window.APP_VERSION; })();
if(!userName) {
  renderAvaGrid('wlc-ava', _wlcAva, 'pickWelcomeAva');
  paintWelcomeLangBack();
  if(langHasChosen()) tzDecideWelcomeStart();
  else { renderWelcomeLangs(); showWelcomeStep('lang'); _wlcLangOpen = true; } // first launch: pick the language first
  document.getElementById('s-welcome').classList.add('on');
  document.getElementById('main-nav').style.display='none';
  document.querySelectorAll('.sc').forEach(s=>s.classList.remove('on'));
} else {
  document.getElementById('s-home').classList.add('on');
  refreshHome();
  renderBrowse();
  renderRevTab();
  document.getElementById('snd-lbl').textContent=soundEnabled?'مفعل':'مغلق';
  document.getElementById('snd-lbl').style.color=soundEnabled?'var(--ok-text)':'var(--bad-text)';
}
