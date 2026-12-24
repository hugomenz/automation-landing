import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  DestroyRef,
  Component,
  computed,
  ElementRef,
  HostListener,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ContactDialogService } from '../../contact-dialog.service';
import { PRIMARY_NAVIGATION, SITE_SUBTITLE } from '../../content/page.helpers';
import { getPageByKey } from '../../content/page.registry';
import type { PageKey } from '../../content/page.types';
import { PageLocaleService } from '../../core/page-locale.service';

const PARENT_SECTION: Partial<Record<PageKey, PageKey>> = {
  'github-copilot-de': 'services-overview-de',
  'github-copilot-en': 'services-overview-en',
  'n8n-consulting-stuttgart': 'services-overview-de',
  'process-automation-de': 'services-overview-de',
  'process-automation-en': 'services-overview-en',
  'e-invoice-de': 'cases-de',
  'e-invoice-en': 'cases-en',
  'mistral-cases-de': 'cases-de',
  'mistral-cases-en': 'cases-en',
  'mcp-projects-de': 'services-overview-de',
  'mcp-projects-en': 'services-overview-en',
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
  private readonly contactDialog = inject(ContactDialogService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly navToggle = viewChild<ElementRef<HTMLButtonElement>>('navToggle');

  readonly menuOpen = signal(false);
  readonly sectionOpen = signal(false);
  private readonly sectionToggle = viewChild<ElementRef<HTMLButtonElement>>('sectionToggle');
  readonly language = this.pageLocale.language;
  readonly languagePath = this.pageLocale.languagePath;
  readonly pagePath = this.pageLocale.pagePath;
  readonly pageKey = this.pageLocale.pageKey;
  readonly sectionKey = computed(() => {
    const key = this.pageKey();
    if (key?.startsWith('workflow-fava-')) return `buchhaltung-${this.language()}`;
    if (key?.startsWith('workflow-')) return `cases-${this.language()}`;
    return key ? PARENT_SECTION[key] ?? key : null;
  });
  readonly home = computed(() => this.pageKey()?.startsWith('home-') ?? false);
  readonly navigation = computed(() => {
    const items = PRIMARY_NAVIGATION[this.language()];
    if (!this.home()) return items;
    return items.filter(item => !item.pageKey.startsWith('buchhaltung-')).map(item =>
      item.pageKey.startsWith('cases-') ? {...item, label: this.language() === 'de' ? 'Beispiele' : 'Examples'} : item);
  });
  readonly sectionMenu = computed(() => {
    const key = this.pageKey();
    if (!key || !/^(home-|cases-|buchhaltung-|workflow-)/.test(key)) return [];
    const page = getPageByKey(key);
    const de = page.lang === 'de';
    const start = { id: 'content', label: key.startsWith('home-') ? (de ? 'Startseite' : 'Home') : (de ? 'Übersicht' : 'Overview') };
    let sections = page.sections.map(section => ({id: section.id, label: section.navigationLabel ?? section.heading}));
    if (key.startsWith('home-')) {
      sections = [{id: de ? 'leistungen' : 'services', label:de ? 'Leistungen' : 'Services'}, { id: 'examples', label: de ? 'Beispiele' : 'Examples' }, { id: de ? 'zusammenarbeit' : 'working-together', label: de ? 'Zusammenarbeit' : 'Working together' }, { id: de ? 'ueber-mich' : 'about-me', label: de ? 'Über mich' : 'About' }];
    } else if (key.startsWith('cases-')) {
      sections = page.hero.sectionLinks!.map(link => ({id: link.href.slice(1), label: link.label.replace(' Workflows', '')}));
    } else if (key.startsWith('buchhaltung-')) {
      sections = [{id:'pruefung',label:de?'Beispiele':'Examples'}, {id:'fragen',label:de?'Freigabe':'Approval'}];
    } else {
      sections = [{id:'workflow',label:'Workflow'}, ...sections.map(section => ({...section,label: ({steps: de?'Ablauf':'Steps', result:de?'Ergebnis':'Result', screenshots:de?'Aufnahmen':'Screenshots'} as Record<string,string>)[section.id] ?? section.label}))];
    }
    return [start, ...sections, {id:'contact',label:de?'Kontakt':'Contact'}];
  });
  readonly activeSection = signal('content');
  readonly activeSectionLabel = computed(() => this.sectionMenu().find(item => item.id === this.activeSection())?.label ?? '');
  private frame = 0;

  constructor() {
    afterNextRender(() => {
      const view = this.document.defaultView!;
      const resize = new ResizeObserver(() => this.queueSectionUpdate());
      resize.observe(this.host.nativeElement);
      view.addEventListener('scroll', this.queueSectionUpdate, { passive: true });
      view.addEventListener('resize', this.queueSectionUpdate);
      view.addEventListener('hashchange', this.queueSectionUpdate);
      this.queueSectionUpdate();
      this.destroyRef.onDestroy(() => {
        resize.disconnect();
        view.removeEventListener('scroll', this.queueSectionUpdate);
        view.removeEventListener('resize', this.queueSectionUpdate);
        view.removeEventListener('hashchange', this.queueSectionUpdate);
        if (this.frame) view.cancelAnimationFrame(this.frame);
      });
    });
  }

  private readonly queueSectionUpdate = () => {
    const view = this.document.defaultView;
    if (!view || this.frame) return;
    this.frame = view.requestAnimationFrame(() => {
      this.frame = 0;
      const offset = this.host.nativeElement.getBoundingClientRect().bottom + 8;
      this.document.documentElement.style.setProperty('--header-offset', Math.ceil(offset) + 'px');
      let active = 'content';
      for (const item of this.sectionMenu()) {
        const section = this.document.getElementById(item.id);
        if (section && section.getBoundingClientRect().top <= offset + 8) active = item.id;
      }
      if (view.scrollY > 0 && view.scrollY + view.innerHeight >= this.document.documentElement.scrollHeight - 2 && this.sectionMenu().length) active = 'contact';
      this.activeSection.set(active);
    });
  };

  toggleSections(): void {
    this.menuOpen.set(false);
    this.sectionOpen.update(open => !open);
  }

  navigateSection(event: MouseEvent, id: string): void {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return;
    event.preventDefault();
    this.closeMenu();
    if (!this.sectionMenu().some(item => item.id === id)) return;
    const target = this.document.getElementById(id);
    const view = this.document.defaultView;
    if (!target || !view) return;
    this.activeSection.set(id);
    if (view.location.hash !== '#' + id) {
      // A real fragment navigation keeps browser Back and reload working.
      view.location.hash = id;
    }
    target.setAttribute('tabindex', '-1');
    target.scrollIntoView({ block: 'start' });
    target.focus({ preventScroll: true });
    this.queueSectionUpdate();
  }

  readonly subtitle = computed(() => SITE_SUBTITLE[this.language()]);
  readonly copy = computed(() =>
    this.language() === 'de'
      ? {
          brandLabel: 'Hugo Martin: Startseite',
          navigationLabel: 'Hauptnavigation',
          menuLabel: this.menuOpen() ? 'Menü schließen' : 'Menü öffnen',
          languageLabel:
            this.languagePath() === '/en/' && this.pageKey() !== 'home-de'
              ? 'English home'
              : 'English version',
          languageText: 'EN',
          homePath: '/',
          cta: 'Kontakt',
        }
      : {
          brandLabel: 'Hugo Martin: English home',
          navigationLabel: 'Primary navigation',
          menuLabel: this.menuOpen() ? 'Close menu' : 'Open menu',
          languageLabel: 'Deutsche Version',
          languageText: 'DE',
          homePath: '/en/',
          cta: 'Contact',
        },
  );

  sectionKeys(event: KeyboardEvent): void {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const target = event.target as HTMLElement;
    const view = this.document.defaultView;
    if (!view) return;
    const focusLink = () => {
      const links = Array.from((this.host.nativeElement as HTMLElement).querySelectorAll<HTMLAnchorElement>('.header-section-menu a'));
      if (!links.length) return;
      const index = links.indexOf(target as HTMLAnchorElement);
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1
        : event.key === 'ArrowDown' ? (index + 1) % links.length : (index < 0 ? links.length - 1 : (index + links.length - 1) % links.length);
      links[next].focus();
    };
    if (!this.sectionOpen()) {
      this.toggleSections();
      view.requestAnimationFrame(focusLink);
    } else focusLink();
  }

  toggleMenu(): void {
    this.sectionOpen.set(false);
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    this.sectionOpen.set(false);
  }

  openContactForm(event: Event): void {
    const clicked = event.currentTarget as HTMLElement;
    const restoreFocusTo = this.menuOpen() && !clicked.classList.contains('quick-contact') ? this.navToggle()?.nativeElement : clicked;
    this.closeMenu();
    this.contactDialog.open(undefined, { restoreFocusTo });
  }

  @HostListener('document:keydown.escape')
  closeMenuWithEscape(): void {
    if (this.sectionOpen()) {
      this.closeMenu();
      this.sectionToggle()?.nativeElement.focus();
    } else if (this.menuOpen()) {
      this.closeMenu();
      this.navToggle()?.nativeElement.focus();
    }
  }

  @HostListener('document:pointerdown', ['$event'])
  closeMenuOutside(event: PointerEvent): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.closeMenu();
    }
  }

  @HostListener('focusout', ['$event'])
  closeMenuWhenFocusLeaves(event: FocusEvent): void {
    const nextTarget = event.relatedTarget as Node | null;
    if ((this.menuOpen() || this.sectionOpen()) && (!nextTarget || !this.host.nativeElement.contains(nextTarget))) {
      this.closeMenu();
    }
  }
}
