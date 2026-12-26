import { contactAction, pageFooter, pageHeader, PAGE_PAIRS, pageSeo } from './page.helpers';
import type { PageDefinition, PageLanguage, SectionItem } from './page.types';
import { WISO_BOOKINGS } from './wiso';

const PATHS = ['/wissen/wiso-buchungssaetze-lesen/', '/en/insights/read-wiso-entries/'] as const;
const HANDBOOK = 'https://handbuch.meinbuero.de/mb/ausgaben-erstellen';

const copy = {
  de: {
    title: 'Warum bleibt die Ausgabe in WISO MeinBüro offen?',
    description: 'Zwei Buchungssätze für einen Beleg. So prüfen Sie in WISO MeinBüro, wie die Beträge zusammenpassen und wo Sie den Zahlungsstatus finden.',
    teaser: 'Dieselbe Belegnummer steht zweimal in der Buchungsübersicht. So erkennen Sie, welche Beträge zusammengehören und wo der Zahlungsstatus steht.',
    read: 'WISO-Beispiel lesen',
    crumb: 'Buchungssätze lesen',
    lead: 'Eine Belegnummer steht zweimal in der Buchungsübersicht. Wurde die Rechnung doppelt erfasst? Hier gehören beide Zeilen zu einer einzigen Ausgabe. Sie blieb offen, weil keine Zahlung erfasst wurde.',
    heading: 'Warum die Belegnummer zweimal auftaucht',
    entries: 'Die beiden Buchungssätze',
    intro: 'Im Demo-Mandanten habe ich einen fiktiven Beleg für Bürobedarf von Hand erfasst und die Konten ausgewählt. Nach dem Speichern hat WISO zwei Buchungssätze erzeugt. Beide tragen dieselbe Belegnummer.',
    columns: 'Unter „Betrag“ steht jeweils ein Teil der Rechnung. „Konto (S)“ ist das Sollkonto, „Gegenkonto (H)“ das Habenkonto. Das Konto 70010 gehört in diesem Beispiel zum fiktiven Lieferanten.',
    caption: 'Eine Ausgabe, zwei Buchungssätze',
    rows: [
      { label: 'Bürobedarf netto', value: '15,00 € · Soll 4930 / Haben 70010' },
      { label: 'Vorsteuer', value: '2,85 € · Soll 1576 / Haben 70010' },
      { label: 'Summe zum Abgleich', value: '17,85 € brutto' },
    ],
    alt: 'Buchungsübersicht von WISO MeinBüro mit zwei Zeilen für denselben Beleg im Demo-Mandanten.',
    source: 'Die Originalaufnahme zeigt die ersten beiden Zeilen. Die Summe ist hier nachgerechnet. Der Zahlungsstatus steht in der Ausgabe.',
    note: 'Beide Teilbeträge stehen im Haben auf demselben Lieferantenkonto. Zusammen ergeben sie den Rechnungsbetrag. Eine Regel, die jede wiederholte Belegnummer als Dublette meldet, würde hier einen Fehlalarm auslösen.',
    reviewHeading: 'So prüfen Sie den gespeicherten Beleg',
    review: 'Beleg und Status prüfen',
    steps: [
      'Öffnen Sie unter „Finanzen“ die Ansicht „Ausgaben“. Vergleichen Sie die Belegnummer, den Namen des Lieferanten und den Bruttobetrag mit der Rechnung.',
      'Suchen Sie in der Ansicht „Buchungssätze“ nach der Belegnummer. Prüfen Sie für jede Zeile den Betrag und beide Konten anhand der Vorgaben Ihrer Buchhaltung.',
      'Addieren Sie die Beträge der zugehörigen Zeilen. Die Summe muss in diesem Beispiel dem Bruttobetrag entsprechen.',
      'Öffnen Sie die Ausgabe erneut und prüfen Sie den Zahlungsstatus. Hier steht „Offen“. Das lässt sich allein aus den beiden Buchungssätzen nicht ablesen.',
    ],
    recovery: 'Fehlt eine Zeile? Prüfen Sie zuerst den Zeitraum und den Kontofilter. Suchen Sie dann erneut nach der Belegnummer. Bleibt die Differenz bestehen, halten Sie sie für die Buchhaltung fest. Legen Sie die Ausgabe nicht ein zweites Mal an.',
    automationHeading: 'Wann lohnt sich eine automatische Prüfung?',
    automation: 'Automatisierung abwägen',
    decision: 'Bei vielen gleichartigen Rechnungen bietet sich der Betragsvergleich an. Eine Prüfregel könnte die Zeilen je Lieferant und Belegnummer gruppieren und ihre Summe mit dem Bruttobetrag vergleichen. Ist die Zuordnung unklar oder weicht der Betrag ab, sollte die Buchhaltung den Beleg prüfen.',
    pilot: 'Für eine direkte Anbindung an WISO muss eine freigegebene Schnittstelle die benötigten Daten liefern. Lässt sich der Zahlungsstatus darüber nicht abrufen, prüfen Sie ihn weiterhin direkt in der Ausgabe.',
    repeat: 'Soll die Schnittstelle auch Ausgaben anlegen, würde ich im Demo-Mandanten denselben Musterbeleg zweimal übermitteln. Danach würde ich die gespeicherten Ausgaben zählen. Erwartet wird eine Ausgabe mit zwei Buchungssätzen. Dieser Wiederholungstest steht noch aus.',
    limit: 'Die Konten stammen aus dem Demo-Mandanten und sind keine Empfehlung für Ihre Buchhaltung. Der manuelle Test lief ohne n8n, API oder Bankanbindung. Es wurde keine Zahlung ausgelöst und kein Storno getestet.',
    close: 'Quellen und Kontakt',
    caseLabel: 'Zum WISO-Praxisfall',
    manual: 'WISO-Handbuch zu Ausgaben',
    contact: 'Belegprüfung besprechen',
    question: 'Welche Belegart prüfen Sie regelmäßig und welche Abweichung kostet Sie am meisten Zeit?',
  },
  en: {
    title: 'Why is the expense still open in WISO MeinBüro?',
    description: 'See how two entries add up to one invoice in WISO MeinBüro and where to check whether a payment has been recorded.',
    teaser: 'The same invoice number appears twice in the ledger. Find out which amounts belong together and where to check the payment status.',
    read: 'Read the WISO example',
    crumb: 'Reading ledger entries',
    lead: 'The same invoice reference appears twice in the ledger. Was the invoice entered twice? In this example both rows belong to one expense. It remained open because no payment was recorded.',
    heading: 'Why the invoice number appears twice',
    entries: 'The two ledger entries',
    intro: 'In the demo account, I manually entered a fictional invoice for office supplies and selected the accounts. When I saved the expense, WISO created two entries with the same invoice number.',
    columns: 'Read the ledger from left to right. Each amount in “Betrag” is part of the invoice. “Konto (S)” is the debit account and “Gegenkonto (H)” is the credit account. In this example, account 70010 belongs to the fictional supplier.',
    caption: 'One expense, two entries',
    rows: [
      { label: 'Office supplies, net', value: '15.00 € · Debit 4930 / Credit 70010' },
      { label: 'Input VAT', value: '2.85 € · Debit 1576 / Credit 70010' },
      { label: 'Total for comparison', value: '17.85 € gross' },
    ],
    alt: 'Two rows for the same invoice in the WISO MeinBüro demo ledger.',
    source: 'The original image shows the first two rows. The total is calculated here. Payment status appears on the expense.',
    note: 'Count each amount once. The two credits to the supplier account add up to the invoice total. A check based solely on repeated invoice numbers would flag a duplicate here by mistake.',
    reviewHeading: 'How to check the saved expense',
    review: 'Check the invoice and status',
    steps: [
      'Open “Finanzen” and select “Ausgaben”. Check the reference, supplier and gross amount against the invoice.',
      'Find the reference in “Buchungssätze”. For each row, check the amount and both account numbers against the instructions from your accounting team.',
      'Add the amounts for this invoice. In this example, the sum should match the gross amount on the invoice.',
      'Open the expense again and check the payment status. Here it remained “Offen”. No payment was recorded or initiated.',
    ],
    recovery: 'Missing a row? Check the date range and account filter, then search for the reference again. If the amounts still differ, flag the discrepancy for your accounting team. Avoid entering the expense a second time.',
    automationHeading: 'When is it worth automating this check?',
    automation: 'Assess automation',
    decision: 'When you handle many similar invoices, comparing amounts is a good starting point. A rule could group rows by supplier and invoice number, then compare their sum with the invoice total. If the match is ambiguous or the amounts differ, a person should review the invoice.',
    pilot: 'A direct connection to WISO requires an authorised interface that provides the relevant data. If the payment status is unavailable through the interface, keep checking it manually.',
    repeat: 'If the integration will also create expenses, I would submit the same sample invoice twice in the demo account and count the saved expenses. The expected result for this example is one expense with two entries. This repeat test is still outstanding.',
    limit: 'The account numbers apply only to this example. The test did not involve n8n, an API, a bank connection or a reversal. It gives no guidance on how to treat your invoice for tax purposes.',
    close: 'Sources and contact',
    caseLabel: 'View the WISO case',
    manual: 'WISO expense guide (German)',
    contact: 'Discuss invoice checks',
    question: 'Which invoices do you check regularly and which discrepancies take the most time?',
  },
} as const;

export function wisoReading(lang: PageLanguage): { item: SectionItem; page: PageDefinition } {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  const c = copy[lang];
  const path = PATHS[i];
  return {
    item: {
      id: 'wiso-entries', label: 'WISO MeinBüro', title: c.title, body: c.teaser,
      link: { label: c.read, href: path },
    },
    page: {
      key: `article-wiso-entries-${lang}`, path, lang, locale: de ? 'de_DE' : 'en_GB',
      editorial: { kind: 'article', evidenceDate: '2026-12-25' },
      seo: pageSeo(lang, path, c.title + ' | Hugo Martin', c.description, PATHS),
      header: pageHeader(lang, PATHS[1-i], 'process-automation'),
      breadcrumbs: [
        { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[i] },
        { label: de ? 'Wissen' : 'Insights', path: PAGE_PAIRS.wissen[i] },
        { label: c.crumb },
      ],
      hero: { h1: c.title, lead: c.lead },
      sections: [
        {
          id: 'entries', heading: c.heading, navigationLabel: c.entries,
          intro: c.intro, paragraphs: [c.columns], editorialProofTitle: c.caption, editorialProof: c.rows,
          editorialProofSource: { ...WISO_BOOKINGS, alt: c.alt, caption: c.source },
          editorialCalloutKind: 'note', callout: c.note,
        },
        {
          id: 'review', heading: c.reviewHeading, navigationLabel: c.review,
          points: c.steps, ordered: true, layout: 'steps',
          editorialCalloutKind: 'practice', callout: c.recovery,
        },
        {
          id: 'automation', heading: c.automationHeading, navigationLabel: c.automation,
          intro: c.decision, paragraphs: [c.pilot, c.repeat],
          editorialCalloutKind: 'limit', callout: c.limit,
        },
        {
          id: 'source', heading: c.close, links: [
            { label: c.caseLabel, href: PAGE_PAIRS.wiso[i] },
            { label: c.manual, href: HANDBOOK, external: true },
          ],
        },
      ],
      finalCta: {
        heading: c.contact, body: c.question,
        action: { ...contactAction(lang, 'process-automation', c.contact), contactFormVariant: 'invoice-review' },
      },
      footer: pageFooter(lang),
      schemaKinds: ['WebPage', 'BreadcrumbList', 'Person'],
    },
  };
}
