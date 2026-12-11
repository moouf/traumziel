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
// Preferred device voices per course, best first (used when a word has no recorded clip)
const VOICE_PRIORITIES = {
  de: ['Google Deutsch', 'Microsoft Katja', 'Microsoft Hedda', 'Microsoft Stefan', 'Anna', 'Petra', 'Markus', 'Yannick', 'Eddy'],
  tr: ['Google Türkçe', 'Microsoft Emel', 'Microsoft Ahmet', 'Microsoft Tolga', 'Yelda', 'Cem'],
  ja: ['Google 日本語', 'Microsoft Nanami', 'Microsoft Ayumi', 'Microsoft Haruka', 'Microsoft Ichiro', 'Kyoko', 'Otoya', 'O-Ren'],
};
/** The best installed voice for the active course's language, or null. */
function _getBestVoice() {
  const voices = window.speechSynthesis.getVoices();
  if(!voices.length) return null;
  for(const name of VOICE_PRIORITIES[COURSE.id] || []) {
    const v = voices.find(v => v.name.includes(name));
    if(v) return v;
  }
  const lang = COURSE.speechLang, base = lang.slice(0, 2);
  return voices.find(v => v.lang === lang) || voices.find(v => v.lang.replace('_', '-').startsWith(base)) || null;
}
function _initVoices() { _ttsVoice = _getBestVoice(); }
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
// ── Recorded German voice: every German phrase is recorded once into audio/ (tools/make_audio_piper.py) ──
// If a clip is not recorded or fails to load, the device voice is used as before. A clip is only downloaded when it is needed
function tzClipKey(t) {
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for(let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
}
var _clips = null, _clipSeq = 0, _clipUrl = '', _clipEl = null;
// 🐢 button: the same pronunciation, slower, so the learner can take the word in and repeat it (the recording is slowed down without changing its pitch)
const CLIP_SLOW = 0.65, DEVICE_SLOW = 0.55;
var _spkSlow = false;
// Screens that speak their first word and then open (cards and quizzes): goTo must not cut off speech that has only just started
var _spkJustStarted = false;
function spkSlowly(fn) { _spkSlow = true; tzTrack('slow_listen'); try { fn(); } finally { _spkSlow = false; } }
const CLIP_SILENT = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAIlYAAESsAAACABAAZGF0YQIAAAAAAA==';
function clipEl() { if(!_clipEl) _clipEl = new Audio(); return _clipEl; }
// Each course has its own list (COURSE.audioIndex); its `v` is the clips folder under audio/ ("thorsten1", "tr/fahrettin1")
fetch(COURSE.audioIndex).then(r => r.ok ? r.json() : null).then(d => { if(d && d.v && Array.isArray(d.keys) && d.keys.length) _clips = { v: d.v, keys: new Set(d.keys) }; }).catch(() => {});
// iPhone: without this, sound is muted when the silent switch is on
try { if(navigator.audioSession) navigator.audioSession.type = 'playback'; } catch(e) {}
// Phones allow sound without a tap only after the element has been played once from a tap.
// We retry on every touch until it works, because a scroll touch does not count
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
// Returns false if the clip is not recorded. If loading fails, it calls fallback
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
// Anything that silences speech also stops the clip
(function() {
  const cancel = window.speechSynthesis.cancel;
  window.speechSynthesis.cancel = function() {
    _clipSeq++;
    if(_clipEl && !_clipEl.paused) { try { _clipEl.pause(); } catch(e) {} }
    return cancel.apply(window.speechSynthesis, arguments);
  };
})();
// Cleans the text before speaking: the voice would read symbols such as / | ... and emoji out loud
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
      u.lang = lang || COURSE.speechLang;
      u.rate = slow ? DEVICE_SLOW : 0.88;
      u.pitch = 1.0;
      if(!lang) {
        const v = _getBestVoice() || _ttsVoice;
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
// because TTS reads "sch" as "s-c-h", but "Schule" → correct "sh" sound
const CHUNK_SET = new Set(['ch','sch','ei','ie','eu','äu','au','sp','st','ck','tz']);
/** Alphabet cards (German "buchstaben", Turkish "letters"): not words, so they are left out of word games. */
function isLetterCard(w) { return !!w && (w.cat === 'buchstaben' || w.cat === 'letters'); }
function spkWord(w, useExample) {
  if(!w || !w.de) return;
  if(w.cat === 'letters') { spk(w.ex || w.de); return; } // Turkish letter pairs ("Ç ç"): the example word shows the sound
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
// ────────────────────────────────────────────
// AVATAR VOICE — the user's own avatar speaks its bubble text out loud
// ────────────────────────────────────────────
// The avatar's lines are Arabic encouragement with the occasional course-language
// greeting ("Hallo", "Merhaba", "こんにちは"), not lesson words. The fixed Arabic
// lines are recorded once with Nabra-82M-Egyptian (Apache-2.0, an open-source
// Egyptian TTS — tools/make_audio_nabra.py) into audio/avatar1/, listed in
// audio/avatar/index.json, and played when a clip exists for that exact line;
// anything without a clip uses the device voice through the same speechSynthesis
// path as spk() (same A1 rate 0.88, same voice selection). Mixed bubbles are split
// by script and each part is spoken in its own language, in order.
// avaSpeak(text, opts): opts.fig = figure element that gets the .talk class while
// speaking; opts.onend = called when all parts finish (also called immediately when
// nothing is spoken, e.g. sound off — so callers can chain the next sound).
// Returns true when speech actually started.
let _avaGen = 0;
// Recorded Egyptian avatar clips: their own index, separate from the course clips (_clips)
var _avaClips = null;
fetch('audio/avatar/index.json').then(r => r.ok ? r.json() : null).then(d => { if(d && d.v && Array.isArray(d.keys) && d.keys.length) _avaClips = { v: d.v, keys: new Set(d.keys) }; }).catch(() => {});
// Returns false if no clip is recorded for this exact Arabic line. If loading fails, it calls fallback
function _avaClipPlay(text, onend, fallback) {
  if(!_avaClips) return false;
  const key = tzClipKey(text);
  if(!_avaClips.keys.has(key)) return false;
  const seq = ++_clipSeq, fail = () => { if(seq === _clipSeq && fallback) fallback(); };
  fetch('audio/' + _avaClips.v + '/' + key + '.mp3').then(r => { if(!r.ok) throw new Error('clip ' + r.status); return r.blob(); }).then(b => {
    if(seq !== _clipSeq) return;
    if(_clipUrl) URL.revokeObjectURL(_clipUrl);
    _clipUrl = URL.createObjectURL(b);
    const el = clipEl();
    el.onended = () => { if(seq === _clipSeq && onend) onend(); };
    el.onerror = fail;
    el.defaultPlaybackRate = 1; el.playbackRate = 1;
    el.preservesPitch = true;
    el.src = _clipUrl;
    return Promise.resolve(el.play()).then(() => { _clipUnlocked = true; });
  }).catch(fail);
  return true;
}
function _avaVoiceFor(lang) {
  try {
    const voices = window.speechSynthesis.getVoices() || [];
    if(!voices.length) return null;
    if(lang === COURSE.speechLang) return _getBestVoice() || _ttsVoice;
    const base = lang.slice(0, 2);
    return voices.find(v => v.lang === lang) || voices.find(v => (v.lang || '').replace('_', '-').startsWith(base)) || null;
  } catch(e) { return null; }
}
function _avaSplit(text) { // group consecutive characters by script: Arabic / Japanese / course language
  // Digits, spaces and punctuation are neutral: they stay with the language around them
  const cls = ch => /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/.test(ch) ? 'ar'
    : /[\u3040-\u30FF\u4E00-\u9FFF]/.test(ch) ? 'ja' : /[\p{L}]/u.test(ch) ? 'lat' : 'n';
  const chars = [...String(text)], langs = chars.map(cls);
  for(let i = 0; i < chars.length; i++) {
    if(langs[i] !== 'n') continue;
    let j = i - 1; while(j >= 0 && langs[j] === 'n') j--;
    if(j >= 0) langs[i] = langs[j];
    else { let k = i + 1; while(k < chars.length && langs[k] === 'n') k++; langs[i] = k < chars.length ? langs[k] : 'lat'; }
  }
  const langOf = c => c === 'ar' ? 'ar-EG' : c === 'ja' ? 'ja-JP' : COURSE.speechLang;
  const segs = [];
  chars.forEach((ch, i) => {
    const lang = langOf(langs[i]), last = segs[segs.length - 1];
    if(last && last.lang === lang) last.text += ch;
    else segs.push({ lang, text: ch });
  });
  return segs.map(s => ({ lang: s.lang, text: ttsClean(s.text) })).filter(s => s.text);
}
function avaSpeak(text, opts) {
  const o = opts || {};
  const done = () => { if(o.onend) { try { o.onend(); } catch(e) {} } };
  if(!soundEnabled || !text || !window.speechSynthesis) { done(); return false; }
  const clean = ttsClean(String(text).replace(/<[^>]*>/g, ' '));
  const segs = _avaSplit(clean);
  if(!segs.length) { done(); return false; }
  const myGen = ++_avaGen, fig = o.fig || null, mySeq = fig ? (fig._avaSeq = (fig._avaSeq || 0) + 1) : 0;
  if(fig) fig.classList.add('talk');
  const finish = () => {
    if(myGen !== _avaGen) return;
    if(fig && fig._avaSeq === mySeq) fig.classList.remove('talk');
    done();
  };
  _warmTTS();
  try { window.speechSynthesis.cancel(); } catch(e) {}
  const slow = _spkSlow;
  let i = 0;
  function next() {
    if(myGen !== _avaGen) return;
    if(i >= segs.length) { finish(); return; }
    const seg = segs[i++];
    // A recorded Egyptian clip for this exact Arabic line beats the device voice;
    // the .talk animation stays on until the clip ends (finish() drops it)
    if(seg.lang === 'ar-EG') {
      let clipAdvanced = false;
      const clipAdvance = () => { if(clipAdvanced) return; clipAdvanced = true; clearTimeout(clipWatch); next(); };
      const clipWatch = setTimeout(clipAdvance, Math.min(15000, 4000 + seg.text.length * 200));
      if(_avaClipPlay(seg.text, clipAdvance, () => { clearTimeout(clipWatch); if(!clipAdvanced) { clipAdvanced = true; speakSeg(); } })) return;
      clearTimeout(clipWatch);
    }
    speakSeg();
    function speakSeg() {
    try {
      const u = new SpeechSynthesisUtterance(seg.text);
      u.lang = seg.lang;
      u.rate = slow ? DEVICE_SLOW : 0.88;
      u.pitch = 1.0;
      const v = _avaVoiceFor(seg.lang);
      if(v) u.voice = v;
      let advanced = false;
      const advance = () => { if(advanced) return; advanced = true; clearTimeout(watch); next(); };
      // Safety net: onend sometimes never fires (long utterances, some browsers)
      const watch = setTimeout(advance, Math.min(15000, 2500 + seg.text.length * 120));
      u.onend = advance; u.onerror = advance;
      window.speechSynthesis.speak(u);
    } catch(e) { next(); }
    }
  }
  next();
  return true;
}
// Stop any avatar speech and drop the talking animation (e.g. the review sheet is closed)
function avaStop(fig) {
  _avaGen++;
  try { window.speechSynthesis.cancel(); } catch(e) {}
  if(fig) fig.classList.remove('talk');
}
