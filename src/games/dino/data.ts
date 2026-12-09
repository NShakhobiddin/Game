/** Dinozavrlar oroli: 8 ta jonzot. */
import { sample } from '@/platform/env';

export type Diet = 'gosht' | 'osimlik' | 'baliq';
export interface Dino {
  id: string;
  name: string;
  /** Uzunligi (Pteranodonda — qanot yozgandagi kengligi), metr */
  len: number;
  diet: Diet;
  /** Ovozi: past (katta) yoki ingichka (kichik) */
  voice: number;
}

/** Tartib — to'plash tartibi: har safar hali ochilmagan birinchi jonzot chiqadi */
export const DINOS: Dino[] = [
  { id: 'trex', name: 'Tirannozavr', len: 12.5, diet: 'gosht', voice: 70 },
  { id: 'tric', name: 'Triseratops', len: 9, diet: 'osimlik', voice: 95 },
  { id: 'timur', name: 'Timurlengiya', len: 3.5, diet: 'gosht', voice: 170 },
  { id: 'steg', name: 'Stegozavr', len: 9, diet: 'osimlik', voice: 100 },
  { id: 'velo', name: 'Velotsiraptor', len: 2, diet: 'gosht', voice: 320 },
  { id: 'brach', name: 'Braxiozavr', len: 22, diet: 'osimlik', voice: 60 },
  { id: 'anky', name: 'Ankilozavr', len: 7, diet: 'osimlik', voice: 110 },
  { id: 'ptera', name: 'Pteranodon', len: 6, diet: 'baliq', voice: 420 },
];
export const cardOf = (id: string) => `di.${id}`;
export const dinoPic = (id: string) => `im:a/dino/${id}.svg`;
export const BUS_LEN = 12;

export function nextDino(has: (id: string) => boolean): Dino {
  return DINOS.find((d) => !has(cardOf(d.id))) ?? sample(DINOS, 1)[0]!;
}

/** Qaziladigan bo'laklar: Oson — 3 ta, O'rta — 4 ta, Qiyin — 5 ta */
export function digParts(ids: string[], level: number): string[] {
  return ids.slice(0, 3 + level);
}

/** Bolaning taxminiy bo'yi (metr): 4 yoshda 1,03; 8 yoshda 1,28 */
export function childHeight(age: number): number {
  const a = Math.max(4, Math.min(8, age));
  return Math.round((1.03 + ((a - 4) * (1.28 - 1.03)) / 4) * 100) / 100;
}

export const DIETS: Record<Diet, { name: string; pic: string }> = {
  gosht: { name: 'Goʻsht', pic: 'fe:cut-of-meat' },
  osimlik: { name: 'Oʻsimlik', pic: 'fe:leafy-green' },
  baliq: { name: 'Baliq', pic: 'fe:fish' },
};
export function dietOptions(d: Dino, level: number): Diet[] {
  const all: Diet[] = ['gosht', 'osimlik', 'baliq'];
  if (level >= 2) return all;
  const wrong = d.diet === 'osimlik' ? 'gosht' : 'osimlik';
  return d.diet === 'osimlik' ? ['gosht', 'osimlik'] : d.diet === 'gosht' ? ['gosht', wrong] : ['osimlik', 'baliq'];
}
