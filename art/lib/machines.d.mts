export const VB: string;
export interface MachineArt {
  name: string;
  /** <svg> ichidagi chizma; harakatlanuvchi qism `mc-part` sinfida */
  svg: string;
}
export const MACHINES: Record<string, MachineArt>;
export const MACHINE_IDS: string[];
export function machineSvg(id: string): string;
