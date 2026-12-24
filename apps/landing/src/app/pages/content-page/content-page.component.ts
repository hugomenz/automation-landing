import { afterNextRender, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import {
  SectionIndexComponent,
  SectionNavigationItem,
} from '../../components/section-index/section-index.component';
import { legacyHomeDestination, LEGACY_HOME_CASES } from '../../content/legacy-home-cases';
import { getPageByKey } from '../../content/page.registry';
import { PageImage, PageKey } from '../../content/page.types';
import { SeoService } from '../../core/seo.service';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { ContentLinkComponent } from '../../shared/content-link/content-link.component';
import { ServiceFlowComponent } from '../../shared/service-flow/service-flow.component';
import { ContactDialogComponent } from '../../components/contact-dialog/contact-dialog.component';
import { siteConfig } from '../../site.config';

@Component({
  selector: 'app-content-page',
  host: { '(window:hashchange)': 'revealLinkedTest()' },
  standalone: true,
  imports: [
    NgTemplateOutlet, ContactDialogComponent,
    BreadcrumbsComponent,
    ContentLinkComponent,
    ServiceFlowComponent,
    SectionIndexComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-page.component.html',
  styleUrls: ['./content-page.component.css', './case-evidence.css', './mcp-projects.css', './workflow-overview.css', './original-view.css', './platform-band.css', './home-evidence.css'],
})
export class ContentPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  private readonly viewer = viewChild<ElementRef<HTMLDialogElement>>('viewer');
  private readonly changeDetector = inject(ChangeDetectorRef);
  protected readonly openedImage = signal<PageImage | null>(null);

  readonly page = getPageByKey(this.route.snapshot.data['pageKey'] as PageKey);
  readonly legacyHomeCases=LEGACY_HOME_CASES;
  readonly isHome = this.page.path === '/' || this.page.path === '/en/';
  readonly directContact = this.page.key.startsWith('contact-');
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
    if (this.isHome || this.isCases) {
      afterNextRender(() => this.revealLinkedTest());
    }
  }

  // The anchor still opens the original without JS and for modified clicks.
  protected showCapture(event: MouseEvent, image: PageImage): void {
    const dialog = this.viewer()?.nativeElement;
    if (!dialog?.showModal || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return;
    event.preventDefault();
    // The native dialog restores this element synchronously, before the queued close event.
    (event.currentTarget as HTMLElement).focus({ preventScroll: true });
    this.openedImage.set(image);
    this.changeDetector.detectChanges();
    dialog.showModal();
    const viewport = dialog.querySelector<HTMLElement>('.original-scroll')!;
    viewport.scrollTo(0, 0);
    viewport.focus({ preventScroll: true });
  }

  protected dismissCapture(): void {
    // The visitor may already have moved on or opened another image.
    if (!this.viewer()?.nativeElement.open) this.openedImage.set(null);
  }

  // Retain direct links in browsers that leave a fragment inside closed details hidden.
  protected revealLinkedTest(): void {
    if ((!this.isHome && !this.isCases) || !location.hash) return;
    const id=location.hash.slice(1);
    const destination=this.isHome ? legacyHomeDestination(this.page.lang,id) : null;
    if(destination){location.replace(destination);return;}
    const target = document.getElementById(id);
    const disclosure = target?.closest('details') ?? (target?.id === 'power-automate-workflows' ? target.querySelector<HTMLDetailsElement>('[data-designer-archive]') : null);
    if (!target || !disclosure) return;
    disclosure.open = true;
    const focusTarget = target === disclosure || target.id === 'power-automate-workflows' ? disclosure.querySelector('summary') : target;
    focusTarget?.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }
}
