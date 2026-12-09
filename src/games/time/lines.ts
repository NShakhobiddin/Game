import { ERAS, HABITS } from './data';

/** "Vaqt mashinasi" gaplari. */
export const lines: Record<string, string> = {
  'odd.ask': '{e}. Bu yerda nima ortiqcha?',
  'odd.ask2': '{e}. Ikkita ortiqcha narsani top!',
  'odd.own': '{n} oʻsha davrda boʻlgan.',
  'odd.yes': 'Toʻgʻri! {n} u paytda hali yoʻq edi.',
  'xor.intro': 'Al-Xorazmiy – buyuk matematik. Tuyalarni sanaymiz!',
  'xor.plus': '{a} tuya va yana {b} tuya. Jami nechta?',
  'xor.minus': '{a} ta tuya bor edi, {b} tasi ketdi. Nechta qoldi?',
  'xor.ok': 'Toʻgʻri: {n} ta!',
  'sino.ask': 'Ibn Sino – buyuk tabib. Qaysi biri sogʻliqqa foydali?',
  'sino.ask2': 'Ikkita foydali odatni top!',
  'ulug.ask': 'Ulugʻbek yulduzlarni sanagan. Osmonda nechta yulduz bor?',
  'ulug.ok': 'Toʻgʻri: {n} ta yulduz!',
  'line.ask': 'Eng qadimgisidan boshlab, tartib bilan bos.',
  'line.done': 'Vaqt chizigʻi tayyor! Sen zoʻr tarixchisan.',
  'bobo.intro': 'Bu topshiriq haqiqiy hayotda bajariladi!',
  'bobo.q1': 'Bobong yoki buvingdan soʻra: ular bolaligida qanday oʻyin oʻynagan?',
  'bobo.q2': 'Bobong yoki buvingdan soʻra: ular maktabga qanday borgan?',
  'bobo.q3': 'Bobong yoki buvingdan soʻra: bolaligida eng yaxshi koʻrgan taomi nima edi?',
  'bobo.thanks': 'Zoʻr! Javobini keyin menga ham aytib berasan.',
};
for (const e of ERAS) lines[`when.${e.id}`] = e.when;
for (const h of HABITS) if (h.why) lines[`why.${h.id}`] = h.why;
