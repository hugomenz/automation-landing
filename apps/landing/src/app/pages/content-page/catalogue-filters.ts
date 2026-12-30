import type { SectionItem } from '../../content/page.types';

export interface CatalogueEntry {
  readonly item: SectionItem;
  readonly category: string;
  readonly platform: string;
  readonly also?: readonly string[];
  readonly evidence?: string;
}

export interface Selection {
  readonly task: string;
  readonly technology: string;
}

export const allCases: Selection = { task: 'all', technology: 'all' };

export function technologiesOf(entry: CatalogueEntry): readonly string[] {
  return [entry.platform, ...(entry.also ?? [])];
}

const TECHNOLOGY_PRIORITY = [
  'n8n', 'Make', 'Mistral', 'Power Automate', 'DATEV', 'Lexware Office',
  'sevdesk', 'HubSpot', 'Dolibarr', 'Tryton',
] as const;

export function technologyIndex(entries: readonly CatalogueEntry[]): string[] {
  const names = new Set(entries.flatMap(technologiesOf));
  const prioritized = TECHNOLOGY_PRIORITY.filter(name => names.delete(name));
  return ['all', ...prioritized, ...names];
}

export function filterCases(entries: readonly CatalogueEntry[], selection: Selection) {
  const tasks = new Map<string, number>();
  const technologies = new Map<string, number>();
  const matches = new Set<CatalogueEntry>();
  function count(group: Map<string, number>, key: string) {
    group.set(key, (group.get(key) ?? 0) + 1);
  }

  // Each option shows what would remain given the OTHER filter, even at zero.
  for (const entry of entries) {
    const names = new Set(technologiesOf(entry));
    const inTask = selection.task === 'all' || selection.task === entry.category;
    const inTechnology = selection.technology === 'all' || names.has(selection.technology);
    if (inTask) {
      count(technologies, 'all');
      for (const name of names) count(technologies, name);
    }
    if (inTechnology) {
      count(tasks, 'all');
      count(tasks, entry.category);
    }
    if (inTask && inTechnology) matches.add(entry);
  }
  return { matches, tasks, technologies };
}

// A test can mention several products, but it has just one home in the directory.
export function groupCases(entries: readonly CatalogueEntry[]) {
  const groups = new Map<string, CatalogueEntry[]>();
  for (const entry of entries) {
    const group = groups.get(entry.platform) ?? [];
    group.push(entry);
    groups.set(entry.platform, group);
  }
  return technologyIndex(entries).flatMap(name => {
    const rows = groups.get(name);
    return rows ? [{ name, rows, extraIds: rows.slice(3).map(row => row.item.id).join(' ') }] : [];
  });
}
