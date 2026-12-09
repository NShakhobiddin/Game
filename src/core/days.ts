/** Kun indeksi: 2026-01-01 dan beri o'tgan kunlar (qurilmaning mahalliy vaqti bo'yicha). */
const EPOCH = Date.UTC(2026, 0, 1);

export function dayIndex(d: Date = new Date()): number {
  return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - EPOCH) / 86400000);
}

export function dayToDate(day: number): Date {
  const d = new Date(EPOCH + day * 86400000);
  return new Date(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());
}

const WEEKDAYS = ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'];
const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];

export function weekdayShort(day: number): string {
  return WEEKDAYS[dayToDate(day).getDay()]!;
}

export function dateLabel(day: number, today: number = dayIndex()): string {
  if (day === today) return 'bugun';
  if (day === today - 1) return 'kecha';
  const d = dayToDate(day);
  return `${d.getDate()}-${MONTHS[d.getMonth()]}`;
}

export function minutesOfDay(d: Date = new Date()): number {
  return d.getHours() * 60 + d.getMinutes();
}

export function parseHM(s: string): number {
  const [h, m] = s.split(':').map((x) => parseInt(x, 10));
  return (h || 0) * 60 + (m || 0);
}
