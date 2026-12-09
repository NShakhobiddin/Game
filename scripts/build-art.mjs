// O'zimiz chizgan vektor rasmlarni (art/*.mjs) public/img/a/ papkasiga chiqaradi.
// Har bir modul `export default { 'papka/nom': '<svg ...>' }` ko'rinishida rasmlar qaytaradi.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'img', 'a');
rmSync(outDir, { recursive: true, force: true });

let count = 0;
let bytes = 0;
for (const file of readdirSync(join(root, 'art'), { withFileTypes: true }).filter((f) => f.isFile() && f.name.endsWith('.mjs')).map((f) => f.name).sort()) {
  const mod = await import(pathToFileURL(join(root, 'art', file)).href);
  for (const [name, svg] of Object.entries(mod.default)) {
    const p = join(outDir, `${name}.svg`);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, svg);
    count++;
    bytes += svg.length;
  }
}
console.log(`Chizilgan rasmlar: ${count} ta, ${(bytes / 1024).toFixed(0)} KB -> public/img/a/`);
