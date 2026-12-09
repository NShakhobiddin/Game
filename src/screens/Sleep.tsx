/** Dam olish ekrani: kunlik vaqt tugaganda, uxlash vaqtida yoki bugungi sayohat tugaganda. */
import { useEffect } from 'preact/hooks';
import { t } from '@/content/lines.uz';
import { go } from '@/core/router';
import { toMap } from '@/core/session';
import * as S from '@/core/state';
import { sfx } from '@/platform/audio';
import { tg } from '@/platform/telegram';
import { Hudhud } from '@/ui/Hudhud';
import { Btn, Confetti, Icon } from '@/ui/kit';

export function Sleep(p: { why: 'limit' | 'bedtime' | 'done' }) {
  const n = S.today.value.n.length;
  const done = p.why === 'done';
  useEffect(() => {
    tg.backButton(null);
    S.saveDayNow();
    S.flushNow();
    if (done) sfx('win');
  }, []);
  return (
    <div class={`screen sleep ${done ? 'sleep--day' : ''}`} data-testid={`sleep-${p.why}`}>
      {done && <Confetti />}
      <div class="sleep__top">
        <Btn
          round
          kind="white"
          size="sm"
          icon="lock"
          label="Ota-onalar uchun"
          onTap={() => go({ name: 'gate', then: p.why === 'limit' ? 'extra' : 'parent' })}
          testid="sleep-lock"
        />
      </div>
      {!done && (
        <div class="sleep__sky" aria-hidden="true">
          <div class="sleep__moon" />
          {[...Array(9)].map((_, i) => (
            <i style={{ left: `${(i * 37 + 11) % 92}%`, top: `${(i * 23 + 7) % 60}%`, animationDelay: `${i * 0.4}s` }} />
          ))}
        </div>
      )}
      <div class="sleep__mid">
        <div class="sleep__bird">
          <Hudhud mood={done ? 'happy' : 'sleep'} />
          {!done && <div class="sleep__nest" />}
        </div>
        <h2 data-testid="say">{t(done ? 'sleep.done' : p.why === 'limit' ? 'sleep.limit' : 'sleep.bedtime')}</h2>
        <p class="sleep__count">
          <Icon name="star" size="1.4rem" />
          {n ? t('sleep.learned', { n }) : t('sleep.learned0')}
        </p>
        <p class="sleep__task">{t('sleep.task')}</p>
      </div>
      <div class="sleep__foot">
        {done ? (
          <Btn kind="white" icon="again" onTap={toMap} testid="sleep-more">
            Yana oʻynash
          </Btn>
        ) : (
          p.why === 'limit' && <p class="sleep__parent">Ota-onalar qulf belgisi orqali {10} daqiqa qoʻshishi mumkin</p>
        )}
      </div>
    </div>
  );
}
