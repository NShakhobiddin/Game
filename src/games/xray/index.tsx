/** Rentgen ko'zoynak: tana a'zolari, hayvonlar skeleti, yurak va nafas, 5 sezgi, sog'lom odatlar. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { SUBJECTS, XRAY_BG } from '../../../art/lib/bodies.mjs';
import { sfx, tone } from '@/platform/audio';
import { later, mark } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { ModeMenu, useGame, type GameDef, type ModeDef } from '@/ui/game';
import { Btn, HintHand, Pic } from '@/ui/kit';
import { awardUpTo, Choices, useSteps } from '@/ui/mech';
import { tap } from '@/ui/tap';
import { animalRound, HABITS, organ, organRound, senseRound, SENSES, type Habit } from './data';
import { lines } from './lines';
import './xray.css';

const MODES: ModeDef[] = [
  { id: 'scan', title: 'Rentgen oynasi', icon: 'fe:magnifying-glass-tilted-left' },
  { id: 'pets', title: 'Hayvonlar ichida', icon: 'fe:fish' },
  { id: 'move', title: 'Yurak va nafas', icon: 'fe:red-heart' },
  { id: 'senses', title: '5 sezgi', icon: 'fe:eye' },
  { id: 'habits', title: 'Sogʻlom odatlar', icon: 'fe:toothbrush' },
];

/* ---------- Rentgen oynasi ---------- */

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

interface ScanProps {
  id: string;
  /** Topilishi kerak bo'lgan qism */
  target: string;
  /** Yo'l ko'rsatuvchi halqa */
  hint: boolean;
  /** Yorlig'i ko'rsatiladigan qism */
  tag: string | null;
  locked: boolean;
  onHit: (part: string) => void;
}

function Scan(p: ScanProps) {
  const sub = SUBJECTS[p.id]!;
  const [w, h] = sub.vb as [number, number];
  const R = sub.lens;
  const [pos, setPos] = useState<[number, number]>([w - R * 0.8, h - R * 0.9]);
  const [moved, setMoved] = useState(false);
  const ref = useRef<SVGSVGElement>(null);
  const drag = useRef(false);
  const at = (e: PointerEvent): [number, number] => {
    const r = ref.current!.getBoundingClientRect();
    return [clamp(((e.clientX - r.left) / r.width) * w, 0, w), clamp(((e.clientY - r.top) / r.height) * h, 0, h)];
  };
  const down = (e: PointerEvent) => {
    if (p.locked) return;
    drag.current = true;
    try {
      ref.current!.setPointerCapture(e.pointerId);
    } catch {
      /* eski brauzer */
    }
    setMoved(true);
    setPos(at(e));
  };
  const move = (e: PointerEvent) => {
    if (drag.current) setPos(at(e));
  };
  const up = (e: PointerEvent) => {
    if (!drag.current) return;
    drag.current = false;
    const [x, y] = at(e);
    setPos([x, y]);
    const part = sub.parts.find((pt) => pt.hits.some(([cx, cy, rx, ry]) => ((x - cx!) / (rx! + 6)) ** 2 + ((y - cy!) / (ry! + 6)) ** 2 <= 1));
    if (part) p.onHit(part.id);
  };
  const tp = sub.parts.find((x) => x.id === p.target)!;
  const tagPart = p.tag ? sub.parts.find((x) => x.id === p.tag) : null;
  const tagW = tagPart ? tagPart.name.length * 6.4 + 16 : 0;
  const tagX = tagPart ? clamp(tagPart.tag[0]! - tagW / 2, 3, w - tagW - 3) : 0;
  const tagY = tagPart ? Math.max(4, tagPart.tag[1]! - Math.max(...tagPart.hits.map((x) => x[3]!)) - 24) : 0;
  return (
    <>
      <svg ref={ref} class={`xr-scan ${p.locked ? 'is-locked' : ''}`} viewBox={`0 0 ${w} ${h}`} style={{ aspectRatio: `${w} / ${h}` }} data-testid="scan" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => (drag.current = false)}>
        <defs>
          <clipPath id="xr-lens">
            <circle cx={pos[0]} cy={pos[1]} r={R} />
          </clipPath>
        </defs>
        <g dangerouslySetInnerHTML={{ __html: sub.out }} />
        <g clip-path="url(#xr-lens)">
          <rect x={-w} y={-h} width={w * 3} height={h * 3} fill={XRAY_BG} />
          <g dangerouslySetInnerHTML={{ __html: sub.in }} />
        </g>
        <circle cx={pos[0]} cy={pos[1]} r={R} fill="none" stroke="#0E1B36" stroke-width="7" opacity=".35" />
        <circle cx={pos[0]} cy={pos[1]} r={R} fill="none" stroke="#fff" stroke-width="4.500" />
        <circle cx={pos[0]} cy={pos[1]} r={R - 5} fill="none" stroke="#7CF5C8" stroke-width="1.500" stroke-dasharray="3 5" opacity=".8" />
        {p.hint && !p.locked && <circle class="xr-hint" cx={tp.tag[0]} cy={tp.tag[1]} r={Math.max(tp.hits[0]![2]!, tp.hits[0]![3]!) + 7} fill="none" stroke="#FFC83D" stroke-width="4" stroke-dasharray="7 5" />}
        {tagPart && (
          <g class="xr-tag pop" key={tagPart.id}>
            <rect x={tagX} y={tagY} width={tagW} height="18" rx="9" fill="#fff" />
            <text x={tagX + tagW / 2} y={tagY + 13} text-anchor="middle">
              {tagPart.name}
            </text>
          </g>
        )}
        <circle class="xr-at" cx={tp.tag[0]} cy={tp.tag[1]} r="5" fill="transparent" data-right={mark(!p.locked)} />
      </svg>
      <HintHand show={!moved} delay={2600} from={() => ref.current} />
    </>
  );
}

/** Odam tanasi: a'zolarni topish */
function BodyScan() {
  const g = useGame();
  const targets = useMemo(() => organRound(g.level), []);
  const [miss, setMiss] = useState(0);
  const [idle, setIdle] = useState(false);
  const [tag, setTag] = useState<string | null>(null);
  const [lock, setLock] = useState(false);
  const s = useSteps(targets.length, () => {
    awardUpTo(g, targets.map((t) => organ(t).card), 2);
    g.say('sc.done', undefined, 'happy');
    later(() => g.finish(), 2200);
  });
  const t = targets[s.at]!;
  useEffect(() => {
    setMiss(0);
    setIdle(false);
    setTag(null);
    g.say(`${g.level === 2 ? 'q' : 'ask'}.${t}`, undefined, 'think');
    const timer = setTimeout(() => setIdle(true), [9000, 16000, 30000][g.level]);
    return () => clearTimeout(timer);
  }, [s.at]);
  const hit = (part: string) => {
    if (lock) return;
    setTag(part);
    if (part === t) {
      setLock(true);
      sfx('ok');
      haptic('success');
      g.report('diqqat', miss === 0);
      g.say(`is.${part}`, undefined, 'happy');
      later(() => {
        setLock(false);
        s.next();
      }, 2800);
    } else {
      setMiss(miss + 1);
      sfx('pick');
      g.say(`is.${part}`, undefined, 'think');
    }
  };
  const known = g.level < 2 || tag === t;
  return (
    <div class="xr-wrap">
      <div class={`xr-task ${tag === t ? 'is-done' : ''}`}>
        {known ? <Pic id={organ(t).pic} /> : <i>?</i>}
        <b>{known ? organ(t).name : 'Qaysi aʼzo?'}</b>
      </div>
      <div class="xr-stage">
        <Scan id="bola" target={t} hint={idle || miss >= [1, 2, 3][g.level]!} tag={tag} locked={lock} onHit={hit} />
      </div>
    </div>
  );
}

/** Hayvonlar: har birida bitta qiziq qismni topish */
function Pets() {
  const g = useGame();
  const list = useMemo(() => animalRound(g.level, g.has), []);
  const [miss, setMiss] = useState(0);
  const [idle, setIdle] = useState(false);
  const [tag, setTag] = useState<string | null>(null);
  const [lock, setLock] = useState(false);
  const s = useSteps(list.length, () => {
    awardUpTo(g, list.map((a) => a.card), 2);
    g.say('pet.done', undefined, 'happy');
    later(() => g.finish(), 2200);
  });
  const a = list[s.at]!;
  useEffect(() => {
    setMiss(0);
    setIdle(false);
    setTag(null);
    g.say(`pet.ask.${a.id}`, undefined, 'think');
    const timer = setTimeout(() => setIdle(true), [8000, 14000, 24000][g.level]);
    return () => clearTimeout(timer);
  }, [s.at]);
  const hit = (part: string) => {
    if (lock) return;
    setTag(part);
    if (part === a.part) {
      setLock(true);
      sfx('ok');
      haptic('success');
      g.report('diqqat', miss === 0);
      g.say(`pet.is.${a.id}`, undefined, 'happy');
      later(() => {
        setLock(false);
        s.next();
      }, 3200);
    } else {
      setMiss(miss + 1);
      sfx('pick');
      g.say(`pet.other.${a.id}`, undefined, 'think');
    }
  };
  return (
    <div class="xr-wrap">
      <div class={`xr-task ${tag === a.part ? 'is-done' : ''}`}>
        <b>{a.name}</b>
      </div>
      <div class="xr-stage xr-stage--wide">
        <Scan key={a.id} id={a.id} target={a.part} hint={idle || miss >= [1, 2, 2][g.level]!} tag={tag} locked={lock} onHit={hit} />
      </div>
    </div>
  );
}

/* ---------- Yurak va nafas ---------- */

function Move() {
  const g = useGame();
  const JUMPS = 10;
  const BREATHS = 3;
  const [phase, setPhase] = useState<'ready' | 'jump' | 'feel' | 'breath' | 'end'>('ready');
  const [n, setN] = useState(0);
  const [b, setB] = useState(0);
  const bpm = phase === 'ready' ? 72 : phase === 'breath' || phase === 'end' ? Math.max(72, 150 - b * 26) : 72 + n * 8;
  const rate = useRef(bpm);
  rate.current = bpm;

  // Yurak urishi tovushi: "tuk-tuk"
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const beat = () => {
      tone({ freq: 62, to: 48, dur: 0.09, type: 'sine', gain: 0.5 });
      tone({ freq: 78, to: 56, dur: 0.07, type: 'sine', gain: 0.36, at: 0.16 });
      timer = setTimeout(beat, 60000 / rate.current);
    };
    timer = setTimeout(beat, 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    g.progress(0, 3);
    g.say('mv.ready', undefined, 'point');
  }, []);

  const start = () => {
    setPhase('jump');
    const step = (k: number) => {
      setN(k);
      sfx('pop');
      haptic('tap');
      g.say('mv.count', { n: k }, 'happy');
      if (k < JUMPS) later(() => step(k + 1), 1100);
      else
        later(() => {
          setPhase('feel');
          g.progress(1, 3);
          g.say('mv.feel', undefined, 'point');
        }, 1300);
    };
    later(() => step(1), 900);
  };
  const felt = () => {
    g.report('motorika', true);
    g.say('mv.why', undefined, 'happy');
    later(() => {
      setPhase('breath');
      g.progress(2, 3);
      g.say('mv.breath');
    }, 2600);
  };
  const breathe = () => {
    const now = b + 1;
    setB(now);
    sfx('whoosh');
    if (now < BREATHS) g.say('mv.out');
    else {
      setPhase('end');
      g.progress(3, 3);
      awardUpTo(g, ['xr.yurak', 'xr.opka'], 1);
      g.say('mv.end', undefined, 'happy');
      later(() => g.finish(), 2600);
    }
  };

  return (
    <div class="xr-wrap xr-move">
      <div class={`xr-heart ${phase === 'jump' ? 'is-jump' : ''}`}>
        <span style={{ animationDuration: `${(60 / bpm).toFixed(2)}s` }}>
          <Pic id={phase === 'breath' || phase === 'end' ? 'fe:lungs' : 'fe:red-heart'} />
        </span>
        {phase === 'jump' && n > 0 && (
          <b key={n} class="xr-count pop">
            {n}
          </b>
        )}
      </div>
      <div class="xr-meter">
        <i style={{ width: `${Math.round(((bpm - 60) / 100) * 100)}%` }} />
        <b>{bpm < 95 ? 'tinch' : bpm < 125 ? 'tezroq' : 'juda tez!'}</b>
      </div>
      <div class="xr-go">
        {phase === 'ready' && (
          <div data-right={mark(true)}>
            <Btn kind="orange" size="lg" testid="start" onTap={start}>
              Boshladik!
            </Btn>
          </div>
        )}
        {phase === 'jump' && (
          <div class="xr-dots">
            {Array.from({ length: JUMPS }, (_, i) => (
              <i key={i} class={i < n ? 'is-on' : ''} />
            ))}
          </div>
        )}
        {phase === 'feel' && (
          <div data-right={mark(true)}>
            <Btn kind="green" size="lg" testid="felt" onTap={felt}>
              Ha, tez uryapti!
            </Btn>
          </div>
        )}
        {phase === 'breath' && (
          <div data-right={mark(true)}>
            <Btn kind="sea" size="lg" testid="breath" onTap={breathe}>
              Nafas oldim ({b}/{BREATHS})
            </Btn>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- 5 sezgi ---------- */

function SensesGame() {
  const g = useGame();
  const quiz = useMemo(() => senseRound(g.level), []);
  const s = useSteps(quiz.length, () => {
    g.award('xr.sezgi');
    g.say('sn.done', undefined, 'happy');
    later(() => g.finish(), 2200);
  });
  const q = quiz[s.at]!;
  useEffect(() => {
    g.say(q.thing.q, undefined, 'think');
  }, [s.at]);
  return (
    <div class="xr-wrap" key={s.at}>
      <div class="xr-thing float">
        <Pic id={q.thing.pic} />
      </div>
      <Choices
        class="xr-senses"
        opts={q.options.map((id) => ({ id, pic: SENSES[id].pic, label: SENSES[id].name }))}
        answer={q.thing.sense}
        skill="dunyoqarash"
        cols={q.options.length === 2 ? 2 : 3}
        small={q.options.length > 3}
        pause={1500}
        onPick={(id, right) => {
          g.say(`sn.${right ? 'ok' : 'no'}.${id}`, undefined, right ? 'happy' : 'think');
          return false;
        }}
        onDone={s.next}
      />
    </div>
  );
}

/* ---------- Sog'lom odatlar ---------- */

function Timer({ habit, onEnd }: { habit: Habit; onEnd: () => void }) {
  const g = useGame();
  const [t, setT] = useState(-1);
  const step = [...habit.steps].reverse().find((x) => x.at <= Math.max(0, t))!;
  useEffect(() => {
    g.say(`hb.ready.${habit.id}`, undefined, 'point');
  }, []);
  useEffect(() => {
    if (t < 0) return;
    if (t >= habit.total) {
      sfx('win');
      onEnd();
      return;
    }
    const now = habit.steps.find((x) => x.at === t);
    if (now) {
      g.say(now.line);
      sfx('beep');
    }
    g.progress(habit.steps.filter((x) => x.at <= t).length - 1, habit.steps.length);
    const timer = later(() => setT(t + 1), 1000);
    return () => clearTimeout(timer);
  }, [t]);
  const left = habit.total - Math.max(0, t);
  const C = 2 * Math.PI * 52;
  return (
    <div class="xr-wrap xr-timer">
      <div class="xr-clock">
        <svg viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" fill="#fff" stroke="#E3EEF2" stroke-width="10" />
          <circle cx="60" cy="60" r="52" fill="none" stroke="var(--g)" stroke-width="10" stroke-linecap="round" stroke-dasharray={C} stroke-dashoffset={C * (1 - Math.max(0, t) / habit.total)} transform="rotate(-90 60 60)" style={{ transition: 'stroke-dashoffset 1s linear' }} />
        </svg>
        <span class={t >= 0 ? 'is-on' : ''}>
          <Pic id={step.pic} />
        </span>
      </div>
      {t < 0 ? (
        <div data-right={mark(true)}>
          <Btn kind="orange" size="lg" testid="go" onTap={() => setT(0)}>
            Boshladik!
          </Btn>
        </div>
      ) : (
        <b class="xr-left">{left >= 60 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : left}</b>
      )}
    </div>
  );
}

function Habits() {
  const g = useGame();
  const [habit, setHabit] = useState<Habit | null>(null);
  useEffect(() => {
    g.say('hb.pick');
  }, []);
  if (habit)
    return (
      <Timer
        habit={habit}
        onEnd={() => {
          g.progress(habit.steps.length, habit.steps.length);
          g.award('xr.odat');
          g.say(`hb.done.${habit.id}`, undefined, 'happy');
          later(() => g.finish(), 2600);
        }}
      />
    );
  return (
    <div class="xr-wrap xr-habits">
      {HABITS.map((h) => (
        <button key={h.id} type="button" class="xr-habit" data-testid={`habit-${h.id}`} data-right={mark(h.id === 'qol')} {...tap(() => setHabit(h))}>
          <Pic id={h.pic} />
          <b>{h.title}</b>
          <i>{h.sub}</i>
        </button>
      ))}
    </div>
  );
}

function Game() {
  const [mode, setMode] = useState<string | null>(null);
  if (!mode) return <ModeMenu modes={MODES} onPick={setMode} />;
  if (mode === 'scan') return <BodyScan />;
  if (mode === 'pets') return <Pets />;
  if (mode === 'move') return <Move />;
  if (mode === 'senses') return <SensesGame />;
  return <Habits />;
}

const def: GameDef = { lines, Game };
export default def;
