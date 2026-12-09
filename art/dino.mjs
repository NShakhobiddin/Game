// Dinozavrlar oroli: tirik ko'rinish va yig'ilgan skelet.
import { boneSvg, DINO_IDS, dinoSvg } from './lib/dinos.mjs';

const out = {};
for (const id of DINO_IDS) {
  out[`dino/${id}`] = dinoSvg(id);
  out[`dino/${id}-s`] = boneSvg(id);
}
export default out;
