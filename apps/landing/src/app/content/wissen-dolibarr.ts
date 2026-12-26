import { contactAction, pageFooter, pageHeader, PAGE_PAIRS, pageSeo } from './page.helpers';
import { dolibarrListPreview } from './dolibarr';
import type { PageDefinition, PageLanguage, SectionItem } from './page.types';

const PATHS = ['/wissen/dolibarr-kundenauftrag-api-pruefen/', '/en/insights/check-dolibarr-order/'] as const;
const ORDER = { src: '/workflow-evidence/dolibarr-order.png', width: 1290, height: 691 } as const;

const copy = {
  de: {
    title: 'Kundenaufträge in Dolibarr vor der Freigabe prüfen',
    description: 'So prüfen Sie Kundenaufträge in Dolibarr vor der Freigabe. Ein REST-Test zeigt, wie Sie Wiederholungen und geänderte Positionen erkennen.',
    teaser: 'Die Summe stimmt, aber ein Stück fehlt. Ein Beispiel zeigt, wie Sie die Änderung vor der Freigabe erkennen.',
    crumb: 'Kundenaufträge in Dolibarr',
    lead: 'Was wäre, wenn im Entwurf vier statt fünf Stück stünden, der Nettobetrag aber gleich bliebe? Im Test fiel der Unterschied erst beim Vergleich der Positionen auf.',
    heading: 'Was nach der zweiten Übermittlung in Dolibarr stand',
    summary: 'Im lokalen Test mit Dolibarr 24.0.4 habe ich denselben fiktiven Auftrag zweimal nacheinander übermittelt. In den Testdaten war er bereits als angenommen gekennzeichnet. Beim ersten Durchlauf legte das Skript über die REST-API einen Entwurf an. Beim zweiten fand es über die Bestellnummer MENZ-PO-001 denselben Auftrag wieder.',
    first: 'Ein Entwurf nach zwei Versuchen',
    caption: 'Positionen im Entwurf (Beträge in Euro)',
    rows: [
      { label: 'MENZ-A', value: '5 × 20,00 = 100,00' },
      { label: 'MENZ-B', value: '2 × 35,00 = 70,00' },
      { label: 'Netto', value: '170,00' },
      { label: 'Umsatzsteuer', value: '32,30' },
      { label: 'Brutto', value: '202,30' },
    ],
    alt: 'Dolibarr-Entwurf MENZ-PO-001 mit zwei Positionen.',
    source: 'Der Originalauftrag enthält fünf Stück MENZ-A. Die Variante mit vier Stück habe ich separat außerhalb von Dolibarr geprüft.',
    result: 'Die Auftragsliste zeigte genau einen Auftrag. Beim erneuten Abruf lieferte die API die ID 1 und den Status 0 für den Entwurf. Bei zwei weiteren Versuchen änderte ich einmal den Preis und einmal die Menge. Das Skript markierte beide Fälle zur Prüfung. Der Entwurf blieb unverändert.',
    review: 'So prüfen Sie den Entwurf vor der Freigabe',
    nav: 'Entwurf prüfen',
    steps: [
      'Suchen Sie nach der Bestellnummer des Kunden. Passt der Kunde zum Treffer? Gibt es mehrere Treffer, klären Sie die Zuordnung zuerst.',
      'Vergleichen Sie Artikelnummer, Menge, Stückpreis, Steuersatz und Nettobetrag mit dem angenommenen Auftrag. Zählen Sie auch, wie oft jede Position vorkommt.',
      'Rufen Sie den gespeicherten Entwurf erneut ab. Bleibt die Antwort der Schnittstelle aus, prüfen Sie zuerst, ob der Auftrag schon vorliegt. Fehlt eine Position, halten Sie den Vorgang an.',
      'Stimmen alle Angaben überein, verwenden Sie den vorhandenen Entwurf. Weicht eine Position ab, lassen Sie die Änderung vom Vertrieb klären.',
    ],
    practice: 'Im Labor durfte das Skript fehlende Testartikel anlegen. Im Betrieb würde ich die Übernahme stoppen, wenn sich Kunde oder Artikel nicht eindeutig zuordnen lassen.',
    count: 'Warum jeder Treffer nur einmal zählen darf',
    countNav: 'Positionen zählen',
    problem: 'Die erste Version meiner Vergleichsfunktion konnte eine Zeile für A und eine für B akzeptieren, obwohl zwei Zeilen für A erwartet wurden. Sie zählte denselben Treffer für A zweimal.',
    fix: 'Die neue Funktion zählt, wie oft jede Zeile erwartet wird. Bei jedem Treffer zieht sie eins ab. Diese Fassung bestand 24 lokale Tests. Im ursprünglichen Dolibarr-Versuch kam sie noch nicht zum Einsatz.',
    comparison: 'Für einen weiteren Test habe ich bei MENZ-A die Menge von fünf auf vier gesenkt und den Stückpreis von zwanzig auf fünfundzwanzig Euro erhöht. Die Funktion meldete die Abweichung, obwohl Netto- und Bruttobetrag gleich blieben.',
    boundary: 'Was wurde getrennt geprüft?',
    http: 'In einem separaten HTTP-Test prüfte n8n die Eingabe für einen anderen Testauftrag. Die Antwort auf eine gültige Eingabe lautete HTTP 202 und VALIDATED_FOR_REVIEW. n8n hat dabei weder Daten aus Dolibarr gelesen noch einen Auftrag angelegt.',
    limit: 'Die beiden Übermittlungen an Dolibarr erfolgten nacheinander. Gleichzeitige Anfragen wurden nicht geprüft. Es gab keine Freigabe, Lieferung oder Rechnung.',
    sources: 'Praxisfall und Kontakt',
    caseLabel: 'Auftragsliste und API-Antwort ansehen',
    cta: 'Auftragsprüfung besprechen',
    body: 'Für ein erstes Gespräch reichen das Quellsystem, eine fiktive Bestellnummer und ein Beispiel für eine Änderung.',
  },
  en: {
    title: 'Check sales orders in Dolibarr before approval',
    description: 'A local REST API test shows how to distinguish a repeated sales order from a change in quantity or price before approval in Dolibarr.',
    teaser: 'The total is correct but one unit is missing. See how to catch the change before approval.',
    crumb: 'Dolibarr sales orders',
    lead: 'What if a draft listed four units instead of five but the net amount stayed the same? In the test, only a line-by-line comparison revealed the change.',
    heading: 'What Dolibarr showed after the second submission',
    summary: 'I submitted the same fictional order twice in sequence in a local installation of Dolibarr 24.0.4. The input already marked it as accepted. On the first run the script created a draft through the REST API. On the second it found the same order under customer reference MENZ-PO-001.',
    first: 'One draft after two attempts',
    caption: 'Draft order lines (amounts in euros)',
    rows: [
      { label: 'MENZ-A', value: '5 × 20.00 = 100.00' },
      { label: 'MENZ-B', value: '2 × 35.00 = 70.00' },
      { label: 'Net', value: '170.00' },
      { label: 'VAT', value: '32.30' },
      { label: 'Gross', value: '202.30' },
    ],
    alt: 'Dolibarr draft MENZ-PO-001 with two line items.',
    source: 'The original order contains five units of MENZ-A. I checked the four-unit example separately outside Dolibarr.',
    result: 'The list contained one order. Reading it back through the API returned ID 1 and status 0 for the draft. In two further attempts, I changed the price and then the quantity. The script flagged each change for review and left the draft untouched.',
    review: 'How to review a draft before approval',
    nav: 'Review the draft',
    steps: [
      'Look up the customer order number. Check the customer on the record. Resolve multiple matches before continuing.',
      'Compare the product code, quantity, unit price, tax rate and net amount with the accepted order. Count how often each line occurs.',
      'Retrieve the saved draft. If the interface fails to respond, first check whether an order already exists. Stop if any line is missing.',
      'If the details match, use the existing draft. If a line has changed, ask the sales team to resolve the difference.',
    ],
    practice: 'The script could create missing test products in the lab. In a live system I would stop the import if the customer or product could not be matched unambiguously.',
    count: 'Why each match must count only once',
    countNav: 'Count the lines',
    problem: 'My first comparison function could accept one line for A and one for B when two lines for A were expected. It counted the same match for A twice.',
    fix: 'The revised function counts the expected occurrences of each line and subtracts one for every match. It passed 24 local tests. This revision was not part of the original Dolibarr test.',
    comparison: 'In a separate test I changed MENZ-A from five units at twenty euros each to four at twenty-five euros each. The function flagged the change even though the net and gross totals stayed the same.',
    boundary: 'What was checked separately?',
    http: 'In a separate HTTP test, n8n validated the input for a different sample order. A valid request returned HTTP 202 and VALIDATED_FOR_REVIEW. n8n neither read data from Dolibarr nor created an order.',
    limit: 'The two submissions to Dolibarr ran in sequence. Concurrent requests were not tested. There was no approval, delivery or invoice.',
    sources: 'Case and contact',
    caseLabel: 'View the order list and API response',
    cta: 'Discuss order checks',
    body: 'For an initial discussion, give the source system, a fictional order number and a sample change.',
  },
} as const;

export function orderReading(lang: PageLanguage): { item: SectionItem; page: PageDefinition } {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  const c = copy[lang];
  const path = PATHS[i];
  return {
    item: {
      id: 'dolibarr-order', label: 'Dolibarr', title: c.title, body: c.teaser,
      link: { label: c.title, href: path },
    },
    page: {
      key: `article-dolibarr-kundenauftrag-${lang}`, lang, locale: de ? 'de_DE' : 'en_GB', path,
      editorial: { kind: 'article' },
      seo: pageSeo(lang, path, c.title + ' | MENZ', c.description, PATHS),
      header: pageHeader(lang, PATHS[1-i], 'process-automation'),
      breadcrumbs: [
        { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[i] },
        { label: de ? 'Wissen' : 'Insights', path: PAGE_PAIRS.wissen[i] },
        { label: c.crumb },
      ],
      hero: { h1: c.title, lead: c.lead },
      sections: [
        {
          id: 'draft', heading: c.heading, navigationLabel: c.first, intro: c.summary,
          editorialProofTitle: c.caption, editorialProof: c.rows,
          editorialProofSource: { ...ORDER, alt: c.alt, caption: c.source },
          editorialCalloutKind: 'note', callout: c.result,
        },
        {
          id: 'review', heading: c.review, navigationLabel: c.nav, layout: 'steps',
          points: c.steps, ordered: true, evidence: { ...dolibarrListPreview(lang), caption: de ? 'Auftragsliste nach der Übergabe: ein Entwurf.' : 'Order list after submission: one draft.' }, editorialCalloutKind: 'practice', callout: c.practice,
        },
        { id: 'lines', heading: c.count, navigationLabel: c.countNav, intro: c.problem, paragraphs: [c.fix, c.comparison] },
        { id: 'scope', heading: c.boundary, intro: c.http, editorialCalloutKind: 'limit', callout: c.limit },
        { id: 'source', heading: c.sources, links: [{ label: c.caseLabel, href: PAGE_PAIRS.dolibarr[i] + '#screenshots' }] },
      ],
      finalCta: {
        heading: c.cta, body: c.body,
        action: { ...contactAction(lang, 'process-automation', c.cta), contactFormVariant: 'erp-order' },
      },
      footer: pageFooter(lang), schemaKinds: ['WebPage', 'BreadcrumbList', 'Person'],
    },
  };
}
