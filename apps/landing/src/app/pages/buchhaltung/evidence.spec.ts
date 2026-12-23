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
      expect(gallery.initialItems).toBe(3);
      const cards = gallery.items!;
      expect(cards.map(item => item.id)).toEqual([
        'invoice-review', 'storno', 'studio', 'power-automate-reconciliation', 'sevdesk', 'e-invoice',
      ]);
      const links = [...cards.filter(item => item.cover?.platform?.name === 'n8n').map(item => item.link!), ...gallery.relatedWorkflows!];
      expect(new Set(links.map(link => link.href)).size).toBe(6);
      expect(gallery.relatedWorkflows!.map(link => link.id)).toEqual(['invoice-intake','invoice-mail','webhook-replay','receipt-journal']);
      expect(cards[2].link?.href).toMatch(/#invoice-ocr$/);
      const ledger = getPageByKey(`workflow-fava-${lang}`);
      expect(cards[1].link?.href).toBe(ledger.path);
      expect(cards[3].body).toMatch(/Konnektoren simuliert|simulated connectors/);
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
      const [match, ledger, studio, designer] = page.sections[0].items!;
      expect(ledger.preview).toMatchObject({src: '/workflow-evidence/fava-journal.png', width: 1370, height: 660});
      expect(studio.preview?.src).toBe('/workflow-evidence/mistral-studio-invoice.webp');
      expect(studio.body).toMatch(/manuellen|manual/);
      expect(designer.preview?.src).toBe('/workflow-evidence/power-automate/reconciliation-part-01.png');
      expect(designer.body).toMatch(/simuliert|simulated/);
      expect(match.preview).toMatchObject({ src: '/workflow-evidence/n8n-invoice-review.webp', width: 1117, height: 763 });
      expect(match.previewResult).toMatch(/610\s€.*595\s€.*\+15\s€.*(nicht gebucht|not posted)/);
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

  it('keeps each earlier home shortcut linked to its own workflow', () => {
    for (const lang of ['de','en'] as const) {
      const catalogue = getPageByKey(`cases-${lang}`).sections.flatMap(section => section.items ?? []);
      const links = getPageByKey(`home-${lang}`).sections.find(section => section.id === 'examples')!.relatedWorkflows!;
      expect(links).toHaveLength(10);
      for (const link of links) expect(catalogue.find(item => item.id === link.id)?.link?.href).toBe(link.href);
    }
  });

  it('pairs each early offer with the corresponding enquiry and deliverable', () => {
    for (const lang of ['de', 'en'] as const) {
      const home = getPageByKey(`home-${lang}`);
      expect(home.hero.h1).toBe(lang === 'de' ? 'Geschäftsprozesse automatisieren' : 'Automate business processes');
      expect(home.hero.h1.length).toBeLessThan(45);
      expect(home.hero.services?.[0].label).toBe(lang === 'de' ? 'Prüfpilot Buchhaltung' : 'Accounting pilot');
      expect(home.hero.services?.[2].label).toBe(lang === 'de' ? 'n8n reparieren' : 'Repair n8n');
      expect(home.hero.lead).toMatch(/Buchhaltung.*Auftragsbearbeitung.*Freigabe.*kaufmännische|accounting.*order processing.*approvals/);
      expect(home.seo.title).toMatch(/Workflow.*(Buchhaltung|accounting)/);
      expect(home.sections.find(section => section.layout === 'comparison')!.items?.map(item => item.link?.contactFormVariant)).toEqual(['invoice-review', 'n8n-repair']);
      expect(home.sections.find(section => section.layout === 'comparison')!.items?.[0].body).toMatch(/Prüfprotokoll|report/);
      expect(home.sections.find(section => section.layout === 'comparison')!.items?.[1].body).toMatch(/Zurücksetzen|rolling it back/);
    }
  });

  it('links the home banner to seven tested examples and keeps trial limitations in the case', () => {
    for (const lang of ['de', 'en'] as const) {
      const home = getPageByKey(`home-${lang}`);
      const hub = getPageByKey(`buchhaltung-${lang}`);
      const cards = hub.sections[0].items!;
      expect(home.hero.platforms?.slice(0,5).filter(p => p.label !== 'sevdesk').map(p => p.href).sort()).toEqual(cards.slice(0,4).map(item => item.link!.href).sort());
      expect(home.hero.platforms?.find(p => p.label === 'sevdesk')?.href).toEqual(hub.path + '#sevdesk');
      const draft = cards.find(item => item.id === 'sevdesk')!;
      expect(draft.preview).toMatchObject({src:'/workflow-evidence/sevdesk-entwurf.jpg', width:1250, height:250});
      expect(draft.body).toMatch(/23456.*68[,.]76.*Muster/);
      expect(draft.body).not.toMatch(/OCR|n8n|19%|0%|Steuersatz|VAT rate/i);
      expect(draft.body).toMatch(/ohne API|no API/i);
      expect(draft.link!.href).toEqual(draft.preview!.src);
      expect(home.hero.platforms?.map(p => p.label)).toEqual(['n8n', 'Mistral Studio', 'Power Automate', 'sevdesk', 'Fava / Beancount', 'Telegram', 'Dolibarr']);
      expect(home.hero.platforms!.find(p => p.label === 'Telegram')?.href).toMatch(/telegram/);
      expect(home.hero.platforms!.find(p => p.label === 'Dolibarr')?.href).toBe(getPageByKey(`workflow-dolibarr-order-${lang}`).path);
    }
  });

  it('uses an actual original, never a cover, for every accounting example', () => {
    for (const lang of ['de', 'en'] as const) {
      const page = getPageByKey(`buchhaltung-${lang}`);
      const cards = page.sections.flatMap(section => section.items ?? []);
      expect(new Set(cards.map(item => item.preview?.src)).size).toBe(6);
      expect(cards.filter(c => c.previewArea).map(c => c.id)).toEqual(['invoice-review','storno','studio','sevdesk']);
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
