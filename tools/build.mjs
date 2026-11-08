// يجهز فولدر dist للنشر (Vercel بيشغله لوحده مع كل push)
// بيحط رقم إصدار جديد في index.html و sw.js عشان النسخة الجديدة توصل للمستخدمين لوحدها
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');

import { execSync } from 'node:child_process';

// رقم الـ commit: من GitHub Actions / Cloudflare / Vercel، أو من git على الجهاز (firebase deploy)
function gitSha() {
  try { return execSync('git rev-parse --short=7 HEAD', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); }
  catch (e) { return ''; }
}
function gitDirty() {
  try { return execSync('git status --porcelain', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() !== ''; }
  catch (e) { return false; }
}
const ci = process.env.GITHUB_SHA || process.env.CF_PAGES_COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA || '';
// تعديلات لسه متحفظتش في git؟ نزود الوقت عشان رقم الإصدار يتغير والمستخدمين يجيلهم التحديث
const sha = ci ? ci.slice(0, 7) : (gitSha() + (gitDirty() ? '-' + Date.now().toString(36) : ''));
const d = new Date();
const stamp = `${d.getUTCFullYear()}.${d.getUTCMonth() + 1}.${d.getUTCDate()}`;
const version = sha ? `${stamp}-${sha}` : `${stamp}-${d.getTime().toString(36)}`;

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, 'icons'), { recursive: true });

const withVersion = ['index.html', 'sw.js'];
const plain = ['manifest.webmanifest', 'cloud.js', 'firebase-config.js', 'privacy.html', '_headers'];

for (const f of withVersion) {
  const src = fs.readFileSync(path.join(root, f), 'utf8');
  if (!src.includes('__APP_VERSION__')) throw new Error(`${f}: __APP_VERSION__ placeholder missing`);
  fs.writeFileSync(path.join(out, f), src.replaceAll('__APP_VERSION__', version));
}
for (const f of plain) fs.copyFileSync(path.join(root, f), path.join(out, f));
for (const f of fs.readdirSync(path.join(root, 'icons'))) fs.copyFileSync(path.join(root, 'icons', f), path.join(out, 'icons', f));
if (fs.existsSync(path.join(root, 'audio'))) fs.cpSync(path.join(root, 'audio'), path.join(out, 'audio'), { recursive: true });

console.log(`Traumziel build ${version} → dist/`);
