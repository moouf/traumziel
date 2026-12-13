// Study screen: flash cards.

function playCurrentAudio(isManualClick=false) { _playCurrentAudio(isManualClick, null); }
let _playChainSeq = 0; // a superseded word must not chain into its sentence
let _listenPlaying = false, _flipSuppressAudio = false;
function _listenStop(flipBack) {
  _listenPlaying = false;
  _playChainSeq++; // invalidate any pending word->sentence chain
  clearTimeout(audioDelayTimer);
  window.speechSynthesis.cancel(); // also pauses the recorded clip (audio.js)
  if(flipBack) {
    const cin = document.getElementById('cin');
    if(cin && cin.classList.contains('fl')) cin.classList.remove('fl'); // back to front face, no audio
  }
}
function _playCurrentAudio(isManualClick, onend) {
  const w = sesW[si]; if(!w) return;
  if(isManualClick) {
    // D (Instinct 2026-12-12): pressing استمع while it plays stops it and
    // flips the card back to the front face.
    if(_listenPlaying) { _listenStop(true); if(onend) onend(); return; }
    const chain = ++_playChainSeq;
    _listenPlaying = true;
    clearTimeout(audioDelayTimer);
    window.speechSynthesis.cancel();
    const finish = () => { if(chain === _playChainSeq) _listenPlaying = false; if(onend) onend(); };
    // Word clip first; when it ends the card flips itself, a short gap lets
    // the flip be seen, then the sentence clip plays. flipCard's own
    // playCurrentAudio is suppressed in this path (flag), so the back-face
    // clip never plays twice. Sentence is recorded-clip only: no clip =
    // silent, never speechSynthesis.
    // Only a card whose back is a sentence turns by itself; letter cards,
    // verb tables and cards without a sentence wait for the learner's flip.
    const ex = w.ex && ttsClean(w.ex);
    const autoTurn = _cardTurnsItself(w);
    const cin0 = document.getElementById('cin');
    if(!autoTurn || (cin0 && cin0.classList.contains('fl'))) { // just the face shown
      if(cin0 && cin0.classList.contains('fl') && ex) { if(!tzClipPlay(ex, finish, finish)) finish(); }
      else spkWord(w, false, finish);
      return;
    }
    let wordDone = false, guard = 0;
    const afterWord = () => {
      if(wordDone || chain !== _playChainSeq) return;
      wordDone = true; clearTimeout(guard);
      setTimeout(() => { // a beat after the word, then the card turns
        if(chain !== _playChainSeq) return;
        const cin = document.getElementById('cin');
        if(cin && !cin.classList.contains('fl')) {
          _flipSuppressAudio = true;
          try { flipCard(false); } finally { _flipSuppressAudio = false; }
        }
        setTimeout(() => { // the turn is seen, then the sentence
          if(chain !== _playChainSeq) return;
          if(!tzClipPlay(ex, finish, finish)) finish();
        }, 900);
      }, 1300); // the word gets its moment before the card turns (Mohamed, 2026-12-14)
    };
    // Safety: a word without a recorded clip uses the device voice, whose
    // end event some phones never send — the card must still turn.
    guard = setTimeout(afterWord, 3000 + 150 * _spkWordText(w, false).length);
    spkWord(w, false, afterWord);
    return;
  }
  const chain = ++_playChainSeq;
  const _fig = document.getElementById('study-ava-fig');
  if(_fig && document.getElementById('study-ava').style.display !== 'none') _avaMouthFig = _fig;
  clearTimeout(audioDelayTimer);
  window.speechSynthesis.cancel();
  const cin = document.getElementById('cin');
  const isFlipped = cin&&cin.classList.contains('fl');
  if(isLetterCard(w)) {
    if(isFlipped) spk(w.ex || w.de, null, onend); // back: example word
    else spkWord(w, false, onend); // front: letter name / chunk
    return;
  }
  // Face shown decides the clip (manual flip included): back = sentence,
  // front = word.
  if(isFlipped) {
    audioDelayTimer = setTimeout(()=>{ if(chain !== _playChainSeq) return; if(w.ex) spk(w.ex, null, onend); else spkWord(w, false, onend); },1000);
  } else spkWord(w, false, onend);
}
// A card whose back is a sentence turns by itself after its word (on
// appearance and on استمع); letter cards, verb tables and cards without a
// sentence wait for the learner's flip.
function _cardTurnsItself(w) {
  const ex = w && w.ex && ttsClean(w.ex);
  return !!w && !isLetterCard(w) && !(w.conj && w.conj.length) && !!ex && ex !== ttsClean(_spkWordText(w, false));
}
// New card on screen: word → the card turns → sentence (Mohamed, 2026-12-14),
// the same sequence as استمع; tapping استمع while it runs stops it.
function _cardAutoPlay() {
  const w = sesW[si]; if(!w) return;
  _listenPlaying = false; _playChainSeq++; // the previous card's sequence is over
  if(_cardTurnsItself(w)) _playCurrentAudio(true, null);
  else playCurrentAudio(false);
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
  if(!studyAvaPending()) _cardAutoPlay();
  clearTimeout(flipTimer);
}
function flipCard(manual=false) {
  if(manual) { clearTimeout(flipTimer); _listenPlaying = false; _playChainSeq++; }
  const cin=document.getElementById('cin'); cin.classList.toggle('fl');
  if(!_flipSuppressAudio) playCurrentAudio(false); // clip of the face now shown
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
  try { sessionStorage.setItem(progressKey('ava_study_say_' + _studyAvaSectionKey),
    JSON.stringify({ words: _studyAvaSample || [], done: [...(_studyAvaDone || [])] })); } catch(e) {}
}
// C fix (Instinct review 2026-12-12): the ~5 sample is drawn from the
// section currently open (sesW), per section — the old session-wide sample
// from all learned words could land entirely in Lesson 1, so the avatar
// appeared on 0/24 cards of Lesson 2. Persisted per section in
// sessionStorage; weighted so rarely-seen words appear more.
let _studyAvaSectionKey = '';
function _studyAvaSectionId() {
  return tzClipKey((sesW || []).map(w => w.de).join('|'));
}
function _studyAvaBuildSample() {
  const sectionId = _studyAvaSectionId();
  if(_studyAvaSample && _studyAvaSectionKey === sectionId) return true;
  if(!_egyClips || !_clips) return false; // indexes still loading
  _studyAvaSectionKey = sectionId;
  let stored = null;
  try { stored = JSON.parse(sessionStorage.getItem(progressKey('ava_study_say_' + sectionId)) || 'null'); } catch(e) {}
  if(stored && Array.isArray(stored.words) && stored.words.length) {
    _studyAvaSample = stored.words;
    _studyAvaDone = new Set(stored.done || []);
    return true;
  }
  const pool = (sesW || []).filter(w => !isLetterCard(w) && w.ar && avaPromptableWord(w));
  // Only one or two words per section (Mohamed, 2026-12-13): two when the section has many words
  _studyAvaSample = avaSampleWords(pool, (sesW || []).length >= 10 ? 2 : 1, _studyAvaSeen).map(w => w.de);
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
  const b = (typeof explainStageIsOpen === 'function' && explainStageIsOpen())
    ? document.getElementById('explain-stage-bubble')
    : document.getElementById('study-ava-bubble');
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
    if(typeof explainStageIsOpen === 'function' && explainStageIsOpen()) explainStageClose();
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
  // B: the sampled card opens the one explainStage component — avatar walks
  // to centre of screen and says this card's word there. Inline box stays
  // hidden; قلتها/تاني/مش دلوقتي are the stage actions.
  box.style.display = 'none';
  _studyAvaActive = true;
  _studyAvaSaidKey = key; // never reopen for the same card render
  const opened = explainStageOpen({
    bubbleText: 'قولها ورايا: ' + w.de + ' 🎤',
    pose: 'explain',
    say: _sayHtml(w),
    speak: (fig, done) => avaSpeakWordPrompt(w, fig,
      () => { _studyAvaText(true); done(); }, _studyAvaHooks()),
    onClose: () => { _studyAvaActive = false; _sayTok++; _studyAvaText(true); },
  });
  if(!opened) { _studyAvaActive = false; _studyAvaText(true); }
}
// ── Say-it prompt (Mohamed, 2026-12-13): the avatar walks in and says
// «قولها ورايا»; below it only a big mic and «مش دلوقتي». The app checks the pronunciation (speech recognition in the course's
// language, the same fuzzy match as the speaking questions). Right = the
// avatar cheers and the prompt closes; wrong = a short «جرب تاني».
// No recogniser / mic refused = the old «قلتها ✓» button. Feedback is
// text only: Arabic is never spoken by the device voice.
let _sayTok = 0, _sayTries = 0;
const SAY_PRAISE = ['برافو!', 'برافو عليك!', 'أيوه كده!', 'جامد جداً!', 'عاش! كمّل كده', 'ممتاز!', 'الله ينوّر!', 'في الجون!']; // all have egy1 clips
function _sayEsc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]); }
function _sayHtml(w) {
  _sayTok++; _sayTries = 0;
  const mic = supportsSpeechRecognition();
  return `<div class="sy" data-state="idle">
    <div class="sy-ctl">
      <div class="sy-status" id="sy-status" aria-live="polite"></div>
      ${mic ? `<button type="button" class="sy-mic" id="sy-mic" aria-label="دوس واتكلم" onclick="event.stopPropagation();vibe();sayListen()"><span class="sy-ring"></span>${MIC_ICON}</button>` : ''}
      <div class="sy-links">
        <button type="button" class="sy-said${mic ? ' sy-hide' : ''}" id="sy-said" onclick="event.stopPropagation();vibe();studyAvaSaid()">قلتها ✓</button>
        <button type="button" class="sy-next sy-hide" id="sy-next" onclick="event.stopPropagation();vibe();studyAvaLater()">كمّل</button>
        <button type="button" class="sy-skip" onclick="event.stopPropagation();vibe();studyAvaDismiss()">مش دلوقتي</button>
      </div>
    </div>
  </div>`;
}
function _saySet(state, msg) {
  const root = document.querySelector('#explain-stage-say .sy');
  if(!root) return;
  root.dataset.state = state;
  const st = document.getElementById('sy-status');
  if(st && msg != null) st.innerHTML = msg;
}
function _sayShow(id, on) { const b = document.getElementById(id); if(b) b.classList.toggle('sy-hide', !on); }
function sayListen() {
  const w = sesW[si];
  const root = document.querySelector('#explain-stage-say .sy');
  if(!w || !root || root.dataset.state === 'listen' || root.dataset.state === 'ok') return;
  const tok = ++_sayTok;
  avaStop(); try { window.speechSynthesis.cancel(); } catch(e) {} // the mic must not hear the app
  _saySet('listen', 'بسمعك…');
  // One press = one answer. Android Chrome can deliver the same recording's
  // result several times (and an error after it): only the first one counts,
  // so the praise is never cut by a second praise or a late «جرّب تاني».
  let settled = false;
  const live = () => tok === _sayTok && explainStageIsOpen() && sesW[si] === w;
  const first = () => { if(settled || !live()) return false; settled = true; return true; };
  _runSpeech(w.de, (ok, said) => {
    if(!first()) return;
    const fig = document.getElementById('explain-stage-fig');
    if(ok) {
      // The avatar who asked is the one who praises (recorded egy1 line); the
      // corner buddy stays away while the stage is open (buddyBlocked).
      const praise = sh(SAY_PRAISE)[0];
      _saySet('ok', praise + ' 👏');
      if(fig) fig.innerHTML = avaFigure('cheer');
      const close = () => { if(live()) studyAvaSaid(); };
      if(!avaPlayArabicClip(praise, fig, () => setTimeout(close, 500), () => setTimeout(close, 1500))) setTimeout(close, 1700);
      return;
    }
    _sayTries++;
    _saySet('bad', 'قرّبت! جرّب تاني');
    avaPlayArabicClip('قرّبت! جرّب تاني 💫', fig, null, null);
    if(_sayTries >= 2) _sayShow('sy-next', true);
  }, code => {
    if(!first()) return;
    if(code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture' || code === 'no-api' || code === 'start-failed') {
      _saySet('err', 'محتاج إذن المايك');
      _sayShow('sy-said', true);
      return;
    }
    _sayTries++;
    _saySet('bad', 'مسمعتش، جرب تاني');
    if(_sayTries >= 2) { _sayShow('sy-next', true); _sayShow('sy-said', true); }
  });
}
function studyAvaLater() { // كمّل: leave this word for now without recording it
  const w = sesW[si];
  if(w && _studyAvaDone) { _studyAvaDone.add(w.de); _studyAvaSave(); }
  _studyAvaSaidKey = _studyAvaCardKey;
  _studyAvaActive = false;
  if(explainStageIsOpen()) explainStageClose();
  _studyAvaText(true);
}
function studyAvaAgain() { // تاني: the foreign word clip only, no Arabic frame
  const w = sesW[si];
  if(!w || _studyAvaKey(w) !== _studyAvaCardKey) return;
  _studyAvaText(true);
  if(!avaReplayWordOnly(w, (typeof explainStageIsOpen === 'function' && explainStageIsOpen()) ? document.getElementById('explain-stage-fig') : document.getElementById('study-ava-fig'),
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
  if(typeof explainStageIsOpen === 'function' && explainStageIsOpen()) explainStageClose();
  _studyAvaText(true);
  const box = document.getElementById('study-ava');
  if(box) box.style.display = 'none';
  if(window.avaAnim) avaAnim.reset(document.getElementById('study-ava-fig'));
}
function studyAvaDismiss() { // مش دلوقتي: hide for this session only, per course
  try { sessionStorage.setItem(progressKey('ava_study_dismissed'), '1'); } catch(e) {}
  if(typeof explainStageIsOpen === 'function' && explainStageIsOpen()) explainStageClose();
  studyAvaHide();
  avaStop(document.getElementById('study-ava-fig'));
  if(sesW[si]) _cardAutoPlay(); // card audio resumes: word → turn → sentence
}
function studyAvaHide() {
  clearTimeout(_studyAvaTimer);
  if(typeof explainStageIsOpen === 'function' && explainStageIsOpen()) explainStageClose();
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
  if(typeof explainStageIsOpen === 'function' && explainStageIsOpen()) return;
  if(box && box.style.display !== 'none' && sc && sc.id === 's-study') {
    e.preventDefault(); e.stopPropagation(); studyAvaDismiss();
  }
}, true);
