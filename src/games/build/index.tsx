/** Qurilish maydoni: uy, yo'l va ko'prik. Har qadamda to'g'ri mashina tanlanadi va u ishlatiladi. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { MACHINES } from '../../../art/lib/machines.mjs';
import { sfx, tone } from '@/platform/audio';
import { later, mark } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { ModeMenu, useBackdrop, useGame, type GameDef, type ModeDef } from '@/ui/game';
import { HintHand } from '@/ui/kit';
import { awardUpTo, Choices, TapOrder } from '@/ui/mech';
import { tap } from '@/ui/tap';
import { MACHINE_CARDS, MACHINE_NAMES, machineOptions, machinePic, PROJECTS, PROJECT_IDS, type MachineId, type ProjectId, type Step } from './data';
import { lines } from './lines';
import './build.css';

const MODES: ModeDef[] = PROJECT_IDS.map((id) => ({ id, title: PROJECTS[id].title, icon: PROJECTS[id].icon }));

/* ---------- Sahna ---------- */

const SOIL = '#C49A6C';
const ease = 'transform .7s ease-in-out';
const drop = 'transform .6s cubic-bezier(.3,1.3,.6,1)';

function Sky() {
  return (
    <>
      <defs>
        <pattern id="bu-brick" width="20" height="10" patternUnits="userSpaceOnUse">
          <rect width="20" height="10" fill="#D9694A" />
          <path d="M0 0h20M0 5h20M10 0v5M0 5v5M20 5v5" stroke="#B9523A" stroke-width="1" />
        </pattern>
        <pattern id="bu-gravel" width="10" height="8" patternUnits="userSpaceOnUse">
          <rect width="10" height="8" fill="#AEB6C6" />
          <circle cx="2.500" cy="2.500" r="1.500" fill="#8A93A6" />
          <circle cx="7.500" cy="5.500" r="1.700" fill="#C9CFDA" />
        </pattern>
      </defs>
      <rect width="340" height="200" fill="#DDF2FF" />
      <circle cx="302" cy="30" r="16" fill="#FFD84D" />
      <path d="M40 44a12 12 0 0 1 22-6 10 10 0 0 1 16 8 8 8 0 0 1-2 16H42a9 9 0 0 1-2-18z" fill="#fff" />
      <path d="M186 26a9 9 0 0 1 17-4 8 8 0 0 1 12 6 6 6 0 0 1-1 12h-27a7 7 0 0 1-1-14z" fill="#fff" opacity=".9" />
    </>
  );
}

/** Uy: chuqur, tuproq uyumi, poydevor, devor, tom */
function House({ p }: { p: number[] }) {
  const [dig = 0, , pour = 0, wall = 0, roof = 0] = p;
  const rows = 7;
  return (
    <>
      <path d="M0 150q90-40 180-16t160-10v76H0z" fill="#C9ECAE" />
      <rect y="150" width="340" height="50" fill="#8ED06C" />
      <rect y="150" width="340" height="5" fill="#74BF57" />
      <g transform="translate(0 150)">
        <g style={{ transform: `scaleY(${dig})`, transition: ease }}>
          <rect x="170" width="140" height="30" fill="#8A5A3B" />
          <rect x="170" width="140" height="7" fill="#6E452B" />
        </g>
      </g>
      <g transform="translate(0 180)">
        <rect x="170" y="-30" width="140" height="30" fill="#B9C0CC" style={{ transform: `scaleY(${pour})`, transition: ease }} />
      </g>
      <rect x="166" y="145" width="148" height="7" rx="2" fill="#9AA3B2" style={{ opacity: pour >= 1 ? 1 : 0, transition: 'opacity .4s .5s' }} />
      {Array.from({ length: rows }, (_, i) => (
        <rect
          key={i}
          x="178"
          y={135 - i * 10}
          width="124"
          height="10"
          fill="url(#bu-brick)"
          style={{ opacity: wall >= (i + 1) / rows - 0.01 ? 1 : 0, transition: `opacity .3s ${(i % 3) * 0.12}s` }}
        />
      ))}
      <g style={{ opacity: wall >= 1 ? 1 : 0, transition: 'opacity .4s .4s' }}>
        <rect x="190" y="92" width="28" height="26" rx="2" fill="#BFE6FF" stroke="#fff" stroke-width="3" />
        <rect x="262" y="92" width="28" height="26" rx="2" fill="#BFE6FF" stroke="#fff" stroke-width="3" />
        <path d="M204 92v26M190 105h28M276 92v26M262 105h28" stroke="#fff" stroke-width="2" />
        <rect x="228" y="102" width="24" height="43" rx="2" fill="#7A4B2A" />
        <circle cx="247" cy="125" r="2" fill="#FFD84D" />
      </g>
      <g style={{ transform: `translateY(${-(1 - roof) * 120}px)`, transition: drop }}>
        <rect x="270" y="40" width="14" height="26" fill="#9AA3B2" />
        <path d="M162 76 240 30l78 46z" fill="#D94A3D" />
        <path d="M162 76h156v6H162z" fill="#B8372C" />
      </g>
    </>
  );
}

function HousePile({ p }: { p: number[] }) {
  const pile = (p[0] ?? 0) * (1 - (p[1] ?? 0));
  return (
    <g transform="translate(34 154)">
      <path d="M-36 0q36-72 72 0z" fill="#9B6A47" style={{ transform: `scale(${pile})`, transition: ease }} />
    </g>
  );
}

/** Mashinaning sahnadagi o'rni: x(k) */
const moveX = (s: Step, f: number) => (s.to === undefined ? s.x : s.x + (s.to - s.x) * f);
const SC = 0.58;

/** Yo'l (yon tomondan kesim): o'nqir-cho'nqir yer -> tekis -> shag'al -> asfalt */
function Road({ p }: { p: number[] }) {
  const [flat = 0, gravel = 0, press = 0] = p;
  const st = PROJECTS.yol.steps;
  const front = flat === 0 ? -20 : moveX(st[0]!, flat) + 198 * SC;
  const gw = gravel === 0 ? 0 : Math.min(340, moveX(st[1]!, gravel) + 24 * SC);
  const sw = press === 0 ? 0 : Math.min(340, moveX(st[2]!, press) + 176 * SC);
  return (
    <>
      <path d="M0 150q70-46 150-22t190-18v90H0z" fill="#C9ECAE" />
      <path d="M252 150v-24m0 0-10 12m10-12 10 12" stroke="#74BF57" stroke-width="5" stroke-linecap="round" />
      <circle cx="252" cy="118" r="15" fill="#74BF57" />
      <rect y="150" width="340" height="50" fill={SOIL} />
      <rect y="150" width="340" height="5" fill="#74BF57" />
      <rect x="-340" y="149.500" width="340" height="6" fill={SOIL} style={{ transform: `translateX(${Math.max(0, Math.min(340, front))}px)`, transition: ease }} />
      {[30, 85, 140, 195, 250, 305].map((x) => (
        <g key={x} transform={`translate(${x} 151)`}>
          <path d="M-22 0q22-26 44 0z" fill={SOIL} style={{ transform: `scaleY(${front >= x - 6 ? 0 : 1})`, transition: 'transform .35s' }} />
        </g>
      ))}
      <rect y="158" width="340" height="9" fill="url(#bu-gravel)" />
      <rect y="157.500" width="340" height="10" fill={SOIL} style={{ transform: `translateX(${gw}px)`, transition: ease }} />
      <g style={{ opacity: gravel >= 1 ? 1 : 0, transition: 'opacity .5s .3s' }}>
        <rect y="150" width="340" height="8" fill="#30343E" />
        <rect y="150" width="340" height="1.500" fill="#5B6472" />
        <g style={{ transform: `translateX(${sw}px)`, transition: ease }}>
          <rect y="146" width="340" height="12" fill="#4B5160" />
          <path d="M0 146h340" stroke="#4B5160" stroke-width="5" stroke-dasharray="1 9" stroke-linecap="round" />
        </g>
      </g>
    </>
  );
}

/** Ko'prik: ustunlar, beton, to'sinlar */
function Bridge({ p }: { p: number[] }) {
  const [post = 0, pour = 0, deck = 0] = p;
  const xs = [168, 232];
  const spans: [number, number][] = [
    [116, 177],
    [177, 241],
    [241, 286],
  ];
  return (
    <>
      <path d="M0 118q80-30 170-12t170-10v60H0z" fill="#C9ECAE" />
      <rect y="142" width="340" height="58" fill="#5BB7E8" />
      <path d="M130 158q10-6 20 0t20 0M196 172q10-6 20 0t20 0M150 188q10-6 20 0t20 0M236 156q10-6 20 0" stroke="#A9DDF7" stroke-width="3" fill="none" stroke-linecap="round" />
      {xs.map((x, i) => (
        <g key={x} style={{ transform: `translateY(${post >= (i + 1) / 2 - 0.01 ? 0 : -190}px)`, transition: drop }}>
          <rect x={x} y="126" width="16" height="74" fill="#EEF1F5" stroke="#8A93A6" stroke-width="2" stroke-dasharray="4 3" />
          <path d={`M${x} 142h16M${x} 158h16M${x} 174h16M${x} 190h16`} stroke="#8A93A6" stroke-width="1.500" />
          <g transform="translate(0 200)">
            <rect x={x} y="-74" width="16" height="74" fill="#AEB6C6" style={{ transform: `scaleY(${pour})`, transition: ease }} />
          </g>
          <rect x={x - 4} y="124" width="24" height="6" rx="2" fill="#7A8394" style={{ opacity: pour >= 1 ? 1 : 0, transition: 'opacity .4s .5s' }} />
        </g>
      ))}
      <path d="M0 118h114q9 0 11 10l9 72H0z" fill="#9B6A47" />
      <path d="M340 118h-52q-9 0-11 10l-9 72h72z" fill="#9B6A47" />
      <path d="M0 118h114q6 0 9 5H0zM340 118h-52q-6 0-9 5h61z" fill="#74BF57" />
      {spans.map(([a, b], i) => (
        <g key={a} style={{ transform: `translateY(${deck >= (i + 1) / 3 - 0.01 ? 0 : -170}px)`, transition: drop }}>
          <rect x={a} y="118" width={b - a - 1} height="8" rx="1.500" fill="#5B6472" />
          <path d={`M${a + 2} 108H${b - 3}`} stroke="#E5484D" stroke-width="3" stroke-linecap="round" />
          <path d={`M${a + 6} 108v10M${(a + b) / 2} 108v10M${b - 7} 108v10`} stroke="#7A8394" stroke-width="2" />
        </g>
      ))}
    </>
  );
}

function Machine(p: { step: Step; f: number; n: number; work: boolean; ground: number; scale: number; out?: boolean }) {
  const { step: s, scale: sc } = p;
  const x = p.out ? -200 : moveX(s, p.f);
  const y = p.ground - 142 * sc;
  const tf = s.flip ? `translate(${x + 240 * sc}px, ${y}px) scale(${-sc}, ${sc})` : `translate(${x}px, ${y}px) scale(${sc})`;
  return (
    <g class="bu-in">
      <g style={{ transform: tf, transition: ease }}>
        <g key={p.n} class={`mc mc--${s.machine} ${p.work ? (s.bob ? 'is-bob' : 'is-work') : ''}`} dangerouslySetInnerHTML={{ __html: MACHINES[s.machine]!.svg }} />
      </g>
    </g>
  );
}

const VIEW: Record<ProjectId, { ground: number; scale: number; mini: string }> = {
  uy: { ground: 150, scale: SC, mini: '0 20 340 180' },
  yol: { ground: 150, scale: SC, mini: '0 96 196 104' },
  kop: { ground: 118, scale: 0.5, mini: '60 52 280 148' },
};

function Scene(p: { id: ProjectId; prog: number[]; children?: preact.ComponentChildren; mini?: boolean; done?: boolean }) {
  return (
    <svg class={`bu-scene ${p.mini ? 'is-mini' : ''} ${p.done ? 'is-done' : ''}`} viewBox={p.mini ? VIEW[p.id].mini : '0 0 340 200'} preserveAspectRatio="xMidYMid slice">
      <Sky />
      {p.id === 'uy' && <House p={p.prog} />}
      {p.id === 'yol' && <Road p={p.prog} />}
      {p.id === 'kop' && <Bridge p={p.prog} />}
      {p.children}
      {p.id === 'uy' && <HousePile p={p.prog} />}
    </svg>
  );
}

/* ---------- Loyiha ---------- */

function ProjectGame({ id }: { id: ProjectId }) {
  const g = useGame();
  const pr = PROJECTS[id];
  const n = pr.steps.length;
  const [phase, setPhase] = useState<'order' | 'pick' | 'act' | 'end'>(g.level === 2 ? 'order' : 'pick');
  const [at, setAt] = useState(0);
  const [k, setK] = useState(0);
  const [busy, setBusy] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const st = pr.steps[Math.min(at, n - 1)]!;
  const opts = useMemo(() => machineOptions(st, g.level), [at]);
  const prog = pr.steps.map((s, i) => (phase === 'end' || i < at ? 1 : i === at ? k / s.taps : 0));

  useEffect(() => {
    if (phase === 'order') g.say('ord.ask', undefined, 'think');
  }, []);
  useEffect(() => {
    if (phase === 'pick') {
      g.progress(at, n);
      g.say(`${id}.${at}`, undefined, 'think');
    }
  }, [phase, at]);

  const act = () => {
    if (busy || phase !== 'act' || k >= st.taps) return;
    const now = k + 1;
    setK(now);
    setBusy(true);
    sfx('snap');
    haptic('heavy');
    tone({ freq: 78, to: 62, dur: 0.55, type: 'sawtooth', gain: 0.1 });
    later(() => {
      setBusy(false);
      if (now < st.taps) return;
      g.report('motorika', true);
      sfx('ok');
      if (at + 1 < n) {
        g.say(`${id}.${at}.ok`, undefined, 'happy');
        setLeaving(true);
        later(() => {
          setLeaving(false);
          setK(0);
          setAt(at + 1);
          setPhase('pick');
        }, 1500);
      } else {
        setPhase('end');
        g.progress(n, n);
        awardUpTo(g, [pr.card, ...pr.steps.map((s) => MACHINE_CARDS[s.machine])], 2);
        g.say(`${id}.win`, { name: g.name }, 'happy');
        later(() => sfx('win'), 400);
        later(() => g.finish(), 3200);
      }
    }, 800);
  };

  if (phase === 'order')
    return (
      <TapOrder
        class="bu-order"
        items={pr.steps.map((s, i) => ({
          id: `s${i}`,
          label: s.card,
          node: <Scene id={id} mini prog={pr.steps.map((_, j) => (j <= i ? 1 : 0))} />,
        }))}
        skill="mantiq"
        cols={2}
        praise={false}
        onDone={() => {
          g.say('ord.done', undefined, 'happy');
          later(() => setPhase('pick'), 1400);
        }}
      />
    );

  return (
    <div class="bu-wrap">
      <div class="bu-card">
        <Scene id={id} prog={prog} done={phase === 'end'}>
          {phase === 'act' && <Machine key={at} step={st} f={k / st.taps} n={k} work={busy} ground={VIEW[id].ground} scale={VIEW[id].scale} out={leaving && st.to === undefined} />}
        </Scene>
        {phase === 'end' && (
          <div class="bu-stars">
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} style={{ left: `${12 + i * 19}%`, animationDelay: `${i * 0.12}s` }}>★</i>
            ))}
          </div>
        )}
      </div>
      <div class="bu-panel">
        {phase === 'pick' && (
          <Choices
            key={at}
            class="bu-opts"
            opts={opts.map((m) => ({ id: m, pic: machinePic(m), label: MACHINE_NAMES[m] }))}
            answer={st.machine}
            skill="dunyoqarash"
            cols={opts.length === 2 ? 2 : 3}
            praise={false}
            pause={500}
            onPick={(m, right) => {
              g.say(`${right ? 'ok' : 'no'}.${m as MachineId}`, undefined, right ? 'happy' : 'think');
              return false;
            }}
            onDone={() => setPhase('act')}
          />
        )}
        {phase === 'act' && (
          <div class="bu-act">
            <button ref={btn} type="button" class={`bu-go ${busy ? 'is-busy' : ''}`} data-testid="work" data-right={mark(!busy && k < st.taps)} disabled={k >= st.taps} {...tap(act, { sound: false, haptic: false })}>
              <img src={`${import.meta.env.BASE_URL}img/a/build/${st.machine}.svg`} alt="" />
              <b>{st.verb}</b>
            </button>
            <div class="bu-pips">
              {Array.from({ length: st.taps }, (_, i) => (
                <i key={i} class={i < k ? 'is-on' : ''} />
              ))}
            </div>
            <HintHand show={!busy && k < st.taps} delay={k === 0 ? 2200 : 4500} dep={k} from={() => btn.current} />
          </div>
        )}
      </div>
    </div>
  );
}

function Game() {
  const [mode, setMode] = useState<string | null>(null);
  useBackdrop('bg-build');
  if (!mode) return <ModeMenu modes={MODES} onPick={setMode} />;
  return <ProjectGame id={mode as ProjectId} />;
}

const def: GameDef = { lines, Game };
export default def;
