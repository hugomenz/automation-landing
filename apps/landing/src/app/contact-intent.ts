import type { ContactContext, ContactFormVariant, PageKey } from './content/page.types';

export const TOPICS = ['general','process-automation','invoice-review','erp-order','qa','angular'] as const;
export type ContactTopic = typeof TOPICS[number];
export const validTopic = (value: unknown): ContactTopic =>
  value === 'copilot' || value === 'n8n-repair' ? 'process-automation' : TOPICS.find(topic => topic === value) ?? 'general';
export function contextFor(topic: ContactTopic) {
  // A browser test can concern any web application. Keep the existing routing
  // contexts and distinguish QA via the optional contact_variant field.
  if (topic === 'qa') return 'general';
  return topic === 'angular' || topic === 'general' ? topic : 'process-automation';
}
export const variantFor = (topic: ContactTopic): ContactFormVariant | undefined =>
  topic === 'general' || topic === 'process-automation' ? undefined : topic;
export function pageTopic(key: PageKey | null): ContactTopic {
  if (!key) return 'general';
  if (/^(workflow-invoice-review-|e-invoice-|buchhaltung-)/.test(key)) return 'invoice-review';
  if (key === 'n8n-consulting-stuttgart' || key.startsWith('article-n8n-retry-')) return 'process-automation';
  if (/^workflow-dolibarr-order-/.test(key)) return 'erp-order';
  if (key.startsWith('angular-development-')) return 'angular';
  if (/^(github-copilot-|mcp-projects-)/.test(key)) return 'process-automation';
  if (/^(process-automation-|buchhaltung-|workflow-)/.test(key)) return 'process-automation';
  return 'general';
}
export const resolveTopic = (key: PageKey | null, context?: ContactContext, variant?: ContactFormVariant): ContactTopic => {
  if (variant !== undefined) return validTopic(variant);
  const own = pageTopic(key);
  return context && context !== 'general' && context !== contextFor(own) ? validTopic(context) : own;
};
export interface ContactDraft {name:string; email:string; phone:string; message:string}
export const emptyDraft = (): ContactDraft => ({name:'',email:'',phone:'',message:''});
const SAFE_ANCHORS = new Set(['contact','contact-form','examples','studio','result','screenshots','steps','workflow','retry-repair','n8n-reparatur-test','n8n-repair-test','einstieg','starting-point','zusammenarbeit','working-together','beleg','weg','pruefung','n8n','fava','dolibarr','services','leistungen']);
export function contactPayload(draft: ContactDraft, topic: ContactTopic, location: string, pagePath: string) {
  const url = new URL(location);
  const anchor = url.hash.slice(1);
  // Only a registered page path supplied by PageLocaleService and a known fragment can leave the page.
  return { name: draft.name.trim(), email: draft.email.trim(), phone: draft.phone.trim(), message: draft.message.trim(),
    page_url: url.origin + pagePath + (SAFE_ANCHORS.has(anchor) ? '#' + anchor : ''),
    source: 'website_contact_form', contact_context: contextFor(topic),
    ...(variantFor(topic) ? { contact_variant: variantFor(topic) } : {}) };
}
export const messageLengthOk = (value:string) => value.trim().length >= 20 && value.length <= 1000;
export const sameDraft = (a: ContactDraft, b: ContactDraft) =>
  a.name===b.name && a.email===b.email && a.phone===b.phone && a.message===b.message;
export class DraftBook {
  private drafts = new Map<ContactTopic,ContactDraft>();
  private pending: symbol | null = null;
  get(topic:ContactTopic) { return {...(this.drafts.get(topic) ?? emptyDraft())}; }
  put(topic:ContactTopic, draft:ContactDraft) { this.drafts.set(topic,{...draft}); }
  discard(topic:ContactTopic) { this.drafts.delete(topic); }
  begin():symbol|null { if (this.pending) return null; return this.pending = Symbol(); }
  accepted(topic:ContactTopic, original:ContactDraft, token:symbol) {
    if (this.pending !== token || !sameDraft(this.get(topic),original)) return false;
    this.discard(topic);
    return true;
  }
  finish(token:symbol) { if (this.pending===token) this.pending=null; }
}
