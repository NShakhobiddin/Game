/** "Nimani yaxshi ko'rasan?": bola 1–3 ta rasm tanlaydi. */
import { useRef, useState } from 'preact/hooks';
import { INTERESTS, type GameId } from '@/content/games';
import { t } from '@/content/lines.uz';
import { toMap } from '@/core/session';
import * as S from '@/core/state';
import { sfx } from '@/platform/audio';
import { later } from '@/platform/env';
import { Bubble } from '@/ui/Hudhud';
import { Btn, HintHand, Pic } from '@/ui/kit';
import { tap } from '@/ui/tap';

export function Interests() {
  const [sel, setSel] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const grid = useRef<HTMLDivElement>(null);
  const okRef = useRef<HTMLDivElement>(null);

  const toggle = (id: string) => {
    setSel((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id].slice(-3)));
  };
  const finish = () => {
    const games = [...new Set(INTERESTS.filter((i) => sel.includes(i.id)).flatMap((i) => i.games))] as GameId[];
    S.saveInterests(sel, games);
    setDone(true);
    sfx('ok');
    later(toMap, 1400);
  };

  return (
    <div class="screen interests">
      <div class="interests__grid" ref={grid}>
        {INTERESTS.map((i) => (
          <button type="button" class={`pickcard ${sel.includes(i.id) ? 'is-on' : ''}`} data-testid={`int-${i.id}`} {...tap(() => toggle(i.id), { sound: 'pop' })}>
            <Pic id={i.icon} />
            <span class="pickcard__check">✓</span>
          </button>
        ))}
      </div>
      <div class="interests__ok" ref={okRef}>
        <Btn round kind="green" icon="check" disabled={!sel.length || done} onTap={finish} label="Tayyor" testid="int-done" />
      </div>
      <Bubble text={t(done ? 'interests.done' : 'interests.ask')} mood={done ? 'happy' : 'talk'} />
      <HintHand
        dep={sel.length}
        from={() => (sel.length ? okRef.current?.firstElementChild : grid.current?.children[0])}
        show={!done}
      />
    </div>
  );
}
