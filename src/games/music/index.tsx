/** Cholg'ular orkestri: erkin orkestr, tovushidan top, doira ritmi, cholg'ular oilasi. */
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { sfx } from '@/platform/audio';
import { later, mark } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { ModeMenu, useBackdrop, useGame, type GameDef, type ModeDef } from '@/ui/game';
import { Btn, HintHand, Icon, Pic } from '@/ui/kit';
import { awardUpTo, Choices, Sorter, useSteps } from '@/ui/mech';
import { tap } from '@/ui/tap';
import { cardOf, FAMILIES, familyRound, guessRound, instr, INSTRS, makePattern, RHYTHM_LENS } from './data';
import { lines } from './lines';
import { doiraHit, playNext, playPhrase, type Beat, type InstrId } from './synth';
import './music.css';

const MODES: ModeDef[] = [
  { id: 'free', title: 'Erkin orkestr', icon: 'fe:musical-notes' },
  { id: 'guess', title: 'Tovushidan top', icon: 'fe:ear' },
  { id: 'rhythm', title: 'Doira ritmi', icon: 'im:g/mu-doira.webp' },
  { id: 'family', title: 'Cholgʻular oilasi', icon: 'fe:violin', minLevel: 2 },
];

/** Komponent o'chirilganda bekor bo'ladigan kutishlar (sinovda tezlashadi). */
function useAfter(): (fn: () => void, ms: number) => void {
  const ids = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => ids.current.forEach(clearTimeout), []);
  return (fn, ms) => {
    ids.current.push(later(fn, ms));
  };
}

/* ---------- Erkin orkestr ---------- */

const NEED = 6;

function Free() {
  const g = useGame();
  const after = useAfter();
  const [seen, setSeen] = useState<string[]>([]);
  const [taps, setTaps] = useState(0);
  const [live, setLive] = useState<Record<string, number>>({});
  const [done, setDone] = useState(false);
  useEffect(() => {
    g.say('fr.intro');
    g.progress(0, NEED);
  }, []);
  const hit = (id: InstrId) => {
    if (done) return;
    haptic('tap');
    const first = !seen.includes(id);
    if (first) {
      setSeen([...seen, id]);
      playPhrase(id);
      g.say(`i.${id}`);
      g.progress(Math.min(seen.length + 1, NEED), NEED);
    } else playNext(id);
    setTaps(taps + 1);
    const n = (live[id] ?? 0) + 1;
    setLive({ ...live, [id]: n });
    after(() => setLive((l) => (l[id] === n ? { ...l, [id]: 0 } : l)), first ? 1900 : 520);
  };
  const ready = seen.length >= NEED;
  const nextNew = INSTRS.find((i) => !seen.includes(i.id));
  return (
    <div class="mu-free">
      <div class="mu-pads">
        {INSTRS.map((i) => (
          <button
            key={i.id}
            type="button"
            class={`mu-pad ${live[i.id] ? 'is-live' : ''} ${seen.includes(i.id) ? 'is-seen' : ''}`}
            data-instr={i.id}
            data-right={mark(!ready && i.id === nextNew?.id)}
            {...tap(() => hit(i.id), { sound: false, haptic: false })}
          >
            <Pic id={i.pic} />
            <b>{i.name}</b>
            {live[i.id] ? (
              <i key={live[i.id]} class="mu-note">
                ♪
              </i>
            ) : null}
          </button>
        ))}
      </div>
      {ready && (
        <div class="mu-free__done pop" data-right={mark(!done)}>
          <Btn
            kind="green"
            icon="check"
            testid="free-done"
            disabled={done}
            onTap={() => {
              setDone(true);
              awardUpTo(g, seen.map(cardOf), 2);
              g.say('fr.done', undefined, 'happy');
              later(() => g.finish(), 1800);
            }}
          >
            Tayyor
          </Btn>
        </div>
      )}
    </div>
  );
}

/* ---------- Tovushidan top ---------- */

function Guess() {
  const g = useGame();
  const after = useAfter();
  const quiz = useMemo(() => guessRound(g.level), []);
  const [ok] = useState<string[]>([]);
  const [playing, setPlaying] = useState(0);
  const s = useSteps(quiz.length, () => {
    awardUpTo(g, ok.length ? ok : [cardOf(quiz[0]!.answer.id)], 2);
    g.say('gu.done', undefined, 'happy');
    later(() => g.finish(), 2000);
  });
  const q = quiz[s.at]!;
  const play = () => {
    const n = playing + 1;
    const dur = playPhrase(q.answer.id);
    setPlaying(n);
    after(() => setPlaying((p) => (p === n ? 0 : p)), dur * 1000);
  };
  useEffect(() => {
    g.say('gu.ask', undefined, 'think');
    const t = later(play, 600);
    return () => clearTimeout(t);
  }, [s.at]);
  return (
    <div class="mu-wrap" key={s.at}>
      <button type="button" class={`mu-player ${playing ? 'is-on' : ''}`} data-testid="mu-play" {...tap(play, { sound: false })}>
        <span class="mu-player__ico">
          <Pic id={'fe:speaker-high-volume'} />
        </span>
        <span class="mu-player__bars">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <i key={i} style={{ animationDelay: `${(i * 0.13) % 0.5}s` }} />
          ))}
        </span>
      </button>
      <Choices
        opts={q.options.map((o) => ({ id: o.id, pic: o.pic, label: o.name }))}
        answer={q.answer.id}
        skill="diqqat"
        cols={q.options.length === 3 ? 3 : 2}
        small={q.options.length === 4}
        pause={1700}
        onPick={(id, right) => {
          g.say(right ? 'gu.ok' : 'gu.no', { n: instr(id).name }, right ? 'happy' : 'think');
          if (!right) after(play, 1300);
          return false;
        }}
        onDone={(first) => {
          if (first) ok.push(cardOf(q.answer.id));
          s.next();
        }}
      />
    </div>
  );
}

/* ---------- Doira ritmi ---------- */

const GAP = 620;

function Rhythm() {
  const g = useGame();
  const after = useAfter();
  const patterns = useMemo(() => RHYTHM_LENS[g.level]!.map((n) => makePattern(n)), []);
  const [round, setRound] = useState(0);
  const [state, setState] = useState<'demo' | 'play' | 'ok'>('demo');
  const [lit, setLit] = useState<{ b: Beat; n: number } | null>(null);
  const [shown, setShown] = useState(0);
  const [pos, setPos] = useState(0);
  const [fails, setFails] = useState(0);
  const flash = useRef(0);
  const host = useRef<HTMLDivElement>(null);
  const pat = patterns[round]!;

  const light = (b: Beat) => {
    const n = ++flash.current;
    setLit({ b, n });
    after(() => setLit((l) => (l?.n === n ? null : l)), 240);
  };
  const demo = (delay: number) => {
    setState('demo');
    setPos(0);
    setShown(0);
    pat.forEach((b, i) =>
      after(() => {
        doiraHit(b);
        light(b);
        setShown(i + 1);
      }, delay + i * GAP),
    );
    after(() => {
      setState('play');
      g.say('r.you', undefined, 'point');
    }, delay + pat.length * GAP + 150);
  };
  useEffect(() => {
    g.progress(round, patterns.length);
    setFails(0);
    if (round === 0) {
      g.say('r.intro');
      after(() => g.say('r.listen'), 2600);
      demo(3400);
    } else {
      g.say('r.listen');
      demo(1100);
    }
  }, [round]);

  const strike = (b: Beat) => {
    if (state !== 'play') return;
    doiraHit(b);
    light(b);
    haptic('tap');
    if (b !== pat[pos]) {
      setFails(fails + 1);
      setState('demo');
      g.say('r.again', undefined, 'think');
      demo(1500);
      return;
    }
    const np = pos + 1;
    setPos(np);
    if (np < pat.length) return;
    setState('ok');
    g.report('xotira', fails === 0);
    after(() => sfx('ok'), 250);
    haptic('success');
    g.say('r.ok', undefined, 'happy');
    after(() => {
      if (round + 1 < patterns.length) setRound(round + 1);
      else {
        g.progress(patterns.length, patterns.length);
        g.award('mu.doira');
        g.say('r.done', undefined, 'happy');
        later(() => g.finish(), 1800);
      }
    }, 1600);
  };

  // Oson bosqichda va ikki xatodan keyin naqsh ko'rinib turadi, navbatdagi zarb yoritiladi
  const guide = g.level === 0 || fails >= 2;
  const want = state === 'play' ? pat[pos] : null;
  return (
    <div class="mu-wrap" ref={host}>
      <div class="mu-pat">
        {pat.map((b, i) => {
          const open = state === 'demo' ? i < shown : guide || i < pos;
          return (
            <span key={i} class={`mu-pat__b ${open ? `is-${b}` : ''} ${state !== 'demo' && i < pos ? 'is-done' : ''} ${state === 'play' && i === pos ? 'is-next' : ''}`}>
              {open ? b : ''}
            </span>
          );
        })}
      </div>
      <div class={`mu-doira ${state === 'play' ? 'is-play' : ''}`}>
        <button type="button" class={`mu-doira__rim ${lit?.b === 'bak' ? 'is-lit' : ''} ${guide && want === 'bak' ? 'is-want' : ''}`} data-testid="bak" {...tap(() => strike('bak'), { sound: false, haptic: false })}>
          <Pic id={'im:g/mu-doira.webp'} />
          <i class="mu-doira__tag" data-right={mark(want === 'bak')}>
            bak
          </i>
        </button>
        <button type="button" class={`mu-doira__mid ${lit?.b === 'bum' ? 'is-lit' : ''} ${guide && want === 'bum' ? 'is-want' : ''}`} data-testid="bum" data-right={mark(want === 'bum')} {...tap(() => strike('bum'), { sound: false, haptic: false })}>
          bum
        </button>
      </div>
      <button type="button" class="mu-again" aria-label="Yana tinglash" disabled={state !== 'play'} {...tap(() => state === 'play' && demo(300))}>
        <Icon name="again" size="1.9rem" />
      </button>
      <HintHand show={guide && state === 'play'} delay={1600} dep={`${round}.${pos}.${state}`} from={() => host.current?.querySelector(want === 'bum' ? '.mu-doira__mid' : '.mu-doira__tag')} />
    </div>
  );
}

/* ---------- Cholg'ular oilasi ---------- */

function Families() {
  const g = useGame();
  const items = useMemo(() => familyRound(), []);
  return (
    <Sorter
      bins={FAMILIES}
      items={items.map((i) => ({ id: i.id, pic: i.pic, label: i.name, bin: i.family }))}
      skill="mantiq"
      onShow={(it) => {
        playPhrase(it.id as InstrId);
        g.say('f.show', { n: cap(it.label ?? '') }, 'think');
      }}
      onPlaced={(it) => {
        g.say(`f.ok.${it.bin}`, { n: cap(it.label ?? '') }, 'happy');
        return false;
      }}
      onDone={() => {
        awardUpTo(g, items.map((i) => cardOf(i.id)), 2);
        g.say('f.done', undefined, 'happy');
        later(() => g.finish(), 2000);
      }}
    />
  );
}
const cap = (t: string): string => t.charAt(0).toUpperCase() + t.slice(1);

function Game() {
  const [mode, setMode] = useState<string | null>(null);
  useBackdrop('bg-stage');
  if (!mode) return <ModeMenu modes={MODES} onPick={setMode} />;
  if (mode === 'free') return <Free />;
  if (mode === 'guess') return <Guess />;
  if (mode === 'rhythm') return <Rhythm />;
  return <Families />;
}

const def: GameDef = { lines, Game };
export default def;
