export interface BodyPart {
  id: string;
  name: string;
  /** Bosiladigan hududlar: [cx, cy, rx, ry] */
  hits: number[][];
  tag: number[];
}
export interface Subject {
  vb: number[];
  lens: number;
  out: string;
  in: string;
  parts: BodyPart[];
}
export const SUBJECTS: Record<string, Subject>;
export const SUBJECT_IDS: string[];
export const XRAY_BG: string;
export function outSvg(id: string): string;
export function inSvg(id: string): string;
export const ORGANS: Record<string, string>;
