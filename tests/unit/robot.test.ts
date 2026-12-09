import { describe, expect, it } from 'vitest';
import { LEVELS, simulate, solve } from '@/games/robot/data';

describe('Robot darajalari', () => {
  it('jami 24 ta daraja bor', () => {
    expect(LEVELS.map((l) => l.length)).toEqual([8, 8, 8]);
  });

  LEVELS.forEach((set, li) =>
    set.forEach((lv, i) => {
      it(`${li}-bosqich, ${i + 1}-daraja yechiladi`, () => {
        const sol = solve(lv);
        expect(sol, 'yechim topilmadi').not.toBeNull();
        expect(sol!.length).toBeLessThanOrEqual(lv.max);
        expect(simulate(lv, sol!).outcome).toBe('win');
        expect(lv.size).toBe(li === 0 ? 4 : li === 1 ? 5 : lv.size);
        if (li === 1) expect(lv.stars.length + lv.walls.length).toBeGreaterThan(0);
      });
    }),
  );

  it('qiyin darajalarni takrorlashsiz yechib bo‘lmaydi', () => {
    for (const lv of LEVELS[2]!) {
      const plain = solve(lv, false, 14);
      expect(plain === null || plain.length > lv.max).toBe(true);
    }
  });

  it('to‘siqqa urilish va maydondan chiqish aniqlanadi', () => {
    const lv = LEVELS[0]![5]!;
    expect(simulate(lv, [{ dir: 'R', times: 1 }])).toMatchObject({ outcome: 'bump', bad: 0 });
    expect(simulate(lv, [{ dir: 'U', times: 3 }])).toMatchObject({ outcome: 'edge', bad: 0 });
    expect(simulate(lv, [{ dir: 'D', times: 1 }]).outcome).toBe('short');
  });
});
