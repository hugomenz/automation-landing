import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const evidence = resolve(process.cwd(), '../../review-evidence/qa-demo');
mkdirSync(evidence, { recursive: true });
const route = '/faelle/qa-wiederholen/';

test('happy path, expected failure and repeat', async ({ page }) => {
  await page.goto(route);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Fehler beheben, Eingabe behalten');
  await page.getByLabel('Name', { exact: true }).fill('Mara Beispiel');
  await page.getByLabel('Prüfgegenstand').fill('Etikett QA-021');
  await page.getByRole('button', { name: 'Zur Prüfung' }).click();
  await expect(page.locator('.qa-review')).toContainText('Mara Beispiel');
  await page.getByRole('button', { name: 'Lokal bestätigen' }).click();
  await expect(page.getByRole('alert')).toContainText('Eingaben bleiben erhalten');
  await expect(page.locator('.qa-review')).toContainText('Etikett QA-021');
  await page.getByRole('button', { name: 'Erneut versuchen' }).click();
  await expect(page.getByTestId('retry-result')).toContainText('zwei Versuchen');
  await page.getByRole('button', { name: 'Neu beginnen' }).click();
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('');
  await page.locator('h1').click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: resolve(evidence, 'desktop.png'), fullPage: true });
});

test('mobile, English route, keyboard and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/cases/qa-retry/');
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
