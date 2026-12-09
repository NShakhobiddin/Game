/** Vaqt mashinasi: ortiqchasini top, allomalar topshiriqlari, vaqt chizig'i, bobo-buvi topshirig'i. */
import { useEffect, useMemo, useState } from 'preact/hooks';
import { later, mark, sample } from '@/platform/env';
import { ModeMenu, useGame, type GameDef, type ModeDef } from '@/ui/game';
import { Btn, Pic } from '@/ui/kit';
import { awardUpTo, Choices, TapOrder } from '@/ui/mech';
import { BOBO_ASKS, cardOf, ERAS, habitTask, makeSky, makeSum, oddTask, timeline } from './data';
import { lines } from './lines';
import './time.css';

const MODES: ModeDef[] = [
  { id: 'odd', title: 'Ortiqchasini top', icon: 'fe:hourglass-not-done' },
  { id: 'xor', title: 'Al-Xorazmiy hisobi', icon: 'im:a/time/xorazmiy.svg' },
  { id: 'sino', title: 'Ibn Sino maslahati', icon: 'im:a/time/sino.svg' },
  { id: 'ulug', title: 'Ulugʻbek yulduzlari', icon: 'im:a/time/ulugbek.svg' },
  { id: 'line', title: 'Vaqt chizigʻi', icon: 'fe:scroll' },
  { id: 'bobo', title: 'Bobomning bolaligi', icon: 'fe:old-man' },
];

/** Bir nechta savoldan iborat raund: qadamlar hisobi va tugatish. */
function useSteps(total: number, onEnd: () => void) {
  const g = useGame();
  const [at, setAt] = useState(0);
  useEffect(() => {
    g.progress(at, total);
  }, [at]);
  return {
    at,
    next: () => {
      if (at + 1 < total) setAt(at + 1);
      else {
        g.progress(total, total);
        onEnd();
      }
    },
  };
}

function Odd() {
  const g = useGame();
  const tasks = useMemo(() => sample(ERAS, 4).map((e) => oddTask(e, g.level)), []);
  const [ok] = useState<string[]>([]);
  const s = useSteps(tasks.length, () => {
    awardUpTo(g, ok);
    g.finish();
  });
  const t = tasks[s.at]!;
  const answers = t.options.filter((o) => o.odd).map((o) => o.id);
  useEffect(() => {
    g.say(answers.length > 1 ? 'odd.ask2' : 'odd.ask', { e: t.era.name });
  }, [s.at]);
  return (
    <div class="ti-wrap" key={s.at}>
      <div class="ti-era pop">
        <Pic id={t.era.pic} />
        <b>{t.era.name}</b>
      </div>
      <Choices
        opts={t.options.map((o) => ({ id: o.id, pic: o.pic, label: o.name }))}
        answer={answers}
        skill="diqqat"
        cols={t.options.length === 4 ? 2 : t.options.length === 6 ? 3 : 4}
        small={t.options.length > 4}
        pause={1700}
        onPick={(id, right) => {
          const o = t.options.find((x) => x.id === id)!;
          g.say(right ? 'odd.yes' : 'odd.own', { n: o.name }, right ? 'happy' : 'think');
          return false;
        }}
        onDone={(first) => {
          if (first) ok.push(cardOf(t.era.id));
          s.next();
        }}
      />
    </div>
  );
}

function Xorazmiy() {
  const g = useGame();
  const sums = useMemo(() => Array.from({ length: 3 }, () => makeSum(g.level)), []);
  const s = useSteps(sums.length, () => {
    g.award('ti.xorazmiy');
    g.finish();
  });
  const q = sums[s.at]!;
  useEffect(() => {
    if (s.at === 0) g.say('xor.intro');
    const t = later(() => g.say(q.op === '+' ? 'xor.plus' : 'xor.minus', { a: q.a, b: q.b }), s.at === 0 ? 2600 : 0);
    return () => clearTimeout(t);
  }, [s.at]);
  const camels = (n: number, gone = 0) =>
    Array.from({ length: n }, (_, i) => (
      <span key={i} class={i >= n - gone ? 'is-gone' : ''}>
        <Pic id={'fe:two-hump-camel'} />
      </span>
    ));
  return (
    <div class="ti-wrap" key={s.at}>
      <div class="ti-sum">
        {q.op === '+' ? (
          <>
            <div class="ti-camels">{camels(q.a)}</div>
            <i>+</i>
            <div class="ti-camels">{camels(q.b)}</div>
          </>
        ) : (
          <div class="ti-camels ti-camels--wide">{camels(q.a, q.b)}</div>
        )}
        <div class="ti-sum__text">
          {q.a} {q.op === '+' ? '+' : '−'} {q.b} = ?
        </div>
      </div>
      <Choices
        class="ti-nums"
        opts={q.options.map((n) => ({ id: String(n), label: String(n) }))}
        answer={String(q.answer)}
        skill="sanash"
        cols={3}
        pause={1500}
        onPick={(_, right) => {
          if (right) g.say('xor.ok', { n: q.answer }, 'happy');
          return right ? false : undefined;
        }}
        onDone={s.next}
      />
    </div>
  );
}

function Sino() {
  const g = useGame();
  const tasks = useMemo(() => {
    const used: string[] = [];
    return Array.from({ length: 3 }, () => {
      const t = habitTask(g.level, used);
      used.push(...t.answers);
      return t;
    });
  }, []);
  const s = useSteps(tasks.length, () => {
    g.award('ti.sino');
    g.finish();
  });
  const t = tasks[s.at]!;
  useEffect(() => {
    g.say(t.answers.length > 1 ? 'sino.ask2' : 'sino.ask');
  }, [s.at]);
  return (
    <div class="ti-wrap" key={s.at}>
      <div class="ti-era pop">
        <Pic id={'im:a/time/sino.svg'} />
        <b>Ibn Sino</b>
      </div>
      <Choices
        opts={t.options.map((h) => ({ id: h.id, pic: h.pic, label: h.name }))}
        answer={t.answers}
        skill="dunyoqarash"
        cols={t.options.length === 3 ? 3 : 2}
        pause={1900}
        onPick={(id, right) => {
          if (right) g.say(`why.${id}`, undefined, 'happy');
          return right ? false : undefined;
        }}
        onDone={s.next}
      />
    </div>
  );
}

function Ulugbek() {
  const g = useGame();
  const skies = useMemo(() => Array.from({ length: 3 }, () => makeSky(g.level)), []);
  const s = useSteps(skies.length, () => {
    g.award('ti.ulugbek');
    g.finish();
  });
  const sky = skies[s.at]!;
  useEffect(() => {
    g.say('ulug.ask');
  }, [s.at]);
  return (
    <div class="ti-wrap" key={s.at}>
      <div class="ti-sky">
        {sky.stars.map((st, i) => (
          <span key={i} style={{ left: `${st.x}%`, top: `${st.y}%`, transform: `translate(-50%, -50%) scale(${st.s})`, animationDelay: `${(i % 5) * 0.3}s` }}>
            <Pic id={'fe:star'} />
          </span>
        ))}
      </div>
      <Choices
        class="ti-nums"
        opts={sky.options.map((n) => ({ id: String(n), label: String(n) }))}
        answer={String(sky.n)}
        skill="sanash"
        cols={3}
        pause={1500}
        onPick={(_, right) => {
          if (right) g.say('ulug.ok', { n: sky.n }, 'happy');
          return right ? false : undefined;
        }}
        onDone={s.next}
      />
    </div>
  );
}

function Line() {
  const g = useGame();
  const eras = useMemo(() => timeline(g.level), []);
  useEffect(() => {
    g.say('line.ask');
  }, []);
  return (
    <TapOrder
      items={eras.map((e) => ({ id: e.id, pic: e.pic, label: e.short }))}
      skill="mantiq"
      praise={false}
      onStep={(o) => g.say(`when.${o.id}`)}
      onDone={() => {
        g.say('line.done', undefined, 'happy');
        awardUpTo(g, eras.map((e) => cardOf(e.id)));
        later(() => g.finish(), 2000);
      }}
    />
  );
}

function Bobo() {
  const g = useGame();
  const ask = useMemo(() => BOBO_ASKS[g.data('bobo') % BOBO_ASKS.length]!, []);
  const [done, setDone] = useState(false);
  useEffect(() => {
    g.say('bobo.intro');
    const t = later(() => g.say(ask), 2400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div class="ti-wrap ti-bobo">
      <div class="ti-bobo__pics float">
        <Pic id={'fe:old-man'} />
        <Pic id={'fe:old-woman'} />
      </div>
      <div class="ti-bobo__card">{lines[ask]}</div>
      <div data-right={mark(!done)}>
        <Btn
          kind="green"
          icon="check"
          disabled={done}
          testid="bobo-ok"
          onTap={() => {
            setDone(true);
            g.setData('bobo', g.data('bobo') + 1);
            g.say('bobo.thanks', undefined, 'happy');
            g.award('ti.bobo');
            g.report('dunyoqarash', true);
            later(() => g.finish(), 1600);
          }}
        >
          Soʻrayman!
        </Btn>
      </div>
    </div>
  );
}

function Game() {
  const [mode, setMode] = useState<string | null>(null);
  if (!mode) return <ModeMenu modes={MODES} onPick={setMode} />;
  if (mode === 'odd') return <Odd />;
  if (mode === 'xor') return <Xorazmiy />;
  if (mode === 'sino') return <Sino />;
  if (mode === 'ulug') return <Ulugbek />;
  if (mode === 'line') return <Line />;
  return <Bobo />;
}

const def: GameDef = { lines, Game };
export default def;
