// Grammar topics and their short quizzes.

var grCurrent = null, grQIdx = 0, grScore = 0, _grBackScreen = 's-grammar-list';
function grOpen(idx) {
  if(typeof grExplainStop === 'function') grExplainStop();
  grCurrent = GR_DATA[idx];
  _grBackScreen = 's-grammar-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) {
      h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
    }
    if(sec.rules) {
      h += '<div class="gr-rule"><div class="gr-rule-title">أمثلة</div>';
      sec.rules.forEach(function(r) {
        h += '<div class="gr-row"><span class="gr-de">' + r.de + '</span></div>';
        h += '<div style="font-size:12px;color:var(--text-secondary);direction:rtl;margin-bottom:8px;">' + r.ar + '</div>';
      });
      h += '</div>';
    }
    if(sec.table) {
      h += '<table class="gr-table"><thead><tr>';
      sec.table.headers.forEach(function(hdr) { h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row) {
        h += '<tr>';
        row.forEach(function(cell) { h += '<td>' + cell + '</td>'; });
        h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) {
      h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    }
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo(_grBackScreen||'s-grammar-list'); };
  goTo('s-grammar');
}
function grOpen2(idx) {
  if(typeof grExplainStop === 'function') grExplainStop();
  grCurrent = GR_DATA2[idx];
  _grBackScreen = 's-grammar2-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) {
      h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
    }
    if(sec.rules) {
      h += '<div class="gr-rule"><div class="gr-rule-title">أمثلة</div>';
      sec.rules.forEach(function(r) {
        h += '<div class="gr-row"><span class="gr-de">' + r.de + '</span></div>';
        h += '<div style="font-size:12px;color:var(--text-secondary);direction:rtl;margin-bottom:8px;">' + r.ar + '</div>';
      });
      h += '</div>';
    }
    if(sec.table) {
      h += '<table class="gr-table"><thead><tr>';
      sec.table.headers.forEach(function(hdr) { h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row) {
        h += '<tr>';
        row.forEach(function(cell) { h += '<td>' + cell + '</td>'; });
        h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) {
      h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    }
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar2-list'); };
  goTo('s-grammar');
}
var grShuffledQuiz=[], grShuffledOpts=[];
function grStartQuiz() {
  if(!grCurrent || !grCurrent.quiz || !grCurrent.quiz.length) return;
  grShuffledQuiz = sh(grCurrent.quiz.slice());
  grShuffledOpts = grShuffledQuiz.map(function(q) {
    var idx = q.ans;
    var mapped = q.opts.map(function(o,i){ return {t:o,ok:i===idx}; });
    var s = sh(mapped);
    return { opts:s.map(function(x){return x.t;}), ans:s.findIndex(function(x){return x.ok;}) };
  });
  grQIdx=0; grScore=0;
  grRenderQ();
  goTo('s-grammar-quiz');
}
function grStopQuiz() {
  goTo('s-grammar');
}
function grRenderQ() {
  var quiz = grShuffledQuiz.length ? grShuffledQuiz : grCurrent.quiz;
  if(grQIdx >= quiz.length) { grShowResult(); return; }
  var q = quiz[grQIdx];
  var _opts = grShuffledOpts[grQIdx] ? grShuffledOpts[grQIdx].opts : q.opts;
  document.getElementById('gr-q-counter').textContent = (grQIdx+1) + ' / ' + quiz.length;
  var h = '<div style="background:var(--card-bg);border-radius:20px;padding:22px 20px;margin-bottom:20px;border:1px solid rgba(0,0,0,0.08);box-shadow:0 2px 12px rgba(0,0,0,0.05)">';
  h += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">';
  h += '<span style="font-size:10px;font-weight:700;color:#fff;background:#111827;padding:3px 10px;border-radius:100px;letter-spacing:.06em;text-transform:uppercase">' + (q.cat||'سؤال') + '</span>';
  h += '<span style="font-size:11px;font-weight:600;color:var(--text-tertiary);direction:ltr;unicode-bidi:isolate">' + (grQIdx+1) + ' / ' + quiz.length + '</span>';
  h += '</div>';
  h += '<div dir="auto" style="font-size:18px;font-weight:700;color:var(--text-primary);line-height:1.5;margin-bottom:6px;letter-spacing:-.2px">' + q.q + '</div>';
  h += '</div>';
  h += '<div style="display:flex;flex-direction:column;gap:10px">';
  _opts.forEach(function(opt, i) {
    h += '<button onclick="grAnswer(' + i + ')" style="background:var(--card-bg);border:1.5px solid var(--border-soft);border-radius:14px;padding:14px 16px;font-size:15px;font-weight:500;color:var(--text-primary);cursor:pointer;width:100%;text-align:center;font-family:\'Poppins\',sans-serif;direction:ltr;unicode-bidi:plaintext;letter-spacing:-.1px;transition:all .15s" id="gr-opt-' + i + '">' + opt + '</button>';
  });
  h += '</div>';
  document.getElementById('gr-quiz-body').innerHTML = h;
}
function grAnswer(chosen) {
  var q       = grShuffledQuiz[grQIdx];
  var correct = grShuffledOpts[grQIdx].ans;
  var isRight = chosen === correct;
  if(isRight){ grScore++; playSfx('cor'); vibe(30); }
  else { playSfx('wrg'); vibe([30,50,30]); }
  // Color the buttons
  for(var i = 0; i < grShuffledOpts[grQIdx].opts.length; i++) {
    var btn = document.getElementById('gr-opt-' + i);
    if(!btn) continue;
    btn.disabled = true;
    if(i === correct) btn.classList.add('gr-ok');
    else if(i === chosen && chosen !== correct) btn.classList.add('gr-bad');
  }
  // Show explanation
  var body = document.getElementById('gr-quiz-body');
  var explain = document.createElement('div');
  explain.style.cssText = 'background:var(--card-soft);border-radius:12px;padding:12px 14px;margin-top:14px;font-size:13px;color:var(--text-quin);direction:rtl;line-height:1.6;border-right:3px solid #111827';
  explain.innerHTML = bidiFix('💡 ' + q.explain);
  body.appendChild(explain);
  // Next button
  var nextBtn = document.createElement('button');
  nextBtn.className = 'btn btn-pri';
  nextBtn.style.cssText = 'margin-top:16px';
  nextBtn.textContent = grQIdx < (grShuffledQuiz.length||grCurrent.quiz.length) - 1 ? 'التالي ←' : 'إنهاء الاختبار ✓';
  nextBtn.onclick = function() { grQIdx++; grRenderQ(); _resetScroll('gr-quiz-body'); };
  body.appendChild(nextBtn);
}
function grShowResult() {
  var total = grCurrent.quiz.length;
  var pct = Math.round(grScore / total * 100);
  tzTrack('grammar_quiz_complete', { score_pct: pct, questions: total, topic: String(grCurrent.title || grCurrent.name || '').slice(0, 90) });
  var emoji = pct === 100 ? '🏆' : pct >= 70 ? '🌟' : pct >= 50 ? '👍' : '💪';
  var h = '<div style="text-align:center;padding:30px 20px">';
  h += '<div style="font-size:64px;margin-bottom:16px">' + emoji + '</div>';
  h += '<div style="font-size:52px;font-weight:800;color:var(--text-primary);letter-spacing:-2px;line-height:1">' + grScore + '/' + total + '</div>';
  h += '<div style="font-size:16px;color:var(--text-secondary);margin-top:8px;font-weight:500">' + pct + '% إجابات صحيحة</div>';
  h += '<div style="margin-top:32px;display:flex;flex-direction:column;gap:10px">';
  h += '<button class="btn btn-pri" onclick="vibe();grStartQuiz()">🔄 أعد الاختبار</button>';
  h += '<button class="btn btn-sec" onclick="vibe();grStopQuiz()">📖 ارجع للشرح</button>';
  h += '</div></div>';
  document.getElementById('gr-quiz-body').innerHTML = h;
}

// ── Optional spoken grammar explanation (spec v3 C): "اشرحلي" next to the
// title, never auto-starts. One recorded clip per explanation segment
// (each section's content, then note, in page order — see
// docs/tasks/grammar-lines.md), keyed by the exact segment text through the
// Arabic (egy1) index: key = tzClipKey(ttsClean(segment)).
// Button hidden unless EVERY segment on the page has a clip (initial state
// everywhere, until explanation clips are generated). While playing the
// button is a stop control; stopping then tapping again restarts from the
// first segment. Never device voice.
var _grExplainPlaying = false, _grExplainGen = 0;
// Point 12: avatar on the page while explaining (face + mouth on playing),
// hidden again when playback ends, stops, or fails.
function grExplainAva(show, text) {
  const bar = document.getElementById('gr-explain-ava');
  if(!bar) return;
  if(!show) { bar.style.display = 'none';
    if(window.avaAnim) avaAnim.reset(document.getElementById('gr-ava-fig'));
    return; }
  const fig = document.getElementById('gr-ava-fig');
  if(fig) { fig.innerHTML = avaFigure('idle'); fig.classList.remove('talk'); delete fig.dataset.mouth; }
  if(fig) fig.classList.toggle('round', typeof avaRound === 'function' && avaRound());
  const bubble = document.getElementById('gr-ava-bubble');
  if(bubble && text != null) bubble.innerHTML = avaBidiHtml(String(text).replace(/\n/g, '<br>'));
  bar.style.display = 'flex';
}
function grExplainSegments(g) {
  if(!g) return [];
  const segs = [];
  (g.sections || []).forEach(sec => {
    if(sec.content) segs.push(sec.content);
    if(sec.note) segs.push(sec.note);
  });
  return segs;
}
function grExplainRefresh() {
  const btn = document.getElementById('gr-explain-btn');
  if(!btn) return;
  const show = () => {
    const segs = grExplainSegments(grCurrent);
    const has = segs.length > 0 && segs.every(t => !!avaArabicClip(t));
    btn.style.display = has ? '' : 'none';
    if(!_grExplainPlaying) { btn.textContent = 'اشرحلي 🔊'; btn.setAttribute('aria-label', 'اشرحلي'); }
  };
  show();
  avaIndexesReady().then(show); // egy1 index may still be loading on first open
}
function grExplainStop() {
  _grExplainPlaying = false;
  _grExplainGen++; // no next segment may start after stop
  grExplainAva(false);
  if(typeof explainStageIsOpen === 'function' && explainStageIsOpen()) explainStageClose();
  else avaStop();
  grExplainRefresh();
}
function grExplainToggle() {
  // One explainStage component (Instinct spec): اشرحلي opens the full-screen
  // stage; the avatar walks to centre and explains there. While it plays
  // the button is وقف; stopping closes the stage, next tap restarts from
  // the first segment.
  if(_grExplainPlaying) { grExplainStop(); return; }
  const btn = document.getElementById('gr-explain-btn');
  const segs = grExplainSegments(grCurrent);
  if(!segs.length || !segs.every(t => !!avaArabicClip(t))) { if(btn) btn.style.display = 'none'; return; }
  if(typeof explainStageIsOpen === 'function' && explainStageIsOpen()) explainStageClose();
  const myGen = ++_grExplainGen;
  _grExplainPlaying = true;
  if(btn) { btn.textContent = 'وقف ⏹'; btn.setAttribute('aria-label', 'وقف الشرح'); }
  const opened = explainStageOpen({
    segments: segs,
    board: grCurrent, // the avatar writes each section on a chalkboard while it explains
    pose: 'explain',
    autoClose: 300, // closes by itself when the explanation ends (the last board already holds ~1–2 s)
    onDone: () => { if(myGen === _grExplainGen) { _grExplainPlaying = false; grExplainRefresh(); } },
    onClose: () => { if(myGen === _grExplainGen) { _grExplainPlaying = false; grExplainRefresh(); } },
  });
  if(!opened) { _grExplainPlaying = false; grExplainRefresh(); }
}
