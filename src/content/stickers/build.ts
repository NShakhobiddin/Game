import type { Sticker } from './types';

/** Texnika oroli: 7 ta mashina va 3 ta qurilish. */
const list: Sticker[] = [
  { id: 'bu.ekskavator', title: 'Ekskavator', pic: 'im:a/build/exc.svg', fact: 'Ekskavator choʻmichi bilan yerni qazadi.', more: 'Dunyodagi eng katta ekskavatorning boʻyi 30 qavatli uydek.', q: 'Ekskavator yerni nima bilan qazadi?', a: 'Choʻmichi bilan.' },
  { id: 'bu.samosval', title: 'Samosval', pic: 'im:a/build/dump.svg', fact: 'Samosval kuzovini koʻtarib, yukni oʻzi toʻkadi.', more: 'Eng katta samosvalning gʻildiragi katta odamdan ikki baravar baland.', q: 'Samosval yukni qanday toʻkadi?', a: 'Kuzovini koʻtarib.' },
  { id: 'bu.buldozer', title: 'Buldozer', pic: 'im:a/build/dozer.svg', fact: 'Buldozer oldidagi keng temir kuragi bilan yerni surib tekislaydi.', more: 'U gʻildirakda emas, zanjirli tasmada yuradi – shuning uchun loyga botmaydi.', q: 'Buldozer nima ish qiladi?', a: 'Yerni surib tekislaydi.' },
  { id: 'bu.mikser', title: 'Betonqorgich', pic: 'im:a/build/mixer.svg', fact: 'Betonqorgichning bochkasi yoʻlda doim aylanib turadi.', more: 'Beton – sement, qum, shagʻal va suv aralashmasi. Qotsa, toshdek boʻladi.', q: 'Nega uning bochkasi aylanib turadi?', a: 'Beton qotib qolmasligi uchun.' },
  { id: 'bu.kran', title: 'Kran', pic: 'im:a/build/crane.svg', fact: 'Kran ogʻir yuklarni balandga koʻtaradi.', more: 'Kran agʻdarilib ketmasligi uchun orqasida ogʻir posangi boʻladi.', q: 'Kran nima ish qiladi?', a: 'Ogʻir yuklarni balandga koʻtaradi.' },
  { id: 'bu.katok', title: 'Katok', pic: 'im:a/build/roller.svg', fact: 'Katok ogʻir gʻaltagi bilan asfaltni zichlab tekislaydi.', more: 'Katok juda sekin yuradi – deyarli piyoda odamdek.', q: 'Katok nima ish qiladi?', a: 'Asfaltni zichlab tekislaydi.' },
  { id: 'bu.yuk', title: 'Yuk mashinasi', pic: 'im:a/build/truck.svg', fact: 'Yuk mashinasi qurilishga gʻisht, taxta va boshqa yuklarni tashiydi.', more: 'Yangi koʻprikni ogʻir yuk mashinalari bilan sinab koʻrishadi.', q: 'Yuk mashinasi nima tashiydi?', a: 'Gʻisht, taxta va boshqa yuklarni.' },
  { id: 'bu.uy', title: 'Uy qurilishi', pic: 'fe:house', fact: 'Uy poydevordan boshlanadi. Poydevor – uyning tayanchi.', more: 'Avval poydevor, keyin devor, eng oxirida tom quriladi.', q: 'Uy qurish nimadan boshlanadi?', a: 'Poydevordan.' },
  { id: 'bu.yol', title: 'Yoʻl qurilishi', pic: 'fe:motorway', fact: 'Yoʻl qatlam-qatlam quriladi: tekis yer, shagʻal, ustidan asfalt.', more: 'Asfalt issiq holida yotqiziladi, sovigach qotadi.', q: 'Asfaltning tagiga nima toʻkiladi?', a: 'Shagʻal.' },
  { id: 'bu.koprik', title: 'Koʻprik qurilishi', pic: 'fe:bridge-at-night', fact: 'Koʻprik daryodan oʻtish uchun quriladi. Uni ustunlar koʻtarib turadi.', more: 'Koʻprik bitgach, ogʻir mashinalar bilan sinab koʻriladi.', q: 'Koʻprikni nima koʻtarib turadi?', a: 'Ustunlar.' },
];

export default list;
