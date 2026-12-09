import type { Sticker } from './types';

/** Musiqa oroli: 8 ta milliy va 4 ta jahon cholg'usi. */
const list: Sticker[] = [
  { id: 'mu.dutor', title: 'Dutor', pic: 'im:a/music/dutor.svg', fact: 'Dutorning ikkita tori bor.', more: '«Du» – ikki, «tor» – tor degani. Nomi ham shundan kelib chiqqan.', q: 'Dutorning nechta tori bor?', a: 'Ikkita.' },
  { id: 'mu.rubob', title: 'Rubob', pic: 'im:a/music/rubob.svg', fact: 'Rubob kichik noxun (mediator) bilan chertib chalinadi.', more: 'Rubob kosasining usti teri bilan qoplangan, shuning uchun ovozi jarangdor.', q: 'Rubob nima bilan chalinadi?', a: 'Noxun (mediator) bilan.' },
  { id: 'mu.gijjak', title: 'Gʻijjak', pic: 'im:a/music/gijjak.svg', fact: 'Gʻijjak kamon bilan chalinadi.', more: 'Gʻijjak tizzaga tik qoʻyib chalinadi. Skripka esa yelkaga qoʻyiladi.', q: 'Gʻijjak qanday ushlanadi?', a: 'Tizzaga tik qoʻyib.' },
  { id: 'mu.chang', title: 'Chang', pic: 'im:a/music/chang.svg', fact: 'Chang ikkita yengil choʻp bilan urib chalinadi.', more: 'Changda oʻnlab torlar bor, shuning uchun ovozi jarangdor va shoʻx.', q: 'Chang nima bilan chalinadi?', a: 'Ikkita yengil choʻp bilan.' },
  { id: 'mu.nay', title: 'Nay', pic: 'im:a/music/nay.svg', fact: 'Nayga yon tomondan puflab chalinadi.', more: 'Naydagi teshiklar barmoq bilan yopilsa, ovoz oʻzgaradi.', q: 'Nay qanday chalinadi?', a: 'Puflab va teshiklarini barmoq bilan yopib.' },
  { id: 'mu.surnay', title: 'Surnay', pic: 'im:a/music/surnay.svg', fact: 'Surnayning ovozi baland va oʻtkir.', more: 'Surnay toʻy va sayillarda karnay hamda doira bilan birga chalinadi.', q: 'Surnay qayerda chalinadi?', a: 'Toʻy va sayillarda.' },
  { id: 'mu.karnay', title: 'Karnay', pic: 'im:a/music/karnay.svg', fact: 'Karnay – eng uzun cholgʻularimizdan biri.', more: 'Karnayning uzunligi ikki-uch metr. Uning ovozi juda uzoqqa eshitiladi.', q: 'Karnay toʻyda nima uchun chalinadi?', a: 'Xursandchilik xabarini hammaga eshittirish uchun.' },
  { id: 'mu.doira', title: 'Doira', pic: 'im:a/music/doira.svg', fact: 'Doira barmoqlar bilan chalinadi.', more: 'Oʻrtasiga urilsa «bum», chetiga urilsa «bak» degan tovush chiqadi.', q: 'Doiraning oʻrtasiga urilsa qanday tovush chiqadi?', a: '«Bum».' },
  { id: 'mu.pianino', title: 'Pianino', pic: 'fe:musical-keyboard', fact: 'Pianinoda oq va qora klavishlar bor.', more: 'Pianinoda jami 88 ta klavish bor. Ichida esa torlar va bolgʻachalar yashiringan.', q: 'Pianino klavishlari qanday rangda?', a: 'Oq va qora.' },
  { id: 'mu.skripka', title: 'Skripka', pic: 'fe:violin', fact: 'Skripkaning toʻrtta tori bor.', more: 'Skripka yelkaga qoʻyib, kamon bilan chalinadi.', q: 'Skripkaning nechta tori bor?', a: 'Toʻrtta.' },
  { id: 'mu.baraban', title: 'Baraban', pic: 'fe:drum', fact: 'Baraban tayoqchalar bilan urib chalinadi.', more: 'Baraban orkestrda ritmni ushlab turadi.', q: 'Baraban nima bilan chalinadi?', a: 'Tayoqchalar bilan.' },
  { id: 'mu.gitara', title: 'Gitara', pic: 'fe:guitar', fact: 'Gitaraning oltita tori bor.', more: 'Gitara torlari barmoq yoki mediator bilan chertiladi.', q: 'Gitaraning nechta tori bor?', a: 'Oltita.' },
];

export default list;
