// Study screen: flash cards.

function playCurrentAudio(isManualClick=false) { _playCurrentAudio(isManualClick, studyAvaPlayed); }
function _playCurrentAudio(isManualClick, onend) {
  const _fig = document.getElementById('study-ava-fig');
  if(_fig && document.getElementById('study-ava').style.display !== 'none') _avaMouthFig = _fig;
  clearTimeout(audioDelayTimer);
  window.speechSynthesis.cancel();
  const cin = document.getElementById('cin');
  const isFlipped = cin&&cin.classList.contains('fl');
  const w = sesW[si]; if(!w) return;
  if(isLetterCard(w)) {
    if(isFlipped) {
      // Back: speak the example word (demonstrates the sound in context)
      spk(w.ex || w.de, null, onend);
    } else {
      // Front: speak the letter name / chunk via example
      spkWord(w, false, onend);
    }
    return;
  }
  if(isFlipped) {
    if(isManualClick){ if(w.ex) spk(w.ex, null, onend); else spkWord(w, false, onend); }
    else { audioDelayTimer = setTimeout(()=>{ if(w.ex) spk(w.ex, null, onend); else spkWord(w, false, onend); },1000); }
  } else spkWord(w, false, onend);
}
function renderCard() {
  if(si>=sesW.length) return;
  triggerAnim('study-area');
  const w=sesW[si];
  document.getElementById('fcctr').textContent=`${si+1} من ${sesW.length}`;
  document.getElementById('stprog').style.width=Math.round((si+1)/sesW.length*100)+'%';

  // Category name from both lesson banks
  const catInfo=getAllCATS().find(c=>c.key===w.cat);
  document.getElementById('fcat').textContent=catInfo?catInfo.name:(w.cat==='alleverben'?'الأفعال وتصريفها':w.cat);

  // ── FRONT: Arabic meaning (big) + German word (pill) ──
  document.getElementById('fmean').textContent=w.ar;
  const fw = document.getElementById('fword');
  fw.textContent = w.de;
  // Text with no spaces (Japanese) cannot wrap between words: shrink it so it stays on one line
  fw.style.fontSize = /[぀-ヿ一-鿿]/.test(w.de) && !/\s/.test(w.de) && w.de.length > 7 ? Math.max(18, Math.floor(240 / w.de.length)) + 'px' : '';
  showWordReading('fword-rd', w);

  // ── BACK: German word big + Arabic below it ──
  document.getElementById('bword').textContent=w.de;
  showWordReading('bword-rd', w);
  document.getElementById('bword-ar').textContent=w.ar;

  if(w.conj && w.conj.length) {
    // Full conjugation table on back
    const prons=['ich','du','er/sie','wir','ihr','sie/Sie'];
    const rows=w.conj.map((c,i)=>{
      const pron=prons[i]||'';
      const verb=c.replace(/^(ich|du|er\/sie|wir|ihr|sie\/Sie)\s+/i,'').trim();
      return `<tr><td>${pron}</td><td>${verb}</td></tr>`;
    }).join('');
    const exHtml=w.ex?`<div style="font-size:12px;color:var(--text-secondary);font-style:italic;direction:ltr;text-align:left;margin-top:8px;line-height:1.5">${w.ex}</div><div style="font-size:11px;color:var(--exar);margin-top:2px;text-align:right">${w.exar||''}</div>`:'';
    document.getElementById('bex').innerHTML=`
      <div class="conj-wrap">
        <div class="conj-title">📊 التصريف — Konjugation</div>
        <table class="conj-table">${rows}</table>
      </div>${exHtml}`;
    document.getElementById('bex').style.fontStyle='normal';
    document.getElementById('bex').style.direction='rtl';
    document.getElementById('bexar').textContent='';
  } else {
    document.getElementById('bex').innerHTML=w.ex?`<div style="direction:ltr;text-align:left">${w.ex}</div>`:'';
    document.getElementById('bex').style.fontStyle='italic';
    document.getElementById('bexar').textContent=w.exar||'';
  }

  // Difficulty hint
  const diff=getDifficulty(w.de);
  document.getElementById('fhint-ui').textContent=diff.hint;

  // ── IMAGE: front card + back card banner ──
  const fwrap=document.getElementById('fimg-wrap');
  const bwrap=document.getElementById('bimg-wrap');
  if(fwrap) fwrap.style.display='none';
  if(bwrap) bwrap.style.display='none';

  // Reset flip
  const cin=document.getElementById('cin'); cin.classList.remove('fl');
  document.getElementById('study-acts').style.display=(si===sesW.length-1)?'none':'flex';
  document.getElementById('quiz-btn').style.display=(si===sesW.length-1)?'flex':'none';
  studyAvaRender(w);
  // A pending sampled prompt owns the audio on this card; otherwise the
  // card word auto-plays as before (only after a user gesture got us here).
  if(!studyAvaPending()) playCurrentAudio(false);
  clearTimeout(flipTimer);
}
function flipCard(manual=false) {
  if(manual) clearTimeout(flipTimer);
  const cin=document.getElementById('cin'); cin.classList.toggle('fl');
  playCurrentAudio(false);
}
function nxtCardOnly() {
  const btns=document.querySelectorAll('#study-acts .btn');
  btns.forEach(b=>b.disabled=true);
  setTimeout(()=>btns.forEach(b=>b.disabled=false),400);
  clearTimeout(audioDelayTimer); window.speechSynthesis.cancel();
  si=Math.min(si+1,sesW.length-1); renderCard();
}

// ── Speaking avatar word prompts (spec v3 B): about 5 words sampled per
// session across ALL lessons/unlocked words (learned or in review), weighted
// so frequently-seen words appear less and rarely-seen words more. Only words
// with BOTH the Arabic frame clip and the word clip are sampled; a word
// missing either is skipped silently, never device voice. The prompt is
// study-screen only — never inside a quiz, book test or placement exam —
// and goTo() hides it when leaving the study screen.
let _studyAvaTimer = 0, _studyAvaQueue = null, _studyAvaIdx = 0, _studyAvaBuilding = false, _studyAvaAutoPlayed = '';
function studyAvaDismissed() {
  try { return sessionStorage.getItem(progressKey('ava_study_dismissed')) === '1'; } catch(e) { return false; }
}
function _studyAvaRepeated() {
  try { return JSON.parse(localStorage.getItem(progressKey('ava_repeated')) || '{}') || {}; } catch(e) { return {}; }
}
function _studyAvaSeen(w) {
  const st = (typeof wordStats !== 'undefined' && wordStats[w.de]) || {};
  return (st.c || 0) + (st.w || 0) + (_studyAvaRepeated()[w.de] || 0);
}
function _studyAvaSaveSample() {
  try { sessionStorage.setItem(progressKey('ava_sample'), JSON.stringify({ words: (_studyAvaQueue || []).map(w => w.de), idx: _studyAvaIdx })); } catch(e) {}
}
function studyAvaPending() {
  return !studyAvaDismissed() && !window.inQuiz && !!(_studyAvaQueue && _studyAvaQueue[_studyAvaIdx]);
}
function _studyAvaBuildSample() {
  if(_studyAvaQueue || _studyAvaBuilding) return;
  _studyAvaBuilding = true;
  avaIndexesReady().then(() => {
    _studyAvaBuilding = false;
    if(_studyAvaQueue) return;
    const poolAll = (typeof fullWordPool === 'function' ? fullWordPool() : []);
    const byDe = new Map(poolAll.map(w => [w.de, w]));
    let stored = null;
    try { stored = JSON.parse(sessionStorage.getItem(progressKey('ava_sample')) || 'null'); } catch(e) {}
    if(stored && Array.isArray(stored.words)) {
      _studyAvaQueue = stored.words.map(de => byDe.get(de)).filter(w => w && avaPromptableWord(w));
      _studyAvaIdx = Math.min(Math.max(0, stored.idx || 0), _studyAvaQueue.length);
    } else {
      // Unlocked = studied already (learned or in review), across all lessons.
      const unlocked = poolAll.filter(w => !isLetterCard(w) && w.ar && (lrnW.has(w.de) || revW.has(w.de)) && avaPromptableWord(w));
      _studyAvaQueue = avaSampleWords(unlocked, 5, _studyAvaSeen);
      _studyAvaIdx = 0;
      _studyAvaSaveSample();
    }
    const sc = document.querySelector('.sc.on');
    if(sc && sc.id === 's-study') studyAvaRender(sesW[si]);
  });
}
function studyAvaRender(w) {
  const box = document.getElementById('study-ava');
  if(!box) return;
  if(studyAvaDismissed() || window.inQuiz) { box.style.display = 'none'; return; }
  if(!_studyAvaQueue) { box.style.display = 'none'; _studyAvaBuildSample(); return; }
  // Skip silently any sampled word that lost either clip since sampling.
  while(_studyAvaQueue[_studyAvaIdx] && !avaPromptableWord(_studyAvaQueue[_studyAvaIdx])) _studyAvaIdx++;
  const prompt = _studyAvaQueue[_studyAvaIdx];
  if(!prompt) { box.style.display = 'none'; _studyAvaSaveSample(); return; }
  box.style.display = 'flex';
  const fig = document.getElementById('study-ava-fig');
  fig.innerHTML = avaFigure('idle'); fig.classList.remove('talk'); delete fig.dataset.mouth;
  document.getElementById('study-ava-bubble').innerHTML =
    avaBidiHtml('قولها ورايا: ' + prompt.de + ' 🎤');
  // Both clips are guaranteed by sampling, so اسمعني always has audio here.
  document.getElementById('study-ava-play').style.display = '';
  document.getElementById('study-ava-again').style.display = 'none';
  document.getElementById('study-ava-said').style.display = 'none';
  clearTimeout(_studyAvaTimer);
  // Later bubbles may speak automatically only after a tap this session;
  // the first prompt waits for اسمعني (no audio before a user gesture).
  if(avaTapped() && _studyAvaAutoPlayed !== prompt.de) {
    _studyAvaAutoPlayed = prompt.de;
    studyAvaPlay();
  }
}
function studyAvaPlayed() { // after playback: repeat or move on
  clearTimeout(_studyAvaTimer);
  const box = document.getElementById('study-ava');
  if(!box || box.style.display === 'none' || !studyAvaPending()) return;
  document.getElementById('study-ava-play').style.display = 'none';
  document.getElementById('study-ava-again').style.display = '';
  document.getElementById('study-ava-said').style.display = '';
}
function studyAvaPlay() { // اسمعني/تاني: Arabic frame clip, then the word clip
  const prompt = _studyAvaQueue && _studyAvaQueue[_studyAvaIdx];
  if(!prompt) return;
  const fig = document.getElementById('study-ava-fig');
  clearTimeout(_studyAvaTimer);
  _studyAvaTimer = setTimeout(studyAvaPlayed, 8000); // fallback if no onend ever fires
  avaSpeak('قولها ورايا: ' + _spkWordText(prompt, false), { fig, onend: studyAvaPlayed });
}
function studyAvaSaid() { // قلتها: record the repetition and advance the sample
  const prompt = _studyAvaQueue && _studyAvaQueue[_studyAvaIdx];
  avaStop();
  if(prompt) {
    const rep = _studyAvaRepeated();
    rep[prompt.de] = (rep[prompt.de] || 0) + 1;
    try { localStorage.setItem(progressKey('ava_repeated'), JSON.stringify(rep)); } catch(e) {}
    _studyAvaIdx++;
    _studyAvaAutoPlayed = '';
    _studyAvaSaveSample();
  }
  studyAvaRender(sesW[si]);
  if(!studyAvaPending()) playCurrentAudio(false); // sample done: card audio resumes
}
function studyAvaDismiss() { // مش دلوقتي: hide for this session only, per course
  try { sessionStorage.setItem(progressKey('ava_study_dismissed'), '1'); } catch(e) {}
  studyAvaHide();
  avaStop();
}
function studyAvaHide() {
  clearTimeout(_studyAvaTimer);
  const box = document.getElementById('study-ava');
  if(box) box.style.display = 'none';
  const fig = document.getElementById('study-ava-fig');
  if(fig) { fig.classList.remove('talk'); delete fig.dataset.mouth; }
  if(_avaMouthFig === fig) _avaMouthFig = null;
}
document.addEventListener('keydown', e => {
  if(e.key !== 'Escape') return;
  const box = document.getElementById('study-ava');
  const sc = document.querySelector('.sc.on');
  if(box && box.style.display !== 'none' && sc && sc.id === 's-study') {
    e.preventDefault(); e.stopPropagation(); studyAvaDismiss();
  }
}, true);
