import type { PageKey } from '../../content/page.types';

// Durations by catalogue ID or standalone ledger check ID. Both locales share
// the German film, with a translated description on the surrounding page.
export const WORKFLOW_VIDEOS = {
  'invoice-review': 18,
  'dolibarr-partial': 18,
  'werk-17': 18,
  'bundle-stock': 18,
  'make-order-review': 40,
  'make-document-review': 18,
  'make-installation': 18,
  'tryton-complaint': 18,
  'tryton-receipt': 18,
  'work-reports': 18,
  'stuttgart-unloading': 18,
  'retry-repair': 30,
  'kit-check': 18,
  'delivery-note-ocr': 18,
  'field-audio': 18,
  'power-automate-reconciliation': 18,
  'sevdesk-receipt': 18,
  'datev-purchase-match': 21,
  'fava-transfer': 18,
  'dolibarr-order-line': 18,
} as const;

export type FilmId = keyof typeof WORKFLOW_VIDEOS;

export function workflowFilm(key: PageKey): FilmId | undefined {
  const id = /^workflow-(.+)-(?:de|en)$/.exec(key)?.[1];
  return id && Object.hasOwn(WORKFLOW_VIDEOS, id) ? id as FilmId : undefined;
}
