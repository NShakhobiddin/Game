import type { GameState, Level } from './types';

export const LEVEL_TITLES = ['Oson', 'Oʻrta', 'Qiyin'] as const;

/** Boshlang'ich bosqich yoshga qarab: 4 yosh: Oson, 5–6: O'rta, 7–8: Qiyin. */
export function startLevel(age: number): Level {
  if (age <= 4) return 0;
  if (age <= 6) return 1;
  return 2;
}

export function newGameState(age: number): GameState {
  return { lvl: startLevel(age), up: 0, down: 0, plays: 0, last: -1 };
}

/**
 * Moslashuv: ketma-ket 3 ta "birinchi urinishda to'g'ri" bo'lsa, bosqich ko'tariladi,
 * ketma-ket 2 ta xato bo'lsa, pasayadi.
 */
export function applyAnswer(s: GameState, firstTry: boolean): GameState {
  let { lvl, up, down } = s;
  if (firstTry) {
    up += 1;
    down = 0;
    if (up >= 3) {
      up = 0;
      if (lvl < 2) lvl = (lvl + 1) as Level;
    }
  } else {
    down += 1;
    up = 0;
    if (down >= 2) {
      down = 0;
      if (lvl > 0) lvl = (lvl - 1) as Level;
    }
  }
  return { ...s, lvl, up, down };
}
