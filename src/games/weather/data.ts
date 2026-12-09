/** Tabiat oroli: ob-havo, kiyim, fasllar, suv aylanishi. */

export interface Cloth {
  id: string;
  name: string;
  pic: string;
}

const C = (id: string, name: string, pic: string): Cloth => ({ id, name, pic });
export const CLOTHES: Record<string, Cloth> = Object.fromEntries(
  [
    C('soyabon', 'Soyabon', 'fe:umbrella'),
    C('etik', 'Etik', 'fe:hiking-boot'),
    C('plash', 'Plash', 'fe:coat'),
    C('palto', 'Issiq palto', 'fe:coat'),
    C('kurtka', 'Kurtka', 'fe:coat'),
    C('sharf', 'Sharf', 'fe:scarf'),
    C('qolqop', 'Qoʻlqop', 'fe:gloves'),
    C('kozoynak', 'Koʻzoynak', 'fe:sunglasses'),
    C('kepka', 'Kepka', 'fe:billed-cap'),
    C('futbolka', 'Futbolka', 'fe:t-shirt'),
    C('shorti', 'Shorti', 'fe:shorts'),
    C('shippak', 'Shippak', 'fe:thong-sandal'),
    C('panama', 'Panama', 'fe:womans-hat'),
    C('jinsi', 'Shim', 'fe:jeans'),
  ].map((c) => [c.id, c]),
);

export interface Weather {
  id: string;
  name: string;
  pic: string;
  /** Kerakli kiyimlar (muhimidan boshlab) */
  need: string[];
  /** Bu ob-havoga to'g'ri kelmaydigan kiyimlar */
  wrong: string[];
  /** To'g'ri javobdan keyin aytiladigan gap */
  fact: string;
  sky: string;
  card?: string;
}

export const WEATHERS: Weather[] = [
  { id: 'quyoshli', name: 'Quyoshli kun', pic: 'fe:sun', need: ['kozoynak', 'kepka', 'futbolka'], wrong: ['sharf', 'qolqop', 'soyabon', 'etik'], fact: 'Quyoshli kunda koʻzoynak va kepka asqatadi.', sky: '#BFE6FF', card: 'we.quyosh' },
  { id: 'yomgirli', name: 'Yomgʻir yogʻyapti', pic: 'fe:cloud-with-rain', need: ['soyabon', 'etik', 'plash'], wrong: ['kozoynak', 'shippak', 'shorti', 'futbolka'], fact: 'Yomgʻirda soyabon va etik kerak boʻladi.', sky: '#B7C4D6', card: 'we.yomgir' },
  { id: 'qorli', name: 'Qor yogʻyapti', pic: 'fe:cloud-with-snow', need: ['palto', 'sharf', 'qolqop'], wrong: ['shippak', 'shorti', 'futbolka', 'kozoynak'], fact: 'Qorda issiq palto, sharf va qoʻlqop kiyamiz.', sky: '#DCEBF7', card: 'we.qor' },
  { id: 'shamolli', name: 'Shamol esyapti', pic: 'fe:wind-face', need: ['kurtka', 'sharf', 'jinsi'], wrong: ['shorti', 'shippak', 'futbolka', 'panama'], fact: 'Shamolda kurtka va sharf bizni isitadi.', sky: '#CFE3EC', card: 'we.shamol' },
  { id: 'jazirama', name: 'Jazirama issiq', pic: 'fe:thermometer', need: ['panama', 'shorti', 'shippak'], wrong: ['palto', 'sharf', 'qolqop', 'etik'], fact: 'Jaziramada panama boshni quyoshdan asraydi.', sky: '#FFE2A8', card: 'we.quyosh' },
];

export interface DressTask {
  weather: Weather;
  /** 'pick': kerakli kiyimlarni tanlash; 'odd': ortiqcha kiyimni topish */
  kind: 'pick' | 'odd';
  options: Cloth[];
  answers: string[];
}

/** Kiyintirish topshirig'i: Oson 1 ta kiyim (3 variant), O'rta 2 ta (4 variant), Qiyin 3 ta (6 variant) yoki "ortiqchasini top". */
export function dressTask(w: Weather, level: number, odd: boolean, rnd: () => number = Math.random): DressTask {
  const sh = <T,>(a: readonly T[]): T[] => [...a].sort(() => rnd() - 0.5);
  if (odd) {
    const bad = sh(w.wrong)[0]!;
    return { weather: w, kind: 'odd', options: sh([w.need[0]!, w.need[1]!, bad]).map((id) => CLOTHES[id]!), answers: [bad] };
  }
  const nNeed = level + 1;
  const nWrong = level === 2 ? 3 : 2;
  const need = w.need.slice(0, nNeed);
  return { weather: w, kind: 'pick', options: sh([...need, ...sh(w.wrong).slice(0, nWrong)]).map((id) => CLOTHES[id]!), answers: need };
}

/* ---------- Ob-havo yasash ---------- */

export type Element = 'quyosh' | 'bulut' | 'sovuq' | 'shamol';
export type Outcome = 'bosh' | 'quyosh' | 'yomgir' | 'kamalak' | 'qor' | 'shamol';

export const ELEMENTS: { id: Element; name: string; pic: string }[] = [
  { id: 'quyosh', name: 'Quyosh', pic: 'fe:sun' },
  { id: 'bulut', name: 'Bulut', pic: 'fe:cloud' },
  { id: 'sovuq', name: 'Sovuq', pic: 'fe:snowflake' },
  { id: 'shamol', name: 'Shamol', pic: 'fe:wind-face' },
];

/** Sahnadagi narsalarga qarab ob-havo qanday bo'lishi. */
export function outcome(on: ReadonlySet<Element>): Outcome {
  if (on.has('bulut')) return on.has('sovuq') ? 'qor' : on.has('quyosh') ? 'kamalak' : 'yomgir';
  if (on.has('shamol')) return 'shamol';
  if (on.has('quyosh')) return 'quyosh';
  return 'bosh';
}

export interface Goal {
  id: Exclude<Outcome, 'bosh'>;
  pic: string;
  /** Eng qisqa yo'l: shu narsalar yoqilgan bo'lishi kerak */
  recipe: Element[];
  card?: string;
}

export const GOALS: Goal[] = [
  { id: 'yomgir', pic: 'fe:cloud-with-rain', recipe: ['bulut'], card: 'we.bulut' },
  { id: 'quyosh', pic: 'fe:sun', recipe: ['quyosh'] },
  { id: 'kamalak', pic: 'fe:rainbow', recipe: ['quyosh', 'bulut'], card: 'we.kamalak' },
  { id: 'qor', pic: 'fe:cloud-with-snow', recipe: ['bulut', 'sovuq'], card: 'we.qor' },
  { id: 'shamol', pic: 'fe:leaf-fluttering-in-wind', recipe: ['shamol'], card: 'we.shamol' },
];

/** Bosqichga qarab ishlatiladigan narsalar va maqsadlar. */
export function makePlan(level: number, rnd: () => number = Math.random): { elements: Element[]; goals: Goal[] } {
  const g = (id: string): Goal => GOALS.find((x) => x.id === id)!;
  const sh = <T,>(a: readonly T[]): T[] => [...a].sort(() => rnd() - 0.5);
  if (level === 0) return { elements: ['quyosh', 'bulut'], goals: [g('yomgir'), g('quyosh'), g('kamalak')] };
  if (level === 1) return { elements: ['quyosh', 'bulut', 'sovuq'], goals: [...sh([g('yomgir'), g('quyosh')]).slice(0, 1), ...sh([g('kamalak'), g('qor')])] };
  return { elements: ['quyosh', 'bulut', 'sovuq', 'shamol'], goals: sh([g('kamalak'), g('qor'), g('shamol'), g('yomgir')]) };
}

/* ---------- Fasllar ---------- */

export interface Season {
  id: string;
  name: string;
  pic: string;
  tree: string;
  treeName: string;
  months: string[];
  card: string;
}

export const SEASONS: Season[] = [
  { id: 'bahor', name: 'Bahor', pic: 'fe:tulip', tree: 'fe:cherry-blossom', treeName: 'Gullaydi', months: ['Mart', 'Aprel', 'May'], card: 'we.bahor' },
  { id: 'yoz', name: 'Yoz', pic: 'fe:sun-with-face', tree: 'fe:deciduous-tree', treeName: 'Yam-yashil', months: ['Iyun', 'Iyul', 'Avgust'], card: 'we.yoz' },
  { id: 'kuz', name: 'Kuz', pic: 'fe:fallen-leaf', tree: 'fe:maple-leaf', treeName: 'Sargʻayadi', months: ['Sentabr', 'Oktabr', 'Noyabr'], card: 'we.kuz' },
  { id: 'qish', name: 'Qish', pic: 'fe:snowman', tree: 'fe:snowflake', treeName: 'Qor ostida', months: ['Dekabr', 'Yanvar', 'Fevral'], card: 'we.qish' },
];

/* ---------- Tomchining sayohati ---------- */

export const DROP_STEPS = [
  { id: 'bug', label: 'Bugʻ', pic: 'fe:hot-springs', line: 'drop.1' },
  { id: 'bulut', label: 'Bulut', pic: 'fe:cloud', line: 'drop.2' },
  { id: 'yomgir', label: 'Yomgʻir', pic: 'fe:cloud-with-rain', line: 'drop.3' },
  { id: 'daryo', label: 'Daryo', pic: 'fe:water-wave', line: 'drop.4' },
];
