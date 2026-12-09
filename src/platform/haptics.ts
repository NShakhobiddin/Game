import { tg } from './telegram';

export type Haptic = 'tap' | 'select' | 'success' | 'error' | 'heavy';

let enabled = true;
export function setHapticsEnabled(v: boolean): void {
  enabled = v;
}

export function haptic(kind: Haptic = 'tap'): void {
  if (!enabled) return;
  const h = tg.app && tg.atLeast('6.1') ? tg.app.HapticFeedback : undefined;
  try {
    if (h) {
      if (kind === 'tap') h.impactOccurred('light');
      else if (kind === 'heavy') h.impactOccurred('medium');
      else if (kind === 'select') h.selectionChanged();
      else h.notificationOccurred(kind);
      return;
    }
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(kind === 'error' ? [20, 40, 20] : kind === 'success' ? [15, 30, 30] : 10);
    }
  } catch {
    /* tebranish yo'q qurilmalar */
  }
}
