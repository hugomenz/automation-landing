import { selectedWorkflow, studioInvoiceCard } from '../../content/case-gallery';
import { mistralWorkflowCards } from '../../content/mistral-cases';
import { PAGE_PAIRS } from '../../content/page.helpers';
import { ACCOUNTING_DE, ACCOUNTING_EN } from '../../content/accounting';
import { MCP_PROJECTS_DE, MCP_PROJECTS_EN } from '../../content/mcp-projects';
import type { PageLanguage, SectionItem } from '../../content/page.types';
import type { CatalogueEntry } from './catalogue-filters';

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
  const accounting = de ? ACCOUNTING_DE : ACCOUNTING_EN;
  const expense = accounting.sections.flatMap(s => s.items ?? []).find(item => item.id === 'sevdesk');
  const projects = de ? MCP_PROJECTS_DE : MCP_PROJECTS_EN;
  return [
    { category: 'communication', platform: 'HubSpot',
      evidence: de ? 'Vorschau im Testkonto' : 'Test account preview', item: selectedWorkflow('hubspot', lang) },
    ...(expense ? [{
      category: 'accounting', platform: 'sevdesk', evidence: de ? 'Manueller Test' : 'Manual test',
      item: { ...expense, link: { label: de ? 'Beleg ansehen' : 'See receipt', href: PAGE_PAIRS.accounting[i] + '#sevdesk' } },
    }] : []),
    ...projects.sections.map(section => ({
      category: section.id === 'csv-reconcile' ? 'accounting' : 'communication',
      platform: 'MCP', evidence: de ? 'Lokaler Test' : 'Local test',
      item: {
        id: section.id, title: section.heading, body: section.intro,
        link: { label: de ? 'Test ansehen' : 'See test', href: PAGE_PAIRS.mcpProjects[i] + '#' + section.id },
      },
    })),
  ];
}
