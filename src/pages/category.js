// Category screen: the words of one section, with "study" and "test yourself".

// ────────────────────────────────────────────
// OTHER SCREENS LOGIC 
// ────────────────────────────────────────────

function openCategory(catKey) {
  currentCatKey = catKey;
  const _cats = getActiveCATS();
  appState.currentCategoryIndex = _cats.findIndex(c => c.key === catKey);
  const cat = _cats.find(c => c.key === catKey);
  if(!cat) return;
  const words = getActiveW().filter(w => w.cat === catKey);
  document.getElementById('cd-title').textContent = cat.name;
  if(words.length) { currentSpkWord = words[0].de; currentSpkObj = words[0]; }

  const list = document.getElementById('cd-list');
  window._cdWords = words;
  list.innerHTML = words.map((w, idx) => {
    const diff = getDifficulty(w.de);
    const mst = getMastery(w.de);
    let artHtml = '';
    const g = wordGender(w);
    if(g==='der') artHtml=`<span class="cd-art art-der">der — مذكر</span> `;
    else if(g==='die') artHtml=`<span class="cd-art art-die">die — مؤنث</span> `;
    else if(g==='das') artHtml=`<span class="cd-art art-das">das — محايد</span> `;
    else if(isPluralOnly(w) && /^die\s/.test(w.de)) artHtml=`<span class="cd-art art-die">die — جمع فقط</span> `;
    const plW = wordPlural(w);
    let plHtml = plW ? `<span style="font-size:10px;color:var(--text-secondary);margin-right:4px">جمع: ${plW}</span>` : '';
    let conjHtml = '';
    // Conjugation is shown only inside the study flashcard back face — not here
    let noteHtml = '';
    if(w.conj && w.conj.length) {
      noteHtml = `<div class="cd-note">⚡ فعل — شوف التصريف في كارت المذاكرة</div>`;
    }
    if(w.note) noteHtml += `<div class="cd-note">💡 ${w.note}</div>`;
    if(w.artikel && !isPluralOnly(w)) noteHtml += `<div class="cd-note">📝 ${w.artikel}</div>`;
    let exHtml = w.ex ? `<div class="cd-ex">${w.ex}</div><div class="cd-exar">${w.exar||''}</div>` : '';
    const noImgCatsCd=['buchstaben','zahlen','zahlen2','wfragen'];
    const cdImgHtml = '';
    let progHtml = mst>0 ? `<div class="w-prog"><div class="w-prog-f" style="width:${mst}%;background:${mst>=80?'#22c55e':mst>=50?'#f59e0b':'#ef4444'}"></div></div>` : '';

    return `<div class="cd-item${lrnW.has(w.de)?' sel':''}" onclick="vibe(15); currentSpkObj=window._cdWords[${idx}]; currentSpkWord=window._cdWords[${idx}].de; spkWord(window._cdWords[${idx}]); highlightCdItem(${idx})">
      <div class="cd-item-top">
        <div style="flex:1">
          <div>${artHtml}${plHtml}</div>
          <div class="cd-de">${w.de}</div>
          <div class="cd-ar">${w.ar}</div>
          ${noteHtml}
          ${exHtml}
          ${cdImgHtml}
          ${progHtml}
        </div>
        <span class="badge ${diff.cls}" style="flex-shrink:0">${diff.lbl}</span>
      </div>
    </div>`;
  }).join('');
  goTo('s-catdetail');
  _resetScroll('s-catdetail');
}
function highlightCdItem(idx) {
  document.querySelectorAll('.cd-item').forEach((el,i)=>el.style.borderRightColor=i===idx?'#6366f1':'transparent');
  const words = getActiveW().filter(w => w.cat === currentCatKey);
  if(words[idx]) { currentSpkObj = words[idx]; currentSpkWord = words[idx].de; }
}
function startCatStudy() {
  const words = getActiveW().filter(w => w.cat === currentCatKey);
  sesW = shWeighted(words); si=0; sesType='new';
  appState.sessionType='study'; appState.entryPoint='lesson'; appState.hasMistakes=false;
  document.getElementById('study-bk').onclick = ()=>{ vibe(); goTo('s-catdetail'); };
  goTo('s-study'); renderCard(); // screen first: the screen change stops audio, so the first card's word must start after it
}
function startCatQuiz() {
  const words = getActiveW().filter(w => w.cat === currentCatKey);
  quizW = shWeighted(words).slice(0, Math.min(words.length, 12));
  qi=0; qs=0; qBad=[]; quizSkips=0; quizInserted=new Set();
  sessionXP=0; sessionNewLearned=0; sessionMovedToRev=0; sessionKnown=new Set([...lrnW, ...revW]);
  sesType='cat_quiz'; window.inQuiz=true;
  appState.sessionType='quiz'; appState.entryPoint='lesson'; appState.hasMistakes=false;
  history.pushState(null,"",location.href);
  renderQ(); goTo('s-quiz');
}
