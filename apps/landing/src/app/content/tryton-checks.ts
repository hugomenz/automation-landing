import assets from './tryton-checks-assets.json';
import { PAGE_PAIRS } from './page.helpers';
import type { PageEvidence, PageLanguage, SectionItem } from './page.types';
import { workflowDetailPage } from './workflow-detail';

function shot(name: keyof typeof assets, title: string, alt: string, caption: string): PageEvidence {
  const { width, height } = assets[name];
  return { src: `/workflow-evidence/tryton-checks/${name}.png`, width, height, title, alt, caption };
}

function approval(lang: PageLanguage) {
  const de = lang === 'de';
  const id = 'tryton-approval';
  const paths = PAGE_PAIRS.trytonApproval;
  const title = de ? 'Für welchen Auftrag fehlt die Freigabe?' : 'Which order is missing approval?';
  const summary = de
    ? 'Für Auftrag 3 liegt eine Freigabe vor. Sie gilt für Februar. Der Auftrag stammt vom 6. März. Im Rechnungsentwurf steht jetzt, welcher Nachweis fehlt.'
    : 'Order 3 has an approval on file. It covers February, but the order is dated 6 March. The invoice draft now shows which document is missing.';
  const proof = shot('documents-note', de ? 'Hinweis im Entwurf' : 'Draft comment',
    de ? 'Der Kommentar meldet die fehlende Märzfreigabe für Auftrag 3. APP-003-FEB gilt für Februar.' : 'The comment flags a missing March approval for order 3. APP-003-FEB covers February.',
    de ? 'Vor der Rechnungsstellung die Märzfreigabe für Auftrag 3 prüfen.' : 'Check the March approval for order 3 before invoicing.');
  const card: SectionItem = {
    id, title, body: de ? 'Gleiche Auftragsnummer, falscher Monat. Der Hinweis steht direkt im Rechnungsentwurf.' : 'Right order number, wrong month. The warning appears on the invoice draft.',
    preview: proof, link: { label: de ? 'Freigaben vergleichen' : 'Compare approvals', href: paths[de ? 0 : 1] },
  };
  return { card, page: workflowDetailPage(lang, {
    id, paths, title, summary, platform: 'Tryton',
    status: de ? 'Lokaler Test mit Beispieldaten' : 'Local test with sample data',
    overview: { image: proof, evidenceKind: 'local-check', caption: proof.caption },
    steps: de ? [
      ['Rechnung öffnen', 'Alle drei Positionen von Entwurf 2 verweisen über ihre Verkaufspositionen auf Auftrag 3.'],
      ['Monat bestimmen', 'Für diese Prüfung zählt der Auftragsmonat März 2025.'],
      ['Freigabe suchen', 'Firma, Kunde und Auftragsnummer passen zur Datei APP-003-FEB. Der Monat weicht ab.'],
    ] : [
      ['Open the invoice', 'All three lines of draft 2 trace back to order 3 through their sales lines.'],
      ['Identify the month', 'This check uses the order month, March 2025.'],
      ['Find the approval', 'Company, customer and order number match APP-003-FEB. The month differs.'],
    ],
    use: {
      situation: de ? 'Vor dem Monatsabschluss prüft die Buchhaltung zwei Rechnungsentwürfe gegen die Freigaben im Auftragsordner.' : 'Before month end, accounts checks two invoice drafts against the approvals in the order folder.',
      finalStep: de ? ['Nachweis klären', 'Den Kommentar bei Entwurf 2 prüfen. Die Rechnung bleibt offen zur Bearbeitung.'] : ['Follow up', 'Read the comment on draft 2. The invoice stays editable.'],
      integration: de ? 'Welcher Monat zählt in Ihrer Ablage für die Auftragsfreigabe?' : 'Which month determines the approval you need on file?',
    },
    sections: [{
      id: 'result', heading: de ? 'Zwei Entwürfe, ein fehlender Nachweis' : 'Two drafts, one missing approval',
      intro: de ? 'Tryton verknüpft Rechnungs- und Verkaufspositionen. Ein lokales Python-Skript mit Proteus prüft die beiden externen JSON-Dateien und schreibt den Kommentar.' : 'Tryton links invoice lines to sales lines. A local Python script uses Proteus to compare two external JSON files and write the comment.',
      layout: 'list', items: de ? [
        { title: 'Auftrag 2', body: 'APP-002-MAR passt. Entwurf 1 enthält die Dateikennung.' },
        { title: 'Auftrag 3', body: 'Der zweite Prüflauf ließ Kommentar und Änderungszeit von Entwurf 2 unverändert. Keine Rechnung wurde gebucht.' },
      ] : [
        { title: 'Order 2', body: 'APP-002-MAR matches. Draft 1 records the file ID.' },
        { title: 'Order 3', body: 'Repeating the check left the comment and last write time of draft 2 unchanged. No invoice was posted.' },
      ],
    }, {
      id: 'screenshots', heading: de ? 'Vom Auftrag zum Prüfhinweis' : 'From order to review note',
      captures: [
        shot('order-3-input', de ? 'Auftrag 3' : 'Order 3', de ? 'Auftragsdatum 6. März 2025 im US-Format und drei Positionen mit 16, 13 und 2 Einheiten.' : 'Sale date 6 March 2025 in US format and three lines for 16, 13 and 2 units.', de ? 'Das Auftragsdatum legt den Prüfmonat fest.' : 'The order date sets the month to check.'),
        shot('documents-input', de ? 'Entwurf 2' : 'Draft 2', de ? 'Drei Rechnungspositionen mit 16, 13 und 2 Einheiten und Einzelpreisen in USD.' : 'Three invoice lines for 16, 13 and 2 units with unit prices in USD.', de ? 'Alle drei Positionen gehören zu Auftrag 3.' : 'All three lines belong to order 3.'),
        shot('match-note', de ? 'Treffer' : 'Match', de ? 'Im Kommentar zu Auftrag 2 steht APP-002-MAR.' : 'The comment for order 2 records APP-002-MAR.', de ? 'Für März liegt genau ein Treffer vor.' : 'One file matches March.'),
        proof,
        shot('documents-trace', de ? 'Prüfprotokoll' : 'Run log', de ? 'Wiederholung für Entwurf 2 mit falschem Monat und null Schreibvorgängen.' : 'Replay of draft 2 showing the wrong month and zero comment writes.', de ? 'Beim erneuten Prüfen gab es keinen weiteren Schreibvorgang.' : 'Rechecking the same exception produced zero writes.'),
      ],
    }],
  }) };
}

function stock(lang: PageLanguage) {
  const de = lang === 'de';
  const id = 'tryton-stock';
  const paths = PAGE_PAIRS.trytonStock;
  const title = de ? 'Reichen 54 Einheiten A5-Papier?' : 'Are 54 units of A5 paper enough?';
  const summary = de
    ? 'Alle 88 Einheiten sind zugeteilt. Frei sind 0. Für zwei Anfragen werden 35 + 32 = 67 Einheiten benötigt. Einkaufsentwurf 8 sieht 54 vor. Es fehlen 13 Einheiten.'
    : 'All 88 units are assigned, leaving 0 available. Two enquiries need 35 + 32 = 67 units. Purchase draft 8 proposes 54, leaving a gap of 13 units.';
  const proof = shot('purchase-note', de ? 'Einkaufsentwurf 8' : 'Purchase draft 8',
    de ? 'Der Tryton-Kommentar zeigt 67 benötigte Einheiten, 54 im Entwurf und die Differenz von 13.' : 'Tryton comment showing 67 units needed, 54 proposed and a gap of 13.',
    de ? 'Es fehlen 13 Einheiten. Die 61 Einheiten aus Entwurf 10 zählen separat.' : 'The gap is 13 units. The 61 units on draft 10 are separate.');
  const card: SectionItem = {
    id, title, body: de ? 'Alle 88 Einheiten im Lager sind zugeteilt. Für zwei Anfragen fehlen im Einkaufsentwurf 13 Einheiten.' : 'All 88 units on hand are assigned. The purchase draft falls 13 units short of covering two enquiries.',
    preview: proof, link: { label: de ? 'Bedarf prüfen' : 'Check coverage', href: paths[de ? 0 : 1] },
  };
  return { card, page: workflowDetailPage(lang, {
    id, paths, title, summary, platform: 'Tryton',
    status: de ? 'Lokaler Test mit Beispieldaten' : 'Local test with sample data',
    overview: { image: proof, evidenceKind: 'local-check', caption: proof.caption },
    steps: de ? [
      ['Bedarf addieren', 'In den Verkaufsentwürfen 1 und 3 stehen 35 und 32 Einheiten desselben Artikels. Tryton zeigt die Einheit als „u“ an.'],
      ['Zuteilung berücksichtigen', 'Tryton zeigt in der Lagerzone 3 einen Bestand von 88. Nach Abzug der Zuteilungen bleiben 0 frei.'],
      ['Entwurf prüfen', '67 benötigte Einheiten minus 54 im Entwurf ergeben eine Lücke von 13.'],
    ] : [
      ['Add demand', 'Sales drafts 1 and 3 list 35 and 32 units of the same item. Tryton displays the unit as “u”.'],
      ['Account for assignments', 'Tryton shows 88 on hand in storage zone 3. Counting assigned stock leaves 0 free.'],
      ['Check the proposal', '67 units needed minus 54 proposed leaves a gap of 13.'],
    ],
    use: {
      situation: de ? 'Der Einkauf möchte vor der Bestellung wissen, ob ein Entwurf zwei ausgewählte Verkaufsanfragen abdeckt.' : 'Before ordering, the buyer needs to know whether one purchase draft covers two selected sales enquiries.',
      finalStep: de ? ['Doppelbestellung vermeiden', 'Der unabhängige Entwurf 10 mit 61 Einheiten bleibt unberücksichtigt. Vor einer Bestellung den Bedarf prüfen.'] : ['Check for overlap', 'The separate draft 10 lists 61 units and is excluded. Check who they are for before ordering.'],
      integration: de ? 'Welche Verkaufsanfragen sollen in denselben Einkauf einfließen?' : 'Which sales enquiries should the same purchase cover?',
    },
    sections: [{
      id: 'result', heading: de ? 'Was sich mit der zweiten Anfrage ändert' : 'What changes with the second enquiry',
      intro: de ? 'Tryton berechnet den Bestand. Das lokale Python-Skript vergleicht über Proteus nur die gewählten Entwürfe. Es berücksichtigt keine erwarteten Lieferungen.' : 'Tryton calculates stock. The local Python script uses Proteus to compare only the selected drafts. It excludes expected deliveries.',
      layout: 'list', items: de ? [
        { title: '35 Einheiten', body: 'Für die erste Anfrage allein blieben rechnerisch 19 Einheiten übrig.' },
        { title: '67 Einheiten', body: 'Der Kommentar zeigt die Lücke von 13. Eine Wiederholung änderte nichts. Der Test hat nur den Kommentar gespeichert. Es gab keine Bestellung oder Reservierung.' },
      ] : [
        { title: '35 units', body: 'For the first enquiry alone, the draft would cover 19 more units than required.' },
        { title: '67 units', body: 'The comment flags the gap of 13. Replaying the check changed nothing. The test saved only the comment. It placed no order and reserved no stock.' },
      ],
    }, {
      id: 'screenshots', heading: de ? 'Die Mengen in Tryton' : 'Quantities in Tryton',
      captures: [
        shot('sale-1-input', de ? 'Verkauf 1' : 'Sale 1', de ? 'Erster Verkaufsentwurf mit 35 Einheiten A5 Paper 250.' : 'First sales draft with 35 units of A5 Paper 250.', de ? '35 Einheiten für die erste Anfrage.' : '35 units for the first enquiry.'),
        shot('sale-3-input', de ? 'Verkauf 3' : 'Sale 3', de ? 'Zweiter ausgewählter Entwurf mit 32 Einheiten A5 Paper 250.' : 'Second selected draft with 32 units of A5 Paper 250.', de ? 'Weitere 32 Einheiten für dieselbe Lagerzone.' : 'Another 32 units from the same storage zone.'),
        shot('purchase-input', de ? 'Einkauf 8' : 'Purchase 8', de ? 'Unveränderte Einkaufsposition über 54 Einheiten.' : 'Unchanged purchase line for 54 units.', de ? 'Die Menge bleibt bei 54.' : 'The quantity stays at 54.'),
        proof,
        shot('purchase-trace', de ? 'Prüfprotokoll' : 'Run log', de ? 'Beim erneuten Prüfen fehlen 13 Einheiten. Entwurf 10 bleibt unberücksichtigt.' : 'Replay showing a gap of 13 units and draft 10 excluded from the calculation.', de ? 'Beim Wiederholen bleibt die Änderungszeit gleich.' : 'Replaying the check leaves the write time unchanged.'),
      ],
    }],
  }) };
}

export const trytonCheckCards = (lang: PageLanguage): readonly SectionItem[] => [approval(lang).card, stock(lang).card];
export const TRYTON_CHECK_PAGES = (['de', 'en'] as const).flatMap(lang => [approval(lang).page, stock(lang).page]);
