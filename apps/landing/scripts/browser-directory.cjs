const assert = require('node:assert/strict');

module.exports = async function checkDirectory(page, categories, de) {
  assert.equal(await page.locator('h1').innerText(), 'Workflows');
  const path = de ? '/workflows/' : '/en/cases/';
  assert.equal((await page.locator('app-header #primary-nav a[href="' + path + '"]').textContent()).trim(), 'Workflows');
  assert.equal(await page.locator('.catalog-archive, .catalog-anchors a, [data-designer-archive]').count(), 0);
  for (const platform of ['Mistral', 'Power Automate']) {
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
  const choose = async (locator,value) => {
    await locator.waitFor({state:'visible'});
    await locator.focus();
    await locator.selectOption(value);
    await page.waitForFunction(() => {
      const tech = document.querySelector('select.technology-filter').value;
      const task = document.querySelector('select.catalogue-filter').value;
      const active = Number(tech !== 'all') + Number(task !== 'all');
      const rows = [...document.querySelectorAll('.stitch-catalogue article[data-category]')];
      return document.querySelectorAll('.remove-filter').length === active && (!active
        ? document.querySelector('.platform-groups')
        : rows.every(row => row.checkVisibility() === ((task === 'all' || row.dataset.category === task) &&
            (tech === 'all' || row.dataset.technologies.split('|').includes(tech)))));
    });
    assert.equal(await locator.inputValue(), value);
    assert(await locator.evaluate(el => el === document.activeElement));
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
  const retired = ['qa-own-site', 'runbook-search', 'csv-reconcile', 'action-review'];
  assert.equal((await page.locator('.view-all').innerText()).trim(), (de ? 'Alle' : 'All') + ' (' + total + ')');
  for (const row of inventory) {
    assert(!retired.includes(row.id), row.id);
    assert.doesNotMatch(row.href, /\/mcp\/|#navigation-qa$/);
    assert.notEqual(row.task, 'software');
  }
  for (const name of ['Angular', 'MCP', 'Playwright']) {
    assert(!inventory.some(row => row.tools.includes(name)), name);
    assert.equal(await page.locator('.workflow-group[data-platform="' + name + '"]').count(), 0);
  }
  const partial = inventory.find(row => row.id === 'dolibarr-partial');
  assert.equal(partial?.task, 'orders');
  assert.deepEqual(partial.tools, ['Dolibarr', 'n8n']);
  assert.equal(partial.href, path + 'dolibarr/' + (de ? 'teillieferung/' : 'partial-delivery/'));
  const tryton = inventory.filter(row => row.tools.includes('Tryton'));
  assert.equal(tryton.length, 6);
  for (const [id, task, slug] of [
    ['tryton-approval', 'accounting', de ? 'auftragsfreigabe' : 'order-approval'],
    ['tryton-stock', 'orders', de ? 'einkaufsbedarf' : 'purchase-coverage'],
  ]) {
    const entry = tryton.find(row => row.id === id);
    assert.equal(entry?.task, task, id);
    assert.deepEqual(entry.tools, ['Tryton', 'Proteus']);
    assert.equal(entry.href, path + 'tryton/' + slug + '/');
  }
  for (const [id, slug] of [
    ['tryton-complaint', de ? 'reklamation' : 'duplicate-complaint'],
    ['tryton-receipt', de ? 'wareneingang' : 'goods-receipt'],
  ]) {
    const entry = tryton.find(row => row.id === id);
    assert.equal(entry?.task, 'orders', id);
    assert.equal(entry.href, path + 'tryton/' + slug + '/');
  }
  const reversal = inventory.find(row => row.id === 'tryton-invoice-reversal');
  assert.equal(reversal?.task, 'accounting');
  assert.deepEqual(reversal.tools, ['Tryton', 'Proteus']);
  assert.equal(reversal.href, de ? '/workflows/tryton/eingangsrechnung-stornieren/' : '/en/cases/tryton/reverse-supplier-invoice/');
  assert.equal(new Set(inventory.map(r => r.id)).size, total);
  assert.equal(new Set(inventory.map(r => r.href)).size, total);
  assert.equal(await page.locator('.stitch-catalogue img').count(), 0);
  assert.equal(await page.locator('#lexware-access a').getAttribute('href'),
    de ? '/workflows/n8n/lexware-zugriff/' : '/en/cases/n8n/lexware-access/');
  const toggle = page.locator('.task-toggle');
  const badge = toggle.locator('.filter-count');
  const panel = page.locator('#filter-options');
  const tech = panel.locator('.technology-filter');
  assert.equal(await toggle.getAttribute('aria-controls'), 'filter-options');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  assert.equal(await panel.isVisible(), false);
  assert.equal(await badge.count(), 0);
  assert(await page.locator('.case-facets').evaluate(el => el.offsetHeight <= 48));
  assert(await shown.first().evaluate(el => el.getBoundingClientRect().bottom <= innerHeight));
  await toggle.press('Enter');
  await panel.waitFor();
  assert.equal(await toggle.getAttribute('aria-expanded'), 'true');
  assert.equal(await panel.getByRole('combobox').count(), 2);
  assert(await panel.evaluate(el => el.scrollWidth <= el.clientWidth + 1));
  const filters = panel.locator('select.catalogue-filter');
  const summary = page.locator('.result-line');
  const resultText = n => de ? n + ' von ' + total + ' Workflows' : n + ' of ' + total + ' workflows';
  assert.equal((await summary.innerText()).trim(), resultText(total));
  for (const dropdown of [tech,filters]) {
    assert(await dropdown.evaluate(el => el.labels[0].htmlFor === el.id && el.offsetHeight >= 44));
    assert.equal(await dropdown.inputValue(), 'all');
  }
  const options = await tech.evaluate(el => Object.fromEntries(Array.from(el.options,o => [o.value,o.text])));
  const expectedTools = new Set(inventory.flatMap(r => r.tools));
  assert.equal(Object.keys(options).length, expectedTools.size + 1);
  for (const name of expectedTools) {
    assert.equal(options[name], name + ' (' + inventory.filter(r => r.tools.includes(name)).length + ')');
  }
  await tech.press('Escape');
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
  assert.deepEqual(await filters.evaluate(el => Array.from(el.options,o => o.value)), categories);
  for (const task of categories) {
    await choose(filters,task);
    if (task === 'all') assert.equal(await shown.count(), overview);
    else {
      const expected = inventory.filter(r => r.task === task);
      assert(expected.length > 0, task);
      assert.deepEqual(await visibleIds(), expected.map(r => r.id));
      if (task === 'repair') assert(await page.locator('#retry-repair a').isVisible());
    }
  }
  await choose(filters,'all');
  for (const name of ['Make','Power Automate','DATEV','Mistral']) {
    await choose(tech,name);
    const matches = inventory.filter(r => r.tools.includes(name));
    assert.deepEqual(await visibleIds(), matches.map(row => row.id));
    assert.equal(matches.length, { Make: 6, Mistral: 9, 'Power Automate': 8, DATEV: 7 }[name]);
    for (const task of categories) {
      await choose(filters,task);
      const expected = matches.filter(row => task === 'all' || row.task === task);
      assert.deepEqual(await visibleIds(), expected.map(row => row.id));
      assert.equal(await page.locator('.empty-results').isVisible(), !expected.length);
      assert.equal(await tech.locator('option').count(), expectedTools.size + 1);
      assert.equal((await summary.innerText()).trim(), resultText(expected.length));
      assert.equal(await badge.innerText(), task === 'all' ? '(1)' : '(2)');
    }
    await choose(filters,'all');
  }
  await choose(filters,'repair');
  assert.equal(await badge.innerText(), '(2)');
  await filters.press('Escape');
  await panel.waitFor({state:'hidden'});
  assert(await toggle.evaluate(el => el === document.activeElement));
  assert.equal(await page.locator('.remove-filter').count(), 2);
  assert.equal(await page.locator('.empty-results').isVisible(), true);
  await page.locator('.empty-results button').click();
  await page.locator('.filter-count').filter({hasText: '(1)'}).waitFor();
  assert.equal(await filters.inputValue(), 'all');
  assert.equal(await shown.count(), 9);
  assert.equal(await badge.innerText(), '(1)');
  await toggle.click();
  await choose(filters,'repair');
  await toggle.click();
  await panel.waitFor({state:'hidden'});
  await page.locator('.remove-filter').last().press('Enter');
  await page.locator('.filter-count').filter({hasText: '(1)'}).waitFor();
  assert.equal(await filters.inputValue(), 'all');
  assert.equal(await shown.count(), 9);
  assert.equal(await badge.innerText(), '(1)');
  assert(await toggle.evaluate(el => el === document.activeElement));
  await page.locator('.reset-filters').click();
  await badge.waitFor({state:'detached'});
  assert.equal(await badge.count(), 0);
  await page.locator('.platform-groups').waitFor();
  assert.equal(await shown.count(), overview);
  assert.equal(await tech.inputValue(), 'all');
  assert.equal(await filters.inputValue(), 'all');
  assert(await toggle.evaluate(el => el === document.activeElement));

  // Long choices can overflow the chip strip. A focused removal button must be fully visible.
  await toggle.press('Enter');
  await choose(tech,'WISO MeinBüro');
  await choose(filters,'property');
  await filters.press('Escape');
  await panel.waitFor({state:'hidden'});
  for (const i of [1,0]) {
    await page.keyboard.press('Shift+Tab');
    assert(await page.locator('.remove-filter').nth(i).evaluate(el => {
      const chip = el.getBoundingClientRect();
      const strip = el.parentElement.getBoundingClientRect();
      return el === document.activeElement && chip.left >= strip.left - 1 && chip.right <= strip.right + 1;
    }), 'show the complete focused choice');
  }
  await page.locator('.reset-filters').click();
  await page.locator('.platform-groups').waitFor();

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
    // Measure both sides with the same font metrics, including slow local font loads.
    await page.evaluate(() => document.fonts.ready);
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
    await page.evaluate(() => document.fonts.ready);
    const restored = await page.evaluate(() => scrollY);
    assert(Math.abs(position - restored) < 8, fragment + ' scroll ' + position + ' -> ' + restored);
  }
  // A visitor may return with a retired fragment or filter state from a previous release.
  for (const id of retired) {
    await page.goto(base.origin + base.pathname + '#' + id, { waitUntil: 'networkidle' });
    assert.equal(await shown.count(), overview);
    assert.equal(await badge.count(), 0);
  }
  await page.evaluate(() => history.replaceState({
    menzCatalogueFilter: 'software', menzTechnology: 'Angular', menzGroups: ['MCP'],
    menzReturn: { id: 'qa-own-site', top: 1000 },
  }, '', location.pathname));
  await page.reload({ waitUntil: 'networkidle' });
  assert.equal(await shown.count(), overview);
  assert.equal(await filters.inputValue(), 'all');
  assert.equal(await tech.inputValue(), 'all');
  assert.equal(await badge.count(), 0);
  assert.equal(await page.evaluate(() => history.state.menzReturn), null);
  return { total, overview, technologies: [...expectedTools] };
};
