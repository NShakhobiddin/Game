/**
 * Tovush: effektlar Web Audio'da sintez qilinadi (fayl kerak emas).
 * O'zbekcha ovoz fayllari keyin `public/audio/uz/manifest.json` orqali ulanadi.
 */

type Ctx = AudioContext;

let ctx: Ctx | null = null;
let master: GainNode | null = null;
let soundOn = true;
let voiceMap: Record<string, string> = {};
let current: HTMLAudioElement | null = null;

export function setSoundOn(v: boolean): void {
  soundOn = v;
  if (master && ctx) master.gain.setTargetAtTime(v ? 0.9 : 0, ctx.currentTime, 0.02);
  if (!v) stopVoice();
}

export function isSoundOn(): boolean {
  return soundOn;
}

/** Audio kontekst (birinchi teginishdan keyin ishga tushadi). */
export function audioCtx(): Ctx | null {
  if (ctx) return ctx;
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  try {
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = soundOn ? 0.9 : 0;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp);
    comp.connect(ctx.destination);
  } catch {
    ctx = null;
  }
  return ctx;
}

/** Barcha tovushlar shu tugunga ulanadi. */
export function audioOut(): AudioNode | null {
  audioCtx();
  return master;
}

export function unlockAudio(): void {
  const c = audioCtx();
  if (c && c.state === 'suspended') void c.resume().catch(() => undefined);
}

export function pauseAudio(paused: boolean): void {
  if (!ctx) return;
  if (paused) {
    stopVoice();
    if (ctx.state === 'running') void ctx.suspend().catch(() => undefined);
  } else if (ctx.state === 'suspended') void ctx.resume().catch(() => undefined);
}

export interface ToneOpts {
  freq: number;
  /** Davomiyligi (soniya) */
  dur?: number;
  type?: OscillatorType;
  gain?: number;
  /** Necha soniyadan keyin boshlansin */
  at?: number;
  /** Oxirida shu chastotaga siljiydi */
  to?: number;
  attack?: number;
}

export function tone(o: ToneOpts): void {
  const c = audioCtx();
  if (!c || !master || !soundOn) return;
  const t0 = c.currentTime + (o.at ?? 0);
  const dur = o.dur ?? 0.15;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = o.type ?? 'sine';
  osc.frequency.setValueAtTime(o.freq, t0);
  if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t0 + dur);
  const peak = o.gain ?? 0.25;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + (o.attack ?? 0.008));
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.03);
}

export interface NoiseOpts {
  dur?: number;
  gain?: number;
  at?: number;
  /** Filtr turi va chastotasi */
  filter?: BiquadFilterType;
  freq?: number;
  to?: number;
  q?: number;
}

let noiseBuf: AudioBuffer | null = null;
export function noise(o: NoiseOpts = {}): void {
  const c = audioCtx();
  if (!c || !master || !soundOn) return;
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const t0 = c.currentTime + (o.at ?? 0);
  const dur = o.dur ?? 0.2;
  const src = c.createBufferSource();
  src.buffer = noiseBuf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = o.filter ?? 'lowpass';
  f.frequency.setValueAtTime(o.freq ?? 1200, t0);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t0 + dur);
  f.Q.value = o.q ?? 0.7;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(o.gain ?? 0.2, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  src.connect(f);
  f.connect(g);
  g.connect(master);
  src.start(t0);
  src.stop(t0 + dur + 0.05);
}

export type Sfx =
  | 'tap' | 'pop' | 'ok' | 'no' | 'snap' | 'pick' | 'sticker' | 'win'
  | 'whoosh' | 'beep' | 'go' | 'star' | 'open' | 'close' | 'stamp' | 'page';

const NOTE = { C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5, E6: 1318.5, G6: 1568 };

export function sfx(name: Sfx): void {
  if (!soundOn) return;
  switch (name) {
    case 'tap':
      tone({ freq: 520, to: 700, dur: 0.07, type: 'triangle', gain: 0.18 });
      break;
    case 'pop':
      tone({ freq: 380, to: 900, dur: 0.09, type: 'sine', gain: 0.25 });
      break;
    case 'pick':
      tone({ freq: 440, to: 620, dur: 0.08, type: 'sine', gain: 0.18 });
      break;
    case 'snap':
      tone({ freq: 700, to: 420, dur: 0.07, type: 'triangle', gain: 0.22 });
      noise({ dur: 0.04, gain: 0.08, filter: 'highpass', freq: 2500 });
      break;
    case 'ok':
      tone({ freq: NOTE.E5, dur: 0.12, type: 'triangle', gain: 0.22 });
      tone({ freq: NOTE.G5, dur: 0.12, type: 'triangle', gain: 0.22, at: 0.09 });
      tone({ freq: NOTE.C6, dur: 0.22, type: 'triangle', gain: 0.24, at: 0.18 });
      break;
    case 'no':
      // Yumshoq "qayta urinib ko'r" tovushi: qo'rqitmaydi, jazolamaydi.
      tone({ freq: 330, to: 262, dur: 0.18, type: 'sine', gain: 0.16 });
      break;
    case 'star':
      tone({ freq: NOTE.C6, dur: 0.1, type: 'sine', gain: 0.2 });
      tone({ freq: NOTE.E6, dur: 0.18, type: 'sine', gain: 0.2, at: 0.07 });
      break;
    case 'sticker':
      [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6].forEach((f, i) => tone({ freq: f, dur: 0.16, type: 'triangle', gain: 0.22, at: i * 0.07 }));
      tone({ freq: NOTE.G6, dur: 0.35, type: 'sine', gain: 0.12, at: 0.3 });
      break;
    case 'win':
      [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6, NOTE.G5, NOTE.C6, NOTE.E6].forEach((f, i) =>
        tone({ freq: f, dur: i === 6 ? 0.5 : 0.14, type: 'triangle', gain: 0.22, at: i * 0.11 }),
      );
      break;
    case 'whoosh':
      noise({ dur: 0.45, gain: 0.22, filter: 'bandpass', freq: 300, to: 2600, q: 1.2 });
      break;
    case 'beep':
      tone({ freq: 660, dur: 0.14, type: 'square', gain: 0.1 });
      break;
    case 'go':
      tone({ freq: 990, dur: 0.4, type: 'square', gain: 0.1 });
      break;
    case 'open':
      tone({ freq: 392, to: 784, dur: 0.16, type: 'sine', gain: 0.18 });
      break;
    case 'close':
      tone({ freq: 660, to: 330, dur: 0.14, type: 'sine', gain: 0.15 });
      break;
    case 'stamp':
      tone({ freq: 140, to: 70, dur: 0.16, type: 'sine', gain: 0.4 });
      noise({ dur: 0.08, gain: 0.18, filter: 'lowpass', freq: 900 });
      break;
    case 'page':
      noise({ dur: 0.16, gain: 0.08, filter: 'highpass', freq: 1800, to: 4200 });
      break;
  }
}

/* ---------- O'zbekcha ovoz fayllari (keyingi bosqich uchun tayyor joy) ---------- */

export async function loadVoiceManifest(base: string): Promise<void> {
  try {
    const r = await fetch(`${base}audio/uz/manifest.json`, { cache: 'no-cache' });
    if (r.ok) voiceMap = (await r.json()) as Record<string, string>;
  } catch {
    voiceMap = {};
  }
}

export function hasVoice(lineId: string): boolean {
  return !!voiceMap[lineId];
}

export function stopVoice(): void {
  if (current) {
    current.pause();
    current = null;
  }
  try {
    window.speechSynthesis?.cancel();
  } catch {
    /* qo'llab-quvvatlanmaydi */
  }
}

/** Gap uchun ovoz fayli bo'lsa, ijro etadi. */
export function playVoice(lineId: string, base: string): boolean {
  const file = voiceMap[lineId];
  if (!file || !soundOn) return false;
  stopVoice();
  const a = new Audio(`${base}audio/uz/${file}`);
  current = a;
  void a.play().catch(() => undefined);
  return true;
}

/* ---------- Xorijiy so'zlarni o'qish (brauzerning nutq sintezi) ---------- */

let voices: SpeechSynthesisVoice[] = [];
function refreshVoices(): void {
  try {
    voices = window.speechSynthesis?.getVoices() ?? [];
  } catch {
    voices = [];
  }
}
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

/** Shu til uchun ovoz bormi (masalan, "en", "ru"). */
export function canSpeak(lang: string): boolean {
  if (!voices.length) refreshVoices();
  const l = lang.toLowerCase();
  return voices.some((v) => v.lang.toLowerCase().replace('_', '-').startsWith(l));
}

export function speak(text: string, lang: string, rate = 0.85): boolean {
  if (!soundOn || typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  if (!canSpeak(lang)) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const l = lang.toLowerCase();
    const v = voices.find((x) => x.lang.toLowerCase().replace('_', '-').startsWith(l));
    if (v) u.voice = v;
    u.lang = v?.lang ?? lang;
    u.rate = rate;
    u.pitch = 1.1;
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}
