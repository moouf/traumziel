// Moving between screens (goTo), the browser back button, and keyboard shortcuts.

window.onpopstate = function() { if(window.inQuiz) history.pushState(null,"",location.href); };
// ────────────────────────────────────────────
// NAVIGATION
// ────────────────────────────────────────────
var _curScreen = null;
// The old German screens per lesson (lesson page, grammar list, reading menu) are replaced by the shared ones
function lessonRoute(id) {
  let m = /^s-lesson(\d*)-cats$/.exec(id);
  if(m) { courseOpenLesson(+(m[1] || 1)); return true; }
  m = /^s-(grammar|rd)(\d*)-(list|menu)$/.exec(id);
  if(m && (m[1] === 'grammar') === (m[3] === 'list')) { _courseLesson = +(m[2] || 1); appState.currentLesson = _courseLesson; _courseListKind = m[1] === 'rd' ? 'reading' : 'grammar'; goTo('s-course-list'); return true; }
  return false;
}
function goTo(id) {
  if(window.inQuiz && id!=='s-quiz' && id!=='s-artikel-challenge') return;
  if(id!=='s-rd' && typeof rdStopPlay==='function' && (_rdPlaying||_rdPaused||_rdTmr)) rdStopPlay();
  if(lessonRoute(id)) return;
  // Courses without a placement exam or level summary yet: those screens would be empty (0/0, NaN%)
  if((/^s-final-exam/.test(id) && !FINAL_EXAM.length) || (/^s-summary-/.test(id) && !SUMMARY_CATS.length)) { goTo('s-lesson'); return; }
  // A quiz-end cheer belongs to the screen it appeared on: changing screens
  // hides it, or it follows the user (e.g. into the placement exam) and looks stuck.
  try { if(typeof buddyHide === 'function') buddyHide(); } catch(e) {}
  const _from = _curScreen; _curScreen = id;
  if(id !== _from) tzTrack('screen_view', Object.assign({ firebase_screen: id.replace(/^s-/, ''), firebase_screen_class: 'app' },
    id === 's-catdetail' ? { category: String(currentCatKey || ''), lesson_source: String(currentCatSource || '') } : {}));
  if(['s-home','s-browse','s-review','s-lesson'].includes(id)) _lessonBack = 's-lesson';
  clearTimeout(audioDelayTimer);
  // Screen change cancels avatar speech cleanly (generation bump first, so no
  // next segment starts); a word that only just started is left alone.
  if(!_spkJustStarted) { try { avaStop(); } catch(e) { window.speechSynthesis.cancel(); } }
  else { try { avaCancelQueue(); } catch(e) {} }
  if(id !== 's-study' && typeof studyAvaHide === 'function') studyAvaHide();
  if(id !== 's-grammar' && typeof grExplainStop === 'function') grExplainStop();
  document.querySelectorAll('.sc').forEach(s=>s.classList.remove('on'));
  document.querySelectorAll('#main-nav .bi').forEach(b=>b.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  const nav=document.getElementById('main-nav');
  
  const hideNav=['s-study','s-quiz','s-artikel-challenge','s-lesson','s-lesson-cats','s-lesson2-cats','s-lesson3-cats','s-lesson4-cats','s-lesson5-cats','s-lesson6-cats','s-lesson7-cats','s-lesson8-cats','s-lesson9-cats','s-lesson10-cats','s-lesson11-cats','s-lesson12-cats','s-lesson-placeholder','s-catdetail','s-bookquiz','s-bookquiz2','s-bookquiz3','s-bookquiz4','s-bookquiz5','s-bookquiz6','s-bookquiz7','s-bookquiz8','s-bookquiz9','s-bookquiz10','s-bookquiz11','s-bookquiz12','s-rd','s-rd-menu','s-rd2-menu','s-rd3-menu','s-rd4-menu','s-rd5-menu','s-rd6-menu','s-rd7-menu','s-rd8-menu','s-rd9-menu','s-rd10-menu','s-rd11-menu','s-rd12-menu','s-grammar','s-grammar-list','s-grammar2-list','s-grammar3-list','s-grammar4-list','s-grammar5-list','s-grammar6-list','s-grammar7-list','s-grammar8-list','s-grammar9-list','s-grammar10-list','s-grammar11-list','s-grammar12-list','s-grammar-quiz','s-final-exam-intro','s-final-exam','s-summary-cats','s-summary-detail','s-course-lesson','s-course-list','s-course-bq'];
  nav.style.display = hideNav.includes(id)?'none':'flex';

  if(id==='s-home'){refreshHome();document.querySelectorAll('#main-nav .bi')[0].classList.add('on');}
  if(id==='s-browse'){renderBrowse();document.querySelectorAll('#main-nav .bi')[1].classList.add('on');}
  if(id==='s-review'){renderRevTab();document.querySelectorAll('#main-nav .bi')[2].classList.add('on');}
  if(id==='s-profile'){renderProf();oaPaint();document.getElementById('snd-lbl').textContent=soundEnabled?'مفعل':'مغلق';document.getElementById('snd-lbl').style.color=soundEnabled?'var(--ok-text)':'var(--bad-text)';document.querySelectorAll('#main-nav .bi')[4].classList.add('on');}
  if(id==='s-compete'){cpRender();document.querySelectorAll('#main-nav .bi')[3].classList.add('on');}
  
  if(id==='s-lesson') renderLessonsList();
  if(id==='s-final-exam-intro') renderFeIntro();
  if(id==='s-course-lesson') courseRenderLesson();
  if(id==='s-course-list') courseRenderList();
  if(id==='s-lesson-cats') renderLessonCats();
  const _lm = /^s-lesson(\d+)-cats$/.exec(id);
  const _ln = id === 's-lesson-cats' ? 1 : (_lm ? +_lm[1] : 0);
  if(_ln) { try { localStorage.setItem(progressKey('last_lesson'), _ln); } catch(e) {} }
  if(_lm && typeof window['renderLesson'+_lm[1]+'Cats'] === 'function') window['renderLesson'+_lm[1]+'Cats']();
  if((id==='s-grammar' && _from!=='s-grammar-quiz') || id==='s-summary-detail' || id==='s-rd') _resetScroll(id);
  if(id==='s-grammar') { const _qb = document.getElementById('gr-quiz-btn'); if(_qb) _qb.parentElement.style.display = (grCurrent && grCurrent.quiz && grCurrent.quiz.length) ? '' : 'none'; if(typeof grExplainRefresh === 'function') grExplainRefresh(); }
  if(id==='s-bookquiz') { bqStep = Object.keys(bqAnswered).length < BOOK_QUIZ.length ? Object.keys(bqAnswered).length : 0; renderBookQuiz(); }
}
// Going back from a lesson screen: if it was opened from the profile, return to the profile (same scroll position), otherwise to the lessons list
var _lessonBack = 's-lesson', _profScroll = 0;
function tzRefreshScreen() {
  paintAva(document.getElementById('home-ava'));
  const on = document.querySelector('.sc.on');
  if(!on) return;
  if(on.id === 's-home') refreshHome();
  else if(on.id === 's-profile') renderProf();
  else if(on.id === 's-browse') renderBrowse();
  else if(on.id === 's-review') renderRevTab();
  else if(on.id === 's-lesson') renderLessonsList();
  else if(on.id === 's-compete') cpRender();
}
// ── Keyboard shortcuts for laptops ──
// Space = flip the card · 1-4 = pick an answer · Enter = next · Esc = back
document.addEventListener('keydown', function(e) {
  if(e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  const sc = document.querySelector('.sc.on');
  if(!sc) return;
  const vis = b => b && b.offsetParent && !b.disabled && getComputedStyle(b).pointerEvents !== 'none';
  if(e.key === 'Escape') {
    if(document.getElementById('rd-pop') && document.getElementById('rd-pop').style.display === 'block') { rdClosePop(); return; }
    const bk = sc.querySelector('.bk'); if(vis(bk)) { e.preventDefault(); bk.click(); }
    return;
  }
  if(sc.id === 's-study') {
    if(e.key === ' ') { e.preventDefault(); flipCard(true); return; }
    if(e.key === 'Enter' || e.key === 'ArrowLeft') {
      const nb = document.getElementById('study-next-btn'), qb = document.getElementById('quiz-btn');
      e.preventDefault();
      if(vis(nb)) nb.click(); else if(vis(qb)) qb.click();
    }
    return;
  }
  const n = parseInt(e.key, 10);
  if(n >= 1 && n <= 9) {
    const opts = [...sc.querySelectorAll('.qo, .bq-opt, button[id^="gr-opt-"]')].filter(b => vis(b) && !b.closest('.gr-card'));
    if(opts[n - 1]) { e.preventDefault(); opts[n - 1].click(); }
    return;
  }
  if(e.key === 'Enter') {
    const nexts = [...sc.querySelectorAll('#art-next-btn, [id$="-next-btn"], #gr-quiz-body .btn-pri, .q-next')].filter(vis);
    if(nexts.length) { e.preventDefault(); nexts[nexts.length - 1].click(); }
  }
});
