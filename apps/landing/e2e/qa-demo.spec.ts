import { test, expect } from '@playwright/test';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const evidence = resolve(process.cwd(), '../../review-evidence/qa-demo');
mkdirSync(evidence, { recursive: true });
const route = '/faelle/qa-tastatur/';

test('happy path, expected failure and repeat', async ({ page }) => {
  await page.goto(route);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Formular nur mit der Tastatur prüfen');
  await page.getByRole('button', { name: 'Lokal prüfen' }).click();
  await expect(page.getByRole('alert')).toContainText('markierten Felder');
  await expect(page.locator('#qa-person')).toBeFocused();
  await page.keyboard.type('Mara Beispiel');
  await page.keyboard.press('Tab');
  await expect(page.locator('#qa-reference')).toBeFocused();
  await page.keyboard.type('QA-020');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('keyboard-result')).toContainText('QA-020');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();
  await expect(page.locator('#qa-person')).toBeFocused();
  await page.keyboard.type('Nora Beispiel');
  await page.keyboard.press('Tab');
  await page.keyboard.type('QA-022');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Enter');
  await expect(page.getByTestId('keyboard-result')).toContainText('QA-022');
  await page.locator('h1').click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: resolve(evidence, 'desktop.png'), fullPage: true });
});

test('mobile, English route, keyboard and reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en/cases/qa-keyboard/');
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
