import { DOCUMENT } from '@angular/common';
import { afterNextRender, ChangeDetectionStrategy, Component, computed, DestroyRef, ElementRef,
  HostListener, inject, signal, viewChild } from '@angular/core';
import { PRIMARY_NAVIGATION } from '../../content/page.helpers';
import type { PageKey } from '../../content/page.types';
import { PageLocaleService } from '../../core/page-locale.service';

const PARENT_SECTION: Partial<Record<PageKey, PageKey>> = {
  'github-copilot-de': 'services-overview-de',
  'github-copilot-en': 'services-overview-en',
  'n8n-consulting-stuttgart': 'services-overview-de',
  'stuttgart': 'services-overview-de',
  'stuttgart-en': 'services-overview-en',
  'process-automation-de': 'services-overview-de',
  'process-automation-en': 'services-overview-en',
  'e-invoice-de': 'cases-de',
  'e-invoice-en': 'cases-en',
  'buchhaltung-de': 'cases-de',
  'buchhaltung-en': 'cases-en',
  'mistral-cases-de': 'cases-de',
  'mistral-cases-en': 'cases-en',
  'mcp-projects-de': 'cases-de',
  'mcp-projects-en': 'cases-en',
  'angular-development-de': 'services-overview-de',
  'angular-development-en': 'services-overview-en',
};

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  private readonly pageLocale = inject(PageLocaleService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly navToggle = viewChild<ElementRef<HTMLButtonElement>>('navToggle');
  readonly menuOpen = signal(false);
  readonly language = this.pageLocale.language;
  readonly languagePath = this.pageLocale.languagePath;
  readonly pagePath = this.pageLocale.pagePath;
  readonly pageKey = this.pageLocale.pageKey;
  readonly sectionKey = computed(() => {
    const key = this.pageKey();
    if (key?.startsWith('article-')) return `wissen-${this.language()}`;
    if (key?.startsWith('workflow-')) return `cases-${this.language()}`;
    return key ? PARENT_SECTION[key] ?? key : null;
  });
  readonly navigation = computed(() => PRIMARY_NAVIGATION[this.language()]);
  readonly copy = computed(() => this.language() === 'de' ? {
    brandLabel: 'Hugo Martin: Startseite', navigationLabel: 'Hauptnavigation',
    menuLabel: this.menuOpen() ? 'Menü schließen' : 'Menü öffnen',
    languageLabel: this.languagePath() === '/en/' && this.pageKey() !== 'home-de' ? 'English home' : 'English version',
    languageText: 'EN', homePath: '/',
  } : {
    brandLabel: 'Hugo Martin: English home', navigationLabel: 'Primary navigation',
    menuLabel: this.menuOpen() ? 'Close menu' : 'Open menu',
    languageLabel: 'Deutsche Version', languageText: 'DE', homePath: '/en/',
  });

  // Preserve direct fragment offsets without scroll tracking or a second menu.
  constructor() {
    afterNextRender(() => {
      const resize = new ResizeObserver(() => {
        this.document.documentElement.style.setProperty('--header-offset',
          Math.ceil(this.host.nativeElement.getBoundingClientRect().bottom + 8) + 'px');
      });
      resize.observe(this.host.nativeElement);
      this.destroyRef.onDestroy(() => resize.disconnect());
    });
  }

  toggleMenu(): void { this.menuOpen.update(open => !open); }
  closeMenu(): void { this.menuOpen.set(false); }

  @HostListener('document:keydown.escape')
  closeMenuWithEscape(): void {
    if (this.menuOpen()) {
      this.closeMenu();
      this.navToggle()?.nativeElement.focus();
    }
  }

  @HostListener('document:pointerdown', ['$event'])
  closeMenuOutside(event: PointerEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) this.closeMenu();
  }

  @HostListener('focusout', ['$event'])
  closeMenuWhenFocusLeaves(event: FocusEvent): void {
    const nextTarget = event.relatedTarget as Node | null;
    if (this.menuOpen() && (!nextTarget || !this.host.nativeElement.contains(nextTarget))) this.closeMenu();
  }
}
