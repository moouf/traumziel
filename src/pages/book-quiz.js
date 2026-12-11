// Textbook exercises quiz for each lesson.

// Set when a book quiz is finished in this session (the "next" button on the
// last question) and consumed by the score screen, so only the completion
// logs the attempt. A revisit of a finished quiz only shows the score:
// the localStorage guard in quizLogOnce alone cannot stop a re-log, because
// it does not exist on a new device.
var bookQuizJustFinished = {};

// bq state

// bq2 state

function startBookQuiz2() {
  bq2Step = Object.keys(bq2Answered).length < BOOK_QUIZ2.length ? Object.keys(bq2Answered).length : 0;
  renderBookQuiz2();
  goTo('s-bookquiz2');
}
function renderBookQuiz2() {
  const total = BOOK_QUIZ2.length;
  if(Object.keys(bq2Answered).length === total) { showBq2FinalScore(); return; }
  while(bq2Step < total && bq2Answered[bq2Step] !== undefined) bq2Step++;
  if(bq2Step >= total) { showBq2FinalScore(); return; }
  renderBq2Step(bq2Step);
}
function renderBq2Step(idx) {
  const total = BOOK_QUIZ2.length;
  const q = BOOK_QUIZ2[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq2-progfill').style.width = pct + '%';
  document.getElementById('bq2-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq2-next-btn').style.display = 'none';
  const answered = bq2Answered[idx] !== undefined;
  const ans = bq2Answered[idx];
  // SPELL type
  if(q.type === 'spell') {
    renderBqSpell(idx, q, 'bq2-body', 'bq2-next-btn', 'bq2');
    return;
  }
  // SPEAK type
  if(q.type === 'speak') {
    renderBqSpeak(idx, q, 'bq2-body', 'bq2-next-btn', 'bq2');
    return;
  }

  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq2(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq2-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${getQTypeName(q.type)}</div>
    <div class="bq-q">${formatQText(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq2-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}
function ansBq2(idx, chosen, correct, btn) {
  // Already answered (e.g. the first tap recorded the answer but the re-render
  // never ran): re-render instead of silently returning, or the question looks
  // stuck with no feedback and no Next button.
  if(bq2Answered[idx] !== undefined) { renderBq2Step(idx); return; }
  bq2Answered[idx] = chosen;
  try { saveState(); } catch(e) {}
  try { if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); } } catch(e) {}
  renderBq2Step(idx);
}
function nextBookQ2() {
  const total = BOOK_QUIZ2.length;
  bq2Step++;
  if(bq2Step >= total) { bookQuizJustFinished[2] = true; showBq2FinalScore(); }
  else { renderBq2Step(bq2Step); _resetScroll('bq2-body'); }
}
function showBq2FinalScore() {
  const total = BOOK_QUIZ2.length;
  const correct = Object.entries(bq2Answered).filter(([i,a])=>a===bqCorrectAnswer(BOOK_QUIZ2,i)).length;
  // Skipped speaking questions count neither right nor wrong (see showBqFinalScore).
  const skipped = Object.values(bq2Answered).filter(a=>a==='skip').length;
  const answered = total - skipped;
  const wrong = answered - correct;
  const pct = answered ? Math.round(correct / answered * 100) : 0;
  document.getElementById('bq2-progfill').style.width = '100%';
  document.getElementById('bq2-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq2-next-btn').style.display = 'none';
  document.getElementById('bq2-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    ${skipped?`<div style="font-size:13px;font-weight:700;color:var(--text-secondary);margin-bottom:8px">⏭️ تخطّيت ${skipped} ${skipped >= 3 && skipped <= 10 ? 'أسئلة' : 'سؤال'} — متحسبوش في النتيجة</div>`:''}
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq2Answered={};bq2Step=0;saveState();renderBookQuiz2()">ابدأ من أول وجديد 🔄</button>
  </div>`;
  // Only an in-session completion logs the attempt (history, mistakes,
  // analytics): reopening a finished quiz only shows this score again.
  const justFinished2 = !!bookQuizJustFinished[2];
  bookQuizJustFinished[2] = false;
  if(justFinished2) bookQuizReport(2, BOOK_QUIZ2, bq2Answered);
}
function renderBqSpell(idx, q, bodyId, nextBtnId, quizKey) {
  const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
  const answered = store[idx] !== undefined;
  const savedAns = store[idx];

  const word = q.de;
  let shuffled, history;

  // If not yet answered, build fresh puzzle
  if(!answered) {
    shuffled = [...word].sort(() => Math.random()-.5);
    let t = 0;
    while(shuffled.join('') === word && t < 15) { shuffled = [...word].sort(() => Math.random()-.5); t++; }
  } else {
    // Already answered — show result state
    shuffled = [...word].sort(() => Math.random()-.5);
  }

  const slotsHtml = [...word].map((ch, i) => {
    if(answered) {
      const correct = savedAns === word;
      return `<div class="spell-slot ${correct ? 'cor' : (savedAns && savedAns[i]===ch ? 'cor' : 'wrg')}">${answered ? (savedAns[i]||'?') : ''}</div>`;
    }
    return `<div class="spell-slot" id="bqsp-slot-${idx}-${i}"></div>`;
  }).join('');

  const tilesHtml = answered ? '' : shuffled.map((ch, i) =>
    `<button class="spell-tile" data-bqidx="${idx}" data-tidx="${i}" data-qkey="${quizKey}" onclick="vibe(10); tapBqSpellTile('${quizKey}',${idx},${i})">${ch}</button>`
  ).join('');

  const fbHtml = answered
    ? `<div class="bq-feedback ${savedAns===word?'bq-fb-cor':'bq-fb-wrg'}">${savedAns===word?'✅ صح! '+word:'❌ الصحيح: '+word}</div>`
    : '';

  const specKeys = COURSE.specialKeys.map(k =>
    `<button class="spell-spec-key" onclick="insertBqSpecialChar('${k}','${quizKey}',${idx})">${k}</button>`
  ).join('');

  document.getElementById(bodyId).innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — تهجئة ✏️</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="spell-slots" id="bqsp-slots-${idx}" dir="ltr">${slotsHtml}</div>
    ${answered ? '' : `
    <div class="spell-mode-toggle" style="margin-top:12px">
      <button class="spell-mode-btn on" id="bqsp-tab-tiles-${idx}" onclick="vibe(10);switchBqSpellMode('tiles','${quizKey}',${idx})">🔡 بطاقات</button>
      <button class="spell-mode-btn" id="bqsp-tab-kbd-${idx}" onclick="vibe(10);switchBqSpellMode('keyboard','${quizKey}',${idx})">⌨️ لوحة المفاتيح</button>
    </div>
    <div id="bqsp-tiles-wrap-${idx}">
      <div class="spell-tiles" id="bqsp-tiles-${idx}" style="margin-top:10px">${tilesHtml}</div>
      <div style="text-align:center;margin-top:8px">
        <button class="spell-back-btn" onclick="vibe(10); bqSpellBack('${quizKey}',${idx})">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          مسح آخر حرف
        </button>
      </div>
    </div>
    <div id="bqsp-kbd-wrap-${idx}" class="spell-kbd-section" style="display:none">
      <div class="spell-special-keys">${specKeys}</div>
      <input class="spell-kbd-input" id="bqsp-kbd-input-${idx}" type="text" maxlength="${word.length+2}"
        placeholder="اكتب هنا..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
        oninput="onBqSpellKbdInput('${quizKey}',${idx})" onkeydown="if(event.key==='Enter'){event.preventDefault();submitBqSpellKbd('${quizKey}',${idx});}">
      <button class="spell-submit-btn" onclick="vibe();submitBqSpellKbd('${quizKey}',${idx})">تأكيد ✓</button>
    </div>`}
    ${fbHtml}
  </div>`;

  if(!window._bqSpellState) window._bqSpellState = {};
  window._bqSpellState[quizKey+'_'+idx] = { shuffled, history: [] };

  if(answered) {
    const nextBtn = document.getElementById(nextBtnId);
    const total = quizKey === 'bq1' ? BOOK_QUIZ.length : BOOK_QUIZ2.length;
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
  if(!answered) spk(word);
}
function tapBqSpellTile(quizKey, qIdx, tileIdx) {
  const key = quizKey+'_'+qIdx;
  if(!window._bqSpellState || !window._bqSpellState[key]) return;
  const state = window._bqSpellState[key];
  if(state.history.includes(tileIdx)) return;
  state.history.push(tileIdx);

  const quizArr = quizKey === 'bq1' ? BOOK_QUIZ : BOOK_QUIZ2;
  const word = quizArr[qIdx].de;
  const placed = state.history.map(i => state.shuffled[i]);

  // Update slots
  const slots = document.querySelectorAll(`#bqsp-slots-${qIdx} .spell-slot`);
  slots.forEach((el, i) => {
    if(placed[i] !== undefined) { el.textContent = placed[i]; el.classList.add('filled'); }
  });
  // Mark tile
  const tile = document.querySelector(`.spell-tile[data-bqidx="${qIdx}"][data-tidx="${tileIdx}"]`);
  if(tile) tile.classList.add('used');

  // Auto-check
  if(state.history.length === word.length) {
    const answer = placed.join('');
    const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
    store[qIdx] = answer;
    saveState();
    const isCorrect = answer === word;
    if(isCorrect) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
    // Re-render to show result state
    const bodyId = quizKey === 'bq1' ? 'bq-body' : 'bq2-body';
    const nextBtnId = quizKey === 'bq1' ? 'bq-next-btn' : 'bq2-next-btn';
    setTimeout(() => renderBqSpell(qIdx, quizArr[qIdx], bodyId, nextBtnId, quizKey), 400);
  }
}
function bqSpellBack(quizKey, qIdx) {
  const key = quizKey+'_'+qIdx;
  if(!window._bqSpellState || !window._bqSpellState[key]) return;
  const state = window._bqSpellState[key];
  if(!state.history.length) return;
  const lastIdx = state.history.pop();
  const placed = state.history.map(i => state.shuffled[i]);
  const slots = document.querySelectorAll(`#bqsp-slots-${qIdx} .spell-slot`);
  slots.forEach((el, i) => {
    if(placed[i] !== undefined) { el.textContent = placed[i]; el.classList.add('filled'); }
    else { el.textContent = ''; el.classList.remove('filled'); }
  });
  const tile = document.querySelector(`.spell-tile[data-bqidx="${qIdx}"][data-tidx="${lastIdx}"]`);
  if(tile) tile.classList.remove('used');
}
function switchBqSpellMode(mode, quizKey, idx) {
  const isKbd = mode === 'keyboard';
  const tabTiles = document.getElementById(`bqsp-tab-tiles-${idx}`);
  const tabKbd = document.getElementById(`bqsp-tab-kbd-${idx}`);
  const tilesWrap = document.getElementById(`bqsp-tiles-wrap-${idx}`);
  const kbdWrap = document.getElementById(`bqsp-kbd-wrap-${idx}`);
  if(tabTiles) tabTiles.classList.toggle('on', !isKbd);
  if(tabKbd) tabKbd.classList.toggle('on', isKbd);
  if(tilesWrap) tilesWrap.style.display = isKbd ? 'none' : 'block';
  if(kbdWrap) kbdWrap.style.display = isKbd ? 'flex' : 'none';
  if(isKbd) {
    const inp = document.getElementById(`bqsp-kbd-input-${idx}`);
    if(inp) { inp.value = ''; setTimeout(() => inp.focus(), 80); }
    document.querySelectorAll(`#bqsp-slots-${idx} .spell-slot`).forEach(el => {
      el.textContent=''; el.classList.remove('filled','cor','wrg');
    });
    const key = quizKey+'_'+idx;
    if(window._bqSpellState && window._bqSpellState[key]) window._bqSpellState[key].history=[];
  }
}
function insertBqSpecialChar(ch, quizKey, idx) {
  const inp = document.getElementById(`bqsp-kbd-input-${idx}`);
  if(!inp) return;
  const pos = inp.selectionStart || inp.value.length;
  inp.value = inp.value.slice(0,pos)+ch+inp.value.slice(inp.selectionEnd||pos);
  inp.selectionStart = inp.selectionEnd = pos+1;
  inp.focus();
  onBqSpellKbdInput(quizKey, idx);
}
function onBqSpellKbdInput(quizKey, idx) {
  const inp = document.getElementById(`bqsp-kbd-input-${idx}`);
  if(!inp) return;
  const val = inp.value;
  const slots = document.querySelectorAll(`#bqsp-slots-${idx} .spell-slot`);
  slots.forEach((el, i) => {
    if(val[i] !== undefined) { el.textContent=val[i]; el.classList.add('filled'); }
    else { el.textContent=''; el.classList.remove('filled'); }
  });
}
function submitBqSpellKbd(quizKey, idx) {
  const inp = document.getElementById(`bqsp-kbd-input-${idx}`);
  if(!inp || !inp.value.trim()) return;
  const store = quizKey==='bq1' ? bqAnswered : bq2Answered;
  if(store[idx] !== undefined) return;
  store[idx] = inp.value.trim();
  saveState();
  const quizArr = quizKey==='bq1' ? BOOK_QUIZ : BOOK_QUIZ2;
  const isCorrect = inp.value.trim() === quizArr[idx].de;
  if(isCorrect) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  const bodyId = quizKey==='bq1' ? 'bq-body' : 'bq2-body';
  const nextBtnId = quizKey==='bq1' ? 'bq-next-btn' : 'bq2-next-btn';
  setTimeout(() => renderBqSpell(idx, quizArr[idx], bodyId, nextBtnId, quizKey), 400);
}
function renderBookQuiz() {
  const total = BOOK_QUIZ.length;
  // If all answered, show final score
  if(Object.keys(bqAnswered).length === total) {
    showBqFinalScore();
    return;
  }
  // Find next unanswered step
  if(bqAnswered[bqStep] !== undefined) {
    // advance to next unanswered
    while(bqStep < total && bqAnswered[bqStep] !== undefined) bqStep++;
    if(bqStep >= total) { showBqFinalScore(); return; }
  }
  renderBqStep(bqStep);
}
function renderBqStep(idx) {
  const total = BOOK_QUIZ.length;
  const q = BOOK_QUIZ[idx];
  const pct = Math.round((idx / total) * 100);

  document.getElementById('bq-progfill').style.width = pct + '%';
  document.getElementById('bq-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq-next-btn').style.display = 'none';

  const answered = bqAnswered[idx] !== undefined;
  const ans = bqAnswered[idx];

  // SPELL type
  if(q.type === 'spell') {
    renderBqSpell(idx, q, 'bq-body', 'bq-next-btn', 'bq1');
    return;
  }
  // SPEAK type
  if(q.type === 'speak') {
    renderBqSpeak(idx, q, 'bq-body', 'bq-next-btn', 'bq1');
    return;
  }

  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBookQ(${idx},'${o.replace(/'/g,"\\'")  }','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');

  const fbHtml = answered
    ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>`
    : '';

  document.getElementById('bq-body').innerHTML = `<div class="bq-card fade-up" id="bqcard-${idx}">
    <div class="bq-num">سؤال ${idx+1} — ${getQTypeName(q.type)}</div>
    <div class="bq-q">${formatQText(q.q)}</div>
    <div class="bq-opts" id="bqopts-${idx}">${optsHtml}</div>
    ${fbHtml}
  </div>`;

  if(answered) {
    const isLast = (idx + 1 >= total);
    const nextBtn = document.getElementById('bq-next-btn');
    nextBtn.textContent = isLast ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}
function nextBookQ() {
  const total = BOOK_QUIZ.length;
  bqStep++;
  if(bqStep >= total) {
    bookQuizJustFinished[1] = true;
    showBqFinalScore();
  } else {
    renderBqStep(bqStep);
    _resetScroll('bq-body');
  }
}
function bqCorrectAnswer(quiz, i) {
  const q = quiz[i];
  if(!q) return undefined;
  if(q.type === 'spell') return q.de;
  if(q.type === 'speak') return 'correct';
  return q.a;
}
function showBqFinalScore() {
  const total = BOOK_QUIZ.length;
  const correct = Object.entries(bqAnswered).filter(([i,a])=>a===bqCorrectAnswer(BOOK_QUIZ,i)).length;
  // Skipped speaking questions count neither right nor wrong: they are out
  // of both the score and the denominator (they used to count as wrong).
  const skipped = Object.values(bqAnswered).filter(a=>a==='skip').length;
  const answered = total - skipped;
  const wrong = answered - correct;
  const pct = answered ? Math.round(correct / answered * 100) : 0;

  document.getElementById('bq-progfill').style.width = '100%';
  document.getElementById('bq-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq-next-btn').style.display = 'none';

  document.getElementById('bq-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    ${skipped?`<div style="font-size:13px;font-weight:700;color:var(--text-secondary);margin-bottom:8px">⏭️ تخطّيت ${skipped} ${skipped >= 3 && skipped <= 10 ? 'أسئلة' : 'سؤال'} — متحسبوش في النتيجة</div>`:''}
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bqAnswered={};bqStep=0;saveState();renderBookQuiz()">ابدأ من أول وجديد 🔄</button>
  </div>`;
  // Only an in-session completion logs the attempt (history, mistakes,
  // analytics): reopening a finished quiz only shows this score again.
  const justFinished1 = !!bookQuizJustFinished[1];
  bookQuizJustFinished[1] = false;
  if(justFinished1) bookQuizReport(1, BOOK_QUIZ, bqAnswered);
}
// ── Book quiz SPEAK type ──
function renderBqSpeak(idx, q, bodyId, nextBtnId, quizKey) {
  const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
  const answered = store[idx] !== undefined;
  const savedAns = store[idx];
  const isCorrect = savedAns === 'correct';
  const isSkipped = savedAns === 'skip';
  // A skipped question is neither right nor wrong: neutral feedback, no red ❌
  const fbHtml = !answered ? '' : isSkipped
    ? `<div class="bq-feedback">⏭️ تخطّيت السؤال ده — لا صح ولا غلط، ومتحسبش في النتيجة</div>`
    : `<div class="bq-feedback ${isCorrect ? 'bq-fb-cor' : 'bq-fb-wrg'}">${isCorrect ? '✅ ممتاز! نطق رائع! 🎤' : bidiFix('❌ حاول مرة تانية — الصح: ' + q.de)}</div>`;

  const de = q.de.replace(/'/g, "\\'");
  const ar = q.ar.replace(/'/g, "\\'");

  document.getElementById(bodyId).innerHTML = `<div class="bq-card fade-up" id="bqspeak-${idx}">
    <div class="bq-num">سؤال ${idx + 1} — نطق 🎤</div>
    <div class="bq-q" style="text-align:center">${q.q}</div>
    <div style="text-align:center;padding:12px 0">
      <div style="font-size:28px;font-weight:900;color:var(--text-primary);margin-bottom:4px">${q.ar}</div>
      ${answered ? `<div style="font-size:20px;font-weight:700;color:#6366f1;direction:ltr;margin-top:8px">${q.de}</div>` : ''}
    </div>
    ${!answered ? `
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;margin:10px 0">
      <div style="margin-bottom:12px"><button type="button" class="slowbtn" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(()=>spk('${de}'))">🐢 اسمعها أبطأ</button></div>
      <button id="speak-bq-btn-${idx}" class="speak-quiz-btn" onclick="startBqSpeak('${quizKey}',${idx},'${de}','${ar}')">
        ${MIC_ICON} اضغط وتكلم 🎤
      </button>
      <div id="speak-bq-status-${idx}" style="font-size:13px;color:var(--text-secondary);font-weight:700;min-height:20px;text-align:center"></div>
    </div>
    <div id="speak-bq-fallback-${idx}"></div>
    <div style="text-align:center">
      <button class="btn btn-sec" style="max-width:180px;font-size:13px;padding:10px" onclick="skipBqSpeak('${quizKey}',${idx})">تخطي ⏭️</button>
    </div>` : ''}
    ${fbHtml}
  </div>`;

  if (answered) {
    const nextBtn = document.getElementById(nextBtnId);
    const total = quizKey === 'bq1' ? BOOK_QUIZ.length : BOOK_QUIZ2.length;
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
  if (!answered) spk(q.de);
}
function startBqSpeak(quizKey, idx, targetDe, targetAr) {
  const btn = document.getElementById(`speak-bq-btn-${idx}`);
  const status = document.getElementById(`speak-bq-status-${idx}`);
  const fallbackEl = document.getElementById(`speak-bq-fallback-${idx}`);

  if (!supportsSpeechRecognition()) {
    if (fallbackEl) fallbackEl.innerHTML = _makeSelfAssessHtml(quizKey, idx, targetDe, targetAr, 'bq');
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
      _completeBqSpeak(quizKey, idx, isOk, targetDe, targetAr, said);
    },
    (errCode) => {
      _setMicBtnRecording(btn, false);
      const msgs = {
        'not-allowed': '🚫 مش مسموح بالمايك — اسمح للمتصفح',
        'audio-capture': '🎙️ مفيش مايك متاح',
        'network': '📶 مشكلة في النت',
        'timeout': '⏱️ خلص الوقت',
        'nomatch': '😕 مش سمعتك كويس',
        'no-result': '🔇 مش وصلني صوت',
      };
      if (status) status.textContent = msgs[errCode] || '⚠️ مشكلة في التسجيل';
      // Show self-assess fallback
      if (fallbackEl) {
        fallbackEl.innerHTML = _makeSelfAssessHtml(quizKey, idx, targetDe, targetAr, 'bq');
        spk(targetDe);
      }
    }
  );
}
function _completeBqSpeak(quizKey, idx, isCorrect, targetDe, targetAr, said) {
  const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
  store[idx] = isCorrect ? 'correct' : 'wrong';
  saveState();
  if (isCorrect) { playSfx('cor'); vibe(30); }
  else { playSfx('wrg'); vibe([30, 50, 30]); }
  const bodyId = quizKey === 'bq1' ? 'bq-body' : 'bq2-body';
  const nextBtnId = quizKey === 'bq1' ? 'bq-next-btn' : 'bq2-next-btn';
  const quizArr = quizKey === 'bq1' ? BOOK_QUIZ : BOOK_QUIZ2;
  setTimeout(() => renderBqSpeak(idx, quizArr[idx], bodyId, nextBtnId, quizKey), 400);
}
function skipBqSpeak(quizKey, idx) {
  const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
  store[idx] = 'skip';
  saveState();
  const bodyId = quizKey === 'bq1' ? 'bq-body' : 'bq2-body';
  const nextBtnId = quizKey === 'bq1' ? 'bq-next-btn' : 'bq2-next-btn';
  const quizArr = quizKey === 'bq1' ? BOOK_QUIZ : BOOK_QUIZ2;
  renderBqSpeak(idx, quizArr[idx], bodyId, nextBtnId, quizKey);
}
window.ansBookQ = function(idx, chosen, correct, btn) {
  if(bqAnswered[idx]!==undefined) {
    // Already answered (e.g. the first tap recorded the answer but the feedback /
    // Next button never appeared): show them instead of silently returning,
    // or the question looks stuck with no way forward.
    const card0 = document.getElementById('bqcard-'+idx);
    if(card0 && !card0.querySelector('.bq-feedback')) {
      const fb0 = document.createElement('div');
      fb0.className='bq-feedback '+(bqAnswered[idx]===correct?'bq-fb-cor':'bq-fb-wrg');
      fb0.innerHTML = bidiFix(bqAnswered[idx]===correct?'✅ صح! '+correct:'❌ الصحيح: '+correct);
      card0.appendChild(fb0);
    }
    const nextBtn0 = document.getElementById('bq-next-btn');
    if(nextBtn0) { nextBtn0.textContent = (idx + 1 >= BOOK_QUIZ.length) ? 'عرض النتيجة 🏆' : 'التالي 🚀'; nextBtn0.style.display = 'block'; }
    return;
  }
  bqAnswered[idx] = chosen;
  saveState();
  const optsContainer = document.getElementById('bqopts-'+idx);
  if(optsContainer) {
    optsContainer.querySelectorAll('.bq-opt').forEach(b=>{
      b.disabled=true; b.style.cursor='default';
      if(b.textContent===correct) b.classList.add('cor');
      else if(b.textContent===chosen&&chosen!==correct) b.classList.add('wrg');
    });
  }
  const card = document.getElementById('bqcard-'+idx);
  if(card) {
    const fb = document.createElement('div');
    fb.className='bq-feedback '+(chosen===correct?'bq-fb-cor':'bq-fb-wrg');
    fb.innerHTML = bidiFix(chosen===correct?'✅ صح! '+correct:'❌ الصحيح: '+correct);
    card.appendChild(fb);
    if(chosen===correct){ try { playSfx('cor'); vibe(30); } catch(e) {} saveState(); }
    else { try { playSfx('wrg'); vibe([20,30,20]); } catch(e) {} }
  }
  const total = BOOK_QUIZ.length;
  const isLast = (idx + 1 >= total);
  const nextBtn = document.getElementById('bq-next-btn');
  if(nextBtn) {
    nextBtn.textContent = isLast ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
};
// ── Book quiz ──
// One engine for every lesson that has no special question types (German lessons 3–12, all of Turkish and Japanese).
// German lessons keep their own screen per lesson (ids "bq<n>-…"); the other courses share one screen ("bqc-…").
function bookQuizOf(n) { return (LESSONS[n - 1] || {}).bookQuiz || []; }
function bookQuizEl(n, part) { return document.getElementById(COURSE.id === 'de' ? `bq${n}-${part}` : `bqc-${part}`); }
function bookQuizStart(n) {
  bookQuizState.step[n] = Object.keys(bookQuizState.answers[n]).length < bookQuizOf(n).length ? Object.keys(bookQuizState.answers[n]).length : 0;
  bookQuizRender(n);
  goTo(COURSE.id === 'de' ? `s-bookquiz${n}` : 's-course-bq');
}
function bookQuizRender(n) {
  const total = bookQuizOf(n).length;
  if(Object.keys(bookQuizState.answers[n]).length === total) { bookQuizShowScore(n); return; }
  while(bookQuizState.step[n] < total && bookQuizState.answers[n][bookQuizState.step[n]] !== undefined) bookQuizState.step[n]++;
  if(bookQuizState.step[n] >= total) { bookQuizShowScore(n); return; }
  bookQuizRenderStep(n, bookQuizState.step[n]);
}
function bookQuizRenderStep(n, idx) {
  const total = bookQuizOf(n).length;
  const q = bookQuizOf(n)[idx];
  const pct = Math.round((idx / total) * 100);
  bookQuizEl(n, 'progfill').style.width = pct + '%';
  bookQuizEl(n, 'counter').textContent = `${idx + 1} / ${total}`;
  bookQuizEl(n, 'next-btn').style.display = 'none';
  const answered = bookQuizState.answers[n][idx] !== undefined;
  const ans = bookQuizState.answers[n][idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="bookQuizAnswer(${n},${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  // Lesson 4 (German) is the longest quiz in the level (36 vs 23-25): explain why instead of
  // splitting it. A split would need new per-lesson screens + migrating answers keyed by
  // absolute index — see first-4-edits.md.
  const bq4Note = (COURSE.id === 'de' && n === 4) ? `<div class="gr-note" style="margin-bottom:10px">📚 اختبار الدرس ده أطول من غيره (36 سؤال) لأنه بيجمع كل قواعد الأكل والتسوق — Nominativ &amp; Akkusativ وmögen — خد وقتك، وتقدر توقف وتكمل بعدين من حيث وقفت.</div>` : '';
  bookQuizEl(n, 'body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    ${bq4Note}
    ${q.audio ? bookTrackButton(q.audio) : ''}
    <div class="bq-q">${bidiFix(q.q)}</div>
    ${q.qar ? `<div class="bq-qar" dir="rtl">${q.qar}</div>` : ''}
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = bookQuizEl(n, 'next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}
function bookQuizAnswer(n, idx, chosen, correct) {
  // Already answered (e.g. the first tap recorded the answer but the re-render
  // never ran): re-render instead of silently returning, or the question looks
  // stuck with no feedback and no Next button.
  if(bookQuizState.answers[n][idx] !== undefined) { bookQuizRenderStep(n, idx); return; }
  bookQuizState.answers[n][idx] = chosen;
  try { saveState(); } catch(e) {}
  try { if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); } } catch(e) {}
  bookQuizRenderStep(n, idx);
}
function bookQuizNext(n) {
  const total = bookQuizOf(n).length;
  bookQuizState.step[n]++;
  if(bookQuizState.step[n] >= total) { bookQuizJustFinished[n] = true; bookQuizShowScore(n); }
  else { bookQuizRenderStep(n, bookQuizState.step[n]); _resetScroll(bookQuizEl(n, 'body').id); }
}
function bookQuizShowScore(n) {
  const total = bookQuizOf(n).length;
  const correct = Object.entries(bookQuizState.answers[n]).filter(([i,a])=>a===bookQuizOf(n)[i]?.a).length;
  // Defensive: a skipped answer ('skip') counts neither right nor wrong.
  // The shared engine has no speaking questions today, but the same rule
  // must hold if one is ever added.
  const skipped = Object.values(bookQuizState.answers[n]).filter(a=>a==='skip').length;
  const answered = total - skipped;
  const wrong = answered - correct;
  const pct = answered ? Math.round(correct / answered * 100) : 0;
  bookQuizEl(n, 'progfill').style.width = '100%';
  bookQuizEl(n, 'counter').textContent = `${total} / ${total}`;
  bookQuizEl(n, 'next-btn').style.display = 'none';
  bookQuizEl(n, 'body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    ${skipped?`<div style="font-size:13px;font-weight:700;color:var(--text-secondary);margin-bottom:8px">⏭️ تخطّيت ${skipped} ${skipped >= 3 && skipped <= 10 ? 'أسئلة' : 'سؤال'} — متحسبوش في النتيجة</div>`:''}
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bookQuizReset(${n})">ابدأ من أول وجديد 🔄</button>
  </div>`;
  // Only an in-session completion logs the attempt (history, mistakes,
  // analytics): reopening a finished quiz only shows this score again.
  const justFinished = !!bookQuizJustFinished[n];
  bookQuizJustFinished[n] = false;
  if(justFinished) bookQuizReport(n, bookQuizOf(n), bookQuizState.answers[n]);
}
function bookQuizReset(n) {
  bookQuizState.answers[n] = {};
  bookQuizState.step[n] = 0;
  saveState();
  bookQuizRender(n);
}
// A finished quiz goes into the history once per attempt (the stats, the week chart and "recent sessions" read it);
// showing the same score screen again does not add it twice. Returns true the first time.
// Skipped answers ('skip') count neither right nor wrong: the logged entry uses the
// ANSWERED count as its denominator, like the score screen does — otherwise the
// profile accuracy (weighted by c) and the session % would disagree with the %
// the user just saw. Same convention as quiz.js: c = answered, total = original total.
function quizLogOnce(key, answers, total, correct, type) {
  const sig = JSON.stringify(answers || {}), k = progressKey('logged_' + key);
  try { if(localStorage.getItem(k) === sig) return false; localStorage.setItem(k, sig); } catch(e) {}
  const skipped = Object.values(answers || {}).filter(v => v === 'skip').length;
  const answered = total - skipped;
  hist.push({ d: new Date().toLocaleDateString('ar'), ts: Date.now(), c: answered, s: answered ? Math.round(correct / answered * 100) : 0, type, score: correct, total });
  saveState();
  return true;
}
// A wrong answer whose right answer (or question) is a word of the course sends that word to the mistakes review.
// One wrong answer must NOT unlearn a word: a learned word only moves to review after its second
// wrong answer (updateStats, w >= 2) — moving it unconditionally dropped lesson progress on a
// single slip (e.g. 126 -> 123 words learned after a 98% book quiz + an 83% placement test on
// 2026-12-10). But a word that was never learned has no progress to lose, and gating it behind
// w >= 2 as well meant a fresh user's exam/book-quiz mistakes never reached the review list at
// all (6/30 in the placement exam, profile still "محتاجة مراجعة 0" on 2026-12-11). So:
// not learned yet -> review immediately; learned -> only on the second wrong answer.
function quizMistakesToReview(quiz, answers, words) {
  const norm = t => String(t || '').toLocaleLowerCase(COURSE.speechLang).replace(/[.!?؟،,…"'«»()\[\]]/g, '').replace(/\s+/g, ' ').trim();
  const byText = new Map();
  words.forEach(w => [w.de, w.ar, w.de && w.de.replace(/^(der|die|das)\s+/i, '')].forEach(t => { const n = norm(t); if(n && !byText.has(n)) byText.set(n, w); }));
  let added = 0;
  const seen = new Set(); // one word once per quiz, even if two questions map to it
  Object.entries(answers || {}).forEach(([i, a]) => {
    const q = quiz[i], right = bqCorrectAnswer(quiz, i);
    if(!q || a === 'skip' || a === right) return;
    const w = byText.get(norm(right)) || byText.get(norm(q.de)) || byText.get(norm(q.q));
    if(!w || seen.has(w.de)) return;
    seen.add(w.de);
    const wasInReview = revW.has(w.de), wasLearned = lrnW.has(w.de);
    updateStats(w.de, false); // learned word: moves to review only on its second wrong answer
    if(!wasLearned) revW.add(w.de); // never learned: the mistake itself is what review is for
    if(!wasInReview && revW.has(w.de)) added++;
  });
  if(added) saveState();
  return added;
}
// Called when a book-quiz score screen is shown (any lesson): history, mistakes, analytics, the avatar's reaction
function bookQuizReport(lesson, quiz, answers) {
  try {
    const total = quiz.length;
    const correct = Object.entries(answers || {}).filter(([i, v]) => v === bqCorrectAnswer(quiz, i)).length;
    const skipped = Object.values(answers || {}).filter(v => v === 'skip').length;
    const answered = total - skipped;
    const pct = answered ? Math.round(correct / answered * 100) : 0;
    if(quizLogOnce('bq' + lesson, answers, total, correct, 'book_quiz')) {
      quizMistakesToReview(quiz, answers, (LESSONS[lesson - 1] || {}).words || []);
      tzTrack('book_quiz_complete', { lesson, score_pct: pct, questions: answered });
    }
    buddyQuizEnd(pct);
  } catch(e) {}
}
