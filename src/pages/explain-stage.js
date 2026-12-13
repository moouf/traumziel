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
//
// Board mode (grammar اشرحلي, opts.board = the grammar topic): the avatar
// stands beside a chalkboard instead of under a bubble. Each section is
// written on the board: its title, the words being spoken (in step with the
// clip), and its examples / table, where word forms change on the board
// (explain-board.js). Sections with a table but no recorded text are written
// silently. Tap the board = pause / resume, long press = next part.

let _stageOpen = false, _stageGen = 0, _stageOnClose = null, _stageActions = [], _stageSkip = null, _stagePaused = false;
let _stageBd = null; // board run state while the board is in use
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
//   board                   grammar topic: teach it on the chalkboard
//   say                     HTML of the say-it panel (study word prompt with the mic check)
//   pose                    avatar pose (default 'idle')
//   actions: [{label, cls, fn}]  buttons under the ground line
//   onClose                 called once when the stage closes
//   onDone                  called when playback finishes (stage stays open)
//   autoClose               ms after the end to close the stage by itself (grammar explanation)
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
  _bdStop();
  const steps = (o.board && typeof bdSteps === 'function') ? bdSteps(o.board) : [];
  const boardEl = document.getElementById('explain-stage-board');
  const useBoard = steps.length > 0 && !!boardEl;
  stage.classList.toggle('board', useBoard);
  stage.classList.toggle('say', !useBoard && !!o.say);
  const sayBox = document.getElementById('explain-stage-say');
  if(sayBox) sayBox.innerHTML = (!useBoard && o.say) || '';
  _stageOnClose = o.onClose || null;
  _stageActions = o.actions || [];
  // teacher stance: one hand points up at the bubble; at the board he points with the hand on the board's side
  fig.innerHTML = avaFigure(useBoard ? 'board' : (o.pose || 'explain'));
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
  if(useBoard) bdShow(boardEl, steps[0], true); // the first section is on the board while he walks in
  // Entrance: walk in from the right. avaAnim.enter adds aa-walk (legs/body)
  // + aa-enter (the .9s translateX walk defined in explain-stage.css).
  if(window.avaAnim) avaAnim.enter(fig);
  else fig.classList.add('aa-enter');
  // Speech starts once the avatar has settled (walk .9s), or at once when
  // the user prefers reduced motion. Mouth follows the clip via avaAnim.
  const settle = (window.avaAnim && avaAnim.reducedMotion && avaAnim.reducedMotion()) ? 0 : 120; // the walk-in still runs ~900ms; the voice starts with it
  const done = () => {
    if(gen !== _stageGen) return;
    if(o.onDone) { try { o.onDone(); } catch(e) {} }
    // like a video: when the explanation is over the stage closes itself
    if(o.autoClose != null) setTimeout(() => { if(gen === _stageGen && _stageOpen) explainStageClose(); }, o.autoClose);
  };
  setTimeout(() => {
    if(gen !== _stageGen || !_stageOpen) return;
    if(typeof o.speak === 'function') { _stageSkip = done; if(o.speak(fig, done) === false) done(); return; }
    if(useBoard) { _bdStart({ gen, fig, board: boardEl, steps, done }); return; }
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
  _bdStop();
  const stage = document.getElementById('explain-stage');
  if(stage) stage.classList.remove('on', 'board', 'say');
  const sayBox = document.getElementById('explain-stage-say');
  if(sayBox) sayBox.innerHTML = '';
  if(typeof bdClear === 'function') bdClear(document.getElementById('explain-stage-board'));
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
  if(t.closest('.explain-stage-bubble, .explain-stage-board, .explain-stage-say, .explain-stage-fig, .explain-stage-actions, .explain-stage-x')) return;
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
  const R = _stageBd;
  if(R && R.mode !== 'seg') { // board written without a clip: pause the writing itself
    if(R.mode === 'end') return;
    _stageSetPaused(!_stagePaused);
    _bdPresent(R, !_stagePaused);
    return;
  }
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
  const target = e => e.target && e.target.closest && e.target.closest('.explain-stage-bubble, .explain-stage-board, .explain-stage-fig');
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

// ── Board runner ──
// One frame loop per opening. The words of the segment being spoken are
// revealed from the clip's own clock (currentTime / duration, inside the
// measured lead-in and tail silence of the egy1 clips); the table rows /
// examples follow a schedule on a step clock that only runs while the
// voice runs (or, for silent sections, while not paused). No sound (sound
// off, clip failed) = the words are written at reading pace instead.
const BD_LEAD = 0.25, BD_TAIL = 0.32, BD_AHEAD = 0.15; // seconds
function _bdClipEl() { return typeof _clipEl !== 'undefined' ? _clipEl : null; }
function _bdStop() {
  if(_stageBd) { cancelAnimationFrame(_stageBd.raf); _stageBd = null; }
}
function _bdPresent(R, on) { if(R.fig) R.fig.classList.toggle('bd-show', !!on); }
function _bdStart(o) {
  const R = _stageBd = Object.assign(o, { si: -1, gi: -1, clock: 0, last: 0, raf: 0, rows: [], rowAt: [], ri: 0, units: null, ui: 0, cur: null, mode: '', seq: -1, src: '', segT0: 0, segDur: 0, endAt: 0 });
  _stageSkip = () => _bdSkip(R);
  _bdNextStep(R);
  const tick = ts => {
    if(R !== _stageBd || R.gen !== _stageGen || !_stageOpen || R.mode === 'end') return;
    const dt = R.last ? Math.min(0.1, (ts - R.last) / 1000) : 0;
    R.last = ts;
    const el = _bdClipEl();
    const mine = R.mode === 'seg' && !!el && !!el.src && el.src !== R.src && typeof _clipSeq !== 'undefined' && _clipSeq === R.seq;
    const playing = mine && !el.paused && !el.ended;
    if(!_stagePaused && (playing || R.mode === 'silent' || R.mode === 'tail' || R.mode === 'read')) R.clock += dt;
    if(R.units && (R.mode === 'seg' || R.mode === 'read')) {
      let p = 0;
      if(R.mode === 'read') p = (R.clock - R.segT0) / R.segDur;
      else if(mine && isFinite(el.duration) && el.duration > 0) p = (el.currentTime - BD_LEAD + BD_AHEAD) / Math.max(0.5, el.duration - BD_LEAD - BD_TAIL);
      _bdWords(R, p);
      if(R.mode === 'read' && R.clock - R.segT0 >= R.segDur + 0.9) _bdNextSeg(R);
    }
    while(R.mode !== 'end' && R.ri < R.rows.length && R.rowAt[R.ri] <= R.clock) _bdRow(R, R.rows[R.ri++]);
    if((R.mode === 'silent' || R.mode === 'tail') && R.ri >= R.rows.length && R.clock >= R.endAt) _bdNextStep(R);
    if(R === _stageBd && R.mode !== 'end') R.raf = requestAnimationFrame(tick);
  };
  R.raf = requestAnimationFrame(tick);
}
function _bdWords(R, p) {
  let last = null;
  while(R.ui < R.units.length && R.units[R.ui].at <= p) {
    const u = R.units[R.ui++];
    u.el.classList.add('on');
    last = u;
    if(u.de) bdPing(R.board, u.el).forEach(x => { const row = x.closest('.eb-row'); if(row) _bdRow(R, row); });
  }
  if(last) {
    if(R.cur) R.cur.classList.remove('cur');
    R.cur = last.el; R.cur.classList.add('cur');
    bdFollow(R.say, last.el);
  }
}
function _bdRow(R, row) {
  if(!row || row.classList.contains('on')) return;
  row.classList.add('on');
  bdFollow(R.work, row);
}
function _bdNextStep(R) {
  R.si++;
  if(R.cur) { R.cur.classList.remove('cur'); R.cur = null; }
  if(R.si >= R.steps.length) { // all written: he stays at the board and waits
    R.mode = 'end'; R.units = null;
    _stageSkip = null;
    _bdPresent(R, false);
    R.done();
    return;
  }
  const step = R.steps[R.si];
  if(R.si > 0) bdShow(R.board, step, true);
  R.say = R.board.querySelector('.eb-say');
  R.work = R.board.querySelector('.eb-work');
  R.rows = [...R.board.querySelectorAll('.eb-row')];
  R.segEls = [...R.board.querySelectorAll('.eb-seg')];
  R.clock = 0; R.ri = 0; R.gi = -1; R.units = null;
  const n = R.rows.length;
  if(step.segs.length) {
    // rows spread over the first ~70% of the first segment (~10.4 letters/s)
    const est = 0.6 + step.segs[0].length / 10.4, t0 = Math.min(1.2, est * 0.12);
    const gap = n ? Math.max(0.45, Math.min(1.5, (est * 0.7 - t0) / n)) : 0;
    R.rowAt = R.rows.map((_, i) => t0 + i * gap);
    _bdNextSeg(R);
  } else { // a table / examples with no recorded text: written silently
    const gap = n <= 4 ? 0.8 : n <= 8 ? 0.6 : 0.45;
    R.rowAt = R.rows.map((_, i) => 0.35 + i * gap);
    R.endAt = (n ? R.rowAt[n - 1] : 0) + 1.5 + Math.min(2.5, 1 + n * 0.2);
    R.mode = 'silent';
    _bdPresent(R, true);
  }
}
function _bdNextSeg(R) {
  const step = R.steps[R.si];
  if(R.units) R.units.forEach(u => u.el.classList.add('on')); // the part just said is fully written
  R.gi++;
  if(R.gi >= step.segs.length) { // voice done for this section: finish the rows, short beat, next board
    R.units = null;
    const left = R.rows.length - R.ri;
    for(let k = R.ri; k < R.rows.length; k++) R.rowAt[k] = R.clock + 0.25 + (k - R.ri) * 0.45;
    R.endAt = left ? R.rowAt[R.rows.length - 1] + 2.2 : R.clock + 1.1;
    R.mode = 'tail';
    _bdPresent(R, true);
    return;
  }
  R.segEls.forEach((s, k) => s.classList.toggle('on', k === R.gi));
  const seg = step.segs[R.gi];
  R.units = bdUnits(R.segEls[R.gi]); R.ui = 0;
  if(R.say) R.say.scrollTop = 0;
  _stageBubble(seg); // the hidden bubble keeps the spoken text for screen readers
  const el = _bdClipEl();
  R.src = el ? el.src : '';
  R.mode = 'seg';
  _bdPresent(R, false);
  const si = R.si, gi = R.gi;
  const same = () => R === _stageBd && R.gen === _stageGen && R.si === si && R.gi === gi && R.mode === 'seg';
  const ok = avaPlayArabicClip(seg, R.fig, () => { if(same()) _bdNextSeg(R); }, () => { if(same()) _bdRead(R); });
  R.seq = typeof _clipSeq !== 'undefined' ? _clipSeq : -1;
  if(!ok) _bdRead(R);
}
function _bdRead(R) { // no voice for this part: write it at reading pace
  const seg = R.steps[R.si].segs[R.gi] || '';
  R.mode = 'read'; R.segT0 = R.clock; R.segDur = 1 + seg.length / 13;
  _bdPresent(R, true);
}
function _bdSkip(R) {
  R.rows.forEach(r => _bdRow(R, r));
  R.ri = R.rows.length;
  if(R.mode === 'seg' || R.mode === 'read') _bdNextSeg(R);
  else if(R.mode === 'silent' || R.mode === 'tail') _bdNextStep(R);
}
let _bdResizeT = 0;
window.addEventListener('resize', () => {
  clearTimeout(_bdResizeT);
  _bdResizeT = setTimeout(() => {
    const st = document.getElementById('explain-stage');
    if(_stageOpen && st && st.classList.contains('board') && typeof bdLayout === 'function') bdLayout(document.getElementById('explain-stage-board'));
  }, 150);
});
