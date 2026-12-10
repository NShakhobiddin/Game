/**
 * GameShell: barcha o'yinlarning umumiy qobig'i.
 * O'yin yadro bilan faqat `useGame()` orqali gaplashadi: say, award, report, finish.
 */
import { createContext, type ComponentChildren, type FunctionComponent } from 'preact';
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { gameMeta, type GameId, type GameMeta, type Skill } from '@/content/games';
import { LINES, fill, t, type LineId } from '@/content/lines.uz';
import { loadStickers, type Sticker } from '@/content/stickers';
import * as S from '@/core/state';
import type { Level } from '@/core/types';
import { playVoice, sfx } from '@/platform/audio';
import { BASE, later } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { tg } from '@/platform/telegram';
import { GAME_LOADERS } from '@/games';
import { Bubble, Hudhud, type Mood } from './Hudhud';
import { Btn, Confetti, Dots, HintHand, Pic, picUrl } from './kit';
import './game.css';

export interface GameDef {
  /** O'yinning o'z gaplari (ID -> matn) */
  lines: Record<string, string>;
  Game: FunctionComponent;
}

export interface FinishOpts {
  /** "Yana" bosilganda nima bo'ladi (standart: o'yin boshidan ochiladi) */
  again?: () => void;
}

export interface GameApi {
  meta: GameMeta;
  /** Joriy qiyinlik: 0 = Oson, 1 = O'rta, 2 = Qiyin */
  level: Level;
  age: number;
  name: string;
  /** Hudhud gapiradi. ID o'yin gaplaridan yoki umumiy gaplardan olinadi. */
  say: (id: string, vars?: Record<string, string | number>, mood?: Mood) => void;
  /** Bilim kartasini (stiker) beradi. Yangi bo'lsa, g'alaba ekranida ko'rsatiladi. */
  award: (stickerId: string) => void;
  /** Javobni ko'nikmalar statistikasiga yozadi va qiyinlikni moslaydi. */
  report: (skill: Skill, firstTry: boolean) => void;
  /** Yuqoridagi progress nuqtalari */
  progress: (done: number, total: number) => void;
  /** Raund tugadi: g'alaba ekrani chiqadi. */
  finish: (opts?: FinishOpts) => void;
  /** O'yinning saqlanadigan ma'lumoti (masalan, ochilgan daraja) */
  data: (name: string) => number;
  setData: (name: string, value: number) => void;
  has: (stickerId: string) => boolean;
  home: () => void;
  /** Butun ekran orqasidagi sahna foni: `public/img/g/<nom>.webp`. null - fon yo'q. Odatda `useBackdrop` orqali. */
  backdrop: (name: string | null) => void;
}

const Ctx = createContext<GameApi | null>(null);

export function useGame(): GameApi {
  const g = useContext(Ctx);
  if (!g) throw new Error('useGame: GameShell ichida emas');
  return g;
}

/** Komponent ko'rinib turganda ekran orqasiga sahna fonini qo'yadi. */
export function useBackdrop(name: string | null): void {
  const g = useGame();
  useEffect(() => {
    g.backdrop(name);
    return () => g.backdrop(null);
  }, [name]);
}

interface Line {
  id: string;
  text: string;
  mood: Mood;
}

export function GameShell(p: { id: GameId; journey: boolean; onExit: () => void; onNext?: () => void }) {
  const meta = gameMeta(p.id);
  const [def, setDef] = useState<GameDef | null>(null);
  const [failed, setFailed] = useState(false);
  const [round, setRound] = useState(0);
  const [line, setLine] = useState<Line>({ id: 'loading', text: t('loading'), mood: 'think' });
  const [prog, setProg] = useState<{ done: number; total: number } | null>(null);
  const [bg, setBg] = useState<string | null>(null);
  const [win, setWin] = useState<{ stickers: string[]; again?: () => void } | null>(null);
  const pending = useRef<string[]>([]);
  const level = useMemo<Level>(() => S.gameState(p.id).lvl, [p.id, round]);
  const prof = S.profile.value;

  useEffect(() => {
    let alive = true;
    GAME_LOADERS[p.id]()
      .then((m) => alive && setDef(m.default))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [p.id]);

  useEffect(() => {
    tg.backButton(p.onExit);
    return () => tg.backButton(null);
  }, [p.onExit]);

  const api = useMemo<GameApi>(() => {
    const say: GameApi['say'] = (id, vars, mood = 'talk') => {
      const raw = def?.lines[id] ?? (LINES as Record<string, string>)[id] ?? id;
      const text = fill(raw, vars);
      setLine({ id, text, mood });
      playVoice(def?.lines[id] ? `${p.id}.${id}` : id, BASE);
    };
    return {
      meta,
      level,
      age: prof?.age ?? 5,
      name: prof?.name ?? '',
      say,
      award: (id) => {
        if (S.award(id)) {
          pending.current.push(id);
          sfx('star');
          haptic('success');
        }
      },
      report: (skill, firstTry) => S.noteAnswer(p.id, skill, firstTry),
      progress: (done, total) => setProg({ done, total }),
      finish: (opts) => {
        S.notePlay(p.id);
        if (p.journey) S.noteJourneyDone(p.id);
        S.saveDayNow();
        const stickers = pending.current;
        pending.current = [];
        later(() => {
          sfx(stickers.length ? 'sticker' : 'win');
          setWin({ stickers, again: opts?.again });
        }, 500);
      },
      data: (name) => S.gameData(p.id, name),
      setData: (name, value) => S.setGameData(p.id, name, value),
      has: (id) => S.stickers.value.has(id),
      home: p.onExit,
      backdrop: setBg,
    };
  }, [def, level, p.id, p.journey, p.onExit, prof?.age, prof?.name]);

  const again = useCallback(() => {
    S.noteReplay(p.id);
    const fn = win?.again;
    setWin(null);
    setProg(null);
    if (fn) fn();
    else setRound((r) => r + 1);
  }, [win, p.id]);

  const Game = def?.Game;
  return (
    <div class={`screen game ${bg ? 'has-bg' : ''}`} style={{ '--g': meta.color, '--gd': meta.dark }} data-game={p.id} data-level={level} data-bg={bg ?? undefined}>
      {bg && (
        <img
          key={bg}
          class="game__bg"
          src={picUrl(`im:g/${bg}.webp`)}
          alt=""
          draggable={false}
          decoding="async"
          onLoad={(e) => e.currentTarget.classList.add('is-in')}
        />
      )}
      <div class="game__top">
        <Btn round kind="white" icon="home" label="Xarita" onTap={p.onExit} testid="home" />
        <div class="game__title">{meta.title}</div>
        <div class="game__dots">{prog && <Dots total={prog.total} done={prog.done} />}</div>
      </div>
      <div class="game__stage">
        {failed ? (
          <div class="center col" style={{ height: '100%', gap: '1rem' }}>
            <Hudhud mood="think" size="9rem" />
            <Btn icon="again" onTap={() => location.reload()} label="Qayta yuklash" />
          </div>
        ) : Game ? (
          <Ctx.Provider value={api}>
            <Game key={round} />
          </Ctx.Provider>
        ) : (
          <div class="center" style={{ height: '100%' }}>
            <div class="game__loading float">
              <Pic id={meta.icon} size="9rem" />
            </div>
          </div>
        )}
      </div>
      <Bubble text={line.text} mood={win ? 'happy' : line.mood} id={line.id} />
      {win && <WinOverlay game={p.id} stickers={win.stickers} journey={p.journey} onAgain={again} onNext={p.onNext} onExit={p.onExit} />}
    </div>
  );
}

function WinOverlay(p: { game: GameId; stickers: string[]; journey: boolean; onAgain: () => void; onNext?: () => void; onExit: () => void }) {
  const [cards, setCards] = useState<Sticker[]>([]);
  const [open, setOpen] = useState(0);
  useEffect(() => {
    if (!p.stickers.length) return;
    void loadStickers(p.game).then((all) => setCards(all.filter((s) => p.stickers.includes(s.id))));
  }, [p.game, p.stickers]);
  const card = cards[open];
  return (
    <div class="win" data-testid="win">
      <Confetti />
      <div class="win__box pop">
        {card ? (
          <>
            <div class="win__title">{t('win.new')}</div>
            <div class="win__card" key={card.id}>
              <div class="win__pic pop">
                <Pic id={card.pic} />
              </div>
              <div class="win__name">{card.title}</div>
              <div class="win__fact">{card.fact}</div>
            </div>
            {cards.length > 1 && (
              <div class="win__more">
                {cards.map((c, i) => (
                  <button
                    type="button"
                    class={`win__thumb ${i === open ? 'is-on' : ''}`}
                    onPointerUp={() => {
                      sfx('pop');
                      setOpen(i);
                    }}
                  >
                    <Pic id={c.pic} />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <div class="win__bird">
              <Hudhud mood="happy" />
            </div>
            <div class="win__title">{t('win.done')}</div>
          </>
        )}
        <div class="win__btns">
          <WinBtn icon="home" label={t('win.map')} kind="white" onTap={p.onExit} testid="win-map" />
          <WinBtn icon="again" label={t('win.again')} kind={p.journey && p.onNext ? 'white' : 'orange'} onTap={p.onAgain} testid="win-again" />
          {p.journey && p.onNext && <WinBtn icon="play" label={t('win.next')} kind="green" onTap={p.onNext} testid="win-next" />}
        </div>
      </div>
    </div>
  );
}

function WinBtn(p: { icon: 'home' | 'again' | 'play'; label: string; kind: 'white' | 'orange' | 'green'; onTap: () => void; testid: string }) {
  return (
    <div class="win__btn">
      <Btn round icon={p.icon} kind={p.kind} onTap={p.onTap} label={p.label} testid={p.testid} />
      <span>{p.label}</span>
    </div>
  );
}

/* ---------- O'yin ichidagi faoliyat tanlash menyusi ---------- */

export interface ModeDef {
  id: string;
  title: string;
  icon: string;
  /** Shu bosqichdan boshlab ko'rinadi (0, 1, 2) */
  minLevel?: Level;
}

/**
 * Faoliyatlar menyusi: katta rasmli tugmalar (eng ko'pi 6 ta).
 * Eng kam o'ynalgani "tavsiya" sifatida belgilanadi va qo'l shuni ko'rsatadi.
 */
export function ModeMenu(p: { modes: ModeDef[]; onPick: (id: string) => void; children?: ComponentChildren }) {
  const g = useGame();
  const list = p.modes.filter((m) => (m.minLevel ?? 0) <= g.level);
  const best = useMemo(() => {
    let b = list[0];
    for (const m of list) if (g.data(`n_${m.id}`) < g.data(`n_${b!.id}`)) b = m;
    return b?.id;
  }, [list.length]);
  useEffect(() => {
    g.say('pick.mode');
    g.progress(0, 0);
  }, []);
  const [hand, setHand] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const t = setTimeout(() => setHand(true), 100);
    return () => clearTimeout(t);
  }, []);
  return (
    <div ref={host} class={`modes modes--${list.length > 4 ? 'many' : 'few'}`}>
      {list.map((m) => (
        <button
          type="button"
          class={`mode ${m.id === best ? 'is-best' : ''}`}
          data-testid={`mode-${m.id}`}
          onPointerUp={() => {
            sfx('open');
            haptic('tap');
            g.setData(`n_${m.id}`, g.data(`n_${m.id}`) + 1);
            p.onPick(m.id);
          }}
        >
          <span class="mode__pic">
            <Pic id={m.icon} />
          </span>
          <span class="mode__title">{m.title}</span>
          {g.data(`n_${m.id}`) > 0 && <span class="mode__done">✓</span>}
        </button>
      ))}
      {p.children}
      <HintHand show={hand} delay={5000} from={() => host.current?.querySelector('.is-best')} />
    </div>
  );
}

/** Tasodifiy maqtov yoki dalda gapi. */
export function randomLine(list: LineId[]): LineId {
  return list[Math.floor(Math.random() * list.length)]!;
}
