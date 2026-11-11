// The avatar standing in the corner, encouraging the learner after answers and milestones.

// ═════════ الأفتار واقف بيكلّم المستخدم: مع كل إجابة، ولما يخلص اختبار، ولما يذاكر كلمات كتير في يوم ═════════
const B_OK = ['برافو! 👏', 'أيوه كده! 🔥', 'جامد جداً! 💪', 'صح! ماشي حلو 🌟', 'عاش! كمّل كده 🚀', 'ممتاز! 😍', 'الله ينوّر! ✨', 'في الجون! ⚽'];
const B_BAD = ['ولا يهمك! 💙', 'عادي، كلنا بنغلط 🤍', 'المرة الجاية هتجيبها 💪', 'ولا يهمك، الغلط بيعلّم 😉', 'ركّز وهتجيبها 🙌', 'قرّبت! جرّب تاني 💫'];
const B_STREAK = { 3: '3 صح ورا بعض! مولّع 🔥', 5: '5 ورا بعض! مفيش حاجة توقفك 💥', 10: '10 ورا بعض!! أسطورة 🏆' };
let _bTimer = 0, _bStreak = 0, _bKey = '';
function buddyBlocked() { // مش فوق مراجعة الأفتار ولا أداة الأفتار ولا شاشة الترحيب
  const on = id => { const e = document.getElementById(id); return !!e && e.classList.contains('on'); };
  return on('rv-sheet') || on('ava-maker') || on('s-welcome') || !!document.getElementById('splash');
}
function buddySay(text, sub, pose, big) {
  const el = document.getElementById('buddy');
  if(!el || buddyBlocked()) return;
  const fig = document.getElementById('buddy-fig'), key = userAvatar + JSON.stringify(buddyCfg()) + pose;
  fig.innerHTML = avaFigure(pose); _bKey = key; // always redraw so the pose animation replays
  el.classList.toggle('round', avaRound());
  fig.classList.remove('jump', 'tilt'); void fig.offsetWidth; fig.classList.add(pose === 'cheer' ? 'jump' : 'tilt');
  document.getElementById('buddy-bubble').innerHTML = text + (sub ? `<small>${sub}</small>` : '');
  el.classList.toggle('big', !!big);
  const nav = document.getElementById('main-nav'); // لو الشريط اللي تحت ظاهر يقف فوقه
  el.style.bottom = nav && nav.getClientRects().length ? 'calc(env(safe-area-inset-bottom,0px) + 84px)' : '';
  el.classList.add('on');
  clearTimeout(_bTimer); _bTimer = setTimeout(buddyHide, big ? 5200 : 1700);
}
function buddyHide() { clearTimeout(_bTimer); const el = document.getElementById('buddy'); if(el) el.classList.remove('on', 'big'); }
function buddyOnAnswer(ok) {
  if(ok) { _bStreak++; buddySay(B_STREAK[_bStreak] || sh(B_OK)[0], '', 'cheer'); }
  else { _bStreak = 0; buddySay(sh(B_BAD)[0], '', 'thumb'); }
}
function buddyQuizEnd(pct) {
  _bStreak = 0;
  if(pct >= 90) buddySay(`برافو عليك! 🎉 ${pct}%`, 'أنا فخور بيك — كمّل كده', 'cheer', true);
  else if(pct >= 60) buddySay(`حلو أوي! 👏 ${pct}%`, 'شوية مراجعة وتبقى 100%', 'cheer', true);
  else buddySay(`ولا يهمك! 💪 ${pct}%`, 'راجع غلطاتك وجرّب تاني، أنا معاك', 'thumb', true);
}
// عدد الكلمات اللي جاوبها صح النهارده: عند 25 و50 و100 (وبعدها كل 50) الأفتار يطلع يقوله إنه مبسوط منه
function buddyCountWord(de) {
  const d = new Date(), day = d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
  let t = null; try { t = JSON.parse(localStorage.getItem('de_today') || 'null'); } catch(e) {}
  if(!t || t.d !== day || !Array.isArray(t.w)) t = { d: day, w: [], m: 0 };
  if(t.w.includes(de)) return;
  t.w.push(de);
  const n = t.w.length, goal = (n === 25 || n === 50 || (n >= 100 && n % 50 === 0)) ? n : 0;
  if(n === dailyGoal()) setTimeout(() => buddySay('خلصت هدف النهارده! 🎯', `${wordsAr(n)} صح — عاش`, 'cheer', true), 350);
  else if(goal > t.m) setTimeout(() => buddySay('أنا مبسوط منك أوي! 🥳', `ذاكرت ${goal} كلمة النهارده`, 'cheer', true), 350);
  if(goal > t.m) t.m = goal;
  try { localStorage.setItem('de_today', JSON.stringify(t)); } catch(e) {}
  try { hmRenderGoal(); } catch(e) {}
}
(function() {
  // كل إجابة في التطبيق بتشغّل صوت صح أو غلط — من هنا بنعرف نشجّعه
  const ps = playSfx;
  window.playSfx = function(type) {
    try { if((type === 'cor' || type === 'wrg') && !buddyBlocked()) buddyOnAnswer(type === 'cor'); } catch(e) {}
    return ps.apply(this, arguments);
  };
  const us = updateStats;
  window.updateStats = function(de, ok) { const r = us.apply(this, arguments); if(ok) { try { buddyCountWord(de); } catch(e) {} } return r; };
  // آخر الاختبارات: الأفتار يطلع يقول النتيجة ويشجّعه (اختبارات الكتاب في آخر الملف)
  const after = (name, fn) => { const o = window[name]; if(typeof o !== 'function') return; window[name] = function() { const r = o.apply(this, arguments); try { fn.apply(this, arguments); } catch(e) {} return r; }; };
  after('fillResultBtns', () => { const total = Math.max(1, Math.max(quizW.length, qi) - quizSkips); buddyQuizEnd(Math.round(qs / total * 100)); });
  after('endArtikelSession', aborted => { if(!aborted && artAnswered) buddyQuizEnd(Math.round(artQs / artAnswered * 100)); });
  after('grShowResult', () => { if(grCurrent && grCurrent.quiz && grCurrent.quiz.length) buddyQuizEnd(Math.round(grScore / grCurrent.quiz.length * 100)); });
  after('showFeResult', () => { const t = FINAL_EXAM.length, cor = Object.entries(feAnswered).filter(([i, a]) => a === (FINAL_EXAM[i] || {}).a).length; buddyQuizEnd(Math.round(cor / t * 100)); });
})();
