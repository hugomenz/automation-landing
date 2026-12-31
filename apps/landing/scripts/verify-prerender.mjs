import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SITE_ORIGIN = 'https://www.hugomenz.de';
const DIST_ROOT = fileURLToPath(new URL('../dist/landing/browser/', import.meta.url));
const invoiceStatements = {
  ...JSON.parse(readFileSync(new URL('./tryton-invoice-amounts.json', import.meta.url), 'utf8')),
  ...JSON.parse(readFileSync(new URL('./sevdesk-draft-amounts.json', import.meta.url), 'utf8')),
};
const ledgerChecks = JSON.parse(readFileSync(new URL('./ledger-checks.json', import.meta.url), 'utf8'));
const datevEvidence = JSON.parse(readFileSync(new URL('./datev-verified-amounts.json', import.meta.url), 'utf8'));
const MINIMUM_MAIN_CHARACTERS = 500;
const MINIMUM_MAIN_WORDS = 70;
const SOCIAL_IMAGE_PATH = { de: '/og-ai-services.png', en: '/og-ai-services-en.png' };
const ORIGINAL_SOCIAL_IMAGES = new Map([
  ...Object.entries(ledgerChecks).map(([path, { image }]) => [path, image]),
  ['/workflows/n8n/werk-17/', '/workflow-evidence/werk-17/Werk17Main.png'],
  ['/en/cases/n8n/werk-17/', '/workflow-evidence/werk-17/Werk17Main.png'],
  ['/workflows/buchhaltung/buchung-stornieren/', '/workflow-evidence/fava-journal.png'],
  ['/en/cases/accounting/reverse-entry/', '/workflow-evidence/fava-journal.png'],
  ['/workflows/dolibarr/kundenauftrag/', '/workflow-evidence/dolibarr-order.png'],
  ['/en/cases/dolibarr/customer-order/', '/workflow-evidence/dolibarr-order.png'],
  ['/workflows/dolibarr/teillieferung/', '/workflow-evidence/dolibarr-lines/flow.png'],
  ['/en/cases/dolibarr/partial-delivery/', '/workflow-evidence/dolibarr-lines/flow.png'],
]);
const MISTRAL_CASE_PATH = /^\/(?:workflows|en\/cases)\/mistral\//;
const WORKFLOW_DETAIL_PATH = /^\/(?:workflows|en\/cases)\/(?:n8n|mistral|hubspot|sevdesk|power-automate|buchhaltung|accounting|dolibarr|tryton|make|fava|datev)\/[^/]+\/$/;
const FAVICON_PATH = '/hugo-martin-m.svg';
const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const legacyRedirects = JSON.parse(
  readFileSync(new URL('../src/app/legacy-redirects.json', import.meta.url), 'utf8'),
);
const pages = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => {
  const location = /<loc>\s*([^<]+?)\s*<\/loc>/.exec(block)?.[1];
  if (!location) throw new Error('Sitemap URL is missing its location');
  const canonical = decodeHtml(location);
  const url = new URL(canonical);
  if (url.origin !== SITE_ORIGIN || url.search || url.hash || !url.pathname.endsWith('/')) {
    throw new Error(`Invalid canonical sitemap URL: ${canonical}`);
  }
  const alternates = (block.match(/<xhtml:link\b[^>]*>/g) ?? []).map((tag) => {
    const entry = attributes(tag);
    return { hreflang: entry.get('hreflang'), href: entry.get('href') };
  });
  return {
    path: url.pathname,
    lang: url.pathname.startsWith('/en/') ? 'en' : 'de',
    canonical,
    socialImage: ORIGINAL_SOCIAL_IMAGES.get(url.pathname) ?? (MISTRAL_CASE_PATH.test(url.pathname) ? '/og-mistral.png' : SOCIAL_IMAGE_PATH[url.pathname.startsWith('/en/') ? 'en' : 'de']),
    alternates,
  };
});
if (pages.length === 0) throw new Error('Sitemap contains no public pages');
const canonicalPaths = new Set(pages.map(({ path }) => path));
if (canonicalPaths.size !== pages.length) throw new Error('Sitemap contains duplicate paths');
const seenTitles = new Map();
const seenDescriptions = new Map();
const seenHeadings = new Map();

function verifyUnique(label, value, path, seen, errors) {
  const previous = seen.get(value);
  if (previous) errors.push(`${label} duplicates ${previous}`);
  else seen.set(value, path);
}

function sortedAlternates(alternates) {
  return alternates.map(({ hreflang, href }) => `${hreflang}:${href}`).sort();
}

function decodeHtml(value) {
  const namedEntities = {
    amp: '&',
    apos: "'",
    gt: '>',
    lt: '<',
    nbsp: ' ',
    quot: '"',
  };

  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (code[0] === '#') {
      const radix = code[1]?.toLowerCase() === 'x' ? 16 : 10;
      const digits = radix === 16 ? code.slice(2) : code.slice(1);
      const point = Number.parseInt(digits, radix);
      return Number.isFinite(point) ? String.fromCodePoint(point) : entity;
    }

    return namedEntities[code.toLowerCase()] ?? entity;
  });
}

function normalizeText(value) {
  return decodeHtml(value.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function attributes(tag) {
  const result = new Map();
  const attributePattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
  const withoutTagName = tag.replace(/^<\/?[^\s>]+/, '').replace(/\/?\s*>$/, '');

  for (const match of withoutTagName.matchAll(attributePattern)) {
    result.set(match[1].toLowerCase(), decodeHtml(match[2] ?? match[3] ?? match[4] ?? ''));
  }

  return result;
}

function tagContents(html, tagName) {
  const pattern = new RegExp(`<${tagName}\\b[^>]*>([\\s\\S]*?)<\\/${tagName}>`, 'gi');
  return [...html.matchAll(pattern)].map((match) => match[1]);
}

function matchingTags(html, tagName, attributeName, attributeValue) {
  return (html.match(new RegExp(`<${tagName}\\b[^>]*>`, 'gi')) ?? []).filter((tag) =>
    attributeValue === undefined
      ? attributes(tag).has(attributeName)
      : attributes(tag).get(attributeName) === attributeValue,
  );
}

function singleAttributeValue(tags, attributeName) {
  return tags.length === 1 ? attributes(tags[0]).get(attributeName) : undefined;
}

function pageFile(path) {
  if (path === '/') return join(DIST_ROOT, 'index.html');
  return join(DIST_ROOT, ...path.split('/').filter(Boolean), 'index.html');
}

function validatePage(page) {
  const errors = [];
  const file = pageFile(page.path);

  if (!existsSync(file)) {
    return [`missing ${file}`];
  }

  const html = readFileSync(file, 'utf8');
  const htmlTags = html.match(/<html\b[^>]*>/gi) ?? [];
  const titles = tagContents(html, 'title').map(normalizeText);
  const h1s = tagContents(html, 'h1').map(normalizeText);
  const appRoots = tagContents(html, 'app-root');
  const mainElements = tagContents(html, 'main');
  const descriptions = matchingTags(html, 'meta', 'name', 'description');
  const robots = matchingTags(html, 'meta', 'name', 'robots');
  const ogUrl = matchingTags(html, 'meta', 'property', 'og:url');
  const ogLocale = matchingTags(html, 'meta', 'property', 'og:locale');
  const ogImage = matchingTags(html, 'meta', 'property', 'og:image');
  const twitterCard = matchingTags(html, 'meta', 'name', 'twitter:card');
  const twitterImage = matchingTags(html, 'meta', 'name', 'twitter:image');
  const canonicalLinks = (html.match(/<link\b[^>]*>/gi) ?? []).filter((tag) => {
    const rel = attributes(tag).get('rel') ?? '';
    return rel.toLowerCase().split(/\s+/).includes('canonical');
  });
  const alternateLinks = (html.match(/<link\b[^>]*>/gi) ?? []).filter((tag) => {
    const tagAttributes = attributes(tag);
    const rel = tagAttributes.get('rel') ?? '';
    return rel.toLowerCase().split(/\s+/).includes('alternate') && tagAttributes.has('hreflang');
  });
  const schemaScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(
    (match) => attributes('<script ' + match[1] + '>').get('type') === 'application/ld+json',
  );
  const imageTags = html.match(/<img\b[^>]*>/gi) ?? [];

  if (htmlTags.length !== 1) {
    errors.push(`expected one <html> element, found ${htmlTags.length}`);
  } else {
    const lang = attributes(htmlTags[0]).get('lang');
    if (lang !== page.lang) {
      errors.push(`expected html lang ${JSON.stringify(page.lang)}, found ${JSON.stringify(lang)}`);
    }
  }

  if (titles.length !== 1) {
    errors.push(`expected one <title>, found ${titles.length}`);
  } else if (!titles[0]) {
    errors.push('title is empty');
  } else {
    verifyUnique('title', titles[0], page.path, seenTitles, errors);
  }

  if (canonicalLinks.length !== 1) {
    errors.push(`expected one canonical link, found ${canonicalLinks.length}`);
  } else {
    const canonical = attributes(canonicalLinks[0]).get('href');
    if (canonical !== page.canonical) {
      errors.push(
        `canonical mismatch: expected ${JSON.stringify(page.canonical)}, found ${JSON.stringify(canonical)}`,
      );
    }
  }

  if (descriptions.length !== 1 || !singleAttributeValue(descriptions, 'content')?.trim()) {
    errors.push(`expected one non-empty meta description, found ${descriptions.length}`);
  }
  const description = singleAttributeValue(descriptions, 'content')?.trim();
  if (description) verifyUnique('description', description, page.path, seenDescriptions, errors);

  const renderedAlternates = alternateLinks.map((tag) => {
    const tagAttributes = attributes(tag);
    return {
      hreflang: tagAttributes.get('hreflang'),
      href: tagAttributes.get('href'),
    };
  });
  const expectedAlternates = page.alternates ?? [];
  if (JSON.stringify(sortedAlternates(renderedAlternates)) !== JSON.stringify(sortedAlternates(expectedAlternates))) {
    errors.push(
      'hreflang mismatch: expected ' +
        JSON.stringify(expectedAlternates) +
        ', found ' +
        JSON.stringify(renderedAlternates),
    );
  }

  if (robots.length !== 1 || singleAttributeValue(robots, 'content') !== 'index,follow') {
    errors.push('expected one index,follow robots meta tag');
  }
  if (ogUrl.length !== 1 || singleAttributeValue(ogUrl, 'content') !== page.canonical) {
    errors.push('Open Graph URL does not match the canonical URL');
  }
  const expectedLocale = page.lang === 'de' ? 'de_DE' : 'en_GB';
  if (ogLocale.length !== 1 || singleAttributeValue(ogLocale, 'content') !== expectedLocale) {
    errors.push(`expected Open Graph locale ${expectedLocale}`);
  }
  const expectedSocialImage = new URL(page.socialImage, `${SITE_ORIGIN}/`).toString();
  const socialImageFile = join(DIST_ROOT, ...page.socialImage.split('/').filter(Boolean));
  if (!existsSync(socialImageFile)) {
    errors.push(`social image is missing: ${socialImageFile}`);
  }
  if (ogImage.length !== 1 || singleAttributeValue(ogImage, 'content') !== expectedSocialImage) {
    errors.push('expected the page-specific Open Graph image');
  }
  if (
    twitterCard.length !== 1 ||
    singleAttributeValue(twitterCard, 'content') !== 'summary_large_image' ||
    twitterImage.length !== 1 ||
    singleAttributeValue(twitterImage, 'content') !== expectedSocialImage
  ) {
    errors.push('expected complete Twitter card metadata');
  }

  if (page.socialImage === SOCIAL_IMAGE_PATH[page.lang]) {
    const expectedAlt = page.lang === 'de'
      ? 'Hugo Martin · Prozessautomatisierung · Anwendungen · QA & Testautomatisierung'
      : 'Hugo Martin · Process automation · Applications · QA & test automation';
    for (const [attribute, key] of [['property', 'og:image:alt'], ['name', 'twitter:image:alt']]) {
      if (singleAttributeValue(matchingTags(html, 'meta', attribute, key), 'content') !== expectedAlt) {
        errors.push(`expected the localized service names in ${key}`);
      }
    }
  }

  const favicon = matchingTags(html, 'link', 'rel', 'icon');
  if (singleAttributeValue(favicon, 'href') !== FAVICON_PATH || !existsSync(join(DIST_ROOT, FAVICON_PATH.slice(1)))) {
    errors.push('expected the Hugo Martin favicon and its local asset');
  }
  for (const [attribute, name] of [
    ['property', 'og:title'], ['property', 'og:description'], ['property', 'og:image:alt'],
    ['name', 'twitter:title'], ['name', 'twitter:description'], ['name', 'twitter:image:alt'],
  ]) {
    const tags = matchingTags(html, 'meta', attribute, name);
    if (!singleAttributeValue(tags, 'content')?.trim()) errors.push(`expected one non-empty ${name} meta tag`);
  }
  if (singleAttributeValue(matchingTags(html, 'meta', 'property', 'og:site_name'), 'content') !== 'Hugo Martin') {
    errors.push('Open Graph site name must be Hugo Martin');
  }

  if (h1s.length !== 1) {
    errors.push(`expected one <h1>, found ${h1s.length}`);
  } else if (!h1s[0]) {
    errors.push('H1 is empty');
  } else {
    const previous = seenHeadings.get(h1s[0]);
    const directoryPair = h1s[0] === 'Workflows' &&
      ((page.path === '/workflows/' && previous === '/en/cases/') ||
       (page.path === '/en/cases/' && previous === '/workflows/'));
    if (!directoryPair) verifyUnique('H1', h1s[0], page.path, seenHeadings, errors);
  }

  for (const imageTag of imageTags) {
    const imageAttributes = attributes(imageTag);
    if (!imageAttributes.has('alt')) {
      errors.push('rendered image is missing an alt attribute');
    }
    if (!imageAttributes.get('width') || !imageAttributes.get('height')) {
      errors.push('rendered image is missing intrinsic width or height');
    }
  }

  if (appRoots.length !== 1) {
    errors.push(`expected one <app-root>, found ${appRoots.length}`);
  } else if (normalizeText(appRoots[0]) === '') {
    errors.push('<app-root> is empty; the route was not prerendered');
  }

  if (page.path !== '/' && page.path !== '/en/' && !/class=["'][^"']*breadcrumbs\b/i.test(html)) {
    errors.push('visible breadcrumbs are missing');
  }

  if (schemaScripts.length !== 1) {
    errors.push('expected one page JSON-LD graph, found ' + schemaScripts.length);
  } else {
    try {
      const schema = JSON.parse(decodeHtml(schemaScripts[0][2]));
      if (schema['@context'] !== 'https://schema.org') {
        errors.push('JSON-LD has an unexpected @context');
      }
      if (!Array.isArray(schema['@graph'])) {
        errors.push('JSON-LD must contain an @graph array');
      }

      const graph = Array.isArray(schema['@graph']) ? schema['@graph'] : [];
      const types = new Set(graph.map((entry) => entry?.['@type']).filter(Boolean));
      const expectsBreadcrumb = page.path !== '/' && page.path !== '/en/';
      const breadcrumb = graph.find((entry) => entry?.['@type'] === 'BreadcrumbList');
      if (expectsBreadcrumb && !types.has('BreadcrumbList')) {
        errors.push('JSON-LD is missing BreadcrumbList');
      }
      if (!expectsBreadcrumb && types.has('BreadcrumbList')) {
        errors.push('homepage JSON-LD must not publish a hidden BreadcrumbList');
      }
      if (expectsBreadcrumb && breadcrumb) {
        const listItems = breadcrumb.itemListElement;

        if (!Array.isArray(listItems)) {
          errors.push('BreadcrumbList must contain itemListElement');
        } else {
          for (const [index, listItem] of listItems.slice(0, -1).entries()) {
            if (typeof listItem?.item !== 'string') {
              errors.push(`breadcrumb position ${index + 1} is missing item`);
              continue;
            }

            try {
              const itemUrl = new URL(listItem.item);
              if (itemUrl.protocol !== 'https:' || itemUrl.origin !== SITE_ORIGIN) {
                errors.push(
                  `breadcrumb position ${index + 1} must use an absolute production URL`,
                );
              }
            } catch {
              errors.push(`breadcrumb position ${index + 1} has an invalid item URL`);
            }
          }
        }
      }

      const expectedPrimaryType = {
        '/': 'Organization',
        '/en/': 'Organization',
        '/ueber-hugo-martin/': 'ProfilePage',
        '/en/about/': 'ProfilePage',
        '/kontakt/': 'ContactPage',
        '/en/contact/': 'ContactPage',
        '/workflows/': 'CollectionPage',
        '/workflows/buchhaltung/': 'CollectionPage',
        '/en/cases/accounting/': 'CollectionPage',
        '/en/cases/': 'CollectionPage',
        '/leistungen/github-copilot/': 'CollectionPage',
        '/en/github-copilot/': 'CollectionPage',
        '/workflows/mcp/': 'CollectionPage',
        '/en/cases/mcp/': 'CollectionPage',
        '/workflows/mistral/': 'CollectionPage',
        '/en/cases/mistral/': 'CollectionPage',
        '/wissen/n8n-retry-dubletten-vermeiden/': 'WebPage',
        '/en/insights/avoid-n8n-retry-duplicates/': 'WebPage',
        '/wissen/xrechnung-zahlbetrag-pruefen/': 'WebPage',
        '/en/insights/xrechnung-amount-due/': 'WebPage',
        '/wissen/dolibarr-kundenauftrag-api-pruefen/': 'WebPage',
        '/en/insights/check-dolibarr-order/': 'WebPage',
        '/wissen/belegfotos-journal-erfassen/': 'WebPage',
        '/en/insights/record-document-photos/': 'WebPage',
        '/wissen/sprachnotizen-servicemeldungen/': 'WebPage',
        '/en/insights/prepare-service-voice-notes/': 'WebPage',
        '/wissen/xrechnung-datei-nicht-lesbar/': 'WebPage',
        '/en/insights/xrechnung-unreadable-file/': 'WebPage',
        "/wissen/restmenge-im-wareneingang-pruefen/": 'WebPage',
        "/en/insights/check-outstanding-goods-receipts/": 'WebPage',
        "/wissen/dolibarr-auftragsabfrage-pruefen/": 'WebPage',
        "/en/insights/check-a-dolibarr-order-read/": 'WebPage',
        "/wissen/storno-einer-eingangsrechnung-nachvollziehen/": 'WebPage',
        "/en/insights/trace-a-supplier-invoice-reversal/": 'WebPage',
        "/wissen/korrigierte-reklamation-zuordnen/": 'WebPage',
        "/en/insights/match-a-corrected-complaint/": 'WebPage',
        "/wissen/rechnungsdaten-zur-pruefung-vormerken/": 'WebPage',
        "/en/insights/queue-invoice-data-for-review/": 'WebPage',
        "/wissen/fehlende-menge-im-lieferschein-pruefen/": 'WebPage',
        "/en/insights/check-a-missing-delivery-note-quantity/": 'WebPage',
        "/wissen/lesezugriff-auf-rechnungsentwuerfe-pruefen/": 'WebPage',
        "/en/insights/test-read-access-to-invoice-drafts/": 'WebPage',
        "/wissen/montagetermin-verschieben-zugang-pruefen/": 'WebPage',
        "/en/insights/recheck-access-after-rescheduling/": 'WebPage',
        "/wissen/bestaetigung-fuer-sonderreinigung-pruefen/": 'WebPage',
        "/en/insights/check-extra-cleaning-sign-off/": 'WebPage',
        "/wissen/tarifzeitraum-fuer-trocknungsstrom-pruefen/": 'WebPage',
        "/en/insights/check-the-tariff-period-for-drying-costs/": 'WebPage',
        "/wissen/gemeinsame-mietbuehne-rueckgabe-pruefen/": 'WebPage',
        "/en/insights/check-a-shared-lift-before-off-hire/": 'WebPage',
        '/wissen/': 'CollectionPage',
        '/en/insights/': 'CollectionPage',
        '/wissen/bestellungen-sicher-pruefen/': 'WebPage',
        '/en/insights/check-orders-safely/': 'WebPage',
        '/wissen/wiso-buchungssaetze-lesen/': 'WebPage',
        '/en/insights/read-wiso-entries/': 'WebPage',
        '/workflows/e-rechnung/': 'WebPage',
        '/en/cases/e-invoicing/': 'WebPage',
      }[page.path] ?? (WORKFLOW_DETAIL_PATH.test(page.path) || /^\/(?:wissen|en\/insights)\/[^/]+\/$/.test(page.path) ? 'WebPage' : 'Service');
      if (!types.has(expectedPrimaryType)) {
        errors.push('JSON-LD is missing ' + expectedPrimaryType);
      }

      const byId = new Map(graph.filter((entry) => entry?.['@id']).map((entry) => [entry['@id'], entry]));
      for (const [type, property, expectedType] of [
        ['Organization', 'founder', 'Person'],
        ['WebSite', 'publisher', 'Organization'],
        ['Service', 'provider', 'Organization'],
        ['ContactPage', 'about', 'Person'],
        ['ProfilePage', 'mainEntity', 'Person'],
        ['CollectionPage', 'author', 'Person'],
        ['WebPage', 'author', 'Person'],
      ]) {
        const node = graph.find((entry) => entry?.['@type'] === type);
        if (node && byId.get(node[property]?.['@id'])?.['@type'] !== expectedType) {
          errors.push(`JSON-LD ${type}.${property} must reference a ${expectedType} in the page graph`);
        }
      }

      const forbiddenTypes = [
        'Article',
        'BlogPosting',
        'Product',
        'Review',
        'AggregateRating',
        'LocalBusiness',
        'ProfessionalService',
      ];
      for (const forbiddenType of forbiddenTypes) {
        if (types.has(forbiddenType)) {
          errors.push('JSON-LD contains unsupported type ' + forbiddenType);
        }
      }
    } catch {
      errors.push('page JSON-LD is not valid JSON');
    }
  }

  if (mainElements.length !== 1) {
    errors.push(`expected one <main>, found ${mainElements.length}`);
  } else {
    const mainText = normalizeText(
      mainElements[0]
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
        .replace(/<template\b[^>]*>[\s\S]*?<\/template>/gi, ' '),
    );
    // Check the rendered copy, including cards collapsed behind "View all".
    // Keep asset paths, source links, record IDs and technical QA terms intact.
    if (/^\/(?:workflows|en\/cases)\//.test(page.path) || ['/', '/en/'].includes(page.path)) {
      const copy = [mainText, description, html.match(/<title>(.*?)<\/title>/i)?.[1]].join(' ');
      if (/\b(?:test[\s-]*daten|test[\s-]+data|im Test|in the test|labor(?:lauf|atory)?|lab(?!-\d)|fiktive[nrms]? Daten|fictional data|synthetic data|sample data)\b/i.test(copy)) {
        errors.push('Workflow copy must describe the process and outcome, not the test environment');
      }
      for (const [, card] of html.matchAll(/<span\b[^>]*class="case-(?:context|name)"[^>]*>([\s\S]*?)<\/span>/gi)) {
        if (/\btest(?:daten|lauf|konto|postfach|mail|auftrag|bestellung|bot)?\b|\blab\b|\blabor/i.test(normalizeText(card))) {
          errors.push('Workflow card contains an environment label: ' + normalizeText(card));
        }
      }
    }
    const wordCount = mainText === '' ? 0 : mainText.split(/\s+/).length;
    if (/\bRFQ\b|RFQ-Fit-Check|Industrial AI Visibility|KI-Sichtbarkeit für Industrieunternehmen/i.test(mainText)) {
      errors.push('main content still contains the previous product marketing');
    }
    // Only strip a documented proof row if both the row and its text occur once.
    const verifiedRows = {
      '/workflows/make/trocknungsbelege/': ['S7 D1/T1 · 120 kWh 0,32 EUR/kWh', 'S7 D6/T6 · 120 kWh 0,32 EUR/kWh'],
      '/en/cases/make/drying-records/': ['S7 D1/T1 · 120 kWh 0.32 EUR/kWh', 'S7 D6/T6 · 120 kWh 0.32 EUR/kWh'],
      '/wissen/bestellungen-sicher-pruefen/': ['Betrag (vorgegebene Eingabe) 170,00 €'],
      '/en/insights/check-orders-safely/': ['Amount (supplied input) 170.00 €'],
      '/wissen/belegfotos-journal-erfassen/': ['Gesamtbetrag laut Journal 595,00 €'],
      '/en/insights/record-document-photos/': ['Total amount in journal 595.00 €'],
      '/wissen/wiso-buchungssaetze-lesen/': [
        'Bürobedarf netto 15,00 € · Soll 4930 / Haben 70010',
        'Vorsteuer 2,85 € · Soll 1576 / Haben 70010',
        'Summe zum Abgleich 17,85 € brutto',
      ],
      '/en/insights/read-wiso-entries/': [
        'Office supplies, net 15.00 € · Debit 4930 / Credit 70010',
        'Input VAT 2.85 € · Debit 1576 / Credit 70010',
        'Total for comparison 17.85 € gross',
      ],
      "/wissen/dolibarr-auftragsabfrage-pruefen/": ["Brutto im Entwurf 202,30 €", "Höherer Sollbetrag 226,10 € erwartet. „Auftrag und Betrag prüfen“. Differenz 23,80 €."],
      "/en/insights/check-a-dolibarr-order-read/": ["Gross on the draft €202.30", "Higher expected amount €226.10 expected. Check the order and amount. Difference €23.80."],
      "/wissen/storno-einer-eingangsrechnung-nachvollziehen/": ["Material, erste Position 100,00 € und −100,00 €", "Material, zweite Position 24,35 € und −24,35 €", "Verbindlichkeit 124,35 € und −124,35 €", "Saldo für diesen Vorgang 0,00 € je Konto"],
      "/en/insights/trace-a-supplier-invoice-reversal/": ["Materials, first line €100.00 and −€100.00", "Materials, second line €24.35 and −€24.35", "Payable €124.35 and −€124.35", "Balance for this transaction €0.00 per account"],
      "/wissen/rechnungsdaten-zur-pruefung-vormerken/": ["Beträge aus der Eingabe 100,00 € netto + 19,00 € USt = 119,00 € brutto"],
      "/en/insights/queue-invoice-data-for-review/": ["Amounts supplied in the input €100.00 net + €19.00 VAT = €119.00 gross"],
      "/wissen/lesezugriff-auf-rechnungsentwuerfe-pruefen/": ["Prüfrolle · Entwurf Zwei Positionen und 124,35 € netto"],
      "/en/insights/test-read-access-to-invoice-drafts/": ["Review role · Draft Two lines and €124.35 net"],
    }[page.path] ?? [];
    const expectedTestRows = [...verifiedRows, ...(datevEvidence[page.path]?.rows ?? []).map(({ label, value }) => label + ' ' + value)];
    let priceCheckText = mainText;
    for (const { text, rendered } of [...(ledgerChecks[page.path]?.amounts ?? []), ...(datevEvidence[page.path]?.amounts ?? [])]) {
      if (mainText.split(text).length !== rendered + 1) {
        errors.push('missing or duplicated verified lab amount statement: ' + text);
      } else {
        priceCheckText = priceCheckText.replaceAll(text, '');
      }
    }
    // Match each complete statement once on its own case page. Other amounts still fail.
    for (const statement of invoiceStatements[page.path] ?? []) {
      if (mainText.split(statement).length !== 2) {
        errors.push('missing or duplicated supplier invoice statement: ' + statement);
      } else {
        priceCheckText = priceCheckText.replace(statement, '');
      }
    }
    if (invoiceStatements[page.path] && /\d[\d.,]*\s*€/.test(priceCheckText)) {
      errors.push('undocumented amount outside the verified supplier invoice statements');
    }
    for (const expected of expectedTestRows) {
      const rowCount = [...mainElements[0].matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)]
        .filter(([row]) => normalizeText(row) === expected).length;
      if (rowCount !== 1 || mainText.split(expected).length !== 2) {
        errors.push('missing or duplicated test amount row: ' + expected);
      } else {
        priceCheckText = priceCheckText.replace(expected, '');
      }
    }
    const editorial = page.path.startsWith('/wissen/') || page.path.startsWith('/en/insights/');
    if (editorial && /\d[\d.,]*\s*€/.test(priceCheckText)) {
      errors.push('undocumented editorial amount outside the confirmed proof rows');
    }
    if (/(?:€|EUR)\s*\d|\d[\d.,]*\s*(?:€|EUR|Euro)\b|\b\d+(?:[.,]\d+)?\s*%/i.test(priceCheckText)) {
      errors.push('main content contains unconfirmed numeric prices or performance figures');
    }


    if (
      page.path === '/' &&
      (/<time\b/i.test(mainElements[0]) ||
        /\b(?:Veröffentlicht|Publiziert|Zuletzt aktualisiert|Published|Updated)\b/i.test(
          mainText,
        ))
    ) {
      errors.push('homepage must not expose an editorial publication date');
    }

    if (mainText.length < MINIMUM_MAIN_CHARACTERS) {
      errors.push(
        `main content is too short: ${mainText.length} characters (minimum ${MINIMUM_MAIN_CHARACTERS})`,
      );
    }
    if (wordCount < MINIMUM_MAIN_WORDS) {
      errors.push(`main content is too short: ${wordCount} words (minimum ${MINIMUM_MAIN_WORDS})`);
    }
  }

  for (const link of html.match(/<a\b[^>]*>/gi) ?? []) {
    const href = attributes(link).get('href');
    if (!href) continue;
    let destination;
    try { destination = new URL(href, page.canonical); }
    catch { errors.push(`invalid link: ${href}`); continue; }
    if (destination.origin !== SITE_ORIGIN) continue;
    if (!canonicalPaths.has(destination.pathname)) {
      const asset = join(DIST_ROOT, ...destination.pathname.split('/').filter(Boolean));
      if (!existsSync(asset) || destination.pathname.endsWith('/')) {
        errors.push(`internal link does not target a current public page or asset: ${href}`);
      }
      continue;
    }
    if (destination.hash) {
      const targetFile = pageFile(destination.pathname);
      const targetHtml = existsSync(targetFile) ? readFileSync(targetFile, 'utf8') : '';
      const ids = new Set((targetHtml.match(/<[a-z][^>]*>/gi) ?? [])
        .map((tag) => attributes(tag).get('id')).filter(Boolean));
      if (!ids.has(decodeURIComponent(destination.hash.slice(1)))) {
        errors.push(`internal link points to a missing anchor: ${href}`);
      }
    }
  }

  return errors;
}

function validateRedirect({ from, to }) {
  const errors = [];
  if (canonicalPaths.has(from)) errors.push('redirect source conflicts with a canonical page');
  if (!canonicalPaths.has(to)) errors.push('redirect target is not a canonical page');
  const file = pageFile(from);
  if (!existsSync(file)) return [...errors, `missing redirect HTML ${file}`];
  const html = readFileSync(file, 'utf8');
  const destination = new URL(to, SITE_ORIGIN).href;
  if (singleAttributeValue(matchingTags(html, 'link', 'rel', 'canonical'), 'href') !== destination) {
    errors.push('redirect canonical must point to the destination');
  }
  if (singleAttributeValue(matchingTags(html, 'meta', 'name', 'robots'), 'content') !== 'noindex,follow') {
    errors.push('redirect must use noindex,follow');
  }
  const refresh = singleAttributeValue(matchingTags(html, 'meta', 'http-equiv', 'refresh'), 'content');
  if (refresh !== `0; url=${destination}`) errors.push('redirect must have an immediate meta refresh');
  if (from.startsWith('/faelle/')) {
    if (to !== from.replace('/faelle/', '/workflows/')) errors.push('wrong workflow destination');
    if (!html.includes('location.search + location.hash')) errors.push('workflow redirect must retain query and hash');
  } else if (/<script\b/i.test(html)) errors.push('unexpected script on legacy redirect');
  const links = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
  if (!links.some(([, attrs, text]) => attributes(`<a ${attrs}>`).get('href') === destination && normalizeText(text))) {
    errors.push('redirect must include an accessible destination link');
  }
  return errors;
}

if (!existsSync(DIST_ROOT)) {
  console.error(`Prerender verification failed: build output does not exist at ${DIST_ROOT}`);
  console.error('Run "npm run build" before "npm run verify:prerender".');
  process.exitCode = 1;
} else {
  const failures = [
    ...pages.flatMap((page) => validatePage(page).map((message) => `${page.path}: ${message}`)),
    ...legacyRedirects.flatMap((redirect) =>
      validateRedirect(redirect).map((message) => `${redirect.from}: ${message}`)),
  ];

  if (failures.length > 0) {
    console.error(`Prerender verification failed with ${failures.length} error(s):`);
    for (const failure of failures) console.error(`- ${failure}`);
    console.error(`Build root: ${dirname(pageFile('/'))}`);
    process.exitCode = 1;
  } else {
    console.log(`Verified ${pages.length} prerendered routes and ${legacyRedirects.length} legacy redirects in ${DIST_ROOT}`);
  }
}
