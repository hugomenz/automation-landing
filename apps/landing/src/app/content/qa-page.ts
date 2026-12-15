import { contactAction, pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageLanguage } from './page.types';

export const QA_PATHS = ['/faelle/qa-wiederholen/', '/en/cases/qa-retry/'] as const;

function qaPage(lang: PageLanguage): PageDefinition {
  const de = lang === 'de';
  const index = de ? 0 : 1;
  const path = QA_PATHS[index];
  const title = de ? 'Fehler beheben, Eingabe behalten' : 'Recover from an error without losing input';
  return {
    key: de ? 'qa-demo-qa-retry-de' : 'qa-demo-qa-retry-en',
    path, lang, locale: de ? 'de_DE' : 'en_GB',
    seo: pageSeo(lang, path, `${title} | Hugo Martin`, de ? 'Fehler beim ersten lokalen Versuch; der zweite bestätigt denselben Vorgang.' : 'First local attempt fails; the second confirms the same request.', QA_PATHS),
    header: pageHeader(lang, QA_PATHS[1 - index]),
    breadcrumbs: [
      { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[index] },
      { label: 'Workflows', path: PAGE_PAIRS.cases[index] },
      { label: title, path },
    ],
    hero: {
      kicker: de ? 'QA · lokale Demonstration' : 'QA · local demonstration',
      h1: title,
      lead: de ? 'Ein fiktiver Vorgang durchläuft Eingabe und Prüfung. Ein simulierter Fehler lässt sich mit denselben Werten wiederholen.' : 'A fictional request goes through entry and review. A simulated failure can be retried with the same values.',
    },
    sections: [{
      id: 'evidence',
      heading: de ? 'Was die Prüfung belegt' : 'What the test verifies',
      paragraphs: [
        de ? 'Die interaktive Ansicht benutzt nur fiktive Daten im Browser. Der Playwright-Test läuft lokal gegen die Angular-Seite. Ein Besucher führt damit keinen Playwright-Test aus.' : 'The interactive view uses fictional data only in the browser. The Playwright test runs locally against the Angular page. Visiting the page does not run Playwright.',
        de ? 'Das öffentliche Menz Design System zeigt zusätzlich Storybook-Interaktionstests in Chromium. Das ist eine getrennte, veröffentlichte Angular-Prüfung.' : 'The public Menz Design System separately shows Storybook interaction tests in Chromium. It is a distinct, published Angular check.',
      ],
      links: [
        { label: de ? 'Testcode dieser Demo' : 'Test code for this demo', href: 'https://github.com/hugomenz/automation-landing/blob/codex/G-009-qa-retry/apps/landing/e2e/qa-demo.spec.ts', external: true },
        { label: de ? 'Öffentliche Angular-Prüfung' : 'Public Angular proof', href: 'https://github.com/hugomenz/menz-design-system/blob/main/.github/workflows/ci.yml', external: true },
      ],
      layout: 'text',
    }],
    finalCta: {
      heading: de ? 'Welchen Ablauf sollen wir prüfen?' : 'Which flow needs a check?',
      body: de ? 'Beschreiben Sie einen konkreten Fehler, die erwartete Reaktion und den betroffenen Bildschirm.' : 'Describe a concrete failure, the expected behavior and the screen involved.',
      action: contactAction(lang, 'angular'),
    },
    footer: pageFooter(lang),
    schemaKinds: ['WebPage', 'BreadcrumbList'],
  };
}

export const QA_DE = qaPage('de');
export const QA_EN = qaPage('en');
