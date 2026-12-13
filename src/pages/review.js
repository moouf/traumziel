// Review tab: words to revise and words already learned.

function setRevTab(t) {
  revTab=t; selRevW.clear();
  document.getElementById('rt-wrong').classList.toggle('on',t==='wrong');
  document.getElementById('rt-learned').classList.toggle('on',t==='learned');
  renderRevTab();
}
function renderRevTab() {
  // The two tabs are disjoint: a word in the learned set is never counted
  // as "needs review", even if an old sync left it in both sets.
  document.getElementById('rt-wrong-n').textContent=[...revW].filter(de=>!lrnW.has(de)).length;
  document.getElementById('rt-learned-n').textContent=lrnW.size;
  const wrap=document.getElementById('rev-list-wrap');
  const _allWR=fullWordPool(); let pool=revTab==='wrong'?_allWR.filter(w=>revW.has(w.de)&&!lrnW.has(w.de)):_allWR.filter(w=>lrnW.has(w.de));
  pool.sort((a,b)=>(wordStats[b.de]?.w||0)-(wordStats[a.de]?.w||0));
  if(!pool.length){
    wrap.innerHTML=`<div class="rev-empty fade-up"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><div class="rev-empty-txt">${revTab==='wrong' ? 'مفيش كلمات صعبة دلوقتي — شغل جامد 🔥' : 'لسه ما اتعلمتش كلمات — ابدأ المذاكرة 📚'}</div></div>`;
    return;
  }
  if(revTab==='wrong') {
    wrap.innerHTML=`<div class="rev-list fade-up" style="flex:1;overflow-y:auto;padding-bottom:120px">
      <div style="padding:12px 16px 4px"><button class="btn btn-warn rev-startbtn" style="margin:0" onclick="vibe(); startRevSes('wrong')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        ركز على الكلمات الصعبة (${pool.length})
      </button></div>
      ${pool.map(w=>{
      let diff=getDifficulty(w.de);
      return `<div class="ritem"><div class="rileft"><div class="ride" style="font-size:15px;font-weight:900;color:var(--text-primary)">${w.de}</div><div class="riar" style="font-size:12px;font-weight:600;color:#6366f1;font-family:'thmanyah-sans','Cairo',sans-serif">${w.ar}</div></div><div style="flex-shrink:0"><span class="badge ${diff.cls}">${diff.lbl}</span></div></div>`;
    }).join('')}
    </div>`;
  } else {
    wrap.innerHTML=`<div class="rev-list fade-up" style="flex:1;overflow-y:auto;padding-bottom:120px">
      <div style="padding:12px 16px 4px"><button class="btn btn-grn rev-startbtn" style="margin:0" ${selRevW.size?'':'disabled'} onclick="vibe(); startRevSes('learned_sel')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        ابدأ المراجعة (${wordsAr(selRevW.size)})
      </button></div>
      ${pool.map(w=>{
      let diff=getDifficulty(w.de), mst=getMastery(w.de);
      return `<div class="ritem${selRevW.has(w.de)?' sel':''}" style="cursor:pointer" onclick="vibe(15); togSelRev('${w.de.replace(/'/g,"\\'")}')">
          <div class="rileft">
          <div class="ride" style="font-size:15px;font-weight:900;color:var(--text-primary)">${w.de}</div>
          <div class="riar" style="font-size:12px;font-weight:600;color:#6366f1;font-family:'thmanyah-sans','Cairo',sans-serif">${w.ar}</div>
          ${mst>0?`<div class="w-prog"><div class="w-prog-f" style="width:${mst}%;background:${mst>=80?'#22c55e':mst>=50?'#f59e0b':'#ef4444'}"></div></div>`:''}
        </div>
        <div style="flex-shrink:0"><span class="badge ${diff.cls}">${diff.lbl}</span></div>
      </div>`;
    }).join('')}</div>`;
  }
}
function startRevSes(type) {
  const _allW = fullWordPool();
  let pool=[];
  if(type==='wrong') pool=_allW.filter(w=>revW.has(w.de));
  else if(type==='learned_sel') pool=_allW.filter(w=>selRevW.has(w.de));
  else pool=_allW.filter(w=>lrnW.has(w.de));
  if(!pool.length) return;
  sesW=shWeighted(pool); si=0; sesType=type;
  appState.sessionType='review'; appState.entryPoint='review'; appState.hasMistakes=false;
  document.getElementById('study-bk').onclick=()=>{ vibe(); goTo('s-review'); };
  goTo('s-study'); renderCard(); // screen first: the screen change stops audio, so the first card's word must start after it
}
