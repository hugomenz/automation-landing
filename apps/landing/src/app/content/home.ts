import { siteConfig } from '../site.config';
import { dolibarrCard, dolibarrListPreview } from './dolibarr';
import { homeWorkflowCards } from './case-gallery';
import { n8nCaptures } from './workflow-captures';
import { N8N_WORKFLOW_PATHS } from './workflow-detail';
import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';

function home(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = PAGE_PAIRS.home[index];
  const catalogue = PAGE_PAIRS.cases[index];
  const [invoice] = homeWorkflowCards(lang);
  const action = contactAction(lang, 'general', de ? 'Kontakt' : 'Contact');
  return {
    key: de ? 'home-de' : 'home-en',
    path, lang, locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path,
      de ? 'Workflow-Automatisierung & Buchhaltung | Hugo Martin' : 'Workflow automation & accounting | Hugo Martin',
      de ? 'Auftragsbearbeitung und Buchhaltung automatisieren, n8n-Workflows reparieren und Systeme verbinden. KI-Agenten und Angular aus Stuttgart, auch remote.'
        : 'Automate order processing and accounting, repair n8n workflows and connect systems. AI agents and Angular development in Stuttgart and remotely.',
      PAGE_PAIRS.home),
    header: pageHeader(lang, PAGE_PAIRS.home[1 - index]),
    breadcrumbs: [{ label: de ? 'Startseite' : 'Home', path }],
    hero: {
      h1: de ? 'Geschäftsprozesse automatisieren' : 'Automate business processes',
      kicker: de ? 'Hugo Martin · Stuttgart und remote' : 'Hugo Martin · Stuttgart and remote',
      lead: de ? 'Ich verbinde Ihre Systeme und automatisiere Abläufe in Buchhaltung, Auftragsbearbeitung und Freigaben.'
        : 'I connect your systems and automate work in accounting, order processing and approvals.',
      portrait: { src: siteConfig.founder.portraitSrc, alt: 'Hugo Martin', width: 400, height: 400 },
      primaryCta: action,
      services: [
        { label: 'Workflows & n8n', href: PAGE_PAIRS.automation[index] },
        { label: de ? 'Buchhaltung & ERP' : 'Accounting & ERP', href: PAGE_PAIRS.accounting[index] },
        { label: de ? 'KI-Agenten' : 'AI agents', href: PAGE_PAIRS.copilot[index] },
        { label: 'Angular & Playwright', href: PAGE_PAIRS.angular[index] },
      ],
    },
    sections: [
      {
        id: 'examples',
        heading: de ? 'Getestete Abläufe' : 'Tested examples',
        items: [
          { ...invoice, cover: { ...invoice.cover!, title: de ? ['Rechnungen', 'prüfen'] : ['Check', 'invoices'] },
            previewArea: { x: 785, y: 330, width: 332 },
            previewResult: de ? '+15 € Abweichung · nicht gebucht' : '+15 € discrepancy · not posted',
            body: de ? 'n8n markiert die Abweichung zur Bestellung. Ein Mensch entscheidet über die Freigabe.' : 'n8n flags the difference from the order. A person decides whether to approve.' },
          { ...dolibarrCard(lang), preview: dolibarrListPreview(lang), previewArea: { x: 0, y: 0, width: 480 }, cover: { ...dolibarrCard(lang).cover!, title: de ? ['Aufträge ins ERP', 'übertragen'] : ['Send orders', 'to ERP'] },
            previewResult: de ? '2 Übermittlungen · 1 Entwurf' : '2 submissions · 1 draft',
            body: de ? 'Dieselbe Bestellung zweimal nacheinander übertragen. Im lokalen ERP blieb ein Entwurf.' : 'The same order was submitted twice in sequence. One draft remained in the local ERP.' },
          { id: 'repair-example', title: de ? 'n8n-Fehler beheben' : 'Fix n8n errors', label: de ? 'Lokaler Test · keine Editor-Aufnahme' : 'Local test · no editor capture',
            cover: { ...invoice.cover!, title: de ? ['n8n-Fehler', 'beheben'] : ['Fix n8n', 'errors'], image: n8nCaptures('retry-repair',lang)[3] },
            preview: n8nCaptures('retry-repair',lang)[3],
            previewResult: de ? '3 HTTP-Versuche → 1 Datensatz' : '3 HTTP attempts → 1 record',
            body: de ? 'Lokaler Reparaturtest · Prüfprotokoll, keine Editor-Aufnahme.' : 'Local repair test · test record, no editor capture.',
            link: { label: de ? 'Reparaturtest ansehen' : 'See the repair test', href: N8N_WORKFLOW_PATHS['retry-repair'][index] },
          },
        ], layout: 'cards', links: [{ label: de ? 'Alle Beispiele ansehen' : 'View all examples', href: catalogue }],
      },
      {
        id: de ? 'zusammenarbeit' : 'working-together', layout: 'text',
        heading: de ? 'So arbeiten wir zusammen' : 'How we work together',
        paragraphs: [de ? 'Wir legen Umfang und Preis vorab fest. Ich teste den Ablauf an einem vereinbarten Beispiel. Sie bekommen das Ergebnis und eine Anleitung für Ihr Team.'
          : 'We agree on the scope and price first. I test the workflow on an example we choose together. You get the result and instructions for your team.'],
      },
      {
        id: de ? 'ueber-mich' : 'about-me', layout: 'text', heading: 'Hugo Martin',
        paragraphs: [de ? 'Ich betreue Ihre Projekte persönlich und nebenberuflich, in Stuttgart oder remote.' : 'I work with you directly on a part-time basis, in Stuttgart or remotely.'],
      },
    ],
    finalCta: {
      heading: de ? 'Ihr Projekt' : 'Your project',
      body: de ? 'Beschreiben Sie kurz die Aufgabe, die beteiligten Tools und das gewünschte Ergebnis.'
        : 'Tell me about the task, the tools you use and the result you need.',
      action,
    },
    footer: pageFooter(lang),
    schemaKinds: ['Person', 'Organization', 'WebSite'],
  };
}

export const HOME_DE = home('de');
export const HOME_EN = home('en');
