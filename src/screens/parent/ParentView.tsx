/** Ota-ona oynasi: hisobot va sozlamalar. Kattalar uchun: tinch uslub, oddiy matn. */
import { useEffect, useMemo, useState } from 'preact/hooks';
import { AVATARS, GAMES, SKILL_TITLES, gameMeta, type GameId } from '@/content/games';
import { PARENT_TIPS } from '@/content/parent-tips';
import { loadAllStickers, type Sticker } from '@/content/stickers';
import { dateLabel, dayIndex, weekdayShort } from '@/core/days';
import { go } from '@/core/router';
import { toMap } from '@/core/session';
import * as S from '@/core/state';
import { interestScores, playedGames, recentStickers, skillScores, totalSeconds, weekSummary } from '@/core/stats';
import { MAX_PROFILES } from '@/core/types';
import { canSpeak, setSoundOn } from '@/platform/audio';
import { APP_LINK, BASE } from '@/platform/env';
import { tg } from '@/platform/telegram';
import { Btn, Icon, Modal, Pic } from '@/ui/kit';
import { tap } from '@/ui/tap';
import { StickerCard } from '../Album';
import { LIMITS, limitLabel } from '../Setup';
import './parent.css';

const BEDTIMES = ['19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];

export function ParentView() {
  const profiles = S.meta.value.profiles;
  const [pid, setPid] = useState<string>(S.meta.value.active ?? profiles[0]?.id ?? '');
  const [tab, setTab] = useState<'report' | 'settings'>('report');
  const [cards, setCards] = useState<Map<string, Sticker>>(new Map());
  const [, force] = useState(0);
  const refresh = () => force((n) => n + 1);
  const prof = profiles.find((p) => p.id === pid) ?? profiles[0];

  const exit = () => (S.profile.value ? toMap() : go({ name: 'who' }));

  useEffect(() => {
    void loadAllStickers().then(setCards);
    tg.backButton(exit);
    return () => tg.backButton(null);
  }, []);

  if (!prof) {
    return (
      <div class="screen parent">
        <div class="parent__head">
          <h2>Ota-ona oynasi</h2>
        </div>
        <div class="parent__body">
          <Btn wide onTap={() => go({ name: 'setup', first: true })}>Profil yaratish</Btn>
        </div>
      </div>
    );
  }

  return (
    <div class="screen parent" data-testid="parent">
      <div class="parent__head">
        <Btn round kind="white" size="sm" icon="back" label="Chiqish" onTap={exit} testid="parent-exit" />
        <h2>Ota-ona oynasi</h2>
      </div>
      {profiles.length > 1 && (
        <div class="ptabs">
          {profiles.map((p) => (
            <button type="button" class={`ptab ${p.id === prof.id ? 'is-on' : ''}`} {...tap(() => setPid(p.id))}>
              <Pic id={p.avatar} size="1.7rem" />
              {p.name}, {p.age}
            </button>
          ))}
        </div>
      )}
      <div class="seg">
        <button type="button" class={tab === 'report' ? 'is-on' : ''} data-testid="tab-report" {...tap(() => setTab('report'))}>
          Hisobot
        </button>
        <button type="button" class={tab === 'settings' ? 'is-on' : ''} data-testid="tab-settings" {...tap(() => setTab('settings'))}>
          Sozlamalar
        </button>
      </div>
      <div class="parent__body scroll" key={`${prof.id}-${tab}`}>
        {tab === 'report' ? <Report pid={prof.id} name={prof.name} cards={cards} refresh={refresh} /> : <Settings pid={prof.id} refresh={refresh} />}
      </div>
    </div>
  );
}

/* ---------- Hisobot ---------- */

function Report(p: { pid: string; name: string; cards: Map<string, Sticker>; refresh: () => void }) {
  const today = dayIndex();
  const days = S.loadDays(p.pid, 14);
  const st = S.readSettings(p.pid);
  const got = S.readStickers(p.pid);
  const d0 = days.get(today);
  const usedMin = Math.round(totalSeconds(d0) / 60);
  const limit = st.limitMin ? st.limitMin + (d0?.x ?? 0) : 0;
  const week = weekSummary(days, today);
  const maxBar = Math.max(10, ...week.bars.map((b) => b.min));
  const interest = interestScores(days, today, S.readInterests(p.pid)).filter((r) => r.score > 0);
  const top = interest.slice(0, 5);
  const skills = skillScores(days, today);
  const strong = skills.filter((s) => s.strong);
  const practice = skills.filter((s) => s.practice);
  const recent = recentStickers(got, 9);
  const q = S.readQuestions(p.pid);
  const ask = recent.map((r) => p.cards.get(r.id)).find((c) => c && !q.done.includes(c.id));
  const [showA, setShowA] = useState(false);
  const [open, setOpen] = useState<Sticker | null>(null);
  const tipGame: GameId = top[0]?.game ?? 'rocket';
  const goal = st.goal && st.goal.until >= today ? st.goal : null;
  const [pickGoal, setPickGoal] = useState(false);
  const played = playedGames(d0);

  return (
    <>
      <section class="pcard" data-testid="p-today">
        <h3>Bugun</h3>
        <div class="pbig">
          <b>{usedMin}</b> daqiqa{limit ? ` / ${limit}` : ''}
        </div>
        {limit > 0 && (
          <div class="pbar">
            <i style={{ width: `${Math.min(100, (usedMin / limit) * 100)}%` }} />
          </div>
        )}
        {played.length > 0 ? (
          <div class="picons">
            {played.map((g) => (
              <span title={gameMeta(g).title}>
                <Pic id={gameMeta(g).icon} size="2.2rem" />
              </span>
            ))}
          </div>
        ) : (
          <p class="pmuted">Bugun hali oʻynamadi.</p>
        )}
      </section>

      <section class="pcard" data-testid="p-week">
        <h3>Shu hafta</h3>
        <div class="chart">
          {week.bars.map((b) => (
            <div class="chart__col">
              <span class="chart__val">{b.min || ''}</span>
              <div class="chart__bar" style={{ height: `${Math.max(3, (b.min / maxBar) * 100)}%`, opacity: b.min ? 1 : 0.25 }} />
              <span class={`chart__day ${b.day === today ? 'is-today' : ''}`}>{weekdayShort(b.day)}</span>
            </div>
          ))}
        </div>
        <div class="pstats">
          <div>
            <b>{week.activeDays}</b>
            <span>faol kun</span>
          </div>
          <div>
            <b>{week.totalMin}</b>
            <span>daqiqa jami</span>
          </div>
          <div>
            <b>{week.avgSessionMin}</b>
            <span>daq. oʻrtacha seans</span>
          </div>
          <div>
            <b>{week.newStickers}</b>
            <span>yangi karta</span>
          </div>
        </div>
      </section>

      <section class="pcard" data-testid="p-interest">
        <h3>Qiziqish xaritasi</h3>
        {top.length ? (
          <>
            <p class="plead">
              Eng koʻp qiziqadi: <b>{gameMeta(top[0]!.game).island}</b>
            </p>
            {top.map((r) => {
              const m = gameMeta(r.game);
              return (
                <div class="irow">
                  <Pic id={m.icon} size="1.9rem" />
                  <span class="irow__name">{m.short}</span>
                  <div class="irow__bar">
                    <i style={{ width: `${Math.max(4, r.pct)}%`, background: m.color }} />
                  </div>
                  <span class="irow__pct">{r.pct}%</span>
                </div>
              );
            })}
            <p class="pmuted">Oxirgi 14 kun: bola oʻzi tanlab kirgan, qayta oʻynagan va koʻproq vaqt oʻtkazgan orollar.</p>
          </>
        ) : (
          <p class="pmuted">Hali maʼlumot kam. Bir necha kun oʻynagach, bolangiz nimaga koʻproq qiziqishi shu yerda koʻrinadi.</p>
        )}
      </section>

      <section class="pcard" data-testid="p-skills">
        <h3>Koʻnikmalar</h3>
        {skills.map((s) => (
          <div class="srow">
            <span class="srow__name">{SKILL_TITLES[s.skill]}</span>
            {s.score ? (
              <span class="srow__dots">
                {[1, 2, 3, 4, 5].map((i) => (
                  <i class={i <= s.score ? 'is-on' : ''} />
                ))}
              </span>
            ) : (
              <span class="srow__none">hali maʼlumot kam</span>
            )}
          </div>
        ))}
        {strong.length > 0 && (
          <p class="pnote pnote--good">
            <b>Kuchli tomonlari:</b> {strong.map((s) => SKILL_TITLES[s.skill].toLowerCase()).join(', ')}.
          </p>
        )}
        {practice.length > 0 && (
          <p class="pnote">
            <b>Birga mashq qiling:</b> {practice.map((s) => SKILL_TITLES[s.skill].toLowerCase()).join(', ')}. Bu oʻyinlarni bolangiz bilan birga oʻynab koʻring.
          </p>
        )}
        <p class="pmuted">Ball bolaning birinchi urinishda toʻgʻri topgan javoblari ulushiga qarab qoʻyiladi. Bu baho emas, yoʻnalish.</p>
      </section>

      <section class="pcard" data-testid="p-learned">
        <h3>Nimalarni oʻrgandi</h3>
        {recent.length ? (
          <div class="learned">
            {recent.map((r) => {
              const c = p.cards.get(r.id);
              if (!c) return null;
              return (
                <button type="button" class="learned__item" {...tap(() => setOpen(c))}>
                  <Pic id={c.pic} size="2.6rem" />
                  <span>
                    <b>{c.title}</b>
                    <small>{dateLabel(r.day, today)}</small>
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <p class="pmuted">Birinchi bilim kartalari oʻyindan keyin shu yerda paydo boʻladi.</p>
        )}
      </section>

      {ask && (
        <section class="pcard pcard--accent" data-testid="p-question">
          <h3>Kechki savol</h3>
          <p class="plead">{ask.q}</p>
          {showA ? (
            <p class="panswer" data-testid="p-answer">{ask.a}</p>
          ) : (
            <button type="button" class="plink" data-testid="p-show" {...tap(() => setShowA(true))}>
              Javobni koʻrsatish
            </button>
          )}
          <Btn
            size="sm"
            kind="green"
            icon="check"
            onTap={() => {
              S.markQuestionDone(p.pid, ask.id);
              setShowA(false);
              p.refresh();
            }}
            testid="p-asked"
          >
            Soʻradim
          </Btn>
          <p class="pmuted">Bola oʻrganganini oʻz soʻzi bilan aytib bersa, bilim yaxshiroq eslab qolinadi.</p>
        </section>
      )}

      <section class="pcard" data-testid="p-tips">
        <h3>Real hayotda</h3>
        <p class="pmuted">{gameMeta(tipGame).island} mavzusini ekrandan tashqarida davom ettiring:</p>
        <ul class="ptips">
          {PARENT_TIPS[tipGame].map((t) => (
            <li>{t}</li>
          ))}
        </ul>
      </section>

      <section class="pcard" data-testid="p-goal">
        <h3>Hafta maqsadi</h3>
        {goal ? (
          <>
            <div class="goal">
              <Pic id={gameMeta(goal.game).icon} size="2.6rem" />
              <span>
                <b>{gameMeta(goal.game).island}</b>
                <small>Yana {goal.until - today + 1} kun «Bugungi sayohat»da birinchi oʻrinda turadi</small>
              </span>
            </div>
            <button
              type="button"
              class="plink"
              {...tap(() => {
                S.saveSettings({ goal: null }, p.pid);
                p.refresh();
              })}
            >
              Maqsadni bekor qilish
            </button>
          </>
        ) : (
          <>
            <p class="pmuted">Bir orolni tanlang: u 7 kun davomida «Bugungi sayohat»da birinchi boʻlib chiqadi.</p>
            <Btn size="sm" kind="white" onTap={() => setPickGoal(true)} testid="p-goal-pick">
              Orol tanlash
            </Btn>
          </>
        )}
      </section>

      <section class="pcard" data-testid="p-share">
        <h3>Ulashish</h3>
        <p class="pmuted">Yaqinlaringizga bolangizning yutugʻi haqida yozing.</p>
        <Btn
          size="sm"
          kind="sea"
          icon="share"
          onTap={() =>
            tg.share(
              week.newStickers
                ? `Bu hafta ${p.name} «Hudhud» ilovasida ${week.newStickers} ta yangi narsa oʻrgandi!`
                : `${p.name} «Hudhud» ilovasida bilim orollarini kashf qilmoqda!`,
              APP_LINK,
            )
          }
        >
          Telegramda ulashish
        </Btn>
      </section>

      {open && <StickerCard s={open} parent onClose={() => setOpen(null)} />}
      {pickGoal && (
        <Modal onClose={() => setPickGoal(false)}>
          <h3 class="pmodal__title">Qaysi orol?</h3>
          <div class="goalgrid">
            {GAMES.map((g) => (
              <button
                type="button"
                data-testid={`goal-${g.id}`}
                {...tap(() => {
                  S.saveSettings({ goal: { game: g.id, until: today + 6 } }, p.pid);
                  setPickGoal(false);
                  p.refresh();
                })}
              >
                <Pic id={g.icon} size="2.6rem" />
                <span>{g.short}</span>
              </button>
            ))}
          </div>
        </Modal>
      )}
    </>
  );
}

/* ---------- Sozlamalar ---------- */

function Settings(p: { pid: string; refresh: () => void }) {
  const prof = S.meta.value.profiles.find((x) => x.id === p.pid)!;
  const st = S.readSettings(p.pid);
  const [name, setName] = useState(prof.name);
  const [confirm, setConfirm] = useState<'profile' | 'all' | null>(null);
  const voices = useMemo(() => ({ en: canSpeak('en'), ru: canSpeak('ru') }), []);
  const set = (patch: Parameters<typeof S.saveSettings>[0]) => {
    S.saveSettings(patch, p.pid);
    p.refresh();
  };
  const cloud = S.cloudState.value;

  return (
    <>
      <section class="pcard">
        <h3>Profil</h3>
        <label class="field">
          <span>Ismi</span>
          <input
            class="input"
            type="text"
            maxLength={20}
            value={name}
            onInput={(e) => setName((e.target as HTMLInputElement).value)}
            onBlur={() => name.trim() && S.updateProfile(p.pid, { name })}
            enterkeyhint="done"
          />
        </label>
        <div class="field">
          <span>Yoshi</span>
          <div class="chips">
            {[4, 5, 6, 7, 8].map((a) => (
              <button type="button" class={`chip chip--big ${a === prof.age ? 'is-on' : ''}`} {...tap(() => S.updateProfile(p.pid, { age: a }))}>
                {a}
              </button>
            ))}
          </div>
        </div>
        <div class="field">
          <span>Qahramoni</span>
          <div class="avatars avatars--sm">
            {AVATARS.map((a) => (
              <button type="button" class={`avatar ${a === prof.avatar ? 'is-on' : ''}`} {...tap(() => S.updateProfile(p.pid, { avatar: a }))}>
                <Pic id={a} />
              </button>
            ))}
          </div>
        </div>
      </section>

      <section class="pcard">
        <h3>Vaqt nazorati</h3>
        <div class="field">
          <span>Kunlik oʻyin vaqti</span>
          <div class="chips">
            {LIMITS.map((m) => (
              <button type="button" class={`chip ${m === st.limitMin ? 'is-on' : ''}`} data-testid={`limit-${m}`} {...tap(() => set({ limitMin: m }))}>
                {limitLabel(m)}
              </button>
            ))}
          </div>
        </div>
        <div class="field">
          <span>Uxlash vaqti (shu soatdan ertalab 6:00 gacha ilova ochilmaydi)</span>
          <div class="chips">
            <button type="button" class={`chip ${!st.bedtime ? 'is-on' : ''}`} {...tap(() => set({ bedtime: null }))}>
              Oʻchiq
            </button>
            {BEDTIMES.map((b) => (
              <button type="button" class={`chip ${st.bedtime?.from === b ? 'is-on' : ''}`} {...tap(() => set({ bedtime: { from: b, to: '06:00' } }))}>
                {b}
              </button>
            ))}
          </div>
        </div>
        <Toggle label="Har 15 daqiqada harakat tanaffusi" on={st.breaks} onChange={(v) => set({ breaks: v })} />
      </section>

      <section class="pcard">
        <h3>Umumiy</h3>
        <Toggle
          label="Tovush"
          on={S.meta.value.sound}
          onChange={(v) => {
            S.setSound(v);
            setSoundOn(v);
          }}
        />
        {(!voices.en || !voices.ru) && (
          <p class="pmuted">
            Bu qurilmada {[!voices.en && 'inglizcha', !voices.ru && 'ruscha'].filter(Boolean).join(' va ')} ovoz topilmadi. «Salom, dunyo!» oʻyinida soʻzlar yozuv bilan
            koʻrsatiladi.
          </p>
        )}
        <p class="pmuted">
          {cloud === 'ok'
            ? 'Natijalar Telegram bulutida saqlanmoqda: boshqa qurilmada ham koʻrinadi.'
            : cloud === 'offline'
              ? 'Hozir bulutga ulanib boʻlmadi. Natijalar shu qurilmada saqlanmoqda va keyinroq yuboriladi.'
              : 'Natijalar faqat shu qurilmada saqlanmoqda. Telegram ichida ochsangiz, bulutda ham saqlanadi.'}
        </p>
        {S.meta.value.profiles.length < MAX_PROFILES && (
          <Btn size="sm" kind="white" icon="plus" onTap={() => go({ name: 'setup', first: false })} testid="add-profile">
            Yana bir bola qoʻshish
          </Btn>
        )}
        <a class="plink" href={`${BASE}privacy.html`} target="_blank" rel="noopener">
          Maxfiylik siyosati
        </a>
      </section>

      <section class="pcard">
        <h3>Maʼlumotlar</h3>
        <button type="button" class="plink plink--danger" data-testid="del-profile" {...tap(() => setConfirm('profile'))}>
          <Icon name="trash" size="1.2rem" /> «{prof.name}» profilini oʻchirish
        </button>
        <button type="button" class="plink plink--danger" data-testid="wipe" {...tap(() => setConfirm('all'))}>
          <Icon name="trash" size="1.2rem" /> Barcha maʼlumotlarni oʻchirish
        </button>
      </section>
      <p class="pver">Hudhud 1.0</p>

      {confirm && (
        <Modal onClose={() => setConfirm(null)}>
          <h3 class="pmodal__title">{confirm === 'all' ? 'Hammasi oʻchirilsinmi?' : `«${prof.name}» oʻchirilsinmi?`}</h3>
          <p class="pmuted" style={{ textAlign: 'center' }}>
            {confirm === 'all'
              ? 'Barcha profillar, kartalar va hisobotlar telefondan ham, Telegram bulutidan ham oʻchadi. Buni qaytarib boʻlmaydi.'
              : 'Bu profilning kartalari va hisoboti oʻchadi. Buni qaytarib boʻlmaydi.'}
          </p>
          <div class="pmodal__btns">
            <Btn size="sm" kind="white" onTap={() => setConfirm(null)}>
              Yoʻq
            </Btn>
            <Btn
              size="sm"
              testid="confirm-yes"
              onTap={() => {
                if (confirm === 'all') {
                  void S.wipeEverything().then(() => go({ name: 'welcome' }));
                } else {
                  S.deleteProfile(p.pid);
                  setConfirm(null);
                  if (!S.meta.value.profiles.length) go({ name: 'welcome' });
                  else p.refresh();
                }
              }}
            >
              Ha, oʻchirilsin
            </Btn>
          </div>
        </Modal>
      )}
    </>
  );
}

function Toggle(p: { label: string; on: boolean; onChange: (v: boolean) => void }) {
  return (
    <button type="button" class={`toggle ${p.on ? 'is-on' : ''}`} role="switch" aria-checked={p.on} {...tap(() => p.onChange(!p.on))}>
      <span>{p.label}</span>
      <i />
    </button>
  );
}
