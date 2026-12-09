export interface PaintColor {
  name: string;
  hex: string;
}
export interface FlagRegion {
  d: string;
  /** Palitra rangi (COLORS kaliti) */
  color: string;
  /** Rasmiy tusi */
  hex: string;
  /** Kengroq bosish maydoni */
  hit?: string;
  /** Hudud ichidagi nuqta */
  at: [number, number];
}
export interface FlagDef {
  regions: FlagRegion[];
  /** Doim ko'rinadigan asos (masalan, ingichka chiziqlar) */
  base?: string;
  /** Ustidagi bezaklar */
  deco: string;
}
export const COLORS: Record<string, PaintColor>;
export const FLAGS: Record<string, FlagDef>;
export const FLAG_IDS: string[];
export function flagSvg(id: string): string;
export function star(cx: number, cy: number, R: number, rot?: number): string;
export function crescent(cx: number, cy: number, R: number, r: number, dx: number): string;
