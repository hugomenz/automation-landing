import { afterNextRender, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  SectionIndexComponent,
  SectionNavigationItem,
} from '../../components/section-index/section-index.component';
import { getPageByKey } from '../../content/page.registry';
import { PageImage, PageKey } from '../../content/page.types';
import { SeoService } from '../../core/seo.service';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { ContentLinkComponent } from '../../shared/content-link/content-link.component';
import { ServiceFlowComponent } from '../../shared/service-flow/service-flow.component';
import { siteConfig } from '../../site.config';

@Component({
  selector: 'app-content-page',
  host: { '(window:hashchange)': 'revealLinkedTest()' },
  standalone: true,
  imports: [
    NgTemplateOutlet,
    BreadcrumbsComponent,
    ContentLinkComponent,
    ServiceFlowComponent,
    SectionIndexComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-page.component.html',
  styleUrls: ['./content-page.component.css', './case-evidence.css', './mcp-projects.css', './workflow-overview.css', './original-view.css', './platform-band.css'],
})
export class ContentPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  private readonly viewer = viewChild<ElementRef<HTMLDialogElement>>('viewer');
  private readonly changeDetector = inject(ChangeDetectorRef);
  private imageTrigger?: HTMLElement;
  protected readonly openedImage = signal<PageImage | null>(null);
  protected readonly selectedProof = signal(0);

  readonly page = getPageByKey(this.route.snapshot.data['pageKey'] as PageKey);
  readonly isHome = this.page.path === '/' || this.page.path === '/en/';
  readonly isMistralCases = this.page.key.startsWith('mistral-cases-');
  readonly isAccounting = this.page.key.startsWith('buchhaltung-');
  readonly isCases = this.isAccounting || this.page.key.startsWith('cases-') || this.isMistralCases;
  readonly isMcp = this.page.key === 'mcp-projects-de' || this.page.key === 'mcp-projects-en';
  readonly hasScreenshots = this.page.sections.some((section) => section.id === 'screenshots');
  readonly portrait = siteConfig.founder;
  readonly sectionNavigation: readonly SectionNavigationItem[] = [
    ...this.page.sections.map((section) => ({
      href: `#${section.id}` as const,
      label: section.navigationLabel ?? section.eyebrow ?? section.heading,
    })),
    ...(this.page.faq
      ? [
          {
            href: `#${this.page.faq.id}` as const,
            label: this.page.faq.eyebrow ?? this.page.faq.heading,
          },
        ]
      : []),
    {
      href: '#contact',
      label:
        this.page.finalCta.eyebrow ??
        (this.page.lang === 'de' ? 'Nächster Schritt' : 'Next step'),
    },
  ];

  constructor() {
    this.seo.applyPage(this.page);
    if (this.isHome || this.isAccounting) {
      afterNextRender(() => this.revealLinkedTest());
    }
  }

  protected cropPosition([x, y]: readonly [number, number]) {
    return `${x}% ${y}%`;
  }

  // The anchor still opens the original without JS and for modified clicks.
  protected showCapture(event: MouseEvent, image: PageImage, position = '50% 0%'): void {
    const dialog = this.viewer()?.nativeElement;
    if (!dialog?.showModal || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return;
    event.preventDefault();
    this.imageTrigger = event.currentTarget as HTMLElement;
    this.openedImage.set(image);
    this.changeDetector.detectChanges();
    dialog.showModal();
    const viewport = dialog.querySelector<HTMLElement>('.original-scroll')!;
    const [x, y] = position.split(' ').map(value => parseFloat(value) / 100);
    viewport.scrollLeft = x * (viewport.scrollWidth - viewport.clientWidth);
    viewport.scrollTop = y * (viewport.scrollHeight - viewport.clientHeight);
    viewport.focus({ preventScroll: true });
  }

  protected dismissCapture(): void {
    this.openedImage.set(null);
    this.imageTrigger?.focus({ preventScroll: true });
    this.imageTrigger = undefined;
  }

  // Retain direct links in browsers that leave a fragment inside closed details hidden.
  protected revealLinkedTest(): void {
    if ((!this.isHome && !this.isAccounting) || !location.hash) return;
    const target = document.getElementById(location.hash.slice(1));
    const disclosure = target?.closest('details');
    if (!target || !disclosure) return;
    disclosure.open = true;
    const focusTarget = target === disclosure ? disclosure.querySelector('summary') : target;
    focusTarget?.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }
}
