/** Profil yaratish (ota-ona to'ldiradi). */
import { useState } from 'preact/hooks';
import { AVATARS } from '@/content/games';
import { go } from '@/core/router';
import { enterProfile } from '@/core/session';
import * as S from '@/core/state';
import { tg } from '@/platform/telegram';
import { Btn, Pic } from '@/ui/kit';
import { tap } from '@/ui/tap';

export const LIMITS = [10, 15, 20, 30, 45, 0];
export const limitLabel = (m: number) => (m ? `${m} daq` : 'Cheklovsiz');

export function Setup(p: { first: boolean }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState(5);
  const [avatar, setAvatar] = useState<string>(AVATARS[0]);
  const [limit, setLimit] = useState(20);

  const create = () => {
    const prof = S.createProfile({ name, age, avatar }, limit);
    if (prof) enterProfile(prof.id);
    else go({ name: 'who' });
  };

  if (step === 1) {
    return (
      <div class="screen form">
        <div class="form__head">
          <h2>Uchta maslahat</h2>
        </div>
        <div class="form__body scroll">
          <div class="tip">
            <div class="tip__n">1</div>
            <div>
              <b>Dastlab yonida oʻtiring</b>
              <p>4–5 yoshli bolaga birinchi 2–3 marta Hudhudning gaplarini oʻqib bering. Keyin oʻzi davom etadi.</p>
            </div>
          </div>
          <div class="tip">
            <div class="tip__n">2</div>
            <div>
              <b>Ekranni mahkamlang</b>
              <p>
                Bola ilovadan chiqib ketmasligi uchun: Androidda «Ekranni mahkamlash», iPhoneda «Yoʻnaltirilgan kirish» (Sozlamalar → Maxsus
                imkoniyatlar).
              </p>
            </div>
          </div>
          <div class="tip">
            <div class="tip__n">3</div>
            <div>
              <b>Hisobot sizni kutadi</b>
              <p>Xaritadagi qulf belgisini bosing: bolangiz nimaga qiziqayotgani va nimalarni oʻrgangani oʻsha yerda.</p>
            </div>
          </div>
          {tg.canAddToHome() && (
            <Btn kind="white" size="sm" icon="plus" onTap={() => tg.addToHome()}>
              Bosh ekranga qoʻshish
            </Btn>
          )}
        </div>
        <div class="form__foot">
          <Btn wide icon="play" kind="green" onTap={create} testid="setup-done">
            Telefonni bolaga bering
          </Btn>
        </div>
      </div>
    );
  }

  return (
    <div class="screen form">
      <div class="form__head">
        {!p.first && <Btn round kind="white" size="sm" icon="back" label="Orqaga" onTap={() => go({ name: 'parent' })} />}
        <h2>Bola profili</h2>
      </div>
      <div class="form__body scroll">
        <label class="field">
          <span>Ismi</span>
          <input
            class="input"
            type="text"
            maxLength={20}
            placeholder="Bolaning ismi"
            value={name}
            data-testid="name"
            onInput={(e) => setName((e.target as HTMLInputElement).value)}
            autocomplete="off"
            autocapitalize="words"
            enterkeyhint="done"
          />
        </label>
        <div class="field">
          <span>Yoshi</span>
          <div class="chips">
            {[4, 5, 6, 7, 8].map((a) => (
              <button type="button" class={`chip chip--big ${a === age ? 'is-on' : ''}`} data-testid={`age-${a}`} {...tap(() => setAge(a))}>
                {a}
              </button>
            ))}
          </div>
        </div>
        <div class="field">
          <span>Qahramoni</span>
          <div class="avatars">
            {AVATARS.map((a) => (
              <button type="button" class={`avatar ${a === avatar ? 'is-on' : ''}`} {...tap(() => setAvatar(a))}>
                <Pic id={a} />
              </button>
            ))}
          </div>
        </div>
        <div class="field">
          <span>Kunlik oʻyin vaqti</span>
          <div class="chips">
            {LIMITS.map((m) => (
              <button type="button" class={`chip ${m === limit ? 'is-on' : ''}`} {...tap(() => setLimit(m))}>
                {limitLabel(m)}
              </button>
            ))}
          </div>
          <small>Shifokorlar bu yoshdagi bolalar uchun kuniga 1 soatgacha ekran vaqtini tavsiya qiladi. Vaqt tugaganda Hudhud dam olishga ketadi.</small>
        </div>
      </div>
      <div class="form__foot">
        <Btn wide disabled={!name.trim()} onTap={() => (p.first ? setStep(1) : create())} testid="setup-next">
          Davom etish
        </Btn>
      </div>
    </div>
  );
}
