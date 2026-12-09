// Tarix oroli: piramida va allomalar (uslublashtirilgan: salla kiygan qahramon va kasb belgisi).
import { withBadge } from './lib/emoji.mjs';

const piramida = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
<circle cx="150" cy="52" r="24" fill="#FFC844"/>
<path d="M0 160h200v26a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8z" fill="#E9C27C"/>
<path d="M92 34 20 160h144z" fill="#E7B25A"/><path d="M92 34 164 160h-52z" fill="#C98F3A"/>
<path d="M150 96 108 160h84z" fill="#EDC273"/><path d="M150 96l42 64h-28z" fill="#D29B45"/>
<path d="M58 110h38M46 132h56M34 154h72" stroke="#C98F3A" stroke-width="4" stroke-linecap="round" opacity=".55"/>
</svg>`;

export default {
  'time/piramida': piramida,
  'time/xorazmiy': withBadge('man-wearing-turban', 'abacus'),
  'time/sino': withBadge('man-wearing-turban', 'herb'),
  'time/ulugbek': withBadge('man-wearing-turban', 'star'),
};
