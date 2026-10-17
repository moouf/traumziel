// For each screen state: scroll every tappable element into view and check the element at its centre is the element itself.
(async function(){
  const G = (0,eval);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  try { window.speechSynthesis.speak = function(){}; } catch(e){}
  window.confirm = () => false;
  const out = {};
  async function check(name){
    await wait(350);
    const root = document.querySelector('.sc.on'); if(!root) return;
    const els = [...root.querySelectorAll('button, [onclick], input, .bk')].filter(el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 4 && r.height > 4 && cs.visibility !== 'hidden' && cs.display !== 'none' && cs.pointerEvents !== 'none' && !el.disabled; });
    const bad = [];
    for(const el of els){
      el.scrollIntoView({block:'center'});
      await wait(15);
      const r = el.getBoundingClientRect();
      const x = r.left + r.width/2, y = r.top + r.height/2;
      if(x < 0 || y < 0 || x > innerWidth || y > innerHeight) { bad.push('OFFSCREEN: ' + (el.innerText||el.className).trim().slice(0,30)); continue; }
      const hit = document.elementFromPoint(x, y);
      if(hit && hit !== el && !el.contains(hit)){
        // allow if the hit element is inside a same-handler parent
        if(hit.closest && hit.closest('[onclick]') === el) continue;
        bad.push(`COVERED: "${(el.innerText||el.value||el.className).trim().slice(0,30)}" by <${hit.tagName.toLowerCase()} class="${hit.className}" id="${hit.id}">`);
      }
    }
    if(bad.length) out[name] = [...new Set(bad)].slice(0,12);
  }
  async function S(name, fn){ window.inQuiz = false; try { fn(); } catch(e){ out[name] = ['ERR '+e.message]; return; } await check(name); }
  await S('home', () => goTo('s-home'));
  await S('browse', () => goTo('s-browse'));
  await S('review', () => { goTo('s-review'); setRevTab('learned'); });
  await S('profile', () => goTo('s-profile'));
  await S('lessons', () => goTo('s-lesson'));
  await S('L1 cats', () => openLesson(1));
  await S('L6 cats', () => openLesson(6));
  await S('catdetail', () => openCategory6('restaurant'));
  await S('study', () => { startCatStudy(); });
  await S('quiz', () => { startCatQuiz(); });
  await S('quiz spell', () => { G('qi = 1'); renderSpellQ(W6[9]); });
  await S('spell keyboard', () => switchSpellMode('keyboard'));
  await S('artikel', () => { startArtikelChallenge6(); });
  await S('bookquiz1', () => { goTo('s-bookquiz'); renderBqStep(39); });
  await S('bookquiz6', () => { startBookQuiz6(); renderBq6Step(0); });
  await S('grammar topic', () => grOpen6(0));
  await S('grammar quiz', () => grStartQuiz());
  await S('reading', () => rdOpenL6(1));
  await S('final intro', () => goTo('s-final-exam-intro'));
  await S('final q', () => { startFinalExam(); renderFeStep(15); });
  await S('summary', () => openSummaryCat('nomen'));
  window.inQuiz = false;
  return out;
})();
