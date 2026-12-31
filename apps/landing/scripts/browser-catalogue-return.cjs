// Prerendered catalogue regression. Chromium and playwright-core are supplied by the caller.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright-core');

const [build = 'dist/landing/browser', report = 'catalogue-return.json'] = process.argv.slice(2);
const root = path.resolve(build);
const viewports = { 320: 800, 390: 844, 1440: 900 };
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2',
  '.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.jfif':'image/jpeg'};
const server = http.createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost');
  const pathname = decodeURIComponent(url.pathname);
  const file = path.resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
  if (request.method !== 'GET' || !file.startsWith(root + path.sep) || !fs.existsSync(file)) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
});

function cases() {
  const plan = [];
  const append = (count, width, lang) => {
    for (let i = 0; i < count; i++) {
      plan.push({
        id: plan.length + 1, width, lang,
        method: width < 500 && i % 2 === 1 ? 'touch' : 'keyboard',
        fragment: width === 390 && lang === 'de' || i % 3 === 0 ? 'group'
          : i % 3 === 1 ? 'row' : 'expand',
      });
    }
  };
  if (process.env.QA_SCROLL_MATRIX === '1') {
    append(20,390,'de');
    append(10,390,'en');
    append(3,320,'de');
    append(2,320,'en');
    append(2,1440,'de');
    append(3,1440,'en');
  } else {
    append(Number(process.env.QA_SCROLL_REPEATS || 1),390,'de');
  }
  return plan;
}

async function snapshot(link) {
  return link.evaluate(element => {
    const bounds = element.getBoundingClientRect();
    const header = document.querySelector('app-header').getBoundingClientRect();
    return {
      scrollY, rowY: bounds.top, rowHeight: bounds.height, height: innerHeight, width: innerWidth,
      focused: document.activeElement === element, focusVisible: element.matches(':focus-visible'),
      visible: bounds.bottom > header.bottom && bounds.top < innerHeight, fonts: document.fonts.status,
      expanded: element.closest('.workflow-group').querySelector('.expand-group').getAttribute('aria-expanded'),
    };
  });
}

async function check(browser, origin, scenario) {
  const { width, lang, method, fragment } = scenario;
  const mobile = width < 500;
  const viewport = { width, height: viewports[width] };
  const context = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile, reducedMotion: 'reduce', serviceWorkers: 'block' });
  const page = await context.newPage();
  page.setDefaultTimeout(14000);
  const errors = [];
  const completed = [];
  const fontRequests = [];
  let holdFont = null;
  page.on('pageerror', error => errors.push(String(error)));
  await context.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.method() !== 'GET' || url.origin !== origin) return route.abort();
    if (holdFont && request.resourceType() === 'font') {
      fontRequests.push(url.pathname);
      // Network timing only. The loaded face and the actual site code stay intact.
      await holdFont;
    }
    return route.continue();
  });
  await context.routeWebSocket('**/*', socket => socket.close());
  const catalogue = origin + (lang === 'de' ? '/workflows/' : '/en/cases/');
  let entry = catalogue;
  const group = page.locator('[data-platform="Power Automate"]');
  const id = fragment === 'row' ? 'power-automate-review-queue' : 'power-automate-operations-summary';
  const link = group.locator('#' + id + ' a');
  const result = { ...scenario, returns: completed, errors: [], fontRequests };
  try {
    if (fragment === 'group') entry += '#power-automate-workflows';
    if (fragment === 'row') entry += '#' + id;
    await page.goto(entry, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    if (fragment === 'expand') await group.locator('.expand-group').click();
    await link.waitFor();
    await link.evaluate(element => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    if (method === 'keyboard') await link.focus();
    const before = result.before = await snapshot(link);
    const href = origin + await link.getAttribute('href');
    if (method === 'touch') await link.tap();
    else await link.press('Enter');
    await page.waitForURL(href, { waitUntil: 'domcontentloaded' });
    await page.locator('main .workflow-overview').waitFor();

    for (let back = 0; back < 2; back++) {
      let release;
      const startFonts = fontRequests.length;
      holdFont = new Promise(resolve => { release = resolve; });
      let pending;
      try {
        await page.goBack({ waitUntil: 'domcontentloaded' });
        assert.equal(page.url(), entry);
        await link.and(page.locator(':focus')).waitFor();
        await page.waitForFunction(() => document.fonts.status === 'loading');
        pending = await snapshot(link);
        assert(fontRequests.length > startFonts, 'the return requested a held local font');
      } finally {
        release();
        holdFont = null;
      }
      await page.waitForLoadState('load');
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const settled = await snapshot(link);
      completed.push({
        pending, settled,
        pendingRowDelta: +(pending.rowY - before.rowY).toFixed(2),
        settledScrollDelta: settled.scrollY - before.scrollY,
        settledRowDelta: +(settled.rowY - before.rowY).toFixed(2),
      });
      if (back === 0) {
        await page.goForward({ waitUntil: 'domcontentloaded' });
        await page.waitForURL(href);
        await page.locator('main .workflow-overview').waitFor();
      }
    }

    for (const sample of completed) {
      assert(Math.abs(sample.pendingRowDelta) < 8, 'row moved while fonts loaded: ' + sample.pendingRowDelta);
      assert(Math.abs(sample.settledScrollDelta) < 8, 'scroll moved after layout settled: ' + sample.settledScrollDelta);
      assert(Math.abs(sample.settledRowDelta) < 8, 'row moved after layout settled: ' + sample.settledRowDelta);
      for (const state of [sample.pending, sample.settled]) {
        assert(state.focused && state.visible && state.expanded === 'true', 'the same expanded row stays visible and focused');
        if (method === 'keyboard') assert(state.focusVisible, 'the keyboard focus indicator is visible');
      }
    }
    assert.deepEqual(errors, []);
  } catch (error) {
    result.errors.push(error.message);
  } finally {
    await context.close();
  }
  return result;
}

async function main() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome',
    args: ['--no-sandbox', '--disable-background-networking', '--disable-component-update', '--no-proxy-server'],
  });
  const plan = cases();
  const results = [];
  try {
    for (const scenario of plan) {
      const result = await check(browser, origin, scenario);
      results.push(result);
      fs.writeFileSync(report, JSON.stringify({ chromium: browser.version(), total: plan.length, results }, null, 2) + '\n');
      const deltas = result.returns.map(sample => [sample.pendingRowDelta, sample.settledScrollDelta]);
      console.log(result.errors.length ? 'FAIL' : 'PASS', scenario.id, scenario.lang, scenario.width,
        scenario.method, scenario.fragment, JSON.stringify(deltas), ...result.errors);
    }
    const passed = results.filter(result => !result.errors.length).length;
    console.log(`${passed}/${plan.length} catalogue returns (two back navigations per check)`);
    if (passed !== plan.length) process.exitCode = 1;
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch(error => { console.error(error); server.close(); process.exitCode = 1; });
