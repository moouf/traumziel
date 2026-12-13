// Quick review with the avatar, shown when the app opens.

// ═════════ Quick review with the avatar: on every launch it asks 3–6 questions from words studied before ═════════
// "Studied" = in learned (lrnW) or needs review (revW). Right and wrong answers count as in any quiz
const RV_SPK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;
const RV_BUSY = /^s-(welcome|study|quiz|artikel-challenge|bookquiz\d*|course-bq|final-exam|grammar-quiz|rd)$/; // do not interrupt a study session
let _rv = null, _rvHiddenAt = 0;
const rvEsc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
function rvPool() {
  try { return fullWordPool().filter(w => !isLetterCard(w) && w.ar && (lrnW.has(w.de) || revW.has(w.de))); } catch(e) { return []; }
}
// Wrong options: from the same category first, then the same lesson, then all words
// and never a word with a close meaning (such as the two "hello" entries, plain and formal), so there are never two correct answers
const rvParts = s => String(s || '').replace(/\(.*?\)/g, '').split(/[\/،,]/).map(t => t.replace(/[!؟?.]/g, '').trim()).filter(Boolean);
function rvOthers(w, key, n) {
  const arr = lessonArrOf(w), out = [], mine = rvParts(w.ar);
  const add = list => { for(const x of sh(list)) { if(out.length >= n) return; if(x.de === w.de || !x[key] || out.includes(x[key]) || rvParts(x.ar).some(p => mine.includes(p))) continue; out.push(x[key]); } };
  add(arr.filter(x => x.cat === w.cat)); add(arr); add(fullWordPool());
  return out;
}
function rvBuild(w) {
  const g = wordGender(w);
  if(g && w.de.startsWith(g + ' ') && Math.random() < 0.3) return { w, type: 'art', ans: g, opts: ['der', 'die', 'das'] };
  if(Math.random() < 0.5) return { w, type: 'ar2de', ans: w.de, opts: sh([w.de, ...rvOthers(w, 'de', 3)]) };
  return { w, type: 'de2ar', ans: w.ar, opts: sh([w.ar, ...rvOthers(w, 'ar', 3)]) };
}
let _rvBubbleText = '';
const RV_GREETING_SPOKEN = 'وحشتني! عامل إيه؟ يلا نراجع شوية من اللي ذاكرته؟';
function rvSay(html, pose, opts) { // The standing avatar talks. pose: wave / idle / cheer / thumb / sad
  // opts: a function (onend) or { onend }. No listen button: the bubble tries
  // to speak as soon as it appears; if the browser refuses autoplay, the
  // first tap anywhere plays the pending line, and from then on every bubble
  // speaks automatically (Mohamed, 2026-12-11).
  const bubble = document.getElementById('rv-bubble');
  bubble.innerHTML = avaBidiHtml(html);
  const f = document.getElementById('rv-fig');
  f.innerHTML = avaFigure(pose); f.classList.toggle('round', avaRound());
  f.classList.remove('talk'); delete f.dataset.mouth;
  const o = typeof opts === 'function' ? { onend: opts } : (opts || {});
  const tmp = document.createElement('div'); tmp.innerHTML = html;
  _rvBubbleText = tmp.textContent || '';
  // The greeting bubble has the user's name and a random count, so no clip can match it:
  // speak one fixed recorded sentence instead (audio/egy1/105uckgsuhc.mp3)
  return avaSpeak(o.greeting ? RV_GREETING_SPOKEN : _rvBubbleText, { fig: f, onend: o.onend, greeting: !!o.greeting });
}
function rvDots() { return `<div class="rv-dots">${_rv.qs.map((_, k) => `<i class="${k < _rv.i ? (_rv.res[k] ? 'ok' : 'bad') : k === _rv.i ? 'on' : ''}"></i>`).join('')}</div>`; }
function rvSpeak() { if(!_rv || !_rv.qs[_rv.i]) return; spkWord(_rv.qs[_rv.i].w); }
function rvMaybeStart(tries) {
  tries = tries || 0;
  if(!userName || _rv) return;
  if(langAnnounceDue()) return; // this launch belongs to the new-languages message
  if(cpIntroDue()) { // The competition announcement is shown once: this launch belongs to it, the review comes next time
    if(!_tzCloudKnown && tries < 20) setTimeout(() => rvMaybeStart(tries + 1), 1500);
    if(!_tzCloudKnown || _tzCloudOn) return;
  }
  if(document.getElementById('splash') || document.querySelector('.ava-sheet.on')) { if(tries < 20) setTimeout(() => rvMaybeStart(tries + 1), 1500); return; }
  const cur = document.querySelector('.sc.on');
  if(window.inQuiz || !cur || RV_BUSY.test(cur.id)) return;
  const pool = rvPool();
  if(pool.length < 3) return; // has not studied enough yet
  const n = Math.min(pool.length, 3 + Math.floor(Math.random() * 4)); // from 3 to 6
  _rv = { qs: sh(pool).slice(0, n).map(rvBuild), i: -1, score: 0, res: [] };
  const hi = sh(['عامل إيه النهارده؟', 'ازيك؟ عامل إيه؟', 'وحشتني! عامل إيه؟', 'أخبارك إيه؟'])[0];
  // The exclamation mark goes at the end of the sentence: with a Latin-script name the whole phrase is left-to-right, with an Arabic one right-to-left
  const hi1 = ({ tr: 'Merhaba', ja: 'こんにちは' })[COURSE.id] || 'Hallo'; // hello in the language being learned
  const hiAr = ({ tr: 'أهلاً', ja: 'أهلاً' })[COURSE.id] || ''; // its Arabic meaning, so the greeting is never a bare foreign word
  const hello = /[؀-ۿ]/.test(userName) ? `${hi1} ${rvEsc(userName)}!` : `<bdi dir="ltr">${hi1} ${rvEsc(userName)}!</bdi>`;
  rvSay(`${hello}${hiAr ? ` <span style="font-size:13px;color:var(--text-secondary)">(${hiAr})</span>` : ''} 👋 ${hi}<small>يلا نراجع شوية؟ ${_pdQs(n)} بس من اللي ذاكرته 💪</small>`, 'wave', { greeting: true }); // speaks on appearance; pending until first tap if autoplay is refused; rvClose never cuts it
  document.getElementById('rv-body').innerHTML = `<button class="wlc-btn" onclick="vibe(); rvNext()">يلا بينا 🚀</button><button class="ava-sheet-close" onclick="vibe(); rvClose()">مش دلوقتي</button>`;
  document.getElementById('rv-sheet').classList.add('on');
  tzTrack('avatar_review_shown', { questions: n });
}
function rvNext() {
  if(!_rv) return;
  _rv.i++;
  if(_rv.i >= _rv.qs.length) { rvEnd(); return; }
  const q = _rv.qs[_rv.i];
  // The word itself is spoken after the avatar's question, so it is not cut off
  rvSay(`${q.type === 'art' ? 'der ولا die ولا das؟ 🤔' : q.type === 'ar2de' ? `إزاي تقولها بال${COURSE.name.replace(/^ال/, '')}؟` : 'فاكر معناها إيه؟'}<small>السؤال ${_rv.i + 1} من ${_rv.qs.length}</small>`, 'idle', q.type === 'de2ar' ? { onend: () => { if(soundEnabled) spkWord(q.w); } } : undefined);
  const qHtml = q.type === 'art' ? `<div class="rv-q" dir="ltr"><span class="blank">___</span> ${rvEsc(q.w.de.slice(q.ans.length + 1))}</div>`
    : q.type === 'ar2de' ? `<div class="rv-q ar">${rvEsc(q.w.ar)}</div>`
    : `<div class="rv-q" dir="ltr"><span>${rvEsc(q.w.de)}</span><button class="rv-spk" onclick="vibe(); rvSpeak()" aria-label="استمع">${RV_SPK}</button><button type="button" class="slowbtn" style="min-height:40px;padding:0 11px" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(rvSpeak)">🐢</button></div>`;
  document.getElementById('rv-body').innerHTML = rvDots() + qHtml
    + `<div class="qopts">${q.opts.map((o, k) => `<button class="qo" dir="${q.type === 'de2ar' ? 'rtl' : 'ltr'}" onclick="rvAnswer(this, ${k})">${rvEsc(o)}</button>`).join('')}</div><div class="qfb" id="rv-fb"></div>`
    + `<button class="ava-sheet-close" onclick="vibe(); rvClose()">كمّل بعدين</button>`;
}
function rvAnswer(btn, k) {
  const q = _rv && _rv.qs[_rv.i];
  if(!q || q.done) return;
  q.done = true;
  const opts = [...document.querySelectorAll('#rv-body .qo')], fb = document.getElementById('rv-fb'), ok = q.opts[k] === q.ans;
  opts.forEach(b => b.style.pointerEvents = 'none');
  _rv.res[_rv.i] = ok;
  updateStats(q.w.de, ok);
  // In the other question types the word's speech gives the answer away, so it is
  // spoken after the avatar's feedback — chained, not cut off by it
  const wordAfter = () => { if(q.type !== 'de2ar' && soundEnabled) spkWord(q.w); };
  let spokeFb = false;
  if(ok) {
    playSfx('cor'); vibe(30); btn.classList.add('flash-green');
    _rv.score++; xp += 10; updateXPUI(); showFloatingXP(btn);
    lrnW.add(q.w.de); revW.delete(q.w.de);
    fb.style.color = 'var(--ok-text)'; fb.textContent = sh(msgs)[0];
    spokeFb = rvSay(`${sh(B_OK)[0]}<small>السؤال ${_rv.i + 1} من ${_rv.qs.length}</small>`, 'cheer', { onend: wordAfter });
  } else {
    playSfx('wrg'); vibe([30, 50, 30]); btn.classList.add('shake', 'wrg');
    opts.forEach((b, j) => { if(q.opts[j] === q.ans) b.classList.add('flash-green'); });
    revW.add(q.w.de); lrnW.delete(q.w.de);
    fb.style.color = 'var(--bad-text)'; fb.textContent = '❌ الصح: ' + q.ans;
    spokeFb = rvSay(`${sh(B_BAD)[0]}<small>السؤال ${_rv.i + 1} من ${_rv.qs.length}</small>`, 'sad', { onend: wordAfter });
  }
  saveState();
  setTimeout(rvNext, (ok ? 1200 : 2000) + (spokeFb ? 1000 : 0)); // leave room for the feedback + the word
}
function rvEnd() {
  const n = _rv.qs.length, s = _rv.score, pct = Math.round(s / n * 100);
  hist.push({ d: new Date().toLocaleDateString('ar'), ts: Date.now(), c: n, s: pct, type: 'avatar_review', score: s, total: n });
  saveState();
  tzTrack('avatar_review_complete', { questions: n, score_pct: pct });
  rvSay(`${s === n ? 'برافو عليك! جاوبت كله صح 🎉' : s * 2 >= n ? 'حلو أوي! 👏' : 'ولا يهمك! 💪'}<small>${s === n ? 'نشوفك المرة الجاية 👋' : 'الكلمات اللي غلطت فيها راحت للمراجعة'}</small>`, s * 2 >= n ? 'cheer' : 'thumb');
  rvFinalBody();
  tzRefreshScreen();
}
function rvFinalBody() {
  const n = _rv.qs.length, s = _rv.score;
  document.getElementById('rv-body').innerHTML = rvDots() + `<div class="rv-score">${s} / ${n}<small dir="ltr">+${s * 10} XP 🔥</small></div><button class="wlc-btn" onclick="vibe(); rvClose()">يلا نكمل</button>`;
}
// Sampled word prompts (~5/session) live in "ذاكر القسم" as trigger
// selection (study.js, 18-point spec point 1) — not in this review sheet.
// اشرحلي from the review sheet opens the same explainStage component as
// grammar and study: the avatar walks to centre and says the current line
// from recorded clips only (no speechSynthesis in the avatar path).
function rvExplain() {
  if(!_rvBubbleText) return;
  const text = _rvBubbleText;
  explainStageOpen({
    bubbleText: text,
    pose: 'wave',
    speak: (fig, done) => avaSpeak(text, { fig, onend: done }),
  });
}
function rvClose() {
  const el = document.getElementById('rv-sheet');
  if(el) el.classList.remove('on');
  // Closed midway: wrong answers already moved words to the review list, so log
  // the partial session — otherwise the mistakes list grows while history
  // (and accuracy) pretends the session never happened. A finished review
  // already logged itself in rvEnd, so only log while questions remain.
  if(_rv && _rv.i >= 0 && _rv.i < _rv.qs.length) {
    const answered = _rv.res.filter(r => r !== undefined).length;
    if(answered > 0) {
      const s = _rv.res.filter(Boolean).length, pct = Math.round(s / answered * 100);
      hist.push({ d: new Date().toLocaleDateString('ar'), ts: Date.now(), c: answered, s: pct, type: 'avatar_review', score: s, total: answered });
      saveState();
    }
  }
  if(_rv && _rv.i >= 0) tzRefreshScreen(); // If it is closed midway, the answers are already saved
  _rv = null;
  // Point 10: a held (autoplay-refused) greeting must survive the sheet
  // closing and be spoken on/after the closing tap — keepPending revives it
  // across avaStop's generation bump instead of cancelling it.
  avaStop(document.getElementById('rv-fig'), { keepPending: true });
  // Next opening must walk in again: clear aa-in/aa-enter (point 2). This
  // only touches classes; a playing/held greeting keeps its audio (point 3).
  if(window.avaAnim) avaAnim.reset(document.getElementById('rv-fig'));
}
window.addEventListener('load', () => setTimeout(rvMaybeStart, 1200));
// And coming back after a long absence (the app was in the background) counts as a new launch
document.addEventListener('visibilitychange', () => {
  if(document.visibilityState === 'hidden') _rvHiddenAt = Date.now();
  else if(_rvHiddenAt && Date.now() - _rvHiddenAt >= 30 * 60 * 1000) { _rvHiddenAt = 0; setTimeout(rvMaybeStart, 800); }
});
document.addEventListener('keydown', e => {
  const el = document.getElementById('rv-sheet');
  if(!el || !el.classList.contains('on')) return;
  if(e.key === 'Escape') { rvClose(); return; }
  const n = parseInt(e.key, 10), opts = document.querySelectorAll('#rv-body .qo');
  if(n >= 1 && n <= opts.length) { e.preventDefault(); opts[n - 1].click(); }
});
