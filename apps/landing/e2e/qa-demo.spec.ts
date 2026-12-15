import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const evidence = resolve(process.cwd(), '../../review-evidence/qa-demo');
mkdirSync(evidence, { recursive: true });
const route = '/faelle/qa-mobil-vergleich/';

test('happy path, expected failure and repeat', async ({ page }) => {
  await page.goto(route);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Mobiles Layout vergleichen');
  await page.setViewportSize({ width: 390, height: 844 });
  const fixture = page.getByTestId('visual-fixture');
  const reference = await fixture.screenshot({ path: resolve(evidence, 'reference.png') });
  await page.getByRole('button', { name: 'Absichtlicher Fehler' }).click();
  await expect(page.getByRole('status')).toContainText('Absichtliche Abweichung');
  const changed = await fixture.screenshot({ path: resolve(evidence, 'intentional-difference.png') });
  expect(changed.equals(reference)).toBe(false);
  await page.getByRole('button', { name: 'Referenz' }).click();
  const repeated = await fixture.screenshot();
  expect(repeated.equals(reference)).toBe(true);
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.locator('h1').click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: resolve(evidence, 'desktop.png'), fullPage: true });
});

test('mobile, English route, keyboard and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/cases/qa-visual-mobile/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('.qa-stage')).toBeVisible();
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', 390);
  await page.getByRole('link', { name: /Workflows/i }).first().focus();
  await page.keyboard.press('Tab');
  await page.locator('h1').click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: resolve(evidence, 'mobile.png'), fullPage: true });
  await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
  await expect(page.locator('body')).toHaveJSProperty('scrollWidth', 390);
});
