export interface BonePart {
  id: string;
  name: string;
  svg: string;
  /** [x, y, w, h] — bo'lakning jonzot koordinatalaridagi o'rni */
  box: number[];
}
export interface DinoArt {
  out: string;
  parts: BonePart[];
}
export const VB: number[];
export const DINOS: Record<string, DinoArt>;
export const DINO_IDS: string[];
export function dinoSvg(id: string): string;
export function boneSvg(id: string): string;
