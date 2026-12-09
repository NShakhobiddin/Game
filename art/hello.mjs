// Tillar oroli: har bir til uchun salomlashuv yozilgan "nutq pufagi" va so'z o'yinlari belgilari.
const LANGS = [
  ['uz', 'Salom!', '#2FA36B'],
  ['ru', 'Привет!', '#3F7FE0'],
  ['en', 'Hello!', '#E8503A'],
  ['tr', 'Merhaba!', '#E23B5B'],
  ['ko', '안녕!', '#5B6CF0'],
  ['zh', '你好!', '#F06C2C'],
  ['ja', 'こんにちは', '#F06C9B'],
  ['ar', 'مرحبا', '#1F9E8A'],
  ['hi', 'नमस्ते', '#F2A22C'],
  ['fr', 'Bonjour!', '#3FA9E0'],
  ['de', 'Hallo!', '#55606E'],
  ['es', '¡Hola!', '#D9569B'],
];
const FONT = `font-family="system-ui, 'Segoe UI', Roboto, 'Noto Sans', 'Noto Sans CJK SC', sans-serif" font-weight="800"`;

function bubble(text, color, size) {
  const fs = size ?? (text.length >= 8 ? 17 : text.length >= 6 ? 20 : text.length >= 5 ? 17 : 27);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<path d="M24 66 16 90l26-20z" fill="${color}"/><rect x="5" y="14" width="90" height="60" rx="22" fill="${color}"/>
<rect x="11" y="19" width="78" height="20" rx="10" fill="#fff" opacity=".16"/>
<text x="50" y="${44 + fs * 0.36}" text-anchor="middle" font-size="${fs}" fill="#fff" ${FONT}>${text}</text></svg>`;
}

const out = {};
for (const [id, text, color] of LANGS) out[`hello/l-${id}`] = bubble(text, color);
out['hello/abc'] = bubble('ABC', '#E8503A', 30);
out['hello/abv'] = bubble('АБВ', '#3F7FE0', 30);
export default out;
