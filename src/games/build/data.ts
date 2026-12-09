/** Qurilish maydoni: mashinalar, loyihalar va ularning qadamlari. */
import { sample, shuffle } from '@/platform/env';

export type MachineId = 'exc' | 'dump' | 'dozer' | 'mixer' | 'crane' | 'roller' | 'truck';
export type ProjectId = 'uy' | 'yol' | 'kop';

export const MACHINE_NAMES: Record<MachineId, string> = {
  exc: 'Ekskavator',
  dump: 'Samosval',
  dozer: 'Buldozer',
  mixer: 'Betonqorgich',
  crane: 'Kran',
  roller: 'Katok',
  truck: 'Yuk mashinasi',
};
export const MACHINE_IDS = Object.keys(MACHINE_NAMES) as MachineId[];
export const machinePic = (id: MachineId) => `im:a/build/${id}.svg`;

/** Sticker ID lari */
export const MACHINE_CARDS: Record<MachineId, string> = {
  exc: 'bu.ekskavator',
  dump: 'bu.samosval',
  dozer: 'bu.buldozer',
  mixer: 'bu.mikser',
  crane: 'bu.kran',
  roller: 'bu.katok',
  truck: 'bu.yuk',
};

export interface Step {
  machine: MachineId;
  /** Tugmadagi buyruq */
  verb: string;
  /** Reja kartasidagi qisqa nom */
  card: string;
  /** Necha marta bosiladi */
  taps: number;
  /** Mashina turadigan joy (sahna birligida) */
  x: number;
  /** Chapga qaratib qo'yish */
  flip?: boolean;
  /** Bosganda mashina shu nuqtagacha yuradi */
  to?: number;
  /** Mashinaning ish qismi qimirlamaydi, o'zi silkinadi */
  bob?: boolean;
  /** Bu mashinalar variantlarga qo'shilmaydi (vazifasi o'xshash, bolani chalg'itadi) */
  avoid?: MachineId[];
}

export interface Project {
  id: ProjectId;
  title: string;
  icon: string;
  card: string;
  steps: Step[];
}

export const PROJECTS: Record<ProjectId, Project> = {
  uy: {
    id: 'uy',
    title: 'Uy quramiz',
    icon: 'fe:house',
    card: 'bu.uy',
    steps: [
      { machine: 'exc', verb: 'Qazi!', card: 'Chuqur qazish', taps: 3, x: 62 },
      { machine: 'dump', verb: 'Yukla!', card: 'Tuproqni tashish', taps: 3, x: -12, bob: true, avoid: ['truck'] },
      { machine: 'mixer', verb: 'Quy!', card: 'Poydevor quyish', taps: 3, x: 30, flip: true },
      { machine: 'crane', verb: 'Koʻtar!', card: 'Devor koʻtarish', taps: 3, x: 24 },
      { machine: 'crane', verb: 'Koʻtar!', card: 'Tom yopish', taps: 3, x: 24 },
    ],
  },
  yol: {
    id: 'yol',
    title: 'Yoʻl quramiz',
    icon: 'fe:motorway',
    card: 'bu.yol',
    steps: [
      { machine: 'dozer', verb: 'Sur!', card: 'Yerni tekislash', taps: 3, x: -10, to: 340, avoid: ['roller', 'exc'] },
      { machine: 'dump', verb: 'Toʻk!', card: 'Shagʻal toʻkish', taps: 3, x: -10, to: 340, avoid: ['truck'] },
      { machine: 'roller', verb: 'Zichla!', card: 'Asfaltni zichlash', taps: 3, x: -10, to: 340, avoid: ['dozer'] },
    ],
  },
  kop: {
    id: 'kop',
    title: 'Koʻprik quramiz',
    icon: 'fe:bridge-at-night',
    card: 'bu.koprik',
    steps: [
      { machine: 'crane', verb: 'Qoʻy!', card: 'Ustun qoʻyish', taps: 2, x: 2 },
      { machine: 'mixer', verb: 'Quy!', card: 'Beton quyish', taps: 3, x: 2, flip: true },
      { machine: 'crane', verb: 'Qoʻy!', card: 'Toʻsin qoʻyish', taps: 3, x: 2 },
      { machine: 'truck', verb: 'Yur!', card: 'Sinab koʻrish', taps: 3, x: 0, to: 226, avoid: ['dump'] },
    ],
  },
};
export const PROJECT_IDS = Object.keys(PROJECTS) as ProjectId[];

/** Tanlov variantlari: to'g'ri mashina va chalg'ituvchilar */
export function machineOptions(step: Step, level: number): MachineId[] {
  const others = MACHINE_IDS.filter((m) => m !== step.machine && !step.avoid?.includes(m));
  return shuffle([step.machine, ...sample(others, level === 0 ? 1 : 2)]);
}
