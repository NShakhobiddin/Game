import { GOALS, WEATHERS } from './data';

/** "Ob-havo sehrgari" gaplari. */
export const lines: Record<string, string> = {
  'dress.ask1': '{w}. Hudhudga nima kerak?',
  'dress.ask2': '{w}. Hudhudga kerakli {n} ta narsani top.',
  'dress.odd': '{w}. Qaysi biri bu ob-havoga toʻgʻri kelmaydi?',
  'dress.oddok': 'Toʻgʻri, bu ortiqcha edi!',
  'make.yomgir': 'Yomgʻir yogʻdirib bera olasanmi?',
  'make.quyosh': 'Osmon ochiq boʻlsin: faqat quyosh!',
  'make.kamalak': 'Kamalak yasab bera olasanmi?',
  'make.qor': 'Qor yogʻdirib bera olasanmi?',
  'make.shamol': 'Shamol estir! Osmonda bulut boʻlmasin.',
  'make.ok.yomgir': 'Bulutdan yomgʻir yogʻadi!',
  'make.ok.quyosh': 'Quyosh chiqdi. Havo ochiq!',
  'make.ok.kamalak': 'Quyosh va yomgʻir birga boʻlsa, kamalak chiqadi!',
  'make.ok.qor': 'Bulut va sovuq birga boʻlsa, qor yogʻadi!',
  'make.ok.shamol': 'Shamol daraxtni tebratyapti!',
  'sea.easy': 'Fasllarni tartib bilan bos. Bahordan boshla!',
  'sea.tree': 'Daraxt yil davomida oʻzgaradi. Bahordan boshlab tartibla!',
  'sea.months': 'Oylarni oʻz fasliga joyla.',
  'sea.month': '{m} qaysi faslda?',
  'sea.monthok': '{m} – {s} oyi.',
  'sea.done': 'Bahor, yoz, kuz, qish – va yana bahor!',
  'drop.start': 'Tomchi sayohatga chiqdi. Tartib bilan bos!',
  'drop.1': 'Quyosh suvni isitadi va u bugʻga aylanadi.',
  'drop.2': 'Bugʻ yuqorida soviydi va bulutga aylanadi.',
  'drop.3': 'Bulut ogʻirlashib, yomgʻir boʻlib yogʻadi.',
  'drop.4': 'Yomgʻir suvi daryoga quyiladi. Sayohat qaytadan boshlanadi!',
};
for (const w of WEATHERS) lines[`dress.ok.${w.id}`] = w.fact;
void GOALS;
