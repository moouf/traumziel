// Sound: answer sound effects, the recorded German clips (audio/), and the device voice as a fallback.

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
