// Builds the release folder (dist/) from the readable sources.
//
//   index.html + src/styles/*.css + src/**/*.js  ->  dist/index.html
//   src/data/<course>/*.js                       ->  dist/courses/<course>.js
//
// The stylesheets and scripts that index.html loads from src/ are merged, minified and
// inlined, so the published page is a single file (same offline and auto-update behaviour
// as before) and none of the readable source is shipped. The scripts form two inline blocks:
// everything up to src/courses.js, then the app code, because courses.js writes the active
// course's <script src="courses/<id>.js"> between them and that data must load first.
// A fresh version string is stamped into index.html and sw.js, which is what makes
// installed copies pick up the new release on their own.
//
// Run: `node tools/build.mjs` (firebase deploy runs it as its predeploy step).
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { transformSync } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');

const VERSION_PLACEHOLDER = '__APP_VERSION__';
/** Files copied as they are. */
const STATIC_FILES = ['manifest.webmanifest', 'privacy.html', '_headers'];
/** ES modules, minified on their own (cloud.js imports firebase-config.js at runtime). */
const MODULE_FILES = ['cloud.js', 'firebase-config.js'];
/** Folders copied as they are. `audio` is optional (it is large and may be absent in a fresh clone). */
const STATIC_DIRS = [{ name: 'icons', required: true }, { name: 'fonts', required: true }, { name: 'audio', required: false }];
/** Matches the local stylesheets and scripts that index.html loads during development. */
const STYLE_TAG = /<link rel="stylesheet" href="(src\/[^"]+\.css)">\n?/g;
const SCRIPT_TAG = /<script src="(src\/[^"]+\.js)"><\/script>\n?/g;
const COURSE_REGISTRY = 'src/courses.js';

const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const write = (rel, text) => fs.writeFileSync(path.join(out, rel), text);

// ── Version ──────────────────────────────────────────────────────────────────

function git(command) {
  try { return execSync(command, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); }
  catch { return ''; }
}

/** `2026.11.10-abc1234`: build date plus the commit, so every release has a distinct version. */
function appVersion() {
  const ciSha = process.env.GITHUB_SHA || process.env.CF_PAGES_COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA || '';
  const now = new Date();
  const date = `${now.getUTCFullYear()}.${now.getUTCMonth() + 1}.${now.getUTCDate()}`;
  // Uncommitted changes still need a new version, otherwise installed copies would not update.
  const dirtySuffix = git('git status --porcelain') ? '-' + Date.now().toString(36) : '';
  const sha = ciSha ? ciSha.slice(0, 7) : git('git rev-parse --short=7 HEAD') + (git('git rev-parse --short=7 HEAD') ? dirtySuffix : '');
  return `${date}-${sha || now.getTime().toString(36)}`;
}

// ── Minifying ────────────────────────────────────────────────────────────────

/**
 * Minifies classic (non-module) script code. Top-level names are kept on purpose:
 * the markup calls them from inline handlers such as onclick="goTo('s-home')".
 */
function minifyScript(code) {
  return transformSync(code, { loader: 'js', minify: true, charset: 'utf8', legalComments: 'none' }).code.trim();
}

/** Minifies an ES module; here top-level names are private, so they are shortened too. */
function minifyModule(code) {
  return transformSync(code, { loader: 'js', format: 'esm', minify: true, charset: 'utf8', legalComments: 'none' }).code.trim();
}

function minifyCss(code) {
  return transformSync(code, { loader: 'css', minify: true, charset: 'utf8', legalComments: 'none' }).code.trim();
}

/** Drops HTML comments and line indentation outside of <script>/<style> blocks. */
function minifyMarkup(html) {
  return html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>)/).map((part, i) =>
    i % 2 ? part : part.replace(/<!--[\s\S]*?-->/g, '').replace(/^[ \t]+/gm, '').replace(/\n{2,}/g, '\n')
  ).join('');
}

// ── index.html ───────────────────────────────────────────────────────────────

/**
 * Replaces every tag matched by `tagPattern` with one inline block holding the merged,
 * minified content of the files those tags pointed at (in document order).
 */
function inlineSources(html, tagPattern, minify, wrap, closingTag) {
  const files = [...html.matchAll(tagPattern)].map(m => m[1]);
  if (!files.length) throw new Error(`index.html: no tags matched ${tagPattern}`);
  const merged = minify(files.map(read).join('\n'));
  if (merged.toLowerCase().includes(closingTag)) throw new Error(`minified output contains ${closingTag}, it would end the inline block early`);
  let placed = false;
  // A replacer function is used so "$" sequences inside the code are not treated as patterns.
  return html.replace(tagPattern, () => (placed ? '' : (placed = true, wrap(merged) + '\n')));
}

function buildIndex(version) {
  let html = read('index.html');
  if (!html.includes(VERSION_PLACEHOLDER)) throw new Error(`index.html: ${VERSION_PLACEHOLDER} placeholder missing`);
  html = minifyMarkup(html);
  // fonts.css points at ../../fonts/ from src/styles; inlined into the page the files are at fonts/
  html = inlineSources(html, STYLE_TAG, css => minifyCss(css).replaceAll('../../fonts/', 'fonts/'), css => `<style>${css}</style>`, '</style');
  // Split the script tags right after the course registry (see the header comment)
  const cut = html.indexOf(`<script src="${COURSE_REGISTRY}"></script>`);
  if (cut === -1) throw new Error(`index.html: ${COURSE_REGISTRY} tag missing`);
  const cutEnd = html.indexOf('\n', cut) + 1;
  const toScript = js => `<script>${js}</script>`;
  html = inlineSources(html.slice(0, cutEnd), SCRIPT_TAG, minifyScript, toScript, '</script')
    + inlineSources(html.slice(cutEnd), SCRIPT_TAG, minifyScript, toScript, '</script');
  if (/(?:href|src)="src\//.test(html)) throw new Error('index.html still references src/ after the build');
  return html.replaceAll(VERSION_PLACEHOLDER, version);
}

// ── Courses ──────────────────────────────────────────────────────────────────

/** Reads COURSES from src/courses.js by running it with stand-ins for the browser objects it touches. */
function readCourses() {
  const sandbox = {
    window: { APP_VERSION: VERSION_PLACEHOLDER },
    localStorage: { getItem: () => null, setItem() {} },
    document: { write() {}, documentElement: { setAttribute() {} } },
    location: { reload() {} },
  };
  vm.runInNewContext(read(COURSE_REGISTRY) + '\n;this.__courses = COURSES;', sandbox);
  return sandbox.__courses;
}

/**
 * Every reading line must carry a meaning for each of its words (tokens), like German: runs the built course with the
 * registry and fails the build on a line with no tokens, a word with no meaning, or Japanese tokens that do not add up
 * to the line.
 */
function checkReadingTokens(id) {
  const sandbox = {
    window: { APP_VERSION: VERSION_PLACEHOLDER },
    localStorage: { getItem: () => id, setItem() {} },
    document: { write() {}, documentElement: { setAttribute() {} } },
    location: { reload() {} },
    console,
  };
  vm.createContext(sandbox);
  vm.runInContext(read(COURSE_REGISTRY), sandbox);
  vm.runInContext(fs.readFileSync(path.join(out, 'courses', id + '.js'), 'utf8') + '\n;this.__lessons = LESSONS;', sandbox);
  const bad = [], word = /[A-Za-zÀ-ɏ぀-ヿ一-鿿]/;
  for (const L of sandbox.__lessons) for (const r of L.reading || []) for (const ln of r.lines || []) {
    const at = `${id} lesson ${L.n} «${ln.de}»`;
    if (!ln.tokens || !ln.tokens.length) { bad.push(`${at}: no word meanings`); continue; }
    if (ln.tokens.map(t => t.t).join('').replace(/\s/g, '') !== ln.de.replace(/\s/g, '')) bad.push(`${at}: tokens do not add up to the line`);
    for (const t of ln.tokens) if (word.test(t.t) && !/[؀-ۿ]/.test(t.t) && !(t.ar || '').trim()) bad.push(`${at}: «${t.t}» has no meaning`);
  }
  if (bad.length) throw new Error(`reading lines without word meanings (${bad.length}):\n  ` + bad.slice(0, 30).join('\n  '));
}

/** One merged, minified data file per course: dist/courses/<id>.js */
function buildCourses() {
  fs.mkdirSync(path.join(out, 'courses'), { recursive: true });
  const sizes = [];
  for (const course of Object.values(readCourses())) {
    // A course still being written (no data folder yet) is skipped; one with some files missing is an error
    if (!fs.existsSync(path.join(root, 'src/data', course.id))) { sizes.push(`${course.id} not written yet`); continue; }
    const files = course.files.map(f => `src/data/${course.id}/${f}.js`);
    const missing = files.filter(f => !fs.existsSync(path.join(root, f)));
    if (missing.length) throw new Error(`course ${course.id}: missing ${missing.join(', ')}`);
    write(`courses/${course.id}.js`, minifyScript(files.map(read).join('\n')));
    if (course.features.readingTokens) checkReadingTokens(course.id);
    sizes.push(`${course.id} ${Math.round(fs.statSync(path.join(out, 'courses', course.id + '.js')).size / 1024)} KB`);
  }
  return sizes.join(', ');
}

// ── Build ────────────────────────────────────────────────────────────────────

const version = appVersion();
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

write('index.html', buildIndex(version));
const courseSizes = buildCourses();
write('world.js', minifyScript(read('src/data/world.js'))); // lesson-map.js loads it on demand

const serviceWorker = read('sw.js');
if (!serviceWorker.includes(VERSION_PLACEHOLDER)) throw new Error(`sw.js: ${VERSION_PLACEHOLDER} placeholder missing`);
// Switching language offline needs every built course in the service worker's install list
for (const f of ['world.js', ...fs.readdirSync(path.join(root, 'fonts')).map(n => 'fonts/' + n)]) {
  if (!serviceWorker.includes(`'${f}'`)) throw new Error(`sw.js: add '${f}' to FILES`);
}
for (const f of fs.readdirSync(path.join(out, 'courses'))) {
  if (!serviceWorker.includes(`'courses/${f}'`)) throw new Error(`sw.js: add 'courses/${f}' to FILES`);
}
write('sw.js', minifyScript(serviceWorker).replaceAll(VERSION_PLACEHOLDER, version));
for (const file of MODULE_FILES) write(file, minifyModule(read(file)));

for (const file of STATIC_FILES) fs.copyFileSync(path.join(root, file), path.join(out, file));
for (const { name, required } of STATIC_DIRS) {
  const from = path.join(root, name);
  if (fs.existsSync(from)) fs.cpSync(from, path.join(out, name), { recursive: true });
  else if (required) throw new Error(`missing folder: ${name}/`);
}

const kb = file => Math.round(fs.statSync(path.join(out, file)).size / 1024) + ' KB';
console.log(`Traumziel build ${version} -> dist/  (index.html ${kb('index.html')}, cloud.js ${kb('cloud.js')}, sw.js ${kb('sw.js')}; courses: ${courseSizes})`);
