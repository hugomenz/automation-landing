import { DOCUMENT } from '@angular/common';
import {
  AfterViewInit,
  DestroyRef,
  ElementRef,
  HostListener,
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  OnDestroy,
  signal,
  viewChild,
} from '@angular/core';
import type { PageLanguage, PagePath } from '../../content/page.types';

export interface SectionNavigationItem {
  readonly href: `#${string}`;
  readonly label: string;
}

@Component({
  selector: 'app-section-index',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './section-index.component.html',
  styleUrl: './section-index.component.css',
})
export class SectionIndexComponent implements AfterViewInit, OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  readonly items = input.required<readonly SectionNavigationItem[]>();
  readonly language = input.required<PageLanguage>();
  readonly pagePath = input.required<PagePath>();
  readonly activeHref = signal<`#${string}`>('#contact');
  private readonly disclosure = viewChild<ElementRef<HTMLDetailsElement>>('disclosure');
  private observer: IntersectionObserver | null = null;
  ngAfterViewInit(): void {
    const view = this.document.defaultView;
    if (!view) {
      return;
    }

    const requestedSection = this.items().find((item) => item.href === view.location.hash);
    this.activeHref.set(requestedSection?.href ?? this.items()[0]?.href ?? '#contact');

    const onHashChange = (): void => {
      const current = this.items().find((item) => item.href === view.location.hash);
      if (current) this.activeHref.set(current.href);
    };
    view.addEventListener('hashchange', onHashChange);
    this.destroyRef.onDestroy(() => view.removeEventListener('hashchange', onHashChange));

    if (typeof view.IntersectionObserver === 'undefined') {
      return;
    }

    const sections = this.items()
      .map((item) => this.document.querySelector<HTMLElement>(item.href))
      .filter((section): section is HTMLElement => section !== null);

    this.observer = new view.IntersectionObserver(
      (entries) => {
        const activeEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              Math.abs(left.boundingClientRect.top) - Math.abs(right.boundingClientRect.top),
          )[0];

        if (activeEntry) {
          this.activeHref.set(`#${activeEntry.target.id}`);
        }
      },
      {
        rootMargin: '-18% 0px -68% 0px',
        threshold: [0, 0.25, 0.6],
      },
    );

    for (const section of sections) {
      this.observer.observe(section);
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  @HostListener('document:pointerdown', ['$event.target'])
  @HostListener('focusout', ['$event.relatedTarget'])
  closeIfOutside(next: EventTarget | null): void {
    const menu = this.disclosure()?.nativeElement;
    if (menu?.open && next instanceof Node && !menu.contains(next)) menu.open = false;
  }

  jumpToSection(event: MouseEvent, href: `#${string}`): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = this.document.getElementById(href.slice(1));
    const view = this.document.defaultView;
    if (!target || !view) return;

    event.preventDefault();
    const menu = this.disclosure()?.nativeElement;
    if (menu) menu.open = false;
    this.activeHref.set(href);
    view.history.replaceState(view.history.state, '', `${this.pagePath()}${view.location.search}${href}`);
    target.tabIndex = -1;
    target.focus({ preventScroll: true });
    target.scrollIntoView();
  }
}
