/** Bilim kartalari: albom va ota-ona oynasi uchun alohida bo'lak bo'lib yuklanadi. */
import type { GameId } from '@/content/games';
import type { Sticker } from './types';

export type { Sticker } from './types';

const LOADERS: Record<GameId, () => Promise<{ default: Sticker[] }>> = {
  rocket: () => import('./rocket'),
  passport: () => import('./passport'),
  hello: () => import('./hello'),
  dino: () => import('./dino'),
  xray: () => import('./xray'),
  rescue: () => import('./rescue'),
  build: () => import('./build'),
  time: () => import('./time'),
  robot: () => import('./robot'),
  animals: () => import('./animals'),
  weather: () => import('./weather'),
  music: () => import('./music'),
};

const cache = new Map<GameId, Sticker[]>();

export async function loadStickers(game: GameId): Promise<Sticker[]> {
  const hit = cache.get(game);
  if (hit) return hit;
  const list = (await LOADERS[game]()).default;
  cache.set(game, list);
  return list;
}

export async function loadAllStickers(): Promise<Map<string, Sticker>> {
  const games = Object.keys(LOADERS) as GameId[];
  const lists = await Promise.all(games.map(loadStickers));
  const m = new Map<string, Sticker>();
  for (const l of lists) for (const s of l) m.set(s.id, s);
  return m;
}
