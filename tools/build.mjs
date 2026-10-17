// يجهز فولدر dist للنشر (Vercel بيشغله لوحده مع كل push)
// بيحط رقم إصدار جديد في index.html و sw.js عشان المستخدمين يجيلهم "حدّث دلوقتي"
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(root, 'dist');

// رقم الـ commit من Cloudflare Pages أو Vercel (أيهم شغال)
const sha = (process.env.CF_PAGES_COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7);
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

console.log(`Traumziel build ${version} → dist/`);
