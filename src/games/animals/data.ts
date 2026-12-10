/** Hayvonlar oroli: 6 ta muhit, 30 ta hayvon. */
export interface Habitat {
  id: string;
  /** Nomi (bosh kelishikda) */
  name: string;
  /** "...da yashaydi" shakli */
  at: string;
  pic: string;
  color: string;
  /** Manzara (uy kartasi uchun kichik rasm) */
  bg: string;
}

export const HABITATS: Habitat[] = [
  { id: 'ferma', bg: 'im:g/th-farm.webp', name: 'Ferma', at: 'fermada', pic: 'fe:house-with-garden', color: '#E39B2D' },
  { id: 'ormon', bg: 'im:g/th-forest.webp', name: 'Oʻrmon', at: 'oʻrmonda', pic: 'fe:evergreen-tree', color: '#3DBE7A' },
  { id: 'chol', bg: 'im:g/th-desert.webp', name: 'Choʻl', at: 'choʻlda', pic: 'fe:desert', color: '#D9A23F' },
  { id: 'okean', bg: 'im:g/th-ocean.webp', name: 'Okean', at: 'okeanda', pic: 'fe:water-wave', color: '#2F8FE0' },
  { id: 'qutb', bg: 'im:g/th-polar.webp', name: 'Qutb', at: 'qutbda', pic: 'fe:snowflake', color: '#6CC5E8' },
  { id: 'tog', bg: 'im:g/th-mountain.webp', name: 'Togʻ', at: 'togʻda', pic: 'fe:snow-capped-mountain', color: '#8C7BD8' },
];

export interface Animal {
  id: string;
  name: string;
  pic: string;
  home: string;
  /** Bilim kartasi bor */
  card?: boolean;
}

const A = (id: string, name: string, pic: string, home: string, card = false): Animal => ({ id, name, pic, home, card });

export const ANIMALS: Animal[] = [
  A('sigir', 'Sigir', 'fe:cow', 'ferma', true),
  A('ot', 'Ot', 'fe:horse', 'ferma', true),
  A('qoy', 'Qoʻy', 'fe:ewe', 'ferma', true),
  A('tovuq', 'Tovuq', 'fe:chicken', 'ferma'),
  A('echki', 'Echki', 'fe:goat', 'ferma'),

  A('ayiq', 'Ayiq', 'fe:bear', 'ormon', true),
  A('tulki', 'Tulki', 'fe:fox', 'ormon', true),
  A('bugu', 'Buxoro bugʻusi', 'im:g/an-bugu.webp', 'ormon', true),
  A('bori', 'Boʻri', 'fe:wolf', 'ormon'),
  A('tipratikan', 'Tipratikan', 'fe:hedgehog', 'ormon'),

  A('tuya', 'Tuya', 'fe:two-hump-camel', 'chol', true),
  A('jayron', 'Jayron', 'im:g/an-jayron.webp', 'chol', true),
  A('toshbaqa', 'Choʻl toshbaqasi', 'im:g/an-toshbaqa.webp', 'chol', true),
  A('kaltakesak', 'Kaltakesak', 'fe:lizard', 'chol'),
  A('ilon', 'Ilon', 'fe:snake', 'chol'),

  A('kit', 'Kit', 'fe:whale', 'okean', true),
  A('delfin', 'Delfin', 'fe:dolphin', 'okean', true),
  A('sakkizoyoq', 'Sakkizoyoq', 'fe:octopus', 'okean', true),
  A('akula', 'Akula', 'fe:shark', 'okean'),
  A('baliq', 'Baliq', 'fe:tropical-fish', 'okean'),

  A('pingvin', 'Pingvin', 'fe:penguin', 'qutb', true),
  A('oqayiq', 'Oq ayiq', 'fe:polar-bear', 'qutb', true),
  A('tyulen', 'Tyulen', 'fe:seal', 'qutb', true),
  A('boyqush', 'Qutb boyqushi', 'im:a/animals/qutb-boyqushi.svg', 'qutb'),
  A('qutbtulki', 'Qutb tulkisi', 'im:a/animals/qutb-tulkisi.svg', 'qutb'),

  A('qoplon', 'Qor qoploni', 'im:g/an-qoplon.webp', 'tog', true),
  A('burgut', 'Burgut', 'fe:eagle', 'tog', true),
  A('arxar', 'Arxar', 'im:g/an-arxar.webp', 'tog', true),
  A('qotos', 'Qoʻtos', 'fe:bison', 'tog'),
  A('lama', 'Lama', 'fe:llama', 'tog'),
];

export const animal = (id: string): Animal => ANIMALS.find((a) => a.id === id)!;
export const habitat = (id: string): Habitat => HABITATS.find((h) => h.id === id)!;
export const cardOf = (id: string): string => `an.${id}`;

/** Bir-biriga o'xshamaydigan muhitlar birga beriladi (kichkintoy adashmasligi uchun). */
const EASY_SETS = [['ferma', 'okean'], ['ormon', 'qutb'], ['chol', 'okean'], ['ferma', 'qutb'], ['tog', 'okean'], ['ormon', 'chol']];

export interface SortRound {
  habitats: Habitat[];
  animals: Animal[];
}

/** Saralash raundi: Oson 2 ta muhit (6 hayvon), O'rta 3 ta (9), Qiyin 4 ta (10). */
export function makeSortRound(level: number, rnd: () => number = Math.random): SortRound {
  const sh = <T,>(a: readonly T[]): T[] => [...a].sort(() => rnd() - 0.5);
  const ids = level === 0 ? EASY_SETS[Math.floor(rnd() * EASY_SETS.length)]! : sh(HABITATS.map((h) => h.id)).slice(0, level === 1 ? 3 : 4);
  const per = level === 2 ? [3, 3, 2, 2] : [3, 3, 3];
  const animals = sh(ids.flatMap((h, i) => sh(ANIMALS.filter((a) => a.home === h)).slice(0, per[i] ?? 3)));
  return { habitats: ids.map(habitat), animals };
}

/* ---------- Ona va bola ---------- */

export interface Family {
  id: string;
  mom: string;
  momPic: string;
  baby: string;
  /** Bolasining rasmi (bo'lmasa, onasining rasmi kichraytiriladi) */
  babyPic?: string;
  /** Bog'liq bilim kartasi */
  card?: string;
}

export const FAMILIES: Family[] = [
  { id: 'sigir', mom: 'Sigir', momPic: 'fe:cow', baby: 'Buzoq', babyPic: 'fe:cow-face', card: 'an.sigir' },
  { id: 'qoy', mom: 'Qoʻy', momPic: 'fe:ewe', baby: 'Qoʻzichoq', card: 'an.qoy' },
  { id: 'ot', mom: 'Ot', momPic: 'fe:horse', baby: 'Toycha', babyPic: 'fe:horse-face', card: 'an.ot' },
  { id: 'it', mom: 'It', momPic: 'fe:dog', baby: 'Kuchukcha', babyPic: 'fe:dog-face' },
  { id: 'tovuq', mom: 'Tovuq', momPic: 'fe:chicken', baby: 'Joʻja', babyPic: 'fe:baby-chick' },
  { id: 'tuya', mom: 'Tuya', momPic: 'fe:two-hump-camel', baby: 'Boʻtaloq', babyPic: 'fe:camel', card: 'an.tuya' },
  { id: 'mushuk', mom: 'Mushuk', momPic: 'fe:cat', baby: 'Mushukcha', babyPic: 'fe:cat-face' },
  { id: 'echki', mom: 'Echki', momPic: 'fe:goat', baby: 'Uloqcha' },
  { id: 'ordak', mom: 'Oʻrdak', momPic: 'fe:duck', baby: 'Oʻrdakcha', babyPic: 'fe:front-facing-baby-chick' },
  { id: 'quyon', mom: 'Quyon', momPic: 'fe:rabbit', baby: 'Quyoncha', babyPic: 'fe:rabbit-face' },
];

/* ---------- Nima yeydi? ---------- */

export interface Food {
  id: string;
  name: string;
  pic: string;
}

export const FOODS: Food[] = [
  { id: 'ot', name: 'Oʻt', pic: 'fe:herb' },
  { id: 'sabzi', name: 'Sabzi', pic: 'fe:carrot' },
  { id: 'gosht', name: 'Goʻsht', pic: 'fe:cut-of-meat' },
  { id: 'baliq', name: 'Baliq', pic: 'fe:fish' },
  { id: 'asal', name: 'Asal', pic: 'fe:honey-pot' },
  { id: 'don', name: 'Don', pic: 'fe:sheaf-of-rice' },
  { id: 'yongoq', name: 'Yongʻoq', pic: 'fe:chestnut' },
  { id: 'banan', name: 'Banan', pic: 'fe:banana' },
  { id: 'suyak', name: 'Suyak', pic: 'fe:bone' },
  { id: 'krevetka', name: 'Krevetka', pic: 'fe:shrimp' },
];

export interface Eater {
  id: string;
  name: string;
  pic: string;
  food: string;
  /** To'g'ri javobdan keyin aytiladigan gap */
  fact: string;
  card?: string;
}

export const EATERS: Eater[] = [
  { id: 'sigir', name: 'Sigir', pic: 'fe:cow', food: 'ot', fact: 'Ha, sigir oʻt yeydi.', card: 'an.sigir' },
  { id: 'quyon', name: 'Quyon', pic: 'fe:rabbit', food: 'sabzi', fact: 'Ha, quyon sabzini yaxshi koʻradi.' },
  { id: 'sher', name: 'Sher', pic: 'fe:lion', food: 'gosht', fact: 'Ha, sher goʻsht yeydi. U yirtqich.' },
  { id: 'pingvin', name: 'Pingvin', pic: 'fe:penguin', food: 'baliq', fact: 'Ha, pingvin baliq tutib yeydi.', card: 'an.pingvin' },
  { id: 'ayiq', name: 'Ayiq', pic: 'fe:bear', food: 'asal', fact: 'Ha, ayiq asalni juda yaxshi koʻradi.', card: 'an.ayiq' },
  { id: 'tovuq', name: 'Tovuq', pic: 'fe:chicken', food: 'don', fact: 'Ha, tovuq don choʻqiydi.' },
  { id: 'olmaxon', name: 'Olmaxon', pic: 'fe:chipmunk', food: 'yongoq', fact: 'Ha, olmaxon yongʻoq yeydi va qishga gʻamlaydi.' },
  { id: 'maymun', name: 'Maymun', pic: 'fe:monkey', food: 'banan', fact: 'Ha, maymun bananni yaxshi koʻradi.' },
  { id: 'it', name: 'It', pic: 'fe:dog', food: 'suyak', fact: 'Ha, it suyak gʻajishni yaxshi koʻradi.' },
  { id: 'kit', name: 'Kit', pic: 'fe:whale', food: 'krevetka', fact: 'Ha, ulkan kit mayda qisqichbaqalarni yeydi!', card: 'an.kit' },
  { id: 'tyulen', name: 'Tyulen', pic: 'fe:seal', food: 'baliq', fact: 'Ha, tyulen baliq yeydi.', card: 'an.tyulen' },
  { id: 'ot', name: 'Ot', pic: 'fe:horse', food: 'ot', fact: 'Ha, ot oʻt va pichan yeydi.', card: 'an.ot' },
];

export const food = (id: string): Food => FOODS.find((f) => f.id === id)!;

/** "Nima yeydi?" savoli: to'g'ri yemish va chalg'ituvchilar. */
export function foodOptions(e: Eater, count: number, rnd: () => number = Math.random): Food[] {
  const others = FOODS.filter((f) => f.id !== e.food).sort(() => rnd() - 0.5).slice(0, count - 1);
  return [food(e.food), ...others].sort(() => rnd() - 0.5);
}
