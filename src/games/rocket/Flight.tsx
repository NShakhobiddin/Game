/** 3–4-bosqich: manzil tanlash, uchish va qo'nish. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { noise, sfx, tone } from '@/platform/audio';
import { E2E, later, mark } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { useGame } from '@/ui/game';
import { px, useSize } from '@/ui/hooks';
import { HintHand, Icon, Pic } from '@/ui/kit';
import { tap } from '@/ui/tap';
import { PART_SETS, RocketArt } from './art';
import { destPic, offer, stickerOf, type Dest } from './data';

/** Manzil tanlash: uchta sayyora. */
export function PickDest(p: { onPick: (d: Dest) => void }) {
  const g = useGame();
  const opts = useMemo(() => offer((id) => g.has(stickerOf(id))), []);
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    g.progress(2, 5);
    g.say('pick.ask');
  }, []);
  return (
    <div ref={host} class="rk rk--space">
      <div class="rk-dests">
        {opts.map((d, i) => (
          <button
            key={d.id}
            type="button"
            class={`rk-dest rk-dest--${i}`}
            data-testid={`dest-${d.id}`}
            data-new={g.has(stickerOf(d.id)) ? undefined : '1'}
            data-right={mark(i === 0)}
            {...tap(() => p.onPick(d), { sound: 'open' })}
          >
            <span class="rk-dest__pic float" style={{ animationDelay: `${-i * 0.9}s` }}>
              <Pic id={destPic(d.id)} />
            </span>
            <span class="rk-dest__name">{d.name}</span>
            {!g.has(stickerOf(d.id)) && (
              <span class="rk-dest__new">
                <Icon name="star" />
              </span>
            )}
          </button>
        ))}
      </div>
      <div class="rk-space__rocket float">
        <RocketArt parts={PART_SETS[g.level]} flame />
      </div>
      <HintHand delay={5000} from={() => host.current?.querySelector('[data-new]') ?? host.current?.querySelector('.rk-dest')} />
    </div>
  );
}

/** Uchish: sayyora yaqinlashadi. */
export function Fly(p: { dest: Dest; onDone: () => void }) {
  const g = useGame();
  useEffect(() => {
    g.say('fly.to', { name: p.dest.name });
    sfx('whoosh');
    const t = later(p.onDone, 3400);
    return () => clearTimeout(t);
  }, []);
  return (
    <div class="rk rk--space rk--fly">
      <div class="rk-streaks" />
      <div class={`rk-fly__planet ${p.dest.id === 'quyosh' ? 'is-sun' : ''}`}>
        <Pic id={destPic(p.dest.id)} />
      </div>
      <div class="rk-fly__rocket">
        <RocketArt parts={PART_SETS[g.level]} flame />
      </div>
    </div>
  );
}

/** Xavfsiz qo'nish tezligi (sahna balandligi / soniya) */
const SAFE = [0.5, 0.34, 0.26] as const;

/**
 * Qo'nish. Oson bosqichda raketa o'zi qo'nadi.
 * O'rta va Qiyin bosqichda tormoz tugmasi bosiladi (bosib turish ham, tez-tez bosish ham ishlaydi).
 */
export function Landing(p: { dest: Dest; onDone: () => void }) {
  const g = useGame();
  const auto = g.level === 0 || E2E;
  const [ref, size] = useSize<HTMLDivElement>();
  const rocket = useRef<HTMLDivElement>(null);
  const needle = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [burn, setBurn] = useState(false);
  const [state, setState] = useState<'fly' | 'ok' | 'bump'>('fly');
  const [help, setHelp] = useState(auto);
  const fails = useRef(0);
  const sim = useRef({ h: 1, v: 0.12, until: 0, held: false, run: true });
  const safe = SAFE[g.level];
  const grav = 0.3 + 0.1 * Math.min(p.dest.g, 2);

  useEffect(() => {
    g.progress(3, 5);
    g.say(auto ? 'land.auto' : 'land.how');
  }, []);

  useEffect(() => {
    if (!size.h) return;
    const s = sim.current;
    s.h = 1;
    s.v = 0.12;
    s.run = true;
    let raf = 0;
    let last = performance.now();
    let burning = false;
    const rh = Math.min(size.h * 0.3, size.w * 0.5);
    const groundY = size.h * 0.8 - rh * 0.775;
    const topY = size.h * 0.02;
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) * (E2E ? 6 : 1);
      last = now;
      if (!s.run) return;
      // Yordam rejimi: tormozni kompyuter o'zi bosadi
      const thrust = help ? s.v > Math.max(0.12, safe * 0.55 * Math.sqrt(Math.max(s.h, 0.05)) * 2.2) : s.held || now < s.until;
      s.v += (grav - (thrust ? 0.85 : 0)) * dt;
      if (s.v < -0.12) s.v = -0.12;
      s.h -= s.v * dt;
      if (s.h > 1) {
        s.h = 1;
        if (s.v < 0) s.v = 0;
      }
      if (thrust !== burning) {
        burning = thrust;
        setBurn(thrust);
        if (thrust) noise({ dur: 0.35, gain: 0.12, freq: 500 });
      }
      if (needle.current) needle.current.style.transform = `translateX(${Math.min(1, Math.max(0, s.v) / 0.9) * 100}%)`;
      if (s.h <= 0) {
        s.h = 0;
        s.run = false;
        const soft = s.v <= safe || help;
        if (rocket.current) rocket.current.style.transform = `translate(-50%, ${groundY}px)`;
        setBurn(false);
        if (soft) {
          setState('ok');
          sfx('ok');
          haptic('success');
          if (!auto) g.report('motorika', fails.current === 0);
          g.say('land.ok', undefined, 'happy');
          later(p.onDone, 1700);
        } else {
          fails.current++;
          setState('bump');
          tone({ freq: 90, dur: 0.3, type: 'sine', gain: 0.4 });
          haptic('error');
          g.say(fails.current >= 2 ? 'land.help' : 'land.hard', undefined, 'think');
          later(() => {
            if (fails.current >= 2) setHelp(true);
            setState('fly');
            setRound((r) => r + 1);
          }, 1900);
        }
        return;
      }
      if (rocket.current) rocket.current.style.transform = `translate(-50%, ${topY + (groundY - topY) * (1 - s.h)}px)`;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      s.run = false;
      cancelAnimationFrame(raf);
    };
  }, [size.h, help, state === 'fly']);
  const [, setRound] = useState(0);

  const d = p.dest;
  const rh = Math.min(size.h * 0.3, size.w * 0.5);
  return (
    <div ref={ref} class={`rk rk-land ${d.stars ? 'has-stars' : ''} ${state === 'bump' ? 'is-bump' : ''}`} style={{ '--sky': d.sky, '--sky2': d.sky2, '--gr': d.ground, '--grd': d.groundDark }}>
      <div class={`rk-land__ground ${d.gas ? 'is-gas' : ''}`}>{d.gas && <div class="rk-land__deck" />}</div>
      <div ref={rocket} class="rk-land__rocket" style={{ width: px(rh * (200 / 360)), height: px(rh) }}>
        <RocketArt parts={PART_SETS[g.level]} flame={burn} />
      </div>
      {!auto && (
        <>
          <div class="rk-speed" aria-hidden="true">
            <div class="rk-speed__safe" style={{ width: `${(safe / 0.9) * 100}%` }}>
              <Icon name="check" />
            </div>
            <div class="rk-speed__track">
              <div ref={needle} class="rk-speed__needle">
                <i />
              </div>
            </div>
          </div>
          <button
            ref={btn}
            type="button"
            class={`rk-brake ${burn ? 'is-on' : ''}`}
            data-testid="brake"
            disabled={help || state !== 'fly'}
            onPointerDown={(e) => {
              sim.current.held = true;
              haptic('tap');
              try {
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              } catch {
                /* shart emas */
              }
            }}
            onPointerUp={() => {
              sim.current.held = false;
              sim.current.until = performance.now() + 260;
            }}
            onPointerCancel={() => {
              sim.current.held = false;
            }}
          >
            <Pic id={'fe:fire'} />
          </button>
          <HintHand delay={1500} show={!help && state === 'fly'} dep={state} from={() => btn.current} />
        </>
      )}
    </div>
  );
}
