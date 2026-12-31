import { describe,it,expect } from 'vitest';
import { DraftBook,TOPICS,contactPayload,contextFor,emptyDraft,messageLengthOk,pageTopic,resolveTopic,validTopic } from './contact-intent';

describe('contact intent and privacy',()=>{
  it.each([
    ['workflow-invoice-review-de','invoice-review'],['n8n-consulting-stuttgart','process-automation'],
    ['workflow-retry-repair-en','process-automation'],['workflow-retry-repair-de','process-automation'],
    ['article-n8n-retry-de','process-automation'],['article-n8n-retry-en','process-automation'],
    ['workflow-dolibarr-order-de','erp-order'],['angular-development-en','angular'],['github-copilot-de','process-automation'],['github-copilot-en','process-automation'],['mcp-projects-de','process-automation'],['mcp-projects-en','process-automation'],['home-en','general']
  ] as const)('uses %s as the same default at header and close', (key,topic)=>{
    expect(pageTopic(key)).toBe(topic);expect(resolveTopic(key,'general')).toBe(topic);
    expect(resolveTopic(key,contextFor(topic))).toBe(topic);
  });
  it.each(['angular-development-de', 'angular-development-en'] as const)('keeps QA distinct from development on %s', key => {
    const topic = resolveTopic(key, 'general', 'qa');
    expect(topic).toBe('qa');
    expect(validTopic('qa')).toBe('qa');
    expect(resolveTopic(key, 'angular')).toBe('angular');
    const drafts = new DraftBook();
    const message = 'A test order is listed twice after saving.';
    drafts.put(topic, { ...emptyDraft(), message });
    expect(drafts.get('angular')).toEqual(emptyDraft());
    expect(drafts.get(topic).message).toBe(message);
    const payload = contactPayload(drafts.get(topic), topic, 'https://example.invalid/?topic=qa#private', '/');
    expect(payload).toMatchObject({ contact_context: 'general', contact_variant: 'qa', message, page_url: 'https://example.invalid/' });
    expect(contactPayload(emptyDraft(), 'angular', 'https://example.invalid/', '/')).toMatchObject({
      contact_context: 'angular', contact_variant: 'angular',
    });
  });
  it('only accepts known topic overrides',()=>{
    expect(validTopic('copilot')).toBe('process-automation');
    expect(validTopic('someone@example.invalid')).toBe('general');expect(validTopic('__proto__')).toBe('general');
    expect(TOPICS).not.toContain('n8n-repair');
    expect(validTopic('n8n-repair')).toBe('process-automation');
    expect(resolveTopic('process-automation-en','process-automation','n8n-repair')).toBe('process-automation');
  });
  it.each([
    ['/n8n-beratung-stuttgart/', 'n8n-reparatur-test'],
    ['/en/process-automation/', 'n8n-repair-test'],
  ])('retains the technical fragment on %s without sending a repair variant', (path, anchor) => {
    const url = 'https://example.invalid' + path;
    const payload = contactPayload(emptyDraft(), validTopic('n8n-repair'), url + '?topic=n8n-repair#' + anchor, path);
    expect(payload).toMatchObject({ contact_context: 'process-automation', page_url: url + '#' + anchor });
    expect(payload).not.toHaveProperty('contact_variant');
  });
  it('preserves the original contract and does not transmit query, unknown hash or raw path',()=>{
    const draft={name:' A ',email:' a@example.invalid ',phone:'',message:' A sample process for a test. '};
    const payload=contactPayload(draft,'erp-order','https://example.invalid/private/?note=never#private','/workflows/dolibarr/kundenauftrag/');
    expect(payload).toEqual({name:'A',email:'a@example.invalid',phone:'',message:'A sample process for a test.',page_url:'https://example.invalid/workflows/dolibarr/kundenauftrag/',source:'website_contact_form',contact_context:'process-automation',contact_variant:'erp-order'});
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
    d.put('angular',b);expect(d.accepted('angular',a,second)).toBe(false);expect(d.get('angular')).toEqual(b);
    d.put('angular',a);expect(d.accepted('angular',a,second)).toBe(true);expect(d.get('angular')).toEqual(emptyDraft());
    expect(d.get('erp-order')).toEqual(b);d.finish(second);expect(d.begin()).not.toBeNull();
  });
});

import { LEGACY_HOME_CASES, legacyHomeDestination } from './content/legacy-home-cases';
import {getPageByKey} from './content/page.registry';
it.each(['de','en'] as const)('maps former shortcuts in %s without homepage controls',lang=>{
  const targets=LEGACY_HOME_CASES.map(id=>legacyHomeDestination(lang,id));
  expect(targets).not.toContain(null);expect(new Set(targets).size).toBe(11);
  expect(legacyHomeDestination(lang,'repair-example')).toBe(getPageByKey(`workflow-retry-repair-${lang}`).path);
  expect(legacyHomeDestination(lang,'retry-repair')).toBe(getPageByKey(`workflow-retry-repair-${lang}`).path);
  expect(targets.slice(6,9).every(url=>url!.startsWith(getPageByKey(`cases-${lang}`).path+'#power-automate-'))).toBe(true);
  expect(legacyHomeDestination(lang,'invoice-review')).toBe(getPageByKey(`workflow-invoice-review-${lang}`).path);
  expect(legacyHomeDestination(lang,'javascript:alert(1)')).toBeNull();
});
