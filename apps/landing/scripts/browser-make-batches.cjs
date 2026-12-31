// From apps/landing, after npm run build. Use the same Chromium setup as browser-audit-v2.cjs.
// CHROME_BIN=/path/to/chrome node scripts/browser-make-batches.cjs [optional-screenshot-directory]
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const root = path.resolve('dist/landing/browser');
const output = process.argv[2];
const cases = [
  ['make-installation', 'montagetermin', 'installation-date', 4],
  ['make-extra-cleaning', 'sonderreinigung', 'extra-cleaning', 9],
  ['make-drying', 'trocknungsbelege', 'drying-records', 6],
  ['make-rental', 'mietbuehne', 'shared-lift', 7],
];
const mime = {
  html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', jpg: 'image/jpeg',
  webp: 'image/webp', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2', json: 'application/json',
};
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const name = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
  const file = path.resolve(root, '.' + name);
  if (req.method !== 'GET' || !file.startsWith(root + path.sep) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
    return res.writeHead(404).end();
  }
  res.setHeader('Content-Type', mime[file.split('.').pop()] || 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});

async function audit(browser, base, width, lang) {
  const ctx = await browser.newContext({ viewport: { width, height: 860 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const warnings = [];
  await ctx.route('**/*', route => {
    const request = route.request();
    if (request.method() !== 'GET') warnings.push(request.method());
    if (request.method() !== 'GET' || new URL(request.url()).origin !== base) return route.abort();
    return route.continue();
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(15000);
  page.on('pageerror', e => warnings.push(e.message));
  const directory = lang === 'de' ? '/workflows/' : '/en/cases/';
  await page.goto(base + directory);
  const group = page.locator('.workflow-group[data-platform="Make"]');
  const expand = group.locator('button.expand-group');
  const visible = group.locator('article:visible');
  const makeLinks = () => visible.locator('a').evaluateAll(links => links.map(a => a.pathname));
  assert.equal(await visible.count(), 3);
  await expand.press('Enter');
  await group.locator('[aria-expanded="true"]').waitFor();
  assert(await expand.evaluate(el => el === document.activeElement));
  const grouped = await makeLinks();
  assert.equal(new Set(grouped).size, 6);
  await page.locator('.view-all').click();
  await page.locator('.complete-list').waitFor();
  assert.deepEqual(await makeLinks(), grouped);
  const allRows = page.locator('.complete-list article:visible');
  const inventory = await allRows.evaluateAll(rows => rows.map(row => row.dataset.technologies.split('|')));
  await page.locator('.task-toggle').click();
  const tech = page.locator('select.technology-filter');
  const names = await tech.evaluate(el => Object.fromEntries(Array.from(el.options, o => [o.value, o.text])));
  const counts = {};
  for (const name of new Set(inventory.flat())) {
    counts[name] = inventory.filter(row => row.includes(name)).length;
    assert.equal(names[name], name + ' (' + counts[name] + ')');
  }
  console.log('Inventory', lang, width, inventory.length, JSON.stringify(counts));
  await tech.selectOption('Make');
  await page.locator('.remove-filter').filter({hasText:'Make'}).waitFor();
  assert.equal(await tech.inputValue(), 'Make');
  assert.equal(await allRows.count(), 6);
  assert.deepEqual(await makeLinks(), grouped);
  await page.locator('.reset-filters').click();
  await page.locator('.remove-filter').waitFor({state:'detached'});
  assert.equal(await tech.inputValue(), 'all');
  assert.equal(await allRows.count(), inventory.length);
  await page.locator('.view-groups').click();
  await page.locator('.platform-groups').waitFor();
  for (const [id, de, en, rows] of cases) {
    const route = directory + 'make/' + (lang === 'de' ? de : en) + '/';
    const entry = group.locator('article#' + id + ' a');
    await entry.waitFor();
    await entry.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await entry.focus();
    const top = await page.evaluate(() => scrollY);
    assert.equal(await entry.getAttribute('href'), route);
    await entry.press('Enter');
    await page.waitForURL(base + route);
    const proof = page.locator('#result .batch-proof');
    await proof.scrollIntoViewIfNeeded();
    assert.equal(await proof.locator('tbody tr').count(), rows);
    assert.ok(await proof.locator('caption').isVisible());
    assert.equal(await proof.locator('th[scope="col"]').count(), 2);
    assert.equal(await proof.locator('th[scope="row"]').count(), rows);
    assert.equal((await page.locator('app-header #primary-nav a[href="' + directory + '"]').textContent()).trim(), 'Workflows');
    for (const selector of ['#workflow img', '#result .batch-proof img']) {
      const img = page.locator(selector);
      await img.scrollIntoViewIfNeeded();
      assert.ok((await img.getAttribute('alt'))?.trim());
      await img.evaluate(el => el.decode());
      const [natural, rendered] = await img.evaluate(el => [el.naturalWidth, el.getBoundingClientRect().width]);
      assert.ok(rendered > 0 && rendered <= natural + 2, [route, width, selector, natural, rendered].join(' '));
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + ' overflow');
    if (output) await proof.screenshot({ path: path.join(output, [id, lang, width].join('-') + '.png') });
    const cta = page.locator('#contact .final-cta-action button');
    await cta.click();
    await page.locator('[role="dialog"] #contact-dialog-title').waitFor();
    await page.keyboard.press('Escape');
    await page.locator('[role="dialog"]').waitFor({ state: 'hidden' });
    await page.waitForFunction(el => document.activeElement === el, await cta.elementHandle());
    await page.goBack({ waitUntil: 'load' });
    await page.waitForFunction(row => document.activeElement === document.getElementById(row)?.querySelector('a'), id);
    assert.equal(await expand.getAttribute('aria-expanded'), 'true');
    assert(Math.abs(top - await page.evaluate(() => scrollY)) < 8, 'restore scroll ' + id);
    console.log('OK', width, route, rows);
  }
  assert.deepEqual(warnings, []);
  await ctx.close();
}

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_BIN });
  try {
    for (const width of [360, 1366]) for (const lang of ['de', 'en']) await audit(browser, base, width, lang);
  } finally {
    await browser.close();
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(() => server.close());
