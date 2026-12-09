/** Viktorina (Qiyin bosqich): ochilgan manzillar bo'yicha savollar. */
import { useEffect, useMemo, useState } from 'preact/hooks';
import { useGame } from '@/ui/game';
import { Choices, TapOrder } from '@/ui/mech';
import { DESTS, destById, destPic, makeQuiz, stickerOf } from './data';

export function Quiz(p: { onDone: () => void }) {
  const g = useGame();
  const qs = useMemo(() => makeQuiz(DESTS.filter((d) => g.has(stickerOf(d.id))).map((d) => d.id), 2), []);
  const [at, setAt] = useState(0);
  const q = qs[at];

  useEffect(() => {
    if (!q) p.onDone();
    else g.say(q.line);
  }, [at]);

  if (!q) return null;
  const next = () => setAt(at + 1);
  const opts = q.ids.map((id) => ({ id, pic: destPic(id), label: destById(id).name }));
  return (
    <div class="rk rk--space rk-quiz" key={at}>
      {q.kind === 'order' ? (
        <TapOrder items={opts} skill="mantiq" onDone={next} />
      ) : (
        <div class="rk-quiz__box">
          <Choices opts={opts} answer={q.answer!} skill={q.line === 'q.jump' ? 'mantiq' : 'dunyoqarash'} cols={3} onDone={next} />
        </div>
      )}
    </div>
  );
}
