// Study screen: flash cards.

function playCurrentAudio(isManualClick=false) { _playCurrentAudio(isManualClick, null); }
let _playChainSeq = 0; // a superseded word must not chain into its sentence
function _playCurrentAudio(isManualClick, onend) {
  const chain = ++_playChainSeq;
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
  if(isManualClick) {
    // "استمع" (Instinct review 2026-12-12, point 5): the word first, then
    // its example sentence. The sentence is recorded-clip only — if it has
    // no clip in the course index it stays silent (no speechSynthesis);
    // sentence clips exist for most examples (de 1209/1381, tr 523/523,
    // ja 789/798 unique examples at time of writing).
    const afterWord = () => {
      if(chain !== _playChainSeq) return; // superseded: no stale sentence
      const ex = w.ex && ttsClean(w.ex);
      if(!ex || ex === ttsClean(_spkWordText(w, false))) { if(onend) onend(); return; }
      if(!tzClipPlay(ex, onend, () => { if(onend) onend(); })) { if(onend) onend(); }
    };
    spkWord(w, false, afterWord);
  } else if(isFlipped) {
    audioDelayTimer = setTimeout(()=>{ if(w.ex) spk(w.ex, null, onend); else spkWord(w, false, onend); },1000);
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

// ── Speaking avatar in "ذاكر القسم" (Mohamed, 2026-12-11, 18-point spec):
// 1. NOT on every word: a random sample of ~5 words per session, drawn from
//    all unlocked lessons (learned or in review), decides WHICH study cards
//    trigger the avatar. Weighted: rarely-seen words more, frequent less.
// 2. When it appears it says exactly the word of the card on screen.
// 3. The written balloon text disappears while the audio actually plays;
//    the card itself stays unchanged. 4. If audio fails, the text returns.
// 5. "تاني" replays the foreign word only. 6. "قلتها" records it and moves
//    the avatar to the next sampled word; "مش دلوقتي" hides it all session.
// 7. The avatar is removed with the card (card change / leaving study).
// All-or-nothing clips: no recorded clip = hidden, silent, never half the
// sentence, never device voice. No listen button: speaks on appearance,
// pending until the first tap if autoplay is refused. Study-screen only —
// never inside a quiz/book test/exam.
let _studyAvaTimer = 0, _studyAvaActive = false, _studyAvaCardKey = '', _studyAvaSaidKey = '';
let _studyAvaSample = null, _studyAvaDone = null, _studyAvaBuilding = false;
function studyAvaDismissed() {
  try { return sessionStorage.getItem(progressKey('ava_study_dismissed')) === '1'; } catch(e) { return false; }
}
function _studyAvaKey(w) { return si + ':' + (w && w.de); }
function _studyAvaSeen(w) {
  const st = (typeof wordStats !== 'undefined' && wordStats[w.de]) || {};
  return (st.c || 0) + (st.w || 0) + (avaRepeatedMap()[w.de] || 0);
}
function _studyAvaSave() {
  try { sessionStorage.setItem(progressKey('ava_study_sample'),
    JSON.stringify({ words: _studyAvaSample || [], done: [...(_studyAvaDone || [])] })); } catch(e) {}
}
// Build (once per session, persisted in sessionStorage) the ~5 trigger words
// from every unlocked lesson. Returns true when the sample is ready.
function _studyAvaBuildSample() {
  if(_studyAvaSample) return true;
  if(!_egyClips || !_clips) return false; // indexes still loading
  let stored = null;
  try { stored = JSON.parse(sessionStorage.getItem(progressKey('ava_study_sample')) || 'null'); } catch(e) {}
  if(stored && Array.isArray(stored.words) && stored.words.length) {
    _studyAvaSample = stored.words;
    _studyAvaDone = new Set(stored.done || []);
    return true;
  }
  const pool = (typeof fullWordPool === 'function' ? fullWordPool() : [])
    .filter(w => !isLetterCard(w) && w.ar && (lrnW.has(w.de) || revW.has(w.de)) && avaPromptableWord(w));
  _studyAvaSample = avaSampleWords(pool, 5, _studyAvaSeen).map(w => w.de);
  _studyAvaDone = new Set();
  _studyAvaSave();
  return true;
}
function _studyAvaTriggered(w) { // is this card one of the session's ~5?
  return !!w && !!_studyAvaSample && _studyAvaSample.includes(w.de) && !_studyAvaDone.has(w.de);
}
function studyAvaPending() {
  return _studyAvaActive && !studyAvaDismissed() && !window.inQuiz;
}
// Balloon text: hidden only while audio is actually playing (point 3),
// restored on end or any failure (point 4). Layout kept via visibility.
function _studyAvaText(show) {
  const b = document.getElementById('study-ava-bubble');
  if(b) b.style.visibility = show ? '' : 'hidden';
}
function _studyAvaHooks() {
  return { onPlaying: () => _studyAvaText(false),
           onFail: () => _studyAvaText(true) };
}
function studyAvaRender(w) {
  const box = document.getElementById('study-ava');
  if(!box) return;
  const key = _studyAvaKey(w);
  if(key !== _studyAvaCardKey) { // card changed: avatar leaves with the card
    _studyAvaCardKey = key;
    avaStop(document.getElementById('study-ava-fig'));
    _studyAvaText(true);
  }
  _studyAvaActive = false;
  if(!w || studyAvaDismissed() || window.inQuiz || _studyAvaSaidKey === key) { box.style.display = 'none'; return; }
  if(!_studyAvaBuildSample()) { // indexes loading: retry once ready
    box.style.display = 'none';
    if(!_studyAvaBuilding) {
      _studyAvaBuilding = true;
      avaIndexesReady().then(() => {
        _studyAvaBuilding = false;
        const sc = document.querySelector('.sc.on');
        if(sc && sc.id === 's-study' && _studyAvaKey(sesW[si]) === key) {
          studyAvaRender(sesW[si]); // prompt clip supersedes card audio (same element/seq)
        }
      });
    }
    return;
  }
  if(!_studyAvaTriggered(w) || !avaPromptableWord(w)) {
    box.style.display = 'none'; // not sampled, or no clip: hidden, silent
    return;
  }
  box.style.display = 'flex';
  _studyAvaActive = true;
  const fig = document.getElementById('study-ava-fig');
  fig.innerHTML = avaFigure('idle'); fig.classList.remove('talk'); delete fig.dataset.mouth;
  const bubble = document.getElementById('study-ava-bubble');
  bubble.innerHTML = avaBidiHtml('قولها ورايا: ' + w.de + ' 🎤');
  bubble.style.visibility = '';
  document.getElementById('study-ava-again').style.display = '';
  document.getElementById('study-ava-said').style.display = '';
  clearTimeout(_studyAvaTimer);
  const spoke = avaSpeakWordPrompt(w, fig, () => _studyAvaText(true), _studyAvaHooks());
  if(!spoke) { // lost a clip meanwhile: hide, say nothing, text stays written
    _studyAvaActive = false;
    box.style.display = 'none';
    _studyAvaText(true);
  }
}
function studyAvaAgain() { // تاني: the foreign word clip only, no Arabic frame
  const w = sesW[si];
  if(!w || _studyAvaKey(w) !== _studyAvaCardKey) return;
  _studyAvaText(true);
  if(!avaReplayWordOnly(w, document.getElementById('study-ava-fig'),
      () => _studyAvaText(true), _studyAvaHooks())) _studyAvaText(true);
}
function studyAvaSaid() { // قلتها: record it; avatar moves to the next sampled word
  const w = sesW[si];
  avaStop(document.getElementById('study-ava-fig'));
  if(w) {
    avaRecordRepeated(w.de);
    if(_studyAvaDone) { _studyAvaDone.add(w.de); _studyAvaSave(); }
  }
  _studyAvaSaidKey = _studyAvaCardKey;
  _studyAvaActive = false;
  _studyAvaText(true);
  const box = document.getElementById('study-ava');
  if(box) box.style.display = 'none';
  if(window.avaAnim) avaAnim.reset(document.getElementById('study-ava-fig'));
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
  _studyAvaText(true);
  const box = document.getElementById('study-ava');
  if(box) box.style.display = 'none';
  const fig = document.getElementById('study-ava-fig');
  if(fig) { fig.classList.remove('talk'); delete fig.dataset.mouth; }
  if(window.avaAnim) avaAnim.reset(fig); // next sampled card walks in again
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
