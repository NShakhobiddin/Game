/** Ota-ona oynasi alohida bo'lak bo'lib yuklanadi (bolaga kerak emas, birinchi yuklanishni og'irlashtirmaydi). */
import { useEffect, useState } from 'preact/hooks';
import type { FunctionComponent } from 'preact';

export function Parent() {
  const [C, setC] = useState<FunctionComponent | null>(null);
  useEffect(() => {
    void import('./parent/ParentView').then((m) => setC(() => m.ParentView));
  }, []);
  return C ? <C /> : <div class="screen" style={{ background: 'var(--foam)' }} />;
}
