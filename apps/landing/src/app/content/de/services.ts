import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import type { PageDefinition } from '../page.types';

export const ANGULAR_DEVELOPMENT_DE = {
  key: 'angular-development-de',
  path: '/leistungen/angular-entwicklung/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/leistungen/angular-entwicklung/',
    'Angular-Entwicklung & QA Automation | Hugo Martin',
    'Bestehende Angular-Anwendungen verbessern, Formulare und Navigation weiterentwickeln und kritische Nutzerwege mit Playwright reproduzierbar prüfen.',
    PAGE_PAIRS.angular,
  ),
  header: pageHeader('de', PAGE_PAIRS.angular[1], 'angular'),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Angular-Entwicklung', path: '/leistungen/angular-entwicklung/' },
  ],
  hero: {
    h1: 'Webanwendungen verbessern und verlässlich prüfen.',
    lead: 'Gezielte Weiterentwicklung bestehender Angular-Oberflächen und reproduzierbare Playwright-Prüfungen, damit Änderungen im Alltag nicht an anderer Stelle brechen.',
    primaryCta: contactAction('de', 'angular', 'Angular-Aufgabe besprechen'),
    secondaryCta: { label: 'Menz UI ansehen', href: '#designsysteme' },
  },
  sections: [
    {
      id: 'aufgaben',
      heading: 'Angular- & Webanwendungen',
      intro: 'Bestehende Geschäftsanwendungen ausbauen und bereinigen.',
      items: [
        { title: 'Formulare und Datenansichten', body: 'Validierung, verständliche Fehlermeldungen und Anbindung vorhandener APIs.' },
        { title: 'Navigation und Komponentenbibliothek', body: 'Wartbare Komponenten und klare Nutzerwege in Ihrem bestehenden Repository.' },
        { title: 'Darstellung', body: 'Responsive Oberflächen und gezielte Prüfung von Layout-Problemen.' },
      ],
      layout: 'list',
    },
    { id: 'navigation-qa',
      heading: 'Reproduzierbare QA mit Playwright',
      intro: 'Für einen abgegrenzten Nutzerweg erhalten Sie ein wiederholbares Playwright-Testskript mit Startanleitung und dokumentierten Ergebnissen. Bei einem Fehler prüfen wir den vereinbarten Ablauf anhand eines Traces oder Fehlernachweises. Dafür brauchen wir eine freigegebene Testumgebung und ein erwartetes Ergebnis.',
      items: [
        { title: 'Regressionstests', body: 'Formulare, Routen, Berechnungen und definierte Nutzerwege.' },
        { title: 'Fehlerreparatur', body: 'Fehler reproduzieren, gezielt beheben und mit einem Gegentest prüfen.' },
        { title: 'Responsive Prüfungen', body: 'Überläufe und Layout-Probleme über vereinbarte Bildschirmbreiten erkennen.' },
      ],
      links: [{ label: 'Testskript ansehen', href: 'https://github.com/hugomenz/automation-landing/blob/4f590c97b99a4518818a296f64ab04000652d446/apps/landing/scripts/browser-mobile-navigation.cjs#L45-L91', external: true }],
      layout: 'list',
    },
    {
      id: 'ergebnis',
      heading: 'Automatisierte Tests der MENZ-Website',
      intro: 'Historischer CI-Lauf PR42 der eigenen MENZ-Website, kein Kundenprojekt.',
      items: [
        { title: '81 Tests bestanden', body: 'Automatisierte Tests aus dem öffentlichen CI-Lauf.' },
        { title: '16 Sprach- und Bildschirmbreitenprüfungen', body: 'Acht feste Breiten: 320, 360, 390, 430, 768, 1024, 1366 und 1920 px. Sprache, Routen und Darstellung ohne Überlauf geprüft; keine physischen Geräte und kein echter Formularversand.' },
      ],
      links: [{ label: 'CI-Lauf PR42 auf GitHub ansehen', href: 'https://github.com/hugomenz/automation-landing/actions/runs/51535508884', external: true }],
      layout: 'list',
    },
    {
      id: 'designsysteme',
      navigationLabel: 'Menz UI',
      heading: 'Menz UI zum Ausprobieren',
      paragraphs: ['Mein unabhängiges Open-Source-Projekt zeigt Komponenten für Chat, Freigaben und Fehlerzustände mit Beispieldaten.'],
      links: [
        { label: 'Menz UI ausprobieren', href: 'https://hugomenz.github.io/menz-design-system/de/', external: true },
        { label: 'Quellcode auf GitHub ansehen', href: 'https://github.com/hugomenz/menz-design-system', external: true },
      ],
      layout: 'text',
    },
    {
      id: 'weiterbildung',
      navigationLabel: 'Weiterbildung',
      heading: 'Weiterbildung bei Angular Architects',
      intro: 'Teilnahmebescheinigungen für zwei Workshops mit Manfred Steyer: Enterprise Architectures (Juni 2024) und Module Federation (September 2024).',
      links: [{ label: 'Teilnahmebescheinigungen auf LinkedIn ansehen', href: 'https://www.linkedin.com/in/hugomartin-menz/details/certifications/', external: true }],
      layout: 'text',
    },
    {
      id: 'start',
      heading: 'Was ich für den Start brauche',
      paragraphs: ['Für einen Test genügen der Ablauf und das erwartete Ergebnis. Für Entwicklungsaufgaben nennen Sie bitte auch Ihre Angular-Version. Umfang, Verfügbarkeit, Kosten und Übergabe stimmen wir vor dem Start ab.'],
      links: [
        { label: 'Mein technischer Hintergrund', href: '/ueber-hugo-martin/' },
        { label: 'KI-Agenten für Ihre Entwicklungsabläufe', href: '/leistungen/github-copilot/' },
      ],
      layout: 'text',
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Fragen zur Angular-Unterstützung',
    items: [
      {
        question: 'Kann ich eine einzelne Komponente oder ein Feature beauftragen?',
        answer: 'Ja. Eine klar abgegrenzte Komponente, ein Formular oder eine API-Anbindung kann ein passender erster Auftrag sein. Wir definieren vorher Verhalten, Grenzen und Prüfkriterien.',
      },
      {
        question: 'Wie arbeiten Sie mit einem vorhandenen Designsystem?',
        answer: 'Ich übernehme die technische Umsetzung vorhandener Vorgaben in Angular. Dazu gehören Komponenten, TypeScript-Schnittstellen, Verhalten, Tests und Dokumentation für Entwickler.',
      },
      {
        question: 'Können Sie im bestehenden Repository arbeiten?',
        answer: 'Ja. Zuerst sehe ich mir Struktur, Konventionen und Entwicklungsabläufe an. Die Aufgabe und die Übergabe richten wir danach aus.',
      },
    ],
  },
  finalCta: {
    heading: 'Anwendung testen oder erweitern?',
    body: 'Für einen Test genügt ein konkreter Ablauf, etwa vom Warenkorb bis zur Bestellbestätigung.',
    action: {
      ...contactAction('de', 'general', 'Anwendung prüfen lassen'),
      contactFormVariant: 'qa',
      dataCta: 'contact-qa-de',
    },
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;

export const GITHUB_COPILOT_DE = {
  key: 'github-copilot-de',
  path: '/leistungen/github-copilot/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/leistungen/github-copilot/',
    'KI-Agenten, MCP & GitHub Copilot | Hugo Martin',
    'KI für Eingänge, Entwürfe und Entwicklungsabläufe mit definierten Werkzeugrechten, dokumentierten Tests und kontrollierter Freigabe.',
    PAGE_PAIRS.copilot,
  ),
  header: pageHeader('de', PAGE_PAIRS.copilot[1], 'copilot'),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Automatisierung', path: PAGE_PAIRS.automation[0] },
    { label: 'KI-Agenten & MCP', path: '/leistungen/github-copilot/' },
  ],
  hero: {
    h1: 'Anfragen und Dokumente mit KI vorbereiten.',
    lead: 'KI kann Anfragen und Anhänge vorsortieren und Antwortentwürfe vorbereiten. Rechte und Freigaben legen wir mit Ihrem Team fest.',
    primaryCta: contactAction('de', 'copilot'),
    secondaryCta: { label: 'Leistungsumfang ansehen', href: '#umfang' },
  },
  sections: [
    {
      id: 'umfang',
      heading: 'Was getestet wurde',
      items: [
        { title: 'Mistral Studio · manuelle UI-Tests', body: 'Musterrechnung und Lieferschein auslesen sowie Audio transkribieren. Keine autonom laufenden Produktiv-Agenten und keine API-Verbindung.', link: { label: 'Originalaufnahmen ansehen', href: PAGE_PAIRS.mistralCases[0] } },
        { title: 'Drei lokale MCP-Projekte', body: 'Nach Handbuchabschnitten suchen, Daten abgleichen und eine Freigabe protokollieren. Erprobte, lokal ausführbare Tests mit Testdaten.', link: { label: 'Drei MCP-Projekte ansehen', href: PAGE_PAIRS.mcpProjects[0] } },
        { title: 'Skills und Agenten-Orchestrierung', body: 'Wiederkehrende Aufgaben und Zuständigkeiten beschreiben. Welche Werkzeuge ein Agent nutzen darf, hängt vom Projekt ab.' },
      ],
      layout: 'list',
    },
    {
      id: 'entwicklung',
      heading: 'GitHub Copilot für Entwicklungsabläufe',
      paragraphs: ['Repository-Konventionen, Dokumentation und eigene Skills für klar abgegrenzte Aufgaben wie Angular-Komponenten oder Tests vorbereiten. Entwickler prüfen das Ergebnis im vereinbarten Ablauf.'],
      layout: 'text',
    },
    {
      id: 'projektbeispiel',
      heading: 'Geplanter Ablauf',
      intro: 'Noch nicht vollständig integriert.',
      items: [
        { title: 'Quelle', body: 'Eingang oder Anhang.' },
        { title: 'Entscheidung', body: 'Vorsortierung und Entwurf.' },
        { title: 'Freigabe', body: 'Prüfung durch das Team.' },
        { title: 'Zielsystem', body: 'Geplanter, protokollierter Schreibzugriff nach Freigabe.' },
      ],
      layout: 'list',
    },
    {
      id: 'uebergabe',
      heading: 'Wann MCP sinnvoll ist',
      paragraphs: [
        'MCP ist eine Möglichkeit, gezielt auf definierte Werkzeuge und Kontext zuzugreifen. Wo feste Regeln, APIs oder n8n ausreichen, sind sie der einfachere Weg.',
        'Fremde E-Mails und PDF-Texte können manipulative Anweisungen enthalten. Im Make-Test mit strukturierten Bestelldaten wurde eine verdächtige Anweisung per Musterprüfung vor dem KI-Aufruf abgefangen. Es entstand kein neuer Datensatz. E-Mail- und PDF-Eingang, Rechte und Freigaben prüfen wir für Ihren Ablauf separat.',
      ],
      links: [
        { label: 'Make-Testergebnis ansehen', href: '/faelle/make/bestellungen-pruefen/#result' },
        { label: 'Mein technischer Hintergrund', href: '/ueber-hugo-martin/' },
        { label: 'Alle Leistungen', href: '/leistungen/' },
      ],
      layout: 'text',
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Fragen zu Agenten, MCP und Copilot',
    items: [
      {
        question: 'Muss bereits eine Agenten- oder Copilot-Einrichtung vorhanden sein?',
        answer: 'Wir können eine vorhandene Einrichtung erweitern oder mit einer ersten konkreten Aufgabe beginnen. Zuerst klären wir Ihre Umgebung, die verfügbaren Tools und das gewünschte Ergebnis.',
      },
      {
        question: 'Wann ist eine MCP-Anbindung sinnvoll?',
        answer: 'Wenn ein Agent passende Werkzeuge oder Kontext aus einem anderen System nutzen soll. Wir prüfen, ob ein geeigneter MCP-Server vorhanden ist oder eine API-Anbindung besser zum vereinbarten Ablauf passt.',
      },
      {
        question: 'Braucht jede Aufgabe mehrere Agenten?',
        answer: 'Die Zahl der Agenten richtet sich nach der Aufgabe. Wir teilen Arbeit auf, wenn Zuständigkeiten, Übergaben und Prüfschritte klar beschrieben werden können.',
      },
    ],
  },
  finalCta: {
    heading: 'Sinnvollen KI-Einsatz prüfen',
    body: 'Wir klären, wo eine feste Regel genügt und wo ein Assistent echte Vorarbeit leisten kann.',
    action: contactAction('de', 'copilot'),
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;

export const PROCESS_AUTOMATION_DE = {
  key: 'process-automation-de',
  path: '/leistungen/prozessautomatisierung/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/leistungen/prozessautomatisierung/',
    'Auftragserfassung und Büroprozesse automatisieren | Hugo Martin',
    'Kundenaufträge ins ERP übernehmen und Dubletten erkennen. Im lokalen Dolibarr-Test blieb nach zwei Übermittlungen derselben Bestellung ein Entwurf.',
    PAGE_PAIRS.automation,
  ),
  header: pageHeader('de', PAGE_PAIRS.automation[1], 'process-automation'),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Prozessautomatisierung', path: '/leistungen/prozessautomatisierung/' },
  ],
  hero: {
    h1: 'Kaufmännische Abläufe automatisieren.',
    lead: 'Ich automatisiere die Auftragserfassung bis zum Entwurf im ERP. Ihr Team entscheidet über Freigabe und Versand.',
    primaryCta: contactAction('de', 'process-automation'),
    secondaryCta: { label: 'Workflows ansehen', href: PAGE_PAIRS.cases[0] },
  },
  sections: [
    {
      id: 'ablauf',
      heading: 'Vom Auftrag zur Freigabe',
      items: [
        { title: 'Auftrag angenommen', body: 'Positionen und Beträge einer bestätigten Bestellung eindeutig übernehmen.' },
        { title: 'Dubletten abfangen', body: 'Wiederholungen anhand derselben Referenz erkennen und prüfen.' },
        { title: 'Entwurf zur Freigabe', body: 'Der Vorgang liegt zur Prüfung bereit, ohne automatischen Versand oder Zahlungseinzug.' },
      ],
      layout: 'list',
    },
    {
      id: 'praxis',
      heading: 'Was passiert, wenn derselbe Auftrag zweimal eingeht?',
      intro: '2 Übermittlungen · 1 Entwurf',
      paragraphs: [
        'Im lokalen Dolibarr-Test ging dieselbe Bestellung zweimal nacheinander ein. Es blieb ein Entwurf mit zwei Positionen und 170,00 € netto. Es wurde nichts versendet, bezahlt oder gebucht. Parallele Anfragen wurden nicht getestet.',
        'In einem separaten Make-Test prüften zwei KI-Agenten einen strukturierten Testauftrag. Er blieb zur manuellen Prüfung vorgemerkt.',
      ],
      evidence: {
        src: '/workflow-evidence/dolibarr-order.png',
        width: 1290,
        height: 691,
        alt: 'Dolibarr: Testauftrag MENZ-PO-001, zwei Positionen und Status Entwurf.',
        caption: 'Originalaufnahme aus dem lokalen Dolibarr-API-Test mit Testdaten.',
      },
      items: [
        { title: 'n8n-Workflow reparieren', body: 'Drei HTTP-Versuche, ein Datensatz: ein lokaler Test zur Wiederholung.', link: { label: 'Zum Reparaturtest', href: '/n8n-beratung-stuttgart/' } },
        { title: 'Belege und E-Rechnungen', body: 'Rechnungen auslesen und Abweichungen zur Freigabe vorlegen.', link: { label: 'Buchhaltung automatisieren', href: PAGE_PAIRS.accounting[0] } },
        { title: 'KI-Agenten mit Tools verbinden', body: 'Eingänge und Entwürfe mit klarer Aufgabengrenze vorbereiten.', link: { label: 'KI-Agenten & MCP', href: PAGE_PAIRS.copilot[0] } },
      ],
      links: [
        { label: 'Dolibarr-Test ansehen', href: PAGE_PAIRS.dolibarr[0] },
        { label: 'Bestelldaten mit Make prüfen', href: '/faelle/make/bestellungen-pruefen/' },
      ],
      layout: 'list',
    },
    {
      id: 'ablaeufe',
      heading: 'Weitere Einsatzmöglichkeiten',
      intro: 'Anbindung im Projekt klären.',
      items: [
        { title: 'Reklamationen & Support-Eingänge', body: 'Meldungen nach Thema vorsortieren und mit Auftragsbezug zur Bearbeitung vorlegen.' },
        { title: 'Anhänge & Lieferscheine ablegen', body: 'PDF-Anhänge einheitlich benennen und dem passenden Vorgang zuordnen.' },
        { title: 'Interne Freigaben & Rückfragen', body: 'Statusmeldungen oder Rückfrage-Entwürfe für die zuständige Person vorbereiten.' },
      ],
      layout: 'list',
    },
    {
      id: 'werkzeuge',
      heading: 'Kommunikation & Ablage',
      intro: 'WhatsApp, Gmail, Google Drive und Slack: Optionen nach Projektprüfung, keine durchgängige Live-Integration.',
      paragraphs: ['Gmail wurde separat mit einem festgelegten Testbetreff geprüft. Telegram-Eingang und Journal wurden in getrennten Tests geprüft. Lauf 51 zeigt die Übergabe eines Testlieferscheins an das Journal, nicht eine produktive ERP-Anbindung.'],
      evidence: {
        src: '/workflow-evidence/captures/telegram-run51.webp',
        width: 565,
        height: 254,
        alt: 'n8n-Testlauf 51 mit Lieferung ans Belegjournal.',
        caption: 'Originalaufnahme: Testlieferung im Journal, Lauf 51.',
      },
      links: [
        { label: 'Belege aus Telegram testen', href: '/faelle/n8n/telegram-belegjournal/' },
        { label: 'n8n-Workflow reparieren in Stuttgart', href: '/n8n-beratung-stuttgart/' },
        { label: 'XRechnung mit n8n auslesen', href: PAGE_PAIRS.eInvoice[0] },
      ],
      layout: 'text',
    },
    {
      id: 'lieferumfang',
      heading: 'Übergabe',
      points: ['Vereinbarter Workflow mit Prüffällen für normale Abläufe und Ausnahmen.', 'Dokumentierte Verbindungen und Regeln zur Pflege.'],
      paragraphs: ['Umfang, Kosten, Verfügbarkeit und weitere Betreuung stimmen wir vor dem Start ab.'],
      layout: 'list',
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Fragen zur Prozessautomatisierung',
    items: [
      {
        question: 'Kann ein einzelner manueller Schritt der Einstieg sein?',
        answer: 'Ja. Ein klar beschriebener Schritt zwischen zwei Tools kann ein guter Anfang sein. Wir prüfen, welche Daten und Schnittstellen vorhanden sind und was bei Ausnahmen passieren soll.',
      },
      {
        question: 'Muss ich n8n, Make oder Power Automate bereits nutzen?',
        answer: 'Eine vorhandene Lösung kann der Ausgangspunkt sein. Wenn noch kein Werkzeug gewählt ist, klären wir zuerst Anforderungen, bestehende Systeme und die spätere Betreuung.',
      },
      {
        question: 'Wer betreut den Workflow nach der Übergabe?',
        answer: 'Das legen wir vor Projektbeginn fest. Ich dokumentiere die vereinbarte Lösung. Weitere Anpassungen oder Unterstützung können wir mit einem eigenen Umfang und passender Verfügbarkeit vereinbaren.',
      },
    ],
  },
  finalCta: {
    heading: 'Welcher kaufmännische Ablauf kostet im Alltag am meisten Zeit?',
    body: 'Wir prüfen gemeinsam einen konkreten Vorgang vom Eingang bis zur Freigabe und klären den kleinsten sinnvollen Testschritt.',
    action: contactAction('de', 'process-automation'),
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'BreadcrumbList', 'FAQPage'],
} as const satisfies PageDefinition;
