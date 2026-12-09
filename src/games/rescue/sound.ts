/** Sirenalar: Web Audio'da sintez qilinadi. */
import { audioCtx, audioOut } from '@/platform/audio';
import type { SvcId } from './data';

/** Sirena chaladi va to'xtatish funksiyasini qaytaradi. */
export function siren(kind: SvcId, dur = 2.4): () => void {
  const c = audioCtx();
  const out = audioOut();
  if (!c || !out) return () => undefined;
  const t0 = c.currentTime + 0.03;
  const osc = c.createOscillator();
  const g = c.createGain();
  const f = c.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 2200;
  const fr = osc.frequency;
  if (kind === '101') {
    // Sekin "uvillash": past-baland-past
    osc.type = 'sawtooth';
    const period = 1.6;
    fr.setValueAtTime(420, t0);
    for (let t = 0; t < dur; t += period) {
      fr.linearRampToValueAtTime(900, t0 + t + period / 2);
      fr.linearRampToValueAtTime(420, t0 + t + period);
    }
  } else if (kind === '102') {
    // Tez "viu-viu"
    osc.type = 'square';
    const period = 0.32;
    for (let t = 0; t < dur; t += period) {
      fr.setValueAtTime(650, t0 + t);
      fr.exponentialRampToValueAtTime(1400, t0 + t + period * 0.92);
    }
  } else {
    // Ikki tovushli "ti-ta"
    osc.type = 'triangle';
    const step = 0.42;
    const [hi, lo] = kind === '103' ? [880, 660] : [554, 440];
    for (let i = 0; i * step < dur; i++) fr.setValueAtTime(i % 2 ? lo : hi, t0 + i * step);
  }
  const peak = kind === '102' ? 0.07 : 0.11;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + 0.06);
  g.gain.setValueAtTime(peak, t0 + dur - 0.2);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(f);
  f.connect(g);
  g.connect(out);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
  return () => {
    try {
      g.gain.cancelScheduledValues(c.currentTime);
      g.gain.setTargetAtTime(0.0001, c.currentTime, 0.03);
      osc.stop(c.currentTime + 0.2);
    } catch {
      /* allaqachon to'xtagan */
    }
  };
}
