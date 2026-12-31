import { CASES_DE, CASES_EN } from './case-gallery';
import type {PageLanguage} from './page.types';
export const LEGACY_HOME_CASES=['e-invoice','invoice-mail','receipt-journal','webhook-replay','delivery-note-ocr','field-audio','power-automate-form-intake','power-automate-attachment-intake','power-automate-reconciliation','repair-example','retry-repair','invoice-review'] as const;
export function legacyHomeDestination(lang:PageLanguage,id:string):string|null {
  if(!LEGACY_HOME_CASES.some(known=>known===id)) return null;
  if(id === 'repair-example' || id === 'retry-repair') return lang === 'de' ? '/workflows/n8n/retry-reparatur/' : '/en/cases/n8n/retry-repair/';
  if(id === 'invoice-review') return lang === 'de' ? '/workflows/n8n/rechnungsabgleich/' : '/en/cases/n8n/invoice-review/';
  const catalogue = lang === 'de' ? CASES_DE : CASES_EN;
  const item = catalogue.sections.flatMap(s=>s.items??[]).find(i=>i.id===id);
  if(!item?.link || !item.link.href.startsWith('/'))return null;
  return id.startsWith('power-automate-') ? catalogue.path+'#'+id : item.link.href;
}
