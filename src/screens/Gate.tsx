/** Ota-ona darvozasi: ko'paytirish misoli. */
import { useEffect, useState } from 'preact/hooks';
import { newGate, submit, type GateState } from '@/core/gate';
import { go } from '@/core/router';
import { toMap } from '@/core/session';
import * as S from '@/core/state';
import { EXTRA_STEP_MIN } from '@/core/timeguard';
import { sfx } from '@/platform/audio';
import { haptic } from '@/platform/haptics';
import { tg } from '@/platform/telegram';
import { Btn, Icon } from '@/ui/kit';
import { tap } from '@/ui/tap';

export function Gate(p: { then: 'parent' | 'extra' | 'setup' }) {
  const [g, setG] = useState<GateState>(() => newGate());
  const [input, setInput] = useState('');
  const [now, setNow] = useState(Date.now());
  const [shake, setShake] = useState(0);
  const locked = now < g.lockedUntil;

  const back = () => (S.profile.value ? toMap() : go({ name: 'who' }));

  useEffect(() => {
    tg.backButton(back);
    return () => tg.backButton(null);
  }, []);

  useEffect(() => {
    if (!locked) return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [locked, g.lockedUntil]);

  const press = (d: string) => {
    if (locked) return;
    if (d === 'del') return setInput((s) => s.slice(0, -1));
    if (d === 'ok') {
      if (!input) return;
      const r = submit(g, input, Date.now());
      setInput('');
      if (r.ok) {
        sfx('ok');
        if (p.then === 'extra') {
          S.grantExtra(EXTRA_STEP_MIN);
          toMap();
        } else if (p.then === 'setup') go({ name: 'setup', first: false });
        else go({ name: 'parent' });
        return;
      }
      sfx('no');
      haptic('error');
      setShake((n) => n + 1);
      setG(r.state);
      setNow(Date.now());
      return;
    }
    setInput((s) => (s.length < 3 ? s + d : s));
  };

  const wait = Math.max(0, Math.ceil((g.lockedUntil - now) / 1000));
  return (
    <div class="screen gate">
      <div class="gate__top">
        <Btn round kind="white" size="sm" icon="back" label="Orqaga" onTap={back} testid="gate-back" />
      </div>
      <div class="gate__box">
        <div class="gate__lock">
          <Icon name="lock" size="2.2rem" />
        </div>
        <h2>Ota-onalar uchun</h2>
        {locked ? (
          <p class="gate__hint" data-testid="gate-locked">Biroz kuting: {wait} soniya</p>
        ) : (
          <p class="gate__hint">Davom etish uchun misolni yeching</p>
        )}
        <div class={`gate__q ${locked ? 'is-locked' : ''}`} key={shake} data-shake={shake ? '1' : '0'} data-a={g.problem.a} data-b={g.problem.b} data-testid="gate-q">
          {g.problem.a} × {g.problem.b} = <span class="gate__in">{input || '?'}</span>
        </div>
        <div class="keypad">
          {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'].map((d) => (
            <button
              type="button"
              class={`key ${d === 'ok' ? 'key--ok' : d === 'del' ? 'key--del' : ''}`}
              disabled={locked}
              data-testid={`key-${d}`}
              {...tap(() => press(d))}
            >
              {d === 'del' ? <Icon name="back" size="1.6rem" /> : d === 'ok' ? <Icon name="check" size="1.8rem" /> : d}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
