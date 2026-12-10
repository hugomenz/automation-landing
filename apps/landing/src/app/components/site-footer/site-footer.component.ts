import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PAGE_PAIRS } from '../../content/page.helpers';
import type { PageLanguage } from '../../content/page.types';
import { PageLocaleService } from '../../core/page-locale.service';
import { siteConfig } from '../../site.config';

interface FooterLink {
  readonly label: string;
  readonly href: string;
}

interface FooterGroup {
  readonly label: string;
  readonly links: readonly FooterLink[];
}

export const FOOTER_GROUPS: Record<PageLanguage, readonly FooterGroup[]> = {
  de: [
    {
      label: 'Leistungen',
      links: [
        { label: 'Automatisierung', href: PAGE_PAIRS.automation[0] },
        { label: 'Getestete Workflows', href: PAGE_PAIRS.cases[0] },
        { label: 'Angular', href: PAGE_PAIRS.angular[0] },
        { label: 'Alle Leistungen', href: PAGE_PAIRS.services[0] },
      ],
    },
    {
      label: 'Zusammenarbeit',
      links: [
        { label: 'Über Hugo Martin', href: '/ueber-hugo-martin/' },
        { label: 'Standort Stuttgart', href: '/standorte/stuttgart/' },
        { label: 'Kontakt', href: '/kontakt/' },
      ],
    },
  ],
  en: [
    {
      label: 'Services',
      links: [
        { label: 'Automation', href: PAGE_PAIRS.automation[1] },
        { label: 'Tested workflows', href: PAGE_PAIRS.cases[1] },
        { label: 'Angular', href: PAGE_PAIRS.angular[1] },
        { label: 'All services', href: PAGE_PAIRS.services[1] },
      ],
    },
    {
      label: 'Working together',
      links: [
        { label: 'About Hugo Martin', href: '/en/about/' },
        { label: 'Contact', href: '/en/contact/' },
      ],
    },
  ],
};

@Component({
  selector: 'app-site-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.css',
})
export class SiteFooterComponent {
  private readonly pageLocale = inject(PageLocaleService);

  readonly language = this.pageLocale.language;
  readonly languagePath = this.pageLocale.languagePath;
  readonly linkedin = siteConfig.social.linkedin;
  readonly copy = computed(() =>
    this.language() === 'de'
      ? {
          description: 'Automatisierung mit n8n und KI-Agenten. Angular-Architektur und Komponentenbibliotheken.',
          groups: FOOTER_GROUPS.de,
          languageLabel: this.languagePath() === '/en/' && this.pageLocale.pageKey() !== 'home-de'
            ? 'English home'
            : 'English',
        }
      : {
          description: 'Automation with n8n and AI agents. Angular architecture and component libraries.',
          groups: FOOTER_GROUPS.en,
          languageLabel: 'Deutsch',
        },
  );
}
