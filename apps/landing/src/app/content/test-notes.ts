import type { PageLanguage, TestNoteGroup } from './page.types';

// Keep the result fragments stable across translations. Counts refer to separate tests.
export function accountingNotes(lang: PageLanguage): readonly TestNoteGroup[] {
  const de = lang === 'de';
  return [
    {
      id: 'kosit', headingId: 'xml-title', title: 'KoSIT Validator 1.6.3 · XRechnung 3.0.2',
      scope: de ? 'Lokale Prüfung von UBL und CII. Von 14 Berichten zeigten zwei eine Annahme und zwölf eine Ablehnung. Ein Kontrolllauf mit Zeitüberschreitung blieb ungezählt.'
        : 'Local UBL and CII checks. Two of 14 reports showed acceptance and 12 showed rejection. A separate control run timed out and was excluded.',
      results: [
        ['br-co-15', de ? '100 € netto plus 19 € Steuer ergaben 119 € brutto. Bei 120 € griff BR-CO-15 in beiden Formaten.'
          : '100 € net plus 19 € tax gave 119 € gross. A 120 € total failed BR-CO-15 in both formats.'],
        ['br-co-16', de ? 'Separater UBL-Test mit 119 € brutto. Ein Zahlbetrag von 118 € ohne Vorauszahlung oder Rundung scheiterte an BR-CO-16.'
          : 'Separate UBL test with 119 € gross. An amount due of 118 € without prepayment or rounding failed BR-CO-16.'],
      ],
    },
    {
      id: 'community', headingId: 'community-title', title: 'n8n Community 2.49.9 · CLI / SQLite',
      scope: de ? 'Ein Laborlauf prüfte fünf erfundene Belegtexte nach festen Regeln. Alle fünf Ergebnisse wurden aus SQLite zurückgelesen. Keine Freigabe, Buchung, KI- oder ERP-Anbindung.'
        : 'One lab run checked five sample texts against fixed rules. All five results were read back from SQLite. No approval, posting, AI or ERP connection.',
      results: [
        ['review-required', de ? 'Eine Rechnung über 42,50 € bestand die Feldprüfung und blieb zur Freigabe offen.' : 'One invoice for 42.50 € passed the field checks and awaited approval.'],
        ['clarify-input', de ? 'Drei Eingänge blieben unklar. Ein Angebot, ein fehlender Betrag und ein mehrdeutiger Text erforderten eine Rückfrage.' : 'Three items needed clarification. One was a quote, one lacked an amount and one was ambiguous.'],
        ['batch-repeat', de ? 'Der zweite Eingang von DEMO-01 fiel im selben Stapel als Dublette auf.' : 'The second occurrence of DEMO-01 was flagged as a duplicate in the same batch.'],
      ],
    },
    {
      id: 'camt', headingId: 'camt-title', title: 'CAMT.053 · Nordea / Bundesbank',
      scope: de ? 'Lokaler Abgleich veröffentlichter Beispieldateien mit 22 Einträgen und 24 Details. Kein Bankzugriff und keine Buchung.'
        : 'Local checks on published examples with 22 entries and 24 details. No bank connection or posting.',
      results: [
        ['standard', de ? 'Nordea Standard bestand die XML-Prüfung. Sechs Details erklärten die Saldoänderung.' : 'Nordea Standard passed schema validation. Six details explained the balance change.'],
        ['extended', de ? 'Nordea Extended bestand die XML-Prüfung. Aus fünf Einträgen mit sieben Details ergaben sich 491,99 € statt 491,49 €. Die Differenz betrug 0,50 €.' : 'Nordea Extended passed schema validation. Five entries with seven details gave 491.99 € instead of 491.49 €, a difference of 0.50 €.'],
        ['format', de ? 'Das lokale .053-Schema las aus dem .052-Beispiel der Bundesbank keine Zeilen. Bei Beispiel 11 passten Namensraum und Detailbetrag nicht zu diesem Prüfverfahren.' : 'Our .053 schema read no rows from the Bundesbank .052 example. In sample 11 the namespace and a detail amount fell outside the checks supported here.'],
      ],
    },
    {
      id: 'datev', headingId: 'datev-title', title: 'DATEV DXSO · Document_v060.xsd',
      scope: de ? 'Nur die XML-Prüfung nutzte das DATEV-Schema. Die übrigen Kontrollen liefen lokal mit zwei Musterbelegen. Kein DATEV-Import.' : 'Only the XML check used the DATEV schema. The other checks ran locally with two test documents. No DATEV import.',
      results: [
        ['manifest', de ? 'Die Belegliste bestand die Schemaprüfung. Ein ungültiges Datum führte zur Ablehnung.' : 'The document list passed the schema check. An invalid date caused rejection.'],
        ['abgleich', de ? 'Der Dateiabgleich fand einen fehlenden und in einem anderen Paket einen zusätzlichen Anhang.' : 'The file check found a missing attachment in one package and an extra file in another.'],
        ['ziel', de ? 'Ein anderer Mandant, ein falsches Jahr und eine abweichende Profilversion stoppten jeweils die Übergabe.' : 'A different client, year or profile version each blocked handover.'],
        ['originale', de ? 'Der Vergleich erkannte eine PDF-Änderung und eine wiederverwendete Dokument-ID.' : 'The comparison detected a changed PDF and a reused document ID.'],
        ['archiv', de ? 'Doppelte Dateinamen und unsichere Pfade stoppten das Entpacken.' : 'Duplicate filenames and unsafe paths blocked extraction.'],
      ],
    },
    {
      id: 'logger', headingId: 'logger-title', title: 'MENZ Logger',
      scope: de ? 'Direkte Testanfragen an den privaten Dienst. Verbindungen zu DATEV oder Mistral wurden dabei nicht geprüft.' : 'Direct requests to a private test service. DATEV and Mistral connections were outside this test.',
      results: [
        ['speichern', de ? 'Bei der Nachprüfung waren alle sieben Testereignisse gespeichert.' : 'All seven test events were still present on recheck.'],
        ['wiederholung', de ? 'Vier wiederholte Anfragen erzeugten keine weiteren Einträge.' : 'Four repeated requests created no additional entries.'],
        ['rollen', de ? 'Das sendende Dienstkonto durfte weder lesen noch freigeben. Der Zugriff wurde mit HTTP 403 abgelehnt.' : 'The sending account could neither read nor approve. Access was denied with HTTP 403.'],
      ],
    },
    {
      headingId: 'n8n-title', title: de ? 'n8n Cloud · Archiv' : 'n8n Cloud · Archive',
      scope: de ? 'Frühere Läufe mit Testdaten. Der Cloud-Zugang ist abgelaufen.' : 'Earlier runs with test data. The Cloud account has expired.',
      results: [
        ['stapel', de ? 'Lauf 36 zählte 100 Zeilen. F-100 fehlte und F-006 kam doppelt vor.' : 'Run 36 counted 100 rows. F-100 was missing and F-006 appeared twice.'],
        ['offene-posten', de ? 'In Lauf 17 war R-01 in zwei Tagen fällig. Zu R-02 existierte ein Eintrag.' : 'In run 17, R-01 was due in two days. R-02 already had a record.'],
        ['xml', de ? 'Lauf 16 las Nummer, Währung und Bruttobetrag aus UBL. Die Validierung erfolgte separat.' : 'Run 16 extracted the invoice number, currency and total from UBL. Validation was separate.'],
        ['belegfoto', de ? 'In den Läufen 45 bis 51 wurden sechs Belege ausgelesen. Einer blieb zur Prüfung offen.' : 'Runs 45 to 51 extracted six receipts and left one open for review.'],
        ['wiedervorlage', de ? 'Nach den aufeinanderfolgenden Läufen 41 und 42 blieb eine Zeile über 12,50 €. Gleichzeitige Zugriffe wurden nicht geprüft.' : 'Sequential runs 41 and 42 left one row for 12.50 €. Concurrent runs were not tested.'],
        ['abbruch', de ? 'Läufe 33 und 34 zeigten den Fehlerauslöser. Läufe 39 und 40 dokumentierten separat einen Fehler und seine Korrektur.' : 'Runs 33 and 34 showed the error trigger. Runs 39 and 40 separately recorded a failure and its correction.'],
      ],
    },
    {
      headingId: 'fava-title', title: de ? 'Fava 1.31 · Leseprüfung' : 'Fava 1.31 · Read checks',
      scope: de ? '26 Abrufe aus zwei lokalen Testbüchern. Diese Leseprüfung lief getrennt vom Stornotest.' : '26 reads from two local test ledgers, separate from the reversal test.',
      results: [
        ['monatsende', de ? 'Der Saldo stieg von 774,50 € Ende Januar auf 989,25 € Ende Februar.' : 'The balance rose from 774.50 € at the end of January to 989.25 € at the end of February.'],
        ['differenz', de ? 'Im zweiten Buch meldete Fava 1,00 € Differenz trotz HTTP 200.' : 'Fava reported a 1.00 € imbalance in the second ledger despite HTTP 200.'],
        ['dokument', de ? 'Der Anhang entsprach dem Original in allen 67 Bytes.' : 'All 67 bytes of the attachment matched the original.'],
        ['journal', de ? 'Das Journal enthielt vier Buchungen und drei Kontoeröffnungen.' : 'The journal contained four transactions and three account openings.'],
        ['aufwand', de ? 'Den Einnahmen von 1.200,00 € standen 210,75 € Aufwand gegenüber.' : 'Income was 1,200.00 € and expenses were 210.75 €.'],
        ['konten', de ? 'Mit 989,25 € Vermögen ergab die Saldenliste 0,00 €.' : 'With 989.25 € in assets the trial balance came to 0.00 €.'],
      ],
    },
    {
      headingId: 'studio-title', title: 'Mistral Studio Free',
      scope: de ? 'Manuelle Eingaben mit Testdaten. Keine API oder automatische Freigabe.' : 'Manual input with test data. No API or automatic approval.',
      results: [
        ['felder', de ? 'In einem Einzeltest wurden sechs Felder richtig ausgelesen.' : 'One test extracted six fields correctly.'],
        ['rueckfrage', de ? 'Studio erkannte 1,00 € Differenz und schlug eine Prüfung vor.' : 'Studio detected a 1.00 € discrepancy and suggested a review.'],
        ['fehlalarm', de ? 'In der ersten Serie mit 17 Läufen bestanden 7 von 8 Abschlussfällen. In der separaten Testreihe mit Version 1.3 bestanden 7 von 9 Fällen. Zwei harmlose Eingaben lösten Fehlalarm aus.' : 'The first series comprised 17 runs. 7 of 8 final cases passed. In a separate series with version 1.3, 7 of 9 cases passed. Two benign inputs triggered false alarms.'],
      ],
    },
  ];
}
