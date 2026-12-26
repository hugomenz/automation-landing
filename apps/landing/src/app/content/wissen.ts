import { additionalReadings } from './wissen-additional';
import { readErrorReading } from './wissen-read-error';
import { orderReading } from './wissen-dolibarr';
import { retryReading } from './wissen-n8n-retry';
import { invoiceArticle, invoiceTeaser } from './xrechnung-amount';
import { wisoReading } from './wissen-wiso';
import { contactAction, pageFooter, pageHeader, PAGE_PAIRS, pageSeo } from './page.helpers';
import type { PageDefinition, PageLanguage, PageEvidence, SectionItem } from './page.types';

const ORDER_ARTICLE = ['/wissen/bestellungen-sicher-pruefen/', '/en/insights/check-orders-safely/'] as const;
const ORDER_CASE = ['/faelle/make/bestellungen-pruefen/', '/en/cases/make/order-review/'] as const;
const MAKE_IMAGES = {
  canvas: { src: '/workflow-evidence/make/order-canvas.png', width: 1970, height: 440 },
  intake: { src: '/workflow-evidence/make/order-nodes-intake.png', width: 970, height: 440 },
  readback: { src: '/workflow-evidence/make/order-readback.png', width: 1756, height: 99 },
  duplicate: { src: '/workflow-evidence/make/order-negative.png', width: 525, height: 185 },
} as const;

const copy = {
  de: {
    indexTitle: 'Wissen aus der Praxis',
    indexDescription: 'Praxiswissen über sichere Automatisierung, KI-Prüfung, Ausnahmen und Datenqualität in kaufmännischen Prozessen.',
    indexLead: 'Ein Auftrag kommt zweimal an, eine Rechnung bleibt offen oder der Zahlbetrag stimmt nicht. Hier erfahren Sie, was Sie als Erstes prüfen können.',
    indexTeaser: 'Der Make-Ablauf prüft strukturierte Bestelldaten auf doppelte, widersprüchliche und ungültige Vorgänge. Im Test wurde genau ein Datensatz zur weiteren Prüfung gespeichert.',
    title: 'Bestellungen mit zwei KI-Agenten prüfen',
    description: 'So helfen eindeutige Vorgangs-IDs, feste Prüfregeln und zwei KI-Agenten in Make, strukturierte Bestellungen vor der weiteren Bearbeitung zu prüfen.',
    lead: 'Ein Ablauf mit 20 Modulen ordnet vorstrukturierte Bestelldaten ein, prüft gegen feste Regeln und legt genau einen Prüfsatz im Status REVIEW_PENDING ab.',
    processHeading: 'Ablauf im Test: KI ordnet ein, Regeln kontrollieren',
    intro: 'Make erhält fiktive, bereits strukturierte Eingabedaten. Die KI extrahiert weder Beträge noch Positionen. Der Ablauf trennt zwischen Vorprüfung, Einordnung und Speicherung.',
    steps: [
      'Vorprüfung: Schema, Eingabe und Dubletten',
      'Agent 1: ORDER – Einordnung, Referenz und Begründung',
      'Agent 2: MATCH – Zuordnung prüfen',
      'Data Store: Speichern und Rücklesen',
    ],
    practice: 'Agent 1 liefert Einordnung, Referenz und Begründung; Agent 2 prüft die Zuordnung. Vorprüfung und Dublettenkontrolle bleiben Aufgabe fester Module.',
    readbackHeading: 'Speicherung und Readback im Make Data Store',
    readbackIntro: 'Nach der Prüfung speichert der Ablauf den Datensatz im Make Data Store und liest ihn direkt zurück. Das Rücklesen belegt den Ausgang im Testlauf: genau ein Datensatz im Status REVIEW_PENDING.',
    note: 'KI ordnet ein, feste Regeln kontrollieren. Erst eine echte Schreiboperation samt Rücklesen (Readback) belegt den tatsächlichen Ausgang.',
    negativeHeading: 'Vier Negativfälle und was nicht stattfindet',
    negativeIntro: 'In zwei Ausführungen wurden fünf Eingaben getestet: Neben dem Gutfall stoppten vier Negativfälle (Duplikat, Konflikt, verdächtige Anweisung, ungültige Daten) ohne neuen Datensatz.',
    limit: 'Im Test erfolgten keine Betrags- oder Positionsextraktion durch KI, kein ERP-Auftrag, keine Buchung, kein Versand und keine ausgeführte menschliche Freigabe.',
    proof: [{ label: 'Vorgang', value: 'MF-ORDER-003' }, { label: 'Referenz', value: 'PO-MK-003' }, { label: 'Betrag (vorgegebene Eingabe)', value: '170,00 €' }, { label: 'Agent 1', value: 'ORDER' }, { label: 'Agent 2', value: 'MATCH' }, { label: 'Status', value: 'REVIEW_PENDING · 1 Datensatz' }],
    caseLabel: 'Zum Praxisfall Bestellungen prüfen',
    casesHeading: 'Weitere Praxisbeispiele',
    cards: [
      ['n8n · Fehlerbehandlung', 'Fehler abfangen, ohne Daten doppelt zu speichern', '3 HTTP-Versuche · 1 Datensatz im Test.'],
      ['Dolibarr · Auftragsabwicklung', 'Kundenauftrag ohne Dubletten', '2 sequenzielle Übermittlungen, 1 Entwurf.'],
      ['Mistral Studio', 'Musterbelege mit Mistral Studio auslesen', 'Manueller UI-Test ohne API-Verbindung.'],
      ['QA · Playwright', 'Reproduzierbare Browser-Tests', 'Playwright-Prüfungen für Webanwendungen.'],
    ],
    read: 'Artikel lesen',
    contactHeading: 'Einen eigenen Prozess zuverlässig prüfen',
    contactBody: 'Wir besprechen die vorhandenen Eingabedaten, die benötigte Zielanwendung und die Regeln für Ausnahmen.',
    cta: 'Passenden Ablauf besprechen',
  },
  en: {
    indexTitle: 'Insights from practical tests',
    indexDescription: 'Practical guidance on reliable automation, AI review, exceptions and data quality in business processes.',
    indexLead: 'An order arrives twice, an invoice stays open or the amount due looks wrong. Find out what to check first.',
    indexTeaser: 'The Make workflow checks structured order data for duplicates, conflicts and invalid inputs. In the test, exactly one record was saved for further review.',
    title: 'Check orders with two AI agents',
    description: 'See how unique event IDs, fixed validation rules and two AI agents in Make check structured orders before further processing.',
    lead: 'A 20-module workflow classifies pre-structured order data, checks it against fixed rules and saves exactly one review record with the status REVIEW_PENDING.',
    processHeading: 'Test workflow: AI classifies, rules control',
    intro: 'Make receives fictional, previously structured input data. AI does not extract amounts or line items. The workflow separates input validation, classification and storage.',
    steps: [
      'Validation: schema, input and duplicates',
      'Agent 1: ORDER – classification, reference and reason',
      'Agent 2: MATCH – cross-check classification',
      'Data Store: save and read back',
    ],
    practice: 'Agent 1 returns the classification, reference and reason; Agent 2 checks the classification. Fixed modules handle input validation and duplicate checks.',
    readbackHeading: 'Storage and readback in the Make Data Store',
    readbackIntro: 'After checking the input, the workflow saves the record in Make Data Store and reads it back. The readback confirms the result in the test: exactly one record with the status REVIEW_PENDING.',
    note: 'AI classifies and fixed rules control. Only a real write followed by a readback confirms what was actually stored.',
    negativeHeading: 'Four negative cases and what was not performed',
    negativeIntro: 'Two runs tested five inputs. In addition to the successful case, four negative cases (duplicate, conflict, suspicious instruction and invalid input) stopped without creating a new record.',
    limit: 'The test did not perform AI extraction of amounts or line items, an ERP order, accounting entry, message sending or completed human approval.',
    proof: [{ label: 'Event ID', value: 'MF-ORDER-003' }, { label: 'Reference', value: 'PO-MK-003' }, { label: 'Amount (supplied input)', value: '170.00 €' }, { label: 'Agent 1', value: 'ORDER' }, { label: 'Agent 2', value: 'MATCH' }, { label: 'Status', value: 'REVIEW_PENDING · 1 record' }],
    caseLabel: 'See the order review case',
    casesHeading: 'More case studies',
    cards: [
      ['n8n · Error handling', 'Handle failures without duplicate records', '3 HTTP attempts · 1 record in the test.'],
      ['Dolibarr · Order processing', 'Customer order without duplicates', '2 sequential submissions, 1 draft.'],
      ['Mistral Studio', 'Read sample documents in Mistral Studio', 'Manual UI test without an API connection.'],
      ['QA · Playwright', 'Reproducible browser tests', 'Playwright checks for web applications.'],
    ],
    read: 'Read article',
    contactHeading: 'Check your own process reliably',
    contactBody: 'Discuss available input data, the intended target application and the rules for handling exceptions.',
    cta: 'Discuss a workflow',
  },
} as const;

function makeEditorialPages(lang: PageLanguage): readonly PageDefinition[] {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  const c = copy[lang];
  const wiso = wisoReading(lang);
  const retry = retryReading(lang);
  const order = orderReading(lang);
  const extra = [...additionalReadings(lang), readErrorReading(lang)];
  const indexPath = PAGE_PAIRS.wissen[i];
  const articlePath = ORDER_ARTICLE[i];
  const indexLabel = de ? 'Wissen' : 'Insights';
  const home = { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[i] };
  const shared = { lang, locale: de ? 'de_DE' as const : 'en_GB' as const,
    footer: pageFooter(lang),
    finalCta: { heading: c.contactHeading, body: c.contactBody, action: contactAction(lang, 'process-automation', c.cta) },
  };
  const canvas: PageEvidence = { ...MAKE_IMAGES.canvas,
    alt: de ? 'Originales Make-Szenario mit 20 Modulen und zwei KI-Agenten.' : 'Original Make scenario with 20 modules and two AI agents.',
    caption: de ? 'Abb. 1 · Make-Cloud-Test: 20 Module, 2 Ausführungen, 5 Eingaben, 2 native KI-Agenten.' : 'Fig. 1 · Make Cloud test: 20 modules, 2 runs, 5 inputs, 2 native AI agents.',
  };
  const casePaths = [
    de ? '/faelle/n8n/retry-reparatur/' : '/en/cases/n8n/retry-repair/',
    PAGE_PAIRS.dolibarr[i],
    de ? '/faelle/mistral/lieferschein-ocr/#invoice-ocr' : '/en/cases/mistral/delivery-note-ocr/#invoice-ocr',
    PAGE_PAIRS.angular[i] + '#navigation-qa',
  ];
  const cards: SectionItem[] = c.cards.map(([label, title, body], n) => ({
    id: 'case-' + n, label, title, body, link: { label: title, href: casePaths[n] }
  }));
  return [
    {
      ...shared,
      editorial: { kind: 'index' },
      key: `wissen-${lang}`,
      path: indexPath,
      seo: pageSeo(lang, indexPath, c.indexTitle + ' | Hugo Martin', c.indexDescription, PAGE_PAIRS.wissen),
      header: pageHeader(lang, PAGE_PAIRS.wissen[1-i], 'process-automation'),
      breadcrumbs: [home, { label: indexLabel }],
      hero: { h1: c.indexTitle, lead: c.indexLead },
      sections: [{ id: 'articles', heading: c.title,
        items: [{ id: 'order-review', label: de ? 'Make · KI-Agenten' : 'Make · AI agents', title: c.title, body: c.indexTeaser,
          preview: canvas,
          link: { label: c.read, href: articlePath } }, retry.item, wiso.item, invoiceTeaser(lang), order.item, ...extra.map(entry => entry.item)] },
        { id: 'related-cases', heading: c.casesHeading, items: cards }],
      schemaKinds: ['CollectionPage', 'BreadcrumbList', 'Person'],
    },
    {
      ...shared,
      editorial: { kind: 'article', evidenceDate: '2026-12-24', heroEvidence: canvas },
      key: `article-order-review-${lang}`,
      path: articlePath,
      seo: pageSeo(lang, articlePath, c.title + ' | Hugo Martin', c.description, ORDER_ARTICLE),
      header: pageHeader(lang, ORDER_ARTICLE[1-i], 'process-automation'),
      breadcrumbs: [home, { label: indexLabel, path: indexPath }, { label: de ? 'Bestellungen prüfen' : 'Check orders' }],
      hero: { h1: c.title, lead: c.lead },
      sections: [
        { id: 'process', heading: c.processHeading, navigationLabel: de ? 'Ablauf im Test' : 'Test workflow', intro: c.intro, points: c.steps, ordered: true,
          evidence: { ...MAKE_IMAGES.intake, alt: de ? 'Originalausschnitt des Make-Szenarios mit Eingangsprüfung und Verzweigungen.' : 'Original Make scenario excerpt showing input validation and routing.', caption: de ? 'Abb. 2 · Vorprüfung und Dublettenregister vor dem ersten Agenten.' : 'Fig. 2 · Input validation and duplicate register before the first agent.' },
          editorialCalloutKind: 'practice', callout: c.practice },
        { id: 'readback', heading: c.readbackHeading, navigationLabel: de ? 'Data Store & Readback' : 'Data Store & readback', intro: c.readbackIntro, editorialProof: c.proof,
          editorialProofSource: { ...MAKE_IMAGES.readback, alt: de ? 'Make Data Store mit Testvorgang MF-ORDER-003 und Prüfstatus REVIEW_PENDING.' : 'Make Data Store showing test record MF-ORDER-003 and review status REVIEW_PENDING.', caption: de ? 'Gespeicherter Prüfdatensatz im Make Data Store.' : 'Saved review record in the Make Data Store.' },
          editorialCalloutKind: 'note', callout: c.note },
        { id: 'exceptions', heading: c.negativeHeading, navigationLabel: de ? 'Vier Negativfälle' : 'Four negative cases', intro: c.negativeIntro,
          evidence: { ...MAKE_IMAGES.duplicate, alt: de ? 'Make-Ausgabe DUPLICATE beim erneuten Eingang eines bereits geprüften Vorgangs.' : 'Make output DUPLICATE on a repeated input for an already reviewed record.', caption: de ? 'Abb. 3 · Dubletten-Nachweis: Originaldatensatz bleibt unverändert.' : 'Fig. 3 · Duplicate check: the original record remains unchanged.' },
          editorialCalloutKind: 'limit', callout: c.limit },
        { id: 'source', heading: de ? 'Praxisfall & Kontakt' : 'Case study & contact', links: [{ label: c.caseLabel, href: ORDER_CASE[i] }] },
      ],
      schemaKinds: ['WebPage', 'BreadcrumbList', 'Person'],
    },
    retry.page,
    wiso.page,
    invoiceArticle(lang),
    order.page,
    ...extra.map(entry => entry.page),
  ];
}
export const EDITORIAL_PAGES = [...makeEditorialPages('de'), ...makeEditorialPages('en')];
