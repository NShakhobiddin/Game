/** Mashinalar oroli: xizmatlar, vaziyatlar, sirenalar va yo'l belgilari. */
import { sample, shuffle } from '@/platform/env';

export type SvcId = '101' | '102' | '103' | '104';

export interface Service {
  id: SvcId;
  name: string;
  car: string;
  color: string;
}

/** O'zbekistondagi favqulodda xizmat raqamlari */
export const SERVICES: Service[] = [
  { id: '101', name: 'Oʻt oʻchiruvchilar', car: 'fe:fire-engine', color: '#E8503A' },
  { id: '102', name: 'Militsiya', car: 'fe:police-car', color: '#2F6FE0' },
  { id: '103', name: 'Tez yordam', car: 'fe:ambulance', color: '#E23B6B' },
  { id: '104', name: 'Gaz xizmati', car: 'im:a/rescue/gaz.svg', color: '#E0A020' },
];
export const svc = (id: string): Service => SERVICES.find((s) => s.id === id)!;
export const cardOf = (id: string): string => `re.${id}`;

export interface Scene {
  id: string;
  svc: SvcId;
  pics: [string, string];
  text: string;
}

/** 8 ta vaziyat: har bir raqamga 2 tadan */
export const SCENES: Scene[] = [
  { id: 'uy', svc: '101', pics: ['fe:house', 'fe:fire'], text: 'Uydan tutun va olov chiqyapti!' },
  { id: 'daraxt', svc: '101', pics: ['fe:deciduous-tree', 'fe:fire'], text: 'Hovlida daraxt yonyapti!' },
  { id: 'adashgan', svc: '102', pics: ['fe:child', 'fe:shopping-cart'], text: 'Bola bozorda adashib qoldi.' },
  { id: 'oyna', svc: '102', pics: ['fe:convenience-store', 'fe:collision'], text: 'Kimdir doʻkon oynasini sindirib qochdi.' },
  { id: 'buvi', svc: '103', pics: ['fe:old-woman', 'fe:thermometer'], text: 'Buvimning mazasi qochib qoldi.' },
  { id: 'velo', svc: '103', pics: ['fe:bicycle', 'fe:adhesive-bandage'], text: 'Bola yiqilib, qoʻli qattiq ogʻriyapti.' },
  { id: 'gaz', svc: '104', pics: ['fe:cooking', 'fe:nose'], text: 'Oshxonadan gaz hidi kelyapti!' },
  { id: 'hid', svc: '104', pics: ['fe:house', 'fe:dashing-away'], text: 'Yoʻlakda gaz hidi bor.' },
];

export interface CallTask {
  scene: Scene;
  /** Mashina variantlari (Oson 2, O'rta 3, Qiyin 4) */
  options: Service[];
}

export function makeCalls(level: number, rnd: () => number = Math.random): CallTask[] {
  const count = level === 0 ? 2 : 3;
  const nOpt = [2, 3, 4][level]!;
  return sample(SERVICES, count, rnd).map((s) => {
    const scene = sample(SCENES.filter((x) => x.svc === s.id), 1, rnd)[0]!;
    const others = sample(SERVICES.filter((x) => x.id !== s.id), nOpt - 1, rnd);
    return { scene, options: shuffle([s, ...others], rnd) };
  });
}

/** Sirenasi bor xizmatlar */
export const SIREN_IDS: SvcId[] = ['101', '102', '103'];

export function sirenOptions(answer: SvcId, level: number, rnd: () => number = Math.random): Service[] {
  const others = sample(SIREN_IDS.filter((x) => x !== answer), level === 0 ? 1 : 2, rnd);
  return shuffle([answer, ...others], rnd).map(svc);
}

export interface Sign {
  id: string;
  name: string;
  pic: string;
  /** Oddiy savol (O'rta) va vaziyatli savol (Qiyin) */
  q: string;
  q2: string;
  ok: string;
}

export const SIGNS: Sign[] = [
  { id: 'zebra', name: 'Piyodalar oʻtish joyi', pic: 'im:a/rescue/zebra.svg', q: 'Qaysi belgi «piyodalar oʻtish joyi»ni bildiradi?', q2: 'Hudhud yoʻldan oʻtmoqchi. Qaysi belgi yonidan oʻtadi?', ok: 'Ha! Yoʻldan shu belgi turgan joydan oʻtiladi.' },
  { id: 'toxtash', name: 'Toʻxtash taqiqlangan', pic: 'im:a/rescue/toxtash.svg', q: 'Qaysi belgi «bu yerda toʻxtash mumkin emas» deydi?', q2: 'Qaysi belgi yonida mashinani toʻxtatib boʻlmaydi?', ok: 'Ha! Bu belgi yonida mashina toʻxtamaydi.' },
  { id: 'bolalar', name: 'Ehtiyot boʻling, bolalar!', pic: 'im:a/rescue/bolalar.svg', q: 'Qaysi belgi «yaqinda bolalar bor» deydi?', q2: 'Maktab yonida qaysi belgi turadi?', ok: 'Ha! Bu belgi haydovchiga «sekin yur» deydi.' },
  { id: 'svbelgi', name: 'Oldinda svetofor', pic: 'im:a/rescue/svbelgi.svg', q: 'Qaysi belgi «oldinda svetofor bor» deydi?', q2: 'Oldinda svetofor bor. Haydovchi qaysi belgini koʻradi?', ok: 'Ha! Bu belgi svetofor yaqinligini bildiradi.' },
  { id: 'velo', name: 'Velosiped yoʻlagi', pic: 'im:a/rescue/velo.svg', q: 'Qaysi belgi «velosiped yoʻlagi»ni bildiradi?', q2: 'Velosipedda qayerda uchish xavfsiz?', ok: 'Ha! Bu yoʻlak velosipedlar uchun.' },
];

export function signOptions(answer: Sign, level: number, rnd: () => number = Math.random): Sign[] {
  return shuffle([answer, ...sample(SIGNS.filter((s) => s.id !== answer.id), level === 2 ? 3 : 2, rnd)], rnd);
}

/** Svetofor: Hudhud boradigan joylar */
export const PLACES = [
  { pic: 'fe:school', line: 'l.go1' },
  { pic: 'fe:playground-slide', line: 'l.go2' },
  { pic: 'fe:house-with-garden', line: 'l.go3' },
];
