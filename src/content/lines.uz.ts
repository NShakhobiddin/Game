/**
 * Umumiy gaplar (Hudhud va interfeys). Har bir gapning ID raqami bor:
 * keyin shu ID bo'yicha o'zbekcha ovoz fayli ulanadi (public/audio/uz/manifest.json).
 * O'yinlarning o'z gaplari: src/games/<o'yin>/lines.ts
 */
export const LINES = {
  // Salomlashish va xarita
  'hi.first': 'Salom! Men Hudhudman. Kel, birga oʻynaymiz!',
  'hi.name': 'Salom, {name}! Seni koʻrganimdan xursandman!',
  'hi.back': 'Yana keldingmi, {name}? Zoʻr!',
  'map.pick': 'Qaysi orolga boramiz?',
  'map.journey': 'Bugungi sayohatni boshlaymizmi?',
  'map.journeyNext': 'Sayohat davom etadi. Bosgin!',
  'map.journeyDone': 'Bugungi sayohat tugadi. Barakalla!',
  'map.tip.album': 'Albomda yigʻgan kartalaring turibdi.',
  'interests.ask': 'Nimani yaxshi koʻrasan? Tanla!',
  'interests.done': 'Ajoyib! Endi sayohatga chiqamiz!',
  'who.ask': 'Bugun kim oʻynaydi?',

  // O'yin ichida
  'ok.1': 'Barakalla!',
  'ok.2': 'Juda yaxshi!',
  'ok.3': 'Toʻppa-toʻgʻri!',
  'ok.4': 'Ofarin!',
  'ok.5': 'Zoʻr topding!',
  'try.1': 'Yana bir urinib koʻr.',
  'try.2': 'Boshqasini sinab koʻramizmi?',
  'try.3': 'Hechqisi yoʻq, yana urinamiz.',
  'show.answer': 'Mana, toʻgʻri javob shu.',
  'effort.1': 'Sen harakat qilding, shuning uchun uddalading!',
  'effort.2': 'Oʻylab topding. Ajoyib!',
  'effort.3': 'Sabr bilan ishlading. Barakalla!',
  'win.new': 'Yangi karta oldingiz!',
  'win.new1': 'Yangi karta: {title}!',
  'win.done': 'Uddalading!',
  'win.again': 'Yana',
  'win.next': 'Keyingi',
  'win.map': 'Xarita',
  'card.did': 'Bilasanmi?',
  'card.bridge': 'Bu orolga ham bor!',
  'pick.mode': 'Nima oʻynaymiz?',
  'loading': 'Orol tayyorlanmoqda...',

  // Vaqt nazorati
  'time.warn': 'Yana bitta oʻyin, keyin dam olamiz!',
  'sleep.limit': 'Bugun yetarlicha oʻynadik. Hudhud dam oladi.',
  'sleep.bedtime': 'Kech boʻldi. Hudhud uxlayapti.',
  'sleep.done': 'Bugungi sayohat tugadi. Ertaga yana koʻrishamiz!',
  'sleep.learned': 'Bugun {n} ta yangi narsa oʻrganding!',
  'sleep.learned0': 'Bugun yaxshi oʻynading!',
  'sleep.task': 'Topshiriq: bugun oʻrganganingni oyingga yoki dadangga aytib ber.',
  'break.title': 'Hudhud bilan badantarbiya!',
  'break.1': 'Oʻrningdan tur va qoʻllaringni yuqoriga choʻz!',
  'break.2': 'Besh marta sakra!',
  'break.3': 'Qush kabi qanot qoq!',
  'break.done': 'Zoʻr! Endi davom etamiz.',

  // Albom
  'album.title': 'Mening ensiklopediyam',
  'album.empty': 'Bu karta hali yoʻq. Oʻynab top!',
} as const;

export type LineId = keyof typeof LINES;

export function fill(text: string, vars?: Record<string, string | number>): string {
  if (!vars) return text;
  return text.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ''));
}

export function t(id: LineId, vars?: Record<string, string | number>): string {
  return fill(LINES[id], vars);
}

/** Maqtov: natijani emas, harakatni maqtaydi (bola qiyinchilikdan qo'rqmasligi uchun). */
export const PRAISE: LineId[] = ['ok.1', 'ok.2', 'ok.3', 'ok.4', 'ok.5'];
export const EFFORT: LineId[] = ['effort.1', 'effort.2', 'effort.3'];
export const RETRY: LineId[] = ['try.1', 'try.2', 'try.3'];
