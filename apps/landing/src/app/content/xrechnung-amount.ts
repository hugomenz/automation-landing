import { contactAction, pageFooter, pageHeader, PAGE_PAIRS, pageSeo } from './page.helpers';
import type { PageDefinition, PageLanguage, SectionItem } from './page.types';

const PATHS = ['/wissen/xrechnung-zahlbetrag-pruefen/', '/en/insights/xrechnung-amount-due/'] as const;

const copy = {
  de: {
    title: "XRechnung abgelehnt? So prüfen Sie den Zahlbetrag",
    short: "Zahlbetrag prüfen",
    seo: "XRechnung prüfen bei BR-CO-16",
    description: "KoSIT meldet BR-CO-16. Zwei Testrechnungen zeigen, wie Sie den Zahlbetrag prüfen, eine Anzahlung erkennen und eine doppelte Datei einordnen.",
    teaser: "Ein Euro Unterschied zwischen Brutto- und Zahlbetrag. Wann ist das ein Fehler? Zwei Testrechnungen zeigen, welche Felder Sie prüfen können.",
    read: "Beispiel zur XRechnung lesen",
    lead: "Der Bruttobetrag einer XRechnung liegt einen Euro über dem Zahlbetrag. Ist das ein Fehler? Im Test hat der KoSIT-Validator denselben Zahlbetrag einmal abgelehnt und einmal akzeptiert. Der Unterschied war eine eingetragene Anzahlung.",
    sections: [
      {
        id: "vergleich",
        heading: "Wo fehlt der Euro?",
        navigationLabel: "Zwei Rechnungen vergleichen",
        intro: "Öffnen Sie die XML-Datei schreibgeschützt. Suchen Sie im Abschnitt LegalMonetaryTotal nach dem Bruttobetrag (TaxInclusiveAmount) und dem Zahlbetrag (PayableAmount). In den beiden fiktiven XRechnungen sind die Beträge in Euro angegeben.",
        editorialProofTitle: "Beträge in Euro",
        editorialProof: [
          {
            label: "Position in beiden Dateien",
            value: "3 × 33,333 = 99,999"
          },
          {
            label: "Netto, gerundet",
            value: "100,00"
          },
          {
            label: "Umsatzsteuer",
            value: "19,00"
          },
          {
            label: "Brutto (BT-112)",
            value: "119,00"
          },
          {
            label: "Zahlbetrag (BT-115) in Datei 01",
            value: "119,00 · ACCEPT"
          },
          {
            label: "Zahlbetrag (BT-115) in Datei 04",
            value: "118,00 · REJECT"
          }
        ],
        editorialCalloutKind: "note",
        callout: "Die Rundung der Position ist in beiden Dateien gleich. In Datei 04 meldet KoSIT den Fehler BR-CO-16, weil sich der Zahlbetrag aus den übrigen Angaben nicht ergibt."
      },
      {
        id: "br-co-16",
        heading: "Wann passt der niedrigere Zahlbetrag?",
        navigationLabel: "BR-CO-16 prüfen",
        intro: "Ziehen Sie vom Bruttobetrag ab, was bereits bezahlt wurde (PrepaidAmount, BT-113). Addieren Sie dann den Rundungsbetrag für die Zahlung (PayableRoundingAmount, BT-114). Beide Felder fehlen in Datei 04. Nach der Regel BR-CO-16 ergibt sich damit ein Zahlbetrag von 119,00.",
        paragraphs: [
          "In einer Kopie von Datei 04 habe ich nur den Zahlbetrag auf 119,00 gesetzt. In einer zweiten Kopie blieb er bei 118,00. Dort habe ich nur eine fiktive Anzahlung von 1,00 eingetragen. KoSIT akzeptierte beide Kopien.",
          "Welche Variante zu einer echten Rechnung passt, zeigt erst der Abgleich mit den Zahlungsdaten. Ein Eintrag im XML belegt keinen Zahlungseingang."
        ],
        editorialCalloutKind: "practice",
        callout: "Lassen Sie das Original unverändert. Bleibt die Differenz unklar, hilft eine kurze Rückfrage beim Lieferanten. „Der Zahlbetrag liegt einen Euro unter dem Bruttobetrag. Welche Zahlung oder Rundung erklärt die Differenz?“"
      },
      {
        id: "kopie",
        heading: "Was passiert, wenn die Rechnung zweimal ankommt?",
        navigationLabel: "Doppelte Datei erkennen",
        intro: "Datei 08 ist eine exakte Kopie von Datei 01. KoSIT hat beide Dateien einzeln geprüft und beide akzeptiert. Erst ein separates lokales Skript erkannte die Kopie am gleichen SHA-256-Prüfwert.",
        paragraphs: [
          "In einem weiteren Test habe ich am Ende von Datei 01 einen Zeilenumbruch ergänzt. KoSIT akzeptierte die Datei wieder. Der Prüfwert änderte sich, obwohl alle Rechnungsdaten gleich blieben.",
          "Der Vergleich erfasst nur identische Dateien im selben Durchlauf. Prüfen Sie bei abweichenden Dateien auch Lieferant und Rechnungsnummer. Es könnte sich um eine Korrektur handeln."
        ]
      },
      {
        id: "test",
        heading: "Was bedeuten die acht Testergebnisse?",
        navigationLabel: "Ergebnisse und Grenzen",
        intro: "In der abschließenden Testreihe stimmten alle acht Ergebnisse mit den Erwartungen überein (8/8). KoSIT akzeptierte zwei XML-Dateien und lehnte sechs ab. Eine davon war abgeschnitten und ließ sich nicht vollständig einlesen. Nach dem lokalen Vergleich blieb eine Rechnung zur fachlichen Prüfung übrig. Die drei Zusatztests zählen separat.",
        paragraphs: [
          "Getestet wurde lokal mit fiktiven Daten, dem KoSIT-Validator 1.6.3 und der Konfiguration für XRechnung 3.0.2 (UBL). Der lokale Vergleich speichert keine Prüfwerte über einen Neustart hinweg. Gleichzeitige Eingänge wurden nicht getestet."
        ],
        editorialCalloutKind: "limit",
        callout: "Die technische Prüfung bestätigt weder die Echtheit der Rechnung noch ihre steuerliche Richtigkeit. Es gab keine ERP-Anbindung, Freigabe, Buchung oder Zahlung. Der Beitrag ist keine Steuerberatung."
      },
      {
        id: "quellen",
        heading: "Quellen und Kontakt",
        links: [
          {
            label: "Prüfregel BR-CO-16",
            href: "https://docs.peppol.eu/poacc/billing/3.0/rules/ubl-tc434/BR-CO-16/",
            external: true
          },
          {
            label: "KoSIT-Validator 1.6.3",
            href: "https://github.com/itplr-kosit/validator/releases/tag/v1.6.3",
            external: true
          },
          {
            label: "XRechnung-Konfiguration",
            href: "https://github.com/itplr-kosit/validator-configuration-xrechnung/releases/tag/v2026-08-31",
            external: true
          },
          {
            label: "Weiteres Beispiel zur E-Rechnung",
            href: "/workflows/e-rechnung/"
          }
        ]
      }
    ],
    cta: "Rechnungsprüfung besprechen",
    ctaBody: "Beschreiben Sie Ihren Ablauf mit Beispieldaten. Bitte senden Sie keine echten Rechnungen."
  },
  en: {
    title: "XRechnung rejected? Check the amount due",
    short: "Check the amount due",
    seo: "XRechnung and the BR-CO-16 error",
    description: "Use two sample XRechnung files to check the amount due, trace a BR-CO-16 error and see why a valid invoice can still arrive twice.",
    teaser: "The amount due is one euro below the invoice total. Is that a mistake? Compare two sample files to find the fields that explain the difference.",
    read: "See the one-euro example",
    lead: "The invoice total is one euro higher than the amount due. Is that a mistake? In a local test, KoSIT rejected one invoice and accepted another with the same amount due. A single field made the difference.",
    sections: [
      {
        id: "comparison",
        heading: "Where did the euro go?",
        navigationLabel: "Compare the invoices",
        intro: "Open the XML file in read-only mode. Under LegalMonetaryTotal, find the total including VAT (TaxInclusiveAmount) and the amount due (PayableAmount). Both fictional XRechnung files use euros.",
        editorialProofTitle: "Amounts in euros",
        editorialProof: [
          {
            label: "Line item in both files",
            value: "3 × 33.333 = 99.999"
          },
          {
            label: "Rounded net amount",
            value: "100.00"
          },
          {
            label: "VAT",
            value: "19.00"
          },
          {
            label: "Total incl. VAT (BT-112)",
            value: "119.00"
          },
          {
            label: "Amount due (BT-115) in file 01",
            value: "119.00 · ACCEPT"
          },
          {
            label: "Amount due (BT-115) in file 04",
            value: "118.00 · REJECT"
          }
        ],
        editorialCalloutKind: "note",
        callout: "Both files use the same rounding for the line item. KoSIT reports BR-CO-16 in file 04 because the other figures do not explain the amount due."
      },
      {
        id: "br-co-16",
        heading: "When is the lower amount correct?",
        navigationLabel: "Check BR-CO-16",
        intro: "Start with the total including VAT. Subtract any amount already paid (PrepaidAmount, BT-113), then add the rounding adjustment for the payment (PayableRoundingAmount, BT-114). File 04 contains neither field, so the amount due should be 119.00.",
        paragraphs: [
          "I ran two extra checks on separate copies of file 04. In the first, I changed only the amount due to 119.00. In the second, I left it at 118.00 and added just one field for a fictional prepayment of 1.00. KoSIT accepted both copies.",
          "Which version reflects a real invoice? Check the payment records. An entry in an XML file cannot prove that a payment took place."
        ],
        editorialCalloutKind: "practice",
        callout: "Keep the original file unchanged. If you cannot explain the difference, ask the supplier. “The amount due is one euro below the invoice total. Which payment or rounding adjustment accounts for the difference?”"
      },
      {
        id: "copy",
        heading: "What if the invoice arrives twice?",
        navigationLabel: "Recognise a duplicate file",
        intro: "File 08 is an exact copy of file 01. KoSIT checked each file separately and accepted both. A separate local script flagged the copy because the two files had the same SHA-256 hash.",
        paragraphs: [
          "In another test, I added a line break at the end of file 01. KoSIT accepted the file again. The hash changed even though the invoice data stayed the same.",
          "The script only catches byte-for-byte copies in the same run. If two files differ, compare the supplier and invoice number as well. One file might be a correction."
        ]
      },
      {
        id: "test",
        heading: "What do the eight results mean?",
        navigationLabel: "Results and limits",
        intro: "All eight outcomes in the final series matched expectations (8/8). KoSIT accepted two XML files and rejected six, including a truncated file that could not be parsed. The local duplicate check left one invoice for review. The three extra checks are separate.",
        paragraphs: [
          "I used fictional data, KoSIT Validator 1.6.3 and the configuration for XRechnung 3.0.2 (UBL) locally. The script keeps no hashes after restart. The test did not cover simultaneous submissions."
        ],
        editorialCalloutKind: "limit",
        callout: "Technical validation does not establish authenticity or tax compliance. No ERP was connected. No one approved, posted or paid an invoice. This article provides no tax advice."
      },
      {
        id: "sources",
        heading: "Sources and contact",
        links: [
          {
            label: "BR-CO-16 rule",
            href: "https://docs.peppol.eu/poacc/billing/3.0/rules/ubl-tc434/BR-CO-16/",
            external: true
          },
          {
            label: "KoSIT Validator 1.6.3",
            href: "https://github.com/itplr-kosit/validator/releases/tag/v1.6.3",
            external: true
          },
          {
            label: "XRechnung configuration",
            href: "https://github.com/itplr-kosit/validator-configuration-xrechnung/releases/tag/v2026-08-31",
            external: true
          },
          {
            label: "Another e-invoice example",
            href: "/en/cases/e-invoicing/"
          }
        ]
      }
    ],
    cta: "Discuss invoice checks",
    ctaBody: "Describe your process with sample data. Please leave out real invoices."
  },
} as const;

export function invoiceTeaser(lang: PageLanguage): SectionItem {
  const c = copy[lang];
  return {
    id: 'xrechnung', label: 'XRechnung · KoSIT', title: c.title, body: c.teaser,
    link: { label: c.read, href: PATHS[lang === 'de' ? 0 : 1] },
  };
}

export function invoiceArticle(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  const c = copy[lang];
  return {
    key: `article-xrechnung-${lang}`,
    lang, locale: de ? 'de_DE' : 'en_GB', path: PATHS[i],
    editorial: { kind: 'article', evidenceDate: '2026-12-26' },
    seo: pageSeo(lang, PATHS[i], c.seo + ' | Hugo Martin', c.description, PATHS),
    header: pageHeader(lang, PATHS[1 - i], 'process-automation'),
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[i] },
      { label: de ? 'Wissen' : 'Insights', path: PAGE_PAIRS.wissen[i] },
      { label: c.short },
    ],
    hero: { h1: c.title, lead: c.lead },
    sections: c.sections.map((section, index) => ({
      ...section,
      ...(index === 0 ? { evidence: {
        src: '/workflow-evidence/kosit/rejected.png' as const, width: 870, height: 395,
        alt: de ? 'KoSIT-Prüfbericht: Fehler BR-CO-16, Dokument zurückweisen.' : 'KoSIT report: BR-CO-16 error, reject the document.',
        caption: de ? 'Datei 04: BR-CO-16 im originalen KoSIT-Prüfbericht.' : 'File 04: BR-CO-16 in the original KoSIT report.',
      } } : index === 1 ? { evidence: {
        src: '/workflow-evidence/kosit/accepted.png' as const, width: 870, height: 70,
        alt: de ? 'KoSIT-Prüfbericht: keine Fehler, keine Warnungen, Dokument annehmen.' : 'KoSIT report: no errors or warnings, accept the document.',
        caption: de ? 'Kopie mit einem Euro Anzahlung: von KoSIT akzeptiert.' : 'Copy with a one-euro prepayment: accepted by KoSIT.',
      } } : {}),
    })),
    finalCta: {
      heading: c.cta, body: c.ctaBody,
      action: { ...contactAction(lang, 'process-automation', c.cta), contactFormVariant: 'invoice-review' },
    },
    footer: pageFooter(lang),
    schemaKinds: ['WebPage', 'BreadcrumbList', 'Person'],
  };
}
