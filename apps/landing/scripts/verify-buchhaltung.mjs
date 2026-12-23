import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const output = new URL('../dist/landing/browser/', import.meta.url);
const read = path => readFileSync(new URL(path.slice(1), output), 'utf8');
const sitemap = read('/sitemap.xml');
const fava = readFileSync(new URL('workflow-evidence/fava-journal.png', output));
assert.equal(createHash('sha256').update(fava).digest('hex'),
  'f28bcd7b52128afa56713fefd21a4387490552f7cbebe91f5992f42e278aa9ee');

const scenarios = [
  ['n8n/rechnungsabgleich', 'n8n/invoice-review', 'n8n-invoice-review', 'captures/review-draft'],
  ['e-rechnung', 'e-invoicing', 'n8n-xrechnung', 'captures/xrechnung-result'],
  ['n8n/rechnungsduplikate', 'n8n/duplicate-invoices', 'n8n-invoice-intake', 'captures/intake-duplicate'],
  ['n8n/rechnungspostfach', 'n8n/invoice-mail', 'n8n-gmail-execution', 'captures/gmail-json'],
  ['n8n/bestellung-wiederholen', 'n8n/order-replay', 'captures/replay-first', 'captures/replay-second', 'captures/replay-readback'],
  ['n8n/telegram-belegjournal', 'n8n/telegram-receipt-journal', 'captures/telegram-run51', 'captures/journal-invoice'],
  ['mistral/lieferschein-ocr', 'mistral/delivery-note-ocr', 'mistral-studio-invoice'],
  ['power-automate/excel-tabellen-abgleichen', 'power-automate/reconciliation', 'power-automate/reconciliation-part-01.png', 'power-automate/reconciliation-part-03.png'],
  ['buchhaltung/buchung-stornieren', 'accounting/reverse-entry', 'fava-journal.png'],
];

for (const [lang, home, gallery, path] of [
  ['de', '/', '/faelle/', '/faelle/buchhaltung/'],
  ['en', '/en/', '/en/cases/', '/en/cases/accounting/'],
]) {
  const html = read(path + 'index.html');
  const canonical = 'https://www.hugomenz.de' + path;
  const front = read(home + 'index.html');
  const homeIds = [...front.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]);
  assert.equal(new Set(homeIds).size, homeIds.length);
  for (const id of ['examples', 'mistral-workflows', 'power-automate-workflows', 'e-invoice', 'invoice-mail',
    'receipt-journal', 'delivery-note-ocr', 'support-agent', 'approval-workflow', 'power-automate-form-intake',
    'power-automate-attachment-intake', 'power-automate-reconciliation', lang === 'de' ? 'fragen' : 'questions']) {
    assert(homeIds.includes(id), id);
  }
  assert(front.includes('class="service-links"'));
  const banner=front.split('class="platform-band"')[1].split('</nav>')[0];
  assert.equal(banner.match(/<a /g).length,6);
  assert(banner.includes(lang === 'de' ? 'Getestete Beispiele' : 'Tested examples'));
  assert(!/Gmail|WhatsApp|Slack|HubSpot/.test(banner));
  assert(banner.includes('/workflow-logos/telegram.svg') && banner.includes('Telegram'));
  const options=front.split('class="container channel-options"')[1].split('</p>')[0];
  assert(options.includes('WhatsApp, Slack') && options.includes('WISO MeinBüro'));
  assert(options.includes(lang === 'de' ? 'In Vorbereitung' : 'In preparation'));
  assert(!options.includes('<a '));
  assert(banner.includes('Fava / Beancount') && banner.includes('Mistral Studio') && banner.includes('Power Automate'));
  assert(!/DATEV|Lexware|WISO/i.test(banner));
  assert(banner.includes(path+'#sevdesk'));
  assert(html.includes('src="/workflow-evidence/sevdesk-entwurf.jpg"'));
  assert.equal(createHash('sha256').update(readFileSync(new URL('workflow-evidence/sevdesk-entwurf.jpg',output))).digest('hex'),
    '9a855d57ac46941ce759bfa24d54e0d618d1b9aabf6aa81215a29b253795b1b2');
  assert(front.includes('href="' + path + '"'));
  assert.equal(front.match(/class="case-preview"/g)?.length, 3);
  assert(!/Archiv|manuell|Übung|archive|practice|manual|Testbot/i.test(banner));
  assert(read(gallery + 'index.html').includes('href="' + path + '"'));
  assert(sitemap.includes('<loc>' + canonical + '</loc>'));
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert(html.includes('<html lang="' + lang + '"'));
  assert(html.includes('<meta name="robots" content="index,follow"'));
  assert(html.includes('<link rel="canonical" href="' + canonical + '"'));
  assert.equal(html.match(/<link rel="alternate"/g)?.length, 3);
  const schema = html.match(/<script[^>]*data-page-schema="buchhaltung-(?:de|en)"[^>]*>([\s\S]*?)<\/script>/);
  assert(schema);
  const graph = JSON.parse(schema[1])['@graph'];
  assert.deepEqual(graph.map(x => x['@type']).sort(), ['BreadcrumbList', 'CollectionPage', 'FAQPage', 'Person']);
  for (const item of graph.find(x => x['@type'] === 'FAQPage').mainEntity) {
    assert(html.includes(item.name) && html.includes(item.acceptedAnswer.text));
  }
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]);
  assert.equal(new Set(ids).size, ids.length);
  assert(!/platform-picker|preview-crop|journal-pair|review-fields\.webp/.test(html));
  assert(!/class="case-cover-photo"/.test(front+html));
  assert(html.includes('src="/workflow-evidence/fava-journal.png"'));
  for (const name of ['Fava / Beancount', 'n8n', 'Mistral Studio', 'Power Automate','sevdesk']) assert(html.includes(name));
  for (const id of ['community', 'datev', 'kosit', 'camt']) assert(html.includes('href="' + path + '#' + id + '"'));
  assert(front.includes(lang === 'de' ? 'Geschäftsprozesse automatisieren' : 'Automate business processes'));
  assert(!html.includes('anchor-alias'));
  assert(html.indexOf('id="invoice-review"') < html.indexOf('id="storno"'));
  assert(html.indexOf('class="case-result"') > 0 && html.indexOf('class="case-result"') < html.indexOf('class="case-preview"'));
  assert(/17 .*?7 (von|of) 8.*?1\.3.*?7 (von|of) 9/.test(html));
  for (const id of [
    'beleg', 'pruefung', 'weg', 'kosit', 'xml-title', 'n8n', 'n8n-title', 'stapel', 'offene-posten', 'xml',
    'belegfoto', 'wiedervorlage', 'abbruch', 'community', 'community-title', 'review-required', 'clarify-input',
    'batch-repeat', 'camt', 'camt-title', 'standard', 'extended', 'format', 'datev', 'datev-title', 'manifest',
    'abgleich', 'ziel', 'originale', 'archiv', 'fava', 'fava-title', 'monatsende', 'differenz', 'dokument',
    'journal', 'aufwand', 'konten', 'logger', 'logger-title', 'speichern', 'wiederholung', 'rollen', 'studio',
    'studio-title', 'felder', 'rueckfrage', 'fehlalarm', 'umfang', 'umfang-title', 'fragen', 'faq-title', 'next',
  ]) {
    assert(ids.includes(id), id);
  }
  assert.equal(html.match(/class="case-preview"/g)?.length, 6);
  const grid = html.split('id="pruefung"')[1].split('</section>')[0].split('<details');
  assert.deepEqual(grid.map(part => part.match(/class="case-preview"/g)?.length).filter(Boolean), [3, 3]);
  for (const [de, en, ...shots] of scenarios) {
    const target = gallery + (lang === 'de' ? de : en) + '/';
    const detail = read(target + 'index.html');
    assert(html.includes('href="' + target + (de.startsWith('mistral/') ? '#invoice-ocr' : '') + '"'), target);
    for (const id of ['workflow', 'steps', 'result']) assert(detail.includes('id="' + id + '"'), target);
    for (const shot of shots) {
      const asset = '/workflow-evidence/' + shot + (shot.endsWith('.png') ? '' : '.webp');
      assert(detail.includes('href="' + asset + '"') && detail.includes('src="' + asset + '"'), asset);
      assert(readFileSync(new URL(asset.slice(1), output)).length > 0);
    }
  }
  assert(!/Private Vorschau|noindex|localhost|libfile_|chatgpt\.com|FORMAL_OK|postingAllowed/.test(html));
  console.log('PASS', lang, 'home, gallery, SEO, FAQ, anchors, 3+3 cases, six n8n links, Studio OCR, Fava, enlarged originals');
}
