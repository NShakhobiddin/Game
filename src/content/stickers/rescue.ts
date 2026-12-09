import type { Sticker } from './types';

/** Mashinalar oroli: 4 ta xizmat, svetofor va 5 ta yo'l belgisi. */
const list: Sticker[] = [
  { id: 're.101', title: '101 – oʻt oʻchiruvchilar', pic: 'fe:fire-engine', fact: 'Yongʻin chiqsa, 101 raqamiga qoʻngʻiroq qilinadi.', more: 'Oʻt oʻchirish mashinasida bir necha tonna suv va uzun narvon bor.', q: 'Yongʻin chiqsa, qaysi raqamga qoʻngʻiroq qilamiz?', a: '101 ga.' },
  { id: 're.102', title: '102 – militsiya', pic: 'fe:police-car', fact: 'Adashib qolsang yoki xavf boʻlsa, 102 yordam beradi.', more: 'Adashib qolsang, joyingdan uzoqlashma va formali xodimdan yordam soʻra.', q: 'Militsiya raqami nechchi?', a: '102.' },
  { id: 're.103', title: '103 – tez yordam', pic: 'fe:ambulance', fact: 'Kimdir qattiq ogʻrib qolsa, 103 ga qoʻngʻiroq qilinadi.', more: 'Qoʻngʻiroq qilganda manzilni aniq aytish kerak. Shuning uchun uy manzilini yod ol.', q: 'Tez yordam raqami nechchi?', a: '103.', bridge: 'xray' },
  { id: 're.104', title: '104 – gaz xizmati', pic: 'im:a/rescue/gaz.svg', fact: 'Gaz hidi kelsa, 104 ga qoʻngʻiroq qilinadi.', more: 'Gaz hidi kelsa, chiroq yoqilmaydi: avval deraza ochiladi va kattalar chaqiriladi.', q: 'Gaz hidi kelsa, nima qilamiz?', a: 'Kattalarga aytamiz, derazani ochamiz va 104 ga qoʻngʻiroq qilamiz.' },
  { id: 're.svetofor', title: 'Svetofor', pic: 'im:a/rescue/svetofor.svg', fact: 'Qizil – toʻxta, sariq – tayyorlan, yashil – oʻt.', more: 'Yashil yonsa ham, avval chapga, keyin oʻngga qarab oʻtiladi.', q: 'Svetoforning qaysi rangida yoʻldan oʻtamiz?', a: 'Yashil rangida.' },
  { id: 're.zebra', title: 'Piyodalar oʻtish joyi', pic: 'im:a/rescue/zebra.svg', fact: 'Yoʻldan faqat «zebra» chizigʻi bor joydan oʻtiladi.', more: 'Oq yoʻl-yoʻl chiziqlar zebra terisiga oʻxshagani uchun shunday ataladi.', q: 'Yoʻldan qayerdan oʻtish kerak?', a: 'Piyodalar oʻtish joyidan, yaʼni «zebra»dan.' },
  { id: 're.toxtash', title: 'Toʻxtash taqiqlangan', pic: 'im:a/rescue/toxtash.svg', fact: 'Bu belgi yonida mashina toʻxtashi mumkin emas.', more: 'Dumaloq va qizil hoshiyali belgilar nimanidir taqiqlaydi.', q: 'Qizil hoshiyali dumaloq belgilar nimani bildiradi?', a: 'Nimadir taqiqlanganini.' },
  { id: 're.bolalar', title: 'Ehtiyot boʻling, bolalar!', pic: 'im:a/rescue/bolalar.svg', fact: 'Bu belgi maktab va bogʻcha yonida turadi.', more: 'Uchburchak belgilar haydovchini ogohlantiradi: «Ehtiyot boʻl!»', q: 'Bu belgi haydovchiga nima deydi?', a: '«Sekin yur, yaqinda bolalar bor».' },
  { id: 're.svbelgi', title: 'Oldinda svetofor', pic: 'im:a/rescue/svbelgi.svg', fact: 'Bu belgi oldinda svetofor borligini bildiradi.', more: 'Haydovchi bu belgini koʻrib, tezlikni oldindan kamaytiradi.', q: 'Uchburchak belgilar nima qiladi?', a: 'Ogohlantiradi.' },
  { id: 're.velo', title: 'Velosiped yoʻlagi', pic: 'im:a/rescue/velo.svg', fact: 'Bu yoʻlak faqat velosipedlar uchun.', more: 'Velosipedda uchganda dubulgʻa kiyish boshni himoya qiladi.', q: 'Velosipedda uchganda boshga nima kiyiladi?', a: 'Dubulgʻa (shlem).' },
];

export default list;
