import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import proof from '../../content/werk-17-proof.json';
import pictures from './werk-17-panels.json';
import runs from './werk-17-runs.json';

describe('Werk 17 execution evidence', () => {
  it('includes distinct native crops for each decision and editor segment', () => {
    const assets = Object.values(pictures);
    expect(assets).toHaveLength(18);
    const directory = new URL('../../../../public/workflow-evidence/werk-17/', import.meta.url);
    const files = [...Object.values(proof.images), ...assets].map(image => image.file);
    expect(readdirSync(directory).sort()).toEqual(files.sort());
    expect(new Set(assets.map(item => item.sha256)).size).toBe(assets.length);
    for (const { file, width, height, sha256 } of assets) {
      const png = readFileSync(new URL(file, directory));
      expect(png.toString('hex', 0, 8)).toBe('89504e470d0a1a0a');
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([width, height]);
      expect(createHash('sha256').update(png).digest('hex')).toBe(sha256);
    }
  });

  it('shows exactly one fresh proposal, a separate review for the conflict and no new effect on replay', () => {
    expect(runs).toEqual([
      { run: proof.order.execution, http: proof.order.http, drafts: 1, tasks: 1 },
      { run: proof.replay.execution, http: proof.replay.http, drafts: 0, tasks: 0 },
      { run: 10, http: 409, drafts: 0, tasks: 1 },
      { run: 95, http: 200, drafts: 0, tasks: 0 },
    ]);
  });
});
