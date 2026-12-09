/** Salom, dunyo!: salomlashish sayohati, so'z ovchisi (ingliz va rus), hayvon tovushlari, sanoq. */
import type { ComponentChildren } from 'preact';
import { useEffect, useMemo, useState } from 'preact/hooks';
import { sfx } from '@/platform/audio';
import { later, mark, sample, shuffle } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { ModeMenu, useGame, type GameDef, type ModeDef } from '@/ui/game';
import { Pic } from '@/ui/kit';
import { awardUpTo, Choices, Meet, TapOrder, useSteps, type Opt } from '@/ui/mech';
import { tap } from '@/ui/tap';
import { lang as langOf, langCard, LANGS, NUMBERS, pickLangs, soundRound, topicCard, TOPICS, wordRound, type Lang, type Topic, type WLang, type Word } from './data';
import { lines } from './lines';
import { hasVoice, loadLangAudio, sayWord } from './speak';
import './hello.css';

const MODES: ModeDef[] = [
  { id: 'greet', title: 'Salomlashish sayohati', icon: 'fe:waving-hand' },
  { id: 'en', title: 'Inglizcha soʻzlar', icon: 'im:a/hello/abc.svg' },
  { id: 'ru', title: 'Ruscha soʻzlar', icon: 'im:a/hello/abv.svg' },
  { id: 'sounds', title: 'Kim qanday «gapiradi»?', icon: 'fe:rooster' },
  { id: 'count', title: 'Sanoq', icon: 'fe:input-numbers' },
];

const LNAME: Record<WLang, string> = { en: 'inglizcha', ru: 'ruscha' };

/** Karnay tugmasi: so'zni qayta eshitish (ovoz bor qurilmalarda ko'rinadi). */
function Speaker(p: { lang: string; k: string; text: string }) {
  if (!hasVoice(p.lang, p.k)) return null;
  return (
    <button type="button" class="he-spk" aria-label="Eshitish" {...tap(() => sayWord(p.lang, p.k, p.text), { sound: false })}>
      <Pic id={'fe:speaker-high-volume'} />
    </button>
  );
}

/** So'z rasmi: emoji, rang yoki son. */
function WordPic(p: { pic: string }) {
  if (p.pic.startsWith('c:')) return <span class="he-swatch" style={{ background: p.pic.slice(2) }} />;
  if (p.pic.startsWith('n:')) return <span class="he-digit">{p.pic.slice(2)}</span>;
  return <Pic id={p.pic} />;
}
const picOpt = (w: Word): Opt => ({
  id: w.id,
  node: (
    <span class="choice__pic">
      <WordPic pic={w.pic} />
    </span>
  ),
});

/** Xorijiy so'z va uning o'qilishi yozilgan karta. */
function WordCard(p: { text: string; read: string; color?: string; children?: ComponentChildren; big?: boolean }) {
  return (
    <div class={`he-word pop ${p.big ? 'he-word--big' : ''}`} style={{ '--c': p.color ?? 'var(--g)' }}>
      <b dir="auto">{p.text}</b>
      <i>[{p.read}]</i>
      {p.children}
    </div>
  );
}

/* ---------- Salomlashish sayohati ---------- */

function Greet() {
  const g = useGame();
  const langs = useMemo(() => pickLangs(g.level === 0 ? 3 : 4, g.has), []);
  const quiz = useMemo(() => shuffle(langs).map((l, i) => ({ l, reverse: g.level === 2 && i % 2 === 1, options: shuffle([l, ...sample(LANGS.filter((x) => x.id !== l.id), [1, 2, 3][g.level]!)]) })), []);
  const [phase, setPhase] = useState<'meet' | 'quiz'>('meet');
  const [i, setI] = useState(0);
  const [ok] = useState<string[]>([]);
  const total = langs.length * 2;
  const s = useSteps(quiz.length, () => {
    awardUpTo(g, ok.length ? ok : [langCard(langs[0]!.id)], 2);
    g.say('gr.done', undefined, 'happy');
    later(() => g.finish(), 2200);
  });

  useEffect(() => {
    if (phase !== 'meet') return;
    const l = langs[i]!;
    g.progress(i, total);
    g.say('gr.meet', { l: l.name, r: cap(l.read) });
    const t = later(() => sayWord(l.id, 'salom', l.hello), 500);
    return () => clearTimeout(t);
  }, [phase, i]);
  const q = quiz[s.at]!;
  useEffect(() => {
    if (phase !== 'quiz') return;
    g.progress(langs.length + s.at, total);
    if (q.reverse) g.say('gr.ask2', { l: q.l.name }, 'think');
    else {
      g.say('gr.ask', { r: cap(q.l.read) }, 'think');
      sayWord(q.l.id, 'salom', q.l.hello);
    }
  }, [phase, s.at]);

  if (phase === 'meet') {
    const l = langs[i]!;
    return (
      <Meet key={l.id} title={l.name} onNext={() => (i + 1 < langs.length ? setI(i + 1) : setPhase('quiz'))}>
        <div class="he-kid float">
          <Pic id={i % 2 ? 'fe:girl' : 'fe:boy'} />
          <span class="he-kid__hand">
            <Pic id={'fe:waving-hand'} />
          </span>
        </div>
        <WordCard text={l.hello} read={l.read} color={l.color} big>
          <Speaker lang={l.id} k="salom" text={l.hello} />
        </WordCard>
      </Meet>
    );
  }
  const helloOpt = (l: Lang): Opt => ({
    id: l.id,
    node: q.reverse ? (
      <span class="he-opt" style={{ '--c': l.color }}>
        <b dir="auto">{l.hello}</b>
        <i>[{l.read}]</i>
      </span>
    ) : (
      <span class="he-opt" style={{ '--c': l.color }}>
        <b dir="auto">{l.hello}</b>
        <i>{l.name}</i>
      </span>
    ),
  });
  return (
    <div class="he-wrap" key={`q${s.at}`}>
      {q.reverse ? (
        <div class="he-ask pop" style={{ '--c': q.l.color }}>
          {q.l.name}
        </div>
      ) : (
        <WordCard text={`«${cap(q.l.read)}!»`} read={q.l.read} color={q.l.color}>
          <Speaker lang={q.l.id} k="salom" text={q.l.hello} />
        </WordCard>
      )}
      <Choices
        class="he-hellos"
        opts={q.options.map(helloOpt)}
        answer={q.l.id}
        skill="til"
        cols={2}
        pause={1700}
        onPick={(id, right) => {
          const l = langOf(id);
          g.say(right ? 'gr.ok' : 'gr.no', { l: l.name, r: cap(l.read) }, right ? 'happy' : 'think');
          if (right) sayWord(l.id, 'salom', l.hello);
          return false;
        }}
        onDone={(first) => {
          if (first) ok.push(langCard(q.l.id));
          s.next();
        }}
      />
    </div>
  );
}
const cap = (t: string): string => t.charAt(0).toUpperCase() + t.slice(1);

/* ---------- So'z ovchisi ---------- */

function Words(p: { lang: WLang }) {
  const g = useGame();
  const [topic, setTopic] = useState<Topic | null>(null);
  useEffect(() => {
    if (!topic) {
      g.say('w.pick');
      g.progress(0, 0);
    }
  }, [topic]);
  if (topic) return <WordRound lang={p.lang} topic={topic} />;
  // Eng kam o'ynalgan mavzu tavsiya qilinadi
  const best = TOPICS.reduce((a, b) => (g.data(`t_${p.lang}_${b.id}`) < g.data(`t_${p.lang}_${a.id}`) ? b : a), TOPICS[0]!);
  return (
    <div class="modes modes--many">
      {TOPICS.map((t) => (
        <button
          key={t.id}
          type="button"
          class={`mode ${t.id === best.id ? 'is-best' : ''}`}
          data-testid={`topic-${t.id}`}
          data-right={mark(t.id === best.id)}
          {...tap(() => setTopic(t), { sound: 'open' })}
        >
          <span class="mode__pic">
            <Pic id={t.icon} />
          </span>
          <span class="mode__title">{t.name}</span>
          {g.data(`t_${p.lang}_${t.id}`) > 0 && <span class="mode__done">✓</span>}
        </button>
      ))}
    </div>
  );
}

function WordRound(p: { lang: WLang; topic: Topic }) {
  const g = useGame();
  const round = useMemo(() => wordRound(p.topic, g.level), []);
  const [phase, setPhase] = useState<'learn' | 'quiz'>('learn');
  const [i, setI] = useState(0);
  const total = round.words.length + round.quiz.length;
  const key = (w: Word): string => `${p.topic.id}.${w.id}`;
  const s = useSteps(round.quiz.length, () => {
    g.setData(`t_${p.lang}_${p.topic.id}`, g.data(`t_${p.lang}_${p.topic.id}`) + 1);
    g.award(topicCard(p.topic.id));
    g.say('w.done', { n: round.words.length }, 'happy');
    later(() => g.finish(), 2200);
  });

  useEffect(() => {
    if (phase !== 'learn') return;
    const w = round.words[i]!;
    g.progress(i, total);
    g.say('w.learn', { u: cap(w.uz), l: LNAME[p.lang], r: w[p.lang][1] });
    const t = later(() => sayWord(p.lang, key(w), w[p.lang][0]), 500);
    return () => clearTimeout(t);
  }, [phase, i]);
  const q = round.quiz[s.at]!;
  useEffect(() => {
    if (phase !== 'quiz') return;
    g.progress(round.words.length + s.at, total);
    if (q.reverse) g.say('w.rev', { l: LNAME[p.lang] }, 'think');
    else {
      g.say('w.find', { r: q.word[p.lang][1] }, 'think');
      sayWord(p.lang, key(q.word), q.word[p.lang][0]);
    }
  }, [phase, s.at]);

  if (phase === 'learn') {
    const w = round.words[i]!;
    return (
      <Meet key={w.id} title={cap(w.uz)} onNext={() => (i + 1 < round.words.length ? setI(i + 1) : setPhase('quiz'))}>
        <div class="he-big pop">
          <WordPic pic={w.pic} />
        </div>
        <WordCard text={w[p.lang][0]} read={w[p.lang][1]}>
          <Speaker lang={p.lang} k={key(w)} text={w[p.lang][0]} />
        </WordCard>
      </Meet>
    );
  }
  return (
    <div class="he-wrap" key={`q${s.at}`}>
      {q.reverse ? (
        <div class="he-big he-big--q pop">
          <WordPic pic={q.word.pic} />
        </div>
      ) : (
        <WordCard text={q.word[p.lang][0]} read={q.word[p.lang][1]} big>
          <Speaker lang={p.lang} k={key(q.word)} text={q.word[p.lang][0]} />
        </WordCard>
      )}
      <Choices
        class={q.reverse ? 'he-hellos' : ''}
        opts={q.options.map((w) =>
          q.reverse
            ? {
                id: w.id,
                node: (
                  <span class="he-opt">
                    <b>{w[p.lang][0]}</b>
                    <i>[{w[p.lang][1]}]</i>
                  </span>
                ),
              }
            : picOpt(w),
        )}
        answer={q.word.id}
        skill="til"
        cols={q.options.length === 3 && !q.reverse ? 3 : 2}
        pause={1600}
        onPick={(id, right) => {
          const w = p.topic.words.find((x) => x.id === id)!;
          if (right) {
            g.say('w.ok', { r: w[p.lang][1], u: w.uz }, 'happy');
            sayWord(p.lang, key(w), w[p.lang][0]);
          } else g.say('w.no', { u: w.uz }, 'think');
          return false;
        }}
        onDone={s.next}
      />
    </div>
  );
}

/* ---------- Hayvonlar turli tillarda ---------- */

function Sounds() {
  const g = useGame();
  const quiz = useMemo(() => soundRound(g.level), []);
  const [ok] = useState<string[]>([]);
  const s = useSteps(quiz.length, () => {
    awardUpTo(g, ok, 1);
    g.say('so.done', undefined, 'happy');
    later(() => g.finish(), 2400);
  });
  const q = quiz[s.at]!;
  useEffect(() => {
    g.say('so.ask', { l: q.lang.name, r: q.read }, 'think');
    const t = later(() => sayWord(q.lang.id, `s.${q.beast.id}`, q.text), 400);
    return () => clearTimeout(t);
  }, [s.at]);
  return (
    <div class="he-wrap" key={s.at}>
      <div class="he-ask pop" style={{ '--c': q.lang.color }}>
        {q.lang.name}
      </div>
      <WordCard text={q.text} read={q.read} color={q.lang.color}>
        <Speaker lang={q.lang.id} k={`s.${q.beast.id}`} text={q.text} />
      </WordCard>
      <Choices
        opts={q.options.map((b) => ({ id: b.id, pic: b.pic }))}
        answer={q.beast.id}
        skill="til"
        cols={q.options.length === 3 ? 3 : 2}
        small={q.options.length === 4}
        pause={2600}
        onPick={(_, right) => {
          if (right) g.say('so.ok', { l: q.lang.name, a: q.beast.name, r: q.read, u: q.beast.uz }, 'happy');
          return right ? false : undefined;
        }}
        onDone={(first) => {
          if (first) ok.push(langCard(q.lang.id));
          s.next();
        }}
      />
    </div>
  );
}

/* ---------- Sanoq ---------- */

function Count() {
  const g = useGame();
  const lg: WLang = useMemo(() => (g.data('cnt') % 2 === 0 ? 'en' : 'ru'), []);
  const n = g.level === 0 ? 5 : 10;
  const nums = NUMBERS.slice(0, n);
  const items = useMemo<Opt[]>(() => nums.map((w) => ({ id: w.id, label: w.id })), []);
  const [shown, setShown] = useState<Word | null>(null);
  const [quiz, setQuiz] = useState<{ w: Word; opts: Word[] }[] | null>(null);
  const end = () => {
    g.setData('cnt', g.data('cnt') + 1);
    g.award(topicCard('son'));
    g.say('n.done', { l: LNAME[lg], n }, 'happy');
    later(() => g.finish(), 2200);
  };
  const s = useSteps(3, end);
  useEffect(() => {
    g.progress(0, 0);
    g.say('n.ask', { l: cap(LNAME[lg]) });
  }, []);
  useEffect(() => {
    if (!quiz) return;
    const w = quiz[s.at]!.w;
    g.say('n.quiz', { r: w[lg][1] }, 'think');
    sayWord(lg, `son.${w.id}`, w[lg][0]);
  }, [quiz, s.at]);

  if (quiz) {
    const { w, opts } = quiz[s.at]!;
    return (
      <div class="he-wrap" key={`q${s.at}`}>
        <WordCard text={w[lg][0]} read={w[lg][1]} big>
          <Speaker lang={lg} k={`son.${w.id}`} text={w[lg][0]} />
        </WordCard>
        <Choices class="he-nums" opts={opts.map((x) => ({ id: x.id, label: x.id }))} answer={w.id} skill="til" cols={3} onDone={s.next} />
      </div>
    );
  }
  return (
    <div class="he-wrap">
      <div class="he-count__say">
        {shown ? (
          <WordCard key={shown.id} text={shown[lg][0]} read={shown[lg][1]} big>
            <Speaker lang={lg} k={`son.${shown.id}`} text={shown[lg][0]} />
          </WordCard>
        ) : (
          <div class="he-ask pop">{cap(LNAME[lg])}</div>
        )}
      </div>
      <TapOrder
        class="he-count"
        items={items}
        skill="sanash"
        noTrack
        keepOrder={g.level < 2}
        alwaysGlow={g.level === 0}
        praise={false}
        cols={n === 5 ? 3 : 4}
        onStep={(o) => {
          const w = nums.find((x) => x.id === o.id)!;
          setShown(w);
          sfx('pop');
          haptic('tap');
          g.say('n.step', { d: w.id, r: w[lg][1] });
          sayWord(lg, `son.${w.id}`, w[lg][0]);
        }}
        onDone={() => {
          if (g.level === 2) later(() => setQuiz(sample(nums, 3).map((w) => ({ w, opts: shuffle([w, ...sample(nums.filter((x) => x.id !== w.id), 2)]) }))), 900);
          else later(end, 900);
        }}
      />
    </div>
  );
}

function Game() {
  const [mode, setMode] = useState<string | null>(null);
  useEffect(() => {
    void loadLangAudio();
  }, []);
  if (!mode) return <ModeMenu modes={MODES} onPick={setMode} />;
  if (mode === 'greet') return <Greet />;
  if (mode === 'en' || mode === 'ru') return <Words lang={mode} />;
  if (mode === 'sounds') return <Sounds />;
  return <Count />;
}

const def: GameDef = { lines, Game };
export default def;
