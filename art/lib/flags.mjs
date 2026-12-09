// 16 ta davlat bayrog'i: bo'yaladigan hududlar va ustidagi bezaklar (300×200 o'lchamda, soddalashtirilgan shakllar).
// Shu fayldan ham tayyor SVG rasmlar (art/passport.mjs), ham o'yindagi bo'yash rejimi foydalanadi.

/** Palitra ranglari */
export const COLORS = {
  qizil: { name: 'qizil', hex: '#D7282F' },
  kok: { name: 'koʻk', hex: '#1F4FA3' },
  havorang: { name: 'havorang', hex: '#18A7D9' },
  yashil: { name: 'yashil', hex: '#1E9E48' },
  sariq: { name: 'sariq', hex: '#F8C91C' },
  oq: { name: 'oq', hex: '#FFFFFF' },
  qora: { name: 'qora', hex: '#1D1D1F' },
  zafar: { name: 'toʻq sariq', hex: '#F4932A' },
};

const f = (n) => Math.round(n * 100) / 100;
const rect = (x, y, w, h) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}z`;
const circle = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0z`;

/** Besh qirrali yulduz. rot: bitta uchi qaragan burchak (gradus, -90 = yuqoriga) */
export function star(cx, cy, R, rot = -90) {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = ((rot + i * 36) * Math.PI) / 180;
    const r = i % 2 ? R * 0.382 : R;
    d += `${i ? 'L' : 'M'}${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`;
  }
  return `${d}z`;
}

/** Yarim oy: R radiusli doiradan o'ngga dx surilgan r radiusli doira kesib olinadi. */
export function crescent(cx, cy, R, r, dx) {
  const x0 = (dx * dx + R * R - r * r) / (2 * dx);
  const y0 = Math.sqrt(R * R - x0 * x0);
  return `M${f(cx + x0)} ${f(cy - y0)}A${R} ${R} 0 ${x0 > 0 ? 1 : 0} 0 ${f(cx + x0)} ${f(cy + y0)}A${r} ${r} 0 ${x0 - dx > 0 ? 1 : 0} 1 ${f(cx + x0)} ${f(cy - y0)}z`;
}

/** Quyosh nurlari: n ta uchburchak */
function rays(cx, cy, r1, r2, n, half = 0.5) {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const w = (Math.PI / n) * half * 2;
    d += `M${f(cx + r1 * Math.cos(a - w))} ${f(cy + r1 * Math.sin(a - w))}L${f(cx + r2 * Math.cos(a))} ${f(cy + r2 * Math.sin(a))}L${f(cx + r1 * Math.cos(a + w))} ${f(cy + r1 * Math.sin(a + w))}z`;
  }
  return d;
}

const H3 = (a, b, c) => [
  { d: rect(0, 0, 300, 66.67), ...a },
  { d: rect(0, 66.67, 300, 66.67), ...b },
  { d: rect(0, 133.33, 300, 66.67), ...c },
];
const V3 = (a, b, c) => [
  { d: rect(0, 0, 100, 200), ...a },
  { d: rect(100, 0, 100, 200), ...b },
  { d: rect(200, 0, 100, 200), ...c },
];
const path = (d, fill) => `<path d="${d}" fill="${fill}"/>`;

// --- O'zbekiston
const uzStars = [
  [118, 18], [134, 18], [150, 18],
  [102, 34], [118, 34], [134, 34], [150, 34],
  [86, 50], [102, 50], [118, 50], [134, 50], [150, 50],
].map(([x, y]) => star(x, y, 6)).join('');

// --- Qozog'iston: quyosh, burgut va naqsh
const kzOrnament = Array.from({ length: 8 }, (_, i) => `M24 ${12 + i * 23}l9 11.500-9 11.500-9-11.500z`).join('');
const kzEagle = 'M92 118q28 4 44 18 8-10 14-10t14 10q16-14 44-18-22 30-58 30t-58-30z';

// --- Qirg'iziston: quyosh va tunduk
const kgTunduk = `<circle cx="150" cy="100" r="21" fill="none" stroke="#E8112D" stroke-width="4"/><path d="M132 90q18 6 36 20M132 110q18-6 36-20M136 84q14 12 28 32M136 116q14-12 28-32" fill="none" stroke="#E8112D" stroke-width="2.600"/>`;

// --- Tojikiston: toj va 7 yulduz
const tjStars = Array.from({ length: 7 }, (_, i) => {
  const a = ((-90 + (i - 3) * 26) * Math.PI) / 180;
  return star(150 + 34 * Math.cos(a), 112 + 34 * Math.sin(a), 5);
}).join('');
const tjCrown = 'M128 124q4-18 12-22-2 10 4 14 2-14 6-18 4 4 6 18 6-4 4-14 8 4 12 22z';

// --- Turkmaniston: gilam yo'li, yarim oy va 5 yulduz
const tmGuls = Array.from({ length: 5 }, (_, i) => {
  const y = 22 + i * 39;
  return `<path d="M56 ${y - 15}l17 15-17 15-17-15z" fill="#fff"/><path d="M56 ${y - 9}l10 9-10 9-10-9z" fill="#F4932A"/><circle cx="56" cy="${y}" r="3" fill="#00843D"/>`;
}).join('');
const tmStars = [[150, 26], [168, 40], [146, 46], [164, 60], [142, 66]].map(([x, y]) => star(x, y, 6.500, -110)).join('');

// --- Xitoy: bitta katta va to'rtta kichik yulduz
const cnSmall = [[100, 20], [120, 40], [120, 70], [100, 90]].map(([x, y]) => star(x, y, 10, (Math.atan2(50 - y, 50 - x) * 180) / Math.PI)).join('');

// --- Hindiston: Ashoka charxi
const inSpokes = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2;
  return `M150 100L${f(150 + 26 * Math.cos(a))} ${f(100 + 26 * Math.sin(a))}`;
}).join('');

// --- Misr: Salohiddin burguti (soddalashtirilgan)
const egEagle = 'M150 78c-5 0-8 4-8 9v5l-16-8 6 22c2 8 8 14 14 15l-4 9h16l-4-9c6-1 12-7 14-15l6-22-16 8v-5c0-5-3-9-8-9z';

// --- Braziliya: yulduzli osmon
const brStars = [[128, 112], [150, 128], [172, 114], [140, 138], [164, 140], [120, 96]].map(([x, y]) => star(x, y, 4.500)).join('');

// --- AQSH: 13 yo'l va 50 yulduz
const S = 200 / 13;
const usRed = Array.from({ length: 7 }, (_, i) => rect(0, i * 2 * S, 300, S)).join('');
const usWhite = Array.from({ length: 6 }, (_, i) => rect(0, (i * 2 + 1) * S, 300, S)).join('');
let usStars = '';
for (let r = 0; r < 9; r++) for (let c = 0; c < (r % 2 ? 5 : 6); c++) usStars += star((r % 2 ? 20 : 10) + c * 20, 6.500 + r * 11.800, 4.400);

/**
 * regions: bo'yaladigan hududlar (chizilish tartibida). color – palitra rangi, hex – rasmiy tusi,
 * hit – kichik shakllar uchun kengroq bosish maydoni.
 */
export const FLAGS = {
  uz: {
    regions: [
      { d: rect(0, 0, 300, 64), color: 'havorang', hex: '#0099B5' },
      { d: rect(0, 68, 300, 64), color: 'oq', hex: '#FFFFFF' },
      { d: rect(0, 136, 300, 64), color: 'yashil', hex: '#1EB53A' },
    ],
    base: path(rect(0, 64, 300, 4) + rect(0, 132, 300, 4), '#CE1126'),
    deco: path(crescent(46, 32, 20, 17, 7) + uzStars, '#fff'),
  },
  kz: {
    regions: [
      { d: rect(0, 0, 300, 200), color: 'havorang', hex: '#00AFCA' },
      { d: circle(150, 84, 24) + rays(150, 84, 28, 40, 32, 0.34), color: 'sariq', hex: '#FEC50C', hit: circle(150, 84, 44) },
    ],
    deco: path(kzEagle + kzOrnament, '#FEC50C'),
  },
  kg: {
    regions: [
      { d: rect(0, 0, 300, 200), color: 'qizil', hex: '#E8112D' },
      { d: circle(150, 100, 34) + rays(150, 100, 38, 58, 40, 0.42), color: 'sariq', hex: '#FFEF00', hit: circle(150, 100, 60) },
    ],
    deco: kgTunduk,
  },
  tj: {
    regions: [
      { d: rect(0, 0, 300, 57), color: 'qizil', hex: '#CC0000' },
      { d: rect(0, 57, 300, 86), color: 'oq', hex: '#FFFFFF' },
      { d: rect(0, 143, 300, 57), color: 'yashil', hex: '#006600' },
    ],
    deco: path(tjCrown + tjStars, '#F8C300'),
  },
  tm: {
    regions: [
      { d: rect(0, 0, 300, 200), color: 'yashil', hex: '#00843D' },
      { d: rect(30, 0, 52, 200), color: 'qizil', hex: '#D22630' },
    ],
    deco: tmGuls + path(crescent(120, 46, 26, 22, 9) + tmStars, '#fff'),
  },
  tr: {
    regions: [
      { d: rect(0, 0, 300, 200), color: 'qizil', hex: '#E30A17' },
      { d: crescent(112, 100, 50, 40, 12.500) + star(168, 100, 25, 180), color: 'oq', hex: '#FFFFFF', hit: circle(128, 100, 66) },
    ],
    deco: '',
  },
  ru: {
    regions: H3({ color: 'oq', hex: '#FFFFFF' }, { color: 'kok', hex: '#0039A6' }, { color: 'qizil', hex: '#D52B1E' }),
    deco: '',
  },
  cn: {
    regions: [
      { d: rect(0, 0, 300, 200), color: 'qizil', hex: '#EE1C25' },
      { d: star(50, 50, 30) + cnSmall, color: 'sariq', hex: '#FFDE00', hit: rect(10, 4, 130, 104) },
    ],
    deco: '',
  },
  jp: {
    regions: [
      { d: rect(0, 0, 300, 200), color: 'oq', hex: '#FFFFFF' },
      { d: circle(150, 100, 60), color: 'qizil', hex: '#BC002D' },
    ],
    deco: '',
  },
  in: {
    regions: H3({ color: 'zafar', hex: '#FF9933' }, { color: 'oq', hex: '#FFFFFF' }, { color: 'yashil', hex: '#138808' }),
    deco: `<circle cx="150" cy="100" r="27" fill="none" stroke="#000080" stroke-width="4"/><path d="${inSpokes}" stroke="#000080" stroke-width="1.500"/><circle cx="150" cy="100" r="5" fill="#000080"/>`,
  },
  eg: {
    regions: H3({ color: 'qizil', hex: '#CE1126' }, { color: 'oq', hex: '#FFFFFF' }, { color: 'qora', hex: '#000000' }),
    deco: path(egEagle, '#C09300'),
  },
  fr: {
    regions: V3({ color: 'kok', hex: '#0055A4' }, { color: 'oq', hex: '#FFFFFF' }, { color: 'qizil', hex: '#EF4135' }),
    deco: '',
  },
  de: {
    regions: H3({ color: 'qora', hex: '#000000' }, { color: 'qizil', hex: '#DD0000' }, { color: 'sariq', hex: '#FFCE00' }),
    deco: '',
  },
  it: {
    regions: V3({ color: 'yashil', hex: '#009246' }, { color: 'oq', hex: '#FFFFFF' }, { color: 'qizil', hex: '#CE2B37' }),
    deco: '',
  },
  br: {
    regions: [
      { d: rect(0, 0, 300, 200), color: 'yashil', hex: '#009C3B' },
      { d: 'M150 17 283 100 150 183 17 100z', color: 'sariq', hex: '#FFDF00' },
      { d: circle(150, 100, 58), color: 'kok', hex: '#002776' },
    ],
    deco: `<path d="M94 86q60-14 112 30" fill="none" stroke="#fff" stroke-width="9"/>${path(brStars, '#fff')}`,
  },
  us: {
    regions: [
      { d: usRed, color: 'qizil', hex: '#B22234' },
      { d: usWhite, color: 'oq', hex: '#FFFFFF' },
      { d: rect(0, 0, 120, S * 7), color: 'kok', hex: '#3C3B6E' },
    ],
    deco: path(usStars, '#fff'),
  },
};

export const FLAG_IDS = Object.keys(FLAGS);

/** Tayyor bayroq rasmi (yumaloq burchakli, ingichka hoshiyali). */
export function flagSvg(id) {
  const fl = FLAGS[id];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200"><defs><clipPath id="c"><rect width="300" height="200" rx="16"/></clipPath></defs><g clip-path="url(#c)">${fl.regions.map((r) => path(r.d, r.hex)).join('')}${fl.base ?? ''}${fl.deco}</g><rect x="1.500" y="1.500" width="297" height="197" rx="15" fill="none" stroke="#000" stroke-opacity=".14" stroke-width="3"/></svg>`;
}

/** Har bir hudud ichidagi nuqta: yordam qo'li va avtomatik sinov shu yerni bosadi. */
const POINTS = {"uz": [[150, 32], [150, 100], [150, 168]], "kz": [[250, 170], [150, 84]], "kg": [[40, 40], [150, 100]], "tj": [[150, 28], [60, 100], [150, 172]], "tm": [[220, 140], [56, 100]], "tr": [[250, 40], [70, 100]], "ru": [[150, 33], [150, 100], [150, 167]], "cn": [[220, 150], [50, 50]], "jp": [[40, 40], [150, 100]], "in": [[150, 33], [60, 100], [150, 167]], "eg": [[150, 33], [60, 100], [150, 167]], "fr": [[50, 100], [150, 100], [250, 100]], "de": [[150, 33], [150, 100], [150, 167]], "it": [[50, 100], [150, 100], [250, 100]], "br": [[30, 30], [60, 100], [150, 140]], "us": [[200, 7.7], [200, 23], [60, 50]]};
for (const [id, pts] of Object.entries(POINTS)) FLAGS[id].regions.forEach((r, i) => (r.at = pts[i]));
