/**
 * Cholg'ular tovushi: hammasi Web Audio'da sintez qilinadi (fayl kerak emas).
 * Torli cholg'ular – Karplus-Strong algoritmi; kamonli va puflama – ossillyator, filtr va vibrato;
 * zarbli – shovqin va pasayuvchi sinus.
 */
import { audioCtx, audioOut, noise, tone } from '@/platform/audio';

export type InstrId = 'dutor' | 'rubob' | 'gijjak' | 'chang' | 'nay' | 'surnay' | 'karnay' | 'doira' | 'pianino' | 'skripka' | 'baraban' | 'gitara';
export type Beat = 'bum' | 'bak';

const hz = (midi: number): number => 440 * Math.pow(2, (midi - 69) / 12);
const cache = new Map<string, AudioBuffer>();

/** Chertilgan tor (Karplus-Strong). bright: 0..1 (yorqinlik), decay: so'nish tezligi. */
function pluckBuf(c: AudioContext, name: string, midi: number, dur: number, bright: number, decay: number): AudioBuffer {
  const key = `${name}:${midi}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const sr = c.sampleRate;
  const n = Math.floor(sr * dur);
  const buf = c.createBuffer(1, n, sr);
  const d = buf.getChannelData(0);
  const N = Math.max(2, Math.round(sr / hz(midi)));
  const ring = new Float32Array(N);
  let prev = 0;
  let mean = 0;
  for (let i = 0; i < N; i++) {
    prev += bright * (Math.random() * 2 - 1 - prev);
    ring[i] = prev;
    mean += prev;
  }
  mean /= N;
  for (let i = 0; i < N; i++) ring[i]! -= mean;
  let idx = 0;
  let peak = 0;
  for (let i = 0; i < n; i++) {
    const y = ring[idx]!;
    const nx = idx + 1 === N ? 0 : idx + 1;
    ring[idx] = decay * 0.5 * (y + ring[nx]!);
    d[i] = y;
    if (y > peak) peak = y;
    else if (-y > peak) peak = -y;
    idx = nx;
  }
  const fade = Math.floor(sr * 0.06);
  const k = peak > 0 ? 1 / peak : 1;
  for (let i = 0; i < n; i++) d[i]! *= k * (i > n - fade ? (n - i) / fade : 1);
  cache.set(key, buf);
  return buf;
}

/** Pianino: bir necha garmonika, yuqorilari tezroq so'nadi. */
function pianoBuf(c: AudioContext, midi: number): AudioBuffer {
  const key = `piano:${midi}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const sr = c.sampleRate;
  const dur = 1.7;
  const n = Math.floor(sr * dur);
  const buf = c.createBuffer(1, n, sr);
  const d = buf.getChannelData(0);
  const f = hz(midi);
  const amps = [1, 0.55, 0.3, 0.16, 0.09, 0.05];
  for (let k = 1; k <= amps.length; k++) {
    const fk = f * k * Math.sqrt(1 + 0.0005 * k * k);
    if (fk > sr / 2) break;
    const w = (2 * Math.PI * fk) / sr;
    const a = amps[k - 1]!;
    const rate = (1.8 + k * 1.1) / sr;
    for (let i = 0; i < n; i++) d[i]! += a * Math.sin(w * i) * Math.exp(-rate * i);
  }
  const att = Math.floor(sr * 0.004);
  const fade = Math.floor(sr * 0.08);
  for (let i = 0; i < n; i++) d[i]! *= 0.45 * (i < att ? i / att : 1) * (i > n - fade ? (n - i) / fade : 1);
  cache.set(key, buf);
  return buf;
}

function playBuf(buf: AudioBuffer, t: number, gain: number, detune = 0): void {
  const c = audioCtx();
  const out = audioOut();
  if (!c || !out) return;
  const src = c.createBufferSource();
  src.buffer = buf;
  src.detune.value = detune;
  const g = c.createGain();
  g.gain.value = gain;
  src.connect(g);
  g.connect(out);
  src.start(t);
}

/** Kamonli cholg'u (skripka, g'ijjak): arra to'lqin, filtr, vibrato va yumshoq boshlanish. */
function bowed(f: number, t: number, dur: number, nasal: boolean): void {
  const c = audioCtx();
  const out = audioOut();
  if (!c || !out) return;
  const osc = c.createOscillator();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(f * (nasal ? 0.955 : 0.985), t);
  osc.frequency.exponentialRampToValueAtTime(f, t + (nasal ? 0.09 : 0.05));
  const lfo = c.createOscillator();
  lfo.frequency.value = nasal ? 6.3 : 5.5;
  const lg = c.createGain();
  lg.gain.setValueAtTime(0, t);
  lg.gain.linearRampToValueAtTime(f * (nasal ? 0.013 : 0.007), t + 0.22);
  lfo.connect(lg);
  lg.connect(osc.frequency);
  const filt = c.createBiquadFilter();
  if (nasal) {
    filt.type = 'bandpass';
    filt.frequency.value = 1250;
    filt.Q.value = 1.3;
  } else {
    filt.type = 'lowpass';
    filt.frequency.value = 3200;
    filt.Q.value = 0.9;
  }
  const g = c.createGain();
  const peak = nasal ? 0.58 : 0.32;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + 0.08);
  g.gain.setValueAtTime(peak, t + Math.max(0.1, dur - 0.08));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.1);
  osc.connect(filt);
  filt.connect(g);
  g.connect(out);
  osc.start(t);
  lfo.start(t);
  osc.stop(t + dur + 0.15);
  lfo.stop(t + dur + 0.15);
}

/** Nay: sof ohang, ozgina "nafas" shovqini va yengil vibrato. */
function flute(f: number, t: number, dur: number): void {
  const c = audioCtx();
  const out = audioOut();
  if (!c || !out) return;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.26, t + 0.06);
  g.gain.setValueAtTime(0.26, t + Math.max(0.08, dur - 0.07));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
  g.connect(out);
  const osc = c.createOscillator();
  osc.type = 'sine';
  // Bezak: yuqoridagi notadan "sirg'alib" tushadi
  osc.frequency.setValueAtTime(f * 1.122, t);
  osc.frequency.setValueAtTime(f, t + 0.045);
  const o2 = c.createOscillator();
  o2.type = 'triangle';
  o2.frequency.setValueAtTime(f * 2, t);
  const g2 = c.createGain();
  g2.gain.value = 0.12;
  const lfo = c.createOscillator();
  lfo.frequency.value = 5;
  const lg = c.createGain();
  lg.gain.setValueAtTime(0, t);
  lg.gain.linearRampToValueAtTime(f * 0.005, t + 0.2);
  lfo.connect(lg);
  lg.connect(osc.frequency);
  osc.connect(g);
  o2.connect(g2);
  g2.connect(g);
  for (const o of [osc, o2, lfo]) {
    o.start(t);
    o.stop(t + dur + 0.12);
  }
  noise({ at: t - c.currentTime, dur: dur, gain: 0.035, filter: 'bandpass', freq: Math.min(6000, f * 2.5), q: 2 });
}

/** Surnay: o'tkir, "burun" ohangli tovush va boshida titroq bezak. */
function reed(f: number, t: number, dur: number): void {
  const c = audioCtx();
  const out = audioOut();
  if (!c || !out) return;
  const filt = c.createBiquadFilter();
  filt.type = 'bandpass';
  filt.frequency.value = 1500;
  filt.Q.value = 2.2;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.42, t + 0.03);
  g.gain.setValueAtTime(0.42, t + Math.max(0.06, dur - 0.05));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.06);
  filt.connect(g);
  g.connect(out);
  const lfo = c.createOscillator();
  lfo.frequency.value = 6.5;
  const lg = c.createGain();
  lg.gain.value = f * 0.009;
  lfo.connect(lg);
  for (const type of ['square', 'sawtooth'] as const) {
    const o = c.createOscillator();
    o.type = type;
    // Titroq: asosiy va qo'shni nota tez almashadi
    for (let i = 0; i < 4 && dur > 0.3; i++) o.frequency.setValueAtTime(i % 2 ? f * 1.122 : f, t + i * 0.045);
    o.frequency.setValueAtTime(f, t + (dur > 0.3 ? 0.18 : 0));
    lg.connect(o.frequency);
    o.connect(filt);
    o.start(t);
    o.stop(t + dur + 0.1);
  }
  lfo.start(t);
  lfo.stop(t + dur + 0.1);
}

/** Karnay: past, kuchli mis tovush. */
function brass(f: number, t: number, dur: number): void {
  const c = audioCtx();
  const out = audioOut();
  if (!c || !out) return;
  const filt = c.createBiquadFilter();
  filt.type = 'lowpass';
  filt.Q.value = 2.5;
  filt.frequency.setValueAtTime(280, t);
  filt.frequency.exponentialRampToValueAtTime(1700, t + 0.14);
  filt.frequency.exponentialRampToValueAtTime(1000, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.3, t + 0.07);
  g.gain.setValueAtTime(0.3, t + Math.max(0.1, dur - 0.1));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.12);
  filt.connect(g);
  g.connect(out);
  for (const cents of [-5, 5]) {
    const o = c.createOscillator();
    o.type = 'sawtooth';
    o.detune.value = cents;
    o.frequency.setValueAtTime(f * 0.93, t);
    o.frequency.exponentialRampToValueAtTime(f, t + 0.09);
    o.connect(filt);
    o.start(t);
    o.stop(t + dur + 0.15);
  }
}

/** Doira zarbi: "bum" (o'rtasi, past) yoki "bak" (cheti, jarangdor). */
export function doiraHit(kind: Beat, at = 0): void {
  if (kind === 'bum') {
    tone({ at, freq: 165, to: 72, dur: 0.3, type: 'sine', gain: 0.6 });
    noise({ at, dur: 0.05, gain: 0.22, filter: 'lowpass', freq: 500 });
  } else {
    noise({ at, dur: 0.07, gain: 0.34, filter: 'bandpass', freq: 2300, q: 1.2 });
    tone({ at, freq: 440, to: 380, dur: 0.07, type: 'triangle', gain: 0.22 });
    noise({ at: at + 0.01, dur: 0.16, gain: 0.08, filter: 'highpass', freq: 6500 });
  }
}

function drumHit(low: boolean, at = 0): void {
  if (low) {
    tone({ at, freq: 130, to: 48, dur: 0.24, type: 'sine', gain: 0.7 });
    noise({ at, dur: 0.03, gain: 0.2, filter: 'lowpass', freq: 900 });
  } else {
    noise({ at, dur: 0.16, gain: 0.34, filter: 'bandpass', freq: 1900, q: 0.8 });
    tone({ at, freq: 210, to: 170, dur: 0.1, type: 'triangle', gain: 0.25 });
  }
}

/* ---------- Kuy ---------- */

/** Oddiy kuy (re minor): qaysi cholg'u bosilsa ham, kuy davom etadi. */
const TUNE = [62, 65, 67, 69, 69, 67, 65, 67, 69, 72, 69, 67, 65, 67, 62, 62];
const SHIFT: Record<InstrId, number> = { dutor: -12, rubob: 0, gijjak: 0, chang: 12, nay: 12, surnay: 0, karnay: -12, doira: 0, pianino: 0, skripka: 12, baraban: 0, gitara: -12 };
const DOIRA: Beat[] = ['bum', 'bak', 'bak', 'bum', 'bak', 'bum', 'bum', 'bak'];
let step = 0;

/** Bitta nota. at: necha soniyadan keyin, dur: davomiyligi. */
export function playNote(id: InstrId, midi: number, at = 0, dur = 0.5, beat = 0): void {
  const c = audioCtx();
  if (!c) return;
  const t = c.currentTime + at + 0.01;
  const m = midi + SHIFT[id];
  switch (id) {
    case 'dutor':
      playBuf(pluckBuf(c, 'dutor', m, 1.5, 0.22, 0.9965), t, 0.5);
      playBuf(pluckBuf(c, 'dutor', 50, 1.5, 0.22, 0.9965), t + 0.012, 0.16);
      break;
    case 'rubob':
      for (let i = 0; i < (dur > 0.4 ? 4 : 2); i++) playBuf(pluckBuf(c, 'rubob', m, 0.8, 0.95, 0.989), t + i * 0.085, i ? 0.44 : 0.64);
      break;
    case 'gitara':
      playBuf(pluckBuf(c, 'gitara', m, 2, 0.5, 0.997), t, 0.5);
      break;
    case 'chang':
      playBuf(pluckBuf(c, 'chang', m, 2, 0.9, 0.9982), t, 0.52, -7);
      playBuf(pluckBuf(c, 'chang', m, 2, 0.9, 0.9982), t + 0.006, 0.52, 7);
      break;
    case 'pianino':
      playBuf(pianoBuf(c, m), t, 0.66);
      break;
    case 'skripka':
      bowed(hz(m), t, dur, false);
      break;
    case 'gijjak':
      bowed(hz(m), t, dur, true);
      break;
    case 'nay':
      flute(hz(m), t, dur);
      break;
    case 'surnay':
      reed(hz(m), t, dur);
      break;
    case 'karnay':
      // Karnayda faqat bir nechta tabiiy tovush bor
      brass(hz(midi >= 69 ? 57 : 50), t, Math.max(dur, 0.45));
      break;
    case 'doira':
      doiraHit(DOIRA[beat % DOIRA.length]!, at);
      break;
    case 'baraban':
      drumHit(beat % 4 === 0 || beat % 4 === 3, at);
      break;
  }
}

/** Erkin chalish: kuyning navbatdagi notasi shu cholg'uda chalinadi. */
export function playNext(id: InstrId): void {
  playNote(id, TUNE[step % TUNE.length]!, 0, 0.5, step);
  step++;
}

/** Cholg'uning qisqa "tashrif qog'ozi" kuyi. Davomiyligini (soniya) qaytaradi. */
export function playPhrase(id: InstrId): number {
  if (id === 'karnay') {
    playNote(id, 62, 0, 0.6);
    playNote(id, 69, 0.66, 0.45);
    playNote(id, 62, 1.16, 0.9);
    return 2.2;
  }
  if (id === 'doira' || id === 'baraban') {
    const times = [0, 0.3, 0.45, 0.6, 0.9, 1.2, 1.35, 1.5];
    times.forEach((tm, i) => playNote(id, 62, tm, 0.2, i));
    return 1.9;
  }
  const long = id === 'skripka' || id === 'gijjak' || id === 'nay' || id === 'surnay';
  const gap = long ? 0.36 : 0.3;
  const notes = TUNE.slice(0, 5);
  notes.forEach((n, i) => playNote(id, n, i * gap, i === notes.length - 1 ? 0.7 : gap - (long ? 0.02 : 0)));
  return (notes.length - 1) * gap + 0.9;
}
