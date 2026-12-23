import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';

const output = new URL('../dist/landing/browser/', import.meta.url);
const read = (path) => readFileSync(new URL(path.slice(1), output), 'utf8');
const sitemap = read('/sitemap.xml');

for (const [lang, gallery, path, title] of [
  ['de', '/faelle/', '/faelle/buchhaltung/', 'Buchhaltung'],
  ['en', '/en/cases/', '/en/cases/accounting/', 'Accounting'],
]) {
  const html = read(path + 'index.html');
  const canonical = 'https://www.hugomenz.de' + path;
  assert(read(gallery + 'index.html').includes('href="' + path + '"'));
  assert(sitemap.includes('<loc>' + canonical + '</loc>'));
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert(html.includes('>' + title + '</h1>'));
  assert(html.includes('<html lang="' + lang + '"'));
  assert(html.includes('<meta name="robots" content="index,follow"'));
  assert(html.includes('<link rel="canonical" href="' + canonical + '"'));
  assert.equal(html.match(/<link rel="alternate"/g)?.length, 3);
  const schema = html.match(/<script[^>]*data-page-schema="buchhaltung-(?:de|en)"[^>]*>([\s\S]*?)<\/script>/);
  assert(schema, 'Missing page schema');
  const graph = JSON.parse(schema[1])['@graph'];
  assert.deepEqual(graph.map(x => x['@type']).sort(), ['BreadcrumbList', 'CollectionPage', 'FAQPage', 'Person']);
  for (const item of graph.find(x => x['@type'] === 'FAQPage').mainEntity) {
    assert(html.includes(item.name) && html.includes(item.acceptedAnswer.text));
  }
  assert.equal(html.match(/<article\b/g)?.length, 29);
  assert.equal(html.match(/<details[^>]*class="more"/g)?.length, 3);
  assert.equal(html.match(/class="case-cover-photo"/g)?.length, 3);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]);
  assert.equal(new Set(ids).size, ids.length);
  for (const [, id] of html.matchAll(/href="[^"]*\/#([^"]+)"/g)) assert(ids.includes(id), id);
  for (const term of [
    'TEST-OFFLINE-001', 'BR-CO-15', 'BR-CO-16', 'TEST-U', 'TEST-C', 'F-006', 'F-100',
    'n8n Community 2.49.9', 'SQLite', 'FORMAL_OK', 'KEINE_RECHNUNG', 'PFLICHTFELD', 'MEHRDEUTIG', 'DUPLIKAT',
    'review-draft.webp', 'replay-readback.webp', 'HTTP 403', 'XSD v060', 'CAMT.053',
    ...(lang === 'de' ? ['7 von 9', '989,25 €', '0,50 €', 'Prüfpilot'] : ['7 of 9', '989.25 €', '0.50 €', 'Pilot']),
  ]) assert(html.includes(term), term);
  assert(!/Private Vorschau|noindex|localhost|libfile_|chatgpt\.com/.test(html));
  console.log('PASS', lang, 'gallery, canonical, sitemap, robots, JSON-LD, FAQ, anchors and 29 checks');
}
