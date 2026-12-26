import { contactAction, pageFooter, pageHeader, PAGE_PAIRS, pageSeo } from './page.helpers';
import type { PageDefinition, PageEvidence, PageLanguage, SectionItem } from './page.types';

const PATHS = ['/wissen/n8n-retry-dubletten-vermeiden/', '/en/insights/avoid-n8n-retry-duplicates/'] as const;
const ERROR_TRIGGER = 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger';

const copy = {
  de: {
    title: 'n8n meldet HTTP 503. Soll ich den Auftrag erneut senden?',
    description: 'Der Auftrag ist gespeichert, doch n8n meldet HTTP 503. So prüfen Sie auf Dubletten und entscheiden, wann ein neuer Versuch sinnvoll ist.',
    teaser: 'Ein Auftrag landet dreimal in der Datenbank. Wie erkennt der Empfänger, dass ein neuer Versuch zum selben Auftrag gehört?',
    lead: 'Suchen Sie vor dem nächsten Versuch im Zielsystem nach der Auftragsnummer. Im lokalen Test war der fiktive Auftrag O-123 schon gespeichert, als n8n den Fehler meldete.',
    contact: 'Fehler im Workflow beschreiben',
    question: 'Nennen Sie den betroffenen Schritt, die Fehlermeldung und das erwartete Ergebnis. Ein Beispiel mit fiktiven Daten genügt.',
    sections: [
      {
        id: 'drei-anfragen',
        heading: 'Wie aus einem Auftrag drei Einträge wurden',
        navigationLabel: 'Drei Anfragen',
        intro: 'Der lokale Empfänger legte für jede Anfrage eine neue Zeile in seiner SQLite-Datenbank an. Nach dem ersten Speichern meldete er absichtlich HTTP 503 („Dienst nicht verfügbar“).',
        points: [
          'n8n sendet O-123.',
          'Der Empfänger speichert O-123 und meldet HTTP 503.',
          'n8n wiederholt die Anfrage automatisch.',
          'Ein zweiter Workflow-Lauf sendet O-123 noch einmal.',
        ],
        ordered: true, layout: 'steps',
        editorialCalloutKind: 'note',
        callout: 'Zwei Workflow-Läufe, drei HTTP-Anfragen. Wie viele Aufträge tatsächlich angelegt wurden, sehen Sie erst im Zielsystem.',
      },
      {
        id: 'gleicher-schluessel',
        heading: 'Wie der Empfänger denselben Auftrag erkennt',
        navigationLabel: 'Ein fester Schlüssel',
        intro: 'Im zweiten Durchgang schickte n8n bei allen drei Anfragen denselben Schlüssel im HTTP-Header „Idempotency-Key“ mit. Der Empfänger prüfte den Schlüssel und gab bei jeder Wiederholung die ID des vorhandenen Eintrags zurück.',
        paragraphs: [
          'HTTP 201 bedeutet „neu angelegt“, HTTP 200 bedeutet „OK“. Auch bei einer erfolgreichen Antwort lohnt sich der Blick in die Datenbank. Die Einträge für O-123 wurden direkt in SQLite gezählt.',
        ],
        editorialProofTitle: 'HTTP-Antworten und Einträge in SQLite',
        editorialProof: [
          { label: 'Vor der Korrektur', value: '503 → 201 → 201 · 3 Einträge, 2 Dubletten' },
          { label: 'Mit festem Schlüssel', value: '503 → 200 → 200 · 1 Eintrag, 0 Dubletten' },
        ],
        editorialCalloutKind: 'practice',
        callout: 'Vergeben Sie den Schlüssel einmal pro Vorgang und verwenden Sie ihn bei jedem neuen Versuch wieder. Die Ausführungs-ID von n8n wäre dafür ungeeignet. Sie wechselt bei jedem neuen Lauf.',
      },
      {
        id: 'error-trigger',
        heading: 'Zweimal HTTP 500. Wann lohnt sich ein neuer Versuch?',
        navigationLabel: 'Error Trigger',
        intro: 'Mit „Retry On Fail“ kann n8n einen fehlgeschlagenen Schritt wiederholen. Der „Error Trigger“ greift, wenn ein automatisch gestarteter Workflow scheitert. Er startet den zugeordneten Fehlerworkflow. Dort bestimmen Sie, was als Nächstes passiert.',
        paragraphs: [
          'In einem zweiten, unabhängigen Test fehlte zunächst das Fehlerprotokoll. Der Fehlerworkflow war in der Testinstanz noch nicht veröffentlicht. Ein manueller Start des Hauptworkflows würde den Error Trigger ebenfalls nicht auslösen.',
          'Nach der Korrektur endeten zwei Anfragen an den Webhook mit HTTP 500. Im n8n-Verlauf standen zwei getrennte Protokolleinträge, einer pro Fehler. Beide enthielten die jeweilige Ausführungs-ID und den betroffenen Knoten.',
          'Nur bei einem vorab festgelegten Testfehler ließ der Fehlerworkflow einen zweiten Versuch zu. Dafür schickte er eine neue HTTP-Anfrage an denselben lokalen Workflow.',
        ],
        editorialProofTitle: 'Reaktion auf die beiden Fehler',
        editorialProof: [
          { label: 'Absichtlich ausgelöster Fehler', value: '1 neuer Aufruf. Prüfung bestanden, Referenz und Betrag unverändert.' },
          { label: 'Negativer Betrag, im Test unzulässig', value: '0 weitere Aufrufe. Eingabe abgelehnt.' },
        ],
      },
      {
        id: 'vor-dem-retry',
        heading: 'Vor dem nächsten Versuch den Auftrag prüfen',
        navigationLabel: 'Auftrag prüfen',
        intro: 'Ist O-123 bereits gespeichert, vergleichen Sie die Auftragsdaten, etwa Positionen und Mengen. Stimmen alle Angaben überein, genügt die vorhandene ID. Ein erneuter Versand ist unnötig.',
        paragraphs: [
          'Weicht zum Beispiel eine Menge ab, klären Sie die Differenz, bevor Sie den Auftrag ändern.',
          'Fehlt der Eintrag, könnte die erste Anfrage noch laufen. Prüfen Sie, ob das Zielsystem auch bei gleichzeitigen Anfragen nur einen Eintrag pro Schlüssel zulässt. Bleibt das unklar, lassen Sie den Auftrag offen.',
        ],
        editorialCalloutKind: 'limit',
        callout: 'Beide Tests liefen lokal mit n8n 2.50.7 und fiktiven Daten. Der zusätzliche HTTP-Aufruf prüfte nur die Eingabe, ohne ERP-Anbindung. n8n schrieb keinen Auftrag ins ERP. Gleichzeitige Anfragen und ein dauerhafter Schutz vor Dubletten wurden nicht getestet.',
      },
      {
        id: 'quellen',
        heading: 'Praxisfall und Anleitung',
        links: [
          { label: 'Reparaturtest mit O-123', href: '/faelle/n8n/retry-reparatur/' },
          { label: 'Error Trigger bei n8n (Englisch)', href: ERROR_TRIGGER, external: true },
        ],
      },
    ],
  },
  en: {
    title: 'n8n reports HTTP 503. Should I send the order again?',
    description: 'An order can be saved even when n8n receives HTTP 503. Check for duplicates and decide whether to retry the request.',
    teaser: 'One order ended up in the database three times. How can the receiving system recognise a retry?',
    lead: 'Look up the order number in the receiving system before trying again. In a local test the fictional order O-123 had already been saved when n8n reported the error.',
    contact: 'Describe the workflow error',
    question: 'Tell me which step failed, the error message and the expected result. A fictional example is enough.',
    sections: [
      {
        id: 'three-requests', heading: 'How one order became three records', navigationLabel: 'Three requests',
        intro: 'The local receiver created a new row in SQLite for each request. After saving the first row it deliberately returned HTTP 503 (service unavailable).',
        points: [
          'n8n sends O-123.',
          'The receiver saves O-123 and returns HTTP 503.',
          'n8n automatically retries the request.',
          'A second workflow run sends O-123 again.',
        ],
        ordered: true, layout: 'steps',
        editorialCalloutKind: 'note',
        callout: 'Two workflow runs made three HTTP requests. To find out how many orders were actually created, count the records in the receiving system.',
      },
      {
        id: 'same-key', heading: 'How the receiver recognises the order', navigationLabel: 'One key per order',
        intro: 'In the second test, n8n sent the same value in the Idempotency-Key header for all three requests. The receiver checked the key and returned the existing record ID on each retry.',
        paragraphs: ['HTTP 201 means “Created” and HTTP 200 means “OK”. I checked the result by counting the rows for O-123 directly in SQLite.'],
        editorialProofTitle: 'HTTP responses and records in SQLite',
        editorialProof: [
          { label: 'Before the fix', value: '503 → 201 → 201 · 3 records, 2 duplicates' },
          { label: 'With a stable key', value: '503 → 200 → 200 · 1 record, 0 duplicates' },
        ],
        editorialCalloutKind: 'practice',
        callout: 'Assign the key once per order and reuse it on every retry. The n8n execution ID changes with each new run.',
      },
      {
        id: 'error-trigger', heading: 'Two HTTP 500 errors. Which one should we retry?', navigationLabel: 'Error Trigger',
        intro: 'Retry On Fail can repeat a failed step. When an automatically started workflow fails, the Error Trigger starts the configured error workflow. Its rules decide what happens next.',
        paragraphs: [
          'In a separate test, no errors were logged at first. The error workflow had not been published on the test instance. A manual run of the main workflow would also skip the Error Trigger.',
          'After the fix, two webhook requests returned HTTP 500. The execution history contained one log entry for each failure with its execution ID and the affected node.',
          'The error workflow sent a new HTTP request to the same local workflow only for a specific test failure.',
        ],
        editorialProofTitle: 'Response to each HTTP 500 error',
        editorialProof: [
          { label: 'Deliberately triggered failure', value: '1 new call. Validation passed with the same reference and amount.' },
          { label: 'Negative amount rejected by the test rule', value: '0 further calls. Input rejected.' },
        ],
      },
      {
        id: 'before-retrying', heading: 'Check the order before retrying', navigationLabel: 'Before retrying',
        intro: 'If O-123 exists, compare the order details, including items and quantities. When everything matches, use the existing ID. There is no need to resend the order.',
        paragraphs: [
          'If a quantity differs, resolve the discrepancy before changing the order.',
          'If the order is missing, the first request may still be running. Check whether the receiving system can enforce a single record per key even for simultaneous requests. If in doubt, leave the order pending.',
        ],
        editorialCalloutKind: 'limit',
        callout: 'Both tests ran locally with n8n 2.50.7 and fictional data. The extra request only validated the input. There was no ERP connection or write. Concurrent requests and persistent duplicate protection were not tested.',
      },
      {
        id: 'sources', heading: 'Case and documentation',
        links: [
          { label: 'O-123 retry test', href: '/en/cases/n8n/retry-repair/' },
          { label: 'n8n Error Trigger guide', href: ERROR_TRIGGER, external: true },
        ],
      },
    ],
  },
} as const;

export function retryReading(lang: PageLanguage): { item: SectionItem; page: PageDefinition } {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  const c = copy[lang];
  const path = PATHS[i];
  const correctedRetryCaptures: readonly PageEvidence[] = [
    {
      src: '/workflow-evidence/captures/o123-history.png', width: 1440, height: 900,
      alt: de ? 'n8n-Ausführungsverlauf mit drei grünen Knoten' : 'n8n execution history with three green nodes',
      caption: de ? 'Reparierter Workflow im lokalen Test: zwei erfolgreiche Ausführungen.' : 'Repaired workflow in the local test: two successful executions.',
    },
    {
      src: '/workflow-evidence/captures/o123-settings.png', width: 1440, height: 900,
      alt: de ? 'Retry On Fail mit zwei Versuchen und 250 ms Wartezeit' : 'Retry On Fail with two attempts and a 250 ms wait',
      caption: de ? 'Retry On Fail: zwei Versuche, 250 ms Wartezeit.' : 'Retry On Fail: two attempts with a 250 ms wait.',
    },
    {
      src: '/workflow-evidence/captures/o123-retry.png', width: 1440, height: 900,
      alt: de ? 'Idempotency-Key O-123; Ausgabe Versuch 2, delivery_id 1' : 'Idempotency-Key O-123; attempt 2 output, delivery_id 1',
      caption: de ? 'Der Schlüssel O-123 bleibt gleich. Versuch 2 liefert die vorhandene Lieferung 1 zurück.' : 'The O-123 key stays the same. Attempt 2 returns the existing delivery 1.',
    },
    {
      src: '/workflow-evidence/captures/o123-replay.png', width: 1440, height: 900,
      alt: de ? 'n8n-Ausgabe der Wiederholung, Versuch 3 und delivery_id 1' : 'n8n replay output, attempt 3 and delivery_id 1',
      caption: de ? 'Die Wiederholung (Versuch 3) liefert erneut dieselbe delivery_id 1.' : 'The replay (attempt 3) returns the same delivery_id 1.',
    },
  ];
  return {
    item: {
      id: 'n8n-retry', label: de ? 'n8n · Fehlerbehandlung' : 'n8n · Error handling',
      title: c.title, body: c.teaser, link: { label: c.title, href: path },
    },
    page: {
      key: `article-n8n-retry-${lang}`, path, lang, locale: de ? 'de_DE' : 'en_GB',
      editorial: { kind: 'article' },
      seo: pageSeo(lang, path, c.title + ' | MENZ', c.description, PATHS),
      header: pageHeader(lang, PATHS[1-i], 'process-automation'),
      breadcrumbs: [
        { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[i] },
        { label: de ? 'Wissen' : 'Insights', path: PAGE_PAIRS.wissen[i] },
        { label: de ? 'n8n-Retry' : 'Retrying in n8n' },
      ],
      hero: { h1: c.title, lead: c.lead },
      sections: c.sections.map((section, index) => ({ ...section, ...(index === 1 ? { captures: correctedRetryCaptures } : {}) })),
      finalCta: {
        heading: c.contact, body: c.question,
        action: { ...contactAction(lang, 'process-automation', c.contact), contactFormVariant: 'n8n-repair' },
      },
      footer: pageFooter(lang),
      schemaKinds: ['WebPage', 'BreadcrumbList', 'Person'],
    },
  };
}
