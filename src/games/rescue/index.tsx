/** Shahar qutqaruvchilari: svetofor, 101–104 raqamlari, sirenalar va yo'l belgilari. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { sfx, tone } from '@/platform/audio';
import { later, mark, shuffle } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { ModeMenu, useGame, type GameDef, type ModeDef } from '@/ui/game';
import { Hudhud } from '@/ui/Hudhud';
import { Btn, HintHand, Icon, Pic } from '@/ui/kit';
import { awardUpTo, Choices, useSteps } from '@/ui/mech';
import { tap } from '@/ui/tap';
import { cardOf, makeCalls, PLACES, SIGNS, signOptions, SIREN_IDS, sirenOptions, svc, type Service, type SvcId } from './data';
import { lines } from './lines';
import { siren } from './sound';
import './rescue.css';

const MODES: ModeDef[] = [
  { id: 'light', title: 'Svetofor', icon: 'im:a/rescue/svetofor.svg' },
  { id: 'call', title: 'Kim yordam beradi?', icon: 'fe:telephone-receiver' },
  { id: 'siren', title: 'Ovozidan top', icon: 'fe:police-car-light' },
  { id: 'signs', title: 'Yoʻl belgilari', icon: 'im:a/rescue/zebra.svg', minLevel: 1 },
];

/* ---------- Svetofor ---------- */

type Phase = 'red' | 'pre' | 'green' | 'post';
const CYCLE: Phase[] = ['red', 'pre', 'green', 'post'];
const DUR: Record<Phase, number> = { red: 4000, pre: 1300, green: 6500, post: 1100 };

function Lamp(p: { phase: Phase }) {
  const on = p.phase === 'red' ? 'r' : p.phase === 'green' ? 'g' : 'y';
  return (
    <div class="rs-lamp">
      <i class={`rs-lamp__l rs-lamp__l--r ${on === 'r' ? 'is-on' : ''}`}>
        <svg viewBox="0 0 24 24" fill="#fff">
          <circle cx="12" cy="5" r="2.7" />
          <rect x="9.300" y="8.400" width="5.400" height="8" rx="1.600" />
          <rect x="9.600" y="15.500" width="2.100" height="6.500" rx="1" />
          <rect x="12.300" y="15.500" width="2.100" height="6.500" rx="1" />
        </svg>
      </i>
      <i class={`rs-lamp__l rs-lamp__l--y ${on === 'y' ? 'is-on' : ''}`} />
      <i class={`rs-lamp__l rs-lamp__l--g ${on === 'g' ? 'is-on' : ''}`}>
        <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-linecap="round">
          <circle cx="13" cy="4.800" r="2.700" fill="#fff" stroke="none" />
          <path d="M12.500 9 11.500 15" stroke-width="3.600" />
          <path d="M11.500 15 8 21.500M11.500 15l4 6" stroke-width="2.600" />
          <path d="M12.300 10 8.500 13.500M12.300 10l3.700 2.500" stroke-width="2" />
        </svg>
      </i>
    </div>
  );
}

function Light() {
  const g = useGame();
  const hard = g.level === 2;
  const [round, setRound] = useState(0);
  const [step, setStep] = useState(0);
  const [walk, setWalk] = useState<'wait' | 'go' | 'over'>('wait');
  const [look, setLook] = useState(0);
  const clean = useRef(true);
  const btn = useRef<HTMLDivElement>(null);
  const phase = CYCLE[step]!;
  const place = PLACES[round]!;
  const green = phase === 'green';

  useEffect(() => {
    g.progress(round, PLACES.length);
    g.say(place.line);
  }, [round]);

  // Svetofor aylanishi: Hudhud yo'lda bo'lganda to'xtab turadi; qarash tugmasi bosilsa, yashil uzayadi
  useEffect(() => {
    if (walk !== 'wait') return;
    const t = later(() => {
      setStep((step + 1) % CYCLE.length);
      if (phase === 'green') setLook(0);
    }, DUR[phase]);
    return () => clearTimeout(t);
  }, [step, walk, look]);

  useEffect(() => {
    if (green && g.level === 0 && walk === 'wait') g.say('l.green', undefined, 'point');
  }, [green]);

  const cross = () => {
    if (walk !== 'wait') return;
    if (!green) {
      clean.current = false;
      sfx('no');
      haptic('error');
      g.say(phase === 'red' ? 'l.red' : 'l.yellow', undefined, 'think');
      return;
    }
    if (hard && look < 2) {
      g.say('l.look', undefined, 'point');
      return;
    }
    setWalk('go');
    sfx('go');
    later(() => {
      setWalk('over');
      sfx('ok');
      haptic('success');
      g.report('diqqat', clean.current);
      g.say('l.ok', undefined, 'happy');
      later(() => {
        if (round + 1 < PLACES.length) {
          clean.current = true;
          setLook(0);
          setStep(0);
          setWalk('wait');
          setRound(round + 1);
        } else {
          g.progress(PLACES.length, PLACES.length);
          g.award('re.svetofor');
          g.say('l.done', undefined, 'happy');
          later(() => g.finish(), 1800);
        }
      }, 1700);
    }, 1500);
  };

  const lookAt = (side: 1 | 2) => {
    if (walk !== 'wait') return;
    if (!green) {
      g.say('l.lookred', undefined, 'think');
      return;
    }
    if (side === 2 && look < 1) {
      g.say('l.leftfirst', undefined, 'point');
      return;
    }
    if (look >= side) return;
    setLook(side);
    sfx('pop');
    g.say(side === 1 ? 'l.left' : 'l.right');
  };

  const cars = phase === 'red' ? 'is-leave' : 'is-arrive';
  return (
    <div class="rs-road">
      <div class="rs-far">
        <span class="rs-place pop" key={round}>
          <Pic id={place.pic} />
        </span>
        <Lamp phase={phase} />
      </div>
      <div class="rs-asph">
        <div class="rs-zebra" />
        <span class={`rs-car rs-car--b ${cars}`}>
          <Pic id={'fe:automobile'} />
        </span>
        <span class={`rs-car rs-car--a ${cars}`}>
          <Pic id={'fe:taxi'} />
        </span>
        {phase === 'red' && (
          <>
            <span class="rs-car rs-car--b is-pass">
              <Pic id={'fe:bus'} />
            </span>
            <span class="rs-car rs-car--a is-pass">
              <Pic id={'fe:sport-utility-vehicle'} />
            </span>
          </>
        )}
      </div>
      <div class="rs-near">
        <div class="rs-ctl">
          {hard && (
            <button type="button" class={`rs-look ${look >= 1 ? 'is-done' : ''}`} data-right={mark(green && look === 0 && walk === 'wait')} data-testid="look-left" {...tap(() => lookAt(1), { sound: false })}>
              <Icon name="left" size="1.3rem" />
              <Pic id={'fe:eyes'} />
              <b>Chapga</b>
            </button>
          )}
          <div ref={btn} data-right={mark(green && walk === 'wait' && (!hard || look === 2))}>
            <Btn kind="green" size="lg" testid="cross" onTap={cross} sound={false} class={green && walk === 'wait' && (!hard || look === 2) ? 'is-ready' : ''}>
              Oʻtish
            </Btn>
          </div>
          {hard && (
            <button type="button" class={`rs-look ${look >= 2 ? 'is-done' : ''}`} data-right={mark(green && look === 1 && walk === 'wait')} data-testid="look-right" {...tap(() => lookAt(2), { sound: false })}>
              <b>Oʻngga</b>
              <Pic id={'fe:eyes'} />
              <Icon name="right" size="1.3rem" />
            </button>
          )}
        </div>
      </div>
      <div class={`rs-bird is-${walk} ${look === 1 ? 'is-left' : look === 2 ? 'is-right' : ''}`} key={round}>
        <Hudhud mood={walk === 'over' ? 'happy' : 'idle'} flip={look === 1} />
      </div>
      <HintHand show={g.level === 0 && green && walk === 'wait'} delay={900} dep={`${round}.${step}`} from={() => btn.current} />
    </div>
  );
}

/* ---------- Favqulodda vaziyatlar ---------- */

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

function Dial(p: { svc: Service; onDone: () => void }) {
  const g = useGame();
  const [typed, setTyped] = useState('');
  const [bad, setBad] = useState(0);
  const [shake, setShake] = useState<string | null>(null);
  const next = p.svc.id[typed.length];
  const spoken = p.svc.id.split('').join('-');
  const glow = (g.level === 0 || bad >= 2) && typed.length < 3;
  useEffect(() => {
    g.say(['c.dial', 'c.dialm', 'c.dialh'][g.level]!, { n: p.svc.name, a: spoken });
  }, []);
  const press = (d: string) => {
    if (typed.length >= 3) return;
    if (d === next) {
      tone({ freq: 520 + Number(d) * 45, dur: 0.14, type: 'sine', gain: 0.2 });
      haptic('tap');
      const now = typed + d;
      setTyped(now);
      if (now.length === 3) {
        g.report('xotira', bad === 0);
        later(p.onDone, 800);
      }
    } else {
      sfx('no');
      haptic('error');
      setBad(bad + 1);
      setShake(d);
      g.say('c.no', undefined, 'think');
      later(() => setShake(null), 450);
    }
  };
  return (
    <div class="rs-phone pop">
      <div class="rs-phone__screen" style={{ '--c': p.svc.color }}>
        <Pic id={p.svc.car} />
        <div class="rs-phone__num">
          {[0, 1, 2].map((i) => (
            <span key={i} class={typed[i] ? 'is-in' : ''}>
              {typed[i] ?? (g.level < 2 || bad >= 2 ? p.svc.id[i] : '')}
            </span>
          ))}
        </div>
      </div>
      <div class="rs-keys">
        {KEYS.map((d) => (
          <button
            key={d}
            type="button"
            class={`rs-key ${glow && d === next ? 'is-glow' : ''} ${shake === d ? 'is-shake' : ''} ${d === '0' ? 'rs-key--zero' : ''}`}
            data-right={mark(d === next && typed.length < 3)}
            data-key={d}
            {...tap(() => press(d), { sound: false, haptic: false })}
          >
            {d}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Mashina sirena chalib yo'lga chiqadi. */
function Drive(p: { svc: Service; onEnd: () => void }) {
  useEffect(() => {
    const stop = siren(p.svc.id, 2.2);
    const t = later(p.onEnd, 2500);
    return () => {
      clearTimeout(t);
      stop();
    };
  }, []);
  return (
    <div class="rs-drive">
      <div class="rs-drive__road">
        <span class="rs-drive__car">
          <Pic id={p.svc.car} />
        </span>
      </div>
      <b style={{ color: p.svc.color }}>{p.svc.id}</b>
    </div>
  );
}

function Call() {
  const g = useGame();
  const tasks = useMemo(() => makeCalls(g.level), []);
  const [stage, setStage] = useState<'who' | 'dial' | 'drive'>('who');
  const [ok] = useState<string[]>([]);
  const s = useSteps(tasks.length, () => {
    awardUpTo(g, ok.length ? ok : [cardOf(tasks[0]!.scene.svc)], 2);
    g.say('c.done');
    later(() => g.finish(), 2600);
  });
  const t = tasks[s.at]!;
  const sv = svc(t.scene.svc);
  useEffect(() => {
    setStage('who');
    if (s.at === 0) g.say('c.intro');
    const tm = later(() => g.say('c.who', undefined, 'think'), s.at === 0 ? 3200 : 0);
    return () => clearTimeout(tm);
  }, [s.at]);
  return (
    <div class="rs-wrap" key={`${s.at}.${stage}`}>
      {stage === 'who' && (
        <>
          <div class="rs-case pop">
            <div class="rs-case__pics">
              <Pic id={t.scene.pics[0]} />
              <Pic id={t.scene.pics[1]} class="rs-case__b" />
            </div>
            <b>{t.scene.text}</b>
          </div>
          <Choices
            opts={t.options.map((o) => ({ id: o.id, pic: o.car, label: o.name }))}
            answer={sv.id}
            skill="dunyoqarash"
            cols={t.options.length === 3 ? 3 : 2}
            small={t.options.length === 4}
            pause={1500}
            onPick={(id, right) => {
              g.say(right ? 'c.right' : 'c.wrong', { n: svc(id).name }, right ? 'happy' : 'think');
              return false;
            }}
            onDone={(first) => {
              if (first) ok.push(cardOf(sv.id));
              setStage('dial');
            }}
          />
        </>
      )}
      {stage === 'dial' && (
        <Dial
          svc={sv}
          onDone={() => {
            g.say('c.sent', { n: sv.name, a: sv.id }, 'happy');
            setStage('drive');
          }}
        />
      )}
      {stage === 'drive' && <Drive svc={sv} onEnd={s.next} />}
    </div>
  );
}

/* ---------- Ovozidan top ---------- */

const WAVES: Record<string, string> = {
  '101': 'M2 22 C14 22 16 4 28 4 S42 22 54 22 68 4 80 4 94 22 98 22',
  '102': 'M2 22 14 4V22L26 4V22L38 4V22L50 4V22L62 4V22L74 4V22L86 4V22L98 4',
  '103': 'M2 6H18V20H34V6H50V20H66V6H82V20H98',
};

function Wave(p: { kind: string; color: string; live?: boolean }) {
  return (
    <svg class={`rs-wave ${p.live ? 'is-live' : ''}`} viewBox="0 0 100 26" preserveAspectRatio="none">
      <path d={WAVES[p.kind]} fill="none" stroke={p.color} stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />
    </svg>
  );
}

function Sirens() {
  const g = useGame();
  const order = useMemo(() => shuffle(SIREN_IDS), []);
  const s = useSteps(order.length, () => {
    awardUpTo(g, order.map(cardOf), 1);
    g.say('s.done');
    later(() => g.finish(), 2200);
  });
  const cur = order[s.at]! as SvcId;
  const opts = useMemo(() => sirenOptions(cur, g.level), [s.at]);
  const [playing, setPlaying] = useState(false);
  const stop = useRef<(() => void) | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const play = () => {
    stop.current?.();
    clearTimeout(timer.current);
    stop.current = siren(cur, 2.6);
    setPlaying(true);
    timer.current = later(() => setPlaying(false), 2600);
  };
  useEffect(() => {
    g.say('s.ask');
    const t = later(play, 700);
    return () => {
      clearTimeout(t);
      clearTimeout(timer.current);
      stop.current?.();
      setPlaying(false);
    };
  }, [s.at]);
  return (
    <div class="rs-wrap" key={s.at}>
      <button type="button" class={`rs-player ${playing ? 'is-on' : ''}`} data-testid="siren-play" {...tap(play, { sound: false })}>
        <span class="rs-player__ico">
          <Pic id={'fe:speaker-high-volume'} />
        </span>
        <Wave kind={cur} color="#fff" live={playing} />
      </button>
      <Choices
        opts={opts.map((o) => ({
          id: o.id,
          pic: o.car,
          label: o.name,
          node: g.level < 2 ? <Wave kind={o.id} color={o.color} /> : undefined,
        }))}
        answer={cur}
        skill="diqqat"
        cols={opts.length === 3 ? 3 : 2}
        pause={1700}
        onPick={(id, right) => {
          if (right) {
            stop.current?.();
            g.say('s.ok', { n: svc(id).name }, 'happy');
          }
          return right ? false : undefined;
        }}
        onDone={s.next}
      />
    </div>
  );
}

/* ---------- Yo'l belgilari ---------- */

function Signs() {
  const g = useGame();
  const order = useMemo(() => shuffle(SIGNS), []);
  const [ok] = useState<string[]>([]);
  const s = useSteps(order.length, () => {
    awardUpTo(g, ok.length ? ok : [cardOf(order[0]!.id)], 2);
    g.say('g.done', undefined, 'happy');
    later(() => g.finish(), 2000);
  });
  const cur = order[s.at]!;
  const opts = useMemo(() => signOptions(cur, g.level), [s.at]);
  useEffect(() => {
    g.say(`${g.level === 2 ? 'g.q2' : 'g.q'}.${cur.id}`, undefined, 'think');
  }, [s.at]);
  return (
    <div class="rs-wrap" key={s.at}>
      <Choices
        class="rs-signs"
        opts={opts.map((o) => ({ id: o.id, pic: o.pic }))}
        answer={cur.id}
        skill="dunyoqarash"
        cols={opts.length === 3 ? 3 : 2}
        pause={2000}
        onPick={(id, right) => {
          if (right) g.say(`g.ok.${id}`, undefined, 'happy');
          else g.say('g.name', { n: SIGNS.find((x) => x.id === id)!.name }, 'think');
          return false;
        }}
        onDone={(first) => {
          if (first) ok.push(cardOf(cur.id));
          s.next();
        }}
      />
    </div>
  );
}

function Game() {
  const [mode, setMode] = useState<string | null>(null);
  if (!mode) return <ModeMenu modes={MODES} onPick={setMode} />;
  if (mode === 'light') return <Light />;
  if (mode === 'call') return <Call />;
  if (mode === 'siren') return <Sirens />;
  return <Signs />;
}

const def: GameDef = { lines, Game };
export default def;
