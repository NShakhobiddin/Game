/**
 * Saralash: narsalar bittadan chiqadi, bola ularni mos "uy"ga sudraydi yoki uyni bosadi.
 */
import { useEffect, useRef, useState } from 'preact/hooks';
import type { Skill } from '@/content/games';
import { PRAISE, RETRY } from '@/content/lines.uz';
import { sfx } from '@/platform/audio';
import { E2E, later } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { useDnD } from '../dnd';
import { randomLine, useGame } from '../game';
import { HintHand, Pic } from '../kit';
import type { Opt } from './Choices';
import './mech.css';

export interface Bin {
  id: string;
  label: string;
  pic?: string;
  color?: string;
  /** Uy kartasi orqasidagi manzara rasmi (masalan "im:g/th-forest.webp") */
  bg?: string;
}

export interface SortItem extends Opt {
  bin: string;
}

export interface SorterProps {
  bins: Bin[];
  items: SortItem[];
  skill: Skill;
  onDone: () => void;
  /** Narsa chiqqanda (nomini aytish uchun) */
  onShow?: (item: SortItem) => void;
  /** Narsa joyiga qo'yilganda. false qaytsa, standart maqtov aytilmaydi. */
  onPlaced?: (item: SortItem) => boolean | void;
}

export function Sorter(p: SorterProps) {
  const g = useGame();
  const [at, setAt] = useState(0);
  const [miss, setMiss] = useState(0);
  const [placed, setPlaced] = useState<Record<string, SortItem[]>>({});
  const host = useRef<HTMLDivElement>(null);
  const item = p.items[at];
  const missRef = useRef(0);

  const dnd = useDnD({
    onDrop: (_id, bin) => {
      if (!item) return false;
      if (bin === item.bin) return true;
      missRef.current++;
      setMiss(missRef.current);
      g.say(missRef.current >= 2 ? 'show.answer' : randomLine(RETRY), undefined, missRef.current >= 2 ? 'point' : 'think');
      return false;
    },
    onPlaced: () => {
      if (!item) return;
      g.report(p.skill, missRef.current === 0);
      missRef.current = 0;
      setMiss(0);
      setPlaced((m) => ({ ...m, [item.bin]: [...(m[item.bin] ?? []), item] }));
      const custom = p.onPlaced?.(item);
      if (at + 1 >= p.items.length) {
        sfx('ok');
        if (custom !== false) g.say(randomLine(PRAISE), undefined, 'happy');
        setAt(at + 1);
        later(p.onDone, 1100);
      } else {
        setAt(at + 1);
      }
    },
    snap: 40,
  });

  useEffect(() => {
    if (item) p.onShow?.(item);
    g.progress(at, p.items.length);
  }, [at]);

  return (
    <div ref={host} class="sorter">
      <div class={`sorter__bins sorter__bins--${p.bins.length}`}>
        {p.bins.map((b) => (
          <div
            key={b.id}
            class={`bin ${b.bg ? 'bin--scene' : ''} ${item && miss >= 2 && b.id === item.bin ? 'is-glow' : ''}`}
            style={b.color ? { '--bin': b.color } : undefined}
            data-right={E2E && item && b.id === item.bin ? '1' : undefined}
            {...dnd.target(b.id)}
            onPointerUp={() => {
              // Uyni bosish ham ishlaydi: joriy narsa o'sha uyga boradi
              if (item) {
                haptic('tap');
                dnd.send(item.id, b.id);
              }
            }}
          >
            {b.bg && <Pic id={b.bg} class="bin__bg" />}
            {b.pic && !b.bg && (
              <span class="bin__pic">
                <Pic id={b.pic} />
              </span>
            )}
            <span class="bin__label">{b.label}</span>
            <span class="bin__got">
              {(placed[b.id] ?? []).slice(-4).map((x) => (
                <span key={x.id} class="pop">{x.pic && <Pic id={x.pic} />}</span>
              ))}
            </span>
          </div>
        ))}
      </div>
      <div class="sorter__tray">
        {item && (
          <div key={item.id} class="sorter__item draggable pop" {...dnd.item(item.id)}>
            {item.pic && <Pic id={item.pic} />}
            {item.node}
            {item.label && <span class="sorter__name">{item.label}</span>}
          </div>
        )}
      </div>
      <HintHand
        dep={`${at}:${miss >= 2}`}
        delay={miss >= 2 ? 700 : 4500}
        show={!!item}
        from={() => (item ? dnd.el(item.id) : null)}
        to={() => (item ? dnd.targetEl(item.bin) : null)}
      />
    </div>
  );
}
