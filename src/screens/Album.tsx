/** "Mening ensiklopediyam": yig'ilgan bilim kartalari. */
import { useEffect, useState } from 'preact/hooks';
import { GAMES, TOTAL_STICKERS, gameMeta, type GameId } from '@/content/games';
import { t } from '@/content/lines.uz';
import { loadStickers, type Sticker } from '@/content/stickers';
import { openGame, toMap } from '@/core/session';
import * as S from '@/core/state';
import { sfx } from '@/platform/audio';
import { tg } from '@/platform/telegram';
import { Btn, Icon, Modal, Pic } from '@/ui/kit';
import { tap } from '@/ui/tap';
import './album.css';

export function Album(p: { game?: GameId; sticker?: string }) {
  const [idx, setIdx] = useState(() => Math.max(0, GAMES.findIndex((g) => g.id === p.game)));
  const [list, setList] = useState<Sticker[]>([]);
  const [open, setOpen] = useState<Sticker | null>(null);
  const g = GAMES[idx]!;
  const got = S.stickers.value;
  const have = S.stickerCount(g.key, got);

  useEffect(() => {
    tg.backButton(toMap);
    return () => tg.backButton(null);
  }, []);

  useEffect(() => {
    let alive = true;
    setList([]);
    void loadStickers(g.id).then((l) => {
      if (!alive) return;
      setList(l);
      if (p.sticker && g.id === p.game) setOpen(l.find((s) => s.id === p.sticker && got.has(s.id)) ?? null);
    });
    return () => {
      alive = false;
    };
  }, [g.id]);

  const step = (d: number) => {
    sfx('page');
    setIdx((i) => (i + d + GAMES.length) % GAMES.length);
  };

  return (
    <div class="screen album" style={{ '--g': g.color, '--gd': g.dark }}>
      <div class="album__top">
        <Btn round kind="white" icon="home" label="Xarita" onTap={toMap} testid="home" />
        <h2>{t('album.title')}</h2>
        <div class="album__total">
          <Icon name="star" size="1.1rem" />
          {got.size}/{TOTAL_STICKERS}
        </div>
      </div>

      <div class="album__isle">
        <Btn round kind="white" icon="left" label="Oldingi orol" onTap={() => step(-1)} sound={false} testid="album-prev" />
        <div class="album__name" key={g.id}>
          <span class="album__icon">
            <Pic id={g.icon} />
          </span>
          <b>{g.island}</b>
          <span>
            {have}/{g.stickers}
          </span>
        </div>
        <Btn round kind="white" icon="right" label="Keyingi orol" onTap={() => step(1)} sound={false} testid="album-next" />
      </div>

      <div class={`album__grid album__grid--${g.stickers > 12 ? 4 : 3}`} key={g.id}>
        {list.map((s) => {
          const ok = got.has(s.id);
          return (
            <button
              type="button"
              class={`stk ${ok ? 'is-got' : ''}`}
              data-testid={`stk-${s.id}`}
              {...tap(() => ok && setOpen(s), { sound: ok ? 'pop' : 'no' })}
            >
              <span class="stk__pic">
                <Pic id={s.pic} />
              </span>
              <span class="stk__name">{ok ? s.title : '?'}</span>
            </button>
          );
        })}
      </div>

      {open && <StickerCard s={open} onClose={() => setOpen(null)} />}
    </div>
  );
}

export function StickerCard(p: { s: Sticker; onClose: () => void; parent?: boolean }) {
  const { s } = p;
  const bridge = s.bridge ? gameMeta(s.bridge) : null;
  return (
    <Modal onClose={p.onClose} class="kcard">
      <div class="kcard__pic pop">
        <Pic id={s.pic} />
      </div>
      <h3 data-testid="card-title">{s.title}</h3>
      <p class="kcard__fact">{s.fact}</p>
      {s.more && (
        <div class="kcard__more">
          <b>{t('card.did')}</b>
          <p>{s.more}</p>
        </div>
      )}
      {p.parent && (
        <div class="kcard__more kcard__more--q">
          <b>Soʻrab koʻring</b>
          <p>{s.q}</p>
          <p class="kcard__a">Javob: {s.a}</p>
        </div>
      )}
      <div class="kcard__btns">
        {bridge && !p.parent && (
          <button type="button" class="kcard__bridge" style={{ '--g': bridge.color }} {...tap(() => openGame(bridge.id, false), { sound: 'open' })}>
            <Pic id={bridge.icon} size="2.6rem" />
            <span>{t('card.bridge')}</span>
            <Icon name="next" size="1.4rem" />
          </button>
        )}
        <Btn round kind="green" icon="check" label="Yopish" onTap={p.onClose} testid="card-close" />
      </div>
    </Modal>
  );
}
