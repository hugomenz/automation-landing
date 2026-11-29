import {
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
  private readonly navToggle = viewChild<ElementRef<HTMLButtonElement>>('navToggle');

  readonly menuOpen = signal(false);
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
          languageLabel: 'DE, Deutsche Version',
          languageText: 'DE',
          homePath: PAGE_PAIRS.home[1],
          contactPath: PAGE_PAIRS.contact[1],
          contact: 'Contact',
        },
  );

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
