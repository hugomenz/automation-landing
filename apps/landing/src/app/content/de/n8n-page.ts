import { contactAction, pageFooter, pageHeader, pageSeo } from '../page.helpers';
import type { PageDefinition } from '../page.types';

const PROCESS_CONTACT = contactAction('de', 'process-automation', 'Ablauf besprechen');

export const N8N_CONSULTING_STUTTGART = {
  key: 'n8n-consulting-stuttgart',
  path: '/n8n-beratung-stuttgart/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/n8n-beratung-stuttgart/',
    'Aufträge mit n8n automatisieren | MENZ Stuttgart',
    'Bestellungen aus E-Mails oder Formularen prüfen und ins ERP übertragen. Ich plane und teste den Ablauf mit Ihnen. Remote aus Stuttgart.',
  ),
  header: pageHeader('de', '/en/process-automation/#n8n-repair-test', 'process-automation'),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Aufträge mit n8n', path: '/n8n-beratung-stuttgart/' },
  ],
  hero: {
    h1: 'Aufträge mit n8n automatisieren',
    lead: 'Übertragen Sie Bestellungen von Hand ins ERP? Ich prüfe mit Ihnen, wie n8n die Angaben aus dem Formular übernehmen und einen Entwurf im ERP anlegen kann. Ihr Team gibt den Auftrag frei.',
    primaryCta: PROCESS_CONTACT,
  },
  heroOnlyContact: true,
  serviceAreaServed: ['Stuttgart', 'Region Stuttgart'],
  sections: [
    {
      id: 'n8n-reparatur-test',
      heading: 'Doppelte Einträge bei Wiederholungen vermeiden',
      navigationLabel: 'Wiederholungen in n8n',
      intro: 'Ein System kann einen Auftrag speichern und trotzdem einen Fehler melden. Sendet n8n den Auftrag erneut, erkennt der Empfänger ihn an einer festen Kennung und gibt den vorhandenen Eintrag zurück.',
      paragraphs: [
        'Ich habe den fiktiven Auftrag O-123 mit n8n 2.50.7 je Variante zweimal an einen lokalen SQLite-Empfänger gesendet. Ein ERP war nicht angeschlossen.',
      ],
      items: [
        {
          title: 'Vor der Korrektur',
          body: 'Der Empfänger speicherte den Auftrag und meldete HTTP 503. Der automatische Neuversuch und der zweite Durchlauf legten je einen weiteren Eintrag an. Ergebnis bei 503 → 201 → 201: drei Einträge, davon zwei Duplikate.',
        },
        {
          title: 'Nach der Korrektur',
          body: 'n8n sendete bei jedem Versuch denselben Schlüssel (Idempotency-Key). Der Empfänger fand den Auftrag wieder. Drei HTTP-Versuche (503 → 200 → 200) ergaben einen Eintrag und null Duplikate.',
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
        caption: 'Drei Versuche für O-123, ein gespeicherter Auftrag.',
      },
      links: [
        { label: 'Protokoll und Aufnahmen zu O-123', href: '/workflows/n8n/retry-reparatur/' },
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
      heading: 'Welche Schritte kann n8n übernehmen?',
      items: [
        {
          title: 'Bestellungen erfassen',
          body: 'n8n übernimmt die Auftragsnummer und die Positionen aus dem Formular. Bei Bestellungen per E-Mail klären wir zuerst, wie die Angaben vorliegen.',
        },
        {
          title: 'Fehlende Angaben erkennen',
          body: 'Fehlt eine Artikelnummer oder stimmt die Menge nicht, geht der Auftrag zur Prüfung an Ihr Team.',
        },
        {
          title: 'Entwürfe ins ERP übertragen',
          body: 'Wir prüfen, ob Ihr ERP Entwürfe über seine Schnittstelle annimmt und woran es einen bereits erfassten Auftrag erkennt.',
        },
      ],
      layout: 'list',
    },
    {
      id: 'vorgehen',
      heading: 'So prüfen wir den Ablauf',
      items: [
        {
          label: '01',
          title: 'Einen Auftrag auswählen',
          body: 'Sie zeigen mir an einem anonymisierten Beispiel, wo die Bestellung eingeht und welche Angaben Sie heute übertragen.',
        },
        {
          label: '02',
          title: 'Workflow umsetzen und gemeinsam prüfen',
          body: 'Ich arbeite an der vereinbarten Testfassung. Wir prüfen, was im Zielsystem ankommt und was bei einem erneuten Versuch passiert.',
        },
        {
          label: '03',
          title: 'Ablauf übergeben',
          body: 'Sie erhalten den Workflow, die Testergebnisse und eine Anleitung zur Rückkehr zur vorherigen Version. Sie entscheiden, wann Sie den Ablauf einsetzen.',
        },
      ],
      ordered: true,
      layout: 'ledger',
    },
    {
      id: 'werkzeugwahl',
      heading: 'Passt n8n zu Ihren Systemen?',
      paragraphs: [
        'Nutzen Sie n8n schon, prüfe ich, welche Schritte sich ergänzen lassen. Sonst vergleichen wir n8n, Make und eine direkte API-Anbindung.',
        'Entscheidend ist, welche Schnittstellen Sie nutzen dürfen und wer den Ablauf später betreut.',
      ],
      links: [{ label: 'Weitere Abläufe automatisieren', href: '/leistungen/prozessautomatisierung/' }],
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
    heading: 'Fragen zu Bestellungen mit n8n',
    items: [
      {
        question: 'Kann ich mit einem einzelnen Schritt beginnen?',
        answer: 'Ja. Sie können zum Beispiel zuerst prüfen lassen, ob jede Position eine Artikelnummer und eine Menge enthält. Die Übertragung ins ERP kann später folgen.',
      },
      {
        question: 'Was brauchen Sie für eine erste Einschätzung?',
        answer: 'Beschreiben Sie, wo der Auftrag eingeht, welche Angaben Sie übertragen und wer ihn freigibt. Bitte senden Sie keine Zugangsdaten oder Kundendaten.',
      },
      {
        question: 'Wer betreut den Workflow nach der Übergabe?',
        answer: 'Wir klären vorab, wer Änderungen übernimmt. Sie erhalten eine Anleitung für Ihr Team. Laufende Betreuung vereinbaren wir bei Bedarf gesondert.',
      },
    ],
  },
  finalCta: {
    heading: 'Welchen Schritt möchten Sie automatisieren?',
    body: 'Wo geht die Bestellung ein und was soll danach in Ihrem System stehen?',
    action: PROCESS_CONTACT,
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;
