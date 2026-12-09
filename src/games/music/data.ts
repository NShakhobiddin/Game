/** Musiqa oroli: 12 ta cholg'u va ularning oilalari. */
import { sample, shuffle } from '@/platform/env';
import type { Beat, InstrId } from './synth';

export type Family = 'torli' | 'puflama' | 'zarbli' | 'klavishli';

export interface Instr {
  id: InstrId;
  name: string;
  pic: string;
  family: Family;
  /** Tanishtiruv gapi */
  intro: string;
}

export const INSTRS: Instr[] = [
  { id: 'dutor', name: 'dutor', pic: 'im:a/music/dutor.svg', family: 'torli', intro: 'Bu – dutor. Uning ikkita tori bor.' },
  { id: 'rubob', name: 'rubob', pic: 'im:a/music/rubob.svg', family: 'torli', intro: 'Bu – rubob. Uning ovozi jarangdor.' },
  { id: 'gijjak', name: 'gʻijjak', pic: 'im:a/music/gijjak.svg', family: 'torli', intro: 'Bu – gʻijjak. U kamon bilan chalinadi.' },
  { id: 'chang', name: 'chang', pic: 'im:a/music/chang.svg', family: 'torli', intro: 'Bu – chang. U ikkita choʻp bilan chalinadi.' },
  { id: 'nay', name: 'nay', pic: 'im:a/music/nay.svg', family: 'puflama', intro: 'Bu – nay. Unga puflab chalinadi.' },
  { id: 'surnay', name: 'surnay', pic: 'im:a/music/surnay.svg', family: 'puflama', intro: 'Bu – surnay. Uning ovozi toʻylarda yangraydi.' },
  { id: 'karnay', name: 'karnay', pic: 'im:a/music/karnay.svg', family: 'puflama', intro: 'Bu – karnay. U juda uzun, ovozi esa baland!' },
  { id: 'doira', name: 'doira', pic: 'im:a/music/doira.svg', family: 'zarbli', intro: 'Bu – doira. U barmoqlar bilan chalinadi.' },
  { id: 'pianino', name: 'pianino', pic: 'fe:musical-keyboard', family: 'klavishli', intro: 'Bu – pianino. Unda oq va qora klavishlar bor.' },
  { id: 'skripka', name: 'skripka', pic: 'fe:violin', family: 'torli', intro: 'Bu – skripka. U kamon bilan chalinadi.' },
  { id: 'baraban', name: 'baraban', pic: 'fe:drum', family: 'zarbli', intro: 'Bu – baraban. U tayoqchalar bilan chalinadi.' },
  { id: 'gitara', name: 'gitara', pic: 'fe:guitar', family: 'torli', intro: 'Bu – gitara. Uning oltita tori bor.' },
];
export const instr = (id: string): Instr => INSTRS.find((i) => i.id === id)!;
export const cardOf = (id: string): string => `mu.${id}`;

export interface GuessQ {
  answer: Instr;
  options: Instr[];
}

/** Tovushidan top: Oson 2 variant (turli oilalardan), O'rta 3, Qiyin 4 (o'xshash cholg'ular ham bor). */
export function guessRound(level: number, rnd: () => number = Math.random): GuessQ[] {
  return sample(INSTRS, 4, rnd).map((answer) => {
    const rest = INSTRS.filter((i) => i.id !== answer.id);
    let others: Instr[];
    if (level === 0) others = sample(rest.filter((i) => i.family !== answer.family), 1, rnd);
    else if (level === 1) others = sample(rest, 2, rnd);
    else {
      const kin = sample(rest.filter((i) => i.family === answer.family), 1, rnd);
      others = [...kin, ...sample(rest.filter((i) => !kin.includes(i)), 3 - kin.length, rnd)];
    }
    return { answer, options: shuffle([answer, ...others], rnd) };
  });
}

/** Doira ritmi: Oson 2 zarb, O'rta 3–4, Qiyin 5–6. */
export const RHYTHM_LENS = [
  [2, 2, 2],
  [3, 3, 4],
  [5, 5, 6],
];

export function makePattern(len: number, rnd: () => number = Math.random): Beat[] {
  for (;;) {
    const p: Beat[] = Array.from({ length: len }, () => (rnd() < 0.5 ? 'bum' : 'bak'));
    // Ikkala zarb ham qatnashsin va uchta bir xil zarb ketma-ket kelmasin
    if (len >= 2 && (!p.includes('bum') || !p.includes('bak'))) continue;
    if (p.some((b, i) => i >= 2 && b === p[i - 1] && b === p[i - 2])) continue;
    return p;
  }
}

export const FAMILIES = [
  { id: 'torli', label: 'Torli', pic: 'im:a/music/torli.svg' },
  { id: 'puflama', label: 'Puflama', pic: 'fe:wind-face' },
  { id: 'zarbli', label: 'Zarbli', pic: 'im:a/music/zarbli.svg' },
];

export function familyRound(rnd: () => number = Math.random): Instr[] {
  const of = (f: Family, n: number): Instr[] => sample(INSTRS.filter((i) => i.family === f), n, rnd);
  return shuffle([...of('torli', 3), ...of('puflama', 2), ...of('zarbli', 2)], rnd);
}
