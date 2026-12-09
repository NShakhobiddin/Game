import { go } from '@/core/router';
import { BASE } from '@/platform/env';
import { Hudhud } from '@/ui/Hudhud';
import { Btn } from '@/ui/kit';

export function Welcome() {
  return (
    <div class="screen welcome">
      <div class="welcome__sky">
        <div class="welcome__sun" />
        <div class="welcome__bird float">
          <Hudhud mood="happy" />
        </div>
      </div>
      <div class="welcome__panel">
        <h1 class="welcome__name">hudhud</h1>
        <p class="welcome__tag">Bilim orollari</p>
        <p class="welcome__text">4–8 yoshli bolalar uchun bilim oʻyinlari. Avval bir daqiqada sozlab oling.</p>
        <Btn wide icon="play" onTap={() => go({ name: 'setup', first: true })} testid="start">
          Boshlash
        </Btn>
        <a class="welcome__link" href={`${BASE}privacy.html`} target="_blank" rel="noopener">
          Maxfiylik siyosati
        </a>
      </div>
    </div>
  );
}
