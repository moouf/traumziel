// Trial talking mascot on the home page (feature/talking-mascot-home).
//
// A small friendly SVG owl ("Timo") that greets the learner in the current
// course language, with the Arabic translation shown in a speech bubble.
// Tap-to-talk only: browsers block autoplay audio, so nothing speaks on
// page load. Speech reuses the app's existing spk() (src/core/audio.js),
// which picks the best installed voice for the course (de-DE / tr-TR /
// ja-JP, rate 0.88 for A1 learners) and falls back to the device voice.
// While speaking, the mascot's mouth animates (CSS class .speaking);
// if no voice is available the bubble shows a fallback note instead.
// No external assets, no new dependencies, no API keys, no cost.
// Home page only — nothing here touches the hero CTA or other screens.

// One greeting per course: the course language first, Arabic underneath.
const MASCOT_GREETINGS = {
  de: { say: 'Hallo! Willkommen bei Traumziel!', ar: 'أهلاً! أهلاً بيك في تراوم تسيل!' },
  tr: { say: "Merhaba! Traumziel'e hoş geldin!", ar: 'مرحباً! أهلاً بيك في تراوم تسيل!' },
  ja: { say: 'こんにちは！トラウムツィールへようこそ！', ar: 'أهلاً! أهلاً بيك في تراوم تسيل!' },
};
function mascotGreeting() { return MASCOT_GREETINGS[COURSE.id] || MASCOT_GREETINGS.de; }

let _mascotTimer = 0, _mascotPoll = 0;
/** Fill the mascot bubble with the greeting for the current course. Called from refreshHome(). */
function mascotRender() {
  const g = mascotGreeting();
  const say = document.getElementById('hm-mascot-say'), ar = document.getElementById('hm-mascot-ar');
  if(say) say.textContent = g.say;
  if(ar) ar.textContent = g.ar;
  mascotStop();
}
/** Stop the mouth animation and any fallback timer. */
function mascotStop() {
  clearTimeout(_mascotTimer); clearInterval(_mascotPoll);
  const card = document.getElementById('hm-mascot');
  if(card) card.classList.remove('speaking');
  const note = document.getElementById('hm-mascot-note');
  if(note) note.hidden = true;
}
/** Tap the mascot (or its button): speak the greeting, animate the mouth while it talks. */
function mascotSpeak() {
  const g = mascotGreeting();
  const card = document.getElementById('hm-mascot');
  // Tap again while talking: stop.
  if(card && card.classList.contains('speaking')) { try { window.speechSynthesis.cancel(); } catch(e){} mascotStop(); return; }
  mascotStop();
  if(!card) return;
  card.classList.add('speaking');
  tzTrack('mascot_greet', { course: COURSE.id });
  spk(g.say);
  // spk() is async (voice warm-up / recorded-clip lookup), so poll for
  // real speech; if nothing is ever heard, show the text-only fallback.
  let heard = false;
  _mascotPoll = setInterval(() => {
    let speaking = false;
    try { speaking = window.speechSynthesis.speaking || false; } catch(e){}
    if(speaking) heard = true;
    if(heard && !speaking) mascotStop();
  }, 200);
  // Rough upper bound for a short greeting at A1 speed, then stop anyway.
  _mascotTimer = setTimeout(() => {
    mascotStop();
    if(!heard) { const note = document.getElementById('hm-mascot-note'); if(note) note.hidden = false; }
  }, 9000);
}
