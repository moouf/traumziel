/* avatar-anim.js — walking, talking and exit motion for the Traumziel SVG avatar.
   No dependencies. Works on the existing svg.ava-b figure.

   API (all optional, all safe to call twice):
     avaAnim.enter(el)               walk in from the side
     avaAnim.exit(el)                walk out
     avaAnim.talkStart(el, mediaEl)  mouth follows the audio element's amplitude
     avaAnim.talkStop(el)            stop following, mouth returns to rest
     avaAnim.speak(el, mediaEl, onEnd)  enter -> talk while media plays -> optional exit
*/
(function () {
  var RM = function () {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  };
  var state = new WeakMap();
  var actx = null, analyser = null, data = null, raf = null, current = null;

  function audioCtx() {
    if (!actx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      actx = new AC();
    }
    if (actx.state === 'suspended') { try { actx.resume(); } catch (e) {} }
    return actx;
  }

  function ensureAnalyser() {
    if (!analyser) {
      analyser = actx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.55;
      data = new Uint8Array(analyser.fftSize);
    }
    return analyser;
  }

  // Apple (iPhone/iPad Safari, every iOS browser, Mac Safari): never route the
  // shared clip element through Web Audio. Once bound, WebKit sends its sound
  // only through the AudioContext, which iOS keeps suspended or mutes with the
  // silent switch — every word and sentence went silent (2026-12-14). There
  // the mouth uses the gentle talk pulse instead of the real amplitude.
  function isApple() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ||
      /^Apple/.test(navigator.vendor || '');
  }
  function bind(media) {
    if (isApple() && !media.__avaSrc) return false;
    var c = audioCtx();
    if (!c) return false;
    try {
      if (!media.__avaSrc) {
        media.__avaSrc = c.createMediaElementSource(media);
        media.__avaSrc.connect(c.destination);
      }
      media.__avaSrc.connect(ensureAnalyser());
      return true;
    } catch (e) {
      return false; /* already bound elsewhere or CORS-tainted: fall back below */
    }
  }

  function setMouth(el, v) {
    el.style.setProperty('--mo', v.toFixed(3));
  }

  function loop() {
    if (!current) return;
    var el = current.el;
    if (!data) { /* no analyser: fake a gentle talk pulse */
      var t = Date.now() / 120;
      setMouth(el, 0.35 + 0.35 * Math.abs(Math.sin(t)));
    } else {
      analyser.getByteTimeDomainData(data);
      var sum = 0;
      for (var i = 0; i < data.length; i++) { var d = (data[i] - 128) / 128; sum += d * d; }
      var rms = Math.sqrt(sum / data.length);
      var v = Math.min(1, rms * 4.2);
      setMouth(el, v);
    }
    raf = requestAnimationFrame(loop);
  }

  var api = {
    enter: function (el) {
      if (!el || el.classList.contains('aa-in')) return; /* already in: no re-walk per clip */
      el.classList.remove('aa-exit');
      if (RM()) { el.classList.add('aa-in'); return; }
      el.classList.add('aa-walk', 'aa-enter');
      var done = function () { el.classList.remove('aa-walk', 'aa-enter'); el.classList.add('aa-in'); el.removeEventListener('animationend', done); };
      el.addEventListener('animationend', done);
    },
    reset: function (el) {
      /* Clear entrance state so the next opening walks in again instead of
         staying aa-in forever (Instinct review 2026-12-12, point 2). */
      if (!el) return;
      el.classList.remove('aa-in', 'aa-enter', 'aa-walk', 'aa-exit', 'aa-out', 'aa-talking');
      setMouth(el, 0);
    },
    exit: function (el) {
      if (!el) return;
      if (RM()) { el.classList.remove('aa-in'); el.classList.add('aa-out'); return; }
      el.classList.add('aa-walk', 'aa-exit');
      var done = function () { el.classList.remove('aa-walk', 'aa-exit'); el.classList.add('aa-out'); el.removeEventListener('animationend', done); };
      el.addEventListener('animationend', done);
    },
    talkStart: function (el, media) {
      if (!el) return;
      api.talkStop(el);
      el.classList.add('aa-talking');
      var ok = media ? bind(media) : false;
      if (!ok) { data = null; }
      current = { el: el };
      if (RM()) { setMouth(el, 0.5); return; }
      loop();
    },
    talkStop: function (el) {
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      current = null;
      if (el) { el.classList.remove('aa-talking'); setMouth(el, 0); }
    },
    speak: function (el, media, onEnd, andExit) {
      if (!el || !media) { if (onEnd) onEnd(); return; }
      api.enter(el);
      var started = function () { api.talkStart(el, media); };
      var ended = function () {
        api.talkStop(el);
        media.removeEventListener('playing', started);
        media.removeEventListener('ended', ended);
        media.removeEventListener('pause', ended);
        if (andExit) { api.exit(el); }
        if (onEnd) onEnd();
      };
      media.addEventListener('playing', started);
      media.addEventListener('ended', ended);
      media.addEventListener('pause', ended);
      var p = media.play();
      if (p && p.catch) {
        /* Autoplay blocked: clean up, then rethrow so the caller can hold
           the line for the first tap (held greeting) instead of losing it. */
        return p.catch(function (err) { ended(); throw err; });
      }
      return p;
    },
    reducedMotion: RM
  };

  window.avaAnim = api;
})();
