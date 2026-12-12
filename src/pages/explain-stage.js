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

let _stageOpen = false, _stageGen = 0, _stageOnClose = null, _stageActions = [];
const STAGE_BUSY = /^s-(quiz|artikel-challenge|bookquiz\d*|course-bq|final-exam|grammar-quiz)$/;

function explainStageIsOpen() { return _stageOpen; }
function _stageFig() { return document.getElementById('explain-stage-fig'); }
function _stageBubble(text) {
  const b = document.getElementById('explain-stage-bubble');
  if(b && text != null) b.innerHTML = avaBidiHtml(String(text).replace(/\n/g, '<br>'));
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
  _stageOpen = true;
  _stageOnClose = o.onClose || null;
  _stageActions = o.actions || [];
  fig.innerHTML = avaFigure(o.pose || 'idle');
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
  const settle = (window.avaAnim && avaAnim.reducedMotion && avaAnim.reducedMotion()) ? 0 : 900;
  const done = () => { if(gen === _stageGen && o.onDone) { try { o.onDone(); } catch(e) {} } };
  setTimeout(() => {
    if(gen !== _stageGen || !_stageOpen) return;
    if(typeof o.speak === 'function') { if(o.speak(fig, done) === false) done(); return; }
    const segs = o.segments || [];
    let i = 0;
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
function explainStageBackdrop(ev) {
  if(ev && ev.target && ev.target.id === 'explain-stage') explainStageClose();
}
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && _stageOpen) { e.preventDefault(); e.stopPropagation(); explainStageClose(); }
}, true);
