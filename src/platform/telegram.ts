/**
 * Telegram WebApp o'rami. Ilova Telegram ichida ham, oddiy brauzerda ham ishlaydi.
 * Skript faqat Telegram ichida yuklanadi (tashqi so'rovlar soni eng kam bo'lishi uchun).
 */

type Cb<T = void> = (err: string | null, value?: T) => void;

export interface TgCloudStorage {
  setItem(key: string, value: string, cb?: Cb<boolean>): void;
  getItem(key: string, cb: Cb<string>): void;
  getItems(keys: string[], cb: Cb<Record<string, string>>): void;
  removeItem(key: string, cb?: Cb<boolean>): void;
  removeItems(keys: string[], cb?: Cb<boolean>): void;
  getKeys(cb: Cb<string[]>): void;
}

interface TgButton {
  isVisible: boolean;
  show(): void;
  hide(): void;
  onClick(fn: () => void): void;
  offClick(fn: () => void): void;
}

export interface TgWebApp {
  initData: string;
  version: string;
  platform: string;
  isActive?: boolean;
  isFullscreen?: boolean;
  isVersionAtLeast(v: string): boolean;
  ready(): void;
  expand(): void;
  close(): void;
  requestFullscreen?(): void;
  lockOrientation?(): void;
  disableVerticalSwipes?(): void;
  enableClosingConfirmation?(): void;
  setHeaderColor?(color: string): void;
  setBackgroundColor?(color: string): void;
  setBottomBarColor?(color: string): void;
  addToHomeScreen?(): void;
  checkHomeScreenStatus?(cb: (status: string) => void): void;
  openTelegramLink(url: string): void;
  openLink?(url: string): void;
  onEvent(name: string, fn: (...a: unknown[]) => void): void;
  offEvent(name: string, fn: (...a: unknown[]) => void): void;
  BackButton?: TgButton;
  SettingsButton?: TgButton;
  HapticFeedback?: {
    impactOccurred(style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft'): void;
    notificationOccurred(type: 'error' | 'success' | 'warning'): void;
    selectionChanged(): void;
  };
  CloudStorage?: TgCloudStorage;
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TgWebApp };
  }
}

const SCRIPT_URL = 'https://telegram.org/js/telegram-web-app.js?59';

let app: TgWebApp | null = null;

/** Telegram ichida ochilganmi (skript yuklanishidan oldin ham aniqlanadi). */
export function looksLikeTelegram(): boolean {
  try {
    if (/tgWebApp(Data|Version|Platform)=/.test(location.hash)) return true;
    if (sessionStorage.getItem('__telegram__initParams')) return true;
  } catch {
    /* sessionStorage yopiq bo'lishi mumkin */
  }
  return false;
}

function loadScript(src: string, timeoutMs: number): Promise<boolean> {
  return new Promise((resolve) => {
    const s = document.createElement('script');
    let done = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      resolve(ok);
    };
    s.src = src;
    s.async = true;
    s.onload = () => finish(true);
    s.onerror = () => finish(false);
    setTimeout(() => finish(false), timeoutMs);
    document.head.appendChild(s);
  });
}

function atLeast(v: string): boolean {
  return !!app && app.isVersionAtLeast(v);
}

function safe(fn: () => void): void {
  try {
    fn();
  } catch {
    /* eski Telegram versiyalarida ba'zi metodlar xato beradi: e'tiborsiz qoldiramiz */
  }
}

export const tg = {
  get app(): TgWebApp | null {
    return app;
  },
  get inTelegram(): boolean {
    return !!app;
  },
  get cloud(): TgCloudStorage | null {
    return app && atLeast('6.9') && app.CloudStorage ? app.CloudStorage : null;
  },
  get isMobile(): boolean {
    return !!app && (app.platform === 'android' || app.platform === 'ios');
  },
  atLeast,

  /** Ilova ishga tushganda bir marta chaqiriladi. */
  async init(): Promise<void> {
    if (!looksLikeTelegram()) return;
    const ok = await loadScript(SCRIPT_URL, 5000);
    const wa = ok ? window.Telegram?.WebApp : undefined;
    if (!wa || !wa.initData) return; // brauzer rejimi
    app = wa;
    safe(() => wa.ready());
    safe(() => wa.expand());
    if (atLeast('6.1')) {
      safe(() => wa.setHeaderColor?.('#19A7B8'));
      safe(() => wa.setBackgroundColor?.('#19A7B8'));
    }
    if (atLeast('7.10')) safe(() => wa.setBottomBarColor?.('#0B6E7B'));
    if (atLeast('6.2')) safe(() => wa.enableClosingConfirmation?.());
    if (atLeast('7.7')) safe(() => wa.disableVerticalSwipes?.());
    if (atLeast('8.0') && tg.isMobile) {
      safe(() => wa.requestFullscreen?.());
      safe(() => wa.lockOrientation?.());
    }
  },

  onActiveChange(fn: (active: boolean) => void): void {
    document.addEventListener('visibilitychange', () => fn(!document.hidden));
    window.addEventListener('pagehide', () => fn(false));
    if (app && atLeast('8.0')) {
      app.onEvent('activated', () => fn(true));
      app.onEvent('deactivated', () => fn(false));
    }
  },

  /** Telegram'ning "orqaga" tugmasi. Qaytgan funksiya obunani bekor qiladi. */
  backButton(handler: (() => void) | null): void {
    const b = app && atLeast('6.1') ? app.BackButton : undefined;
    if (!b) return;
    if (currentBack) safe(() => b.offClick(currentBack!));
    currentBack = handler;
    if (handler) {
      safe(() => b.onClick(handler));
      safe(() => b.show());
    } else {
      safe(() => b.hide());
    }
  },

  settingsButton(handler: () => void): void {
    const b = app && atLeast('7.0') ? app.SettingsButton : undefined;
    if (!b) return;
    safe(() => b.onClick(handler));
    safe(() => b.show());
  },

  canAddToHome(): boolean {
    return atLeast('8.0') && tg.isMobile && typeof app?.addToHomeScreen === 'function';
  },
  addToHome(): void {
    if (tg.canAddToHome()) safe(() => app!.addToHomeScreen!());
  },

  /** Matnni Telegram orqali ulashish (faqat ota-ona oynasida ishlatiladi). */
  share(text: string, url: string): void {
    const link = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
    if (app) safe(() => app!.openTelegramLink(link));
    else window.open(link, '_blank', 'noopener');
  },

  openLink(url: string): void {
    if (app?.openLink) safe(() => app!.openLink!(url));
    else window.open(url, '_blank', 'noopener');
  },
};

let currentBack: (() => void) | null = null;
