// Study screen: flash cards.

function playCurrentAudio(isManualClick=false) { _playCurrentAudio(isManualClick, null); }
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
  // The avatar prompt for THIS card owns the audio (frame + word clips);
  // otherwise the card word auto-plays as before.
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

// ── Speaking avatar in "ذاكر القسم" (Mohamed, 2026-12-11): the avatar says
// the word of the card currently on screen — never a random word from
// another lesson (the sampled ~5/session prompts live in the launch review
// now, avatar-review.js). It is bound to the card: changing card re-renders
// it for the new word, leaving the study screen hides it (goTo), and
// "قلتها" removes it for that card. All-or-nothing clips: if the card word
// (or the Arabic frame) has no recorded clip, the avatar hides and says
// nothing — never half the sentence, never device voice. No listen button:
// it speaks on appearance, pending until the first tap if autoplay is
// refused. Study-screen only — never inside a quiz/book test/exam.
let _studyAvaTimer = 0, _studyAvaActive = false, _studyAvaCardKey = '', _studyAvaSaidKey = '';
function studyAvaDismissed() {
  try { return sessionStorage.getItem(progressKey('ava_study_dismissed')) === '1'; } catch(e) { return false; }
}
function _studyAvaKey(w) { return si + ':' + (w && w.de); }
function studyAvaPending() {
  return _studyAvaActive && !studyAvaDismissed() && !window.inQuiz;
}
function studyAvaRender(w) {
  const box = document.getElementById('study-ava');
  if(!box) return;
  const key = _studyAvaKey(w);
  if(key !== _studyAvaCardKey) { // card changed: previous prompt leaves with it
    _studyAvaCardKey = key;
    avaStop(document.getElementById('study-ava-fig'));
  }
  _studyAvaActive = false;
  if(!w || studyAvaDismissed() || window.inQuiz || _studyAvaSaidKey === key) { box.style.display = 'none'; return; }
  if(!avaPromptableWord(w)) {
    box.style.display = 'none'; // no clip: hidden, silent, no partial sentence
    if(!_egyClips || !_clips) { // indexes still loading: retry once ready
      avaIndexesReady().then(() => {
        const sc = document.querySelector('.sc.on');
        if(sc && sc.id === 's-study' && _studyAvaKey(sesW[si]) === key) studyAvaRender(sesW[si]);
      });
    }
    return;
  }
  box.style.display = 'flex';
  _studyAvaActive = true;
  const fig = document.getElementById('study-ava-fig');
  fig.innerHTML = avaFigure('idle'); fig.classList.remove('talk'); delete fig.dataset.mouth;
  document.getElementById('study-ava-bubble').innerHTML =
    avaBidiHtml('قولها ورايا: ' + w.de + ' 🎤');
  document.getElementById('study-ava-again').style.display = '';
  document.getElementById('study-ava-said').style.display = '';
  clearTimeout(_studyAvaTimer);
  if(!avaSpeakWordPrompt(w, fig)) { // lost a clip meanwhile: hide, say nothing
    _studyAvaActive = false;
    box.style.display = 'none';
  }
}
function studyAvaAgain() { // تاني: the foreign word clip only, no Arabic frame
  const w = sesW[si];
  if(!w || _studyAvaKey(w) !== _studyAvaCardKey) return;
  avaReplayWordOnly(w, document.getElementById('study-ava-fig'));
}
function studyAvaSaid() { // قلتها: record the repetition, avatar leaves this card
  const w = sesW[si];
  avaStop(document.getElementById('study-ava-fig'));
  if(w) avaRecordRepeated(w.de);
  _studyAvaSaidKey = _studyAvaCardKey;
  _studyAvaActive = false;
  const box = document.getElementById('study-ava');
  if(box) box.style.display = 'none';
}
function studyAvaDismiss() { // مش دلوقتي: hide for this session only, per course
  try { sessionStorage.setItem(progressKey('ava_study_dismissed'), '1'); } catch(e) {}
  studyAvaHide();
  avaStop(document.getElementById('study-ava-fig'));
  if(sesW[si]) playCurrentAudio(false); // card audio resumes
}
function studyAvaHide() {
  clearTimeout(_studyAvaTimer);
  _studyAvaActive = false;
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
