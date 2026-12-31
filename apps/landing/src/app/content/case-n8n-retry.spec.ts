import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPageByPath, getPageByKey } from './page.registry';
import { n8nCaptures } from './workflow-captures';

const ORIGINALS = [
  ['o123-history.png', '186677f89d32c70bc7fa8e09ba8327c6d5d0377bdd9349d5ab21e0bc6d4e0909'],
  ['o123-editor.png', '6f57ee79f0ca6ebf33ecc15a8f2d706816a9e1ffd3d6e20e93c06ee65aa1087f'],
  ['o123-settings.png', '316ecbccad35a1269159067e339b12115de3e0e083100d6cafe688187bbca70f'],
  ['o123-retry.png', 'fdccd31f4ae85e87bfd37afcbdb2a7ba41ac6d18cf5a37130a886bbb00224216'],
  ['o123-key.png', 'af2f2279e1ff342c53e63e1fc8f75e45bc1d91ac6235d6f51e6494bff60e5fcb'],
  ['o123-replay.png', 'f0b070ea492560cf0dd74922a4f5c072e4b09002361f9066aea55de579c6ae90'],
] as const;

describe('local retry case with original n8n screenshots', () => {
  it.each(['de', 'en'] as const)('uses the exact local originals and preserves the diagram and archived protocols (%s)', lang => {
    const captures = n8nCaptures('retry-repair', lang);
    expect(captures).toHaveLength(8);
    for (const [index, [filename, hash]] of ORIGINALS.entries()) {
      const screenshot = captures[index];
      expect(screenshot.src).toBe('/workflow-evidence/captures/' + filename);
      expect([screenshot.width, screenshot.height]).toEqual([1440, 900]);
      const bytes = readFileSync(new URL(`../../../public${screenshot.src}`, import.meta.url));
      expect(bytes.readUInt32BE(16)).toBe(1440);
      expect(bytes.readUInt32BE(20)).toBe(900);
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(hash);
    }
    expect(captures.slice(6).map(c => c.src)).toEqual([
      '/workflow-evidence/captures/retry-before.webp',
      '/workflow-evidence/captures/retry-rollback.webp',
    ]);
    const page = getPageByPath(lang === 'de' ? '/workflows/n8n/retry-reparatur/' : '/en/cases/n8n/retry-repair/');
    expect(page.workflowOverview?.evidenceKind).toBe('local-check');
    expect(page.sections.flatMap(s => s.captures ?? [])).toEqual(captures);
    const catalogue = getPageByKey(`cases-${lang}`).sections.find(s => s.id === 'cases')!;
    const card = catalogue.items!.find(c => c.id === 'retry-repair')!;
    expect(card.preview?.src).toBe(captures[0].src);
    expect(catalogue.intro).toMatch(/n8n Cloud/);
    expect(catalogue.intro).toMatch(/lokalen n8n-Instanz|local n8n instance/);
    expect(JSON.stringify([page.workflowOverview, page, card, catalogue.intro])).not.toMatch(/kein Editor|keine Editor-Aufnahme|ohne Editor-Aufnahme|no editor|without an editor capture/i);
  });
});
