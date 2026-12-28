// Shared check for the visible regional entry and the two technical destinations.
const assert = require('node:assert/strict');

module.exports = async function orderEntry(page, origin, de) {
  const regional = de ? '/standorte/stuttgart/' : '/en/locations/stuttgart/';
  const target = de ? '/n8n-beratung-stuttgart/' : '/en/process-automation/#n8n-repair-test';
  await page.goto(origin + regional, { waitUntil: 'networkidle' });
  const link = page.locator('main a[href="' + target + '"]');
  assert.equal((await link.innerText()).trim(), de ? 'Aufträge mit n8n automatisieren' : 'Prevent duplicate orders with n8n');
  await link.press('Enter');
  await page.waitForURL(origin + target);
  await page.waitForLoadState('networkidle');
  const proof = page.locator(de ? '#n8n-reparatur-test' : '#n8n-repair-test');
  await proof.waitFor({ state: 'visible' });
  assert.match(await proof.innerText(), /O-123/);
  const trigger = page.locator(de ? 'main .hero-actions button' : '#n8n-repair-test button[data-cta]');
  await trigger.waitFor({ state: 'visible' });
  assert.equal((await trigger.innerText()).trim(), de ? 'Ablauf besprechen' : 'Discuss your workflow');
  return trigger;
};
