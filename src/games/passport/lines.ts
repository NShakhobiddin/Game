import { COUNTRIES, TAG_LINES } from './data';

/** "Dunyo pasporti" gaplari. */
export const lines: Record<string, string> = {
  'gl.spin': 'Globusni aylantir! Qayerga uchamiz?',
  'gl.land': 'Hudhud shu yerga qoʻndi: {n}!',
  'meet.cap': '{n}ning poytaxti – {c}.',
  'pt.easy': 'Yonib turgan joyni namunadagidek boʻya. Rangni tanla!',
  'pt.mid': 'Bayroqni namunaga qarab boʻya. Avval rangni tanla!',
  'pt.hard': 'Bayroqni eslab qol! Hozir namuna yashirinadi.',
  'pt.go': 'Endi xotiradan boʻya!',
  'pt.pick': 'Avval rangni tanla.',
  'pt.no': 'Bu yer {c} emas. Boshqa rangni sinab koʻr.',
  'pt.yes': 'Toʻgʻri: {c}!',
  'pt.done': '{n} bayrogʻi tayyor! Juda chiroyli.',
  'st.ask': 'Pasportga muhr bos!',
  'st.done': '{n} muhri pasportingda. Sayohat esda qoladi!',
  'pr.ask': 'Bir xil bayroqlarni juftla!',
  'pr.match': 'Bu – {n} bayrogʻi.',
  'pr.done': 'Zoʻr! Hamma juftlar topildi.',
  'dt.no': 'Bu – {n} bayrogʻi. Unda bunday belgi yoʻq.',
  'dt.yes': 'Ha! Bu – {n} bayrogʻi.',
  'dt.done': 'Barakalla, detektiv! Koʻzlaring oʻtkir.',
  'tr.ask': 'Davlatni poytaxti bilan juftla!',
  'tr.match': '{n}ning poytaxti – {c}.',
  'tr.done': 'Poyezd manzilga yetdi! Sen poytaxtlarni bilasan.',
};
for (const c of COUNTRIES) lines[`fact.${c.id}`] = c.fact;
for (const [t, l] of Object.entries(TAG_LINES)) lines[`dt.${t}`] = l;
