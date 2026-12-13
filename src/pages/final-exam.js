// Placement exam for the whole level.

// The intro card is filled from the active course's exam and lessons (Turkish and Japanese have none yet)
const FE_INTRO_SKILLS = {
  wortschatz: ['📚 المفردات', ''], grammatik: ['📘 القواعد', ''], lesen: ['📖 القراءة', 'نص + '],
  hoeren: ['🎧 الاستماع', 'حوار + '], sprechen: ['🗣️ التحدث', '', ' مواقف'], schreiben: ['✍️ الكتابة', ''],
};
function feQCount(n) { return n === 1 ? 'سؤال واحد' : n === 2 ? 'سؤالين' : n <= 10 ? n + ' أسئلة' : n + ' سؤال'; }
function renderFeIntro() {
  const count = {};
  FINAL_EXAM.forEach(q => { count[q.skill] = (count[q.skill] || 0) + 1; });
  const scope = document.getElementById('fe-intro-scope');
  if(scope) scope.textContent = LESSONS.length > 1 ? `امتحان شامل على كل الدروس (1-${LESSONS.length})` : 'امتحان شامل على كل الدروس';
  const skills = document.getElementById('fe-intro-skills');
  if(skills) skills.innerHTML = Object.keys(count).map(sk => {
    const [label, pre, post] = FE_INTRO_SKILLS[sk] || [FE_SKILL_LABELS[sk] || sk, ''];
    return `<div>${label} — ${pre}${feQCount(count[sk])}${post || ''}</div>`;
  }).join('');
  const total = document.getElementById('fe-intro-total');
  if(total) total.textContent = `إجمالي ${feQCount(FINAL_EXAM.length)} — خد وقتك وركّز 💪`;
}
function startFinalExam() {
  if(!FINAL_EXAM.length) { goTo('s-lesson'); return; } // this course has no placement exam yet
  feStep = Object.keys(feAnswered).length < FINAL_EXAM.length ? Object.keys(feAnswered).length : 0;
  renderFinalExam();
  goTo('s-final-exam');
}
function renderFinalExam() {
  const total = FINAL_EXAM.length;
  if(Object.keys(feAnswered).length === total) { showFeResult(); return; }
  while(feStep < total && feAnswered[feStep] !== undefined) feStep++;
  if(feStep >= total) { showFeResult(); return; }
  renderFeStep(feStep);
}
const FE_SKILL_LABELS = {
  wortschatz:"المفردات 📚", grammatik:"القواعد 📘", lesen:"القراءة 📖",
  hoeren:"الاستماع 🎧", sprechen:"مواقف الكلام (اختار الرد) 🗣️", schreiben:"الكتابة (اختار الصيغة الصح) ✍️"
};
function renderFeStep(idx) {
  const total = FINAL_EXAM.length;
  const q = FINAL_EXAM[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('fe-progfill').style.width = pct + '%';
  document.getElementById('fe-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('fe-next-btn').style.display = 'none';
  const answered = feAnswered[idx] !== undefined;
  const ans = feAnswered[idx];
  let passageHtml = '';
  if(q.skill === 'hoeren' && q.audio) {
    passageHtml = `<div class="gr-card" style="margin-bottom:12px">
      <button class="bq-opt" style="background:#111827;color:#fff;font-weight:700;margin-bottom:10px" onclick="spk('${q.audio.replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')">🔊 اسمع الحوار</button>
      <button type="button" class="slowbtn" style="width:100%;margin-bottom:10px" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(()=>spk('${q.audio.replace(/\\/g,"\\\\").replace(/'/g,"\\'")}'))">🐢 اسمع الحوار أبطأ</button>
      <div style="text-align:center;margin-bottom:4px"><button class="bq-opt" style="background:transparent;border:1px dashed #9ca3af;color:var(--text-secondary);font-size:13px;padding:6px 10px" onclick="var t=this.parentElement.nextElementSibling;t.style.display=(t.style.display==='none'?'block':'none')">👁️ إظهار/إخفاء النص (لو احتجته)</button></div>
      <div style="display:none;white-space:pre-line;line-height:1.8;direction:ltr;text-align:left;margin-top:10px;border-top:1px dashed #d1d5db;padding-top:10px">${q.passage}</div>
    </div>`;
  } else if(q.passage) {
    passageHtml = `<div class="gr-card" style="margin-bottom:12px;white-space:pre-line;line-height:1.8;direction:ltr;text-align:left">${q.passage}</div>`;
  }
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansFe(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('fe-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${FE_SKILL_LABELS[q.skill]||q.skill}</div>
    ${passageHtml}
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('fe-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}
function ansFe(idx, chosen, correct, btn) {
  if(feAnswered[idx] !== undefined) return;
  feAnswered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderFeStep(idx);
}
function nextFe() {
  const total = FINAL_EXAM.length;
  feStep++;
  if(feStep >= total) showFeResult();
  else renderFeStep(feStep);
  _resetScroll('fe-body');
}
function showFeResult() {
  const total = FINAL_EXAM.length;
  document.getElementById('fe-progfill').style.width = '100%';
  document.getElementById('fe-counter').textContent = `${total} / ${total}`;
  document.getElementById('fe-next-btn').style.display = 'none';

  const bySkill = {};
  FINAL_EXAM.forEach((q,i) => {
    if(!bySkill[q.skill]) bySkill[q.skill] = {correct:0, total:0};
    bySkill[q.skill].total++;
    if(feAnswered[i] === q.a) bySkill[q.skill].correct++;
  });
  const correctTotal = Object.values(bySkill).reduce((s,v)=>s+v.correct,0);
  const pct = Math.round(correctTotal / total * 100);
  const passed = pct >= 60;
  if(quizLogOnce('fe', feAnswered, total, correctTotal, 'final_exam')) {
    quizMistakesToReview(FINAL_EXAM, feAnswered, lessonWordPool());
    tzTrack('final_exam_complete', { score_pct: pct, passed: passed ? 1 : 0 });
  }

  let verdict, verdictColor, verdictIcon;
  if(pct >= 85) { verdict = 'ممتاز! مستواك قوي جداً 🌟'; verdictColor = 'var(--ok-text)'; verdictIcon = '🏆'; }
  else if(pct >= 60) { verdict = 'ناجح — مستواك كويس ومتماسك 👍'; verdictColor = 'var(--ok-text)'; verdictIcon = '✅'; }
  else if(pct >= 40) { verdict = 'لسه مش كفاية — محتاج تراجع كذا حاجة قبل ما تكمل 📖'; verdictColor = 'var(--mid-text)'; verdictIcon = '⚠️'; }
  else { verdict = 'لازم تراجع الدروس من الأول — المستوى لسه ضعيف 🔁'; verdictColor = 'var(--bad-text)'; verdictIcon = '❌'; }

  const skillOrder = ['wortschatz','grammatik','lesen','hoeren','sprechen','schreiben'];
  let weakest = null;
  skillOrder.forEach(sk => {
    if(!bySkill[sk]) return;
    const skPct = bySkill[sk].correct / bySkill[sk].total * 100;
    if(weakest === null || skPct < weakest.pct) weakest = {skill:sk, pct:skPct};
  });

  const skillRowsHtml = skillOrder.map(sk => {
    if(!bySkill[sk]) return '';
    const s = bySkill[sk];
    const skPct = Math.round(s.correct / s.total * 100);
    const barColor = skPct>=70 ? '#10b981' : skPct>=50 ? '#f59e0b' : '#ef4444';
    return `<div style="margin-bottom:10px">
      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:var(--text-quin);margin-bottom:4px">
        <span>${FE_SKILL_LABELS[sk]}</span><span>${s.correct}/${s.total} (${skPct}%)</span>
      </div>
      <div style="background:var(--card-soft);border-radius:8px;height:8px;overflow:hidden">
        <div style="width:${skPct}%;background:${barColor};height:100%"></div>
      </div>
    </div>`;
  }).join('');

  const FE_ADVICE = {
    wortschatz: 'راجع كلماتك من تبويب «المراجعة»، وأخطاء الامتحان اتضافت هناك',
    grammatik: 'اقرا «القواعد» في كل درس وحل أسئلتها' + (COURSE.features.articles ? '، وجرّب Artikel Challenge للـ der / die / das' : ''),
    lesen: 'اقرا نصوص «القراءة والاستماع» في الدروس واضغط على أي كلمة مش فاهمها',
    hoeren: 'اسمع الحوارات في «القراءة والاستماع» من غير ما تبص على الكلام الأول',
    sprechen: 'اختار الرد المناسب في مواقف الكلام: راجع التعبيرات في كل درس وجرّب «قول الكلمة» في اختبارات الأقسام',
    schreiben: 'اختيار الصيغة الصحيحة في الكتابة: حل أسئلة «هجّي الكلمة» في اختبارات الأقسام',
  };
  const recommendHtml = (weakest && weakest.pct < 100) ? `<div class="gr-note" style="margin-top:14px">
    💡 أكتر مهارة محتاجة شغل: <b>${FE_SKILL_LABELS[weakest.skill]}</b> — ${FE_ADVICE[weakest.skill] || 'راجع الدروس اللي فيها الموضوع ده'}.
  </div>` : '';

  document.getElementById('fe-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${verdictIcon}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:4px">نتيجة امتحان تحديد المستوى</div>
    <div style="font-size:15px;font-weight:700;color:${verdictColor};margin-bottom:10px">${verdict}</div>
    <div style="font-size:48px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="font-size:13px;color:var(--text-secondary);margin-bottom:18px">${correctTotal} من ${total} سؤال صح</div>
    <div style="text-align:right">${skillRowsHtml}</div>
    ${recommendHtml}
    <button class="btn btn-sec" style="margin-top:16px;width:100%" onclick="vibe();feAnswered={};feStep=0;saveState();renderFinalExam()">أعد الامتحان 🔄</button>
    <button class="btn btn-pri" style="margin-top:8px;width:100%" onclick="vibe();goTo('s-lesson')">رجوع للدروس 📚</button>
  </div>`;
}
