import type { GameId } from '@/content/games';

/** Bilim kartasi (stiker). */
export interface Sticker {
  /** Masalan: "ro.mars" (o'yin prefiksi + nom) */
  id: string;
  title: string;
  /** Rasm ID: "fe:..." yoki "im:..." */
  pic: string;
  /** Qisqa fakt (hamma yosh uchun, 12 so'zgacha) */
  fact: string;
  /** "Bilasanmi?" qo'shimcha fakti (6–8 yosh uchun) */
  more?: string;
  /** Ota-ona uchun kechki savol va javobi */
  q: string;
  a: string;
  /** Boshqa orolga ko'prik */
  bridge?: GameId;
}
