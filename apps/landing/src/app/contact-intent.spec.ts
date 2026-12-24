import { describe,it,expect } from 'vitest';
import { DraftBook,contactPayload,contextFor,emptyDraft,messageLengthOk,pageTopic,resolveTopic,validTopic } from './contact-intent';

describe('contact intent and privacy',()=>{
  it.each([
    ['workflow-invoice-review-de','invoice-review'],['n8n-consulting-stuttgart','n8n-repair'],['workflow-retry-repair-en','n8n-repair'],
    ['workflow-dolibarr-order-de','erp-order'],['angular-development-en','angular'],['github-copilot-de','copilot'],['home-en','general']
  ] as const)('uses %s as the same default at header and close', (key,topic)=>{
    expect(pageTopic(key)).toBe(topic);expect(resolveTopic(key,'general')).toBe(topic);
    expect(resolveTopic(key,contextFor(topic))).toBe(topic);
  });
  it('only accepts known topic overrides',()=>{
    expect(validTopic('someone@example.invalid')).toBe('general');expect(validTopic('__proto__')).toBe('general');
    expect(resolveTopic('process-automation-en','process-automation','n8n-repair')).toBe('n8n-repair');
  });
  it('preserves the original contract and does not transmit query, unknown hash or raw path',()=>{
    const draft={name:' A ',email:' a@example.invalid ',phone:'',message:' A sample process for a test. '};
    const payload=contactPayload(draft,'erp-order','https://example.invalid/private/?note=never#private','/faelle/dolibarr/kundenauftrag/');
    expect(payload).toEqual({name:'A',email:'a@example.invalid',phone:'',message:'A sample process for a test.',page_url:'https://example.invalid/faelle/dolibarr/kundenauftrag/',source:'website_contact_form',contact_context:'process-automation',contact_variant:'erp-order'});
    expect(contactPayload(draft,'general','https://example.invalid/?name=never#examples','/')).toMatchObject({page_url:'https://example.invalid/#examples',contact_context:'general'});
    expect(contactPayload(draft,'general','https://example.invalid','/')).not.toHaveProperty('contact_variant');
  });
  it.each([[19,false],[20,true],[1000,true],[1001,false]] as const)('validates %d message characters',(n,ok)=>expect(messageLengthOk('a'.repeat(n))).toBe(ok));
  it('does not count whitespace as a valid message',()=>expect(messageLengthOk(' '.repeat(20))).toBe(false));
});
describe('in-memory per-topic drafts',()=>{
  it('isolates copies, restore and explicit discard',()=>{
    const d=new DraftBook();d.put('angular',{...emptyDraft(),message:'A'});d.put('erp-order',{...emptyDraft(),message:'B'});
    const a=d.get('angular');a.message='changed elsewhere';expect(d.get('angular').message).toBe('A');
    d.discard('erp-order');expect(d.get('erp-order')).toEqual(emptyDraft());expect(d.get('angular').message).toBe('A');
    expect(new DraftBook().get('angular')).toEqual(emptyDraft());
  });
  it('blocks duplicate posts; failure preserves and success clears only the submitted version',()=>{
    const d=new DraftBook(),a={...emptyDraft(),message:'original'},b={...emptyDraft(),message:'elsewhere'};
    d.put('angular',a);d.put('erp-order',b);const first=d.begin()!;expect(d.begin()).toBeNull();d.finish(first);
    expect(d.get('angular')).toEqual(a);
    const second=d.begin()!;d.accepted('angular',a,first);expect(d.get('angular')).toEqual(a);
    d.put('angular',b);d.accepted('angular',a,second);expect(d.get('angular')).toEqual(b);
    d.put('angular',a);d.accepted('angular',a,second);expect(d.get('angular')).toEqual(emptyDraft());
    expect(d.get('erp-order')).toEqual(b);d.finish(second);expect(d.begin()).not.toBeNull();
  });
});
