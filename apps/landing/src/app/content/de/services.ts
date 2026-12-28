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
    { label: 'Anwendungen', path: '/leistungen/angular-entwicklung/' },
  ],
  hero: {
    h1: 'Webanwendungen verbessern und verlässlich prüfen.',
    lead: 'Ich entwickle Formulare und Datenansichten mit Angular. Mit Playwright teste ich zum Beispiel, ob sich ein Auftrag speichern und wieder öffnen lässt.',
    primaryCta: contactAction('de', 'angular', 'Anwendung besprechen'),
    secondaryCta: { label: 'Menz UI ansehen', href: '#designsysteme' },
  },
  sections: [
    {
      id: 'aufgaben',
      heading: 'Anwendungen',
      intro: 'Bestehende Geschäftsanwendungen ausbauen und bereinigen.',
      items: [
        { title: 'Formulare und Datenansichten', body: 'Validierung, verständliche Fehlermeldungen und Anbindung vorhandener APIs.' },
        { title: 'Navigation und Komponentenbibliothek', body: 'Wartbare Komponenten und klare Nutzerwege in Ihrem bestehenden Repository.' },
        { title: 'Darstellung', body: 'Responsive Oberflächen und gezielte Prüfung von Layout-Problemen.' },
      ],
      layout: 'list',
    },
    { id: 'navigation-qa',
      heading: 'QA & Testautomatisierung',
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
    'KI in der Prozessautomatisierung im Test | Hugo Martin',
    'Manuelle Tests mit Mistral Studio, drei lokale MCP-Beispiele und ein Test mit KI-Agenten in Make. Was bei Belegen und Bestellungen zu prüfen bleibt.',
    PAGE_PAIRS.copilot,
  ),
  header: pageHeader('de', PAGE_PAIRS.copilot[1], 'process-automation'),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Prozessautomatisierung', path: PAGE_PAIRS.automation[0] },
    { label: 'Belege und Aufträge prüfen', path: PAGE_PAIRS.copilot[0] },
  ],
  hero: {
    h1: 'Belege und Bestellungen im Test',
    lead: 'Kann KI eine Rechnung auslesen? Was passiert bei einer verdächtigen Bestellung? Die folgenden Tests liefen getrennt mit Beispieldaten.',
    primaryCta: contactAction('de', 'process-automation', 'Ablauf besprechen'),
    secondaryCta: { label: 'Zur Prozessautomatisierung', href: PAGE_PAIRS.automation[0] },
  },
  sections: [
    {
      id: 'umfang',
      heading: 'Was ich geprüft habe',
      items: [
        {
          id: 'entwicklung',
          title: 'Rechnung und Lieferschein auslesen',
          body: 'Ich habe die Musterbelege in Mistral Studio manuell hochgeladen und auch eine Tonaufnahme transkribieren lassen. Es gab keine API-Anbindung.',
          link: { label: 'Originalaufnahmen ansehen', href: PAGE_PAIRS.mistralCases[0] },
        },
        {
          id: 'projektbeispiel',
          title: 'Daten abgleichen und Freigaben festhalten',
          body: 'In drei lokalen MCP-Tests habe ich eine Arbeitsanweisung gesucht, zwei CSV-Dateien verglichen und eine Freigabe protokolliert.',
          link: { label: 'Lokale Tests mit Quellcode', href: PAGE_PAIRS.mcpProjects[0] },
        },
        {
          id: 'uebergabe',
          title: 'Verdächtige Anweisung in einer Bestellung',
          body: 'Eine feste Regel in Make stoppte den Testauftrag vor dem KI-Aufruf. Es entstand kein neuer Datensatz. Geprüft wurden strukturierte Bestelldaten, keine E-Mails oder PDFs.',
          link: { label: 'Make-Testergebnis ansehen', href: '/faelle/make/bestellungen-pruefen/#result' },
        },
      ],
      layout: 'list',
      links: [
        { label: 'Mein technischer Hintergrund', href: '/ueber-hugo-martin/' },
        { label: 'Alle Leistungen', href: '/leistungen/' },
      ],
    },
  ],
  faq: {
    id: 'fragen',
    heading: 'Was bleibt zu prüfen?',
    items: [
      {
        question: 'Braucht die Rechnungsprüfung KI?',
        answer: 'Für den Vergleich zweier Beträge genügt eine feste Regel. Bei unterschiedlich aufgebauten Belegen kann KI helfen, den Betrag zu finden. Eine Person prüft den Vorschlag.',
      },
      {
        question: 'Laufen diese Schritte bereits zusammen?',
        answer: 'Nein. Die Tests zeigen einzelne Schritte. Für einen durchgängigen Ablauf müssen wir die Datenquelle, die Zugriffsrechte und die Freigabe vor dem Speichern klären.',
      },
    ],
  },
  finalCta: {
    heading: 'Welchen Beleg prüfen Sie heute von Hand?',
    body: 'Beschreiben Sie kurz, welche Angaben Sie vergleichen und wer Abweichungen klärt. Bitte senden Sie keine echten Belege.',
    action: contactAction('de', 'process-automation', 'Ablauf besprechen'),
  },
  footer: pageFooter('de'),
  schemaKinds: ['CollectionPage', 'BreadcrumbList', 'FAQPage'],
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
    lead: 'Ich übernehme Bestellungen automatisch als Entwurf ins ERP und gleiche Rechnungen mit den Bestelldaten ab. Ihr Team entscheidet über Freigabe und Versand.',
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
        'Im lokalen Dolibarr-Test ging dieselbe fiktive Bestellung zweimal nacheinander ein. Es blieb ein Entwurf mit zwei Positionen und 170,00 € netto. Es wurde nichts versendet, bezahlt oder gebucht. Parallele Anfragen wurden nicht getestet.',
        'In einem separaten Make-Test prüften zwei KI-Agenten einen strukturierten Testauftrag. Er blieb zur manuellen Prüfung vorgemerkt.',
      ],
      evidence: {
        src: '/workflow-evidence/dolibarr-order.png',
        width: 1290,
        height: 691,
        alt: 'Dolibarr: Testauftrag MENZ-PO-001, zwei Positionen und Status Entwurf.',
        caption: 'Dolibarr · Auftragsentwurf MENZ-PO-001 mit zwei Positionen.',
      },
      items: [
        { title: 'Doppelte Aufträge vermeiden', body: 'Im lokalen n8n-Test blieb nach drei Sendeversuchen ein Auftrag gespeichert.', link: { label: 'So erkennt der Empfänger Wiederholungen', href: '/n8n-beratung-stuttgart/#n8n-reparatur-test' } },
        { title: 'Belege und E-Rechnungen', body: 'Rechnungen auslesen und Abweichungen zur Freigabe vorlegen.', link: { label: 'Buchhaltung automatisieren', href: PAGE_PAIRS.accounting[0] } },
        { title: 'Angaben aus Dokumenten übernehmen', body: 'Bei wechselnden Belegformaten kann KI Felder vorschlagen. Ihr Team prüft die Werte vor der Übernahme.', link: { label: 'Belege und Aufträge prüfen', href: PAGE_PAIRS.copilot[0] } },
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
        { label: 'Aufträge mit n8n automatisieren', href: '/n8n-beratung-stuttgart/' },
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
