// Bayroqlar oroli: 16 ta bayroqning tayyor rasmlari.
import { FLAG_IDS, flagSvg } from './lib/flags.mjs';

const out = {};
for (const id of FLAG_IDS) out[`flags/${id}`] = flagSvg(id);
// Eyfel minorasi (emoji to'plamida yo'q)
out['passport/eyfel'] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<path d="M48.500 3h3l3.500 27h-10z" fill="#8D7B68"/><rect x="41" y="30" width="18" height="4.500" rx="1.500" fill="#6E5E4E"/>
<path d="M43.500 34.500h13l5.500 25h-24z" fill="#8D7B68"/><rect x="33" y="59.500" width="34" height="5" rx="1.500" fill="#6E5E4E"/>
<path d="M36 64.500h28c2 14 6 23 14 32H65c-2-12-7-20-15-20s-13 8-15 20H22c8-9 12-18 14-32z" fill="#8D7B68"/>
<path d="M46 34.500 50 59.500 54 34.500M41 64.500l9 12 9-12M39 42h22M38 51h24" fill="none" stroke="#6E5E4E" stroke-width="1.600"/>
<rect x="18" y="94" width="64" height="3.500" rx="1.700" fill="#9BD3AE"/></svg>`;
export default out;
