import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { HUBSPOT_PAGES, hubSpotCards } from './hubspot-checks';

// SHA-256 of the 23 approved crops, in graph and result order.
const fingerprints = [
  '72d2bf3c92e90cf52655cdb868d51dacaade3e3a6d866873f9d0317238031210', // B01.png
  'd42a797bac86e326439d03214480a971c0ebe10ee2636458a188104cc0aac81f', // B02.png
  '4989cc9a32dd8a6ea6b795c44a2f37c6f402325df3d0e61e83c10852fead03cb', // B03.png
  '4fbe9700e8d976d2ff24f9ca8222a7ab98e24455597c36b973baf005a681332f', // B04.png
  'c42ccfca9cd3ef3b8db212834c74479e134aa13791fb950f8284f839860d066a', // B05.png
  'be0ca14c2da18e1625e8df021cccb11819cd30052453a46fbc5f9bd9c716a6f4', // C01.png
  'e2048641476000710da0e6777b87dc8d1c0ee0c3dd339810c545e0068f09dbcc', // C02.png
  'e140a06e51c890344cb3ad29ac7b78c7d59bbc578f277e07b69647a854bc3091', // C03.png
  'dea3eb25a597cf202ea629294eaa7dde0ad360485fb6703b18299f378eb32cd4', // C04.png
  '70b553a53cc6f81109dd1def5ea35c5b8607afcdc59cc1e22f1a9d2133d020da', // C05.png
  'ffa253326b2e2b00a20c54f45ff243686f4ed4b978d86f6d14fe569dd0061da8', // A01.png
  'b33615f323d46e437fbc7db26c989e242756b97de4fd1fdcaf76833ed28899d4', // A02.png
  'fdd1ccf14900f370ec3e7d372bd1cc2618c6487248c0ebc9bdb94633a6a49c4f', // A03.png
  '5a6180df3fc42e0d92e0eb8c99182008da5e2d8a8ecf62f5853ea9a61632ab07', // A04.png
  '2f47344d62d88ec083de3dbc5d185f1048055b2df8444f6f88406282e3a57ac4', // A05.png
  '71cb892d5db211bdf224fea66bd3f14282484bc8959e525d951ed3262fab62de', // D01.png
  '19d2c22211689d6213d74ce22bc04ddbc2351265dedb4f7673b4c6f34a7cbe69', // D02.png
  'd0e97451d12704e6bf9cb3208e414eaad50add288c376a30e8eab271b0b55a12', // D03.png
  '21be220dd196b78190906467f4a7ad4de5520bd05195b62e4ebf44867d0a58a7', // D04.png
  '00c0effd7508e2dc6501577f8def65488f1719179687186e899a5fb90001fe4b', // E01.png
  '0130d51e4859adf82f5087160f95a4fe45271d8268a4286a4171477cf9fbb357', // E02.png
  '15e271f1b4d51e3fdb94dda5d45fa1f80544156ce708b8abcee18b1d424300bf', // E03.png
  '4f52e3d215826ab2f4fcd20714801705d506ba34a7740f3c5294dea9b8844c88', // E04.png
];

describe('HubSpot test data in local n8n runs', () => {
  for (const lang of ['de', 'en'] as const) {
    it(`links five separate checks and preserves the exact images in ${lang}`, () => {
      const pages = HUBSPOT_PAGES.filter(page => page.lang === lang);
      expect(pages.map(p => p.path)).toEqual(hubSpotCards(lang).map(c => c.link?.href));
      expect(pages.map(p => p.sections[1].captures!.length)).toEqual([4, 4, 4, 3, 3]);
      const images = pages.flatMap(page => {
        const overview = page.workflowOverview!;
        if (!('image' in overview)) throw Error(page.path);
        return [overview.image, ...page.sections[1].captures!];
      });
      expect(new Set(images.map(image => image.src)).size).toBe(23);
      expect(images.map(image => {
        const png = readFileSync(new URL(`../../../public${image.src}`, import.meta.url));
        expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([image.width, image.height]);
        expect(image.alt).toBeTruthy();
        expect(image.doubleZoom).toBe(true);
        return createHash('sha256').update(png).digest('hex');
      })).toEqual(fingerprints);
      for (const page of pages) {
        expect(page.hero.kicker).toContain('HubSpot DevTest');
        expect(page.hero.kicker).toContain(lang === 'de' ? 'manuelle' : 'manual');
      }
      expect(pages[0].hero.lead).toContain('73');
      const replay = pages[1].sections[1].items![0].body;
      expect(replay).toBe(lang === 'de' ? 'Drei bekannte Schlüssel, null neue.' : 'Three known keys, zero new keys.');
      expect(replay).not.toBe(pages[0].sections[1].items![0].body);
    });
  }
});
