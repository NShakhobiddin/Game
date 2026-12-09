// Bot uchun PNG rasmlar (BotFather SVG qabul qilmaydi):
//   brand/png/hudhud-bot-512.png      — bot rasmi (/setuserpic)
//   brand/png/hudhud-promo-640x360.png — Mini App muqovasi (/newapp)
//   brand/png/hudhud-promo-1280x720.png — kanal uchun katta muqova
// Ishga tushirish: NODE_PATH=$(npm root -g) node brand/build-png.mjs   (Playwright va Chromium kerak)
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const here = (p) => new URL(p, import.meta.url);
const svg = (name) => readFileSync(here(name), 'utf8');
const b64 = (p) => readFileSync(here(p)).toString('base64');

const icons = JSON.parse(readFileSync(here('../node_modules/@iconify-json/fluent-emoji-flat/icons.json'), 'utf8'));
const fe = (name) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">${icons.icons[name].body}</svg>`;

const font = `@font-face{font-family:B;font-weight:800;src:url(data:font/woff2;base64,${b64('../node_modules/@fontsource/baloo-2/files/baloo-2-latin-800-normal.woff2')}) format('woff2')}
@font-face{font-family:N;font-weight:700;src:url(data:font/woff2;base64,${b64('../node_modules/@fontsource/nunito/files/nunito-latin-700-normal.woff2')}) format('woff2')}`;

const isles = [
  ['rocket', '#5B6CF0'],
  ['t-rex', '#8BB83F'],
  ['globe-showing-europe-africa', '#2FA36B'],
  ['fire-engine', '#E8503A'],
  ['drum', '#D9569B'],
  ['robot', '#7B5BE0'],
];

const promo = `<!doctype html><meta charset="utf-8"><style>${font}
*{box-sizing:border-box;margin:0}
body{width:640px;height:360px;overflow:hidden;background:linear-gradient(180deg,#7fd8e2 0%,#19A7B8 58%,#0B6E7B 100%);font-family:N,sans-serif;color:#fff;position:relative}
.sun{position:absolute;right:-70px;top:-80px;width:180px;height:180px;border-radius:50%;background:#FFC844;opacity:.95}
.cloud{position:absolute;height:26px;border-radius:26px;background:#fff;opacity:.85}
.bird{position:absolute;left:26px;bottom:-12px;width:232px}
.bird svg{width:100%;display:block}
.txt{position:absolute;left:268px;top:54px;right:24px}
.word{width:270px;display:block}
h1{font:800 31px/1.12 B,sans-serif;margin-top:16px;text-shadow:0 2px 0 rgba(11,110,123,.45)}
p{font-size:18px;line-height:1.3;margin-top:8px;opacity:.96}
.row{position:absolute;left:268px;bottom:26px;display:flex;gap:10px}
.isle{width:50px;height:50px;border-radius:50%;display:grid;place-items:center;border:3px solid #fff;box-shadow:0 4px 0 rgba(27,36,64,.22)}
.isle svg{width:30px;height:30px}
</style>
<div class="sun"></div>
<div class="cloud" style="left:40px;top:34px;width:92px"></div>
<div class="cloud" style="left:150px;top:74px;width:60px;height:20px"></div>
<div class="bird">${svg('hudhud-mascot.svg')}</div>
<div class="txt">
  <div class="word">${svg('hudhud-wordmark-white.svg')}</div>
  <h1>Bilim orollari</h1>
  <p>4–8 yoshli bolalar uchun<br>12 ta bilim oʻyini</p>
</div>
<div class="row">${isles.map(([n, c]) => `<div class="isle" style="background:${c}">${fe(n)}</div>`).join('')}</div>`;

const icon = `<!doctype html><meta charset="utf-8"><style>*{margin:0}body{width:512px;height:512px;overflow:hidden;background:#19A7B8}svg{width:512px;height:512px;display:block}</style>${svg('hudhud-app-icon.svg')}`;

mkdirSync(here('png/'), { recursive: true });
const browser = await chromium.launch();
const shot = async (html, w, h, scale, out) => {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: here(`png/${out}`).pathname });
  await page.close();
  console.log('->', `brand/png/${out}`);
};
await shot(icon, 512, 512, 1, 'hudhud-bot-512.png');
await shot(promo, 640, 360, 1, 'hudhud-promo-640x360.png');
await shot(promo, 640, 360, 2, 'hudhud-promo-1280x720.png');
await browser.close();
