/** Ota-ona darvozasi: a × b = ?, a va b 6 dan 9 gacha. */
export interface GateProblem {
  a: number;
  b: number;
}

export function makeProblem(rnd: () => number = Math.random, prev?: GateProblem): GateProblem {
  for (let i = 0; i < 20; i++) {
    const p = { a: 6 + Math.floor(rnd() * 4), b: 6 + Math.floor(rnd() * 4) };
    if (!prev || p.a !== prev.a || p.b !== prev.b) return p;
  }
  return { a: 7, b: 8 };
}

export function checkAnswer(p: GateProblem, input: string): boolean {
  return /^\d{1,3}$/.test(input) && parseInt(input, 10) === p.a * p.b;
}

export const GATE_MAX_TRIES = 3;
export const GATE_LOCK_MS = 30000;

export interface GateState {
  problem: GateProblem;
  wrong: number;
  lockedUntil: number;
}

export function newGate(rnd: () => number = Math.random): GateState {
  return { problem: makeProblem(rnd), wrong: 0, lockedUntil: 0 };
}

/** Javobni tekshiradi va yangi holatni qaytaradi. */
export function submit(g: GateState, input: string, now: number, rnd: () => number = Math.random): { state: GateState; ok: boolean } {
  if (now < g.lockedUntil) return { state: g, ok: false };
  if (checkAnswer(g.problem, input)) return { state: { ...g, wrong: 0 }, ok: true };
  const wrong = g.wrong + 1;
  const problem = makeProblem(rnd, g.problem);
  if (wrong >= GATE_MAX_TRIES) return { state: { problem, wrong: 0, lockedUntil: now + GATE_LOCK_MS }, ok: false };
  return { state: { problem, wrong, lockedUntil: 0 }, ok: false };
}
