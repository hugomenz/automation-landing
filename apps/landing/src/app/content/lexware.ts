import { PAGE_PAIRS } from './page.helpers';
import type { PageImage, PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

function contactReport(lang: PageLanguage): PageImage {
  return {
    src: '/workflow-evidence/lexware-contacts.png', width: 395, height: 205,
    alt: lang === 'de'
      ? 'Testprotokoll mit drei Antworten. Ohne Schlüssel 401, mit Leserecht 200 und null Treffer, nach dem Löschen erneut 200 und null Treffer.'
      : 'Test report showing 401 without a key, 200 with zero matches using read access and another 200 with zero matches after deletion.',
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

export const LEXWARE_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  return workflowDetailPage(lang, {
    id: 'lexware-access', platform: 'n8n', feature: 'Lexware Office XL', paths: PAGE_PAIRS.lexware,
    title: de ? 'Lexware-Zugriff mit n8n prüfen' : 'Check Lexware access with n8n',
    summary: de
      ? 'Fehlt der Kontakt oder fehlt der Zugriff? Vor dem Anlegen eines Kunden muss klar sein, ob Lexware die Suche überhaupt ausgeführt hat.'
      : 'Is the contact missing, or did the search fail? Before creating a customer, check whether Lexware actually ran the search.',
    status: de ? 'Testkonto mit Leserecht' : 'Read-only test in a trial account',
    overview: {
      image: contactReport(lang),
      caption: de
        ? 'Ausschnitt aus dem lokalen Testprotokoll. „Sin validar“ bedeutet hier, dass der Zugriff nach dem Löschen noch möglich war.'
        : 'Excerpt from the local test report. “Sin validar” marks the failed check. Access still worked after deletion.',
    },
    steps: de ? [
      ['Suche starten', 'Ich habe den Workflow in n8n manuell gestartet. Ein lokaler HTTPS-Client suchte über GET /v1/contacts nach einer fiktiven E-Mail-Adresse.'],
      ['Ohne Schlüssel testen', 'Lexware lehnte die Anfrage mit HTTP 401 ab. Daraus lässt sich nichts über den Kontakt ableiten.'],
      ['Mit Leserecht suchen', 'Der Schlüssel erlaubte nur „Kontakte abrufen“. Dieselbe Suche ergab HTTP 200 und null Treffer für diese Adresse.'],
    ] : [
      ['Start the search', 'I ran the n8n workflow manually. A local HTTPS client called GET /v1/contacts with a fictional email address.'],
      ['Try without a key', 'Lexware rejected the request with HTTP 401. That tells us nothing about whether the contact exists.'],
      ['Search with read access', 'The key only allowed contact lookups (“Kontakte abrufen”). The same search returned HTTP 200 and zero matches for that address.'],
    ],
    use: {
      situation: de
        ? 'Wer eine abgelehnte Suche als leere Trefferliste behandelt, riskiert doppelte Kundenstammdaten.'
        : 'Treating a rejected search as an empty result can lead to duplicate customer records.',
      finalStep: de
        ? ['Zugriff erneut prüfen', 'Nach dem Löschen war die Schlüsselliste leer. 23 Sekunden später antwortete die API mit demselben Schlüssel erneut mit HTTP 200. n8n meldete den fehlgeschlagenen Kontrolltest.']
        : ['Check access again', 'The key list was empty after deletion. The API still returned HTTP 200 with the same key 23 seconds later. n8n flagged the failed check.'],
      integration: de
        ? 'Aus welchem System kommen Ihre Kundendaten? Beschreiben Sie kurz, wann Sie vor einer Rechnung einen Kontakt suchen und wer Zweifelsfälle prüft. Bitte keine Kundendaten oder Schlüssel senden.'
        : 'Which system holds your customer records? Describe when you look up a contact before invoicing and who checks uncertain matches. Please leave out customer data and keys.',
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Was der Test belegt' : 'What the test confirmed',
      intro: de
        ? 'Die Kontaktsuche mit Leserecht funktionierte. Wann der Schlüssel seine Gültigkeit verlor, blieb offen.'
        : 'The read-only contact search worked. The test did not establish when the key stopped working.',
      items: de ? [
        { title: 'Grenzen des Tests', body: 'Der Workflow blieb inaktiv. Ich habe keine Kontakte angelegt oder geändert, keine Rechnungen erstellt und nichts gebucht.' },
        { title: 'Regel für den nächsten Schritt', body: 'Bei einem Zugriffsfehler sollte der Ablauf stoppen. Auch bei null Treffern sollte jemand prüfen, ob der Kunde unter einer anderen Adresse geführt wird.' },
      ] : [
        { title: 'Test limits', body: 'The workflow stayed inactive. I did not create or change contacts, issue invoices or post any entries.' },
        { title: 'A rule for the next step', body: 'Stop the process on an access error. Even when the search returns zero matches, have someone check whether the customer uses another address.' },
      ],
      evidence: {
        src: '/workflow-evidence/lexware-key-list.png', width: 386, height: 42,
        alt: de ? 'Lexware zeigt an, dass keine API-Schlüssel vorhanden sind.' : 'Lexware shows that no API keys are listed.',
        caption: de
          ? 'Der Schlüssel war aus der Liste verschwunden. Die API nahm ihn 23 Sekunden später noch an.'
          : 'The key had disappeared from the list. The API still accepted it 23 seconds later.',
      },
      links: [
        { label: de ? 'Lexware API für die Kontaktsuche (Englisch)' : 'Lexware API documentation', href: 'https://developers.lexware.io/docs/', external: true },
        { label: de ? 'Prozesse automatisieren' : 'Workflow automation', href: PAGE_PAIRS.automation[de ? 0 : 1] },
      ],
    }],
  });
});
