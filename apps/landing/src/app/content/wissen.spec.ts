import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { EDITORIAL_PAGES } from './wissen';
import { getPageByPath, PAGE_REGISTRY } from './page.registry';
import { EAGER_PAGE_REGISTRY } from './runtime-pages';
import { PAGE_PAIRS } from './page.helpers';

const PAIRS = [
  ['order-review', '/wissen/bestellungen-sicher-pruefen/', '/en/insights/check-orders-safely/'],
  ['n8n-retry', '/wissen/n8n-retry-dubletten-vermeiden/', '/en/insights/avoid-n8n-retry-duplicates/'],
  ['wiso-entries', '/wissen/wiso-buchungssaetze-lesen/', '/en/insights/read-wiso-entries/'],
  ['xrechnung', '/wissen/xrechnung-zahlbetrag-pruefen/', '/en/insights/xrechnung-amount-due/'],
  ['dolibarr-order', '/wissen/dolibarr-kundenauftrag-api-pruefen/', '/en/insights/check-dolibarr-order/'],
  ['belegjournal', '/wissen/belegfotos-journal-erfassen/', '/en/insights/record-document-photos/'],
  ['service-voice-note', '/wissen/sprachnotizen-servicemeldungen/', '/en/insights/prepare-service-voice-notes/'],
  ['xrechnung-read-error', '/wissen/xrechnung-datei-nicht-lesbar/', '/en/insights/xrechnung-unreadable-file/'],
  ["goods-receipt-balance", "/wissen/restmenge-im-wareneingang-pruefen/", "/en/insights/check-outstanding-goods-receipts/"],
  ["dolibarr-draft-read", "/wissen/dolibarr-auftragsabfrage-pruefen/", "/en/insights/check-a-dolibarr-order-read/"],
  ["supplier-invoice-reversal", "/wissen/storno-einer-eingangsrechnung-nachvollziehen/", "/en/insights/trace-a-supplier-invoice-reversal/"],
  ["corrected-complaint", "/wissen/korrigierte-reklamation-zuordnen/", "/en/insights/match-a-corrected-complaint/"],
  ["invoice-review-queue", "/wissen/rechnungsdaten-zur-pruefung-vormerken/", "/en/insights/queue-invoice-data-for-review/"],
  ["ocr-carton-count", "/wissen/fehlende-menge-im-lieferschein-pruefen/", "/en/insights/check-a-missing-delivery-note-quantity/"],
  ["invoice-draft-access", "/wissen/lesezugriff-auf-rechnungsentwuerfe-pruefen/", "/en/insights/test-read-access-to-invoice-drafts/"],
  ["installation-access", "/wissen/montagetermin-verschieben-zugang-pruefen/", "/en/insights/recheck-access-after-rescheduling/"],
  ["cleaning-acceptance", "/wissen/bestaetigung-fuer-sonderreinigung-pruefen/", "/en/insights/check-extra-cleaning-sign-off/"],
  ["drying-tariff-period", "/wissen/tarifzeitraum-fuer-trocknungsstrom-pruefen/", "/en/insights/check-the-tariff-period-for-drying-costs/"],
  ["shared-lift-hire", "/wissen/gemeinsame-mietbuehne-rueckgabe-pruefen/", "/en/insights/check-a-shared-lift-before-off-hire/"],
  ['datev-prepare-invoices-for-your-accountant', '/wissen/rechnung-an-die-kanzlei-vorbereiten/', '/en/insights/prepare-invoices-for-your-accountant/'],
  ['datev-check-invoices-against-receipts', '/wissen/einkaufsrechnung-mit-lieferung-abgleichen/', '/en/insights/check-invoices-against-receipts/'],
  ['datev-check-balances-after-part-payment', '/wissen/offene-betraege-nach-teilzahlung-pruefen/', '/en/insights/check-balances-after-part-payment/'],
  ['datev-prepare-the-month-end-handover', '/wissen/unterlagen-fuer-den-monatsabschluss/', '/en/insights/prepare-the-month-end-handover/'],
  ['datev-understand-a-datev-sandbox-read-test', '/wissen/datev-sandbox-lesetest-einordnen/', '/en/insights/understand-a-datev-sandbox-read-test/'],
] as const;

describe('editorial pages', () => {
  it('keeps both reading sections out of the eager routes and in the public inventory', () => {
    const isReadingPath = (path: string) => PAGE_PAIRS.wissen.some(prefix => path.startsWith(prefix));
    expect(EAGER_PAGE_REGISTRY.some(page => isReadingPath(page.path))).toBe(false);
    expect(PAGE_REGISTRY.filter(page => isReadingPath(page.path))).toEqual(EDITORIAL_PAGES);
    for (const prefix of PAGE_PAIRS.wissen) {
      const pages = EDITORIAL_PAGES.filter(page => page.path.startsWith(prefix));
      expect(pages).toHaveLength(PAIRS.length + 1);
      expect(pages.filter(page => page.path === prefix)).toHaveLength(1);
    }
  });

  it('lists all bilingual article pairs and preserves the original Make evidence', () => {
    expect(EDITORIAL_PAGES).toHaveLength(2 + 2 * PAIRS.length);
    for (const language of ['de', 'en']) {
      const index = EDITORIAL_PAGES.find(page => page.lang === language && page.editorial?.kind === 'index')!;
      expect(index.editorial).toEqual({ kind: 'index' });
      const articles = index.sections.find(section => section.id === 'articles')?.items ?? [];
      expect(articles).toHaveLength(PAIRS.length);
      for (const [id, german, english] of PAIRS) {
        const path = language === 'de' ? german : english;
        const cards = articles.filter(item => item.id === id);
        expect(cards).toHaveLength(1);
        expect(cards[0].link!.href).toBe(path);
        const page = getPageByPath(path);
        expect(page.seo.canonicalPath).toBe(path);
        expect(page.lang).toBe(language);
        expect(page.editorial?.kind).toBe('article');
        expect(page.schemaKinds).toContain('WebPage');
        expect(page.header!.languagePath).toBe(language === 'de' ? english : german);
        expect(page.sections.some(section => section.editorialProof?.length)).toBe(true);
        expect(page.sections.filter(section => section.editorialCalloutKind === 'limit')).toHaveLength(1);
      }
      const makePath = language === 'de' ? '/wissen/bestellungen-sicher-pruefen/' : '/en/insights/check-orders-safely/';
      const make = articles.find(item => item.link?.href === makePath)!;
      const article = getPageByPath(make.link!.href);
      expect(article.editorial?.kind).toBe('article');
      expect(article.lang).toBe(language);
      expect(article.breadcrumbs.some(crumb => crumb.path === index.path)).toBe(true);
      expect(article.editorial?.evidenceDate).toBe('2026-12-24');
      expect(article.schemaKinds).toContain('WebPage');
      const proof = article.sections.flatMap(section => section.editorialProof ?? []);
      expect(proof.map(row => row.value)).toEqual(expect.arrayContaining(['MF-ORDER-003', 'PO-MK-003', 'ORDER', 'MATCH', language === 'de' ? 'REVIEW_PENDING · 1 Datensatz' : 'REVIEW_PENDING · 1 record', language === 'de' ? '170,00 €' : '170.00 €']));
      expect(proof.find(row => row.label === (language === 'de' ? 'Betrag (vorgegebene Eingabe)' : 'Amount (supplied input)'))?.value).toBe(language === 'de' ? '170,00 €' : '170.00 €');
      expect(article.sections.filter(section => section.editorialCalloutKind === 'limit')).toHaveLength(1);
      expect(article.sections.filter(section => section.editorialCalloutKind === 'note')).toHaveLength(1);
      expect(article.sections.filter(section => section.editorialCalloutKind === 'practice')).toHaveLength(1);
      expect(article.sections.flatMap(section => section.evidence ? [section.evidence] : [])).toHaveLength(2);
      expect(article.editorial?.heroEvidence?.src).toBe('/workflow-evidence/make/order-canvas.png');
      const source = article.sections.find(section => section.editorialProofSource)?.editorialProofSource;
      expect(source?.src).toBe('/workflow-evidence/make/order-readback.png');
      for (const evidence of article.sections.flatMap(section => [section.evidence, section.editorialProofSource].filter(x => x !== undefined))) {
        expect(evidence.src).toMatch(/^\/workflow-evidence\/make\/order-/);
        expect(existsSync(new URL(`../../../public${evidence.src}`, import.meta.url))).toBe(true);
      }
    }
  });

  it.each(['de', 'en'] as const)('distinguishes the WISO ledger from payment and repeat checks in %s', lang => {
    const de = lang === 'de';
    const index = getPageByPath(de ? '/wissen/' : '/en/insights/');
    const item = index.sections.find(section => section.id === 'articles')!.items!.find(entry => entry.id === 'wiso-entries')!;
    const article = getPageByPath(item.link!.href);
    expect(item.preview).toBeUndefined();
    expect(article.key).toBe(`article-wiso-entries-${lang}`);
    expect(article.editorial?.heroEvidence).toBeUndefined();
    expect(article.breadcrumbs[1].path).toBe(index.path);
    expect(getPageByPath(article.header!.languagePath).header!.languagePath).toBe(article.path);
    expect(article.finalCta.action.contactFormVariant).toBe('invoice-review');
    const [entries, review, automation, sources] = article.sections;
    const source = '/workflow-evidence/wiso-buchungssaetze.jpg';
    expect(entries.editorialProofSource?.src).toBe(source);
    expect(existsSync(new URL(`../../../public${source}`, import.meta.url))).toBe(true);
    const rows = entries.editorialProof!;
    expect(rows.map(row => row.value)).toEqual(de ? [
      '15,00 € · Soll 4930 / Haben 70010', '2,85 € · Soll 1576 / Haben 70010', '17,85 € brutto',
    ] : [
      '15.00 € · Debit 4930 / Credit 70010', '2.85 € · Debit 1576 / Credit 70010', '17.85 € gross',
    ]);
    const [net, tax, gross] = rows.map(row => Number(row.value.split(' ')[0].replace(/[,.]/, '')));
    expect(net + tax).toBe(gross);
    expect(review.points).toHaveLength(4);
    expect(review.points![3]).toContain('Offen');
    expect(automation.callout).toMatch(/n8n.*API/);
    expect(automation.paragraphs!.at(-1)).toMatch(/steht noch aus|still outstanding/);
    expect(sources.links![0].href).toBe(de ? '/workflows/buchhaltung/wiso-buchungssaetze/' : '/en/cases/accounting/wiso-posting-check/');
    const copy = JSON.stringify([item, article.hero, article.sections]);
    expect(copy).not.toMatch(/docs\.google|drive\.google|app\.meinbuero|MENZTEST|\b\d{7,}\b|\d{2}\.\d{2}\.20\d{2}|Hugo Martin/);
    expect(copy.match(/\d+[.,]\d+\s*€/g)).toEqual(de
      ? ['15,00 €', '2,85 €', '17,85 €']
      : ['15.00 €', '2.85 €', '17.85 €']);
  });

  it.each(['de', 'en'] as const)('separates validation, the hash check and additional controls in %s', language => {
    const index = EDITORIAL_PAGES.find(p => p.lang === language && p.editorial?.kind === 'index')!;
    const entry = index.sections.find(s => s.id === 'articles')!.items!.find(i => i.id === 'xrechnung')!;
    const article = getPageByPath(entry.link!.href);
    expect(article.lang).toBe(language);
    expect(article.editorial).toEqual({ kind: 'article', evidenceDate: '2026-12-26' });
    expect(article.breadcrumbs[1].path).toBe(index.path);
    expect(article.header?.languagePath).toBe(language === 'de' ? '/en/insights/xrechnung-amount-due/' : '/wissen/xrechnung-zahlbetrag-pruefen/');
    expect(article.schemaKinds).toContain('WebPage');
    expect(entry.preview).toBeUndefined();
    const rows = article.sections.flatMap(s => s.editorialProof ?? []);
    expect(rows).toHaveLength(6);
    expect(rows.map(r => r.value)).toEqual((language === 'de'
      ? ['3 × 33,333 = 99,999', '100,00', '19,00', '119,00', '119,00 · ACCEPT', '118,00 · REJECT']
      : ['3 × 33.333 = 99.999', '100.00', '19.00', '119.00', '119.00 · ACCEPT', '118.00 · REJECT']));
    const text = JSON.stringify(article.sections);
    for (const token of ['BR-CO-16', 'BT-112', 'BT-113', 'BT-114', 'BT-115', 'SHA-256', '8/8', 'PrepaidAmount', 'PayableRoundingAmount']) {
      expect(text).toContain(token);
    }
    expect(text).not.toMatch(/wiso|meinbüro|drive\.google|docs\.google/i);
    expect(article.sections.at(-1)?.links?.filter(link => link.external)).toHaveLength(3);
    expect(article.finalCta.action.contactFormVariant).toBe('invoice-review');
  });

  it.each(['de', 'en'] as const)('keeps the two n8n experiments separate in %s', lang => {
    const article = EDITORIAL_PAGES.find(page => page.key === `article-n8n-retry-${lang}`)!;
    const [request, receiver, trigger, decision] = article.sections;
    expect(request.points).toHaveLength(4);
    expect(receiver.editorialProof!.map(row => row.value)).toEqual([
      expect.stringMatching(/503 → 201 → 201 · 3 .*2 /), expect.stringMatching(/503 → 200 → 200 · 1 .*0 /),
    ]);
    expect(receiver.intro).toContain('Idempotency-Key');
    expect(trigger.editorialProof!.map(row => row.value[0])).toEqual(['1', '0']);
    expect(decision.callout).toMatch(/ohne ERP-Anbindung|no ERP connection/);
    expect(article.finalCta.action.contactContext).toBe('process-automation');
    expect(article.finalCta.action.contactFormVariant).toBeUndefined();
  });

  it.each(['de', 'en'] as const)('keeps Dolibarr draft creation separate from comparison and n8n in %s', lang => {
    const article = EDITORIAL_PAGES.find(page => page.key === `article-dolibarr-kundenauftrag-${lang}`)!;
    const [draft, review, lines, scope] = article.sections;
    expect(draft.intro).toContain('MENZ-PO-001');
    expect(draft.callout).toMatch(/ID 1.*[Ss]tatus 0/);
    expect(draft.editorialProofSource?.src).toBe('/workflow-evidence/dolibarr-order.png');
    expect(draft.editorialProof!.map(row => row.value.replaceAll(',', '.'))).toEqual([
      '5 × 20.00 = 100.00', '2 × 35.00 = 70.00', '170.00', '32.30', '202.30',
    ]);
    expect(review.points).toHaveLength(4);
    expect(lines.paragraphs![0]).toContain('24');
    expect(scope.intro).toMatch(/HTTP 202.*VALIDATED_FOR_REVIEW.*(weder|neither)/);
    expect(scope.callout).toMatch(/nacheinander|in sequence/);
    expect(article.finalCta.action.contactFormVariant).toBe('erp-order');
  });

  it.each(['de', 'en'] as const)('uses buyer-readable Make headings without changing test scope in %s', lang => {
    const de = lang === 'de';
    const page = getPageByPath(de ? '/wissen/bestellungen-sicher-pruefen/' : '/en/insights/check-orders-safely/');
    const [process, stored, exceptions, source] = page.sections;
    expect([process.id, stored.id, exceptions.id, source.id]).toEqual(['process', 'readback', 'exceptions', 'source']);
    expect(stored.heading).toBe(de ? 'Was wurde in Make gespeichert?' : 'What was saved in Make?');
    expect(exceptions.navigationLabel).toBe(de ? 'Vier abgewiesene Eingaben' : 'Four rejected inputs');
    expect(exceptions.intro).toMatch(de ? /zwei Ausführungen.*fünf Eingaben.*vier weitere Eingaben.*keinem neuen Datensatz/ : /Two runs.*five inputs.*four additional inputs.*no new record/);
    expect(exceptions.callout).toMatch(de ? /keine Betrags- oder Positionsextraktion.*kein ERP-Auftrag.*keine ausgeführte menschliche Freigabe/ : /did not perform AI extraction.*ERP order.*completed human approval/);
    expect(page.finalCta.action.contactContext).toBe('process-automation');
  });

  it.each(['de', 'en'] as const)('distinguishes invoice review from an executed approval and keeps designer exercises separate in %s', lang => {
    const de = lang === 'de';
    const accounting = getPageByPath(de ? '/workflows/buchhaltung/' : '/en/cases/accounting/');
    const content = JSON.stringify(accounting.sections);
    expect(content).toContain('F-04');
    expect(content).toContain(de ? 'Der Ablauf endet vor der Freigabe und Buchung' : 'The workflow stops before approval or posting');
    expect(content).toContain(de ? '+15 € Abweichung' : '+15 € discrepancy');
    const gallery = getPageByPath(de ? '/workflows/' : '/en/cases/');
    expect(JSON.stringify(gallery.sections)).toContain(de ? 'simulierten Microsoft-Verbindungen. Keine getestete Live-Anbindung.' : 'simulated Microsoft connectors. No live connection was tested.');
  });

  it('shows contextual screenshots within each editorial body with verified public assets', () => {
    const expected: Record<string, number> = { 'order-review': 3, 'n8n-retry': 4, 'wiso-entries': 1, 'xrechnung': 2, 'dolibarr-order': 2, 'belegjournal': 3, 'service-voice-note': 1, 'xrechnung-read-error': 1,
      'goods-receipt-balance': 2,
      'dolibarr-draft-read': 2,
      'supplier-invoice-reversal': 1,
      'corrected-complaint': 2,
      'invoice-review-queue': 2,
      'ocr-carton-count': 2,
      'invoice-draft-access': 1,
      'installation-access': 1,
      'cleaning-acceptance': 1,
      'drying-tariff-period': 1,
      'shared-lift-hire': 1,
      'datev-prepare-invoices-for-your-accountant': 1,
      'datev-check-invoices-against-receipts': 1,
      'datev-check-balances-after-part-payment': 1,
      'datev-prepare-the-month-end-handover': 1,
      'datev-understand-a-datev-sandbox-read-test': 1,
    };
    for (const [id, german, english] of PAIRS) for (const path of [german, english]) {
      const page = getPageByPath(path);
      const images = page.sections.flatMap(section => [section.evidence, section.editorialProofSource, ...(section.captures ?? [])].filter(image => !!image));
      expect(images).toHaveLength(expected[id]);
      expect(new Set(images.map(image => image.src)).size).toBe(images.length);
      for (const image of images) {
        expect(image.alt.length).toBeGreaterThan(10);
        expect(image.caption.length).toBeGreaterThan(10);
        expect(existsSync(new URL(`../../../public${image.src}`, import.meta.url))).toBe(true);
      }
    }
  });

  it('keeps a reciprocal translation and one index link per article, with no private URLs', () => {
    for (const page of EDITORIAL_PAGES) {
      const peer = getPageByPath(page.header!.languagePath);
      expect(peer.lang).not.toBe(page.lang);
      expect(peer.header!.languagePath).toBe(page.path);
      expect(JSON.stringify(page)).not.toMatch(/drive\.google|docs\.google|app\.meinbuero|localhost|file:\/\/|\/workspace\//);
      if (page.editorial?.kind !== 'article') continue;
      const index = getPageByPath(page.breadcrumbs[1].path!);
      expect(index.sections.find(section => section.id === 'articles')!.items!.filter(item => item.link?.href === page.path)).toHaveLength(1);
      expect(new Set(page.sections.map(section => section.id)).size).toBe(page.sections.length);
      const links = page.sections.flatMap(section => section.links ?? []);
      expect(new Set(links.map(link => link.href)).size).toBe(links.length);
    }
  });
});
