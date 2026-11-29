import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { FOOTER_GROUPS } from './components/site-footer/site-footer.component';
import { PAGE_REGISTRY } from './content/page.registry';
import { PRIMARY_NAVIGATION } from './content/page.helpers';

const angularJson = JSON.parse(
  readFileSync(new URL('../../angular.json', import.meta.url), 'utf8'),
) as {
  projects: {
    landing: {
      architect: {
        build: {
          options: {
            outputPath: string;
            outputMode: string;
            browser: string;
            server: string;
            polyfills: readonly string[];
          };
        };
      };
    };
  };
};
const packageJson = JSON.parse(
  readFileSync(new URL('../../package.json', import.meta.url), 'utf8'),
) as {
  scripts: Record<string, string>;
  dependencies: Record<string, string | undefined>;
};
const appConfig = readFileSync(new URL('./app.config.ts', import.meta.url), 'utf8');
const serverConfig = readFileSync(
  new URL('./app.config.server.ts', import.meta.url),
  'utf8',
);
const browserRoutes = readFileSync(new URL('./app.routes.ts', import.meta.url), 'utf8');
const serverRoutes = readFileSync(new URL('./app.routes.server.ts', import.meta.url), 'utf8');
const appComponent = readFileSync(new URL('./app.component.ts', import.meta.url), 'utf8');
const appTemplate = readFileSync(new URL('./app.component.html', import.meta.url), 'utf8');
const globalStyles = readFileSync(new URL('../styles.css', import.meta.url), 'utf8');
const contactDialog = readFileSync(
  new URL('./components/contact-dialog/contact-dialog.component.ts', import.meta.url),
  'utf8',
);
const contactTemplate = readFileSync(
  new URL('./components/contact-dialog/contact-dialog.component.html', import.meta.url),
  'utf8',
);
const contactConfig = readFileSync(new URL('./contact-form.config.ts', import.meta.url), 'utf8');
const rateLimiter = readFileSync(
  new URL('./contact-form-rate-limiter.service.ts', import.meta.url),
  'utf8',
);
const contentPage = readFileSync(
  new URL('./pages/content-page/content-page.component.ts', import.meta.url),
  'utf8',
);
const contentPageTemplate = readFileSync(
  new URL('./pages/content-page/content-page.component.html', import.meta.url),
  'utf8',
);
const sectionIndex = readFileSync(
  new URL('./components/section-index/section-index.component.ts', import.meta.url),
  'utf8',
);
const sectionIndexTemplate = readFileSync(
  new URL('./components/section-index/section-index.component.html', import.meta.url),
  'utf8',
);
const headerSource = readFileSync(
  new URL('./components/header/header.component.ts', import.meta.url),
  'utf8',
);
const headerTemplate = readFileSync(
  new URL('./components/header/header.component.html', import.meta.url),
  'utf8',
);
const headerStyles = readFileSync(
  new URL('./components/header/header.component.css', import.meta.url),
  'utf8',
);
const footerSource = readFileSync(
  new URL('./components/site-footer/site-footer.component.ts', import.meta.url),
  'utf8',
);
const footerTemplate = readFileSync(
  new URL('./components/site-footer/site-footer.component.html', import.meta.url),
  'utf8',
);
const documentHead = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const brandMarkUrl = new URL('../../public/hugo-martin-m.svg', import.meta.url);
const contactForm = readFileSync(
  new URL('./components/contact-form/contact-form.component.ts', import.meta.url),
  'utf8',
);
const formTemplate = readFileSync(
  new URL('./components/contact-form/contact-form.component.html', import.meta.url),
  'utf8',
);
const contactService = readFileSync(new URL('./contact-dialog.service.ts', import.meta.url), 'utf8');

function filesBelow(directory: URL): readonly URL[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryUrl = new URL(entry.name + (entry.isDirectory() ? '/' : ''), directory);
    return entry.isDirectory() ? filesBelow(entryUrl) : [entryUrl];
  });
}

const componentSources = filesBelow(new URL('./', import.meta.url))
  .filter((url) => url.pathname.endsWith('.component.ts'))
  .map((url) => ({ url, source: readFileSync(url, 'utf8') }));

describe('Angular architecture guardrails', () => {
  it('keeps Angular Router and static SSR on the project patch version', () => {
    expect(packageJson.dependencies['@angular/router']).toBe('21.2.17');
    expect(packageJson.dependencies['@angular/ssr']).toBe('21.2.17');
    expect(packageJson.dependencies['@angular/core']).toBe('21.2.17');

    const build = angularJson.projects.landing.architect.build.options;
    expect(build.outputMode).toBe('static');
    expect(build.outputPath).toBe('dist/landing');
    expect(build.browser).toBe('src/main.ts');
    expect(build.server).toBe('src/main.server.ts');
    expect(serverConfig).toContain('provideServerRendering(withRoutes(serverRoutes))');
    expect(serverRoutes).toContain('RenderMode.Prerender');
    expect(serverRoutes).toContain("path: '**'");
  });

  it('uses a router shell and explicit browser routes', () => {
    expect(appConfig).toContain('provideRouter(');
    expect(appConfig).toContain('provideClientHydration(withEventReplay())');
    expect(appComponent).toContain('RouterOutlet');
    expect(appTemplate).toContain('<router-outlet />');
    expect(browserRoutes).toContain('PAGE_REGISTRY.map');
    expect(browserRoutes).toContain('data: { pageKey: page.key }');
    expect(browserRoutes).toContain('legacyRedirects.map');
    expect(browserRoutes).toContain("pathMatch: 'full'");
    expect(browserRoutes).toMatch(/\{\s*path:\s*'\*\*',\s*component:\s*NotFoundComponent\s*\}/);
  });

  it('runs without Zone.js and enables zoneless change detection', () => {
    expect(appConfig).toContain('provideZonelessChangeDetection()');
    expect(angularJson.projects.landing.architect.build.options.polyfills).not.toContain(
      'zone.js',
    );
    expect(packageJson.dependencies['zone.js']).toBeUndefined();
  });

  it('keeps all Angular components standalone and OnPush', () => {
    expect(componentSources.length).toBeGreaterThan(0);

    for (const { url, source } of componentSources) {
      expect(source, `${url.pathname} standalone`).toContain('standalone: true');
      expect(source, `${url.pathname} OnPush`).toContain(
        'changeDetection: ChangeDetectionStrategy.OnPush',
      );
      expect(source, `${url.pathname} legacy @Input`).not.toContain('@Input');
    }
  });

  it('uses signal inputs on reusable content components', () => {
    const signalInputComponents = componentSources.filter(({ source }) =>
      source.includes('input.required<'),
    );

    expect(signalInputComponents.length).toBeGreaterThanOrEqual(3);
    expect(signalInputComponents.some(({ url }) => url.pathname.includes('breadcrumbs'))).toBe(
      true,
    );
    expect(signalInputComponents.some(({ url }) => url.pathname.includes('content-link'))).toBe(
      true,
    );
    expect(signalInputComponents.some(({ url }) => url.pathname.includes('service-flow'))).toBe(true);
  });
});

describe('interaction and accessibility guardrails', () => {
  it('keeps the start script free of hardcoded host or port values', () => {
    expect(packageJson.scripts.start).toBe('ng serve');
    expect(packageJson.scripts.start).not.toContain('4200');
    expect(packageJson.scripts.start).not.toContain('127.0.0.1');
  });

  it('keeps a shared header offset for anchor navigation', () => {
    expect(globalStyles).toMatch(/--header-offset:\s*\d+px;/);
    expect(globalStyles).toContain('scroll-padding-top: var(--header-offset);');
  });

  it('preserves visible focus and reduced-motion handling', () => {
    expect(globalStyles).toContain(':focus-visible');
    expect(globalStyles).toContain('@media (prefers-reduced-motion: reduce)');
  });

  it.each([
    { saved: 'dark', expected: 'dark' },
    { saved: 'light', expected: 'light' },
    { saved: 'system', expected: undefined },
    { saved: 'unsupported', expected: undefined },
    { saved: null, expected: undefined },
    { saved: new Error('Storage blocked'), expected: undefined },
  ])('applies a valid saved appearance before hydration', ({ saved, expected }) => {
    const script = /<script>([\s\S]*?)<\/script>/.exec(documentHead)?.[1];
    expect(script).toBeTruthy();
    const attributes = new Map<string, string>();

    runInNewContext(script!, {
      localStorage: {
        getItem(key: string) {
          expect(key).toBe('site-theme');
          if (saved instanceof Error) throw saved;
          return saved;
        },
      },
      document: {
        documentElement: {
          setAttribute(name: string, value: string) {
            attributes.set(name, value);
          },
        },
      },
    });

    expect(attributes.get('data-theme')).toBe(expected);
  });

  it('keeps an accessible current-section index on content pages', () => {
    expect(contentPage).toContain('SectionIndexComponent');
    expect(contentPageTemplate).toContain('<app-section-index');
    expect(sectionIndex).not.toContain('IntersectionObserver');
    expect(sectionIndexTemplate).toContain('class="section-index container"');
    expect(sectionIndexTemplate).toContain('[href]="item.href"');
  });

  it('keeps the service overview, projects and mobile navigation discoverable', () => {
    const germanLinks = PRIMARY_NAVIGATION.de.map((link) => link.href);
    const englishLinks = PRIMARY_NAVIGATION.en.map((link) => link.href);
    expect(germanLinks).toEqual(['/leistungen/', '/#projekte', '/ueber-hugo-martin/']);
    expect(englishLinks).toEqual(['/en/services/', '/en/#projects', '/en/about/']);
    expect(headerSource).not.toMatch(/RFQ|rfq-fit-check|ki-sichtbarkeit/);
    expect(headerTemplate).toContain('[attr.aria-expanded]');
    expect(headerTemplate).toContain('aria-controls="primary-nav"');
    expect(headerTemplate).toContain('id="primary-nav"');
    expect(headerTemplate).toContain('aria-current');
    expect(headerTemplate).toContain('class="skip-link"');
    expect(headerSource).toContain('document:keydown.escape');
    expect(headerSource).toContain('nativeElement.focus()');
    expect(headerStyles).toContain('.nav-toggle');
  });

  it('does not frame the global footer around a few machine families', () => {
    expect(footerSource).not.toMatch(/Maschinenfamil|Machine-family/);
    expect(footerTemplate).not.toContain('/branchen/');
  });

  it('keeps all footer links on current pages in the matching language', () => {
    for (const language of ['de', 'en'] as const) {
      const links = FOOTER_GROUPS[language].flatMap((group) => group.links);
      expect(links.length).toBeGreaterThan(0);
      for (const link of links) {
        const destination = PAGE_REGISTRY.find((page) => page.path === link.href);
        expect(destination, link.href).toBeDefined();
        expect(destination?.lang, link.href).toBe(language);
      }
    }
    expect(footerSource).not.toMatch(/RFQ|rfq-fit-check|ki-sichtbarkeit/);
  });

  it('keeps the English footer on English destinations', () => {
    const englishLinks = FOOTER_GROUPS.en.flatMap((group) => group.links);

    expect(englishLinks.length).toBeGreaterThan(0);
    expect(englishLinks.every((link) => link.href.startsWith('/en/'))).toBe(true);
    expect(englishLinks.map((link) => link.label).join(' ')).not.toMatch(/\(DE\)|German page/);
  });

  it('reuses the Hugo Martin mark without duplicating accessible link names', () => {
    expect(existsSync(brandMarkUrl)).toBe(true);
    const brandMark = readFileSync(brandMarkUrl, 'utf8');
    expect(brandMark).toMatch(/<svg\b/);
    expect(brandMark).toContain('viewBox=');
    expect(headerTemplate).toContain('src="/hugo-martin-m.svg"');
    expect(headerTemplate).toContain('class="brand-mark"');
    expect(headerTemplate).toContain('[attr.aria-label]="copy().brandLabel"');
    expect(footerTemplate).toContain('src="/hugo-martin-m.svg"');
    expect(footerTemplate).toContain('<strong>Hugo Martin</strong>');
    expect(documentHead).toContain('rel="icon" href="/hugo-martin-m.svg"');
  });
});

describe('contact form contract and accessibility', () => {
  it('keeps the existing webhook contract and payload fields', () => {
    expect(contactConfig).toContain('hook.eu1.make.com/19yorkt8rpwnxud22wlrmxsdgmi7gxjt');
    expect(contactForm).toMatch(
      /const payload = \{[\s\S]*name:[\s\S]*email:[\s\S]*phone:[\s\S]*message:[\s\S]*page_url:[\s\S]*source:/,
    );
    expect(contactForm).toContain("source: 'website_contact_form'");
    expect(contactForm).toContain('contact_context: this.contactContext()');
  });

  it('keeps required-field validation, feedback and submission protection', () => {
    expect(contactForm.match(/validators: \[requiredText/g)).toHaveLength(3);
    expect(contactForm).toContain('emailValidator');
    expect(contactForm).toContain('phoneValidator');
    expect(contactForm).toContain('messageValidator');
    expect(contactForm).toContain("this.delivery.set('success')");
    expect(contactForm).toContain("this.delivery.set('uncertain')");
    expect(rateLimiter).toContain('maxPerMinute = 2');
    expect(rateLimiter).toContain('maxPerSession = 2');
  });

  it('offers field-specific recovery and a keyboard-operable native dialog', () => {
    expect(formTemplate).not.toMatch(/type=["']file["']/i);
    expect(formTemplate).toContain("idPrefix() + '-confidentiality'");
    expect(formTemplate).toContain('aria-describedby');
    expect(formTemplate).toContain('focusField($event, field)');
    expect(contactDialog).toContain('dialog.showModal()');
    expect(contactTemplate).toContain('(cancel)="close($event)"');
    expect(contactTemplate).toContain('aria-labelledby="contact-dialog-title"');
    expect(contactService).toContain('previouslyFocusedElement');
    expect(contactService).toContain('elementToRestore.focus()');
  });
});
