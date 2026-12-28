import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageImage, PageLanguage, SectionItem } from './page.types';

function contactReport(lang: PageLanguage): PageImage {
  return {
    src: '/workflow-evidence/lexware-contacts.png', width: 395, height: 205,
    alt: lang === 'de'
      ? 'Testprotokoll des lokalen HTTPS-Clients. Ohne Schlüssel 401, mit Leserecht 200 und null Treffer, nach dem Löschen erneut 200 und null Treffer.'
      : 'Test report from the local HTTPS client showing 401 without a key, 200 with zero matches using read access and another 200 with zero matches after deletion.',
  };
}

export function lexwareCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: 'lexware-access',
    title: de ? 'Fehlt der Kontakt oder der Zugriff?' : 'No matching contact or no access?',
    body: de
      ? 'Vor der Rechnung den Kontakt prüfen. Im Testkonto lehnte Lexware die Suche ohne Schlüssel ab. Mit Leserecht gab es für die Testadresse null Treffer.'
      : 'Check the contact before invoicing. In the trial account, Lexware rejected the search without a key. With read access, the test address returned zero matches.',
    preview: contactReport(lang),
    link: { label: de ? 'Zugriffstest ansehen' : 'See the access test', href: PAGE_PAIRS.lexware[de ? 0 : 1] },
  };
}

export const LEXWARE_PAGES = (['de', 'en'] as const).map((lang, index): PageDefinition => {
  const de = lang === 'de';
  const paths = PAGE_PAIRS.lexware;
  const path = paths[index];
  const title = de ? 'Lexware-Zugriff mit n8n prüfen' : 'Check Lexware access with n8n';
  const lead = de
    ? 'Fehlt der Kontakt oder fehlt der Zugriff? Wer eine abgelehnte Suche für eine leere Trefferliste hält, legt denselben Kunden womöglich zweimal an.'
    : 'Is the contact missing, or did the search fail? Treating a rejected search as an empty result can create a duplicate customer record.';
  return {
    key: `workflow-lexware-access-${lang}`,
    path, lang, locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path, `${title} | n8n Workflow`, lead, paths),
    header: pageHeader(lang, paths[1 - index], 'process-automation'),
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: de ? 'Praxisbeispiele' : 'Case studies', path: PAGE_PAIRS.cases[index] },
      { label: title, path },
    ],
    hero: {
      kicker: de ? 'Lexware Office XL · Testkonto mit Leserecht' : 'Lexware Office XL · Read-only trial',
      h1: title, lead,
    },
    workflowOverview: {
      caption: de ? 'Drei Abfragen für eine Testadresse' : 'Three lookups for one test address',
      image: { ...contactReport(lang), doubleZoom: true },
      accessCheck: {
        rows: de ? [
          { test: 'Ohne Schlüssel', http: 401, result: 'Suche abgelehnt', detail: 'Ob der Kontakt existiert, bleibt offen.' },
          { test: 'Mit Leserecht', http: 200, result: '0 Treffer', detail: 'Kein Kontakt passte zur Testadresse.' },
          { test: '23 Sekunden nach dem Löschen', http: 200, result: 'Widerruf unbestätigt', detail: 'Lexware akzeptierte den Schlüssel noch und meldete 0 Treffer.' },
        ] : [
          { test: 'Without a key', http: 401, result: 'Search rejected', detail: 'The contact’s existence is unknown.' },
          { test: 'With read access', http: 200, result: '0 matches', detail: 'No contact matched the test address.' },
          { test: '23 seconds after deletion', http: 200, result: 'Revocation unconfirmed', detail: 'Lexware still accepted the key and returned 0 matches.' },
        ],
        decision: de
          ? 'Bei einem Zugriffsfehler sollte n8n stoppen. Bei null Treffern prüfen Sie vor der ersten Rechnung, ob der Kunde unter einer anderen E-Mail-Adresse geführt wird.'
          : 'Stop the workflow on an access error. If the search returns zero matches, check for another email address before invoicing the customer.',
        scope: de
          ? 'Ich habe n8n manuell gestartet. Ein lokaler HTTPS-Client suchte über GET /v1/contacts nach einer fiktiven E-Mail-Adresse. Der Schlüssel erlaubte nur „Kontakte abrufen“. Nach dem Löschen war die Liste im Schlüsselmanager leer. Für die letzte Kontrolle erwartete ich eine Ablehnung mit HTTP 401 oder 403.'
          : 'I ran n8n manually. A local HTTPS client called GET /v1/contacts with a fictional email address. The key only allowed contact lookups. The key manager showed an empty list after deletion. I expected HTTP 401 or 403 on the final check.',
        limits: de
          ? 'Der Workflow blieb inaktiv. Ich habe keine Kontakte angelegt oder geändert, keine Rechnungen erstellt und nichts gebucht.'
          : 'The workflow stayed inactive. I did not create or change contacts, issue invoices or post any entries.',
        keyList: {
          src: '/workflow-evidence/lexware-key-list.png', width: 386, height: 42, doubleZoom: true,
          alt: de ? 'Schlüsselverwaltung in Lexware mit leerer Liste nach dem Löschen.'
            : 'Key manager in Lexware showing an empty list after deletion.',
        },
      },
    },
    sections: [],
    finalCta: {
      heading: de ? 'Wie läuft Ihre Kontaktsuche ab?' : 'How do you look up customers?',
      body: de ? 'Nennen Sie mir die beteiligten Systeme und den Schritt, der Ihnen Probleme macht. Bitte keine Kundendaten oder Schlüssel senden.'
        : 'Tell me which systems you use and where the process breaks down. Please leave out customer data and keys.',
      action: contactAction(lang, 'process-automation'),
    },
    footer: pageFooter(lang),
    schemaKinds: ['WebPage', 'BreadcrumbList'],
  };
});
