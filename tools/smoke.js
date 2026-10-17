// Smoke test: drives every screen/flow and collects errors. Run via indirect eval in the page.
(async function(){
  const errs = [];
  const onErr = e => errs.push('window.onerror: ' + (e.message || e) + (e.filename ? ' @' + e.lineno : ''));
  window.addEventListener('error', onErr);
  try { window.speechSynthesis.speak = function(){}; } catch(e){}
  window.alert = m => errs.push('alert: ' + m);
  window.confirm = () => false;
  const T = (label, fn) => { try { fn(); } catch(e) { errs.push(label + ' :: ' + e.message); } };
  const clickAll = (sel) => document.querySelectorAll(sel);

  T('welcome', () => { if(!userName){ document.getElementById('wlc-name-inp').value='Tester'; submitWelcome(); } });
  T('home', () => { refreshHome(); renderLessonsList(); renderBrowse(); renderRevTab(); renderProf(); });

  const lessons = [[1,'W','CATS'],[2,'W2','CATS2']];
  for(let i=3;i<=12;i++) lessons.push([i,'W'+i,'CATS'+i]);
  for(const [n, wk, ck] of lessons){
    T('openLesson'+n, () => openLesson(n));
    if(n===1) T('renderLessonCats', () => renderLessonCats());
    const cats = eval(ck);
    for(const c of cats){
      T(`L${n} openCategory ${c.key}`, () => { const f = window['openCategory'+(n>1?n:'')]; if(f) f(c.key); else openCategory(c.key); });
      T(`L${n} highlight ${c.key}`, () => highlightCdItem(0));
      T(`L${n} study ${c.key}`, () => { startCatStudy(); for(let k=0;k<4;k++){ flipCard(true); nxtCardOnly(); } });
      T(`L${n} quiz ${c.key}`, () => {
        startCatQuiz();
        for(let k=0;k<15 && qi<quizW.length;k++){
          const b = document.querySelector('#qbody .qo'); if(b) b.click();
          const nb = document.querySelector('#qbody .qnext, #qnext, #qbody button.btn-pri'); if(nb) nb.click(); else { qi++; renderQ(); }
        }
      });
    }
    T(`L${n} artikel`, () => {
      const f = window['startArtikelChallenge'+n] || window.startArtikelChallenge1; f();
      for(let k=0;k<10;k++){ const b=document.querySelector('#art-opts-container .qo'); if(b) b.click(); T('nextArt', ()=>nextArtikelQ()); }
    });
  }
  // book quizzes
  const bq = [['BOOK_QUIZ','',''],['BOOK_QUIZ2','2','2']];
  for(let i=3;i<=12;i++) bq.push(['BOOK_QUIZ'+i, String(i), String(i)]);
  for(const [k, s] of bq){
    T(`${k} start`, () => { const f = window['startBookQuiz'+s] || (()=>{ bqAnswered={}; bqStep=0; renderBookQuiz(); goTo('s-bookquiz'); }); f(); });
    const Q = eval(k);
    for(let i=0;i<Q.length;i++){
      T(`${k} step ${i}`, () => { const r = window['renderBq'+s+'Step']; r(i); });
      T(`${k} answer ${i}`, () => {
        const q = Q[i];
        if(q.type==='mc'){ const a = window['ansBq'+s] || window.ansBookQ; const body=document.querySelector('[id^="bq'+(s||'')+'"]'); a(i, q.a, q.a, document.createElement('button')); }
      });
    }
    T(`${k} final`, () => { const f = window['showBq'+s+'FinalScore'] || window.showBqFinalScore; f(); });
  }
  // grammar
  const gr = ['GR_DATA','GR_DATA2']; for(let i=3;i<=12;i++) gr.push('GR_DATA'+i);
  for(const g of gr){
    const D = eval(g); const n = g.replace('GR_DATA','');
    for(let i=0;i<D.length;i++){
      T(`${g} open ${i}`, () => { const f = window['grOpen'+n] || window.grOpen; f(i); });
      if(D[i].quiz && D[i].quiz.length){
        T(`${g} quiz ${i}`, () => { grStartQuiz(); for(let k=0;k<D[i].quiz.length+1;k++){ T(`${g} q${i}.${k}`, ()=>{ grRenderQ(); const b=document.querySelector('#gr-quiz-body button'); if(b) b.click(); }); } });
      }
    }
  }
  // readings
  T('rd L1', () => { rdOpenDlg(1); rdOpenDlg(2); });
  for(let n=2;n<=12;n++){ const D = eval('_RD_L'+n); for(let i=1;i<=D.length;i++) T(`rd L${n}.${i}`, () => window['rdOpenL'+n](i)); }
  T('rd tap', () => { const b=document.querySelector('.rd-w'); if(b) b.click(); rdClosePop(); });
  // final exam
  T('fe start', () => startFinalExam());
  for(let i=0;i<FINAL_EXAM.length;i++){ T('fe step '+i, () => { renderFeStep(i); ansFe(i, FINAL_EXAM[i].a, FINAL_EXAM[i].a, document.createElement('button')); }); }
  T('fe result', () => showFeResult());
  // summary
  T('summary', () => { renderSummaryCats(); SUMMARY_CATS.forEach(c => T('sum '+c.key, () => openSummaryCat(c.key))); });
  // browse pills
  T('browse pills', () => { ['الكل','__GENDER_DER__','__GENDER_DIE__','__GENDER_DAS__','__GENDER_PL__','__VERBS_ALL__'].forEach(c=>{ curCat=c; renderBrowse(); }); curCat='الكل'; renderBrowse(); });
  T('review', () => { ['wrong','all'].forEach(t => T('revtab '+t, ()=>setRevTab(t))); });
  T('theme', () => { toggleTheme(); toggleTheme(); });
  await new Promise(r => setTimeout(r, 300));
  window.removeEventListener('error', onErr);
  window.__smoke = errs;
  return errs;
})();
