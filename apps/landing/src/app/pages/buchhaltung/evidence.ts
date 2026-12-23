// Admit a new case only after checking its source and scope in both languages.
export interface Finding {
  readonly id: string;
  readonly task: string;
  readonly value: string;
  readonly observation: string;
  readonly action: string;
  readonly reference: string;
  readonly capture?: { src: string; width: number; height: number; alt: string };
}

export interface EvidenceGroup {
  readonly id: string;
  readonly platform: string;
  readonly title: string;
  readonly scope: string;
  readonly cases: readonly Finding[];
}

export const evidence: readonly EvidenceGroup[] = [
  {
    id: 'n8n',
    platform: 'n8n Cloud',
    title: 'Fehler im Rechnungseingang eingrenzen',
    scope: 'Archivierte Cloud-Läufe mit Testdaten. Der damalige Zugang ist abgelaufen. Diese Ergebnisse belegen keine aktuelle Verbindung und keinen Zugriff auf ein ERP.',
    cases: [
      {
        id: 'stapel', task: 'Fehlende Rechnungen finden', value: '100 Zeilen',
        observation: 'Die Zeilenzahl stimmte. Erst der Abgleich der Referenzen zeigte, dass F-100 fehlte und F-006 doppelt vorkam.',
        action: 'F-100 nachfordern und die beiden Einträge zu F-006 mit dem Original vergleichen.',
        reference: 'n8n Cloud · Archiv · Lauf 36',
      },
      {
        id: 'offene-posten', task: 'Offene Rechnungen einordnen', value: '2 Tage',
        observation: 'R-01 war am 8. Dezember fällig, zwei Tage nach dem Prüfstichtag. Bei R-02 fand sich bereits ein Registereintrag.',
        action: 'R-01 in die Fälligkeitsliste aufnehmen. R-02 vor der weiteren Bearbeitung mit REG-DEMO-105 vergleichen.',
        reference: 'n8n Cloud · Archiv · Lauf 17',
      },
      {
        id: 'xml', task: 'E-Rechnung auslesen', value: '3 Felder',
        observation: 'Aus der UBL-Datei kamen die Nummer DEMO-AV-104, die Währung EUR und 595,00 € brutto zurück.',
        action: 'Nummer, Währung und Betrag am Original prüfen. Das Auslesen allein bestätigt keine formale Gültigkeit.',
        reference: 'n8n Cloud · Archiv · Lauf 16',
      },
      {
        id: 'belegfoto', task: 'Belegfotos vorsortieren', value: '6 von 7',
        observation: 'Bei sechs Eingängen über den Telegram-Testbot wurden die Angaben ausgelesen. Ein Fall blieb zur Prüfung offen.',
        action: 'Den offenen Beleg am Original prüfen. Die ausgelesenen Werte sind keine Freigabe.',
        reference: 'n8n Cloud · Archiv · Läufe 45–51',
      },
      {
        id: 'wiedervorlage', task: 'Erneuten Eingang erkennen', value: '1 Datensatz',
        observation: 'Nach zwei aufeinanderfolgenden Läufen für denselben Musterauftrag blieb eine Zeile über 12,50 € in der Data Table.',
        action: 'Vor einem erneuten Versuch nach dem Auftrag suchen. Gleichzeitige Zugriffe wurden in diesem Test nicht geprüft.',
        reference: 'n8n Cloud · Archiv · Läufe 41 und 42',
        capture: {
          src: '/workflow-evidence/captures/replay-readback.webp', width: 986, height: 184,
          alt: 'Data Table nach Lauf 42 mit einer Zeile für PED-017-CLOUD über 1.250 Cent.',
        },
      },
      {
        id: 'abbruch', task: 'Abbrüche nachverfolgen', value: 'Fehlerpfad',
        observation: 'Die Cloud-Historie zeigt den Fehlerauslöser und in einem weiteren Test einen fehlgeschlagenen Lauf mit anschließender Korrektur.',
        action: 'Den betroffenen Lauf eingrenzen und vor der Wiederholung den letzten gespeicherten Stand prüfen.',
        reference: 'n8n Cloud · Archiv · Error Trigger 33/34 · Korrektur 39/40',
      },
    ],
  },
  {
    id: 'community',
    platform: 'n8n Community',
    title: 'Welche Belege brauchen eine Rückfrage?',
    scope: 'Ein separater Laborlauf mit n8n Community 2.49.9 prüfte fünf fiktive Belegtexte nach festen Regeln. Alle fünf Ergebnisse wurden aus SQLite zurückgelesen. Niemand hat einen Beleg freigegeben. Buchungen waren gesperrt. Kein KI- oder ERP-Zugriff.',
    cases: [
      {
        id: 'review-required', task: 'Vollständige Rechnung prüfen', value: '1 zur Freigabe',
        observation: 'Die Rechnung über 42,50 € bestand die formale Prüfung. Sie blieb zur manuellen Freigabe offen.',
        action: 'Die zuständige Person vergleicht Rechnung und Auftrag, bevor sie über die Freigabe entscheidet.',
        reference: 'CLI 1 · FORMAL_OK',
      },
      {
        id: 'clarify-input', task: 'Unklare Belege aussortieren', value: '3 Klärfälle',
        observation: 'Ein Angebot, eine Rechnung ohne erkannten Betrag und ein mehrdeutiger Text wurden zur Klärung markiert.',
        action: 'Den Belegtyp und den fehlenden Betrag am Original prüfen. Bei einem Angebot die zugehörige Rechnung anfordern.',
        reference: 'CLI 1 · KEINE_RECHNUNG / PFLICHTFELD / MEHRDEUTIG',
      },
      {
        id: 'batch-repeat', task: 'Wiederholten Eingang erkennen', value: '1 Dublette',
        observation: 'Die Rechnung DEMO-01 kam zweimal im selben Stapel vor. Die zweite Eingabe wurde als Dublette markiert.',
        action: 'Beide Eingänge vergleichen. Der Test prüfte nur Wiederholungen innerhalb eines Stapels.',
        reference: 'CLI 1 · DUPLIKAT',
      },
    ],
  },
  {
    id: 'camt',
    platform: 'CAMT.053',
    title: 'Kontoauszug prüfen',
    scope: 'Lokale Prüfung veröffentlichter Beispieldateien von Nordea und Bundesbank. 22 Einträge mit 24 Details. Kein Bankzugriff und keine Buchung.',
    cases: [
      {
        id: 'standard', task: 'Anfangs- und Endsaldo abgleichen', value: '6 Einträge',
        observation: 'Im Standardbeispiel von Nordea passte die Datei zum XML-Schema. Die sechs Details erklärten die Veränderung des Saldos.',
        action: 'Offene Rechnungen einzeln zuordnen. Ein stimmiger Saldo allein belegt keine Zahlung auf eine bestimmte Rechnung.',
        reference: 'Nordea · Finland Standard · camt.053.001.02',
      },
      {
        id: 'extended', task: 'Differenz trotz gültiger XML finden', value: '0,50 €',
        observation: 'Im erweiterten Beispiel von Nordea ergaben fünf Einträge mit sieben Details rechnerisch 491,99 €. Angegeben waren 491,49 €. Die XML-Prüfung war erfolgreich.',
        action: 'Die fünf Einträge zurückstellen und die Bewegungen mit dem Auszug abgleichen.',
        reference: 'Nordea · Finland Extended · camt.053.001.02',
      },
      {
        id: 'format', task: 'Nicht unterstützte Datei erkennen', value: '0 Zeilen',
        observation: 'Die Prüfung für camt.053 übernahm aus dem camt.052-Beispiel der Bundesbank keine Zeilen. Im separaten Beispiel 11 passten der Namensraum und ein Detailbetrag nicht zu den Erwartungen.',
        action: 'Den Nachrichtentyp vor dem Einlesen prüfen. Die Ablehnung gilt für dieses Prüfverfahren.',
        reference: 'Bundesbank · EBICS · 01 / 11',
      },
    ],
  },
  {
    id: 'datev',
    platform: 'DATEV',
    title: 'Belegpakete vor der Übergabe prüfen',
    scope: 'Lokaler Test mit zwei Musterbelegen. Nur die XML-Prüfung nutzt das DATEV-Schema. Alle weiteren Kontrollen laufen lokal bei MENZ. Kein Import in DATEV.',
    cases: [
      {
        id: 'manifest', task: 'XML prüfen', value: 'XSD v060',
        observation: 'Das Schema akzeptierte die Belegliste. Mit einem ungültigen Datum fiel dieselbe XML-Datei durch.',
        action: 'Das Datum am Ursprung klären und die Belegliste neu erzeugen.',
        reference: 'DXSO · Document_v060.xsd',
      },
      {
        id: 'abgleich', task: 'Fehlende Belege finden', value: '2 Abweichungen',
        observation: 'In einem Test fehlte ein Anhang, im anderen lag eine zusätzliche Datei im Paket.',
        action: 'Die Dateinamen mit der Belegliste abgleichen und nur das vollständige Paket weitergeben.',
        reference: 'DXSO · MISSING / EXTRA',
      },
      {
        id: 'ziel', task: 'Mandant und Jahr prüfen', value: '3 Sperrgründe',
        observation: 'Ein anderer Mandant, ein falsches Jahr oder eine abweichende Profilversion stoppte jeweils die lokale Freigabe.',
        action: 'Die Zielangaben mit dem Auftrag vergleichen. Das Paket bleibt bis zur Klärung vor Ort.',
        reference: 'DXSO · TARGET / YEAR / REVISION',
      },
      {
        id: 'originale', task: 'Geänderte Dateien erkennen', value: 'PDF geändert',
        observation: 'Der Vergleich erkannte ein geändertes PDF. Auch eine erneut verwendete Dokument-ID fiel auf.',
        action: 'Beide Fassungen mit dem Original vergleichen und die Zuordnung klären.',
        reference: 'DXSO · HASH / GUID',
      },
      {
        id: 'archiv', task: 'Archiv kontrollieren', value: 'ZIP gestoppt',
        observation: 'Doppelte Dateinamen und unsichere Pfade stoppten die Prüfung vor dem Entpacken.',
        action: 'Ein korrigiertes Archiv anfordern. Keine Datei aus dem beanstandeten Paket übernehmen.',
        reference: 'DXSO · DUPLICATE / PATH',
      },
    ],
  },
  {
    id: 'fava',
    platform: 'Fava',
    title: 'Den Monatsabschluss vorbereiten',
    scope: 'Privates Labor mit Fava 1.31 und zwei fiktiven Testbüchern. Die 13 Abfragen ergaben in beiden Durchläufen dieselben Antworten (26 Abrufe). Nur Lesezugriff.',
    cases: [
      {
        id: 'monatsende', task: 'Monatsenden vergleichen', value: '989,25 €',
        observation: 'Der Saldo lag Ende Januar bei 774,50 € und Ende Februar bei 989,25 €.',
        action: 'Für die Abstimmung die Bewegungen des Februars im Journal prüfen.',
        reference: 'Fava · balance_sheet',
      },
      {
        id: 'differenz', task: 'Saldoabweichung finden', value: '1,00 €',
        observation: 'Im fehlerhaften Testbuch meldete Fava in Zeile 5 eine Differenz, obwohl die Abfrage technisch erfolgreich war.',
        action: 'Den Eintrag in Zeile 5 mit dem Beleg abgleichen. Der HTTP-Status allein reicht für die Prüfung nicht aus.',
        reference: 'Fava · errors · HTTP 200 · bean-check 1',
      },
      {
        id: 'dokument', task: 'Originalbeleg vergleichen', value: '67 Bytes',
        observation: 'Der heruntergeladene Anhang stimmte Byte für Byte mit der Testdatei überein.',
        action: 'Bei abweichendem Inhalt die Zuordnung zum Original prüfen. Der Vergleich bewertet den Inhalt nicht fachlich.',
        reference: 'Fava · documents · SHA-256',
      },
      {
        id: 'journal', task: 'Buchungen eingrenzen', value: '4 Buchungen',
        observation: 'Im Journal standen daneben drei Kontoeröffnungen, ein Dokument und zwei Saldenprüfungen.',
        action: 'Für den Monatsvergleich nur die Bewegungen zählen und Eröffnungen separat lesen.',
        reference: 'Fava · journal',
      },
      {
        id: 'aufwand', task: 'Ausgaben abstimmen', value: '210,75 €',
        observation: 'Den Ausgaben standen 1.200,00 € Einnahmen gegenüber. Fava gab die Erträge mit negativem Vorzeichen zurück.',
        action: 'Vor dem Vergleich die Vorzeichen der Ergebnisrechnung und der Kontenliste abgleichen.',
        reference: 'Fava · income_statement / trial_balance',
      },
      {
        id: 'konten', task: 'Kontensummen prüfen', value: '0,00 €',
        observation: 'In der Saldenliste glichen 989,25 € Vermögen und 210,75 € Aufwand die Erträge von −1.200,00 € aus.',
        action: 'Bei einer Differenz die betroffenen Konten öffnen und den Zeitraum eingrenzen.',
        reference: 'Fava · trial_balance',
      },
    ],
  },
  {
    id: 'logger',
    platform: 'MENZ Logger',
    title: 'Eingänge nachvollziehen',
    scope: 'Privater Dienst mit Testdaten. Eine separate Sitzung übermittelte die Ereignisse direkt an den Logger. Eine Verbindung zu DATEV oder Mistral wurde dabei nicht geprüft.',
    cases: [
      {
        id: 'speichern', task: 'Den Eingang belegen', value: '7 Ereignisse',
        observation: 'Bei der Nachprüfung waren alle sieben Testereignisse noch gespeichert.',
        action: 'Den Eintrag der richtigen Testfirma zuordnen. Der Eintrag belegt nur den Eingang im Logger.',
        reference: 'MENZ Logger · Nachprüfung',
      },
      {
        id: 'wiederholung', task: 'Doppelte Einträge vermeiden', value: '0 Duplikate',
        observation: 'Vier Meldungen wurden erneut gesendet. Alle vier Antworten meldeten Erfolg, ohne neue Einträge anzulegen.',
        action: 'Bei unsicherem Empfang zuerst den vorhandenen Eintrag prüfen.',
        reference: 'MENZ Logger · 4 POST-Wiederholungen · HTTP 200',
      },
      {
        id: 'rollen', task: 'Freigabe getrennt halten', value: 'HTTP 403',
        observation: 'Das sendende Dienstkonto durfte weder die Einträge lesen noch eine Freigabe erteilen.',
        action: 'Die Entscheidung bleibt bei einer berechtigten Person. Die Übermittlung allein gibt nichts frei.',
        reference: 'MENZ Logger · Rechteprüfung',
      },
    ],
  },
  {
    id: 'studio',
    platform: 'Mistral Studio',
    title: 'Rechnungshinweise gegenprüfen',
    scope: 'Manuelle Eingaben in Studio Free. Managed Agents waren im Tarif gesperrt. Keine API-Anbindung und keine automatischen Entscheidungen.',
    cases: [
      {
        id: 'felder', task: 'Angaben auslesen', value: '6 Felder',
        observation: 'In einer manuellen Studio-Abfrage wurden sechs Angaben aus dem fiktiven Rechnungsbeispiel richtig übernommen.',
        action: 'Die Werte vor der Erfassung am Original prüfen. Ein einzelner Fall belegt keine allgemeine Erkennungsquote.',
        reference: 'Studio Free · Einzeltest · Extraktion',
      },
      {
        id: 'rueckfrage', task: 'Eine Abweichung einordnen', value: '1,00 €',
        observation: 'Im Test erkannte Studio den Unterschied und schlug eine Prüfung durch das Team vor.',
        action: 'Die Differenz selbst nachrechnen. Der Vorschlag hat keine Freigabe ausgelöst.',
        reference: 'Studio Free · Einzeltest · Prüfung',
      },
      {
        id: 'fehlalarm', task: 'Hinweise gegenprüfen', value: '7 von 9',
        observation: 'In Version 1.3 lösten zwei harmlose Eingaben einen Fehlalarm aus.',
        action: 'Jeden Hinweis am Beleg prüfen. In der ersten Serie mit 17 Läufen bestanden sieben von acht Abschlussfällen. Die Serien wurden getrennt ausgewertet.',
        reference: 'Studio Free · Eingabetest 1.3',
      },
    ],
  },
];
