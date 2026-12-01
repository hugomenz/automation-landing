import { PAGE_PAIRS } from './page.helpers';
import type { PageLanguage, SectionItem } from './page.types';

export const serviceChoices: Record<PageLanguage, readonly SectionItem[]> = {
  de: [
    {
      title: 'Weniger Daten von Hand übertragen',
      body: 'Formulare, E-Mail und CRM verbinden, damit Informationen an der richtigen Stelle landen und Ausnahmen auffallen.',
      link: { label: 'Prozessautomatisierung', href: PAGE_PAIRS.automation[0] },
    },
    {
      title: 'Informationen prüfen und vorbereiten',
      body: 'KI-Agenten mit vorhandenen Daten und Tools verbinden. Zugriffe und Freigaben für den konkreten Einsatz festlegen.',
      link: { label: 'KI-Agenten und MCP', href: PAGE_PAIRS.copilot[0] },
    },
    {
      title: 'Ein internes Tool entwickeln',
      body: 'Eine Web-Anwendung für Ihren Ablauf entwickeln, ein vorhandenes Angular-Feature ergänzen oder Komponenten wiederverwendbar machen.',
      link: { label: 'Web-Anwendungen mit Angular', href: PAGE_PAIRS.angular[0] },
    },
    {
      title: 'Wiederkehrende Entwicklungsarbeit vereinfachen',
      body: 'GitHub Copilot auf Ihr Repository abstimmen, damit es Projektregeln kennt und wiederkehrende Aufgaben gezielt unterstützt.',
      link: { label: 'KI-gestützte Entwicklung', href: `${PAGE_PAIRS.copilot[0]}#entwicklung` },
    },
  ],
  en: [
    {
      title: 'Spend less time copying data',
      body: 'Connect forms, email and your CRM so information reaches the right place and exceptions are visible.',
      link: { label: 'Process automation', href: PAGE_PAIRS.automation[1] },
    },
    {
      title: 'Check and prepare information',
      body: 'Give AI agents access to the tools and data they need. Define what they can access and when a person should approve an action.',
      link: { label: 'AI agents and MCP', href: PAGE_PAIRS.copilot[1] },
    },
    {
      title: 'Build an internal tool',
      body: 'Build a web app for your workflow, add a feature to an existing Angular app or turn shared patterns into reusable components.',
      link: { label: 'Angular web applications', href: PAGE_PAIRS.angular[1] },
    },
    {
      title: 'Simplify recurring development work',
      body: 'Set up GitHub Copilot for your repository so it can follow project rules and help with repeatable tasks.',
      link: { label: 'AI-assisted development', href: `${PAGE_PAIRS.copilot[1]}#development` },
    },
  ],
};
