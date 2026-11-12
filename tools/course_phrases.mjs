// Lists every phrase a non-German course says aloud, with the clip key the app looks for (for tools/make_audio_piper.py).
//   node tools/course_phrases.mjs --course=tr --export=items.json
// The course's data files are run as the app runs them (src/courses.js decides which files), and the phrases are
// what the course screens speak: each word and its example, each reading line and each word of it.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = name => (process.argv.find(a => a.startsWith(`--${name}=`)) || '').slice(name.length + 3);
const id = arg('course');
if (!id) { console.error('Usage: node tools/course_phrases.mjs --course=<id> [--export=items.json]'); process.exit(1); }

// The app's own text cleaning and clip key, taken from src/core/audio.js so they always match
const audioSrc = fs.readFileSync(path.join(root, 'src/core/audio.js'), 'utf8');
const sliceFn = sig => { const a = audioSrc.indexOf(sig); if (a < 0) throw new Error('not found: ' + sig); return audioSrc.slice(a, audioSrc.indexOf('\n}\n', a) + 2); };
const { ttsClean, tzClipKey } = new Function(`${sliceFn('function ttsClean(t) {')}\n${sliceFn('function tzClipKey(t) {')}\nreturn { ttsClean, tzClipKey };`)();

// Run the course registry and the course's data files in one context, like classic scripts in the page
const ctx = vm.createContext({
  window: { APP_VERSION: '__APP_VERSION__' },
  localStorage: { getItem: () => id, setItem() {} },
  document: { write() {}, documentElement: { setAttribute() {} } },
  location: { reload() {} },
});
const run = f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
run('src/courses.js');
const course = vm.runInContext('COURSE', ctx);
if (course.id !== id) { console.error(`Unknown course: ${id}`); process.exit(1); }
for (const f of course.files) run(`src/data/${id}/${f}.js`);
const lessons = vm.runInContext('LESSONS', ctx);

// text -> what the voice reads. Usually the same; a Japanese word is read from its kana (rd), which the voice
// pronounces more reliably than kanji, while the key stays the text the app speaks
const texts = new Map();
const kana = s => /^[\p{Script=Hiragana}\p{Script=Katakana}ー・　\s。、？！?!〜]+$/u.test(s || '');
const add = (t, say) => { if (t) { const c = ttsClean(t); if (c && /\p{L}/u.test(c) && !texts.has(c)) texts.set(c, say && kana(say) ? ttsClean(say) : c); } };
for (const L of lessons) {
  for (const w of L.words || []) { add(w.de, w.rd); add(w.ex); }
  for (const scene of L.reading || []) for (const l of scene.lines || []) {
    add(l.de);
    for (const t of l.tokens || l.de.split(' ').map(t => ({ t }))) add(t.t);
  }
}
const items = [...texts].map(([text, say]) => ({ text, key: tzClipKey(text), ...(say !== text ? { say } : {}) }));
if (new Set(items.map(x => x.key)).size !== items.length) throw new Error('two texts got the same key');
console.log(`${course.id}: ${lessons.length} lessons, ${items.length} clips, ${items.reduce((n, x) => n + x.text.length, 0)} characters`);
const exportTo = arg('export');
if (exportTo) fs.writeFileSync(exportTo, JSON.stringify(items));
