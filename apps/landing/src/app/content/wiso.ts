import { PAGE_PAIRS } from './page.helpers';
import type { PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

export const WISO_BOOKINGS = {
  src: '/workflow-evidence/wiso-buchungssaetze.jpg',
  width: 2048,
  height: 320,
} as const;

function bookingImage(lang: PageLanguage) {
  return {
    ...WISO_BOOKINGS,
    alt: lang === 'de'
      ? 'WISO MeinBüro, Buchungssätze im Demo-Mandanten: 15,00 € Soll 4930 und 2,85 € Soll 1576, jeweils Haben 70010.'
      : 'WISO MeinBüro, entries in the demo tenant: 15.00 € debit 4930 and 2.85 € debit 1576, both credit 70010.',
  };
}

export function wisoCard(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: 'wiso',
    title: de ? 'Eingangsbeleg erfassen und Buchungssätze prüfen' : 'Record an incoming expense and check the entries',
    label: de ? 'WISO MeinBüro · manueller UI-Test' : 'WISO MeinBüro · manual UI test',
    previewResult: de ? '17,85 € offen · 2 Buchungssätze' : '17.85 € outstanding · 2 entries',
    body: de
      ? 'Ein Testbeleg über 17,85 € wurde manuell erfasst. WISO erzeugte zwei Buchungssätze für den Nettobetrag und die Vorsteuer. Der Beleg bleibt offen.'
      : 'A 17.85 € test expense was entered manually. WISO generated two entries for the net amount and input VAT. The expense remains unpaid.',
    preview: bookingImage(lang),
    previewArea: { x: 680, y: 170, width: 245 },
    cover: {
      platformName: 'WISO MeinBüro',
      title: de ? ['Buchungssätze', 'prüfen.'] : ['Check', 'ledger entries.'],
      image: { src: '/case-evidence/cover-invoice-reconciliation.webp', width: 540, height: 720 },
    },
    link: { label: de ? 'Buchungssätze ansehen' : 'See the entries', href: PAGE_PAIRS.wiso[de ? 0 : 1] },
  };
}

export const WISO_PAGES = (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  return workflowDetailPage(lang, {
    id: 'wiso', platform: 'WISO MeinBüro', paths: PAGE_PAIRS.wiso, manualTest: true,
    title: de ? 'Eingangsbeleg erfassen und Buchungssätze prüfen' : 'Record an incoming expense and check the entries',
    summary: de
      ? 'Ein Testbeleg über 17,85 € wird manuell erfasst. WISO erzeugt zwei Buchungssätze für den Nettobetrag und die Vorsteuer. Der Beleg bleibt offen.'
      : 'A 17.85 € test expense is entered manually. WISO generates two entries for the net amount and input VAT. The expense remains unpaid.',
    status: de ? 'Manueller UI-Test im Demo-Mandanten' : 'Manual UI test in a demo tenant',
    overview: {
      image: bookingImage(lang),
      caption: de ? 'Originalaufnahme aus WISO MeinBüro · Demo-Mandant, 25.12.2026'
        : 'Original screenshot from WISO MeinBüro · demo tenant, 25 Dec 2026',
    },
    steps: de ? [
      ['Ausgabe erfassen', 'Einen fiktiven Eingangsbeleg über 17,85 € in der WISO-Oberfläche manuell anlegen.'],
      ['Kontierung wählen', 'Bürobedarf (4930) und Vorsteuer im Demo-Mandanten zuordnen.'],
      ['Speichern', 'Die Ausgabe bleibt offen. Es wird keine Zahlung erfasst oder ausgelöst.'],
    ] : [
      ['Record the expense', 'Enter a fictional 17.85 € incoming expense manually in the WISO interface.'],
      ['Assign the account', 'Select office supplies (4930) and input VAT in the demo tenant.'],
      ['Save', 'The expense stays unpaid. No payment is recorded or initiated.'],
    ],
    use: {
      situation: de ? 'Stimmen Betrag und Konten nach dem Speichern mit den Vorgaben überein?'
        : 'Do the amounts and accounts match the requirements after saving?',
      finalStep: de ? ['Buchungssätze abgleichen', 'Die Einträge in der Buchungsübersicht erneut lesen und mit den erwarteten Werten vergleichen.']
        : ['Read back the entries', 'Read the entries from the ledger overview and compare the amounts and accounts against the expected values.'],
      integration: de ? 'Welche Belegarten und Buchungsregeln sollen wir mit Ihrem WISO-System prüfen?'
        : 'Which document types and posting rules would you like to check in your WISO system?',
    },
    sections: [{
      id: 'result', layout: 'list',
      heading: de ? 'Zwei Buchungssätze im Demo-Mandanten' : 'Two entries in the demo tenant',
      intro: de ? '17,85 € brutto, davon 15,00 € netto und 2,85 € Vorsteuer. Beide Einträge wurden in WISO erneut gelesen.'
        : '17.85 € gross: 15.00 € net and 2.85 € input VAT. Both entries were read back in WISO.',
      items: de ? [
        { title: '15,00 € netto', body: 'Soll 4930 / Haben 70010 (fiktiver Lieferant).' },
        { title: '2,85 € Vorsteuer', body: 'Soll 1576 / Haben 70010 (fiktiver Lieferant).' },
        { body: 'Separater Eingangstest: 77,11 € im Dokumentenposteingang, zu prüfen und nicht gebucht. Kein API-Import, keine automatisierte Übergabe, keine Zahlung und kein Storno getestet. Für eigene REST-API-Anbindungen nennt Buhl derzeit Auftragswesen und Warenwirtschaft. Die DATEV-Datenservices dienen hingegen der Übergabe an DATEV und sind laut Buhl ab Buchhaltung (bzw. XS) verfügbar. Unser WISO-Test war manuell; API und DATEV haben wir nicht getestet. Tarif, Rechte und freigegebenen Mandanten prüfen wir vor einer Anbindung.' },
      ] : [
        { title: '15.00 € net', body: 'Debit 4930 / credit 70010 (fictional supplier).' },
        { title: '2.85 € input VAT', body: 'Debit 1576 / credit 70010 (fictional supplier).' },
        { body: 'Separate intake test: 77.11 € in the document inbox, awaiting review and not posted. No API import, automated handover, payment or reversal was tested. For custom REST API integrations, Buhl currently lists the Auftragswesen and Warenwirtschaft plans. By contrast, DATEV data services transfer data to DATEV and, according to Buhl, are available from the Buchhaltung (or XS) plan. Our WISO test was manual; we did not test API or DATEV integration. We check the plan, permissions and authorised tenant before connecting.' },
      ],
      links: [
        { label: de ? 'WISO-Tarife (Buhl)' : 'WISO plans (Buhl, German)', href: 'https://www.meinbuero.de/preise/', external: true },
        { label: de ? 'DATEV-Datenservices (Buhl)' : 'DATEV data services (Buhl, German)', href: 'https://handbuch.meinbuero.de/mb/datev-datenservices', external: true },
        { label: de ? 'Zur Buchhaltung' : 'Back to accounting', href: PAGE_PAIRS.accounting[de ? 0 : 1] },
      ],
    }],
  });
});
