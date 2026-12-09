import type { Sticker } from './types';

/** Kodlash oroli: 4 ta tushuncha. */
const list: Sticker[] = [
  { id: 'rb.robot', title: 'Robot', pic: 'fe:robot', fact: 'Robot faqat berilgan buyruqlarni bajaradi.', more: 'Robot oʻzi oʻylamaydi: unga har bir qadamni aniq aytish kerak.', q: 'Robot nimani bajaradi?', a: 'Faqat berilgan buyruqlarni.' },
  { id: 'rb.algoritm', title: 'Algoritm', pic: 'fe:scroll', fact: 'Algoritm – ishni qadam-baqadam bajarish tartibi.', more: '«Algoritm» soʻzi buyuk bobomiz Al-Xorazmiy ismidan kelib chiqqan.', q: 'Tish yuvish algoritmini aytib bera olasanmi?', a: 'Masalan: choʻtkani olaman, pasta surtaman, tishni yuvaman, ogʻzimni chayaman.', bridge: 'time' },
  { id: 'rb.takror', title: 'Takrorlash', pic: 'fe:repeat-button', fact: 'Bir xil buyruqni koʻp yozmaslik uchun «takrorla» deyiladi.', more: '«Oʻngga, oʻngga, oʻngga» oʻrniga «oʻngga ×3» deyish osonroq.', q: '«Sakra ×3» nima degani?', a: 'Uch marta sakrash.' },
  { id: 'rb.xato', title: 'Xatoni tuzatish', pic: 'fe:magnifying-glass-tilted-left', fact: 'Dasturda xato boʻlsa, uni topib tuzatish kerak.', more: 'Dasturchilar ham xato qiladi. Eng muhimi – xatoni topib, qayta urinish.', q: 'Xato qilsak nima qilamiz?', a: 'Xatoni topamiz, tuzatamiz va qayta urinamiz.' },
];

export default list;
