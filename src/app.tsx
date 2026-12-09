import { useEffect } from 'preact/hooks';
import { route, go } from '@/core/router';
import { enterProfile, nextJourneyGame, openGame, startSession, toMap } from '@/core/session';
import * as S from '@/core/state';
import { loadVoiceManifest, setSoundOn } from '@/platform/audio';
import { BASE } from '@/platform/env';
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
  const list = S.meta.value.profiles;
  if (!list.length) go({ name: 'welcome' });
  else if (list.length === 1) enterProfile(list[0]!.id);
  else go({ name: 'who' });
}

export function App() {
  useEffect(() => {
    void boot();
  }, []);
  const r = route.value;
  return (
    <div class="stage" data-route={r.name}>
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
