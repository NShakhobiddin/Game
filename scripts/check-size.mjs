// Hajm byudjeti: dist/ papkasini tekshiradi. Telegram ichida tez ochilishi uchun
// birinchi yuklanadigan kod kichik bo'lishi, har bir o'yin esa alohida kichik bo'lak bo'lishi kerak.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const DIST = 'dist';
const BUDGET = {
  entryJsGzip: 60 * 1024, // birinchi ochilishdagi JS
  entryCssGzip: 16 * 1024,
  chunkGzip: 20 * 1024, // bitta o'yin bo'lagi
  total: 6 * 1024 * 1024, // butun ilova (rasm va shriftlar bilan)
};

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? walk(join(dir, f.name)) : [join(dir, f.name)]));
const files = walk(DIST);
const gz = (f) => gzipSync(readFileSync(f)).length;
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

const html = readFileSync(join(DIST, 'index.html'), 'utf8');
const entryJs = [...html.matchAll(/<script[^>]+src="[^"]*\/(assets\/[^"]+\.js)"/g)].map((m) => join(DIST, m[1]));
const entryCss = [...html.matchAll(/<link[^>]+href="[^"]*\/(assets\/[^"]+\.css)"/g)].map((m) => join(DIST, m[1]));
const chunks = files.filter((f) => f.endsWith('.js') && !entryJs.includes(f));

let bad = 0;
const check = (label, size, max) => {
  const ok = size <= max;
  if (!ok) bad++;
  console.log(`${ok ? '✓' : '✗'} ${label}: ${kb(size)} (chegara ${kb(max)})`);
};

check('Birinchi ochilishdagi JS (gzip)', entryJs.reduce((a, f) => a + gz(f), 0), BUDGET.entryJsGzip);
check('Birinchi ochilishdagi CSS (gzip)', entryCss.reduce((a, f) => a + gz(f), 0), BUDGET.entryCssGzip);
const biggest = chunks.map((f) => [f, gz(f)]).sort((a, b) => b[1] - a[1])[0];
if (biggest) check(`Eng katta bo'lak ${biggest[0].replace(DIST + '/', '')} (gzip)`, biggest[1], BUDGET.chunkGzip);
check('Butun ilova', files.reduce((a, f) => a + statSync(f).size, 0), BUDGET.total);
console.log(`Fayllar: ${files.length} ta`);
if (bad) {
  console.error(`Hajm byudjeti buzildi: ${bad} ta ko'rsatkich.`);
  process.exit(1);
}
