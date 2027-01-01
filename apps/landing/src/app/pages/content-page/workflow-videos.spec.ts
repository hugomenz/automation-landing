import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PAGE_REGISTRY } from '../../content/page.registry';
import { WORKFLOW_VIDEOS, workflowFilm } from './workflow-videos';

describe('workflow films', () => {
  it('pins each selected film to exactly one detail page per language', () => {
    const ids = Object.keys(WORKFLOW_VIDEOS).sort();
    expect(ids).toHaveLength(20);
    for (const lang of ['de', 'en']) {
      const shown = PAGE_REGISTRY.filter(page => page.lang === lang)
        .map(page => workflowFilm(page.key)).filter(Boolean);
      expect(shown.sort()).toEqual(ids);
    }
  });

  it('ships one local MP4 and poster per published film, without extra assets', () => {
    const directory = new URL('../../../../public/workflow-videos/', import.meta.url);
    const expected = Object.keys(WORKFLOW_VIDEOS).flatMap(id => [id + '.mp4', id + '.webp']).sort();
    expect(readdirSync(directory).sort()).toEqual(expected);
    for (const filename of expected) {
      const file = readFileSync(new URL(filename, directory));
      expect(file.length).toBeGreaterThan(100);
      expect(file.toString('ascii', filename.endsWith('.mp4') ? 4 : 8, filename.endsWith('.mp4') ? 8 : 12))
        .toBe(filename.endsWith('.mp4') ? 'ftyp' : 'WEBP');
    }
  });

  it('never promotes a film on an index, a service, a post or an unrelated detail page', () => {
    for (const page of PAGE_REGISTRY) {
      const id = workflowFilm(page.key);
      if (!id) continue;
      expect(page.workflowOverview).toBeDefined();
      expect(page.key).toBe(`workflow-${id}-${page.lang}`);
      expect(page.path.startsWith(page.lang === 'de' ? '/workflows/' : '/en/cases/')).toBe(true);
    }
  });
});
