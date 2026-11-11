// Profile tab: progress dashboard, activity, and settings.

// ── Profile: the dashboard ──
const PD_LESSONS = [
  ['التحيات والتعارف','#6366f1'], ['الهوايات والمهن','#ec4899'], ['المدينة والمواصلات','#10b981'],
  ['الأكل والتسوق','#0ea5e9'], ['اليوم والعيلة','#f59e0b'], ['وقت الفراغ والمطعم','#ec4899'],
  ['العمل والبنك','#0ea5e9'], ['الصحة والجسم','#10b981'], ['السكن والأثاث','#6366f1'],
  ['الشغل والجامعة','#0ea5e9'], ['اللبس والتسوق','#ec4899'], ['الإجازة والسفر','#0ea5e9']
];
const PD_SESSION_TYPES = {
  wrong:['🔁','مراجعة الأخطاء'], learned_sel:['📚','مراجعة كلمات'], cat_quiz:['📝','اختبار قسم'],
  artikel:['🎯','تحدي الأدوات'], artikel_challenge:['🎯','تحدي الأدوات'], new:['✏️','اختبار كلمات'],
  avatar_review:['💬','مراجعة مع الأفتار']
};
function _pdDayKey(d) { return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate(); }
function _pdQs(n) { return n===1 ? 'سؤال واحد' : n===2 ? 'سؤالين' : (n>=3&&n<=10) ? n+' أسئلة' : n+' سؤال'; }
function _pdWhen(h) {
  if(!h.ts) return h.d || '';
  const d = new Date(h.ts), t = new Date(), y = new Date(); y.setDate(y.getDate()-1);
  if(_pdDayKey(d) === _pdDayKey(t)) return 'النهارده';
  if(_pdDayKey(d) === _pdDayKey(y)) return 'إمبارح';
  try { return d.toLocaleDateString('ar-EG-u-nu-latn', {day:'numeric', month:'long'}); } catch(e) { return h.d || ''; }
}
function renderProf() {
  const $ = id => document.getElementById(id);
  paintAva($('prof-ava'));
  const sa = $('set-ava');
  if(myAvaCfg() || AVATARS[userAvatar]) paintAva(sa); else { sa.textContent = 'اختار'; sa.style.background = ''; sa.classList.remove('has-ava'); }
  $('prof-name').textContent = userName || 'طالب';
  const streak = getStreak();
  $('prof-streak-val').textContent = streak;
  $('prof-streak-lbl').textContent = (streak===0 || (streak>=3 && streak<=10)) ? 'أيام متتالية' : 'يوم متتالي';
  updateXPUI();

  // Progress through the level (same calculation as the home screen)
  const pool = lessonWordPool(), total = pool.length;
  const learned = pool.filter(w => lrnW.has(w.de)).length;
  const rev = pool.filter(w => revW.has(w.de) && !lrnW.has(w.de)).length;
  const C = 2 * Math.PI * 42;
  const lA = total ? learned / total * C : 0, rA = total ? (learned + rev) / total * C : 0;
  const arc = $('pd-ring-arc'), ra = $('pd-ring-rev');
  arc.style.strokeDasharray = lA.toFixed(1) + ' ' + C.toFixed(1); arc.style.display = learned ? '' : 'none';
  ra.style.strokeDasharray = rA.toFixed(1) + ' ' + C.toFixed(1); ra.style.display = rev ? '' : 'none';
  $('pd-ring-pct').textContent = (total ? Math.min(100, Math.round(learned / total * 100)) : 0) + '%';
  $('pn-l').textContent = learned;
  $('pd-rev').textContent = rev;
  $('pd-left').textContent = Math.max(0, total - learned - rev);
  $('pd-total').textContent = 'من ' + total + ' كلمة في المستوى كله';

  // Quick numbers
  const qN = hist.reduce((a, h) => a + (h.c || 0), 0);
  $('pd-acc').textContent = qN ? Math.round(hist.reduce((a, h) => a + (h.s || 0) * (h.c || 0), 0) / qN) + '%' : '—';
  $('pn-s').textContent = hist.length;
  const bqs = [[BOOK_QUIZ,bqAnswered],[BOOK_QUIZ2,bq2Answered],[BOOK_QUIZ3,bq3Answered],[BOOK_QUIZ4,bq4Answered],[BOOK_QUIZ5,bq5Answered],[BOOK_QUIZ6,bq6Answered],
               [BOOK_QUIZ7,bq7Answered],[BOOK_QUIZ8,bq8Answered],[BOOK_QUIZ9,bq9Answered],[BOOK_QUIZ10,bq10Answered],[BOOK_QUIZ11,bq11Answered],[BOOK_QUIZ12,bq12Answered]];
  $('pd-bq').textContent = bqs.filter(([q, a]) => q.length && Object.keys(a || {}).length >= q.length).length + ' / ' + bqs.length;
  const feN = Object.keys(feAnswered || {}).length, feT = FINAL_EXAM.length;
  $('pd-fe').textContent = feN >= feT && feT ? Math.round(FINAL_EXAM.filter((q, i) => feAnswered[i] === q.a).length / feT * 100) + '%'
                         : feN ? feN + ' / ' + feT : 'لسه';

  // Activity over the last 7 days (questions per day)
  const DAYS = ['حد','اتنين','تلات','أربع','خميس','جمعة','سبت'];
  const per = {};
  hist.forEach(h => { if(h.ts) { const k = _pdDayKey(new Date(h.ts)); per[k] = (per[k] || 0) + (h.c || 0); } });
  const days = [];
  for(let i = 6; i >= 0; i--) { const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate() - i); days.push({ l: DAYS[d.getDay()], v: per[_pdDayKey(d)] || 0, today: i === 0 }); }
  const mx = Math.max(1, ...days.map(d => d.v)), wk = days.reduce((a, d) => a + d.v, 0);
  $('pd-week').innerHTML = days.map(d => `<div class="pd-day${d.today ? ' today' : ''}"><div class="pd-day-n">${d.v || ''}</div><div class="pd-day-bar"><i style="height:${d.v ? Math.max(8, Math.round(d.v / mx * 100)) : 0}%"></i></div><div class="pd-day-l">${d.l}</div></div>`).join('');
  $('pd-week-total').textContent = wk ? _pdQs(wk) + ' الأسبوع ده' : 'مفيش نشاط لسه';

  // Recent sessions
  const ph = $('phist');
  if(!hist.length) {
    ph.innerHTML = `<div class="pd-empty">لسه ما ذاكرتش — يلا نبدأ! 💪<button class="pd-cta" onclick="vibe(); goTo('s-lesson')">ابدأ المذاكرة</button></div>`;
  } else {
    ph.innerHTML = hist.slice(-5).reverse().map(h => {
      const t = PD_SESSION_TYPES[h.type] || ['⭐','جلسة مذاكرة'];
      const cls = h.s >= 80 ? 'good' : h.s >= 60 ? 'mid' : 'bad';
      return `<div class="pd-sess fade-up"><div class="pd-sess-ico">${t[0]}</div><div class="pd-sess-info"><div class="pd-sess-t">${t[1]}</div><div class="pd-sess-m">${_pdQs(h.c || 0)} · ${_pdWhen(h)}</div></div><div class="pd-score ${cls}">${h.s}%</div></div>`;
    }).join('');
  }

  // Progress through the lessons
  const LW = [W,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12];
  let done = 0;
  $('pd-lessons').innerHTML = PD_LESSONS.map(([title, color], i) => {
    const arr = LW[i] || [], n = arr.length, l = arr.filter(w => lrnW.has(w.de)).length;
    const p = n ? Math.round(l / n * 100) : 0, ok = n && l >= n;
    if(ok) done++;
    return `<button class="pd-les${ok ? ' done' : ''}" onclick="vibe(); openLesson(${i + 1}, 's-profile')"><div class="pd-les-top"><span class="pd-les-n">الدرس ${i + 1}</span><span class="pd-les-pct">${ok ? '✓ ' : ''}${p}%</span></div><div class="pd-les-t">${title}</div><div class="pd-les-bar"><i style="width:${p}%;background:${ok ? '#22c55e' : color}"></i></div></button>`;
  }).join('');
  $('pd-lessons-done').textContent = done + ' / 12 خلصتها';
}
