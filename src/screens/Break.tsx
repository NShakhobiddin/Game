/** Harakat tanaffusi: 30 soniyalik badantarbiya. */
import { useEffect, useState } from 'preact/hooks';
import { t, type LineId } from '@/content/lines.uz';
import { toMap } from '@/core/session';
import { BREAK_LENGTH_SEC } from '@/core/timeguard';
import { sfx } from '@/platform/audio';
import { E2E } from '@/platform/env';
import { Hudhud } from '@/ui/Hudhud';
import { Ring } from '@/ui/kit';

const STEPS: LineId[] = ['break.1', 'break.2', 'break.3'];

export function Break() {
  const [sec, setSec] = useState(0);
  const total = BREAK_LENGTH_SEC;
  const step = Math.min(STEPS.length - 1, Math.floor((sec / total) * STEPS.length));
  const over = sec >= total;

  useEffect(() => {
    const id = setInterval(() => setSec((s) => s + 1), E2E ? 30 : 1000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    if (!over) return void sfx('pop');
    sfx('ok');
    const id = setTimeout(toMap, E2E ? 50 : 1800);
    return () => clearTimeout(id);
  }, [step, over]);

  return (
    <div class="screen break" data-testid="break">
      <h2>{t('break.title')}</h2>
      <div class="break__bird">
        <Hudhud mood="happy" />
      </div>
      <p class="break__text" data-testid="say" key={over ? 'x' : step}>
        {t(over ? 'break.done' : STEPS[step]!)}
      </p>
      <Ring value={Math.min(sec, total)} total={total} size="5.5rem" color="var(--orange)" width={7}>
        <b style={{ font: '800 1.6rem var(--font-head)' }}>{Math.max(0, total - sec)}</b>
      </Ring>
    </div>
  );
}
