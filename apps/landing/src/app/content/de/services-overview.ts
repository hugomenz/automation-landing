import { serviceAreas } from '../service-areas';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from '../page.helpers';
import { sectorExamples } from '../sector-examples';
import type { PageDefinition } from '../page.types';

export const SERVICES_OVERVIEW_DE = {
  key: 'services-overview-de',
  path: '/leistungen/',
  lang: 'de',
  locale: 'de_DE',
  seo: pageSeo(
    'de',
    '/leistungen/',
    'Prozessautomatisierung, Webanwendungen & QA | Hugo Martin',
    'Aufträge erfassen, Rechnungen für die Buchhaltung prüfen, Angular-Anwendungen erweitern und Tests automatisieren. Beispiele nach Branche mit Testdaten.',
    PAGE_PAIRS.services,
  ),
  header: pageHeader('de', PAGE_PAIRS.services[1]),
  breadcrumbs: [
    { label: 'Startseite', path: '/' },
    { label: 'Leistungen', path: '/leistungen/' },
  ],
  hero: {
    h1: 'Leistungen',
    lead: 'Ich automatisiere Büroabläufe, entwickle Webanwendungen und teste, ob sie nach einem Update noch funktionieren.',
    primaryCta: contactAction('de', 'general', 'Projekt besprechen'),
  },
  sections: [
    {
      id: 'angebot',
      heading: 'Was Sie beauftragen können',
      items: serviceAreas('de'),
      layout: 'list',
    },
    sectorExamples('de'),
  ],
  finalCta: {
    heading: 'Wo bleibt Arbeit liegen?',
    body: 'Beschreiben Sie kurz die Aufgabe. Vor dem Start vereinbaren wir Umfang, Prüfkriterien, Kosten und Termine.',
    action: contactAction('de', 'general', 'Projekt besprechen'),
  },
  footer: pageFooter('de'),
  schemaKinds: ['Service', 'CollectionPage', 'BreadcrumbList'],
} as const satisfies PageDefinition;
