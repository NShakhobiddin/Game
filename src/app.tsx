import { useEffect, useState } from 'preact/hooks';
import { route, go } from '@/core/router';
import { enterProfile, nextJourneyGame, openGame, startSession, toMap } from '@/core/session';
import * as S from '@/core/state';
import { loadVoiceManifest, setSoundOn } from '@/platform/audio';
import { BASE, E2E, QUERY } from '@/platform/env';
import { GAME_IDS, type GameId } from '@/content/games';
import type { Level } from '@/core/types';
import { tg } from '@/platform/telegram';
import { GameShell } from '@/ui/game';
import { Hudhud } from '@/ui/Hudhud';
import { Album } from '@/screens/Album';
import { Break } from '@/screens/Break';
import { Gate } from '@/screens/Gate';
import { Interests } from '@/screens/Interests';
import { MapScreen } from '@/screens/Map';
import { Parent } from '@/screens/Parent';
import { Setup } from '@/screens/Setup';
import { Sleep } from '@/screens/Sleep';
import { Welcome } from '@/screens/Welcome';
import { Who } from '@/screens/Who';

async function boot(): Promise<void> {
  await tg.init();
  await S.bootState();
  setSoundOn(S.meta.value.sound);
  void loadVoiceManifest(BASE);
  startSession();
  tg.settingsButton(() => {
    if (S.meta.value.profiles.length && route.value.name !== 'parent') go({ name: 'gate', then: 'parent' });
  });
  if (demoStart()) return;
  const list = S.meta.value.profiles;
  if (!list.length) go({ name: 'welcome' });
  else if (list.length === 1) enterProfile(list[0]!.id);
  else go({ name: 'who' });
}

/**
 * Sinov uchun tezkor kirish: ?demo=<yosh>&game=<o'yin>&lvl=<0..2>&st=<kartalar>&screen=<sleep|bedtime|done|break|who>.
 * Profil yaratadi (bo'lmasa) va o'yinni to'g'ridan-to'g'ri ochadi. Avtomatik sinovlar shundan foydalanadi.
 */
function demoStart(): boolean {
  if (!QUERY.has('demo')) return false;
  if (!S.meta.value.profiles.length) {
    const age = Math.min(8, Math.max(4, Number(QUERY.get('demo')) || 5));
    S.createProfile({ name: 'Sinov', age, avatar: 'fe:lion' }, 0);
    S.saveInterests([], []);
  }
  const first = S.meta.value.profiles[0];
  if (!first) return false;
  enterProfile(first.id);
  for (const id of (QUERY.get('st') ?? '').split(',').filter(Boolean)) S.award(id);
  const screen = QUERY.get('screen');
  if (screen === 'sleep' || screen === 'bedtime' || screen === 'done') go({ name: 'sleep', why: screen === 'sleep' ? 'limit' : screen });
  else if (screen === 'break') go({ name: 'break' });
  else if (screen === 'who') go({ name: 'who' });
  const game = QUERY.get('game') as GameId | null;
  if (game && (GAME_IDS as readonly string[]).includes(game)) {
    const lvl = QUERY.get('lvl');
    if (lvl !== null) S.setGameState(game, { ...S.gameState(game), lvl: Math.min(2, Math.max(0, Number(lvl) || 0)) as Level });
    openGame(game, false);
  }
  return true;
}

export function App() {
  useEffect(() => {
    void boot();
  }, []);
  const r = route.value;
  const [settling, setSettling] = useState(false);
  useEffect(() => {
    setSettling(true);
    const t = setTimeout(() => setSettling(false), E2E ? 0 : 350);
    return () => clearTimeout(t);
  }, [r.name]);
  return (
    <div class={`stage ${settling ? 'is-settling' : ''}`} data-route={r.name}>
      <Screen />
      {!tg.inTelegram && r.name === 'welcome' && <div class="tg-note">Telegram ichida ochsangiz, natijalar bulutda saqlanadi</div>}
      <div class="landscape-note">
        <Hudhud size="120px" />
        Telefonni tik holatga buring
      </div>
    </div>
  );
}

function Screen() {
  const r = route.value;
  switch (r.name) {
    case 'boot':
      return (
        <div class="screen center" style={{ background: 'var(--sea)' }}>
          <Hudhud size="11rem" class="float" />
        </div>
      );
    case 'welcome':
      return <Welcome />;
    case 'setup':
      return <Setup first={r.first} />;
    case 'interests':
      return <Interests />;
    case 'who':
      return <Who />;
    case 'map':
      return <MapScreen />;
    case 'game':
      return (
        <GameShell
          key={r.id}
          id={r.id}
          journey={r.journey}
          onExit={toMap}
          onNext={
            r.journey
              ? () => {
                  const next = nextJourneyGame();
                  if (next) openGame(next, true);
                  else go({ name: 'sleep', why: 'done' });
                }
              : undefined
          }
        />
      );
    case 'album':
      return <Album game={r.game} sticker={r.sticker} />;
    case 'sleep':
      return <Sleep why={r.why} />;
    case 'break':
      return <Break />;
    case 'gate':
      return <Gate then={r.then} />;
    case 'parent':
      return <Parent />;
  }
}
