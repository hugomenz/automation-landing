import type { PageLanguage } from './page.types';

export type ProjectKey = 'automation-lab' | 'menz-ui';

interface ProjectImage {
  readonly src: string;
  readonly srcset: string;
  readonly width: number;
  readonly height: number;
  readonly alt: string;
}

interface ProjectDefinition {
  readonly name: string;
  readonly title: string;
  readonly status: string;
  readonly description: string;
  readonly demoUrl: string;
  readonly demoLabel: string;
  readonly repoLabel: string;
  readonly repoUrl: string;
  readonly image: ProjectImage;
}

const automationRoot = 'https://hugomenz.github.io/automation-portfolio/';
const menzUiRoot = 'https://hugomenz.github.io/menz-design-system/';

export const projectUrls = {
  automationLab: automationRoot,
  orderIntake: `${automationRoot}lab/customer-order-intake/`,
  menzUi: menzUiRoot,
  menzUiGerman: `${menzUiRoot}de/`,
} as const;

const orderIntakeImage = {
  src: '/projects/order-intake.webp',
  srcset: '/projects/order-intake-small.webp 480w, /projects/order-intake.webp 960w',
  width: 960,
  height: 624,
};

const menzUiImage = {
  src: '/projects/menz-ui.webp',
  srcset: '/projects/menz-ui-small.webp 480w, /projects/menz-ui.webp 960w',
  width: 960,
  height: 720,
};

export const projects: Record<ProjectKey, Record<PageLanguage, ProjectDefinition>> = {
  'automation-lab': {
    de: {
      name: 'Industrial Automation Lab',
      title: 'Bestellungen vor der Übernahme prüfen',
      status: 'Eigenprojekt mit Beispieldaten',
      description: 'Die Demo bereitet eine Bestellung für das ERP vor und markiert Abweichungen bei Artikeln oder Preisen. Die Freigabe bleibt beim Menschen.',
      demoUrl: projectUrls.orderIntake,
      demoLabel: 'Auftragseingang ausprobieren',
      repoLabel: 'Quellcode des Automation Lab',
      repoUrl: 'https://github.com/hugomenz/automation-portfolio',
      image: { ...orderIntakeImage, alt: 'Auftragsprüfung im Automation Lab mit markierter Preisabweichung und manueller Freigabe' },
    },
    en: {
      name: 'Industrial Automation Lab',
      title: 'Check orders before they reach the ERP',
      status: 'Independent project with sample data',
      description: 'The demo prepares an order for an ERP system and flags item or price differences. A person makes the approval decision.',
      demoUrl: projectUrls.orderIntake,
      demoLabel: 'Try the order intake demo (German)',
      repoLabel: 'Automation Lab source code',
      repoUrl: 'https://github.com/hugomenz/automation-portfolio',
      image: { ...orderIntakeImage, alt: 'Order review in the Automation Lab, with a flagged price difference and a manual approval step' },
    },
  },
  'menz-ui': {
    de: {
      name: 'Menz UI',
      title: 'Angular-Komponenten für Chat und Freigaben',
      status: 'Eigenprojekt mit offenem Quellcode',
      description: 'In der interaktiven Dokumentation lassen sich Chat, Tool-Freigaben und Fehlerzustände ausprobieren. Die Angular-Bibliothek enthält wiederverwendbare Komponenten und Beispiele für Entwickler.',
      demoUrl: `${projectUrls.menzUiGerman}#demo`,
      demoLabel: 'Menz UI ausprobieren',
      repoLabel: 'Quellcode von Menz UI',
      repoUrl: 'https://github.com/hugomenz/menz-design-system',
      image: { ...menzUiImage, alt: 'Interaktive Menz-UI-Demo mit einer ausstehenden Freigabe für einen Tool-Aufruf' },
    },
    en: {
      name: 'Menz UI',
      title: 'Angular components for chat and approvals',
      status: 'Independent open-source project',
      description: 'The interactive docs let you try chat, tool approvals and error states. The Angular library includes reusable components and examples for developers.',
      demoUrl: `${projectUrls.menzUi}#demo`,
      demoLabel: 'Try Menz UI',
      repoLabel: 'Menz UI source code',
      repoUrl: 'https://github.com/hugomenz/menz-design-system',
      image: { ...menzUiImage, alt: 'Interactive Menz UI demo showing a tool call waiting for approval' },
    },
  },
};
