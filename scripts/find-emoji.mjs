// Yordamchi: Fluent Emoji to'plamidan nom bo'yicha qidirish.  node scripts/find-emoji.mjs cow horse
import { readFileSync } from 'node:fs';
const icons = Object.keys(JSON.parse(readFileSync(new URL('../node_modules/@iconify-json/fluent-emoji-flat/icons.json', import.meta.url), 'utf8')).icons);
for (const q of process.argv.slice(2)) {
  const re = new RegExp(q);
  console.log(`${q}: ${icons.filter((n) => re.test(n) && !/-(light|medium|dark|medium-light|medium-dark)$/.test(n)).join(' ') || '-'}`);
}
