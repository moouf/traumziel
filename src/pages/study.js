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
  playCurrentAudio(false);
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

// ── Speaking avatar in "ذاكر القسم" (spec v2 B): pronounces the word through
// the existing spkWord lookup, asks the learner to repeat. Study screen only —
// it is never rendered inside a quiz, book test or the placement exam, and
// goTo() hides it when leaving the study screen.
let _studyAvaTimer = 0;
function studyAvaDismissed() {
  try { return sessionStorage.getItem(progressKey('ava_study_dismissed')) === '1'; } catch(e) { return false; }
}
function studyAvaRender(w) {
  const box = document.getElementById('study-ava');
  if(!box) return;
  if(studyAvaDismissed() || window.inQuiz) { box.style.display = 'none'; return; }
  box.style.display = 'flex';
  const fig = document.getElementById('study-ava-fig');
  fig.innerHTML = avaFigure('idle'); fig.classList.remove('talk'); delete fig.dataset.mouth;
  document.getElementById('study-ava-bubble').innerHTML =
    avaBidiHtml('قولها ورايا: ' + (w ? w.de : '') + ' 🎤');
  // Hide play when the word has no clip and no device voice matches (spec B3)
  const can = !w || avaCanPlayWord(w);
  document.getElementById('study-ava-play').style.display = can ? '' : 'none';
  document.getElementById('study-ava-again').style.display = 'none';
  document.getElementById('study-ava-said').style.display = 'none';
  clearTimeout(_studyAvaTimer);
  _studyAvaTimer = setTimeout(studyAvaPlayed, 6000); // fallback if no onend ever fires
}
function studyAvaPlayed() { // after playback: repeat or move on
  clearTimeout(_studyAvaTimer);
  const box = document.getElementById('study-ava');
  if(!box || box.style.display === 'none') return;
  const w = sesW[si];
  const can = !w || avaCanPlayWord(w);
  document.getElementById('study-ava-play').style.display = 'none';
  document.getElementById('study-ava-again').style.display = can ? '' : 'none';
  document.getElementById('study-ava-said').style.display = '';
}
function studyAvaPlay() { // tap word/play: existing audio file via spkWord
  const w = sesW[si]; if(!w) return;
  const fig = document.getElementById('study-ava-fig');
  if(fig) _avaMouthFig = fig;
  clearTimeout(_studyAvaTimer);
  _studyAvaTimer = setTimeout(studyAvaPlayed, 6000);
  spkWord(w, false, studyAvaPlayed);
}
function studyAvaSaid() { // قلتها: advance to the next word (or the quiz on the last)
  avaStop();
  if(si >= sesW.length - 1) { goToQuiz(); return; }
  nxtCardOnly();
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
