/**
 * Raketa ustaxonasi: yig'ish -> teskari sanash -> manzil tanlash -> uchish -> qo'nish -> sayyorada sakrash.
 * Qiyin bosqichda (kamida 4 ta manzil ochilgach) oxirida viktorina bo'ladi.
 */
import { useState } from 'preact/hooks';
import { useBackdrop, useGame, type GameDef } from '@/ui/game';
import { Assemble } from './Assemble';
import { Countdown } from './Countdown';
import { DESTS, stickerOf, type Dest } from './data';
import { Fly, Landing, PickDest } from './Flight';
import { lines } from './lines';
import { Planet, SunView } from './Planet';
import { Quiz } from './Quiz';
import './rocket.css';

type Phase = 'asm' | 'count' | 'pick' | 'fly' | 'land' | 'planet' | 'quiz';

function Game() {
  const g = useGame();
  const [phase, setPhase] = useState<Phase>('asm');
  const [dest, setDest] = useState<Dest | null>(null);
  useBackdrop(phase === 'asm' ? null : phase === 'count' ? 'bg-rocket-pad' : 'bg-space');

  const afterPlanet = () => {
    const opened = DESTS.filter((d) => g.has(stickerOf(d.id))).length;
    if (g.level === 2 && opened >= 4) setPhase('quiz');
    else g.finish();
  };

  switch (phase) {
    case 'asm':
      return <Assemble onDone={() => setPhase('count')} />;
    case 'count':
      return <Countdown onDone={() => setPhase('pick')} />;
    case 'pick':
      return (
        <PickDest
          onPick={(d) => {
            setDest(d);
            setPhase('fly');
          }}
        />
      );
    case 'fly':
      return <Fly dest={dest!} onDone={() => setPhase(dest!.id === 'quyosh' ? 'planet' : 'land')} />;
    case 'land':
      return <Landing dest={dest!} onDone={() => setPhase('planet')} />;
    case 'planet':
      return dest!.id === 'quyosh' ? <SunView onDone={afterPlanet} /> : <Planet dest={dest!} onDone={afterPlanet} />;
    case 'quiz':
      return <Quiz onDone={() => g.finish()} />;
  }
}

const def: GameDef = { lines, Game };
export default def;
