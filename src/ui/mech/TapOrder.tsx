/**
 * Tartiblash: kartalar aralash turadi, bola ularni to'g'ri tartibda birma-bir bosadi.
 * Bosilgan karta yuqoridagi qatorga, o'z o'rniga o'tadi.
 */
import { useMemo, useRef, useState } from 'preact/hooks';
import type { Skill } from '@/content/games';
import { PRAISE, RETRY } from '@/content/lines.uz';
import { sfx, tone } from '@/platform/audio';
import { E2E, later, shuffle } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { randomLine, useGame } from '../game';
import { HintHand, Pic } from '../kit';
import { tap } from '../tap';
import type { Opt } from './Choices';
import './mech.css';

export interface TapOrderProps {
  /** To'g'ri tartibdagi kartalar */
  items: Opt[];
  skill: Skill;
  onDone: (firstTry: boolean) => void;
  /** Har bir to'g'ri bosishda (masalan, bosqichni aytish uchun) */
  onStep?: (item: Opt, index: number) => void;
  /** Kartalar qatori ustunlari (standart: soniga qarab) */
  cols?: 2 | 3 | 4;
  praise?: boolean;
  /** Yuqoridagi qatorni yashirish (teskari sanash kabi holatlar uchun) */
  noTrack?: boolean;
  /** Aralashtirmaslik (kartalar berilgan tartibda turadi) */
  keepOrder?: boolean;
  /** Navbatdagi kartani doim yoritib turish (eng oson bosqich) */
  alwaysGlow?: boolean;
  class?: string;
}

export function TapOrder(p: TapOrderProps) {
  const g = useGame();
  const n = p.items.length;
  const grid = useMemo(() => {
    if (p.keepOrder) return p.items;
    let s = shuffle(p.items);
    // Tasodifan to'g'ri tartibda chiqib qolmasin
    for (let i = 0; i < 5 && n > 2 && s.every((x, k) => x.id === p.items[k]!.id); i++) s = shuffle(p.items);
    return s;
  }, [p.items]);
  const [at, setAt] = useState(0);
  const [miss, setMiss] = useState(0);
  const [shake, setShake] = useState<string | null>(null);
  const errors = useRef(0);
  const host = useRef<HTMLDivElement>(null);
  const cols = p.cols ?? (n <= 4 ? 2 : n <= 6 ? 3 : 4);
  const glow = p.alwaysGlow || miss >= 2;

  const press = (o: Opt) => {
    const idx = p.items.findIndex((x) => x.id === o.id);
    if (idx < at) return;
    if (idx === at) {
      tone({ freq: 392 * Math.pow(2, Math.min(at, 12) / 12), dur: 0.16, type: 'triangle', gain: 0.22 });
      haptic('select');
      setAt(at + 1);
      setMiss(0);
      p.onStep?.(o, at);
      if (at + 1 === n) {
        const first = errors.current === 0;
        g.report(p.skill, first);
        sfx('ok');
        if (p.praise !== false) g.say(randomLine(PRAISE), undefined, 'happy');
        later(() => p.onDone(first), 1000);
      }
    } else {
      errors.current++;
      setMiss(miss + 1);
      setShake(o.id);
      later(() => setShake(null), 450);
      sfx('no');
      haptic('error');
      if (!p.alwaysGlow) g.say(miss + 1 >= 2 ? 'show.answer' : randomLine(RETRY), undefined, miss + 1 >= 2 ? 'point' : 'think');
    }
  };

  return (
    <div ref={host} class={`order ${p.class ?? ''}`}>
      {!p.noTrack && (
        <div class={`order__track order__track--${n}`}>
          {p.items.map((o, i) => (
            <div key={o.id} class={`order__slot ${i < at ? 'is-full' : i === at ? 'is-next' : ''}`}>
              {i < at ? (
                <span class="order__in pop">{o.pic ? <Pic id={o.pic} /> : (o.node ?? <b>{o.label}</b>)}</span>
              ) : (
                <i>{i + 1}</i>
              )}
            </div>
          ))}
        </div>
      )}
      <div class={`choices choices--${cols} order__grid ${n > 6 ? 'choices--sm' : ''}`}>
        {grid.map((o) => {
          const idx = p.items.findIndex((x) => x.id === o.id);
          const used = idx < at;
          const next = idx === at;
          return (
            <button
              key={o.id}
              type="button"
              class={`choice ${used ? 'is-used' : ''} ${next && glow ? 'is-glow' : ''} ${shake === o.id ? 'is-shake' : ''}`}
              data-opt={o.id}
              data-right={E2E && next ? '1' : undefined}
              disabled={used}
              {...tap(() => press(o), { sound: false, haptic: false })}
            >
              {o.pic && (
                <span class="choice__pic">
                  <Pic id={o.pic} />
                </span>
              )}
              {o.node}
              {o.label && <span class="choice__label">{o.label}</span>}
            </button>
          );
        })}
      </div>
      <HintHand show={glow && at < n} delay={p.alwaysGlow ? 3000 : 700} dep={at} from={() => host.current?.querySelector('.order__grid .is-glow')} />
    </div>
  );
}
