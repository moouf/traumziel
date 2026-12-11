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
// ── Avatar mouth: analyser frames for file audio, timed loop for device voice ──
var _avaMouthFig = null, _avaAnalyser = null, _avaMouthRaf = 0, _avaMouthTimer = 0;
function _avaReducedMotion() { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(e) { return false; } }
function avaMouthStop(fig) {
  cancelAnimationFrame(_avaMouthRaf); _avaMouthRaf = 0;
  clearInterval(_avaMouthTimer); _avaMouthTimer = 0;
  const f = fig || _avaMouthFig;
  if(f) { f.classList.remove('talk'); delete f.dataset.mouth; }
  if(!fig || fig === _avaMouthFig) _avaMouthFig = null;
}
function avaMouthStart(fig, el) {
  if(!fig || _avaReducedMotion()) return;
  _avaMouthFig = fig; fig.classList.add('talk');
  if(el) { // recorded file: drive the mouth from real amplitude, one reused chain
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
['pointerdown','keydown'].forEach(ev => document.addEventListener(ev, () => { _avaTapped = true; }, { once: true, capture: true, passive: true }));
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
    el.defaultPlaybackRate = rate; el.playbackRate = rate;
    el.preservesPitch = true;
    el.src = _clipUrl;
    return Promise.resolve(el.play()).then(() => { _clipUnlocked = true; if(_avaMouthFig) avaMouthStart(_avaMouthFig, el); });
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
// Can this word be heard at all? A recorded clip, or a device voice for the course
// language. Unknown yet (index/voices still loading) counts as yes, so the play
// button is only hidden when we know neither exists (spec B3).
function avaCanPlayWord(w) {
  const t = ttsClean(_spkWordText(w, false));
  if(_clips && t && _clips.keys.has(tzClipKey(t))) return true;
  if(!window.speechSynthesis || !window.speechSynthesis.getVoices().length) return true;
  return !!_voiceForLang(COURSE.speechLang);
}
// ────────────────────────────────────────────
// AVATAR VOICE — the user's own avatar speaks its bubble text out loud
// ────────────────────────────────────────────
// Recorded voice only for Arabic (Mohamed's decision, 2026-12-11): Arabic
// segments play the Kore clips in audio/egy1/ (index audio/egy1/index.json,
// v="egy1"), matched by the same tzClipKey(ttsClean(text)) lookup as course
// clips. A sentence/fragment with no egy1 clip is silent text — there is NO
// speechSynthesis fallback for Arabic, ever. Latin/Japanese segments keep
// the existing behaviour: a recorded course/German clip when one matches
// (Hallo, der/die/das, Traumziel, Merhaba, こんにちは), otherwise the device
// voice in the course language, skipped silently if no voice matches.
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
// avaSpeak(text, opts): opts.fig = figure element that gets the .talk class
// while speaking; opts.onend = called when all parts finish (also called
// immediately when nothing is spoken, e.g. sound off — so callers can chain
// the next sound). Returns true when speech actually started.
let _avaGen = 0, _avaFig = null; // figure whose speech is current (for owned cancel)
const AVA_NABRA_CLIPS_ENABLED = false; // see above: disabled, not deleted
// Recorded Egyptian avatar clips: their own index, separate from course clips
var _egyClips = null;
var _egyClipsReady = fetch('audio/egy1/index.json').then(r => r.ok ? r.json() : null).then(d => { if(d && d.v && Array.isArray(d.keys) && d.keys.length) _egyClips = { v: d.v, keys: new Set(d.keys) }; }).catch(() => {});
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
function _avaClipFilePlay(v, key, fig, onend, fallback) {
  const seq = ++_clipSeq, fail = () => { if(seq === _clipSeq && fallback) fallback(); };
  fetch('audio/' + v + '/' + key + '.mp3').then(r => { if(!r.ok) throw new Error('clip ' + r.status); return r.blob(); }).then(b => {
    if(seq !== _clipSeq) return;
    if(_clipUrl) URL.revokeObjectURL(_clipUrl);
    _clipUrl = URL.createObjectURL(b);
    const el = clipEl();
    el.onended = () => { if(seq === _clipSeq) { avaMouthStop(); if(onend) onend(); } };
    el.onerror = fail;
    el.defaultPlaybackRate = 1; el.playbackRate = 1;
    el.preservesPitch = true;
    el.src = _clipUrl;
    return Promise.resolve(el.play()).then(() => { _clipUnlocked = true; if(fig) avaMouthStart(fig, el); });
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
// Expand script segments into playable units. Arabic: egy1 clip fragments
// only, unmatched tokens silent. Other languages: recorded clip fragments
// (course index first, then the German index), and only when a segment has
// no recorded fragment at all does it fall back to the device voice whole —
// a partially matched segment (greeting + name) plays its clips and leaves
// the variable part silent, per docs/tasks/avatar-lines.md section D.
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
    if(segUnits.length) units.push(...segUnits);
    else if(seg.lang !== 'ar-EG') units.push({ type: 'device', lang: seg.lang, text: seg.text });
    // Arabic with no clip: silent text, never speechSynthesis
  }
  return units;
}
function avaSpeak(text, opts) {
  const o = opts || {};
  const done = () => { if(o.onend) { try { o.onend(); } catch(e) {} } };
  if(!soundEnabled || !text) { done(); return false; }
  const clean = ttsClean(String(text).replace(/<[^>]*>/g, ' '));
  const segs = _avaSplit(clean);
  if(!segs.length) { done(); return false; }
  const myGen = ++_avaGen, fig = o.fig || null, mySeq = fig ? (fig._avaSeq = (fig._avaSeq || 0) + 1) : 0;
  _avaFig = fig;
  if(fig && !_avaReducedMotion()) { fig.classList.add('talk'); avaMouthStart(fig, null); }
  const finish = () => {
    if(myGen !== _avaGen) return;
    if(_avaFig === fig) _avaFig = null;
    if(fig && fig._avaSeq === mySeq) avaMouthStop(fig);
    done();
  };
  try { window.speechSynthesis.cancel(); } catch(e) {}
  const slow = _spkSlow;
  // Wait briefly for the clip indexes so a first tap does not miss egy1;
  // a failed/slow fetch still resolves and Arabic simply stays silent.
  const ready = Promise.race([
    Promise.all([_egyClipsReady, _avaDeClipsReady]),
    new Promise(r => setTimeout(r, 1500)),
  ]);
  ready.then(() => {
    if(myGen !== _avaGen) return;
    const units = _avaUnits(segs);
    if(!units.length) { finish(); return; }
    if(units.some(u => u.type === 'device')) _warmTTS();
    let i = 0, waitedForVoices = false;
    function next() {
      if(myGen !== _avaGen) return;
      if(i >= units.length) { finish(); return; }
      const unit = units[i];
      if(unit.type === 'device' && !waitedForVoices && window.speechSynthesis && !window.speechSynthesis.getVoices().length) {
        waitedForVoices = true;
        setTimeout(() => { _initVoices(); next(); }, 120);
        return;
      }
      i++;
      if(unit.type === 'clip') {
        let advanced = false;
        const advance = () => { if(advanced) return; advanced = true; clearTimeout(watch); next(); };
        const watch = setTimeout(advance, Math.min(15000, 4000 + unit.text.length * 200));
        // Clip load failure: advance silently — Arabic never falls back to
        // the device voice, and a failed greeting clip must not stall flow.
        _avaClipFilePlay(unit.v, unit.key, fig, advance, advance);
        return;
      }
      // Device voice: non-Arabic only (Arabic units are clips or silence).
      // No voice for this language: skip silently, never speak it wrong.
      if(!window.speechSynthesis || (window.speechSynthesis.getVoices().length && !_avaVoiceFor(unit.lang))) { next(); return; }
      try {
        const u = new SpeechSynthesisUtterance(unit.text);
        u.lang = unit.lang;
        u.rate = slow ? DEVICE_SLOW : 0.88;
        u.pitch = 1.0;
        const v = _avaVoiceFor(unit.lang);
        if(v) u.voice = v;
        let advanced = false;
        const advance = () => { if(advanced) return; advanced = true; clearTimeout(watch); next(); };
        const watch = setTimeout(advance, Math.min(15000, 2500 + unit.text.length * 120));
        u.onend = advance; u.onerror = advance;
        window.speechSynthesis.speak(u);
      } catch(e) { next(); }
    }
    next();
  });
  return true;
}
// Stop avatar speech and drop the talking animation. With a figure, only stop
// if that figure's speech is the current one — a buddy hide timer must not cut
// off the next question's word. Generation bump first, so a cancelled
// utterance's onend/onerror cannot advance the queue to the next segment.
function avaStop(fig) {
  if(fig && _avaFig && _avaFig !== fig) return;
  _avaGen++;
  _avaFig = null;
  try { window.speechSynthesis.cancel(); } catch(e) {}
  avaMouthStop(fig || undefined);
  document.querySelectorAll('.talk').forEach(el => el.classList.remove('talk'));
}
// Invalidate the queue without silencing audio that just started (screen change
// right after a word began): no segment may start after this.
function avaCancelQueue() {
  _avaGen++;
  _avaFig = null;
  document.querySelectorAll('.talk').forEach(el => { el.classList.remove('talk'); delete el.dataset.mouth; });
}
