/** Tana oroli: a'zolar, hayvonlar, sezgilar va sog'lom odatlar. */
import { sample, shuffle } from '@/platform/env';

export interface Organ {
  id: string;
  name: string;
  pic: string;
  card: string;
}
export const ORGANS: Organ[] = [
  { id: 'yurak', name: 'Yurak', pic: 'fe:anatomical-heart', card: 'xr.yurak' },
  { id: 'opka', name: 'Oʻpka', pic: 'fe:lungs', card: 'xr.opka' },
  { id: 'miya', name: 'Miya', pic: 'fe:brain', card: 'xr.miya' },
  { id: 'oshqozon', name: 'Oshqozon', pic: 'im:a/xray/oshqozon.svg', card: 'xr.oshqozon' },
  { id: 'ichak', name: 'Ichaklar', pic: 'im:a/xray/ichak.svg', card: 'xr.ichak' },
  { id: 'skelet', name: 'Suyaklar', pic: 'fe:bone', card: 'xr.skelet' },
];
export const organ = (id: string): Organ => ORGANS.find((o) => o.id === id)!;

/** Raunddagi a'zolar: Oson — 3 ta eng tanish, O'rta — 5 ta, Qiyin — hammasi */
export function organRound(level: number): string[] {
  if (level === 0) return shuffle(['yurak', 'opka', 'miya']);
  const all = shuffle(ORGANS.map((o) => o.id));
  return level === 1 ? all.slice(0, 5) : all;
}

export interface Animal {
  id: string;
  name: string;
  /** Topiladigan qism (art/lib/bodies.mjs dagi part id) */
  part: string;
  card: string;
}
export const ANIMALS: Animal[] = [
  { id: 'baliq', name: 'Baliq', part: 'jabra', card: 'xr.baliq' },
  { id: 'qush', name: 'Qush', part: 'qanot', card: 'xr.qush' },
  { id: 'toshbaqa', name: 'Toshbaqa', part: 'kosa', card: 'xr.toshbaqa' },
  { id: 'mushuk', name: 'Mushuk', part: 'umurtqa', card: 'xr.mushuk' },
];
export function animalRound(level: number, has: (id: string) => boolean): Animal[] {
  const fresh = shuffle(ANIMALS.filter((a) => !has(a.card)));
  const seen = shuffle(ANIMALS.filter((a) => has(a.card)));
  return [...fresh, ...seen].slice(0, [2, 3, 4][level]);
}

/* ---------- 5 sezgi ---------- */
export type SenseId = 'koz' | 'quloq' | 'burun' | 'til' | 'teri';
export const SENSES: Record<SenseId, { name: string; pic: string }> = {
  koz: { name: 'Koʻz', pic: 'fe:eye' },
  quloq: { name: 'Quloq', pic: 'fe:ear' },
  burun: { name: 'Burun', pic: 'fe:nose' },
  til: { name: 'Til', pic: 'fe:tongue' },
  teri: { name: 'Teri', pic: 'fe:raised-hand' },
};
export const SENSE_IDS = Object.keys(SENSES) as SenseId[];

export interface Thing {
  pic: string;
  sense: SenseId;
  q: string;
}
export const THINGS: Thing[] = [
  { pic: 'fe:rainbow', sense: 'koz', q: 'Kamalak ranglarini nima bilan koʻramiz?' },
  { pic: 'fe:glowing-star', sense: 'koz', q: 'Yulduz porlashini nima bilan koʻramiz?' },
  { pic: 'fe:framed-picture', sense: 'koz', q: 'Rasmni nima bilan tomosha qilamiz?' },
  { pic: 'fe:musical-notes', sense: 'quloq', q: 'Musiqani nima bilan eshitamiz?' },
  { pic: 'fe:bell', sense: 'quloq', q: 'Qoʻngʻiroq jarangini nima bilan eshitamiz?' },
  { pic: 'fe:drum', sense: 'quloq', q: 'Nogʻora ovozini nima bilan eshitamiz?' },
  { pic: 'fe:rose', sense: 'burun', q: 'Gulning hidini nima bilan bilamiz?' },
  { pic: 'fe:onion', sense: 'burun', q: 'Piyozning oʻtkir hidini nima bilan bilamiz?' },
  { pic: 'fe:soap', sense: 'burun', q: 'Sovunning xushboʻy hidini nima bilan bilamiz?' },
  { pic: 'fe:lemon', sense: 'til', q: 'Limon nordonligini nima bilan bilamiz?' },
  { pic: 'fe:honey-pot', sense: 'til', q: 'Asal shirinligini nima bilan bilamiz?' },
  { pic: 'fe:salt', sense: 'til', q: 'Tuz shoʻrligini nima bilan bilamiz?' },
  { pic: 'fe:ice', sense: 'teri', q: 'Muz sovuqligini nima bilan sezamiz?' },
  { pic: 'fe:cactus', sense: 'teri', q: 'Kaktus tikanini nima bilan sezamiz?' },
  { pic: 'fe:teddy-bear', sense: 'teri', q: 'Ayiqcha yumshoqligini nima bilan sezamiz?' },
];

export interface SenseTask {
  thing: Thing;
  options: SenseId[];
}
/** 5 ta savol: har bir sezgi bir martadan */
export function senseRound(level: number): SenseTask[] {
  return shuffle(SENSE_IDS).map((s) => {
    const thing = sample(THINGS.filter((t) => t.sense === s), 1)[0]!;
    const others = SENSE_IDS.filter((x) => x !== s);
    const n = level === 0 ? 1 : level === 1 ? 2 : 4;
    return { thing, options: shuffle([s, ...sample(others, n)]) };
  });
}

/* ---------- Sog'lom odatlar ---------- */
export interface Habit {
  id: 'qol' | 'tish';
  title: string;
  sub: string;
  pic: string;
  /** soniya */
  total: number;
  /** Bosqichlar: qaysi soniyada qaysi gap aytiladi */
  steps: { at: number; line: string; pic: string }[];
}
export const HABITS: Habit[] = [
  {
    id: 'qol',
    title: 'Qoʻl yuvish',
    sub: '20 soniya',
    pic: 'fe:soap',
    total: 20,
    steps: [
      { at: 0, line: 'hb.qol.0', pic: 'fe:soap' },
      { at: 5, line: 'hb.qol.1', pic: 'fe:open-hands' },
      { at: 10, line: 'hb.qol.2', pic: 'fe:hand-with-fingers-splayed' },
      { at: 15, line: 'hb.qol.3', pic: 'fe:droplet' },
    ],
  },
  {
    id: 'tish',
    title: 'Tish tozalash',
    sub: '2 daqiqa',
    pic: 'fe:toothbrush',
    total: 120,
    steps: [
      { at: 0, line: 'hb.tish.0', pic: 'fe:toothbrush' },
      { at: 30, line: 'hb.tish.1', pic: 'fe:tooth' },
      { at: 60, line: 'hb.tish.2', pic: 'fe:toothbrush' },
      { at: 90, line: 'hb.tish.3', pic: 'fe:tooth' },
    ],
  },
];
