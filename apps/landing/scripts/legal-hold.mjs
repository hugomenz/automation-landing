// These strings identify the local legal fixtures, not arbitrary sample addresses.
export const legalPaths = ['/impressum/', '/datenschutz/', '/en/legal/', '/en/privacy/'];

const markers = [
  'Lokale Vorschau mit Beispieldaten', 'Local preview with sample data',
  'kontakt@example.invalid', 'contact@example.invalid',
  'datenschutz@example.invalid', 'privacy@example.invalid',
];

export function hasLegalFixture(content) {
  return markers.some(marker => content.includes(marker));
}

export function isLegalPreviewLink(href, base, origin) {
  const url = URL.parse(href, base);
  if (!url || url.origin !== origin) return false;
  const path = url.pathname.replace(/(?:\/index\.html|\/+)$/, '') + '/';
  return legalPaths.includes(path);
}
