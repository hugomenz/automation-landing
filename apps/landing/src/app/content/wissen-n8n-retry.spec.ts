import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { retryReading } from './wissen-n8n-retry';

const ORIGINALS = [
  ['o123-history.png', '186677f89d32c70bc7fa8e09ba8327c6d5d0377bdd9349d5ab21e0bc6d4e0909'],
  ['o123-settings.png', '316ecbccad35a1269159067e339b12115de3e0e083100d6cafe688187bbca70f'],
  ['o123-retry.png', 'fdccd31f4ae85e87bfd37afcbdb2a7ba41ac6d18cf5a37130a886bbb00224216'],
  ['o123-replay.png', 'f0b070ea492560cf0dd74922a4f5c072e4b09002361f9066aea55de579c6ae90'],
] as const;

describe('original O-123 editor evidence', () => {
  it.each(['de', 'en'] as const)('shows exact original screenshots only for the repaired run (%s)', lang => {
    const { page } = retryReading(lang);
    const [before, repaired, independentTrigger] = page.sections;
    expect(before.captures).toBeUndefined();
    expect(independentTrigger.captures).toBeUndefined();
    expect(repaired.captures).toHaveLength(4);
    for (const [index, [filename, hash]] of ORIGINALS.entries()) {
      const screenshot = repaired.captures![index];
      expect(screenshot.src).toBe('/workflow-evidence/captures/' + filename);
      expect([screenshot.width, screenshot.height]).toEqual([1440, 900]);
      const bytes = readFileSync(new URL(`../../../public${screenshot.src}`, import.meta.url));
      expect(bytes.readUInt32BE(16)).toBe(1440);
      expect(bytes.readUInt32BE(20)).toBe(900);
      expect(createHash('sha256').update(bytes).digest('hex')).toBe(hash);
    }
    expect(repaired.captures![0].caption).toMatch(/lokalen Test|local test/);
    expect(repaired.captures![2].caption).toContain('O-123');
    expect(repaired.captures![3].caption).toContain('delivery_id 1');
    expect(page.editorial?.heroEvidence).toBeUndefined();
  });
});
