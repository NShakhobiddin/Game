// Hudhudning barcha gaplarini bitta jadvalga chiqaradi (ovoz yozish va tahrir uchun):
//   voice/gaplar.csv — id, matn, belgilar soni
// Gap ID si ovoz faylining nomi bo'ladi: public/audio/uz/<id>.mp3 (manifest.json orqali ulanadi).
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const rows = [];
try {
  const common = await server.ssrLoadModule('/src/content/lines.uz.ts');
  for (const [id, text] of Object.entries(common.LINES)) rows.push(['umumiy', id, text]);
  for (const game of readdirSync('src/games')) {
    if (!existsSync(`src/games/${game}/lines.ts`)) continue;
    const mod = await server.ssrLoadModule(`/src/games/${game}/lines.ts`);
    for (const [id, text] of Object.entries(mod.lines)) rows.push([game, id, text]);
  }
} finally {
  await server.close();
}

const esc = (s) => `"${String(s).replaceAll('"', '""')}"`;
mkdirSync('voice', { recursive: true });
writeFileSync('voice/gaplar.csv', '﻿' + ['oyin,id,matn,belgilar', ...rows.map(([g, id, t]) => [g, id, esc(t), [...t].length].join(','))].join('\n') + '\n');
const chars = rows.reduce((a, r) => a + [...r[2]].length, 0);
console.log(`Gaplar: ${rows.length} ta, jami ${chars} belgi -> voice/gaplar.csv`);
const long = rows.filter((r) => [...r[2]].length > 70);
if (long.length) console.log(`Uzun gaplar (70 belgidan ko'p): ${long.length} ta\n` + long.map((r) => `  ${r[0]}/${r[1]}: ${[...r[2]].length}`).join('\n'));
