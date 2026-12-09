/** Bayroqlar oroli: 16 ta davlat. */
import { sample, shuffle } from '@/platform/env';

export type Tag = 'star' | 'moon' | 'sun' | 'bird' | 'vert';

export interface Country {
  id: string;
  name: string;
  capital: string;
  /** Salomlashuv: o'z yozuvida va o'qilishi */
  hello: [string, string];
  /** Obida yoki hayvon */
  pic: string;
  fact: string;
  more: string;
  globe: 'asia' | 'europe' | 'america';
  tags: Tag[];
}

/** Shu tartibda ochiladi */
export const COUNTRIES: Country[] = [
  { id: 'uz', name: 'Oʻzbekiston', capital: 'Toshkent', hello: ['Assalomu alaykum!', 'assalomu alaykum'], pic: 'fe:mosque', fact: 'Oʻzbekiston – bizning Vatanimiz!', more: 'Bayrogʻimizdagi 12 yulduz yilning 12 oyini bildiradi.', globe: 'asia', tags: ['star', 'moon'] },
  { id: 'kz', name: 'Qozogʻiston', capital: 'Ostona', hello: ['Сәлем!', 'salem'], pic: 'fe:eagle', fact: 'Qozogʻiston – juda katta davlat: dunyoda toʻqqizinchi.', more: 'Bayrogʻida quyosh va burgut tasvirlangan.', globe: 'asia', tags: ['sun', 'bird'] },
  { id: 'kg', name: 'Qirgʻiziston', capital: 'Bishkek', hello: ['Салам!', 'salam'], pic: 'fe:snow-capped-mountain', fact: 'Qirgʻizistonning katta qismi togʻlardan iborat.', more: 'Issiqkoʻl – dunyodagi eng katta togʻ koʻllaridan biri.', globe: 'asia', tags: ['sun'] },
  { id: 'tj', name: 'Tojikiston', capital: 'Dushanbe', hello: ['Салом!', 'salom'], pic: 'fe:mountain', fact: 'Tojikistonda juda baland Pomir togʻlari bor.', more: 'Pomirni «Dunyo tomi» deb ham atashadi.', globe: 'asia', tags: ['star'] },
  { id: 'tm', name: 'Turkmaniston', capital: 'Ashxobod', hello: ['Salam!', 'salam'], pic: 'fe:horse', fact: 'Turkmaniston chopqir axaltaka otlari bilan mashhur.', more: 'Bayrogʻida beshta gilam naqshi bor.', globe: 'asia', tags: ['star', 'moon'] },
  { id: 'tr', name: 'Turkiya', capital: 'Anqara', hello: ['Merhaba!', 'merhaba'], pic: 'fe:tulip', fact: 'Turkiya ikki qitʼada joylashgan: Yevropa va Osiyoda.', more: 'Lola – Turkiyaning ramzi. U Yevropaga shu yerdan tarqalgan.', globe: 'europe', tags: ['star', 'moon'] },
  { id: 'ru', name: 'Rossiya', capital: 'Moskva', hello: ['Привет!', 'privet'], pic: 'fe:nesting-dolls', fact: 'Rossiya – dunyodagi eng katta davlat.', more: 'Rossiyadagi Baykal – dunyoning eng chuqur koʻli.', globe: 'asia', tags: [] },
  { id: 'cn', name: 'Xitoy', capital: 'Pekin', hello: ['你好!', 'ni xao'], pic: 'fe:panda', fact: 'Xitoyda panda yashaydi.', more: 'Buyuk Xitoy devori minglab kilometrga choʻzilgan.', globe: 'asia', tags: ['star'] },
  { id: 'jp', name: 'Yaponiya', capital: 'Tokio', hello: ['こんにちは!', 'konnichiva'], pic: 'fe:mount-fuji', fact: 'Yaponiya – orollardan iborat davlat.', more: 'Uni «Kunchiqar yurt» deyishadi. Bayrogʻidagi doira – quyosh.', globe: 'asia', tags: ['sun'] },
  { id: 'in', name: 'Hindiston', capital: 'Dehli', hello: ['नमस्ते!', 'namaste'], pic: 'fe:tiger', fact: 'Hindistonda yoʻlbars, fil va tovus yashaydi.', more: 'Shaxmat oʻyini Hindistonda paydo boʻlgan.', globe: 'asia', tags: [] },
  { id: 'eg', name: 'Misr', capital: 'Qohira', hello: ['مرحبا', 'marhaban'], pic: 'im:a/time/piramida.svg', fact: 'Misrda qadimiy piramidalar bor.', more: 'Misrdan dunyoning eng uzun daryolaridan biri – Nil oqib oʻtadi.', globe: 'europe', tags: ['bird'] },
  { id: 'fr', name: 'Fransiya', capital: 'Parij', hello: ['Bonjour!', 'bonjur'], pic: 'im:a/passport/eyfel.svg', fact: 'Fransiyada mashhur Eyfel minorasi bor.', more: 'Eyfel minorasining balandligi 300 metrdan oshadi.', globe: 'europe', tags: ['vert'] },
  { id: 'de', name: 'Germaniya', capital: 'Berlin', hello: ['Hallo!', 'hallo'], pic: 'fe:castle', fact: 'Germaniyada ertakdagidek qasrlar koʻp.', more: 'Birinchi avtomobilni germaniyalik muhandis Karl Bens yasagan.', globe: 'europe', tags: [] },
  { id: 'it', name: 'Italiya', capital: 'Rim', hello: ['Ciao!', 'chao'], pic: 'fe:pizza', fact: 'Italiya xaritada etikka oʻxshaydi.', more: 'Pitsa Italiyada paydo boʻlgan.', globe: 'europe', tags: ['vert'] },
  { id: 'br', name: 'Braziliya', capital: 'Braziliya', hello: ['Olá!', 'ola'], pic: 'fe:parrot', fact: 'Braziliyada dunyodagi eng katta oʻrmon – Amazoniya bor.', more: 'Braziliyaliklar futbolni juda yaxshi koʻradi.', globe: 'america', tags: ['star'] },
  { id: 'us', name: 'AQSH', capital: 'Vashington', hello: ['Hello!', 'xelou'], pic: 'fe:statue-of-liberty', fact: 'AQSH bayrogʻida 50 ta yulduz bor.', more: 'Har bir yulduz bitta shtatni bildiradi.', globe: 'america', tags: ['star'] },
];
export const country = (id: string): Country => COUNTRIES.find((c) => c.id === id)!;
export const cardOf = (id: string): string => `pa.${id}`;
export const flagPic = (id: string): string => `im:a/flags/${id}.svg`;

export const GLOBES = {
  asia: 'fe:globe-showing-asia-australia',
  europe: 'fe:globe-showing-europe-africa',
  america: 'fe:globe-showing-americas',
};

/** Navbatdagi davlat: tartib bo'yicha birinchi ochilmagani, hammasi ochilgan bo'lsa tasodifiy. */
export function nextCountry(has: (card: string) => boolean, rnd: () => number = Math.random): Country {
  return COUNTRIES.find((c) => !has(cardOf(c.id))) ?? COUNTRIES[Math.floor(rnd() * COUNTRIES.length)]!;
}

/** O'yinlar uchun davlatlar: avval bola borib ko'rganlari (kamida `min` ta). */
export function known(has: (card: string) => boolean, min: number): Country[] {
  const seen = COUNTRIES.filter((c) => has(cardOf(c.id)));
  return seen.length >= min ? seen : COUNTRIES.slice(0, Math.max(min, seen.length));
}

export const TAG_LINES: Record<Tag, string> = {
  star: 'Yulduzi bor bayroqlarni top!',
  moon: 'Yarim oyi bor bayroqlarni top!',
  sun: 'Quyoshi bor bayroqlarni top!',
  bird: 'Qushi bor bayroqlarni top!',
  vert: 'Yoʻllari tik turgan bayroqlarni top!',
};

export interface DetectQ {
  tag: Tag;
  options: Country[];
  answers: string[];
}

/** Bayroq detektivi: O'rta 4 ta bayroq (1–2 javob), Qiyin 6 ta bayroq (2–3 javob). */
export function detectRound(level: number, rnd: () => number = Math.random): DetectQ[] {
  const total = level === 2 ? 6 : 4;
  return sample(Object.keys(TAG_LINES) as Tag[], 3, rnd).map((tag) => {
    const yes = COUNTRIES.filter((c) => c.tags.includes(tag));
    const no = COUNTRIES.filter((c) => !c.tags.includes(tag));
    const k = Math.min(yes.length, level === 2 ? 2 + Math.floor(rnd() * 2) : 1 + Math.floor(rnd() * 2));
    const ans = sample(yes, k, rnd);
    return { tag, options: shuffle([...ans, ...sample(no, total - k, rnd)], rnd), answers: ans.map((c) => c.id) };
  });
}
