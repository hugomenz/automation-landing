import {getPageByKey} from './page.registry';
import type {PageLanguage} from './page.types';
export const LEGACY_HOME_CASES=['e-invoice','invoice-mail','receipt-journal','webhook-replay','delivery-note-ocr','field-audio','power-automate-form-intake','power-automate-attachment-intake','power-automate-reconciliation'] as const;
export function legacyHomeDestination(lang:PageLanguage,id:string):string|null {
  if(!LEGACY_HOME_CASES.some(known=>known===id)) return null;
  const catalogue=getPageByKey(`cases-${lang}`), item=catalogue.sections.flatMap(s=>s.items??[]).find(i=>i.id===id);
  if(!item?.link || !item.link.href.startsWith('/'))return null;
  return id.startsWith('power-automate-') ? catalogue.path+'#'+id : item.link.href;
}
