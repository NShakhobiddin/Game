/** Tarix oroli: 7 ta davr va 3 ta alloma. */
export interface Thing {
  name: string;
  pic: string;
}
const T = (name: string, pic: string): Thing => ({ name, pic });

export interface Era {
  id: string;
  name: string;
  short: string;
  /** Qachon bo'lgani (vaqt chizig'ida aytiladi) */
  when: string;
  pic: string;
  /** Sahna foni (public/img/g) */
  bg: string;
  items: Thing[];
}

export const ERAS: Era[] = [
  {
    id: 'dino', bg: 'bg-forest', name: 'Dinozavrlar davri', short: 'Dinozavrlar', when: 'Dinozavrlar – juda-juda qadimda, odamlardan oldin.', pic: 'fe:sauropod',
    items: [T('Tirannozavr', 'fe:t-rex'), T('Braxiozavr', 'fe:sauropod'), T('Vulqon', 'fe:volcano'), T('Tuxum', 'fe:egg'), T('Palma', 'fe:palm-tree'), T('Tosh', 'fe:rock'), T('Kaltakesak', 'fe:lizard')],
  },
  {
    id: 'gor', bg: 'bg-era-cave', name: 'Gʻor odamlari', short: 'Gʻor odamlari', when: 'Gʻor odamlari – oʻn minglab yil oldin.', pic: 'fe:mammoth',
    items: [T('Mamont', 'fe:mammoth'), T('Gulxan', 'fe:fire'), T('Bolta', 'fe:axe'), T('Oʻq-yoy', 'fe:bow-and-arrow'), T('Oʻtin', 'fe:wood'), T('Chayla', 'fe:hut'), T('Goʻsht', 'fe:meat-on-bone')],
  },
  {
    id: 'misr', bg: 'bg-era-egypt', name: 'Qadimgi Misr', short: 'Qadimgi Misr', when: 'Qadimgi Misr – toʻrt yarim ming yil oldin.', pic: 'im:a/time/piramida.svg',
    items: [T('Piramida', 'im:a/time/piramida.svg'), T('Tuya', 'fe:camel'), T('Koʻza', 'fe:amphora'), T('Papirus', 'fe:scroll'), T('Yelkanli qayiq', 'fe:sailboat'), T('Mushuk', 'fe:cat'), T('Toj', 'fe:crown')],
  },
  {
    id: 'bagdod', bg: 'bg-era-baghdad', name: 'Al-Xorazmiy davri', short: 'Al-Xorazmiy', when: 'Al-Xorazmiy – ming ikki yuz yil oldin.', pic: 'fe:scroll',
    items: [T('Choʻt', 'fe:abacus'), T('Qoʻlyozma', 'fe:scroll'), T('Pat qalam', 'fe:feather'), T('Moychiroq', 'fe:diya-lamp'), T('Tuya', 'fe:two-hump-camel'), T('Kitoblar', 'fe:books'), T('Sham', 'fe:candle')],
  },
  {
    id: 'buxoro', bg: 'bg-era-bukhara', name: 'Ibn Sino davri', short: 'Ibn Sino', when: 'Ibn Sino – ming yil oldin.', pic: 'fe:mosque',
    items: [T('Dorivor oʻt', 'fe:herb'), T('Asal', 'fe:honey-pot'), T('Choynak', 'fe:teapot'), T('Kitoblar', 'fe:books'), T('Madrasa', 'fe:mosque'), T('Sham', 'fe:candle'), T('Ot', 'fe:horse')],
  },
  {
    id: 'samarqand', bg: 'bg-era-samarkand', name: 'Ulugʻbek davri', short: 'Ulugʻbek', when: 'Ulugʻbek – olti yuz yil oldin.', pic: 'fe:milky-way',
    items: [T('Yulduz', 'fe:star'), T('Oy', 'fe:crescent-moon'), T('Madrasa', 'fe:mosque'), T('Qoʻlyozma', 'fe:scroll'), T('Pat qalam', 'fe:feather'), T('Moychiroq', 'fe:diya-lamp'), T('Ot', 'fe:horse')],
  },
  {
    id: 'bobo', bg: 'bg-era-grandpa', name: 'Bobomning bolaligi', short: 'Bobom', when: 'Bobomning bolaligi – ellik yil oldin.', pic: 'fe:radio',
    items: [T('Radio', 'fe:radio'), T('Televizor', 'fe:television'), T('Telefon', 'fe:telephone'), T('Velosiped', 'fe:bicycle'), T('Toʻp', 'fe:soccer-ball'), T('Varrak', 'fe:kite'), T('Kitoblar', 'fe:books')],
  },
];

/** Qadimgi davrlarda bo'lmagan narsalar */
const MODERN: Thing[] = [T('Smartfon', 'fe:mobile-phone'), T('Noutbuk', 'fe:laptop'), T('Robot', 'fe:robot'), T('Mashina', 'fe:automobile'), T('Samolyot', 'fe:airplane'), T('Lampochka', 'fe:light-bulb'), T('Raketa', 'fe:rocket')];
/** Bobolar bolaligida ham bo'lmagan narsalar */
const NEWEST: Thing[] = [T('Smartfon', 'fe:mobile-phone'), T('Noutbuk', 'fe:laptop'), T('Robot', 'fe:robot')];

export const era = (id: string): Era => ERAS.find((e) => e.id === id)!;
export const cardOf = (id: string): string => `ti.${id}`;

export interface OddTask {
  era: Era;
  options: (Thing & { id: string; odd: boolean })[];
}

/** "Ortiqchasini top": Oson 4 ta narsa (1 ortiqcha), O'rta 6 ta (1), Qiyin 8 ta (2). */
export function oddTask(e: Era, level: number, rnd: () => number = Math.random): OddTask {
  const sh = <X,>(a: readonly X[]): X[] => [...a].sort(() => rnd() - 0.5);
  const total = [4, 6, 8][level]!;
  const nOdd = level === 2 ? 2 : 1;
  const odd = sh(e.id === 'bobo' ? NEWEST : MODERN).slice(0, nOdd);
  const own = sh(e.items).slice(0, total - nOdd);
  return {
    era: e,
    options: sh([...own.map((t, i) => ({ ...t, id: `o${i}`, odd: false })), ...odd.map((t, i) => ({ ...t, id: `x${i}`, odd: true }))]),
  };
}

/* ---------- Al-Xorazmiy: hisob ---------- */

export interface Sum {
  a: number;
  b: number;
  op: '+' | '-';
  answer: number;
  options: number[];
}

export function makeSum(level: number, rnd: () => number = Math.random): Sum {
  const r = (lo: number, hi: number): number => lo + Math.floor(rnd() * (hi - lo + 1));
  let a: number;
  let b: number;
  let op: '+' | '-' = '+';
  if (level === 0) {
    a = r(1, 3);
    b = r(1, 2);
  } else if (level === 1) {
    a = r(2, 5);
    b = r(1, 5);
  } else if (rnd() < 0.5) {
    a = r(4, 7);
    b = r(2, 5);
  } else {
    op = '-';
    a = r(5, 10);
    b = r(1, a - 2);
  }
  const answer = op === '+' ? a + b : a - b;
  const opts = new Set<number>([answer]);
  for (const d of [1, -1, 2, -2, 3].sort(() => rnd() - 0.5)) {
    if (opts.size >= 3) break;
    if (answer + d >= 1) opts.add(answer + d);
  }
  return { a, b, op, answer, options: [...opts].sort((x, y) => x - y) };
}

/* ---------- Ibn Sino: sog'lom odatlar ---------- */

export interface Habit extends Thing {
  id: string;
  good: boolean;
  /** To'g'ri tanlanganda aytiladigan gap */
  why?: string;
}

export const HABITS: Habit[] = [
  { id: 'qol', name: 'Qoʻl yuvish', pic: 'fe:soap', good: true, why: 'Ha! Qoʻl yuvsak, mikroblar ketadi.' },
  { id: 'meva', name: 'Meva yeyish', pic: 'fe:red-apple', good: true, why: 'Ha! Mevada vitaminlar koʻp.' },
  { id: 'uyqu', name: 'Erta uxlash', pic: 'fe:bed', good: true, why: 'Ha! Uyquda tanamiz dam oladi va oʻsadi.' },
  { id: 'sport', name: 'Yugurish', pic: 'fe:person-running', good: true, why: 'Ha! Harakat yurakni kuchli qiladi.' },
  { id: 'tish', name: 'Tish yuvish', pic: 'fe:toothbrush', good: true, why: 'Ha! Tish yuvsak, tishlar ogʻrimaydi.' },
  { id: 'sut', name: 'Sut ichish', pic: 'fe:glass-of-milk', good: true, why: 'Ha! Sut suyaklarni mustahkam qiladi.' },
  { id: 'sabzi', name: 'Sabzavot yeyish', pic: 'fe:carrot', good: true, why: 'Ha! Sabzavot koʻzga va tanaga foydali.' },
  { id: 'shirin', name: 'Koʻp shirinlik', pic: 'fe:lollipop', good: false },
  { id: 'ponchik', name: 'Koʻp ponchik', pic: 'fe:doughnut', good: false },
  { id: 'fri', name: 'Koʻp fri', pic: 'fe:french-fries', good: false },
  { id: 'telefon', name: 'Tunda telefon', pic: 'fe:mobile-phone', good: false },
  { id: 'oyin', name: 'Kun boʻyi oʻyin', pic: 'fe:video-game', good: false },
];

export function habitTask(level: number, used: string[], rnd: () => number = Math.random): { options: Habit[]; answers: string[] } {
  const sh = <X,>(a: readonly X[]): X[] => [...a].sort(() => rnd() - 0.5);
  const good = sh(HABITS.filter((h) => h.good && !used.includes(h.id))).slice(0, level === 2 ? 2 : 1);
  const bad = sh(HABITS.filter((h) => !h.good)).slice(0, level === 0 ? 1 : 2);
  return { options: sh([...good, ...bad]), answers: good.map((h) => h.id) };
}

/* ---------- Ulug'bek: yulduzlarni sanash ---------- */

export interface Sky {
  n: number;
  /** Yulduzlar joyi (foizda) */
  stars: { x: number; y: number; s: number }[];
  options: number[];
}

export function makeSky(level: number, rnd: () => number = Math.random): Sky {
  const [lo, hi] = [[2, 5], [4, 9], [8, 14]][level]!;
  const n = lo! + Math.floor(rnd() * (hi! - lo! + 1));
  // Yulduzlar to'r kataklariga sochiladi: ustma-ust tushmaydi
  const cols = level === 2 ? 5 : 4;
  const rows = level === 2 ? 4 : 3;
  const cells = Array.from({ length: cols * rows }, (_, i) => i).sort(() => rnd() - 0.5).slice(0, n);
  const stars = cells.map((c) => ({
    x: 7 + ((c % cols) + 0.25 + rnd() * 0.5) * (86 / cols),
    y: 9 + (Math.floor(c / cols) + 0.25 + rnd() * 0.5) * (82 / rows),
    s: 0.85 + rnd() * 0.3,
  }));
  const opts = new Set<number>([n]);
  for (const d of [1, -1, 2, -2].sort(() => rnd() - 0.5)) {
    if (opts.size >= 3) break;
    if (n + d >= 1) opts.add(n + d);
  }
  return { n, stars, options: [...opts].sort((a, b) => a - b) };
}

/** Vaqt chizig'i: Oson 3 ta, O'rta 5 ta, Qiyin 7 ta davr (qadimiydan yangisiga). */
export function timeline(level: number): Era[] {
  const ids = [['dino', 'misr', 'bobo'], ['dino', 'gor', 'misr', 'samarqand', 'bobo'], ERAS.map((e) => e.id)][level]!;
  return ERAS.filter((e) => ids.includes(e.id));
}

/** Bobo va buviga beriladigan savollar (real hayot topshirig'i). */
export const BOBO_ASKS = ['bobo.q1', 'bobo.q2', 'bobo.q3'];
