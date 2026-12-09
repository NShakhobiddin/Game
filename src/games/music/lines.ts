import { INSTRS } from './data';

/** "Cholgʻular orkestri" gaplari. */
export const lines: Record<string, string> = {
  'fr.intro': 'Cholgʻularni bos – birga kuy chalamiz!',
  'fr.more': 'Boshqa cholgʻularni ham chalib koʻr!',
  'fr.done': 'Qoyil! Zoʻr orkestr boʻldi.',
  'gu.ask': 'Tingla! Bu qaysi cholgʻu?',
  'gu.ok': 'Ha! Bu – {n}.',
  'gu.no': 'Bu – {n}. Yana tinglab koʻr.',
  'gu.done': 'Zoʻr! Quloqlaring juda sezgir.',
  'r.intro': 'Doiraning oʻrtasi – «bum», cheti – «bak».',
  'r.listen': 'Tingla va eslab qol!',
  'r.you': 'Endi sen chal!',
  'r.again': 'Yana bir bor tinglaymiz.',
  'r.ok': 'Barakalla! Ritmni toʻgʻri chalding.',
  'r.done': 'Zoʻr! Sen haqiqiy doirachisan.',
  'f.show': 'Bu – {n}. U qaysi oilaga kiradi?',
  'f.ok.torli': 'Ha! {n} – torli cholgʻu.',
  'f.ok.puflama': 'Ha! {n} – puflama cholgʻu.',
  'f.ok.zarbli': 'Ha! {n} – zarbli cholgʻu.',
  'f.done': 'Zoʻr! Sen cholgʻular oilalarini bilasan.',
};
for (const i of INSTRS) lines[`i.${i.id}`] = i.intro;
