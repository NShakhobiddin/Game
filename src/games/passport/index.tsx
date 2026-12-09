/** Dunyo pasporti: sayohat (globus, tanishuv, bayroqni bo'yash, muhr), juftlar, detektiv, poytaxtlar. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { COLORS, FLAGS } from '../../../art/lib/flags.mjs';
import { sfx } from '@/platform/audio';
import { later, mark, sample, shuffle } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { ModeMenu, useGame, type GameDef, type ModeDef } from '@/ui/game';
import { Btn, HintHand, Pic } from '@/ui/kit';
import { awardUpTo, Choices, Meet, Pairs, useSteps } from '@/ui/mech';
import { tap } from '@/ui/tap';
import { cardOf, country, detectRound, flagPic, GLOBES, known, nextCountry, type Country } from './data';
import { lines } from './lines';
import './passport.css';

const MODES: ModeDef[] = [
  { id: 'trip', title: 'Sayohat', icon: 'fe:globe-showing-asia-australia' },
  { id: 'pairs', title: 'Bayroq juftlari', icon: 'im:a/flags/uz.svg' },
  { id: 'detect', title: 'Bayroq detektivi', icon: 'fe:magnifying-glass-tilted-right', minLevel: 1 },
  { id: 'train', title: 'Poytaxt poyezdi', icon: 'fe:locomotive', minLevel: 2 },
];

/* ---------- Globus ---------- */

function Globe(p: { c: Country; onNext: () => void }) {
  const g = useGame();
  const [state, setState] = useState<'idle' | 'spin' | 'land'>('idle');
  const [face, setFace] = useState(0);
  const faces = Object.values(GLOBES);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    g.say('gl.spin');
  }, []);
  const spin = () => {
    if (state !== 'idle') return;
    setState('spin');
    sfx('whoosh');
    haptic('tap');
    for (let i = 1; i <= 6; i++) later(() => setFace(i), i * 230);
    later(() => {
      setFace(faces.indexOf(GLOBES[p.c.globe]));
      setState('land');
      sfx('ok');
      haptic('success');
      g.say('gl.land', { n: p.c.name }, 'happy');
    }, 1700);
  };
  return (
    <div class="pa-wrap">
      <button ref={btn} type="button" class={`pa-globe is-${state}`} data-testid="globe" data-right={mark(state === 'idle')} {...tap(spin, { sound: false })}>
        <Pic id={faces[face % faces.length]!} />
        {state === 'land' && (
          <span class="pa-pin pop">
            <Pic id={flagPic(p.c.id)} />
          </span>
        )}
      </button>
      <div class="pa-go" data-right={mark(state === 'land')}>
        {state === 'land' && <Btn round kind="green" icon="next" label="Davom etish" onTap={p.onNext} testid="next" />}
      </div>
      <HintHand show={state === 'idle'} delay={3500} from={() => btn.current} />
    </div>
  );
}

/* ---------- Bayroqni bo'yash ---------- */

const MARKS: Record<string, string> = { qizil: '●', kok: '■', havorang: '◆', yashil: '▲', sariq: '★', oq: '○', qora: '✚', zafar: '⬟' };

function Paint(p: { c: Country; onDone: () => void }) {
  const g = useGame();
  const fl = FLAGS[p.c.id]!;
  const regions = fl.regions;
  const pots = useMemo(() => {
    const need = [...new Set(regions.map((r) => r.color))];
    const extra = sample(Object.keys(COLORS).filter((c) => !need.includes(c)), g.level === 0 ? 1 : 2);
    return shuffle([...need, ...extra]);
  }, []);
  const [sel, setSel] = useState<string | null>(null);
  const [filled, setFilled] = useState<boolean[]>(regions.map(() => false));
  const [flash, setFlash] = useState<{ i: number; color: string } | null>(null);
  const [miss, setMiss] = useState(0);
  const [peek, setPeek] = useState(true);
  const [done, setDone] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const errors = useRef(0);
  const hard = g.level === 2;

  useEffect(() => {
    g.say(['pt.easy', 'pt.mid', 'pt.hard'][g.level]!);
    if (!hard) return;
    const t = later(() => {
      setPeek(false);
      g.say('pt.go');
    }, 3600);
    return () => clearTimeout(t);
  }, []);

  const target = filled.indexOf(false);
  const want = target >= 0 ? regions[target]!.color : null;
  const help = !done && (g.level === 0 ? miss >= 1 : miss >= 2);
  const paint = (i: number) => {
    if (done || filled[i]) return;
    if (!sel) {
      g.say('pt.pick', undefined, 'point');
      return;
    }
    // Oson bosqichda faqat yonib turgan hudud bo'yaladi
    const idx = g.level === 0 ? target : i;
    const r = regions[idx]!;
    if (r.color !== sel) {
      errors.current++;
      setMiss(miss + 1);
      setFlash({ i: idx, color: COLORS[sel]!.hex });
      sfx('no');
      haptic('error');
      g.say('pt.no', { c: COLORS[sel]!.name }, 'think');
      later(() => setFlash(null), 600);
      if (hard && miss + 1 >= 2) {
        setPeek(true);
        later(() => setPeek(false), 2500);
      }
      return;
    }
    const now = filled.map((v, k) => v || k === idx);
    setFilled(now);
    setMiss(0);
    sfx('snap');
    haptic('select');
    if (now.every(Boolean)) {
      setDone(true);
      setPeek(true);
      g.report('diqqat', errors.current === 0);
      later(() => sfx('ok'), 300);
      g.say('pt.done', { n: p.c.name }, 'happy');
      later(p.onDone, 2400);
    } else g.say('pt.yes', { c: COLORS[sel]!.name });
  };

  return (
    <div class="pa-wrap pa-paint" ref={host}>
      <div class={`pa-ref ${peek ? '' : 'is-hidden'}`}>
        <Pic id={flagPic(p.c.id)} />
        <b>{peek ? 'Namuna' : '?'}</b>
      </div>
      <svg class={`pa-flag ${done ? 'is-done' : ''}`} viewBox="0 0 300 200">
        <defs>
          <clipPath id="pa-clip">
            <rect width="300" height="200" rx="16" />
          </clipPath>
        </defs>
        <g clip-path="url(#pa-clip)">
          <rect width="300" height="200" fill="#EEF1F5" />
          {regions.map((r, i) => (
            <path
              key={i}
              d={r.d}
              fill={filled[i] ? r.hex : flash?.i === i ? flash.color : '#EEF1F5'}
              stroke="#AEB6C6"
              stroke-width={filled[i] ? 0 : 2.5}
              stroke-dasharray="7 6"
              class={`${flash?.i === i ? 'pa-reg is-flash' : 'pa-reg'} ${!done && g.level === 0 && i === target ? 'is-target' : ''}`}
            />
          ))}
          <g dangerouslySetInnerHTML={{ __html: fl.base ?? '' }} />
          <g class="pa-deco" dangerouslySetInnerHTML={{ __html: fl.deco }} />
          {regions.map((r, i) => (
            <path key={`h${i}`} d={r.hit ?? r.d} fill="transparent" data-region={i} {...tap(() => paint(i), { sound: false, haptic: false })} />
          ))}
          {target >= 0 && (
            <circle
              class="pa-at"
              cx={regions[target]!.at[0]}
              cy={regions[target]!.at[1]}
              r="7"
              fill="transparent"
              data-right={mark(!done && sel === want)}
              {...tap(() => paint(target), { sound: false, haptic: false })}
            />
          )}
        </g>
        <rect x="1.500" y="1.500" width="297" height="197" rx="15" fill="none" stroke="#000" stroke-opacity=".14" stroke-width="3" />
      </svg>
      <div class="pa-pots" style={{ '--n': pots.length <= 5 ? pots.length : Math.ceil(pots.length / 2) }}>
        {pots.map((c) => (
          <button
            key={c}
            type="button"
            class={`pa-pot ${sel === c ? 'is-sel' : ''} ${help && c === want && sel !== c ? 'is-glow' : ''}`}
            data-pot={c}
            data-right={mark(!done && c === want && sel !== c)}
            {...tap(() => {
              setSel(c);
              sfx('pick');
            }, { sound: false })}
          >
            <i style={{ background: COLORS[c]!.hex, color: c === 'oq' || c === 'sariq' ? '#5b6472' : '#fff' }}>{MARKS[c]}</i>
            <b>{COLORS[c]!.name}</b>
          </button>
        ))}
      </div>
      <HintHand show={help} delay={900} dep={`${sel}.${target}.${miss}`} from={() => host.current?.querySelector(sel === want ? '.pa-at' : '.pa-pot.is-glow')} />
    </div>
  );
}

/* ---------- Pasport muhri ---------- */

function Stamp(p: { c: Country; onDone: () => void }) {
  const g = useGame();
  const [on, setOn] = useState(false);
  useEffect(() => {
    g.say('st.ask', undefined, 'point');
  }, []);
  const press = () => {
    if (on) return;
    setOn(true);
    sfx('stamp');
    haptic('heavy');
    g.award(cardOf(p.c.id));
    g.say('st.done', { n: p.c.name }, 'happy');
    later(p.onDone, 2600);
  };
  return (
    <div class="pa-wrap">
      <div class="pa-pass">
        <div class="pa-pass__head">
          <Pic id={'fe:passport-control'} />
          <b>PASPORT</b>
        </div>
        <div class="pa-pass__spot">
          {on ? (
            <div class="pa-stamp">
              <Pic id={flagPic(p.c.id)} />
              <b>{p.c.name}</b>
              <i>{p.c.capital}</i>
            </div>
          ) : (
            <span>muhr joyi</span>
          )}
        </div>
      </div>
      <div data-right={mark(!on)}>
        <Btn kind="orange" size="lg" disabled={on} testid="stamp" onTap={press} sound={false}>
          Muhr bos!
        </Btn>
      </div>
    </div>
  );
}

/* ---------- Sayohat ---------- */

function Trip() {
  const g = useGame();
  const c = useMemo(() => nextCountry(g.has), []);
  const [step, setStep] = useState(0);
  useEffect(() => {
    g.progress(step, 4);
    if (step === 1) g.say(`fact.${c.id}`);
  }, [step]);
  if (step === 0) return <Globe c={c} onNext={() => setStep(1)} />;
  if (step === 1)
    return (
      <Meet title={c.name} sub={`Poytaxti – ${c.capital}`} onNext={() => setStep(2)}>
        <div class="pa-meet">
          <span class="pa-meet__flag pop">
            <Pic id={flagPic(c.id)} />
          </span>
          <span class="pa-meet__pic float">
            <Pic id={c.pic} />
          </span>
        </div>
        <div class="pa-hello pop">
          <b dir="auto">{c.hello[0]}</b>
          <i>[{c.hello[1]}]</i>
        </div>
      </Meet>
    );
  if (step === 2) return <Paint c={c} onDone={() => setStep(3)} />;
  return (
    <Stamp
      c={c}
      onDone={() => {
        g.progress(4, 4);
        g.finish();
      }}
    />
  );
}

/* ---------- Bayroq juftlari ---------- */

function FlagPairs() {
  const g = useGame();
  const set = useMemo(() => sample(known(g.has, 6), [2, 3, 4][g.level]!), []);
  useEffect(() => {
    g.say('pr.ask');
  }, []);
  return (
    <Pairs
      pairs={set.map((c) => ({ id: c.id, a: { id: `${c.id}a`, pic: flagPic(c.id) }, b: { id: `${c.id}b`, pic: flagPic(c.id) } }))}
      skill="xotira"
      hidden
      back="fe:globe-showing-europe-africa"
      cols={set.length === 3 ? 3 : 2}
      onMatch={(pr) => g.say('pr.match', { n: country(pr.id).name }, 'happy')}
      onDone={() => {
        awardUpTo(g, set.map((c) => cardOf(c.id)), 1);
        g.say('pr.done', undefined, 'happy');
        later(() => g.finish(), 2000);
      }}
    />
  );
}

/* ---------- Bayroq detektivi ---------- */

function Detect() {
  const g = useGame();
  const quiz = useMemo(() => detectRound(g.level), []);
  const s = useSteps(quiz.length, () => {
    g.say('dt.done', undefined, 'happy');
    later(() => g.finish(), 2000);
  });
  const q = quiz[s.at]!;
  useEffect(() => {
    g.say(`dt.${q.tag}`, undefined, 'think');
  }, [s.at]);
  return (
    <div class="pa-wrap" key={s.at}>
      <Choices
        class="pa-flags"
        opts={q.options.map((c) => ({ id: c.id, pic: flagPic(c.id) }))}
        answer={q.answers}
        skill="diqqat"
        cols={2}
        small={q.options.length > 4}
        pause={1600}
        onPick={(id, right) => {
          g.say(right ? 'dt.yes' : 'dt.no', { n: country(id).name }, right ? 'happy' : 'think');
          return false;
        }}
        onDone={s.next}
      />
    </div>
  );
}

/* ---------- Poytaxt poyezdi ---------- */

function Train() {
  const g = useGame();
  const set = useMemo(() => sample(known(g.has, 8), 4), []);
  useEffect(() => {
    g.say('tr.ask');
  }, []);
  return (
    <Pairs
      pairs={set.map((c) => ({ id: c.id, a: { id: `${c.id}a`, pic: flagPic(c.id), label: c.name }, b: { id: `${c.id}b`, pic: 'fe:locomotive', label: c.capital } }))}
      skill="xotira"
      cols={2}
      onMatch={(pr) => g.say('tr.match', { n: country(pr.id).name, c: country(pr.id).capital }, 'happy')}
      onDone={() => {
        g.say('tr.done', undefined, 'happy');
        later(() => g.finish(), 2200);
      }}
    />
  );
}

function Game() {
  const [mode, setMode] = useState<string | null>(null);
  if (!mode) return <ModeMenu modes={MODES} onPick={setMode} />;
  if (mode === 'trip') return <Trip />;
  if (mode === 'pairs') return <FlagPairs />;
  if (mode === 'detect') return <Detect />;
  return <Train />;
}

const def: GameDef = { lines, Game };
export default def;
