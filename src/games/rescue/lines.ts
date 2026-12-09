import { SIGNS } from './data';

/** "Shahar qutqaruvchilari" gaplari. */
export const lines: Record<string, string> = {
  'l.go1': 'Hudhud maktabga boradi. Yashil yonganda «Oʻtish»ni bos!',
  'l.go2': 'Endi maydonchaga boramiz. Svetoforga qara!',
  'l.go3': 'Endi uyga qaytamiz. Yashilni kutamiz.',
  'l.red': 'Qizil – toʻxta! Mashinalar yuryapti.',
  'l.yellow': 'Sariq – tayyorlan. Hali oʻtmaymiz.',
  'l.green': 'Yashil yondi – oʻtamiz!',
  'l.ok': 'Ha! Yashilda zebradan oʻtdik.',
  'l.look': 'Avval chapga, keyin oʻngga qara!',
  'l.left': 'Chapda mashina toʻxtadi.',
  'l.right': 'Oʻngda ham toʻxtadi. Endi oʻtamiz!',
  'l.lookred': 'Mashinalar yuryapti. Yashilni kutamiz.',
  'l.leftfirst': 'Avval chapga qara!',
  'l.done': 'Zoʻr! Sen yoʻldan toʻgʻri oʻtishni bilasan.',
  'c.intro': 'Xavf boʻlsa, kattalarga ayt. Ular yoʻqmi? Oʻzing qoʻngʻiroq qil.',
  'c.who': 'Kim yordam beradi?',
  'c.wrong': 'Bu – {n}. Bu yerda boshqa yordam kerak.',
  'c.right': 'Toʻgʻri! Bu yerda {n} yordam beradi.',
  'c.dial': '{n} raqami – {a}. Ter!',
  'c.dialm': '{n} raqami – {a}. Eslab qol va ter!',
  'c.dialh': '{n} raqamini eslab ter!',
  'c.no': 'Bu raqam emas. Yana urinib koʻr.',
  'c.sent': '{n} yoʻlga chiqdi! Raqami – {a}.',
  'c.done': 'Bu raqamlarga faqat chinakam xavf boʻlsa qoʻngʻiroq qilinadi.',
  's.ask': 'Tingla! Bu qaysi mashinaning sirenasi?',
  's.ok': 'Ha! Bu – {n} sirenasi.',
  's.done': 'Sirenani eshitsang, mashinalarga yoʻl ber!',
  'g.name': 'Bu – «{n}» belgisi.',
  'g.done': 'Zoʻr! Endi yoʻl belgilarini taniysan.',
};
for (const s of SIGNS) {
  lines[`g.q.${s.id}`] = s.q;
  lines[`g.q2.${s.id}`] = s.q2;
  lines[`g.ok.${s.id}`] = s.ok;
}
