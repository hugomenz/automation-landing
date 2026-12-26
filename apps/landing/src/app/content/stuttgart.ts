import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';

const copy = {
  de: {
    title: 'Prozessautomatisierung für KMU in Stuttgart | MENZ',
    description: 'Bestellungen, Eingangsrechnungen und ERP-Abläufe für KMU in Stuttgart automatisieren. n8n, Make, KI-Agenten, Angular und Playwright.',
    h1: 'Geschäftsprozesse in Stuttgart automatisieren',
    lead: 'Für kleine und mittlere Unternehmen in Stuttgart und Region automatisiere ich wiederkehrende Büroaufgaben. Wir beginnen mit Bestellungen, Rechnungsdaten oder einem anderen kaufmännischen Prozess. Bei Bedarf verbinde ich Ihre Systeme und entwickle Webanwendungen.',
    contact: 'Projekt besprechen',
    offer: 'Was ich für Ihr Unternehmen umsetze',
    items: [
      { id: 'erp', title: 'Bestellungen und ERP', body: 'Auftragsdaten prüfen, wiederholte Übertragungen erkennen und Entwürfe im ERP anlegen. Im Dolibarr-Test führten zwei Übermittlungen zu einem Entwurf.', link: { label: 'Dolibarr-Praxisfall', href: PAGE_PAIRS.dolibarr[0] } },
      { id: 'buchhaltung', title: 'Rechnungen und Belege', body: 'Rechnungsdaten erfassen, Pflichtfelder prüfen und Abweichungen zur menschlichen Freigabe vorlegen. WISO MeinBüro und sevdesk habe ich in der Oberfläche getestet. Kontierung, Freigabe und Zahlung bleiben bei Ihrer Buchhaltung.', link: { label: 'Beispiele zur Buchhaltung', href: PAGE_PAIRS.accounting[0] } },
      { id: 'n8n', title: 'Workflows mit n8n und Make', body: 'E-Mail, Formulare und Fachsysteme verbinden. Fehler und doppelte Eingänge kontrollieren. In Make prüften zwei KI-Agenten Testbestellungen; genau ein Datensatz blieb zur Prüfung.', link: { label: 'Prozessautomatisierung', href: PAGE_PAIRS.automation[0] } },
      { id: 'agenten', title: 'KI-Agenten, MCP und APIs', body: 'Dokumente vorsortieren, Informationen auslesen und Entwürfe vorbereiten. Mistral Studio habe ich manuell getestet; MCP-Beispiele liefen lokal. Welche Schnittstellen geeignet sind, prüfen wir für Ihr Projekt.', link: { label: 'Mistral-Praxisbeispiele', href: PAGE_PAIRS.mistralCases[0] } },
      { id: 'angular-qa', title: 'Angular und QA mit Playwright', body: 'Interne Webanwendungen, Formulare und Komponenten entwickeln oder erweitern. Kritische Nutzerwege und Layouts mit reproduzierbaren Browser-Tests prüfen.', link: { label: 'Angular und QA', href: PAGE_PAIRS.angular[0] } },
    ],
    links: [
      { label: 'Make: Bestellungen prüfen', href: '/faelle/make/bestellungen-pruefen/' },
      { label: 'n8n: Workflow reparieren', href: '/n8n-beratung-stuttgart/' },
      { label: 'Lokale MCP-Tests', href: PAGE_PAIRS.mcpProjects[0] },
    ],
    cooperationId: 'zusammenarbeit',
    cooperation: 'Zusammenarbeit in Stuttgart und Region',
    paragraphs: [
      'Ich arbeite persönlich und nebenberuflich aus Stuttgart. Termine vor Ort oder remote stimmen wir im Voraus ab. Wir beginnen mit einem konkreten Ablauf, den beteiligten Systemen und einem Test mit fiktiven Daten.',
      'Wenn Aufgabe und Schnittstellen passen, vereinbaren wir den Umfang, die Kosten, die Prüfung und die Übergabe. Sie entscheiden über die Übernahme in Ihr System.',
    ],
    about: 'Über Hugo Martin',
    aboutPath: PAGE_PAIRS.about[0],
    contactHeading: 'Welcher Ablauf soll einfacher werden?',
    contactBody: 'Nennen Sie den Arbeitsschritt, die beteiligten Systeme und das gewünschte Ergebnis. Bitte keine vertraulichen Belege oder Zugangsdaten senden.',
  },
  en: {
    title: 'Process Automation for SMEs in Stuttgart | MENZ',
    description: 'Automate orders, invoice data and ERP workflows for SMEs in Stuttgart. n8n, Make, AI agents, Angular and Playwright.',
    h1: 'Process automation for SMEs in Stuttgart',
    lead: 'I automate recurring office tasks, connect existing systems and develop web applications. For orders, invoice data and other business processes, we first identify which manual step is worth simplifying.',
    contact: 'Discuss your project',
    offer: 'What I can build for your business',
    items: [
      { id: 'erp', title: 'Orders and ERP', body: 'Check order data, recognise repeated submissions and create draft orders in the ERP. In the Dolibarr test, two submissions left one draft.', link: { label: 'Dolibarr case', href: PAGE_PAIRS.dolibarr[1] } },
      { id: 'accounting', title: 'Invoices and documents', body: 'Capture invoice data, check required fields and flag discrepancies for human review. I tested WISO MeinBüro and sevdesk manually in their interfaces. Accounting decisions, approvals and payments remain with your team.', link: { label: 'Accounting examples', href: PAGE_PAIRS.accounting[1] } },
      { id: 'n8n', title: 'Workflows with n8n and Make', body: 'Connect email, forms and business systems. Handle errors and repeated inputs. In Make, two AI agents reviewed sample orders and left one record awaiting review.', link: { label: 'Process automation', href: PAGE_PAIRS.automation[1] } },
      { id: 'agents', title: 'AI agents, MCP and APIs', body: 'Sort documents, extract information and prepare drafts. I tested Mistral Studio manually and ran MCP examples locally. We check the available interfaces for your project.', link: { label: 'Mistral examples', href: PAGE_PAIRS.mistralCases[1] } },
      { id: 'angular-qa', title: 'Angular and QA with Playwright', body: 'Develop or extend internal web applications, forms and components. Check critical user journeys and layouts with reproducible browser tests.', link: { label: 'Angular and QA', href: PAGE_PAIRS.angular[1] } },
    ],
    links: [
      { label: 'Make: order review', href: '/en/cases/make/order-review/' },
      { label: 'n8n: workflow repair', href: '/en/process-automation/#n8n-repair-test' },
      { label: 'Local MCP tests', href: PAGE_PAIRS.mcpProjects[1] },
    ],
    cooperationId: 'working-together',
    cooperation: 'Working together in Stuttgart and the surrounding region',
    paragraphs: [
      'I work independently alongside my main role, based in Stuttgart. We agree on in-person or remote meetings in advance. We start with one concrete workflow, the systems involved and a test using fictional data.',
      'If the task and interfaces are suitable, we agree on scope, cost, checks and handover. You decide whether to adopt the solution in your system.',
    ],
    about: 'About Hugo Martin',
    aboutPath: PAGE_PAIRS.about[1],
    contactHeading: 'Which workflow would you like to simplify?',
    contactBody: 'Describe the step, the systems involved and the desired result. Please do not send confidential documents or credentials.',
  },
} as const;

function stuttgart(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const c = copy[lang];
  const path = PAGE_PAIRS.stuttgart[index];
  const contact = contactAction(lang, 'general', c.contact);
  return {
    key: de ? 'stuttgart' : 'stuttgart-en', path, lang, locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path, c.title, c.description, PAGE_PAIRS.stuttgart),
    header: pageHeader(lang, PAGE_PAIRS.stuttgart[1 - index]),
    breadcrumbs: [{ label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] }, { label: 'Stuttgart', path }],
    hero: { h1: c.h1, lead: c.lead, primaryCta: contact },
    heroOnlyContact: true,
    serviceAreaServed: ['Stuttgart', 'Region Stuttgart'],
    sections: [
      { id: de ? 'unterstuetzung' : 'services', heading: c.offer, items: c.items, links: c.links, layout: 'list' },
      { id: c.cooperationId, heading: c.cooperation, paragraphs: c.paragraphs, links: [{ label: c.about, href: c.aboutPath }], layout: 'text' },
    ],
    finalCta: { heading: c.contactHeading, body: c.contactBody, action: contact },
    footer: pageFooter(lang),
    schemaKinds: ['Service', 'BreadcrumbList'],
  };
}

export const STUTTGART_PAGES = [stuttgart('de'), stuttgart('en')] as const;
