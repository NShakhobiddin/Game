/** Seans: faol vaqtni hisoblash, limit va tanaffusni kuzatish, ekranlar orasida o'tish. */
import { computed, signal, untracked } from '@preact/signals';
import { GAME_IDS, type GameId } from '@/content/games';
import { pauseAudio } from '@/platform/audio';
import { tg } from '@/platform/telegram';
import { minutesOfDay } from './days';
import { pickJourney } from './journey';
import { go, route } from './router';
import * as S from './state';
import { interestScores, totalSeconds } from './stats';
import { BREAK_AFTER_SEC, GRACE_SEC, IDLE_SEC, guard, type GuardKind } from './timeguard';

export const guardKind = signal<GuardKind>('ok');
export const leftSec = signal<number>(Infinity);
export const breakDue = signal(false);
/** Tizim vaqti o'zgarganda qayta hisoblash uchun */
const tickNo = signal(0);

let lastInput = Date.now();
let appActive = true;
let sessionSec = 0;
let overSince = 0;
let started = false;

const CHILD_SCREENS = new Set(['map', 'game', 'album', 'interests']);

function evaluate(): GuardKind {
  const st = S.settings.value;
  const g = guard({
    nowMin: minutesOfDay(),
    limitMin: st.limitMin,
    usedSec: totalSeconds(S.today.value),
    extraMin: S.today.value.x,
    bedtime: st.bedtime,
  });
  guardKind.value = g.kind;
  leftSec.value = g.leftSec;
  return g.kind;
}

function tick(): void {
  if (S.rollDay()) sessionSec = 0;
  tickNo.value++;
  if (!S.profile.value) return;
  const r = route.value;
  const child = CHILD_SCREENS.has(r.name);
  const idle = Date.now() - lastInput > IDLE_SEC * 1000;
  if (child && appActive && !idle) {
    S.addTime(r.name === 'game' ? r.id : '_', 1);
    sessionSec++;
  }
  if (!child) return;
  const kind = evaluate();
  if (kind === 'limit' || kind === 'bedtime') {
    if (r.name !== 'game') return go({ name: 'sleep', why: kind });
    // O'yin ichida: joriy raundni tugatishga vaqt beriladi.
    if (!overSince) overSince = Date.now();
    else if (Date.now() - overSince > GRACE_SEC * 1000) go({ name: 'sleep', why: kind });
    return;
  }
  overSince = 0;
  if (S.settings.value.breaks && sessionSec >= BREAK_AFTER_SEC) breakDue.value = true;
}

export function startSession(): void {
  if (started) return;
  started = true;
  window.addEventListener('pointerdown', () => (lastInput = Date.now()), true);
  setInterval(tick, 1000);
  tg.onActiveChange((active) => {
    appActive = active;
    pauseAudio(!active);
    if (!active) {
      S.saveDayNow();
      S.flushNow();
    } else {
      lastInput = Date.now();
    }
  });
}

/** Xaritaga qaytish. Limit tugagan yoki tanaffus vaqti kelgan bo'lsa, o'sha ekran ochiladi. */
export function toMap(): void {
  overSince = 0;
  if (!S.profile.value) return go({ name: 'who' });
  const kind = evaluate();
  if (kind === 'limit' || kind === 'bedtime') return go({ name: 'sleep', why: kind });
  if (breakDue.value) {
    breakDue.value = false;
    sessionSec = 0;
    return go({ name: 'break' });
  }
  go({ name: 'map' });
}

export function openGame(id: GameId, journey: boolean): void {
  const kind = evaluate();
  if (kind === 'limit' || kind === 'bedtime') return go({ name: 'sleep', why: kind });
  S.noteOpen(id, journey);
  go({ name: 'game', id, journey });
}

/** Profil tanlangandan keyin: yangi seans boshlanadi. */
export function enterProfile(id: string): void {
  S.selectProfile(id);
  S.noteSession();
  sessionSec = 0;
  breakDue.value = false;
  if (!S.hasInterests()) go({ name: 'interests' });
  else toMap();
}

/* ---------- Bugungi sayohat ---------- */

export const journey = computed<GameId[]>(() => {
  const p = S.profile.value;
  if (!p) return [];
  const day = S.currentDay.value;
  const goal = S.settings.value.goal;
  // Faqat kun, profil va maqsad o'zgarganda qayta hisoblanadi (kun davomida ro'yxat o'zgarmaydi).
  return untracked(() => {
    const days = S.loadDays(p.id, 14);
    const interest = interestScores(new Map([...days].filter(([d]) => d < day)), day, S.readInterests(p.id));
    const last = S.lastPlayedBefore(day);
    return pickJourney({ day, profileId: p.id, interest, goal: goal && goal.until >= day ? goal.game : null, last });
  });
});

export const journeyDone = computed<GameId[]>(() => S.today.value.j.filter((g): g is GameId => (GAME_IDS as readonly string[]).includes(g)));

export function nextJourneyGame(): GameId | null {
  const done = new Set(journeyDone.value);
  return journey.value.find((g) => !done.has(g)) ?? null;
}
