/**
 * Javob variantlari: rasmli katta tugmalar.
 * Xatoga jazo yo'q: noto'g'ri variant xiralashadi, 2 ta xatodan keyin to'g'risi yorishadi,
 * lekin uni baribir bolaning o'zi bosadi.
 */
import type { ComponentChildren } from 'preact';
import { useRef, useState } from 'preact/hooks';
import type { Skill } from '@/content/games';
import { PRAISE, RETRY } from '@/content/lines.uz';
import { sfx } from '@/platform/audio';
import { E2E, later } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { randomLine, useGame } from '../game';
import { HintHand, Pic } from '../kit';
import { tap } from '../tap';
import './mech.css';

export interface Opt {
  id: string;
  pic?: string;
  label?: string;
  node?: ComponentChildren;
}

export interface ChoicesProps {
  opts: Opt[];
  /** To'g'ri javob (bir nechta bo'lsa, hammasini topish kerak) */
  answer: string | string[];
  skill: Skill;
  cols?: 2 | 3 | 4;
  /** To'g'ri javobdan keyin chaqiriladi. firstTry: birorta ham xato qilinmagan. */
  onDone: (firstTry: boolean) => void;
  /** Har bir bosishda (masalan, noto'g'ri narsa "o'zini tanishtirishi" uchun). false qaytsa, standart gap aytilmaydi. */
  onPick?: (id: string, right: boolean) => boolean | void;
  /** To'g'ri javobdan keyin maqtov aytilsinmi (standart: ha) */
  praise?: boolean;
  class?: string;
  /** Tugmalar kichikroq (variantlar ko'p bo'lganda) */
  small?: boolean;
  /** Javobdan keyingi kutish (ms) */
  pause?: number;
}

export function Choices(p: ChoicesProps) {
  const g = useGame();
  const answers = Array.isArray(p.answer) ? p.answer : [p.answer];
  const [wrong, setWrong] = useState<string[]>([]);
  const [right, setRight] = useState<string[]>([]);
  const [glow, setGlow] = useState(false);
  const done = useRef(false);
  const host = useRef<HTMLDivElement>(null);
  const cols = p.cols ?? (p.opts.length === 3 ? 3 : p.opts.length >= 7 ? 4 : p.opts.length > 4 ? 3 : 2);

  const choose = (id: string) => {
    if (done.current || wrong.includes(id) || right.includes(id)) return;
    const ok = answers.includes(id);
    const custom = p.onPick?.(id, ok);
    if (ok) {
      const now = [...right, id];
      setRight(now);
      sfx('ok');
      haptic('success');
      if (now.length < answers.length) return;
      done.current = true;
      setGlow(false);
      const first = wrong.length === 0;
      g.report(p.skill, first);
      if (p.praise !== false && custom !== false) g.say(randomLine(PRAISE), undefined, 'happy');
      later(() => p.onDone(first), p.pause ?? 900);
    } else {
      const now = [...wrong, id];
      setWrong(now);
      sfx('no');
      haptic('error');
      if (now.length >= 2) {
        setGlow(true);
        if (custom !== false) g.say('show.answer', undefined, 'point');
      } else if (custom !== false) g.say(randomLine(RETRY), undefined, 'think');
    }
  };

  return (
    <div ref={host} class={`choices choices--${cols} ${p.small ? 'choices--sm' : ''} ${p.class ?? ''}`}>
      {p.opts.map((o) => {
        const isAnswer = answers.includes(o.id);
        const cls = right.includes(o.id) ? 'is-right' : wrong.includes(o.id) ? 'is-wrong' : glow && isAnswer ? 'is-glow' : '';
        return (
          <button
            key={o.id}
            type="button"
            class={`choice ${cls}`}
            data-opt={o.id}
            data-right={E2E && isAnswer && !right.includes(o.id) ? '1' : undefined}
            {...tap(() => choose(o.id), { sound: false, haptic: false })}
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
      <HintHand show={glow} delay={700} dep={right.length} from={() => host.current?.querySelector('.is-glow')} />
    </div>
  );
}
