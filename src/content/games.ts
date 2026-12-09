/** O'yinlar (orollar) ro'yxati: yengil ma'lumot, asosiy to'plamga kiradi. */

export const SKILLS = ['xotira', 'mantiq', 'diqqat', 'til', 'sanash', 'motorika', 'dunyoqarash'] as const;
export type Skill = (typeof SKILLS)[number];

export const SKILL_TITLES: Record<Skill, string> = {
  xotira: 'Xotira',
  mantiq: 'Mantiq',
  diqqat: 'Diqqat',
  til: 'Til',
  sanash: 'Sanash',
  motorika: 'Qoʻl harakati',
  dunyoqarash: 'Dunyoqarash',
};

export const GAME_IDS = [
  'rocket', 'passport', 'hello', 'dino', 'xray', 'rescue',
  'build', 'time', 'robot', 'animals', 'weather', 'music',
] as const;
export type GameId = (typeof GAME_IDS)[number];

export interface GameMeta {
  id: GameId;
  /** Stiker ID'lari uchun qisqa prefiks */
  key: string;
  title: string;
  island: string;
  /** Xaritadagi qisqa nom */
  short: string;
  /** Rasm ID (Pic komponenti uchun) */
  icon: string;
  /** Orol rangi (asosiy va to'q soyasi) */
  color: string;
  dark: string;
  stickers: number;
  skills: Skill[];
}

export const GAMES: readonly GameMeta[] = [
  { id: 'rocket', short: 'Koinot', key: 'ro', title: 'Raketa ustaxonasi', island: 'Koinot oroli', icon: 'fe:rocket', color: '#5B6CF0', dark: '#3A47B8', stickers: 10, skills: ['sanash', 'mantiq', 'motorika', 'dunyoqarash'] },
  { id: 'passport', short: 'Bayroqlar', key: 'pa', title: 'Dunyo pasporti', island: 'Bayroqlar oroli', icon: 'fe:globe-showing-europe-africa', color: '#2FA36B', dark: '#1F7A4E', stickers: 16, skills: ['xotira', 'diqqat', 'dunyoqarash'] },
  { id: 'hello', short: 'Tillar', key: 'he', title: 'Salom, dunyo!', island: 'Tillar oroli', icon: 'fe:waving-hand', color: '#F06C9B', dark: '#C2447A', stickers: 18, skills: ['til', 'xotira', 'diqqat'] },
  { id: 'dino', short: 'Dinozavrlar', key: 'di', title: 'Kichik paleontolog', island: 'Dinozavrlar oroli', icon: 'fe:t-rex', color: '#8BB83F', dark: '#5F8A22', stickers: 8, skills: ['motorika', 'diqqat', 'mantiq', 'dunyoqarash'] },
  { id: 'xray', short: 'Tana', key: 'xr', title: 'Rentgen koʻzoynak', island: 'Tana oroli', icon: 'fe:anatomical-heart', color: '#EF6A5B', dark: '#C0463A', stickers: 12, skills: ['dunyoqarash', 'diqqat', 'motorika'] },
  { id: 'rescue', short: 'Mashinalar', key: 're', title: 'Shahar qutqaruvchilari', island: 'Mashinalar oroli', icon: 'fe:fire-engine', color: '#E8503A', dark: '#B5331F', stickers: 10, skills: ['xotira', 'diqqat', 'dunyoqarash'] },
  { id: 'build', short: 'Texnika', key: 'bu', title: 'Qurilish maydoni', island: 'Texnika oroli', icon: 'fe:building-construction', color: '#F2A22C', dark: '#C27A0C', stickers: 10, skills: ['mantiq', 'motorika', 'dunyoqarash'] },
  { id: 'time', short: 'Tarix', key: 'ti', title: 'Vaqt mashinasi', island: 'Tarix oroli', icon: 'fe:hourglass-not-done', color: '#B5793C', dark: '#8A5622', stickers: 10, skills: ['diqqat', 'mantiq', 'sanash', 'dunyoqarash'] },
  { id: 'robot', short: 'Kodlash', key: 'rb', title: 'Robotni uyiga olib bor', island: 'Kodlash oroli', icon: 'fe:robot', color: '#7B5BE0', dark: '#573BB3', stickers: 4, skills: ['mantiq', 'diqqat', 'sanash'] },
  { id: 'animals', short: 'Hayvonlar', key: 'an', title: 'Kim qayerda yashaydi?', island: 'Hayvonlar oroli', icon: 'fe:lion', color: '#E39B2D', dark: '#B5730F', stickers: 18, skills: ['mantiq', 'xotira', 'til', 'dunyoqarash'] },
  { id: 'weather', short: 'Tabiat', key: 'we', title: 'Ob-havo sehrgari', island: 'Tabiat oroli', icon: 'fe:sun-behind-rain-cloud', color: '#3FA9E0', dark: '#1F7FB3', stickers: 10, skills: ['mantiq', 'dunyoqarash'] },
  { id: 'music', short: 'Musiqa', key: 'mu', title: 'Cholgʻular orkestri', island: 'Musiqa oroli', icon: 'fe:drum', color: '#D9569B', dark: '#A93474', stickers: 12, skills: ['xotira', 'diqqat', 'sanash', 'dunyoqarash'] },
];

export const TOTAL_STICKERS = GAMES.reduce((n, g) => n + g.stickers, 0);

const BY_ID = new Map(GAMES.map((g) => [g.id, g]));
export function gameMeta(id: GameId): GameMeta {
  return BY_ID.get(id)!;
}
export function gameOfSticker(stickerId: string): GameMeta | undefined {
  const key = stickerId.split('.')[0];
  return GAMES.find((g) => g.key === key);
}

/** Ro'yxatdan o'tishdagi "Nimani yaxshi ko'rasan?" rasmlari */
export interface Interest {
  id: string;
  icon: string;
  games: GameId[];
}
export const INTERESTS: readonly Interest[] = [
  { id: 'koinot', icon: 'fe:rocket', games: ['rocket'] },
  { id: 'hayvon', icon: 'fe:lion', games: ['animals'] },
  { id: 'dino', icon: 'fe:t-rex', games: ['dino'] },
  { id: 'mashina', icon: 'fe:fire-engine', games: ['rescue'] },
  { id: 'qurilish', icon: 'fe:building-construction', games: ['build'] },
  { id: 'musiqa', icon: 'fe:drum', games: ['music'] },
  { id: 'dunyo', icon: 'fe:globe-showing-europe-africa', games: ['passport', 'hello'] },
  { id: 'robot', icon: 'fe:robot', games: ['robot'] },
];

/** Profil avatarlari */
export const AVATARS = ['fe:lion', 'fe:cat-face', 'fe:dog-face', 'fe:rabbit-face', 'fe:fox', 'fe:bear', 'fe:panda', 'fe:owl'] as const;
