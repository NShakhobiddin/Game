// Texnika oroli: qurilish mashinalari.
import { MACHINE_IDS, machineSvg } from './lib/machines.mjs';

const out = {};
for (const id of MACHINE_IDS) out[`build/${id}`] = machineSvg(id);
export default out;
