import { afterNextRender, ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { CaptureTriggerDirective } from '../../shared/capture-viewer/capture-viewer.component';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { legacyHomeDestination, LEGACY_HOME_CASES } from '../../content/legacy-home-cases';
import { getPageByKey } from '../../content/page.registry';
import { PageImage, PageKey, SectionItem } from '../../content/page.types';
import { PAGE_PAIRS } from '../../content/page.helpers';
import { dolibarrCard } from '../../content/dolibarr';
import { favaCard } from '../../content/fava';
import { studioInvoiceCard } from '../../content/case-gallery';
import { n8nCaptures } from '../../content/workflow-captures';
import { SeoService } from '../../core/seo.service';
import { BreadcrumbsComponent } from '../../shared/breadcrumbs/breadcrumbs.component';
import { ContentLinkComponent } from '../../shared/content-link/content-link.component';
import { ServiceFlowComponent } from '../../shared/service-flow/service-flow.component';
import { ContactDialogComponent } from '../../components/contact-dialog/contact-dialog.component';
import { siteConfig } from '../../site.config';
import { EditorialPageComponent } from '../editorial-page/editorial-page.component';

@Component({
  selector: 'app-content-page',
  host: { '(window:hashchange)': 'revealLinkedTest()' },
  standalone: true,
  imports: [
    NgTemplateOutlet, ContactDialogComponent, EditorialPageComponent, CaptureTriggerDirective,
    BreadcrumbsComponent,
    ContentLinkComponent,
    ServiceFlowComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-page.component.html',
  styleUrls: ['./content-page.component.css', './case-evidence.css', './mcp-projects.css', './workflow-overview.css', './original-view.css', './platform-band.css', './home-evidence.css', './stitch-editorial.css', './stitch-v4.css', './stitch-subpages.css', './stitch-covers.css', './stuttgart.css'],
})
export class ContentPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  private readonly changeDetector = inject(ChangeDetectorRef);

  readonly page = getPageByKey(this.route.snapshot.data['pageKey'] as PageKey);
  readonly de = this.page.lang === 'de';
  readonly langIndex = this.de ? 0 : 1;
  readonly pairs = PAGE_PAIRS;
  readonly isInvoiceDetail = this.page.key.startsWith('workflow-invoice-review-');
  readonly invoiceBranch: PageImage = {
    src: '/workflow-evidence/n8n-invoice-review-nodes.png', width: 332, height: 150,
    alt: this.de ? 'Originalausschnitt: Kreditorenprüfung, Entscheidung zum Textvorschlag und Prüfkarte mit KI-Entwurf.' : 'Original excerpt: supplier check, draft decision and review card with AI draft.',
  };
  readonly accountingTasks = this.de ? [
    ['Belege erfassen','Eingänge sammeln, Pflichtfelder strukturieren.'],
    ['Rechnung prüfen','Beträge gegen Bestellung abgleichen, Dubletten stoppen.'],
    ['Freigabe','Abweichungen mit Rückfrage-Entwurf vorlegen.'],
    ['Buchung / Storno im Testsystem','Nachvollziehbare Testläufe mit Gegenbuchung.'],
    ['E-Rechnung (XRechnung)','Strukturierte Felder aus UBL-Belegen auslesen.'],
  ] : [
    ['Capture documents','Collect incoming documents and structure required fields.'],
    ['Check invoices','Compare amounts to orders and flag duplicates.'],
    ['Approval','Present discrepancies with a draft question for review.'],
    ['Posting / reversal in a test system','Traceable tests with offsetting entries.'],
    ['E-invoice (XRechnung)','Read structured fields from UBL documents.'],
  ];

  readonly isCatalogue = this.page.key === 'cases-de' || this.page.key === 'cases-en';
  readonly isAngular = this.page.key.startsWith('angular-development-');
  readonly isCommercial = this.page.key.startsWith('process-automation-');
  readonly isServices = this.page.key.startsWith('services-overview-');
  readonly serviceText = this.de ? [
    ['Bestellungen ins ERP übertragen.', 'Auftrag ins ERP'],
    ['Doppelte Rechnungen erkennen.', 'Belege'],
    ['Anfragen sortieren und Antworten entwerfen.', 'Antwortentwurf'],
    ['Interne Formulare weiterentwickeln.', 'Webanwendungen'],
    ['Bestellabläufe im Browser testen.', 'Bestelltests'],
  ] : [
    ['Transfer orders to your ERP.', 'Order entry'],
    ['Flag potential duplicate invoices.', 'Documents'],
    ['Sort requests and draft replies.', 'Draft replies'],
    ['Improve internal forms and tools.', 'Web applications'],
    ['Test order entry in the browser.', 'Order entry tests'],
  ];
  readonly categories = [
    { id: 'all', de: 'Alle', en: 'All' },
    { id: 'accounting', de: 'Buchhaltung', en: 'Accounting' },
    { id: 'orders', de: 'Aufträge', en: 'Orders' },
    { id: 'communication', de: 'Kommunikation / KI', en: 'Communication / AI' },
    { id: 'repair', de: 'Reparatur', en: 'Repair' },
    { id: 'software', de: 'QA', en: 'QA' },
    { id: 'property', de: 'Hausverwaltung', en: 'Property management' },
  ] as const;
  readonly catalogueFilter = signal('all');
  readonly catalogueExpanded = signal(false);
  private readonly catalogueSource = this.isCatalogue ? this.page.sections.find(s => s.id === 'cases')?.items ?? [] : [];
  private readonly catalogueMake = this.isCatalogue ? this.page.sections.find(s => s.id === 'make-workflows')?.items ?? [] : [];
  private readonly catalogueLexware = this.isCatalogue ? this.page.sections.find(s => s.id === 'lexware-access')?.items ?? [] : [];
  private readonly catalogueTryton = this.isCatalogue ? this.page.sections.find(s => s.id === 'tryton-drafts')?.items ?? [] : [];
  private readonly catalogueWiso = this.isCatalogue ? this.page.sections.find(s => s.id === 'wiso-manual')?.items ?? [] : [];
  private readonly catalogueMistral = this.isCatalogue ? this.page.sections.find(s => s.id === 'mistral-workflows')?.items ?? [] : [];
  readonly catalogueArchive = this.isCatalogue ? this.page.sections.find(s => s.id === 'power-automate-workflows')?.items ?? [] : [];
  readonly catalogueFeatured = !this.isCatalogue ? [] : [
    { category: 'accounting', platform: 'n8n', item: { ...this.catalogueSource.find(x=>x.id==='invoice-review')!,
      previewResult: this.de ? '+15 € Abweichung · nicht gebucht' : '+15 € discrepancy · not posted',
      body: this.de ? 'Eingangsrechnung (610 €) gegen Bestellung (595 €) prüfen und vor der Buchung zur menschlichen Freigabe stoppen.' : 'Match an incoming invoice (610 €) to the order (595 €) and stop for human approval before posting.' } },
    { category: 'orders', platform: 'Dolibarr', item: { ...dolibarrCard(this.page.lang), previewArea: undefined,
      previewResult: this.de ? '2 Übermittlungen · 1 Entwurf' : '2 submissions · 1 draft' } },
  ];
  readonly catalogueRest = !this.isCatalogue ? [] : [
    ...(this.page.sections.find(s => s.id === 'workshop')?.items ?? [])
      .map(item => ({ category: 'orders', platform: 'n8n', item })),
    ...this.catalogueMake.map(item => ({ category: item.id === 'make-order-review' ? 'orders' : 'accounting', platform: 'Make', item })),
    ...this.catalogueLexware.map(item => ({ category: 'accounting', platform: 'Lexware Office · n8n', item })),
    { category: 'accounting', platform: 'Fava / Beancount', item: favaCard(this.page.lang) },
    ...this.catalogueTryton.map(item => ({ category: 'orders', platform: 'Tryton · Proteus', item })),
    ...this.catalogueWiso.map(item => ({ category: 'accounting', platform: 'WISO MeinBüro', item })),
    ...(this.page.sections.find(s => s.id === 'service-reports')?.items ?? [])
      .map(item => ({ category: 'orders', platform: 'n8n', item })),
    ...(this.page.sections.find(s => s.id === 'trade-fair')?.items ?? [])
      .map(item => ({ category: 'orders', platform: 'n8n', item })),
    ...(this.page.sections.find(s => s.id === 'property-management')?.items ?? [])
      .map(item => ({ category: 'property', platform: 'n8n', item })),
    { category: 'repair', platform: 'n8n', item: { ...this.catalogueSource.find(x=>x.id==='retry-repair')!, preview: n8nCaptures('retry-repair', this.page.lang)[3] } },
    { category: 'communication', platform: 'Telegram · ' + (this.de ? 'Testeingang isoliert' : 'isolated test intake'), item: { ...this.catalogueSource.find(x=>x.id==='receipt-journal')!, title: this.de ? 'Belegfoto über Telegram-Testbot empfangen' : 'Receive a receipt photo through a Telegram test bot', body: this.de ? 'Isolierter Telegram-Eingangstest; Journalprüfung separat dokumentiert.' : 'Isolated Telegram intake test; journal checks documented separately.', preview: n8nCaptures('receipt-journal', this.page.lang)[2] } },
    { category: 'communication', platform: 'Mistral Studio · ' + (this.de ? 'manueller UI-Test' : 'manual UI test'), item: studioInvoiceCard(this.page.lang) },
    ...this.catalogueSource.filter(x=>!['invoice-review','retry-repair','receipt-journal'].includes(x.id!)).map(item=>({
      category: (item.id==='webhook-replay' || item.id==='kit-check') ? 'orders' : item.id==='invoice-mail' ? 'communication' : 'accounting',
      platform: 'n8n', item,
    })),
    ...this.catalogueMistral.map(item=>({ category: 'communication', platform: 'Mistral Studio · ' + (this.de ? 'manueller UI-Test' : 'manual UI test'), item })),
    { category: 'software', platform: 'Angular / Playwright', item: {
      id: 'qa-own-site', title: this.de ? 'Webanwendungen reproduzierbar prüfen' : 'Test web applications reproducibly',
      body: this.de ? 'MENZ-Website, PR42: 81 Tests und 16 Sprach- und Bildschirmbreitenprüfungen. Kein Kundenprojekt.' : 'MENZ website, PR42: 81 tests and 16 language and viewport checks. Not a client project.',
      preview: undefined, link: { label: this.de ? 'QA-Nachweis ansehen' : 'See QA evidence', href: PAGE_PAIRS.angular[this.langIndex] + '#navigation-qa' } } as SectionItem },
  ];
  categoryLabel(id: string): string {
    const category = this.categories.find(x=>x.id===id);
    return category ? (this.de ? category.de : category.en) : '';
  }
  matchesCategory(category: string): boolean {
    return this.catalogueFilter() === 'all' || this.catalogueFilter() === category;
  }

  isSupportingSection(id: string): boolean {
    if (this.isInvoiceDetail) return id !== 'steps';
    if (this.isCommercial) return ['werkzeuge','tools','lieferumfang','deliverables','n8n-repair-test'].includes(id);
    if (this.isAngular) return ['designsysteme','design-systems','weiterbildung','training','start','getting-started'].includes(id);
    if (this.isMistralCases) return id === 'platform';
    if (this.isServices || this.page.key.startsWith('about-')) return ['zusammenarbeit','working-together'].includes(id);
    return false;
  }

  isEditorialArtwork(src: string | undefined): boolean { return !!src && /^\/case-evidence\/(?:cover-|mistral-|power-automate-).*\.webp$/.test(src); }

  readonly legacyHomeCases=LEGACY_HOME_CASES;
  readonly isHome = this.page.path === '/' || this.page.path === '/en/';
  readonly directContact = this.page.key.startsWith('contact-');
  readonly isMistralCases = this.page.key.startsWith('mistral-cases-');
  readonly isAccounting = this.page.key.startsWith('buchhaltung-');
  readonly isCases = this.isAccounting || this.page.key.startsWith('cases-') || this.isMistralCases;
  readonly isMcp = this.page.key === 'mcp-projects-de' || this.page.key === 'mcp-projects-en';
  readonly hasScreenshots = this.page.sections.some((section) => section.id === 'screenshots');
  readonly portrait = siteConfig.founder;

  constructor() {
    this.seo.applyPage(this.page);
    afterNextRender(() => {
      if (this.isCatalogue && !location.hash) {
        const saved = history.state?.menzCatalogueFilter;
        const category = this.categories.find(item => item.id === saved);
        if (category) this.catalogueFilter.set(category.id);
      }
      this.revealLinkedTest();
    });
  }

  protected selectCategory(category: string): void {
    this.catalogueFilter.set(category);
    // Keep the selection on this history entry only, including Angular's state.
    // Once the visitor filters, an older case fragment must not override it on Back.
    history.replaceState(
      { ...history.state, menzCatalogueFilter: category },
      '',
      location.pathname + location.search,
    );
  }

  // Retain direct links in browsers that leave a fragment inside closed details hidden.
  protected revealLinkedTest(): void {
    if (!location.hash) return;
    const id=location.hash.slice(1);
    if (this.isCatalogue) { this.catalogueFilter.set("all"); this.catalogueExpanded.set(true); this.changeDetector.detectChanges(); }
    const destination=this.isHome ? legacyHomeDestination(this.page.lang,id) : null;
    if(destination){location.replace(destination);return;}
    const target = document.getElementById(id);
    const disclosure = target?.closest('details') ?? target?.querySelector<HTMLDetailsElement>(':scope > .container > details.supporting-details') ?? (target?.id === 'power-automate-workflows' ? target.querySelector<HTMLDetailsElement>('[data-designer-archive]') : null);
    if (!target || !disclosure) return;
    let ancestor: HTMLDetailsElement | null = disclosure;
    while (ancestor) { ancestor.open = true; ancestor = ancestor.parentElement?.closest('details') ?? null; }
    const focusTarget = target === disclosure || target.id === 'power-automate-workflows' ? disclosure.querySelector('summary') : target;
    focusTarget?.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }
}
