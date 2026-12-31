import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getPageByKey } from './page.registry';
import proof from './werk-17-proof.json';

describe('Werk 17 local n8n test', () => {
  it('keeps the original workflow images and lab report at native resolution', () => {
    const images = Object.values(proof.images);
    expect(new Set(images.map(image => image.sha256)).size).toBe(9);
    for (const { file, width, height, sha256 } of images) {
      const png = readFileSync(new URL('../../../public/workflow-evidence/werk-17/' + file, import.meta.url));
      expect(png.toString('hex', 0, 8)).toBe('89504e470d0a1a0a');
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([width, height]);
      expect(createHash('sha256').update(png).digest('hex')).toBe(sha256);
    }
  });

  it('links the replay to the held proposal and keeps the two traces distinct', () => {
    const { order, replay } = proof;
    expect(order.units - order.available).toBe(order.missing);
    expect(order).toMatchObject({ state: 'PURCHASE_HOLD', review: 'PENDING', dispatch: 'BLOCKED', http: 202 });
    expect(replay).toMatchObject({ ref: order.ref, origin: order.execution, state: 'REPLAY', http: 200 });
    expect(replay).not.toHaveProperty('draft');
    const trace = [order.execution, ...order.subworkflows, replay.execution, ...replay.subworkflows];
    expect(new Set(trace).size).toBe(trace.length);
  });

  it.each(['de', 'en'] as const)('connects the catalogue to the complete local preview and labels the evidence (%s)', lang => {
    const page = getPageByKey(`workflow-werk-17-${lang}`);
    const card = getPageByKey(`cases-${lang}`).sections.flatMap(s => s.items ?? []).find(c => c.id === 'werk-17');
    expect(card?.link?.href).toBe(page.path);
    expect(page.workflowOverview).toMatchObject({
      image: card?.preview,
      caption: expect.stringMatching(/n8n-Vorschau|n8n preview/),
      resultPanel: {
        label: expect.stringContaining('M-17'),
        outcome: expect.stringMatching(/^7 /),
        rows: [[expect.any(String), '12'], [expect.any(String), '5'], [lang === 'de' ? 'Prüfung' : 'Review', lang === 'de' ? 'Offen' : 'Pending']],
      },
    });
    expect(page.seo.openGraph.imagePath).toBe(card?.preview?.src);
    expect(page.hero.lead).toMatch(/Im Beispiel Werk 17|In this example, Werk 17/);
    const result = page.sections.find(s => s.id === 'result')!;
    expect(result.evidence?.caption).toMatch(/Prüfbericht|test report/);
    expect(result.evidence?.src).toBe('/workflow-evidence/werk-17/execution-report.png');
    expect(proof.executions).toBe(proof.cases + proof.children);
    expect(result.intro).toContain(String(proof.executions));
    expect(result.intro).toMatch(/kein KI-Modell|No AI model/);
    expect(result.items?.[0].body).toContain(proof.order.draft);
    expect(result.items?.[1].body).toContain('#' + proof.order.execution);
    expect(result.items?.[1].body).toContain('#' + proof.replay.execution);
    expect(JSON.stringify(result.items)).toMatch(/ERP ist simuliert|ERP is simulated/);
    expect(page.sections.find(s => s.id === 'screenshots')?.captures).toHaveLength(7);
  });
});
