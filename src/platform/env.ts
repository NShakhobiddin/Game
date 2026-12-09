/** Muhit: manzil, sinov rejimi, kutish. */
const q = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();

export const BASE: string = import.meta.env.BASE_URL;
/** Avtomatik sinov rejimi: animatsiyalar tezlashadi. */
export const E2E: boolean = q.has('e2e');
export const QUERY = q;

/** Kutish. Sinov rejimida 20 marta tezroq. */
export function wait(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, E2E ? Math.min(ms, Math.max(10, ms / 20)) : ms));
}

export function later(fn: () => void, ms: number): ReturnType<typeof setTimeout> {
  return setTimeout(fn, E2E ? Math.min(ms, Math.max(10, ms / 20)) : ms);
}

export function shuffle<T>(arr: readonly T[], rnd: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

export function pick<T>(arr: readonly T[], rnd: () => number = Math.random): T {
  return arr[Math.floor(rnd() * arr.length)]!;
}

/** `n` ta tasodifiy element (takrorsiz). */
export function sample<T>(arr: readonly T[], n: number, rnd: () => number = Math.random): T[] {
  return shuffle(arr, rnd).slice(0, n);
}

export function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

/** Ulashishda yuboriladigan havola. Bot manzili ma'lum bo'lganda t.me/<bot>/<ilova> ko'rinishiga almashtiriladi. */
export const APP_LINK = 'https://nshakhobiddin.github.io/Game/';

/**
 * Avtomatik sinov uchun belgi: "hozir shu element bosilishi kerak".
 * Faqat sinov rejimida qo'yiladi: `data-right={mark(shart)}`.
 */
export function mark(on: boolean): '1' | undefined {
  return E2E && on ? '1' : undefined;
}
