/**
 * Xorijiy so'zlarni aytish: avval tayyor ovoz fayli (public/audio/lang/manifest.json),
 * u bo'lmasa brauzerning nutq sintezi. Ikkalasi ham bo'lmasa, so'z faqat yozuvda ko'rinadi.
 */
import { canSpeak, isSoundOn, speak } from '@/platform/audio';
import { BASE, E2E } from '@/platform/env';

let files: Record<string, string> = {};
let loaded = false;
let playing: HTMLAudioElement | null = null;

export async function loadLangAudio(): Promise<void> {
  if (loaded) return;
  loaded = true;
  try {
    const r = await fetch(`${BASE}audio/lang/manifest.json`);
    if (r.ok) files = (await r.json()) as Record<string, string>;
  } catch {
    files = {};
  }
}

/** Shu so'zni ovoz chiqarib aytish mumkinmi (karnay tugmasini ko'rsatish uchun). */
export function hasVoice(lang: string, key: string): boolean {
  return !!files[`${lang}/${key}`] || canSpeak(lang);
}

export function sayWord(lang: string, key: string, text: string): boolean {
  if (E2E || !isSoundOn()) return false;
  const f = files[`${lang}/${key}`];
  if (f) {
    playing?.pause();
    playing = new Audio(`${BASE}audio/lang/${f}`);
    void playing.play().catch(() => undefined);
    return true;
  }
  return speak(text.replace(/[!¡?¿]/g, ''), lang);
}
