/** Kim qayerda yashaydi? Saralash, ona va bola, "Nima yeydi?". */
import { useEffect, useMemo, useState } from 'preact/hooks';
import { sample } from '@/platform/env';
import { ModeMenu, useGame, type GameDef, type ModeDef } from '@/ui/game';
import { awardUpTo, Choices, Pairs, Sorter, type Pair } from '@/ui/mech';
import { Pic } from '@/ui/kit';
import { animal, cardOf, EATERS, FAMILIES, foodOptions, habitat, makeSortRound } from './data';
import { lines } from './lines';
import './animals.css';

const MODES: ModeDef[] = [
  { id: 'sort', title: 'Kim qayerda yashaydi?', icon: 'fe:house-with-garden' },
  { id: 'baby', title: 'Ona va bola', icon: 'fe:baby-chick' },
  { id: 'food', title: 'Nima yeydi?', icon: 'fe:carrot', minLevel: 1 },
];

function Sort() {
  const g = useGame();
  const round = useMemo(() => makeSortRound(g.level), []);
  const [firstTry] = useState<string[]>([]);
  return (
    <Sorter
      bins={round.habitats.map((h) => ({ id: h.id, label: h.name, pic: h.pic, color: h.color, bg: h.bg }))}
      items={round.animals.map((a) => ({ id: a.id, pic: a.pic, label: a.name, bin: a.home }))}
      skill="mantiq"
      onShow={(it) => g.say('sort.who', { a: it.label! })}
      onPlaced={(it) => {
        const a = animal(it.id);
        if (a.card) firstTry.push(cardOf(a.id));
        g.say('sort.ok', { a: a.name, h: habitat(a.home).at }, 'happy');
        return false;
      }}
      onDone={() => {
        awardUpTo(g, firstTry);
        g.finish();
      }}
    />
  );
}

function Baby() {
  const g = useGame();
  const count = [3, 4, 6][g.level]!;
  const fams = useMemo(() => {
    // Hali kartasi olinmagan oilalar oldinroq chiqadi
    const fresh = FAMILIES.filter((f) => f.card && !g.has(f.card));
    const rest = FAMILIES.filter((f) => !fresh.includes(f));
    return [...sample(fresh, Math.min(2, fresh.length)), ...sample(rest, count)].slice(0, count);
  }, []);
  const pairs = useMemo<Pair[]>(
    () =>
      fams.map((f) => ({
        id: f.id,
        a: { id: `${f.id}-m`, pic: f.momPic, label: f.mom },
        b: {
          id: `${f.id}-b`,
          label: f.baby,
          node: (
            <span class="an-baby">
              <Pic id={f.babyPic ?? f.momPic} />
            </span>
          ),
        },
      })),
    [fams],
  );
  useEffect(() => {
    g.progress(0, count);
    g.say(g.level === 0 ? 'baby.start' : 'baby.find');
  }, []);
  const [, setFound] = useState(0);
  return (
    <Pairs
      pairs={pairs}
      skill={g.level === 0 ? 'til' : 'xotira'}
      hidden={g.level > 0}
      back="fe:paw-prints"
      onMatch={(p) => {
        const f = fams.find((x) => x.id === p.id)!;
        g.say('baby.ok', { m: f.mom, b: f.baby.toLowerCase() }, 'happy');
        setFound((n) => {
          g.progress(n + 1, count);
          return n + 1;
        });
      }}
      onDone={() => {
        awardUpTo(g, fams.map((f) => f.card).filter((c): c is string => !!c), 2);
        g.finish();
      }}
    />
  );
}

function Food() {
  const g = useGame();
  const N = 5;
  const list = useMemo(() => sample(EATERS, N), []);
  const [at, setAt] = useState(0);
  const e = list[at]!;
  const opts = useMemo(() => foodOptions(e, g.level === 1 ? 3 : 4), [at]);
  useEffect(() => {
    g.progress(at, N);
    g.say('food.ask', { a: e.name });
  }, [at]);
  return (
    <div class="an-food" key={at}>
      <div class="an-food__who pop">
        <Pic id={e.pic} />
        <b>{e.name}</b>
      </div>
      <Choices
        opts={opts.map((f) => ({ id: f.id, pic: f.pic, label: f.name }))}
        answer={e.food}
        skill="dunyoqarash"
        cols={g.level === 1 ? 3 : 2}
        small={g.level === 2}
        pause={1900}
        onPick={(_, right) => {
          if (right) g.say(`food.${e.id}`, undefined, 'happy');
          return right ? false : undefined;
        }}
        onDone={() => {
          if (at + 1 < N) setAt(at + 1);
          else {
            g.progress(N, N);
            awardUpTo(g, list.map((x) => x.card).filter((c): c is string => !!c), 2);
            g.finish();
          }
        }}
      />
    </div>
  );
}

function Game() {
  const [mode, setMode] = useState<string | null>(null);
  if (!mode) return <ModeMenu modes={MODES} onPick={setMode} />;
  if (mode === 'sort') return <Sort />;
  if (mode === 'baby') return <Baby />;
  return <Food />;
}

// "Nima yeydi?" javob gaplari ham ovoz uchun ID oladi
for (const e of EATERS) lines[`food.${e.id}`] = e.fact;

const def: GameDef = { lines, Game };
export default def;
