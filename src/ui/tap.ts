/**
 * Bosish. Bolalar barmog'i bosganda biroz siljiydi, shuning uchun `click` o'rniga
 * pointer hodisalari ishlatiladi: barmoq element ustida (yoki unga yaqin) ko'tarilsa, bosilgan hisoblanadi.
 */
import { unlockAudio, sfx, type Sfx } from '@/platform/audio';
import { haptic, type Haptic } from '@/platform/haptics';

export interface TapOpts {
  sound?: Sfx | false;
  haptic?: Haptic | false;
  /** Barmoq elementdan shuncha (px) tashqarida ko'tarilsa ham qabul qilinadi */
  slop?: number;
}

interface Down {
  id: number;
}
const downs = new WeakMap<Element, Down>();

export function tap(fn: (el: HTMLElement) => void, o: TapOpts = {}) {
  const clear = (e: PointerEvent) => {
    const el = e.currentTarget as HTMLElement;
    el.classList.remove('is-down');
    downs.delete(el);
  };
  return {
    onPointerDown(e: PointerEvent) {
      if (e.button > 0) return;
      const el = e.currentTarget as HTMLElement;
      el.classList.add('is-down');
      downs.set(el, { id: e.pointerId });
      unlockAudio();
    },
    onPointerUp(e: PointerEvent) {
      const el = e.currentTarget as HTMLElement;
      const d = downs.get(el);
      el.classList.remove('is-down');
      downs.delete(el);
      if (!d || d.id !== e.pointerId) return;
      const r = el.getBoundingClientRect();
      const pad = o.slop ?? 20;
      if (e.clientX < r.left - pad || e.clientX > r.right + pad || e.clientY < r.top - pad || e.clientY > r.bottom + pad) return;
      if (o.sound !== false) sfx(o.sound ?? 'tap');
      if (o.haptic !== false) haptic(o.haptic ?? 'tap');
      fn(el);
    },
    onPointerCancel: clear,
    onPointerLeave(e: PointerEvent) {
      if (e.pointerType === 'mouse') clear(e);
    },
    onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        fn(e.currentTarget as HTMLElement);
      }
    },
  };
}
