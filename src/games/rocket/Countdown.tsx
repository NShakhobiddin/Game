/** 2-bosqich: teskari sanash va uchish. */
import { useEffect, useMemo, useState } from 'preact/hooks';
import { noise, sfx } from '@/platform/audio';
import { later } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { useGame } from '@/ui/game';
import { TapOrder, type Opt } from '@/ui/mech';
import { PART_SETS, RocketArt } from './art';

export function Countdown(p: { onDone: () => void }) {
  const g = useGame();
  const from = g.level === 0 ? 5 : 10;
  const items = useMemo<Opt[]>(() => Array.from({ length: from }, (_, i) => ({ id: `n${from - i}`, label: String(from - i) })), [from]);
  const [shown, setShown] = useState<number | null>(null);
  const [go, setGo] = useState(false);

  useEffect(() => {
    g.progress(1, 5);
    g.say(g.level === 0 ? 'cnt.easy' : g.level === 1 ? 'cnt.mid' : 'cnt.hard');
  }, []);

  const launch = () => {
    setGo(true);
    sfx('whoosh');
    noise({ dur: 1.8, gain: 0.25, freq: 300, to: 900 });
    haptic('heavy');
    g.say('cnt.go', undefined, 'happy');
    later(p.onDone, 2100);
  };

  return (
    <div class={`rk rk--pad ${go ? 'is-go' : ''}`}>
      <div class="rk-pad__sky">
        <div class="rk-pad__cloud rk-pad__cloud--1" />
        <div class="rk-pad__cloud rk-pad__cloud--2" />
        <div class="rk-pad__num" key={shown ?? 'x'}>{shown ?? ''}</div>
        <div class="rk-pad__rocket">
          <RocketArt parts={PART_SETS[g.level]} flame={go} />
        </div>
        <div class="rk-pad__ground" />
      </div>
      <div class="rk-pad__keys" style={{ height: from === 5 ? '15.5rem' : '17.5rem' }}>
        {!go && (
          <TapOrder
            class="rk-count"
            items={items}
            skill="sanash"
            noTrack
            keepOrder={g.level < 2}
            alwaysGlow={g.level === 0}
            praise={false}
            cols={from === 5 ? 3 : 4}
            onStep={(o) => setShown(Number(o.label))}
            onDone={launch}
          />
        )}
      </div>
    </div>
  );
}
