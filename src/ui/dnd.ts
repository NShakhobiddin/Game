/**
 * Sudrab qo'yish. Kichik bolalar barmog'ini yo'lda ko'tarib yuboradi, shuning uchun:
 *  - element qo'yib yuborilgan joyida qoladi (boshiga qaytmaydi), keyin davom ettirish mumkin;
 *  - nishonga yaqinlashsa, o'zi "yopishadi";
 *  - sudrash o'rniga avval elementni, keyin nishonni bosish ham ishlaydi.
 */
import { useEffect, useMemo, useRef } from 'preact/hooks';
import { sfx, unlockAudio } from '@/platform/audio';
import { haptic } from '@/platform/haptics';
import { E2E } from '@/platform/env';

export interface DnDOptions {
  /** Element nishonga qo'yildi. `true` qaytsa, qabul qilinadi va element o'sha joyda qoladi. */
  onDrop: (item: string, target: string) => boolean;
  /** Qabul qilingan element joyiga yetib borgandan keyin chaqiriladi. */
  onPlaced?: (item: string, target: string) => void;
  /** Nishonga "yopishish" masofasi (px). Standart: 56. */
  snap?: number;
  onPick?: (item: string | null) => void;
  /** Berilsa, element faqat shu shartga mos nishonlarga yopishadi (xatosiz yig'ish uchun). */
  accepts?: (item: string, target: string) => boolean;
}

interface Offset {
  x: number;
  y: number;
}

export interface DnD {
  item: (id: string) => Record<string, unknown>;
  target: (id: string) => Record<string, unknown>;
  /** Elementni boshlang'ich joyiga qaytaradi. */
  reset: (id?: string) => void;
  /** Elementni nishonga olib boradi (namoyish yoki avtomatik sinov uchun). */
  send: (item: string, target: string) => void;
  el: (id: string) => HTMLElement | undefined;
  targetEl: (id: string) => HTMLElement | undefined;
}

export function useDnD(opts: DnDOptions): DnD {
  const o = useRef(opts);
  o.current = opts;
  const st = useRef({
    items: new Map<string, HTMLElement>(),
    targets: new Map<string, HTMLElement>(),
    off: new Map<string, Offset>(),
    locked: new Set<string>(),
    picked: null as string | null,
    drag: null as null | { id: string; pid: number; sx: number; sy: number; ox: number; oy: number; moved: boolean },
  });

  useEffect(() => () => void st.current.items.clear(), []);

  return useMemo<DnD>(() => {
    const s = st.current;

    const apply = (id: string, scale = 1) => {
      const el = s.items.get(id);
      const f = s.off.get(id) ?? { x: 0, y: 0 };
      if (el) el.style.transform = f.x || f.y || scale !== 1 ? `translate3d(${f.x}px, ${f.y}px, 0) scale(${scale})` : '';
    };

    const setPicked = (id: string | null) => {
      if (s.picked && s.picked !== id) s.items.get(s.picked)?.classList.remove('is-picked');
      s.picked = id;
      if (id) s.items.get(id)?.classList.add('is-picked');
      for (const t of s.targets.values()) t.classList.toggle('is-open', !!id);
      o.current.onPick?.(id);
    };

    const center = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, r };
    };

    const findTarget = (id: string): string | null => {
      const el = s.items.get(id);
      if (!el) return null;
      const c = center(el);
      const snap = o.current.snap ?? 56;
      let best: string | null = null;
      let bestD = Infinity;
      for (const [tid, t] of s.targets) {
        const r = t.getBoundingClientRect();
        if (!r.width) continue;
        if (o.current.accepts && !o.current.accepts(id, tid)) continue;
        const dx = Math.max(r.left - c.x, 0, c.x - r.right);
        const dy = Math.max(r.top - c.y, 0, c.y - r.bottom);
        const d = Math.hypot(dx, dy);
        if (d <= snap) {
          const dc = Math.hypot(r.left + r.width / 2 - c.x, r.top + r.height / 2 - c.y);
          if (dc < bestD) {
            bestD = dc;
            best = tid;
          }
        }
      }
      return best;
    };

    const glide = (id: string, to: Offset, done?: () => void) => {
      const el = s.items.get(id);
      s.off.set(id, to);
      if (!el) return done?.();
      el.classList.add('is-back');
      apply(id);
      setTimeout(
        () => {
          el.classList.remove('is-back');
          done?.();
        },
        E2E ? 20 : 300,
      );
    };

    const place = (id: string, tid: string) => {
      const el = s.items.get(id);
      const t = s.targets.get(tid);
      if (!el || !t) return;
      const a = center(el);
      const b = center(t);
      const f = s.off.get(id) ?? { x: 0, y: 0 };
      s.locked.add(id);
      sfx('snap');
      haptic('success');
      glide(id, { x: f.x + b.x - a.x, y: f.y + b.y - a.y }, () => o.current.onPlaced?.(id, tid));
    };

    const tryDrop = (id: string, tid: string) => {
      setPicked(null);
      if (o.current.onDrop(id, tid)) place(id, tid);
      else {
        sfx('no');
        haptic('error');
        glide(id, { x: 0, y: 0 });
      }
    };

    // Har bir id uchun xossalar bir marta yaratiladi: aks holda har chizishda ref qayta chaqirilib, joylashuv yo'qolardi
    const itemCache = new Map<string, Record<string, unknown>>();
    const targetCache = new Map<string, Record<string, unknown>>();
    const item = (id: string) => {
      let v = itemCache.get(id);
      if (!v) itemCache.set(id, (v = makeItem(id)));
      return v;
    };
    const target = (id: string) => {
      let v = targetCache.get(id);
      if (!v) targetCache.set(id, (v = makeTarget(id)));
      return v;
    };

    const makeItem = (id: string) => ({
      ref: (el: HTMLElement | null) => {
        if (el) {
          s.items.set(id, el);
          apply(id);
        } else {
          s.items.delete(id);
          s.off.delete(id);
          s.locked.delete(id);
          if (s.picked === id) s.picked = null;
        }
      },
      'data-drag': id,
      onPointerDown: (e: PointerEvent) => {
        if (e.button > 0 || s.locked.has(id) || s.drag) return;
        const el = e.currentTarget as HTMLElement;
        unlockAudio();
        try {
          el.setPointerCapture(e.pointerId);
        } catch {
          /* ba'zi brauzerlarda kerak emas */
        }
        const f = s.off.get(id) ?? { x: 0, y: 0 };
        s.drag = { id, pid: e.pointerId, sx: e.clientX, sy: e.clientY, ox: f.x, oy: f.y, moved: false };
        el.classList.remove('is-back');
      },
      onPointerMove: (e: PointerEvent) => {
        const d = s.drag;
        if (!d || d.id !== id || d.pid !== e.pointerId) return;
        const dx = e.clientX - d.sx;
        const dy = e.clientY - d.sy;
        if (!d.moved) {
          if (Math.hypot(dx, dy) < 10) return;
          d.moved = true;
          (e.currentTarget as HTMLElement).classList.add('is-drag');
          setPicked(null);
          sfx('pick');
        }
        s.off.set(id, { x: d.ox + dx, y: d.oy + dy });
        apply(id, 1.08);
      },
      onPointerUp: (e: PointerEvent) => {
        const d = s.drag;
        if (!d || d.id !== id || d.pid !== e.pointerId) return;
        s.drag = null;
        const el = e.currentTarget as HTMLElement;
        el.classList.remove('is-drag');
        if (!d.moved) {
          // Sudramasdan bosildi: "tanlash" rejimi
          sfx('pick');
          haptic('select');
          setPicked(s.picked === id ? null : id);
          return;
        }
        apply(id);
        const tid = findTarget(id);
        if (tid) tryDrop(id, tid);
        else keepInside(id);
      },
      onPointerCancel: (e: PointerEvent) => {
        if (s.drag?.id !== id) return;
        s.drag = null;
        (e.currentTarget as HTMLElement).classList.remove('is-drag');
        apply(id);
      },
    });

    /** Element ekrandan chiqib ketgan bo'lsa, ichkariga qaytaradi. */
    const keepInside = (id: string) => {
      const el = s.items.get(id);
      const host = el?.closest('.stage');
      if (!el || !host) return;
      const r = el.getBoundingClientRect();
      const h = host.getBoundingClientRect();
      const f = s.off.get(id) ?? { x: 0, y: 0 };
      let { x, y } = f;
      if (r.left < h.left) x += h.left - r.left;
      if (r.right > h.right) x -= r.right - h.right;
      if (r.top < h.top) y += h.top - r.top;
      if (r.bottom > h.bottom) y -= r.bottom - h.bottom;
      if (x !== f.x || y !== f.y) glide(id, { x, y });
    };

    const makeTarget = (id: string) => ({
      ref: (el: HTMLElement | null) => {
        if (el) s.targets.set(id, el);
        else s.targets.delete(id);
      },
      'data-drop': id,
      onPointerUp: () => {
        if (s.picked && !s.drag) tryDrop(s.picked, id);
      },
    });

    const reset = (id?: string) => {
      const ids = id ? [id] : [...s.items.keys()];
      for (const i of ids) {
        s.locked.delete(i);
        s.off.delete(i);
        apply(i);
      }
      setPicked(null);
    };

    return {
      item,
      target,
      reset,
      send: (i, t) => tryDrop(i, t),
      el: (id) => s.items.get(id),
      targetEl: (id) => s.targets.get(id),
    };
  }, []);
}
