// Sound: answer sound effects, the recorded German clips (audio/), and the device voice as a fallback.

// ────────────────────────────────────────────
// AUDIO
// ────────────────────────────────────────────
let audioCtx = null;
// iPhone/iPad (Safari 16.4+): this is a learning app — its sound must play
// even with the silent switch on, like a video. 'playback' also stops the
// switch from muting the short sound effects (Web Audio).
try { if(navigator.audioSession) navigator.audioSession.type = 'playback'; } catch(e) {}
function _appleAudio() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || /^Apple/.test(navigator.vendor || ''); }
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
var _courseClipsReady = fetch(COURSE.audioIndex).then(r => r.ok ? r.json() : null).then(d => { if(d && d.v && Array.isArray(d.keys) && d.keys.length) _clips = { v: d.v, keys: new Set(d.keys) }; }).catch(() => {});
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
// ── Avatar mouth: analyser frames for file audio, timed loop for device voice ──
var _avaMouthFig = null, _avaAnalyser = null, _avaMouthRaf = 0, _avaMouthTimer = 0;
function _avaReducedMotion() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e) { return false; } }
function avaMouthStop(fig) {
  cancelAnimationFrame(_avaMouthRaf); _avaMouthRaf = 0;
  clearInterval(_avaMouthTimer); _avaMouthTimer = 0;
  const f = fig || _avaMouthFig;
  if(f) { f.classList.remove('talk'); delete f.dataset.mouth; if(window.avaAnim) avaAnim.talkStop(f); }
  if(!fig || fig === _avaMouthFig) _avaMouthFig = null;
}
function avaMouthStart(fig, el) {
  if(!fig || _avaReducedMotion()) return;
  _avaMouthFig = fig; fig.classList.add('talk');
  if(window.avaAnim && el) return; // motion module drives the mouth (--mo) from the same clip
  if(el && !_appleAudio()) { // recorded file: drive the mouth from real amplitude, one reused chain (never on Apple: see avatar-anim.js bind)
    try {
      initAudio();
      if(audioCtx.state === 'suspended') audioCtx.resume();
      if(!_avaAnalyser) {
        const src = audioCtx.createMediaElementSource(clipEl());
        _avaAnalyser = audioCtx.createAnalyser(); _avaAnalyser.fftSize = 256;
        src.connect(_avaAnalyser); _avaAnalyser.connect(audioCtx.destination);
      }
      const buf = new Uint8Array(_avaAnalyser.fftSize);
      const tick = () => {
        if(_avaMouthFig !== fig) return;
        _avaAnalyser.getByteTimeDomainData(buf);
        let peak = 0; for(let i = 0; i < buf.length; i++) peak = Math.max(peak, Math.abs(buf[i] - 128));
        fig.dataset.mouth = peak > 42 ? '2' : peak > 14 ? '1' : '0';
        _avaMouthRaf = requestAnimationFrame(tick);
      };
      cancelAnimationFrame(_avaMouthRaf); tick();
      return;
    } catch(e) { /* fall through to the timed loop */ }
  }
  // speechSynthesis exposes no audio element: timed mouth loop for the utterance
  clearInterval(_avaMouthTimer);
  let lvl = 1; fig.dataset.mouth = '1';
  _avaMouthTimer = setInterval(() => { lvl = lvl === 1 ? 2 : 1; if(_avaMouthFig === fig) fig.dataset.mouth = String(lvl); }, 180);
}
// Session tap flag: after the user taps once, bubbles may speak automatically
var _avaTapped = false;
// touchend/click (like clipUnlock above), never pointerdown: a scroll that
// starts on the bubble must not count as the tap that unlocks auto-speech.
['touchend','click','keydown'].forEach(ev => document.addEventListener(ev, () => { _avaTapped = true; }, { once: true, capture: true, passive: true }));
function avaTapped() { return _avaTapped; }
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
    el.onended = () => { if(seq === _clipSeq) { avaMouthStop(); if(onend) onend(); } };
    el.onerror = fail;
    // Mouth starts only when sound actually starts (the 'playing' event),
    // never on tap/fetch: a slow or failed clip must not move the mouth.
    el.onplaying = () => { if(seq === _clipSeq && _avaMouthFig) avaMouthStart(_avaMouthFig, el); };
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
function _voiceForLang(lang) {
  try {
    const voices = window.speechSynthesis.getVoices() || [];
    if(!voices.length) return null;
    if(lang === COURSE.speechLang) return _getBestVoice() || _ttsVoice;
    const base = lang.slice(0, 2);
    return voices.find(v => v.lang === lang) || voices.find(v => (v.lang || '').replace('_', '-').startsWith(base)) || null;
  } catch(e) { return null; }
}
function spk(text, lang, onend) {
  const done = () => { if(onend) { try { onend(); } catch(e) {} } };
  if(!text) { done(); return; }
  text = ttsClean(text);
  if(!text) { done(); return; }
  _spkJustStarted = true; Promise.resolve().then(() => { _spkJustStarted = false; });
  _warmTTS();
  try { window.speechSynthesis.cancel(); } catch(e){}
  const slow = _spkSlow;
  function _doSpeak() {
    try {
      const want = lang || COURSE.speechLang;
      const v = _voiceForLang(want);
      // No voice for this language: stay silent (text-only) rather than speak it wrong
      if(!v && window.speechSynthesis.getVoices().length) { avaMouthStop(); done(); return; }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = want;
      u.rate = slow ? DEVICE_SLOW : 0.88;
      u.pitch = 1.0;
      if(v) u.voice = v;
      let ended = false;
      const end = () => { if(ended) return; ended = true; avaMouthStop(); done(); };
      u.onstart = () => { if(_avaMouthFig) avaMouthStart(_avaMouthFig, null); };
      u.onend = end; u.onerror = end;
      window.speechSynthesis.speak(u);
    } catch(e){ done(); }
  }
  function _viaDevice() {
    if(!window.speechSynthesis.getVoices().length) {
      setTimeout(function(){ _initVoices(); _doSpeak(); }, 120);
    } else {
      _doSpeak();
    }
  }
  if(lang || !tzClipPlay(text, done, _viaDevice)) _viaDevice();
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
function _spkWordText(w, useExample) {
  if(!w || !w.de) return '';
  if(w.cat === 'letters') return w.ex || w.de;
  if(w.cat !== 'buchstaben') return w.de;
  const part = w.de.split(/\s*[—→]\s*/)[0].trim();
  const isChunk = CHUNK_SET.has(part.toLowerCase()) || part.includes('(');
  return (isChunk || useExample) ? (w.ex || part) : part;
}
function spkWord(w, useExample, onend) {
  const t = _spkWordText(w, useExample);
  if(!t) { if(onend) onend(); return; }
  spk(t, null, onend);
}
// Can this word be heard from a recorded clip? Avatar prompts are clip-only
// (spec v3 core rule): no device-voice fallback, so no clip means no play
// button and the word is skipped from sampling.
function avaWordClip(w) {
  const t = ttsClean(_spkWordText(w, false));
  if(!t) return null;
  const key = tzClipKey(t);
  for(const idx of [_clips, typeof _avaDeClips !== 'undefined' ? _avaDeClips : null]) {
    if(idx && idx.keys.has(key)) return { v: idx.v, key };
  }
  return null;
}
function avaCanPlayWord(w) { return !!avaWordClip(w); }
// ────────────────────────────────────────────
// AVATAR VOICE — the user's own avatar speaks its bubble text out loud
// ────────────────────────────────────────────
// Recorded voice only for Arabic (Mohamed's decision, 2026-12-11): Arabic
// segments play the Kore clips in audio/egy1/ (index audio/egy1/index.json,
// v="egy1"), matched by the same tzClipKey(ttsClean(text)) lookup as course
// clips. A sentence/fragment with no egy1 clip is silent text — there is NO
// speechSynthesis fallback for Arabic, ever. Spec v3 core rule extends this
// to every avatar segment: Latin/Japanese play a recorded course/German clip
// when one matches (Hallo, der/die/das, Traumziel, Merhaba, こんにちは) and
// otherwise stay silent text — avatar audio never uses speechSynthesis.
// Templated bubbles (name, question count, percentage) are sequenced as
// fragment clip -> variable part silent -> fragment clip: _avaUnits() finds
// the longest recorded fragment at each token position by hashing token
// subsequences against the clip indexes, so no sentence list is duplicated
// in code and a new clip needs no code change.
// DISABLED, NOT DELETED (Mohamed's order): the recorded Nabra-82M-Egyptian
// clips (audio/avatar1/, audio/avatar/index.json, tools/make_audio_nabra.py)
// stay in the repo, but AVA_NABRA_CLIPS_ENABLED=false keeps them out of the
// speaking path — no index fetch, no clip playback — until Mohamed says
// otherwise. They are not the Arabic path any more; egy1 is.
// Bubbles speak on appearance, no listen button: if autoplay is refused the
// line waits pending and the first tap anywhere plays it (see _avaPending).
// avaSpeak(text, opts): opts.fig = figure element that gets the .talk class
// while speaking; opts.onend = called when all parts finish (also called
// immediately when nothing is spoken, e.g. sound off — so callers can chain
// the next sound). Returns true when speech actually started.
let _avaGen = 0, _avaFig = null; // figure whose speech is current (for owned cancel)
let _avaGreetingGen = 0, _avaGreetingFig = null; // launch greeting: rvClose must never cut it (point 3)
const AVA_EGY1_CLIPS_ENABLED = true; // Kore clips in audio/egy1/: the Arabic avatar voice
const AVA_NABRA_CLIPS_ENABLED = false; // legacy avatar1: disabled, not deleted, never the path
// Recorded Egyptian avatar clips: their own index, separate from course clips
var _egyClips = null;
var _egyClipsReady = !AVA_EGY1_CLIPS_ENABLED ? Promise.resolve() : fetch('audio/egy1/index.json').then(r => r.ok ? r.json() : null).then(d => { if(d && d.v && Array.isArray(d.keys) && d.keys.length) _egyClips = { v: d.v, keys: new Set(d.keys) }; }).catch(() => {});
// German avatar fragments (Hallo, der/die/das, Traumziel) live in the German
// index even when the active course is Turkish/Japanese, so load it too
var _avaDeClips = null;
var _avaDeClipsReady = (COURSE.audioIndex === 'audio/index.json' ? Promise.resolve() :
  fetch('audio/index.json').then(r => r.ok ? r.json() : null).then(d => { if(d && d.v && Array.isArray(d.keys) && d.keys.length) _avaDeClips = { v: d.v, keys: new Set(d.keys) }; }).catch(() => {}));
// Legacy Nabra index: never fetched while the flag above is off
var _avaClips = null;
if(AVA_NABRA_CLIPS_ENABLED) fetch('audio/avatar/index.json').then(r => r.ok ? r.json() : null).then(d => { if(d && d.v && Array.isArray(d.keys) && d.keys.length) _avaClips = { v: d.v, keys: new Set(d.keys) }; }).catch(() => {});
// Play one recorded clip by folder+key. Returns false only if it cannot
// start; loading failure calls fallback (Arabic callers pass a silent
// advance — never a device-voice fallback).
function _avaClipFilePlay(v, key, fig, onend, fallback, onBlocked, onPlaying) {
  let seq = ++_clipSeq, fail = () => { if(seq === _clipSeq && fallback) fallback(); };
  fetch('audio/' + v + '/' + key + '.mp3').then(r => { if(!r.ok) throw new Error('clip ' + r.status); return r.blob(); }).then(b => {
    if(seq !== _clipSeq) return;
    if(_clipUrl) URL.revokeObjectURL(_clipUrl);
    _clipUrl = URL.createObjectURL(b);
    const url = _clipUrl;
    const start = () => {
      if(seq !== _clipSeq) return Promise.resolve();
      const el = clipEl();
      el.onended = () => { if(seq === _clipSeq) { avaMouthStop(); if(onend) onend(); } };
      el.onerror = fail;
      el.onplaying = () => { if(seq === _clipSeq) { if(fig) avaMouthStart(fig, el); if(onPlaying) onPlaying(); } }; // mouth/text only once sound starts
      el.defaultPlaybackRate = 1; el.playbackRate = 1;
      el.preservesPitch = true;
      el.src = url;
      // Motion module: avatar walks in, mouth follows the clip, stops on end.
      // speak() rethrows autoplay refusal, so the held-greeting path below
      // (onBlocked -> first tap anywhere) is unchanged.
      const play = (fig && window.avaAnim) ? avaAnim.speak(fig, el) : el.play();
      return Promise.resolve(play).then(() => { _clipUnlocked = true; });
    };
    return start().catch(err => {
      // Autoplay refused (no user gesture yet): hand the caller a retry that
      // starts synchronously inside the first tap, blob already fetched.
      if(err && err.name === 'NotAllowedError' && onBlocked && seq === _clipSeq) onBlocked(() => start().catch(fail), newSeq => { seq = newSeq; });
      else fail();
    });
  }).catch(fail);
  return true;
}
// Pending bubble speech the browser refused to autoplay: the first tap
// anywhere on screen plays it immediately; after that tap the element is
// unlocked and every later bubble speaks automatically on appearance.
// There is no listen button any more (Mohamed, 2026-12-11).
let _avaPending = null; // { gen, fig, resume, revive }
let _avaPendingFired = null; // consumed by a tap, resume scheduled (~30ms)
function _avaSetPending(gen, fig, resume, revive) {
  _avaPending = { gen, fig, resume, revive };
}
function _avaClearPending(fig) {
  if(!fig || (_avaPending && _avaPending.fig === fig)) _avaPending = null;
  if(!fig || (_avaPendingFired && _avaPendingFired.fig === fig)) _avaPendingFired = null;
}
['touchend','click','keydown'].forEach(ev => document.addEventListener(ev, () => {
  const p = _avaPending;
  if(!p) return;
  _avaPending = null;
  _avaPendingFired = p;
  // A breath later, so a tap that itself replaces the bubble (e.g. the
  // review start button) supersedes the pending line instead of blipping.
  // rvClose's avaStop(keepPending) revives p across its gen bump, so the
  // tap that closes the sheet still speaks the held greeting (point 10).
  setTimeout(() => { if(_avaPendingFired === p) _avaPendingFired = null; if(p.gen === _avaGen) p.resume(); }, 30);
}, true));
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
// Expand script segments into playable units. Arabic: egy1 clip fragments
// only, unmatched tokens silent. Other languages: recorded clip fragments
// (course index first, then the German index). A partially matched segment
// (greeting + name) plays its clips and leaves the variable part silent, per
// docs/tasks/avatar-lines.md section D; no segment falls back to device voice.
function _avaUnits(segs) {
  const units = [];
  for(const seg of segs) {
    const indexes = seg.lang === 'ar-EG' ? [_egyClips] : [_clips, _avaDeClips];
    const toks = seg.text.split(/\s+/).filter(Boolean);
    const segUnits = [];
    let i = 0;
    while(i < toks.length) {
      let hit = null;
      for(let j = toks.length; j > i && !hit; j--) {
        const raw = toks.slice(i, j).join(' ');
        // Exact text first (Arabic clips keep their ! / ؟), then without
        // sentence punctuation ("Traumziel." in mid-sentence -> Traumziel)
        const cands = [raw, raw.replace(/^[.!?؟:;،]+|[.!?؟:;،]+$/g, '')];
        for(const cand of cands) {
          if(hit || !cand) continue;
          const key = tzClipKey(ttsClean(cand));
          for(const idx of indexes) {
            if(idx && idx.keys.has(key)) { hit = { type: 'clip', v: idx.v, key, text: raw, next: j }; break; }
          }
        }
      }
      if(hit) { segUnits.push(hit); i = hit.next; }
      else i++; // unmatched token: silent (variable name/count/percentage, or no clip)
    }
    units.push(...segUnits);
    // No clip for a segment (any language): silent text. Spec v3 core rule —
    // avatar/bubble audio comes only from recorded clips, never speechSynthesis.
  }
  return units;
}

function avaIndexesReady() {
  return Promise.race([
    Promise.all([_courseClipsReady, _egyClipsReady, _avaDeClipsReady]),
    new Promise(r => setTimeout(r, 1500)),
  ]);
}
// One Arabic recorded clip by exact text (grammar explanations, spec C):
// key = tzClipKey(ttsClean(text)) in the egy1 index, or null if none exists.
function avaArabicClip(text) {
  if(!_egyClips || !text) return null;
  const key = tzClipKey(ttsClean(String(text).replace(/<[^>]*>/g, ' ')));
  return _egyClips.keys.has(key) ? { v: _egyClips.v, key } : null;
}
function avaPlayArabicClip(text, fig, onend, onfail) {
  const clip = avaArabicClip(text);
  if(!clip || !soundEnabled) return false;
  _avaClipFilePlay(clip.v, clip.key, fig || null, onend, onfail || onend);
  return true;
}
// Recorded repetitions ("قلتها"), per course: feeds the sampling weight.
function avaRepeatedMap() {
  try { return JSON.parse(localStorage.getItem(progressKey('ava_repeated')) || '{}') || {}; } catch(e) { return {}; }
}
function avaRecordRepeated(de) {
  if(!de) return;
  const rep = avaRepeatedMap();
  rep[de] = (rep[de] || 0) + 1;
  try { localStorage.setItem(progressKey('ava_repeated'), JSON.stringify(rep)); } catch(e) {}
}
// Weighted sample without replacement: weight falls as seen-count rises, so
// frequently-seen words appear less and rarely-seen words more (spec B3).
// Exponential-race keys: smaller -ln(rand)/weight wins.
function avaSampleWords(pool, count, seenOf, rand) {
  const rng = rand || Math.random;
  return (pool || []).map(w => {
    const seen = Math.max(0, Number(seenOf ? seenOf(w) : 0) || 0);
    const weight = 1 / (1 + seen);
    return { w, k: -Math.log(Math.max(rng(), 1e-12)) / weight };
  }).sort((a, b) => a.k - b.k).slice(0, Math.max(0, count || 0)).map(x => x.w);
}
// A word is promptable only with BOTH the Arabic frame clip and its word clip.
function avaPromptableWord(w) {
  return !!w && !!avaArabicClip('قولها ورايا:') && !!avaWordClip(w);
}
// Play an explicit unit list in order. Shared by avaSpeak and the word
// prompts. If the browser refuses autoplay, the current unit waits as
// pending speech and the first tap anywhere resumes it (watchdog paused).
function _avaSpeakUnits(units, fig, onend, gen, hooks) {
  const done = () => { if(onend) { try { onend(); } catch(e) {} } };
  if(!soundEnabled || !units || !units.length) { done(); return false; }
  let myGen = gen || ++_avaGen; const mySeq = fig ? (fig._avaSeq = (fig._avaSeq || 0) + 1) : 0;
  _avaFig = fig;
  _avaClearPending(); // a new line supersedes any pending refused line
  // No .talk/mouth here: mouth starts on the clip's 'playing' event only.
  const finish = () => {
    if(myGen === _avaGreetingGen) { _avaGreetingGen = 0; _avaGreetingFig = null; }
    if(myGen !== _avaGen) return;
    if(_avaFig === fig) _avaFig = null;
    if(fig && fig._avaSeq === mySeq) avaMouthStop(fig);
    done();
  };
  let i = 0;
  function next() {
    if(myGen !== _avaGen) return;
    if(i >= units.length) { finish(); return; }
    const unit = units[i++];
    let advanced = false, watch = 0;
    const arm = () => { watch = setTimeout(advance, Math.min(15000, 4000 + (unit.text || '').length * 200)); };
    const advance = () => { if(advanced) return; advanced = true; clearTimeout(watch); next(); };
    arm();
    // Clip load failure: advance silently, never device voice, never stall.
    // hooks.onFail lets the caller restore hidden balloon text (point 4);
    // hooks.onPlaying fires only when sound actually starts (point 3).
    _avaClipFilePlay(unit.v, unit.key, fig, advance,
      () => { if(hooks && hooks.onFail) hooks.onFail(); advance(); },
      (resume, reviveClip) => {
        clearTimeout(watch); // blocked by autoplay policy: wait for first tap
        _avaSetPending(myGen, fig, () => { _avaFig = fig; arm(); resume(); },
          (newGen, newSeq) => { myGen = newGen; if(reviveClip) reviveClip(newSeq); });
      },
      hooks && hooks.onPlaying);
  }
  next();
  return true;
}
function avaSpeak(text, opts) {
  const o = opts || {};
  const done = () => { if(o.onend) { try { o.onend(); } catch(e) {} } };
  if(!soundEnabled || !text) { if(o.onFail) o.onFail(); done(); return false; }
  const clean = ttsClean(String(text).replace(/<[^>]*>/g, ' '));
  const segs = _avaSplit(clean);
  if(!segs.length) { if(o.onFail) o.onFail(); done(); return false; }
  const myGen = ++_avaGen; // claim the generation now, before the async wait
  if(o.greeting) { _avaGreetingGen = myGen; _avaGreetingFig = o.fig || null; }
  _avaClearPending(); // a new line supersedes any pending refused line
  // Wait briefly for the clip indexes so a first bubble does not miss egy1;
  // a failed/slow fetch still resolves and missing clips stay silent text.
  avaIndexesReady().then(() => {
    if(myGen !== _avaGen) return; // superseded or stopped meanwhile
    const units = _avaUnits(segs); // recorded clips only, never speechSynthesis
    if(!units.length) { if(myGen === _avaGreetingGen) { _avaGreetingGen = 0; _avaGreetingFig = null; } if(o.onFail) o.onFail(); done(); return; }
    _avaSpeakUnits(units, o.fig || null, o.onend, myGen, { onPlaying: o.onPlaying, onFail: o.onFail });
  });
  return true;
}
// Word prompt, all-or-nothing (Mohamed, 2026-12-11): Arabic frame clip then
// the foreign word clip. If EITHER clip is missing the avatar says nothing
// at all — never half the sentence (no frame-only playback). Returns false
// when it cannot speak, so callers hide the prompt instead.
function avaSpeakWordPrompt(w, fig, onend, hooks) {
  const frame = avaArabicClip('قولها ورايا:');
  const word = avaWordClip(w);
  if(!frame || !word) return false;
  return _avaSpeakUnits([
    { type: 'clip', v: frame.v, key: frame.key, text: 'قولها ورايا:' },
    { type: 'clip', v: word.v, key: word.key, text: _spkWordText(w, false) },
  ], fig || null, onend, null, hooks);
}
// "تاني": replay ONLY the foreign word clip, without the Arabic frame.
function avaReplayWordOnly(w, fig, onend, hooks) {
  const word = avaWordClip(w);
  if(!word) return false;
  return _avaSpeakUnits([{ type: 'clip', v: word.v, key: word.key, text: _spkWordText(w, false) }], fig || null, onend, null, hooks);
}
// Stop avatar speech and drop the talking animation. With a figure, only stop
// if that figure's speech is the current one — a buddy hide timer must not cut
// off the next question's word. Generation bump first, so a stopped clip's
// onended/onerror cannot advance the queue to the next segment.
function avaStop(fig, opts) {
  if(fig && _avaFig && _avaFig !== fig && !(opts && opts.keepPending)) return;
  // Point 3 (Instinct review 2026-12-12): closing the review sheet must not
  // kill the greeting — neither held-pending nor already playing. The old
  // keepPending path only revived a pending line; a greeting whose first
  // clip (Hallo/Merhaba) was already playing got paused and its Arabic
  // second clip never started. Exempt the greeting generation entirely:
  // no gen bump, no clip-seq bump, no pause. It plays both clips to
  // completion exactly once; a new bubble still supersedes it via avaSpeak.
  if(opts && opts.keepPending && _avaGreetingGen && _avaGreetingGen === _avaGen
     && (!fig || !_avaGreetingFig || _avaGreetingFig === fig)) return;
  // keepPending (rvClose, point 10): a held greeting must survive the review
  // sheet closing and speak on/after the closing tap. Preserve the pending
  // (or just-fired, resume-scheduled) line across the gen/seq bumps below by
  // reviving its closures onto the new generation.
  const held = (opts && opts.keepPending)
    ? [_avaPending, _avaPendingFired].find(p => p && (!fig || p.fig === fig)) : null;
  const heldWasFired = !!held && _avaPendingFired === held;
  const stopFig = _avaFig;
  _avaClearPending(fig);
  _avaGen++;
  _avaFig = null;
  _clipSeq++; // invalidate any in-flight avatar clip fetch/playback
  if(held) {
    held.gen = _avaGen;
    if(held.revive) held.revive(_avaGen, _clipSeq);
    // Still waiting for a tap: back to pending. Already fired by the closing
    // tap: back to fired, so its scheduled resume speaks it exactly once.
    if(heldWasFired) _avaPendingFired = held; else _avaPending = held;
  }
  if((!fig || !stopFig || stopFig === fig) && _clipEl && !_clipEl.paused) { try { _clipEl.pause(); } catch(e) {} }
  avaMouthStop(fig || undefined);
  document.querySelectorAll('.talk').forEach(el => { el.classList.remove('talk'); delete el.dataset.mouth; });
}
// Invalidate the queue without silencing audio that just started (screen change
// right after a word began): no segment may start after this.
function avaCancelQueue() {
  _avaClearPending();
  _avaGen++;
  _avaFig = null;
  document.querySelectorAll('.talk').forEach(el => { el.classList.remove('talk'); delete el.dataset.mouth; });
}
