import { contactAction, pageFooter, pageHeader, PAGE_PAIRS, pageSeo } from './page.helpers';
import { WORKFLOW_CAPTURE_IMAGES as images } from './workflow-capture-images';
import type { PageDefinition, PageLanguage, PageEvidence, PageSection, SectionItem } from './page.types';

const RECEIPT_PATHS = ['/wissen/belegfotos-journal-erfassen/', '/en/insights/record-document-photos/'] as const;
const AUDIO_PATHS = ['/wissen/sprachnotizen-servicemeldungen/', '/en/insights/prepare-service-voice-notes/'] as const;
const RECEIPT_CASES = ['/faelle/n8n/telegram-belegjournal/', '/en/cases/n8n/telegram-receipt-journal/'] as const;
const AUDIO_CASES = ['/faelle/mistral/sprachnotiz-voxtral/', '/en/cases/mistral/field-audio/'] as const;

const evidence = (src: keyof typeof images, alt: string, caption: string): PageEvidence =>
  ({ ...images[src], alt, caption });

function receiptSections(de: boolean): readonly PageSection[] {
  return [
    {
      id: 'fields',
      heading: de ? 'Welche Daten braucht das Journal?' : 'What information should the journal keep?',
      intro: de
        ? 'Für ein kleines Pilotprojekt reichen Belegart, Belegnummer, Datum und der Link zum Original. Bei Rechnungen kommen Betrag und Währung dazu.'
        : 'A small pilot needs the document type, reference, date and a link to the original. For invoices, add the amount and currency.',
      paragraphs: [de ? 'Klären Sie vorab, welcher Vorgang zum Beleg gehört und wer die Angaben kontrolliert.' : 'Decide beforehand how each document is linked to the transaction and who checks the fields.'],
      editorialCalloutKind: 'note', callout: de ? 'Fehlt der Preis auf einem Lieferschein, bleibt der Betrag leer. Null Euro wäre eine andere Aussage.' : 'If a delivery note has no price, leave the amount blank. Zero euros would mean something different.',
    },
    {
      id: 'invoice',
      heading: de ? 'Musterrechnung im Journal' : 'A sample invoice in the journal',
      intro: de ? 'Im n8n-Cloud-Test endete Lauf 50 erfolgreich. Das private Testjournal zeigte die Musterrechnung mit dem ausgelesenen Gesamtbetrag.' : 'In the n8n Cloud test, run 50 completed successfully. The private test journal displayed the sample invoice and the extracted total amount.',
      editorialProofTitle: de ? 'Gespeicherte Testdaten' : 'Saved test fields',
      editorialProof: [
        { label: de ? 'Belegnummer' : 'Document reference', value: 'DEMO-AV-105' },
        { label: de ? 'Gesamtbetrag laut Journal' : 'Total amount in journal', value: de ? '595,00 €' : '595.00 €' },
      ],
      editorialProofSource: evidence('journal-invoice', de ? 'Testjournal mit der Musterrechnung DEMO-AV-105 aus n8n-Lauf 50.' : 'Test journal showing sample invoice DEMO-AV-105 from n8n run 50.', de ? 'Originalaufnahme: gespeicherte Musterrechnung.' : 'Original capture: saved sample invoice.'),
    },
    {
      id: 'delivery',
      heading: de ? 'Lieferschein ohne Preis' : 'A delivery note without a price',
      intro: de ? 'Der separate Lauf 51 endete ebenfalls erfolgreich. LS-DEMO-27 erschien im Journal mit der Angabe „Ohne Preisangabe“.' : 'The separate run 51 also completed successfully. LS-DEMO-27 appeared in the journal with no amount.',
      evidence: evidence('journal-delivery', de ? 'Testjournal zeigt LS-DEMO-27 ohne Preisangabe.' : 'Test journal showing LS-DEMO-27 without a price.', de ? 'Originalaufnahme: Lieferschein im Testjournal.' : 'Original capture: delivery note in the test journal.'),
    },
    {
      id: 'readback',
      heading: de ? 'Die Ablage kontrollieren' : 'Check the destination',
      intro: de ? 'Eine erfolgreiche Ausführung ist ein technisches Signal. Entscheidend ist, was tatsächlich im Journal steht.' : 'A successful execution is a technical signal. What matters is the record actually stored in the destination.',
      paragraphs: [de ? 'Bei einem neuen Belegtyp erst einen Musterbeleg verwenden, die ausgelesenen Felder mit dem Original vergleichen und danach die Ablage prüfen.' : 'Start each new document type with a sample, compare its extracted fields with the original, then check the saved record.'],
      evidence: evidence('telegram-run51', de ? 'n8n-Ausführung 51 des separaten Journaltests.' : 'n8n run 51 from the separate journal test.', de ? 'Originalaufnahme aus n8n Cloud: separater Journaltest mit Lieferschein.' : 'Original n8n Cloud capture: separate journal test with a delivery note.'),
      editorialCalloutKind: 'limit',
      callout: de ? 'Ein Telegram-Testbot empfing separat ein Belegfoto. Die Journaltests wurden mit Musterbelegen durchgeführt. Eine durchgängige Telegram-Anbindung, eine Buchung oder eine Zahlung wurden nicht geprüft.' : 'A Telegram test bot separately received a document photo. The journal tests used sample documents. No end-to-end Telegram integration, accounting entry or payment was tested.',
    },
    {
      id: 'pilot',
      heading: de ? 'Ein kleiner Pilot für Ihre Ablage' : 'A small pilot for your document intake',
      points: de ? ['Einen typischen Rechnungsbeleg und einen Lieferschein ohne personenbezogene Daten auswählen.', 'Das Zielsystem und einen freigegebenen Testzugang festlegen.', 'Pflichtfelder und Zuständigkeit für die Sichtprüfung klären.'] : ['Choose a representative invoice and a delivery note without personal data.', 'Agree on the destination system and an authorised test account.', 'Define required fields and who checks the original documents.'],
      ordered: true, layout: 'steps',
    },
    { id: 'source', heading: de ? 'Praxisfall' : 'Case study', links: [{ label: de ? 'Telegram-Eingang und Belegjournal' : 'Telegram intake and document journal', href: RECEIPT_CASES[de ? 0 : 1] }] },
  ];
}

function audioSections(de: boolean): readonly PageSection[] {
  return [
    {
      id: 'transcript',
      heading: de ? 'Von der Aufnahme zum überprüfbaren Text' : 'Turn the recording into text you can check',
      intro: de ? 'Eine kurze Sprachnotiz sollte drei Fragen beantworten: Wo ist das Problem? Was ist passiert? Welche Maßnahme ist erforderlich?' : 'A short voice note should answer three questions: where is the problem, what happened and what needs to be done?',
      paragraphs: [de ? 'Im manuellen MENZ-Test in Mistral Studio wurde eine synthetische WAV-Datei mit Voxtral transkribiert. Das knapp sechs Sekunden lange Beispiel lautete: „Am Tor 3 fehlt das Etikett. Das Serviceteam soll ein neues Etikett anbringen.“' : 'In the manual MENZ test in Mistral Studio, Voxtral transcribed a synthetic WAV recording of nearly six seconds. It identified a missing label at gate 3 and the task of fitting a new label.'],
      evidence: evidence('studio-voxtral', de ? 'Mistral Studio zeigt die beiden transkribierten deutschen Sätze aus field-memo.wav.' : 'Mistral Studio shows two German sentences transcribed from field-memo.wav.', de ? 'Originalaufnahme: manuelle Transkription der Musterdatei in Mistral Studio.' : 'Original capture: manual transcription of the sample file in Mistral Studio.'),
    },
    {
      id: 'fields',
      heading: de ? 'Welche Angaben gehören in eine Servicemeldung?' : 'What should a service report contain?',
      intro: de ? 'So könnte ein Mitarbeiter die Angaben aus der Aufnahme für die weitere Bearbeitung festhalten.' : 'Here is how a person could structure the recorded information for the next step.',
      editorialProofTitle: de ? 'Beispiel für die manuelle Strukturierung' : 'Example of manual structuring',
      editorialProof: de ? [
        { label: 'Ort', value: 'Tor 3' }, { label: 'Meldung', value: 'Etikett fehlt' }, { label: 'Maßnahme', value: 'Neues Etikett anbringen' }, { label: 'Zuständigkeit', value: 'Serviceteam' }, { label: 'Prüfung', value: 'Offen' },
      ] : [
        { label: 'Location', value: 'Gate 3' }, { label: 'Issue', value: 'Label missing' }, { label: 'Action', value: 'Fit a new label' }, { label: 'Responsible team', value: 'Service team' }, { label: 'Review', value: 'Pending' },
      ],
      editorialCalloutKind: 'note', callout: de ? 'Die Tabelle zeigt, wie ein Mitarbeiter eine Meldung erfassen könnte. Ein Ticket wurde nicht automatisch erstellt. Unklare Ortsangaben oder fehlende Auftragsnummern gehören zur menschlichen Prüfung.' : 'The table shows how an employee could record an incident. No ticket was created automatically. A person should check unclear locations or missing order references.',
    },
    {
      id: 'exceptions',
      heading: de ? 'Fehlenden Text sichtbar machen' : 'Make missing transcripts visible',
      intro: de ? 'Falls Text fehlt, darf die Meldung nicht verschwinden. Sinnvoll ist ein sichtbarer Prüfstatus, bei dem ein Mitarbeiter die Aufnahme erneut anhören kann.' : 'If the text is missing, the report should not disappear. A visible review status lets a person listen to the recording again.',
      editorialCalloutKind: 'limit', callout: de ? 'Der Studio-Test belegt die Transkription der Musterdatei. Ein automatisches Ticket, eine API-Anbindung oder eine produktive Benachrichtigung wurde nicht ausgeführt.' : 'The Studio test demonstrates transcription of the sample file. No automated ticket, API integration or live notification was executed.',
    },
    {
      id: 'pilot',
      heading: de ? 'Mit einem Ablauf beginnen' : 'Start with one process',
      points: de ? ['Wenige kurze, anonymisierte Aufnahmen aus einem Arbeitsablauf auswählen.', 'Typische Meldungen und eine schwer verständliche Aufnahme vergleichen.', 'Festlegen, welche Informationen ein Mensch ergänzen muss. Erst danach die Anbindung an das vorhandene Ticketsystem prüfen.'] : ['Choose a few short, anonymised recordings from one process.', 'Compare typical reports and one difficult-to-understand recording.', 'Decide which fields need human input before assessing the connection to the ticket system.'],
      ordered: true, layout: 'steps',
    },
    { id: 'source', heading: de ? 'Praxisfall' : 'Case study', links: [{ label: de ? 'Sprachnotiz mit Voxtral transkribieren' : 'Transcribe a service note with Voxtral', href: AUDIO_CASES[de ? 0 : 1] }] },
  ];
}

export function additionalReadings(lang: PageLanguage): readonly { item: SectionItem; page: PageDefinition }[] {
  const de = lang === 'de', i = de ? 0 : 1;
  const articles = [
    {
      id: 'belegjournal', paths: RECEIPT_PATHS, label: de ? 'n8n · Belegablage' : 'n8n · Document intake',
      title: de ? 'Belegfotos sammeln und richtig im Journal erfassen' : 'Collect document photos and record them correctly',
      description: de ? 'Belegfotos und Lieferscheine für die Buchhaltung vorbereiten: Belegnummer prüfen, fehlende Preise offenlassen und die Ablage kontrollieren.' : 'Prepare invoice photos and delivery notes for accounting: check references, leave missing prices blank and verify the saved record.',
      teaser: de ? 'Rechnung oder Lieferschein? Zwei n8n-Testläufe zeigen, wie beide Belegarten im Journal erscheinen.' : 'Invoice or delivery note? Two n8n test runs show how each appears in the document journal.',
      lead: de ? 'Ein Monteur fotografiert eine Rechnung, der Wareneingang bekommt einen Lieferschein. Ein Belegjournal zeigt, was angekommen ist, was ausgelesen wurde und was noch geprüft werden muss.' : 'A field worker photographs an invoice and the receiving team gets a delivery note. A document journal helps show what arrived, what was read and what still needs review.',
      crumb: de ? 'Belegfotos erfassen' : 'Record document photos',
      sections: receiptSections(de), evidenceDate: '2026-12-07',
      cta: de ? 'Belegablage besprechen' : 'Discuss document intake',
    },
    {
      id: 'service-voice-note', paths: AUDIO_PATHS, label: 'Mistral Studio · Service',
      title: de ? 'Sprachnotizen aus dem Außendienst als Servicemeldung vorbereiten' : 'Prepare field service reports from voice notes',
      description: de ? 'Kurze Sprachnotizen in Text umwandeln, Ort und Aufgabe prüfen und eine Servicemeldung für die zuständige Person vorbereiten. Praxisbeispiel mit Voxtral.' : 'Turn short voice notes into text, check the location and task, and prepare a service report for review. A practical Voxtral example.',
      teaser: de ? 'Eine kurze Sprachnotiz über einen fehlenden Aufkleber wird in Voxtral zu Text. Welche Angaben braucht der Service?' : 'A voice note about a missing label becomes text in Voxtral. Which details does the service team need?',
      lead: de ? 'Ein Mitarbeiter entdeckt vor Ort einen Mangel und spricht eine kurze Nachricht ins Handy. Eine Transkription kann die Vorarbeit erleichtern, ohne automatisch einen Auftrag auszulösen.' : 'A field worker notices a problem and records a short message. Transcription can make the next step easier without automatically creating a work order.',
      crumb: de ? 'Sprachnotizen im Service' : 'Voice notes in service',
      sections: audioSections(de), evidenceDate: undefined,
      cta: de ? 'Serviceablauf besprechen' : 'Discuss service workflow',
    },
  ] as const;
  return articles.map(a => ({
    item: { id: a.id, label: a.label, title: a.title, body: a.teaser, link: { label: a.title, href: a.paths[i] } },
    page: {
      key: `article-${a.id}-${lang}`, path: a.paths[i], lang, locale: de ? 'de_DE' : 'en_GB',
      editorial: { kind: 'article', evidenceDate: a.evidenceDate },
      seo: pageSeo(lang, a.paths[i], a.title + ' | Hugo Martin', a.description, a.paths),
      header: pageHeader(lang, a.paths[1-i], 'process-automation'),
      breadcrumbs: [{ label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[i] }, { label: de ? 'Wissen' : 'Insights', path: PAGE_PAIRS.wissen[i] }, { label: a.crumb }],
      hero: { h1: a.title, lead: a.lead },
      sections: a.sections,
      finalCta: { heading: a.cta, body: a.description, action: contactAction(lang, 'process-automation', a.cta) },
      footer: pageFooter(lang), schemaKinds: ['WebPage', 'BreadcrumbList', 'Person'],
    },
  }));
}
