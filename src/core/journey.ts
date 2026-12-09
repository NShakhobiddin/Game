/** "Bugungi sayohat": har kuni 3 ta o'yin taklif qilinadi. */
import { GAME_IDS, type GameId } from '@/content/games';

/** Kichik, takrorlanuvchi tasodifiy sonlar generatori (kun va profil bo'yicha bir xil natija). */
export function seeded(seed: string): () => number {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface JourneyInput {
  day: number;
  profileId: string;
  /** Qiziqish ballari (yuqoridan pastga saralangan bo'lishi shart emas) */
  interest: { game: GameId; score: number }[];
  /** Ota-ona tanlagan hafta maqsadi */
  goal: GameId | null;
  /** Har bir o'yin oxirgi marta o'ynalgan kun (-1 = hech qachon) */
  last: Partial<Record<GameId, number>>;
}

/**
 * 1-o'rin: hafta maqsadi yoki eng qiziqqan mavzulardan biri.
 * 2-o'rin: eng uzoq vaqtdan beri o'ynalmagan (yoki umuman ochilmagan) o'yin.
 * 3-o'rin: qolganlaridan tasodifiy.
 */
export function pickJourney(inp: JourneyInput): GameId[] {
  const rnd = seeded(`${inp.profileId}:${inp.day}`);
  const picked: GameId[] = [];
  const left = () => GAME_IDS.filter((g) => !picked.includes(g));

  if (inp.goal && GAME_IDS.includes(inp.goal)) {
    picked.push(inp.goal);
  } else {
    const top = [...inp.interest].filter((r) => r.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
    if (top.length) picked.push(top[inp.day % top.length]!.game);
    else picked.push(GAME_IDS[Math.floor(rnd() * GAME_IDS.length)]!);
  }

  const rest = left();
  let oldest = Infinity;
  for (const g of rest) oldest = Math.min(oldest, inp.last[g] ?? -1);
  const stale = rest.filter((g) => (inp.last[g] ?? -1) === oldest);
  picked.push(stale[Math.floor(rnd() * stale.length)]!);

  const rest2 = left();
  picked.push(rest2[Math.floor(rnd() * rest2.length)]!);
  return picked;
}
