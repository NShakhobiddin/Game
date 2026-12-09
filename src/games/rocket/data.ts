/** Koinot oroli: manzillar. */
export interface Dest {
  id: string;
  name: string;
  /** Tortishish kuchi (Yer = 1) */
  g: number;
  /** Diametri (Yer = 1) */
  size: number;
  /** Quyoshdan boshlab tartib raqami (Quyosh = 0, Oy Yer bilan birga) */
  order: number;
  /** Gaz giganti: qattiq yuzasi yo'q */
  gas?: boolean;
  /** Halqalari ko'rinadi */
  ring?: boolean;
  sky: string;
  sky2: string;
  ground: string;
  groundDark: string;
  /** Osmonda yulduzlar ko'rinadi (havosi yo'q) */
  stars?: boolean;
}

/** Ochilish tartibi: yaqin va tanishdan uzoqqa. */
export const DESTS: Dest[] = [
  { id: 'oy', name: 'Oy', g: 0.17, size: 0.27, order: 3.5, sky: '#0B1030', sky2: '#1A2356', ground: '#C9C6BD', groundDark: '#9E9A8F', stars: true },
  { id: 'mars', name: 'Mars', g: 0.38, size: 0.53, order: 4, sky: '#F1C39B', sky2: '#E39A6B', ground: '#C4572E', groundDark: '#9A3F1E' },
  { id: 'venera', name: 'Venera', g: 0.9, size: 0.95, order: 2, sky: '#F3D27E', sky2: '#DFA24A', ground: '#B9853A', groundDark: '#8E6224' },
  { id: 'merkuriy', name: 'Merkuriy', g: 0.38, size: 0.38, order: 1, sky: '#0B1030', sky2: '#2A2340', ground: '#A39D93', groundDark: '#77736B', stars: true },
  { id: 'yupiter', name: 'Yupiter', g: 2.5, size: 11.2, order: 5, gas: true, sky: '#F0D2A8', sky2: '#C98F55', ground: '#F6E6CE', groundDark: '#DDBE93' },
  { id: 'saturn', name: 'Saturn', g: 1.07, size: 9.45, order: 6, gas: true, ring: true, sky: '#F6E6BC', sky2: '#D9B467', ground: '#FBF2D8', groundDark: '#E6CE95' },
  { id: 'uran', name: 'Uran', g: 0.89, size: 4, order: 7, gas: true, sky: '#BDF0F0', sky2: '#5FC9D0', ground: '#E3FAFA', groundDark: '#A6E0E3' },
  { id: 'neptun', name: 'Neptun', g: 1.14, size: 3.88, order: 8, gas: true, sky: '#6F8FF5', sky2: '#2E48B8', ground: '#C9D6FF', groundDark: '#93A8EE' },
  { id: 'quyosh', name: 'Quyosh', g: 28, size: 109, order: 0, sky: '#0B1030', sky2: '#0B1030', ground: '#FFC844', groundDark: '#F5821F' },
  { id: 'yer', name: 'Yer', g: 1, size: 1, order: 3, sky: '#9AD8FF', sky2: '#D6F1FF', ground: '#5DBB63', groundDark: '#3E9447' },
];

export const destById = (id: string): Dest => DESTS.find((d) => d.id === id)!;
export const destPic = (id: string): string => `im:a/planets/${id}.svg`;
export const stickerOf = (id: string): string => `ro.${id}`;

/**
 * Uchta manzil taklif qilinadi: navbatdagi yangi, undan keyingi yangi va bitta tanish.
 * Hammasi ochilgan bo'lsa, uchta tasodifiy manzil.
 */
export function offer(visited: (id: string) => boolean, rnd: () => number = Math.random): Dest[] {
  const fresh = DESTS.filter((d) => !visited(d.id));
  const old = DESTS.filter((d) => visited(d.id));
  const out: Dest[] = fresh.slice(0, 2);
  const pool = [...old].sort(() => rnd() - 0.5);
  while (out.length < 3 && pool.length) out.push(pool.pop()!);
  for (const d of fresh.slice(2)) if (out.length < 3) out.push(d);
  return out;
}

/** Sakrash balandligi: tortishish kuchiga teskari proporsional (Yerdagi balandlik = 1). */
export function jumpFactor(g: number): number {
  return 1 / g;
}

/* ---------- Viktorina ---------- */

export interface QuizQ {
  kind: 'order' | 'pick';
  line: string;
  /** order: to'g'ri tartibdagi manzillar; pick: variantlar */
  ids: string[];
  answer?: string;
}

function distinct<T>(list: Dest[], key: (d: Dest) => T): Dest[] {
  const seen = new Set<T>();
  return list.filter((d) => (seen.has(key(d)) ? false : (seen.add(key(d)), true)));
}

/** Ochilgan manzillar asosida savollar tuzadi. */
export function makeQuiz(visitedIds: string[], count: number, rnd: () => number = Math.random): QuizQ[] {
  const sh = <T,>(a: T[]): T[] => [...a].sort(() => rnd() - 0.5);
  const seen = DESTS.filter((d) => visitedIds.includes(d.id));
  const planets = seen.filter((d) => d.id !== 'oy' && d.id !== 'quyosh');
  const qs: QuizQ[] = [];
  if (planets.length >= 3) {
    const ids = sh(planets).slice(0, Math.min(4, planets.length)).sort((a, b) => a.order - b.order).map((d) => d.id);
    qs.push({ kind: 'order', line: 'q.order', ids });
  }
  const bySize = distinct(sh(seen), (d) => d.size).slice(0, 3);
  if (bySize.length === 3) {
    const big = [...bySize].sort((a, b) => b.size - a.size);
    qs.push({ kind: 'pick', line: 'q.big', ids: bySize.map((d) => d.id), answer: big[0]!.id });
    qs.push({ kind: 'pick', line: 'q.small', ids: bySize.map((d) => d.id), answer: big[2]!.id });
  }
  if (planets.length >= 3) {
    const three = sh(planets).slice(0, 3);
    qs.push({ kind: 'pick', line: 'q.near', ids: three.map((d) => d.id), answer: [...three].sort((a, b) => a.order - b.order)[0]!.id });
  }
  const byG = distinct(sh(seen.filter((d) => d.id !== 'quyosh')), (d) => d.g).slice(0, 3);
  if (byG.length === 3) qs.push({ kind: 'pick', line: 'q.jump', ids: byG.map((d) => d.id), answer: [...byG].sort((a, b) => a.g - b.g)[0]!.id });
  if (visitedIds.includes('saturn')) {
    const others = sh(seen.filter((d) => !d.ring && d.id !== 'uran')).slice(0, 2);
    if (others.length === 2) qs.push({ kind: 'pick', line: 'q.ring', ids: sh(['saturn', ...others.map((d) => d.id)]), answer: 'saturn' });
  }
  if (visitedIds.includes('quyosh')) {
    const others = sh(planets).slice(0, 2);
    if (others.length === 2) qs.push({ kind: 'pick', line: 'q.star', ids: sh(['quyosh', ...others.map((d) => d.id)]), answer: 'quyosh' });
  }
  // Bir xil turdagi savol takrorlanmasin
  const out: QuizQ[] = [];
  for (const q of sh(qs)) if (out.length < count && !out.some((x) => x.line === q.line)) out.push(q);
  return out;
}
