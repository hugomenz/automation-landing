import { describe, expect, it } from 'vitest';
import { getPageByKey } from '../../content/page.registry';
import { datevEntries, designerEntries, mistralEntries, specialistEntries } from './catalogue-entries';
import { allCases, CatalogueEntry, filterCases, groupCases, technologyIndex } from './catalogue-filters';

describe('workflow directory', () => {
  const sample: CatalogueEntry[] = [
    { item: { id: 'read' }, platform: 'n8n', also: ['Lexware Office'], category: 'accounting' },
    { item: { id: 'review' }, platform: 'n8n', category: 'orders' },
    { item: { id: 'extra' }, platform: 'New ERP', category: 'property' },
  ];
  it('counts a case once globally, once per matching tool and once in its primary group', () => {
    expect(technologyIndex(sample)).toEqual(['all', 'n8n', 'Lexware Office', 'New ERP']);
    const results = filterCases(sample, allCases);
    expect(results.matches.size).toBe(sample.length);
    expect(results.technologies.get('all')).toBe(sample.length);
    expect(results.technologies.get('n8n')).toBe(2);
    expect(results.technologies.get('Lexware Office')).toBe(1);
    expect(groupCases(sample).flatMap(g => g.rows)).toEqual(sample);
    expect(groupCases([...sample, ...sample]).find(g => g.name === 'n8n')?.extraIds).toBe('review');
  });
  it('keeps each alternative count meaningful when the intersection is empty', () => {
    const selection = { technology: 'Lexware Office', task: 'orders' };
    const { matches, technologies, tasks } = filterCases(sample, selection);
    expect(matches.size).toBe(0);
    expect(tasks.get('accounting')).toBe(1);
    expect(technologies.get('n8n')).toBe(1);
    expect([...filterCases(sample, { ...selection, task: 'all' }).matches]).toEqual([sample[0]]);
    expect(filterCases(sample, allCases).matches.size).toBe(3);
  });
  it('follows the platform priorities and keeps the input order for the rest', () => {
    const entries: CatalogueEntry[] = ['Zulu ERP', 'Tryton', 'Mistral', 'Alpha ERP', 'DATEV', 'Make', 'n8n']
      .map(platform => ({ platform, category: 'accounting', item: { id: platform } }));
    expect(technologyIndex(entries)).toEqual(['all', 'n8n', 'Make', 'Mistral', 'DATEV', 'Tryton', 'Zulu ERP', 'Alpha ERP']);
    expect(groupCases(entries).map(group => group.name)).toEqual(technologyIndex(entries).slice(1));
  });

  for (const lang of ['de', 'en'] as const) {
    const page = getPageByKey(`cases-${lang}`);
    const items = (id: string) => page.sections.find(section => section.id === id)!.items!;
    const designer = designerEntries(items('power-automate-workflows'), lang);
    const mistral = mistralEntries(items('mistral-workflows'), lang);
    const extra = specialistEntries(lang);
    const datev = datevEntries(lang);
    const entries = [...designer, ...mistral, ...extra, ...datev];
    it(`groups seven DATEV cases without making a second copy in n8n in ${lang}`, () => {
      const group = groupCases(entries).find(group => group.name === 'DATEV')!;
      expect(group.rows).toEqual(datev);
      expect(group.rows).toHaveLength(7);
      expect(group.extraIds.split(' ')).toHaveLength(4);
      expect(datev.every(entry => entry.also?.includes('n8n'))).toBe(true);
      expect(technologyIndex(entries).slice(1, 5)).toEqual(['n8n', 'Mistral', 'Power Automate', 'DATEV']);
    });
    it(`keeps separate links and evidence for every specialist example in ${lang}`, () => {
      expect(new Set(entries.map(e => e.item.id)).size).toBe(entries.length);
      expect(new Set(entries.map(e => e.item.link!.href)).size).toBe(entries.length);
      expect(designer).toHaveLength(8);
      expect(designer.every(e => e.evidence?.includes('simul'))).toBe(true);
      expect(mistral).toHaveLength(9);
      expect(mistral.filter(e => e.evidence?.includes('Studio'))).toHaveLength(3);
      expect(mistral.filter(e => e.evidence?.includes(lang === 'de' ? 'ohne' : 'without'))).toHaveLength(6);
      const crm = extra.filter(e => e.platform === 'HubSpot');
      expect(crm.map(e => e.item.id)).toEqual([
        'hubspot-meeting-deadline', 'hubspot-list-replay', 'hubspot',
        'hubspot-overdue-tasks', 'hubspot-lead-owner', 'hubspot-note-check',
      ]);
      expect(crm.filter(e => e.also?.includes('n8n'))).toHaveLength(5);
      const sevdesk = extra.filter(e => e.platform === 'sevdesk');
      expect(sevdesk).toHaveLength(6);
      expect(sevdesk.slice(0, 3).map(e => e.item.id)).toEqual(['sevdesk-receipt', 'sevdesk-follow-up', 'sevdesk']);
      expect(sevdesk.at(-1)?.item.id).toBe('sevdesk-months');
      expect(sevdesk.filter(e => e.also?.includes('n8n'))).toHaveLength(5);
      for (const choice of technologyIndex(entries)) {
        const selected = filterCases(entries, { task: 'all', technology: choice });
        expect(selected.matches.size).toBe(filterCases(entries, allCases).technologies.get(choice));
      }
    });
    it(`retains the catalogue source images for the detail links in ${lang}`, () => {
      const covers = {
        'invoice-review': 'invoice-reconciliation', 'dolibarr-order': 'order-replay',
        'retry-repair': 'workflow-retry', 'receipt-journal': 'receipt-journal',
        'e-invoice': 'xrechnung', 'invoice-mail': 'invoice-inbox',
        'invoice-intake': 'duplicate-invoices', 'webhook-replay': 'order-replay',
      };
      const cards = page.sections.flatMap(s => s.items ?? []);
      for (const [id, file] of Object.entries(covers)) {
        const card = cards.find(item => item.id === id)!;
        expect(card.cover?.image.src).toBe('/case-evidence/cover-' + file + '.webp');
        expect(card.link?.href).toBeTruthy();
      }
    });
  }
});
