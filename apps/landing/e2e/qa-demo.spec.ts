import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const evidence = resolve(process.cwd(), '../../review-evidence/qa-demo');
mkdirSync(evidence, { recursive: true });
const route = '/faelle/qa-einmal-speichern/';

test('happy path, expected failure and repeat', async ({ page }) => {
  await page.goto(route);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Doppelklick, ein Eintrag');
  await page.getByRole('button', { name: 'Eintrag speichern' }).dblclick();
  await expect(page.getByTestId('saved-count')).toContainText('1');
  await expect(page.getByTestId('saved-count')).not.toContainText('2');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();
  await page.getByLabel('Nächsten Versuch scheitern lassen').check();
  await page.getByRole('button', { name: 'Eintrag speichern' }).click();
  await expect(page.getByRole('alert')).toContainText('Testfehler');
  await page.getByRole('button', { name: 'Eintrag speichern' }).click();
  await expect(page.getByTestId('saved-count')).toContainText('1');
  await page.locator('h1').click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: resolve(evidence, 'desktop.png'), fullPage: true });
});

test('mobile, English route, keyboard and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/cases/qa-single-submit/');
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
