// Run from apps/landing after build:legal-local, with the same Playwright setup as Landing CI.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require('playwright-core');

const root = path.resolve('dist/legal-local/browser');
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'web83-qa-'));
const site = 'https://www.hugomenz.de';
const copy = {
  de: { imprint: '/impressum/', privacy: '/datenschutz/', contact: '/kontakt/',
    service: '/leistungen/prozessautomatisierung/', titles: ['Impressum', 'Datenschutz'] },
  en: { imprint: '/en/legal/', privacy: '/en/privacy/', contact: '/en/contact/',
    service: '/en/process-automation/', titles: ['Legal notice', 'Privacy notice'] },
};

function verifyHtml() {
  const xml = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  const pages = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), m => new URL(m[1]).pathname);
  for (const { imprint, privacy } of Object.values(copy)) {
    assert(!pages.includes(imprint) && !pages.includes(privacy));
    pages.push(imprint, privacy);
  }
  for (const route of pages) {
    const html = fs.readFileSync(path.join(root, route, 'index.html'), 'utf8');
    const lang = route.startsWith('/en/') ? 'en' : 'de';
    const { imprint, privacy, contact } = copy[lang];
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? '';
    for (const target of [imprint, privacy]) {
      assert.equal(footer.split('href="' + target + '"').length, 2, route);
    }
    if (route === contact) {
      const form = html.match(/<form\b[\s\S]*?<\/form>/)?.[0] ?? '';
      const link = form.indexOf('href="' + privacy + '"');
      assert(link >= 0 && link < form.indexOf('type="submit"'));
    }
    if (route === imprint || route === privacy) {
      const kind = route === imprint ? 'imprint' : 'privacy';
      assert(html.includes('<html lang="' + lang + '"'));
      assert(html.includes('rel="canonical" href="' + site + route + '"'));
      assert(html.includes('name="robots" content="noindex,nofollow"'));
      assert.equal(html.match(/<h1\b/g)?.length, 1);
      for (const [locale, target] of [['de-DE', copy.de[kind]], ['en', copy.en[kind]], ['x-default', copy.de[kind]]]) {
        assert(html.includes('hreflang="' + locale + '" href="' + site + target + '"'));
      }
    }
  }
  console.log(pages.length, 'prerendered footers and both contact forms verified');
}

const mime = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html; charset=utf-8',
  '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1');
  const file = path.resolve(root, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''));
  if (req.method !== 'GET' || !file.startsWith(root + path.sep) || !fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
    res.writeHead(404).end();
    return;
  }
  res.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
  res.setHeader('Content-Security-Policy', "connect-src 'self'; form-action 'none'");
  fs.createReadStream(file).pipe(res);
});

async function checkLink(link) {
  const metrics = await link.evaluate(el => {
    function luminance(rgb) {
      const [r, g, b] = rgb.match(/[\d.]+/g).slice(0, 3).map(v => v / 255)
        .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
      return .2126 * r + .7152 * g + .0722 * b;
    }
    let bg = el;
    while (bg && getComputedStyle(bg).backgroundColor === 'rgba(0, 0, 0, 0)') bg = bg.parentElement;
    const style = getComputedStyle(el);
    const background = luminance(bg ? getComputedStyle(bg).backgroundColor : 'rgb(255,255,255)');
    const contrast = color => (background + .05) / (luminance(color) + .05);
    const rect = el.getBoundingClientRect();
    return {
      focused: el.matches(':focus-visible') && parseFloat(style.outlineWidth) >= 2,
      contrast: contrast(style.color), outline: contrast(style.outlineColor), height: rect.height,
      visible: el.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)),
    };
  });
  assert(metrics.focused && metrics.visible && metrics.height >= 24, JSON.stringify(metrics));
  assert(metrics.contrast >= 4.5 && metrics.outline >= 3, JSON.stringify(metrics));
  return metrics.contrast.toFixed(2);
}

async function run() {
  verifyHtml();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  console.log('Private screenshots', out);
  try {
    for (const width of [390, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: width === 390 ? 844 : 960 },
        reducedMotion: 'reduce', serviceWorkers: 'block' });
      let blocked = 0;
      await context.route('**/*', route => {
        if (route.request().method() === 'GET' && new URL(route.request().url()).origin === origin) return route.continue();
        blocked++;
        return route.abort();
      });
      const errors = [];
      context.on('page', tab => tab.on('pageerror', error => errors.push(error.name)));
      const page = await context.newPage();
      page.setDefaultTimeout(7500);
      const visit = async route => {
        assert.equal((await page.goto(origin + route)).status(), 200);
        await page.evaluate(() => document.fonts.ready);
      };
      const reflow = async () => assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      for (const [lang, data] of Object.entries(copy)) {
        const shot = name => page.screenshot({ path: path.join(out, lang + '-' + width + '-' + name + '.png') });
        const other = lang === 'de' ? copy.en : copy.de;
        for (const kind of ['imprint', 'privacy']) {
          await visit(lang === 'de' ? '/' : '/en/');
          assert.equal(await page.locator('#platforms li').count(), 14);
          const link = page.locator('footer a[href="' + data[kind] + '"]');
          await link.focus();
          await page.keyboard.press('Shift+Tab');
          await page.keyboard.press('Tab');
          const contrast = await checkLink(link);
          if (kind === 'imprint') {
            await page.locator('footer').screenshot({ path: path.join(out, lang + '-' + width + '-footer.png') });
          }
          await Promise.all([page.waitForURL(origin + data[kind]), page.keyboard.press('Enter')]);
          assert.equal(await page.locator('main h1').innerText(), data.titles[kind === 'imprint' ? 0 : 1]);
          assert.equal(await page.locator('.language-link').getAttribute('href'), other[kind]);
          await reflow();
          await shot(kind);
          await page.evaluate(() => document.documentElement.style.fontSize = '200%');
          await reflow();
          console.log(lang, width, kind, 'footer contrast', contrast);
        }
        await visit(lang === 'de' ? '/faelle/' : '/en/cases/');
        const rows = page.locator('article[data-technologies]');
        assert.equal(await rows.count(), 47);
        assert.equal(await rows.evaluateAll(items =>
          new Set(items.flatMap(item => item.dataset.technologies.split('|'))).size), 15);
        for (const mode of ['inline', 'modal']) {
          await visit(mode === 'inline' ? data.contact : data.service);
          if (mode === 'modal') await page.locator('button[data-cta="contact-process-automation-' + lang + '"]').first().click();
          const form = page.locator(mode === 'inline' ? '#contact-form' : '#contact-dialog-form');
          const field = form.locator('textarea');
          const link = form.locator('a.privacy-link');
          const email = form.locator('input[type="email"]');
          await email.fill('invalid');
          assert(await email.evaluate(el => el.validity.typeMismatch));
          await email.fill('qa@example.invalid');
          assert(await email.evaluate(el => el.validity.valid));
          await email.clear();
          const draft = 'Synthetic enquiry for local testing only.';
          await field.fill(draft);
          await page.keyboard.press('Tab');
          const contrast = await checkLink(link);
          assert.equal(await link.getAttribute('target'), '_blank');
          await reflow();
          await shot(mode);
          const [notice] = await Promise.all([context.waitForEvent('page', { timeout: 7500 }), page.keyboard.press('Enter')]);
          await notice.waitForLoadState();
          assert.equal(notice.url(), origin + data.privacy);
          assert.equal(await notice.locator('main h1').innerText(), data.titles[1]);
          await notice.close();
          assert.equal(await field.inputValue(), draft);
          await page.keyboard.press('Tab');
          assert(await form.locator('button[type="submit"]').evaluate(el => el === document.activeElement));
          if (mode === 'inline') {
            for (const route of [data.imprint, data.privacy]) {
              const footer = page.locator('footer a[href="' + route + '"]');
              assert.match(await footer.innerText(), lang === 'de' ? /neuer Tab/ : /new tab/);
              const [tab] = await Promise.all([context.waitForEvent('page', { timeout: 7500 }), footer.click()]);
              await tab.waitForLoadState();
              assert.equal(tab.url(), origin + route);
              await tab.close();
              assert.equal(await field.inputValue(), draft);
            }
          }
          await form.locator('.discard').click();
          assert.equal(await field.inputValue(), '');
          await field.fill(draft);
          if (mode === 'modal') {
            await page.keyboard.press('Escape');
            await page.locator('button[data-cta="contact-process-automation-' + lang + '"]').first().click();
            assert.equal(await field.inputValue(), draft);
          }
          // No fetch can reach the network, even if a future build wires a destination by mistake.
          await page.evaluate(() => {
            window.previewFetches = 0;
            window.fetch = async () => {
              window.previewFetches++;
              throw new Error('Unexpected preview fetch');
            };
          });
          await form.locator('input[type="text"]').fill('Local QA');
          await email.fill('qa@example.invalid');
          assert(await form.evaluate(el => el.checkValidity()));
          await form.locator('button[type="submit"]').click();
          const alert = form.locator('[role="alert"]');
          await alert.waitFor();
          assert.match(await alert.innerText(), lang === 'de' ? /derzeit nicht verfügbar/ : /currently unavailable/);
          assert.equal(await page.evaluate(() => window.previewFetches), 0);
          assert.equal(blocked, 0);
          assert.equal(await field.inputValue(), draft);
          console.log(lang, width, mode, 'privacy contrast', contrast, 'valid submit: 0 fetches, 0 outbound requests');
        }
      }
      assert.equal(blocked, 0, 'unexpected outbound request or non-GET attempt');
      assert.deepEqual(errors, []);
      await context.close();
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => server.close());
