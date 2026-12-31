import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { DATEV_CASE_IDS, datevPaths } from './datev-paths';
import { DATEV_WORKFLOW_PAGES } from './datev-cases';
import { EAGER_PAGE_REGISTRY } from './runtime-pages';
import { findPageByPath } from './page.registry';
import { datevReadings } from './wissen-datev';

const DIGESTS: Readonly<Record<string, string>> = {
  'intake-editor.webp': '95bf08aa74b56aacb67ecab3ef33e9f3bfcd8de7348a742ac3c023e65d7dbf87',
  'intake-input.webp': '9a946a9cf8d51f3a325da44b593c652678287fea12e3e87bb9912d06b51ad28c',
  'intake-result.webp': '7c6ec295faec72b485b5ef537b66484af243f9f6df98c07380295bf7ac040199',
  'intake-exception.webp': '9513b4be5c753896cf670cf4ed56b65e0b9a472a9b8f58c718350c39ceb60633',
  'preflight-editor.webp': '577c01da51925af9068fbc9b0910f6b9889cbbd36185df5d06a6f6bf32a230b0',
  'preflight-input.webp': '72aa9bd4bcd1be51b6ba0aafa203a14d874b854de0180a4d37ad08a1d33f58ac',
  'preflight-result.webp': 'a800ea4ff743db14512c39c52b50fe65cfc61c9dfe91ebf0f5db06ae1e904807',
  'preflight-exception.webp': '408569974ebb6903e30b62881d65c2794682bbed090ae02158cc01cf5e599e31',
  'review-editor.webp': '88bb12103ae9e274b92b12ecd82114386e0ffff583f51f92b5de22fc12622a22',
  'review-input.webp': 'ea08a9911f92bf165eb5176194e7edda99a996831627c5f5eaa8b82741ca25d2',
  'review-result.webp': 'a00dbe9a8e6280da163fc10262bcfe00c10b19323f7d82fa7ec4409e4a60db8b',
  'review-exception.webp': '6b808a43804daf9b061506e18e71ad60cf5b43750d0f9cb11b67bc4df2dbec7e',
  'buy-editor.webp': '855d8b0cd566c1a5255fb426513543c9e68af2a0fe2d320d73c03c18716d7cb0',
  'buy-input.webp': '84876ca0a3ec7d90089ccb7bc38f388fa8aa40de837ce8a4e511e4b730038858',
  'buy-result.webp': 'ea3e8cf3728943338c8e835725b2c21d3daa7de20ba10ce9b9477391aa2978fa',
  'buy-exception.webp': '81ac6f04fd9ccbee34fe6176ada4933cc342b872390d65a84a0f9cd920fe668c',
  'approve-editor.webp': '39bfe91bdc4f1f037071114384db428f19a7fcd8700b5377f9ed2ed5322785ba',
  'approve-input.webp': 'c8f94c79a391a2b4761b840b9f73ee472f8bd6108a039750a5a13931f71c3cb4',
  'approve-result.webp': '45bd280b8be0f033bc9522f44de12d40b4f3e4f82d46c0809ec8534e251b1f1e',
  'approve-exception.webp': '085f55b6d8a2b99e48d84b546a74dfc382e37ca7bfa43d8d9ad5601391403e1e',
  'sales-editor.webp': '558c71cc5115b4778b7a91fac5758263b039df49f5befa898ad237fb748b0ef6',
  'sales-input.webp': '71c0d73a4762e8318e4015932415394216a502f1ebe763386a3bac6e78d20cac',
  'sales-result.webp': 'bff5a619b80987a9259a905269ad9f9773c8770b5c924ec14c8b7d119b69e661',
  'sales-exception.webp': '0619a41cb72284d3a990677801be2074e498f8310aeb3e9b70c99fd6ac280165',
  'close-editor.webp': '4fb1c701c765b09477056650b750c87d4c2fcd8654d2ad0cb3d01ee7ae0e6b85',
  'close-input.webp': 'bf40dc0cf23a8242683523ec52886b4ad6f1013985d49e01e971695f5964e1c2',
  'close-result.webp': 'f7ecd19532280f92d51928de1698d2dd9f374ca78232b8172d348b9151bb099c',
  'close-exception.webp': '2b0a2fc9d7bea1a078fb4b3ada5eee7c94c66d026be67cfe8b9d3774773233cf',
};

describe('DATEV lab evidence', () => {
  it('keeps case details lazy, bilingual and linked to the registered route', () => {
    expect(DATEV_WORKFLOW_PAGES).toHaveLength(14);
    for (const id of DATEV_CASE_IDS) {
      const paths = datevPaths(id);
      for (const [i, path] of paths.entries()) {
        const page = findPageByPath(path)!;
        expect(EAGER_PAGE_REGISTRY.some(item => item.path === path)).toBe(false);
        expect(page.key).toBe(`workflow-datev-${id}-${i === 0 ? 'de' : 'en'}`);
        expect(page.seo.canonicalPath).toBe(path);
        expect(page.seo.alternates?.map(entry => entry.path)).toContain(paths[1 - i]);
        expect(page.hero.kicker).toContain('DATEV');
        expect(page.seo.title).toContain(i === 0 ? 'DATEV · Vorprüfung mit n8n' : 'DATEV · Checks with n8n');
        const scope = page.sections.find(section => section.id === 'scope')!;
        expect(scope.paragraphs?.[0]).toContain(i === 0 ? 'keine Belege an DATEV' : 'no documents to DATEV');
        const readTest = findPageByPath(scope.links![0].href)!;
        expect(readTest.lang).toBe(page.lang);
        expect(readTest.editorial?.kind).toBe('article');
      }
    }
  });

  it('serves one verified editor crop and three verified execution crops for every case', () => {
    const sources = new Set<string>();
    for (const page of DATEV_WORKFLOW_PAGES) {
      const overview = page.workflowOverview!;
      expect(overview.evidenceKind).toBe('n8n-editor');
      if (!('image' in overview)) throw new Error(`Missing editor capture for ${page.path}`);
      const supporting = page.sections.flatMap(section => section.captures ?? []);
      expect(supporting).toHaveLength(3);
      for (const image of [overview.image, ...supporting]) {
        expect(image.alt.trim()).not.toBe('');
        const asset = image.src.split('/').at(-1)!;
        expect(DIGESTS[asset]).toBeDefined();
        const bytes = readFileSync(new URL(`../../../public${image.src}`, import.meta.url));
        expect(createHash('sha256').update(bytes).digest('hex')).toBe(DIGESTS[asset]);
        sources.add(asset);
      }
    }
    expect(sources.size).toBe(28);
  });

  it('links both sets of articles to cases in the same language and states the sandbox scope', () => {
    for (const lang of ['de', 'en'] as const) {
      const readings = datevReadings(lang);
      expect(readings).toHaveLength(5);
      for (const { item, page } of readings) {
        expect(findPageByPath(item.link!.href)?.key).toBe(page.key);
        expect(page.sections[0].points).toHaveLength(4);
        const targets = page.sections.flatMap(section => section.links ?? []).filter(link => !link.external);
        expect(targets).toHaveLength(2);
        for (const link of targets) expect(findPageByPath(link.href)?.lang).toBe(lang);
      }
      const sandbox = readings.at(-1)!.page.sections;
      expect(sandbox[1].intro).toContain('HTTP 200');
      expect(sandbox[1].callout).toContain('datevImportable=false');
      expect(JSON.stringify(sandbox)).not.toMatch(/\d{6}-\d|localhost|docs\.google/);
    }
  });
});
