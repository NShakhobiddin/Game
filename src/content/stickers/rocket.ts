import type { Sticker } from './types';

const pic = (id: string): string => `im:a/planets/${id}.svg`;

/** Koinot oroli: 10 ta bilim kartasi. */
const list: Sticker[] = [
  {
    id: 'ro.oy', title: 'Oy', pic: pic('oy'),
    fact: 'Oy – Yerning yoʻldoshi. Odamlar Oyga qadam qoʻygan.',
    more: 'Oyda havo va shamol yoʻq, shuning uchun kosmonavtlarning izlari hali ham turibdi.',
    q: 'Oyda nega baland sakrash mumkin?', a: 'Chunki Oyning tortishish kuchi Yernikidan olti marta kuchsiz.',
  },
  {
    id: 'ro.mars', title: 'Mars', pic: pic('mars'),
    fact: 'Mars – qizil sayyora. Tuprogʻi zangdek qizgʻish.',
    more: 'Marsda Quyosh tizimidagi eng baland togʻ bor. Uning nomi Olimp.',
    q: 'Mars qanday rangda?', a: 'Qizgʻish. Shuning uchun uni «qizil sayyora» deyishadi.', bridge: 'robot',
  },
  {
    id: 'ro.venera', title: 'Venera', pic: pic('venera'),
    fact: 'Venera – eng issiq sayyora. Osmonda yulduzdek yorqin koʻrinadi.',
    more: 'Venera juda sekin aylanadi: u yerda bir kun bir yildan uzun.',
    q: 'Eng issiq sayyora qaysi?', a: 'Venera. U qalin bulutlar bilan oʻralgan.',
  },
  {
    id: 'ro.merkuriy', title: 'Merkuriy', pic: pic('merkuriy'),
    fact: 'Merkuriy – Quyoshga eng yaqin va eng kichik sayyora.',
    more: 'Merkuriyda bir yil atigi 88 kun davom etadi.',
    q: 'Quyoshga eng yaqin sayyora qaysi?', a: 'Merkuriy.',
  },
  {
    id: 'ro.yupiter', title: 'Yupiter', pic: pic('yupiter'),
    fact: 'Yupiter – eng katta sayyora. Ichiga mingdan ortiq Yer sigʻadi.',
    more: 'Yupiterdagi Katta Qizil Dogʻ – yuzlab yildan beri tinmayotgan ulkan boʻron.',
    q: 'Eng katta sayyora qaysi?', a: 'Yupiter.', bridge: 'weather',
  },
  {
    id: 'ro.saturn', title: 'Saturn', pic: pic('saturn'),
    fact: 'Saturnning chiroyli halqalari bor. Ular muz va toshdan iborat.',
    more: 'Saturn juda yengil gazlardan iborat. Ulkan dengiz boʻlganida, u suvda choʻkmas edi.',
    q: 'Saturnning halqalari nimadan iborat?', a: 'Muz va tosh boʻlaklaridan.',
  },
  {
    id: 'ro.uran', title: 'Uran', pic: pic('uran'),
    fact: 'Uran – muzdek sovuq sayyora. U yonboshlab aylanadi.',
    more: 'Uran Quyoshni bir marta aylanib chiqishi uchun 84 yil kerak.',
    q: 'Qaysi sayyora yonboshlab aylanadi?', a: 'Uran.',
  },
  {
    id: 'ro.neptun', title: 'Neptun', pic: pic('neptun'),
    fact: 'Neptun – Quyoshdan eng uzoq sayyora. U yerda kuchli shamollar esadi.',
    more: 'Neptunda bir yil Yerdagi 165 yilga teng.',
    q: 'Quyoshdan eng uzoq sayyora qaysi?', a: 'Neptun.',
  },
  {
    id: 'ro.quyosh', title: 'Quyosh', pic: pic('quyosh'),
    fact: 'Quyosh – yulduz. U bizga yorugʻlik va issiqlik beradi.',
    more: 'Quyosh shunchalik kattaki, ichiga milliondan ortiq Yer sigʻadi.',
    q: 'Quyosh sayyorami yoki yulduzmi?', a: 'Yulduz. U bizga eng yaqin yulduz.', bridge: 'weather',
  },
  {
    id: 'ro.yer', title: 'Yer', pic: pic('yer'),
    fact: 'Yer – bizning uyimiz. Hayot borligi maʼlum boʻlgan yagona sayyora.',
    more: 'Yerning koʻp qismi suv bilan qoplangan, shuning uchun u koinotdan koʻk koʻrinadi.',
    q: 'Yer koinotdan nega koʻk koʻrinadi?', a: 'Chunki uning koʻp qismi suv bilan qoplangan.', bridge: 'animals',
  },
];

export default list;
