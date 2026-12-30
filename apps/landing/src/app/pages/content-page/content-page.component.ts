import { afterNextRender, ChangeDetectionStrategy, ChangeDetectorRef, Component, computed, inject, input, signal, type TemplateRef } from '@angular/core';
import { PlatformStrip } from './platform-strip';
import { serviceAreas } from '../../content/service-areas';
import { CaptureTriggerDirective } from '../../shared/capture-viewer/capture-viewer.component';
import { NgTemplateOutlet } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { legacyHomeDestination, LEGACY_HOME_CASES } from '../../content/legacy-home-cases';
import type { PageDefinition, PageImage, PageSection } from '../../content/page.types';
import { PAGE_PAIRS } from '../../content/page.helpers';
import { favaCard } from '../../content/fava';
import { allCases, CatalogueEntry, filterCases, groupCases, Selection, technologiesOf, technologyIndex } from './catalogue-filters';
import { datevEntries, designerEntries, mistralEntries, specialistEntries } from './catalogue-entries';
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
    PlatformStrip,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './content-page.component.html',
  styleUrls: ['./content-page.component.css', './case-evidence.css', './mcp-projects.css', './workflow-overview.css', './original-view.css', './platform-band.css', './home-evidence.css', './stitch-editorial.css', './stitch-v4.css', './stitch-subpages.css', './stitch-covers.css', './stuttgart.css', './catalogue-filters.css'],
})
export class ContentPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);

  private readonly changeDetector = inject(ChangeDetectorRef);

  readonly page: PageDefinition = this.route.snapshot.data['page'];
  readonly workflowPreview = input<TemplateRef<unknown>>();
  readonly workflowEvidence = input<TemplateRef<{ $implicit: PageSection }>>();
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
  readonly serviceText = serviceAreas(this.page.lang).map(area => [area.summary, area.mobile]);
  readonly categories = [
    { id: 'all', de: 'Alle', en: 'All' },
    { id: 'accounting', de: 'Buchhaltung', en: 'Accounting' },
    { id: 'orders', de: 'Aufträge', en: 'Orders' },
    { id: 'communication', de: 'Kommunikation / KI', en: 'Communication / AI' },
    { id: 'repair', de: 'Reparatur', en: 'Repair' },
    { id: 'property', de: 'Hausverwaltung', en: 'Property management' },
  ] as const;
  readonly selection = signal<Selection>(allCases);
  readonly listView = signal(false);
  readonly filtersOpen = signal(false);
  readonly expanded = signal<readonly string[]>([]);
  private readonly catalogueSource = this.isCatalogue ? this.page.sections.find(s => s.id === 'cases')?.items ?? [] : [];
  private readonly catalogueMake = this.isCatalogue ? this.page.sections.find(s => s.id === 'make-workflows')?.items ?? [] : [];
  private readonly catalogueLexware = this.isCatalogue ? this.page.sections.find(s => s.id === 'lexware-access')?.items ?? [] : [];
  private readonly catalogueTryton = this.isCatalogue ? this.page.sections.find(s => s.id === 'tryton-drafts')?.items ?? [] : [];
  private readonly catalogueWiso = this.isCatalogue ? this.page.sections.find(s => s.id === 'wiso-manual')?.items ?? [] : [];
  private readonly catalogueMistral = this.isCatalogue ? this.page.sections.find(s => s.id === 'mistral-workflows')?.items ?? [] : [];
  private readonly catalogueArchive = this.isCatalogue ? this.page.sections.find(s => s.id === 'power-automate-workflows')?.items ?? [] : [];
  private readonly localTest = this.de ? 'Lokaler Test' : 'Local test';
  readonly catalogue: readonly CatalogueEntry[] = !this.isCatalogue ? [] : [
    { category: 'accounting', platform: 'n8n', evidence: this.de ? 'Archivierter Testlauf' : 'Archived test run', item: this.catalogueSource.find(item => item.id === 'invoice-review')! },
    ...(this.page.sections.find(s => s.id === 'dolibarr')?.items ?? []).map(item => ({
      category: 'orders', platform: 'Dolibarr', item,
      also: item.id === 'dolibarr-partial' ? ['n8n'] : [],
      evidence: this.de ? 'Lokaler API-Test' : 'Local API test',
    })),
    ...(this.page.sections.find(s => s.id === 'workshop')?.items ?? [])
      .map(item => ({ category: 'orders', platform: 'n8n', evidence: this.localTest, item })),
    ...this.catalogueMake.map(item => ({
      category: item.id === 'make-document-review' ? 'accounting' : item.id === 'make-drying' ? 'property' : 'orders',
      platform: 'Make', evidence: this.de ? 'Cloud-Test mit Testdaten' : 'Cloud test with sample data', item,
    })),
    { category: 'accounting', platform: 'Fava', also: ['Beancount'], evidence: this.localTest, item: favaCard(this.page.lang) },
    ...this.catalogueLexware.map(item => ({ category: 'accounting', platform: 'n8n', also: ['Lexware Office'], evidence: this.de ? 'Lesezugriff im Testkonto' : 'Read-only trial account test', item })),
    ...this.catalogueTryton.map(item => ({
      category: 'orders', platform: 'Tryton', also: ['Proteus', 'n8n'],
      evidence: this.de ? 'Lokaler Test per Datei' : 'Local test using a file', item,
    })),
    ...(this.page.sections.find(s => s.id === 'tryton-checks')?.items ?? [])
      .map(item => ({
        category: item.id === 'tryton-approval' ? 'accounting' : 'orders',
        platform: 'Tryton', also: ['Proteus'], evidence: this.localTest, item,
      })),
    ...(this.page.sections.find(s => s.id === 'tryton-invoice-reversal')?.items ?? [])
      .map(item => ({ category: 'accounting', platform: 'Tryton', also: ['Proteus'], evidence: this.localTest, item })),
    ...this.catalogueWiso.map(item => ({ category: 'accounting', platform: 'WISO MeinBüro', evidence: this.de ? 'Manueller Test' : 'Manual test', item })),
    ...(this.page.sections.find(s => s.id === 'service-reports')?.items ?? [])
      .map(item => ({ category: 'orders', platform: 'n8n', evidence: this.localTest, item })),
    ...(this.page.sections.find(s => s.id === 'trade-fair')?.items ?? [])
      .map(item => ({ category: 'orders', platform: 'n8n', evidence: this.localTest, item })),
    ...(this.page.sections.find(s => s.id === 'property-management')?.items ?? [])
      .map(item => ({ category: 'property', platform: 'n8n', evidence: this.localTest, item })),
    { category: 'repair', platform: 'n8n', evidence: this.localTest, item: this.catalogueSource.find(item => item.id === 'retry-repair')! },
    { category: 'communication', platform: 'n8n', also: ['Telegram'], evidence: this.de ? 'Isolierter Testeingang' : 'Isolated test intake', item: { ...this.catalogueSource.find(x=>x.id==='receipt-journal')!, title: this.de ? 'Belegfoto über Telegram-Testbot empfangen' : 'Receive a receipt photo through a Telegram test bot' } },
    ...this.catalogueSource.filter(x=>!['invoice-review','retry-repair','receipt-journal'].includes(x.id!)).map(item=>({
      category: (item.id==='webhook-replay' || item.id==='kit-check') ? 'orders' : item.id==='invoice-mail' ? 'communication' : 'accounting',
      platform: 'n8n', item,
      ...(item.id === 'invoice-mail'
        ? { also: ['Gmail'], evidence: this.de ? 'Testpostfach' : 'Test inbox' }
        : { evidence: item.id === 'kit-check' ? this.localTest : (this.de ? 'Archivierter Testlauf' : 'Archived test run') }),
    })),
    ...mistralEntries(this.catalogueMistral, this.page.lang),
    ...designerEntries(this.catalogueArchive, this.page.lang),
    ...specialistEntries(this.page.lang),
    ...datevEntries(this.page.lang),
  ];
  categoryLabel(id: string): string {
    const category = this.categories.find(x=>x.id===id);
    return category ? (this.de ? category.de : category.en) : '';
  }
  readonly technologies = technologyIndex(this.catalogue);
  readonly results = computed(() => filterCases(this.catalogue, this.selection()));
  readonly unfiltered = computed(() => this.selection().technology === 'all' && this.selection().task === 'all');
  readonly grouped = computed(() => this.unfiltered() && !this.listView());
  readonly groups = groupCases(this.catalogue);
  readonly activeFilters = computed(() => {
    const { task, technology } = this.selection();
    return [
      { key: 'technology', label: technology === 'all' ? '' : technology },
      { key: 'task', label: task === 'all' ? '' : this.categoryLabel(task) },
    ].filter(filter => filter.label);
  });
  readonly technologiesOf = technologiesOf;

  protected context(entry: CatalogueEntry): string {
    const tools = entry.platform === 'n8n' && entry.also?.length
      ? entry.also.join(' · ') + (this.de ? ' mit n8n' : ' with n8n')
      : technologiesOf(entry).join(' · ');
    return tools + ' · ' + (entry.evidence || this.categoryLabel(entry.category));
  }

  isSupportingSection(id: string): boolean {
    if (this.isInvoiceDetail) return id !== 'steps';
    if (this.isCommercial) return ['werkzeuge','tools','lieferumfang','deliverables','n8n-repair-test'].includes(id);
    if (this.isAngular) return ['designsysteme','design-systems','weiterbildung','training','start','getting-started'].includes(id);
    if (this.isMistralCases) return id === 'platform';
    if (this.page.key.startsWith('about-')) return ['zusammenarbeit','working-together'].includes(id);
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
  // A featured node may point at the same file as a result. Show the original
  // once and keep a direct zoom action at the node.
  private readonly overview = this.page.workflowOverview;
  private readonly resultCaptures = this.overview ? this.page.sections.find(s => s.id === 'result')?.captures : undefined;
  readonly resultImages = new Set(this.resultCaptures?.map(c => c.src));
  // Studio uses a real output as its overview. Keep its specific caption there.
  readonly leadCapture = this.resultCaptures?.find(c => this.overview && 'image' in this.overview && this.overview.image.src === c.src);
  readonly remainingCaptures = this.leadCapture && this.resultCaptures?.filter(c => c !== this.leadCapture);
  readonly hasScreenshots = this.page.sections.some((section) => section.id === 'screenshots');
  readonly portrait = siteConfig.founder;

  constructor() {
    this.seo.applyPage(this.page);
    afterNextRender(() => {
      const saved = history.state;
      // A direct fragment selects a group. Back from a case returns to the exact row instead.
      const returning = saved?.menzReturn &&
        (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'back_forward';
      if (this.isCatalogue && (!location.hash || returning)) {
        const task = this.categories.find(item => item.id === saved?.menzCatalogueFilter)?.id ?? 'all';
        const technology = this.technologies.find(name => name === saved?.menzTechnology) ?? 'all';
        this.selection.set({ task, technology });
        this.listView.set(saved?.menzList === true);
        this.filtersOpen.set(saved?.menzTasksOpen === true);
        if (Array.isArray(saved?.menzGroups)) {
          this.expanded.set(this.groups.map(group => group.name).filter(name => saved.menzGroups.includes(name)));
        }
        if (saved?.menzReturn) {
          this.changeDetector.detectChanges();
          const position = saved.menzReturn;
          const link = document.getElementById(position.id)?.querySelector('a');
          if (link?.getClientRects().length) {
            this.restoreCase(link, position);
            return;
          }
          // A history entry may refer to an example no longer listed.
          this.saveIndex();
        }
      }
      this.revealLinkedTest();
    });
  }

  protected applyFilters(change: Partial<Selection> = allCases): void {
    this.selection.update(value => ({ ...value, ...change }));
    this.saveIndex();
  }

  protected showDirectory(list: boolean): void {
    this.listView.set(list);
    this.selection.set(allCases);
    this.filtersOpen.set(false);
    this.saveIndex();
  }

  protected toggleGroup(name: string): void {
    this.expanded.update(groups => groups.includes(name) ? groups.filter(t => t !== name) : [...groups, name]);
    this.saveIndex();
  }

  protected saveIndex(id?: string, link?: HTMLAnchorElement): void {
    const { task, technology } = this.selection();
    history.replaceState({
      ...history.state, menzCatalogueFilter: task, menzTechnology: technology,
      menzList: this.listView(), menzGroups: this.expanded(), menzTasksOpen: this.filtersOpen(),
      menzReturn: id ? { id, top: window.scrollY, offset: link?.getBoundingClientRect().top } : null,
    }, '', location.pathname + location.search + (id ? location.hash : ''));
  }

  private restoreCase(link: HTMLAnchorElement, position: { top: number; offset?: number }): void {
    const restorePosition = () => {
      // Row heights can change when the catalogue's web font replaces its fallback.
      const row = link.getBoundingClientRect();
      const top = position.offset === undefined ? position.top : window.scrollY + row.top - position.offset;
      window.scrollTo({ top, behavior: 'instant' });
      const { top: visibleTop, bottom } = link.getBoundingClientRect();
      const headerBottom = document.querySelector('app-header')?.getBoundingClientRect().bottom ?? 0;
      if (visibleTop >= window.innerHeight || bottom <= headerBottom) {
        link.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      }
    };

    restorePosition();
    link.focus({ preventScroll: true });
    if (document.fonts.status === 'loaded') return;

    const cancellation = new AbortController();
    const cancel = () => cancellation.abort();
    for (const event of ['pointerdown', 'keydown', 'wheel', 'touchmove', 'pagehide']) {
      window.addEventListener(event, cancel, { capture: true, passive: true, signal: cancellation.signal });
    }
    const entry = location.href;
    void document.fonts.ready.then(() => {
      const stillReturning = !cancellation.signal.aborted && location.href === entry
        && link.isConnected && document.activeElement === link;
      cancel();
      if (stillReturning) restorePosition();
    });
  }

  protected revealPill(event: FocusEvent): void {
    // Browsers can leave a partially visible button clipped when tabbing backwards.
    const button = event.target;
    if (button instanceof HTMLButtonElement && button.matches(':focus-visible')) {
      button.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'instant' });
    }
  }

  protected closeFilters(): void {
    if (!this.filtersOpen()) return;
    this.filtersOpen.set(false);
    this.saveIndex();
    document.getElementById('task')?.focus();
  }

  protected removeFilter(key: string): void {
    this.applyFilters(key === 'technology' ? { technology: 'all' } : { task: 'all' });
    document.getElementById('task')?.focus();
  }

  protected resetIndex(): void {
    this.applyFilters();
    document.getElementById('task')?.focus();
  }

  protected clearTask(): void {
    this.applyFilters({ task: 'all' });
    document.getElementById('cases')?.focus();
  }

  // Retain direct links in browsers that leave a fragment inside closed details hidden.
  protected revealLinkedTest(): void {
    if (!location.hash) return;
    const id=location.hash.slice(1);
    if (this.isCatalogue) {
      this.selection.set(allCases);
      this.listView.set(false);
      this.filtersOpen.set(false);
      const group = this.groups.find(g => g.rows.some(row => row.item.id === id)
        || (id === 'power-automate-workflows' && g.name === 'Power Automate')
        || (id === 'mistral-workflows' && g.name === 'Mistral'));
      this.expanded.set(group ? [group.name] : []);
      this.changeDetector.detectChanges();
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    }
    const destination=this.isHome ? legacyHomeDestination(this.page.lang,id) : null;
    if(destination){location.replace(destination);return;}
    const target = document.getElementById(id);
    const disclosure = target?.closest('details') ?? target?.querySelector<HTMLDetailsElement>(':scope > .container > details.supporting-details');
    if (!target || !disclosure) return;
    let ancestor: HTMLDetailsElement | null = disclosure;
    while (ancestor) { ancestor.open = true; ancestor = ancestor.parentElement?.closest('details') ?? null; }
    const focusTarget = target === disclosure ? disclosure.querySelector('summary') : target;
    focusTarget?.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  }
}
