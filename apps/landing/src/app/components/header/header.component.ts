import { DOCUMENT } from '@angular/common';
import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  HostListener,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { PAGE_PAIRS, PRIMARY_NAVIGATION } from '../../content/page.helpers';
import { PAGE_BY_KEY } from '../../content/page.registry';
import { PageLocaleService } from '../../core/page-locale.service';

type ThemePreference = 'system' | 'light' | 'dark';

@Component({
  selector: 'app-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  private readonly document = inject(DOCUMENT);
  private readonly pageLocale = inject(PageLocaleService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly navToggle = viewChild<ElementRef<HTMLButtonElement>>('navToggle');

  readonly menuOpen = signal(false);
  readonly theme = signal<ThemePreference | null>(null);
  readonly language = this.pageLocale.language;
  readonly languagePath = this.pageLocale.languagePath;
  readonly navigation = computed(() => PRIMARY_NAVIGATION[this.language()]);
  readonly currentPath = computed(() => {
    const key = this.pageLocale.pageKey();
    return key ? PAGE_BY_KEY.get(key)?.path : undefined;
  });

  readonly copy = computed(() =>
    this.language() === 'de'
      ? {
          brandLabel: 'Hugo Martin, Startseite',
          navigationLabel: 'Hauptnavigation',
          menu: 'Menü',
          theme: 'Darstellung',
          system: 'System',
          light: 'Hell',
          dark: 'Dunkel',
          languageLabel: this.languagePath() === '/en/' && this.currentPath() !== '/'
            ? 'EN, English home'
            : 'EN, English version',
          languageText: 'EN',
          homePath: PAGE_PAIRS.home[0],
          contactPath: PAGE_PAIRS.contact[0],
          contact: 'Kontakt',
        }
      : {
          brandLabel: 'Hugo Martin, English home',
          navigationLabel: 'Primary navigation',
          menu: 'Menu',
          theme: 'Theme',
          system: 'System',
          light: 'Light',
          dark: 'Dark',
          languageLabel: 'DE, Deutsche Version',
          languageText: 'DE',
          homePath: PAGE_PAIRS.home[1],
          contactPath: PAGE_PAIRS.contact[1],
          contact: 'Contact',
        },
  );

  constructor() {
    afterNextRender(() => {
      const theme = this.document.documentElement.getAttribute('data-theme');
      this.theme.set(theme === 'light' || theme === 'dark' ? theme : 'system');
    });
  }

  setTheme(value: string): void {
    if (value !== 'system' && value !== 'light' && value !== 'dark') return;

    const root = this.document.documentElement;
    if (value === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', value);
    this.theme.set(value);

    try {
      const storage = this.document.defaultView?.localStorage;
      if (value === 'system') storage?.removeItem('site-theme');
      else storage?.setItem('site-theme', value);
    } catch {
      // The current page can still apply the selected theme.
    }
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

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
    if (this.menuOpen() && !this.host.nativeElement.contains(event.relatedTarget as Node | null)) {
      this.closeMenu();
    }
  }
}
