/** O'yinlar ro'yxati: har biri alohida bo'lak (chunk) bo'lib, faqat ochilganda yuklanadi. */
import type { GameId } from '@/content/games';
import type { GameDef } from '@/ui/game';

export const GAME_LOADERS: Record<GameId, () => Promise<{ default: GameDef }>> = {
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
