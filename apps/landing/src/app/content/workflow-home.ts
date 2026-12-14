import { CASES_DE, CASES_EN, featuredWorkflowCards } from './case-gallery';
import { mistralWorkflowCards } from './mistral-cases';
import { POWER_AUTOMATE_SECTION, powerAutomateCards } from './power-automate-cases';
import { pageFooter, pageHeader, pageSeo, PAGE_PAIRS } from './page.helpers';
import type { PageDefinition, PageLanguage, PageSection, SectionItem } from './page.types';

export function workflowHome(
  lang: PageLanguage,
  copy: { title: string; description: string; heading: string; catalogue: string },
): PageDefinition {
  const de = lang === 'de';
  const path = PAGE_PAIRS.home[de ? 0 : 1];
  const catalogue = de ? CASES_DE : CASES_EN;

  function group(id: string, items: readonly SectionItem[], target = id): PageSection {
    const section = catalogue.sections.find((entry) => entry.id === target);
    if (!section?.items?.length) throw new Error(`Missing workflow group: ${target}`);
    return {
      id,
      heading: section.heading,
      items,
      links: [{
        label: `${de ? 'Alle' : 'All'} ${section.items.length}`,
        href: `${catalogue.path}#${target}`,
      }],
    };
  }

  return {
    key: de ? 'home-de' : 'home-en',
    path,
    lang,
    locale: catalogue.locale,
    seo: pageSeo(lang, path, copy.title, copy.description, PAGE_PAIRS.home),
    header: pageHeader(lang, PAGE_PAIRS.home[de ? 1 : 0], 'process-automation'),
    breadcrumbs: [{ label: de ? 'Startseite' : 'Home', path }],
    hero: {
      h1: copy.heading,
      primaryCta: { label: copy.catalogue, href: catalogue.path },
    },
    sections: [
      group('examples', featuredWorkflowCards(lang), 'cases'),
      group('mistral-workflows', mistralWorkflowCards(lang, true)),
      group(POWER_AUTOMATE_SECTION, powerAutomateCards(lang, true)),
    ],
    finalCta: catalogue.finalCta,
    footer: pageFooter(lang),
    schemaKinds: ['Person', 'Organization', 'WebSite'],
  };
}
