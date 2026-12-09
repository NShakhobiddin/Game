/** Yangi narsa bilan tanishtirish: katta rasm, nomi va "davom etish" tugmasi. */
import type { ComponentChildren } from 'preact';
import { mark } from '@/platform/env';
import { Btn, Pic } from '../kit';
import './mech.css';

export function Meet(p: { pic?: string; title: string; sub?: string; children?: ComponentChildren; onNext: () => void; icon?: 'next' | 'check' | 'play' }) {
  return (
    <div class="meet">
      {p.pic && (
        <div class="meet__pic pop float">
          <Pic id={p.pic} />
        </div>
      )}
      {p.children}
      <div class="meet__name pop">{p.title}</div>
      {p.sub && <div class="meet__sub">{p.sub}</div>}
      <div data-right={mark(true)}>
        <Btn round kind="green" icon={p.icon ?? 'next'} label="Davom etish" onTap={p.onNext} testid="next" />
      </div>
    </div>
  );
}
