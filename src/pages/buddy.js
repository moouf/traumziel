// The avatar standing in the corner, encouraging the learner after answers and milestones.

// ═════════ The avatar stands and talks to the user: after every answer, at the end of a quiz, and after many words studied in a day ═════════
const B_OK = ['برافو! 👏', 'أيوه كده! 🔥', 'جامد جداً! 💪', 'صح! ماشي حلو 🌟', 'عاش! كمّل كده 🚀', 'ممتاز! 😍', 'الله ينوّر! ✨', 'في الجون! ⚽'];
const B_BAD = ['ولا يهمك! 💙', 'عادي، كلنا بنغلط 🤍', 'المرة الجاية هتجيبها 💪', 'ولا يهمك، الغلط بيعلّم 😉', 'ركّز وهتجيبها 🙌', 'قرّبت! جرّب تاني 💫'];
const B_STREAK = { 3: '3 صح ورا بعض! مولّع 🔥', 5: '5 ورا بعض! مفيش حاجة توقفك 💥', 10: '10 ورا بعض!! أسطورة 🏆' };
let _bTimer = 0, _bStreak = 0, _bKey = '', _bSeq = 0, _bBubbleText = '', _bWatch = 0, _bScreen = '', _bResultKey = '', _bResultAt = 0;
function buddyBlocked() { // Not on top of the avatar review, the avatar maker or the welcome screen
  const on = id => { const e = document.getElementById(id); return !!e && e.classList.contains('on'); };
  return on('rv-sheet') || on('ava-maker') || on('s-welcome') || !!document.getElementById('splash');
}
function buddySay(text, sub, pose, big) {
  const el = document.getElementById('buddy');
  if(!el || buddyBlocked()) return;
  const fig = document.getElementById('buddy-fig'), key = userAvatar + JSON.stringify(buddyCfg()) + pose;
  fig.innerHTML = avaFigure(pose); _bKey = key; // always redraw so the pose animation replays
  el.classList.toggle('round', avaRound());
  fig.classList.remove('jump', 'tilt', 'talk'); void fig.offsetWidth; fig.classList.add(pose === 'cheer' ? 'jump' : 'tilt');
  document.getElementById('buddy-bubble').innerHTML = avaBidiHtml(text + (sub ? `<small>${sub}</small>` : ''))
    + `<button type="button" class="ava-listen" aria-label="اسمعني" onclick="event.stopPropagation(); vibe(); buddyListen()">${AVA_SPK_SVG}</button>`;
  el.classList.toggle('big', !!big);
  const nav = document.getElementById('main-nav'); // If the bottom bar is visible, stand above it
  el.style.bottom = nav && nav.getClientRects().length ? 'calc(env(safe-area-inset-bottom,0px) + 84px)' : '';
  el.classList.add('on');
  clearTimeout(_bTimer);
  // The avatar speaks its own line out loud, short and non-blocking: the hide
  // timer runs on display time alone and never waits for speech, so the next
  // question is never held up by the cheer (Instinct decision 2).
  const dur = big ? 5200 : 1700;
  _bSeq++;
  const tmp = document.createElement('div'); tmp.innerHTML = text + (sub ? ' ' + sub : '');
  _bBubbleText = tmp.textContent || '';
  const _lb = document.querySelector('#buddy-bubble .ava-listen');
  if(_lb) { _lb._avaText = _bBubbleText; avaRefreshListenButtons(); avaIndexesReady().then(avaRefreshListenButtons); }
  avaSpeak(_bBubbleText, { fig });
  _bTimer = setTimeout(buddyHide, dur + 400);
  // Result-balloon watchdog: goTo() already hides the buddy, but a result
  // balloon could outlive its screen via re-renders or navigation that does
  // not pass through goTo. While it is up, if the visible screen is no longer
  // the one it appeared on, hide it. Buddy-after-answer is unaffected: it
  // appears and expires on the same quiz screen.
  const cur = document.querySelector('.sc.on');
  _bScreen = cur ? cur.id : '';
  clearInterval(_bWatch);
  _bWatch = setInterval(() => {
    const now = document.querySelector('.sc.on');
    if(!el.classList.contains('on')) { clearInterval(_bWatch); return; }
    if(now && _bScreen && now.id !== _bScreen) buddyHide();
  }, 300);
}
function buddyListen() { return avaSpeak(_bBubbleText, { fig: document.getElementById('buddy-fig') }); }
function buddyHide() {
  clearTimeout(_bTimer); clearInterval(_bWatch); _bScreen = '';
  avaStop(document.getElementById('buddy-fig')); // owned cancel: only its own speech
  const el = document.getElementById('buddy'); if(el) el.classList.remove('on', 'big');
}
function buddyOnAnswer(ok) {
  if(ok) { _bStreak++; buddySay(B_STREAK[_bStreak] || sh(B_OK)[0], '', 'cheer'); }
  else { _bStreak = 0; buddySay(sh(B_BAD)[0], '', 'sad'); }
}
function buddyQuizEnd(pct) {
  _bStreak = 0;
  // Result screens re-render (and re-report) on revisit: show the result
  // balloon once per result, not again on every render of the same screen.
  const cur = document.querySelector('.sc.on');
  const key = (cur ? cur.id : '') + ':' + pct;
  if(key === _bResultKey && Date.now() - _bResultAt < 30000) return;
  _bResultKey = key; _bResultAt = Date.now();
  if(pct >= 90) buddySay(`برافو عليك! 🎉 ${pct}%`, 'أنا فخور بيك — كمّل كده', 'cheer', true);
  else if(pct >= 60) buddySay(`حلو أوي! 👏 ${pct}%`, 'شوية مراجعة وتبقى 100%', 'cheer', true);
  else buddySay(`ولا يهمك! 💪 ${pct}%`, 'راجع غلطاتك وجرّب تاني، أنا معاك', 'thumb', true);
}
// Words answered correctly today: at 25, 50 and 100 (then every 50) the avatar appears to say it is proud of them
function buddyCountWord(de) {
  const day = todayKey(); // same key the home screen reads (month is 1-based)
  let t = null; try { t = JSON.parse(localStorage.getItem(progressKey('today')) || 'null'); } catch(e) {}
  if(!t || t.d !== day || !Array.isArray(t.w)) t = { d: day, w: [], m: 0 };
  if(t.w.includes(de)) return;
  t.w.push(de);
  const n = t.w.length, goal = (n === 25 || n === 50 || (n >= 100 && n % 50 === 0)) ? n : 0;
  if(n === dailyGoal()) setTimeout(() => buddySay('خلصت هدف النهارده! 🎯', `${wordsAr(n)} صح — عاش`, 'cheer', true), 350);
  else if(goal > t.m) setTimeout(() => buddySay('أنا مبسوط منك أوي! 🥳', `ذاكرت ${goal} كلمة النهارده`, 'cheer', true), 350);
  if(goal > t.m) t.m = goal;
  try { localStorage.setItem(progressKey('today'), JSON.stringify(t)); } catch(e) {}
  try { hmRenderGoal(); } catch(e) {}
}
(function() {
  // Every answer in the app plays a right or wrong sound. That is our hook for cheering them on
  const ps = playSfx;
  window.playSfx = function(type) {
    try { if((type === 'cor' || type === 'wrg') && !buddyBlocked()) buddyOnAnswer(type === 'cor'); } catch(e) {}
    return ps.apply(this, arguments);
  };
  const us = updateStats;
  window.updateStats = function(de, ok) { const r = us.apply(this, arguments); if(ok) { try { buddyCountWord(de); } catch(e) {} } return r; };
  // End of a quiz: the avatar appears, says the result and encourages them (book quizzes are handled at the end of the file)
  const after = (name, fn) => { const o = window[name]; if(typeof o !== 'function') return; window[name] = function() { const r = o.apply(this, arguments); try { fn.apply(this, arguments); } catch(e) {} return r; }; };
  after('fillResultBtns', () => { const total = Math.max(1, Math.max(quizW.length, qi) - quizSkips); buddyQuizEnd(Math.round(qs / total * 100)); });
  after('endArtikelSession', aborted => { if(!aborted && artAnswered) buddyQuizEnd(Math.round(artQs / artAnswered * 100)); });
  after('grShowResult', () => { if(grCurrent && grCurrent.quiz && grCurrent.quiz.length) buddyQuizEnd(Math.round(grScore / grCurrent.quiz.length * 100)); });
  after('showFeResult', () => { const t = FINAL_EXAM.length, cor = Object.entries(feAnswered).filter(([i, a]) => a === (FINAL_EXAM[i] || {}).a).length; buddyQuizEnd(Math.round(cor / t * 100)); });
})();
