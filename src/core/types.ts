import type { GameId, Skill } from '@/content/games';

export interface Profile {
  id: string;
  name: string;
  age: number; // 4..8
  avatar: string;
  created: number; // kun indeksi
}

export interface Meta {
  v: 1;
  profiles: Profile[];
  active: string | null;
  sound: boolean;
  u?: number;
}

export interface Bedtime {
  from: string; // "21:00"
  to: string; // "06:00"
}

export interface Settings {
  /** Kunlik limit (daqiqa). 0 = cheklovsiz */
  limitMin: number;
  bedtime: Bedtime | null;
  breaks: boolean;
  goal: { game: GameId; until: number } | null;
  u?: number;
}

export type Level = 0 | 1 | 2; // Oson, O'rta, Qiyin

export interface GameState {
  lvl: Level;
  up: number;
  down: number;
  plays: number;
  last: number; // oxirgi o'ynalgan kun indeksi
  /** Undan oldingi o'ynalgan kun (bugungi sayohat barqaror bo'lishi uchun) */
  prev?: number;
  /** O'yinning o'z ma'lumoti (ochilgan darajalar va h.k.) */
  x?: Record<string, number | string>;
}

export interface DayStats {
  /** Faol soniyalar: o'yin ID yoki "_" (xarita, albom) */
  t: Record<string, number>;
  /** O'yinni o'zi tanlab ochishlar soni */
  o: Record<string, number>;
  /** Qayta o'ynashlar soni */
  r: Record<string, number>;
  /** Ko'nikmalar: [birinchi urinishda to'g'ri, jami] */
  sk: Partial<Record<Skill, [number, number]>>;
  /** Shu kuni olingan stikerlar */
  n: string[];
  /** "Bugungi sayohat"dan bajarilgan o'yinlar */
  j: string[];
  /** Seanslar soni */
  ses: number;
  /** Ota-ona qo'shgan daqiqalar */
  x: number;
  u?: number;
}

export function emptyDay(): DayStats {
  return { t: {}, o: {}, r: {}, sk: {}, n: [], j: [], ses: 0, x: 0 };
}

export const DEFAULT_SETTINGS: Settings = { limitMin: 20, bedtime: null, breaks: true, goal: null };
export const MAX_PROFILES = 4;
export const KEEP_DAYS = 60;
