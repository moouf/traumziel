// Speech recognition for the "say the word" questions, with the shared microphone button.

// ── Levenshtein for fuzzy speech matching ──
function levenshtein(a, b) {
  const m=a.length,n=b.length;
  const dp=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===0?j:j===0?i:0));
  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++) dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
  return dp[m][n];
}
// Comparable form of a spoken or written answer, for any alphabet: lower case in the course's language,
// no punctuation, and no spaces in Japanese (the recogniser and the book space words differently)
function speechNorm(t) {
  let s = String(t || '').normalize('NFC').toLocaleLowerCase(COURSE.speechLang).replace(/[\p{P}\p{S}]+/gu, ' ');
  s = s.replace(/\s+/g, COURSE.id === 'ja' ? '' : ' ');
  return s.trim();
}
function supportsSpeechRecognition() {
  return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
}
// ── Unified Speech Engine ──
// Handles: mobile silences, onnomatch, onerror codes, iOS quirks, timeout
function _runSpeech(targetDe, onSuccess, onFail) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { onFail('no-api'); return; }

  const r = new SR();
  r.lang = COURSE.speechLang;
  r.interimResults = false;
  r.maxAlternatives = 5;
  r.continuous = false;

  let resultFired = false;
  let ended = false;

  // Auto-timeout: if phone gives no result within 8s → fallback
  const timeout = setTimeout(() => {
    if (!resultFired) {
      resultFired = true; // stops onend from calling onFail again after the abort
      try { r.abort(); } catch(e) {}
      if (!ended) onFail('timeout');
    }
  }, 8000);

  let answered = false;
  r.onresult = (e) => {
    // One recording = one answer. Chrome can keep the mic open and send more
    // results after the first (even hearing the app's own praise): take the
    // first, then close the mic.
    if (answered) return;
    answered = true;
    resultFired = true;
    clearTimeout(timeout);
    try { r.abort(); } catch(err) {}
    const transcripts = Array.from(e.results[0]).map(a => speechNorm(a.transcript)).filter(t => t.length > 0);
    if (!transcripts.length) { onFail('no-result'); return; }
    // The word as written, and for Japanese also its kana reading (the recogniser may answer in either)
    const w = fullWordPool().find(x => x.de === targetDe);
    const targets = [targetDe, w && w.rd].filter(Boolean).map(speechNorm).filter(t => t.length > 0);
    const isOk = targets.length > 0 && transcripts.some(said => targets.some(target =>
      target === said ||
      (said.length >= Math.ceil(target.length * 0.6) && target.includes(said)) ||
      said.includes(target) ||
      levenshtein(said, target) <= Math.ceil(target.length * 0.38)
    ));
    const bestSaid = transcripts[0] || '';
    onSuccess(isOk, bestSaid);
  };

  r.onnomatch = () => {
    clearTimeout(timeout);
    if (!resultFired) { resultFired = true; onFail('nomatch'); }
  };

  r.onerror = (e) => {
    clearTimeout(timeout);
    if (answered) return; // the abort after the answer is not a failure
    resultFired = true; // prevent double-fire
    const fatal = ['not-allowed', 'service-not-available', 'audio-capture'];
    if (fatal.includes(e.error)) {
      onFail(e.error); // permanent failure → show fallback immediately
    } else {
      onFail(e.error); // network / no-speech etc → show fallback
    }
  };

  r.onend = () => {
    ended = true;
    clearTimeout(timeout);
    if (!resultFired) onFail('no-result');
  };

  try {
    r.start();
  } catch(e) {
    clearTimeout(timeout);
    onFail('start-failed');
  }
}
// ── Shared mic button helpers ──
const MIC_ICON = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>`;
const STOP_ICON = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>`;
function _setMicBtnRecording(btn, isRecording) {
  if (!btn) return;
  if (isRecording) {
    btn.classList.add('recording');
    btn.innerHTML = STOP_ICON + ' بيسجل...';
  } else {
    btn.classList.remove('recording');
    btn.innerHTML = MIC_ICON + ' اضغط وتكلم 🎤';
  }
}
function _makeSelfAssessHtml(quizKey, idx, targetDe, targetAr, context) {
  // context = 'bq' or 'quiz'
  if (context === 'bq') {
    const de = targetDe.replace(/'/g, "\\'");
    const ar = targetAr.replace(/'/g, "\\'");
    return `
      <div style="background:var(--tint-yellow);border:1px solid #ffc107;border-radius:14px;padding:14px;margin:10px 0;text-align:center">
        <div style="font-size:12px;font-weight:800;color:var(--warn-text);margin-bottom:8px">🎤 قيّم نطقك بنفسك</div>
        <div style="font-size:22px;font-weight:900;color:var(--text-primary);direction:ltr;margin-bottom:12px">${targetDe}</div>
        <div style="display:flex;gap:10px;justify-content:center">
          <button class="btn btn-grn" style="flex:1;max-width:120px;font-size:14px;padding:12px" onclick="vibe();_completeBqSpeak('${quizKey}',${idx},true,'${de}','${ar}','${de}')">✅ قلته صح</button>
          <button class="btn btn-red" style="flex:1;max-width:120px;font-size:14px;padding:12px" onclick="vibe();_completeBqSpeak('${quizKey}',${idx},false,'${de}','${ar}','غلط')">❌ مش تمام</button>
        </div>
      </div>`;
  } else {
    const de = targetDe.replace(/'/g, "\\'");
    const ar = targetAr.replace(/'/g, "\\'");
    return `
      <div style="background:var(--tint-yellow);border:1px solid #ffc107;border-radius:14px;padding:14px;margin:10px 0;text-align:center">
        <div style="font-size:12px;font-weight:800;color:var(--warn-text);margin-bottom:8px">🎤 قيّم نطقك بنفسك</div>
        <div style="font-size:22px;font-weight:900;color:var(--text-primary);direction:ltr;margin-bottom:12px">${targetDe}</div>
        <div style="display:flex;gap:10px;justify-content:center">
          <button class="btn btn-grn" style="flex:1;max-width:120px;font-size:14px;padding:12px" onclick="vibe();_completeQuizSpeak(true,'${de}','${ar}','${de}')">✅ قلته صح</button>
          <button class="btn btn-red" style="flex:1;max-width:120px;font-size:14px;padding:12px" onclick="vibe();_completeQuizSpeak(false,'${de}','${ar}','غلط')">❌ مش تمام</button>
        </div>
      </div>`;
  }
}
