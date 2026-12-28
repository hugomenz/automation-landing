const assert = require('node:assert/strict');
const path = require('node:path');

// Reuse browser-audit-v2's loopback origin, motion preference and external traffic block.
// A dedicated tab keeps the intercepted test enquiry away from the other form tests.
module.exports = async function verifyQaContact({ ctx, origin, services, catalogue, lang, width, out }) {
  const page = await ctx.newPage();
  page.setDefaultTimeout(7500);
  const de = lang === 'de';
  const application = de ? '/leistungen/angular-entwicklung/' : '/en/angular-development/';
  const qa = application + '#navigation-qa';
  const dialog = page.getByRole('dialog');
  const picker = dialog.locator('select');
  const message = dialog.locator('#contact-message');
  const testing = page.locator('[data-cta="contact-qa-' + lang + '"]');
  const development = page.locator('.final-cta [data-cta="contact-angular-' + lang + '"]');
  const filter = page.locator('.catalogue-filter').getByRole('button', { name: 'QA', exact: true });
  const evidence = page.locator('#qa-own-site a');
  const posts = [];
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', async route => {
    const request = route.request();
    if (request.method() === 'GET') return route.fallback();
    if (request.method() !== 'POST' || new URL(request.url()).hostname !== 'hook.eu1.make.com') {
      errors.push('Unexpected request method or destination');
      return route.abort();
    }
    posts.push(request.postDataJSON());
    return route.fulfill({ status: posts.length === 1 ? 503 : 202, body: 'local browser test' });
  });

  const capture = async name => {
    await page.evaluate(() => document.fonts.ready.then(() => true));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), name + ' overflow');
    await page.screenshot({ path: path.join(out, lang + '-' + width + '-qa-' + name + '.png'), animations: 'disabled' });
  };
  const focusContrast = async trigger => {
    const ratio = await trigger.evaluate(button => {
      const style = getComputedStyle(button);
      if (!button.matches(':focus-visible') || style.outlineStyle === 'none' || parseFloat(style.outlineWidth) < 2) return 0;
      // The existing outline has a 3px gap, so its adjacent colour is the CTA background.
      const luminance = rgb => {
        const [r, g, b] = rgb.match(/\d+/g).map(Number).map(x => x / 255)
          .map(x => x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      const ring = luminance(style.outlineColor);
      const background = luminance(getComputedStyle(button.closest('.final-cta')).backgroundColor);
      return (Math.max(ring, background) + 0.05) / (Math.min(ring, background) + 0.05);
    });
    assert(ratio >= 3, 'visible keyboard focus against the action area');
    return Number(ratio.toFixed(2));
  };
  const activate = async trigger => {
    await trigger.focus();
    await trigger.press('Enter');
    await dialog.waitFor();
    await page.waitForFunction(() => document.activeElement?.id === 'contact-dialog-title');
    assert(await dialog.evaluate(element => element.scrollWidth <= element.clientWidth + 1));
  };
  const close = async trigger => {
    await page.keyboard.press('Escape');
    await dialog.waitFor({ state: 'hidden' });
    await page.waitForFunction(el => document.activeElement === el, await trigger.elementHandle());
  };
  const verifyTesting = async () => {
    assert.equal(await picker.inputValue(), 'qa');
    assert.equal(await dialog.locator('#contact-dialog-title').innerText(),
      de ? 'Welchen Ablauf soll ich testen?' : 'Which workflow should I test?');
    const visibleCopy = await dialog.locator('h2, #contact-dialog-description, label[for=contact-message], option:checked').allTextContents();
    assert.doesNotMatch([...visibleCopy, await message.getAttribute('placeholder')].join(' '), /angular/i);
  };
  try {
    await page.goto(origin + services, { waitUntil: 'networkidle' });
    await page.locator('main a[href="' + qa + '"]').click();
    await page.waitForURL(origin + qa);
    await page.locator('#navigation-qa').waitFor();
    await page.locator('.final-cta').scrollIntoViewIfNeeded();
    await testing.focus();
    await page.keyboard.press('Tab');
    const angularFocus = await focusContrast(development);
    await page.keyboard.press('Shift+Tab');
    const qaFocus = await focusContrast(testing);
    await capture('choices');
    await activate(testing);
    await verifyTesting();
    await capture('testing');
    const draft = 'Test input only. One saved order appears twice.';
    await message.fill(draft);
    await picker.selectOption('angular');
    assert.equal(await message.inputValue(), '');
    await picker.selectOption('qa');
    assert.equal(await message.inputValue(), draft);
    await close(testing);
    await activate(development);
    assert.equal(await picker.inputValue(), 'angular');
    assert.match(await dialog.locator('h2').innerText(), /Angular/);
    assert.equal(await message.inputValue(), '');
    await capture('development');
    await close(development);

    await activate(testing);
    await verifyTesting();
    assert.equal(await message.inputValue(), draft);
    await dialog.locator('.discard').click();
    await dialog.locator('[type=submit]').click();
    await dialog.locator('#message-error').waitFor();
    assert.doesNotMatch(await dialog.locator('#message-error').innerText(), /angular/i);
    await close(testing);
    assert.equal(posts.length, 0, 'opening, switching, editing, discarding and invalid submission');

    await page.goto(origin + catalogue, { waitUntil: 'networkidle' });
    await page.locator('.task-toggle').press('Enter');
    await filter.press('Enter');
    await page.locator('.complete-list').waitFor();
    for (let i = 0; i < 2; i++) {
      await evidence.waitFor();
      assert.equal(await filter.getAttribute('aria-pressed'), 'true');
      await evidence.press('Enter');
      await page.waitForURL(origin + qa);
      await activate(testing);
      await verifyTesting();
      await close(testing);
      await page.goBack({ waitUntil: 'networkidle' });
      assert.equal(page.url(), origin + catalogue);
      await evidence.waitFor();
      assert.equal(await filter.getAttribute('aria-pressed'), 'true');
      assert.equal(await page.locator('.stitch-catalogue article[data-category]:visible').count(), 1);
    }
    await capture('back');
    await page.reload({ waitUntil: 'networkidle' });
    await evidence.waitFor();
    assert.equal(await filter.getAttribute('aria-pressed'), 'true');
    await page.goto(origin + catalogue + '#power-automate-form-intake');
    await page.locator('#power-automate-form-intake a').waitFor();
    if (!await filter.isVisible()) await page.locator('.task-toggle').click();
    assert.equal(await filter.getAttribute('aria-pressed'), 'false');

    await page.goto(origin + services, { waitUntil: 'networkidle' });
    await page.locator('main a[href="' + application + '"]').first().click();
    await page.waitForURL(origin + application);
    await activate(development);
    assert.equal(await picker.inputValue(), 'angular');
    await close(development);

    await page.goto(origin + catalogue, { waitUntil: 'networkidle' });
    await page.locator('.task-toggle').click();
    assert.equal(await filter.getAttribute('aria-pressed'), 'false', 'a fresh visit starts unfiltered');
    await filter.click();
    await page.locator('.complete-list').waitFor();
    await evidence.click();
    await page.waitForURL(origin + qa);
    await activate(testing);
    await verifyTesting();
    await dialog.locator('[formcontrolname=name]').fill('QA');
    await dialog.locator('[formcontrolname=email]').fill('qa@example.invalid');
    await message.fill(draft);
    await close(testing);
    await activate(testing);
    assert.equal(await message.inputValue(), draft);
    const beforeValidSubmit = posts.length;
    assert.equal(beforeValidSubmit, 0, 'no request before explicit submission of a valid form');

    const send = dialog.locator('[type=submit]');
    await send.click();
    await dialog.getByRole('alert').filter({ hasText: '503' }).waitFor();
    assert.equal(posts.length, 1);
    assert.equal(posts[0].contact_context, 'general');
    assert.equal(posts[0].contact_variant, 'qa');
    assert.equal(posts[0].message, draft);
    assert.equal(await message.inputValue(), draft);
    await send.click();
    await dialog.getByRole('status').waitFor();
    assert.equal(posts.length, 2);
    assert.deepEqual(posts[1], posts[0]);
    assert.equal(await message.inputValue(), '');
    assert.deepEqual(errors, []);
    return { entryPoints: ['services', 'catalogue'], browserBacks: 2, restoredFilter: 'QA',
      focusContrast: { qa: qaFocus, angular: angularFocus },
      beforeValidSubmit, interceptedOnly: [503, 202], developmentTopic: 'angular', testTopic: 'qa' };
  } catch (error) {
    await page.screenshot({ path: path.join(out, lang + '-' + width + '-qa-failure.png') });
    throw error;
  } finally {
    await page.close();
  }
};
