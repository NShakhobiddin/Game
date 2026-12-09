/** 5-bosqich: sayyorada. Sakrash sinovi: balandlik tortishish kuchiga teskari proporsional. */
import { useEffect, useRef, useState } from 'preact/hooks';
import { sfx, tone } from '@/platform/audio';
import { E2E, later, mark } from '@/platform/env';
import { haptic } from '@/platform/haptics';
import { useGame } from '@/ui/game';
import { px, useSize } from '@/ui/hooks';
import { Hudhud } from '@/ui/Hudhud';
import { Btn, HintHand, Pic } from '@/ui/kit';
import { tap } from '@/ui/tap';
import { PART_SETS, RocketArt } from './art';
import { destPic, jumpFactor, stickerOf, type Dest } from './data';

/** Yerdagi sakrash balandligi: sahnaning shu ulushi */
const EARTH_JUMP = 0.155;

export function jumpLine(d: Dest): string {
  if (d.id === 'yer') return 'j.earth';
  if (d.g <= 0.2) return 'j.moon';
  if (d.g <= 0.5) return 'j.light';
  if (d.g >= 2) return 'j.heavy';
  return 'j.same';
}

export function Planet(p: { dest: Dest; onDone: () => void }) {
  const g = useGame();
  const d = p.dest;
  const [ref, size] = useSize<HTMLDivElement>();
  const bird = useRef<HTMLDivElement>(null);
  const jumpBtn = useRef<HTMLButtonElement>(null);
  const doneBtn = useRef<HTMLDivElement>(null);
  const [jumps, setJumps] = useState(0);
  const busy = useRef(false);

  useEffect(() => {
    g.progress(4, 5);
    g.say(d.id === 'yer' ? 'p.home' : d.gas ? 'p.gas' : 'p.arrive', { name: d.name });
  }, []);

  // Havo balandligi: Hudhudning boshidan sahna tepasigacha bo'lgan bo'sh joy
  const birdPx = size.w * 0.24 * 1.16;
  const air = Math.max(0, size.h * 0.8 - birdPx);
  const earthPx = air * EARTH_JUMP;
  const jumpPx = Math.min(air * 0.94, earthPx * jumpFactor(d.g));

  const jump = () => {
    if (busy.current || !bird.current) return;
    busy.current = true;
    const dur = E2E ? 60 : Math.min(2000, Math.max(380, 620 / Math.pow(d.g, 0.6)));
    tone({ freq: 330, to: 330 + 500 / Math.max(d.g, 0.3), dur: Math.min(0.5, dur / 2000), type: 'sine', gain: 0.2 });
    haptic('tap');
    const a = bird.current.animate(
      [
        { transform: 'translateY(0) scale(1.06, 0.92)', easing: 'cubic-bezier(.2,.7,.4,1)' },
        { transform: `translateY(${-jumpPx}px) scale(1)`, easing: 'cubic-bezier(.6,0,.8,.3)', offset: 0.5 },
        { transform: 'translateY(0) scale(1.06, 0.92)' },
      ],
      { duration: dur },
    );
    a.onfinish = () => {
      busy.current = false;
      sfx('pop');
      setJumps((n) => {
        if (n === 0) g.say(jumpLine(d), undefined, 'happy');
        return n + 1;
      });
    };
  };

  const done = () => {
    g.award(stickerOf(d.id));
    g.report('dunyoqarash', true);
    g.progress(5, 5);
    later(p.onDone, 300);
  };

  return (
    <div ref={ref} class={`rk rk-land rk-planet ${d.stars ? 'has-stars' : ''}`} style={{ '--sky': d.sky, '--sky2': d.sky2, '--gr': d.ground, '--grd': d.groundDark }}>
      <div class="rk-planet__badge pop">
        <Pic id={destPic(d.id)} />
        <b>{d.name}</b>
      </div>
      {d.id !== 'yer' && size.h > 0 && (
        <div class="rk-planet__line" style={{ bottom: px(size.h * 0.2 + earthPx) }}>
          <span>
            <Pic id={destPic('yer')} />
          </span>
        </div>
      )}
      <div class={`rk-land__ground ${d.gas ? 'is-gas' : ''}`}>{d.gas && <div class="rk-land__deck" />}</div>
      <div class="rk-planet__rocket">
        <RocketArt parts={PART_SETS[g.level]} />
      </div>
      <div class="rk-planet__bird" data-jumps={jumps}>
        <div ref={bird} style={{ transformOrigin: '50% 100%' }}>
          <Hudhud mood={jumps > 0 ? 'happy' : 'idle'} />
        </div>
      </div>
      <div class="rk-planet__btns">
        <button ref={jumpBtn} type="button" class="rk-jump" data-testid="jump" data-right={mark(jumps === 0)} {...tap(jump, { sound: false, haptic: false })}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 4v13M5.500 10.500 12 4l6.500 6.500" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M6 21h12" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" />
          </svg>
        </button>
        {jumps > 0 && (
          <div ref={doneBtn} class="pop" data-right={mark(true)}>
            <Btn round kind="green" icon="check" label="Tayyor" onTap={done} testid="planet-done" />
          </div>
        )}
      </div>
      <HintHand dep={jumps} delay={jumps === 0 ? 2500 : 7000} from={() => (jumps === 0 ? jumpBtn.current : doneBtn.current)} />
    </div>
  );
}

/** Quyosh: qo'nib bo'lmaydi, uzoqdan tomosha qilinadi. */
export function SunView(p: { onDone: () => void }) {
  const g = useGame();
  const btn = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    g.progress(4, 5);
    g.say('sun.hot', undefined, 'think');
    const t = later(() => setReady(true), 2200);
    return () => clearTimeout(t);
  }, []);
  return (
    <div class="rk rk--space rk-sun">
      <div class="rk-sun__glow" />
      <div class="rk-sun__pic">
        <Pic id={destPic('quyosh')} />
      </div>
      <div class="rk-sun__rocket float">
        <RocketArt parts={PART_SETS[g.level]} />
      </div>
      {ready && (
        <div ref={btn} class="rk-sun__btn pop" data-right={mark(true)}>
          <Btn
            round
            kind="green"
            icon="check"
            label="Tayyor"
            testid="planet-done"
            onTap={() => {
              g.award(stickerOf('quyosh'));
              g.report('dunyoqarash', true);
              g.progress(5, 5);
              later(p.onDone, 300);
            }}
          />
        </div>
      )}
      <HintHand show={ready} delay={5000} from={() => btn.current} />
    </div>
  );
}
