import { describe, expect, it } from 'vitest';
import { getPageByKey, getPageLinks } from '../../content/page.registry';
import { evidence } from './evidence';
import { englishEvidence } from './evidence.en';

describe('accounting evidence', () => {
  it('links each catalogue to the matching accounting page', () => {
    for (const lang of ['de', 'en'] as const) {
      const page = getPageByKey(lang === 'de' ? 'buchhaltung-de' : 'buchhaltung-en');
      const cases = getPageByKey(lang === 'de' ? 'cases-de' : 'cases-en');
      expect(getPageLinks(cases).map(link => link.href)).toContain(page.path);
      expect(page.lang).toBe(lang);
      expect(page.schemaKinds).toContain('CollectionPage');
    }
  });

  it('routes the six archived examples to real workflows and separates the local ledger', () => {
    for (const lang of ['de', 'en'] as const) {
      const page = getPageByKey(`buchhaltung-${lang}`);
      const gallery = page.sections[0];
      expect(gallery.initialItems).toBe(4);
      const cards = gallery.items!;
      expect(cards.map(item => item.id)).toEqual([
        'invoice-review', 'dolibarr-order', 'storno', 'wiso', 'sevdesk', 'studio', 'e-invoice',
      ]);
      const links = [...cards.filter(item => item.cover?.platform?.name === 'n8n').map(item => item.link!), ...gallery.relatedWorkflows!];
      expect(new Set(links.map(link => link.href)).size).toBe(6);
      expect(gallery.relatedWorkflows!.map(link => link.id)).toEqual(['invoice-intake','invoice-mail','webhook-replay','receipt-journal']);
      expect(cards[5].link?.href).toMatch(/#invoice-ocr$/);
      const ledger = getPageByKey(`workflow-fava-${lang}`);
      expect(cards[2].link?.href).toBe(ledger.path);
      expect(gallery.links?.[0].href).toMatch(/#power-automate-workflows$/);
      expect(ledger.workflowOverview).toMatchObject({
        image: { src: '/workflow-evidence/fava-journal.png', width: 1370, height: 660 },
      });
      expect(ledger.sections[0].items).toHaveLength(4);
      expect(JSON.stringify(page)).not.toMatch(/FORMAL_OK|KEINE_RECHNUNG|postingAllowed/);
    }
  });

  it('keeps the original n8n and the local ledger distinct and uses the invoice form', () => {
    for (const lang of ['de', 'en'] as const) {
      const page = getPageByKey(`buchhaltung-${lang}`);
      const detail = getPageByKey(`workflow-invoice-review-${lang}`);
      const [match, order, ledger, , , studio] = page.sections[0].items!;
      expect(ledger.preview).toMatchObject({src: '/workflow-evidence/fava-journal.png', width: 1370, height: 660});
      expect(studio.preview?.src).toBe('/workflow-evidence/mistral-studio-invoice.webp');
      expect(studio.body).toMatch(/manuellen|manual/);
      expect(order.link!.href).toBe(getPageByKey(`workflow-dolibarr-order-${lang}`).path);
      expect(order.preview?.src).toMatch(/dolibarr/);
      expect(match.preview).toMatchObject({ src: '/workflow-evidence/n8n-invoice-review.webp', width: 1117, height: 763 });
      expect(match.previewResult).toMatch(/\+15\s€.*(nicht gebucht|not posted)/);
      expect(match.body).toContain('F-04');
      expect(detail.workflowOverview).toMatchObject({image: match.preview});
      expect(detail.sections.flatMap(section => section.captures ?? []).map(item => item.src)).toContain('/workflow-evidence/captures/review-fields.webp');
      expect(detail.finalCta.action).toMatchObject({ contactContext: 'process-automation', contactFormVariant: 'invoice-review' });
      expect(page.finalCta.action.contactFormVariant).toBe('invoice-review');
      expect(page.hero.primaryCta?.contactFormVariant).toBe('invoice-review');
    }
  });

  it('maps every previously published result to one matching technical note', () => {
    for (const lang of ['de', 'en'] as const) {
      const notes = getPageByKey(`buchhaltung-${lang}`).sections.find(section => section.testNotes)!.testNotes!;
      for (const group of evidence) {
        const note = notes.find(entry => entry.headingId === group.id + '-title')!;
        expect(note.results.map(([id]) => id)).toEqual(group.cases.map(item => item.id));
        for (const [, text] of note.results) expect(text.trim().length).toBeGreaterThan(20);
      }
      expect(notes.find(g => g.id === 'community')?.title).toContain('CLI / SQLite');
      expect(notes.find(g => g.id === 'camt')?.results[1][1]).toMatch(/0[,.]50 €/);
      expect(notes.find(g => g.id === 'kosit')?.scope).toContain('14');
      expect(notes.find(g => g.headingId === 'studio-title')?.results[2][1]).toMatch(/17 .*7 (von|of) 8.*1\.3.*7 (von|of) 9/);
    }
  });

  it('keeps one actionable detail per home example, with original media on the detail page', () => {
    for(const lang of ['de','en'] as const) {
      const home=getPageByKey(`home-${lang}`), section=home.sections[0];
      expect(section.relatedWorkflows).toBeUndefined();
      expect(section.items?.[0].preview).toMatchObject({src:'/workflow-evidence/dolibarr-order.png',width:1290,height:691});
      expect(section.items?.[0].previewArea).toBeUndefined();
      expect(section.items?.[0].body).toMatch(/170[,.]00/);
      expect(section.items?.[1].preview?.src).toBe('/workflow-evidence/captures/xrechnung-result.webp');
      expect(section.items?.[1].body).toMatch(/separat.*KoSIT/);
      expect(section.items?.[2].preview).toMatchObject({src:'/workflow-evidence/captures/journal-delivery.webp',width:336,height:310});
      expect(section.items?.map(i=>i.id)).toEqual(['dolibarr-order','e-invoice-home','journal-delivery-home']);
      for(const item of section.items!) { expect(item.contactLink).toBeUndefined(); expect(item.preview?.src).toBeTruthy(); expect(item.link?.href).not.toBe(item.preview?.src); }
    }
  });
  it('keeps invoice checks within process automation',()=>{
    for(const lang of ['de','en'] as const){
      const home=getPageByKey(`home-${lang}`);
      expect(home.hero.services?.length).toBe(3);
      expect(home.hero.services?.[0].label).toBe(lang==='de'?'Prozessautomatisierung':'Process automation');
      const automation=getPageByKey(`process-automation-${lang}`);
      expect(home.hero.services?.[0].href).toBe(automation.path);
      expect(automation.sections.flatMap(s=>s.items ?? []).map(item=>item.link?.href)).toContain(getPageByKey(`buchhaltung-${lang}`).path);
      expect(home.hero.lead).toMatch(/Rechnungen.*Aufträgen?.*Anfragen|invoices.*orders.*requests/);
      expect(home.sections[1].paragraphs?.[0]).toMatch(/Umfang und Preis|scope and price/);
    }
  });
  it('separates catalogue evidence from the static platform band, with accurate sevdesk limits',()=>{
    for(const lang of ['de','en'] as const) {
      const home=getPageByKey(`home-${lang}`), gallery=getPageByKey(`buchhaltung-${lang}`).sections[0];
      expect(home.hero.platforms).toBeUndefined();
      expect(home.sections[0].links!.map(x=>x.href)).toEqual([getPageByKey(`cases-${lang}`).path]);
      const draft=gallery.items!.find(x=>x.id==='sevdesk')!;
      expect(draft.preview).toMatchObject({src:'/workflow-evidence/sevdesk-entwurf.jpg',width:1250,height:250});
      expect(draft.body).toMatch(/23456.*68[,.]76.*Muster/); expect(draft.body).toMatch(/ohne API|no API/i);
      expect(draft.body).not.toMatch(/OCR|n8n|19%|Steuersatz|VAT rate/i); expect(draft.link!.href).toBe(draft.preview!.src);
    }
  });

  it('uses an actual original, never a cover, for every accounting example', () => {
    for (const lang of ['de', 'en'] as const) {
      const page = getPageByKey(`buchhaltung-${lang}`);
      const cards = page.sections[0].items!;
      expect(new Set(cards.map(item => item.preview?.src)).size).toBe(7);
      expect(cards.filter(c => c.previewArea).map(c => c.id)).toEqual(['invoice-review','wiso','studio']);
      expect(page.sections.find(section=>section.id==='systemgrenzen')?.items?.length).toBe(2);
      for (const item of cards) {
        expect(item.preview?.src).toMatch(/^\/workflow-evidence\//);
        expect(item.preview?.src).not.toMatch(/review-calculation|ubl-validator|cover-|review-fields/);
        expect(item.preview?.alt).toBeTruthy();
        if (item.previewArea) {
          const {x,y,width} = item.previewArea;
          expect(x + width).toBeLessThanOrEqual(item.preview!.width);
          expect(y + width / 1.85).toBeLessThanOrEqual(item.preview!.height + 5);
        }
      }
    }
  });

  it('keeps stable anchors and the same tests in both languages', () => {
    const refs = (groups: typeof evidence) => groups.flatMap(group =>
      group.cases.map(item => [group.id, item.id, item.reference, item.capture?.src]));
    expect(refs(englishEvidence)).toEqual(refs(evidence));
    for (const groups of [evidence, englishEvidence]) {
      const ids = ['pruefung', 'kosit', 'umfang', 'fragen'];
      for (const group of groups) {
        ids.push(group.id);
        expect(group.scope.trim()).toBeTruthy();
        expect(group.cases.length).toBeGreaterThan(0);
        for (const item of group.cases) {
          ids.push(item.id);
          for (const value of [item.id, item.task, item.value, item.observation, item.action, item.reference]) {
            expect(value.trim()).toBeTruthy();
          }
          if (item.capture) {
            expect(item.capture.src).toMatch(/^\/workflow-evidence\/captures\/[a-z-]+\.webp$/);
            expect(item.capture.alt.trim()).toBeTruthy();
          }
        }
      }
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('accounts for all five outcomes of one Community run in each language', () => {
    for (const groups of [evidence, englishEvidence]) {
      const run = groups.find(group => group.id === 'community')!;
      expect(run.scope).toContain('SQLite');
      expect(run.scope).toContain('2.49.9');
      const codes = run.cases.flatMap(item => item.reference.split(' · ')[1].split(' / '));
      expect(codes).toEqual(['FORMAL_OK', 'KEINE_RECHNUNG', 'PFLICHTFELD', 'MEHRDEUTIG', 'DUPLIKAT']);
    }
  });

  it('distinguishes historical, local and manually reviewed evidence', () => {
    const cases = Object.fromEntries(evidence.map(group => [group.id, group.cases.length]));
    expect(cases).toEqual({ n8n: 6, community: 3, camt: 3, datev: 5, fava: 6, logger: 3, studio: 3 });
    expect(evidence.find(g => g.id === 'n8n')?.scope).toContain('abgelaufen');
    expect(evidence.find(g => g.id === 'camt')?.scope).toContain('Kein Bankzugriff');
    expect(evidence.find(g => g.id === 'datev')?.scope).toContain('Kein Import');
    expect(evidence.find(g => g.id === 'studio')?.scope).toContain('Keine API');
    expect(evidence.find(g => g.id === 'fava')?.scope).toContain('Privates Labor');
    expect(evidence.find(g => g.id === 'logger')?.scope).toContain('nicht geprüft');
  });
});
