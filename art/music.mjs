// Musiqa oroli: o'zbek milliy cholg'ulari (emoji to'plamida yo'q) va oilalar belgilari.
const WOOD = '#C98A4B';
const DARK = '#8A5A2B';
const LIGHT = '#E8B872';
const SKIN = '#F6E7C8';
const STR = '#FFF6E0';
const BRASS = '#F2B632';
const BRASS_D = '#C98A12';
const svg = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${inner}</svg>`;
const tilt = (deg, inner, k = 1) => svg(`<g transform="rotate(${deg} 50 50) translate(50 50) scale(${k}) translate(-50 -50)">${inner}</g>`);

// Dutor: nok shaklidagi kosa, uzun dasta, ikkita tor
const dutor = tilt(40, `
<rect x="46.500" y="-8" width="7" height="12" rx="2.500" fill="${DARK}"/>
<rect x="38.500" y="-6" width="9" height="3.200" rx="1.600" fill="${DARK}"/><rect x="52.500" y="-1.500" width="9" height="3.200" rx="1.600" fill="${DARK}"/>
<rect x="47.300" y="2" width="5.400" height="56" rx="2" fill="${WOOD}"/>
<path d="M47.300 12h5.400M47.300 22h5.400M47.300 32h5.400M47.300 42h5.400" stroke="${DARK}" stroke-width="1.100"/>
<path d="M50 50c-9 0-18 11-18 27 0 16 8 27 18 27s18-11 18-27c0-16-9-27-18-27z" fill="${WOOD}"/>
<path d="M50 56c-6.500 0-13 9-13 21.500S43 98 50 98s13-8 13-20.500S56.500 56 50 56z" fill="${LIGHT}"/>
<circle cx="50" cy="70" r="1.400" fill="${DARK}"/><circle cx="45.500" cy="74" r="1.200" fill="${DARK}"/><circle cx="54.500" cy="74" r="1.200" fill="${DARK}"/><circle cx="50" cy="78" r="1.200" fill="${DARK}"/>
<rect x="44" y="89" width="12" height="2.600" rx="1.300" fill="${DARK}"/>
<path d="M49-3v93M51-3v93" stroke="${STR}" stroke-width=".8"/>`);

// Rubob: teri qoplangan kichik kosa, "shox"lar, orqaga egilgan bosh
const rubob = tilt(40, `
<path d="M46.500-2c0-6 9-8 12-3l-3 2.500c-1.500-2-4-1.500-4 .500V8h-5z" fill="${DARK}"/>
<rect x="38" y="0" width="9" height="3" rx="1.500" fill="${DARK}"/><rect x="38" y="5.500" width="9" height="3" rx="1.500" fill="${DARK}"/><rect x="53" y="3" width="9" height="3" rx="1.500" fill="${DARK}"/>
<rect x="46.800" y="6" width="6.400" height="52" rx="2" fill="${DARK}"/>
<path d="M47 20h6M47 30h6M47 40h6" stroke="${LIGHT}" stroke-width="1.100"/>
<path d="M46.800 52 34 58l8 6zM53.200 52 66 58l-8 6z" fill="${WOOD}"/>
<ellipse cx="50" cy="79" rx="17" ry="21" fill="${WOOD}"/>
<ellipse cx="50" cy="80" rx="12.500" ry="16" fill="${SKIN}"/>
<rect x="44" y="86" width="12" height="2.600" rx="1.300" fill="${DARK}"/>
<path d="M48.500 2v85M50 2v85M51.500 2v85" stroke="${STR}" stroke-width=".7"/>`);

// G'ijjak: dumaloq kosa, uzun dasta, pastida tayanch va kamon
const gijjak = svg(`<g transform="rotate(18 50 50)">
<rect x="47" y="2" width="6" height="12" rx="2.500" fill="${DARK}"/>
<rect x="39" y="4" width="9" height="3" rx="1.500" fill="${DARK}"/><rect x="52" y="8" width="9" height="3" rx="1.500" fill="${DARK}"/>
<rect x="47.600" y="10" width="4.800" height="50" rx="2" fill="${WOOD}"/>
<rect x="49" y="78" width="2" height="19" rx="1" fill="#8D96A3"/>
<circle cx="50" cy="68" r="15.500" fill="${WOOD}"/><circle cx="50" cy="68" r="11.500" fill="${SKIN}"/>
<rect x="45" y="71" width="10" height="2.400" rx="1.200" fill="${DARK}"/>
<path d="M49 6v74M51 6v74" stroke="${STR}" stroke-width=".7"/></g>
<path d="M12 84 92 56" stroke="${DARK}" stroke-width="2.600" stroke-linecap="round"/><path d="M14 87.500 91 59.500" stroke="#EDE7DA" stroke-width="1.500" stroke-linecap="round"/>
<rect x="9" y="82" width="8" height="6" rx="2" transform="rotate(-19 13 85)" fill="${DARK}"/>`);

// Chang: trapetsiya quti, ko'p torlar va ikkita cho'p
const strings = Array.from({ length: 9 }, (_, i) => {
  const y = 34 + i * 4.600;
  const k = (y - 28) / 48;
  return `<path d="M${(22 - 16 * k).toFixed(1)} ${y}H${(78 + 16 * k).toFixed(1)}" stroke="${STR}" stroke-width=".9"/>`;
}).join('');
const chang = svg(`<path d="M22 26h56l18 52H4z" fill="${DARK}" stroke="${DARK}" stroke-width="4" stroke-linejoin="round"/>
<path d="M24 29h52l16 46H8z" fill="${LIGHT}"/>
<circle cx="33" cy="55" r="6" fill="${DARK}"/><circle cx="33" cy="55" r="3" fill="${LIGHT}"/><circle cx="67" cy="55" r="6" fill="${DARK}"/><circle cx="67" cy="55" r="3" fill="${LIGHT}"/>
${strings}
<path d="M50 32v42" stroke="${DARK}" stroke-width="2.200"/>
<path d="M30 96 44 60q1-4 5-3" fill="none" stroke="#5B3A1A" stroke-width="2.400" stroke-linecap="round"/><path d="M70 96 56 60q-1-4-5-3" fill="none" stroke="#5B3A1A" stroke-width="2.400" stroke-linecap="round"/>`);

// Nay: yog'och naycha, teshiklari va halqalari bilan
const nay = tilt(-32, `<rect x="2" y="44.500" width="96" height="11" rx="5.500" fill="${WOOD}"/>
<rect x="2" y="44.500" width="96" height="4" rx="2" fill="${LIGHT}" opacity=".7"/>
<rect x="6" y="44" width="5" height="12" rx="1.500" fill="${BRASS}"/><rect x="34" y="44" width="4" height="12" rx="1.500" fill="${BRASS}"/><rect x="89" y="44" width="5" height="12" rx="1.500" fill="${BRASS}"/>
<ellipse cx="20" cy="50" rx="3.200" ry="2.400" fill="#4A2E12"/>
${[46, 54, 62, 70, 78, 86].map((x) => `<circle cx="${x - 2}" cy="50" r="2" fill="#4A2E12"/>`).join('')}`);

// Surnay: kengayib boruvchi yog'och karnaycha, ustida til (pishchak) va halqa
const surnay = tilt(32, `<rect x="48.800" y="0" width="2.400" height="9" rx="1" fill="${LIGHT}"/>
<ellipse cx="50" cy="10" rx="7" ry="2.600" fill="${BRASS}"/>
<path d="M46.500 12h7l4.500 56c7 6 12 14 16 26H26c4-12 9-20 16-26z" fill="${WOOD}"/>
<path d="M46.500 12h2.500l-2 56c-5 6-9 14-12 26h-9c4-12 9-20 16-26z" fill="${LIGHT}" opacity=".6"/>
<path d="M26 94h48" stroke="${DARK}" stroke-width="3.400" stroke-linecap="round"/>
<path d="M45 22h10M44.400 30h11.200" stroke="${BRASS}" stroke-width="2.200"/>
${[38, 45, 52, 59, 66].map((y) => `<circle cx="50.500" cy="${y}" r="1.900" fill="#4A2E12"/>`).join('')}`, 0.86);

// Karnay: juda uzun mis karnay, keng og'zi bilan
const karnay = tilt(38, `<path d="M48.600-14h2.800V70h-2.800z" fill="${BRASS}"/>
<rect x="47.400" y="-17" width="5.200" height="5" rx="2" fill="${BRASS_D}"/>
<ellipse cx="50" cy="14" rx="3.600" ry="2.200" fill="${BRASS_D}"/><ellipse cx="50" cy="42" rx="4" ry="2.400" fill="${BRASS_D}"/>
<path d="M48 66h4c0 18 8 30 22 40H26c14-10 22-22 22-40z" fill="${BRASS}"/>
<path d="M48 66h1.500c-1 18-6 30-16 40H26c14-10 22-22 22-40z" fill="#FFD873"/>
<path d="M26 106h48" stroke="${BRASS_D}" stroke-width="4" stroke-linecap="round"/>`, 0.74);

// Doira: yog'och gardish, teri va ichidagi halqachalar
const rings = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2;
  return `<circle cx="${(50 + 31.500 * Math.cos(a)).toFixed(1)}" cy="${(50 + 31.500 * Math.sin(a)).toFixed(1)}" r="3" fill="none" stroke="#B8C0CC" stroke-width="1.300"/>`;
}).join('');
const doira = svg(`<circle cx="50" cy="50" r="45" fill="${DARK}"/><circle cx="50" cy="50" r="40" fill="${WOOD}"/>
<circle cx="50" cy="50" r="35.500" fill="${SKIN}"/><circle cx="50" cy="50" r="35.500" fill="none" stroke="#E5D2A8" stroke-width="2"/>
${rings}
<path d="M30 36c6-9 18-13 29-9" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`);

// Oilalar belgilari
const torli = svg(`<rect x="8" y="8" width="84" height="84" rx="20" fill="#FBE3C2"/>
<path d="M30 16v68M50 16v68M70 16v68" stroke="${DARK}" stroke-width="2.400"/>
<path d="M50 30c8 8-8 12 0 20s-8 12 0 20" fill="none" stroke="#E8503A" stroke-width="3.400" stroke-linecap="round"/>`);
const zarbli = svg(`<rect x="8" y="8" width="84" height="84" rx="20" fill="#FBE3C2"/>
<path d="M24 76 68 28M76 76 32 28" stroke="${DARK}" stroke-width="5" stroke-linecap="round"/>
<circle cx="70" cy="26" r="6" fill="${WOOD}"/><circle cx="30" cy="26" r="6" fill="${WOOD}"/>`);

export default {
  'music/dutor': dutor,
  'music/rubob': rubob,
  'music/gijjak': gijjak,
  'music/chang': chang,
  'music/nay': nay,
  'music/surnay': surnay,
  'music/karnay': karnay,
  'music/doira': doira,
  'music/torli': torli,
  'music/zarbli': zarbli,
};
