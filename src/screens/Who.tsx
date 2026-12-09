/** "Kim o'ynaydi?": profil tanlash. */
import { t } from '@/content/lines.uz';
import { go } from '@/core/router';
import { enterProfile } from '@/core/session';
import * as S from '@/core/state';
import { Bubble } from '@/ui/Hudhud';
import { Btn, Pic } from '@/ui/kit';
import { tap } from '@/ui/tap';

export function Who() {
  const list = S.meta.value.profiles;
  return (
    <div class="screen who">
      <div class="who__top">
        <Btn round kind="white" size="sm" icon="lock" label="Ota-onalar uchun" onTap={() => go({ name: 'gate', then: 'parent' })} />
      </div>
      <div class={`who__list who__list--${list.length}`}>
        {list.map((p) => (
          <button type="button" class="who__card" data-testid={`who-${p.id}`} {...tap(() => enterProfile(p.id), { sound: 'open' })}>
            <span class="who__pic">
              <Pic id={p.avatar} />
            </span>
            <span class="who__name">{p.name}</span>
          </button>
        ))}
      </div>
      <Bubble text={t('who.ask')} />
    </div>
  );
}
