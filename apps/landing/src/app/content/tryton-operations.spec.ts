import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { getPageByKey, getPageLinks } from './page.registry';
import manifest from './tryton-log-crops.json';

const originals = {
  'complaint': '0983b06d552c9df908013fc565447155926ac0ddb9f76a71ca25ef0f7cf7841e',
  'complaint-list': '06ef7be7cae03bfa4a3f8904dd570ae4133cd9dafa07631e40f411608fd14f5c',
  'conflict-log': 'e0aea6855a5c31b6f3cd7ae150df7975615935a27b64631ac416cbb292b6f5c6',
  'purchase': 'e78dc18bd75403a73a34b4cd712734cdf7a84d7c9122315db5f2c5c6084eb450',
  'full-receipt': 'e58892cf380d901769e83b2f11bccfd6245758c6b3b70c6459053cfec30e0e33',
  'first-receipt': '272b41d500d0775f069d0498ff4664f900512fdf43c5fe1798af9ac86e17a062',
  'balance-log': 'c6fe8fc7840ef52af5949a4d5a0c691b2972d16a09d522bf70cb67767a7744e5',
  'final-receipt': '9f5d47b7ffa674b49d080a8bddd2a525af1c0683a183f872fcbefaad5e23ed51',
  'receipts': 'ede31ffa5c0ecc71788fea1a8a696b1ac4d060c62ebc4e5ca0ab9e7650a72cbc',
} as const;

describe('Tryton complaints and goods receipts', () => {
  for (const [key, crop] of Object.entries(manifest.crops)) {
    it(`reproduces all pixels of the archived ${key} by restoring only white margins`, () => {
      const png = readFileSync(new URL(`../../../public/workflow-evidence/tryton/${key}.png`, import.meta.url));
      expect(crop.sourceSha256).toBe(originals[key as keyof typeof originals]);
      expect([crop.x, crop.y, crop.sourceWidth, crop.sourceHeight]).toEqual([0, 0, 1280, 900]);
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([crop.width, crop.height]);

      // These two fixed PNGs each contain one IDAT immediately after IHDR, with unfiltered RGBA8 rows.
      expect([...png.subarray(24, 29)]).toEqual([8, 6, 0, 0, 0]);
      expect(png.toString('ascii', 37, 41)).toBe('IDAT');
      const rows = inflateSync(png.subarray(41, 41 + png.readUInt32BE(33)));
      const stride = crop.width * 4;
      expect(rows.length).toBe((stride + 1) * crop.height);
      const pixels = createHash('sha256');
      const restored = Buffer.alloc(crop.sourceWidth * crop.sourceHeight * 4, 255);
      for (let y = 0; y < crop.height; y++) {
        const offset = y * (stride + 1);
        if (rows[offset] !== 0) throw Error('Expected an unfiltered scanline');
        const row = rows.subarray(offset + 1, offset + 1 + stride);
        pixels.update(row);
        row.copy(restored, y * crop.sourceWidth * 4);
      }
      expect(pixels.digest('hex')).toBe(crop.pixelSha256);
      expect(createHash('sha256').update(restored).digest('hex')).toBe(crop.sourcePixelSha256);
    });
  }

  for (const lang of ['de', 'en'] as const) {
    const de = lang === 'de';
    const catalogue = getPageByKey(`cases-${lang}`);
    const complaint = getPageByKey(`workflow-tryton-complaint-${lang}`);
    const receipt = getPageByKey(`workflow-tryton-receipt-${lang}`);

    it(`links all three Tryton examples and pairs both new pages in ${lang}`, () => {
      const cards = catalogue.sections.find(s => s.id === 'tryton-drafts')!.items!;
      expect(cards.map(card => card.link?.href)).toEqual([
        getPageByKey(`workflow-tryton-drafts-${lang}`).path, complaint.path, receipt.path,
      ]);
      for (const page of [complaint, receipt]) {
        const card = cards.find(c => c.link?.href === page.path)!;
        expect(getPageLinks(catalogue)).toContainEqual(card.link);
        expect(page.workflowOverview).toMatchObject({ image: card.preview, evidenceKind: 'local-check' });
        expect(getPageLinks(page).some(link => link.href === catalogue.path)).toBe(true);
        const scope = page.sections[1].intro;
        expect(scope).toMatch(de ? /Datei.*n8n-Kommandozeile/ : /file.*n8n CLI/);
        expect(scope).toContain('Proteus');
        expect(scope).toContain('Tryton');
        expect(JSON.stringify(page)).not.toMatch(/drive\.google|trello\.com|Bearer |C:\\\\Users|Dolibarr|\.zip|[0-9a-f]{64}/i);
      }
    });

    it(`keeps the reported four and the conflicting three separate in ${lang}`, () => {
      expect(complaint.hero.lead).toMatch(de ? /vier.*drei/ : /four.*three/);
      expect(complaint.workflowOverview?.caption).toMatch(/MENZ-RMA-025.*MENZ-PO-001/);
      expect(complaint.sections[1].captures![1].caption).toContain('conflict');
    });

    it(`distinguishes final Tryton views from the earlier balance log in ${lang}`, () => {
      expect(receipt.hero.lead).toMatch(de ? /fünf A.*zwei B.*sechs A.*ein B/ : /five units of A.*two of B.*six of A.*one of B/);
      const result = receipt.sections[1];
      expect(result.items![1].body).toContain(de ? 'Endstand' : 'final state');
      expect(result.captures![2].src).toContain('balance-log.png');
      expect(result.captures![2].caption).toMatch(de ? /zweiten Kopie.*MENZ-DN-026.*Protokoll/ : /separate copy.*MENZ-DN-026.*event log/);
      expect(result.captures![4].caption).toContain('MENZ-DN-032');
    });

    it(`identifies both historical log extracts in the page and viewer in ${lang}`, () => {
      const label = de ? 'Archivierter Protokollauszug' : 'Historical log extract';
      const conflict = complaint.sections[1].captures![1];
      const balance = receipt.sections[1].captures![2];
      expect(conflict).toMatchObject({ width: 585, height: 210 });
      expect(conflict.doubleZoom).toBeFalsy();
      expect(balance).toMatchObject({ width: 334, height: 645, doubleZoom: true });
      for (const log of [conflict, balance]) {
        expect(log.caption).toContain(label);
        expect(log.alt).toContain(label);
      }
    });

    it(`pins seven original screenshots and two reviewed log crops in ${lang}`, () => {
      const images = [complaint, receipt].flatMap(page => {
        const o = page.workflowOverview!;
        if (!('image' in o)) throw Error(page.path);
        return [o.image, ...page.sections[1].captures!];
      });
      expect(images.map(i => i.src)).toEqual(Object.keys(originals).map(name => `/workflow-evidence/tryton/${name}.png`));
      for (const image of images) {
        const file = readFileSync(new URL(`../../../public${image.src}`, import.meta.url));
        const key = image.src.split('/').pop()!.slice(0, -4) as keyof typeof originals;
        const expected = key === 'conflict-log' || key === 'balance-log' ? manifest.crops[key].pngSha256 : originals[key];
        expect(createHash('sha256').update(file).digest('hex')).toBe(expected);
        expect([file.readUInt32BE(16), file.readUInt32BE(20)]).toEqual([image.width, image.height]);
      }
    });
  }
});
