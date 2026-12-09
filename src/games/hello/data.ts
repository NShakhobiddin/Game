/** Tillar oroli: 12 ta salomlashuv, ingliz va rus tilidagi so'zlar, hayvon tovushlari. */
import { sample, shuffle } from '@/platform/env';

export interface Lang {
  id: string;
  /** "Yaponcha" */
  name: string;
  /** O'z yozuvida */
  hello: string;
  /** O'zbek lotin yozuvida o'qilishi */
  read: string;
  color: string;
}

export const LANGS: Lang[] = [
  { id: 'uz', name: 'Oʻzbekcha', hello: 'Salom!', read: 'salom', color: '#2FA36B' },
  { id: 'ru', name: 'Ruscha', hello: 'Привет!', read: 'privet', color: '#3F7FE0' },
  { id: 'en', name: 'Inglizcha', hello: 'Hello!', read: 'xelou', color: '#E8503A' },
  { id: 'tr', name: 'Turkcha', hello: 'Merhaba!', read: 'merhaba', color: '#E23B5B' },
  { id: 'ko', name: 'Koreyscha', hello: '안녕!', read: 'annyon', color: '#5B6CF0' },
  { id: 'zh', name: 'Xitoycha', hello: '你好!', read: 'ni xao', color: '#F06C2C' },
  { id: 'ja', name: 'Yaponcha', hello: 'こんにちは!', read: 'konnichiva', color: '#F06C9B' },
  { id: 'ar', name: 'Arabcha', hello: 'مرحبا', read: 'marhaban', color: '#1F9E8A' },
  { id: 'hi', name: 'Hindcha', hello: 'नमस्ते', read: 'namaste', color: '#F2A22C' },
  { id: 'fr', name: 'Fransuzcha', hello: 'Bonjour!', read: 'bonjur', color: '#3FA9E0' },
  { id: 'de', name: 'Nemischa', hello: 'Hallo!', read: 'hallo', color: '#55606E' },
  { id: 'es', name: 'Ispancha', hello: '¡Hola!', read: 'ola', color: '#D9569B' },
];
export const lang = (id: string): Lang => LANGS.find((l) => l.id === id)!;
export const langCard = (id: string): string => `he.${id}`;
export const langPic = (id: string): string => `im:a/hello/l-${id}.svg`;

/** Raund uchun tillar: avval hali ochilmaganlari. */
export function pickLangs(n: number, has: (card: string) => boolean, rnd: () => number = Math.random): Lang[] {
  const fresh = shuffle(LANGS.filter((l) => !has(langCard(l.id))), rnd);
  const old = shuffle(LANGS.filter((l) => has(langCard(l.id))), rnd);
  return [...fresh, ...old].slice(0, n);
}

/* ---------- So'z ovchisi ---------- */

export type WLang = 'en' | 'ru';
/** [so'z, o'zbekcha o'qilishi] */
type Pron = [string, string];

export interface Word {
  id: string;
  uz: string;
  /** "fe:..." rasm, "c:#rang" yoki "n:son" */
  pic: string;
  en: Pron;
  ru: Pron;
}
const W = (id: string, uz: string, pic: string, en: Pron, ru: Pron): Word => ({ id, uz, pic, en, ru });

export interface Topic {
  id: string;
  name: string;
  icon: string;
  words: Word[];
}

export const TOPICS: Topic[] = [
  {
    id: 'rang', name: 'Ranglar', icon: 'fe:artist-palette',
    words: [
      W('qizil', 'qizil', 'c:#E23B2E', ['red', 'red'], ['красный', 'krasniy']),
      W('kok', 'koʻk', 'c:#2F6FE0', ['blue', 'blu'], ['синий', 'siniy']),
      W('yashil', 'yashil', 'c:#2FA36B', ['green', 'grin'], ['зелёный', 'zelyoniy']),
      W('sariq', 'sariq', 'c:#FFD23D', ['yellow', 'yelou'], ['жёлтый', 'joltiy']),
      W('toqsariq', 'toʻq sariq', 'c:#F28C28', ['orange', 'orinj'], ['оранжевый', 'oranjeviy']),
      W('qora', 'qora', 'c:#24262E', ['black', 'blek'], ['чёрный', 'chorniy']),
      W('oq', 'oq', 'c:#FFFFFF', ['white', 'vayt'], ['белый', 'beliy']),
      W('pushti', 'pushti', 'c:#F58DB5', ['pink', 'pink'], ['розовый', 'rozoviy']),
    ],
  },
  {
    id: 'son', name: 'Sonlar', icon: 'fe:input-numbers',
    words: [
      W('1', 'bir', 'n:1', ['one', 'van'], ['один', 'adin']),
      W('2', 'ikki', 'n:2', ['two', 'tu'], ['два', 'dva']),
      W('3', 'uch', 'n:3', ['three', 'sri'], ['три', 'tri']),
      W('4', 'toʻrt', 'n:4', ['four', 'for'], ['четыре', 'chetire']),
      W('5', 'besh', 'n:5', ['five', 'fayv'], ['пять', 'pyat']),
      W('6', 'olti', 'n:6', ['six', 'siks'], ['шесть', 'shest']),
      W('7', 'yetti', 'n:7', ['seven', 'sevn'], ['семь', 'sem']),
      W('8', 'sakkiz', 'n:8', ['eight', 'eyt'], ['восемь', 'vosem']),
      W('9', 'toʻqqiz', 'n:9', ['nine', 'nayn'], ['девять', 'devyat']),
      W('10', 'oʻn', 'n:10', ['ten', 'ten'], ['десять', 'desyat']),
    ],
  },
  {
    id: 'hayvon', name: 'Hayvonlar', icon: 'fe:cat-face',
    words: [
      W('mushuk', 'mushuk', 'fe:cat', ['cat', 'ket'], ['кошка', 'koshka']),
      W('it', 'it', 'fe:dog', ['dog', 'dog'], ['собака', 'sabaka']),
      W('sigir', 'sigir', 'fe:cow', ['cow', 'kau'], ['корова', 'karova']),
      W('ot', 'ot', 'fe:horse', ['horse', 'hors'], ['лошадь', 'loshad']),
      W('qush', 'qush', 'fe:bird', ['bird', 'byord'], ['птица', 'ptitsa']),
      W('baliq', 'baliq', 'fe:fish', ['fish', 'fish'], ['рыба', 'riba']),
      W('sher', 'sher', 'fe:lion', ['lion', 'layon'], ['лев', 'lev']),
      W('quyon', 'quyon', 'fe:rabbit', ['rabbit', 'rebit'], ['кролик', 'krolik']),
    ],
  },
  {
    id: 'meva', name: 'Mevalar', icon: 'fe:red-apple',
    words: [
      W('olma', 'olma', 'fe:red-apple', ['apple', 'epl'], ['яблоко', 'yablaka']),
      W('banan', 'banan', 'fe:banana', ['banana', 'banana'], ['банан', 'banan']),
      W('uzum', 'uzum', 'fe:grapes', ['grapes', 'greyps'], ['виноград', 'vinagrad']),
      W('nok', 'nok', 'fe:pear', ['pear', 'per'], ['груша', 'grusha']),
      W('limon', 'limon', 'fe:lemon', ['lemon', 'lemon'], ['лимон', 'limon']),
      W('apelsin', 'apelsin', 'fe:tangerine', ['orange', 'orinj'], ['апельсин', 'apelsin']),
      W('tarvuz', 'tarvuz', 'fe:watermelon', ['watermelon', 'votermelon'], ['арбуз', 'arbuz']),
      W('gilos', 'gilos', 'fe:cherries', ['cherry', 'cheri'], ['вишня', 'vishnya']),
    ],
  },
  {
    id: 'oila', name: 'Oila', icon: 'fe:old-woman',
    words: [
      W('ona', 'ona', 'fe:woman', ['mother', 'mazer'], ['мама', 'mama']),
      W('ota', 'ota', 'fe:man', ['father', 'fazer'], ['папа', 'papa']),
      W('buvi', 'buvi', 'fe:old-woman', ['grandmother', 'grendmazer'], ['бабушка', 'babushka']),
      W('bobo', 'bobo', 'fe:old-man', ['grandfather', 'grendfazer'], ['дедушка', 'dedushka']),
      W('aka', 'aka yoki uka', 'fe:boy', ['brother', 'brazer'], ['брат', 'brat']),
      W('opa', 'opa yoki singil', 'fe:girl', ['sister', 'sister'], ['сестра', 'sestra']),
    ],
  },
  {
    id: 'tana', name: 'Tana', icon: 'fe:ear',
    words: [
      W('koz', 'koʻz', 'fe:eye', ['eye', 'ay'], ['глаз', 'glaz']),
      W('quloq', 'quloq', 'fe:ear', ['ear', 'ier'], ['ухо', 'uxo']),
      W('burun', 'burun', 'fe:nose', ['nose', 'nouz'], ['нос', 'nos']),
      W('ogiz', 'ogʻiz', 'fe:mouth', ['mouth', 'maus'], ['рот', 'rot']),
      W('til', 'til', 'fe:tongue', ['tongue', 'tang'], ['язык', 'yazik']),
      W('tish', 'tish', 'fe:tooth', ['tooth', 'tus'], ['зуб', 'zub']),
      W('qol', 'qoʻl', 'fe:raised-hand', ['hand', 'hend'], ['рука', 'ruka']),
      W('oyoq', 'oyoq', 'fe:leg', ['leg', 'leg'], ['нога', 'naga']),
    ],
  },
];
export const topicCard = (id: string): string => `he.t.${id}`;
export const NUMBERS: Word[] = TOPICS[1]!.words;

export interface WordQ {
  word: Word;
  /** Teskari savol: rasmga qarab yozilgan so'zni tanlash */
  reverse: boolean;
  options: Word[];
}

/** Raund: Oson 3 so'z (2 variant), O'rta 4 so'z (3 variant), Qiyin 5 so'z (4 variant) va 2 ta teskari savol. */
export function wordRound(topic: Topic, level: number, rnd: () => number = Math.random): { words: Word[]; quiz: WordQ[] } {
  const words = sample(topic.words, [3, 4, 5][level]!, rnd);
  const nOpt = [2, 3, 4][level]!;
  const opts = (w: Word): Word[] => shuffle([w, ...sample(topic.words.filter((x) => x.id !== w.id), nOpt - 1, rnd)], rnd);
  const quiz: WordQ[] = shuffle(words, rnd).map((word) => ({ word, reverse: false, options: opts(word) }));
  if (level === 2) for (const word of sample(words, 2, rnd)) quiz.push({ word, reverse: true, options: opts(word) });
  return { words, quiz };
}

/* ---------- Hayvonlar turli tillarda qanday "gapiradi" ---------- */

export interface Beast {
  id: string;
  name: string;
  pic: string;
  /** O'zbekcha tovushi */
  uz: string;
  /** til -> [o'z yozuvida, o'qilishi] */
  says: Record<string, Pron>;
}

export const BEASTS: Beast[] = [
  { id: 'xoroz', name: 'xoʻroz', pic: 'fe:rooster', uz: 'qu-qu-qu-quu', says: { en: ['Cock-a-doodle-doo!', 'kok-e-dudl-du'], ru: ['Ку-ка-ре-ку!', 'kukareku'], fr: ['Cocorico!', 'kokoriko'], de: ['Kikeriki!', 'kikeriki'], ja: ['コケコッコー!', 'kokekokko'] } },
  { id: 'it', name: 'it', pic: 'fe:dog', uz: 'vov-vov', says: { en: ['Woof-woof!', 'vuf-vuf'], ru: ['Гав-гав!', 'gav-gav'], ja: ['ワンワン!', 'van-van'], ko: ['멍멍!', 'mong-mong'], es: ['¡Guau-guau!', 'guau-guau'] } },
  { id: 'mushuk', name: 'mushuk', pic: 'fe:cat', uz: 'miyov', says: { en: ['Meow!', 'miau'], ru: ['Мяу!', 'myau'], ja: ['ニャー!', 'nya'], ko: ['야옹!', 'yaong'], tr: ['Miyav!', 'miyav'] } },
  { id: 'sigir', name: 'sigir', pic: 'fe:cow', uz: 'moʻ-oʻ', says: { en: ['Moo!', 'muu'], ru: ['Му-у!', 'muu'], fr: ['Meuh!', 'moo'], ko: ['음매!', 'ummé'] } },
  { id: 'ordak', name: 'oʻrdak', pic: 'fe:duck', uz: 'gʻaq-gʻaq', says: { en: ['Quack-quack!', 'kvek-kvek'], ru: ['Кря-кря!', 'krya-krya'], fr: ['Coin-coin!', 'kuen-kuen'], tr: ['Vak-vak!', 'vak-vak'] } },
];

export interface SoundQ {
  beast: Beast;
  lang: Lang;
  text: string;
  read: string;
  options: Beast[];
}

export function soundRound(level: number, rnd: () => number = Math.random): SoundQ[] {
  const nOpt = [2, 3, 4][level]!;
  return sample(BEASTS, 4, rnd).map((beast) => {
    const lid = sample(Object.keys(beast.says), 1, rnd)[0]!;
    const [text, read] = beast.says[lid]!;
    return { beast, lang: lang(lid), text, read, options: shuffle([beast, ...sample(BEASTS.filter((b) => b.id !== beast.id), nOpt - 1, rnd)], rnd) };
  });
}
