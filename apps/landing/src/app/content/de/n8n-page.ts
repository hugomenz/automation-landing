import { contactAction, pageFooter, pageHeader, pageSeo } from '../page.helpers';
import type { PageDefinition } from '../page.types';

const REPAIR_CONTACT = {
  ...contactAction('de', 'process-automation', 'Fehler beschreiben'),
  contactFormVariant: 'n8n-repair',
} as const;

export const N8N_CONSULTING_STUTTGART = {
  key: 'n8n-consulting-stuttgart',
  path: '/n8n-beratung-stuttgart/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/n8n-beratung-stuttgart/',
    'n8n-Workflow reparieren lassen | MENZ',
    'n8n-Support für bestehende Workflows: Webhook-Fehler, doppelte Datensätze und fehlerhafte API-Übertragungen eingrenzen und testen. Remote aus Stuttgart.',
  ),
  header: pageHeader('de', '/en/process-automation/#n8n-repair-test', 'process-automation'),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'n8n-Workflow-Reparatur', path: '/n8n-beratung-stuttgart/' },
  ],
  hero: {
    h1: 'Fehler in bestehenden n8n-Workflows beheben',
    lead: 'Bestellungen oder Rechnungsdaten landen doppelt im Zielsystem, ein Webhook bricht ab oder eine API-Übertragung schlägt fehl? Ich grenze den Fehler ein, prüfe die Korrektur mit Testdaten und dokumentiere die Änderung.',
    primaryCta: REPAIR_CONTACT,
  },
  heroOnlyContact: true,
  serviceAreaServed: ['Stuttgart', 'Region Stuttgart'],
  sections: [
    {
      id: 'n8n-reparatur-test',
      heading: 'Warum entstehen bei einem n8n-Retry doppelte Einträge?',
      navigationLabel: 'n8n-Reparaturtest',
      intro: 'Wenn das Zielsystem einen Datensatz speichert und danach HTTP 503 meldet, kann der nächste Versuch denselben Datensatz erneut anlegen. Im Test erkannte der Empfänger die Wiederholung an einer festen Ereigniskennung und gab den bereits gespeicherten Eintrag zurück.',
      paragraphs: [
        'Pro Variante lief dasselbe fiktive Ereignis zweimal durch n8n 2.50.7. Das Ziel war ein lokaler SQLite-Empfänger, kein produktives ERP.',
      ],
      items: [
        {
          title: 'Vor der Korrektur',
          body: 'Der Empfänger speicherte den ersten Eintrag und antwortete danach mit HTTP 503. Ein automatischer Neuversuch und eine zweite Ausführung legten weitere Einträge an. Die Antworten 503, 201 und 201 führten so zu drei Einträgen, davon zwei Duplikate.',
        },
        {
          title: 'Nach der Korrektur',
          body: 'n8n übermittelte eine feste Kennung für dasselbe Ereignis. Der Empfänger erkannte Wiederholungen und gab den gespeicherten Eintrag zurück. Drei HTTP-Versuche (503 → 200 → 200) ergaben einen Eintrag und null Duplikate.',
        },
        {
          title: 'Rückkehr zur vorherigen Version',
          body: 'Die ursprüngliche Workflow-Konfiguration wurde in der Testumgebung wiederhergestellt. Das Protokoll mit den drei Versuchen und dem gespeicherten Eintrag blieb erhalten.',
        },
      ],
      evidence: {
        src: '/case-evidence/retry-repair.webp',
        width: 426,
        height: 298,
        alt: 'Darstellung des Tests mit einem HTTP 503 und zwei erfolgreichen Antworten.',
        caption: 'Zusammenfassung der drei Versuche mit synthetischen Daten.',
      },
      links: [
        { label: 'n8n-Praxisfall ansehen', href: '/faelle/n8n/retry-reparatur/' },
        {
          label: 'Automatische Neuversuche in der n8n-Dokumentation (Englisch)',
          href: 'https://docs.n8n.io/build/understand-workflows/workflow-components/work-with-nodes#node-settings',
          external: true,
          lang: 'en',
        },
      ],
      layout: 'list',
    },
    {
      id: 'aufgaben',
      heading: 'Mit einem überschaubaren Ablauf beginnen',
      items: [
        {
          title: 'Einen bestehenden Workflow reparieren',
          body: 'Einen konkreten Fehler nachstellen, die Ursache eingrenzen und die Korrektur am gleichen Beispiel prüfen.',
        },
        {
          title: 'Bestellungen und Rechnungsdaten verarbeiten',
          body: 'Eingänge prüfen, Daten zuordnen und bei Abweichungen stoppen. Ob ein Entwurf im vorhandenen ERP angelegt werden kann, hängt von der verfügbaren Schnittstelle ab.',
        },
        {
          title: 'Daten über APIs austauschen',
          body: 'Informationen aus einem bestehenden System abrufen, umwandeln und an ein anderes System übergeben. Wir klären die vorhandenen Schnittstellen und Zugänge.',
        },
      ],
      layout: 'list',
    },
    {
      id: 'vorgehen',
      heading: 'Vom aktuellen Ablauf zur überprüfbaren Umsetzung',
      items: [
        {
          label: '01',
          title: 'Einen testbaren Fall eingrenzen',
          body: 'Wir klären Auslöser, beteiligte Systeme und das gewünschte Ergebnis. Bei einem Fehler halten wir fest, wie er sich mit Testdaten nachstellen lässt.',
        },
        {
          label: '02',
          title: 'Workflow umsetzen und gemeinsam prüfen',
          body: 'Ich arbeite an der vereinbarten Testfassung. Wir prüfen, was im Zielsystem ankommt und was bei einem erneuten Versuch passiert.',
        },
        {
          label: '03',
          title: 'Dokumentieren und übergeben',
          body: 'Sie erhalten die vereinbarte Änderung mit Testergebnis und Schritten zur Rückkehr auf die vorherige Fassung. Sie entscheiden über die Übernahme in Ihr System.',
        },
      ],
      ordered: true,
      layout: 'ledger',
    },
    {
      id: 'werkzeugwahl',
      heading: 'Das Werkzeug muss zu Ihrem Arbeitsablauf passen',
      paragraphs: [
        'Wenn Sie bereits n8n verwenden, prüfen wir den vorhandenen Aufbau und die konkrete Aufgabe. Wenn Sie noch kein Werkzeug gewählt haben, berücksichtigen wir Ihre Systeme, Zugänge und die spätere Betreuung.',
        'Je nach Ausgangslage kann Make oder eine direkte API-Anbindung besser passen. Die Entscheidung treffen wir anhand Ihres Ablaufs und der freigegebenen Schnittstellen.',
      ],
      links: [{ label: 'Mehr zur Prozessautomatisierung', href: '/leistungen/prozessautomatisierung/' }],
      layout: 'text',
    },
    {
      id: 'zusammenarbeit',
      heading: 'Direkte Zusammenarbeit mit Hugo Martin',
      paragraphs: [
        'Ich arbeite nebenberuflich aus Stuttgart. Die Zusammenarbeit erfolgt remote nach vorheriger Absprache.',
        'Vor dem Start vereinbaren wir Umfang, Kosten, Verfügbarkeit und Übergabe. Wenn Sie nach dem Projekt weitere Unterstützung brauchen, besprechen wir diese gesondert.',
      ],
      links: [
        { label: 'Über meinen technischen Hintergrund', href: '/ueber-hugo-martin/' },
        { label: 'Weitere Leistungen in Stuttgart', href: '/standorte/stuttgart/' },
      ],
      layout: 'text',
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Fragen zur n8n-Unterstützung',
    items: [
      {
        question: 'Können Sie einen vorhandenen n8n-Workflow übernehmen?',
        answer: 'Ich kann einen bestehenden Ablauf prüfen und eine klar beschriebene Erweiterung oder Fehlerbehebung übernehmen. Zuerst klären wir den Aufbau, die verbundenen Systeme und den gewünschten Umfang.',
      },
      {
        question: 'Was brauchen Sie für eine erste Einschätzung?',
        answer: 'Nennen Sie den fehlerhaften Knoten, die Fehlermeldung und das erwartete Ergebnis. Ein Beispiel mit Testdaten hilft mir, den Fehler nachzustellen.',
      },
      {
        question: 'Wer betreut den Workflow nach der Übergabe?',
        answer: 'Das vereinbaren wir vor dem Start. Die Übergabe enthält die besprochene Dokumentation. Weiterentwicklung und laufende Betreuung sind separate Aufgaben, die wir bei Bedarf abstimmen.',
      },
    ],
  },
  finalCta: {
    heading: 'Wo tritt der Fehler in Ihrem Workflow auf?',
    body: 'Nennen Sie die beteiligten Tools, das erwartete Ergebnis und was stattdessen passiert. Für den ersten Kontakt genügt eine kurze Beschreibung.',
    action: REPAIR_CONTACT,
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;
