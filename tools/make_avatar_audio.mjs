// Computes the clip key for each avatar line using the app's own tzClipKey /
// ttsClean, extracted from src/core/audio.js, so the keys can never drift
// from what avaSpeak() looks up at runtime.
//   node tools/make_avatar_audio.mjs --export=/tmp/avatar_items.json
import fs from 'node:fs';
const root = new URL('..', import.meta.url).pathname;
const src = fs.readFileSync(root + 'src/core/audio.js', 'utf8');
function grab(name) {
  const m = src.match(new RegExp('function ' + name + '\\([^)]*\\) \\{[\\s\\S]*?\\n\\}'));
  if(!m) throw new Error('not found: ' + name);
  return m[0];
}
const tzClipKey = eval('(' + grab('tzClipKey').replace(/^function tzClipKey/, 'function') + ')');
const ttsClean = eval('(' + grab('ttsClean').replace(/^function ttsClean/, 'function') + ')');
const data = JSON.parse(fs.readFileSync(root + 'tools/avatar_lines.json', 'utf8'));
const seen = new Map();
for(const raw of data.lines) {
  const clean = ttsClean(raw);
  if(!clean) continue;
  const key = tzClipKey(clean);
  if(!seen.has(key)) seen.set(key, { key, text: clean, raw });
}
const items = [...seen.values()];
const out = process.argv.find(a => a.startsWith('--export='))?.slice(9) || '/tmp/avatar_items.json';
fs.writeFileSync(out, JSON.stringify(items, null, 1), 'utf8');
console.log(items.length + ' unique avatar lines -> ' + out);
for(const it of items) console.log(it.key, it.text);
