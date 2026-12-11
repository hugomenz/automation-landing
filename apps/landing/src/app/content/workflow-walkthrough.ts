import type { PageLanguage, PageSection, SectionItem } from './page.types';

type WalkthroughRow = readonly [title: string, body: string];

export interface WorkflowWalkthrough {
  readonly steps: readonly WalkthroughRow[];
  readonly run: string;
  readonly checks: readonly WalkthroughRow[];
}

function items(rows: readonly WalkthroughRow[]): readonly SectionItem[] {
  return rows.map(([title, body]) => ({ title, body }));
}

export function workflowSteps(lang: PageLanguage, steps: WorkflowWalkthrough['steps']): PageSection {
  return {
    id: 'steps',
    heading: lang === 'de' ? 'So läuft der Workflow' : 'How the workflow runs',
    layout: 'ledger',
    ordered: true,
    items: items(steps),
  };
}

export function workflowChecks(lang: PageLanguage, walkthrough: WorkflowWalkthrough): PageSection {
  return {
    id: 'result',
    heading: lang === 'de' ? 'Was der Test gezeigt hat' : 'What the test showed',
    intro: walkthrough.run,
    layout: 'list',
    items: items(walkthrough.checks),
  };
}
