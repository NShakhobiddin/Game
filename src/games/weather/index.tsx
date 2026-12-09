/** Ob-havo sehrgari: kiyintirish, ob-havo yasash, fasllar, tomchining sayohati. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { sfx } from '@/platform/audio';
import { later, mark, sample, shuffle } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { ModeMenu, useGame, type GameDef, type ModeDef } from '@/ui/game';
import { Hudhud } from '@/ui/Hudhud';
import { HintHand, Pic } from '@/ui/kit';
import { awardUpTo, Choices, Sorter, TapOrder } from '@/ui/mech';
import { tap } from '@/ui/tap';
import { CLOTHES, DROP_STEPS, dressTask, ELEMENTS, makePlan, outcome, SEASONS, WEATHERS, type Element } from './data';
import { lines } from './lines';
import './weather.css';

const MODES: ModeDef[] = [
  { id: 'dress', title: 'Hudhudni kiyintir', icon: 'fe:scarf' },
  { id: 'make', title: 'Ob-havo yasash', icon: 'fe:rainbow' },
  { id: 'seasons', title: 'Fasllar', icon: 'fe:fallen-leaf' },
  { id: 'drop', title: 'Tomchining sayohati', icon: 'fe:droplet', minLevel: 2 },
];

/* ---------- Hudhudni kiyintir ---------- */

function Dress() {
  const g = useGame();
  const tasks = useMemo(() => shuffle(WEATHERS).map((w, i) => dressTask(w, g.level, g.level === 2 && i % 2 === 1)), []);
  const [at, setAt] = useState(0);
  const [worn, setWorn] = useState<string[]>([]);
  const [okCards] = useState<string[]>([]);
  const t = tasks[at]!;
  useEffect(() => {
    g.progress(at, tasks.length);
    setWorn([]);
    if (t.kind === 'odd') g.say('dress.odd', { w: t.weather.name });
    else g.say(t.answers.length === 1 ? 'dress.ask1' : 'dress.ask2', { w: t.weather.name, n: t.answers.length });
  }, [at]);
  return (
    <div class="we-dress" key={at} style={{ '--sky': t.weather.sky }}>
      <div class="we-dress__scene">
        <div class="we-dress__weather pop">
          <Pic id={t.weather.pic} />
        </div>
        <div class="we-dress__bird">
          <Hudhud mood={worn.length ? 'happy' : 'think'} />
        </div>
        <div class="we-dress__worn">
          {worn.map((id) => (
            <span key={id} class="pop">
              <Pic id={CLOTHES[id]!.pic} />
            </span>
          ))}
        </div>
      </div>
      <Choices
        opts={t.options.map((c) => ({ id: c.id, pic: c.pic, label: c.name }))}
        answer={t.answers}
        skill="mantiq"
        cols={t.options.length === 4 ? 2 : 3}
        small={t.options.length > 4}
        pause={1900}
        onPick={(id, right) => {
          if (!right) return;
          if (t.kind === 'pick') setWorn((w) => [...w, id]);
          const all = t.kind === 'odd' || worn.length + 1 >= t.answers.length;
          if (all) g.say(t.kind === 'odd' ? 'dress.oddok' : `dress.ok.${t.weather.id}`, undefined, 'happy');
          return false;
        }}
        onDone={(first) => {
          if (first && t.weather.card) okCards.push(t.weather.card);
          if (at + 1 < tasks.length) setAt(at + 1);
          else {
            g.progress(tasks.length, tasks.length);
            awardUpTo(g, okCards);
            g.finish();
          }
        }}
      />
    </div>
  );
}

/* ---------- Ob-havo yasash ---------- */

function Make() {
  const g = useGame();
  const plan = useMemo(() => makePlan(g.level), []);
  const [at, setAt] = useState(0);
  const [on, setOn] = useState<Set<Element>>(new Set());
  const [done, setDone] = useState(false);
  const moves = useRef(0);
  const host = useRef<HTMLDivElement>(null);
  const goal = plan.goals[at]!;
  const now = outcome(on);

  useEffect(() => {
    g.progress(at, plan.goals.length);
    g.say(`make.${goal.id}`);
    moves.current = 0;
  }, [at]);

  useEffect(() => {
    if (done || now !== goal.id) return;
    setDone(true);
    const t1 = later(() => {
      sfx('ok');
      haptic('success');
      g.report('mantiq', moves.current <= goal.recipe.length + 1);
      g.say(`make.ok.${goal.id}`, undefined, 'happy');
    }, 500);
    const t2 = later(() => {
      if (at + 1 < plan.goals.length) {
        setDone(false);
        setAt(at + 1);
      } else {
        g.progress(plan.goals.length, plan.goals.length);
        awardUpTo(g, plan.goals.map((x) => x.card).filter((c): c is string => !!c));
        g.finish();
      }
    }, 3200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [now, at]);

  const toggle = (id: Element) => {
    if (done) return;
    moves.current++;
    sfx(on.has(id) ? 'close' : 'open');
    const next = new Set(on);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setOn(next);
  };

  // Keyingi kerakli qadam: retseptda bor, lekin yoqilmagan narsa yoki ortiqcha yoqilgan narsa
  const wanted = (): Element | null => {
    for (const e of goal.recipe) if (!on.has(e)) return e;
    for (const e of plan.elements) if (on.has(e) && !goal.recipe.includes(e) && outcome(new Set([...on].filter((x) => x !== e))) !== now) return e;
    for (const e of plan.elements) if (on.has(e) && !goal.recipe.includes(e)) return e;
    return null;
  };
  const want = done ? null : wanted();

  return (
    <div ref={host} class="we-make">
      <div class={`we-sky is-${now} ${on.has('shamol') ? 'has-wind' : ''} ${on.has('sovuq') ? 'has-cold' : ''}`}>
        <div class="we-sky__goal pop" key={goal.id}>
          <Pic id={goal.pic} />
        </div>
        {on.has('quyosh') && (
          <div class="we-sky__sun pop">
            <Pic id={'fe:sun'} />
          </div>
        )}
        {now === 'kamalak' && (
          <div class="we-sky__rainbow pop">
            <Pic id={'fe:rainbow'} />
          </div>
        )}
        {on.has('bulut') && (
          <div class="we-sky__clouds pop">
            <Pic id={'fe:cloud'} />
            <Pic id={'fe:cloud'} />
          </div>
        )}
        {(now === 'yomgir' || now === 'kamalak') && <div class="we-sky__rain" />}
        {now === 'qor' && <div class="we-sky__snow" />}
        <div class="we-sky__tree">
          <Pic id={'fe:deciduous-tree'} />
        </div>
        <div class="we-sky__house">
          <Pic id={'fe:house'} />
        </div>
        <div class="we-sky__ground" />
      </div>
      <div class={`we-toggles we-toggles--${plan.elements.length}`}>
        {plan.elements.map((id) => {
          const e = ELEMENTS.find((x) => x.id === id)!;
          return (
            <button
              key={id}
              type="button"
              class={`we-toggle ${on.has(id) ? 'is-on' : ''}`}
              data-el={id}
              data-right={mark(want === id)}
              {...tap(() => toggle(id), { sound: false })}
            >
              <Pic id={e.pic} />
              <span>{e.name}</span>
              {on.has(id) && <i>✓</i>}
            </button>
          );
        })}
      </div>
      <HintHand dep={`${at}:${[...on].join()}`} delay={6000} show={!!want} from={() => (want ? host.current?.querySelector(`[data-el="${want}"]`) : null)} />
    </div>
  );
}

/* ---------- Fasllar ---------- */

function Seasons() {
  const g = useGame();
  const finish = () => {
    g.say('sea.done', undefined, 'happy');
    awardUpTo(g, SEASONS.map((s) => s.card));
    later(() => g.finish(), 1800);
  };
  useEffect(() => {
    if (g.level < 2) g.say(g.level === 0 ? 'sea.easy' : 'sea.tree');
  }, []);
  const months = useMemo(() => sample(SEASONS.flatMap((s) => s.months.map((m) => ({ id: m, label: m, pic: 'fe:spiral-calendar', bin: s.id }))), 8), []);
  if (g.level === 2) {
    return (
      <Sorter
        bins={SEASONS.map((s) => ({ id: s.id, label: s.name, pic: s.pic }))}
        items={months}
        skill="dunyoqarash"
        onShow={(it) => g.say('sea.month', { m: it.label! })}
        onPlaced={(it) => {
          g.say('sea.monthok', { m: it.label!, s: SEASONS.find((s) => s.id === it.bin)!.name.toLowerCase() }, 'happy');
          return false;
        }}
        onDone={finish}
      />
    );
  }
  const items = SEASONS.map((s) => (g.level === 0 ? { id: s.id, pic: s.pic, label: s.name } : { id: s.id, pic: s.tree, label: s.treeName }));
  return <TapOrder items={items} skill="mantiq" praise={false} onDone={finish} />;
}

/* ---------- Tomchining sayohati ---------- */

function Drop() {
  const g = useGame();
  useEffect(() => {
    g.say('drop.start');
  }, []);
  return (
    <TapOrder
      items={DROP_STEPS.map((s) => ({ id: s.id, pic: s.pic, label: s.label }))}
      skill="mantiq"
      praise={false}
      onStep={(o) => g.say(DROP_STEPS.find((s) => s.id === o.id)!.line)}
      onDone={() => {
        awardUpTo(g, ['we.yomgir', 'we.bulut'], 1);
        later(() => g.finish(), 2200);
      }}
    />
  );
}

function Game() {
  const [mode, setMode] = useState<string | null>(null);
  if (!mode) return <ModeMenu modes={MODES} onPick={setMode} />;
  if (mode === 'dress') return <Dress />;
  if (mode === 'make') return <Make />;
  if (mode === 'seasons') return <Seasons />;
  return <Drop />;
}

const def: GameDef = { lines, Game };
export default def;
