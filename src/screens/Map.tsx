/** Bilim orollari xaritasi: bosh ekran. */
import { useEffect, useRef, useState } from 'preact/hooks';
import { GAMES, TOTAL_STICKERS, gameMeta, type GameMeta } from '@/content/games';
import { t } from '@/content/lines.uz';
import { go } from '@/core/router';
import { guardKind, journey, journeyDone, nextJourneyGame, openGame } from '@/core/session';
import * as S from '@/core/state';
import { sfx } from '@/platform/audio';
import { tg } from '@/platform/telegram';
import { Hudhud } from '@/ui/Hudhud';
import { Btn, HintHand, Icon, Pic, picUrl } from '@/ui/kit';
import { tap } from '@/ui/tap';

const PER_PAGE = 6;
const PAGES = Math.ceil(GAMES.length / PER_PAGE);

export function MapScreen() {
  const prof = S.profile.value;
  const got = S.stickers.value;
  const list = journey.value;
  const done = journeyDone.value;
  const next = nextJourneyGame();
  const many = S.meta.value.profiles.length > 1;
  const [page, setPage] = useState(0);
  const pager = useRef<HTMLDivElement>(null);
  const playRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    tg.backButton(null);
  }, []);

  const toPage = (n: number) => {
    const el = pager.current;
    if (!el) return;
    const p = Math.max(0, Math.min(PAGES - 1, n));
    el.scrollTo({ left: p * el.clientWidth, behavior: 'smooth' });
    setPage(p);
    sfx('page');
  };

  const text = next ? t(done.length ? 'map.journeyNext' : 'map.journey') : t('map.journeyDone');

  return (
    <div class="screen map" style={{ '--map-bg': `url(${picUrl('im:g/bg-map.webp')})` }}>
      <div class="map__top">
        <button type="button" class="me" data-testid="me" {...tap(() => many && go({ name: 'who' }), { sound: many ? 'tap' : false })}>
          <span class="me__pic">{prof && <Pic id={prof.avatar} />}</span>
          <span class="me__name">{prof?.name}</span>
        </button>
        <div class="grow" />
        <button type="button" class="albumbtn" data-testid="album" {...tap(() => go({ name: 'album' }), { sound: 'open' })}>
          <Icon name="book" size="1.9rem" />
          <b>{got.size}</b>
          <span>/{TOTAL_STICKERS}</span>
        </button>
        <Btn round kind="white" size="sm" icon="lock" label="Ota-onalar uchun" onTap={() => go({ name: 'gate', then: 'parent' })} testid="lock" />
      </div>

      <div class="journey card">
        <div class="journey__bird">
          <Hudhud mood={next ? 'talk' : 'happy'} />
        </div>
        <div class="journey__mid">
          <div class="journey__text" data-testid="say">{guardKind.value === 'warn' ? t('time.warn') : text}</div>
          <div class="journey__steps">
            {list.map((g) => {
              const m = gameMeta(g);
              const ok = done.includes(g);
              return (
                <div class={`step ${ok ? 'is-done' : g === next ? 'is-next' : ''}`} style={{ '--g': m.color }}>
                  <Pic id={m.icon} />
                  {ok && <i>✓</i>}
                </div>
              );
            })}
          </div>
        </div>
        <div class="journey__play" ref={playRef}>
          {next ? (
            <Btn round icon="play" label="Oʻynash" onTap={() => openGame(next, true)} testid="journey-play" sound="open" />
          ) : (
            <div class="journey__star pop">
              <Icon name="star" size="3.4rem" />
            </div>
          )}
        </div>
      </div>

      <div
        class="isles"
        ref={pager}
        onScroll={(e) => {
          const el = e.currentTarget;
          const p = Math.round(el.scrollLeft / Math.max(1, el.clientWidth));
          if (p !== page) setPage(p);
        }}
      >
        {Array.from({ length: PAGES }, (_, pi) => (
          <div class="isles__page">
            {GAMES.slice(pi * PER_PAGE, (pi + 1) * PER_PAGE).map((g, i) => (
              <Isle g={g} have={S.stickerCount(g.key, got)} best={g.id === next} index={i} lazy={pi > 0} />
            ))}
          </div>
        ))}
      </div>

      <div class="pager">
        <Btn round kind="white" icon="left" label="Oldingi orollar" disabled={page === 0} onTap={() => toPage(page - 1)} sound={false} testid="page-prev" />
        <div class="pager__dots">
          {Array.from({ length: PAGES }, (_, i) => (
            <i class={i === page ? 'is-on' : ''} />
          ))}
        </div>
        <Btn round kind="white" icon="right" label="Keyingi orollar" disabled={page === PAGES - 1} onTap={() => toPage(page + 1)} sound={false} testid="page-next" />
      </div>

      <HintHand from={() => (next ? playRef.current?.firstElementChild : null)} delay={5000} show={!!next && done.length === 0} />
    </div>
  );
}

function Isle(p: { g: GameMeta; have: number; best: boolean; index: number; lazy: boolean }) {
  const { g } = p;
  const full = p.have >= g.stickers;
  // Rasm yuklanguncha (yoki yuklanmasa) oddiy vektor orol ko'rinib turadi
  const [art, setArt] = useState<'wait' | 'ok' | 'fail'>('wait');
  return (
    <button
      type="button"
      class={`isle ${p.best ? 'is-best' : ''}`}
      style={{ '--g': g.color, '--gd': g.dark, '--i': p.index }}
      data-testid={`isle-${g.id}`}
      {...tap(() => openGame(g.id, false), { sound: 'open' })}
    >
      <span class={`isle__art is-${art}`}>
        {art !== 'ok' && (
          <span class="isle__stub">
            <svg viewBox="0 0 160 112" class="isle__land" aria-hidden="true">
              <ellipse cx="80" cy="92" rx="76" ry="17" fill="#fff" opacity=".55" />
              <ellipse cx="80" cy="88" rx="64" ry="15" fill="#F8DFA9" />
              <path d="M22 86c0-26 26-42 58-42s58 16 58 42c0 5-26 9-58 9s-58-4-58-9z" fill="var(--g)" />
              <path d="M34 74c6-14 24-22 46-22" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35" />
            </svg>
            <span class="isle__icon">
              <Pic id={g.icon} />
            </span>
          </span>
        )}
        {art !== 'fail' && (
          <img
            class="isle__img"
            src={picUrl(`im:g/isle-${g.id}.webp`)}
            alt=""
            draggable={false}
            decoding="async"
            loading={p.lazy ? 'lazy' : 'eager'}
            onLoad={() => setArt('ok')}
            onError={() => setArt('fail')}
          />
        )}
      </span>
      <span class="isle__label">
        <b>{g.short}</b>
        <span class={`isle__count ${full ? 'is-full' : ''}`}>
          <Icon name="star" size="0.95rem" />
          {p.have}/{g.stickers}
        </span>
      </span>
    </button>
  );
}
