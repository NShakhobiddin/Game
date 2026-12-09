// Koddagi "fe:<nom>" belgilarini topib, kerakli rasmlarni public/img/e/ papkasiga chiqaradi.
// Manba: Microsoft Fluent Emoji (Flat), MIT litsenziyasi (@iconify-json/fluent-emoji-flat).
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const set = require('@iconify-json/fluent-emoji-flat/icons.json');

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(name)) out.push(p);
  }
  return out;
}

const names = new Set();
for (const file of walk(join(root, 'src'))) {
  const text = readFileSync(file, 'utf8');
  for (const m of text.matchAll(/['"`]fe:([a-z0-9]+(?:-[a-z0-9]+)*)['"`]/g)) names.add(m[1]);
}

const outDir = join(root, 'public', 'img', 'e');
rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const missing = [];
let bytes = 0;
for (const name of [...names].sort()) {
  const icon = set.icons[name] ?? set.icons[set.aliases?.[name]?.parent];
  if (!icon) {
    missing.push(name);
    continue;
  }
  const w = icon.width ?? set.width ?? 32;
  const h = icon.height ?? set.height ?? 32;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${icon.body}</svg>`;
  writeFileSync(join(outDir, `${name}.svg`), svg);
  bytes += svg.length;
}

if (missing.length) {
  console.error(`Rasm topilmadi (fe:): ${missing.join(', ')}`);
  process.exit(1);
}
console.log(`Rasmlar: ${names.size} ta, ${(bytes / 1024).toFixed(0)} KB -> public/img/e/`);
