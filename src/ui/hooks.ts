import { useEffect, useRef, useState } from 'preact/hooks';

/** Element o'lchami (px). Sahnadagi narsalarni ekranga moslab joylash uchun. */
export function useSize<T extends HTMLElement>(): [{ current: T | null }, { w: number; h: number }] {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const r = el.getBoundingClientRect();
      setSize((s) => (Math.abs(s.w - r.width) < 1 && Math.abs(s.h - r.height) < 1 ? s : { w: r.width, h: r.height }));
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, size];
}

/** Komponent o'chirilganda bekor bo'ladigan kutishlar. */
export function useTimers(): (fn: () => void, ms: number) => void {
  const ids = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => ids.current.forEach(clearTimeout), []);
  return (fn, ms) => {
    ids.current.push(setTimeout(fn, ms));
  };
}

/** Son -> "px" (Preact 11 sonlarga o'zi "px" qo'shmaydi). */
export function px(n: number): string {
  return `${Math.round(n * 100) / 100}px`;
}
