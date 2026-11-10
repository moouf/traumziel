// لو المتصفح (زي بعض متصفحات التطبيقات) مافيهوش نطق، التطبيق كان بيقف كله — بديل صامت
if(!window.speechSynthesis) {
  window.speechSynthesis = { speak:function(){}, cancel:function(){}, pause:function(){}, resume:function(){}, getVoices:function(){ return []; }, speaking:false, onvoiceschanged:null };
}
if(!window.SpeechSynthesisUtterance) { window.SpeechSynthesisUtterance = function(t){ this.text = t; }; }

var bq3Answered = {}, bq3Step = 0;


// ────────────────────────────────────────────
// STATE
// ────────────────────────────────────────────
let selW = new Set(), curCat = "الكل";
let currentCatSource = 'lesson1';
let lastCatsScreen = 's-lesson-cats';
function catProgress(arr, key) {
  const words = arr.filter(w => w.cat === key);
  const learned = words.filter(w => lrnW.has(w.de)).length;
  return { n: words.length, learned: learned, pct: words.length ? Math.round(learned / words.length * 100) : 0 };
}
// كل شاشة جديدة تتفتح من أولها — قبل كده كانت بتفتح عند مكان السكرول القديم
function _resetScroll(id) {
  const el = document.getElementById(id);
  const sc = el && (el.classList.contains('sc') ? el : el.closest('.sc'));
  if(!sc) return;
  sc.querySelectorAll('*').forEach(e => { if(e.scrollTop) e.scrollTop = 0; });
}
// عدد الكلمات بالعربي: كلمة / كلمتين / 3 كلمات / 11 كلمة
function wordsAr(n) { return n === 1 ? 'كلمة واحدة' : n === 2 ? 'كلمتين' : (n >= 3 && n <= 10) ? n + ' كلمات' : n + ' كلمة'; }
function getActiveW()    { return currentCatSource==='lesson2'?W2:currentCatSource==='lesson3'?W3:currentCatSource==='lesson4'?W4:currentCatSource==='lesson5'?W5:currentCatSource==='lesson6'?W6:currentCatSource==='lesson7'?W7:currentCatSource==='lesson8'?W8:currentCatSource==='lesson9'?W9:currentCatSource==='lesson10'?W10:currentCatSource==='lesson11'?W11:currentCatSource==='lesson12'?W12:W; }
function getActiveCATS() { return currentCatSource==='lesson2'?CATS2:currentCatSource==='lesson3'?CATS3:currentCatSource==='lesson4'?CATS4:currentCatSource==='lesson5'?CATS5:currentCatSource==='lesson6'?CATS6:currentCatSource==='lesson7'?CATS7:currentCatSource==='lesson8'?CATS8:currentCatSource==='lesson9'?CATS9:currentCatSource==='lesson10'?CATS10:currentCatSource==='lesson11'?CATS11:currentCatSource==='lesson12'?CATS12:CATS; }
function getAllCATS()     { return [...CATS,...CATS2,...CATS3,...CATS4,...CATS5,...CATS6,...CATS7,...CATS8,...CATS9,...CATS10,...CATS11,...CATS12]; }
let revW = new Set(), lrnW = new Set(), hist = [];
let selRevW = new Set(), wordStats = {}, xp = 0, soundEnabled = true, themeMode = 'light';
let sesW = [], si = 0, sesType = 'new';

const appState = {
  sessionType: null,
  entryPoint: null,
  hasMistakes: false,
  currentLesson: 1,
  currentCategoryIndex: 0
};
let quizW = [], qi = 0, qs = 0, qBad = [], quizSkips = 0;
let revTab = 'wrong', flipTimer = null, audioDelayTimer = null;
let userName = '', quizInserted = new Set();
let userAvatar = -1; // رقم الأفتار (0-5) أو -1 لو ما اختارش
let sessionXP = 0, sessionNewLearned = 0, sessionMovedToRev = 0;
// spell state
let spellShuffled = [], tileHistory = [], spellCurrentWord = '';
let currentCatKey = null, currentSpkWord = '', currentSpkObj = null;
window.inQuiz = false;

// bq state
let bqAnswered = {};
let bqStep = 0;

// bq2 state
let bq2Answered = {};
let bq2Step = 0;

function startBookQuiz2() {
  bq2Step = Object.keys(bq2Answered).length < BOOK_QUIZ2.length ? Object.keys(bq2Answered).length : 0;
  renderBookQuiz2();
  goTo('s-bookquiz2');
}

function renderBookQuiz2() {
  const total = BOOK_QUIZ2.length;
  if(Object.keys(bq2Answered).length === total) { showBq2FinalScore(); return; }
  while(bq2Step < total && bq2Answered[bq2Step] !== undefined) bq2Step++;
  if(bq2Step >= total) { showBq2FinalScore(); return; }
  renderBq2Step(bq2Step);
}

function renderBq2Step(idx) {
  const total = BOOK_QUIZ2.length;
  const q = BOOK_QUIZ2[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq2-progfill').style.width = pct + '%';
  document.getElementById('bq2-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq2-next-btn').style.display = 'none';
  const answered = bq2Answered[idx] !== undefined;
  const ans = bq2Answered[idx];
  // SPELL type
  if(q.type === 'spell') {
    renderBqSpell(idx, q, 'bq2-body', 'bq2-next-btn', 'bq2');
    return;
  }
  // SPEAK type
  if(q.type === 'speak') {
    renderBqSpeak(idx, q, 'bq2-body', 'bq2-next-btn', 'bq2');
    return;
  }

  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq2(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq2-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${getQTypeName(q.type)}</div>
    <div class="bq-q">${formatQText(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq2-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq2(idx, chosen, correct, btn) {
  if(bq2Answered[idx] !== undefined) return;
  bq2Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq2Step(idx);
}

function nextBookQ2() {
  const total = BOOK_QUIZ2.length;
  bq2Step++;
  if(bq2Step >= total) showBq2FinalScore();
  else { renderBq2Step(bq2Step); _resetScroll('bq2-body'); }
}

function showBq2FinalScore() {
  const total = BOOK_QUIZ2.length;
  const correct = Object.entries(bq2Answered).filter(([i,a])=>a===bqCorrectAnswer(BOOK_QUIZ2,i)).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq2-progfill').style.width = '100%';
  document.getElementById('bq2-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq2-next-btn').style.display = 'none';
  document.getElementById('bq2-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq2Answered={};bq2Step=0;saveState();renderBookQuiz2()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}

function startBookQuiz3() {
  bq3Step = Object.keys(bq3Answered).length < BOOK_QUIZ3.length ? Object.keys(bq3Answered).length : 0;
  renderBookQuiz3();
  goTo('s-bookquiz3');
}

function renderBookQuiz3() {
  const total = BOOK_QUIZ3.length;
  if(Object.keys(bq3Answered).length === total) { showBq3FinalScore(); return; }
  while(bq3Step < total && bq3Answered[bq3Step] !== undefined) bq3Step++;
  if(bq3Step >= total) { showBq3FinalScore(); return; }
  renderBq3Step(bq3Step);
}

function renderBq3Step(idx) {
  const total = BOOK_QUIZ3.length;
  const q = BOOK_QUIZ3[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq3-progfill').style.width = pct + '%';
  document.getElementById('bq3-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq3-next-btn').style.display = 'none';
  const answered = bq3Answered[idx] !== undefined;
  const ans = bq3Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq3(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq3-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq3-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq3(idx, chosen, correct, btn) {
  if(bq3Answered[idx] !== undefined) return;
  bq3Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq3Step(idx);
}

function nextBookQ3() {
  const total = BOOK_QUIZ3.length;
  bq3Step++;
  if(bq3Step >= total) showBq3FinalScore();
  else { renderBq3Step(bq3Step); _resetScroll('bq3-body'); }
}

function showBq3FinalScore() {
  const total = BOOK_QUIZ3.length;
  const correct = Object.entries(bq3Answered).filter(([i,a])=>a===BOOK_QUIZ3[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq3-progfill').style.width = '100%';
  document.getElementById('bq3-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq3-next-btn').style.display = 'none';
  document.getElementById('bq3-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq3Answered={};bq3Step=0;saveState();renderBookQuiz3()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}


// ARTIKEL CHALLENGE STATE
let artW = [], artQi = 0, artQs = 0, artBad = [], artAnswered = 0;
let currentStreak = 0, mistakesInARow = 0;
let lastSeenArtWords = [];

window.onpopstate = function() { if(window.inQuiz) history.pushState(null,"",location.href); };

// ────────────────────────────────────────────
// AUDIO
// ────────────────────────────────────────────
let audioCtx = null;
function initAudio() { if(!audioCtx) audioCtx = new (window.AudioContext||window.webkitAudioContext)(); }
function playSfx(type) {
  if(!soundEnabled) return;
  initAudio();
  if(audioCtx.state==='suspended') audioCtx.resume();
  const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
  osc.connect(gain); gain.connect(audioCtx.destination);
  if(type==='cor'){
    osc.type='sine'; osc.frequency.setValueAtTime(600,audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200,audioCtx.currentTime+0.1);
    gain.gain.setValueAtTime(0.1,audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01,audioCtx.currentTime+0.1);
    osc.start(); osc.stop(audioCtx.currentTime+0.1);
  } else if (type==='streak') {
    osc.type='triangle'; osc.frequency.setValueAtTime(400,audioCtx.currentTime);
    osc.frequency.linearRampToValueAtTime(800,audioCtx.currentTime+0.2);
    gain.gain.setValueAtTime(0.1,audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01,audioCtx.currentTime+0.3);
    osc.start(); osc.stop(audioCtx.currentTime+0.3);
  } else {
    osc.type='sawtooth'; osc.frequency.setValueAtTime(200,audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100,audioCtx.currentTime+0.2);
    gain.gain.setValueAtTime(0.1,audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01,audioCtx.currentTime+0.2);
    osc.start(); osc.stop(audioCtx.currentTime+0.2);
  }
}
// ────────────────────────────────────────────
// IMPROVED TTS SYSTEM
// ────────────────────────────────────────────
let _ttsVoice = null;
function _getBestGermanVoice() {
  const voices = window.speechSynthesis.getVoices();
  if(!voices.length) return null;
  const priorities = [
    'Google Deutsch','Microsoft Katja','Microsoft Hedda','Microsoft Stefan',
    'Anna','Petra','Markus','Yannick','Eddy',
  ];
  for(const name of priorities) {
    const v = voices.find(v => v.name.includes(name));
    if(v) return v;
  }
  return voices.find(v => v.lang === 'de-DE') || voices.find(v => v.lang === 'de-AT') || voices.find(v => v.lang === 'de-CH') || voices.find(v => v.lang.startsWith('de')) || null;
}
function _initVoices() { _ttsVoice = _getBestGermanVoice(); }
if(window.speechSynthesis.onvoiceschanged !== undefined) {
  window.speechSynthesis.onvoiceschanged = _initVoices;
}
// Aggressive voice preloading — try many times early
[0,50,150,300,600,1000,1500,2500].forEach(function(ms){ setTimeout(_initVoices, ms); });

// Warm up the speech engine on first user interaction (fixes iOS/Safari delay)
var _ttsWarmed = false;
function _warmTTS() {
  if(_ttsWarmed) return;
  _ttsWarmed = true;
  try {
    _initVoices();
    var u = new SpeechSynthesisUtterance('');
    u.volume = 0;
    window.speechSynthesis.speak(u);
  } catch(e){}
}
['touchstart','mousedown','keydown'].forEach(function(ev){
  document.addEventListener(ev, _warmTTS, { once: true, passive: true });
});

// ── صوت Seraphina المتسجل: كل الكلام الألماني متسجل مرة واحدة في audio/ (tools/make_audio.mjs) ──
// لو المقطع مش متسجل أو مش عارف يتحمل: بيرجع لصوت الجهاز زي الأول. المقطع بيتحمل وقت ما يتطلب بس
function tzClipKey(t) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for(let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
var _clips = null, _clipSeq = 0, _clipUrl = '', _clipEl = null;
// زرار 🐢: نفس النطق أبطأ عشان اللي بيتعلم يستوعب الكلمة ويقولها (المتسجل بيتبطأ من غير ما الصوت يتغير)
const CLIP_SLOW = 0.65, DEVICE_SLOW = 0.55;
var _spkSlow = false;
// الشاشات اللي بتنطق أول كلمة وبعدين تفتح (الكروت والاختبارات): goTo مايقطعش الكلام اللي لسه بادئ
var _spkJustStarted = false;
function spkSlowly(fn) { _spkSlow = true; tzTrack('slow_listen'); try { fn(); } finally { _spkSlow = false; } }
const CLIP_SILENT = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQIAAAAAAA==';
function clipEl() { if(!_clipEl) _clipEl = new Audio(); return _clipEl; }
fetch('audio/index.json').then(r => r.ok ? r.json() : null).then(d => { if(d && d.v && Array.isArray(d.keys) && d.keys.length) _clips = { v: d.v, keys: new Set(d.keys) }; }).catch(() => {});
// الآيفون: من غير ده الصوت بيتكتم لما زرار الصامت يبقى مقفول
try { if(navigator.audioSession) navigator.audioSession.type = 'playback'; } catch(e) {}
// الموبايل بيسمح بالصوت من غير ضغطة بس بعد ما العنصر اشتغل مرة بضغطة.
// بنحاول مع كل لمسة لحد ما ينجح، لأن لمسة السكرول مابتتحسبش
var _clipUnlocked = false;
function clipUnlock() {
  if(_clipUnlocked) return;
  const el = clipEl();
  if(!el.paused) return;
  el.src = CLIP_SILENT;
  const p = el.play();
  if(p) p.then(() => { _clipUnlocked = true; if(el.src === CLIP_SILENT) el.pause(); }).catch(() => {});
}
['touchend','click','keydown'].forEach(ev => document.addEventListener(ev, clipUnlock, true));
// بيرجع false لو المقطع مش متسجل. ولو حصلت مشكلة وهو بيتحمل بينادي fallback
function tzClipPlay(text, onend, fallback) {
  if(!_clips) return false;
  const key = tzClipKey(text);
  if(!_clips.keys.has(key)) return false;
  const seq = ++_clipSeq, rate = _spkSlow ? CLIP_SLOW : 1, fail = () => { if(seq === _clipSeq && fallback) fallback(); };
  fetch('audio/' + _clips.v + '/' + key + '.mp3').then(r => { if(!r.ok) throw new Error('clip ' + r.status); return r.blob(); }).then(b => {
    if(seq !== _clipSeq) return;
    if(_clipUrl) URL.revokeObjectURL(_clipUrl);
    _clipUrl = URL.createObjectURL(b);
    const el = clipEl();
    el.onended = () => { if(seq === _clipSeq && onend) onend(); };
    el.onerror = fail;
    el.defaultPlaybackRate = rate; el.playbackRate = rate;
    el.preservesPitch = true;
    el.src = _clipUrl;
    return Promise.resolve(el.play()).then(() => { _clipUnlocked = true; });
  }).catch(fail);
  return true;
}
// أي مكان بيسكّت الصوت بيسكّت المقطع كمان
(function() {
  const cancel = window.speechSynthesis.cancel;
  window.speechSynthesis.cancel = function() {
    _clipSeq++;
    if(_clipEl && !_clipEl.paused) { try { _clipEl.pause(); } catch(e) {} }
    return cancel.apply(window.speechSynthesis, arguments);
  };
})();

// تنضيف النص قبل النطق: الرموز زي / و | و ... والإيموجي بيقراها الصوت بصوت عالي
function ttsClean(t) {
  return String(t)
    .replace(/\p{Extended_Pictographic}|\uFE0F/gu, '')
    .replace(/\s*\|\s*/g, '. ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\.\.\.|…/g, ', ')
    .replace(/\s*→\s*/g, ', ')
    .replace(/[()]/g, '')
    .replace(/[\[\]_*#]/g, ' ')
    .replace(/\s+([,.?!:])/g, '$1')
    .replace(/,(\s*,)+/g, ',')
    .replace(/,\s*([.?!:])/g, '$1')
    .replace(/^[\s,.:]+|[\s,]+$/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}
function spk(text, lang) {
  if(!text) return;
  text = ttsClean(text);
  if(!text) return;
  _spkJustStarted = true; Promise.resolve().then(() => { _spkJustStarted = false; });
  _warmTTS();
  try { window.speechSynthesis.cancel(); } catch(e){}
  const slow = _spkSlow;
  function _doSpeak() {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang || 'de-DE';
      u.rate = slow ? DEVICE_SLOW : 0.88;
      u.pitch = 1.0;
      if(!lang) {
        const v = _getBestGermanVoice() || _ttsVoice;
        if(v) u.voice = v;
      }
      window.speechSynthesis.speak(u);
    } catch(e){}
  }
  // If voices are not ready yet, wait briefly then speak
  function _viaDevice() {
    if(!window.speechSynthesis.getVoices().length) {
      setTimeout(function(){ _initVoices(); _doSpeak(); }, 120);
    } else {
      _doSpeak();
    }
  }
  if(lang || !tzClipPlay(text, null, _viaDevice)) _viaDevice();
}

// ── Global error suppressor for sandboxed iframe (localStorage SecurityError etc.) ──
window.addEventListener('error', function(e) {
  if(e.message && (e.message.includes('localStorage') || e.message.includes('SecurityError') || e.message.includes('Access is denied'))) {
    e.preventDefault(); return true;
  }
});
window.addEventListener('unhandledrejection', function(e) { e.preventDefault(); });

// Visibility fix — resume after tab switch
document.addEventListener('visibilitychange', () => {
  if(document.hidden) { try { window.speechSynthesis.cancel(); } catch(e){} }
});

// Phonetic chunks — speak example word (not the cluster text itself)
// because TTS reads "sch" as "s-c-h", but "Schule" → correct ش sound
const CHUNK_SET = new Set(['ch','sch','ei','ie','eu','äu','au','sp','st','ck','tz']);
function spkWord(w, useExample) {
  if(!w || !w.de) return;
  if(w.cat !== 'buchstaben') { spk(w.de); return; }
  // Extract the German part before " —" or " →"
  const part = w.de.split(/\s*[—→]\s*/)[0].trim();
  const isChunk = CHUNK_SET.has(part.toLowerCase()) || part.includes('(');
  if(isChunk || useExample) {
    // Speak the example word — it demonstrates the sound naturally
    spk(w.ex || part);
  } else {
    // Single letter — speak the letter name (A, B, Ä, ß, etc.)
    spk(part);
  }
}
function playCurrentAudio(isManualClick=false) { _playCurrentAudio(isManualClick); }
function _playCurrentAudio(isManualClick) {
  clearTimeout(audioDelayTimer);
  window.speechSynthesis.cancel();
  const cin = document.getElementById('cin');
  const isFlipped = cin&&cin.classList.contains('fl');
  const w = sesW[si]; if(!w) return;
  if(w.cat === 'buchstaben') {
    if(isFlipped) {
      // Back: speak the example word (demonstrates the sound in context)
      spk(w.ex || w.de);
    } else {
      // Front: speak the letter name / chunk via example
      spkWord(w, false);
    }
    return;
  }
  if(isFlipped) {
    if(isManualClick){ if(w.ex) spk(w.ex); else spk(w.de); }
    else { audioDelayTimer = setTimeout(()=>{ if(w.ex) spk(w.ex); else spk(w.de); },1000); }
  } else spk(w.de);
}

// ────────────────────────────────────────────
// STORAGE & HELPERS
// ────────────────────────────────────────────
function loadState() {
  try {
    userName = localStorage.getItem('de_userName')||'';
    userAvatar = parseInt(localStorage.getItem('de_avatar'), 10);
    userAvaCfg = JSON.parse(localStorage.getItem('de_ava_cfg') || 'null');
    if(userAvaCfg) userAvaCfg = avaFix(userAvaCfg);
    if(!((userAvatar >= 0 && userAvatar < AVATARS.length) || (userAvatar === AVA_CUSTOM && userAvaCfg))) userAvatar = -1;
    lrnW = new Set(JSON.parse(localStorage.getItem('de_lrnW')||'[]'));
    revW = new Set(JSON.parse(localStorage.getItem('de_revW')||'[]'));
    hist = JSON.parse(localStorage.getItem('de_hist')||'[]');
    wordStats = JSON.parse(localStorage.getItem('de_stats')||'{}');
    xp = Number(localStorage.getItem('de_xp')||0);
    let s = localStorage.getItem('de_sound');
    soundEnabled = s===null ? true : (s==='true');
    themeMode = localStorage.getItem('de_theme') || 'light';
    bqAnswered = JSON.parse(localStorage.getItem('de_bqa')||'{}');
    bq2Answered = JSON.parse(localStorage.getItem('de_bqa2')||'{}');
    bq3Answered = JSON.parse(localStorage.getItem('de_bqa3')||'{}');
    bq4Answered = JSON.parse(localStorage.getItem('de_bqa4')||'{}');
    bq5Answered = JSON.parse(localStorage.getItem('de_bqa5')||'{}');
    bq6Answered = JSON.parse(localStorage.getItem('de_bqa6')||'{}');
    bq7Answered = JSON.parse(localStorage.getItem('de_bqa7')||'{}');
    bq8Answered = JSON.parse(localStorage.getItem('de_bqa8')||'{}');
    bq9Answered = JSON.parse(localStorage.getItem('de_bqa9')||'{}');
    bq10Answered = JSON.parse(localStorage.getItem('de_bqa10')||'{}');
    bq11Answered = JSON.parse(localStorage.getItem('de_bqa11')||'{}');
    bq12Answered = JSON.parse(localStorage.getItem('de_bqa12')||'{}');
    feAnswered = JSON.parse(localStorage.getItem('de_fea')||'{}');
  } catch(e) {
    userName=''; userAvatar=-1; userAvaCfg=null; lrnW=new Set(); revW=new Set(); hist=[]; wordStats={}; xp=0; soundEnabled=true; themeMode='light'; bqAnswered={}; bq2Answered={}; bq3Answered={}; bq4Answered={}; bq5Answered={}; bq6Answered={}; bq7Answered={}; bq8Answered={}; bq9Answered={}; bq10Answered={}; bq11Answered={}; bq12Answered={}; feAnswered={};
  }
}
function saveState() {
  try {
    if(userName) localStorage.setItem('de_userName',userName);
    localStorage.setItem('de_avatar', String(userAvatar));
    if(userAvaCfg) localStorage.setItem('de_ava_cfg', JSON.stringify(userAvaCfg));
    localStorage.setItem('de_lrnW',JSON.stringify([...lrnW]));
    localStorage.setItem('de_revW',JSON.stringify([...revW]));
    localStorage.setItem('de_hist',JSON.stringify(hist));
    localStorage.setItem('de_stats',JSON.stringify(wordStats));
    localStorage.setItem('de_xp',xp);
    localStorage.setItem('de_sound',soundEnabled);
    localStorage.setItem('de_bqa',JSON.stringify(bqAnswered));
    localStorage.setItem('de_bqa2',JSON.stringify(bq2Answered));
    localStorage.setItem('de_bqa3',JSON.stringify(bq3Answered));
    localStorage.setItem('de_bqa4',JSON.stringify(bq4Answered));
    localStorage.setItem('de_bqa5',JSON.stringify(bq5Answered));
    localStorage.setItem('de_bqa6',JSON.stringify(bq6Answered));
    localStorage.setItem('de_bqa7',JSON.stringify(bq7Answered));
    localStorage.setItem('de_bqa8',JSON.stringify(bq8Answered));
    localStorage.setItem('de_bqa9',JSON.stringify(bq9Answered));
    localStorage.setItem('de_bqa10',JSON.stringify(bq10Answered));
    localStorage.setItem('de_bqa11',JSON.stringify(bq11Answered));
    localStorage.setItem('de_bqa12',JSON.stringify(bq12Answered));
    localStorage.setItem('de_fea',JSON.stringify(feAnswered));
    localStorage.setItem('de_theme', themeMode);
    if(!_tzApplying) {
      localStorage.setItem('de_updatedAt', String(Date.now()));
      if(window.TZCloud && TZCloud.user) TZCloud.schedulePush(); // مزامنة مع الحساب (بعد ثانيتين ونص)
    }
  } catch(e) { /* localStorage blocked in sandboxed iframe — data kept in memory */ }
}
async function clearMyData() {
  const u = window.TZCloud && TZCloud.user;
  if(!confirm(u ? 'متأكد إنك عايز تمسح كل تقدمك من الجهاز ومن حسابك وتبدأ من الصفر؟' : 'متأكد إنك عايز تمسح كل تقدمك وتبدأ من الصفر؟')) return;
  if(u) { try { await TZCloud.deleteData(); await TZCloud.signOut({skipPush: true}); } catch(e) {} }
  try { const a = localStorage.getItem('de_a2hs'), c = localStorage.getItem('de_cp_intro'); localStorage.clear(); if(a) localStorage.setItem('de_a2hs', a); if(c) localStorage.setItem('de_cp_intro', c); } catch(e) {} // الرسايل اللي بتظهر مرة واحدة ماترجعش تاني
  location.reload();
}
function toggleSound() {
  soundEnabled = !soundEnabled; saveState();
  document.getElementById('snd-lbl').textContent = soundEnabled?'مفعل':'مغلق';
  document.getElementById('snd-lbl').style.color = soundEnabled?'var(--ok-text)':'var(--bad-text)';
}
// تنضيف كلمات محفوظة من نسخ قديمة اتغير اسمها (زي "der Name, -n") — عشان العدّادات تبقى مظبوطة
function pruneStaleWords() {
  try {
    const keys = new Set(fullWordPool().map(w => w.de));
    let changed = false;
    [lrnW, revW].forEach(set => [...set].forEach(k => { if(!keys.has(k)) { set.delete(k); changed = true; } }));
    if(changed) saveState();
  } catch(e) {}
}
function applyTheme() {
  document.documentElement.setAttribute('data-theme', themeMode==='dark' ? 'dark' : 'light');
  const mc = document.querySelector('meta[name="theme-color"]');
  if(mc) mc.setAttribute('content', themeMode==='dark' ? '#000000' : '#eef2ff');
  _syncWelcomeThemeBtn();
  const lbl = document.getElementById('theme-lbl');
  const ico = document.getElementById('theme-ico');
  if(lbl){ lbl.textContent = themeMode==='dark' ? 'ليلي' : 'نهاري'; lbl.style.color = themeMode==='dark' ? '#818cf8' : '#6366f1'; }
  if(ico){ ico.innerHTML = themeMode==='dark'
    ? '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>'
    : '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>'; }
}
function _syncWelcomeThemeBtn() {
  const b = document.getElementById('wlc-theme'), i = document.getElementById('wlc-theme-ico');
  if(!b || !i) return;
  const dark = themeMode === 'dark';
  i.innerHTML = dark
    ? '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>'
    : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  b.setAttribute('aria-label', dark ? 'فعّل الوضع النهاري' : 'فعّل الوضع الليلي');
}
function toggleTheme() {
  themeMode = themeMode==='dark' ? 'light' : 'dark';
  saveState(); applyTheme();
}
function vibe(dur=30) { if(navigator.vibrate) navigator.vibrate(dur); }
function sh(a) { return [...a].sort(()=>Math.random()-.5); }
function triggerAnim(id) {
  const el=document.getElementById(id);
  if(el){ el.classList.remove('fade-up'); void el.offsetWidth; el.classList.add('fade-up'); }
}
function getDifficulty(de) {
  let st=wordStats[de];
  if(!st||(st.c===0&&st.w===0)) return {lbl:'جديدة',cls:'bdg-p',hint:'كلمة جديدة، ركز فيها! 👀'};
  if(st.w>st.c) return {lbl:'صعبة 🔴',cls:'bdg-r',hint:'دي كلمة محتاجة تركيز 👀'};
  if(st.c>st.w) return {lbl:'متعلم 🟢',cls:'bdg-g',hint:'أنت ممتاز فيها 💪'};
  return {lbl:'متوسطة 🟡',cls:'bdg-y',hint:'قربت تتقنها، استمر! 🔥'};
}
function getMastery(de) {
  let st=wordStats[de];
  if(!st||(st.c===0&&st.w===0)) return 0;
  return Math.round((st.c/(st.c+st.w))*100);
}
function updateStats(de, isCorrect) {
  if(!wordStats[de]) wordStats[de]={c:0,w:0};
  if(isCorrect) wordStats[de].c++; else wordStats[de].w++;
  wordStats[de].lastSeen=Date.now();
  if(wordStats[de].w>=2&&!revW.has(de)) {
    revW.add(de);
    if(lrnW.has(de)){lrnW.delete(de);sessionMovedToRev++;}
  }
}
function getStreak() {
  if(!hist||!hist.length) return 0;
  // بنعدّ بالأيام في التقويم (مش بـ 24 ساعة) عشان تغيير الساعة الصيفي/الشتوي ميكسرش الـ streak
  const dayKey = d => d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();
  const days = new Set(hist.filter(h=>h.ts).map(h=>dayKey(new Date(h.ts))));
  const d = new Date(); d.setHours(12,0,0,0);
  if(!days.has(dayKey(d))) { d.setDate(d.getDate()-1); if(!days.has(dayKey(d))) return 0; }
  let streak = 0;
  while(days.has(dayKey(d))) { streak++; d.setDate(d.getDate()-1); }
  return streak;
}
function updateXPUI() {
  const pXp = document.getElementById('prof-xp-val');
  if(pXp) pXp.textContent = xp;
}
function showFloatingXP(btn, amount=10) {
  const el=document.createElement('div'); el.className='floating-xp'; el.textContent=`+${amount} XP 🔥`;
  const rect=btn.getBoundingClientRect();
  el.style.left=(rect.left+rect.width/2-30)+'px';
  el.style.top=(rect.top-20)+'px';
  document.body.appendChild(el); setTimeout(()=>el.remove(),1000);
}
function shWeighted(arr) {
  return sh([...arr]).sort((a,b)=>((wordStats[b.de]?.w||0)-(wordStats[b.de]?.c||0))-((wordStats[a.de]?.w||0)-(wordStats[a.de]?.c||0)));
}
const msgs = ["ممتاز 🔥","كده تمام 👌","شغل عالي جداً 🚀","أسطورة! 💪","استمر يا بطل 🏆"];

// ────────────────────────────────────────────
// NAVIGATION
// ────────────────────────────────────────────
var _curScreen = null;
function goTo(id) {
  if(window.inQuiz && id!=='s-quiz' && id!=='s-artikel-challenge') return;
  const _from = _curScreen; _curScreen = id;
  if(id !== _from) tzTrack('screen_view', Object.assign({ firebase_screen: id.replace(/^s-/, ''), firebase_screen_class: 'app' },
    id === 's-catdetail' ? { category: String(currentCatKey || ''), lesson_source: String(currentCatSource || '') } : {}));
  if(['s-home','s-browse','s-review','s-lesson'].includes(id)) _lessonBack = 's-lesson';
  clearTimeout(audioDelayTimer);
  if(!_spkJustStarted) window.speechSynthesis.cancel();
  document.querySelectorAll('.sc').forEach(s=>s.classList.remove('on'));
  document.querySelectorAll('#main-nav .bi').forEach(b=>b.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  const nav=document.getElementById('main-nav');
  
  const hideNav=['s-study','s-quiz','s-artikel-challenge','s-lesson','s-lesson-cats','s-lesson2-cats','s-lesson3-cats','s-lesson4-cats','s-lesson5-cats','s-lesson6-cats','s-lesson7-cats','s-lesson8-cats','s-lesson9-cats','s-lesson10-cats','s-lesson11-cats','s-lesson12-cats','s-lesson-placeholder','s-catdetail','s-bookquiz','s-bookquiz2','s-bookquiz3','s-bookquiz4','s-bookquiz5','s-bookquiz6','s-bookquiz7','s-bookquiz8','s-bookquiz9','s-bookquiz10','s-bookquiz11','s-bookquiz12','s-rd','s-rd-menu','s-rd2-menu','s-rd3-menu','s-rd4-menu','s-rd5-menu','s-rd6-menu','s-rd7-menu','s-rd8-menu','s-rd9-menu','s-rd10-menu','s-rd11-menu','s-rd12-menu','s-grammar','s-grammar-list','s-grammar2-list','s-grammar3-list','s-grammar4-list','s-grammar5-list','s-grammar6-list','s-grammar7-list','s-grammar8-list','s-grammar9-list','s-grammar10-list','s-grammar11-list','s-grammar12-list','s-grammar-quiz','s-final-exam-intro','s-final-exam','s-summary-cats','s-summary-detail'];
  nav.style.display = hideNav.includes(id)?'none':'flex';

  if(id==='s-home'){refreshHome();document.querySelectorAll('#main-nav .bi')[0].classList.add('on');}
  if(id==='s-browse'){renderBrowse();document.querySelectorAll('#main-nav .bi')[1].classList.add('on');}
  if(id==='s-review'){renderRevTab();document.querySelectorAll('#main-nav .bi')[2].classList.add('on');}
  if(id==='s-profile'){renderProf();document.getElementById('snd-lbl').textContent=soundEnabled?'مفعل':'مغلق';document.getElementById('snd-lbl').style.color=soundEnabled?'var(--ok-text)':'var(--bad-text)';document.querySelectorAll('#main-nav .bi')[4].classList.add('on');}
  if(id==='s-compete'){cpRender();document.querySelectorAll('#main-nav .bi')[3].classList.add('on');}
  
  if(id==='s-lesson') renderLessonsList();
  if(id==='s-lesson-cats') renderLessonCats();
  const _lm = /^s-lesson(\d+)-cats$/.exec(id);
  const _ln = id === 's-lesson-cats' ? 1 : (_lm ? +_lm[1] : 0);
  if(_ln) { try { localStorage.setItem('de_last_lesson', _ln); } catch(e) {} }
  if(_lm && typeof window['renderLesson'+_lm[1]+'Cats'] === 'function') window['renderLesson'+_lm[1]+'Cats']();
  if((id==='s-grammar' && _from!=='s-grammar-quiz') || id==='s-summary-detail' || id==='s-rd') _resetScroll(id);
  if(id==='s-grammar') { const _qb = document.getElementById('gr-quiz-btn'); if(_qb) _qb.parentElement.style.display = (grCurrent && grCurrent.quiz && grCurrent.quiz.length) ? '' : 'none'; }
  if(id==='s-bookquiz') { bqStep = Object.keys(bqAnswered).length < BOOK_QUIZ.length ? Object.keys(bqAnswered).length : 0; renderBookQuiz(); }
}

// ────────────────────────────────────────────
// HOME & LESSON VIEWS 
// ────────────────────────────────────────────
function getGermanGreeting() {
  const h = new Date().getHours();
  if(h >= 5  && h < 12) return 'Guten Morgen';   // 5–11
  if(h >= 12 && h < 18) return 'Guten Tag';       // 12–17
  if(h >= 18 && h < 22) return 'Guten Abend';     // 18–21
  return 'Gute Nacht';                             // 22–4
}
// ── الشاشة الرئيسية ──
let _hmLesson = 1, _hmAllDone = false, _hmWord = null;
function _hmLessonProg(n) {
  const arr = [W,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12][n - 1] || [];
  const l = arr.filter(w => lrnW.has(w.de)).length;
  return { n: arr.length, l: l, p: arr.length ? Math.round(l / arr.length * 100) : 0, done: arr.length > 0 && l >= arr.length };
}
// يفتح شاشة من الرئيسية وزرار الرجوع فيها يرجع للرئيسية
function hmGo(id) {
  _lessonBack = 's-home';
  const hb = document.querySelector('#s-home .home-body'); _profScroll = hb ? hb.scrollTop : 0;
  if(id === 's-summary-cats') renderSummaryCats();
  goTo(id);
}
function hmContinue() {
  if(_hmAllDone) { hmGo('s-final-exam-intro'); return; }
  openLesson(_hmLesson, 's-home');
}
function hmSpeakWord(example) {
  if(!_hmWord) return;
  tzTrack('word_of_day_listen', { part: example ? 'example' : 'word' });
  spk(example ? _hmWord.ex : _hmWord.de);
}
function refreshHome() {
  const $ = id => document.getElementById(id);
  const greeting = getGermanGreeting();
  $('home-greet').textContent = greeting;
  $('home-name').textContent = userName || 'أهلاً بيك';
  paintAva($('home-ava'));
  const streak = getStreak();
  const _days = n => `${n} ${n===0||(n>=3&&n<=10)?'أيام':'يوم'}`;
  let msg = "واصل مذاكرتك الألمانية بقوة";
  if(streak>0&&streak%7!==0) msg=`استمر! قربت توصل لـ ${_days((Math.floor(streak/7)+1)*7)}`;
  if(streak>0&&streak%7===0) msg=`بطل! حققت ${_days(streak)} ورا بعض`;
  $('home-sub').textContent = msg;
  hmRenderGoal();

  const pool = lessonWordPool();
  const learned = pool.filter(w => lrnW.has(w.de)).length;

  // كمّل من حيث وقفت: آخر درس فتحته لو لسه ما خلصش، وإلا أول درس لسه ما خلصش
  let last = 0; try { last = +localStorage.getItem('de_last_lesson') || 0; } catch(e) {}
  let n = 0, lbl = '';
  if(last >= 1 && last <= 12 && !_hmLessonProg(last).done) { n = last; lbl = 'كمّل من حيث وقفت'; }
  else { for(let i = 1; i <= 12; i++) if(!_hmLessonProg(i).done) { n = i; break; } lbl = (last || learned) ? 'الدرس الجاي' : 'ابدأ رحلتك'; }
  _hmAllDone = !n;
  if(_hmAllDone) {
    $('hm-hero-lbl').textContent = 'خلصت كل الدروس';
    $('hm-hero-ttl').textContent = 'برافو عليك!';
    $('hm-hero-sub').textContent = 'جرب امتحان تحديد المستوى';
    $('hm-hero-num').innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    $('hm-hero-bar').style.width = '100%';
    $('hm-hero-pct').textContent = '100%';
    $('hm-hero-btn-lbl').textContent = 'ادخل الامتحان';
  } else {
    _hmLesson = n;
    const p = _hmLessonProg(n);
    $('hm-hero-lbl').textContent = lbl;
    $('hm-hero-ttl').textContent = 'الدرس ' + n;
    $('hm-hero-sub').innerHTML = PD_LESSONS[n - 1][0] + ' · <span style="white-space:nowrap">' + p.l + ' من ' + p.n + ' كلمة</span>';
    $('hm-hero-num').textContent = n;
    $('hm-hero-bar').style.width = p.p + '%';
    $('hm-hero-pct').textContent = p.p + '%';
    $('hm-hero-btn-lbl').textContent = p.l ? 'كمّل المذاكرة' : 'ابدأ الدرس';
  }

  // كلمة النهارده (بتتغير كل يوم)
  const wp = pool.filter(w => w.cat !== 'buchstaben' && w.ex && w.exar && w.de.length <= 30 && !/[|👉]/.test(w.ex));
  const dayNum = Math.floor((Date.now() - new Date().getTimezoneOffset() * 60000) / 864e5);
  _hmWord = wp.length ? wp[(dayNum * 7919) % wp.length] : null;
  if(_hmWord) {
    const g = wordGender(_hmWord);
    $('hm-word-art').innerHTML = g ? `<span class="cd-art art-${g}">${g} — ${{der:'مذكر', die:'مؤنث', das:'محايد'}[g]}</span>` : '';
    $('hm-word-de').textContent = _hmWord.de;
    $('hm-word-ar').textContent = _hmWord.ar;
    $('hm-word-ex').textContent = _hmWord.ex;
    $('hm-word-exar').textContent = _hmWord.exar;
  }

  // ابدأ من هنا
  const allW = fullWordPool();
  const wrongN = allW.filter(w => revW.has(w.de)).length, lrnN = allW.filter(w => lrnW.has(w.de)).length;
  $('hc-wrong-sub').textContent = wrongN ? `${wordsAr(wrongN)} محتاجة مراجعة` : 'مفيش أخطاء — شغل جامد';
  $('hc-wrong').classList.toggle('off', !wrongN);
  $('hc-lrn-sub').textContent = lrnN ? `${wordsAr(lrnN)} اتعلمتها` : 'لسه ما اتعلمتش كلمات';
  $('hc-learned').classList.toggle('off', !lrnN);
  let lesDone = 0; for(let i = 1; i <= 12; i++) if(_hmLessonProg(i).done) lesDone++;
  $('hm-les-sub').textContent = lesDone ? `خلصت ${lesDone} من 12 درس` : '12 درس من الكتاب';
  updateXPUI();
}

// الدرس اللي المستخدم فيه دلوقتي (نفس "كمّل من حيث وقفت"): آخر درس فتحه لو لسه ما خلصش، وإلا أول درس لسه ما خلصش
// ── Daily goal ──
const GOAL_STEPS = [10, 20, 30, 50], GOAL_DEFAULT = 20, GOAL_RING_LEN = 2 * Math.PI * 18;
function todayKey() { const d = new Date(); return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); }
function todayWordCount() { // written by buddyCountWord
  try { const t = JSON.parse(localStorage.getItem('de_today') || 'null'); return t && t.d === todayKey() && Array.isArray(t.w) ? t.w.length : 0; } catch(e) { return 0; }
}
function dailyGoal() {
  let g = 0; try { g = +localStorage.getItem('de_goal'); } catch(e) {}
  return GOAL_STEPS.includes(g) ? g : GOAL_DEFAULT;
}
function hmGoalCycle() { // tap = next goal size
  const next = GOAL_STEPS[(GOAL_STEPS.indexOf(dailyGoal()) + 1) % GOAL_STEPS.length];
  try { localStorage.setItem('de_goal', String(next)); } catch(e) {}
  hmRenderGoal();
  tzToast('هدفك بقى ' + wordsAr(next) + ' في اليوم');
}
function hmRenderGoal() {
  const el = document.getElementById('hm-goal');
  if(!el) return;
  const $ = id => document.getElementById(id), n = todayWordCount(), goal = dailyGoal(), done = n >= goal, streak = getStreak();
  el.classList.toggle('done', done);
  el.setAttribute('aria-label', `هدف النهارده: ${n} من ${goal} كلمة. دوس عشان تغيّر الهدف`);
  $('hm-goal-arc').style.strokeDashoffset = String(GOAL_RING_LEN * (1 - Math.min(1, n / goal)));
  $('hm-goal-num').textContent = n;
  $('hm-goal-t').textContent = done ? 'خلصت هدف النهارده 🎯' : 'هدف النهارده';
  $('hm-goal-s').textContent = done ? `${wordsAr(n)} صح — عاش!` : n ? `${n} من ${wordsAr(goal)} — فاضل ${wordsAr(goal - n)}` : `جاوب صح على ${wordsAr(goal)}`;
  $('hm-goal-streak').hidden = streak < 1;
  $('hm-goal-streak-n').textContent = streak;
}
function hmCurrentLesson() {
  let last = 0; try { last = +localStorage.getItem('de_last_lesson') || 0; } catch(e) {}
  if(last >= 1 && last <= 12 && !_hmLessonProg(last).done) return last;
  for(let i = 1; i <= 12; i++) if(!_hmLessonProg(i).done) return i;
  return 0;
}
function renderLessonsList() {
  const container = document.getElementById('lessons-list-container');
  const here = hmCurrentLesson(); // الأفتار واقف عليه
  let html = '';
  // Per-lesson word lists; topic name and accent colour come from PD_LESSONS (single source of truth)
  const LESSON_WORDS = [W, W2, W3, W4, W5, W6, W7, W8, W9, W10, W11, W12];
  const ACCENT_TINT = { '#6366f1': '#e0e7ff', '#ec4899': '#fce7f3', '#10b981': '#d1fae5', '#0ea5e9': '#e0f2fe', '#f59e0b': '#fef3c7' };
  for(let i = 1; i <= LESSON_WORDS.length; i++) {
    const words = LESSON_WORDS[i - 1], [topic, color] = PD_LESSONS[i - 1];
    const totalW = words.length, learnedW = words.filter(w => lrnW.has(w.de)).length;
    const pct = totalW ? Math.round(learnedW / totalW * 100) : 0;
    const countText = `${topic} · ${totalW} كلمة`;
    const learnedText = `<span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${learnedW}/${totalW}</span>`;
    const iconBg = ACCENT_TINT[color] || '#f3f4f6', iconColor = color;
    html += `<div class="ls-cat-card${i === here ? ' here' : ''}" onclick="vibe(); openLesson(${i})" style="border-right-color:${color}">
      ${i === here ? `<div class="ls-here${avaRound() ? ' round' : ''}" aria-hidden="true">${avaFigure('wave')}</div><span class="ls-here-tag">انت هنا</span>` : ''}
      <div class="ls-cat-ico" style="background:${iconBg}; font-size: 20px; font-weight: 900; color:${iconColor}">${i}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">Lesson ${i}</div>
        <div class="ls-cat-count">${countText}</div>
        <div class="ls-cat-prog">
          <div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${pct}%;background:${color}"></div></div>
          ${learnedText}
        </div>
      </div>
      <div style="color:${color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`;
  }
  const feTotal = FINAL_EXAM.length;
  const feCorrect = Object.entries(feAnswered).filter(([i,a])=>a===FINAL_EXAM[i]?.a).length;
  const feDone = Object.keys(feAnswered).length === feTotal && feTotal>0;
  html += `<div class="ls-cat-card" onclick="vibe(); goTo('s-final-exam-intro')" style="border-right-color:var(--text-primary);margin-top:8px">
    <div class="ls-cat-ico" style="background:#fef9c3"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name">امتحان تحديد المستوى 🎓</div>
      <div class="ls-cat-count">${feDone ? `نتيجتك: ${Math.round(feCorrect/feTotal*100)}%` : `امتحان شامل على كل الدروس — ${feTotal} سؤال`}</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#fef9c3"><div class="ls-cat-bar-f" style="width:${feDone?Math.round(feCorrect/feTotal*100):0}%;background:#b45309"></div></div></div>
    </div>
    <div style="color:#b45309"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); renderSummaryCats(); goTo('s-summary-cats')" style="border-right-color:#8b5cf6;margin-top:8px">
    <div class="ls-cat-ico" style="background:#f3e8ff;font-size:22px">📋</div>
    <div class="ls-cat-info">
      <div class="ls-cat-name">ملخص المستوى الشامل</div>
      <div class="ls-cat-count">كل القواعد والمفردات في مرجع واحد — Grammatikübersicht</div>
    </div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  container.innerHTML = html;
}

// الرجوع من شاشة الدرس: لو اتفتح من "حسابي" يرجع لحسابي (في نفس المكان)، غير كده لقائمة الدروس
var _lessonBack = 's-lesson', _profScroll = 0;
function lessonCatsBack() {
  const t = _lessonBack;
  _lessonBack = 's-lesson';
  goTo(t);
  if(t !== 's-lesson') { const sc = document.querySelector('#' + t + ' .profbody, #' + t + ' .home-body'); if(sc) sc.scrollTop = _profScroll; }
}
function openLesson(num, from) {
  tzTrack('lesson_open', { lesson: num, from: from === 's-profile' ? 'profile' : from === 's-home' ? 'home' : 'lessons' });
  _lessonBack = (from === 's-profile' || from === 's-home') ? from : 's-lesson';
  if(_lessonBack !== 's-lesson') { const sc = document.querySelector('#' + from + ' .profbody, #' + from + ' .home-body'); _profScroll = sc ? sc.scrollTop : 0; }
  appState.currentLesson = num;
  if(num === 1) { currentCatSource='lesson1'; lastCatsScreen='s-lesson-cats'; goTo('s-lesson-cats'); }
  else if(num === 2) { currentCatSource='lesson2'; lastCatsScreen='s-lesson2-cats'; renderLesson2Cats(); goTo('s-lesson2-cats'); }
  else if(num === 3) { currentCatSource='lesson3'; lastCatsScreen='s-lesson3-cats'; renderLesson3Cats(); goTo('s-lesson3-cats'); }
  else if(num === 4) { currentCatSource='lesson4'; lastCatsScreen='s-lesson4-cats'; renderLesson4Cats(); goTo('s-lesson4-cats'); }
  else if(num === 5) { currentCatSource='lesson5'; lastCatsScreen='s-lesson5-cats'; renderLesson5Cats(); goTo('s-lesson5-cats'); }
  else if(num === 6) { currentCatSource='lesson6'; lastCatsScreen='s-lesson6-cats'; renderLesson6Cats(); goTo('s-lesson6-cats'); }
  else if(num === 7) { currentCatSource='lesson7'; lastCatsScreen='s-lesson7-cats'; renderLesson7Cats(); goTo('s-lesson7-cats'); }
  else if(num === 8) { currentCatSource='lesson8'; lastCatsScreen='s-lesson8-cats'; renderLesson8Cats(); goTo('s-lesson8-cats'); }
  else if(num === 9) { currentCatSource='lesson9'; lastCatsScreen='s-lesson9-cats'; renderLesson9Cats(); goTo('s-lesson9-cats'); }
  else if(num === 10) { currentCatSource='lesson10'; lastCatsScreen='s-lesson10-cats'; renderLesson10Cats(); goTo('s-lesson10-cats'); }
  else if(num === 11) { currentCatSource='lesson11'; lastCatsScreen='s-lesson11-cats'; renderLesson11Cats(); goTo('s-lesson11-cats'); }
  else if(num === 12) { currentCatSource='lesson12'; lastCatsScreen='s-lesson12-cats'; renderLesson12Cats(); goTo('s-lesson12-cats'); }
  else {
    document.getElementById('placeholder-title').textContent = 'Lesson ' + num;
    goTo('s-lesson-placeholder');
  }
  if(num >= 1 && num <= 12) _resetScroll(lastCatsScreen);
}

function renderLessonCats() {
  const container = document.getElementById('ls-cats-container');
  let html = CATS.map(cat => {
    const words = W.filter(w => w.cat === cat.key);
    const learned = words.filter(w => lrnW.has(w.de)).length;
    const pct = words.length ? Math.round(learned/words.length*100) : 0;
    return `<div class="ls-cat-card" onclick="vibe(); openCategory('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${words.length} كلمة / تعبير</div>
        <div class="ls-cat-prog">
          <div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${pct}%;background:${cat.color}"></div></div>
          <span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${learned}/${words.length}</span>
        </div>
      </div>
      <div style="color:var(--text-tertiary)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`;
  }).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">محادثتان — تعارف وتحيات</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:var(--text-primary)">القواعد</div>
      <div class="ls-cat-count">W-Fragen — السؤال والإجابة</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.2"></div></div></div>
    </div>
    <div style="color:var(--text-tertiary)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge1()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div>
      <div class="ls-cat-count">اختبار ذكي — der / die / das</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#ede9fe"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.25"></div></div></div>
    </div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); goTo('s-bookquiz')" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div>
      <div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ.length} سؤال</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#fef3c7"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.25"></div></div></div>
    </div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  container.innerHTML = html;
}

function renderLesson2Cats() {
  const container = document.getElementById('ls2-cats-container');
  let html = CATS2.map(cat => {
    const words = W2.filter(w => w.cat === cat.key);
    const learned = words.filter(w => lrnW.has(w.de)).length;
    const pct = words.length ? Math.round(learned/words.length*100) : 0;
    return `<div class="ls-cat-card" onclick="vibe(); openCategory2('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${words.length} كلمة / تعبير</div>
        <div class="ls-cat-prog">
          <div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${pct}%;background:${cat.color}"></div></div>
          <span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${learned}/${words.length}</span>
        </div>
      </div>
      <div style="color:var(--text-tertiary)"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`;
  }).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar2-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٥ قواعد — أفعال، Artikel، أرقام، sein/haben</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd2-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٤ نصوص — مهن مختلفة</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge2()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div>
      <div class="ls-cat-count">اختبار ذكي — der / die / das</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#ede9fe"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.25"></div></div></div>
    </div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz2()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info">
      <div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div>
      <div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ2.length} سؤال</div>
      <div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#fef3c7"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.25"></div></div></div>
    </div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  container.innerHTML = html;
}

function openCategory2(catKey) {
  currentCatSource = 'lesson2';
  lastCatsScreen = 's-lesson2-cats';
  openCategory(catKey);
}

// ────────────────────────────────────────────
// ARTIKEL CHALLENGE ENGINE 🚀
// ────────────────────────────────────────────
function startArtikelChallenge1() {
  currentCatSource = 'lesson1';
  lastCatsScreen = 's-lesson-cats';
  startArtikelChallenge();
}

function startArtikelChallenge2() {
  currentCatSource = 'lesson2';
  lastCatsScreen = 's-lesson2-cats';
  startArtikelChallenge();
}

function startArtikelChallenge() {
  const allNouns = getActiveW()
    .map(w => { const g = wordGender(w); return g ? (w.art === g ? w : {...w, art: g}) : null; })
    .filter(Boolean);
  
  if(allNouns.length < 3) {
    alert("عفواً، لا يوجد عدد كافي من الأسماء في هذا الدرس!");
    return;
  }
  
  // 10 كلمات مختلفة: الأضعف الأول، والكلمات اللي ظهرت في آخر جولة تتأجل للآخر
  const sortedNouns = shWeighted(allNouns);
  const recent = new Set(lastSeenArtWords);
  const pool = [...sortedNouns.filter(n => !recent.has(n.de)), ...sortedNouns.filter(n => recent.has(n.de))];
  artW = [];
  for(let i=0; i<10; i++) {
    const target = i < pool.length ? pool[i] : sh(allNouns)[0];
    artW.push({ target: target, isReverse: Math.random() > 0.5, allNouns: allNouns });
  }
  
  artQi = 0; artQs = 0; artBad = []; artAnswered = 0;
  const _stk = document.getElementById('art-streak'); if(_stk) _stk.style.display = '';
  currentStreak = 0; mistakesInARow = 0;
  sessionXP = 0; sessionNewLearned = 0; sessionMovedToRev = 0;
  
  sesType = 'artikel_challenge'; window.inQuiz = true;
  history.pushState(null,"",location.href);
  renderArtikelQ(); 
  goTo('s-artikel-challenge');
}

function renderArtikelQ() {
  const qb = document.getElementById('art-body');
  const qp = document.getElementById('art-prog');
  const qct = document.getElementById('art-ctr');
  
  document.getElementById('art-next-btn').style.display = 'none';

  if(artQi >= artW.length) {
    endArtikelSession(false);
    return;
  }
  
  triggerAnim('art-body');
  const q = artW[artQi];
  const w = q.target;
  
  qp.style.width = Math.round((artQi)/artW.length*100)+'%';
  qct.textContent = `${artQi+1}/${artW.length}`;
  
  const streakEl = document.getElementById('art-streak');
  streakEl.textContent = currentStreak >= 3 ? `🔥 Streak: ${currentStreak}` : `Streak: ${currentStreak}`;
  if(currentStreak >= 3) streakEl.classList.add('high');
  else streakEl.classList.remove('high');

  // SAFE DYNAMIC STRIPPING of "der/die/das" from the front of the word
  // This ensures the article is hidden during the quiz, but preserved in your original data.
  let cleanDe = w.de.replace(/^(der|die|das)\s+/i, '');

  let opts = [];
  let qHtml = '';
  
  if(!q.isReverse) {
    qHtml = `<div style="font-size:13px;font-weight:800;color:var(--text-tertiary);text-align:center;margin-bottom:6px">اختار الأداة الصح</div>
             <div class="qwcard"><div class="qde">___ ${cleanDe}</div></div>`;
    opts = ['der', 'die', 'das'];
  } else {
    qHtml = `<div style="font-size:13px;font-weight:800;color:var(--text-tertiary);text-align:center;margin-bottom:6px">اختار الكلمة اللي بتاخد الأداة دي</div>
             <div class="qwcard"><div class="qde">${w.art} ➝ ?</div></div>`;
    
    let distractors = q.allNouns.filter(n => n.art !== w.art);
    distractors = sh(distractors).slice(0, 2).map(n => n.de.replace(/^(der|die|das)\s+/i, ''));
    opts = sh([cleanDe, ...distractors]);
  }
  
  let hintMsg = '';
  let genderAr = w.art==='der'?'مذكر':w.art==='die'?'مؤنث':'محايد';
  if(mistakesInARow >= 2) {
    if(!q.isReverse) hintMsg = `💡 تلميح: معنى الكلمة "${w.ar}" وهي ${genderAr}.`;
    else hintMsg = `💡 تلميح: احنا بندور على كلمة ${genderAr}.`;
  }
  let hintHtml = hintMsg ? `<div class="art-hint-box" style="display:block">${hintMsg}</div>` : '';

  qb.innerHTML = `
    ${qHtml}
    ${hintHtml}
    <div class="qopts" id="art-opts-container">
      ${opts.map(o => {
        let isCorrect = q.isReverse ? (o === cleanDe) : (o === w.art);
        // We pass the full original `w.de` string to ansArtikel to save stats accurately.
        return `<button class="qo" onclick="ansArtikel(this, ${isCorrect}, '${w.de}', '${w.art}', ${q.isReverse})">${o}</button>`;
      }).join('')}
    </div>
    <div class="art-feedback" id="art-feedback"></div>
  `;
  
  // Audio: speak just the clean word if standard, or the article if reverse
  spk(q.isReverse ? w.art : cleanDe);
}

window.ansArtikel = function(btn, isCorrect, wordDe, correctArt, isReverse) {
  window.speechSynthesis.cancel();
  
  const optsContainer = document.getElementById('art-opts-container');
  optsContainer.querySelectorAll('.qo').forEach(b => b.style.pointerEvents = 'none');
  artAnswered++;

  const fb = document.getElementById('art-feedback');
  fb.style.display = 'block';
  
  const wObj = fullWordPool().find(w => w.de === wordDe);
  let cleanDe = wordDe.replace(/^(der|die|das)\s+/i, '');
  const genderName = correctArt==='der'?'مذكر':correctArt==='die'?'مؤنث':'محايد';
  const shortExplanation = `${cleanDe} يأخذ ${correctArt} (${genderName})`;

  if(isCorrect) {
    playSfx('cor'); vibe(30); 
    btn.classList.add('flash-green');
    
    artQs++; currentStreak++; mistakesInARow = 0;
    
    let xpGain = 10;
    if(currentStreak >= 3) { xpGain += 5; playSfx('streak'); }
    xp += xpGain; sessionXP += xpGain; updateXPUI(); 
    showFloatingXP(btn, xpGain);
    
    fb.className = 'art-feedback cor';
    fb.innerHTML = bidiFix(`✅ ممتاز! ${shortExplanation}`);
    
    updateStats(wordDe, true);
    if(!artBad.some(x=>x.de===wordDe)){ 
      if(!lrnW.has(wordDe)) sessionNewLearned++; 
      lrnW.add(wordDe); revW.delete(wordDe); 
    }
  } else {
    playSfx('wrg'); vibe([30,50,30]); 
    btn.classList.add('shake','wrg');
    
    currentStreak = 0; mistakesInARow++;
    
    optsContainer.querySelectorAll('.qo').forEach(b => { 
      let isTarget = isReverse ? (b.textContent === cleanDe) : (b.textContent === correctArt);
      if(isTarget) b.classList.add('flash-green'); 
    });
    
    fb.className = 'art-feedback wrg';
    fb.innerHTML = bidiFix(`❌ خطأ! ${shortExplanation}`);
    
    updateStats(wordDe, false);
    if(wObj && !artBad.some(x=>x.de===wordDe)) artBad.push(wObj);
    if(!revW.has(wordDe)&&lrnW.has(wordDe)) sessionMovedToRev++;
    revW.add(wordDe); lrnW.delete(wordDe);
  }
  
  saveState(); 
  document.getElementById('art-next-btn').style.display = 'block';
};

function nextArtikelQ() {
  artQi++;
  renderArtikelQ();
}

function endArtikelSession(aborted = false) {
  window.inQuiz = false;
  
  if(aborted && artAnswered === 0) {
    goTo(lastCatsScreen || 's-lesson-cats');
    return;
  }
  
  lastSeenArtWords = artW.slice(Math.max(artW.length - 3, 0)).map(q => q.target.de);
  
  const qb = document.getElementById('art-body');
  const qp = document.getElementById('art-prog');
  const qct = document.getElementById('art-ctr');
  
  document.getElementById('art-next-btn').style.display = 'none';
  document.querySelector('.art-streak-box').style.display = 'none';
  
  xp += 20; sessionXP += 20; 
  
  const total = aborted ? artAnswered : Math.max(artW.length, artQi);
  const pct = total ? Math.round(artQs / total * 100) : 0;

  hist.push({d:new Date().toLocaleDateString('ar'), ts:Date.now(), c:total, s:pct, type:'artikel', score:artQs, total:total});
  tzTrack('quiz_complete', { quiz_type: 'artikel', score_pct: pct, questions: total, lesson_source: String(currentCatSource || '') });
  saveState(); refreshHome(); renderProf();
  
  qp.style.width = '100%'; 
  qct.textContent = `${artQs}/${total}`;
  
  qb.innerHTML = `<div class="qresult fade-up">
    <div class="qtitle">${pct>=80?'أداءك أسطوري! 🔥':pct>=60?'كويس — واصل! 👍':'محتاج تراجع شوية! 💪'}</div>
    <div style="font-size:16px;color:var(--text-secondary);font-weight:700">دقة الإجابات: ${pct}%</div>
    <div class="qstat-box">
      <div class="qstat"><div class="val">${artQs}</div><div class="lbl">إجابة صح</div></div>
      <div class="qstat"><div class="val" style="color:#ef4444">${total-artQs}</div><div class="lbl">غلطة</div></div>
      <div class="qstat"><div class="val" style="color:#f59e0b">+${sessionXP}</div><div class="lbl">XP 🔥</div></div>
      <div class="qstat"><div class="val" style="color:#22c55e">+${sessionNewLearned}</div><div class="lbl">كلمة جديدة</div></div>
    </div>
    ${artBad.length?`<div class="qwbox"><div class="qwtitle">أدوات محتاجة مراجعة 📉</div>${artBad.map(w=>{
      let c = w.de.replace(/^(der|die|das)\s+/i, '');
      return `<span class="qwchip">${wordGender(w) || ''} ${c}</span>`;
    }).join('')}</div>`:''}
    <div class="qbtns">
      <button class="btn btn-warn" onclick="vibe(); startArtikelChallenge();" style="width:100%">العب مرة تانية 🔁</button>
      <button class="btn btn-sec" onclick="vibe(); goTo(lastCatsScreen)" style="width:100%">العودة للدرس</button>
    </div>
  </div>`;
}

// ────────────────────────────────────────────
// OTHER SCREENS LOGIC 
// ────────────────────────────────────────────

function openCategory(catKey) {
  currentCatKey = catKey;
  const _cats = getActiveCATS();
  appState.currentCategoryIndex = _cats.findIndex(c => c.key === catKey);
  const cat = _cats.find(c => c.key === catKey);
  if(!cat) return;
  const words = getActiveW().filter(w => w.cat === catKey);
  document.getElementById('cd-title').textContent = cat.name;
  if(words.length) { currentSpkWord = words[0].de; currentSpkObj = words[0]; }

  const list = document.getElementById('cd-list');
  window._cdWords = words;
  list.innerHTML = words.map((w, idx) => {
    const diff = getDifficulty(w.de);
    const mst = getMastery(w.de);
    let artHtml = '';
    const g = wordGender(w);
    if(g==='der') artHtml=`<span class="cd-art art-der">der — مذكر</span> `;
    else if(g==='die') artHtml=`<span class="cd-art art-die">die — مؤنث</span> `;
    else if(g==='das') artHtml=`<span class="cd-art art-das">das — محايد</span> `;
    else if(isPluralOnly(w) && /^die\s/.test(w.de)) artHtml=`<span class="cd-art art-die">die — جمع فقط</span> `;
    const plW = wordPlural(w);
    let plHtml = plW ? `<span style="font-size:10px;color:var(--text-secondary);margin-right:4px">جمع: ${plW}</span>` : '';
    let conjHtml = '';
    // Conjugation is shown only inside the study flashcard back face — not here
    let noteHtml = '';
    if(w.conj && w.conj.length) {
      noteHtml = `<div class="cd-note">⚡ فعل — شوف التصريف في كارت المذاكرة</div>`;
    }
    if(w.note) noteHtml += `<div class="cd-note">💡 ${w.note}</div>`;
    if(w.artikel && !isPluralOnly(w)) noteHtml += `<div class="cd-note">📝 ${w.artikel}</div>`;
    let exHtml = w.ex ? `<div class="cd-ex">${w.ex}</div><div class="cd-exar">${w.exar||''}</div>` : '';
    const noImgCatsCd=['buchstaben','zahlen','zahlen2','wfragen'];
    const cdImgHtml = '';
    let progHtml = mst>0 ? `<div class="w-prog"><div class="w-prog-f" style="width:${mst}%;background:${mst>=80?'#22c55e':mst>=50?'#f59e0b':'#ef4444'}"></div></div>` : '';

    return `<div class="cd-item${lrnW.has(w.de)?' sel':''}" onclick="vibe(15); currentSpkObj=window._cdWords[${idx}]; currentSpkWord=window._cdWords[${idx}].de; spkWord(window._cdWords[${idx}]); highlightCdItem(${idx})">
      <div class="cd-item-top">
        <div style="flex:1">
          <div>${artHtml}${plHtml}</div>
          <div class="cd-de">${w.de}</div>
          <div class="cd-ar">${w.ar}</div>
          ${noteHtml}
          ${exHtml}
          ${cdImgHtml}
          ${progHtml}
        </div>
        <span class="badge ${diff.cls}" style="flex-shrink:0">${diff.lbl}</span>
      </div>
    </div>`;
  }).join('');
  goTo('s-catdetail');
  _resetScroll('s-catdetail');
}

function highlightCdItem(idx) {
  document.querySelectorAll('.cd-item').forEach((el,i)=>el.style.borderRightColor=i===idx?'#6366f1':'transparent');
  const words = getActiveW().filter(w => w.cat === currentCatKey);
  if(words[idx]) { currentSpkObj = words[idx]; currentSpkWord = words[idx].de; }
}
function startCatStudy() {
  const words = getActiveW().filter(w => w.cat === currentCatKey);
  sesW = shWeighted(words); si=0; sesType='new';
  appState.sessionType='study'; appState.entryPoint='lesson'; appState.hasMistakes=false;
  document.getElementById('study-bk').onclick = ()=>{ vibe(); goTo('s-catdetail'); };
  renderCard(); goTo('s-study');
}
function startCatQuiz() {
  const words = getActiveW().filter(w => w.cat === currentCatKey);
  quizW = shWeighted(words).slice(0, Math.min(words.length, 12));
  qi=0; qs=0; qBad=[]; quizSkips=0; quizInserted=new Set();
  sessionXP=0; sessionNewLearned=0; sessionMovedToRev=0;
  sesType='cat_quiz'; window.inQuiz=true;
  appState.sessionType='quiz'; appState.entryPoint='lesson'; appState.hasMistakes=false;
  history.pushState(null,"",location.href);
  renderQ(); goTo('s-quiz');
}

// أسماء بتيجي جمع بس (أو مش اسم أصلاً) — دي مش مؤنث رغم إنها بتبدأ بـ die
const PLURAL_ONLY_DE = new Set(['die Leute','die Eltern','die Geschwister','die Großeltern','die Nebenkosten','die Medien','die meisten','die ...schmerzen','die Möbel','die Nachrichten','die Klamotten','die Öffnungszeiten','die Handschuhe','die Papiere','die Nudeln']);
function isPluralOnly(w) {
  return PLURAL_ONLY_DE.has(w.de) || /\(Pl\.?\)/.test(w.artikel||'');
}
function wordGender(w) {
  // الجمع مش مؤنث، وder/die Verwandte وأمثالها مالهاش أداة واحدة
  if(isPluralOnly(w) || /^(der|die|das)\/(der|die|das)\s/.test(w.de||'')) return null;
  if(w.art) return w.art;
  const m = /^(der|die|das)\s/.exec(w.de||'');
  return m ? m[1] : null;
}
function wordPlural(w) {
  return w.pl || w.plural || '';
}

const GENDER_PILLS = [
  {key:'__GENDER_DER__', label:'🔵 مذكر فقط (der)'},
  {key:'__GENDER_DIE__', label:'🌸 مؤنث فقط (die)'},
  {key:'__GENDER_DAS__', label:'⚪ محايد فقط (das)'},
  {key:'__GENDER_PL__',  label:'🔢 الجمع فقط (Plural)'},
  {key:'__VERBS_ALL__',  label:'🔤 كل الأفعال وتصريفها'}
];
// يلاقي كلمة الاختبار من أي درس (مش الدرس المفتوح بس) — عشان الغلطات تتسجل حتى لو الكلمات من صفحة الكلمات أو المراجعة
function findQuizWord(de) {
  return (typeof quizW !== 'undefined' && quizW.find(x => x.de === de)) || fullWordPool().find(x => x.de === de);
}
function lessonArrOf(w) {
  const L = [W, W2, W3, W4, W5, W6, W7, W8, W9, W10, W11, W12];
  return L.find(a => a.some(x => x.de === w.de)) || (w.isVerb ? ALL_VERBS_EXTRA : getActiveW());
}
function dedupeWords(arr) {
  // نفس الكلمة ممكن تتكرر في أكتر من درس — نخليها مرة واحدة (ونفضّل النسخة اللي فيها تصريف)
  const m = new Map();
  for (const w of arr) {
    const ex = m.get(w.de);
    if (!ex) m.set(w.de, w);
    else if (!(ex.conj && ex.conj.length) && w.conj && w.conj.length) m.set(w.de, w);
  }
  return [...m.values()];
}
function lessonWordPool() {
  return dedupeWords([...W, ...W2, ...W3, ...W4, ...W5, ...W6, ...W7, ...W8, ...W9, ...W10, ...W11, ...W12]);
}
function fullWordPool() {
  return dedupeWords([...W, ...W2, ...W3, ...W4, ...W5, ...W6, ...W7, ...W8, ...W9, ...W10, ...W11, ...W12, ...ALL_VERBS_EXTRA]);
}
const VERB_EXTRA_KEYS = new Set(ALL_VERBS_EXTRA.map(v => v.de));
function renderBrowse() {
  const cs = document.getElementById('cscroll');
  const allWordsAll = fullWordPool();
  const allCatsAll = getAllCATS();
  const allCats = ["الكل", ...GENDER_PILLS.map(g=>g.key), ...allCatsAll.map(c=>c.key)];
  const allLabels = {"الكل":"الكل", ...Object.fromEntries(GENDER_PILLS.map(g=>[g.key,g.label])), ...Object.fromEntries(allCatsAll.map(c=>[c.key,c.name]))};
  cs.innerHTML = allCats.map(c=>`<div class="cpill${c===curCat?' on':''}" onclick="vibe(15); curCat='${c}'; renderBrowse(); _resetScroll('wlist')">${allLabels[c]||c}</div>`).join('');
  let f;
  if(curCat==="الكل") f = allWordsAll.filter(w=>!w.isVerb);
  else if(curCat==="__GENDER_DER__") f = allWordsAll.filter(w=>wordGender(w)==='der');
  else if(curCat==="__GENDER_DIE__") f = allWordsAll.filter(w=>wordGender(w)==='die');
  else if(curCat==="__GENDER_DAS__") f = allWordsAll.filter(w=>wordGender(w)==='das');
  else if(curCat==="__GENDER_PL__") f = allWordsAll.filter(w=>wordPlural(w) || isPluralOnly(w));
  else if(curCat==="__VERBS_ALL__") f = allWordsAll.filter(w=>(w.conj && w.conj.length) || w.isVerb || VERB_EXTRA_KEYS.has(w.de));
  else f = allWordsAll.filter(w=>w.cat===curCat);
  // A search query looks in every word, whatever pill is selected
  const q = brNorm(_brQuery);
  if(q) { const seen = new Set(); f = allWordsAll.filter(w => (brNorm(w.de).includes(q) || brNorm(w.ar).includes(q)) && !seen.has(w.de) && seen.add(w.de)); }
  f.sort((a,b)=>lrnW.has(a.de)-lrnW.has(b.de));
  const realWordsCount = allWordsAll.filter(w=>!w.isVerb).length;
  document.getElementById('browse-progress-label').textContent=`${lrnW.size} / ${realWordsCount} كلمة`;
  document.getElementById('wlist').innerHTML = f.map(w=>{
    const diff=getDifficulty(w.de), mst=getMastery(w.de);
    const catInfo=getAllCATS().find(c=>c.key===w.cat);
    return `<div class="wi${selW.has(w.de)?' sel':''}" onclick="vibe(15); togSel('${w.de.replace(/'/g,"\\'")}', this)">
      <div class="wico">${catInfo?catInfo.icon:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>'}</div>
      <div style="flex:1">
        <div class="wde" style="font-size:15px;font-weight:900;color:var(--text-primary);direction:ltr;text-align:right">${w.de}</div>
        <div class="war" style="font-size:12px;font-weight:600;color:#6366f1;font-family:'thmanyah-sans','Cairo',sans-serif">${w.ar}</div>
        ${mst>0?`<div class="w-prog"><div class="w-prog-f" style="width:${mst}%;background:${mst>=80?'#22c55e':mst>=50?'#f59e0b':'#ef4444'}"></div></div>`:''}
      </div>
      <div class="wbdg"><span class="badge ${diff.cls}">${diff.lbl}</span></div>
    </div>`;
  }).join('') || `<div class="br-empty">مفيش كلمة كده — جرّب تكتبها بشكل تاني</div>`;
  brUpdateFab();
}
// The "start studying" button only shows up once something is selected
function brUpdateFab() {
  const btn = document.getElementById('sfab');
  if(!btn) return;
  const n = selW.size;
  btn.disabled = n === 0;
  btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg> ابدأ المذاكرة' + (n ? ' (' + wordsAr(n) + ')' : '');
  btn.parentElement.classList.toggle('on', n > 0);
}
// Toggling a word only touches its own row (re-rendering 1200 rows per tap was slow on phones)
function togSel(de, row) {
  selW.has(de) ? selW.delete(de) : selW.add(de);
  if(row) { row.classList.toggle('sel', selW.has(de)); brUpdateFab(); }
  else renderBrowse();
}
// Search: case-insensitive, ignores umlauts / Arabic vowel marks / hamza variants
let _brQuery = '', _brTimer = 0;
function brNorm(t) {
  return String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064B-\u065F\u0640]/g, '').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ß/g, 'ss').trim();
}
function brSearch(v) {
  _brQuery = v;
  document.getElementById('br-q-x').hidden = !v;
  clearTimeout(_brTimer);
  _brTimer = setTimeout(() => { renderBrowse(); _resetScroll('wlist'); }, 140);
}
function brSearchClear() {
  const inp = document.getElementById('br-q');
  inp.value = ''; brSearch(''); inp.focus();
}
function startStudyFromBrowse() {
  if(!selW.size) return;
  sesW=shWeighted(fullWordPool().filter(w=>selW.has(w.de))); si=0; sesType='new';
  appState.sessionType='study'; appState.entryPoint='browse'; appState.hasMistakes=false;
  document.getElementById('study-bk').onclick=()=>{ vibe(); goTo('s-browse'); };
  renderCard(); goTo('s-study');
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
  document.getElementById('fword').textContent=w.de;

  // ── BACK: German word big + Arabic below it ──
  document.getElementById('bword').textContent=w.de;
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
// الخروج من اختبار شغال (قبل كده مكانش فيه أي طريقة للخروج غير إنك تكمّل)
function quitQuiz() {
  const left = quizW.length - qi;
  if(qi > 0 && left > 0 && !confirm('تخرج من الاختبار؟ الإجابات اللي فاتت اتسجلت، والأسئلة الباقية مش هتتحسب.')) return;
  window.inQuiz = false;
  window.speechSynthesis.cancel();
  const ep = appState.entryPoint;
  goTo(ep === 'review' ? 's-review' : ep === 'browse' ? 's-browse' : (currentCatKey ? 's-catdetail' : (lastCatsScreen || 's-home')));
}
function goToQuiz() {
  if(!sesW.length) return;
  quizW=shWeighted([...sesW]).slice(0,Math.min(sesW.length,12));
  sesW=[]; si=0; qi=0; qs=0; qBad=[]; quizSkips=0; quizInserted=new Set();
  sessionXP=0; sessionNewLearned=0; sessionMovedToRev=0;
  window.inQuiz=true; history.pushState(null,"",location.href);
  appState.sessionType='quiz'; appState.hasMistakes=false;
  renderQ(); goTo('s-quiz');
}


// ────────────────────────────────────────────
// SPELL CHALLENGE
// ────────────────────────────────────────────
function spellEligible(w) {
  return !w.de.includes(' ') && w.de.length >= 3 && w.de.length <= 13;
}
function useSpellMode() {
  // Every 3rd question (qi % 3 === 1), use spell mode if eligible
  return qi % 3 === 1;
}

let _spellKbdMode = false;
function renderSpellQ(w) {
  const qb = document.getElementById('qbody');
  const qp = document.getElementById('qprog');
  const qct = document.getElementById('qctr');
  qp.style.width = Math.round((qi+1)/quizW.length*100)+'%';
  qct.textContent = `${qi+1}/${quizW.length}`;

  spellCurrentWord = w.de;
  tileHistory = [];
  let letters = [...w.de];
  spellShuffled = [...letters].sort(() => Math.random()-.5);
  let tries = 0;
  while(spellShuffled.join('') === w.de && tries < 15) {
    spellShuffled = [...letters].sort(() => Math.random()-.5);
    tries++;
  }

  const slotsHtml = letters.map(() => `<div class="spell-slot"></div>`).join('');
  const tilesHtml = spellShuffled.map((ch, i) =>
    `<button class="spell-tile" data-idx="${i}" onclick="vibe(10); tapSpellTile(${i})">${ch}</button>`
  ).join('');
  const specKeys = ['ä','ö','ü','ß','Ä','Ö','Ü'].map(k =>
    `<button class="spell-spec-key" onclick="insertSpecialChar('${k}')">${k}</button>`
  ).join('');

  qb.innerHTML = `
    <div style="font-size:13px;font-weight:800;color:var(--text-tertiary);letter-spacing:.05em;text-align:center;margin-bottom:6px">السؤال ${qi+1} من ${quizW.length}</div>
    <div class="spell-mode-toggle">
      <button class="spell-mode-btn on" id="spell-tab-tiles" onclick="vibe(10);switchSpellMode('tiles')">🔡 بطاقات</button>
      <button class="spell-mode-btn" id="spell-tab-kbd" onclick="vibe(10);switchSpellMode('keyboard')">⌨️ لوحة المفاتيح</button>
    </div>
    <div class="spell-card">
      <div class="spell-badge">✏️ هجّي الكلمة</div>
      <div class="spell-ar">${w.ar}</div>
      <div class="spell-slots" id="spell-slots" dir="ltr" style="direction:ltr!important">${slotsHtml}</div>
    </div>
    <div id="spell-tiles-wrap">
      <div class="spell-tiles" id="spell-tiles" dir="ltr" style="direction:ltr!important">${tilesHtml}</div>
      <div style="text-align:center">
        <button class="spell-back-btn" onclick="vibe(10); spellBackspace()">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          مسح آخر حرف
        </button>
      </div>
    </div>
    <div id="spell-kbd-wrap" class="spell-kbd-section" style="display:none">
      <div class="spell-special-keys">${specKeys}</div>
      <input class="spell-kbd-input" id="spell-kbd-input" type="text" maxlength="${w.de.length + 2}"
        placeholder="اكتب هنا..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
        oninput="onSpellKbdInput()" onkeydown="if(event.key==='Enter'){event.preventDefault();submitSpellKbd();}">
      <button class="spell-submit-btn" onclick="vibe();submitSpellKbd()">تأكيد ✓</button>
    </div>
    <div class="spell-fb" id="spell-fb"></div>`;
  _spellKbdMode = false;
  spkWord(w);
}

function switchSpellMode(mode) {
  _spellKbdMode = mode === 'keyboard';
  const tabTiles = document.getElementById('spell-tab-tiles');
  const tabKbd = document.getElementById('spell-tab-kbd');
  const tilesWrap = document.getElementById('spell-tiles-wrap');
  const kbdWrap = document.getElementById('spell-kbd-wrap');
  if(tabTiles) tabTiles.classList.toggle('on', !_spellKbdMode);
  if(tabKbd) tabKbd.classList.toggle('on', _spellKbdMode);
  if(tilesWrap) tilesWrap.style.display = _spellKbdMode ? 'none' : 'block';
  if(kbdWrap) kbdWrap.style.display = _spellKbdMode ? 'flex' : 'none';
  if(_spellKbdMode) {
    const inp = document.getElementById('spell-kbd-input');
    if(inp) { inp.value = ''; setTimeout(() => inp.focus(), 80); }
    document.querySelectorAll('#spell-slots .spell-slot').forEach(el => {
      el.textContent=''; el.classList.remove('filled','cor','wrg');
    });
    tileHistory = [];
  }
}

function insertSpecialChar(ch) {
  const inp = document.getElementById('spell-kbd-input');
  if(!inp) return;
  const pos = inp.selectionStart || inp.value.length;
  inp.value = inp.value.slice(0, pos) + ch + inp.value.slice(inp.selectionEnd || pos);
  inp.selectionStart = inp.selectionEnd = pos + 1;
  inp.focus();
  onSpellKbdInput();
}

function onSpellKbdInput() {
  const inp = document.getElementById('spell-kbd-input');
  if(!inp) return;
  const val = inp.value;
  const slots = document.querySelectorAll('#spell-slots .spell-slot');
  slots.forEach((el, i) => {
    if(val[i] !== undefined) { el.textContent = val[i]; el.classList.add('filled'); }
    else { el.textContent = ''; el.classList.remove('filled'); }
  });
}

function submitSpellKbd() {
  const inp = document.getElementById('spell-kbd-input');
  if(!inp || !inp.value.trim()) return;
  checkSpellAnswer(inp.value.trim());
}

function checkSpellAnswer(answer) {
  const correct = spellCurrentWord;
  const isCorrect = answer === correct;
  const slots = document.querySelectorAll('#spell-slots .spell-slot');
  const inp = document.getElementById('spell-kbd-input');
  if(inp) inp.disabled = true;
  document.querySelectorAll('.spell-spec-key,.spell-submit-btn').forEach(b => b.disabled = true);

  slots.forEach((el, i) => {
    el.classList.remove('filled');
    el.textContent = answer[i] || (i < correct.length ? '_' : '');
    el.classList.add(answer[i] === correct[i] ? 'cor' : 'wrg');
  });

  const fb = document.getElementById('spell-fb');
  const w = quizW[qi];
  if(isCorrect) {
    playSfx('cor'); vibe(30);
    qs++; xp+=15; sessionXP+=15; updateXPUI();
    if(fb){ fb.style.color='var(--ok-text)'; fb.textContent=sh(msgs)[0]+' +15 XP ⚡'; }
    updateStats(w.de, true);
    if(!qBad.some(x=>x.de===w.de)){ if(!lrnW.has(w.de)) sessionNewLearned++; lrnW.add(w.de); revW.delete(w.de); }
  } else {
    playSfx('wrg'); vibe([30,50,30]);
    if(fb){ fb.style.color='var(--bad-text)'; fb.textContent=`الصح: ${correct}`; }
    updateStats(w.de, false);
    const obj=findQuizWord(w.de);
    if(obj&&!qBad.some(x=>x.de===w.de)) qBad.push(obj);
    if(!revW.has(w.de)&&lrnW.has(w.de)) sessionMovedToRev++;
    revW.add(w.de); lrnW.delete(w.de);
    if(obj&&!quizInserted.has(w.de)){ quizInserted.add(w.de); const at=qi+2+Math.floor(Math.random()*2); quizW.splice(at,0,obj); }
  }
  saveState();
  qi++;
  setTimeout(renderQ, 2000);
}

function tapSpellTile(idx) {
  if(tileHistory.includes(idx)) return;
  tileHistory.push(idx);
  const placed = tileHistory.map(i => spellShuffled[i]);
  // Update slots
  const slots = document.querySelectorAll('#spell-slots .spell-slot');
  slots.forEach((el, i) => {
    if(placed[i] !== undefined) {
      el.textContent = placed[i];
      el.classList.add('filled');
    }
  });
  // Mark tile used
  const tile = document.querySelector(`.spell-tile[data-idx="${idx}"]`);
  if(tile) tile.classList.add('used');
  // Auto-check
  if(tileHistory.length === spellCurrentWord.length) checkSpell();
}

function spellBackspace() {
  if(!tileHistory.length) return;
  const lastIdx = tileHistory.pop();
  const placed = tileHistory.map(i => spellShuffled[i]);
  const slots = document.querySelectorAll('#spell-slots .spell-slot');
  slots.forEach((el, i) => {
    if(placed[i] !== undefined) {
      el.textContent = placed[i];
      el.classList.add('filled');
    } else {
      el.textContent = '';
      el.classList.remove('filled');
    }
  });
  const tile = document.querySelector(`.spell-tile[data-idx="${lastIdx}"]`);
  if(tile) tile.classList.remove('used');
}

function checkSpell() {
  const answer = tileHistory.map(i => spellShuffled[i]).join('');
  document.querySelectorAll('#spell-tiles-wrap .spell-tile, #spell-tiles-wrap .spell-back-btn').forEach(t => { t.style.pointerEvents='none'; t.disabled=true; });
  checkSpellAnswer(answer);
}

function renderQ() {
  if(!window.inQuiz) return; // خرجنا من الاختبار قبل ما السؤال اللي بعده يظهر
  const qb=document.getElementById('qbody');
  const qp=document.getElementById('qprog');
  const qct=document.getElementById('qctr');
  if(qi>=quizW.length) {
    triggerAnim('qbody');
    xp+=20; sessionXP+=20;
    qBad=qBad.filter((w,i,self)=>i===self.findIndex(t=>t.de===w.de));
    const total=Math.max(1, Math.max(quizW.length,qi) - quizSkips);
    const pct=Math.round(qs/total*100);
    hist.push({d:new Date().toLocaleDateString('ar'),ts:Date.now(),c:total,s:pct,type:sesType,score:qs,total:quizW.length});
    tzTrack('quiz_complete', { quiz_type: String(sesType || 'quiz'), score_pct: pct, questions: total, lesson_source: String(currentCatSource || '') });
    saveState(); window.inQuiz=false; selW.clear(); selRevW.clear(); refreshHome(); renderProf();
    qp.style.width='100%'; qct.textContent=`${qs}/${total}`;
    qb.innerHTML=`<div class="qresult fade-up">
      <div class="qtitle">${pct>=80?'أداءك أسطوري! 🔥':pct>=60?'كويس — واصل! 👍':'محتاج تراجع شوية! 💪'}</div>
      <div style="font-size:16px;color:var(--text-secondary);font-weight:700">خلصت ${total} / ${total} 🎉</div>
      <div class="qstat-box">
        <div class="qstat"><div class="val">${qs}</div><div class="lbl">إجابة صح</div></div>
        <div class="qstat"><div class="val" style="color:#ef4444">${total-qs}</div><div class="lbl">غلطة</div></div>
        <div class="qstat"><div class="val" style="color:#f59e0b">+${sessionXP}</div><div class="lbl">XP 🔥</div></div>
        <div class="qstat"><div class="val" style="color:#22c55e">+${sessionNewLearned}</div><div class="lbl">كلمة جديدة</div></div>
      </div>
      ${qBad.length?`<div class="qwbox"><div class="qwtitle">كلمات أضيفت للمراجعة 📉</div>${qBad.map(w=>`<span class="qwchip">${w.de}</span>`).join('')}</div>`:''}
      <div class="qbtns" id="quiz-result-btns"></div>
    </div>`;
    fillResultBtns();
    return;
  }
  triggerAnim('qbody');
  const w=quizW[qi];
  if(supportsSpeechRecognition() && qi>0 && qi%5===0 && spellEligible(w)){renderSpeakQInQuiz(w);return;}
  if(useSpellMode() && spellEligible(w)){renderSpellQ(w);return;}
  qp.style.width=Math.round((qi+1)/quizW.length*100)+'%';
  qct.textContent=`${qi+1}/${quizW.length}`;
  const _aw=lessonArrOf(w);
  // German shown as question → pick the correct Arabic meaning
  // Same picker as the avatar review: same category first, and never a near-synonym of the answer
  const distractors=rvOthers(w,'ar',3);
  const opts=sh([w.ar,...distractors]);
  const imgHtml='';
  window._qWord=w;
  qb.innerHTML=`
    <div style="font-size:12px;font-weight:800;color:var(--text-tertiary);text-align:center;letter-spacing:.05em;margin-bottom:6px">السؤال ${qi+1} من ${quizW.length}</div>
    <div style="background:var(--card-bg);border-radius:24px;padding:22px 20px 16px;text-align:center;box-shadow:0 12px 35px rgba(99,102,241,0.1);border-top:4px solid #6366f1">
      <div style="font-size:11px;font-weight:800;color:#6366f1;background:var(--bg-tint);display:inline-block;padding:4px 12px;border-radius:100px;margin-bottom:12px">🔤 ما معنى هذه الكلمة؟</div>
      <div style="font-size:32px;font-weight:900;color:var(--text-primary);direction:ltr;line-height:1.3;letter-spacing:.5px">${w.de}</div>
      ${imgHtml}
      <button type="button" class="slowbtn" style="margin-top:10px" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(()=>spkWord(window._qWord))">🐢 اسمعها أبطأ</button>
    </div>
    <div class="qopts">${opts.map(o=>`<button class="qo" style="direction:rtl;font-size:15px;font-weight:800;" onclick="ansQ(this,'${o.replace(/'/g,"\\'")}','${w.ar.replace(/'/g,"\\'")}','${w.de.replace(/'/g,"\\'")}' )">${o}</button>`).join('')}</div>
    <div class="qfb" id="qfb"></div>`;
  spkWord(w);
}

function _btn(cls, label, fn) {
  return `<button class="btn ${cls}" onclick="vibe();${fn}" style="width:100%">${label}</button>`;
}

function fillResultBtns() {
  const el = document.getElementById('quiz-result-btns');
  if(!el) return;

  const cats = getActiveCATS();
  const catIdx = cats.findIndex(c => c.key === currentCatKey);
  const nextCat = catIdx >= 0 && catIdx < cats.length - 1 ? cats[catIdx + 1] : null;
  const isLesson1 = currentCatSource === 'lesson1';
  const isLesson2 = currentCatSource === 'lesson2';
  const isLesson3 = currentCatSource === 'lesson3';
  const isLesson4 = currentCatSource === 'lesson4';
  const isLesson5 = currentCatSource === 'lesson5';
  const isLesson6 = currentCatSource === 'lesson6';
  const isLesson7 = currentCatSource === 'lesson7';
  const isLesson8 = currentCatSource === 'lesson8';
  const isLesson9 = currentCatSource === 'lesson9';
  const isLesson10 = currentCatSource === 'lesson10';
  const isLesson11 = currentCatSource === 'lesson11';
  const hasMistakes = qBad.length > 0;
  appState.hasMistakes = hasMistakes;

  const btnHome   = _btn('btn-sec',  'الرئيسية 🏠',             "goTo('s-home')");
  const btnReview = _btn('btn-warn', 'راجع الغلطات فوراً ⚡',   "startRevSes('wrong')");
  const btnBackCat= _btn('btn-sec',  'ارجع للقسم ده 📖',         `openCategory('${currentCatKey}');goTo('s-catdetail')`);
  const lessonLabel = isLesson1 ? 'الأول' : isLesson2 ? 'الثاني' : isLesson3 ? 'الثالث' : isLesson4 ? 'الرابع' : isLesson5 ? 'الخامس' : isLesson6 ? 'السادس' : isLesson7 ? 'السابع' : isLesson8 ? 'الثامن' : isLesson9 ? 'التاسع' : isLesson10 ? 'العاشر' : isLesson11 ? 'الحادي عشر' : currentCatSource==='lesson12' ? 'الثاني عشر' : '';
  const btnBackLesson = _btn('btn-sec', `الرجوع للدرس ${lessonLabel} 📚`, `goTo('${lastCatsScreen}')`);
  const btnNextCat = nextCat ? _btn('btn-pri', `${nextCat.name} ▶`, 'goToNextCat()') : null;
  const btnLesson2 = _btn('btn-pri', 'الدرس التالي (٢) ▶️', 'goToLesson2()');
  const btnLesson3 = _btn('btn-pri', 'الدرس التالي (٣) ▶️', 'goToLesson3()');
  const btnLesson4 = _btn('btn-pri', 'الدرس التالي (٤) ▶️', 'goToLesson4()');
  const btnLesson5 = _btn('btn-pri', 'الدرس التالي (٥) ▶️', 'goToLesson5()');
  const btnLesson6 = _btn('btn-pri', 'الدرس التالي (٦) ▶️', 'goToLesson6()');
  const btnLesson7 = _btn('btn-pri', 'الدرس التالي (٧) ▶️', 'goToLesson7()');
  const btnLesson8 = _btn('btn-pri', 'الدرس التالي (٨) ▶️', 'goToLesson8()');
  const btnLesson9 = _btn('btn-pri', 'الدرس التالي (٩) ▶️', 'goToLesson9()');
  const btnLesson10 = _btn('btn-pri', 'الدرس التالي (١٠) ▶️', 'goToLesson10()');
  const btnLesson11 = _btn('btn-pri', 'الدرس التالي (١١) ▶️', 'goToLesson11()');
  const btnLesson12 = _btn('btn-pri', 'الدرس التالي (١٢) ▶️', 'goToLesson12()');
  const btnFinalExam = _btn('btn-pri', 'امتحان تحديد المستوى 🎓', "goTo('s-final-exam-intro')");

  const { sessionType, entryPoint } = appState;

  // review entry (جلسة من شاشة المراجعة)
  if (entryPoint === 'review') {
    el.innerHTML = hasMistakes
      ? btnReview + btnHome
      : _btn('btn-pri','المراجعة 🧠',"renderRevTab();goTo('s-review')") + btnHome;
    return;
  }

  // browse entry (اختبر نفسك من الكلمات)
  if (entryPoint === 'browse') {
    el.innerHTML = hasMistakes
      ? btnReview + btnHome
      : _btn('btn-pri','الكلمات 📖',"goTo('s-browse')") + btnHome;
    return;
  }

  // review session
  if (sessionType === 'review') {
    el.innerHTML = hasMistakes
      ? btnReview + btnHome
      : (btnNextCat || btnHome) + (btnNextCat ? btnHome : '');
    return;
  }

  // cat_quiz
  if (sesType === 'cat_quiz') {
    if (hasMistakes) { el.innerHTML = btnReview + btnBackCat; return; }
    if (btnNextCat)  { el.innerHTML = btnNextCat + btnHome;   return; }
    el.innerHTML = (isLesson1?btnLesson2:isLesson2?btnLesson3:isLesson3?btnLesson4:isLesson4?btnLesson5:isLesson5?btnLesson6:isLesson6?btnLesson7:isLesson7?btnLesson8:isLesson8?btnLesson9:isLesson9?btnLesson10:isLesson10?btnLesson11:isLesson11?btnLesson12:btnFinalExam)+btnHome;
    return;
  }

  // study/quiz من الدرس
  if (hasMistakes) { el.innerHTML = btnReview + btnBackLesson; return; }
  if (btnNextCat)  { el.innerHTML = btnNextCat + btnHome;      return; }
  el.innerHTML = (isLesson1?btnLesson2:isLesson2?btnLesson3:isLesson3?btnLesson4:isLesson4?btnLesson5:isLesson5?btnLesson6:isLesson6?btnLesson7:isLesson7?btnLesson8:isLesson8?btnLesson9:isLesson9?btnLesson10:isLesson10?btnLesson11:isLesson11?btnLesson12:btnFinalExam)+btnHome;
}

window.goToLesson2 = function() {
  currentCatSource='lesson2';
  appState.currentLesson=2;
  renderLesson2Cats();
  goTo('s-lesson2-cats');
  _resetScroll('s-lesson2-cats');
};

window.goToLesson3 = function() {
  currentCatSource='lesson3';
  appState.currentLesson=3;
  renderLesson3Cats();
  goTo('s-lesson3-cats');
  _resetScroll('s-lesson3-cats');
};
window.goToLesson4 = function() {
  currentCatSource='lesson4';
  appState.currentLesson=4;
  renderLesson4Cats();
  goTo('s-lesson4-cats');
  _resetScroll('s-lesson4-cats');
};
window.goToLesson5 = function() {
  currentCatSource='lesson5';
  appState.currentLesson=5;
  renderLesson5Cats();
  goTo('s-lesson5-cats');
  _resetScroll('s-lesson5-cats');
};
window.goToLesson6 = function() {
  currentCatSource='lesson6';
  appState.currentLesson=6;
  renderLesson6Cats();
  goTo('s-lesson6-cats');
  _resetScroll('s-lesson6-cats');
};
window.goToLesson7 = function() {
  currentCatSource='lesson7';
  appState.currentLesson=7;
  renderLesson7Cats();
  goTo('s-lesson7-cats');
  _resetScroll('s-lesson7-cats');
};
window.goToLesson8 = function() {
  currentCatSource='lesson8';
  appState.currentLesson=8;
  renderLesson8Cats();
  goTo('s-lesson8-cats');
  _resetScroll('s-lesson8-cats');
};
window.goToLesson9 = function() {
  currentCatSource='lesson9';
  appState.currentLesson=9;
  renderLesson9Cats();
  goTo('s-lesson9-cats');
  _resetScroll('s-lesson9-cats');
};
window.goToLesson10 = function() {
  currentCatSource='lesson10';
  appState.currentLesson=10;
  renderLesson10Cats();
  goTo('s-lesson10-cats');
  _resetScroll('s-lesson10-cats');
};
window.goToLesson11 = function() {
  currentCatSource='lesson11';
  appState.currentLesson=11;
  renderLesson11Cats();
  goTo('s-lesson11-cats');
  _resetScroll('s-lesson11-cats');
};
window.goToLesson12 = function() {
  currentCatSource='lesson12';
  appState.currentLesson=12;
  renderLesson12Cats();
  goTo('s-lesson12-cats');
  _resetScroll('s-lesson12-cats');
};

function renderLesson9Cats() {
  let html = CATS9.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory9('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W9,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W9,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W9,cat.key).learned}/${catProgress(W9,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar9-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٣ قواعد — sein+Adjektiv · Wechselpräpositionen، أماكن</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd9-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٤ نصوص — عربية كامبينج، إيميل ماريو، منتدى، دعوة حفلة</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge9()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz9()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ9.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls9-cats-container').innerHTML = html;
}

function openCategory9(catKey) {
  currentCatSource = 'lesson9';
  lastCatsScreen = 's-lesson9-cats';
  openCategory(catKey);
}

function startArtikelChallenge9() {
  currentCatSource = 'lesson9';
  lastCatsScreen = 's-lesson9-cats';
  startArtikelChallenge();
}

function grOpen9(idx) {
  grCurrent = GR_DATA9[idx];
  _grBackScreen = 's-grammar9-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar9-list'); };
  goTo('s-grammar');
}

function rdOpenL9(n){
  var item=_RD_L9[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle='📖 نص '+item.scene+' — '+item.title;
  _rdBackScreen='s-rd9-menu';
  rdOpen();
}

function startBookQuiz9() {
  bq9Step = Object.keys(bq9Answered).length < BOOK_QUIZ9.length ? Object.keys(bq9Answered).length : 0;
  renderBookQuiz9();
  goTo('s-bookquiz9');
}

function renderBookQuiz9() {
  const total = BOOK_QUIZ9.length;
  if(Object.keys(bq9Answered).length === total) { showBq9FinalScore(); return; }
  while(bq9Step < total && bq9Answered[bq9Step] !== undefined) bq9Step++;
  if(bq9Step >= total) { showBq9FinalScore(); return; }
  renderBq9Step(bq9Step);
}

function renderBq9Step(idx) {
  const total = BOOK_QUIZ9.length;
  const q = BOOK_QUIZ9[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq9-progfill').style.width = pct + '%';
  document.getElementById('bq9-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq9-next-btn').style.display = 'none';
  const answered = bq9Answered[idx] !== undefined;
  const ans = bq9Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq9(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq9-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq9-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq9(idx, chosen, correct, btn) {
  if(bq9Answered[idx] !== undefined) return;
  bq9Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq9Step(idx);
}

function nextBookQ9() {
  const total = BOOK_QUIZ9.length;
  bq9Step++;
  if(bq9Step >= total) showBq9FinalScore();
  else { renderBq9Step(bq9Step); _resetScroll('bq9-body'); }
}

function showBq9FinalScore() {
  const total = BOOK_QUIZ9.length;
  const correct = Object.entries(bq9Answered).filter(([i,a])=>a===BOOK_QUIZ9[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq9-progfill').style.width = '100%';
  document.getElementById('bq9-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq9-next-btn').style.display = 'none';
  document.getElementById('bq9-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq9Answered={};bq9Step=0;saveState();renderBookQuiz9()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}

function renderLesson10Cats() {
  let html = CATS10.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory10('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W10,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W10,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W10,cat.key).learned}/${catProgress(W10,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar10-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٣ قواعد — Partizip II · Perfekt mit haben · Perfekt mit sein</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd10-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٤ نصوص — طريق الوظيفة، يوم لوكاس، شغل الصيف، مكالمة تليفون</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge10()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz10()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ10.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls10-cats-container').innerHTML = html;
}

function openCategory10(catKey) {
  currentCatSource = 'lesson10';
  lastCatsScreen = 's-lesson10-cats';
  openCategory(catKey);
}

function startArtikelChallenge10() {
  currentCatSource = 'lesson10';
  lastCatsScreen = 's-lesson10-cats';
  startArtikelChallenge();
}

function grOpen10(idx) {
  grCurrent = GR_DATA10[idx];
  _grBackScreen = 's-grammar10-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar10-list'); };
  goTo('s-grammar');
}

function rdOpenL10(n){
  var item=_RD_L10[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle='📖 نص '+item.scene+' — '+item.title;
  _rdBackScreen='s-rd10-menu';
  rdOpen();
}

function startBookQuiz10() {
  bq10Step = Object.keys(bq10Answered).length < BOOK_QUIZ10.length ? Object.keys(bq10Answered).length : 0;
  renderBookQuiz10();
  goTo('s-bookquiz10');
}

function renderBookQuiz10() {
  const total = BOOK_QUIZ10.length;
  if(Object.keys(bq10Answered).length === total) { showBq10FinalScore(); return; }
  while(bq10Step < total && bq10Answered[bq10Step] !== undefined) bq10Step++;
  if(bq10Step >= total) { showBq10FinalScore(); return; }
  renderBq10Step(bq10Step);
}

function renderBq10Step(idx) {
  const total = BOOK_QUIZ10.length;
  const q = BOOK_QUIZ10[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq10-progfill').style.width = pct + '%';
  document.getElementById('bq10-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq10-next-btn').style.display = 'none';
  const answered = bq10Answered[idx] !== undefined;
  const ans = bq10Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq10(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq10-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq10-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq10(idx, chosen, correct, btn) {
  if(bq10Answered[idx] !== undefined) return;
  bq10Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq10Step(idx);
}

function nextBookQ10() {
  const total = BOOK_QUIZ10.length;
  bq10Step++;
  if(bq10Step >= total) showBq10FinalScore();
  else { renderBq10Step(bq10Step); _resetScroll('bq10-body'); }
}

function showBq10FinalScore() {
  const total = BOOK_QUIZ10.length;
  const correct = Object.entries(bq10Answered).filter(([i,a])=>a===BOOK_QUIZ10[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq10-progfill').style.width = '100%';
  document.getElementById('bq10-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq10-next-btn').style.display = 'none';
  document.getElementById('bq10-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq10Answered={};bq10Step=0;saveState();renderBookQuiz10()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}

function renderLesson11Cats() {
  let html = CATS11.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory11('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W11,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W11,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W11,cat.key).learned}/${catProgress(W11,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar11-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٣ قواعد — Welcher/dieser · Dativpronomen · Partizip II</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd11-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٤ نصوص — المعطف والچاكيت، شات، في المحل، لغز المول</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge11()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz11()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ11.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls11-cats-container').innerHTML = html;
}

function openCategory11(catKey) {
  currentCatSource = 'lesson11';
  lastCatsScreen = 's-lesson11-cats';
  openCategory(catKey);
}

function startArtikelChallenge11() {
  currentCatSource = 'lesson11';
  lastCatsScreen = 's-lesson11-cats';
  startArtikelChallenge();
}

function grOpen11(idx) {
  grCurrent = GR_DATA11[idx];
  _grBackScreen = 's-grammar11-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar11-list'); };
  goTo('s-grammar');
}

function rdOpenL11(n){
  var item=_RD_L11[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle='📖 نص '+item.scene+' — '+item.title;
  _rdBackScreen='s-rd11-menu';
  rdOpen();
}

function startBookQuiz11() {
  bq11Step = Object.keys(bq11Answered).length < BOOK_QUIZ11.length ? Object.keys(bq11Answered).length : 0;
  renderBookQuiz11();
  goTo('s-bookquiz11');
}

function renderBookQuiz11() {
  const total = BOOK_QUIZ11.length;
  if(Object.keys(bq11Answered).length === total) { showBq11FinalScore(); return; }
  while(bq11Step < total && bq11Answered[bq11Step] !== undefined) bq11Step++;
  if(bq11Step >= total) { showBq11FinalScore(); return; }
  renderBq11Step(bq11Step);
}

function renderBq11Step(idx) {
  const total = BOOK_QUIZ11.length;
  const q = BOOK_QUIZ11[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq11-progfill').style.width = pct + '%';
  document.getElementById('bq11-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq11-next-btn').style.display = 'none';
  const answered = bq11Answered[idx] !== undefined;
  const ans = bq11Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq11(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq11-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq11-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq11(idx, chosen, correct, btn) {
  if(bq11Answered[idx] !== undefined) return;
  bq11Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq11Step(idx);
}

function nextBookQ11() {
  const total = BOOK_QUIZ11.length;
  bq11Step++;
  if(bq11Step >= total) showBq11FinalScore();
  else { renderBq11Step(bq11Step); _resetScroll('bq11-body'); }
}

function showBq11FinalScore() {
  const total = BOOK_QUIZ11.length;
  const correct = Object.entries(bq11Answered).filter(([i,a])=>a===BOOK_QUIZ11[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq11-progfill').style.width = '100%';
  document.getElementById('bq11-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq11-next-btn').style.display = 'none';
  document.getElementById('bq11-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq11Answered={};bq11Step=0;saveState();renderBookQuiz11()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}

function renderLesson12Cats() {
  let html = CATS12.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory12('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W12,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W12,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W12,cat.key).learned}/${catProgress(W12,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar12-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٤ قواعد — man · denn · Fragewörter · Präpositionen mit Dativ</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd12-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٤ نصوص — الإجازة في ألمانيا، تقارير رحلات، الشنطة الغلط، تهاني الإجازة</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge12()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz12()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ12.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls12-cats-container').innerHTML = html;
}

function openCategory12(catKey) {
  currentCatSource = 'lesson12';
  lastCatsScreen = 's-lesson12-cats';
  openCategory(catKey);
}

function startArtikelChallenge12() {
  currentCatSource = 'lesson12';
  lastCatsScreen = 's-lesson12-cats';
  startArtikelChallenge();
}

function grOpen12(idx) {
  grCurrent = GR_DATA12[idx];
  _grBackScreen = 's-grammar12-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar12-list'); };
  goTo('s-grammar');
}

function rdOpenL12(n){
  var item=_RD_L12[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle='📖 نص '+item.scene+' — '+item.title;
  _rdBackScreen='s-rd12-menu';
  rdOpen();
}

function startBookQuiz12() {
  bq12Step = Object.keys(bq12Answered).length < BOOK_QUIZ12.length ? Object.keys(bq12Answered).length : 0;
  renderBookQuiz12();
  goTo('s-bookquiz12');
}

function renderBookQuiz12() {
  const total = BOOK_QUIZ12.length;
  if(Object.keys(bq12Answered).length === total) { showBq12FinalScore(); return; }
  while(bq12Step < total && bq12Answered[bq12Step] !== undefined) bq12Step++;
  if(bq12Step >= total) { showBq12FinalScore(); return; }
  renderBq12Step(bq12Step);
}

function renderBq12Step(idx) {
  const total = BOOK_QUIZ12.length;
  const q = BOOK_QUIZ12[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq12-progfill').style.width = pct + '%';
  document.getElementById('bq12-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq12-next-btn').style.display = 'none';
  const answered = bq12Answered[idx] !== undefined;
  const ans = bq12Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq12(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq12-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq12-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq12(idx, chosen, correct, btn) {
  if(bq12Answered[idx] !== undefined) return;
  bq12Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq12Step(idx);
}

function nextBookQ12() {
  const total = BOOK_QUIZ12.length;
  bq12Step++;
  if(bq12Step >= total) showBq12FinalScore();
  else { renderBq12Step(bq12Step); _resetScroll('bq12-body'); }
}

function showBq12FinalScore() {
  const total = BOOK_QUIZ12.length;
  const correct = Object.entries(bq12Answered).filter(([i,a])=>a===BOOK_QUIZ12[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq12-progfill').style.width = '100%';
  document.getElementById('bq12-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq12-next-btn').style.display = 'none';
  document.getElementById('bq12-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq12Answered={};bq12Step=0;saveState();renderBookQuiz12()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}

function startFinalExam() {
  feStep = Object.keys(feAnswered).length < FINAL_EXAM.length ? Object.keys(feAnswered).length : 0;
  renderFinalExam();
  goTo('s-final-exam');
}

function renderFinalExam() {
  const total = FINAL_EXAM.length;
  if(Object.keys(feAnswered).length === total) { showFeResult(); return; }
  while(feStep < total && feAnswered[feStep] !== undefined) feStep++;
  if(feStep >= total) { showFeResult(); return; }
  renderFeStep(feStep);
}

const FE_SKILL_LABELS = {
  wortschatz:"المفردات 📚", grammatik:"القواعد 📘", lesen:"القراءة 📖",
  hoeren:"الاستماع 🎧", sprechen:"التحدث 🗣️", schreiben:"الكتابة ✍️"
};

function renderFeStep(idx) {
  const total = FINAL_EXAM.length;
  const q = FINAL_EXAM[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('fe-progfill').style.width = pct + '%';
  document.getElementById('fe-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('fe-next-btn').style.display = 'none';
  const answered = feAnswered[idx] !== undefined;
  const ans = feAnswered[idx];
  let passageHtml = '';
  if(q.skill === 'hoeren' && q.audio) {
    passageHtml = `<div class="gr-card" style="margin-bottom:12px">
      <button class="bq-opt" style="background:#111827;color:#fff;font-weight:700;margin-bottom:10px" onclick="spk('${q.audio.replace(/\\/g,"\\\\").replace(/'/g,"\\'")}')">🔊 اسمع الحوار</button>
      <button type="button" class="slowbtn" style="width:100%;margin-bottom:10px" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(()=>spk('${q.audio.replace(/\\/g,"\\\\").replace(/'/g,"\\'")}'))">🐢 اسمع الحوار أبطأ</button>
      <div style="text-align:center;margin-bottom:4px"><button class="bq-opt" style="background:transparent;border:1px dashed #9ca3af;color:var(--text-secondary);font-size:13px;padding:6px 10px" onclick="var t=this.parentElement.nextElementSibling;t.style.display=(t.style.display==='none'?'block':'none')">👁️ إظهار/إخفاء النص (لو احتجته)</button></div>
      <div style="display:none;white-space:pre-line;line-height:1.8;direction:ltr;text-align:left;margin-top:10px;border-top:1px dashed #d1d5db;padding-top:10px">${q.passage}</div>
    </div>`;
  } else if(q.passage) {
    passageHtml = `<div class="gr-card" style="margin-bottom:12px;white-space:pre-line;line-height:1.8;direction:ltr;text-align:left">${q.passage}</div>`;
  }
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansFe(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('fe-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${FE_SKILL_LABELS[q.skill]||q.skill}</div>
    ${passageHtml}
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('fe-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansFe(idx, chosen, correct, btn) {
  if(feAnswered[idx] !== undefined) return;
  feAnswered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderFeStep(idx);
}

function nextFe() {
  const total = FINAL_EXAM.length;
  feStep++;
  if(feStep >= total) showFeResult();
  else renderFeStep(feStep);
  _resetScroll('fe-body');
}

function showFeResult() {
  const total = FINAL_EXAM.length;
  document.getElementById('fe-progfill').style.width = '100%';
  document.getElementById('fe-counter').textContent = `${total} / ${total}`;
  document.getElementById('fe-next-btn').style.display = 'none';

  const bySkill = {};
  FINAL_EXAM.forEach((q,i) => {
    if(!bySkill[q.skill]) bySkill[q.skill] = {correct:0, total:0};
    bySkill[q.skill].total++;
    if(feAnswered[i] === q.a) bySkill[q.skill].correct++;
  });
  const correctTotal = Object.values(bySkill).reduce((s,v)=>s+v.correct,0);
  const pct = Math.round(correctTotal / total * 100);
  const passed = pct >= 60;
  tzTrack('final_exam_complete', { score_pct: pct, passed: passed ? 1 : 0 });

  let verdict, verdictColor, verdictIcon;
  if(pct >= 85) { verdict = 'ممتاز! مستواك قوي جداً 🌟'; verdictColor = 'var(--ok-text)'; verdictIcon = '🏆'; }
  else if(pct >= 60) { verdict = 'ناجح — مستواك كويس ومتماسك 👍'; verdictColor = 'var(--ok-text)'; verdictIcon = '✅'; }
  else if(pct >= 40) { verdict = 'لسه مش كفاية — محتاج تراجع كذا حاجة قبل ما تكمل 📖'; verdictColor = 'var(--mid-text)'; verdictIcon = '⚠️'; }
  else { verdict = 'لازم تراجع الدروس من الأول — المستوى لسه ضعيف 🔁'; verdictColor = 'var(--bad-text)'; verdictIcon = '❌'; }

  const skillOrder = ['wortschatz','grammatik','lesen','hoeren','sprechen','schreiben'];
  let weakest = null;
  skillOrder.forEach(sk => {
    if(!bySkill[sk]) return;
    const skPct = bySkill[sk].correct / bySkill[sk].total * 100;
    if(weakest === null || skPct < weakest.pct) weakest = {skill:sk, pct:skPct};
  });

  const skillRowsHtml = skillOrder.map(sk => {
    if(!bySkill[sk]) return '';
    const s = bySkill[sk];
    const skPct = Math.round(s.correct / s.total * 100);
    const barColor = skPct>=70 ? '#10b981' : skPct>=50 ? '#f59e0b' : '#ef4444';
    return `<div style="margin-bottom:10px">
      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;color:var(--text-quin);margin-bottom:4px">
        <span>${FE_SKILL_LABELS[sk]}</span><span>${s.correct}/${s.total} (${skPct}%)</span>
      </div>
      <div style="background:var(--card-soft);border-radius:8px;height:8px;overflow:hidden">
        <div style="width:${skPct}%;background:${barColor};height:100%"></div>
      </div>
    </div>`;
  }).join('');

  const recommendHtml = (weakest && weakest.pct < 100) ? `<div class="gr-note" style="margin-top:14px">
    💡 أكتر مهارة محتاجة شغل: <b>${FE_SKILL_LABELS[weakest.skill]}</b> — راجع الدروس اللي فيها الموضوع ده وجرب الـ Artikel Challenge واختبارات الكتاب تاني.
  </div>` : '';

  document.getElementById('fe-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${verdictIcon}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:4px">نتيجة امتحان تحديد المستوى</div>
    <div style="font-size:15px;font-weight:700;color:${verdictColor};margin-bottom:10px">${verdict}</div>
    <div style="font-size:48px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="font-size:13px;color:var(--text-secondary);margin-bottom:18px">${correctTotal} من ${total} سؤال صح</div>
    <div style="text-align:right">${skillRowsHtml}</div>
    ${recommendHtml}
    <button class="btn btn-sec" style="margin-top:16px;width:100%" onclick="vibe();feAnswered={};feStep=0;saveState();renderFinalExam()">أعد الامتحان 🔄</button>
    <button class="btn btn-pri" style="margin-top:8px;width:100%" onclick="vibe();goTo('s-lesson')">رجوع للدروس 📚</button>
  </div>`;
}

function renderLesson7Cats() {
  let html = CATS7.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory7('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W7,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W7,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W7,cat.key).learned}/${catProgress(W7,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar7-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٤ قواعد — Dativ · Ortsangaben · und/oder/aber · ja/nein/doch</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd7-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٤ نصوص — تدريب عمل، يوم شغل، نادي، أدب الحديث</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge7()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz7()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ7.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls7-cats-container').innerHTML = html;
}

function openCategory7(catKey) {
  currentCatSource = 'lesson7';
  lastCatsScreen = 's-lesson7-cats';
  openCategory(catKey);
}

function startArtikelChallenge7() {
  currentCatSource = 'lesson7';
  lastCatsScreen = 's-lesson7-cats';
  startArtikelChallenge();
}

function grOpen7(idx) {
  grCurrent = GR_DATA7[idx];
  _grBackScreen = 's-grammar7-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar7-list'); };
  goTo('s-grammar');
}

function rdOpenL7(n){
  var item=_RD_L7[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle='📖 نص '+item.scene+' — '+item.title;
  _rdBackScreen='s-rd7-menu';
  rdOpen();
}

function startBookQuiz7() {
  bq7Step = Object.keys(bq7Answered).length < BOOK_QUIZ7.length ? Object.keys(bq7Answered).length : 0;
  renderBookQuiz7();
  goTo('s-bookquiz7');
}

function renderBookQuiz7() {
  const total = BOOK_QUIZ7.length;
  if(Object.keys(bq7Answered).length === total) { showBq7FinalScore(); return; }
  while(bq7Step < total && bq7Answered[bq7Step] !== undefined) bq7Step++;
  if(bq7Step >= total) { showBq7FinalScore(); return; }
  renderBq7Step(bq7Step);
}

function renderBq7Step(idx) {
  const total = BOOK_QUIZ7.length;
  const q = BOOK_QUIZ7[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq7-progfill').style.width = pct + '%';
  document.getElementById('bq7-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq7-next-btn').style.display = 'none';
  const answered = bq7Answered[idx] !== undefined;
  const ans = bq7Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq7(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq7-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq7-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq7(idx, chosen, correct, btn) {
  if(bq7Answered[idx] !== undefined) return;
  bq7Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq7Step(idx);
}

function nextBookQ7() {
  const total = BOOK_QUIZ7.length;
  bq7Step++;
  if(bq7Step >= total) showBq7FinalScore();
  else { renderBq7Step(bq7Step); _resetScroll('bq7-body'); }
}

function showBq7FinalScore() {
  const total = BOOK_QUIZ7.length;
  const correct = Object.entries(bq7Answered).filter(([i,a])=>a===BOOK_QUIZ7[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq7-progfill').style.width = '100%';
  document.getElementById('bq7-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq7-next-btn').style.display = 'none';
  document.getElementById('bq7-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq7Answered={};bq7Step=0;saveState();renderBookQuiz7()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}


function renderLesson8Cats() {
  let html = CATS8.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory8('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W8,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W8,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W8,cat.key).learned}/${catProgress(W8,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar8-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">قاعدتين — Imperativ · dürfen/müssen/sollen</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd8-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٦ نصوص — فيتنس، حادثة، عند الدكتور، المستشفى</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge8()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz8()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ8.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls8-cats-container').innerHTML = html;
}

function openCategory8(catKey) {
  currentCatSource = 'lesson8';
  lastCatsScreen = 's-lesson8-cats';
  openCategory(catKey);
}

function startArtikelChallenge8() {
  currentCatSource = 'lesson8';
  lastCatsScreen = 's-lesson8-cats';
  startArtikelChallenge();
}

function grOpen8(idx) {
  grCurrent = GR_DATA8[idx];
  _grBackScreen = 's-grammar8-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar8-list'); };
  goTo('s-grammar');
}

function rdOpenL8(n){
  var item=_RD_L8[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle='📖 نص '+item.scene+' — '+item.title;
  _rdBackScreen='s-rd8-menu';
  rdOpen();
}

function startBookQuiz8() {
  bq8Step = Object.keys(bq8Answered).length < BOOK_QUIZ8.length ? Object.keys(bq8Answered).length : 0;
  renderBookQuiz8();
  goTo('s-bookquiz8');
}

function renderBookQuiz8() {
  const total = BOOK_QUIZ8.length;
  if(Object.keys(bq8Answered).length === total) { showBq8FinalScore(); return; }
  while(bq8Step < total && bq8Answered[bq8Step] !== undefined) bq8Step++;
  if(bq8Step >= total) { showBq8FinalScore(); return; }
  renderBq8Step(bq8Step);
}

function renderBq8Step(idx) {
  const total = BOOK_QUIZ8.length;
  const q = BOOK_QUIZ8[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq8-progfill').style.width = pct + '%';
  document.getElementById('bq8-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq8-next-btn').style.display = 'none';
  const answered = bq8Answered[idx] !== undefined;
  const ans = bq8Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq8(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq8-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq8-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq8(idx, chosen, correct, btn) {
  if(bq8Answered[idx] !== undefined) return;
  bq8Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq8Step(idx);
}

function nextBookQ8() {
  const total = BOOK_QUIZ8.length;
  bq8Step++;
  if(bq8Step >= total) showBq8FinalScore();
  else { renderBq8Step(bq8Step); _resetScroll('bq8-body'); }
}

function showBq8FinalScore() {
  const total = BOOK_QUIZ8.length;
  const correct = Object.entries(bq8Answered).filter(([i,a])=>a===BOOK_QUIZ8[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq8-progfill').style.width = '100%';
  document.getElementById('bq8-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq8-next-btn').style.display = 'none';
  document.getElementById('bq8-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq8Answered={};bq8Step=0;saveState();renderBookQuiz8()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}

function renderLesson6Cats() {
  let html = CATS6.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory6('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W6,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W6,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W6,cat.key).learned}/${catProgress(W6,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar6-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٤ قواعد — Ordinalzahlen · Präteritum · Akkusativ · Trennbare Verben</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd6-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٥ نصوص — حفلات، رسائل، مطعم، فعاليات</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge6()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz6()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ6.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls6-cats-container').innerHTML = html;
}

function openCategory6(catKey) {
  currentCatSource = 'lesson6';
  lastCatsScreen = 's-lesson6-cats';
  openCategory(catKey);
}

function startArtikelChallenge6() {
  currentCatSource = 'lesson6';
  lastCatsScreen = 's-lesson6-cats';
  startArtikelChallenge();
}

function grOpen6(idx) {
  grCurrent = GR_DATA6[idx];
  _grBackScreen = 's-grammar6-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar6-list'); };
  goTo('s-grammar');
}

function rdOpenL6(n){
  var item=_RD_L6[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle='📖 نص '+item.scene+' — '+item.title;
  _rdBackScreen='s-rd6-menu';
  rdOpen();
}

function startBookQuiz6() {
  bq6Step = Object.keys(bq6Answered).length < BOOK_QUIZ6.length ? Object.keys(bq6Answered).length : 0;
  renderBookQuiz6();
  goTo('s-bookquiz6');
}

function renderBookQuiz6() {
  const total = BOOK_QUIZ6.length;
  if(Object.keys(bq6Answered).length === total) { showBq6FinalScore(); return; }
  while(bq6Step < total && bq6Answered[bq6Step] !== undefined) bq6Step++;
  if(bq6Step >= total) { showBq6FinalScore(); return; }
  renderBq6Step(bq6Step);
}

function renderBq6Step(idx) {
  const total = BOOK_QUIZ6.length;
  const q = BOOK_QUIZ6[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq6-progfill').style.width = pct + '%';
  document.getElementById('bq6-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq6-next-btn').style.display = 'none';
  const answered = bq6Answered[idx] !== undefined;
  const ans = bq6Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq6(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq6-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq6-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq6(idx, chosen, correct, btn) {
  if(bq6Answered[idx] !== undefined) return;
  bq6Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq6Step(idx);
}

function nextBookQ6() {
  const total = BOOK_QUIZ6.length;
  bq6Step++;
  if(bq6Step >= total) showBq6FinalScore();
  else { renderBq6Step(bq6Step); _resetScroll('bq6-body'); }
}

function showBq6FinalScore() {
  const total = BOOK_QUIZ6.length;
  const correct = Object.entries(bq6Answered).filter(([i,a])=>a===BOOK_QUIZ6[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq6-progfill').style.width = '100%';
  document.getElementById('bq6-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq6-next-btn').style.display = 'none';
  document.getElementById('bq6-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq6Answered={};bq6Step=0;saveState();renderBookQuiz6()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}


function renderLesson5Cats() {
  let html = CATS5.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory5('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W5,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W5,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W5,cat.key).learned}/${catProgress(W5,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar5-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٤ قواعد — Uhrzeit · Termine · Possessivartikel · Modalverben</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd5-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٣ نصوص — رسائل ومحادثات وأدب الكلام</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge5()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz5()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ5.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls5-cats-container').innerHTML = html;
}

function openCategory5(catKey) {
  currentCatSource = 'lesson5';
  lastCatsScreen = 's-lesson5-cats';
  openCategory(catKey);
}

function startArtikelChallenge5() {
  currentCatSource = 'lesson5';
  lastCatsScreen = 's-lesson5-cats';
  startArtikelChallenge();
}

function grOpen5(idx) {
  grCurrent = GR_DATA5[idx];
  _grBackScreen = 's-grammar5-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar5-list'); };
  goTo('s-grammar');
}

function rdOpenL5(n){
  var item=_RD_L5[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle='📖 نص '+item.scene+' — '+item.title;
  _rdBackScreen='s-rd5-menu';
  rdOpen();
}

function startBookQuiz5() {
  bq5Step = Object.keys(bq5Answered).length < BOOK_QUIZ5.length ? Object.keys(bq5Answered).length : 0;
  renderBookQuiz5();
  goTo('s-bookquiz5');
}

function renderBookQuiz5() {
  const total = BOOK_QUIZ5.length;
  if(Object.keys(bq5Answered).length === total) { showBq5FinalScore(); return; }
  while(bq5Step < total && bq5Answered[bq5Step] !== undefined) bq5Step++;
  if(bq5Step >= total) { showBq5FinalScore(); return; }
  renderBq5Step(bq5Step);
}

function renderBq5Step(idx) {
  const total = BOOK_QUIZ5.length;
  const q = BOOK_QUIZ5[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq5-progfill').style.width = pct + '%';
  document.getElementById('bq5-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq5-next-btn').style.display = 'none';
  const answered = bq5Answered[idx] !== undefined;
  const ans = bq5Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq5(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq5-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq5-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq5(idx, chosen, correct, btn) {
  if(bq5Answered[idx] !== undefined) return;
  bq5Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq5Step(idx);
}

function nextBookQ5() {
  const total = BOOK_QUIZ5.length;
  bq5Step++;
  if(bq5Step >= total) showBq5FinalScore();
  else { renderBq5Step(bq5Step); _resetScroll('bq5-body'); }
}

function showBq5FinalScore() {
  const total = BOOK_QUIZ5.length;
  const correct = Object.entries(bq5Answered).filter(([i,a])=>a===BOOK_QUIZ5[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq5-progfill').style.width = '100%';
  document.getElementById('bq5-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq5-next-btn').style.display = 'none';
  document.getElementById('bq5-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq5Answered={};bq5Step=0;saveState();renderBookQuiz5()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}


function renderLesson4Cats() {
  let html = CATS4.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory4('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W4,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W4,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W4,cat.key).learned}/${catProgress(W4,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar4-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٤ قواعد — Akkusativ · mögen · möchten · Satzposition</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd4-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٥ نصوص — أكل وطبخ ومطاعم</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge4()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz4()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ4.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls4-cats-container').innerHTML = html;
}

function openCategory4(catKey) {
  currentCatSource = 'lesson4';
  lastCatsScreen = 's-lesson4-cats';
  openCategory(catKey);
}

function startArtikelChallenge4() {
  currentCatSource = 'lesson4';
  lastCatsScreen = 's-lesson4-cats';
  startArtikelChallenge();
}

function grOpen4(idx) {
  grCurrent = GR_DATA4[idx];
  _grBackScreen = 's-grammar4-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar4-list'); };
  goTo('s-grammar');
}

function rdOpenL4(n){
  var item=_RD_L4[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle='📖 نص '+item.scene+' — '+item.title;
  _rdBackScreen='s-rd4-menu';
  rdOpen();
}

function startBookQuiz4() {
  bq4Step = Object.keys(bq4Answered).length < BOOK_QUIZ4.length ? Object.keys(bq4Answered).length : 0;
  renderBookQuiz4();
  goTo('s-bookquiz4');
}

function renderBookQuiz4() {
  const total = BOOK_QUIZ4.length;
  if(Object.keys(bq4Answered).length === total) { showBq4FinalScore(); return; }
  while(bq4Step < total && bq4Answered[bq4Step] !== undefined) bq4Step++;
  if(bq4Step >= total) { showBq4FinalScore(); return; }
  renderBq4Step(bq4Step);
}

function renderBq4Step(idx) {
  const total = BOOK_QUIZ4.length;
  const q = BOOK_QUIZ4[idx];
  const pct = Math.round((idx / total) * 100);
  document.getElementById('bq4-progfill').style.width = pct + '%';
  document.getElementById('bq4-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq4-next-btn').style.display = 'none';
  const answered = bq4Answered[idx] !== undefined;
  const ans = bq4Answered[idx];
  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBq4(${idx},'${o.replace(/'/g,"\\'")}','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');
  const fbHtml = answered ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>` : '';
  document.getElementById('bq4-body').innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — ${q.section}</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="bq-opts">${optsHtml}</div>
    ${fbHtml}
  </div>`;
  if(answered) {
    const nextBtn = document.getElementById('bq4-next-btn');
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function ansBq4(idx, chosen, correct, btn) {
  if(bq4Answered[idx] !== undefined) return;
  bq4Answered[idx] = chosen;
  saveState();
  if(chosen === correct) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  renderBq4Step(idx);
}

function nextBookQ4() {
  const total = BOOK_QUIZ4.length;
  bq4Step++;
  if(bq4Step >= total) showBq4FinalScore();
  else { renderBq4Step(bq4Step); _resetScroll('bq4-body'); }
}

function showBq4FinalScore() {
  const total = BOOK_QUIZ4.length;
  const correct = Object.entries(bq4Answered).filter(([i,a])=>a===BOOK_QUIZ4[i]?.a).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);
  document.getElementById('bq4-progfill').style.width = '100%';
  document.getElementById('bq4-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq4-next-btn').style.display = 'none';
  document.getElementById('bq4-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bq4Answered={};bq4Step=0;saveState();renderBookQuiz4()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}


function renderLesson3Cats() {
  let html = CATS3.map(cat =>
    `<div class="ls-cat-card" onclick="vibe(); openCategory3('${cat.key}')" style="border-right-color:${cat.color}">
      <div class="ls-cat-ico" style="background:${cat.bg}">${cat.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${cat.name}</div>
        <div class="ls-cat-count">${catProgress(W3,cat.key).n} كلمة</div>
        <div class="ls-cat-prog"><div class="ls-cat-bar"><div class="ls-cat-bar-f" style="width:${catProgress(W3,cat.key).pct}%;background:${cat.color}"></div></div><span style="font-size:10px;font-weight:800;color:var(--text-tertiary)">${catProgress(W3,cat.key).learned}/${catProgress(W3,cat.key).n}</span></div>
      </div>
      <div style="color:${cat.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`
  ).join('');
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-grammar3-list')" style="border-right-color:var(--text-primary)">
    <div class="ls-cat-ico" style="background:var(--card-soft)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--text-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="12" y1="8" x2="16" y2="8"/><line x1="10" y1="12" x2="16" y2="12"/><line x1="12" y1="16" x2="16" y2="16"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name">القواعد</div><div class="ls-cat-count">٣ قواعد — Artikel · Imperativ · Adjektiv</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--card-soft)"><div class="ls-cat-bar-f" style="width:100%;background:#111827;opacity:.15"></div></div></div></div>
    <div><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe();goTo('s-rd3-menu')" style="border-right-color:#06b6d4">
    <div class="ls-cat-ico" style="background:#ecfeff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#0891b2">القراءة</div><div class="ls-cat-count">٧ نصوص — مدن وفعاليات وفصول</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#cffafe"><div class="ls-cat-bar-f" style="width:100%;background:#06b6d4;opacity:.3"></div></div></div></div>
    <div style="color:#06b6d4"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startArtikelChallenge3()" style="border-right-color:#8b5cf6">
    <div class="ls-cat-ico" style="background:#f3e8ff"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#7c3aed">Artikel Challenge</div><div class="ls-cat-count">اختبار ذكي — der / die / das</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:#f3e8ff"><div class="ls-cat-bar-f" style="width:100%;background:#8b5cf6;opacity:.3"></div></div></div></div>
    <div style="color:#8b5cf6"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  html += `<div class="ls-cat-card" onclick="vibe(); startBookQuiz3()" style="border-right-color:#f59e0b">
    <div class="ls-cat-ico" style="background:var(--tint-orange)"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg></div>
    <div class="ls-cat-info"><div class="ls-cat-name" style="color:#d97706">اختبر نفسك</div><div class="ls-cat-count">أسئلة من الكتاب — ${BOOK_QUIZ3.length} سؤال</div><div class="ls-cat-prog"><div class="ls-cat-bar" style="background:var(--tint-orange)"><div class="ls-cat-bar-f" style="width:100%;background:#f59e0b;opacity:.3"></div></div></div></div>
    <div style="color:#f59e0b"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
  </div>`;
  document.getElementById('ls3-cats-container').innerHTML = html;
}

function openCategory3(catKey) {
  currentCatSource = 'lesson3';
  lastCatsScreen = 's-lesson3-cats';
  openCategory(catKey);
}

function startArtikelChallenge3() {
  currentCatSource = 'lesson3';
  lastCatsScreen = 's-lesson3-cats';
  startArtikelChallenge();
}

function grOpen3(idx) {  grCurrent = GR_DATA3[idx];
  _grBackScreen = 's-grammar3-list';
  document.getElementById('gr-screen-title').textContent = grCurrent.title;
  var h = '';
  grCurrent.sections.forEach(function(sec) {
    h += '<div class="gr-card">';
    h += '<span class="gr-tag">' + sec.tag + '</span>';
    h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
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
      sec.table.headers.forEach(function(hdr){ h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row){
        h += '<tr>'; row.forEach(function(cell){ h += '<td>' + cell + '</td>'; }); h += '</tr>';
      });
      h += '</tbody></table>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('gr-body').innerHTML = h;
  document.getElementById('gr-back-btn').onclick = function(){ vibe(); goTo('s-grammar3-list'); };
  goTo('s-grammar');
}

function rdOpenL3(n){
  var item=_RD_L3[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle="📖 نص "+item.scene+" — "+item.title;
  _rdBackScreen='s-rd3-menu';
  rdOpen();
}


function goToNextCat() {
  const cats = getActiveCATS();
  const idx = cats.findIndex(c => c.key === currentCatKey);
  if(idx >= 0 && idx < cats.length - 1) {
    appState.currentCategoryIndex = idx + 1;
    openCategory(cats[idx + 1].key);
    goTo('s-catdetail');
  } else {
    goTo('s-home');
  }
}

window._ansQ = (btn,ch,cor,de) => {
  window.speechSynthesis.cancel();
  document.querySelectorAll('.qo').forEach(b=>b.style.pointerEvents='none');
  const qfb=document.getElementById('qfb');
  if(ch===cor){
    playSfx('cor');vibe(30);btn.classList.add('flash-green');
    qs++;xp+=10;sessionXP+=10;updateXPUI();showFloatingXP(btn);
    qfb.style.color='var(--ok-text)';qfb.textContent=sh(msgs)[0];
    updateStats(de,true);
    if(!qBad.some(x=>x.de===de)){if(!lrnW.has(de))sessionNewLearned++;lrnW.add(de);revW.delete(de);}
  } else {
    playSfx('wrg');vibe([30,50,30]);btn.classList.add('shake','wrg');
    appState.hasMistakes=true;
    document.querySelectorAll('.qo').forEach(b=>{if(b.textContent.trim()===cor.trim())b.classList.add('flash-green');});
    qfb.style.color='var(--bad-text)';qfb.textContent='❌ الصح: '+cor;
    updateStats(de,false);
    const obj=findQuizWord(de);
    if(obj&&!qBad.some(x=>x.de===de))qBad.push(obj);
    if(!revW.has(de)&&lrnW.has(de))sessionMovedToRev++;
    revW.add(de);lrnW.delete(de);
    if(obj&&!quizInserted.has(de)){quizInserted.add(de);const at=qi+2+Math.floor(Math.random()*2);quizW.splice(at,0,obj);}
  }
  saveState();qi++;setTimeout(renderQ,1500);
};
window.ansQ=function(b,c,cor,de){ window._ansQ&&window._ansQ(b,c,cor,de); };


function renderBqSpell(idx, q, bodyId, nextBtnId, quizKey) {
  const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
  const answered = store[idx] !== undefined;
  const savedAns = store[idx];

  const word = q.de;
  let shuffled, history;

  // If not yet answered, build fresh puzzle
  if(!answered) {
    shuffled = [...word].sort(() => Math.random()-.5);
    let t = 0;
    while(shuffled.join('') === word && t < 15) { shuffled = [...word].sort(() => Math.random()-.5); t++; }
  } else {
    // Already answered — show result state
    shuffled = [...word].sort(() => Math.random()-.5);
  }

  const slotsHtml = [...word].map((ch, i) => {
    if(answered) {
      const correct = savedAns === word;
      return `<div class="spell-slot ${correct ? 'cor' : (savedAns && savedAns[i]===ch ? 'cor' : 'wrg')}">${answered ? (savedAns[i]||'?') : ''}</div>`;
    }
    return `<div class="spell-slot" id="bqsp-slot-${idx}-${i}"></div>`;
  }).join('');

  const tilesHtml = answered ? '' : shuffled.map((ch, i) =>
    `<button class="spell-tile" data-bqidx="${idx}" data-tidx="${i}" data-qkey="${quizKey}" onclick="vibe(10); tapBqSpellTile('${quizKey}',${idx},${i})">${ch}</button>`
  ).join('');

  const fbHtml = answered
    ? `<div class="bq-feedback ${savedAns===word?'bq-fb-cor':'bq-fb-wrg'}">${savedAns===word?'✅ صح! '+word:'❌ الصحيح: '+word}</div>`
    : '';

  const specKeys = ['ä','ö','ü','ß','Ä','Ö','Ü'].map(k =>
    `<button class="spell-spec-key" onclick="insertBqSpecialChar('${k}','${quizKey}',${idx})">${k}</button>`
  ).join('');

  document.getElementById(bodyId).innerHTML = `<div class="bq-card fade-up">
    <div class="bq-num">سؤال ${idx+1} — تهجئة ✏️</div>
    <div class="bq-q">${bidiFix(q.q)}</div>
    <div class="spell-slots" id="bqsp-slots-${idx}" dir="ltr">${slotsHtml}</div>
    ${answered ? '' : `
    <div class="spell-mode-toggle" style="margin-top:12px">
      <button class="spell-mode-btn on" id="bqsp-tab-tiles-${idx}" onclick="vibe(10);switchBqSpellMode('tiles','${quizKey}',${idx})">🔡 بطاقات</button>
      <button class="spell-mode-btn" id="bqsp-tab-kbd-${idx}" onclick="vibe(10);switchBqSpellMode('keyboard','${quizKey}',${idx})">⌨️ لوحة المفاتيح</button>
    </div>
    <div id="bqsp-tiles-wrap-${idx}">
      <div class="spell-tiles" id="bqsp-tiles-${idx}" style="margin-top:10px">${tilesHtml}</div>
      <div style="text-align:center;margin-top:8px">
        <button class="spell-back-btn" onclick="vibe(10); bqSpellBack('${quizKey}',${idx})">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>
          مسح آخر حرف
        </button>
      </div>
    </div>
    <div id="bqsp-kbd-wrap-${idx}" class="spell-kbd-section" style="display:none">
      <div class="spell-special-keys">${specKeys}</div>
      <input class="spell-kbd-input" id="bqsp-kbd-input-${idx}" type="text" maxlength="${word.length+2}"
        placeholder="اكتب هنا..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
        oninput="onBqSpellKbdInput('${quizKey}',${idx})" onkeydown="if(event.key==='Enter'){event.preventDefault();submitBqSpellKbd('${quizKey}',${idx});}">
      <button class="spell-submit-btn" onclick="vibe();submitBqSpellKbd('${quizKey}',${idx})">تأكيد ✓</button>
    </div>`}
    ${fbHtml}
  </div>`;

  if(!window._bqSpellState) window._bqSpellState = {};
  window._bqSpellState[quizKey+'_'+idx] = { shuffled, history: [] };

  if(answered) {
    const nextBtn = document.getElementById(nextBtnId);
    const total = quizKey === 'bq1' ? BOOK_QUIZ.length : BOOK_QUIZ2.length;
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
  if(!answered) spk(word);
}

function tapBqSpellTile(quizKey, qIdx, tileIdx) {
  const key = quizKey+'_'+qIdx;
  if(!window._bqSpellState || !window._bqSpellState[key]) return;
  const state = window._bqSpellState[key];
  if(state.history.includes(tileIdx)) return;
  state.history.push(tileIdx);

  const quizArr = quizKey === 'bq1' ? BOOK_QUIZ : BOOK_QUIZ2;
  const word = quizArr[qIdx].de;
  const placed = state.history.map(i => state.shuffled[i]);

  // Update slots
  const slots = document.querySelectorAll(`#bqsp-slots-${qIdx} .spell-slot`);
  slots.forEach((el, i) => {
    if(placed[i] !== undefined) { el.textContent = placed[i]; el.classList.add('filled'); }
  });
  // Mark tile
  const tile = document.querySelector(`.spell-tile[data-bqidx="${qIdx}"][data-tidx="${tileIdx}"]`);
  if(tile) tile.classList.add('used');

  // Auto-check
  if(state.history.length === word.length) {
    const answer = placed.join('');
    const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
    store[qIdx] = answer;
    saveState();
    const isCorrect = answer === word;
    if(isCorrect) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
    // Re-render to show result state
    const bodyId = quizKey === 'bq1' ? 'bq-body' : 'bq2-body';
    const nextBtnId = quizKey === 'bq1' ? 'bq-next-btn' : 'bq2-next-btn';
    setTimeout(() => renderBqSpell(qIdx, quizArr[qIdx], bodyId, nextBtnId, quizKey), 400);
  }
}

function bqSpellBack(quizKey, qIdx) {
  const key = quizKey+'_'+qIdx;
  if(!window._bqSpellState || !window._bqSpellState[key]) return;
  const state = window._bqSpellState[key];
  if(!state.history.length) return;
  const lastIdx = state.history.pop();
  const placed = state.history.map(i => state.shuffled[i]);
  const slots = document.querySelectorAll(`#bqsp-slots-${qIdx} .spell-slot`);
  slots.forEach((el, i) => {
    if(placed[i] !== undefined) { el.textContent = placed[i]; el.classList.add('filled'); }
    else { el.textContent = ''; el.classList.remove('filled'); }
  });
  const tile = document.querySelector(`.spell-tile[data-bqidx="${qIdx}"][data-tidx="${lastIdx}"]`);
  if(tile) tile.classList.remove('used');
}

function switchBqSpellMode(mode, quizKey, idx) {
  const isKbd = mode === 'keyboard';
  const tabTiles = document.getElementById(`bqsp-tab-tiles-${idx}`);
  const tabKbd = document.getElementById(`bqsp-tab-kbd-${idx}`);
  const tilesWrap = document.getElementById(`bqsp-tiles-wrap-${idx}`);
  const kbdWrap = document.getElementById(`bqsp-kbd-wrap-${idx}`);
  if(tabTiles) tabTiles.classList.toggle('on', !isKbd);
  if(tabKbd) tabKbd.classList.toggle('on', isKbd);
  if(tilesWrap) tilesWrap.style.display = isKbd ? 'none' : 'block';
  if(kbdWrap) kbdWrap.style.display = isKbd ? 'flex' : 'none';
  if(isKbd) {
    const inp = document.getElementById(`bqsp-kbd-input-${idx}`);
    if(inp) { inp.value = ''; setTimeout(() => inp.focus(), 80); }
    document.querySelectorAll(`#bqsp-slots-${idx} .spell-slot`).forEach(el => {
      el.textContent=''; el.classList.remove('filled','cor','wrg');
    });
    const key = quizKey+'_'+idx;
    if(window._bqSpellState && window._bqSpellState[key]) window._bqSpellState[key].history=[];
  }
}
function insertBqSpecialChar(ch, quizKey, idx) {
  const inp = document.getElementById(`bqsp-kbd-input-${idx}`);
  if(!inp) return;
  const pos = inp.selectionStart || inp.value.length;
  inp.value = inp.value.slice(0,pos)+ch+inp.value.slice(inp.selectionEnd||pos);
  inp.selectionStart = inp.selectionEnd = pos+1;
  inp.focus();
  onBqSpellKbdInput(quizKey, idx);
}
function onBqSpellKbdInput(quizKey, idx) {
  const inp = document.getElementById(`bqsp-kbd-input-${idx}`);
  if(!inp) return;
  const val = inp.value;
  const slots = document.querySelectorAll(`#bqsp-slots-${idx} .spell-slot`);
  slots.forEach((el, i) => {
    if(val[i] !== undefined) { el.textContent=val[i]; el.classList.add('filled'); }
    else { el.textContent=''; el.classList.remove('filled'); }
  });
}
function submitBqSpellKbd(quizKey, idx) {
  const inp = document.getElementById(`bqsp-kbd-input-${idx}`);
  if(!inp || !inp.value.trim()) return;
  const store = quizKey==='bq1' ? bqAnswered : bq2Answered;
  if(store[idx] !== undefined) return;
  store[idx] = inp.value.trim();
  saveState();
  const quizArr = quizKey==='bq1' ? BOOK_QUIZ : BOOK_QUIZ2;
  const isCorrect = inp.value.trim() === quizArr[idx].de;
  if(isCorrect) { playSfx('cor'); vibe(30); } else { playSfx('wrg'); vibe([30,50,30]); }
  const bodyId = quizKey==='bq1' ? 'bq-body' : 'bq2-body';
  const nextBtnId = quizKey==='bq1' ? 'bq-next-btn' : 'bq2-next-btn';
  setTimeout(() => renderBqSpell(idx, quizArr[idx], bodyId, nextBtnId, quizKey), 400);
}

function renderBookQuiz() {
  const total = BOOK_QUIZ.length;
  // If all answered, show final score
  if(Object.keys(bqAnswered).length === total) {
    showBqFinalScore();
    return;
  }
  // Find next unanswered step
  if(bqAnswered[bqStep] !== undefined) {
    // advance to next unanswered
    while(bqStep < total && bqAnswered[bqStep] !== undefined) bqStep++;
    if(bqStep >= total) { showBqFinalScore(); return; }
  }
  renderBqStep(bqStep);
}

function renderBqStep(idx) {
  const total = BOOK_QUIZ.length;
  const q = BOOK_QUIZ[idx];
  const pct = Math.round((idx / total) * 100);

  document.getElementById('bq-progfill').style.width = pct + '%';
  document.getElementById('bq-counter').textContent = `${idx + 1} / ${total}`;
  document.getElementById('bq-next-btn').style.display = 'none';

  const answered = bqAnswered[idx] !== undefined;
  const ans = bqAnswered[idx];

  // SPELL type
  if(q.type === 'spell') {
    renderBqSpell(idx, q, 'bq-body', 'bq-next-btn', 'bq1');
    return;
  }
  // SPEAK type
  if(q.type === 'speak') {
    renderBqSpeak(idx, q, 'bq-body', 'bq-next-btn', 'bq1');
    return;
  }

  let optsHtml = q.opts.map(o => {
    let cls = 'bq-opt';
    if(answered){ if(o===q.a) cls+=' cor'; else if(o===ans&&ans!==q.a) cls+=' wrg'; }
    return `<button class="${cls}" onclick="ansBookQ(${idx},'${o.replace(/'/g,"\\'")  }','${q.a.replace(/'/g,"\\'")}',this)"${answered?' disabled style="cursor:default;"':''}>${o}</button>`;
  }).join('');

  const fbHtml = answered
    ? `<div class="bq-feedback ${ans===q.a?'bq-fb-cor':'bq-fb-wrg'}">${bidiFix(ans===q.a?'✅ صح! '+q.a:'❌ الصحيح: '+q.a)}</div>`
    : '';

  document.getElementById('bq-body').innerHTML = `<div class="bq-card fade-up" id="bqcard-${idx}">
    <div class="bq-num">سؤال ${idx+1} — ${getQTypeName(q.type)}</div>
    <div class="bq-q">${formatQText(q.q)}</div>
    <div class="bq-opts" id="bqopts-${idx}">${optsHtml}</div>
    ${fbHtml}
  </div>`;

  if(answered) {
    const isLast = (idx + 1 >= total);
    const nextBtn = document.getElementById('bq-next-btn');
    nextBtn.textContent = isLast ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
}

function nextBookQ() {
  const total = BOOK_QUIZ.length;
  bqStep++;
  if(bqStep >= total) {
    showBqFinalScore();
  } else {
    renderBqStep(bqStep);
    _resetScroll('bq-body');
  }
}


function bqCorrectAnswer(quiz, i) {
  const q = quiz[i];
  if(!q) return undefined;
  if(q.type === 'spell') return q.de;
  if(q.type === 'speak') return 'correct';
  return q.a;
}
function showBqFinalScore() {
  const total = BOOK_QUIZ.length;
  const correct = Object.entries(bqAnswered).filter(([i,a])=>a===bqCorrectAnswer(BOOK_QUIZ,i)).length;
  const wrong = total - correct;
  const pct = Math.round(correct / total * 100);

  document.getElementById('bq-progfill').style.width = '100%';
  document.getElementById('bq-counter').textContent = `${total} / ${total}`;
  document.getElementById('bq-next-btn').style.display = 'none';

  document.getElementById('bq-body').innerHTML = `<div class="bq-score-box fade-up">
    <div style="font-size:48px;margin-bottom:12px">${pct>=80?'🏆':pct>=60?'👍':'💪'}</div>
    <div style="font-size:22px;font-weight:900;color:var(--text-primary);margin-bottom:8px">النتيجة النهائية</div>
    <div style="font-size:42px;font-weight:900;color:#6366f1;margin-bottom:4px">${pct}%</div>
    <div style="display:flex;gap:16px;justify-content:center;margin:12px 0">
      <div style="text-align:center;background:#dcfce7;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#166534">${correct}</div>
        <div style="font-size:12px;font-weight:700;color:#166534">إجابة صح ✅</div>
      </div>
      <div style="text-align:center;background:#fee2e2;border-radius:14px;padding:12px 20px">
        <div style="font-size:28px;font-weight:900;color:#991b1b">${wrong}</div>
        <div style="font-size:12px;font-weight:700;color:#991b1b">إجابة غلط ❌</div>
      </div>
    </div>
    <button class="btn btn-sec" style="margin-top:12px;width:100%" onclick="vibe();bqAnswered={};bqStep=0;saveState();renderBookQuiz()">ابدأ من أول وجديد 🔄</button>
  </div>`;
}
function getQTypeName(type) { return {mc:"اختيار متعدد",fill:"أكمل الفراغ",conj:"تصريف فعل",sentence:"رتّب الجملة",spell:"تهجئة ✏️",speak:"نطق 🎤"}[type]||type; }

// ── Format bilingual question text ──
// يعزل الكلام الألماني جوه الجمل العربي — عشان علامات الترقيم (? ! .) والاقتباس متطلعش في الناحية الغلط
function bidiFix(text) {
  if(text == null) return text;
  text = String(text);
  if(!/[\u0600-\u06FF]/.test(text) || !/[A-Za-zÄÖÜäöüß]/.test(text) || /<[a-z]/i.test(text)) return text;
  return text.replace(/'[^'\u0600-\u06FF]*?[A-Za-zÄÖÜäöüß][^'\u0600-\u06FF]*?'|[A-Za-zÄÖÜäöüß][A-Za-zÄÖÜäöüß0-9 ,\-'’\/_.]*[A-Za-zÄÖÜäöüß0-9_](?:\s*(?:\.{3}|…))?[.?!]*|[A-Za-zÄÖÜäöüß][.?!]*/g,
    m => '<span dir="ltr">' + m + '</span>');
}
function formatQText(text) {
  if(!text) return text;
  // Pattern 1: Arabic intro: 'German sentence' (optional trailing Arabic)
  const m1 = text.match(/^([^']*?:)\s*('[\s\S]*?')(.*)$/);
  if(m1) {
    const arabic = m1[1].trim();
    const trailing = (m1[3]||'').replace(/^[\s—–-]+/,'').trim();
    const trailingHtml = trailing ? `<span style="display:block;margin-top:4px;text-align:right">${bidiFix(trailing)}</span>` : '';
    return `<span style="display:block;text-align:right;margin-bottom:4px">${bidiFix(arabic)}</span><span class="bq-german-block">${m1[2]}</span>${trailingHtml}`;
  }
  // Pattern 2: 'German sentence' — Arabic
  const m2 = text.match(/^('[\s\S]*?')\s*[—–-]\s*(.+)$/);
  if(m2) {
    return `<span style="display:block;text-align:right;margin-bottom:4px">${bidiFix(m2[2])}</span><span class="bq-german-block">${m2[1]}</span>`;
  }
  return bidiFix(text);
}

// ── Word images via loremflickr ──
function getWordImg(w) {
  const kwMap = {
    grüßen:'greeting wave', befinden:'emotions happy', vorstellen:'meeting introduction',
    verben:'action people', wfragen:'question thinking', laender:'world travel',
    imkurs:'classroom study', wendungen:'speech conversation', zahlen:'numbers math',
    buchstaben:'alphabet letters', hobbys:'hobby sport leisure', berufe:'work profession job',
    zahlen2:'counting numbers', wochentage:'calendar week', zeit2:'clock time watch',
    persinfo:'identity document', verben2:'people activity', wendungen2:'friends talking',
  };
  const wkw = {
    'Hallo':'greeting wave hands','Guten Morgen':'sunrise morning coffee','Guten Abend':'evening sunset dusk',
    'Gute Nacht':'night stars sleep','Deutschland':'berlin germany','Österreich':'austria vienna',
    'die Schweiz':'switzerland mountain','der Arzt':'doctor medical hospital','das Krankenhaus':'hospital building',
    'das Restaurant':'restaurant dining food','das Auto':'car automobile','das Taxi':'taxi yellow cab',
    'die Schule':'school children classroom','die Universität':'university campus students',
    'das Schwimmbad':'swimming pool water','kochen':'cooking kitchen chef','reisen':'travel suitcase luggage',
    'das Wochenende':'weekend relax park','der Kurs':'course learning class','die Firma':'office business work',
    'spielen':'playing sport fun','singen':'singing music concert','tanzen':'dancing music party',
    'fotografieren':'photography camera','der Friseur':'hairdresser salon','das Foto':'photo camera',
    'Montag':'monday start week','Freitag':'friday celebration','der Abend':'evening night city',
    'der Name':'name tag identity','die Stadt':'city skyline urban',
  };
  const de = w.de.replace(/^(der|die|das)\s+/i,'').split(/[,\s]/)[0];
  const kw = wkw[w.de] || wkw[de] || kwMap[w.cat] || de;
  return `https://loremflickr.com/300/180/${encodeURIComponent(kw)}`;
}

// ── Levenshtein for fuzzy speech matching ──
function levenshtein(a, b) {
  const m=a.length,n=b.length;
  const dp=Array.from({length:m+1},(_,i)=>Array.from({length:n+1},(_,j)=>i===0?j:j===0?i:0));
  for(let i=1;i<=m;i++) for(let j=1;j<=n;j++) dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
  return dp[m][n];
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
  r.lang = 'de-DE';
  r.interimResults = false;
  r.maxAlternatives = 5;
  r.continuous = false;

  let resultFired = false;
  let ended = false;

  // Auto-timeout: if phone gives no result within 8s → fallback
  const timeout = setTimeout(() => {
    if (!resultFired) {
      resultFired = true; // يمنع إن onend ينادي onFail تاني بعد الـ abort
      try { r.abort(); } catch(e) {}
      if (!ended) onFail('timeout');
    }
  }, 8000);

  r.onresult = (e) => {
    resultFired = true;
    clearTimeout(timeout);
    const transcripts = Array.from(e.results[0]).map(a => a.transcript.toLowerCase().trim()).filter(t => t.length > 0);
    const target = targetDe.toLowerCase().replace(/[^\wäöüß\s]/g, '').trim();
    const isOk = transcripts.some(said =>
      target === said ||
      (said.length >= Math.ceil(target.length * 0.6) && target.includes(said)) ||
      said.includes(target) ||
      levenshtein(said, target) <= Math.ceil(target.length * 0.38)
    );
    const bestSaid = transcripts[0] || '';
    onSuccess(isOk, bestSaid);
  };

  r.onnomatch = () => {
    clearTimeout(timeout);
    if (!resultFired) { resultFired = true; onFail('nomatch'); }
  };

  r.onerror = (e) => {
    clearTimeout(timeout);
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

// ── Book quiz SPEAK type ──
function renderBqSpeak(idx, q, bodyId, nextBtnId, quizKey) {
  const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
  const answered = store[idx] !== undefined;
  const savedAns = store[idx];
  const isCorrect = savedAns === 'correct';
  const fbHtml = answered
    ? `<div class="bq-feedback ${isCorrect ? 'bq-fb-cor' : 'bq-fb-wrg'}">${isCorrect ? '✅ ممتاز! نطق رائع! 🎤' : '❌ حاول مرة تانية — الصح: ' + q.de}</div>`
    : '';

  const de = q.de.replace(/'/g, "\\'");
  const ar = q.ar.replace(/'/g, "\\'");

  document.getElementById(bodyId).innerHTML = `<div class="bq-card fade-up" id="bqspeak-${idx}">
    <div class="bq-num">سؤال ${idx + 1} — نطق 🎤</div>
    <div class="bq-q" style="text-align:center">${q.q}</div>
    <div style="text-align:center;padding:12px 0">
      <div style="font-size:28px;font-weight:900;color:var(--text-primary);margin-bottom:4px">${q.ar}</div>
      ${answered ? `<div style="font-size:20px;font-weight:700;color:#6366f1;direction:ltr;margin-top:8px">${q.de}</div>` : ''}
    </div>
    ${!answered ? `
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;margin:10px 0">
      <div style="margin-bottom:12px"><button type="button" class="slowbtn" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(()=>spk('${de}'))">🐢 اسمعها أبطأ</button></div>
      <button id="speak-bq-btn-${idx}" class="speak-quiz-btn" onclick="startBqSpeak('${quizKey}',${idx},'${de}','${ar}')">
        ${MIC_ICON} اضغط وتكلم 🎤
      </button>
      <div id="speak-bq-status-${idx}" style="font-size:13px;color:var(--text-secondary);font-weight:700;min-height:20px;text-align:center"></div>
    </div>
    <div id="speak-bq-fallback-${idx}"></div>
    <div style="text-align:center">
      <button class="btn btn-sec" style="max-width:180px;font-size:13px;padding:10px" onclick="skipBqSpeak('${quizKey}',${idx})">تخطي ⏭️</button>
    </div>` : ''}
    ${fbHtml}
  </div>`;

  if (answered) {
    const nextBtn = document.getElementById(nextBtnId);
    const total = quizKey === 'bq1' ? BOOK_QUIZ.length : BOOK_QUIZ2.length;
    nextBtn.textContent = (idx + 1 >= total) ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
  if (!answered) spk(q.de);
}

function startBqSpeak(quizKey, idx, targetDe, targetAr) {
  const btn = document.getElementById(`speak-bq-btn-${idx}`);
  const status = document.getElementById(`speak-bq-status-${idx}`);
  const fallbackEl = document.getElementById(`speak-bq-fallback-${idx}`);

  if (!supportsSpeechRecognition()) {
    if (fallbackEl) fallbackEl.innerHTML = _makeSelfAssessHtml(quizKey, idx, targetDe, targetAr, 'bq');
    if (btn) btn.style.display = 'none';
    spk(targetDe);
    return;
  }

  _setMicBtnRecording(btn, true);
  if (status) status.textContent = 'اتكلم دلوقتي... 🎤';
  if (fallbackEl) fallbackEl.innerHTML = '';

  _runSpeech(targetDe,
    (isOk, said) => {
      _setMicBtnRecording(btn, false);
      _completeBqSpeak(quizKey, idx, isOk, targetDe, targetAr, said);
    },
    (errCode) => {
      _setMicBtnRecording(btn, false);
      const msgs = {
        'not-allowed': '🚫 مش مسموح بالمايك — اسمح للمتصفح',
        'audio-capture': '🎙️ مفيش مايك متاح',
        'network': '📶 مشكلة في النت',
        'timeout': '⏱️ خلص الوقت',
        'nomatch': '😕 مش سمعتك كويس',
        'no-result': '🔇 مش وصلني صوت',
      };
      if (status) status.textContent = msgs[errCode] || '⚠️ مشكلة في التسجيل';
      // Show self-assess fallback
      if (fallbackEl) {
        fallbackEl.innerHTML = _makeSelfAssessHtml(quizKey, idx, targetDe, targetAr, 'bq');
        spk(targetDe);
      }
    }
  );
}

function _completeBqSpeak(quizKey, idx, isCorrect, targetDe, targetAr, said) {
  const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
  store[idx] = isCorrect ? 'correct' : 'wrong';
  saveState();
  if (isCorrect) { playSfx('cor'); vibe(30); xp += 10; updateXPUI(); }
  else { playSfx('wrg'); vibe([30, 50, 30]); }
  const bodyId = quizKey === 'bq1' ? 'bq-body' : 'bq2-body';
  const nextBtnId = quizKey === 'bq1' ? 'bq-next-btn' : 'bq2-next-btn';
  const quizArr = quizKey === 'bq1' ? BOOK_QUIZ : BOOK_QUIZ2;
  setTimeout(() => renderBqSpeak(idx, quizArr[idx], bodyId, nextBtnId, quizKey), 400);
}

function skipBqSpeak(quizKey, idx) {
  const store = quizKey === 'bq1' ? bqAnswered : bq2Answered;
  store[idx] = 'skip';
  saveState();
  const bodyId = quizKey === 'bq1' ? 'bq-body' : 'bq2-body';
  const nextBtnId = quizKey === 'bq1' ? 'bq-next-btn' : 'bq2-next-btn';
  const quizArr = quizKey === 'bq1' ? BOOK_QUIZ : BOOK_QUIZ2;
  renderBqSpeak(idx, quizArr[idx], bodyId, nextBtnId, quizKey);
}

// ── Cat quiz SPEAK type ──
function renderSpeakQInQuiz(w) {
  const qb = document.getElementById('qbody');
  document.getElementById('qprog').style.width = Math.round((qi + 1) / quizW.length * 100) + '%';
  document.getElementById('qctr').textContent = `${qi + 1}/${quizW.length}`;
  const de = w.de.replace(/'/g, "\\'");
  const ar = w.ar.replace(/'/g, "\\'");
  qb.innerHTML = `
    <div style="font-size:13px;font-weight:800;color:var(--text-tertiary);letter-spacing:.05em;text-align:center;margin-bottom:6px">السؤال ${qi + 1} من ${quizW.length}</div>
    <div class="spell-card" style="border-top-color:#ef4444">
      <div class="spell-badge" style="background:#fee2e2;color:#ef4444">🎤 قول الكلمة</div>
      <div class="spell-ar">${w.ar}</div>
      <div style="font-size:12px;color:var(--text-tertiary);margin-top:8px;font-weight:700">قول الكلمة الألمانية بصوت عالٍ</div>
    </div>
    <div style="display:flex;flex-direction:column;align-items:center;gap:10px;margin:16px 0">
      <div style="margin-bottom:12px"><button type="button" class="slowbtn" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(()=>spk('${de}'))">🐢 اسمعها أبطأ</button></div>
      <button id="quiz-speak-btn" class="speak-quiz-btn" onclick="startQuizSpeak('${de}','${ar}')">
        ${MIC_ICON} اضغط وتكلم 🎤
      </button>
      <div id="quiz-speak-status" style="font-size:13px;color:var(--text-secondary);font-weight:700;min-height:20px;text-align:center"></div>
      <button class="btn btn-sec" style="max-width:180px;font-size:13px;padding:10px;min-height:0" onclick="vibe();skipQuizSpeak()">تخطي ⏭️</button>
    </div>
    <div id="quiz-speak-fallback"></div>
    <div class="spell-fb" id="spell-fb"></div>`;
  spkWord(w);
}

// تخطي سؤال النطق — مش بيتحسب صح ولا غلط
function skipQuizSpeak() {
  window.speechSynthesis.cancel();
  quizSkips++; qi++; renderQ();
}
function startQuizSpeak(targetDe, targetAr) {
  const btn = document.getElementById('quiz-speak-btn');
  const status = document.getElementById('quiz-speak-status');
  const fallbackEl = document.getElementById('quiz-speak-fallback');

  if (!supportsSpeechRecognition()) {
    if (fallbackEl) fallbackEl.innerHTML = _makeSelfAssessHtml(null, null, targetDe, targetAr, 'quiz');
    if (btn) btn.style.display = 'none';
    spk(targetDe);
    return;
  }

  _setMicBtnRecording(btn, true);
  if (status) status.textContent = 'اتكلم دلوقتي... 🎤';
  if (fallbackEl) fallbackEl.innerHTML = '';

  _runSpeech(targetDe,
    (isOk, said) => {
      _setMicBtnRecording(btn, false);
      _completeQuizSpeak(isOk, targetDe, targetAr, said);
    },
    (errCode) => {
      _setMicBtnRecording(btn, false);
      const msgs = {
        'not-allowed': '🚫 مش مسموح بالمايك — اسمح للمتصفح',
        'audio-capture': '🎙️ مفيش مايك متاح',
        'network': '📶 مشكلة في النت',
        'timeout': '⏱️ خلص الوقت',
        'nomatch': '😕 مش سمعتك كويس',
        'no-result': '🔇 مش وصلني صوت',
      };
      if (status) status.textContent = msgs[errCode] || '⚠️ مشكلة في التسجيل';
      if (fallbackEl) {
        fallbackEl.innerHTML = _makeSelfAssessHtml(null, null, targetDe, targetAr, 'quiz');
        spk(targetDe);
      }
    }
  );
}

function _completeQuizSpeak(isCorrect, targetDe, targetAr, said) {
  const w = quizW[qi];
  const fb = document.getElementById('spell-fb');
  if (isCorrect) {
    playSfx('cor'); vibe(30); qs++; xp += 15; sessionXP += 15; updateXPUI();
    if (fb) { fb.style.color = 'var(--ok-text)'; fb.innerHTML = `✅ ممتاز! قلت: "${said}" +15 XP ⚡`; }
    updateStats(targetDe, true);
    if (!qBad.some(x => x.de === targetDe)) { if (!lrnW.has(targetDe)) sessionNewLearned++; lrnW.add(targetDe); revW.delete(targetDe); }
  } else {
    playSfx('wrg'); vibe([30, 50, 30]);
    if (fb) { fb.style.color = 'var(--bad-text)'; fb.innerHTML = `❌ قلت: "${said}"<br><span style="direction:ltr">الصح: ${targetDe}</span>`; }
    updateStats(targetDe, false);
    const obj = findQuizWord(targetDe);
    if (obj && !qBad.some(x => x.de === targetDe)) qBad.push(obj);
    if (!revW.has(targetDe) && lrnW.has(targetDe)) sessionMovedToRev++;
    revW.add(targetDe); lrnW.delete(targetDe);
    if (obj && !quizInserted.has(targetDe)) { quizInserted.add(targetDe); const at = qi + 2 + Math.floor(Math.random() * 2); quizW.splice(at, 0, obj); }
  }
  saveState(); qi++; setTimeout(renderQ, 2200);
}
window.ansBookQ = function(idx, chosen, correct, btn) {
  if(bqAnswered[idx]!==undefined) return;
  bqAnswered[idx] = chosen;
  saveState();
  const optsContainer = document.getElementById('bqopts-'+idx);
  if(optsContainer) {
    optsContainer.querySelectorAll('.bq-opt').forEach(b=>{
      b.disabled=true; b.style.cursor='default';
      if(b.textContent===correct) b.classList.add('cor');
      else if(b.textContent===chosen&&chosen!==correct) b.classList.add('wrg');
    });
  }
  const card = document.getElementById('bqcard-'+idx);
  if(card) {
    const fb = document.createElement('div');
    fb.className='bq-feedback '+(chosen===correct?'bq-fb-cor':'bq-fb-wrg');
    fb.innerHTML = bidiFix(chosen===correct?'✅ صح! '+correct:'❌ الصحيح: '+correct);
    card.appendChild(fb);
    if(chosen===correct){ playSfx('cor'); vibe(30); xp+=5; updateXPUI(); saveState(); }
    else { playSfx('wrg'); vibe([20,30,20]); }
  }
  const total = BOOK_QUIZ.length;
  const isLast = (idx + 1 >= total);
  const nextBtn = document.getElementById('bq-next-btn');
  if(nextBtn) {
    nextBtn.textContent = isLast ? 'عرض النتيجة 🏆' : 'التالي 🚀';
    nextBtn.style.display = 'block';
  }
};

function setRevTab(t) {
  revTab=t; selRevW.clear();
  document.getElementById('rt-wrong').classList.toggle('on',t==='wrong');
  document.getElementById('rt-learned').classList.toggle('on',t==='learned');
  renderRevTab();
}
function togSelRev(de) { selRevW.has(de)?selRevW.delete(de):selRevW.add(de); renderRevTab(); }
function renderRevTab() {
  document.getElementById('rt-wrong-n').textContent=revW.size;
  document.getElementById('rt-learned-n').textContent=lrnW.size;
  const wrap=document.getElementById('rev-list-wrap');
  const _allWR=fullWordPool(); let pool=revTab==='wrong'?_allWR.filter(w=>revW.has(w.de)):_allWR.filter(w=>lrnW.has(w.de));
  pool.sort((a,b)=>(wordStats[b.de]?.w||0)-(wordStats[a.de]?.w||0));
  if(!pool.length){
    wrap.innerHTML=`<div class="rev-empty fade-up"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><div class="rev-empty-txt">${revTab==='wrong' ? 'مفيش كلمات صعبة دلوقتي — شغل جامد 🔥' : 'لسه ما اتعلمتش كلمات — ابدأ المذاكرة 📚'}</div></div>`;
    return;
  }
  if(revTab==='wrong') {
    wrap.innerHTML=`<div class="rev-list fade-up" style="flex:1;overflow-y:auto;padding-bottom:120px">
      <div style="padding:12px 16px 4px"><button class="btn btn-warn rev-startbtn" style="margin:0" onclick="vibe(); startRevSes('wrong')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        ركز على الكلمات الصعبة (${pool.length})
      </button></div>
      ${pool.map(w=>{
      let diff=getDifficulty(w.de);
      return `<div class="ritem"><div class="rileft"><div class="ride" style="font-size:15px;font-weight:900;color:var(--text-primary)">${w.de}</div><div class="riar" style="font-size:12px;font-weight:600;color:#6366f1;font-family:'thmanyah-sans','Cairo',sans-serif">${w.ar}</div></div><div style="flex-shrink:0"><span class="badge ${diff.cls}">${diff.lbl}</span></div></div>`;
    }).join('')}
    </div>`;
  } else {
    wrap.innerHTML=`<div class="rev-list fade-up" style="flex:1;overflow-y:auto;padding-bottom:120px">
      <div style="padding:12px 16px 4px"><button class="btn btn-grn rev-startbtn" style="margin:0" ${selRevW.size?'':'disabled'} onclick="vibe(); startRevSes('learned_sel')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        ابدأ المراجعة (${wordsAr(selRevW.size)})
      </button></div>
      ${pool.map(w=>{
      let diff=getDifficulty(w.de), mst=getMastery(w.de);
      return `<div class="ritem${selRevW.has(w.de)?' sel':''}" style="cursor:pointer" onclick="vibe(15); togSelRev('${w.de.replace(/'/g,"\\'")}')">
          <div class="rileft">
          <div class="ride" style="font-size:15px;font-weight:900;color:var(--text-primary)">${w.de}</div>
          <div class="riar" style="font-size:12px;font-weight:600;color:#6366f1;font-family:'thmanyah-sans','Cairo',sans-serif">${w.ar}</div>
          ${mst>0?`<div class="w-prog"><div class="w-prog-f" style="width:${mst}%;background:${mst>=80?'#22c55e':mst>=50?'#f59e0b':'#ef4444'}"></div></div>`:''}
        </div>
        <div style="flex-shrink:0"><span class="badge ${diff.cls}">${diff.lbl}</span></div>
      </div>`;
    }).join('')}</div>`;
  }
}
function startRevSes(type) {
  const _allW = fullWordPool();
  let pool=[];
  if(type==='wrong') pool=_allW.filter(w=>revW.has(w.de));
  else if(type==='learned_sel') pool=_allW.filter(w=>selRevW.has(w.de));
  else pool=_allW.filter(w=>lrnW.has(w.de));
  if(!pool.length) return;
  sesW=shWeighted(pool); si=0; sesType=type;
  appState.sessionType='review'; appState.entryPoint='review'; appState.hasMistakes=false;
  document.getElementById('study-bk').onclick=()=>{ vibe(); goTo('s-review'); };
  renderCard(); goTo('s-study');
}

// ── حسابي: الداش بورد ──
const PD_LESSONS = [
  ['التحيات والتعارف','#6366f1'], ['الهوايات والمهن','#ec4899'], ['المدينة والمواصلات','#10b981'],
  ['الأكل والتسوق','#0ea5e9'], ['اليوم والعيلة','#f59e0b'], ['وقت الفراغ والمطعم','#ec4899'],
  ['العمل والبنك','#0ea5e9'], ['الصحة والجسم','#10b981'], ['السكن والأثاث','#6366f1'],
  ['الشغل والجامعة','#0ea5e9'], ['اللبس والتسوق','#ec4899'], ['الإجازة والسفر','#0ea5e9']
];
const PD_SESSION_TYPES = {
  wrong:['🔁','مراجعة الأخطاء'], learned_sel:['📚','مراجعة كلمات'], cat_quiz:['📝','اختبار قسم'],
  artikel:['🎯','تحدي الأدوات'], artikel_challenge:['🎯','تحدي الأدوات'], new:['✏️','اختبار كلمات'],
  avatar_review:['💬','مراجعة مع الأفتار']
};
function _pdDayKey(d) { return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate(); }
function _pdQs(n) { return n===1 ? 'سؤال واحد' : n===2 ? 'سؤالين' : (n>=3&&n<=10) ? n+' أسئلة' : n+' سؤال'; }
function _pdWhen(h) {
  if(!h.ts) return h.d || '';
  const d = new Date(h.ts), t = new Date(), y = new Date(); y.setDate(y.getDate()-1);
  if(_pdDayKey(d) === _pdDayKey(t)) return 'النهارده';
  if(_pdDayKey(d) === _pdDayKey(y)) return 'إمبارح';
  try { return d.toLocaleDateString('ar-EG-u-nu-latn', {day:'numeric', month:'long'}); } catch(e) { return h.d || ''; }
}
function renderProf() {
  const $ = id => document.getElementById(id);
  paintAva($('prof-ava'));
  const sa = $('set-ava');
  if(myAvaCfg() || AVATARS[userAvatar]) paintAva(sa); else { sa.textContent = 'اختار'; sa.style.background = ''; sa.classList.remove('has-ava'); }
  $('prof-name').textContent = userName || 'طالب';
  const streak = getStreak();
  $('prof-streak-val').textContent = streak;
  $('prof-streak-lbl').textContent = (streak===0 || (streak>=3 && streak<=10)) ? 'أيام متتالية' : 'يوم متتالي';
  updateXPUI();

  // التقدم في المستوى (نفس حساب الصفحة الرئيسية)
  const pool = lessonWordPool(), total = pool.length;
  const learned = pool.filter(w => lrnW.has(w.de)).length;
  const rev = pool.filter(w => revW.has(w.de) && !lrnW.has(w.de)).length;
  const C = 2 * Math.PI * 42;
  const lA = total ? learned / total * C : 0, rA = total ? (learned + rev) / total * C : 0;
  const arc = $('pd-ring-arc'), ra = $('pd-ring-rev');
  arc.style.strokeDasharray = lA.toFixed(1) + ' ' + C.toFixed(1); arc.style.display = learned ? '' : 'none';
  ra.style.strokeDasharray = rA.toFixed(1) + ' ' + C.toFixed(1); ra.style.display = rev ? '' : 'none';
  $('pd-ring-pct').textContent = (total ? Math.min(100, Math.round(learned / total * 100)) : 0) + '%';
  $('pn-l').textContent = learned;
  $('pd-rev').textContent = rev;
  $('pd-left').textContent = Math.max(0, total - learned - rev);
  $('pd-total').textContent = 'من ' + total + ' كلمة في المستوى كله';

  // أرقام سريعة
  const qN = hist.reduce((a, h) => a + (h.c || 0), 0);
  $('pd-acc').textContent = qN ? Math.round(hist.reduce((a, h) => a + (h.s || 0) * (h.c || 0), 0) / qN) + '%' : '—';
  $('pn-s').textContent = hist.length;
  const bqs = [[BOOK_QUIZ,bqAnswered],[BOOK_QUIZ2,bq2Answered],[BOOK_QUIZ3,bq3Answered],[BOOK_QUIZ4,bq4Answered],[BOOK_QUIZ5,bq5Answered],[BOOK_QUIZ6,bq6Answered],
               [BOOK_QUIZ7,bq7Answered],[BOOK_QUIZ8,bq8Answered],[BOOK_QUIZ9,bq9Answered],[BOOK_QUIZ10,bq10Answered],[BOOK_QUIZ11,bq11Answered],[BOOK_QUIZ12,bq12Answered]];
  $('pd-bq').textContent = bqs.filter(([q, a]) => q.length && Object.keys(a || {}).length >= q.length).length + ' / ' + bqs.length;
  const feN = Object.keys(feAnswered || {}).length, feT = FINAL_EXAM.length;
  $('pd-fe').textContent = feN >= feT && feT ? Math.round(FINAL_EXAM.filter((q, i) => feAnswered[i] === q.a).length / feT * 100) + '%'
                         : feN ? feN + ' / ' + feT : 'لسه';

  // نشاط آخر 7 أيام (عدد الأسئلة في اليوم)
  const DAYS = ['حد','اتنين','تلات','أربع','خميس','جمعة','سبت'];
  const per = {};
  hist.forEach(h => { if(h.ts) { const k = _pdDayKey(new Date(h.ts)); per[k] = (per[k] || 0) + (h.c || 0); } });
  const days = [];
  for(let i = 6; i >= 0; i--) { const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate() - i); days.push({ l: DAYS[d.getDay()], v: per[_pdDayKey(d)] || 0, today: i === 0 }); }
  const mx = Math.max(1, ...days.map(d => d.v)), wk = days.reduce((a, d) => a + d.v, 0);
  $('pd-week').innerHTML = days.map(d => `<div class="pd-day${d.today ? ' today' : ''}"><div class="pd-day-n">${d.v || ''}</div><div class="pd-day-bar"><i style="height:${d.v ? Math.max(8, Math.round(d.v / mx * 100)) : 0}%"></i></div><div class="pd-day-l">${d.l}</div></div>`).join('');
  $('pd-week-total').textContent = wk ? _pdQs(wk) + ' الأسبوع ده' : 'مفيش نشاط لسه';

  // آخر جلسات
  const ph = $('phist');
  if(!hist.length) {
    ph.innerHTML = `<div class="pd-empty">لسه ما ذاكرتش — يلا نبدأ! 💪<button class="pd-cta" onclick="vibe(); goTo('s-lesson')">ابدأ المذاكرة</button></div>`;
  } else {
    ph.innerHTML = hist.slice(-5).reverse().map(h => {
      const t = PD_SESSION_TYPES[h.type] || ['⭐','جلسة مذاكرة'];
      const cls = h.s >= 80 ? 'good' : h.s >= 60 ? 'mid' : 'bad';
      return `<div class="pd-sess fade-up"><div class="pd-sess-ico">${t[0]}</div><div class="pd-sess-info"><div class="pd-sess-t">${t[1]}</div><div class="pd-sess-m">${_pdQs(h.c || 0)} · ${_pdWhen(h)}</div></div><div class="pd-score ${cls}">${h.s}%</div></div>`;
    }).join('');
  }

  // التقدم في الدروس
  const LW = [W,W2,W3,W4,W5,W6,W7,W8,W9,W10,W11,W12];
  let done = 0;
  $('pd-lessons').innerHTML = PD_LESSONS.map(([title, color], i) => {
    const arr = LW[i] || [], n = arr.length, l = arr.filter(w => lrnW.has(w.de)).length;
    const p = n ? Math.round(l / n * 100) : 0, ok = n && l >= n;
    if(ok) done++;
    return `<button class="pd-les${ok ? ' done' : ''}" onclick="vibe(); openLesson(${i + 1}, 's-profile')"><div class="pd-les-top"><span class="pd-les-n">الدرس ${i + 1}</span><span class="pd-les-pct">${ok ? '✓ ' : ''}${p}%</span></div><div class="pd-les-t">${title}</div><div class="pd-les-bar"><i style="width:${p}%;background:${ok ? '#22c55e' : color}"></i></div></button>`;
  }).join('');
  $('pd-lessons-done').textContent = done + ' / 12 خلصتها';
}

// ═════════ الأفتار: رسم أفتار بجسم كامل من إعدادات (زي سناب شات) ═════════
// كل أفتار = object فيه شكل الوش والشعر والعيون واللبس... وavaDraw بيرسمه SVG
// mode 'head' = الوش والكتاف بس (للدواير الصغيرة) · 'body' = واقف بجسمه كله · 'face' و'outfit' = صور الاختيارات في أداة الأفتار
// pose: idle (واقف) · cheer (فرحان وإيده فوق) · wave (بيسلّم) · thumb (ولا يهمك 👍)
const AVA_SKINS = ['#fbd9c0', '#f6c8a6', '#ecb48c', '#d9a27a', '#b87a50', '#8f5a3a', '#6a3f27'];
const AVA_HAIR_COLORS = ['#141010', '#3b2a20', '#6b4423', '#9a6534', '#d8a85a', '#b5532a', '#9ca3af', '#be185d'];
const AVA_EYE_COLORS = ['#3b2314', '#6b4423', '#b5793a', '#3d7a5c', '#3f7fbf', '#6b7280'];
const AVA_CLOTH_COLORS = ['#6366f1', '#ec4899', '#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#7f1d3a', '#1f2937', '#9ca3af', '#ffffff', '#a16207', '#f472b6'];
const AVA_SHOE_COLORS = ['#ffffff', '#1f2937', '#7c4a2a', '#ef4444', '#6366f1'];
const AVA_BGS = ['#c4b5fd', '#f9a8d4', '#beb7fe', '#fcd34d', '#fca5a5', '#99e6cf', '#f6a530', '#93c5fd', '#d1d5db'];
// الاختيارات اللي بتظهر في أداة عمل الأفتار (id + اسم بالعربي)
const AVA_OPTS = {
  face: [['round', 'مدوّر'], ['oval', 'طويل'], ['wide', 'عريض'], ['chubby', 'خدود']],
  hair: [['short', 'قصير'], ['curly', 'كيرلي'], ['spiky', 'واقف'], ['buzz', 'محلوق'], ['afro', 'أفرو'], ['long', 'طويل'], ['wavy', 'مموّج'], ['bob', 'بوب'], ['ponytail', 'ديل حصان'], ['bun', 'كعكة'], ['bald', 'أصلع']],
  brows: [['soft', 'هادي'], ['straight', 'مستقيم'], ['arched', 'مقوّس'], ['thick', 'تقيل']],
  eyes: [['round', 'مدوّرة'], ['lash', 'برموش'], ['sleepy', 'نعسانة'], ['smile', 'بتضحك']],
  nose: [['button', 'صغيرة'], ['round', 'مدوّرة'], ['line', 'طويلة']],
  mouth: [['smile', 'ابتسامة'], ['grin', 'ضحكة'], ['small', 'صغيرة'], ['open', 'مفتوح']],
  beard: [['none', 'من غير'], ['stubble', 'خفيفة'], ['mustache', 'شنب'], ['goatee', 'سكسوكة'], ['beard', 'دقن']],
  glasses: [['none', 'من غير'], ['round', 'مدوّرة'], ['square', 'مربعة'], ['thin', 'رفيعة'], ['sun', 'شمس']],
  head: [['none', 'من غير'], ['hijab', 'حجاب'], ['cap', 'كاب'], ['beanie', 'تاقية'], ['strawberry', 'فراولة']],
  extra: [['none', 'من غير'], ['earrings', 'حلق'], ['freckles', 'نمش'], ['bow', 'فيونكة']],
  top: [['tshirt', 'تيشيرت'], ['hoodie', 'هودي'], ['shirt', 'قميص'], ['jacket', 'جاكيت'], ['sweater', 'بلوفر'], ['dress', 'فستان']],
  bottom: [['pants', 'بنطلون'], ['skirt', 'جيبة']]
};
const AVA_DEFAULT = { skin: '#f6c8a6', face: 'round', hair: 'short', hairC: '#3b2a20', brows: 'soft', eyes: 'round', eyeC: '#6b4423', nose: 'button', mouth: 'smile', beard: 'none', glasses: 'none', head: 'none', headC: '#9ca3af', extra: 'none', top: 'tshirt', topC: '#6366f1', bottom: 'pants', bottomC: '#1f2937', shoes: '#ffffff', bg: '#c4b5fd' };
// نقط بداية في أداة الأفتار — شبه الأفتارات التمانية المرسومة (نفس الترتيب)
const AVA_PRESETS = [
  { skin: '#ecb48c', hair: 'curly', hairC: '#3b2a20', eyeC: '#3b2314', glasses: 'round', mouth: 'grin', top: 'hoodie', topC: '#6366f1', bottomC: '#1f2937', bg: '#c4b5fd' },
  { skin: '#fbd9c0', hair: 'long', hairC: '#141010', eyes: 'lash', brows: 'arched', eyeC: '#6b4423', extra: 'earrings', top: 'sweater', topC: '#ec4899', bottom: 'skirt', bottomC: '#1f2937', bg: '#f9a8d4' },
  { skin: '#fbd9c0', head: 'hijab', headC: '#9ca3af', eyes: 'lash', brows: 'arched', eyeC: '#b5793a', top: 'jacket', topC: '#7f1d3a', bottom: 'skirt', bottomC: '#374151', bg: '#beb7fe' },
  { skin: '#b87a50', hair: 'buzz', hairC: '#141010', brows: 'thick', eyeC: '#3b2314', beard: 'beard', mouth: 'grin', top: 'shirt', topC: '#0ea5e9', bottomC: '#1e3a8a', bg: '#fcd34d' },
  { skin: '#fbd9c0', hair: 'long', hairC: '#be185d', head: 'strawberry', eyes: 'lash', eyeC: '#3d7a5c', extra: 'freckles', mouth: 'grin', top: 'tshirt', topC: '#f472b6', bottom: 'skirt', bottomC: '#10b981', bg: '#f9a8d4' },
  { skin: '#f6c8a6', hair: 'short', hairC: '#9a6534', eyeC: '#3d7a5c', top: 'tshirt', topC: '#ef4444', bottomC: '#1e3a8a', bg: '#fca5a5' },
  { skin: '#fbd9c0', face: 'chubby', hair: 'bun', hairC: '#9a6534', eyeC: '#6b4423', extra: 'bow', mouth: 'open', top: 'dress', topC: '#f9a8d4', shoes: '#ec4899', bg: '#99e6cf' },
  { skin: '#d9a27a', hair: 'long', hairC: '#141010', eyes: 'lash', brows: 'arched', eyeC: '#3b2314', top: 'sweater', topC: '#0ea5e9', bottom: 'pants', bottomC: '#1f2937', bg: '#f6a530' }
].map(p => Object.assign({}, AVA_DEFAULT, p));

function avaFix(c) { // أي إعدادات ناقصة أو قديمة ترجع للافتراضي
  const o = Object.assign({}, AVA_DEFAULT, c && typeof c === 'object' ? c : {});
  for(const k of Object.keys(AVA_OPTS)) if(!AVA_OPTS[k].some(x => x[0] === o[k])) o[k] = AVA_DEFAULT[k];
  for(const k of ['skin', 'hairC', 'eyeC', 'headC', 'topC', 'bottomC', 'shoes', 'bg']) if(typeof o[k] !== 'string' || !/^#[0-9a-f]{6}$/i.test(o[k])) o[k] = AVA_DEFAULT[k];
  return o;
}
function avaRandom() {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const o = {};
  for(const k of Object.keys(AVA_OPTS)) o[k] = pick(AVA_OPTS[k])[0];
  if(Math.random() < .6) o.head = 'none';
  if(Math.random() < .55) o.beard = 'none';
  if(Math.random() < .6) o.glasses = 'none';
  return avaFix(Object.assign(o, { skin: pick(AVA_SKINS), hairC: pick(AVA_HAIR_COLORS.slice(0, 7)), eyeC: pick(AVA_EYE_COLORS), headC: pick(AVA_CLOTH_COLORS), topC: pick(AVA_CLOTH_COLORS), bottomC: pick(AVA_CLOTH_COLORS), shoes: pick(AVA_SHOE_COLORS), bg: pick(AVA_BGS) }));
}
function avaShade(hex, p) { // p موجب = أفتح، سالب = أغمق
  const n = parseInt(hex.slice(1), 16), t = p < 0 ? 0 : 255, a = Math.abs(p);
  const ch = s => Math.round((t - ((n >> s) & 255)) * a + ((n >> s) & 255));
  return '#' + ((1 << 24) + (ch(16) << 16) + (ch(8) << 8) + ch(0)).toString(16).slice(1);
}
function avaBg(c) { return `radial-gradient(circle at 50% 32%, ${avaShade(c.bg, .55)} 0%, ${c.bg} 100%)`; }

let _avaN = 0;
function avaDraw(cfg, opt) {
  const c = avaFix(cfg), o = opt || {}, mode = o.mode || 'head', pose = o.pose || 'idle', u = 'a' + (++_avaN);
  const S = c.skin, Sd = avaShade(S, -.13), Sl = avaShade(S, .4), H = c.hairC, Hd = avaShade(H, -.3), Hl = avaShade(H, .25);
  const T = c.topC, Td = avaShade(T, -.22), B = c.bottomC, Bd = avaShade(B, -.25), HC = c.headC, HCd = avaShade(HC, -.18);
  const hijab = c.head === 'hijab', longTop = c.top === 'dress';
  const mouth = pose === 'cheer' || pose === 'wave' ? (c.mouth === 'open' ? 'open' : 'grin') : pose === 'thumb' ? 'smile' : c.mouth;
  const g = [];
  // ── تدرجات الألوان ──
  g.push(`<defs><radialGradient id="s${u}" cx="42%" cy="36%" r="72%"><stop offset="0" stop-color="${Sl}"/><stop offset=".62" stop-color="${S}"/><stop offset="1" stop-color="${Sd}"/></radialGradient>`
    + `<linearGradient id="h${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${Hl}"/><stop offset="1" stop-color="${Hd}"/></linearGradient>`
    + `<linearGradient id="c${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${avaShade(HC, .18)}"/><stop offset="1" stop-color="${HCd}"/></linearGradient>`
    + `<linearGradient id="t${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${avaShade(T, .12)}"/><stop offset="1" stop-color="${Td}"/></linearGradient></defs>`);
  const gBack = []; // back hair is collected separately: it sits behind the body but moves with the head
  {
    const g = gBack;
    // ── الشعر من ورا (الطويل بينزل ورا الكتاف) ──
    if(!hijab) {
      const back = {
        long: 'M24 50 Q22 22 50 19 Q78 22 76 50 L79 112 Q50 118 21 112 Z',
        wavy: `M24 50 Q21 22 50 19 Q79 22 76 50 Q82 62 77 74 Q83 86 77 98 Q80 106 74 112 Q50 118 26 112 Q20 106 23 98 Q17 86 23 74 Q18 62 24 50 Z`,
        bob: 'M24 52 Q21 22 50 19 Q79 22 76 52 Q78 70 73 82 Q50 86 27 82 Q22 70 24 52 Z',
        afro: 'M50 8 Q85 9 86 42 Q88 66 72 72 L28 72 Q12 66 14 42 Q15 9 50 8 Z',
        ponytail: 'M66 28 Q86 32 82 60 Q80 80 70 90 Q75 66 69 46 Z'
      }[c.hair];
      if(back) g.push(`<path d="${back}" fill="url(#h${u})"/>`);
      if(c.hair === 'afro') for(let i = 0; i < 14; i++) { const a = Math.PI * (1.05 + i / 13 * -1.1); g.push(`<circle cx="${(50 + 34 * Math.cos(a)).toFixed(1)}" cy="${(41 - 31 * Math.sin(a)).toFixed(1)}" r="7" fill="${H}"/>`); }
    }
    if(hijab) g.push(`<path d="M50 17 Q20 17 19.5 52 Q19 76 30 90 L70 90 Q81 76 80.5 52 Q80 17 50 17 Z" fill="url(#c${u})"/>`);
  }
  const backHair = gBack.join('');
  // ── Body. Legs stay planted; everything from the waist up sits in .ava-up so it can "breathe" ──
  {
    g.push(`<ellipse class="ava-sh" cx="50" cy="194.3" rx="21" ry="3" fill="#1e1b4b" opacity=".13"/><g class="ava-all">`);
    g.push(`<g class="ava-up"><g class="ava-hd">${backHair}</g></g>`);
    // Legs and shoes
    const shoeD = avaShade(c.shoes, -.3), sole = avaShade(c.shoes, c.shoes.toLowerCase() === '#ffffff' ? -.16 : .55);
    const shoe = (x, s) => `<g transform="translate(${x} 0) scale(${s} 1)"><path d="M-5.6 183.4 Q0 181 5.2 183.4 L7.6 189 Q8.6 193.6 4 193.6 L-5.4 193.6 Q-8.4 193.6 -7.4 189.6 Z" fill="${c.shoes}" stroke="${shoeD}" stroke-width=".8" stroke-linejoin="round"/><path d="M-7.5 190.6 Q0 192.4 8 190.6 Q8.4 194.6 4 194.6 L-5.4 194.6 Q-8.2 194.6 -7.5 190.6 Z" fill="${sole}" stroke="${shoeD}" stroke-width=".6" stroke-linejoin="round"/><path d="M-2.6 185.6 L2.8 185.6 M-2.9 187.7 L3.2 187.7" stroke="${shoeD}" stroke-width=".7" stroke-linecap="round" opacity=".55"/></g>`;
    if(!longTop) {
      if(c.bottom === 'skirt') g.push(`<path d="M37.6 150 L46.4 150 L45.6 186 L38.6 186 Z M53.6 150 L62.4 150 L61.4 186 L54.4 186 Z" fill="${S}"/><path d="M37.6 150 L46.4 150 L46 183 L38 183 Z M53.6 150 L62.4 150 L62 183 L54 183 Z" fill="${Sd}" opacity=".5"/>`
        + `<path d="M30 135 Q50 131.4 70 135 L77.6 175.4 Q50 183.6 22.4 175.4 Z" fill="${B}"/><path d="M30 135 Q50 131.4 70 135 L71 140.4 Q50 136.6 29 140.4 Z" fill="${Bd}"/><path d="M40.6 141 L36.6 178.4 M59.4 141 L63.4 178.4 M50 139 L50 180.6" fill="none" stroke="${Bd}" stroke-width="1" stroke-linecap="round" opacity=".45"/>`);
      else g.push(`<path d="M31 134 L69 134 L68.6 147 Q50 151 31.4 147 Z" fill="${B}"/><path d="M31 134 Q31.3 162 35.4 186.4 L47.8 186.4 Q49 166 49.9 148 L50 134 Z" fill="${B}"/><path d="M69 134 Q68.7 162 64.6 186.4 L52.2 186.4 Q51 166 50.1 148 L50 134 Z" fill="${B}"/>`
        + `<path d="M50 140 L50 150 M49.6 150 Q48.6 168 47.6 186 M50.4 150 Q51.4 168 52.4 186" fill="none" stroke="${Bd}" stroke-width="1.1" stroke-linecap="round"/><path d="M35 183 L48 183 M52 183 L65 183" stroke="${Bd}" stroke-width="1" opacity=".7"/>`);
    }
    g.push(shoe(41.6, -1) + shoe(58.4, 1));
    g.push(`<g class="ava-up">`);
    // Neck (with a soft shadow under the chin)
    g.push(`<rect x="44.5" y="72" width="11" height="19" rx="3" fill="${Sd}"/><path d="M44.5 79 L55.5 79 L55.5 83 Q50 87.4 44.5 83 Z" fill="#000" opacity=".1"/>`);
    // Clothes
    const torso = longTop ? 'M30.5 97 Q31 88.4 43.5 87 L56.5 87 Q69 88.4 69.5 97 L70.6 127 Q72 150 79 187.4 Q50 194.6 21 187.4 Q28 150 29.4 127 Z' : 'M30.5 97 Q31 88.4 43.5 87 L56.5 87 Q69 88.4 69.5 97 L71.4 139.6 Q50 144.2 28.6 139.6 Z';
    if(c.top === 'hoodie') g.push(`<path d="M36 89 Q50 99 64 89 Q63 81 50 80 Q37 81 36 89 Z" fill="${Td}"/>`);
    g.push(`<path d="${torso}" fill="url(#t${u})"/>`);
    if(c.top === 'tshirt') g.push(`<path d="M43 87.5 Q50 94 57 87.5" fill="none" stroke="${Td}" stroke-width="1.6"/>`);
    if(c.top === 'hoodie') g.push(`<path d="M40 88 Q50 96 60 88" fill="none" stroke="${Td}" stroke-width="1.6"/><path d="M46 93 L45 106 M54 93 L55 106" stroke="${avaShade(T, .5)}" stroke-width="1.1" stroke-linecap="round"/><path d="M38 120 L62 120 L60 133 L40 133 Z" fill="${Td}" opacity=".55"/>`);
    if(c.top === 'shirt') g.push(`<path d="M44 87 L50 95.5 L46.4 99 L41 89.5 Z M56 87 L50 95.5 L53.6 99 L59 89.5 Z" fill="${avaShade(T, .35)}" stroke="${Td}" stroke-width=".7"/>${[102, 110, 118, 126, 134].map(y => `<circle cx="50" cy="${y}" r=".9" fill="${Td}"/>`).join('')}`);
    if(c.top === 'jacket') g.push(`<path d="M44 87 L56 87 L54 141.6 L46 141.6 Z" fill="#fff"/><path d="M44 87 L48.5 101 L45 105 L41.5 90 Z M56 87 L51.5 101 L55 105 L58.5 90 Z" fill="${Td}"/><path d="M46.5 141.6 L48.5 101 M53.5 141.6 L51.5 101" stroke="${Td}" stroke-width="1.2"/>`);
    if(c.top === 'sweater') g.push(`<path d="M44 87.5 L50 97.5 L56 87.5" fill="${Td}"/><path d="M28.9 134 Q50 138.4 71.1 134 L71.4 139.6 Q50 144.2 28.6 139.6 Z" fill="${Td}"/>`);
    if(c.top === 'dress') g.push(`<path d="M43 87.5 Q50 93.5 57 87.5" fill="none" stroke="${Td}" stroke-width="1.6"/><path d="M29.6 126 Q50 131 70.4 126 L70.6 129.4 Q50 134.4 29.4 129.4 Z" fill="${Td}" opacity=".7"/><path d="M40 134 Q37 160 31.6 188.6 M60 134 Q63 160 68.4 188.6" fill="none" stroke="${Td}" stroke-width="1" stroke-linecap="round" opacity=".4"/>`);
    if(hijab) g.push(`<path d="M28 83 Q20 100 26 112 Q38 122 50 126 Q62 122 74 112 Q80 100 72 83 Z" fill="url(#c${u})"/><path d="M34 99 Q50 112 66 99" fill="none" stroke="${HCd}" stroke-width="1.2" opacity=".55"/><path d="M38 109 Q50 118 62 109" fill="none" stroke="${HCd}" stroke-width="1" opacity=".4"/>`);
  }
  // ── Arms: shoulder → elbow → wrist. Drawn last (over the head) so raised hands stay visible.
  //    Each arm is a group that rotates at the shoulder; the forearm is a nested group that rotates at the elbow.
  //    Coordinates are for the left arm; the right arm mirrors them. ──
  const AP = { hang: [[28.6, 113], [29.8, 130]], up: [[19.5, 83], [12.5, 66]], wave: [[19, 88], [13, 70]], thumb: [[20.5, 109], [24.5, 95.5]] };
  const armKinds = { idle: ['hang', 'hang'], cheer: ['up', 'up'], wave: ['hang', 'wave'], thumb: ['hang', 'thumb'] }[pose] || ['hang', 'hang'];
  const n1 = v => +v.toFixed(1);
  const arm = (i, kind) => {
    const m = x => i ? 100 - x : x, sx = m(33), sy = 94.5, ex = m(AP[kind][0][0]), ey = AP[kind][0][1], hx = m(AP[kind][1][0]), hy = AP[kind][1][1];
    const len = Math.hypot(hx - ex, hy - ey), ux = (hx - ex) / len, uy = (hy - ey) / len;
    let vx = -uy, vy = ux; if(vx * (50 - hx) < 0) { vx = -vx; vy = -vy; } // unit vector pointing at the body: the thumb sits on that side
    const short = c.top === 'tshirt', fillC = short ? S : T, outC = short ? Sd : Td, wU = short ? 8.4 : 9.2, wF = short ? 7.6 : 8;
    const seg = (x1, y1, x2, y2, col, w) => `<path d="M${n1(x1)} ${n1(y1)} L${n1(x2)} ${n1(y2)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
    const px = hx + ux * 3.6, py = hy + uy * 3.6, ang = n1(Math.atan2(uy, ux) * 180 / Math.PI);
    const sk = `fill="${S}" stroke="${Sd}" stroke-width=".7"`;
    let hand;
    if(kind === 'thumb') hand = `<rect x="${n1(px - 1.9)}" y="${n1(py - 11)}" width="3.8" height="8.6" rx="1.9" ${sk}/><circle cx="${n1(px)}" cy="${n1(py)}" r="5.1" ${sk}/><path d="M${n1(px - 2.8)} ${n1(py - .4)} h5.6 M${n1(px - 2.6)} ${n1(py + 2)} h5.2" stroke="${Sd}" stroke-width=".7" stroke-linecap="round" opacity=".8"/>`;
    else {
      const tx = n1(px + vx * 3.9 - ux * 1.2), ty = n1(py + vy * 3.9 - uy * 1.2);
      hand = `<ellipse cx="${tx}" cy="${ty}" rx="2.5" ry="1.8" transform="rotate(${ang} ${tx} ${ty})" ${sk}/>`;
      if(kind !== 'hang') hand += [-1.5, -.5, .5, 1.5].map(k => `<circle cx="${n1(px + ux * 4.3 + vx * k * 2.1)}" cy="${n1(py + uy * 4.3 + vy * k * 2.1)}" r="1.75" ${sk}/>`).join(''); // open palm: four finger tips
      hand += `<ellipse cx="${n1(px)}" cy="${n1(py)}" rx="5" ry="4.5" transform="rotate(${ang} ${n1(px)} ${n1(py)})" ${sk}/>`;
    }
    const fo = `<g class="ava-fore" style="transform-origin:${n1(ex)}px ${n1(ey)}px">`;
    // Outlines first, fills second, so upper arm and forearm read as one limb with a clean edge against the torso
    let s = `<g class="ava-arm ava-arm${i} ava-a-${kind}" style="transform-origin:${sx}px ${sy}px">`;
    s += seg(sx, sy, ex, ey, outC, wU + 1.5) + fo + seg(ex, ey, hx, hy, outC, wF + 1.5) + '</g>' + seg(sx, sy, ex, ey, fillC, wU);
    s += fo + seg(ex, ey, hx, hy, fillC, wF) + (short ? '' : seg(hx - ux * 1.2, hy - uy * 1.2, hx, hy, Td, wF)) + hand + '</g>';
    if(short) { const k = .56, qx = sx + (ex - sx) * k, qy = sy + (ey - sy) * k; s += seg(sx, sy, qx, qy, Td, 11.6) + seg(sx, sy, qx, qy, T, 10.2); }
    return s + '</g>';
  };
  const arms = arm(0, armKinds[0]) + arm(1, armKinds[1]);
  // ── Head group (tilts as one piece). The face itself is drawn exactly as before ──
  g.push('<g class="ava-hd">');
  const F = { round: [23, 26.5], oval: [21.5, 28], wide: [25, 25], chubby: [24.5, 26] }[c.face];
  if(!hijab) [50 - F[0] - 4.2, 50 + F[0] + 4.2].forEach(x => g.push(`<ellipse cx="${x}" cy="58" rx="4.4" ry="6.2" fill="url(#s${u})"/><ellipse cx="${x}" cy="58" rx="2.1" ry="3.5" fill="${Sd}" opacity=".45"/>`));
  g.push(`<ellipse cx="50" cy="55" rx="${F[0]}" ry="${F[1]}" fill="url(#s${u})"/><ellipse cx="44" cy="43" rx="9" ry="5.5" fill="#fff" opacity=".2"/>`);
  if(c.face === 'chubby') g.push(`<ellipse cx="33.5" cy="66" rx="7" ry="6" fill="${S}"/><ellipse cx="66.5" cy="66" rx="7" ry="6" fill="${S}"/>`);
  if(c.extra === 'earrings' && !hijab) g.push(`<circle cx="${50 - F[0] - 4.2}" cy="65.5" r="1.9" fill="#f5c542" stroke="#c99a1c" stroke-width=".6"/><circle cx="${50 + F[0] + 4.2}" cy="65.5" r="1.9" fill="#f5c542" stroke="#c99a1c" stroke-width=".6"/>`);
  // ── الدقن ──
  const beard = {
    stubble: `<path d="M29 60 Q30 82 50 85 Q70 82 71 60 Q67 76 50 78 Q33 76 29 60 Z" fill="${H}" opacity=".22"/>`,
    mustache: `<path d="M42 67.4 Q46 64.6 50 66.6 Q54 64.6 58 67.4 Q54 69 50 68.2 Q46 69 42 67.4 Z" fill="${H}"/>`,
    goatee: `<path d="M42 67.4 Q46 64.6 50 66.6 Q54 64.6 58 67.4 Q54 69 50 68.2 Q46 69 42 67.4 Z" fill="${H}"/><path d="M44.5 74.5 Q50 73 55.5 74.5 Q55 82 50 83.5 Q45 82 44.5 74.5 Z" fill="${H}"/>`,
    beard: `<path d="M27 55 Q26.5 76 37 83 Q44 89 50 89 Q56 89 63 83 Q73.5 76 73 55 Q71 64 64.5 67.5 Q58 64.6 50 66 Q42 64.6 35.5 67.5 Q29 64 27 55 Z" fill="${H}"/>`
  }[c.beard];
  if(beard) g.push(beard);
  // ── الخدود والنمش ──
  g.push(`<ellipse cx="35" cy="65.5" rx="4.6" ry="2.9" fill="#ff7b7b" opacity="${['#8f5a3a', '#6a3f27', '#b87a50'].includes(S) ? .18 : .28}"/><ellipse cx="65" cy="65.5" rx="4.6" ry="2.9" fill="#ff7b7b" opacity="${['#8f5a3a', '#6a3f27', '#b87a50'].includes(S) ? .18 : .28}"/>`);
  if(c.extra === 'freckles') [[34, 62], [37, 64.4], [33, 65.6], [66, 62], [63, 64.4], [67, 65.6]].forEach(([x, y]) => g.push(`<circle cx="${x}" cy="${y}" r=".75" fill="${Sd}" opacity=".9"/>`));
  // ── العيون ──
  const eye = (x, side) => {
    const lid = `M${x - 5.6} 54.8 Q${x} 48.6 ${x + 5.6} 54.8`, oc = x + side * 5.2;
    if(c.eyes === 'smile') return `<path d="M${x - 4.6} 57.2 Q${x} 51.6 ${x + 4.6} 57.2" fill="none" stroke="#3a2a22" stroke-width="1.9" stroke-linecap="round"/>`;
    let e = `<ellipse cx="${x}" cy="56" rx="5.3" ry="5.8" fill="#fff"/><circle cx="${x + .5}" cy="56.6" r="3.7" fill="${c.eyeC}"/><circle cx="${x + .5}" cy="56.6" r="1.9" fill="#1a1412"/><circle cx="${x + 1.7}" cy="55.1" r="1.15" fill="#fff"/>`;
    if(c.eyes === 'sleepy') e += `<path d="M${x - 6} 56 Q${x} 51.2 ${x + 6} 56 L${x + 6} 49 L${x - 6} 49 Z" fill="${S}"/><path d="M${x - 5.8} 56 Q${x} 53.4 ${x + 5.8} 56" fill="none" stroke="#3a2a22" stroke-width="1.3" stroke-linecap="round"/>`;
    else e += `<path d="${lid}" fill="none" stroke="#3a2a22" stroke-width="1.3" stroke-linecap="round"/>`;
    if(c.eyes === 'lash') e += `<path d="M${oc} 53.4 l${side * 2.2} -1.5 M${oc - side * 1.2} 51.6 l${side * 1.5} -2.1" stroke="#3a2a22" stroke-width="1.1" stroke-linecap="round"/>`;
    return e;
  };
  g.push('<g class="ava-eyes">' + eye(41, -1) + eye(59, 1) + '</g>');
  // ── الحواجب ──
  const bc = hijab ? '#3b2a20' : (c.hair === 'bald' ? Sd : avaShade(H, -.1));
  const brow = { soft: ['M35.5 48 Q41 44 46.5 47', 2.5], straight: ['M35.5 47.4 L46.5 46.6', 3], arched: ['M35.5 48.6 Q40 42.6 46.5 46.6', 2.2], thick: ['M35 48 Q41 43.4 47 46.4', 3.7] }[c.brows];
  const by = pose === 'thumb' ? 'translate(0 -.8)' : '';
  g.push(`<g transform="${by}"><path d="${brow[0]}" fill="none" stroke="${bc}" stroke-width="${brow[1]}" stroke-linecap="round"/><path d="${brow[0]}" transform="translate(100 0) scale(-1 1)" fill="none" stroke="${bc}" stroke-width="${brow[1]}" stroke-linecap="round"/></g>`);
  // ── المناخير والبق ──
  g.push({ button: `<path d="M47.8 63.6 Q50 66.2 52.2 63.6" fill="none" stroke="${Sd}" stroke-width="1.5" stroke-linecap="round"/>`, round: `<ellipse cx="50" cy="64" rx="2.4" ry="1.6" fill="${Sd}" opacity=".55"/>`, line: `<path d="M50.4 57.5 Q48.4 62.6 51 64.4" fill="none" stroke="${Sd}" stroke-width="1.4" stroke-linecap="round"/>` }[c.nose]);
  g.push({
    smile: '<path d="M43.5 69.4 Q50 74.9 56.5 69.4" fill="none" stroke="#a8463e" stroke-width="2.2" stroke-linecap="round"/>',
    small: '<path d="M46 70 Q50 72.8 54 70" fill="none" stroke="#a8463e" stroke-width="2" stroke-linecap="round"/>',
    grin: '<path d="M42.5 68.6 Q50 70.6 57.5 68.6 Q56.2 77.4 50 77.4 Q43.8 77.4 42.5 68.6 Z" fill="#7a2e2e"/><path d="M43.7 69.3 Q50 71.1 56.3 69.3 L55.9 71.4 Q50 72.8 44.1 71.4 Z" fill="#fff"/><ellipse cx="50" cy="75.3" rx="3.4" ry="1.6" fill="#e86b6b"/>',
    open: '<path d="M45 69 Q50 70.6 55 69 Q54.4 76.4 50 76.4 Q45.6 76.4 45 69 Z" fill="#7a2e2e"/><ellipse cx="50" cy="74.6" rx="2.8" ry="1.4" fill="#e86b6b"/>'
  }[mouth]);
  // ── الشعر من قدام ──
  if(!hijab) {
    const hl = d => `<path d="${d}" fill="none" stroke="#fff" stroke-width="1.8" opacity=".22" stroke-linecap="round"/>`;
    const front = {
      short: `<path d="M26.8 52 Q23 31 37 24.5 Q49 16.5 65 21.5 Q78.5 27.5 73.4 51 Q72 41 64.5 37.6 Q61.5 31.5 53 33.6 Q43 36.6 33.6 38.6 Q28.4 42.6 26.8 52 Z" fill="url(#h${u})"/>${hl('M40 25.5 Q52 19.5 63.5 24.5')}`,
      buzz: `<path d="M27.4 50 Q25.6 25 50 22.8 Q74.4 25 72.6 50 Q71 36 61 33 Q50 30.5 39 33 Q29 36 27.4 50 Z" fill="url(#h${u})"/>`,
      spiky: `<path d="M27 50 Q24 31 34 25 L35 16 L42 22 L46 12 L52 20.5 L58 13 L61 22 L68.5 18.5 L67.5 27 Q76.5 33 73 50 Q71 40 63 37 Q55 33.5 45 36 Q33 38 27 50 Z" fill="url(#h${u})"/>`,
      afro: `<path d="M27 47 Q26 25 50 24 Q74 25 73 47 Q68 34 50 33 Q32 34 27 47 Z" fill="${H}"/>`,
      long: `<path d="M27 47 Q25 23 50 20.5 Q75 23 73 47 Q66 30 51 27.5 L50 25 L49 27.5 Q34 30 27 47 Z" fill="url(#h${u})"/><path d="M28 44 Q25 62 27 80 L31.5 80 Q29 60 33 44 Z M72 44 Q75 62 73 80 L68.5 80 Q71 60 67 44 Z" fill="url(#h${u})"/>${hl('M36 27 Q44 22.5 49 23')}`,
      wavy: `<path d="M27 47 Q25 23 50 20.5 Q75 23 73 47 Q66 30 51 27.5 L50 25 L49 27.5 Q34 30 27 47 Z" fill="url(#h${u})"/><path d="M28 44 Q24 52 28 60 Q24 68 28 78 L32 78 Q29 68 32 60 Q29 52 33 44 Z M72 44 Q76 52 72 60 Q76 68 72 78 L68 78 Q71 68 68 60 Q71 52 67 44 Z" fill="url(#h${u})"/>`,
      bob: `<path d="M27 47 Q26 23 50 21.5 Q74 23 73 47 Q70 36 60 35 Q50 38.5 40 35 Q30 36 27 47 Z" fill="url(#h${u})"/>${hl('M37 27 Q47 22 60 25')}`,
      ponytail: `<path d="M27 48 Q25 23.5 50 21.5 Q75 23.5 73 48 Q68 32 50 30 Q32 32 27 48 Z" fill="url(#h${u})"/><circle cx="70" cy="32" r="2.6" fill="${c.topC}"/>${hl('M38 26 Q48 21.5 60 24.5')}`,
      bun: `<circle cx="50" cy="17" r="8.5" fill="url(#h${u})"/><path d="M27 48 Q25 23.5 50 21.5 Q75 23.5 73 48 Q68 32 50 30 Q32 32 27 48 Z" fill="url(#h${u})"/>${hl('M38 26 Q48 21.5 60 24.5')}`,
      curly: (() => { let s = ''; for(let i = 0; i < 11; i++) { const a = Math.PI * (1.08 - i / 10 * 1.16); s += `<circle cx="${(50 + 25 * Math.cos(a)).toFixed(1)}" cy="${(44 - 21 * Math.sin(a)).toFixed(1)}" r="6.4" fill="url(#h${u})"/>`; } for(let i = 0; i < 6; i++) { const a = Math.PI * (.92 - i / 5 * .84); s += `<circle cx="${(50 + 15 * Math.cos(a)).toFixed(1)}" cy="${(38 - 12 * Math.sin(a)).toFixed(1)}" r="6" fill="url(#h${u})"/>`; } return s + `<circle cx="27.5" cy="47" r="4.6" fill="${H}"/><circle cx="72.5" cy="47" r="4.6" fill="${H}"/>`; })()
    }[c.hair];
    if(front) g.push(front);
  }
  // ── غطا الراس ──
  if(hijab) g.push(`<path d="M25.6 57 Q23.4 26 50 23.6 Q76.6 26 74.4 57 Q72.2 33 50 30.4 Q27.8 33 25.6 57 Z" fill="${avaShade(HC, .08)}"/><path d="M27 64 Q31 82 50 86.5 Q69 82 73 64 Q72.6 78 66 84 Q50 92 34 84 Q27.4 78 27 64 Z" fill="${HCd}" opacity=".55"/><path d="M33 27 Q42 22.6 50 23" fill="none" stroke="#fff" stroke-width="1.8" opacity=".25" stroke-linecap="round"/>`);
  if(c.head === 'cap') g.push(`<path d="M25.5 45 Q25 18.5 50 17.5 Q75 18.5 74.5 45 Q62 38.5 50 38.5 Q38 38.5 25.5 45 Z" fill="url(#c${u})"/><path d="M24 45.5 Q50 34.5 76 45.5 Q76.5 50 72 48.6 Q50 40.6 28 48.6 Q23.5 50 24 45.5 Z" fill="${HCd}"/><circle cx="50" cy="18.6" r="2" fill="${HCd}"/>`);
  if(c.head === 'beanie') g.push(`<path d="M25 46 Q24 15 50 14 Q76 15 75 46 Z" fill="url(#c${u})"/><rect x="23.5" y="40" width="53" height="9" rx="4.5" fill="${HCd}"/><circle cx="50" cy="12.5" r="5" fill="${avaShade(HC, .35)}"/>`);
  if(c.head === 'strawberry') g.push(`<path d="M24.5 46 Q22.5 13 50 12 Q77.5 13 75.5 46 Z" fill="#f05a8a"/><path d="M24.5 46 Q22.5 13 50 12" fill="none" stroke="#fff" stroke-width="2" opacity=".25"/>${[[34, 26], [44, 19], [56, 19], [66, 26], [39, 35], [50, 28], [61, 35], [30, 37], [70, 37]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="1.2" ry="1.8" fill="#ffe08a"/>`).join('')}<path d="M23 42 Q50 36 77 42 L77 48.5 Q50 42.5 23 48.5 Z" fill="#5cc46a"/><path d="M50 12 Q46 4 40 5 Q44 10 50 12 Q55 4 61 6 Q56 10 50 12 Z" fill="#3fa34d"/>`);
  if(c.extra === 'bow') g.push(`<g transform="translate(${c.hair === 'bun' ? '50 26' : '66 27'})"><path d="M0 0 L-7 -4 Q-9 0 -7 4 Z M0 0 L7 -4 Q9 0 7 4 Z" fill="#ec4899"/><circle r="2.2" fill="#db2777"/></g>`);
  // ── النضارة ──
  if(c.glasses !== 'none') {
    const gl = c.glasses, col = gl === 'thin' ? '#c99a1c' : '#1a1a1a', w = gl === 'thin' ? 1.2 : 2.2, fill = gl === 'sun' ? '#1f2937' : '#fff', fo = gl === 'sun' ? .9 : .14;
    const lens = x => gl === 'round' || gl === 'thin' ? `<circle cx="${x}" cy="56" r="7.2" fill="${fill}" fill-opacity="${fo}" stroke="${col}" stroke-width="${w}"/>` : `<rect x="${x - 7.6}" y="50.2" width="15.2" height="11.2" rx="3" fill="${fill}" fill-opacity="${fo}" stroke="${col}" stroke-width="${w}"/>`;
    g.push(lens(41) + lens(59) + `<path d="M48.2 55.4 Q50 53.8 51.8 55.4 M33.8 54.6 L28 53.6 M66.2 54.6 L72 53.6" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`);
  }
  g.push('</g>' + arms + '</g></g>'); // close head, add arms, close .ava-up and .ava-all
  const vb = mode === 'body' ? '6 4 88 198' : mode === 'face' ? '24 37 52 44' : mode === 'outfit' ? '8 79 84 121' : '7 14 86 86';
  return `<svg viewBox="${vb}"${mode === 'body' ? ` class="ava-b ava-p-${pose}${hijab ? ' ava-still' : ''}"` : ''} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${g.join('')}</svg>`;
}
let _avaUid = 0;
function avaSVG(i) {
  const a = AVATARS[i];
  if(!a) return '';
  if(a.img) return '<img src="' + a.img + '" alt="" draggable="false">';
  return a.svg.replace(/__U__/g, 'av' + (++_avaUid));
}
// ── الأفتار بتاع المستخدم ──
// userAvatar: ‎-1 مااختارش · 0–7 واحد من المرسومين (AVATARS) · 99 عمله بنفسه بالأداة (userAvaCfg — ده اللي ليه جسم)
const AVA_CUSTOM = 99;
let userAvaCfg = null;
function myAvaCfg() { return userAvatar === AVA_CUSTOM && userAvaCfg ? userAvaCfg : null; }
function buddyCfg() { return myAvaCfg() || AVA_PRESETS[5]; } // لو لسه مااختارش أفتار
function avaRound() { return userAvatar >= 0 && userAvatar < AVATARS.length; }
// الأفتار وهو بيتكلم: المتعمل بالأداة واقف بجسمه، والمرسوم بيظهر وشه في دايرة
function avaFigure(pose) {
  if(avaRound()) return `<div class="ava-fig-round" style="background:${AVATARS[userAvatar].bg}">${avaSVG(userAvatar)}</div>`;
  return avaDraw(buddyCfg(), { mode: 'body', pose: pose || 'idle' });
}
let _wlcAva = -1;
function renderAvaGrid(id, sel, pickFn) {
  const el = document.getElementById(id);
  if(!el) return;
  const tile = (i, bg, svg, label) => `<button type="button" class="ava-opt${i === sel ? ' on' : ''}" style="background:${bg}" role="radio" aria-checked="${i === sel}" aria-label="${label}" onclick="vibe(15); ${pickFn}(${i})">${svg}</button>`;
  el.innerHTML = (userAvaCfg ? tile(AVA_CUSTOM, avaBg(userAvaCfg), avaDraw(userAvaCfg), 'الأفتار بتاعك') : '') + AVATARS.map((a, i) => tile(i, a.bg, avaSVG(i), 'أفتار ' + (i + 1))).join('');
}
// الأفتار مكان أول حرف من الاسم (ولو ما اختارش أفتار يفضل الحرف)
function paintAva(el) {
  if(!el) return;
  const c = myAvaCfg(), a = AVATARS[userAvatar];
  el.classList.toggle('has-ava', !!(c || a));
  el.style.background = c ? avaBg(c) : a ? a.bg : '';
  if(c) el.innerHTML = avaDraw(c);
  else if(a) el.innerHTML = avaSVG(userAvatar);
  else el.textContent = userName ? userName.charAt(0).toUpperCase() : '؟';
}
function pickWelcomeAva(i) { _wlcAva = i; renderAvaGrid('wlc-ava', i, 'pickWelcomeAva'); }
function openAvaSheet() {
  renderAvaGrid('ava-sheet-grid', userAvatar, 'pickProfileAva');
  document.getElementById('ava-sheet').classList.add('on');
}
function closeAvaSheet() { const sh = document.getElementById('ava-sheet'); if(sh) sh.classList.remove('on'); }
function pickProfileAva(i) {
  tzTrack('avatar_change', { avatar: i });
  userAvatar = i; saveState();
  renderAvaGrid('ava-sheet-grid', i, 'pickProfileAva');
  renderProf(); paintAva(document.getElementById('home-ava'));
  setTimeout(closeAvaSheet, 220);
}
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeAvaSheet(); });

// ── أداة عمل الأفتار (زي سناب شات): البشرة والوش والشعر والعيون واللبس... ──
const AVM_TABS = [
  ['skin', 'البشرة', AVA_SKINS], ['face', 'الوش'], ['hair', 'الشعر'], ['hairC', 'لون الشعر', AVA_HAIR_COLORS],
  ['eyes', 'العيون'], ['eyeC', 'لون العيون', AVA_EYE_COLORS], ['brows', 'الحواجب'], ['nose', 'المناخير'], ['mouth', 'البُق'],
  ['beard', 'الدقن'], ['glasses', 'النضارة'], ['head', 'غطا الراس'], ['headC', 'لون غطا الراس', AVA_CLOTH_COLORS], ['extra', 'إكسسوار'],
  ['top', 'اللبس'], ['topC', 'لون اللبس', AVA_CLOTH_COLORS], ['bottom', 'تحت'], ['bottomC', 'لون اللي تحت', AVA_CLOTH_COLORS],
  ['shoes', 'الجزمة', AVA_SHOE_COLORS], ['bg', 'الخلفية', AVA_BGS]
];
const AVM_FACE_PARTS = ['eyes', 'eyeC', 'brows', 'nose', 'mouth', 'glasses']; // بتتعرض مقرّبة على الوش
let _avm = null;
function avmTabs() { // بنخبي اللي مالوش لازمة: الشعر تحت الحجاب، لون غطا الراس من غير غطا، اللي تحت مع الفستان
  const c = _avm.cfg;
  return AVM_TABS.filter(([k]) => !((k === 'hair' || k === 'hairC') && c.head === 'hijab') && !(k === 'headC' && (c.head === 'none' || c.head === 'strawberry')) && !((k === 'bottom' || k === 'bottomC') && c.top === 'dress'));
}
function avmOpen(start, onSave) {
  _avm = { cfg: avaFix(start || avaRandom()), tab: 'skin', onSave };
  document.getElementById('ava-maker').classList.add('on');
  avmRender('wave');
  document.getElementById('avm-tabs').scrollLeft = 0;
  tzTrack('avatar_maker_open');
}
function avmRender(pose) {
  const c = _avm.cfg, tabs = avmTabs();
  if(!tabs.some(t => t[0] === _avm.tab)) _avm.tab = tabs[0][0];
  document.getElementById('avm-stage').style.background = avaBg(c);
  const fig = document.getElementById('avm-fig');
  fig.innerHTML = avaDraw(c, { mode: 'body', pose: pose || 'idle' });
  fig.classList.remove('pop'); void fig.offsetWidth; fig.classList.add('pop');
  document.getElementById('avm-tabs').innerHTML = tabs.map(([k, l]) => `<button type="button" class="avm-tab${k === _avm.tab ? ' on' : ''}" data-k="${k}" onclick="vibe(); avmTab('${k}')">${l}</button>`).join('');
  const t = AVM_TABS.find(x => x[0] === _avm.tab), k = t[0], box = document.getElementById('avm-opts');
  box.className = 'avm-opts' + (t[2] ? ' sw' : '');
  box.innerHTML = t[2]
    ? t[2].map(col => `<button type="button" class="avm-sw${c[k] === col ? ' on' : ''}" style="background:${col}" aria-label="لون" onclick="vibe(10); avmSet('${k}', '${col}')"></button>`).join('')
    : AVA_OPTS[k].map(([id, label]) => {
      const cc = Object.assign({}, c, { [k]: id }), mode = k === 'top' || k === 'bottom' ? 'outfit' : AVM_FACE_PARTS.includes(k) ? 'face' : 'head';
      return `<button type="button" class="avm-op${c[k] === id ? ' on' : ''}${mode === 'outfit' ? ' tall' : ''}" onclick="vibe(10); avmSet('${k}', '${id}')"><span style="background:${avaBg(cc)}">${avaDraw(cc, { mode })}</span><b>${label}</b></button>`;
    }).join('');
}
function avmTab(k) {
  _avm.tab = k; avmRender();
  const b = document.querySelector(`#avm-tabs [data-k="${k}"]`); if(b) b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  document.getElementById('avm-opts').scrollTop = 0;
}
function avmSet(k, v) { _avm.cfg[k] = v; avmRender(); }
function avmRandom() { _avm.cfg = avaRandom(); avmRender('cheer'); }
function avmClose() { document.getElementById('ava-maker').classList.remove('on'); _avm = null; }
function avmSave() {
  const cfg = avaFix(_avm.cfg), cb = _avm.onSave;
  avmClose();
  tzTrack('avatar_maker_save');
  if(cb) cb(cfg);
}
function avmFromWelcome() { avmOpen(_wlcAva === AVA_CUSTOM ? userAvaCfg : AVA_PRESETS[_wlcAva], cfg => { userAvaCfg = cfg; pickWelcomeAva(AVA_CUSTOM); }); }
function avmFromProfile() { avmOpen(myAvaCfg() || AVA_PRESETS[userAvatar], cfg => { userAvaCfg = cfg; pickProfileAva(AVA_CUSTOM); }); }
document.addEventListener('keydown', e => { if(e.key === 'Escape' && _avm) avmClose(); });

// ═════════ إحصائيات الاستخدام — cloud.js بيبعتها لـ Google Analytics (على الموقع المنشور بس) ═════════
var _tzq = [];
function tzTrack(name, params) {
  try {
    if(window._tzLog) window._tzLog(name, params || {});
    else if(_tzq.length < 100) _tzq.push([name, params || {}]);
  } catch(e) {}
}
window.addEventListener('appinstalled', () => tzTrack('app_installed'));

// ═════════ الحساب والمزامنة — cloud.js بيستخدم الدوال دي ═════════
var _tzApplying = false, _tzCloudOn = false, _authMode = 'signin';
function tzGetState() {
  return { v: 1, userName, userAvatar, avaCfg: userAvaCfg, lrnW: [...lrnW], revW: [...revW], hist, wordStats, xp,
    bq: {1: bqAnswered, 2: bq2Answered, 3: bq3Answered, 4: bq4Answered, 5: bq5Answered, 6: bq6Answered,
         7: bq7Answered, 8: bq8Answered, 9: bq9Answered, 10: bq10Answered, 11: bq11Answered, 12: bq12Answered},
    fe: feAnswered };
}
function tzApplyState(st, ts) {
  if(!st || typeof st !== 'object') return;
  _tzApplying = true;
  try {
    if(st.userName) userName = st.userName;
    if(typeof st.userAvatar === 'number') userAvatar = st.userAvatar;
    if(st.avaCfg && typeof st.avaCfg === 'object') userAvaCfg = avaFix(st.avaCfg);
    lrnW = new Set(st.lrnW || []); revW = new Set(st.revW || []);
    hist = Array.isArray(st.hist) ? st.hist : []; wordStats = st.wordStats || {}; xp = Number(st.xp) || 0;
    const b = st.bq || {};
    bqAnswered = b[1] || {}; bq2Answered = b[2] || {}; bq3Answered = b[3] || {}; bq4Answered = b[4] || {};
    bq5Answered = b[5] || {}; bq6Answered = b[6] || {}; bq7Answered = b[7] || {}; bq8Answered = b[8] || {};
    bq9Answered = b[9] || {}; bq10Answered = b[10] || {}; bq11Answered = b[11] || {}; bq12Answered = b[12] || {};
    feAnswered = st.fe || {};
    saveState();
    try { localStorage.setItem('de_updatedAt', String(ts || Date.now())); } catch(e) {}
  } finally { _tzApplying = false; }
  tzRefreshScreen();
}
function tzRefreshScreen() {
  paintAva(document.getElementById('home-ava'));
  const on = document.querySelector('.sc.on');
  if(!on) return;
  if(on.id === 's-home') refreshHome();
  else if(on.id === 's-profile') renderProf();
  else if(on.id === 's-browse') renderBrowse();
  else if(on.id === 's-review') renderRevTab();
  else if(on.id === 's-lesson') renderLessonsList();
  else if(on.id === 's-compete') cpRender();
}
function tzToast(t) {
  let el = document.getElementById('tz-toast');
  if(!el) { el = document.createElement('div'); el.id = 'tz-toast'; el.className = 'tz-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.textContent = t; el.classList.add('on');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 3400);
}
var _wlcStep = 'wait';
function showWelcomeStep(step) {
  _wlcStep = step;
  document.getElementById('wlc-step-wait').style.display = step === 'wait' ? '' : 'none';
  document.getElementById('wlc-step-auth').style.display = step === 'auth' ? '' : 'none';
  document.getElementById('wlc-step-profile').style.display = step === 'profile' ? '' : 'none';
}
// فيه تسجيل دخول محفوظ على الجهاز؟ (أو راجع لسه من صفحة Google) — بنبص في مكان ما Firebase بيحفظ الجلسة من غير ما نستنى تحميله
function tzHasSavedSession() {
  return new Promise(res => {
    const done = v => { if(done.d) return; done.d = true; res(v); };
    setTimeout(() => done(false), 400);
    try { for(let i = 0; i < sessionStorage.length; i++) if(/^firebase:pendingRedirect:/.test(sessionStorage.key(i))) return done(true); } catch(e) {}
    try { for(let i = 0; i < localStorage.length; i++) if(/^firebase:authUser:/.test(localStorage.key(i))) return done(true); } catch(e) {}
    try {
      const rq = indexedDB.open('firebaseLocalStorageDb');
      rq.onupgradeneeded = () => { try { rq.transaction.abort(); } catch(e) {} done(false); };   // مفيش قاعدة — مانعملهاش احنا
      rq.onerror = () => done(false);
      rq.onsuccess = () => {
        const db = rq.result;
        try {
          if(!db.objectStoreNames.contains('firebaseLocalStorage')) { db.close(); return done(false); }
          const g = db.transaction('firebaseLocalStorage', 'readonly').objectStore('firebaseLocalStorage').getAllKeys();
          g.onsuccess = () => { db.close(); done((g.result || []).some(k => /^firebase:authUser:/.test(String(k)))); };
          g.onerror = () => { db.close(); done(false); };
        } catch(e) { try { db.close(); } catch(_) {} done(false); }
      };
    } catch(e) { done(false); }
  });
}
// أول ما شاشة الترحيب تفتح: لو مسجل دخول نستنى بياناته (لوجو + تحميل)، غير كده نوري تسجيل الدخول على طول
async function tzDecideWelcomeStart() {
  const saved = await tzHasSavedSession();
  if(_wlcStep !== 'wait') return;                 // cloud.js سبقنا وقرر خلاص
  if(!saved) { showWelcomeStep('auth'); return; }
  setTimeout(() => { if(_wlcStep === 'wait') showWelcomeStep(window.TZCloud ? 'auth' : 'profile'); }, 8000);
}
function tzEnterApp() {
  document.getElementById('s-welcome').classList.remove('on');
  document.getElementById('main-nav').style.display = 'flex';
  goTo('s-home');
}
function tzRefreshAccountUI() {
  const u = window.TZCloud && TZCloud.user;
  const row = document.getElementById('acc-row');
  if(row) row.style.display = _tzCloudOn ? '' : 'none';
  const lbl = document.getElementById('acc-lbl'), sub = document.getElementById('acc-sub');
  if(lbl) lbl.textContent = u ? 'تسجيل الخروج' : 'احفظ تقدمك بحساب';
  if(sub) sub.textContent = u ? (u.email || u.name || '') : 'وكمّل من أي جهاز';
  const have = document.getElementById('wlc-have-acc');
  if(have) have.style.display = (_tzCloudOn && !u) ? '' : 'none';
}
// cloud.js: الحسابات جاهزة (أو مش متاحة)
// شاشة الترحيب بتبدأ بخطوة تسجيل الدخول على طول؛ لو الحسابات مش متاحة (مفيش نت مثلاً) ننقل لخطوة الاسم والأفتار
var _tzCloudKnown = false, _tzCloudWaiters = [];
function tzWaitCloud(ms) {
  return new Promise(res => { if(_tzCloudKnown) return res(); _tzCloudWaiters.push(res); setTimeout(res, ms); });
}
function tzOnCloudReady(enabled, signedIn) {
  _tzCloudOn = !!enabled;
  _tzCloudKnown = true;
  _tzCloudWaiters.splice(0).forEach(f => f());
  if(document.getElementById('s-welcome').classList.contains('on')) {
    if(!_tzCloudOn) showWelcomeStep('profile');                       // مفيش حسابات (مفيش نت) → نكمل كضيف
    else if(!signedIn && _wlcStep === 'wait') showWelcomeStep('auth');
    else if(signedIn && _wlcStep !== 'profile') showWelcomeStep('wait'); // مسجل دخول → نستنى بياناته
  }
  tzRefreshAccountUI();
}
// cloud.js: المستخدم دخل / خرج
function tzOnAuthChanged(u, first) {
  tzRefreshAccountUI();
  if(!u) { if(_wlcStep === 'wait' && document.getElementById('s-welcome').classList.contains('on')) showWelcomeStep('auth'); return; }
  closeAuthSheet();
  if(document.getElementById('s-welcome').classList.contains('on')) {
    if(userName) { tzEnterApp(); if(!first) tzToast('أهلاً بيك تاني يا ' + userName + ' — تقدمك رجع'); }
    else {
      const inp = document.getElementById('wlc-name-inp');
      if(inp && !inp.value && u.name) { inp.value = u.name.split(' ')[0]; document.getElementById('wlc-start-btn').disabled = false; }
      showWelcomeStep('profile');
    }
  } else if(!first) {
    tzToast('تمام! تقدمك دلوقتي محفوظ في حسابك');
  }
  const onCp = (document.querySelector('.sc.on') || {}).id === 's-compete';
  if(onCp || _cpAfterAuth) { _cpAfterAuth = false; _cp = null; if(onCp) cpRender(true); else goTo('s-compete'); }
}
function tzOnAuthError(m) {
  const sheet = document.getElementById('auth-sheet');
  if(sheet && sheet.classList.contains('on')) { const e = document.getElementById('auth-err'); e.classList.remove('ok'); e.textContent = m; }
  else tzToast(m);
}
async function openAuthSheet(mode) {
  if(!window.TZCloud) await tzWaitCloud(8000);   // لسه بيحمّل؟ نستنى شوية بدل ما نطلع خطأ
  if(!window.TZCloud) { tzToast('الحسابات مش متاحة دلوقتي — اتأكد من النت، أو جرّب من غير حساب'); return; }
  _authMode = mode || 'signin';
  renderAuthMode();
  const e = document.getElementById('auth-err'); e.textContent = ''; e.classList.remove('ok');
  document.getElementById('auth-sheet').classList.add('on');
}
function closeAuthSheet() { const sh = document.getElementById('auth-sheet'); if(sh) sh.classList.remove('on'); }
function toggleAuthMode() { _authMode = _authMode === 'signin' ? 'signup' : 'signin'; renderAuthMode(); document.getElementById('auth-err').textContent = ''; }
function renderAuthMode() {
  const up = _authMode === 'signup';
  document.getElementById('auth-ttl').textContent = up ? 'اعمل حساب جديد' : 'ادخل بحسابك';
  document.getElementById('auth-submit').textContent = up ? 'اعمل الحساب' : 'دخول';
  document.getElementById('auth-switch').textContent = up ? 'عندك حساب؟ ادخل' : 'معندكش حساب؟ اعمل حساب';
  document.getElementById('auth-forgot').style.display = up ? 'none' : '';
  const p = document.getElementById('auth-pass');
  p.setAttribute('autocomplete', up ? 'new-password' : 'current-password');
  p.placeholder = up ? 'كلمة السر (6 حروف على الأقل)' : 'كلمة السر';
}
async function tzSignIn(provider) {
  if(!window.TZCloud) await tzWaitCloud(8000);
  if(!window.TZCloud) { tzToast('الحسابات مش متاحة دلوقتي — اتأكد من النت، أو جرّب من غير حساب'); return; }
  const err = await TZCloud.signIn(provider);
  if(err) tzOnAuthError(err);
}
async function tzEmailSubmit() {
  const email = document.getElementById('auth-email').value.trim(), pass = document.getElementById('auth-pass').value;
  const e = document.getElementById('auth-err'); e.classList.remove('ok');
  if(!email || !pass) { e.textContent = 'اكتب الإيميل وكلمة السر'; return; }
  const btn = document.getElementById('auth-submit');
  btn.disabled = true; btn.textContent = 'لحظة...';
  const err = await TZCloud.emailAuth(_authMode, email, pass);
  btn.disabled = false; renderAuthMode();
  if(err) e.textContent = err;
}
async function tzForgot() {
  const email = document.getElementById('auth-email').value.trim();
  const e = document.getElementById('auth-err');
  if(!email) { e.classList.remove('ok'); e.textContent = 'اكتب الإيميل الأول وبعدين دوس "نسيت كلمة السر"'; return; }
  const err = await TZCloud.resetPassword(email);
  e.classList.toggle('ok', !err);
  e.textContent = err || 'بعتنالك إيميل فيه لينك تغيير كلمة السر';
}
async function accountRowTap() {
  const u = window.TZCloud && TZCloud.user;
  if(!u) { openAuthSheet('signup'); return; }
  if(!confirm('تسجّل خروج من ' + (u.email || 'حسابك') + '؟\nتقدمك محفوظ في حسابك وهيرجع لما تدخل تاني.')) return;
  try { await TZCloud.signOut(); } catch(e) {}
  try { const t = localStorage.getItem('de_theme'), a = localStorage.getItem('de_a2hs'), c = localStorage.getItem('de_cp_intro'); localStorage.clear(); if(t) localStorage.setItem('de_theme', t); if(a) localStorage.setItem('de_a2hs', a); if(c) localStorage.setItem('de_cp_intro', c); } catch(e) {}
  location.reload();
}
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeAuthSheet(); });

// ═════════ التحديثات: بتنزل لوحدها من غير ما نسأل المستخدم ═════════
// كل فتحة بتجيب آخر نسخة من النت (sw.js). ولو الصفحة المفتوحة طلعت أقدم من اللي نزل
// (التطبيق فضل مفتوح، أو النت كان بطيء) بنعمل reload في وقت مايضايقش:
// أول ما يفتح وهو لسه في الرئيسية، أو والتطبيق في الخلفية — وأبداً مش في نص اختبار أو مذاكرة
(function() {
  if(!('serviceWorker' in navigator) || !window.isSecureContext) return;
  const BUSY = /^s-(study|quiz|artikel-challenge|bookquiz\d*|final-exam|grammar-quiz|rd)$/;
  let outdated = false, reloading = false;
  const safe = () => {
    const cur = document.querySelector('.sc.on'), inp = document.getElementById('wlc-name-inp');
    if(!cur || window.inQuiz || document.querySelector('.ava-sheet.on')) return false;
    if(cur.id === 's-welcome') return !(inp && inp.value.trim());
    return !BUSY.test(cur.id);
  };
  const tryReload = () => {
    if(!outdated || reloading || !safe()) return;
    let last = 0; try { last = +sessionStorage.getItem('tz_upd_at') || 0; } catch(e) {}
    if(Date.now() - last < 60000) return; // لسه عاملين reload — مانلفّش في دايرة
    const cur = document.querySelector('.sc.on').id;
    if(document.visibilityState !== 'hidden' && !(performance.now() < 20000 && (cur === 's-home' || cur === 's-welcome'))) return;
    reloading = true;
    tzTrack('app_auto_update');
    try { sessionStorage.setItem('tz_upd_at', String(Date.now())); } catch(e) {} // من غير شاشة البداية تاني
    location.reload();
  };
  navigator.serviceWorker.addEventListener('controllerchange', async () => {
    try {
      // نستنى النسخة الجديدة تخلص (هي اللي بتمسح الكاش القديم) وبعدين نشوف الصفحة دي أقدم منها ولا لأ
      const c = navigator.serviceWorker.controller;
      if(c && c.state !== 'activated') await new Promise(r => c.addEventListener('statechange', () => { if(c.state === 'activated' || c.state === 'redundant') r(); }));
      outdated = !(await caches.keys()).includes('traumziel-' + window.APP_VERSION);
    } catch(e) {}
    tryReload();
  });
  document.addEventListener('visibilitychange', tryReload);
  window.addEventListener('load', async () => {
    try {
      const reg = await navigator.serviceWorker.register('sw.js');
      setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000);
      document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible') reg.update().catch(() => {}); });
    } catch(e) {}
  });
})();

// ═════════ ضيف التطبيق على الشاشة الرئيسية: مرة واحدة بس، وعلى الموبايل والتابلت بس ═════════
// أندرويد: زرار بيفتح نافذة التثبيت بتاعة المتصفح · آيفون/آيباد: خطوات (Safari مافيهوش زرار تثبيت)
// الاسم واللوجو بييجوا من manifest.webmanifest و apple-touch-icon
var _a2hsEvt = null;
const A2HS_SHARE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>`;
function a2hsPlatform() {
  const ua = navigator.userAgent || '';
  if(/FBAN|FBAV|FB_IAB|Instagram|Line\/|Snapchat|musical_ly|Bytedance|; wv\)/i.test(ua)) return ''; // متصفحات جوه التطبيقات مابتعرفش تضيف
  if(/iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios'; // الآيباد الجديد بيقول إنه Mac
  if(/Android/i.test(ua)) return 'android'; // موبايل وتابلت
  return ''; // كمبيوتر أو لاب توب
}
function a2hsInstalled() { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; }
function a2hsSeen() { try { return !!localStorage.getItem('de_a2hs'); } catch(e) { return true; } }
function a2hsMark() { try { localStorage.setItem('de_a2hs', '1'); } catch(e) {} }
function a2hsRender(p) {
  const canPrompt = p === 'android' && !!_a2hsEvt;
  const steps = canPrompt ? [] : p === 'ios'
    ? [`دوس على زرار المشاركة ${A2HS_SHARE} — ولو مش باين دوس على ⋯ الأول`, 'اختار «إضافة إلى الشاشة الرئيسية» <bdi dir="ltr">(Add to Home Screen)</bdi>', 'دوس «إضافة» <bdi dir="ltr">(Add)</bdi> — وهتلاقي Traumziel على الشاشة']
    : ['افتح قايمة المتصفح ⋮', 'اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»', 'دوس «تثبيت» — وهتلاقي Traumziel على الشاشة'];
  document.getElementById('a2hs-steps').innerHTML = steps.map((s, i) => `<div class="a2hs-step"><span class="a2hs-num">${i + 1}</span><span>${s}</span></div>`).join('');
  document.getElementById('a2hs-add').style.display = canPrompt ? '' : 'none';
  document.getElementById('a2hs-close').textContent = canPrompt ? 'مش دلوقتي' : 'تمام';
}
function openA2hs(p) {
  a2hsMark(); // اتعرضت خلاص — مش هتظهر تاني حتى لو قفلها
  a2hsRender(p);
  document.getElementById('a2hs-sheet').classList.add('on');
  tzTrack('a2hs_shown', { platform: p, mode: p === 'android' && _a2hsEvt ? 'prompt' : 'steps' });
}
function closeA2hs() { const sh = document.getElementById('a2hs-sheet'); if(sh) sh.classList.remove('on'); }
async function a2hsInstall() {
  const e = _a2hsEvt;
  if(!e) return;
  _a2hsEvt = null; // نافذة التثبيت بتشتغل مرة واحدة بس
  try { e.prompt(); const r = await e.userChoice; tzTrack('a2hs_result', { outcome: (r && r.outcome) || '' }); } catch(err) {}
  closeA2hs();
}
async function a2hsMaybeShow(tries) {
  const p = a2hsPlatform();
  if(!p || a2hsSeen()) return;
  if(a2hsInstalled()) { a2hsMark(); return; }
  // لسه شاشة البداية ظاهرة، أو في نص اختبار، أو فاتح نافذة تانية؟ نستنى شوية
  if(document.getElementById('splash') || window.inQuiz || document.querySelector('.ava-sheet.on')) {
    tries = (tries || 0) + 1;
    if(tries < 20) setTimeout(() => a2hsMaybeShow(tries), 3000);
    return;
  }
  // أندرويد ومفيش نافذة تثبيت؟ ممكن يكون متثبت فعلاً وفاتح من المتصفح
  if(p === 'android' && !_a2hsEvt && navigator.getInstalledRelatedApps) {
    try { if((await navigator.getInstalledRelatedApps()).length) { a2hsMark(); return; } } catch(e) {}
  }
  openA2hs(p);
}
window.addEventListener('beforeinstallprompt', e => {
  if(!a2hsPlatform()) return; // على اللاب توب نسيب المتصفح يتصرف عادي
  e.preventDefault(); _a2hsEvt = e;
  const sh = document.getElementById('a2hs-sheet');
  if(sh && sh.classList.contains('on')) a2hsRender('android'); // وصلت متأخر والخطوات ظاهرة؟ نحوّلها لزرار
});
window.addEventListener('appinstalled', () => { a2hsMark(); closeA2hs(); });
window.addEventListener('load', () => setTimeout(a2hsMaybeShow, a2hsPlatform() === 'android' ? 3500 : 2000));
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeA2hs(); });

// ═════════ مراجعة سريعة مع الأفتار: كل ما التطبيق يتفتح بيسأل 3–6 أسئلة من الكلمات اللي اتذاكرت قبل كده ═════════
// "اتذاكرت" = في اتعلمتها (lrnW) أو محتاجة مراجعة (revW). الصح والغلط بيتحسبوا زي أي اختبار
const RV_SPK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>`;
const RV_BUSY = /^s-(welcome|study|quiz|artikel-challenge|bookquiz\d*|final-exam|grammar-quiz|rd)$/; // مانقاطعش مذاكرة
let _rv = null, _rvHiddenAt = 0;
const rvEsc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
function rvPool() {
  try { return fullWordPool().filter(w => w.cat !== 'buchstaben' && w.ar && (lrnW.has(w.de) || revW.has(w.de))); } catch(e) { return []; }
}
// اختيارات غلط: من نفس القسم الأول، وبعدين نفس الدرس، وبعدين كل الكلمات
// ومن غير أي كلمة معناها قريب (زي "مرحباً" و"مرحباً / أهلاً (رسمي)") عشان مايبقاش فيه إجابتين صح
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
function rvSay(html, pose) { // الأفتار واقف بيتكلم — pose: wave / idle / cheer / thumb
  document.getElementById('rv-bubble').innerHTML = html;
  const f = document.getElementById('rv-fig');
  f.innerHTML = avaFigure(pose); f.classList.toggle('round', avaRound());
  f.classList.remove('talk'); void f.offsetWidth; f.classList.add('talk');
}
function rvDots() { return `<div class="rv-dots">${_rv.qs.map((_, k) => `<i class="${k < _rv.i ? (_rv.res[k] ? 'ok' : 'bad') : k === _rv.i ? 'on' : ''}"></i>`).join('')}</div>`; }
function rvSpeak() { if(!_rv || !_rv.qs[_rv.i]) return; spkWord(_rv.qs[_rv.i].w); }
function rvMaybeStart(tries) {
  tries = tries || 0;
  if(!userName || _rv) return;
  if(cpIntroDue()) { // رسالة المنافسة بتظهر مرة واحدة: الفتحة دي ليها والمراجعة المرة الجاية
    if(!_tzCloudKnown && tries < 20) setTimeout(() => rvMaybeStart(tries + 1), 1500);
    if(!_tzCloudKnown || _tzCloudOn) return;
  }
  if(document.getElementById('splash') || document.querySelector('.ava-sheet.on')) { if(tries < 20) setTimeout(() => rvMaybeStart(tries + 1), 1500); return; }
  const cur = document.querySelector('.sc.on');
  if(window.inQuiz || !cur || RV_BUSY.test(cur.id)) return;
  const pool = rvPool();
  if(pool.length < 3) return; // لسه ماذاكرش كفاية
  const n = Math.min(pool.length, 3 + Math.floor(Math.random() * 4)); // من 3 لـ 6
  _rv = { qs: sh(pool).slice(0, n).map(rvBuild), i: -1, score: 0, res: [] };
  const hi = sh(['عامل إيه النهارده؟', 'ازيك؟ عامل إيه؟', 'وحشتني! عامل إيه؟', 'أخبارك إيه؟'])[0];
  // علامة التعجب تيجي في آخر الجملة: لو الاسم إنجليزي الجملة كلها شمال لليمين، ولو عربي يمين لشمال
  const hello = /[؀-ۿ]/.test(userName) ? `Hallo ${rvEsc(userName)}!` : `<bdi dir="ltr">Hallo ${rvEsc(userName)}!</bdi>`;
  rvSay(`${hello} 👋 ${hi}<small>يلا نراجع شوية؟ ${_pdQs(n)} بس من اللي ذاكرته 💪</small>`, 'wave');
  document.getElementById('rv-body').innerHTML = `<button class="wlc-btn" onclick="vibe(); rvNext()">يلا بينا 🚀</button><button class="ava-sheet-close" onclick="vibe(); rvClose()">مش دلوقتي</button>`;
  document.getElementById('rv-sheet').classList.add('on');
  tzTrack('avatar_review_shown', { questions: n });
}
function rvNext() {
  if(!_rv) return;
  _rv.i++;
  if(_rv.i >= _rv.qs.length) { rvEnd(); return; }
  const q = _rv.qs[_rv.i];
  rvSay(`${q.type === 'art' ? 'der ولا die ولا das؟ 🤔' : q.type === 'ar2de' ? 'إزاي تقولها بالألماني؟' : 'فاكر معناها إيه؟'}<small>السؤال ${_rv.i + 1} من ${_rv.qs.length}</small>`, 'idle');
  const qHtml = q.type === 'art' ? `<div class="rv-q" dir="ltr"><span class="blank">___</span> ${rvEsc(q.w.de.slice(q.ans.length + 1))}</div>`
    : q.type === 'ar2de' ? `<div class="rv-q ar">${rvEsc(q.w.ar)}</div>`
    : `<div class="rv-q" dir="ltr"><span>${rvEsc(q.w.de)}</span><button class="rv-spk" onclick="vibe(); rvSpeak()" aria-label="استمع">${RV_SPK}</button><button type="button" class="slowbtn" style="min-height:40px;padding:0 11px" aria-label="اسمع أبطأ" onclick="vibe();spkSlowly(rvSpeak)">🐢</button></div>`;
  document.getElementById('rv-body').innerHTML = rvDots() + qHtml
    + `<div class="qopts">${q.opts.map((o, k) => `<button class="qo" dir="${q.type === 'de2ar' ? 'rtl' : 'ltr'}" onclick="rvAnswer(this, ${k})">${rvEsc(o)}</button>`).join('')}</div><div class="qfb" id="rv-fb"></div>`
    + `<button class="ava-sheet-close" onclick="vibe(); rvClose()">كمّل بعدين</button>`;
  if(q.type === 'de2ar') spkWord(q.w); // في الأسئلة التانية النطق بيقول الإجابة — بنقوله بعد ما يجاوب
}
function rvAnswer(btn, k) {
  const q = _rv && _rv.qs[_rv.i];
  if(!q || q.done) return;
  q.done = true;
  const opts = [...document.querySelectorAll('#rv-body .qo')], fb = document.getElementById('rv-fb'), ok = q.opts[k] === q.ans;
  opts.forEach(b => b.style.pointerEvents = 'none');
  _rv.res[_rv.i] = ok;
  updateStats(q.w.de, ok);
  if(ok) {
    playSfx('cor'); vibe(30); btn.classList.add('flash-green');
    _rv.score++; xp += 10; updateXPUI(); showFloatingXP(btn);
    lrnW.add(q.w.de); revW.delete(q.w.de);
    fb.style.color = 'var(--ok-text)'; fb.textContent = sh(msgs)[0];
    rvSay(`${sh(B_OK)[0]}<small>السؤال ${_rv.i + 1} من ${_rv.qs.length}</small>`, 'cheer');
  } else {
    playSfx('wrg'); vibe([30, 50, 30]); btn.classList.add('shake', 'wrg');
    opts.forEach((b, j) => { if(q.opts[j] === q.ans) b.classList.add('flash-green'); });
    revW.add(q.w.de); lrnW.delete(q.w.de);
    fb.style.color = 'var(--bad-text)'; fb.textContent = '❌ الصح: ' + q.ans;
    rvSay(`${sh(B_BAD)[0]}<small>السؤال ${_rv.i + 1} من ${_rv.qs.length}</small>`, 'thumb');
  }
  if(q.type !== 'de2ar') spkWord(q.w);
  saveState();
  setTimeout(rvNext, ok ? 1200 : 2000);
}
function rvEnd() {
  const n = _rv.qs.length, s = _rv.score, pct = Math.round(s / n * 100);
  hist.push({ d: new Date().toLocaleDateString('ar'), ts: Date.now(), c: n, s: pct, type: 'avatar_review', score: s, total: n });
  saveState();
  tzTrack('avatar_review_complete', { questions: n, score_pct: pct });
  rvSay(`${s === n ? 'برافو عليك! جاوبت كله صح 🎉' : s * 2 >= n ? 'حلو أوي! 👏' : 'ولا يهمك! 💪'}<small>${s === n ? 'نشوفك المرة الجاية 👋' : 'الكلمات اللي غلطت فيها راحت للمراجعة'}</small>`, s * 2 >= n ? 'cheer' : 'thumb');
  document.getElementById('rv-body').innerHTML = rvDots() + `<div class="rv-score">${s} / ${n}<small dir="ltr">+${s * 10} XP 🔥</small></div><button class="wlc-btn" onclick="vibe(); rvClose()">يلا نكمل</button>`;
  tzRefreshScreen();
}
function rvClose() {
  const el = document.getElementById('rv-sheet');
  if(el) el.classList.remove('on');
  if(_rv && _rv.i >= 0) tzRefreshScreen(); // لو قفل في النص: الإجابات اتحفظت خلاص
  _rv = null;
  try { window.speechSynthesis.cancel(); } catch(e) {}
}
window.addEventListener('load', () => setTimeout(rvMaybeStart, 1200));
// ولو رجع للتطبيق بعد غياب طويل (التطبيق كان في الخلفية) يعتبر فتحة جديدة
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

// ═════════ الأفتار واقف بيكلّم المستخدم: مع كل إجابة، ولما يخلص اختبار، ولما يذاكر كلمات كتير في يوم ═════════
const B_OK = ['برافو! 👏', 'أيوه كده! 🔥', 'جامد جداً! 💪', 'صح! ماشي حلو 🌟', 'عاش! كمّل كده 🚀', 'ممتاز! 😍', 'الله ينوّر! ✨', 'في الجون! ⚽'];
const B_BAD = ['ولا يهمك! 💙', 'عادي، كلنا بنغلط 🤍', 'المرة الجاية هتجيبها 💪', 'ولا يهمك، الغلط بيعلّم 😉', 'ركّز وهتجيبها 🙌', 'قرّبت! جرّب تاني 💫'];
const B_STREAK = { 3: '3 صح ورا بعض! مولّع 🔥', 5: '5 ورا بعض! مفيش حاجة توقفك 💥', 10: '10 ورا بعض!! أسطورة 🏆' };
let _bTimer = 0, _bStreak = 0, _bKey = '';
function buddyBlocked() { // مش فوق مراجعة الأفتار ولا أداة الأفتار ولا شاشة الترحيب
  const on = id => { const e = document.getElementById(id); return !!e && e.classList.contains('on'); };
  return on('rv-sheet') || on('ava-maker') || on('s-welcome') || !!document.getElementById('splash');
}
function buddySay(text, sub, pose, big) {
  const el = document.getElementById('buddy');
  if(!el || buddyBlocked()) return;
  const fig = document.getElementById('buddy-fig'), key = userAvatar + JSON.stringify(buddyCfg()) + pose;
  fig.innerHTML = avaFigure(pose); _bKey = key; // always redraw so the pose animation replays
  el.classList.toggle('round', avaRound());
  fig.classList.remove('jump', 'tilt'); void fig.offsetWidth; fig.classList.add(pose === 'cheer' ? 'jump' : 'tilt');
  document.getElementById('buddy-bubble').innerHTML = text + (sub ? `<small>${sub}</small>` : '');
  el.classList.toggle('big', !!big);
  const nav = document.getElementById('main-nav'); // لو الشريط اللي تحت ظاهر يقف فوقه
  el.style.bottom = nav && nav.getClientRects().length ? 'calc(env(safe-area-inset-bottom,0px) + 84px)' : '';
  el.classList.add('on');
  clearTimeout(_bTimer); _bTimer = setTimeout(buddyHide, big ? 5200 : 1700);
}
function buddyHide() { clearTimeout(_bTimer); const el = document.getElementById('buddy'); if(el) el.classList.remove('on', 'big'); }
function buddyOnAnswer(ok) {
  if(ok) { _bStreak++; buddySay(B_STREAK[_bStreak] || sh(B_OK)[0], '', 'cheer'); }
  else { _bStreak = 0; buddySay(sh(B_BAD)[0], '', 'thumb'); }
}
function buddyQuizEnd(pct) {
  _bStreak = 0;
  if(pct >= 90) buddySay(`برافو عليك! 🎉 ${pct}%`, 'أنا فخور بيك — كمّل كده', 'cheer', true);
  else if(pct >= 60) buddySay(`حلو أوي! 👏 ${pct}%`, 'شوية مراجعة وتبقى 100%', 'cheer', true);
  else buddySay(`ولا يهمك! 💪 ${pct}%`, 'راجع غلطاتك وجرّب تاني، أنا معاك', 'thumb', true);
}
// عدد الكلمات اللي جاوبها صح النهارده: عند 25 و50 و100 (وبعدها كل 50) الأفتار يطلع يقوله إنه مبسوط منه
function buddyCountWord(de) {
  const d = new Date(), day = d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate();
  let t = null; try { t = JSON.parse(localStorage.getItem('de_today') || 'null'); } catch(e) {}
  if(!t || t.d !== day || !Array.isArray(t.w)) t = { d: day, w: [], m: 0 };
  if(t.w.includes(de)) return;
  t.w.push(de);
  const n = t.w.length, goal = (n === 25 || n === 50 || (n >= 100 && n % 50 === 0)) ? n : 0;
  if(n === dailyGoal()) setTimeout(() => buddySay('خلصت هدف النهارده! 🎯', `${wordsAr(n)} صح — عاش`, 'cheer', true), 350);
  else if(goal > t.m) setTimeout(() => buddySay('أنا مبسوط منك أوي! 🥳', `ذاكرت ${goal} كلمة النهارده`, 'cheer', true), 350);
  if(goal > t.m) t.m = goal;
  try { localStorage.setItem('de_today', JSON.stringify(t)); } catch(e) {}
  try { hmRenderGoal(); } catch(e) {}
}
(function() {
  // كل إجابة في التطبيق بتشغّل صوت صح أو غلط — من هنا بنعرف نشجّعه
  const ps = playSfx;
  window.playSfx = function(type) {
    try { if((type === 'cor' || type === 'wrg') && !buddyBlocked()) buddyOnAnswer(type === 'cor'); } catch(e) {}
    return ps.apply(this, arguments);
  };
  const us = updateStats;
  window.updateStats = function(de, ok) { const r = us.apply(this, arguments); if(ok) { try { buddyCountWord(de); } catch(e) {} } return r; };
  // آخر الاختبارات: الأفتار يطلع يقول النتيجة ويشجّعه (اختبارات الكتاب في آخر الملف)
  const after = (name, fn) => { const o = window[name]; if(typeof o !== 'function') return; window[name] = function() { const r = o.apply(this, arguments); try { fn.apply(this, arguments); } catch(e) {} return r; }; };
  after('fillResultBtns', () => { const total = Math.max(1, Math.max(quizW.length, qi) - quizSkips); buddyQuizEnd(Math.round(qs / total * 100)); });
  after('endArtikelSession', aborted => { if(!aborted && artAnswered) buddyQuizEnd(Math.round(artQs / artAnswered * 100)); });
  after('grShowResult', () => { if(grCurrent && grCurrent.quiz && grCurrent.quiz.length) buddyQuizEnd(Math.round(grScore / grCurrent.quiz.length * 100)); });
  after('showFeResult', () => { const t = FINAL_EXAM.length, cor = Object.entries(feAnswered).filter(([i, a]) => a === (FINAL_EXAM[i] || {}).a).length; buddyQuizEnd(Math.round(cor / t * 100)); });
})();

// ═════════ المنافسة: ترتيب كل اللي عندهم حساب بالنقط (XP) ═════════
// البيانات دي جاية من مستخدمين تانيين: الاسم لازم يعدي على rvEsc، والأفتار على avaFix (cpCfg) قبل الرسم
const CP_MAX_AGE = 120000; // مانجيبش الترتيب من النت أكتر من مرة كل دقيقتين (كل مرة حوالي 12 قراءة من Firestore)
let _cp = null, _cpLoading = false, _cpAfterAuth = false;
function cpSignedIn() { return !!(window.TZCloud && TZCloud.user); }
function cpCfg(e) {
  if(e.avatar !== AVA_CUSTOM || typeof e.avaCfg !== 'string') return null;
  try { return avaFix(JSON.parse(e.avaCfg)); } catch(err) { return null; }
}
function cpAva(e) {
  const c = cpCfg(e), a = Number.isInteger(e.avatar) ? AVATARS[e.avatar] : null;
  if(c) return `<span class="cp-ava" style="background:${avaBg(c)}">${avaDraw(c)}</span>`;
  if(a) return `<span class="cp-ava" style="background:${a.bg}">${avaSVG(e.avatar)}</span>`;
  return `<span class="cp-ava cp-ava-txt">${rvEsc([...String(e.name || '؟')][0].toUpperCase())}</span>`;
}
// واقف على المنصة: اللي عمل أفتاره بالأداة بجسمه، والمرسوم بيظهر وشه في دايرة
function cpFig(e, pose) {
  const c = cpCfg(e);
  return c ? `<div class="cp-fig">${avaDraw(c, { mode: 'body', pose })}</div>` : `<div class="cp-fig round">${cpAva(e)}</div>`;
}
function cpXp(n) { return `<span class="cp-xp" dir="ltr">${(Number(n) || 0).toLocaleString('en')} XP</span>`; }
function cpCol(e, place) {
  if(!e) return `<div class="cp-col p${place}"><div class="cp-fig round"><span class="cp-ava cp-ava-txt">؟</span></div><div class="cp-step"><b class="cp-num">${place}</b><span class="cp-name">—</span></div></div>`;
  return `<div class="cp-col p${place}${e.me ? ' me' : ''}">${place === 1 ? '<span class="cp-crown" aria-hidden="true">👑</span>' : ''}${cpFig(e, place === 1 ? 'cheer' : 'idle')}<div class="cp-step"><b class="cp-num">${e.rank}</b><bdi class="cp-name">${rvEsc(e.name)}</bdi>${cpXp(e.xp)}</div></div>`;
}
// الترتيب من اليمين: التاني · الأول في النص · التالت
function cpPodium(top) { return `<div class="cp-podium">${cpCol(top[1], 2)}${cpCol(top[0], 1)}${cpCol(top[2], 3)}</div>`; }
function cpBoardHtml(d) {
  // اللي ليهم نفس النقط بياخدوا نفس الترتيب
  const rows = d.rows.map(r => Object.assign({}, r));
  rows.forEach((r, i) => { r.rank = i && rows[i - 1].xp === r.xp ? rows[i - 1].rank : i + 1; });
  if(!rows.length) return `<div class="cp-center">لسه محدش دخل المنافسة — كن أول واحد! 💪</div>`;
  return `<div class="cp-me"><b>#${d.myRank}</b><span>ترتيبك من ${d.total.toLocaleString('en')}</span>${cpXp(d.myXp)}</div>`
    + cpPodium(rows)
    + `<div class="cp-list">${rows.slice(3).map(r => `<div class="cp-row${r.me ? ' me' : ''}"><span class="cp-rank">${r.rank}</span>${cpAva(r)}<bdi class="cp-name">${rvEsc(r.name)}${r.me ? ' (انت)' : ''}</bdi>${cpXp(r.xp)}</div>`).join('')}</div>`;
}
function cpGuestHtml() {
  return cpPodium([])
    + `<div class="cp-center" style="padding-top:8px">سجّل بالإيميل وشوف ترتيبك الكام 🔥<button class="wlc-btn" onclick="vibe(); cpJoin()">سجّل دلوقتي</button></div>`;
}
async function cpRender(force) {
  const box = document.getElementById('cp-body');
  if(!box) return;
  if(!_tzCloudKnown) { box.innerHTML = '<div class="cp-center"><div class="wlc-spinner"></div></div>'; await tzWaitCloud(6000); }
  if(!cpSignedIn()) { _cp = null; box.innerHTML = cpGuestHtml(); return; }
  const uid = TZCloud.user.uid, have = _cp && _cp.uid === uid;
  if(have) box.innerHTML = cpBoardHtml(_cp.data);
  if((have && !force && Date.now() - _cp.at < CP_MAX_AGE) || _cpLoading) return;
  if(!have) box.innerHTML = '<div class="cp-center"><div class="wlc-spinner"></div></div>';
  _cpLoading = true;
  try {
    const data = await Promise.race([TZCloud.leaderboard(), new Promise((_, no) => setTimeout(() => no(new Error('timeout')), 15000))]);
    _cp = { uid, at: Date.now(), data };
    box.innerHTML = cpBoardHtml(data);
  } catch(e) {
    console.warn('Traumziel: leaderboard failed', e);
    if(!have) box.innerHTML = `<div class="cp-center">مش عارفين نجيب الترتيب دلوقتي — اتأكد من النت وجرّب تاني<button class="auth-link" onclick="vibe(); cpRender(true)">جرّب تاني</button></div>`;
  } finally { _cpLoading = false; }
}
function cpJoin() { _cpAfterAuth = true; openAuthSheet('signup'); }
// الرسالة بتظهر مرة واحدة لكل الناس — اللي عنده حساب: شوف انت الكام، واللي معندوش: سجّل وشوف ترتيبك
function cpIntroDue() { try { return !localStorage.getItem('de_cp_intro'); } catch(e) { return false; } }
function cpIntroMaybe(tries) {
  tries = tries || 0;
  if(!cpIntroDue() || !userName) return;
  const cur = document.querySelector('.sc.on');
  if(document.getElementById('splash') || !_tzCloudKnown || window.inQuiz || !cur || RV_BUSY.test(cur.id) || document.querySelector('.ava-sheet.on')) {
    if(tries < 20) setTimeout(() => cpIntroMaybe(tries + 1), 1500);
    return;
  }
  if(!_tzCloudOn) return; // الحسابات مش متاحة دلوقتي (مفيش نت): تظهر المرة الجاية
  try { localStorage.setItem('de_cp_intro', '1'); } catch(e) {}
  const signed = cpSignedIn();
  document.getElementById('cp-sub').textContent = (signed ? 'شوف انت الكام في الترتيب 🔥' : 'سجّل بالإيميل وشوف ترتيبك الكام 🔥') + ' اسمك وأفتارك ونقطك هيظهروا في الترتيب، والإيميل لأ.';
  document.getElementById('cp-go').textContent = signed ? 'شوف ترتيبك' : 'سجّل دلوقتي';
  document.getElementById('cp-sheet').classList.add('on');
  tzTrack('compete_intro_shown', { signed_in: signed });
}
function cpIntroClose() { const el = document.getElementById('cp-sheet'); if(el) el.classList.remove('on'); }
function cpIntroGo() {
  cpIntroClose();
  if(cpSignedIn()) goTo('s-compete'); else cpJoin();
}
window.addEventListener('load', () => setTimeout(cpIntroMaybe, 1000));
document.addEventListener('keydown', e => { if(e.key === 'Escape') cpIntroClose(); });

function submitWelcome() {
  const inp=document.getElementById('wlc-name-inp');
  const name=inp?inp.value.trim():'';
  if(!name) return;
  userName=name;
  userAvatar=_wlcAva;
  lrnW=new Set(); revW=new Set(); hist=[]; wordStats={}; xp=0; soundEnabled=true; bqAnswered={};
  saveState();
  tzTrack(window.TZCloud && TZCloud.user ? 'profile_created' : 'guest_start', { avatar: userAvatar });
  if(window.TZCloud && TZCloud.user) TZCloud.pushNow();
  document.getElementById('s-welcome').classList.remove('on');
  document.getElementById('main-nav').style.display='flex';
  goTo('s-home'); vibe(40);
}

var _rdW="",_rdTmr=null,_rdPlaying=false,_rdAllTokens=[],_rdActiveDlg=_RD,_rdDlgTitle="محادثة ١ — التحيات",_rdBackScreen='s-rd-menu';

function rdOpenDlg(n){
  _rdActiveDlg=(n===2)?_RD2:_RD;
  _rdDlgTitle=(n===2)?"محادثة ٢ — التعارف الرسمي":"محادثة ١ — التحيات";
  _rdBackScreen='s-rd-menu';
  rdOpen();
}

function rdOpenL2(n){
  var item=_RD_L2[n];
  if(!item)return;
  _rdActiveDlg=[item];
  _rdDlgTitle="📖 نص "+item.scene+" — "+item.title;
  _rdBackScreen='s-rd2-menu';
  rdOpen();
}

function rdOpen(){
  rdStopPlay();
  var _rt=document.getElementById("rd-title"), _tp=_rdDlgTitle.split(" — ");
  if(_tp.length>1){ _rt.textContent=_tp.shift(); var _sub=document.createElement("div"); _sub.dir="auto"; _sub.style.fontSize=".8em"; _sub.textContent=_tp.join(" — "); _rt.appendChild(_sub); } else _rt.textContent=_rdDlgTitle;
  var h=""; _rdAllTokens=[]; var lineIdx=0;

  // Preload first 3 lines in background for lower latency
  setTimeout(function(){
    var lines=[]; _rdActiveDlg.forEach(function(sc){ sc.lines.forEach(function(l){ lines.push(l.de); }); });
  }, 800);
  _rdActiveDlg.forEach(function(sc){
    h+='<div class="rd-scene">مشهد '+sc.scene+'</div>';
    sc.lines.forEach(function(ln){
      var tokens=ln.tokens||ln.de.split(" ").map(function(w){return {t:w,ar:"—"};});
      var tHtml=tokens.map(function(tk){
        var gi=_rdAllTokens.length;
        _rdAllTokens.push({text:tk.t,lineEl:lineIdx});
        var cls="rd-w"+(tk.phrase?" rd-phrase":"");
        var st=tk.t.replace(/\\/g,"\\\\").replace(/'/g,"\\'");
        var sa=tk.ar.replace(/\\/g,"\\\\").replace(/'/g,"\\'");
        return '<button class="'+cls+'" id="rdt'+gi+'" onclick="rdTap(this,\''+st+'\',\''+sa+'\',event)" type="button">'+tk.t+'</button>';
      }).join(" ");
      h+='<div class="rd-line"><div class="rd-spk">'+ln.spk+'</div><div class="rd-de">'+tHtml+'</div><div class="rd-ar">'+ln.ar+'</div></div>';
      lineIdx++;
    });
  });
  document.getElementById("rd-body").innerHTML=h;
  goTo("s-rd");
}

function rdTap(el,word,ar,e){
  if(e&&e.stopPropagation)e.stopPropagation();
  var ws=document.querySelectorAll(".rd-w.lit");
  for(var i=0;i<ws.length;i++)ws[i].classList.remove("lit");
  el.classList.add("lit"); _rdW=word;
  document.getElementById("rd-pop-de").textContent=word;
  document.getElementById("rd-pop-ar").textContent=(ar&&ar!=="—")?ar:"—";
  document.getElementById("rd-pop").style.display="block";
}
function rdClosePop(){
  document.getElementById("rd-pop").style.display="none";
  var ws=document.querySelectorAll(".rd-w.lit");
  for(var i=0;i<ws.length;i++)ws[i].classList.remove("lit");
}

function rdSpeak(){
  if(!_rdW)return;
  window.speechSynthesis.cancel();
  var slow=_spkSlow;
  function viaDevice(){
    var u=new SpeechSynthesisUtterance(_rdW);
    u.lang="de-DE"; u.rate=slow?DEVICE_SLOW:0.85; u.pitch=1.05;
    var v=_getBestGermanVoice()||_ttsVoice;
    if(v) u.voice=v;
    window.speechSynthesis.speak(u);
  }
  if(!tzClipPlay(ttsClean(_rdW),null,viaDevice)) viaDevice();
}
function rdHighlightLine(lineIdx){
  var ws=document.querySelectorAll(".rd-w.playing");
  for(var i=0;i<ws.length;i++)ws[i].classList.remove("playing");
  var first=-1;
  for(var t=0;t<_rdAllTokens.length;t++){
    if(_rdAllTokens[t].lineEl===lineIdx){
      var el=document.getElementById("rdt"+t);
      if(el){el.classList.add("playing");if(first<0)first=t;}
    }
  }
  if(first>=0){var fe=document.getElementById("rdt"+first);if(fe)fe.scrollIntoView({block:"center",behavior:"smooth"});}
}
var _rdPaused=false, _rdPauseIdx=0;

function rdGetAllLines(){
  var a=[];
  _rdActiveDlg.forEach(function(sc){sc.lines.forEach(function(l){a.push(l);});});
  return a;
}

function rdPlayFrom(startIdx){
  var pb=document.getElementById("rd-pause-btn");
  if(pb){pb.disabled=false;pb.style.opacity="1";}
  var allLines=rdGetAllLines();
  var i=startIdx;
  function nxt(){
    if(!_rdPlaying){return;}
    if(i>=allLines.length){rdStopPlay();return;}
    _rdPauseIdx=i;
    rdHighlightLine(i);
    window.speechSynthesis.cancel();
    var text=ttsClean(allLines[i].de);
    i++;
    function done(){if(_rdPlaying)_rdTmr=setTimeout(nxt,400);}
    function viaDevice(){
      var u=new SpeechSynthesisUtterance(text);
      u.lang="de-DE"; u.rate=1.0; u.pitch=1.05;
      var v=_getBestGermanVoice()||_ttsVoice;
      if(v) u.voice=v;
      u.onend=done;
      window.speechSynthesis.speak(u);
    }
    if(!tzClipPlay(text,done,viaDevice)) viaDevice();
  }
  nxt();
}

function rdPlayToggle(){
  if(_rdPlaying){rdStopPlay();return;}
  if(_rdPaused){
    // resume
    _rdPaused=false;
    _rdPlaying=true;
    document.getElementById("rd-play-btn").textContent="⏹ إيقاف";
    var pb=document.getElementById("rd-pause-btn");
    if(pb)pb.textContent="⏸";
    rdPlayFrom(_rdPauseIdx);
    return;
  }
  _rdPaused=false;
  _rdPauseIdx=0;
  rdStopPlay();
  _rdPlaying=true;
  document.getElementById("rd-play-btn").textContent="⏹ إيقاف";
  var pb=document.getElementById("rd-pause-btn");
  if(pb)pb.textContent="⏸";
  rdPlayFrom(0);
}

function rdPauseToggle(){
  if(!_rdPlaying&&!_rdPaused)return;
  var pb=document.getElementById("rd-pause-btn");
  if(_rdPaused){
    // resume
    _rdPaused=false;
    _rdPlaying=true;
    if(pb)pb.textContent="⏸";
    document.getElementById("rd-play-btn").textContent="⏹ إيقاف";
    rdPlayFrom(_rdPauseIdx);
  } else {
    // pause
    _rdPaused=true;
    _rdPlaying=false;
    window.speechSynthesis.cancel();
    if(_rdTmr){clearTimeout(_rdTmr);_rdTmr=null;}
    if(pb)pb.textContent="▶";
    document.getElementById("rd-play-btn").textContent="▶ استكمال";
  }
}
function rdStopPlay(){
  _rdPlaying=false; _rdPaused=false; _rdPauseIdx=0;
  window.speechSynthesis.cancel();
  if(_rdTmr){clearTimeout(_rdTmr);_rdTmr=null;}
  var pb=document.getElementById("rd-pause-btn");
  if(pb){pb.textContent="⏸";}
  var ws=document.querySelectorAll(".rd-w.playing");
  for(var i=0;i<ws.length;i++)ws[i].classList.remove("playing");
  _rdPaused=false;
  var btn=document.getElementById("rd-play-btn");
  if(btn)btn.textContent="▶ اسمع المحادثة";
  var pb=document.getElementById("rd-pause-btn");
  if(pb)pb.textContent="⏸";
}
document.addEventListener("click",function(e){
  var p=document.getElementById("rd-pop");
  if(!p||p.style.display==="none")return;
  var t=e.target;
  while(t){
    if(t.id==="rd-pop"||(t.className&&typeof t.className==="string"&&t.className.indexOf("rd-w")>=0))return;
    t=t.parentElement;
  }
  rdClosePop();
});

var bq4Answered = {}, bq4Step = 0;

var bq5Answered = {}, bq5Step = 0;

var bq6Answered = {}, bq6Step = 0;

var bq7Answered = {}, bq7Step = 0;

var bq8Answered = {}, bq8Step = 0;

var bq9Answered = {}, bq9Step = 0;

var bq10Answered = {}, bq10Step = 0;

var bq11Answered = {}, bq11Step = 0;

var bq12Answered = {}, bq12Step = 0;

var feAnswered = {}, feStep = 0;

function renderSummaryCats() {
  const el = document.getElementById('summary-cats-container');
  if(!el) return;
  el.innerHTML = SUMMARY_CATS.map(c => `
    <div class="ls-cat-card" onclick="vibe(); openSummaryCat('${c.key}')" style="border-right-color:${c.color}">
      <div class="ls-cat-ico" style="background:${c.bg};font-size:22px">${c.icon}</div>
      <div class="ls-cat-info">
        <div class="ls-cat-name">${c.title}</div>
        <div class="ls-cat-count">${SUMMARY_DATA[c.key].length} موضوع مرجعي</div>
      </div>
      <div style="color:${c.color}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m9 18 6-6-6-6"/></svg></div>
    </div>`).join('');
}

function openSummaryCat(key) {
  const cat = SUMMARY_CATS.find(c => c.key === key);
  if(!cat) return;
  document.getElementById('summary-detail-title').textContent = cat.title;
  let h = '';
  SUMMARY_DATA[key].forEach(function(sec) {
    h += '<div class="gr-card">';
    if(sec.tag) h += '<span class="gr-tag">' + sec.tag + '</span>';
    if(sec.title) h += '<div class="gr-title">' + sec.title + '</div>';
    if(sec.content) h += '<div class="gr-sub">' + sec.content.replace(/\n/g,'<br>') + '</div>';
    if(sec.rules) {
      h += '<div class="gr-rule"><div class="gr-rule-title">أمثلة</div>';
      sec.rules.forEach(function(r) {
        h += '<div class="gr-row"><span class="gr-de">' + r.de + '</span></div>';
        if(r.ar) h += '<div style="font-size:12px;color:var(--text-secondary);direction:rtl;margin-bottom:8px;">' + r.ar + '</div>';
      });
      h += '</div>';
    }
    if(sec.table) {
      h += '<div style="overflow-x:auto;-webkit-overflow-scrolling:touch"><table class="gr-table"><thead><tr>';
      sec.table.headers.forEach(function(hdr) { h += '<th>' + hdr + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function(row) {
        h += '<tr>';
        row.forEach(function(cell) { h += '<td>' + cell + '</td>'; });
        h += '</tr>';
      });
      h += '</tbody></table></div>';
    }
    if(sec.note) h += '<div class="gr-note">' + sec.note.replace(/\n/g,'<br>') + '</div>';
    h += '</div>';
  });
  document.getElementById('summary-detail-body').innerHTML = h;
  goTo('s-summary-detail');
}


var grCurrent = null, grQIdx = 0, grScore = 0, _grBackScreen = 's-grammar-list';

function grOpen(idx) {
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

// ── اختصارات الكيبورد للاب توب ──
// Space = اقلب الكارت · 1-4 = اختار إجابة · Enter = التالي · Esc = رجوع
document.addEventListener('keydown', function(e) {
  if(e.ctrlKey || e.metaKey || e.altKey) return;
  const t = e.target;
  if(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
  const sc = document.querySelector('.sc.on');
  if(!sc) return;
  const vis = b => b && b.offsetParent && !b.disabled && getComputedStyle(b).pointerEvents !== 'none';
  if(e.key === 'Escape') {
    if(document.getElementById('rd-pop') && document.getElementById('rd-pop').style.display === 'block') { rdClosePop(); return; }
    const bk = sc.querySelector('.bk'); if(vis(bk)) { e.preventDefault(); bk.click(); }
    return;
  }
  if(sc.id === 's-study') {
    if(e.key === ' ') { e.preventDefault(); flipCard(true); return; }
    if(e.key === 'Enter' || e.key === 'ArrowLeft') {
      const nb = document.getElementById('study-next-btn'), qb = document.getElementById('quiz-btn');
      e.preventDefault();
      if(vis(nb)) nb.click(); else if(vis(qb)) qb.click();
    }
    return;
  }
  const n = parseInt(e.key, 10);
  if(n >= 1 && n <= 9) {
    const opts = [...sc.querySelectorAll('.qo, .bq-opt, button[id^="gr-opt-"]')].filter(b => vis(b) && !b.closest('.gr-card'));
    if(opts[n - 1]) { e.preventDefault(); opts[n - 1].click(); }
    return;
  }
  if(e.key === 'Enter') {
    const nexts = [...sc.querySelectorAll('#art-next-btn, [id$="-next-btn"], #gr-quiz-body .btn-pri')].filter(vis);
    if(nexts.length) { e.preventDefault(); nexts[nexts.length - 1].click(); }
  }
});

loadState();
pruneStaleWords();
applyTheme();
if(document.getElementById('splash')) setTimeout(hideSplash, Math.max(400, 2500 - performance.now())); // شاشة البداية 2.5 ثانية
// اختبارات الكتاب: نسجل النتيجة لما شاشة النتيجة تظهر (12 درس)
[[1, 'showBqFinalScore', BOOK_QUIZ, () => bqAnswered], [2, 'showBq2FinalScore', BOOK_QUIZ2, () => bq2Answered], [3, 'showBq3FinalScore', BOOK_QUIZ3, () => bq3Answered],
 [4, 'showBq4FinalScore', BOOK_QUIZ4, () => bq4Answered], [5, 'showBq5FinalScore', BOOK_QUIZ5, () => bq5Answered], [6, 'showBq6FinalScore', BOOK_QUIZ6, () => bq6Answered],
 [7, 'showBq7FinalScore', BOOK_QUIZ7, () => bq7Answered], [8, 'showBq8FinalScore', BOOK_QUIZ8, () => bq8Answered], [9, 'showBq9FinalScore', BOOK_QUIZ9, () => bq9Answered],
 [10, 'showBq10FinalScore', BOOK_QUIZ10, () => bq10Answered], [11, 'showBq11FinalScore', BOOK_QUIZ11, () => bq11Answered], [12, 'showBq12FinalScore', BOOK_QUIZ12, () => bq12Answered]
].forEach(([lesson, fn, quiz, answered]) => {
  const orig = window[fn];
  if(typeof orig !== 'function') return;
  window[fn] = function() {
    const r = orig.apply(this, arguments);
    try {
      const a = answered() || {}, total = quiz.length;
      const correct = Object.entries(a).filter(([i, v]) => v === bqCorrectAnswer(quiz, i)).length;
      tzTrack('book_quiz_complete', { lesson, score_pct: total ? Math.round(correct / total * 100) : 0, questions: total });
      buddyQuizEnd(total ? Math.round(correct / total * 100) : 0);
    } catch(e) {}
    return r;
  };
});
(function() { const v = document.getElementById('app-ver'); if(v) v.textContent = /^__/.test(window.APP_VERSION || '') ? 'تجريبي' : window.APP_VERSION; })();
if(!userName) {
  renderAvaGrid('wlc-ava', _wlcAva, 'pickWelcomeAva');
  tzDecideWelcomeStart();
  document.getElementById('s-welcome').classList.add('on');
  document.getElementById('main-nav').style.display='none';
  document.querySelectorAll('.sc').forEach(s=>s.classList.remove('on'));
} else {
  document.getElementById('s-home').classList.add('on');
  refreshHome();
  renderBrowse();
  renderRevTab();
  document.getElementById('snd-lbl').textContent=soundEnabled?'مفعل':'مغلق';
  document.getElementById('snd-lbl').style.color=soundEnabled?'var(--ok-text)':'var(--bad-text)';
}
