import { selectedWorkflow, studioInvoiceCard } from '../../content/case-gallery';
import { DATEV_CASE_IDS, datevCard, datevCategory } from '../../content/datev-paths';
import { hubSpotCards } from '../../content/hubspot-checks';
import { mistralWorkflowCards } from '../../content/mistral-cases';
import { sevdeskCards } from '../../content/sevdesk';
import { PAGE_PAIRS } from '../../content/page.helpers';
import { ACCOUNTING_DE, ACCOUNTING_EN } from '../../content/accounting';
import type { PageLanguage, SectionItem } from '../../content/page.types';
import type { CatalogueEntry } from './catalogue-filters';

export function datevEntries(lang: PageLanguage): CatalogueEntry[] {
  return DATEV_CASE_IDS.map(id => ({
    category: datevCategory(id),
    platform: 'DATEV',
    also: ['n8n'],
    evidence: lang === 'de' ? 'Lokaler Test' : 'Local test',
    item: datevCard(id, lang),
  }));
}

const designerTasks: Readonly<Record<string, string>> = {
  'power-automate-form-intake': 'communication',
  'power-automate-attachment-intake': 'communication',
  'power-automate-document-routing': 'communication',
  'power-automate-reconciliation': 'orders',
  'power-automate-review-queue': 'communication',
  'power-automate-duplicate-recovery': 'repair',
  'power-automate-overdue-tasks': 'communication',
  'power-automate-operations-summary': 'communication',
};

export function designerEntries(items: readonly SectionItem[], lang: PageLanguage): CatalogueEntry[] {
  return items.map(item => ({
    category: designerTasks[item.id!] ?? 'communication',
    platform: 'Power Automate',
    evidence: lang === 'de' ? 'Designerübung mit simulierten Verbindungen' : 'Designer exercise with simulated connections',
    item,
  }));
}

// Keep invoice OCR as a separate result. Its anchor shows different evidence on the delivery-note page.
export function mistralEntries(studio: readonly SectionItem[], lang: PageLanguage): CatalogueEntry[] {
  const manual = [studioInvoiceCard(lang), ...studio];
  const local = mistralWorkflowCards(lang).filter(card => !manual.some(test => test.id === card.id));
  return [
    ...manual.map(item => ({
      category: 'communication', platform: 'Mistral',
      evidence: lang === 'de' ? 'Manueller Test in Mistral Studio' : 'Manual test in Mistral Studio',
      item,
    })),
    ...local.map(item => ({
      category: item.id === 'order-tool' ? 'orders' : 'communication', platform: 'Mistral',
      evidence: lang === 'de' ? 'Lokaler Test ohne Mistral-Anbindung' : 'Local test without a Mistral connection',
      item,
    })),
  ];
}

// Reuse the titles, evidence and destinations of the existing specialist pages.
export function specialistEntries(lang: PageLanguage): CatalogueEntry[] {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  const invoiceChecks = sevdeskCards(lang).map(item => sevdeskEntry(item, lang));
  const accounting = de ? ACCOUNTING_DE : ACCOUNTING_EN;
  const expense = accounting.sections.flatMap(s => s.items ?? []).find(item => item.id === 'sevdesk');
  const crmChecks = hubSpotCards(lang).map(item => ({
    category: item.id === 'hubspot-list-replay' ? 'repair' : 'communication',
    platform: 'HubSpot',
    also: ['n8n'],
    evidence: de ? 'Testdaten manuell übertragen' : 'Test data transferred by hand',
    item,
  }));
  return [
    ...crmChecks.slice(0, 2),
    { category: 'communication', platform: 'HubSpot',
      evidence: de ? 'Vorschau im Testkonto' : 'Test account preview', item: selectedWorkflow('hubspot', lang) },
    ...crmChecks.slice(2),
    ...invoiceChecks.slice(0, 2),
    ...(expense ? [{
      category: 'accounting', platform: 'sevdesk', evidence: de ? 'Manueller Test' : 'Manual test',
      item: { ...expense, link: { label: de ? 'Beleg ansehen' : 'See receipt', href: PAGE_PAIRS.accounting[i] + '#sevdesk' } },
    }] : []),
    ...invoiceChecks.slice(2),
  ];
}

function sevdeskEntry(item: SectionItem, lang: PageLanguage): CatalogueEntry {
  return {
    category: 'accounting', platform: 'sevdesk', also: ['n8n'], item,
    evidence: lang === 'de' ? 'Manueller CSV-Export · n8n lokal' : 'Manual CSV export · Local n8n',
  };
}
