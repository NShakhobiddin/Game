/** Umumiy interfeys bo'laklari. */
import type { ComponentChildren, CSSProperties, JSX } from 'preact';
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { BASE, E2E } from '@/platform/env';
import type { Sfx } from '@/platform/audio';
import { tap } from './tap';

/* ---------- Rasm ---------- */

/** Rasm manzili. "fe:" bilan boshlansa bepul Fluent Emoji to'plamidan, "im:" bilan boshlansa o'z rasmlarimizdan olinadi. */
export function picUrl(id: string): string {
  if (id.startsWith('fe:')) return `${BASE}img/e/${id.slice(3)}.svg`;
  if (id.startsWith('im:')) return `${BASE}img/${id.slice(3)}`;
  return id;
}

export function Pic(p: { id: string; size?: string; class?: string; style?: CSSProperties }) {
  const s = p.size ?? '100%';
  return (
    <img
      class={`pic ${p.class ?? ''}`}
      src={picUrl(p.id)}
      alt=""
      draggable={false}
      decoding="async"
      style={{ width: s, height: s, ...p.style }}
    />
  );
}

/* ---------- Belgilar (tugmalar uchun, matnsiz) ---------- */

const ICONS: Record<string, JSX.Element> = {
  home: <path d="M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" fill="currentColor" />,
  play: <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" fill="currentColor" />,
  check: <path d="m4.5 12.5 5 5 10-11" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />,
  again: (
    <g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M19.5 12a7.5 7.5 0 1 1-2.6-5.7" />
      <path d="M19.5 3.5v4.2h-4.2" />
    </g>
  ),
  back: <path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />,
  next: <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" />,
  lock: (
    <g>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
    </g>
  ),
  book: (
    <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M12 6.5c-2-1.6-4.6-2-7.5-2v13c2.9 0 5.5.4 7.5 2 2-1.6 4.6-2 7.5-2v-13c-2.9 0-5.5.4-7.5 2z" />
      <path d="M12 6.5v13" />
    </g>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" />,
  sound: (
    <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z" fill="currentColor" />
      <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
    </g>
  ),
  star: <path d="m12 3 2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1L3.2 9.4l6.1-.8z" fill="currentColor" />,
  plus: <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" />,
  up: <path d="m5 15 7-7 7 7" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />,
  down: <path d="m5 9 7 7 7-7" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />,
  left: <path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />,
  right: <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />,
  share: (
    <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 15V4M8 7.5 12 4l4 3.5M5 13v5.5a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5V13" />
    </g>
  ),
  trash: (
    <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 7h14M9.5 7V4.5h5V7M7 7l1 12.5h8L17 7" />
    </g>
  ),
  edit: (
    <g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="m5 19 1-4L16.5 4.5l3 3L9 18z" />
    </g>
  ),
};
export type IconName = 'home' | 'play' | 'check' | 'again' | 'back' | 'next' | 'lock' | 'book' | 'close' | 'sound' | 'star' | 'plus' | 'up' | 'down' | 'left' | 'right' | 'share' | 'trash' | 'edit';

export function Icon(p: { name: IconName; class?: string; size?: string }) {
  return (
    <svg class={p.class} viewBox="0 0 24 24" width={p.size} height={p.size} aria-hidden="true">
      {ICONS[p.name]}
    </svg>
  );
}

/* ---------- Tugma ---------- */

export interface BtnProps {
  onTap: () => void;
  children?: ComponentChildren;
  icon?: IconName;
  kind?: 'orange' | 'white' | 'sea' | 'green' | 'sun';
  size?: 'lg' | 'sm';
  round?: boolean;
  wide?: boolean;
  disabled?: boolean;
  label?: string;
  class?: string;
  sound?: Sfx | false;
  testid?: string;
  style?: CSSProperties;
}

export function Btn(p: BtnProps) {
  const cls = ['btn'];
  if (p.kind && p.kind !== 'orange') cls.push(`btn--${p.kind}`);
  if (p.size === 'sm') cls.push('btn--sm');
  if (p.round) cls.push('btn--round');
  if (p.wide) cls.push('btn--wide');
  if (p.class) cls.push(p.class);
  return (
    <button
      type="button"
      class={cls.join(' ')}
      disabled={p.disabled}
      aria-label={p.label}
      data-testid={p.testid}
      style={p.style}
      {...tap(p.onTap, { sound: p.sound })}
    >
      {p.icon && <Icon name={p.icon} class="btn__icon" />}
      {p.children}
    </button>
  );
}

/* ---------- Progress nuqtalari ---------- */

export function Dots(p: { total: number; done: number }) {
  const n = Math.min(p.total, 10);
  return (
    <div class={`dots ${n > 6 ? 'dots--many' : ''}`} aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i class={i < p.done ? 'is-done' : i === p.done ? 'is-now' : ''} />
      ))}
    </div>
  );
}

/* ---------- Halqa ko'rinishidagi progress ---------- */

export function Ring(p: { value: number; total: number; size?: string; color?: string; track?: string; width?: number; children?: ComponentChildren }) {
  const r = 20;
  const c = 2 * Math.PI * r;
  const frac = p.total > 0 ? Math.min(1, p.value / p.total) : 0;
  return (
    <div style={{ position: 'relative', width: p.size ?? '3rem', height: p.size ?? '3rem' }}>
      <svg viewBox="0 0 48 48" width="100%" height="100%" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="24" cy="24" r={r} fill="none" stroke={p.track ?? 'rgba(27,36,64,.12)'} stroke-width={p.width ?? 6} />
        <circle
          cx="24" cy="24" r={r} fill="none" stroke={p.color ?? 'var(--sun)'} stroke-width={p.width ?? 6}
          stroke-linecap="round" stroke-dasharray={`${c * frac} ${c}`}
          style={{ transition: 'stroke-dasharray .5s ease' }}
        />
      </svg>
      {p.children && <div class="center" style={{ position: 'absolute', inset: 0 }}>{p.children}</div>}
    </div>
  );
}

/* ---------- Konfetti ---------- */

const CONFETTI_COLORS = ['#F5821F', '#FFC844', '#19A7B8', '#3DBE7A', '#F06C9B', '#5B6CF0'];

export function Confetti(p: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: E2E ? 6 : (p.count ?? 36) }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        dur: 1.6 + Math.random() * 1.4,
        dx: (Math.random() * 2 - 1) * 20,
        rot: 360 + Math.random() * 720,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length]!,
        round: i % 4 === 0,
      })),
    [p.count],
  );
  return (
    <div class="confetti" aria-hidden="true">
      {pieces.map((c) => (
        <i
          style={{
            left: `${c.left}%`,
            background: c.color,
            borderRadius: c.round ? '50%' : undefined,
            height: c.round ? '0.8rem' : undefined,
            animationDuration: `${c.dur}s`,
            animationDelay: `${c.delay}s`,
            '--dx': `${c.dx}vw`,
            '--rot': `${c.rot}deg`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

/* ---------- Oyna ---------- */

export function Modal(p: { children: ComponentChildren; onClose?: () => void; class?: string }) {
  return (
    <div
      class="modal"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) p.onClose?.();
      }}
    >
      <div class={`modal__box ${p.class ?? ''}`}>{p.children}</div>
    </div>
  );
}

/* ---------- Ko'rsatuvchi qo'l ---------- */

export type HintTarget = Element | { x: number; y: number } | null | undefined;

function centerOf(t: HintTarget, root: DOMRect): { x: number; y: number } | null {
  if (!t) return null;
  if (t instanceof Element) {
    const r = t.getBoundingClientRect();
    if (!r.width && !r.height) return null;
    return { x: r.left + r.width / 2 - root.left, y: r.top + r.height / 2 - root.top };
  }
  return t;
}

const HAND = (
  <svg viewBox="0 0 64 64" width="100%" height="100%">
    <path
      d="M22 6c3 0 5 2.2 5 5v17l3.2-.4c2.4-.3 4.4 1 5.2 3 2.4-.9 5 .2 5.9 2.6 2.6-.7 5.2 1.100 5.500 3.800l1.200 9.500c.6 4.800-.8 9.600-3.900 13.300-2.200 2.600-5.500 4.200-9 4.200H28c-3.800 0-7.300-1.900-9.400-5.100L8.800 43.700c-1.600-2.400-.9-5.600 1.500-7.200 2.300-1.500 5.300-1 7 1.100L17 39V11c0-2.800 2.200-5 5-5z"
      fill="#fff" stroke="#1B2440" stroke-width="3" stroke-linejoin="round"
    />
  </svg>
);

/**
 * Bola `delay` ms hech narsa qilmasa, qo'l kerakli harakatni ko'rsatadi:
 * `to` berilmasa bosishni, berilsa `from` dan `to` ga sudrashni.
 */
export function HintHand(p: { from: () => HintTarget; to?: () => HintTarget; delay?: number; show?: boolean; dep?: unknown }) {
  const host = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ a: { x: number; y: number }; b: { x: number; y: number } | null } | null>(null);

  useEffect(() => {
    setPos(null);
    if (p.show === false) return;
    let timer: ReturnType<typeof setTimeout>;
    const arm = () => {
      clearTimeout(timer);
      setPos(null);
      timer = setTimeout(() => {
        const root = host.current?.parentElement?.getBoundingClientRect();
        if (!root) return;
        const a = centerOf(p.from(), root);
        if (!a) return arm();
        const b = p.to ? centerOf(p.to(), root) : null;
        setPos({ a, b });
      }, p.delay ?? 4000);
    };
    arm();
    const onDown = () => arm();
    window.addEventListener('pointerdown', onDown, true);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pointerdown', onDown, true);
    };
  }, [p.show, p.dep, p.delay]);

  const moveRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = moveRef.current;
    if (!el || !pos?.b) return;
    const { a, b } = pos;
    const anim = el.animate(
      [
        { transform: `translate(${a.x}px, ${a.y}px) scale(1)`, opacity: 0, offset: 0 },
        { transform: `translate(${a.x}px, ${a.y}px) scale(0.9)`, opacity: 1, offset: 0.18 },
        { transform: `translate(${b.x}px, ${b.y}px) scale(0.9)`, opacity: 1, offset: 0.75 },
        { transform: `translate(${b.x}px, ${b.y}px) scale(1)`, opacity: 0, offset: 1 },
      ],
      { duration: 1900, iterations: Infinity, easing: 'ease-in-out' },
    );
    return () => anim.cancel();
  }, [pos]);

  return (
    <div ref={host} class="no-touch" style={{ position: 'absolute', inset: 0, zIndex: 60 }} data-hint={pos ? '1' : '0'}>
      {pos && !pos.b && (
        <>
          <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(${pos.a.x}px, ${pos.a.y}px)` }}>
            <div class="hint-ring" />
          </div>
          <div style={{ position: 'absolute', left: 0, top: 0, transform: `translate(${pos.a.x}px, ${pos.a.y}px)` }}>
            <div class="hint-hand hint-hand--tap">{HAND}</div>
          </div>
        </>
      )}
      {pos?.b && (
        <div ref={moveRef} style={{ position: 'absolute', left: 0, top: 0 }}>
          <div class="hint-hand">{HAND}</div>
        </div>
      )}
    </div>
  );
}
