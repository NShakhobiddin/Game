/** Kichik paleontolog: qazish -> skeletni yig'ish -> jonlantirish -> kattalikni solishtirish -> nima yeydi? */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { SUBJECTS } from '../../../art/lib/bodies.mjs';
import { DINOS as ART, type BonePart } from '../../../art/lib/dinos.mjs';
import { sfx, tone } from '@/platform/audio';
import { E2E, later, mark, shuffle } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { useBackdrop, useGame, type GameDef } from '@/ui/game';
import { Btn, HintHand, Pic } from '@/ui/kit';
import { Choices } from '@/ui/mech';
import { tap } from '@/ui/tap';
import { BUS_LEN, cardOf, childHeight, DIETS, dietOptions, digParts, dinoPic, DINOS as DINO_LIST, nextDino, type Dino } from './data';
import { lines } from './lines';
import './dino.css';

const vbOf = (b: number[]) => `${b[0]} ${b[1]} ${b[2]} ${b[3]}`;
const html = (s: string) => ({ __html: s });

/* ---------- 1. Qazish ---------- */

const SPOTS: Record<number, [number, number][]> = {
  3: [[0.3, 0.24], [0.7, 0.5], [0.32, 0.78]],
  4: [[0.28, 0.24], [0.72, 0.3], [0.28, 0.72], [0.72, 0.76]],
  5: [[0.27, 0.19], [0.73, 0.24], [0.5, 0.5], [0.27, 0.78], [0.73, 0.8]],
};

interface Buried {
  part: BonePart;
  x: number;
  y: number;
  w: number;
  h: number;
  rot: number;
  samples: { x: number; y: number; c: boolean }[];
  n: number;
  found: boolean;
}
interface Rock {
  id: number;
  x: number;
  y: number;
  r: number;
  hits: number;
}

function Dig(p: { parts: BonePart[]; onDone: () => void }) {
  const g = useGame();
  const host = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const bones = useRef<Buried[]>([]);
  const last = useRef<[number, number] | null>(null);
  const buzz = useRef(0);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const [rocks, setRocks] = useState<Rock[]>([]);
  const rocksNow = useRef<Rock[]>([]);
  rocksNow.current = rocks;
  const [touched, setTouched] = useState(false);
  const [over, setOver] = useState(false);
  const hard = g.level === 2;

  useEffect(() => {
    g.say(hard ? 'dig.rock' : 'dig.ask', undefined, 'point');
    const el = host.current!;
    const w = el.clientWidth;
    const h = el.clientHeight;
    const spots = shuffle(SPOTS[p.parts.length]!);
    bones.current = p.parts.map((part, i) => {
      const [, , bw, bh] = part.box as [number, number, number, number];
      const k = Math.min((0.44 * w) / bw, (0.27 * h) / bh);
      const bwPx = bw * k;
      const bhPx = bh * k;
      const [fx, fy] = spots[i]!;
      const x = fx * w;
      const y = fy * h;
      const samples: Buried['samples'] = [];
      for (let a = 0; a < 5; a++)
        for (let b = 0; b < 5; b++) {
          const u = (a + 0.5) / 5 - 0.5;
          const v = (b + 0.5) / 5 - 0.5;
          if (u * u + v * v <= 0.26) samples.push({ x: x + u * bwPx, y: y + v * bhPx, c: false });
        }
      return { part, x, y, w: bwPx, h: bhPx, rot: Math.round(Math.random() * 36 - 18), samples, n: 0, found: false };
    });
    if (hard) setRocks(bones.current.slice(0, 3).map((b, i) => ({ id: i, x: b.x + (i % 2 ? -0.05 : 0.05) * w, y: b.y, r: 0.15 * w, hits: 0 })));
    setSize({ w, h });
  }, []);

  // Qum qatlami
  useEffect(() => {
    if (!size) return;
    const c = cv.current!;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(size.w * dpr);
    c.height = Math.round(size.h * dpr);
    const ctx = c.getContext('2d')!;
    ctx.scale(dpr, dpr);
    const grad = ctx.createLinearGradient(0, 0, 0, size.h);
    grad.addColorStop(0, '#EBCF94');
    grad.addColorStop(1, '#DDB974');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size.w, size.h);
    for (let i = 0; i < 900; i++) {
      ctx.fillStyle = ['rgba(150,110,50,.22)', 'rgba(255,245,215,.5)', 'rgba(120,85,40,.16)'][i % 3]!;
      ctx.beginPath();
      ctx.arc(Math.random() * size.w, Math.random() * size.h, 0.6 + Math.random() * 1.6, 0, 7);
      ctx.fill();
    }
    ctx.strokeStyle = 'rgba(150,110,50,.18)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let i = 0; i < 7; i++) {
      const y = ((i + 0.5) / 7) * size.h;
      ctx.beginPath();
      ctx.moveTo(size.w * 0.08, y);
      ctx.bezierCurveTo(size.w * 0.3, y - 14, size.w * 0.6, y + 14, size.w * 0.92, y - 4);
      ctx.stroke();
    }
  }, [size]);

  const point = (e: PointerEvent): [number, number] => {
    const r = host.current!.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const blocked = (x: number, y: number) => rocksNow.current.some((k) => Math.hypot(x - k.x, y - k.y) < k.r * 0.9);

  const erase = (a: [number, number], b: [number, number]) => {
    if (!size || over || blocked(b[0], b[1])) return;
    const r = (E2E ? 0.34 : 0.085) * size.w;
    const ctx = cv.current!.getContext('2d')!;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = '#000';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = r * 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(b[0], b[1], r, 0, 7);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len2 = dx * dx + dy * dy;
    const newly: Buried[] = [];
    for (const bn of bones.current) {
      if (bn.found) continue;
      for (const s of bn.samples) {
        if (s.c) continue;
        const t = len2 ? Math.max(0, Math.min(1, ((s.x - a[0]) * dx + (s.y - a[1]) * dy) / len2)) : 0;
        if (Math.hypot(s.x - (a[0] + dx * t), s.y - (a[1] + dy * t)) <= r) {
          s.c = true;
          bn.n++;
        }
      }
      // Suyakning 55% i ochilsa, topilgan hisoblanadi
      if (bn.n / bn.samples.length >= 0.55) {
        bn.found = true;
        newly.push(bn);
      }
    }
    const now = Date.now();
    if (now - buzz.current > 140) {
      buzz.current = now;
      haptic('tap');
    }
    if (newly.length) {
      const all = bones.current.filter((x) => x.found).map((x) => x.part.id);
      setFound(all);
      sfx('ok');
      haptic('success');
      g.report('motorika', true);
      if (all.length === bones.current.length) {
        setOver(true);
        g.say('dig.done', undefined, 'happy');
        later(p.onDone, 2600);
      } else g.say('dig.found', { n: newly[0]!.part.name.toLowerCase() }, 'happy');
    }
  };

  const down = (e: PointerEvent) => {
    if (over || (e.target as Element).closest('.di-rock')) return;
    try {
      host.current!.setPointerCapture(e.pointerId);
    } catch {
      /* eski brauzer */
    }
    setTouched(true);
    const pt = point(e);
    last.current = pt;
    erase(pt, pt);
  };
  const move = (e: PointerEvent) => {
    if (!last.current) return;
    const pt = point(e);
    erase(last.current, pt);
    last.current = pt;
  };
  const up = () => {
    last.current = null;
  };
  const hitRock = (id: number) => {
    const next = rocks.map((k) => (k.id === id ? { ...k, hits: k.hits + 1 } : k));
    const broke = next.find((k) => k.id === id)!.hits >= 3;
    tone({ freq: broke ? 180 : 240, to: 90, dur: 0.12, type: 'square', gain: 0.22 });
    haptic(broke ? 'heavy' : 'select');
    if (broke) sfx('pop');
    setRocks(next.filter((k) => k.hits < 3));
  };

  const first = bones.current.find((b) => !b.found);
  return (
    <div class="di-wrap">
      <div class="di-tray">
        {p.parts.map((pt) => (
          <span key={pt.id} class={found.includes(pt.id) ? 'is-on pop' : ''}>
            <Pic id="fe:bone" />
          </span>
        ))}
      </div>
      <div ref={host} class={`di-pit ${over ? 'is-over' : ''}`} data-testid="pit" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {size &&
          bones.current.map((b) => (
            <svg key={b.part.id} class={`di-bone ${found.includes(b.part.id) ? 'is-found' : ''}`} viewBox={vbOf(b.part.box)} style={{ left: `${b.x - b.w / 2}px`, top: `${b.y - b.h / 2}px`, width: `${b.w}px`, height: `${b.h}px`, transform: `rotate(${b.rot}deg)` }} dangerouslySetInnerHTML={html(b.part.svg)} />
          ))}
        <canvas ref={cv} class="di-sand" />
        {size &&
          bones.current.map((b) => <i key={b.part.id} class="di-mark" data-bone={b.part.id} style={{ left: `${b.x}px`, top: `${b.y}px` }} data-right={mark(!b.found && !over && rocks.length === 0)} />)}
        {rocks.map((k) => (
          <button
            key={k.id}
            type="button"
            class={`di-rock is-h${k.hits}`}
            style={{ left: `${k.x - k.r}px`, top: `${k.y - k.r}px`, width: `${k.r * 2}px`, height: `${k.r * 2}px` }}
            data-right={mark(true)}
            {...tap(() => hitRock(k.id), { sound: false, haptic: false })}
          >
            <Pic id="fe:rock" />
            <svg viewBox="0 0 40 40">
              {k.hits >= 1 && <path d="M20 6l-4 9 6 5-5 8" />}
              {k.hits >= 2 && <path d="M8 18l8 3-3 9M22 20l9-4" />}
            </svg>
          </button>
        ))}
      </div>
      <HintHand
        show={!touched && !!size}
        delay={2400}
        from={() => (rocks.length ? host.current?.querySelector('.di-rock') : host.current?.querySelector(`[data-bone="${first?.part.id}"]`))}
        to={rocks.length ? undefined : () => host.current?.querySelector('.di-mark:last-of-type')}
      />
    </div>
  );
}

/* ---------- 2. Yig'ish ---------- */

function Assemble(p: { id: string; parts: BonePart[]; loose: string[]; onDone: () => void }) {
  const g = useGame();
  const [placed, setPlaced] = useState<string[]>(p.parts.filter((x) => !p.loose.includes(x.id)).map((x) => x.id));
  const [sel, setSel] = useState<string | null>(null);
  const [miss, setMiss] = useState(0);
  const [bad, setBad] = useState(false);
  const [done, setDone] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const errors = useRef(0);
  const easy = g.level === 0;
  const tray = useMemo(() => shuffle(p.loose), []);
  const left = tray.filter((id) => !placed.includes(id));
  const part = (id: string) => p.parts.find((x) => x.id === id)!;
  const center = (id: string): [number, number] => {
    const b = part(id).box as [number, number, number, number];
    return [b[0] + b[2] / 2, b[1] + b[3] / 2];
  };

  useEffect(() => {
    g.say(easy ? 'asm.easy' : 'asm.ask', undefined, 'point');
  }, []);

  const put = (id: string) => {
    const now = [...placed, id];
    setPlaced(now);
    setSel(null);
    setMiss(0);
    sfx('snap');
    haptic('select');
    if (now.length === p.parts.length) {
      setDone(true);
      g.report('mantiq', errors.current === 0);
      later(() => sfx('ok'), 250);
      g.say('asm.done', undefined, 'happy');
    } else if (!easy) g.say('asm.yes', undefined, 'happy');
  };
  const pick = (id: string) => {
    if (easy) return put(id);
    setSel(id);
    sfx('pick');
    g.say('asm.where', undefined, 'point');
  };
  const onBoard = (e: MouseEvent) => {
    if (!sel || done) return;
    const r = svg.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 300;
    const y = ((e.clientY - r.top) / r.height) * 200;
    let best = left[0]!;
    for (const id of left) if (Math.hypot(x - center(id)[0], y - center(id)[1]) < Math.hypot(x - center(best)[0], y - center(best)[1])) best = id;
    if (best === sel) put(sel);
    else {
      errors.current++;
      setMiss(miss + 1);
      setBad(true);
      later(() => setBad(false), 450);
      sfx('no');
      haptic('error');
      g.say('asm.no', undefined, 'think');
    }
  };
  const glow = sel && miss >= 2;
  return (
    <div class="di-wrap" ref={host}>
      <div class={`di-board ${bad ? 'is-bad' : ''}`}>
        <svg ref={svg} viewBox="0 0 300 200" onClick={onBoard}>
          <g class="di-sil" dangerouslySetInnerHTML={html(ART[p.id]!.out)} />
          {p.parts.map((pt) =>
            placed.includes(pt.id) ? (
              <g key={pt.id} class="di-put" dangerouslySetInnerHTML={html(pt.svg)} />
            ) : (
              sel && <rect key={pt.id} class={`di-slot ${glow && pt.id === sel ? 'is-glow' : ''}`} x={pt.box[0]} y={pt.box[1]} width={pt.box[2]} height={pt.box[3]} rx="8" />
            ),
          )}
          {sel && <circle class="di-at" cx={center(sel)[0]} cy={center(sel)[1]} r="6" fill="transparent" data-right={mark(true)} />}
        </svg>
      </div>
      <div class="di-parts">
        {left.map((id, i) => (
          <button key={id} type="button" class={`di-part ${sel === id ? 'is-sel' : ''}`} data-part={id} data-right={mark(!sel && i === 0)} {...tap(() => pick(id), { sound: false })}>
            <svg viewBox={vbOf(part(id).box)} dangerouslySetInnerHTML={html(part(id).svg)} />
          </button>
        ))}
        {done && (
          <div data-right={mark(true)}>
            <Btn kind="orange" size="lg" testid="revive" onTap={p.onDone}>
              Jonlantir!
            </Btn>
          </div>
        )}
      </div>
      <HintHand show={!done && (easy || !sel || !!glow)} delay={easy ? 3000 : 5000} dep={`${placed.length}.${sel}.${glow}`} from={() => (sel ? host.current?.querySelector('.di-at') : host.current?.querySelector('.di-part'))} />
    </div>
  );
}

/* ---------- 3. Jonlantirish ---------- */

function Revive(p: { d: Dino; onNext: () => void }) {
  const g = useGame();
  const art = ART[p.d.id]!;
  const [alive, setAlive] = useState(false);
  useEffect(() => {
    const t1 = later(() => {
      setAlive(true);
      sfx('star');
      haptic('success');
      // Bo'kirish: katta jonzotda past, kichigida ingichka
      tone({ freq: p.d.voice * 1.5, to: p.d.voice * 0.7, dur: 0.7, type: 'sawtooth', gain: 0.2, at: 0.5 });
      tone({ freq: p.d.voice * 1.52, to: p.d.voice * 0.72, dur: 0.7, type: 'square', gain: 0.08, at: 0.5 });
      g.award(cardOf(p.d.id));
      g.say(`live.${p.d.id}`, undefined, 'happy');
    }, 700);
    return () => clearTimeout(t1);
  }, []);
  return (
    <div class="di-wrap">
      <div class={`di-stage ${alive ? 'is-alive' : ''}`}>
        <svg viewBox="0 0 300 200">
          <g class="di-skel">
            {art.parts.map((pt) => (
              <g key={pt.id} dangerouslySetInnerHTML={html(pt.svg)} />
            ))}
          </g>
          <g class="di-live" dangerouslySetInnerHTML={html(art.out)} />
        </svg>
        {alive && <b class="di-name pop">{p.d.name}</b>}
      </div>
      <div class="di-go" data-right={mark(alive)}>
        {alive && <Btn round kind="green" icon="next" label="Davom etish" onTap={p.onNext} testid="next" />}
      </div>
    </div>
  );
}

/* ---------- 4. Kattalikni solishtirish ---------- */

function Size(p: { d: Dino; onNext: () => void }) {
  const g = useGame();
  const h = childHeight(g.age);
  const span = Math.max(p.d.len, BUS_LEN) * 1.1;
  const k = 316 / span; // 1 metr necha birlik
  const busW = BUS_LEN * k;
  const busH = 3.1 * k;
  const ds = (p.d.len * k) / 286;
  const cs = (h * k) / 300;
  const [shown, setShown] = useState(false);
  useEffect(() => {
    g.say(p.d.id === 'ptera' ? 'size.ask.ptera' : 'size.ask', { n: p.d.name }, 'think');
  }, []);
  const dinoW = p.d.len * k;
  const childX = dinoW + 26 + 60 * cs < 336 ? 12 + dinoW + 14 : 336 - 170 * cs;
  const m = (v: number) => String(v).replace('.', ',');
  return (
    <div class="di-wrap">
      <div class="di-size">
        <svg viewBox="0 0 340 272">
          <rect width="340" height="272" rx="18" fill="#EAF6FF" />
          <path d="M0 92h340M0 262h340" stroke="#CFE3EE" stroke-width="3" />
          {/* Avtobus: 12 metr */}
          <g transform={`translate(12 ${90 - busH})`}>
            <rect width={busW} height={busH} rx={busH * 0.16} fill="#FFB020" />
            <rect y={busH * 0.62} width={busW} height={busH * 0.1} fill="#E08A00" />
            {Array.from({ length: 6 }, (_, i) => (
              <rect key={i} x={busW * (0.05 + i * 0.155)} y={busH * 0.16} width={busW * 0.12} height={busH * 0.34} rx="2" fill="#BFE6FF" />
            ))}
            <circle cx={busW * 0.18} cy={busH} r={busH * 0.17} fill="#2B2F3A" />
            <circle cx={busW * 0.8} cy={busH} r={busH * 0.17} fill="#2B2F3A" />
          </g>
          <text class="di-m" x={12 + busW / 2} y={90 - busH - 5} text-anchor="middle">
            Avtobus – {BUS_LEN} m
          </text>
          {/* Jonzot */}
          <g transform={`translate(${12 - 7 * ds} ${260 - 184 * ds}) scale(${ds})`} dangerouslySetInnerHTML={html(ART[p.d.id]!.out)} />
          <text class={`di-m ${shown ? '' : 'is-hid'}`} x={12 + dinoW / 2} y={Math.max(108, 254 - 190 * ds)} text-anchor="middle">
            {p.d.name} – {m(p.d.len)} m
          </text>
          {/* Bola */}
          <g transform={`translate(${childX} ${260 - 310 * cs}) scale(${cs})`} dangerouslySetInnerHTML={html(SUBJECTS.bola!.out)} />
          <text class="di-m di-m--s" x={Math.min(312, childX + 100 * cs)} y={Math.max(118, 252 - 310 * cs)} text-anchor="middle">
            Sen – {m(h)} m
          </text>
        </svg>
      </div>
      <Choices
        class="di-opts"
        opts={[
          { id: 'dino', pic: dinoPic(p.d.id), label: p.d.name },
          { id: 'bus', pic: 'fe:bus', label: 'Avtobus' },
        ]}
        answer={p.d.len > BUS_LEN ? 'dino' : 'bus'}
        skill="diqqat"
        cols={2}
        small
        pause={2600}
        onPick={(_, right) => {
          if (right) setShown(true);
          g.say(right ? `size.${p.d.id}` : 'size.no', undefined, right ? 'happy' : 'think');
          return false;
        }}
        onDone={p.onNext}
      />
    </div>
  );
}

/* ---------- 5. Nima yeydi? ---------- */

function Diet(p: { d: Dino; onNext: () => void }) {
  const g = useGame();
  const head = ART[p.d.id]!.parts[0]!.box;
  const opts = useMemo(() => dietOptions(p.d, g.level), []);
  useEffect(() => {
    g.say(p.d.id === 'ptera' ? 'eat.ask.ptera' : 'eat.ask', { n: p.d.name }, 'think');
  }, []);
  return (
    <div class="di-wrap">
      <div class="di-head">
        <svg viewBox={vbOf(head)} dangerouslySetInnerHTML={html(ART[p.d.id]!.out)} />
      </div>
      <Choices
        class="di-opts"
        opts={opts.map((id) => ({ id, pic: DIETS[id].pic, label: DIETS[id].name }))}
        answer={p.d.diet}
        skill="mantiq"
        cols={opts.length === 3 ? 3 : 2}
        pause={2600}
        onPick={(_, right) => {
          g.say(right ? `eat.${p.d.id}` : 'eat.no', undefined, right ? 'happy' : 'think');
          return false;
        }}
        onDone={p.onNext}
      />
    </div>
  );
}

function Game() {
  const g = useGame();
  useBackdrop('bg-dig');
  // ?dino=<id> — ko'rib chiqish uchun (demo rejimi)
  const d = useMemo(() => DINO_LIST.find((x) => x.id === new URLSearchParams(location.search).get('dino')) ?? nextDino(g.has), []);
  const parts = ART[d.id]!.parts;
  const loose = useMemo(() => digParts(parts.map((x) => x.id), g.level), []);
  const total = g.level === 0 ? 4 : 5;
  const [step, setStep] = useState(0);
  useEffect(() => {
    g.progress(step, total);
  }, [step]);
  const next = () => {
    if (step + 1 < total) setStep(step + 1);
    else {
      g.progress(total, total);
      g.finish();
    }
  };
  if (step === 0) return <Dig parts={parts.filter((x) => loose.includes(x.id))} onDone={next} />;
  if (step === 1) return <Assemble id={d.id} parts={parts} loose={loose} onDone={next} />;
  if (step === 2) return <Revive d={d} onNext={next} />;
  if (step === 3) return <Size d={d} onNext={next} />;
  return <Diet d={d} onNext={next} />;
}

const def: GameDef = { lines, Game };
export default def;
