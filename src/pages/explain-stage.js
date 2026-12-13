// explainStage: ONE full-screen explain component (Instinct spec
// 2026-12-12), opened from three places — the grammar "اشرحلي" button,
// the study-section card, and the review sheet. Same component, not three
// copies. Overlay with a semi-transparent backdrop; the avatar walks in
// from off-screen right to the exact horizontal centre (left:50% +
// translateX(-50%) on the wrapper, translateX +60vw -> 0 in .9s ease-out
// on the figure, leg/body motion via avatar-anim), stands on a ground
// line at 40-45% of viewport height, bubble above it (max-width 88%,
// RTL, grows with the text). Once settled it plays the explanation clip
// (tzClipKey lookup, recorded clips only — never speechSynthesis for
// Arabic, never device voice in the avatar path); the mouth moves while
// the clip plays and the text shows in the bubble; when the clip ends the
// avatar stops and waits. Close is the X button or a tap outside only —
// taps anywhere else never dismiss it. On close, aa-in/aa-enter are
// removed so the next opening walks in again. Mobile safe-area respected,
// RTL untouched. Never inside a quiz/book test/placement exam.

let _stageOpen = false, _stageGen = 0, _stageOnClose = null, _stageActions = [], _stageSkip = null, _stagePaused = false;
const STAGE_BUSY = /^s-(quiz|artikel-challenge|bookquiz\d*|course-bq|final-exam|grammar-quiz)$/;

function explainStageIsOpen() { return _stageOpen; }
function _stageFig() { return document.getElementById('explain-stage-fig'); }
function _stageBubble(text) {
  const b = document.getElementById('explain-stage-bubble');
  if(b && text != null) {
    // Only the words being spoken now: the bubble is replaced, never appended to
    const t = String(text);
    b.innerHTML = t.trim() ? `<div class="explain-stage-bubble-txt">${avaBidiHtml(t.replace(/\n/g, '<br>'))}</div>` : '';
    b.classList.toggle('empty', !t.trim());
  }
  return b;
}
function explainStageSetText(text) { _stageBubble(text); }

// opts: {
//   segments: [text, ...]   Arabic explanation segments, played in order
//                           via their egy1 clips (grammar اشرحلي)
//   speak(fig, done)        custom playback (study word prompt, review line)
//   bubbleText              initial bubble text (defaults to segments[0])
//   pose                    avatar pose (default 'idle')
//   actions: [{label, cls, fn}]  buttons under the ground line
//   onClose                 called once when the stage closes
//   onDone                  called when playback finishes (stage stays open)
// }
function explainStageOpen(opts) {
  const o = opts || {};
  const cur = document.querySelector('.sc.on');
  if(window.inQuiz || (cur && STAGE_BUSY.test(cur.id))) return false; // never in quiz/test/exam
  const stage = document.getElementById('explain-stage');
  const fig = _stageFig();
  if(!stage || !fig) return false;
  const gen = ++_stageGen;
  _stageOpen = true; _stageSkip = null; _stageSetPaused(false);
  _stageOnClose = o.onClose || null;
  _stageActions = o.actions || [];
  fig.innerHTML = avaFigure(o.pose || 'explain'); // teacher stance: one hand points up at the bubble
  fig.classList.remove('talk'); delete fig.dataset.mouth;
  if(window.avaAnim) avaAnim.reset(fig); // fresh entrance every opening
  _stageBubble(o.bubbleText != null ? o.bubbleText : (o.segments && o.segments[0]) || '');
  const actBox = document.getElementById('explain-stage-actions');
  if(actBox) {
    actBox.innerHTML = '';
    _stageActions.forEach((a, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'explain-stage-btn' + (a.cls ? ' ' + a.cls : '');
      btn.textContent = a.label;
      btn.onclick = ev => { ev.stopPropagation(); if(typeof vibe === 'function') vibe(); explainStageAction(i); };
      actBox.appendChild(btn);
    });
  }
  stage.classList.add('on');
  // Entrance: walk in from the right. avaAnim.enter adds aa-walk (legs/body)
  // + aa-enter (the .9s translateX walk defined in explain-stage.css).
  if(window.avaAnim) avaAnim.enter(fig);
  else fig.classList.add('aa-enter');
  // Speech starts once the avatar has settled (walk .9s), or at once when
  // the user prefers reduced motion. Mouth follows the clip via avaAnim.
  const settle = (window.avaAnim && avaAnim.reducedMotion && avaAnim.reducedMotion()) ? 0 : 120; // the walk-in still runs ~900ms; the voice starts with it
  const done = () => { if(gen === _stageGen && o.onDone) { try { o.onDone(); } catch(e) {} } };
  setTimeout(() => {
    if(gen !== _stageGen || !_stageOpen) return;
    if(typeof o.speak === 'function') { _stageSkip = done; if(o.speak(fig, done) === false) done(); return; }
    const segs = o.segments || [];
    let i = 0;
    _stageSkip = () => next();
    const next = () => {
      if(gen !== _stageGen || !_stageOpen) return;
      if(i >= segs.length) { done(); return; } // clip ended: stop and wait
      const seg = segs[i++];
      _stageBubble(seg); // text shows in the bubble while it plays
      // Recorded egy1 clip by tzClipKey; no clip = silent text, advance.
      if(!avaPlayArabicClip(seg, fig, next, next)) next();
    };
    next();
  }, settle);
  return true;
}
function explainStageAction(i) {
  const a = _stageActions[i];
  if(a && typeof a.fn === 'function') a.fn(_stageFig());
}
function explainStageClose() {
  if(!_stageOpen) return;
  _stageOpen = false;
  _stageGen++; // no segment may start after close
  _stageSkip = null; _stageSetPaused(false);
  const stage = document.getElementById('explain-stage');
  if(stage) stage.classList.remove('on');
  avaStop(_stageFig());
  const fig = _stageFig();
  if(fig) {
    fig.classList.remove('aa-in', 'aa-enter', 'aa-walk', 'talk'); // next opening walks again
    delete fig.dataset.mouth;
    if(window.avaAnim) avaAnim.reset(fig);
  }
  const cb = _stageOnClose; _stageOnClose = null; _stageActions = [];
  if(cb) { try { cb(); } catch(e) {} }
}
// Backdrop tap closes; taps on the avatar/bubble/actions do not (point 6).
// The inner layout box covers the whole stage, so "backdrop" = anything that
// is not the bubble, the avatar, the buttons or the X.
function explainStageBackdrop(ev) {
  const t = ev && ev.target;
  if(!t || !t.closest) return;
  if(t.closest('.explain-stage-bubble, .explain-stage-fig, .explain-stage-actions, .explain-stage-x')) return;
  explainStageClose();
}
// ── Interactive while it talks: tap the bubble or the avatar = pause / resume
// the clip; long press = skip to the next segment. ──
function _stageSetPaused(on) {
  _stagePaused = !!on;
  const st = document.getElementById('explain-stage');
  if(st) st.classList.toggle('paused', _stagePaused);
}
function explainStageTogglePause() {
  if(!_stageOpen) return;
  const el = typeof _clipEl !== 'undefined' ? _clipEl : null, fig = _stageFig();
  if(!el || !el.src) return;
  if(_stagePaused) {
    _stageSetPaused(false);
    Promise.resolve(el.play()).then(() => { if(fig && window.avaAnim) avaAnim.talkStart(fig, el); }).catch(() => {});
  } else if(!el.paused && !el.ended) {
    el.pause();
    _stageSetPaused(true);
    if(fig && window.avaAnim) avaAnim.talkStop(fig);
    if(fig) { fig.classList.remove('talk'); delete fig.dataset.mouth; }
  }
}
function explainStageSkip() {
  if(!_stageOpen || !_stageSkip) return;
  const go = _stageSkip;
  // Silence the current clip without letting its onended fire (sequence bump)
  if(typeof _clipSeq !== 'undefined') _clipSeq++;
  try { if(_clipEl) _clipEl.pause(); } catch(e) {}
  const fig = _stageFig();
  if(fig && window.avaAnim) avaAnim.talkStop(fig);
  if(fig) { fig.classList.remove('talk'); delete fig.dataset.mouth; }
  _stageSetPaused(false);
  go();
}
(function() {
  const LONG = 550;
  let timer = 0, longFired = false, startX = 0, startY = 0;
  const target = e => e.target && e.target.closest && e.target.closest('.explain-stage-bubble, .explain-stage-fig');
  document.addEventListener('pointerdown', e => {
    if(!_stageOpen || !target(e)) return;
    longFired = false; startX = e.clientX; startY = e.clientY;
    clearTimeout(timer);
    timer = setTimeout(() => { longFired = true; if(typeof vibe === 'function') vibe(); explainStageSkip(); }, LONG);
  }, true);
  document.addEventListener('pointermove', e => { // a scroll inside a long bubble is not a press
    if(timer && (Math.abs(e.clientX - startX) > 10 || Math.abs(e.clientY - startY) > 10)) { clearTimeout(timer); timer = 0; longFired = true; }
  }, true);
  ['pointerup', 'pointercancel'].forEach(ev => document.addEventListener(ev, () => { clearTimeout(timer); timer = 0; }, true));
  document.addEventListener('click', e => {
    if(!_stageOpen || !target(e)) return;
    e.stopPropagation();
    if(longFired) { longFired = false; return; }
    explainStageTogglePause();
  }, true);
  document.addEventListener('contextmenu', e => { if(_stageOpen && target(e)) e.preventDefault(); }, true);
})();
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && _stageOpen) { e.preventDefault(); e.stopPropagation(); explainStageClose(); }
}, true);
