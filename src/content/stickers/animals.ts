import type { Sticker } from './types';

/** Hayvonlar oroli: 18 ta bilim kartasi (har bir muhitdan 3 tadan). */
const list: Sticker[] = [
  { id: 'an.sigir', title: 'Sigir', pic: 'fe:cow', fact: 'Sigir bizga sut beradi. Uning bolasi – buzoq.', more: 'Sigir kuniga sakkiz soatgacha oʻt chaynaydi.', q: 'Sigirning bolasi nima deyiladi?', a: 'Buzoq.' },
  { id: 'an.ot', title: 'Ot', pic: 'fe:horse', fact: 'Ot tik turib ham uxlay oladi. Bolasi – toycha.', more: 'Otlar bir-birini ovozidan taniydi.', q: 'Otning bolasi nima deyiladi?', a: 'Toycha.' },
  { id: 'an.qoy', title: 'Qoʻy', pic: 'fe:ewe', fact: 'Qoʻyning junidan issiq kiyim toʻqiladi. Bolasi – qoʻzichoq.', more: 'Qoʻylar bir-birining yuzini eslab qoladi.', q: 'Issiq jun kiyim qaysi hayvonning junidan toʻqiladi?', a: 'Qoʻyning junidan.' },
  { id: 'an.ayiq', title: 'Ayiq', pic: 'fe:bear', fact: 'Ayiq qishda uzoq uyquga ketadi.', more: 'Ayiqning hid bilish qobiliyati itnikidan ham kuchli.', q: 'Ayiq qishda nima qiladi?', a: 'Uyasida uxlaydi.', bridge: 'weather' },
  { id: 'an.tulki', title: 'Tulki', pic: 'fe:fox', fact: 'Tulkining momiq dumi qishda uni isitadi.', more: 'Tulki qor ostidagi sichqonning shitirlashini ham eshitadi.', q: 'Tulkiga momiq dum nima uchun kerak?', a: 'Sovuqda isinish va muvozanat saqlash uchun.' },
  { id: 'an.bugu', title: 'Buxoro bugʻusi', pic: 'im:g/an-bugu.webp', fact: 'Buxoro bugʻusi Oʻzbekistonda, daryo boʻyidagi toʻqaylarda yashaydi.', more: 'U Qizil kitobga kiritilgan va muhofaza qilinadi.', q: 'Buxoro bugʻusi qayerda yashaydi?', a: 'Oʻzbekistonda, daryo boʻyidagi toʻqay oʻrmonlarida.', bridge: 'passport' },
  { id: 'an.tuya', title: 'Tuya', pic: 'fe:two-hump-camel', fact: 'Tuya suvsiz koʻp kun yura oladi. Bolasi – boʻtaloq.', more: 'Tuyaning oʻrkachida suv emas, yogʻ zaxirasi bor.', q: 'Tuyaning oʻrkachida nima bor?', a: 'Yogʻ zaxirasi. U tuyaga ovqatsiz uzoq yurishga yordam beradi.' },
  { id: 'an.jayron', title: 'Jayron', pic: 'im:g/an-jayron.webp', fact: 'Jayron – choʻlning eng chaqqon jonivorlaridan biri.', more: 'Jayron soatiga 60 kilometr tezlikda yugura oladi.', q: 'Jayron qayerda yashaydi?', a: 'Choʻlda. Buxoro yaqinida jayronlar uchun maxsus qoʻriqxona bor.' },
  { id: 'an.toshbaqa', title: 'Choʻl toshbaqasi', pic: 'im:g/an-toshbaqa.webp', fact: 'Choʻl toshbaqasi jazirama yozda yer ostida uxlaydi.', more: 'Toshbaqaning kosasi uning umurtqasiga birikkan: u kosadan chiqa olmaydi.', q: 'Toshbaqa yozning issigʻida nima qiladi?', a: 'Yer ostidagi inida uxlaydi.', bridge: 'xray' },
  { id: 'an.kit', title: 'Kit', pic: 'fe:whale', fact: 'Koʻk kit – dunyodagi eng katta jonivor.', more: 'Kit baliq emas: u havodan nafas oladi va bolasini sut bilan boqadi.', q: 'Dunyodagi eng katta jonivor qaysi?', a: 'Koʻk kit.' },
  { id: 'an.delfin', title: 'Delfin', pic: 'fe:dolphin', fact: 'Delfinlar bir-biri bilan hushtak chalib gaplashadi.', more: 'Delfin uxlaganda miyasining yarmi uygʻoq turadi.', q: 'Delfinlar qanday gaplashadi?', a: 'Hushtak va chertgan tovushlar bilan.', bridge: 'hello' },
  { id: 'an.sakkizoyoq', title: 'Sakkizoyoq', pic: 'fe:octopus', fact: 'Sakkizoyoqning sakkizta qoʻli va uchta yuragi bor.', more: 'Sakkizoyoq rangini oʻzgartirib, dushmandan yashirinadi.', q: 'Sakkizoyoqning nechta yuragi bor?', a: 'Uchta.', bridge: 'xray' },
  { id: 'an.pingvin', title: 'Pingvin', pic: 'fe:penguin', fact: 'Pingvin ucha olmaydi, lekin juda yaxshi suzadi.', more: 'Imperator pingvinlari tuxumni oyoqlari ustida isitadi.', q: 'Pingvin qushmi? U ucha oladimi?', a: 'Ha, qush. Ucha olmaydi, lekin zoʻr suzadi.' },
  { id: 'an.oqayiq', title: 'Oq ayiq', pic: 'fe:polar-bear', fact: 'Oq ayiq Shimoliy qutbda, muzlar ustida yashaydi.', more: 'Oq ayiqning terisi qora, juni esa shaffof: shuning uchun u oq koʻrinadi.', q: 'Oq ayiq qayerda yashaydi?', a: 'Shimoliy qutbda, muzlar orasida.' },
  { id: 'an.tyulen', title: 'Tyulen', pic: 'fe:seal', fact: 'Tyulenning qalin yogʻ qatlami uni sovuqdan asraydi.', more: 'Tyulen suv ostida yarim soatgacha nafas olmay tura oladi.', q: 'Tyulen muzdek suvda nega sovqotmaydi?', a: 'Terisi ostidagi qalin yogʻ qatlami uni isitadi.' },
  { id: 'an.qoplon', title: 'Qor qoploni', pic: 'im:g/an-qoplon.webp', fact: 'Qor qoploni Oʻzbekistonning baland togʻlarida yashaydi.', more: 'Uning uzun dumi sakraganda muvozanat saqlashga yordam beradi.', q: 'Qor qoploni qayerda yashaydi?', a: 'Baland, qorli togʻlarda. U juda kam uchraydi va muhofaza qilinadi.' },
  { id: 'an.burgut', title: 'Burgut', pic: 'fe:eagle', fact: 'Burgutning koʻzi juda oʻtkir: oʻljani balanddan koʻradi.', more: 'Burgut inini baland qoyalarga quradi.', q: 'Burgut oʻljasini qanday topadi?', a: 'Juda oʻtkir koʻzi bilan balanddan koʻradi.' },
  { id: 'an.arxar', title: 'Arxar', pic: 'im:g/an-arxar.webp', fact: 'Arxar – yovvoyi togʻ qoʻyi. Uning shoxlari burama.', more: 'Arxar tik qoyalarda ham bemalol yuradi.', q: 'Arxar qanday hayvon?', a: 'Yovvoyi togʻ qoʻyi. Shoxlari katta va burama.' },
];

export default list;
