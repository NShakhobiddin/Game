// Fluent Emoji rasmini olib, ranglarini almashtiradi (to'plamda yo'q hayvonlar uchun: qor qoploni, jayron...).
import { readFileSync } from 'node:fs';

const set = JSON.parse(readFileSync(new URL('../../node_modules/@iconify-json/fluent-emoji-flat/icons.json', import.meta.url), 'utf8'));

export function recolor(name, map) {
  const icon = set.icons[name];
  if (!icon) throw new Error(`Fluent Emoji: "${name}" topilmadi`);
  let body = icon.body;
  for (const [from, to] of Object.entries(map)) body = body.replaceAll(new RegExp(from, 'gi'), to);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${body}</svg>`;
}

export function body(name) {
  const icon = set.icons[name];
  if (!icon) throw new Error(`Fluent Emoji: "${name}" topilmadi`);
  return icon.body;
}

/** Asosiy rasm va o'ng pastki burchakda kichik belgi (masalan, alloma va uning kasbi). */
export function withBadge(base, badge) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><g transform="translate(-1 -1) scale(0.94)">${body(base)}</g><circle cx="23.500" cy="23.500" r="8.500" fill="#fff"/><g transform="translate(17 17) scale(0.41)">${body(badge)}</g></svg>`;
}
