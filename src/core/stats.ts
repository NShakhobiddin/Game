/** Ota-ona hisoboti uchun hisob-kitoblar. Hammasi sof funksiyalar (testlanadi). */
import { GAME_IDS, SKILLS, type GameId, type Skill } from '@/content/games';
import type { DayStats } from './types';

export type DayMap = ReadonlyMap<number, DayStats>;

export function totalSeconds(d: DayStats | undefined): number {
  if (!d) return 0;
  let s = 0;
  for (const k in d.t) s += d.t[k] ?? 0;
  return s;
}

export function gameSeconds(d: DayStats | undefined, game: string): number {
  return d?.t[game] ?? 0;
}

export function playedGames(d: DayStats | undefined): GameId[] {
  if (!d) return [];
  return GAME_IDS.filter((g) => (d.t[g] ?? 0) >= 20 || (d.o[g] ?? 0) > 0);
}

export interface WeekSummary {
  bars: { day: number; min: number }[];
  activeDays: number;
  totalMin: number;
  avgSessionMin: number;
  newStickers: number;
}

export function weekSummary(days: DayMap, today: number): WeekSummary {
  const bars: { day: number; min: number }[] = [];
  let activeDays = 0;
  let totalSec = 0;
  let sessions = 0;
  let newStickers = 0;
  for (let day = today - 6; day <= today; day++) {
    const d = days.get(day);
    const sec = totalSeconds(d);
    bars.push({ day, min: Math.round(sec / 60) });
    if (sec >= 60) activeDays++;
    totalSec += sec;
    sessions += d?.ses ?? 0;
    newStickers += d?.n.length ?? 0;
  }
  return {
    bars,
    activeDays,
    totalMin: Math.round(totalSec / 60),
    avgSessionMin: sessions ? Math.max(1, Math.round(totalSec / 60 / sessions)) : 0,
    newStickers,
  };
}

export interface InterestInit {
  games: GameId[];
  at: number;
}

export interface InterestRow {
  game: GameId;
  score: number;
  pct: number;
}

/**
 * Qiziqish: oxirgi 14 kun uchun 3 × o'zi tanlab kirgan + 2 × qayta o'ynagan + daqiqalar
 * + boshlang'ich qiziqish (+5, har hafta 2 marta kamayadi).
 */
export function interestScores(days: DayMap, today: number, init: InterestInit | null): InterestRow[] {
  const score = new Map<GameId, number>();
  for (const g of GAME_IDS) score.set(g, 0);
  for (let day = today - 13; day <= today; day++) {
    const d = days.get(day);
    if (!d) continue;
    for (const g of GAME_IDS) {
      const s = 3 * (d.o[g] ?? 0) + 2 * (d.r[g] ?? 0) + (d.t[g] ?? 0) / 60;
      if (s) score.set(g, score.get(g)! + s);
    }
  }
  if (init) {
    const weeks = Math.max(0, (today - init.at) / 7);
    const bonus = 5 * Math.pow(0.5, weeks);
    for (const g of init.games) if (score.has(g)) score.set(g, score.get(g)! + bonus);
  }
  const sum = [...score.values()].reduce((a, b) => a + b, 0);
  return [...score.entries()]
    .map(([game, s]) => ({ game, score: s, pct: sum > 0 ? Math.round((s / sum) * 100) : 0 }))
    .sort((a, b) => b.score - a.score);
}

export interface SkillRow {
  skill: Skill;
  first: number;
  total: number;
  ratio: number;
  /** 0 = hali ma'lumot kam, aks holda 2..5 */
  score: 0 | 2 | 3 | 4 | 5;
  strong: boolean;
  practice: boolean;
}

export function skillScores(days: DayMap, today: number): SkillRow[] {
  return SKILLS.map((skill) => {
    let first = 0;
    let total = 0;
    for (let day = today - 13; day <= today; day++) {
      const p = days.get(day)?.sk[skill];
      if (p) {
        first += p[0];
        total += p[1];
      }
    }
    const ratio = total ? first / total : 0;
    let score: SkillRow['score'] = 0;
    if (total >= 5) score = ratio < 0.5 ? 2 : ratio < 0.7 ? 3 : ratio <= 0.85 ? 4 : 5;
    return { skill, first, total, ratio, score, strong: total >= 10 && score >= 4, practice: total >= 10 && ratio < 0.6 };
  });
}

/** Oxirgi olingan stikerlar (yangi birinchi). */
export function recentStickers(stickers: ReadonlyMap<string, number>, limit: number): { id: string; day: number }[] {
  return [...stickers.entries()]
    .map(([id, day]) => ({ id, day }))
    .sort((a, b) => b.day - a.day || (a.id < b.id ? -1 : 1))
    .slice(0, limit);
}

/* ---------- Ikki qurilmadagi yozuvlarni birlashtirish ---------- */

function maxRec(a: Record<string, number> = {}, b: Record<string, number> = {}): Record<string, number> {
  const out: Record<string, number> = { ...a };
  for (const k in b) out[k] = Math.max(out[k] ?? 0, b[k] ?? 0);
  return out;
}

export function mergeDay(a: DayStats, b: DayStats): DayStats {
  const sk: DayStats['sk'] = { ...a.sk };
  for (const k of SKILLS) {
    const x = a.sk?.[k];
    const y = b.sk?.[k];
    if (x && y) sk[k] = y[1] > x[1] ? y : x;
    else if (y) sk[k] = y;
  }
  return {
    t: maxRec(a.t, b.t),
    o: maxRec(a.o, b.o),
    r: maxRec(a.r, b.r),
    sk,
    n: [...new Set([...(a.n ?? []), ...(b.n ?? [])])],
    j: [...new Set([...(a.j ?? []), ...(b.j ?? [])])],
    ses: Math.max(a.ses ?? 0, b.ses ?? 0),
    x: Math.max(a.x ?? 0, b.x ?? 0),
    u: Math.max(a.u ?? 0, b.u ?? 0),
  };
}

/** Stikerlar "id:kun,id:kun" ko'rinishida saqlanadi. */
export function packStickers(m: ReadonlyMap<string, number>): string {
  return [...m.entries()].map(([id, day]) => `${id}:${day}`).join(',');
}

export function unpackStickers(s: string | undefined): Map<string, number> {
  const m = new Map<string, number>();
  if (!s) return m;
  for (const part of s.split(',')) {
    const i = part.lastIndexOf(':');
    if (i <= 0) continue;
    const day = parseInt(part.slice(i + 1), 10);
    if (!Number.isNaN(day)) m.set(part.slice(0, i), day);
  }
  return m;
}

export function mergeStickers(a: string | undefined, b: string | undefined): string {
  const m = unpackStickers(a);
  for (const [id, day] of unpackStickers(b)) m.set(id, m.has(id) ? Math.min(m.get(id)!, day) : day);
  return packStickers(m);
}
