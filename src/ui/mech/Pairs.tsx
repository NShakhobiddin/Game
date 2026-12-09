/**
 * Juftlarni topish. Ikki xil:
 *  - yopiq kartalar (xotira o'yini);
 *  - ochiq kartalar (mos juftini topish: ona va bola, davlat va poytaxt).
 */
import { useMemo, useRef, useState } from 'preact/hooks';
import type { Skill } from '@/content/games';
import { PRAISE } from '@/content/lines.uz';
import { sfx } from '@/platform/audio';
import { E2E, later, shuffle } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { randomLine, useGame } from '../game';
import { Pic } from '../kit';
import { tap } from '../tap';
import type { Opt } from './Choices';
import './mech.css';

export interface Pair {
  id: string;
  a: Opt;
  b: Opt;
}

interface Card {
  key: string;
  pair: string;
  face: Opt;
}

export interface PairsProps {
  pairs: Pair[];
  skill: Skill;
  /** Kartalar yopiq (xotira o'yini) yoki ochiq */
  hidden?: boolean;
  cols?: 2 | 3 | 4;
  /** Orqa tomondagi rasm */
  back?: string;
  onMatch?: (pair: Pair) => void;
  onDone: () => void;
}

export function Pairs(p: PairsProps) {
  const g = useGame();
  const cards = useMemo<Card[]>(
    () => shuffle(p.pairs.flatMap((x) => [{ key: `${x.id}:a`, pair: x.id, face: x.a }, { key: `${x.id}:b`, pair: x.id, face: x.b }])),
    [p.pairs],
  );
  const [open, setOpen] = useState<string[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [bad, setBad] = useState(false);
  const seen = useRef(new Set<string>());
  const busy = useRef(false);
  const n = cards.length;
  const cols = p.cols ?? (n <= 4 ? 2 : n <= 6 ? 3 : n <= 9 ? 3 : 4);

  const press = (c: Card) => {
    if (busy.current || found.includes(c.pair) || open.includes(c.key)) return;
    sfx('pick');
    haptic('select');
    if (open.length === 0) {
      setOpen([c.key]);
      return;
    }
    const first = cards.find((x) => x.key === open[0])!;
    setOpen([first.key, c.key]);
    busy.current = true;
    if (first.pair === c.pair) {
      // Xotira o'yinida "birinchi urinish": ikkala karta ham oldin ko'rilgan bo'lsa yoki omad kelsa
      g.report(p.skill, true);
      later(() => {
        sfx('ok');
        haptic('success');
        const now = [...found, c.pair];
        setFound(now);
        setOpen([]);
        busy.current = false;
        const pair = p.pairs.find((x) => x.id === c.pair)!;
        p.onMatch?.(pair);
        if (now.length === p.pairs.length) {
          g.say(randomLine(PRAISE), undefined, 'happy');
          later(p.onDone, 1100);
        }
      }, 450);
    } else {
      // Ikkala karta ham oldin ko'rilgan bo'lsa, bu xotira xatosi hisoblanadi
      if (!p.hidden || (seen.current.has(first.key) && seen.current.has(c.key))) g.report(p.skill, false);
      seen.current.add(first.key);
      seen.current.add(c.key);
      later(() => {
        setBad(true);
        sfx('no');
      }, 350);
      later(
        () => {
          setBad(false);
          setOpen([]);
          busy.current = false;
        },
        p.hidden ? 1300 : 800,
      );
    }
  };

  return (
    <div class={`pairs pairs--${cols} ${n > 8 ? 'pairs--sm' : ''}`} style={{ '--rows': Math.ceil(n / cols) }}>
      {cards.map((c) => {
        const isFound = found.includes(c.pair);
        const isOpen = open.includes(c.key);
        const up = !p.hidden || isOpen || isFound;
        // Sinov rejimi: navbatda bosilishi kerak bo'lgan karta belgilanadi
        const firstFree = cards.find((x) => !found.includes(x.pair));
        const want =
          open.length === 0 ? firstFree?.key === c.key : open.length === 1 && !open.includes(c.key) && cards.find((x) => x.key === open[0])!.pair === c.pair;
        return (
          <button
            key={c.key}
            type="button"
            class={`pcard ${up ? 'is-up' : ''} ${isFound ? 'is-found' : ''} ${isOpen ? 'is-open' : ''} ${isOpen && bad ? 'is-bad' : ''}`}
            data-pair={E2E ? c.pair : undefined}
            data-right={E2E && want && !isFound ? '1' : undefined}
            data-found={isFound ? '1' : undefined}
            {...tap(() => press(c), { sound: false, haptic: false })}
          >
            <span class="pcard__back">{p.back ? <Pic id={p.back} /> : <i>?</i>}</span>
            <span class="pcard__face">
              {c.face.pic && (
                <span class="pcard__pic">
                  <Pic id={c.face.pic} />
                </span>
              )}
              {c.face.node}
              {c.face.label && <span class="pcard__label">{c.face.label}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
