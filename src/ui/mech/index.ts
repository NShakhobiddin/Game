export { Choices, type Opt, type ChoicesProps } from './Choices';
export { TapOrder, type TapOrderProps } from './TapOrder';
export { Pairs, type Pair, type PairsProps } from './Pairs';
export { Sorter, type Bin, type SortItem, type SorterProps } from './Sorter';
export { Meet } from './Meet';

import { useEffect, useState } from 'preact/hooks';
import { useGame, type GameApi } from '../game';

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

/** Bir nechta savoldan iborat raund: qadamlar hisobi (yuqoridagi nuqtalar) va oxirida `onEnd`. */
export function useSteps(total: number, onEnd: () => void): { at: number; next: () => void } {
  const g = useGame();
  const [at, setAt] = useState(0);
  useEffect(() => {
    g.progress(at, total);
  }, [at]);
  return {
    at,
    next: () => {
      if (at + 1 < total) setAt(at + 1);
      else {
        g.progress(total, total);
        onEnd();
      }
    },
  };
}
