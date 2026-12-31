import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { getAbsoluteHreflangAlternates, getPageByPath, getPageLinks } from './page.registry';
import { readErrorReading } from './wissen-read-error';

const paths = ['/wissen/xrechnung-datei-nicht-lesbar/', '/en/insights/xrechnung-unreadable-file/'] as const;
const source = '/workflow-evidence/captures/xrechnung-error.webp';
const original = 'a4d7dae2c06594927bf0aee9a14fa187d7c00f5c545d4d743adf12b0722ccec3';

describe('unreadable XRechnung editorial article', () => {
  it.each(['de', 'en'] as const)('preserves the original run 15 output and limits in %s', lang => {
    const de = lang === 'de', i = de ? 0 : 1;
    const { item, page } = readErrorReading(lang);
    expect(page.path).toBe(paths[i]);
    expect(page.header!.languagePath).toBe(paths[1 - i]);
    const registered = getPageByPath(page.path);
    expect(registered.key).toBe(page.key);
    expect(registered.seo.canonicalPath).toBe(paths[i]);
    expect(getAbsoluteHreflangAlternates(registered)).toHaveLength(3);
    const index = getPageByPath(de ? '/wissen/' : '/en/insights/');
    expect(item.id).toBe('xrechnung-read-error');
    expect(getPageLinks(index).filter(link => link.href === page.path)).toHaveLength(1);
    expect(page.sections.map(s => s.id)).toEqual(['lesen-und-pruefen', 'testergebnis', 'bueroablauf', 'erste-pruefung', 'praxisfall']);
    const evidence = page.sections[1];
    expect(item.body).toBe(de
      ? 'Eine XML-Datei lässt sich nicht einlesen. Der n8n-Test zeigt, welche Meldung der Workflow zurückgibt und was Ihr Team als Nächstes prüfen kann.'
      : 'An XML file cannot be read. The n8n test shows the returned message and what your team can check next.');
    expect(evidence.paragraphs).toEqual([de
      ? 'Ein grünes Häkchen neben der n8n-Ausgabe bedeutet nicht, dass die Rechnungsdaten lesbar sind. Prüfen Sie auch das zurückgegebene Ergebnis.'
      : 'DATEI_NICHT_LESBAR means file unreadable. The message asks for a local check and a readable sample copy. A green check next to the n8n output does not mean the invoice data is readable.']);
    expect(evidence.editorialProof).toEqual([
      { label: 'laufId', value: '15' },
      { label: 'dateiname', value: 'xml-fehler-demo.xml' },
      { label: 'status', value: 'DATEI_NICHT_LESBAR' },
      { label: 'naechsterSchritt', value: 'Datei lokal prüfen und eine lesbare Beispielkopie hochladen.' },
    ]);
    expect(evidence.editorialProofSource).toMatchObject({ src: source, width: 404, height: 291 });
    expect(createHash('sha256').update(readFileSync(new URL('../../../public' + source, import.meta.url))).digest('hex')).toBe(original);
    expect(page.sections.filter(s => s.editorialCalloutKind === 'limit')).toHaveLength(1);
    expect(evidence.callout).toMatch(de
      ? /automatische Reparatur.*abgesendete E-Mail.*erneuter Import.*ERP-Anbindung.*Buchung wurden nicht getestet/
      : /Automatic repair.*email sent.*new import.*ERP connection.*accounting entry were not tested/);
    expect(page.sections[2].heading).toMatch(de ? /könnte/ : /could/);
    expect(page.sections[3].points).toHaveLength(4);
    expect(page.sections[4].links).toHaveLength(1);
    expect(page.sections[4].links![0].href).toBe(de ? '/workflows/e-rechnung/#read-error' : '/en/cases/e-invoicing/#read-error');
    expect(page.finalCta.action.contactFormVariant).toBe('invoice-review');
    expect(page.finalCta.action.contactContext).toBe('process-automation');
    const text = JSON.stringify([item, page.hero, page.sections]);
    expect(text).not.toMatch(/beschädigte XML-Datei|damaged XML file|grüner Ausführungsindikator|green execution indicator/);
    expect(text).not.toMatch(/BR-CO-16|PrepaidAmount|119,00|119\.00|Hugo Martin|docs\.google|drive\.google|2026-/);
  });
});
