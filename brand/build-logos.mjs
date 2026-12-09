// Hudhud brend fayllarini (SVG) yaratadi: node brand/build-logos.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = dirname(fileURLToPath(import.meta.url));

export const C = {
  orange: '#F5821F',
  orangeLight: '#FFB25B',
  belly: '#FFE2B8',
  ink: '#1B2440',
  sea: '#19A7B8',
  white: '#FFFFFF',
};

// Bosh: markazi (92,118), radiusi 44. Toj: 5 ta pat, uchi toʻq rangda.
const CREST_ANGLES = [-70, -42, -14, 14, 42];

function head({ feather, tip, band, face, beak, eyeWhite, pupil, id = 'hf' }) {
  const feathers = CREST_ANGLES.map(
    (a) =>
      `<g transform="rotate(${a} 92 118)"><g clip-path="url(#${id})">` +
      `<rect x="74" y="18" width="36" height="76" fill="${feather}"/>` +
      (band ? `<rect x="74" y="43" width="36" height="7" fill="${band}"/>` : '') +
      `<rect x="74" y="18" width="36" height="26" fill="${tip}"/>` +
      `</g></g>`,
  ).join('');
  return (
    `<defs><clipPath id="${id}"><path d="M92 92 C77 72 77 42 92 20 C107 42 107 72 92 92 Z"/></clipPath></defs>` +
    feathers +
    `<path d="M124 106 C150 106 177 119 193 141 C172 131 150 128 126 131 Z" fill="${beak}"/>` +
    `<circle cx="92" cy="118" r="44" fill="${face}"/>` +
    `<circle cx="108" cy="108" r="13.5" fill="${eyeWhite}"/>` +
    `<circle cx="112" cy="109" r="7.5" fill="${pupil}"/>` +
    `<circle cx="115" cy="106" r="2.6" fill="${eyeWhite}"/>`
  );
}

const colorHead = (id) =>
  head({ feather: C.orangeLight, tip: C.ink, band: C.white, face: C.orange, beak: C.ink, eyeWhite: C.white, pupil: C.ink, id });

// Soʻz belgisi: bitta qalinlikdagi dumaloq harflar; baland harflarning uchi patning uchi kabi boʻyalgan.
function wordmark({ letter, tip }) {
  const sw = 15;
  const parts = [];
  const tips = [];
  const h = (x) => {
    parts.push(`M${x} 10V100`, `M${x} 63a17 17 0 0 1 34 0V100`);
    tips.push(`M${x} 10V17`);
  };
  const u = (x) => parts.push(`M${x} 46V83a17 17 0 0 0 34 0`, `M${x + 34} 46V100`);
  const d = (x) => {
    parts.push(`M${x + 34} 63a17 17 0 0 0 -34 0V83a17 17 0 0 0 34 0`, `M${x + 34} 10V100`);
    tips.push(`M${x + 34} 10V17`);
  };
  h(0); u(60); d(120); h(180); u(240); d(300);
  return (
    `<g fill="none" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">` +
    `<path d="${parts.join('')}" stroke="${letter}"/>` +
    `<path d="${tips.join('')}" stroke="${tip}"/></g>`
  );
}

const svg = (viewBox, body, label) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-label="${label}">${body}</svg>\n`;

const files = {
  // Belgi (bosh)
  'hudhud-mark.svg': svg('0 14 196 152', colorHead('hf'), 'Hudhud belgisi'),
  'hudhud-mark-ink.svg': svg(
    '0 14 196 152',
    head({ feather: C.ink, tip: C.ink, band: C.white, face: C.ink, beak: C.ink, eyeWhite: C.white, pupil: C.ink }),
    'Hudhud belgisi, bir rangli',
  ),
  'hudhud-mark-white.svg': svg(
    '0 14 196 152',
    head({ feather: C.white, tip: C.white, band: C.sea, face: C.white, beak: C.white, eyeWhite: C.sea, pupil: C.white }),
    'Hudhud belgisi, oq',
  ),
  // Soʻz belgisi
  'hudhud-wordmark.svg': svg('-10 0 354 110', wordmark({ letter: C.ink, tip: C.orange }), 'hudhud'),
  'hudhud-wordmark-white.svg': svg('-10 0 354 110', wordmark({ letter: C.white, tip: C.orangeLight }), 'hudhud'),
  // Gorizontal logo
  'hudhud-logo.svg': svg(
    '0 0 600 170',
    `<g transform="translate(0 -6) scale(1.05)">${colorHead('hf')}</g>` +
      `<g transform="translate(232 28)">${wordmark({ letter: C.ink, tip: C.orange })}</g>`,
    'Hudhud',
  ),
  'hudhud-logo-white.svg': svg(
    '0 0 600 170',
    `<g transform="translate(0 -6) scale(1.05)">${head({ feather: C.orangeLight, tip: C.white, band: null, face: C.orange, beak: C.white, eyeWhite: C.white, pupil: C.ink })}</g>` +
      `<g transform="translate(232 28)">${wordmark({ letter: C.white, tip: C.orangeLight })}</g>`,
    'Hudhud',
  ),
  // Vertikal logo
  'hudhud-logo-stacked.svg': svg(
    '0 0 380 330',
    `<g transform="translate(58 -18) scale(1.32)">${colorHead('hf')}</g>` +
      `<g transform="translate(23 214)">${wordmark({ letter: C.ink, tip: C.orange })}</g>`,
    'Hudhud',
  ),
  // Ilova belgisi
  'hudhud-app-icon.svg': svg(
    '0 0 200 200',
    `<defs><clipPath id="ic"><rect width="200" height="200" rx="46"/></clipPath></defs>` +
      `<g clip-path="url(#ic)"><rect width="200" height="200" fill="${C.sea}"/>` +
      `<ellipse cx="84" cy="232" rx="66" ry="76" fill="${C.orange}"/>` +
      `<g transform="translate(6 12)">${head({ feather: C.orangeLight, tip: C.ink, band: C.white, face: C.orange, beak: C.ink, eyeWhite: C.white, pupil: C.ink, id: 'hf2' })}</g></g>`,
    'Hudhud ilova belgisi',
  ),
  // Maskot (toʻliq qomat)
  'hudhud-mascot.svg': svg(
    '0 0 250 290',
    `<defs><clipPath id="wg"><ellipse cx="70" cy="200" rx="33" ry="54" transform="rotate(-16 70 200)"/></clipPath></defs>` +
      `<path d="M62 238 L22 284 L62 284 L92 250 Z" fill="${C.ink}"/>` +
      `<path d="M47 255 L36 268 L76 268 L86 257 Z" fill="${C.white}"/>` +
      `<path d="M100 252V276M90 276H112M132 252V276M122 276H144" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>` +
      `<ellipse cx="108" cy="194" rx="60" ry="66" fill="${C.orange}"/>` +
      `<ellipse cx="126" cy="206" rx="36" ry="46" fill="${C.belly}"/>` +
      `<g clip-path="url(#wg)"><rect x="20" y="130" width="110" height="140" fill="${C.ink}"/>` +
      `<g transform="rotate(-16 70 200)" fill="${C.white}"><rect x="20" y="170" width="110" height="11"/><rect x="20" y="195" width="110" height="11"/><rect x="20" y="220" width="110" height="11"/></g></g>` +
      `<g transform="translate(36 -14)">${colorHead('hf')}</g>`,
    'Hudhud maskoti',
  ),
};

for (const [name, content] of Object.entries(files)) writeFileSync(join(out, name), content);
console.log(`${Object.keys(files).length} ta fayl yozildi: ${out}`);
