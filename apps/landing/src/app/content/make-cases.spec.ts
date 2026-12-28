import { existsSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { MAKE_WORKFLOW_PAGES, MAKE_WORKFLOW_PATHS, makeWorkflowCards } from './make-cases';
import proof from './make-proof.json';

describe('Make Cloud test evidence', () => {
  it('links all six cases to their language-specific details from the catalogue dataset', () => {
    for (const lang of ['de', 'en'] as const) {
      const cards = makeWorkflowCards(lang);
      expect(cards).toHaveLength(6);
      for (const item of cards) {
        const path = MAKE_WORKFLOW_PATHS[item.id as keyof typeof MAKE_WORKFLOW_PATHS][lang === 'de' ? 0 : 1];
        expect(item.link?.href).toBe(path);
        const page = MAKE_WORKFLOW_PAGES.find(page => page.path === path)!;
        expect(page.hero.kicker).toContain('Make');
        expect(page.workflowOverview).toHaveProperty('image', item.preview);
        expect(page.workflowOverview?.evidenceKind).toBe('make-editor');
        const count = page.sections.find(section => section.id === 'result')?.captures?.length;
        if (item.id! in proof) expect(count).toBeGreaterThanOrEqual(5);
        else expect(count).toBe(1);
        expect(page.sections.find(section => section.id === 'result')?.items?.length).toBe(3);
      }
    }
  });

  it('pins real, distinct proof assets rather than editorial artwork', () => {
    const images = Object.values(proof).flatMap(({ canvas, parts, captures }) => [canvas, ...parts, ...captures]);
    expect(new Set(images.map(image => image.src)).size).toBe(images.length);
    expect(new Set(images.map(image => image.sha256)).size).toBe(images.length);
    for (const image of images) {
      expect(image.src.startsWith('/workflow-evidence/make/')).toBe(true);
      const file = new URL(`../../../public${image.src}`, import.meta.url);
      expect(existsSync(file), image.src).toBe(true);
      expect(createHash('sha256').update(readFileSync(file)).digest('hex')).toBe(image.sha256);
      expect(image.width).toBeGreaterThan(250);
      expect(image.height).toBeGreaterThan(90);
    }
  });
});