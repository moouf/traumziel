// Quiz screen: meaning, spelling and speaking questions, and the result screen.

// Leaving a running quiz (before, the only way out was to finish it)
function quitQuiz() {
  const left = quizW.length - qi;
  if(qi > 0 && left > 0 && !confirm('تخرج من الاختبار؟ الإجابات اللي فاتت اتسجلت، والأسئلة الباقية مش هتتحسب.')) return;
  // A quit session still counts: wrong answers already moved words to the
  // review list, so log the partial session — otherwise the mistakes list
  // grows while history (and accuracy) pretends the session never happened.
  if(qi > 0) {
    const answered = qi - quizSkips;
    if(answered > 0) {
      const pct = Math.round(qs / answered * 100);
      hist.push({d:new Date().toLocaleDateString('ar'), ts:Date.now(), c:answered, s:pct, type:sesType, score:qs, total:answered});
      saveState();
    }
  }
  window.inQuiz = false;
  window.speechSynthesis.cancel();
  const ep = appState.entryPoint;
  goTo(ep === 'review' ? 's-review' : ep === 'browse' ? 's-browse' : (currentCatKey ? 's-catdetail' : (lastCatsScreen || 's-home')));
}
function goToQuiz() {
  if(!sesW.length) return;
  quizW=shWeighted([...sesW]).slice(0,Math.min(sesW.length,12));
  sesW=[]; si=0; qi=0; qs=0; qBad=[]; quizSkips=0; quizInserted=new Set();
  sessionXP=0; sessionNewLearned=0; sessionMovedToRev=0; sessionKnown=new Set([...lrnW, ...revW]);
  window.inQuiz=true; history.pushState(null,"",location.href);
  appState.sessionType='quiz'; appState.hasMistakes=false;
  renderQ(); goTo('s-quiz');
}
// ────────────────────────────────────────────
// SPELL CHALLENGE
// ────────────────────────────────────────────
function spellEligible(w) {
  return !w.de.includes(' ') && w.de.length >= 3 && w.de.length <= 13 && /^[\p{L}'’-]+$/u.test(w.de) && !isLetterCard(w); // letters only: no "?" tile
}
function useSpellMode() {
  if(!COURSE.features.spelling) return false;
  // Every 3rd question (qi % 3 === 1), use spell mode if eligible
  return qi % 3 === 1;
}
let _spellKbdMode = false;
function renderSpellQ(w) {
  const qb = document.getElementById('qbody');
  const qp = document.getElementById('qprog');
  const qct = document.getElementById('qctr');
  qp.style.width = Math.round((qi+1)/quizW.length*100)+'%';
  qct.textContent = `${qi+1}/${quizW.length}`;

  spellCurrentWord = w.de;
  tileHistory = [];
  let letters = [...w.de];
  spellShuffled = [...letters].sort(() => Math.random()-.5);
  let tries = 0;
  while(spellShuffled.join('') === w.de && tries < 15) {
    spellShuffled = [...letters].sort(() => Math.random()-.5);
    tries++;
  }

  const slotsHtml = letters.map(() => `<div class="spell-slot"></div>`).join('');
  const tilesHtml = spellShuffled.map((ch, i) =>
    `<button class="spell-tile" data-idx="${i}" onclick="vibe(10); tapSpellTile(${i})">${ch}</button>`
  ).join('');
  const specKeys = COURSE.specialKeys.map(k =>
    `<button class="spell-spec-key" onclick="insertSpecialChar('${k}')">${k}</button>`
  ).join('');

  qb.innerHTML = `
    <div style="font-size:13px;font-weight:800;color:var(--text-tertiary);letter-spacing:.05em;text-align:center;margin-bottom:6px">السؤال ${qi+1} من ${quizW.length}</div>
    <div class="spell-mode-toggle">
      <button class="spell-mode-btn on" id="spell-tab-tiles" onclick="vibe(10);switchSpellMode('tiles')">🔡 بطاقات</button>
      <button class="spell-mode-btn" id="spell-tab-kbd" onclick="vibe(10);switchSpellMode('keyboard')">⌨️ لوحة المفاتيح</button>
    </div>
    <div class="spell-card">
      <div class="spell-badge">✏️ هجّي الكلمة</div>
      <div class="spell-ar">${w.ar}</div>
      <div class="spell-slots" id="spell-slots" dir="ltr" style="direction:ltr!important">${slotsHtml}</div>
    </div>
    <div id="spell-tiles-wrap">
      <div class="spell-tiles" id="spell-tiles" dir="ltr" style="direction:ltr!important">${tilesHtml}</div>
      <div style="text-align:center">
        <button class="spell-back-btn" onclick="vibe(10); spellBackspace()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          مسح آخر حرف
        </button>
      </div>
    </div>
    <div id="spell-kbd-wrap" class="spell-kbd-section" style="display:none">
      <div class="spell-special-keys">${specKeys}</div>
      <input class="spell-kbd-input" id="spell-kbd-input" type="text" maxlength="${w.de.length + 2}"
        placeholder="اكتب هنا..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
        oninput="onSpellKbdInput()" onkeydown="if(event.key==='Enter'){event.preventDefault();submitSpellKbd();}">
      <button class="spell-submit-btn" onclick="vibe();submitSpellKbd()">تأكيد ✓</button>
    </div>
    <div class="spell-fb" id="spell-fb"></div>`;
  _spellKbdMode = false;
  spkWord(w);
}
function switchSpellMode(mode) {
  _spellKbdMode = mode === 'keyboard';
  const tabTiles = document.getElementById('spell-tab-tiles');
  const tabKbd = document.getElementById('spell-tab-kbd');
  const tilesWrap = document.getElementById('spell-tiles-wrap');
  const kbdWrap = document.getElementById('spell-kbd-wrap');
  if(tabTiles) tabTiles.classList.toggle('on', !_spellKbdMode);
  if(tabKbd) tabKbd.classList.toggle('on', _spellKbdMode);
  if(tilesWrap) tilesWrap.style.display = _spellKbdMode ? 'none' : 'block';
  if(kbdWrap) kbdWrap.style.display = _spellKbdMode ? 'flex' : 'none';
  if(_spellKbdMode) {
    const inp = document.getElementById('spell-kbd-input');
    if(inp) { inp.value = ''; setTimeout(() => inp.focus(), 80); }
    document.querySelectorAll('#spell-slots .spell-slot').forEach(el => {
      el.textContent=''; el.classList.remove('filled','cor','wrg');
    });
    tileHistory = [];
  }
}
function insertSpecialChar(ch) {
  const inp = document.getElementById('spell-kbd-input');
  if(!inp) return;
  const pos = inp.selectionStart || inp.value.length;
  inp.value = inp.value.slice(0, pos) + ch + inp.value.slice(inp.selectionEnd || pos);
  inp.selectionStart = inp.selectionEnd = pos + 1;
  inp.focus();
  onSpellKbdInput();
}
function onSpellKbdInput() {
  const inp = document.getElementById('spell-kbd-input');
  if(!inp) return;
  const val = inp.value;
  const slots = document.querySelectorAll('#spell-slots .spell-slot');
  slots.forEach((el, i) => {
    if(val[i] !== undefined) { el.textContent = val[i]; el.classList.add('filled'); }
    else { el.textContent = ''; el.classList.remove('filled'); }
  });
}
function submitSpellKbd() {
  const inp = document.getElementById('spell-kbd-input');
  if(!inp || !inp.value.trim()) return;
  checkSpellAnswer(inp.value.trim());
}
function checkSpellAnswer(answer) {
  const correct = spellCurrentWord;
  // German capitals matter (nouns); in other courses the phone keyboard's capital first letter is not a mistake
  const lc = t => t.toLocaleLowerCase(COURSE.speechLang);
  const isCorrect = answer === correct || (COURSE.id !== 'de' && lc(answer) === lc(correct));
  const slots = document.querySelectorAll('#spell-slots .spell-slot');
  const inp = document.getElementById('spell-kbd-input');
  if(inp) inp.disabled = true;
  document.querySelectorAll('.spell-spec-key,.spell-submit-btn').forEach(b => b.disabled = true);

  slots.forEach((el, i) => {
    el.classList.remove('filled');
    el.textContent = answer[i] || (i < correct.length ? '_' : '');
    el.classList.add(answer[i] === correct[i] ? 'cor' : 'wrg');
  });

  const fb = document.getElementById('spell-fb');
  const w = quizW[qi];
  if(isCorrect) {
    playSfx('cor'); vibe(30);
    qs++; xp+=15; sessionXP+=15; updateXPUI();
    quizFeedback(fb, true, sh(msgs)[0] + ' +15 XP ⚡');
    updateStats(w.de, true);
    if(!qBad.some(x=>x.de===w.de)){ if(!sessionKnown.has(w.de)) sessionNewLearned++; lrnW.add(w.de); revW.delete(w.de); }
  } else {
    playSfx('wrg'); vibe([30,50,30]);
    quizFeedback(fb, false, `❌ الصح: <bdi dir="ltr">${correct}</bdi>`);
    updateStats(w.de, false);
    const obj=findQuizWord(w.de);
    if(obj&&!qBad.some(x=>x.de===w.de)) qBad.push(obj);
    if(!revW.has(w.de)&&lrnW.has(w.de)) sessionMovedToRev++;
    revW.add(w.de); lrnW.delete(w.de);
    if(obj&&!quizInserted.has(w.de)){ quizInserted.add(w.de); const at=qi+2+Math.floor(Math.random()*2); quizW.splice(at,0,obj); }
  }
  saveState();
  qi++;
  quizShowNext();
}
function tapSpellTile(idx) {
  if(tileHistory.includes(idx)) return;
  tileHistory.push(idx);
  const placed = tileHistory.map(i => spellShuffled[i]);
  // Update slots
  const slots = document.querySelectorAll('#spell-slots .spell-slot');
  slots.forEach((el, i) => {
    if(placed[i] !== undefined) {
      el.textContent = placed[i];
      el.classList.add('filled');
    }
  });
  // Mark tile used
  const tile = document.querySelector(`.spell-tile[data-idx="${idx}"]`);
  if(tile) tile.classList.add('used');
  // Auto-check
  if(tileHistory.length === spellCurrentWord.length) checkSpell();
}
function spellBackspace() {
  if(!tileHistory.length) return;
  const lastIdx = tileHistory.pop();
  const placed = tileHistory.map(i => spellShuffled[i]);
  const slots = document.querySelectorAll('#spell-slots .spell-slot');
  slots.forEach((el, i) => {
    if(placed[i] !== undefined) {
      el.textContent = placed[i];
      el.classList.add('filled');
    } else {
      el.textContent = '';
      el.classList.remove('filled');
    }
  });
  const tile = document.querySelector(`.spell-tile[data-idx="${lastIdx}"]`);
  if(tile) tile.classList.remove('used');
}
function checkSpell() {
  const answer = tileHistory.map(i => spellShuffled[i]).join('');
  document.querySelectorAll('#spell-tiles-wrap .spell-tile, #spell-tiles-wrap .spell-back-btn').forEach(t => { t.style.pointerEvents='none'; t.disabled=true; });
  checkSpellAnswer(answer);
}
function renderQ() {
  if(!window.inQuiz) return; // we left the quiz before the next question appeared
  const qb=document.getElementById('qbody');
  const qp=document.getElementById('qprog');
  const qct=document.getElementById('qctr');
  if(qi>=quizW.length) {
    triggerAnim('qbody');
    xp+=20; sessionXP+=20;
    qBad=qBad.filter((w,i,self)=>i===self.findIndex(t=>t.de===w.de));
    const total=Math.max(1, Math.max(quizW.length,qi) - quizSkips);
    const pct=Math.round(qs/total*100);
    hist.push({d:new Date().toLocaleDateString('ar'),ts:Date.now(),c:total,s:pct,type:sesType,score:qs,total:quizW.length});
    tzTrack('quiz_complete', { quiz_type: String(sesType || 'quiz'), score_pct: pct, questions: total, lesson_source: String(currentCatSource || '') });
    saveState(); window.inQuiz=false; selW.clear(); selRevW.clear(); refreshHome(); renderProf();
    qp.style.width='100%'; qct.textContent=`${qs}/${total}`;
    qb.innerHTML=`<div class="qresult fade-up">
      <div class="qtitle">${pct>=80?'أداءك أسطوري! 🔥':pct>=60?'كويس — واصل! 👍':'محتاج تراجع شوية! 💪'}</div>
      <div style="font-size:16px;color:var(--text-secondary);font-weight:700">خلصت ${total} / ${total} 🎉</div>
      <div class="qstat-box">
        <div class="qstat"><div class="val">${qs}</div><div class="lbl">إجابة صح</div></div>
        <div class="qstat"><div class="val" style="color:#ef4444">${total-qs}</div><div class="lbl">غلطة</div></div>
        <div class="qstat"><div class="val" style="color:#f59e0b">+${sessionXP}</div><div class="lbl">XP 🔥</div></div>
        <div class="qstat"><div class="val" style="color:#22c55e">+${sessionNewLearned}</div><div class="lbl">كلمة جديدة</div></div>
      </div>
      ${qBad.length?`<div class="qwbox"><div class="qwtitle">كلمات أضيفت للمراجعة 📉</div>${qBad.map(w=>`<span class="qwchip">${w.de}</span>`).join('')}</div>`:''}
      <div class="qbtns" id="quiz-result-btns"></div>
    </div>`;
    fillResultBtns();
    return;
  }
  triggerAnim('qbody');
  const w=quizW[qi];
  if(supportsSpeechRecognition() && qi>0 && qi%5===0 && spellEligible(w)){renderSpeakQInQuiz(w);return;}
  if(useSpellMode() && spellEligible(w)){renderSpellQ(w);return;}
  qp.style.width=Math.round((qi+1)/quizW.length*100)+'%';
  qct.textContent=`${qi+1}/${quizW.length}`;
  const _aw=lessonArrOf(w);
  // German shown as question → pick the correct Arabic meaning
  // Same picker as the avatar review: same category first, and never a near-synonym of the answer
  const distractors=rvOthers(w,'ar',3);
  const opts=sh([w.ar,...distractors]);
  const imgHtml='';
  window._qWord=w;
  qb.innerHTML=`
    <div style="font-size:12px;font-weight:800;color:var(--text-tertiary);text-align:center;letter-spacing:.05em;margin-bottom:6px">السؤال ${qi+1} من ${quizW.length}</div>
    <div style="background:var(--card-bg);border-radius:24px;padding:22px 20px 16px;text-align:center;box-shadow:0 12px 35px rgba(99,102,241,0.1);border-top:4px solid #6366f1">
      <div style="font-size:11px;font-weight:800;color:#6366f1;background:var(--bg-tint);display:inline-block;padding:4px 12px;border-radius:100px;margin-bottom:12px">🔤 ما معنى هذه الكلمة؟</div>
      <div style="font-size:32px;font-weight:900;color:var(--text-primary);direction:ltr;line-height:1.3;letter-spacing:.5px">${w.de}</div>
      ${wordReading(w) && !isKanaCard(w) ? `<div class="word-rd q-rd" dir="ltr">${wordReading(w)}</div>` : ''}
      ${imgHtml}
      <button type="button" class="slowbtn" style="margin-top:10px" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(()=>spkWord(window._qWord))">🐢 اسمعها أبطأ</button>
    </div>
    <div class="qopts">${opts.map(o=>`<button class="qo" style="direction:rtl;font-size:15px;font-weight:800;" onclick="ansQ(this,'${o.replace(/'/g,"\\'")}','${w.ar.replace(/'/g,"\\'")}','${w.de.replace(/'/g,"\\'")}' )">${o}</button>`).join('')}</div>
    <div class="qfb" id="qfb"></div>`;
  spkWord(w);
}
function fillResultBtns() {
  const el = document.getElementById('quiz-result-btns');
  if(!el) return;

  const cats = getActiveCATS();
  const catIdx = cats.findIndex(c => c.key === currentCatKey);
  const nextCat = catIdx >= 0 && catIdx < cats.length - 1 ? cats[catIdx + 1] : null;
  const isLesson1 = currentCatSource === 'lesson1';
  const isLesson2 = currentCatSource === 'lesson2';
  const isLesson3 = currentCatSource === 'lesson3';
  const isLesson4 = currentCatSource === 'lesson4';
  const isLesson5 = currentCatSource === 'lesson5';
  const isLesson6 = currentCatSource === 'lesson6';
  const isLesson7 = currentCatSource === 'lesson7';
  const isLesson8 = currentCatSource === 'lesson8';
  const isLesson9 = currentCatSource === 'lesson9';
  const isLesson10 = currentCatSource === 'lesson10';
  const isLesson11 = currentCatSource === 'lesson11';
  const hasMistakes = qBad.length > 0;
  appState.hasMistakes = hasMistakes;

  const btnHome   = _btn('btn-sec',  'الرئيسية 🏠',             "goTo('s-home')");
  const btnReview = _btn('btn-warn', 'راجع الغلطات فوراً ⚡',   "startRevSes('wrong')");
  const btnBackCat= _btn('btn-sec',  'ارجع للقسم ده 📖',         `openCategory('${currentCatKey}');goTo('s-catdetail')`);
  const lessonLabel = isLesson1 ? 'الأول' : isLesson2 ? 'الثاني' : isLesson3 ? 'الثالث' : isLesson4 ? 'الرابع' : isLesson5 ? 'الخامس' : isLesson6 ? 'السادس' : isLesson7 ? 'السابع' : isLesson8 ? 'الثامن' : isLesson9 ? 'التاسع' : isLesson10 ? 'العاشر' : isLesson11 ? 'الحادي عشر' : currentCatSource==='lesson12' ? 'الثاني عشر' : '';
  // Courses on the shared lesson screen (Turkish, Japanese): back to the lesson, then on to the next one
  const nonDe = true; // every course uses the shared lesson screen now
  const lessonN = parseInt(String(currentCatSource || '').replace(/\D/g, ''), 10) || 0;
  const btnBackLesson = nonDe
    ? _btn('btn-sec', 'الرجوع للدرس 📚', lessonN ? `courseOpenLesson(${lessonN})` : "goTo('s-lesson')")
    : _btn('btn-sec', `الرجوع للدرس ${lessonLabel} 📚`, `goTo('${lastCatsScreen}')`);
  const btnNextLessonC = lessonN && lessonN < LESSONS.length
    ? _btn('btn-pri', `${LESSONS[lessonN].title} — ${LESSONS[lessonN].topic} ▶️`, `courseOpenLesson(${lessonN + 1})`)
    : FINAL_EXAM.length ? _btn('btn-pri', 'امتحان تحديد المستوى 🎓', "goTo('s-final-exam-intro')") : _btn('btn-pri', 'كل الدروس 📚', "goTo('s-lesson')");
  const btnNextCat = nextCat ? _btn('btn-pri', `${nextCat.name} ▶`, 'goToNextCat()') : null;
  const btnLesson2 = _btn('btn-pri', 'الدرس التالي (٢) ▶️', 'goToLesson2()');
  const btnLesson3 = _btn('btn-pri', 'الدرس التالي (٣) ▶️', 'goToLesson3()');
  const btnLesson4 = _btn('btn-pri', 'الدرس التالي (٤) ▶️', 'goToLesson4()');
  const btnLesson5 = _btn('btn-pri', 'الدرس التالي (٥) ▶️', 'goToLesson5()');
  const btnLesson6 = _btn('btn-pri', 'الدرس التالي (٦) ▶️', 'goToLesson6()');
  const btnLesson7 = _btn('btn-pri', 'الدرس التالي (٧) ▶️', 'goToLesson7()');
  const btnLesson8 = _btn('btn-pri', 'الدرس التالي (٨) ▶️', 'goToLesson8()');
  const btnLesson9 = _btn('btn-pri', 'الدرس التالي (٩) ▶️', 'goToLesson9()');
  const btnLesson10 = _btn('btn-pri', 'الدرس التالي (١٠) ▶️', 'goToLesson10()');
  const btnLesson11 = _btn('btn-pri', 'الدرس التالي (١١) ▶️', 'goToLesson11()');
  const btnLesson12 = _btn('btn-pri', 'الدرس التالي (١٢) ▶️', 'goToLesson12()');
  const btnFinalExam = _btn('btn-pri', 'امتحان تحديد المستوى 🎓', "goTo('s-final-exam-intro')");

  const { sessionType, entryPoint } = appState;

  // review entry (a session started from the Review tab)
  if (entryPoint === 'review') {
    el.innerHTML = hasMistakes
      ? btnReview + btnHome
      : _btn('btn-pri','المراجعة 🧠',"renderRevTab();goTo('s-review')") + btnHome;
    return;
  }

  // browse entry (test yourself from the Words tab)
  if (entryPoint === 'browse') {
    el.innerHTML = hasMistakes
      ? btnReview + btnHome
      : _btn('btn-pri','الكلمات 📖',"goTo('s-browse')") + btnHome;
    return;
  }

  // review session
  if (sessionType === 'review') {
    el.innerHTML = hasMistakes
      ? btnReview + btnHome
      : (btnNextCat || btnHome) + (btnNextCat ? btnHome : '');
    return;
  }

  // cat_quiz
  if (sesType === 'cat_quiz') {
    if (hasMistakes) { el.innerHTML = btnReview + btnBackCat; return; }
    if (btnNextCat)  { el.innerHTML = btnNextCat + btnHome;   return; }
    el.innerHTML = (nonDe ? btnNextLessonC : isLesson1?btnLesson2:isLesson2?btnLesson3:isLesson3?btnLesson4:isLesson4?btnLesson5:isLesson5?btnLesson6:isLesson6?btnLesson7:isLesson7?btnLesson8:isLesson8?btnLesson9:isLesson9?btnLesson10:isLesson10?btnLesson11:isLesson11?btnLesson12:btnFinalExam)+btnHome;
    return;
  }

  // study/quiz from a lesson
  if (hasMistakes) { el.innerHTML = btnReview + btnBackLesson; return; }
  if (btnNextCat)  { el.innerHTML = btnNextCat + btnHome;      return; }
  el.innerHTML = (nonDe ? btnNextLessonC : isLesson1?btnLesson2:isLesson2?btnLesson3:isLesson3?btnLesson4:isLesson4?btnLesson5:isLesson5?btnLesson6:isLesson6?btnLesson7:isLesson7?btnLesson8:isLesson8?btnLesson9:isLesson9?btnLesson10:isLesson10?btnLesson11:isLesson11?btnLesson12:btnFinalExam)+btnHome;
}
window._ansQ = (btn,ch,cor,de) => {
  window.speechSynthesis.cancel();
  document.querySelectorAll('.qo').forEach(b=>b.style.pointerEvents='none');
  const qfb=document.getElementById('qfb');
  if(ch===cor){
    playSfx('cor');vibe(30);btn.classList.add('flash-green');
    qs++;xp+=10;sessionXP+=10;updateXPUI();showFloatingXP(btn);
    quizFeedback(qfb, true, sh(msgs)[0]);
    updateStats(de,true);
    if(!qBad.some(x=>x.de===de)){if(!sessionKnown.has(de))sessionNewLearned++;lrnW.add(de);revW.delete(de);}
  } else {
    playSfx('wrg');vibe([30,50,30]);btn.classList.add('shake','wrg');
    appState.hasMistakes=true;
    document.querySelectorAll('.qo').forEach(b=>{if(b.textContent.trim()===cor.trim())b.classList.add('flash-green');});
    quizFeedback(qfb, false, '❌ الصح: ' + cor);
    updateStats(de,false);
    const obj=findQuizWord(de);
    if(obj&&!qBad.some(x=>x.de===de))qBad.push(obj);
    if(!revW.has(de)&&lrnW.has(de))sessionMovedToRev++;
    revW.add(de);lrnW.delete(de);
    if(obj&&!quizInserted.has(de)){quizInserted.add(de);const at=qi+2+Math.floor(Math.random()*2);quizW.splice(at,0,obj);}
  }
  saveState();qi++;quizShowNext();
};
window.ansQ=function(b,c,cor,de){ window._ansQ&&window._ansQ(b,c,cor,de); };
// ── Cat quiz SPEAK type ──
// After an answer: the same "next" button for every kind of question (it used to move on by itself after 1.5–2 s)
function quizShowNext() {
  const qb = document.getElementById('qbody');
  if(!qb || qb.querySelector('.q-next')) return;
  qb.insertAdjacentHTML('beforeend', `<button type="button" class="btn btn-pri q-next" id="q-next-btn" onclick="vibe(); renderQ()">${qi >= quizW.length ? 'عرض النتيجة 🏆' : 'التالي 🚀'}</button>`);
  const b = document.getElementById('q-next-btn'); if(b) try { b.focus({ preventScroll: true }); } catch(e) {}
}
// The feedback box looks the same in every quiz (the lesson quiz's green / red box)
function quizFeedback(el, ok, html) { if(!el) return; el.className = (el.id === 'qfb' ? 'qfb' : 'spell-fb') + ' bq-feedback ' + (ok ? 'bq-fb-cor' : 'bq-fb-wrg'); el.style.color = ''; el.innerHTML = html; }
function renderSpeakQInQuiz(w) {
  const qb = document.getElementById('qbody');
  document.getElementById('qprog').style.width = Math.round((qi + 1) / quizW.length * 100) + '%';
  document.getElementById('qctr').textContent = `${qi + 1}/${quizW.length}`;
  const de = w.de.replace(/'/g, "\\'");
  const ar = w.ar.replace(/'/g, "\\'");
  qb.innerHTML = `
    <div style="font-size:13px;font-weight:800;color:var(--text-tertiary);letter-spacing:.05em;text-align:center;margin-bottom:6px">السؤال ${qi + 1} من ${quizW.length}</div>
    <div class="spell-card" style="border-top-color:#ef4444">
      <div class="spell-badge" style="background:#fee2e2;color:#ef4444">🎤 قول الكلمة</div>
      <div class="spell-ar">${w.ar}</div>
      <div style="font-size:12px;color:var(--text-tertiary);margin-top:8px;font-weight:700">قول الكلمة ${COURSE.adjective.replace(/^ال/, '')} بصوت عالٍ</div>
    </div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;margin:16px 0">
      <div style="margin-bottom:12px"><button type="button" class="slowbtn" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(()=>spk('${de}'))">🐢 اسمعها أبطأ</button></div>
      <button id="quiz-speak-btn" class="speak-quiz-btn" onclick="startQuizSpeak('${de}','${ar}')">
        ${MIC_ICON} اضغط وتكلم 🎤
      </button>
      <div id="quiz-speak-status" style="font-size:13px;color:var(--text-secondary);font-weight:700;min-height:20px;text-align:center"></div>
      <button type="button" class="btn btn-sec speak-skip" style="max-width:180px;font-size:13px;padding:10px;min-height:0" onclick="vibe();skipQuizSpeak()">تخطي ⏭️</button>
    </div>
    <div id="quiz-speak-fallback"></div>
    <div class="spell-fb" id="spell-fb"></div>`;
  spkWord(w);
}
// Skip a speaking question: it counts neither right nor wrong
function skipQuizSpeak() {
  window.speechSynthesis.cancel();
  quizSkips++; qi++; renderQ();
}
function startQuizSpeak(targetDe, targetAr) {
  const btn = document.getElementById('quiz-speak-btn');
  const status = document.getElementById('quiz-speak-status');
  const fallbackEl = document.getElementById('quiz-speak-fallback');

  if (!supportsSpeechRecognition()) {
    if (fallbackEl) fallbackEl.innerHTML = _makeSelfAssessHtml(null, null, targetDe, targetAr, 'quiz');
    if (btn) btn.style.display = 'none';
    spk(targetDe);
    return;
  }

  _setMicBtnRecording(btn, true);
  if (status) status.textContent = 'اتكلم دلوقتي... 🎤';
  if (fallbackEl) fallbackEl.innerHTML = '';

  _runSpeech(targetDe,
    (isOk, said) => {
      _setMicBtnRecording(btn, false);
      _completeQuizSpeak(isOk, targetDe, targetAr, said);
    },
    (errCode) => {
      _setMicBtnRecording(btn, false);
      // nothing heard: not an answer. Let them try again (or skip); self-check only when the mic cannot work at all
      if (['timeout', 'nomatch', 'no-result', 'no-speech', 'aborted'].includes(errCode)) {
        if (status) status.textContent = '🔇 ما سمعتش حاجة — دوس على المايك وجرّب تاني، أو تخطّى';
        return;
      }
      const msgs = {
        'not-allowed': '🚫 مش مسموح بالمايك — اسمح للمتصفح',
        'audio-capture': '🎙️ مفيش مايك متاح',
        'network': '📶 مشكلة في النت',
        'timeout': '⏱️ خلص الوقت',
        'nomatch': '😕 مش سمعتك كويس',
        'no-result': '🔇 مش وصلني صوت',
      };
      if (status) status.textContent = msgs[errCode] || '⚠️ مشكلة في التسجيل';
      if (fallbackEl) {
        fallbackEl.innerHTML = _makeSelfAssessHtml(null, null, targetDe, targetAr, 'quiz');
        spk(targetDe);
      }
    }
  );
}
function _completeQuizSpeak(isCorrect, targetDe, targetAr, said) {
  const w = quizW[qi];
  const fb = document.getElementById('spell-fb');
  if (isCorrect) {
    playSfx('cor'); vibe(30); qs++; xp += 15; sessionXP += 15; updateXPUI();
    quizFeedback(fb, true, `✅ ممتاز! قلت: "${said}" +15 XP ⚡`);
    updateStats(targetDe, true);
    if (!qBad.some(x => x.de === targetDe)) { if (!sessionKnown.has(targetDe)) sessionNewLearned++; lrnW.add(targetDe); revW.delete(targetDe); }
  } else {
    playSfx('wrg'); vibe([30, 50, 30]);
    quizFeedback(fb, false, `❌ قلت: "${said}"<br><span style="direction:ltr">الصح: ${targetDe}</span>`);
    updateStats(targetDe, false);
    const obj = findQuizWord(targetDe);
    if (obj && !qBad.some(x => x.de === targetDe)) qBad.push(obj);
    if (!revW.has(targetDe) && lrnW.has(targetDe)) sessionMovedToRev++;
    revW.add(targetDe); lrnW.delete(targetDe);
    if (obj && !quizInserted.has(targetDe)) { quizInserted.add(targetDe); const at = qi + 2 + Math.floor(Math.random() * 2); quizW.splice(at, 0, obj); }
  }
  saveState(); qi++;
  document.querySelectorAll('#quiz-speak-btn, #quiz-speak-fallback button, .speak-skip').forEach(b => { b.disabled = true; });
  quizShowNext();
}
