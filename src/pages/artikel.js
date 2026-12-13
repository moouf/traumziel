// Artikel challenge: choose der / die / das.

// ARTIKEL CHALLENGE STATE
let artW = [], artQi = 0, artQs = 0, artBad = [], artAnswered = 0;
let currentStreak = 0, mistakesInARow = 0;
let lastSeenArtWords = [];
// ────────────────────────────────────────────
// ARTIKEL CHALLENGE ENGINE 🚀
// ────────────────────────────────────────────
function startArtikelChallenge1() {
  currentCatSource = 'lesson1';
  lastCatsScreen = 's-lesson-cats';
  startArtikelChallenge();
}
function startArtikelChallenge2() {
  currentCatSource = 'lesson2';
  lastCatsScreen = 's-lesson2-cats';
  startArtikelChallenge();
}
function startArtikelChallenge() {
  const allNouns = getActiveW()
    .map(w => { const g = wordGender(w); return g ? (w.art === g ? w : {...w, art: g}) : null; })
    .filter(Boolean);
  
  if(allNouns.length < 3) {
    alert("عفواً، لا يوجد عدد كافي من الأسماء في هذا الدرس!");
    return;
  }
  
  // 10 different words: the weakest first, and words shown in the last round are pushed to the end
  const sortedNouns = shWeighted(allNouns);
  const recent = new Set(lastSeenArtWords);
  const pool = [...sortedNouns.filter(n => !recent.has(n.de)), ...sortedNouns.filter(n => recent.has(n.de))];
  artW = [];
  for(let i=0; i<10; i++) {
    const target = i < pool.length ? pool[i] : sh(allNouns)[0];
    artW.push({ target: target, isReverse: Math.random() > 0.5, allNouns: allNouns });
  }
  
  artQi = 0; artQs = 0; artBad = []; artAnswered = 0;
  const _stk = document.getElementById('art-streak'); if(_stk) _stk.style.display = '';
  currentStreak = 0; mistakesInARow = 0;
  sessionXP = 0; sessionNewLearned = 0; sessionMovedToRev = 0; sessionKnown = new Set([...lrnW, ...revW]);
  
  sesType = 'artikel_challenge'; window.inQuiz = true;
  history.pushState(null,"",location.href);
  renderArtikelQ(); 
  goTo('s-artikel-challenge');
}
function renderArtikelQ() {
  const qb = document.getElementById('art-body');
  const qp = document.getElementById('art-prog');
  const qct = document.getElementById('art-ctr');
  
  document.getElementById('art-next-btn').style.display = 'none';

  if(artQi >= artW.length) {
    endArtikelSession(false);
    return;
  }
  
  triggerAnim('art-body');
  const q = artW[artQi];
  const w = q.target;
  
  qp.style.width = Math.round((artQi)/artW.length*100)+'%';
  qct.textContent = `${artQi+1}/${artW.length}`;
  
  const streakEl = document.getElementById('art-streak');
  streakEl.textContent = currentStreak >= 3 ? `🔥 صح ورا بعض: ${currentStreak}` : `صح ورا بعض: ${currentStreak}`;
  if(currentStreak >= 3) streakEl.classList.add('high');
  else streakEl.classList.remove('high');

  // SAFE DYNAMIC STRIPPING of "der/die/das" from the front of the word
  // This ensures the article is hidden during the quiz, but preserved in your original data.
  let cleanDe = w.de.replace(/^(der|die|das)\s+/i, '');

  let opts = [];
  let qHtml = '';
  
  if(!q.isReverse) {
    qHtml = `<div style="font-size:13px;font-weight:800;color:var(--text-tertiary);text-align:center;margin-bottom:6px">اختار الأداة الصح</div>
             <div class="qwcard"><div class="qde">___ ${cleanDe}</div></div>`;
    opts = ['der', 'die', 'das'];
  } else {
    qHtml = `<div style="font-size:13px;font-weight:800;color:var(--text-tertiary);text-align:center;margin-bottom:6px">اختار الكلمة اللي بتاخد الأداة دي</div>
             <div class="qwcard"><div class="qde">${w.art} ➝ ?</div></div>`;
    
    let distractors = q.allNouns.filter(n => n.art !== w.art);
    distractors = sh(distractors).slice(0, 2).map(n => n.de.replace(/^(der|die|das)\s+/i, ''));
    opts = sh([cleanDe, ...distractors]);
  }
  
  let hintMsg = '';
  let genderAr = w.art==='der'?'مذكر':w.art==='die'?'مؤنث':'محايد';
  if(mistakesInARow >= 2) {
    if(!q.isReverse) hintMsg = `💡 تلميح: معنى الكلمة "${w.ar}" وهي ${genderAr}.`;
    else hintMsg = `💡 تلميح: احنا بندور على كلمة ${genderAr}.`;
  }
  let hintHtml = hintMsg ? `<div class="art-hint-box" style="display:block">${hintMsg}</div>` : '';

  qb.innerHTML = `
    ${qHtml}
    ${hintHtml}
    <div class="qopts" id="art-opts-container">
      ${opts.map(o => {
        let isCorrect = q.isReverse ? (o === cleanDe) : (o === w.art);
        // We pass the full original `w.de` string to ansArtikel to save stats accurately.
        return `<button class="qo" onclick="ansArtikel(this, ${isCorrect}, '${w.de}', '${w.art}', ${q.isReverse})">${o}</button>`;
      }).join('')}
    </div>
    <div class="art-feedback" id="art-feedback"></div>
  `;
  
  // Audio: speak just the clean word if standard, or the article if reverse
  spk(q.isReverse ? w.art : cleanDe);
}
window.ansArtikel = function(btn, isCorrect, wordDe, correctArt, isReverse) {
  window.speechSynthesis.cancel();
  
  const optsContainer = document.getElementById('art-opts-container');
  optsContainer.querySelectorAll('.qo').forEach(b => b.style.pointerEvents = 'none');
  artAnswered++;

  const fb = document.getElementById('art-feedback');
  fb.style.display = 'block';
  
  const wObj = fullWordPool().find(w => w.de === wordDe);
  let cleanDe = wordDe.replace(/^(der|die|das)\s+/i, '');
  const genderName = correctArt==='der'?'مذكر':correctArt==='die'?'مؤنث':'محايد';
  const shortExplanation = `${cleanDe} يأخذ ${correctArt} (${genderName})`;

  if(isCorrect) {
    playSfx('cor'); vibe(30); 
    btn.classList.add('flash-green');
    
    artQs++; currentStreak++; mistakesInARow = 0;
    
    let xpGain = 10;
    if(currentStreak >= 3) { xpGain += 5; playSfx('streak'); }
    xp += xpGain; sessionXP += xpGain; updateXPUI(); 
    showFloatingXP(btn, xpGain);
    
    fb.className = 'art-feedback cor';
    fb.innerHTML = bidiFix(`✅ ممتاز! ${shortExplanation}`);
    
    updateStats(wordDe, true);
    if(!artBad.some(x=>x.de===wordDe)){ 
      if(!sessionKnown.has(wordDe)) sessionNewLearned++; 
      lrnW.add(wordDe); revW.delete(wordDe); 
    }
  } else {
    playSfx('wrg'); vibe([30,50,30]); 
    btn.classList.add('shake','wrg');
    
    currentStreak = 0; mistakesInARow++;
    
    optsContainer.querySelectorAll('.qo').forEach(b => { 
      let isTarget = isReverse ? (b.textContent === cleanDe) : (b.textContent === correctArt);
      if(isTarget) b.classList.add('flash-green'); 
    });
    
    fb.className = 'art-feedback wrg';
    fb.innerHTML = bidiFix(`❌ خطأ! ${shortExplanation}`);
    
    updateStats(wordDe, false);
    if(wObj && !artBad.some(x=>x.de===wordDe)) artBad.push(wObj);
    if(!revW.has(wordDe)&&lrnW.has(wordDe)) sessionMovedToRev++;
    revW.add(wordDe); lrnW.delete(wordDe);
  }
  
  saveState(); 
  document.getElementById('art-next-btn').style.display = 'block';
};
function nextArtikelQ() {
  artQi++;
  renderArtikelQ();
}
function endArtikelSession(aborted = false) {
  window.inQuiz = false;
  
  if(aborted && artAnswered === 0) {
    goTo(lastCatsScreen || 's-lesson-cats');
    return;
  }
  
  lastSeenArtWords = artW.slice(Math.max(artW.length - 3, 0)).map(q => q.target.de);
  
  const qb = document.getElementById('art-body');
  const qp = document.getElementById('art-prog');
  const qct = document.getElementById('art-ctr');
  
  document.getElementById('art-next-btn').style.display = 'none';
  document.querySelector('.art-streak-box').style.display = 'none';
  
  xp += 20; sessionXP += 20; 
  
  const total = aborted ? artAnswered : Math.max(artW.length, artQi);
  const pct = total ? Math.round(artQs / total * 100) : 0;

  hist.push({d:new Date().toLocaleDateString('ar'), ts:Date.now(), c:total, s:pct, type:'artikel', score:artQs, total:total});
  tzTrack('quiz_complete', { quiz_type: 'artikel', score_pct: pct, questions: total, lesson_source: String(currentCatSource || '') });
  saveState(); refreshHome(); renderProf();
  
  qp.style.width = '100%'; 
  qct.textContent = `${artQs}/${total}`;
  
  qb.innerHTML = `<div class="qresult fade-up">
    <div class="qtitle">${pct>=80?'أداءك أسطوري! 🔥':pct>=60?'كويس — واصل! 👍':'محتاج تراجع شوية! 💪'}</div>
    <div style="font-size:16px;color:var(--text-secondary);font-weight:700">دقة الإجابات: ${pct}%</div>
    <div class="qstat-box">
      <div class="qstat"><div class="val">${artQs}</div><div class="lbl">إجابة صح</div></div>
      <div class="qstat"><div class="val" style="color:#ef4444">${total-artQs}</div><div class="lbl">غلطة</div></div>
      <div class="qstat"><div class="val" style="color:#f59e0b">+${sessionXP}</div><div class="lbl">XP 🔥</div></div>
      <div class="qstat"><div class="val" style="color:#22c55e">+${sessionNewLearned}</div><div class="lbl">كلمة جديدة</div></div>
    </div>
    ${artBad.length?`<div class="qwbox"><div class="qwtitle">أدوات محتاجة مراجعة 📉</div>${artBad.map(w=>{
      let c = w.de.replace(/^(der|die|das)\s+/i, '');
      return `<span class="qwchip">${wordGender(w) || ''} ${c}</span>`;
    }).join('')}</div>`:''}
    <div class="qbtns">
      <button class="btn btn-warn" onclick="vibe(); startArtikelChallenge();" style="width:100%">العب مرة تانية 🔁</button>
      <button class="btn btn-sec" onclick="vibe(); goTo(lastCatsScreen)" style="width:100%">العودة للدرس</button>
    </div>
  </div>`;
}
