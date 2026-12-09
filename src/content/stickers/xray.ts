import type { Sticker } from './types';

/** Tana oroli: 6 ta a'zo, 4 ta hayvon, 5 sezgi va sog'lom odatlar. */
const list: Sticker[] = [
  { id: 'xr.miya', title: 'Miya', pic: 'fe:brain', fact: 'Miya oʻylaydi, eslab qoladi va butun tanani boshqaradi.', more: 'Miya uxlayotganingda ham ishlaydi – tush koʻrsatadi.', q: 'Miya qayerda joylashgan?', a: 'Boshda, bosh suyagi ichida.' },
  { id: 'xr.yurak', title: 'Yurak', pic: 'fe:anatomical-heart', fact: 'Yurak qonni butun tanaga haydaydi. U tinmay uradi.', more: 'Yuraging mushtingdek keladi. Yugursang, u tezroq uradi.', q: 'Yugurganda yurak qanday uradi?', a: 'Tezroq.' },
  { id: 'xr.opka', title: 'Oʻpka', pic: 'fe:lungs', fact: 'Oʻpka bilan nafas olamiz. U havodan kislorod oladi.', more: 'Odamda ikkita oʻpka bor: oʻng va chap.', q: 'Oʻpka nima uchun kerak?', a: 'Nafas olish uchun.' },
  { id: 'xr.oshqozon', title: 'Oshqozon', pic: 'im:a/xray/oshqozon.svg', fact: 'Oshqozon ovqatni maydalab, boʻtqaga aylantiradi.', more: 'Och qolganingda oshqozon quldiraydi.', q: 'Yegan ovqatimiz qayerga tushadi?', a: 'Oshqozonga.' },
  { id: 'xr.ichak', title: 'Ichaklar', pic: 'im:a/xray/ichak.svg', fact: 'Ichaklar ovqatdan foydali moddalarni olib, tanaga beradi.', more: 'Ichaklar juda uzun – boʻyingdan bir necha baravar uzun.', q: 'Ichaklar nima qiladi?', a: 'Ovqatdan foydali moddalarni oladi.' },
  { id: 'xr.skelet', title: 'Suyaklar', pic: 'fe:bone', fact: 'Suyaklar tanani tik tutadi va ichki aʼzolarni himoya qiladi.', more: 'Katta odamda 206 ta suyak bor.', q: 'Miyani qaysi suyak himoya qiladi?', a: 'Bosh suyagi.' },
  { id: 'xr.baliq', title: 'Baliq ichida', pic: 'fe:fish', fact: 'Baliq jabrasi bilan suvda nafas oladi.', more: 'Baliqning ham umurtqasi va qovurgʻalari bor.', q: 'Baliq nima bilan nafas oladi?', a: 'Jabrasi bilan.', bridge: 'animals' },
  { id: 'xr.qush', title: 'Qush ichida', pic: 'fe:bird', fact: 'Qush suyaklarining ichi boʻsh, shuning uchun u yengil.', more: 'Yengil suyaklar qushga uchishda yordam beradi.', q: 'Nega qushning suyaklari yengil?', a: 'Chunki ularning ichi boʻsh.', bridge: 'animals' },
  { id: 'xr.toshbaqa', title: 'Toshbaqa ichida', pic: 'fe:turtle', fact: 'Toshbaqaning kosasi umurtqasiga yopishgan.', more: 'Shuning uchun toshbaqa kosasidan chiqib keta olmaydi.', q: 'Toshbaqa kosasidan chiqa oladimi?', a: 'Yoʻq. Kosa – tanasining bir qismi.' },
  { id: 'xr.mushuk', title: 'Mushuk ichida', pic: 'fe:cat', fact: 'Mushukning umurtqasi juda egiluvchan, shuning uchun u chaqqon.', more: 'Dumi unga muvozanat saqlashga yordam beradi.', q: 'Mushukka dum nima uchun kerak?', a: 'Muvozanat saqlash uchun.' },
  { id: 'xr.sezgi', title: '5 sezgi', pic: 'fe:eye', fact: 'Bizda 5 ta sezgi bor: koʻrish, eshitish, hid, taʼm va teginish.', more: 'Ulardan kelgan xabarni miya tushunadi.', q: '5 ta sezgi aʼzosini ayta olasanmi?', a: 'Koʻz, quloq, burun, til va teri.' },
  { id: 'xr.odat', title: 'Sogʻlom odatlar', pic: 'fe:toothbrush', fact: 'Tishni kuniga 2 marta, 2 daqiqadan tozalash kerak.', more: 'Qoʻlni sovunlab, kamida 20 soniya yuvish kerak.', q: 'Qoʻlni qancha vaqt yuvish kerak?', a: 'Kamida 20 soniya.' },
];

export default list;
