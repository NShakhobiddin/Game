import { describe, expect, it } from 'vitest';
import { GAME_IDS, GAMES, TOTAL_STICKERS } from '@/content/games';
import { applyAnswer, newGameState, startLevel } from '@/core/difficulty';
import { GATE_LOCK_MS, checkAnswer, makeProblem, newGate, submit } from '@/core/gate';
import { pickJourney, seeded } from '@/core/journey';
import { interestScores, skillScores, weekSummary } from '@/core/stats';
import { guard, inBedtime } from '@/core/timeguard';
import { emptyDay, type DayStats } from '@/core/types';
import { dayIndex, dayToDate } from '@/core/days';

const day = (p: Partial<DayStats>): DayStats => ({ ...emptyDay(), ...p });

describe('o‘yinlar ro‘yxati', () => {
  it('12 ta o‘yin va 138 ta stiker', () => {
    expect(GAMES.length).toBe(12);
    expect(TOTAL_STICKERS).toBe(138);
    expect(new Set(GAMES.map((g) => g.key)).size).toBe(12);
  });
});

describe('kun indeksi', () => {
  it('2026-01-01 nol kun', () => {
    expect(dayIndex(new Date(2026, 0, 1, 15))).toBe(0);
    expect(dayIndex(new Date(2026, 11, 9, 23, 59))).toBe(342);
    expect(dayToDate(342).getDate()).toBe(9);
  });
});

describe('qiyinlik', () => {
  it('boshlang‘ich bosqich yoshga bog‘liq', () => {
    expect([4, 5, 6, 7, 8].map(startLevel)).toEqual([0, 1, 1, 2, 2]);
  });
  it('3 ta ketma-ket to‘g‘ri javob bosqichni ko‘taradi', () => {
    let s = newGameState(4);
    s = applyAnswer(applyAnswer(s, true), true);
    expect(s.lvl).toBe(0);
    s = applyAnswer(s, true);
    expect(s.lvl).toBe(1);
  });
  it('2 ta ketma-ket xato bosqichni tushiradi, chegaradan chiqmaydi', () => {
    let s = newGameState(5);
    s = applyAnswer(applyAnswer(s, false), false);
    expect(s.lvl).toBe(0);
    s = applyAnswer(applyAnswer(s, false), false);
    expect(s.lvl).toBe(0);
    let top = newGameState(8);
    for (let i = 0; i < 9; i++) top = applyAnswer(top, true);
    expect(top.lvl).toBe(2);
  });
  it('xato ketma-ketlikni uzadi', () => {
    let s = newGameState(4);
    s = applyAnswer(applyAnswer(applyAnswer(applyAnswer(s, true), true), false), true);
    expect(s.lvl).toBe(0);
  });
});

describe('ota-ona darvozasi', () => {
  it('misol 6..9 oralig‘ida', () => {
    const r = seeded('x');
    for (let i = 0; i < 50; i++) {
      const p = makeProblem(r);
      expect(p.a).toBeGreaterThanOrEqual(6);
      expect(p.a).toBeLessThanOrEqual(9);
      expect(p.b).toBeGreaterThanOrEqual(6);
      expect(p.b).toBeLessThanOrEqual(9);
    }
  });
  it('javobni tekshiradi', () => {
    expect(checkAnswer({ a: 7, b: 8 }, '56')).toBe(true);
    expect(checkAnswer({ a: 7, b: 8 }, '57')).toBe(false);
    expect(checkAnswer({ a: 7, b: 8 }, '')).toBe(false);
  });
  it('3 ta xatodan keyin 30 soniyaga qulflanadi', () => {
    let g = newGate(seeded('g'));
    for (let i = 0; i < 3; i++) g = submit(g, '1', 1000, seeded('n' + i)).state;
    expect(g.lockedUntil).toBe(1000 + GATE_LOCK_MS);
    const right = String(g.problem.a * g.problem.b);
    expect(submit(g, right, 2000).ok).toBe(false);
    expect(submit(g, right, 1000 + GATE_LOCK_MS).ok).toBe(true);
  });
});

describe('vaqt nazorati', () => {
  it('uxlash vaqti yarim tundan o‘tadi', () => {
    const b = { from: '21:00', to: '06:00' };
    expect(inBedtime(21 * 60, b)).toBe(true);
    expect(inBedtime(2 * 60, b)).toBe(true);
    expect(inBedtime(6 * 60, b)).toBe(false);
    expect(inBedtime(12 * 60, b)).toBe(false);
    expect(inBedtime(12 * 60, null)).toBe(false);
  });
  it('limit, ogohlantirish va qo‘shimcha daqiqalar', () => {
    const base = { nowMin: 600, limitMin: 20, extraMin: 0, bedtime: null };
    expect(guard({ ...base, usedSec: 100 }).kind).toBe('ok');
    expect(guard({ ...base, usedSec: 18 * 60 + 1 }).kind).toBe('warn');
    expect(guard({ ...base, usedSec: 20 * 60 }).kind).toBe('limit');
    expect(guard({ ...base, usedSec: 20 * 60, extraMin: 10 }).kind).toBe('ok');
    expect(guard({ ...base, limitMin: 0, usedSec: 99999 }).kind).toBe('ok');
    expect(guard({ ...base, usedSec: 0, bedtime: { from: '09:00', to: '11:00' } }).kind).toBe('bedtime');
  });
});

describe('Bugungi sayohat', () => {
  const base = { day: 100, profileId: 'ab12', interest: [], goal: null, last: {} };
  it('3 ta turli o‘yin, bir kunda bir xil', () => {
    const a = pickJourney(base);
    expect(a.length).toBe(3);
    expect(new Set(a).size).toBe(3);
    expect(pickJourney(base)).toEqual(a);
    for (const g of a) expect(GAME_IDS).toContain(g);
  });
  it('hafta maqsadi birinchi o‘rinda', () => {
    expect(pickJourney({ ...base, goal: 'music' })[0]).toBe('music');
  });
  it('qiziqish birinchi o‘rinda, ochilmagan o‘yin ikkinchi o‘rinda', () => {
    const last = Object.fromEntries(GAME_IDS.map((g) => [g, 90]));
    last.weather = -1;
    const j = pickJourney({ ...base, interest: [{ game: 'dino', score: 9 }], last });
    expect(j[0]).toBe('dino');
    expect(j[1]).toBe('weather');
  });
  it('har xil kunlarda har xil to‘plam chiqadi', () => {
    const sets = new Set<string>();
    for (let d = 0; d < 20; d++) sets.add(pickJourney({ ...base, day: d }).join());
    expect(sets.size).toBeGreaterThan(5);
  });
});

describe('ota-ona hisoboti', () => {
  it('haftalik xulosa', () => {
    const days = new Map<number, DayStats>([
      [100, day({ t: { rocket: 600, _: 60 }, ses: 2, n: ['ro.mars', 'ro.oy'] })],
      [98, day({ t: { dino: 300 }, ses: 1, n: ['di.trex'] })],
      [90, day({ t: { dino: 3000 }, ses: 1 })],
    ]);
    const w = weekSummary(days, 100);
    expect(w.bars.length).toBe(7);
    expect(w.bars[6]).toEqual({ day: 100, min: 11 });
    expect(w.activeDays).toBe(2);
    expect(w.totalMin).toBe(16);
    expect(w.avgSessionMin).toBe(5);
    expect(w.newStickers).toBe(3);
  });
  it('qiziqish: tanlash ×3, qayta o‘ynash ×2, daqiqalar va boshlang‘ich qiziqish', () => {
    const days = new Map<number, DayStats>([[100, day({ t: { rocket: 300, dino: 60 }, o: { rocket: 2 }, r: { dino: 1 } })]]);
    const rows = interestScores(days, 100, { games: ['music'], at: 93 });
    const get = (g: string) => rows.find((r) => r.game === g)!.score;
    expect(get('rocket')).toBeCloseTo(3 * 2 + 5);
    expect(get('dino')).toBeCloseTo(2 + 1);
    expect(get('music')).toBeCloseTo(2.5);
    expect(rows[0]!.game).toBe('rocket');
    expect(rows.reduce((a, r) => a + r.pct, 0)).toBeGreaterThan(97);
  });
  it('14 kundan eski yozuvlar hisobga olinmaydi', () => {
    const days = new Map<number, DayStats>([[80, day({ o: { rocket: 5 } })]]);
    expect(interestScores(days, 100, null).every((r) => r.score === 0)).toBe(true);
  });
  it('ko‘nikma ballari', () => {
    const days = new Map<number, DayStats>([
      [100, day({ sk: { mantiq: [9, 10], xotira: [5, 10], til: [2, 3], sanash: [8, 10], diqqat: [6, 10] } })],
    ]);
    const rows = skillScores(days, 100);
    const get = (s: string) => rows.find((r) => r.skill === s)!;
    expect(get('mantiq').score).toBe(5);
    expect(get('mantiq').strong).toBe(true);
    expect(get('sanash').score).toBe(4);
    expect(get('diqqat').score).toBe(3);
    expect(get('diqqat').practice).toBe(false);
    expect(get('xotira').score).toBe(3);
    expect(get('xotira').practice).toBe(true);
    expect(get('til').score).toBe(0);
    expect(get('motorika').total).toBe(0);
  });
});

import { DESTS, jumpFactor, makeQuiz, offer } from '../../src/games/rocket/data';

describe('raketa: manzillar va viktorina', () => {
  it('10 ta manzil bor va tortishish kuchi TZ dagi qiymatlarga teng', () => {
    expect(DESTS).toHaveLength(10);
    const g = Object.fromEntries(DESTS.map((d) => [d.id, d.g]));
    expect(g).toMatchObject({ merkuriy: 0.38, venera: 0.9, yer: 1, oy: 0.17, mars: 0.38, yupiter: 2.5, saturn: 1.07, uran: 0.89, neptun: 1.14 });
  });
  it('sakrash balandligi tortishish kuchiga teskari proporsional', () => {
    expect(jumpFactor(1)).toBe(1);
    expect(jumpFactor(0.17)).toBeCloseTo(5.88, 1);
    expect(jumpFactor(2.5)).toBeCloseTo(0.4, 5);
    expect(jumpFactor(0.38) * 0.38).toBeCloseTo(1, 5);
  });
  it('avval yangi manzillar taklif qilinadi', () => {
    const first = offer(() => false);
    expect(first.map((d) => d.id)).toEqual(['oy', 'mars', 'venera']);
    const later = offer((id) => id === 'oy' || id === 'mars');
    expect(later.slice(0, 2).map((d) => d.id)).toEqual(['venera', 'merkuriy']);
    expect(['oy', 'mars']).toContain(later[2]!.id);
    expect(offer(() => true)).toHaveLength(3);
  });
  it('viktorina javoblari to\'g\'ri: tartib, kattalik, yaqinlik', () => {
    const all = DESTS.map((d) => d.id);
    for (let i = 0; i < 50; i++) {
      for (const q of makeQuiz(all, 9)) {
        const ds = q.ids.map((id) => DESTS.find((d) => d.id === id)!);
        if (q.kind === 'order') {
          const orders = ds.map((d) => d.order);
          expect([...orders].sort((a, b) => a - b)).toEqual(orders);
        } else {
          expect(q.ids).toContain(q.answer);
          const a = DESTS.find((d) => d.id === q.answer)!;
          if (q.line === 'q.big') expect(Math.max(...ds.map((d) => d.size))).toBe(a.size);
          if (q.line === 'q.small') expect(Math.min(...ds.map((d) => d.size))).toBe(a.size);
          if (q.line === 'q.near') expect(Math.min(...ds.map((d) => d.order))).toBe(a.order);
          if (q.line === 'q.jump') expect(Math.min(...ds.map((d) => d.g))).toBe(a.g);
          if (q.line === 'q.ring') expect(a.id).toBe('saturn');
          if (q.line === 'q.star') expect(a.id).toBe('quyosh');
        }
      }
    }
  });
  it('kam manzil ochilganda viktorina xato bermaydi', () => {
    expect(makeQuiz([], 2)).toEqual([]);
    expect(makeQuiz(['oy', 'mars'], 2).length).toBeLessThanOrEqual(2);
  });
});
