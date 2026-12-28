import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPageByKey } from './page.registry';

describe('n8n lab evidence in German and English', () => {
  const cases = [
    ['bundle-stock', 'bundles', 'K05', ['output', 'errors']],
    ['stuttgart-unloading', 'unloading', 'R04', ['late', 'replay']],
    ['property-handover', 'handover', 'C02', ['open', 'ready']],
  ] as const;

  for (const [id, slug, example, outputs] of cases) {
    it(`keeps the ${id} example traceable from input to output`, () => {
      const pair = (['de', 'en'] as const).map(lang => {
        const page = getPageByKey(`workflow-${id}-${lang}`);
        const flow = page.workflowOverview;
        if (!flow || !('image' in flow) || !flow.parts) throw new Error(page.path);
        const shots = page.sections.find(section => section.id === 'result')?.captures ?? [];
        expect(flow.featuredPart).toBe(1);
        expect(flow.resultPanel?.label).toContain(example);
        expect(flow.parts[2].alt).toContain(example);
        expect(shots[0].caption).toContain(example);
        expect(shots.every(item => item.caption?.trim())).toBe(true);
        const images = [flow.image, ...flow.parts, ...shots];
        const expected = ['', '-branch', '-rule', '-input'];
        if (slug === 'handover') expected.push('-missing', '-error');
        expected.push(...outputs.map(output => '-' + output));
        expect(images.map(image => image.src)).toEqual(
          expected.map(suffix => `/workflow-evidence/n8n-lab/${slug}${suffix}.png`),
        );
        for (const image of images) {
          expect(image.alt.trim()).toBeTruthy();
          const png = readFileSync(new URL(`../../../public${image.src}`, import.meta.url));
          expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([image.width, image.height]);
        }
        return images;
      });
      expect(pair[0].map(image => image.src)).toEqual(pair[1].map(image => image.src));
      expect(pair[0].every((image, i) => image.alt !== pair[1][i].alt)).toBe(true);
    });
  }
});
