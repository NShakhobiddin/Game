// Tana oroli: rentgen sub'yektlarining tashqi va ichki ko'rinishi, a'zo rasmlari.
import { inSvg, ORGANS, outSvg, SUBJECT_IDS } from './lib/bodies.mjs';

const out = {};
for (const id of SUBJECT_IDS) {
  out[`xray/${id}`] = outSvg(id);
  out[`xray/${id}-x`] = inSvg(id);
}
for (const [id, svg] of Object.entries(ORGANS)) out[`xray/${id}`] = svg;
export default out;
