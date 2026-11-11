// Builds the release folder (dist/) from the readable sources.
//
//   index.html + src/styles/*.css + src/data/*.js + src/app.js  ->  dist/index.html
//
// The stylesheets and scripts that index.html loads from src/ are merged, minified and
// inlined, so the published page is a single file again (same offline and auto-update
// behaviour as before) and none of the readable source is shipped.
// A fresh version string is stamped into index.html and sw.js, which is what makes
// installed copies pick up the new release on their own.
//
// Run: `node tools/build.mjs` (firebase deploy runs it as its predeploy step).
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');

const VERSION_PLACEHOLDER = '__APP_VERSION__';
/** Files copied as they are. */
const STATIC_FILES = ['manifest.webmanifest', 'privacy.html', '_headers'];
/** ES modules, minified on their own (cloud.js imports firebase-config.js at runtime). */
const MODULE_FILES = ['cloud.js', 'firebase-config.js'];
/** Folders copied as they are. `audio` is optional (it is large and may be absent in a fresh clone). */
const STATIC_DIRS = [{ name: 'icons', required: true }, { name: 'audio', required: false }];
/** Matches the local stylesheets and scripts that index.html loads during development. */
const STYLE_TAG = /<link rel="stylesheet" href="(src\/[^"]+\.css)">\n?/g;
const SCRIPT_TAG = /<script src="(src\/[^"]+\.js)"><\/script>\n?/g;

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
  html = inlineSources(html, STYLE_TAG, minifyCss, css => `<style>${css}</style>`, '</style');
  html = inlineSources(html, SCRIPT_TAG, minifyScript, js => `<script>${js}</script>`, '</script');
  if (/(?:href|src)="src\//.test(html)) throw new Error('index.html still references src/ after the build');
  return html.replaceAll(VERSION_PLACEHOLDER, version);
}

// ── Build ────────────────────────────────────────────────────────────────────

const version = appVersion();
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

write('index.html', buildIndex(version));

const serviceWorker = read('sw.js');
if (!serviceWorker.includes(VERSION_PLACEHOLDER)) throw new Error(`sw.js: ${VERSION_PLACEHOLDER} placeholder missing`);
write('sw.js', minifyScript(serviceWorker).replaceAll(VERSION_PLACEHOLDER, version));
for (const file of MODULE_FILES) write(file, minifyModule(read(file)));

for (const file of STATIC_FILES) fs.copyFileSync(path.join(root, file), path.join(out, file));
for (const { name, required } of STATIC_DIRS) {
  const from = path.join(root, name);
  if (fs.existsSync(from)) fs.cpSync(from, path.join(out, name), { recursive: true });
  else if (required) throw new Error(`missing folder: ${name}/`);
}

const kb = file => Math.round(fs.statSync(path.join(out, file)).size / 1024) + ' KB';
console.log(`Traumziel build ${version} -> dist/  (index.html ${kb('index.html')}, cloud.js ${kb('cloud.js')}, sw.js ${kb('sw.js')})`);
