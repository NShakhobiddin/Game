/** Ilova holati (signallar) va uni saqlash. */
import { computed, signal } from '@preact/signals';
import { GAME_IDS, gameOfSticker, type GameId, type Skill } from '@/content/games';
import { Store, browserLocal, newerWins, telegramCloud, type MergeFn } from '@/platform/storage';
import { tg } from '@/platform/telegram';
import { dayIndex } from './days';
import { applyAnswer, newGameState } from './difficulty';
import { mergeDay, mergeStickers, packStickers, unpackStickers, type DayMap, type InterestInit } from './stats';
import { DEFAULT_SETTINGS, KEEP_DAYS, MAX_PROFILES, emptyDay, type DayStats, type GameState, type Meta, type Profile, type Settings } from './types';

interface StickerRec { s: string; u?: number }
interface GamesRec { g: Record<string, GameState>; u?: number }
interface QuestionsRec { asked: string[]; done: string[]; u?: number }
interface InterestRec { i: string[]; g: GameId[]; at: number; u?: number }

/** Kalit turiga qarab birlashtirish qoidasi. */
export const mergeByKey: MergeFn = (key, local, cloud) => {
  try {
    if (/^p_[a-z0-9]+_k$/.test(key)) {
      const a = JSON.parse(local) as StickerRec;
      const b = JSON.parse(cloud) as StickerRec;
      return JSON.stringify({ s: mergeStickers(a.s, b.s), u: Math.max(a.u ?? 0, b.u ?? 0) });
    }
    if (/^p_[a-z0-9]+_d_\d+$/.test(key)) {
      return JSON.stringify(mergeDay({ ...emptyDay(), ...(JSON.parse(local) as DayStats) }, { ...emptyDay(), ...(JSON.parse(cloud) as DayStats) }));
    }
  } catch {
    /* buzilgan yozuv: umumiy qoidaga o'tamiz */
  }
  return newerWins(key, local, cloud);
};

let store: Store = new Store({ keys: () => [], get: () => null, set: () => undefined, remove: () => undefined }, null);

export const meta = signal<Meta>({ v: 1, profiles: [], active: null, sound: true });
export const settings = signal<Settings>({ ...DEFAULT_SETTINGS });
export const stickers = signal<ReadonlyMap<string, number>>(new Map());
export const games = signal<Record<string, GameState>>({});
export const today = signal<DayStats>(emptyDay());
export const currentDay = signal<number>(dayIndex());
export const cloudState = signal<'none' | 'ok' | 'offline'>('none');

export const profile = computed<Profile | null>(() => meta.value.profiles.find((p) => p.id === meta.value.active) ?? null);

const pid = () => meta.value.active;
const key = (suffix: string, id: string | null = pid()) => `p_${id}_${suffix}`;

/* ---------- Ishga tushirish ---------- */

export async function bootState(custom?: Store): Promise<void> {
  if (custom) store = custom;
  else {
    const cs = tg.cloud;
    store = new Store(browserLocal(), cs ? telegramCloud(cs) : null, mergeByKey);
  }
  await store.load();
  cloudState.value = !tg.cloud && !custom ? 'none' : store.cloudOk ? 'ok' : 'offline';
  store.onFlush(() => {
    if (cloudState.value !== 'none') cloudState.value = store.cloudOk ? 'ok' : 'offline';
  });
  const m = store.get<Meta>('m');
  if (m && Array.isArray(m.profiles)) {
    meta.value = { v: 1, profiles: m.profiles.slice(0, MAX_PROFILES), active: m.active, sound: m.sound !== false };
  }
  cleanup();
  const list = meta.value.profiles;
  if (list.length === 1) meta.value = { ...meta.value, active: list[0]!.id };
  else if (!list.some((p) => p.id === meta.value.active)) meta.value = { ...meta.value, active: null };
  if (meta.value.active) loadProfileData();
}

/** Eskirgan kunlik yozuvlar va o'chirilgan profillarning qoldiqlarini tozalaydi. */
function cleanup(): void {
  const ids = new Set(meta.value.profiles.map((p) => p.id));
  const min = dayIndex() - KEEP_DAYS;
  for (const k of store.keys('p_')) {
    const m = /^p_([a-z0-9]+)_(.+)$/.exec(k);
    if (!m) continue;
    if (!ids.has(m[1]!)) {
      store.remove(k);
      continue;
    }
    const d = /^d_(\d+)$/.exec(m[2]!);
    if (d && parseInt(d[1]!, 10) < min) store.remove(k);
  }
}

function loadProfileData(): void {
  const day = dayIndex();
  currentDay.value = day;
  settings.value = { ...DEFAULT_SETTINGS, ...(store.get<Settings>(key('s')) ?? {}) };
  stickers.value = unpackStickers(store.get<StickerRec>(key('k'))?.s);
  games.value = store.get<GamesRec>(key('g'))?.g ?? {};
  today.value = { ...emptyDay(), ...(store.get<DayStats>(key(`d_${day}`)) ?? {}) };
}

function saveMeta(next: Meta): void {
  meta.value = next;
  store.set('m', next);
}

export function flushNow(): void {
  void store.flush();
}

/* ---------- Profillar ---------- */

function newId(): string {
  const used = new Set(meta.value.profiles.map((p) => p.id));
  for (;;) {
    const id = Math.random().toString(36).slice(2, 6).padEnd(4, '0');
    if (/^[a-z0-9]{4}$/.test(id) && !used.has(id)) return id;
  }
}

export function createProfile(p: { name: string; age: number; avatar: string }, limitMin = DEFAULT_SETTINGS.limitMin): Profile | null {
  if (meta.value.profiles.length >= MAX_PROFILES) return null;
  const created: Profile = { id: newId(), name: p.name.trim().slice(0, 20) || 'Bola', age: clampAge(p.age), avatar: p.avatar, created: dayIndex() };
  saveMeta({ ...meta.value, profiles: [...meta.value.profiles, created], active: created.id });
  store.set(key('s', created.id), { ...DEFAULT_SETTINGS, limitMin });
  loadProfileData();
  return created;
}

export function updateProfile(id: string, patch: Partial<Pick<Profile, 'name' | 'age' | 'avatar'>>): void {
  saveMeta({
    ...meta.value,
    profiles: meta.value.profiles.map((p) =>
      p.id === id
        ? { ...p, ...patch, name: (patch.name ?? p.name).trim().slice(0, 20) || p.name, age: clampAge(patch.age ?? p.age) }
        : p,
    ),
  });
}

export function deleteProfile(id: string): void {
  for (const k of store.keys(`p_${id}_`)) store.remove(k);
  const profiles = meta.value.profiles.filter((p) => p.id !== id);
  const active = meta.value.active === id ? (profiles[0]?.id ?? null) : meta.value.active;
  saveMeta({ ...meta.value, profiles, active });
  if (active) loadProfileData();
}

export function selectProfile(id: string): void {
  if (!meta.value.profiles.some((p) => p.id === id)) return;
  if (meta.value.active !== id) saveMeta({ ...meta.value, active: id });
  loadProfileData();
}

export function setSound(on: boolean): void {
  saveMeta({ ...meta.value, sound: on });
}

function clampAge(a: number): number {
  return Math.min(8, Math.max(4, Math.round(a) || 5));
}

/* ---------- Sozlamalar ---------- */

export function saveSettings(patch: Partial<Settings>, id: string | null = pid()): void {
  if (!id) return;
  const cur = id === pid() ? settings.value : { ...DEFAULT_SETTINGS, ...(store.get<Settings>(key('s', id)) ?? {}) };
  const next = { ...cur, ...patch };
  store.set(key('s', id), next);
  if (id === pid()) settings.value = next;
}

export function readSettings(id: string): Settings {
  return { ...DEFAULT_SETTINGS, ...(store.get<Settings>(key('s', id)) ?? {}) };
}

/* ---------- Kunlik statistika ---------- */

/** Kun almashgan bo'lsa, yangi kun yozuviga o'tadi. */
export function rollDay(): boolean {
  const d = dayIndex();
  if (d === currentDay.value) return false;
  currentDay.value = d;
  if (pid()) today.value = { ...emptyDay(), ...(store.get<DayStats>(key(`d_${d}`)) ?? {}) };
  return true;
}

function bump(fn: (d: DayStats) => DayStats, save = true): void {
  if (!pid()) return;
  rollDay();
  const next = fn(today.value);
  today.value = next;
  if (save) store.set(key(`d_${currentDay.value}`), next);
}

let unsavedTicks = 0;
/** Faol vaqtni qo'shadi. Har 10 soniyada bir saqlanadi. */
export function addTime(where: GameId | '_', sec: number): void {
  unsavedTicks += sec;
  const save = unsavedTicks >= 10;
  if (save) unsavedTicks = 0;
  bump((d) => ({ ...d, t: { ...d.t, [where]: (d.t[where] ?? 0) + sec } }), save);
}

export function saveDayNow(): void {
  if (!pid()) return;
  unsavedTicks = 0;
  store.set(key(`d_${currentDay.value}`), today.value);
}

export function noteSession(): void {
  bump((d) => ({ ...d, ses: d.ses + 1 }));
}

export function noteOpen(game: GameId, fromJourney: boolean): void {
  bump((d) => (fromJourney ? d : { ...d, o: { ...d.o, [game]: (d.o[game] ?? 0) + 1 } }));
}

export function noteReplay(game: GameId): void {
  bump((d) => ({ ...d, r: { ...d.r, [game]: (d.r[game] ?? 0) + 1 } }));
}

export function noteJourneyDone(game: GameId): void {
  bump((d) => (d.j.includes(game) ? d : { ...d, j: [...d.j, game] }));
}

export function grantExtra(min: number): void {
  bump((d) => ({ ...d, x: d.x + min }));
}

export function noteAnswer(game: GameId, skill: Skill, firstTry: boolean): void {
  bump((d) => {
    const cur = d.sk[skill] ?? [0, 0];
    return { ...d, sk: { ...d.sk, [skill]: [cur[0] + (firstTry ? 1 : 0), cur[1] + 1] } };
  });
  const st = gameState(game);
  setGameState(game, applyAnswer(st, firstTry));
}

/** Profilning oxirgi `n` kunlik yozuvlari. */
export function loadDays(id: string, n: number): DayMap {
  const m = new Map<number, DayStats>();
  const t = dayIndex();
  for (let day = t - n + 1; day <= t; day++) {
    const d = id === pid() && day === currentDay.value ? today.value : store.get<DayStats>(key(`d_${day}`, id));
    if (d) m.set(day, { ...emptyDay(), ...d });
  }
  return m;
}

/* ---------- Stikerlar va o'yin holati ---------- */

/** Stiker beradi. Yangi bo'lsa `true` qaytaradi. */
export function award(stickerId: string): boolean {
  if (!pid() || stickers.value.has(stickerId) || !gameOfSticker(stickerId)) return false;
  const next = new Map(stickers.value);
  next.set(stickerId, dayIndex());
  stickers.value = next;
  store.set(key('k'), { s: packStickers(next) });
  bump((d) => ({ ...d, n: [...d.n, stickerId] }));
  return true;
}

export function readStickers(id: string): ReadonlyMap<string, number> {
  return id === pid() ? stickers.value : unpackStickers(store.get<StickerRec>(key('k', id))?.s);
}

export function stickerCount(gameKey: string, m: ReadonlyMap<string, number> = stickers.value): number {
  let n = 0;
  for (const id of m.keys()) if (id.startsWith(gameKey + '.')) n++;
  return n;
}

export function gameState(game: GameId): GameState {
  return games.value[game] ?? newGameState(profile.value?.age ?? 5);
}

export function setGameState(game: GameId, next: GameState): void {
  if (!pid()) return;
  games.value = { ...games.value, [game]: next };
  store.set(key('g'), { g: games.value });
}

export function notePlay(game: GameId): void {
  const st = gameState(game);
  const day = dayIndex();
  setGameState(game, { ...st, plays: st.plays + 1, last: day, prev: st.last === day ? st.prev : st.last });
}

/** O'yinning o'z ma'lumotini o'qish va yozish (masalan, ochilgan daraja). */
export function gameData(game: GameId, name: string): number {
  const v = gameState(game).x?.[name];
  return typeof v === 'number' ? v : 0;
}
export function setGameData(game: GameId, name: string, value: number): void {
  const st = gameState(game);
  if (st.x?.[name] === value) return;
  setGameState(game, { ...st, x: { ...(st.x ?? {}), [name]: value } });
}

/**
 * Har bir o'yin oxirgi marta o'ynalgan kun. Bugungi o'yinlar hisobga olinmaydi,
 * shunda "Bugungi sayohat" kun davomida o'zgarmaydi.
 */
export function lastPlayedBefore(day: number): Partial<Record<GameId, number>> {
  const out: Partial<Record<GameId, number>> = {};
  const g0 = games.peek();
  for (const g of GAME_IDS) {
    const st = g0[g];
    out[g] = !st || st.last < 0 ? -1 : st.last >= day ? (st.prev ?? -1) : st.last;
  }
  return out;
}

/* ---------- Qiziqishlar va kechki savollar ---------- */

export function saveInterests(ids: string[], gameIds: GameId[]): void {
  if (!pid()) return;
  store.set(key('i'), { i: ids, g: gameIds, at: dayIndex() });
}

export function readInterests(id: string | null = pid()): InterestInit | null {
  if (!id) return null;
  const r = store.get<InterestRec>(key('i', id));
  return r ? { games: r.g ?? [], at: r.at ?? 0 } : null;
}

export function hasInterests(): boolean {
  return !!pid() && !!store.get<InterestRec>(key('i'));
}

export function readQuestions(id: string): QuestionsRec {
  const r = store.get<QuestionsRec>(key('q', id));
  return { asked: r?.asked ?? [], done: r?.done ?? [] };
}

export function markQuestionDone(id: string, stickerId: string): void {
  const r = readQuestions(id);
  if (r.done.includes(stickerId)) return;
  store.set(key('q', id), { asked: r.asked, done: [...r.done, stickerId] });
}

/* ---------- To'liq o'chirish ---------- */

export async function wipeEverything(): Promise<void> {
  await store.wipe();
  meta.value = { v: 1, profiles: [], active: null, sound: true };
  settings.value = { ...DEFAULT_SETTINGS };
  stickers.value = new Map();
  games.value = {};
  today.value = emptyDay();
}
