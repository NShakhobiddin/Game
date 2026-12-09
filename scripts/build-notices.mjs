// Ochiq manbali qismlar litsenziyalarini bitta faylga yig'adi: public/litsenziyalar.txt
// (MIT va OFL litsenziyalari ilova bilan birga litsenziya matnini tarqatishni talab qiladi).
import { readFileSync, writeFileSync } from 'node:fs';

const read = (p) => readFileSync(new URL(`../node_modules/${p}`, import.meta.url), 'utf8').trim();
const mit = read('preact/LICENSE');
const parts = [
  ['Fluent Emoji (rasmchalar)', 'https://github.com/microsoft/fluentui-emoji', mit.replace(/Copyright \(c\).*/, 'Copyright (c) Microsoft Corporation.')],
  ['Preact', 'https://preactjs.com', mit],
  ['Preact Signals', 'https://github.com/preactjs/signals', read('@preact/signals/LICENSE')],
  ['Baloo 2 (shrift)', 'https://github.com/EkType/Baloo2', read('@fontsource/baloo-2/LICENSE')],
  ['Nunito (shrift)', 'https://github.com/googlefonts/nunito', read('@fontsource/nunito/LICENSE')],
];
const line = '='.repeat(72);
const text =
  'Hudhud ilovasida ishlatilgan ochiq manbali qismlar va ularning litsenziyalari\n' +
  "Qolgan barcha rasm, matn va kod Hudhud loyihasiga tegishli.\n\n" +
  parts.map(([name, url, body]) => `${line}\n${name}\n${url}\n${line}\n\n${body}\n`).join('\n');
writeFileSync(new URL('../public/litsenziyalar.txt', import.meta.url), text);
console.log(`Litsenziyalar: ${parts.length} ta qism -> public/litsenziyalar.txt`);
