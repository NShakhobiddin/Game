// Qurilish mashinalari: oddiy yassi uslub, har birida bitta harakatlanuvchi qism (`mc-part`).
// O'yin shu chizmalarni sahnaga to'g'ridan-to'g'ri qo'yadi va qismni CSS bilan qimirlatadi.

export const VB = '0 0 240 150';
const TYRE = '#2B2F3A';
const HUB = '#C9CFDA';
const HUB2 = '#7A8394';
const GLASS = '#BFE6FF';
const SHINE = '#E8F7FF';
const STEEL = '#8A93A6';
const STEEL_D = '#5B6472';
const STEEL_L = '#C9CFDA';
const YELLOW = '#FFC02E';
const YELLOW_D = '#E09A00';

const wheel = (cx, cy = 126, r = 16) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${TYRE}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.5}" fill="${HUB}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.18}" fill="${HUB2}"/>`;

const track = (x, y, w, h) => {
  const r = h / 2;
  const n = Math.max(3, Math.round(w / (h * 0.95)));
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${TYRE}"/>`;
  for (let i = 0; i < n; i++) {
    const cx = x + r + (i * (w - h)) / (n - 1);
    s += `<circle cx="${cx}" cy="${y + r}" r="${r * 0.56}" fill="${HUB2}"/><circle cx="${cx}" cy="${y + r}" r="${r * 0.2}" fill="${TYRE}"/>`;
  }
  return s;
};

/** Yuk mashinasi kabinasi (o'ngga qaragan): x..x+56, y 57..110 */
const cab = (x, c, d) =>
  `<path d="M${x} 110V66q0-9 9-9h22q7 0 10 6l11 21q4 2 4 8v18z" fill="${c}"/>` +
  `<path d="M${x + 9} 65h19q4 0 6 4l8 16H${x + 9}z" fill="${GLASS}"/>` +
  `<path d="M${x + 13} 69h8l-6 12h-2z" fill="${SHINE}"/>` +
  `<rect x="${x}" y="96" width="56" height="5" fill="${d}"/>` +
  `<rect x="${x + 46}" y="88" width="9" height="6" rx="2" fill="#FFE27A"/>` +
  `<rect x="${x + 50}" y="104" width="10" height="7" rx="2" fill="${STEEL_D}"/>`;

const chassis = (x = 18, w = 198) => `<rect x="${x}" y="104" width="${w}" height="11" rx="4" fill="#3E4554"/>`;

/** Qismni aylanish markaziga joylash: ichidagi `mc-part` (0,0) atrofida aylanadi */
const pivot = (x, y, inner) => `<g transform="translate(${x} ${y})"><g class="mc-part">${inner}</g></g>`;

// --- Ekskavator ---
const exc =
  track(26, 114, 112, 28) +
  `<rect x="62" y="104" width="40" height="12" fill="${STEEL_D}"/>` +
  `<rect x="30" y="64" width="104" height="44" rx="9" fill="${YELLOW}"/>` +
  `<rect x="26" y="76" width="18" height="32" rx="6" fill="${YELLOW_D}"/>` +
  `<path d="M52 74v18M60 74v18M68 74v18" stroke="${YELLOW_D}" stroke-width="4" stroke-linecap="round"/>` +
  `<rect x="88" y="42" width="46" height="64" rx="8" fill="${YELLOW_D}"/>` +
  `<rect x="95" y="49" width="33" height="30" rx="5" fill="${GLASS}"/><path d="M100 53h9l-7 22h-3z" fill="${SHINE}"/>` +
  pivot(
    124,
    86,
    `<path d="M12-2 30-30M52-44 66-12" stroke="${STEEL_L}" stroke-width="5" stroke-linecap="round"/>` +
      `<path d="M0 0 48-52" stroke="${YELLOW}" stroke-width="15" stroke-linecap="round"/>` +
      `<path d="M48-52 76 12" stroke="${YELLOW}" stroke-width="11" stroke-linecap="round"/>` +
      `<circle r="6" fill="${STEEL_D}"/><circle cx="48" cy="-52" r="6" fill="${STEEL_D}"/>` +
      `<path d="M62 8h30l-3 20q-13 12-27-6z" fill="${STEEL_D}"/><path d="M62 22l-7 9h10zM72 30l-4 10 10-3z" fill="${STEEL}"/>` +
      `<circle cx="76" cy="12" r="4.500" fill="${STEEL_L}"/>`,
  );

// --- Samosval ---
const dump =
  chassis() +
  `<path d="M96 106 116 84" stroke="${STEEL_L}" stroke-width="6" stroke-linecap="round"/>` +
  wheel(52) +
  wheel(88) +
  wheel(186) +
  cab(160, '#FF8A1F', '#D96A00') +
  pivot(
    30,
    106,
    `<path d="M4-44q54-32 108 0z" fill="#9B6A47"/>` +
      `<path d="M-6-44H116V-54H128V-46H122V0H0Q-6 0-6-6z" fill="#2F8F9D"/>` +
      `<rect x="-6" y="-46" width="124" height="6" rx="3" fill="#25747F"/>` +
      `<path d="M22-34v26M56-34v26M90-34v26" stroke="#25747F" stroke-width="6" stroke-linecap="round"/>`,
  );

// --- Buldozer ---
const dozer =
  track(40, 112, 124, 30) +
  `<rect x="128" y="44" width="7" height="28" rx="2" fill="${STEEL_D}"/><rect x="125" y="41" width="13" height="6" rx="2" fill="${STEEL_D}"/>` +
  `<rect x="52" y="76" width="106" height="38" rx="7" fill="#FFB300"/>` +
  `<rect x="110" y="66" width="52" height="34" rx="7" fill="#FFB300"/>` +
  `<path d="M146 74v18M153 74v18" stroke="#C98600" stroke-width="4" stroke-linecap="round"/>` +
  `<rect x="58" y="36" width="52" height="50" rx="8" fill="${YELLOW_D}"/>` +
  `<rect x="65" y="43" width="38" height="27" rx="5" fill="${GLASS}"/><path d="M70 47h9l-6 19h-3z" fill="${SHINE}"/>` +
  pivot(
    118,
    120,
    `<path d="M0 0 66 2" stroke="${STEEL_D}" stroke-width="9" stroke-linecap="round"/>` +
      `<path d="M74-38q-16 31 0 62h9q-10-31 0-62z" fill="${STEEL}"/>` +
      `<path d="M77-32q-8 25 0 50" stroke="${STEEL_L}" stroke-width="3" fill="none" stroke-linecap="round"/>` +
      `<rect x="71" y="20" width="14" height="5" rx="2" fill="${STEEL_D}"/>`,
  );

// --- Betonqorgich ---
const DRUM = 'M-56-10l30-18h40q24 0 26 28q-2 28-26 28h-40l-30-18z';
let stripes = '';
for (let i = -3; i < 6; i++) stripes += `<path d="M${-70 + i * 24} 30l16-60h10l-16 60z"/>`;
const mixer =
  chassis() +
  `<path d="M46 106 38 74M132 106V92" stroke="${STEEL_D}" stroke-width="7" stroke-linecap="round"/>` +
  `<path d="M34 72 14 108" stroke="${STEEL}" stroke-width="8" stroke-linecap="round"/>` +
  wheel(52) +
  wheel(88) +
  wheel(186) +
  cab(160, '#E5484D', '#B8323A') +
  `<g transform="translate(96 68) rotate(12) scale(1.14)"><clipPath id="mc-drum"><path d="${DRUM}"/></clipPath>` +
  `<path d="${DRUM}" fill="#F4F6FA"/><g clip-path="url(#mc-drum)" fill="#3B82F6"><g class="mc-part">${stripes}</g></g>` +
  `<path d="M-56-10v20" stroke="${STEEL_D}" stroke-width="7" stroke-linecap="round"/>` +
  `<path d="M-72-26h18l-5 14h-8z" fill="${STEEL_D}"/></g>`;

// --- Kran ---
const crane =
  `<rect x="16" y="100" width="210" height="15" rx="5" fill="#2563EB"/>` +
  wheel(44, 126, 15) +
  wheel(78, 126, 15) +
  wheel(160, 126, 15) +
  wheel(194, 126, 15) +
  cab(170, '#3B82F6', '#2563EB') +
  `<rect x="42" y="78" width="18" height="24" rx="5" fill="${STEEL_D}"/>` +
  `<rect x="52" y="72" width="72" height="30" rx="7" fill="#3B82F6"/>` +
  `<rect x="94" y="56" width="32" height="38" rx="6" fill="#2563EB"/><rect x="99" y="61" width="22" height="17" rx="4" fill="${GLASS}"/>` +
  pivot(
    70,
    80,
    `<path d="M26 12 44-18" stroke="${STEEL_L}" stroke-width="6" stroke-linecap="round"/>` +
      `<path d="M158-66V-26" stroke="${STEEL_D}" stroke-width="2.500"/>` +
      `<path d="M0 0 158-66" stroke="${YELLOW}" stroke-width="13" stroke-linecap="round"/>` +
      `<path d="M72-30 158-66" stroke="#FFD866" stroke-width="7" stroke-linecap="round"/>` +
      `<circle r="6" fill="${STEEL_D}"/><circle cx="158" cy="-66" r="5" fill="${STEEL_D}"/>` +
      `<rect x="152" y="-28" width="12" height="10" rx="3" fill="#E5484D"/>` +
      `<path d="M158-18v5q0 7-7 6" stroke="${STEEL_D}" stroke-width="3.500" fill="none" stroke-linecap="round"/>`,
  );

// --- Katok ---
const roller =
  `<path d="M140 90h30q8 0 8 8v20" stroke="#238A4C" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<rect x="56" y="40" width="5" height="44" fill="#238A4C"/><rect x="104" y="40" width="5" height="44" fill="#238A4C"/>` +
  `<rect x="61" y="44" width="43" height="32" fill="${GLASS}" opacity=".75"/>` +
  `<rect x="78" y="27" width="11" height="8" rx="3" fill="#FF8A1F"/>` +
  `<rect x="48" y="33" width="70" height="8" rx="4" fill="#238A4C"/>` +
  `<rect x="36" y="78" width="114" height="32" rx="10" fill="#35B86B"/>` +
  `<rect x="36" y="96" width="114" height="5" fill="#238A4C"/>` +
  `<path d="M120 84v8M128 84v8M136 84v8" stroke="#238A4C" stroke-width="4" stroke-linecap="round"/>` +
  wheel(62, 118, 24) +
  pivot(
    176,
    118,
    `<circle r="24" fill="${STEEL}"/><circle r="22" fill="none" stroke="${STEEL_D}" stroke-width="4"/>` +
      `<path d="M-15 0h30M0-15v30" stroke="${STEEL_L}" stroke-width="4" stroke-linecap="round"/><circle r="6" fill="${STEEL_D}"/>`,
  );

// --- Yuk mashinasi ---
const truck =
  chassis() +
  wheel(52) +
  wheel(88) +
  wheel(186) +
  cab(160, '#3B82F6', '#2563EB') +
  `<g class="mc-part"><rect x="22" y="44" width="132" height="62" rx="7" fill="#F4F1EA"/>` +
  `<rect x="22" y="78" width="132" height="11" fill="#3B82F6"/>` +
  `<path d="M56 50v24M88 50v24M120 50v24" stroke="#DDD8CC" stroke-width="3" stroke-linecap="round"/>` +
  `<rect x="22" y="100" width="132" height="6" fill="#DDD8CC"/></g>`;

export const MACHINES = {
  exc: { name: 'Ekskavator', svg: exc },
  dump: { name: 'Samosval', svg: dump },
  dozer: { name: 'Buldozer', svg: dozer },
  mixer: { name: 'Betonqorgich', svg: mixer },
  crane: { name: 'Kran', svg: crane },
  roller: { name: 'Katok', svg: roller },
  truck: { name: 'Yuk mashinasi', svg: truck },
};
export const MACHINE_IDS = Object.keys(MACHINES);
export const machineSvg = (id) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB}">${MACHINES[id].svg}</svg>`;
