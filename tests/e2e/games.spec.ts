import { expect, test } from '@playwright/test';
import { gameUrl, playToWin, watchErrors } from './play';

const GAMES = ['rocket', 'passport', 'hello', 'dino', 'xray', 'rescue', 'build', 'time', 'robot', 'animals', 'weather', 'music'];

for (const game of GAMES) {
  for (const level of [0, 1, 2]) {
    test(`${game}: ${level}-bosqichda oxirigacha o'ynaladi`, async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(gameUrl(game, level));
      await expect(page.locator(`[data-game="${game}"]`)).toBeVisible();
      // Faoliyatlar menyusi bo'lsa, har bir faoliyat alohida o'ynaladi
      await page.waitForTimeout(400);
      const modes = await page.locator('[data-testid^="mode-"]').evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.testid!));
      if (modes.length === 0) {
        await playToWin(page);
      } else {
        for (const m of modes) {
          await page.goto(gameUrl(game, level));
          await page.getByTestId(m).click();
          await playToWin(page);
        }
      }
      expect(errors).toEqual([]);
    });
  }
}

test('rocket: viktorina ochilgan manzillar bilan ishlaydi', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto(gameUrl('rocket', 2, '&st=ro.oy,ro.mars,ro.venera,ro.merkuriy,ro.yupiter,ro.saturn,ro.quyosh'));
  await playToWin(page);
  expect(errors).toEqual([]);
});
