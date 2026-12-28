const assert = require('node:assert/strict');

module.exports = async function checkDirectory(page, categories, de) {
  assert.equal(await page.locator('h1').innerText(), 'Workflows');
  const path = de ? '/faelle/' : '/en/cases/';
  assert.equal((await page.locator('app-header #primary-nav a[href="' + path + '"]').textContent()).trim(), 'Workflows');
  assert.equal(await page.locator('.catalog-archive, .catalog-anchors a, [data-designer-archive]').count(), 0);
  for (const platform of ['Mistral', 'MCP', 'Power Automate']) {
    const group = page.locator('.workflow-group[data-platform="' + platform + '"]');
    assert(await group.locator('h2').isVisible(), platform);
    assert.equal(await group.locator('article:visible').count(), 3);
  }
  const rows = page.locator('.stitch-catalogue article[data-category]');
  const shown = rows.filter({ visible: true });
  const waitForState = async (locator, attr, value) => {
    const el = await locator.elementHandle();
    await page.waitForFunction(([element,key,wanted]) => element.getAttribute(key) === wanted, [el,attr,value]);
  };
  const choose = async locator => {
    await locator.click();
    await waitForState(locator,'aria-pressed','true');
  };
  const inventory = await rows.evaluateAll(nodes => nodes.map(row => ({
    id: row.id, task: row.dataset.category, tools: row.dataset.technologies.split('|'),
    href: row.querySelector('a').getAttribute('href'),
  })));
  const total = inventory.length;
  const make = inventory.filter(row => row.tools.includes('Make'));
  assert.equal(make.length, 6);
  assert.equal(make.filter(row => row.task === 'orders').length, 4);
  assert.equal(make.find(row => row.id === 'make-document-review')?.task, 'accounting');
  assert.equal(make.find(row => row.id === 'make-drying')?.task, 'property');
  assert.equal(total, 47);
  assert.equal(new Set(inventory.map(r => r.id)).size, total);
  assert.equal(new Set(inventory.map(r => r.href)).size, total);
  assert.equal(await page.locator('.stitch-catalogue img').count(), 0);
  assert.equal(await page.locator('#lexware-access a').getAttribute('href'),
    de ? '/faelle/n8n/lexware-zugriff/' : '/en/cases/n8n/lexware-access/');
  const toggle = page.locator('.task-toggle');
  const badge = toggle.locator('.filter-count');
  const panel = page.locator('#filter-options');
  const tech = panel.locator('.technology-filter');
  assert.equal(await toggle.getAttribute('aria-controls'), 'filter-options');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(await panel.isVisible(), false);
  assert.equal(await badge.innerText(), '0');
  assert(await page.locator('.case-facets').evaluate(el => el.offsetHeight <= 60));
  assert(await shown.first().evaluate(el => el.getBoundingClientRect().bottom <= innerHeight));
  await toggle.press('Enter');
  await panel.waitFor();
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(await panel.getByRole('group').count(), 2);
  assert(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
  const byName = name => tech.getByRole('button', { name, exact: true });
  const buttons = tech.locator('button');
  const expectedTools = new Set(inventory.flatMap(r => r.tools));
  assert.equal(await buttons.count(), expectedTools.size + 1);
  for (const name of expectedTools) {
    const option = byName(name);
    assert(await option.isVisible(), name);
    assert.equal(Number(await option.locator('span').innerText()), inventory.filter(r => r.tools.includes(name)).length);
  }
  const selected = panel.locator('button[aria-pressed=true]');
  assert.equal(await selected.count(), 2);
  assert(await selected.evaluateAll(buttons => buttons.every(button => {
    const style = getComputedStyle(button);
    return style.color !== style.backgroundColor && style.backgroundColor !== getComputedStyle(button.nextElementSibling).backgroundColor;
  })), 'active filter labels must remain legible');
  await byName('Power Automate').press('Escape');
  await panel.waitFor({state:'hidden'});
  assert(await toggle.evaluate(el => el === document.activeElement));
  const groups = page.locator('.workflow-group');
  const counts = await groups.evaluateAll(nodes => nodes.map(group => group.querySelectorAll('article').length));
  const overview = counts.reduce((sum,n) => sum + Math.min(3,n), 0);
  assert.equal(await shown.count(), overview);
  const visibleIds = () => shown.evaluateAll(nodes => nodes.map(n => n.id));
  for (const [i,count] of counts.entries()) {
    const group = groups.nth(i);
    const more = group.locator('.expand-group');
    assert.equal(await group.locator('article:visible').count(), Math.min(count,3));
    assert.equal(await more.count(), count > 3 ? 1 : 0);
    if (count <= 3) continue;
    assert.equal(await more.getAttribute('aria-expanded'), 'false');
    await more.focus();
    await more.press('Enter');
    await waitForState(more,'aria-expanded','true');
    assert.equal(await more.getAttribute('aria-expanded'), 'true');
    assert.equal(await group.locator('article:visible').count(), count);
    assert(await more.evaluate(button => document.activeElement === button &&
      button.getAttribute('aria-controls').split(' ').every(id => document.getElementById(id)?.checkVisibility())));
    await more.press('Space');
    await waitForState(more,'aria-expanded','false');
    assert.equal(await more.getAttribute('aria-expanded'), 'false');
  }
  const view = page.locator('.view-all');
  await view.click();
  await page.locator('.complete-list').waitFor();
  assert.deepEqual(await visibleIds(), inventory.map(row => row.id));
  assert.equal(await page.locator('.expand-group').count(), 0);
  await page.locator('.view-groups').click();
  await page.locator('.platform-groups').waitFor();
  await page.locator('.task-toggle').click();
  const filters = page.locator('.catalogue-filter button');
  assert.equal(await filters.count(), categories.length);
  for (const [i,task] of categories.entries()) {
    const filter = filters.nth(i);
    await choose(filter);
    assert.equal(await filter.getAttribute('aria-pressed'), 'true');
    assert.equal(await page.locator('.catalogue-filter button[aria-pressed=true]').count(), 1);
    assert(await filter.evaluate(button => document.activeElement === button));
    if (task === 'all') assert.equal(await shown.count(), overview);
    else {
      const expected = inventory.filter(r => r.task === task);
      assert(expected.length > 0, task);
      assert.deepEqual(await visibleIds(), expected.map(r => r.id));
      if (task === 'repair') assert(await page.locator('#retry-repair a').isVisible());
    }
  }
  await choose(filters.first());
  for (const name of ['Make','Power Automate','Mistral']) {
    await choose(byName(name));
    const matches = inventory.filter(r => r.tools.includes(name));
    assert.deepEqual(await visibleIds(), matches.map(row => row.id));
    assert.equal(matches.length, { Make: 6, Mistral: 9, 'Power Automate': 8 }[name]);
    for (const [i,task] of categories.entries()) {
      await choose(filters.nth(i));
      const expected = matches.filter(row => task === 'all' || row.task === task);
      assert.deepEqual(await visibleIds(), expected.map(row => row.id));
      assert.equal(await page.locator('.empty-results').isVisible(), !expected.length);
      assert.equal(await buttons.count(), expectedTools.size + 1);
    }
    await choose(filters.first());
  }
  await choose(filters.nth(categories.indexOf('software')));
  assert.equal(await badge.innerText(), '2');
  await filters.nth(categories.indexOf('software')).press('Escape');
  await panel.waitFor({state:'hidden'});
  assert(await toggle.evaluate(el => el === document.activeElement));
  assert.equal(await page.locator('.remove-filter').count(), 2);
  assert.equal(await page.locator('.empty-results').isVisible(), true);
  await page.locator('.empty-results button').click();
  await waitForState(filters.first(),'aria-pressed','true');
  assert.equal(await shown.count(), 9);
  assert.equal(await badge.innerText(), '1');
  await toggle.click();
  await choose(filters.nth(categories.indexOf('software')));
  await panel.locator('.show-results').click();
  await panel.waitFor({state:'hidden'});
  await page.locator('.remove-filter').last().press('Enter');
  await waitForState(filters.first(),'aria-pressed','true');
  assert.equal(await shown.count(), 9);
  assert.equal(await badge.innerText(), '1');
  assert(await toggle.evaluate(el => el === document.activeElement));
  await page.locator('.reset-filters').click();
  assert.equal(await badge.innerText(), '0');
  await page.locator('.platform-groups').waitFor();
  assert.equal(await shown.count(), overview);
  assert.equal(await buttons.first().getAttribute('aria-pressed'), 'true');

  // Exercise a fresh fragment, then follow a different row far enough down to expose
  // a mistaken jump back to the original anchor. Use the browser history, not a mocked state.
  const base = new URL(page.url());
  for (const [fragment, platform, id] of [
    ['mistral-workflows', 'Mistral', 'approval-workflow'],
    ['power-automate-workflows', 'Power Automate', 'power-automate-operations-summary'],
    ['power-automate-review-queue', 'Power Automate', 'power-automate-review-queue'],
  ]) {
    const entry = base.origin + base.pathname + '?entry=' + fragment + '#' + fragment;
    await page.goto(entry, { waitUntil: 'networkidle' });
    const section = page.locator('[data-platform="' + platform + '"]');
    const expand = section.locator('.expand-group');
    const link = section.locator('#' + id + ' a');
    await link.waitFor();
    assert.equal(await expand.getAttribute('aria-expanded'), 'true', fragment);
    await link.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await link.focus();
    const position = await page.evaluate(() => scrollY);
    const href = await link.getAttribute('href');
    await link.press('Enter');
    await page.waitForURL(base.origin + href);
    if (platform === 'Power Automate') {
      const image = page.locator('.designer-capture .flow-map img');
      assert(await image.isVisible());
      assert.match(await image.getAttribute('src'), /^\/workflow-evidence\/power-automate\/.+-flow\.png$/);
      assert(await image.evaluate(el => el.getBoundingClientRect().top <
        document.querySelector('.flow-parts').getBoundingClientRect().top));
    }
    await page.goBack({ waitUntil: 'networkidle' });
    assert.equal(page.url(), entry);
    assert.equal(await expand.getAttribute('aria-expanded'), 'true', fragment);
    assert(await link.evaluate(el => el === document.activeElement), 'restore focus for ' + id);
    const restored = await page.evaluate(() => scrollY);
    assert(Math.abs(position - restored) < 8, fragment + ' scroll ' + position + ' -> ' + restored);
  }
  return { total, overview, technologies: [...expectedTools] };
};
