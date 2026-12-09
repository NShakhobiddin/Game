export { Choices, type Opt, type ChoicesProps } from './Choices';
export { TapOrder, type TapOrderProps } from './TapOrder';
export { Pairs, type Pair, type PairsProps } from './Pairs';
export { Sorter, type Bin, type SortItem, type SorterProps } from './Sorter';
export { Meet } from './Meet';

import type { GameApi } from '../game';

/** Ro'yxatdagi hali ochilmagan kartalardan eng ko'pi `max` tasini beradi (mukofot kichik va ma'noli bo'lishi uchun). */
export function awardUpTo(g: GameApi, ids: string[], max = 2): void {
  let n = 0;
  for (const id of ids) {
    if (n >= max) break;
    if (!g.has(id)) {
      g.award(id);
      n++;
    }
  }
}
