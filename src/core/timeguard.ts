/** Vaqt nazorati: kunlik limit, uxlash vaqti, harakat tanaffusi. */
import { parseHM } from './days';
import type { Bedtime } from './types';

export const WARN_SEC = 120; // limit tugashiga 2 daqiqa qolganda ogohlantirish
export const GRACE_SEC = 180; // joriy o'yinni tugatish uchun eng ko'pi 3 daqiqa
export const BREAK_AFTER_SEC = 15 * 60;
export const BREAK_LENGTH_SEC = 30;
export const IDLE_SEC = 30;
export const EXTRA_STEP_MIN = 10;

export type GuardKind = 'ok' | 'warn' | 'limit' | 'bedtime';

export function inBedtime(nowMin: number, b: Bedtime | null): boolean {
  if (!b) return false;
  const from = parseHM(b.from);
  const to = parseHM(b.to);
  if (from === to) return false;
  return from < to ? nowMin >= from && nowMin < to : nowMin >= from || nowMin < to;
}

export interface GuardInput {
  nowMin: number;
  limitMin: number;
  usedSec: number;
  extraMin: number;
  bedtime: Bedtime | null;
}

export function guard(a: GuardInput): { kind: GuardKind; leftSec: number } {
  if (inBedtime(a.nowMin, a.bedtime)) return { kind: 'bedtime', leftSec: 0 };
  if (a.limitMin <= 0) return { kind: 'ok', leftSec: Infinity };
  const leftSec = (a.limitMin + a.extraMin) * 60 - a.usedSec;
  if (leftSec <= 0) return { kind: 'limit', leftSec: 0 };
  if (leftSec <= WARN_SEC) return { kind: 'warn', leftSec };
  return { kind: 'ok', leftSec };
}
