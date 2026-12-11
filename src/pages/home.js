// Home screen: greeting, "continue where you stopped", the daily goal, and the word of the day.

// ────────────────────────────────────────────
// HOME & LESSON VIEWS 
// ────────────────────────────────────────────
// Morning (5–11), day (12–17), evening (18–21), night (22–4), in the language being learned
const HOME_GREETINGS = {
  de: ['Guten Morgen', 'Guten Tag', 'Guten Abend', 'Gute Nacht'],
  tr: ['Günaydın', 'İyi günler', 'İyi akşamlar', 'İyi geceler'],
  ja: ['おはよう', 'こんにちは', 'こんばんは', 'おやすみ'],
};
function getGermanGreeting() {
  const h = new Date().getHours(), g = HOME_GREETINGS[COURSE.id] || HOME_GREETINGS.de;
  return g[h >= 5 && h < 12 ? 0 : h >= 12 && h < 18 ? 1 : h >= 18 && h < 22 ? 2 : 3];
}
// ── Home screen ──
let _hmLesson = 1, _hmAllDone = false, _hmWord = null;
function _hmLessonProg(n) {
  const arr = (LESSONS[n - 1] || {}).words || [];
  const l = arr.filter(w => lrnW.has(w.de)).length;
  return { n: arr.length, l: l, p: arr.length ? Math.round(l / arr.length * 100) : 0, done: arr.length > 0 && l >= arr.length };
}
// Opens a screen from home, and its back button returns to home
function hmGo(id) {
  _lessonBack = 's-home';
  const hb = document.querySelector('#s-home .home-body'); _profScroll = hb ? hb.scrollTop : 0;
  if(id === 's-summary-cats') renderSummaryCats();
  goTo(id);
}
function hmContinue() {
  if(_hmAllDone) { hmGo(FINAL_EXAM.length ? 's-final-exam-intro' : 's-review'); return; } // no placement exam yet: review instead
  openLesson(_hmLesson, 's-home');
}
function hmSpeakWord(example) {
  if(!_hmWord) return;
  tzTrack('word_of_day_listen', { part: example ? 'example' : 'word' });
  spk(example ? _hmWord.ex : _hmWord.de);
}
function refreshHome() {
  const $ = id => document.getElementById(id);
  const greeting = getGermanGreeting();
  $('home-greet').textContent = greeting;
  $('home-name').textContent = userName || 'أهلاً بيك';
  paintAva($('home-ava'));
  paintLangChip();
  const sumBtn = $('hm-summary-btn'); if(sumBtn) sumBtn.style.display = SUMMARY_CATS.length ? '' : 'none'; // courses with no level summary yet
  const streak = getStreak();
  const _days = n => `${n} ${n===0||(n>=3&&n<=10)?'أيام':'يوم'}`;
  let msg = `واصل مذاكرتك ${COURSE.adjective} بقوة`;
  // "Almost there" only when the 7-day milestone is actually near (5 or 6 days in):
  // on day 1 it is not close yet, so the neutral message above stays.
  if(streak>0&&streak%7!==0&&streak%7>=5) msg=`استمر! قربت توصل لـ ${_days((Math.floor(streak/7)+1)*7)}`;
  if(streak>0&&streak%7===0) msg=`بطل! حققت ${_days(streak)} ورا بعض`;
  $('home-sub').textContent = msg;
  hmRenderGoal();

  const pool = lessonWordPool();
  const learned = pool.filter(w => lrnW.has(w.de)).length;

  // Continue where you stopped: the last opened lesson if it is not finished, otherwise the first unfinished lesson
  let last = 0; try { last = +localStorage.getItem(progressKey('last_lesson')) || 0; } catch(e) {}
  let n = 0, lbl = '';
  if(last >= 1 && last <= LESSONS.length && !_hmLessonProg(last).done) { n = last; lbl = 'كمّل من حيث وقفت'; }
  else { for(let i = 1; i <= LESSONS.length; i++) if(!_hmLessonProg(i).done) { n = i; break; } lbl = (last || learned) ? 'الدرس الجاي' : 'ابدأ رحلتك'; }
  _hmAllDone = !n;
  if(_hmAllDone) {
    $('hm-hero-lbl').textContent = 'خلصت كل الدروس';
    $('hm-hero-ttl').textContent = 'برافو عليك!';
    $('hm-hero-sub').textContent = FINAL_EXAM.length ? 'جرب امتحان تحديد المستوى' : 'راجع كلماتك علشان متنساهاش';
    $('hm-hero-num').innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    $('hm-hero-bar').style.width = '100%';
    $('hm-hero-pct').textContent = '100%';
    $('hm-hero-btn-lbl').textContent = FINAL_EXAM.length ? 'ادخل الامتحان' : 'يلا نراجع';
  } else {
    _hmLesson = n;
    const p = _hmLessonProg(n);
    $('hm-hero-lbl').textContent = lbl;
    $('hm-hero-ttl').textContent = COURSE.id === 'de' ? 'الدرس ' + n : LESSONS[n - 1].title;
    // Fresh lesson: no bare "0 من N كلمة" — show a small first-session goal (5 words) instead
    $('hm-hero-sub').innerHTML = LESSONS[n - 1].topic + ' · <span style="white-space:nowrap">' + (p.l ? p.l + ' من ' + p.n + ' كلمة' : 'أول خطوة: اتعلم 5 كلمات 💪') + '</span>';
    $('hm-hero-num').textContent = n;
    $('hm-hero-bar').style.width = p.p + '%';
    // Fresh lesson: no bare 0% — the bar already shows 0, the label shows the next step
    $('hm-hero-pct').textContent = p.p ? p.p + '%' : 'ابدأ!';
    $('hm-hero-btn-lbl').textContent = p.l ? 'كمّل المذاكرة' : (COURSE.id === 'de' ? 'ابدأ Lektion ' + n : 'ابدأ الدرس ' + n);
  }

  // Word of the day (changes daily)
  const wp = pool.filter(w => !isLetterCard(w) && w.ex && w.exar && w.de.length <= 30 && !/[|👉]/.test(w.ex));
  const dayNum = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
  _hmWord = wp.length ? wp[(dayNum * 7919) % wp.length] : null;
  if(_hmWord) {
    const g = wordGender(_hmWord);
    $('hm-word-art').innerHTML = g ? `<span class="cd-art art-${g}">${g} — ${{der:'مذكر', die:'مؤنث', das:'محايد'}[g]}</span>` : '';
    $('hm-word-de').textContent = _hmWord.de;
    $('hm-word-ar').textContent = _hmWord.ar;
    $('hm-word-ex').textContent = _hmWord.ex;
    $('hm-word-exar').textContent = _hmWord.exar;
  }

  // Start here
  const allW = fullWordPool();
  const wrongN = allW.filter(w => revW.has(w.de) && !lrnW.has(w.de)).length, lrnN = allW.filter(w => lrnW.has(w.de)).length;
  $('hc-wrong-sub').textContent = wrongN ? `${wordsAr(wrongN)} محتاجة مراجعة` : 'مفيش أخطاء — شغل جامد';
  $('hc-wrong').classList.toggle('off', !wrongN);
  $('hc-lrn-sub').textContent = lrnN ? `${wordsAr(lrnN)} اتعلمتها` : 'لسه ما اتعلمتش كلمات';
  $('hc-learned').classList.toggle('off', !lrnN);
  let lesDone = 0; for(let i = 1; i <= LESSONS.length; i++) if(_hmLessonProg(i).done) lesDone++;
  $('hm-les-sub').textContent = lesDone ? `خلصت ${lesDone} من ${LESSONS.length} درس` : `${LESSONS.length} درس من الكتاب`;
  updateXPUI();
}
// The lesson the user is on right now (same rule as "continue where you stopped"): the last opened lesson if unfinished, otherwise the first unfinished one
// ── Daily goal ──
const GOAL_STEPS = [10, 20, 30, 50], GOAL_DEFAULT = 20, GOAL_RING_LEN = 2 * Math.PI * 18;
function todayWordCount() { // written by buddyCountWord
  try { const t = JSON.parse(localStorage.getItem(progressKey('today')) || 'null'); return t && t.d === todayKey() && Array.isArray(t.w) ? t.w.length : 0; } catch(e) { return 0; }
}
function dailyGoal() {
  let g = 0; try { g = +localStorage.getItem('de_goal'); } catch(e) {}
  return GOAL_STEPS.includes(g) ? g : GOAL_DEFAULT;
}
function hmGoalCycle() { // tap = next goal size
  const next = GOAL_STEPS[(GOAL_STEPS.indexOf(dailyGoal()) + 1) % GOAL_STEPS.length];
  try { localStorage.setItem('de_goal', String(next)); } catch(e) {}
  hmRenderGoal();
  tzToast('هدفك بقى ' + wordsAr(next) + ' في اليوم');
}
function hmRenderGoal() {
  const el = document.getElementById('hm-goal');
  if(!el) return;
  const $ = id => document.getElementById(id), n = todayWordCount(), goal = dailyGoal(), done = n >= goal, streak = getStreak();
  el.classList.toggle('done', done);
  el.setAttribute('aria-label', `هدف النهارده: ${n} من ${goal} كلمة. دوس عشان تغيّر الهدف`);
  $('hm-goal-arc').style.strokeDashoffset = String(GOAL_RING_LEN * (1 - Math.min(1, n / goal)));
  $('hm-goal-num').textContent = n;
  $('hm-goal-t').textContent = done ? 'خلصت هدف النهارده 🎯' : 'هدف النهارده';
  $('hm-goal-s').textContent = done ? `${wordsAr(n)} صح — عاش!` : n ? `${n} من ${wordsAr(goal)} — فاضل ${wordsAr(goal - n)}` : `جاوب صح على ${wordsAr(goal)}`;
  $('hm-goal-streak').hidden = streak < 1;
  $('hm-goal-streak-n').textContent = streak;
}
function hmCurrentLesson() {
  let last = 0; try { last = +localStorage.getItem(progressKey('last_lesson')) || 0; } catch(e) {}
  if(last >= 1 && last <= LESSONS.length && !_hmLessonProg(last).done) return last;
  for(let i = 1; i <= LESSONS.length; i++) if(!_hmLessonProg(i).done) return i;
  return 0;
}
