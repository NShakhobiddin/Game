import { expect, type Page } from '@playwright/test';

/**
 * O'yinni avtomatik o'ynaydi: sinov rejimida ilova "hozir bosilishi kerak" bo'lgan elementni
 * `data-right="1"` bilan belgilaydi. G'alaba ekrani chiqquncha shu elementlar bosiladi.
 */
export async function playToWin(page: Page, maxSteps = 500): Promise<number> {
  let steps = 0;
  let idle = 0;
  while (steps < maxSteps) {
    if (await page.getByTestId('win').isVisible().catch(() => false)) return steps;
    const el = page.locator('[data-right="1"]:visible').first();
    if ((await el.count()) > 0) {
      try {
        await el.click({ timeout: 1500, force: true });
        steps++;
        idle = 0;
      } catch {
        /* element yo'qolib ulgurdi: qayta qaraymiz */
      }
      await page.waitForTimeout(40);
    } else {
      idle++;
      if (idle > 150) break;
      await page.waitForTimeout(60);
    }
  }
  await expect(page.getByTestId('win')).toBeVisible({ timeout: 5000 });
  return steps;
}

/** Sahifa xatolarini yig'adi. */
export function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/favicon|telegram-web-app|net::ERR/.test(m.text())) errors.push(m.text());
  });
  return errors;
}

export function gameUrl(game: string, level: number, extra = ''): string {
  return `?e2e=1&demo=6&game=${game}&lvl=${level}${extra}`;
}
