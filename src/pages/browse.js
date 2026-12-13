// Words tab: browse, search and select words to study.

function renderBrowse() {
  const cs = document.getElementById('cscroll');
  const allWordsAll = fullWordPool();
  const allCatsAll = getAllCATS();
  // der / die / das / plural and the verb tables exist only in the German course
  const pills = COURSE.features.articles ? GENDER_PILLS : [];
  if(!pills.some(g => g.key === curCat) && /^__/.test(curCat)) curCat = 'الكل';
  const allCats = ["الكل", ...pills.map(g=>g.key), ...allCatsAll.map(c=>c.key)];
  const allLabels = {"الكل":"الكل", ...Object.fromEntries(pills.map(g=>[g.key,g.label])), ...Object.fromEntries(allCatsAll.map(c=>[c.key,c.name]))};
  cs.innerHTML = allCats.map(c=>`<div class="cpill${c===curCat?' on':''}" onclick="vibe(15); curCat='${c}'; renderBrowse(); _resetScroll('wlist')">${allLabels[c]||c}</div>`).join('');
  let f;
  if(curCat==="الكل") f = allWordsAll.filter(w=>!w.isVerb);
  else if(curCat==="__GENDER_DER__") f = allWordsAll.filter(w=>wordGender(w)==='der');
  else if(curCat==="__GENDER_DIE__") f = allWordsAll.filter(w=>wordGender(w)==='die');
  else if(curCat==="__GENDER_DAS__") f = allWordsAll.filter(w=>wordGender(w)==='das');
  else if(curCat==="__GENDER_PL__") f = allWordsAll.filter(w=>wordPlural(w) || isPluralOnly(w));
  else if(curCat==="__VERBS_ALL__") f = allWordsAll.filter(w=>(w.conj && w.conj.length) || w.isVerb || VERB_EXTRA_KEYS.has(w.de));
  else f = allWordsAll.filter(w=>w.cat===curCat);
  // A search query looks in every word, whatever pill is selected
  const q = brNorm(_brQuery);
  if(q) { const seen = new Set(); f = allWordsAll.filter(w => (brNorm(w.de).includes(q) || brNorm(w.ar).includes(q)) && !seen.has(w.de) && seen.add(w.de)); }
  f.sort((a,b)=>lrnW.has(a.de)-lrnW.has(b.de));
  const realWordsCount = allWordsAll.filter(w=>!w.isVerb).length;
  document.getElementById('browse-progress-label').textContent=`${lrnW.size} / ${realWordsCount} كلمة`;
  document.getElementById('wlist').innerHTML = f.map(w=>{
    const diff=getDifficulty(w.de), mst=getMastery(w.de);
    const catInfo=getAllCATS().find(c=>c.key===w.cat);
    return `<div class="wi${selW.has(w.de)?' sel':''}" onclick="vibe(15); togSel('${w.de.replace(/'/g,"\\'")}', this)">
      <div class="wico">${catInfo?catInfo.icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>'}</div>
      <div style="flex:1">
        <div class="wde" style="font-size:15px;font-weight:900;color:var(--text-primary);direction:ltr;text-align:right">${w.de}</div>
        <div class="war" style="font-size:12px;font-weight:600;color:#6366f1;font-family:'thmanyah-sans','Cairo',sans-serif">${w.ar}</div>
        ${mst>0?`<div class="w-prog"><div class="w-prog-f" style="width:${mst}%;background:${mst>=80?'#22c55e':mst>=50?'#f59e0b':'#ef4444'}"></div></div>`:''}
      </div>
      <div class="wbdg"><span class="badge ${diff.cls}">${diff.lbl}</span></div>
    </div>`;
  }).join('') || `<div class="br-empty">مفيش كلمة كده — جرّب تكتبها بشكل تاني</div>`;
  brUpdateFab();
}
// The "start studying" button only shows up once something is selected
function brUpdateFab() {
  const btn = document.getElementById('sfab');
  if(!btn) return;
  const n = selW.size;
  btn.disabled = n === 0;
  btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg> ابدأ المذاكرة' + (n ? ' (' + wordsAr(n) + ')' : '');
  btn.parentElement.classList.toggle('on', n > 0);
}
// Toggling a word only touches its own row (re-rendering 1200 rows per tap was slow on phones)
function togSel(de, row) {
  selW.has(de) ? selW.delete(de) : selW.add(de);
  if(row) { row.classList.toggle('sel', selW.has(de)); brUpdateFab(); }
  else renderBrowse();
}
// Search: case-insensitive, ignores umlauts / Arabic vowel marks / hamza variants
let _brQuery = '', _brTimer = 0;
function brNorm(t) {
  return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F\u0640]/g, '').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ß/g, 'ss').trim();
}
function brSearch(v) {
  _brQuery = v;
  document.getElementById('br-q-x').hidden = !v;
  clearTimeout(_brTimer);
  _brTimer = setTimeout(() => { renderBrowse(); _resetScroll('wlist'); }, 140);
}
function brSearchClear() {
  const inp = document.getElementById('br-q');
  inp.value = ''; brSearch(''); inp.focus();
}
function startStudyFromBrowse() {
  if(!selW.size) return;
  sesW=shWeighted(fullWordPool().filter(w=>selW.has(w.de))); si=0; sesType='new';
  appState.sessionType='study'; appState.entryPoint='browse'; appState.hasMistakes=false;
  document.getElementById('study-bk').onclick=()=>{ vibe(); goTo('s-browse'); };
  goTo('s-study'); renderCard(); // screen first: the screen change stops audio, so the first card's word must start after it
}
function togSelRev(de) { selRevW.has(de)?selRevW.delete(de):selRevW.add(de); renderRevTab(); }
