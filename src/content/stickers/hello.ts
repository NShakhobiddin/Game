import type { Sticker } from './types';

/** Tillar oroli: 12 ta til va 6 ta mavzu. */
const list: Sticker[] = [
  { id: 'he.uz', title: 'Oʻzbek tili', pic: 'im:a/hello/l-uz.svg', fact: 'Oʻzbek tili – bizning ona tilimiz.', more: 'Oʻzbek tilida 30 milliondan ortiq kishi gaplashadi.', q: 'Bizning ona tilimiz qaysi?', a: 'Oʻzbek tili.' },
  { id: 'he.ru', title: 'Rus tili', pic: 'im:a/hello/l-ru.svg', fact: 'Ruscha salom – «privet».', more: 'Rus alifbosida 33 ta harf bor.', q: 'Ruscha «salom» qanday aytiladi?', a: '«Privet».' },
  { id: 'he.en', title: 'Ingliz tili', pic: 'im:a/hello/l-en.svg', fact: 'Inglizcha salom – «hello» (xelou).', more: 'Ingliz alifbosida 26 ta harf bor.', q: 'Inglizcha «salom» qanday aytiladi?', a: '«Hello» (xelou).' },
  { id: 'he.tr', title: 'Turk tili', pic: 'im:a/hello/l-tr.svg', fact: 'Turkcha salom – «merhaba».', more: 'Turk va oʻzbek tillari qarindosh: turkcha «bir» ham bir, «su» esa suv.', q: 'Turkcha «salom» qanday aytiladi?', a: '«Merhaba».', bridge: 'passport' },
  { id: 'he.ko', title: 'Koreys tili', pic: 'im:a/hello/l-ko.svg', fact: 'Koreyscha salom – «annyon».', more: 'Koreys alifbosi «hangul» deb ataladi. U qariyb 600 yil oldin yaratilgan.', q: 'Koreyscha «salom» qanday aytiladi?', a: '«Annyon».' },
  { id: 'he.zh', title: 'Xitoy tili', pic: 'im:a/hello/l-zh.svg', fact: 'Xitoycha salom – «ni xao».', more: 'Xitoy yozuvida harflar emas, ierogliflar ishlatiladi.', q: 'Xitoycha «salom» qanday aytiladi?', a: '«Ni xao».', bridge: 'passport' },
  { id: 'he.ja', title: 'Yapon tili', pic: 'im:a/hello/l-ja.svg', fact: 'Yaponcha salom – «konnichiva».', more: 'Yapon tilida uch xil yozuv ishlatiladi.', q: 'Yaponcha «salom» qanday aytiladi?', a: '«Konnichiva».', bridge: 'passport' },
  { id: 'he.ar', title: 'Arab tili', pic: 'im:a/hello/l-ar.svg', fact: 'Arabcha salom – «marhaban».', more: 'Arab yozuvi oʻngdan chapga qarab yoziladi.', q: 'Arab yozuvi qaysi tomondan yoziladi?', a: 'Oʻngdan chapga.' },
  { id: 'he.hi', title: 'Hind tili', pic: 'im:a/hello/l-hi.svg', fact: 'Hindcha salom – «namaste».', more: '«Namaste» deganda ikki kaft bir-biriga juftlanadi.', q: 'Hindcha «salom» qanday aytiladi?', a: '«Namaste».', bridge: 'passport' },
  { id: 'he.fr', title: 'Fransuz tili', pic: 'im:a/hello/l-fr.svg', fact: 'Fransuzcha salom – «bonjur».', more: 'Fransuzcha «rahmat» – «mersi».', q: 'Fransuzcha «rahmat» qanday aytiladi?', a: '«Mersi».', bridge: 'passport' },
  { id: 'he.de', title: 'Nemis tili', pic: 'im:a/hello/l-de.svg', fact: 'Nemischa salom – «hallo».', more: 'Nemis tilida bir nechta soʻz qoʻshilib, juda uzun soʻzlar hosil boʻladi.', q: 'Nemischa «salom» qanday aytiladi?', a: '«Hallo».', bridge: 'passport' },
  { id: 'he.es', title: 'Ispan tili', pic: 'im:a/hello/l-es.svg', fact: 'Ispancha salom – «ola».', more: 'Ispan tilida soʻroq belgisi gap boshida ham qoʻyiladi: ¿ ?', q: 'Ispancha «salom» qanday aytiladi?', a: '«Ola».' },
  { id: 'he.t.rang', title: 'Ranglar', pic: 'fe:artist-palette', fact: 'Qizil: inglizcha «red», ruscha «krasniy».', more: 'Koʻk: inglizcha «blu», ruscha «siniy».', q: 'Inglizcha «red» qaysi rang?', a: 'Qizil.' },
  { id: 'he.t.son', title: 'Sonlar', pic: 'fe:input-numbers', fact: 'Bir, ikki, uch: «van, tu, sri» – «adin, dva, tri».', more: 'Oʻn: inglizcha «ten», ruscha «desyat».', q: 'Inglizcha uchgacha sanab bera olasanmi?', a: '«Van, tu, sri».' },
  { id: 'he.t.hayvon', title: 'Hayvonlar', pic: 'fe:cat-face', fact: 'Mushuk: inglizcha «ket», ruscha «koshka».', more: 'It: inglizcha «dog», ruscha «sabaka».', q: 'Inglizcha «ket» qaysi hayvon?', a: 'Mushuk.', bridge: 'animals' },
  { id: 'he.t.meva', title: 'Mevalar', pic: 'fe:red-apple', fact: 'Olma: inglizcha «epl», ruscha «yablaka».', more: 'Tarvuz: inglizcha «votermelon», ruscha «arbuz».', q: 'Ruscha «yablaka» qaysi meva?', a: 'Olma.' },
  { id: 'he.t.oila', title: 'Oila', pic: 'fe:old-woman', fact: 'Buvi: inglizcha «grendmazer», ruscha «babushka».', more: 'Ona: inglizcha «mazer», ruscha «mama».', q: 'Ruscha «babushka» kim?', a: 'Buvi.' },
  { id: 'he.t.tana', title: 'Tana', pic: 'fe:ear', fact: 'Burun: inglizcha «nouz», ruscha «nos».', more: 'Qoʻl: inglizcha «hend», ruscha «ruka».', q: 'Inglizcha «nouz» nima?', a: 'Burun.', bridge: 'xray' },
];

export default list;
