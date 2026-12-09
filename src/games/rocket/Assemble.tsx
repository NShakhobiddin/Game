/** 1-bosqich: raketani yig'ish (va Qiyin bosqichda yoqilg'i quyish). */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { sfx, tone } from '@/platform/audio';
import { later, mark } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { useDnD } from '@/ui/dnd';
import { useGame } from '@/ui/game';
import { px, useSize } from '@/ui/hooks';
import { Btn, HintHand, Pic } from '@/ui/kit';
import { tap } from '@/ui/tap';
import { Outline, PART_SETS, PARTS, PartArt, RocketArt, type PartId } from './art';

/**
 * Qismlarning boshlang'ich joyi: [qayerda, ulush].
 * 'L' / 'R': raketaning chap yoki o'ng tomonida, ulush raketa balandligi bo'yicha.
 * 'B': raketa ostida, ulush sahna eni bo'yicha.
 */
type Home = ['L' | 'R' | 'B', number];
const HOMES: Record<number, Partial<Record<PartId, Home>>> = {
  3: { kabina: ['R', 0.24], bak: ['L', 0.5], dvigatel: ['R', 0.74] },
  4: { kabina: ['R', 0.2], bak: ['L', 0.42], dvigatel: ['R', 0.66], qanot: ['B', 0.5] },
  5: { kabina: ['R', 0.2], bak: ['L', 0.42], dvigatel: ['R', 0.66], qanot: ['B', 0.36], oyna: ['B', 0.82] },
};

export function Assemble(p: { onDone: () => void }) {
  const g = useGame();
  const ids = PART_SETS[g.level]!;
  const [ref, size] = useSize<HTMLDivElement>();
  const [placed, setPlaced] = useState<string[]>([]);
  const [fuel, setFuel] = useState(false);
  const flip = useMemo(() => (Math.random() < 0.5 ? 1 : -1), []);
  const first = useRef(g.data('n') === 0);
  const separateWindow = ids.includes('oyna');

  // 1 birlik necha piksel: raketa sahnaga sig'ishi kerak
  const tall = ids.length === 3 ? 0.8 : 0.64;
  const u = size.h ? Math.min((size.w * 0.46) / 200, (size.h * tall) / 340) : 0;
  const rx = (size.w - 200 * u) / 2;
  const ry = ids.length === 3 ? Math.max(0, (size.h * 0.92 - 340 * u) / 2) : size.h * 0.03;
  const side = rx;
  const minBox = Math.min(70, side * 0.9);
  const below = ry + 340 * u + (size.h * 0.93 - ry - 340 * u) / 2;

  const [picked, setPicked] = useState<string | null>(null);
  const dnd = useDnD({
    onPick: setPicked,
    accepts: (i, t) => i === t,
    onDrop: (i, t) => i === t,
    onPlaced: (i) => {
      g.report('motorika', true);
      g.say(`asm.${i}`);
      setPlaced((l) => (l.includes(i) ? l : [...l, i]));
    },
    snap: 64,
  });

  useEffect(() => {
    g.setData('n', g.data('n') + 1);
    g.progress(0, 5);
    g.say('asm.start');
  }, []);

  // Birinchi marta o'ynayotgan kichkintoyga namoyish: Hudhud bitta qismni o'zi qo'yadi
  useEffect(() => {
    if (!u || !first.current || g.level !== 0) return;
    first.current = false;
    const t = later(() => {
      g.say('asm.demo', undefined, 'point');
      dnd.send('dvigatel', 'dvigatel');
    }, 1400);
    return () => clearTimeout(t);
  }, [u > 0]);

  useEffect(() => {
    if (placed.length !== ids.length) return;
    const t = later(() => {
      sfx('ok');
      g.say('asm.done', undefined, 'happy');
    }, 700);
    const t2 = later(() => (g.level === 2 ? setFuel(true) : p.onDone()), 2600);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, [placed.length]);

  const next = ids.find((i) => !placed.includes(i));

  if (fuel) return <Fuel onDone={p.onDone} />;

  return (
    <div ref={ref} class="rk rk--shop">
      <div class="rk-shop__floor" />
      {u > 0 && (
        <>
          <div
            class="rk-outline"
            style={{ left: px(rx), top: px(ry), width: px(200 * u), height: px(340 * u) }}
            data-right={mark(!!picked)}
            onPointerUp={() => {
              // Qism tanlangan bo'lsa, konturning istalgan joyini bosish uni o'z o'rniga yuboradi
              if (picked) dnd.send(picked, picked);
            }}
          >
            <Outline parts={ids} placed={placed} />
            {ids.map((id) => {
              const q = PARTS[id];
              return <div key={id} class="rk-slot" style={{ left: px(q.x * u), top: px(q.y * u), width: px(q.w * u), height: px(q.h * u) }} {...dnd.target(id)} onPointerUp={undefined} />;
            })}
          </div>
          {ids.map((id) => {
            const q = PARTS[id];
            const [where, f] = HOMES[ids.length]![id]!;
            const w = Math.max(q.w * u, minBox);
            const h = Math.max(q.h * u, minBox);
            const left = (where === 'L') === flip > 0;
            const cx = where === 'B' ? size.w * (flip > 0 ? f : 1 - f) : left ? side / 2 : size.w - side / 2;
            const cy = where === 'B' ? below : ry + 340 * u * f;
            return (
              <div
                key={id}
                class={`rk-part draggable ${placed.includes(id) ? 'is-placed' : ''}`}
                style={{ left: px(cx - w / 2), top: px(cy - h / 2), width: px(w), height: px(h), zIndex: 10 + q.z }}
                data-placed={placed.includes(id) ? '1' : undefined}
                data-right={mark(!picked && id === next)}
                {...dnd.item(id)}
              >
                <div style={{ flex: 'none', width: px(q.w * u), height: px(q.h * u) }}>
                  <PartArt id={id} withWindow={id === 'bak' && !separateWindow} />
                </div>
              </div>
            );
          })}
        </>
      )}
      <HintHand
        dep={placed.length}
        delay={placed.length === 0 ? 3000 : 4500}
        show={!!next && u > 0}
        from={() => (next ? dnd.el(next) : null)}
        to={() => (next ? dnd.targetEl(next) : null)}
      />
    </div>
  );
}

/** Yoqilg'i quyish: kerakli sonni sanab bosish. */
function Fuel(p: { onDone: () => void }) {
  const g = useGame();
  const N = useMemo(() => 3 + Math.floor(Math.random() * 4), []);
  const [n, setN] = useState(0);
  const [bad, setBad] = useState(0);
  const [state, setState] = useState<'play' | 'ok' | 'no'>('play');
  const pump = useRef<HTMLButtonElement>(null);
  const check = useRef<HTMLDivElement>(null);
  const CELLS = 8;

  useEffect(() => {
    g.say('fuel.start', { N });
  }, []);

  const add = () => {
    if (state !== 'play' || n >= CELLS) return;
    tone({ freq: 262 * Math.pow(2, n / 12), dur: 0.14, type: 'sine', gain: 0.25 });
    haptic('tap');
    setN(n + 1);
  };
  const confirm = () => {
    if (state !== 'play' || n === 0) return;
    if (n === N) {
      setState('ok');
      sfx('ok');
      haptic('success');
      g.report('sanash', bad === 0);
      g.say('fuel.ok', { N }, 'happy');
      later(p.onDone, 1800);
    } else {
      setState('no');
      sfx('no');
      haptic('error');
      setBad(bad + 1);
      g.say(n > N ? 'fuel.more' : 'fuel.less', { n, N }, 'think');
      later(() => {
        setN(0);
        setState('play');
      }, 1900);
    }
  };

  return (
    <div class="rk rk--shop">
      <div class="rk-shop__floor" />
      <div class="rk-fuel">
        <div class="rk-fuel__rocket">
          <RocketArt />
        </div>
        <div class={`rk-tank ${state === 'no' ? 'is-no' : ''} ${state === 'ok' ? 'is-ok' : ''}`}>
          {Array.from({ length: CELLS }, (_, i) => {
            const k = CELLS - i;
            return (
              <div key={k} class={`rk-tank__cell ${k <= n ? 'is-full' : ''} ${k === N ? 'is-goal' : ''} ${bad >= 2 && k <= N && k > n ? 'is-hint' : ''}`}>
                {k === N && <span class="rk-tank__flag">{N}</span>}
              </div>
            );
          })}
        </div>
        <div class="rk-fuel__side">
          <div class="rk-fuel__count" data-testid="fuel-count">{n}</div>
          <button ref={pump} type="button" class="rk-pump" data-testid="fuel-add" data-right={mark(state === 'play' && n < N)} {...tap(add, { sound: false, haptic: false })}>
            <Pic id={'fe:fuel-pump'} />
          </button>
          <div ref={check} data-right={mark(state === 'play' && n === N)}>
            <Btn round kind="green" icon="check" label="Tayyor" disabled={n === 0 || state !== 'play'} onTap={confirm} testid="fuel-ok" />
          </div>
        </div>
      </div>
      <HintHand dep={`${n}:${state}`} delay={4000} show={state === 'play'} from={() => (n === N ? check.current : n < N ? pump.current : null)} />
    </div>
  );
}
