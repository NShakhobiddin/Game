// Mashinalar oroli: yo'l belgilari va gaz xizmati mashinasi.
import { body } from './lib/emoji.mjs';

const svg = (inner, vb = '0 0 100 100') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${inner}</svg>`;
const BLUE = '#1E6FD9';
const RED = '#E23B2E';
const INK = '#1F2430';

/** Odamcha: bosh, tana, qo'l va oyoqlar (yo'l belgilari uchun) */
const walker = (x, y, s, color = INK) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round">
<circle cx="2" cy="-17" r="4.200" fill="${color}" stroke="none"/>
<path d="M1-11-1 4" stroke-width="6"/><path d="M-1 4-8 17M-1 4 7 16" stroke-width="4.600"/><path d="M1-8-8-1M1-8 9-3" stroke-width="3.600"/></g>`;

const triangle = (inner) => svg(`<path d="M50 12 92 86H8z" fill="${RED}" stroke="${RED}" stroke-width="10" stroke-linejoin="round"/><path d="M50 25 82 81H18z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${inner}`);

const zebra = svg(`<rect x="5" y="5" width="90" height="90" rx="12" fill="${BLUE}"/>
<path d="M50 17 86 82H14z" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
<path d="M27 79h9M40 79h9M53 79h9M66 79h9" stroke="${INK}" stroke-width="5"/>${walker(50, 56, 1.05)}`);

const toxtash = svg(`<circle cx="50" cy="50" r="45" fill="${RED}"/><circle cx="50" cy="50" r="34" fill="${BLUE}"/>
<path d="M27 27 73 73M73 27 27 73" stroke="${RED}" stroke-width="10"/>`);

const bolalar = triangle(`${walker(41, 62, 0.86)}${walker(61, 66, 0.66)}`);

const svbelgi = triangle(`<rect x="41" y="38" width="18" height="40" rx="5" fill="${INK}"/>
<circle cx="50" cy="46" r="4.600" fill="#F0443A"/><circle cx="50" cy="58" r="4.600" fill="#FFC83D"/><circle cx="50" cy="70" r="4.600" fill="#3BC46B"/>`);

const velo = svg(`<circle cx="50" cy="50" r="45" fill="${BLUE}"/>
<g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
<circle cx="30" cy="60" r="13"/><circle cx="70" cy="60" r="13"/>
<path d="M30 60 42 38h20l8 22M42 38l10 22h-22M62 38l-3-8h8M38 32h9"/></g>`);

// Gaz xizmati mashinasi: sariq furgon, ko'k yo'l va ko'k alanga
const flame = body('fire').replaceAll(/#ff6723/gi, '#1C8FD6').replaceAll(/#ffb02e/gi, '#8FD3FF');
const gaz = svg(`<path d="M2 11.500A3.500 3.500 0 0 1 5.500 8H20l7.500 6.500H28a2 2 0 0 1 2 2V23a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" fill="#FFC83D"/>
<path d="M2 18.500h28V21H2z" fill="#1C8FD6"/>
<path d="M19.500 10h.600l5 4.500h-5.600z" fill="#26C9FC"/>
<circle cx="11.500" cy="13.600" r="4.300" fill="#fff"/><g transform="translate(8 10.100) scale(0.22)">${flame}</g>
<circle cx="8.500" cy="24" r="3.600" fill="#321B41"/><circle cx="8.500" cy="24" r="1.500" fill="#D3D3D3"/>
<circle cx="23.500" cy="24" r="3.600" fill="#321B41"/><circle cx="23.500" cy="24" r="1.500" fill="#D3D3D3"/>
<path d="M28 15.500h2v2h-2z" fill="#F92F60"/>`, '0 0 32 32');

const svetofor = svg(`<rect x="44" y="70" width="12" height="26" rx="3" fill="#6B7280"/><rect x="28" y="4" width="44" height="74" rx="12" fill="${INK}"/>
<circle cx="50" cy="19" r="9" fill="#F0443A"/><circle cx="50" cy="41" r="9" fill="#FFC83D"/><circle cx="50" cy="63" r="9" fill="#3BC46B"/>
<circle cx="47" cy="16" r="3" fill="#fff" opacity=".35"/><circle cx="47" cy="38" r="3" fill="#fff" opacity=".35"/><circle cx="47" cy="60" r="3" fill="#fff" opacity=".35"/>`);

export default {
  'rescue/svetofor': svetofor,
  'rescue/zebra': zebra,
  'rescue/toxtash': toxtash,
  'rescue/bolalar': bolalar,
  'rescue/svbelgi': svbelgi,
  'rescue/velo': velo,
  'rescue/gaz': gaz,
};
