/**
 * Saqlash qatlami: har bir yozuv darhol telefon xotirasiga (localStorage) yoziladi,
 * Telegram bulutiga (CloudStorage) esa kechikish bilan yuboriladi.
 * Ikki qurilmadagi ma'lumot `merge` funksiyasi orqali birlashtiriladi.
 */
import type { TgCloudStorage } from './telegram';

export interface CloudBackend {
  keys(): Promise<string[]>;
  getMany(keys: string[]): Promise<Record<string, string>>;
  set(key: string, value: string): Promise<void>;
  remove(keys: string[]): Promise<void>;
}

export interface LocalBackend {
  keys(): string[];
  get(key: string): string | null;
  set(key: string, value: string): void;
  remove(key: string): void;
}

/** Ikki nusxani birlashtiradi. Qiymatlar JSON satrlari. */
export type MergeFn = (key: string, local: string, cloud: string) => string;

export const CLOUD_VALUE_LIMIT = 4096;
const CHUNK = 3900;
const CHUNK_MARK = '\u0001';
const PART_RE = /^(.*)-(\d+)$/;

function stamp(raw: string): number {
  try {
    const v = JSON.parse(raw) as { u?: number };
    return typeof v.u === 'number' ? v.u : 0;
  } catch {
    return 0;
  }
}

/** Standart qoida: `u` (oxirgi o'zgarish vaqti) kattaroq bo'lgan nusxa yutadi. */
export const newerWins: MergeFn = (_k, local, cloud) => (stamp(cloud) > stamp(local) ? cloud : local);

export function splitForCloud(key: string, value: string): Record<string, string> {
  if (value.length <= CHUNK) return { [key]: value };
  const out: Record<string, string> = {};
  const n = Math.ceil(value.length / CHUNK);
  out[key] = CHUNK_MARK + n;
  for (let i = 0; i < n; i++) out[`${key}-${i + 1}`] = value.slice(i * CHUNK, (i + 1) * CHUNK);
  return out;
}

/** Bulutdan o'qilgan xom kalitlarni to'liq qiymatlarga yig'adi. */
export function joinFromCloud(raw: Record<string, string>): { values: Record<string, string>; parts: Record<string, number> } {
  const values: Record<string, string> = {};
  const parts: Record<string, number> = {};
  for (const key of Object.keys(raw)) {
    const head = raw[key]!;
    if (head.startsWith(CHUNK_MARK)) {
      const n = parseInt(head.slice(1), 10) || 0;
      let full = '';
      let ok = n > 0;
      for (let i = 1; i <= n; i++) {
        const p = raw[`${key}-${i}`];
        if (p === undefined) {
          ok = false;
          break;
        }
        full += p;
      }
      parts[key] = n;
      if (ok) values[key] = full;
      continue;
    }
    const m = PART_RE.exec(key);
    if (m && raw[m[1]!]?.startsWith(CHUNK_MARK)) continue; // bu bo'lak, asosiy kalit emas
    values[key] = head;
  }
  return { values, parts };
}

export class Store {
  private cache = new Map<string, string>();
  private dirty = new Set<string>();
  private removed = new Set<string>();
  private cloudParts = new Map<string, number>();
  private timer: ReturnType<typeof setTimeout> | null = null;
  private flushing: Promise<void> | null = null;
  private listeners = new Set<() => void>();
  cloudOk = false;

  constructor(
    private local: LocalBackend,
    private cloud: CloudBackend | null,
    private merge: MergeFn = newerWins,
    private now: () => number = Date.now,
    private delayMs = 3000,
  ) {}

  /** Ilova ishga tushganda: telefon va bulutdagi ma'lumotni o'qib birlashtiradi. */
  async load(timeoutMs = 6000): Promise<void> {
    for (const k of this.local.keys()) {
      const v = this.local.get(k);
      if (v !== null) this.cache.set(k, v);
    }
    if (!this.cloud) return;
    try {
      const cloud = this.cloud;
      const raw = await withTimeout(
        (async () => {
          const keys = await cloud.keys();
          const all: Record<string, string> = {};
          for (let i = 0; i < keys.length; i += 40) Object.assign(all, await cloud.getMany(keys.slice(i, i + 40)));
          return all;
        })(),
        timeoutMs,
      );
      const { values, parts } = joinFromCloud(raw);
      for (const [k, n] of Object.entries(parts)) this.cloudParts.set(k, n);
      for (const [k, cv] of Object.entries(values)) {
        const lv = this.cache.get(k);
        if (lv === undefined) {
          this.cache.set(k, cv);
          this.local.set(k, cv);
        } else if (lv !== cv) {
          const merged = this.merge(k, lv, cv);
          if (merged !== lv) {
            this.cache.set(k, merged);
            this.local.set(k, merged);
          }
          if (merged !== cv) this.dirty.add(k);
        }
      }
      for (const k of this.cache.keys()) if (!(k in values)) this.dirty.add(k);
      this.cloudOk = true;
      if (this.dirty.size) this.schedule();
    } catch {
      this.cloudOk = false; // bulut ishlamasa ham ilova telefon xotirasi bilan ishlayveradi
    }
  }

  get<T>(key: string): T | null {
    const raw = this.cache.get(key);
    if (raw === undefined) return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  /** Qiymatga `u` vaqt belgisini qo'yib saqlaydi. */
  set<T extends object>(key: string, value: T): void {
    const raw = JSON.stringify({ ...value, u: this.now() });
    if (this.cache.get(key) === raw) return;
    this.cache.set(key, raw);
    try {
      this.local.set(key, raw);
    } catch {
      /* xotira to'lgan bo'lishi mumkin: bulutga baribir yuboriladi */
    }
    this.removed.delete(key);
    this.dirty.add(key);
    this.schedule();
  }

  remove(key: string): void {
    if (!this.cache.has(key)) return;
    this.cache.delete(key);
    this.local.remove(key);
    this.dirty.delete(key);
    this.removed.add(key);
    this.schedule();
  }

  keys(prefix = ''): string[] {
    return [...this.cache.keys()].filter((k) => k.startsWith(prefix));
  }

  onFlush(fn: () => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private schedule(): void {
    if (!this.cloud || this.timer) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      void this.flush();
    }, this.delayMs);
  }

  /** Kutib turgan o'zgarishlarni bulutga yuboradi. */
  async flush(): Promise<void> {
    if (!this.cloud) return;
    if (this.flushing) return this.flushing;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    const cloud = this.cloud;
    this.flushing = (async () => {
      const keys = [...this.dirty];
      const gone = [...this.removed];
      this.dirty.clear();
      this.removed.clear();
      try {
        for (const k of keys) {
          const v = this.cache.get(k);
          if (v === undefined) continue;
          const pieces = splitForCloud(k, v);
          const n = Object.keys(pieces).length - 1;
          for (const [pk, pv] of Object.entries(pieces)) await cloud.set(pk, pv);
          const before = this.cloudParts.get(k) ?? 0;
          if (before > n) {
            const extra: string[] = [];
            for (let i = n + 1; i <= before; i++) extra.push(`${k}-${i}`);
            await cloud.remove(extra);
          }
          if (n > 0) this.cloudParts.set(k, n);
          else this.cloudParts.delete(k);
        }
        if (gone.length) {
          const all: string[] = [];
          for (const k of gone) {
            all.push(k);
            const n = this.cloudParts.get(k) ?? 0;
            for (let i = 1; i <= n; i++) all.push(`${k}-${i}`);
            this.cloudParts.delete(k);
          }
          for (let i = 0; i < all.length; i += 40) await cloud.remove(all.slice(i, i + 40));
        }
        this.cloudOk = true;
      } catch {
        // Yuborib bo'lmadi: keyingi safar qayta urinib ko'ramiz.
        for (const k of keys) this.dirty.add(k);
        for (const k of gone) this.removed.add(k);
        this.cloudOk = false;
      } finally {
        this.flushing = null;
        this.listeners.forEach((fn) => fn());
      }
    })();
    return this.flushing;
  }

  /** Barcha ma'lumotni telefondan ham, bulutdan ham o'chiradi. */
  async wipe(): Promise<void> {
    for (const k of [...this.cache.keys()]) this.remove(k);
    await this.flush();
  }
}

function withTimeout<T>(p: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const t = setTimeout(() => reject(new Error('timeout')), ms);
    p.then(
      (v) => {
        clearTimeout(t);
        resolve(v);
      },
      (e) => {
        clearTimeout(t);
        reject(e instanceof Error ? e : new Error(String(e)));
      },
    );
  });
}

/* ---------- Haqiqiy backendlar ---------- */

const PREFIX = 'hh1:';

export function browserLocal(): LocalBackend {
  let ls: Storage | null = null;
  try {
    ls = window.localStorage;
    ls.setItem(PREFIX + '_t', '1');
    ls.removeItem(PREFIX + '_t');
  } catch {
    ls = null;
  }
  if (!ls) return memoryLocal();
  const s = ls;
  return {
    keys() {
      const out: string[] = [];
      for (let i = 0; i < s.length; i++) {
        const k = s.key(i);
        if (k && k.startsWith(PREFIX)) out.push(k.slice(PREFIX.length));
      }
      return out;
    },
    get: (k) => s.getItem(PREFIX + k),
    set: (k, v) => s.setItem(PREFIX + k, v),
    remove: (k) => s.removeItem(PREFIX + k),
  };
}

export function memoryLocal(init: Record<string, string> = {}): LocalBackend {
  const m = new Map(Object.entries(init));
  return {
    keys: () => [...m.keys()],
    get: (k) => m.get(k) ?? null,
    set: (k, v) => void m.set(k, v),
    remove: (k) => void m.delete(k),
  };
}

export function telegramCloud(cs: TgCloudStorage): CloudBackend {
  const p = <T>(run: (cb: (err: string | null, v?: T) => void) => void): Promise<T> =>
    new Promise((resolve, reject) => {
      try {
        run((err, v) => (err ? reject(new Error(String(err))) : resolve(v as T)));
      } catch (e) {
        reject(e instanceof Error ? e : new Error(String(e)));
      }
    });
  return {
    keys: () => p<string[]>((cb) => cs.getKeys(cb)).then((k) => k ?? []),
    getMany: (keys) => (keys.length ? p<Record<string, string>>((cb) => cs.getItems(keys, cb)).then((v) => v ?? {}) : Promise.resolve({})),
    set: (key, value) => p<boolean>((cb) => cs.setItem(key, value, cb)).then(() => undefined),
    remove: (keys) => (keys.length ? p<boolean>((cb) => cs.removeItems(keys, cb)).then(() => undefined) : Promise.resolve()),
  };
}
