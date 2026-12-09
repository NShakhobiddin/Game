/** Robotni uyiga olib bor: buyruqlar ketma-ketligini tuzish, bajarish va xatoni tuzatish. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { sfx, tone } from '@/platform/audio';
import { later, mark, wait } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { useGame, type GameDef } from '@/ui/game';
import { HintHand, Icon, Pic, type IconName } from '@/ui/kit';
import { awardUpTo } from '@/ui/mech';
import { tap } from '@/ui/tap';
import { DIRS, LEVELS, simulate, solve, type Cmd, type Dir, type Level } from './data';
import { lines } from './lines';
import './robot.css';

const ARROW: Record<Dir, IconName> = { U: 'up', D: 'down', L: 'left', R: 'right' };
const NAME: Record<Dir, string> = { U: 'Yuqoriga', D: 'Pastga', L: 'Chapga', R: 'Oʻngga' };
const ROUNDS = 3;

type Action = { kind: 'add'; dir: Dir } | { kind: 'rep'; times: number } | { kind: 'del'; i: number } | { kind: 'run' };

/** Namunaviy yechimga yetish uchun navbatdagi qadam (yordam va avtomatik sinov uchun). */
function nextAction(prog: Cmd[], sol: Cmd[]): Action {
  for (let i = 0; ; i++) {
    const p = prog[i];
    const s = sol[i];
    if (!p) return s ? { kind: 'add', dir: s.dir } : { kind: 'run' };
    if (!s || p.dir !== s.dir) return { kind: 'del', i };
    if (p.times !== s.times) return i === prog.length - 1 ? { kind: 'rep', times: s.times } : { kind: 'del', i };
  }
}

function Board(p: { lv: Level; label: string; guide: boolean; say: string; onWin: (fixed: boolean) => void }) {
  const g = useGame();
  const { lv } = p;
  const sol = useMemo(() => solve(lv) ?? [], [lv]);
  const [prog, setProg] = useState<Cmd[]>([]);
  const [pos, setPos] = useState({ x: lv.start[0], y: lv.start[1] });
  const [got, setGot] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const [active, setActive] = useState(-1);
  const [bad, setBad] = useState(-1);
  const [bump, setBump] = useState(false);
  const [fails, setFails] = useState(0);
  const [won, setWon] = useState(false);
  const alive = useRef(true);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    g.say(p.say);
    return () => {
      alive.current = false;
    };
  }, []);

  const idle = !running && !won;
  const add = (dir: Dir) => {
    if (!idle) return;
    if (prog.length >= lv.max) {
      sfx('no');
      g.say('rb.full', undefined, 'think');
      return;
    }
    sfx('pick');
    haptic('tap');
    setBad(-1);
    setProg([...prog, { dir, times: 1 }]);
  };
  const repeat = (times: number) => {
    if (!idle || !prog.length) return;
    sfx('pick');
    haptic('tap');
    setBad(-1);
    setProg(prog.map((c, i) => (i === prog.length - 1 ? { ...c, times: c.times === times ? 1 : times } : c)));
  };
  const remove = (i: number) => {
    if (!idle) return;
    sfx('close');
    setBad(-1);
    setProg(prog.filter((_, k) => k !== i));
  };
  const run = async () => {
    if (!idle) return;
    if (!prog.length) {
      g.say('rb.empty', undefined, 'point');
      return;
    }
    setRunning(true);
    setBad(-1);
    const tr = simulate(lv, prog);
    for (const [i, st] of tr.path.entries()) {
      setActive(st.cmd);
      setPos({ x: st.x, y: st.y });
      tone({ freq: 440 + (i % 8) * 40, dur: 0.09, type: 'triangle', gain: 0.16 });
      await wait(430);
      if (!alive.current) return;
      if (st.star) {
        setGot((s) => [...s, st.star!]);
        sfx('star');
      }
    }
    if (tr.outcome === 'win') {
      setActive(-1);
      setWon(true);
      sfx('ok');
      haptic('success');
      g.report('mantiq', fails === 0);
      g.say(fails > 0 ? 'rb.fixed' : 'rb.win', undefined, 'happy');
      await wait(2000);
      if (alive.current) p.onWin(fails > 0);
      return;
    }
    sfx('no');
    haptic('error');
    setFails(fails + 1);
    if (tr.bad !== undefined) {
      setBad(tr.bad);
      setActive(tr.bad);
      setBump(true);
    }
    g.say(`rb.${tr.outcome}`, undefined, 'think');
    await wait(1500);
    if (!alive.current) return;
    setBump(false);
    setActive(-1);
    setPos({ x: lv.start[0], y: lv.start[1] });
    setGot([]);
    setRunning(false);
  };

  const act = nextAction(prog, sol);
  const guide = idle && (p.guide || fails >= 2);
  const glow = (on: boolean): string => (guide && on ? 'is-glow' : '');
  const cells = Array.from({ length: lv.size * lv.size }, (_, i) => ({ x: i % lv.size, y: Math.floor(i / lv.size) }));
  const pct = 100 / lv.size;
  return (
    <div class="rb" ref={host}>
      <div class="rb-top">
        <span class="rb-no">{p.label}</span>
        {lv.stars.length > 0 && (
          <span class="rb-stars">
            {lv.stars.map((s) => (
              <span key={s} class={got.includes(s) ? 'is-got' : ''}>
                <Pic id={'fe:star'} />
              </span>
            ))}
          </span>
        )}
      </div>
      <div class="rb-board" style={{ gridTemplateColumns: `repeat(${lv.size}, 1fr)`, gridTemplateRows: `repeat(${lv.size}, 1fr)` }}>
        {cells.map((c) => {
          const k = `${c.x},${c.y}`;
          const home = c.x === lv.home[0] && c.y === lv.home[1];
          return (
            <div key={k} class={`rb-cell ${(c.x + c.y) % 2 ? 'is-alt' : ''} ${home ? 'is-home' : ''}`}>
              {home && <Pic id={'fe:house'} />}
              {lv.walls.includes(k) && <Pic id={'fe:rock'} />}
              {lv.stars.includes(k) && !got.includes(k) && <Pic id={'fe:star'} class="rb-star" />}
            </div>
          );
        })}
        <div class={`rb-bot ${bump ? 'is-bump' : ''} ${won ? 'is-won' : ''}`} style={{ width: `${pct}%`, height: `${pct}%`, transform: `translate(${pos.x * 100}%, ${pos.y * 100}%)` }}>
          <Pic id={'fe:robot'} />
        </div>
      </div>
      <div class="rb-prog">
        {Array.from({ length: lv.max }, (_, i) => {
          const c = prog[i];
          if (!c) return <span key={i} class={`rb-slot ${i === prog.length && idle ? 'is-next' : ''}`} />;
          return (
            <button
              key={i}
              type="button"
              class={`rb-slot is-full ${active === i ? 'is-active' : ''} ${bad === i ? 'is-bad' : ''} ${glow(act.kind === 'del' && act.i === i)}`}
              aria-label={`${NAME[c.dir]} – oʻchirish`}
              data-right={mark(idle && act.kind === 'del' && act.i === i)}
              {...tap(() => remove(i), { sound: false })}
            >
              <Icon name={ARROW[c.dir]} size="1.9rem" />
              {c.times > 1 && <b>×{c.times}</b>}
            </button>
          );
        })}
      </div>
      <div class="rb-keys">
        {DIRS.map((d) => (
          <button
            key={d}
            type="button"
            class={`rb-key ${glow(act.kind === 'add' && act.dir === d)}`}
            aria-label={NAME[d]}
            data-dir={d}
            data-right={mark(idle && act.kind === 'add' && act.dir === d)}
            {...tap(() => add(d), { sound: false, haptic: false })}
          >
            <Icon name={ARROW[d]} size="2.4rem" />
          </button>
        ))}
      </div>
      <div class="rb-acts">
        {lv.repeat &&
          [2, 3].map((t) => (
            <button
              key={t}
              type="button"
              class={`rb-rep ${glow(act.kind === 'rep' && act.times === t)}`}
              data-rep={t}
              data-right={mark(idle && act.kind === 'rep' && act.times === t)}
              {...tap(() => repeat(t), { sound: false, haptic: false })}
            >
              ×{t}
            </button>
          ))}
        <button type="button" class={`rb-run ${glow(act.kind === 'run')}`} aria-label="Boshlash" data-testid="run" data-right={mark(idle && act.kind === 'run')} disabled={!idle} {...tap(() => void run(), { sound: false })}>
          <Icon name="play" size="2.6rem" />
        </button>
        <button type="button" class="rb-clear" aria-label="Tozalash" disabled={!idle || !prog.length} {...tap(() => idle && (setProg([]), setBad(-1)), { sound: 'close' })}>
          <Icon name="again" size="1.7rem" />
        </button>
      </div>
      <HintHand show={guide} delay={1400} dep={`${prog.length}.${prog[prog.length - 1]?.times}.${fails}`} from={() => host.current?.querySelector('.is-glow')} />
    </div>
  );
}

function Game() {
  const g = useGame();
  const set = LEVELS[g.level]!;
  const key = `at${g.level}`;
  const first = useMemo(() => g.data(key) % set.length, []);
  const veryFirst = useMemo(() => g.level === 0 && g.data(key) === 0, []);
  const [n, setN] = useState(0);
  const [earned] = useState<string[]>(['rb.robot']);
  const idx = (first + n) % set.length;
  const lv = set[idx]!;
  useEffect(() => {
    g.progress(n, ROUNDS);
  }, [n]);
  const say = n === 0 ? (lv.repeat ? 'rb.rep' : 'rb.intro') : lv.stars.length && !set[(idx + set.length - 1) % set.length]!.stars.length ? 'rb.star' : 'rb.next';
  return (
    <Board
      key={`${g.level}.${idx}.${n}`}
      lv={lv}
      label={`${idx + 1} / ${set.length}`}
      guide={veryFirst && n === 0}
      say={n === 0 && lv.stars.length && !lv.repeat ? 'rb.star' : say}
      onWin={(fixed) => {
        g.setData(key, g.data(key) + 1);
        if (fixed) earned.push('rb.xato');
        if (lv.repeat) earned.push('rb.takror');
        if (n + 1 < ROUNDS) {
          setN(n + 1);
          return;
        }
        g.progress(ROUNDS, ROUNDS);
        awardUpTo(g, [...earned, 'rb.algoritm'], 2);
        g.say('rb.done', { n: ROUNDS }, 'happy');
        later(() => g.finish(), 2000);
      }}
    />
  );
}

const def: GameDef = { lines, Game };
export default def;
