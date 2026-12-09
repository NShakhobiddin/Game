/** Vaqtinchalik o'rin: o'yin hali qo'shilmagan. */
import { useEffect } from 'preact/hooks';
import { mark } from '@/platform/env';
import { useGame } from './game';
import { Btn, Pic } from './kit';

export function Soon() {
  const g = useGame();
  useEffect(() => {
    g.say('loading');
  }, []);
  return (
    <div class="center col" style={{ height: '100%', gap: '1.5rem' }}>
      <div class="float" style={{ width: '10rem' }}>
        <Pic id={g.meta.icon} />
      </div>
      <div data-right={mark(true)}>
        <Btn icon="check" kind="green" onTap={() => g.finish()} testid="soon-finish" label="Tayyor" />
      </div>
    </div>
  );
}
