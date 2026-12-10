import { expect, test, type Page } from '@playwright/test';
import { watchErrors } from './play';

/** Ota-ona darvozasidagi misolni yechadi. */
async function passGate(page: Page): Promise<void> {
  const q = page.getByTestId('gate-q');
  await expect(q).toBeVisible();
  const a = Number(await q.getAttribute('data-a'));
  const b = Number(await q.getAttribute('data-b'));
  for (const d of String(a * b)) await page.getByTestId(`key-${d}`).click();
  await page.getByTestId('key-ok').click();
}

/** Birinchi ochilish: xush kelibsiz -> profil -> qiziqishlar -> xarita. */
async function onboard(page: Page, name = 'Aziza'): Promise<void> {
  await page.goto('?e2e=1');
  await page.getByTestId('start').click();
  await page.getByTestId('name').fill(name);
  await page.getByTestId('age-6').click();
  await page.getByTestId('setup-next').click();
  await page.getByTestId('setup-done').click();
  await page.locator('[data-testid^="int-"]').first().click();
  await page.getByTestId('int-done').click();
  await expect(page.getByTestId('isle-rocket')).toBeVisible();
}

test("birinchi ochilish: profil yaratiladi va qayta ochilganda saqlanib qoladi", async ({ page }) => {
  const errors = watchErrors(page);
  await onboard(page);
  await expect(page.getByTestId('me')).toContainText('Aziza');
  await page.goto('?e2e=1');
  await expect(page.getByTestId('isle-rocket')).toBeVisible();
  await expect(page.getByTestId('me')).toContainText('Aziza');
  expect(errors).toEqual([]);
});

test("albom ochiladi va xaritaga qaytadi", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('?e2e=1&demo=6&st=ro.oy');
  await page.getByTestId('album').click();
  await page.getByTestId('stk-ro.oy').click();
  await expect(page.getByTestId('card-title')).toHaveText('Oy');
  await page.getByTestId('card-close').click();
  await page.getByTestId('home').click();
  await expect(page.getByTestId('isle-rocket')).toBeVisible();
  expect(errors).toEqual([]);
});

test("ota-ona oynasi: darvoza, hisobot bloklari, sozlamalar va ma'lumotni o'chirish", async ({ page }) => {
  const errors = watchErrors(page);
  await onboard(page);
  await page.getByTestId('lock').click();
  await passGate(page);
  await expect(page.getByTestId('parent')).toBeVisible();
  for (const id of ['p-today', 'p-week', 'p-interest', 'p-skills', 'p-tips', 'p-goal', 'p-share']) {
    await expect(page.getByTestId(id), id).toBeAttached();
  }
  await page.getByTestId('tab-settings').click();
  await page.getByTestId('limit-30').click();
  await expect(page.getByTestId('limit-30')).toHaveClass(/is-on/);
  await expect(page.locator('a[href$="privacy.html"]')).toBeVisible();
  await page.getByTestId('wipe').click();
  await page.getByTestId('confirm-yes').click();
  await expect(page.getByTestId('start')).toBeVisible();
  await page.goto('?e2e=1');
  await expect(page.getByTestId('start')).toBeVisible();
  expect(errors).toEqual([]);
});

test("darvoza: uch marta xato javobdan keyin qulflanadi", async ({ page }) => {
  await page.goto('?e2e=1&demo=6');
  await page.getByTestId('lock').click();
  for (let i = 0; i < 3; i++) {
    await page.getByTestId('key-1').click();
    await page.getByTestId('key-ok').click();
  }
  await expect(page.getByTestId('gate-locked')).toBeVisible();
  await expect(page.getByTestId('key-1')).toBeDisabled();
});

test("vaqt tugadi: uyqu ekranidan faqat ota-ona orqali chiqiladi", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('?e2e=1&demo=6&screen=sleep');
  await expect(page.getByTestId('sleep-limit')).toBeVisible();
  await page.getByTestId('sleep-lock').click();
  await passGate(page);
  await expect(page.getByTestId('isle-rocket')).toBeVisible();
  expect(errors).toEqual([]);
});

test("xaritadan o'yin ochiladi", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('?e2e=1&demo=6');
  await page.getByTestId('isle-rocket').click();
  await expect(page.locator('[data-game="rocket"]')).toBeVisible();
  expect(errors).toEqual([]);
});

test("maxfiylik sahifasi va litsenziyalar ochiladi", async ({ page }) => {
  await page.goto('privacy.html');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Maxfiylik siyosati');
  const res = await page.request.get('litsenziyalar.txt');
  expect(res.ok()).toBe(true);
  expect(await res.text()).toContain('Fluent Emoji');
});

test("xarita: orol rasmlari yuklanadi, yuklanmasa oddiy orol ko'rinadi", async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('?e2e=1&demo=6');
  await expect(page.locator('[data-testid="isle-rocket"] .isle__art.is-ok')).toBeVisible();
  await expect(page.locator('[data-testid="isle-rocket"] .isle__stub')).toHaveCount(0);

  const off = await page.context().newPage();
  await off.route('**/img/g/**', (r) => r.abort());
  await off.goto('?e2e=1&demo=6');
  await expect(off.locator('[data-testid="isle-rocket"] .isle__art.is-fail')).toBeVisible();
  await expect(off.locator('[data-testid="isle-rocket"] .isle__stub')).toBeVisible();
  await expect(off.locator('[data-testid="isle-rocket"] .isle__img')).toHaveCount(0);
  expect(errors).toEqual([]);
});
