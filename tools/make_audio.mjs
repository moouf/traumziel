// Records every German phrase in the app once with Azure's Seraphina voice and puts it in audio/
//   node tools/make_audio.mjs --list     only prints the number of clips and characters (no key needed)
//   node tools/make_audio.mjs            records (needs AZURE_SPEECH_KEY and AZURE_SPEECH_REGION)
//   node tools/make_audio.mjs --limit=20 records only 20 clips so we can listen first
// If it stops midway, run it again: it resumes where it stopped. If words change in the app, only the new ones are recorded.
// The text and the key (tzClipKey) are computed with the app's own code, so the app finds the right clip.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const VOICE = 'de-DE-SeraphinaMultilingualNeural';
const FOLDER = 'seraphina1';              // if the voice or speed changes: use a new folder, so phones do not stay on the old clips
const RATE = '-8%';                       // slightly slower, for learners
const FORMAT = 'audio-24khz-48kbitrate-mono-mp3';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The app's code and the German data (src/data/de), read as one text. Other courses have their own audio.
const srcDir = path.join(root, 'src');
const isGermanOrShared = f => f.endsWith('.js') && (!f.startsWith('data/') || f.startsWith('data/de/') || !f.slice(5).includes('/'));
const source = fs.readdirSync(srcDir, { recursive: true }).map(f => String(f).split(path.sep).join('/'))
  .filter(isGermanOrShared).sort()
  .map(f => fs.readFileSync(path.join(srcDir, f), 'utf8')).join('\n');

function sliceFn(sig) {                   // the function, from its signature to the first } at the start of a line
  const a = source.indexOf(sig);
  if (a < 0) throw new Error('not found in src/: ' + sig);
  return source.slice(a, source.indexOf('\n}\n', a) + 2);
}
const { ttsClean, tzClipKey } = new Function(`${sliceFn('function ttsClean(t) {')}\n${sliceFn('function tzClipKey(t) {')}\nreturn { ttsClean, tzClipKey };`)();

function readArray(start) {               // reads a complete [...] and is not confused by brackets inside strings and comments
  let i = start, depth = 0, q = '';
  for (; i < source.length; i++) {
    const c = source[i];
    if (q) { if (c === '\\') i++; else if (c === q) q = ''; continue; }
    if (c === '"' || c === "'" || c === '`') q = c;
    else if (c === '/' && source[i + 1] === '/') i = source.indexOf('\n', i);
    else if (c === '[') depth++;
    else if (c === ']' && --depth === 0) return new Function('return ' + source.slice(start, i + 1))();
  }
  throw new Error('unterminated array');
}
const data = {};
for (const m of source.matchAll(/(?:const|var)\s+(W\d*|ALL_VERBS_EXTRA|BOOK_QUIZ\d*|FINAL_EXAM|_RD(?:2|_L\d+)?)\s*=\s*\[/g)) data[m[1]] = readArray(m.index + m[0].length - 1);

// Everything the app actually speaks: the same logic as spk, spkWord and the other screens
const texts = new Set();
const add = t => { if (t) texts.add(ttsClean(t)); };
for (const [name, arr] of Object.entries(data)) {
  if (/^(W\d*|ALL_VERBS_EXTRA)$/.test(name)) for (const w of arr) {
    if (w.cat === 'buchstaben') add(w.de.split(/\s*[—→]\s*/)[0].trim());
    else { add(w.de); add(w.de.replace(/^(der|die|das)\s+/i, '')); add(w.art); }
    add(w.ex);
  }
  else if (/^(BOOK_QUIZ\d*|FINAL_EXAM)$/.test(name)) for (const q of arr) { add(q.de); add(q.audio); }
  else for (const scene of arr) for (const l of scene.lines) { add(l.de); for (const t of l.tokens || []) add(t.t); }
}
texts.delete('');
const items = [...texts].map(text => ({ text, key: tzClipKey(text) }));
if (new Set(items.map(x => x.key)).size !== items.length) throw new Error('two texts got the same key');
const chars = items.reduce((n, x) => n + x.text.length, 0);
console.log(`${items.length} clips, ${chars} characters, voice ${VOICE}`);
const exportTo = (process.argv.find(a => a.startsWith('--export=')) || '').slice(9); // the clip list for tools/make_audio_piper.py
if (exportTo) { fs.writeFileSync(exportTo, JSON.stringify(items)); process.exit(0); }
if (process.argv.includes('--list')) process.exit(0);

const KEY = process.env.AZURE_SPEECH_KEY, REGION = process.env.AZURE_SPEECH_REGION;
const ENDPOINT = process.env.AZURE_TTS_ENDPOINT || (REGION && `https://${REGION}.tts.speech.microsoft.com/cognitiveservices/v1`);
if (!KEY || !ENDPOINT) { console.error('Set AZURE_SPEECH_KEY and AZURE_SPEECH_REGION first.'); process.exit(1); }

const dir = path.join(root, 'audio', FOLDER);
fs.mkdirSync(dir, { recursive: true });
const fileOf = key => path.join(dir, key + '.mp3');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c]));
const ssml = t => `<speak version="1.0" xml:lang="de-DE" xmlns="http://www.w3.org/2001/10/synthesis"><voice name="${VOICE}"><lang xml:lang="de-DE"><prosody rate="${RATE}">${esc(t)}</prosody></lang></voice></speak>`;
function writeManifest() {
  const keys = items.filter(x => fs.existsSync(fileOf(x.key))).map(x => x.key).sort();
  fs.writeFileSync(path.join(root, 'audio', 'index.json'), JSON.stringify({ v: FOLDER, keys }) + '\n');
  return keys.length;
}

const limit = Number((process.argv.find(a => a.startsWith('--limit=')) || '').slice(8)) || Infinity; // --limit=20 tries a few clips first
const todo = items.filter(x => !fs.existsSync(fileOf(x.key))).slice(0, limit);
console.log(`${items.length - todo.length} not needed now, ${todo.length} to record`);
let delay = 250, done = 0, failed = 0, streak = 0;
for (const it of todo) {
  for (let attempt = 1; ; attempt++) {
    let res;
    try {
      res = await fetch(ENDPOINT, { method: 'POST', body: ssml(it.text), headers: {
        'Ocp-Apim-Subscription-Key': KEY, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': FORMAT, 'User-Agent': 'traumziel-audio' } });
    } catch (e) { res = { ok: false, status: 0, headers: new Headers() }; }
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      if (!buf.length) throw new Error('empty audio from the service');
      fs.writeFileSync(fileOf(it.key) + '.tmp', buf);
      fs.renameSync(fileOf(it.key) + '.tmp', fileOf(it.key));
      done++;
      if (++streak % 100 === 0) delay = Math.max(250, Math.round(delay * 0.8));
      break;
    }
    if (res.status === 401 || res.status === 403) { console.error(`Azure refused the key (${res.status}). Check AZURE_SPEECH_KEY and AZURE_SPEECH_REGION.`); writeManifest(); process.exit(1); }
    if (res.status === 429 || res.status === 0 || res.status >= 500) {
      if (attempt >= 12) { console.error(`Stopped after repeated errors (${res.status}). Run the same command again to continue.`); writeManifest(); process.exit(1); }
      streak = 0;
      if (res.status === 429) delay = Math.min(8000, delay * 2);
      await sleep(Math.max(Number(res.headers.get('retry-after') || 0) * 1000, delay, attempt * 1000));
      continue;
    }
    failed++;
    console.error(`Skipped (${res.status}): ${it.text.slice(0, 60)}`);
    if (failed >= 3 && !done) { console.error('The first requests all failed. Is this voice available in your Azure region?'); process.exit(1); }
    break;
  }
  if ((done + failed) % 50 === 0) { const n = writeManifest(); console.log(`${n} / ${items.length} recorded`); }
  await sleep(delay);
}
const total = writeManifest();
console.log(JSON.stringify({ recordedNow: done, failed, totalRecorded: total, ofTotal: items.length }));
