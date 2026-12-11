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
// Lessons 1 and 2 keep their own book-quiz code; their score screens report
// the result themselves (book-quiz.js), gated so only an in-session
// completion logs the attempt — a revisit only shows the score again.
// (Do not re-add a wrapper here that reports on every score render: its
// localStorage-only guard cannot stop a re-log on a new device.)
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
// Display date + commit only; the trailing build suffix (dirty-tree timestamp, tools/build.mjs)
// stays internal for diagnostics/cache-busting — window.APP_VERSION keeps the full string,
// which the service worker cache name and ?v= asset URLs rely on.
(function() {
  const v = document.getElementById('app-ver'); if(!v) return;
  const full = window.APP_VERSION || '';
  if(/^__/.test(full)) { v.textContent = 'تجريبي'; return; }
  v.textContent = full.split('-').slice(0, 2).join('-');
  v.dataset.fullVersion = full;
})();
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
