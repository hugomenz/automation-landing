import { workflowDetailPage } from './workflow-detail';
import { workflowChecks, type WorkflowWalkthrough } from './workflow-walkthrough';
import type { PageEvidence, PageImage, PageLanguage, SectionItem } from './page.types';
import proof from './werk-17-proof.json';

const paths = ['/workflows/n8n/werk-17/', '/en/cases/n8n/werk-17/'] as const;
const { order, replay } = proof;

function image(key: keyof typeof proof.images, alt: string): PageImage {
  const { file, width, height } = proof.images[key];
  return { src: `/workflow-evidence/werk-17/${file}`, width, height, alt };
}

function overview(lang: PageLanguage): PageImage {
  return image('main', lang === 'de'
    ? 'n8n-Hauptworkflow von Werk 17 mit Abzweigungen für Lager, Einkauf, Rechnung und Service bis zum gemeinsamen Journal.'
    : 'Main n8n workflow at Werk 17 with branches for stock, purchasing, invoicing and service leading to a shared journal.');
}

export function werk17Card(lang: PageLanguage): SectionItem {
  const de = lang === 'de';
  return {
    id: 'werk-17',
    title: de ? 'Werk 17 braucht sieben weitere Halter' : 'Werk 17 needs seven more brackets',
    body: de
      ? '12 bestellt, 5 auf Lager. Der Testauftrag trifft mehrfach ein. n8n legt dem Einkauf einen einzigen Vorschlag zur Prüfung vor.'
      : '12 ordered, 5 in stock. The test order arrives more than once. n8n prepares a single proposal for purchasing to review.',
    preview: overview(lang),
    link: { label: de ? 'Testauftrag verfolgen' : 'Trace the test order', href: paths[de ? 0 : 1] },
  };
}

function subflows(lang: PageLanguage): PageEvidence[] {
  const de = lang === 'de';
  return ([
    ['intake', 'Eingang', 'Intake',
      '„Felder prüfen“ kontrolliert Format und Pflichtfelder. Danach folgt der Abgleich im Register.',
      '“Felder prüfen” validates format and required fields before the register lookup.'],
    ['stock', 'Lager', 'Stock',
      '„Antwort abgleichen“ ordnet die Antwort dem richtigen Artikel zu oder meldet einen Fehler.',
      '“Antwort abgleichen” matches the reply to the item or reports an error.'],
    ['supply', 'Einkauf', 'Purchasing',
      'Für M-17 entspricht jede Packung einem Stück. „Einkauf sperren“ blockiert den Versand.',
      'M-17 comes in single packs. “Einkauf sperren” blocks dispatch.'],
    ['document', 'Rechnungsentwurf', 'Invoice draft',
      'Bestand und Preis müssen stimmen. Der Entwurf bleibt gesperrt.',
      'Stock and price must match. The draft stays blocked.'],
    ['service', 'Service', 'Service',
      'Schadensmeldungen zu bekannten Aufträgen gehen ans Qualitätsteam.',
      'Damage reports for known orders go to the quality team.'],
    ['review', 'Prüfauftrag', 'Review task',
      '„Freigabe blockieren“ prüft die Sperre. Der Einkauf erhält eine offene Aufgabe im Labor.',
      '“Freigabe blockieren” checks the block. A task stays open for purchasing in the lab.'],
    ['audit', 'Journal', 'Journal',
      '„Eintrag identisch?“ vergleicht den gespeicherten Eintrag mit den Ausgangsdaten.',
      '“Eintrag identisch?” compares the saved entry with the original data.'],
  ] as const).map(([key, titleDe, titleEn, bodyDe, bodyEn]) => {
    const title = de ? titleDe : titleEn;
    const caption = de ? bodyDe : bodyEn;
    return { ...image(key, de ? `n8n-Teilworkflow für ${title}` : `n8n sub-workflow for ${title}`), title, caption };
  });
}

function page(lang: PageLanguage) {
  const de = lang === 'de';
  const walkthrough: WorkflowWalkthrough = {
    steps: de ? [
      ['Auftrag prüfen', `Ist ${order.ref} schon erfasst? Bei identischen Daten verweist n8n auf den ersten Lauf.`],
      ['Bestand abfragen', 'Für 12 Halter meldet das simulierte Lager 5 Stück. Der Preis stimmt.'],
      ['Einkauf planen', 'Für die 7 fehlenden Halter entsteht ein gesperrter Vorschlag.'],
    ] : [
      ['Check the order', `Has ${order.ref} arrived before? Matching data points back to the first run.`],
      ['Check stock', 'The simulated warehouse has 5 of the 12 brackets. The price matches.'],
      ['Prepare a proposal', 'The proposal for the 7 missing brackets stays blocked.'],
    ],
    run: de
      ? `${proof.cases} Testfälle mit fiktiven Daten in n8n ${proof.version}. ${proof.executions} Ausführungen, davon ${proof.children} in Teilworkflows. Feste Regeln, kein KI-Modell.`
      : `${proof.cases} synthetic cases in n8n ${proof.version}. The ${proof.executions} executions include ${proof.children} sub-workflow runs. No AI model ran.`,
    checks: de ? [
      ['Erster Eingang', `#${order.execution} speichert ${order.draft}. Die Prüfung bleibt offen.`],
      ['Wiederholung', `#${replay.execution} verweist auf #${order.execution}. Kein zweiter Vorschlag.`],
      ['Andere Menge', '#10 meldet einen Konflikt. Der Vertrieb muss die Menge klären.'],
      ['Bestand reicht', '#14 erzeugt den gesperrten Rechnungsentwurf D-W17-1002 für 4 Stück.'],
      ['Schaden', '#20 ordnet T17-0001 dem ersten Auftrag zu. Das Qualitätsteam prüft den Fall mit hoher Priorität.'],
      ['Zeitüberschreitung', '#69 wartet vergeblich auf das Testlager. #74 holt den Vorschlag nach. Bei #80 erkennt n8n die Wiederholung.'],
      ['Neustart', '#95 verarbeitet dieselben Daten erneut und verweist auf #1.'],
      ['Grenzen', 'Das ERP ist simuliert. Im Labor lässt sich nichts bestellen, buchen oder versenden.'],
    ] : [
      ['First submission', `#${order.execution} saves ${order.draft}. Review stays open.`],
      ['Repeat', `#${replay.execution} points back to #${order.execution}. No second proposal.`],
      ['Different quantity', '#10 flags a conflict for sales to resolve.'],
      ['Enough stock', '#14 creates the blocked invoice draft D-W17-1002 for 4 units.'],
      ['Damage', '#20 links T17-0001 to the first order for urgent quality review.'],
      ['Timeout', '#69 times out. The retry in #74 creates the proposal. #80 recognises the repeat.'],
      ['Restart', '#95 replays the same data and points to #1.'],
      ['Scope', 'The ERP is simulated. The lab cannot place orders, post invoices or send messages.'],
    ],
  };
  return workflowDetailPage(lang, {
    id: 'werk-17',
    platform: 'n8n',
    paths,
    title: de ? 'Vom Auftrag zum Einkaufsvorschlag' : 'From order to purchase proposal',
    status: de ? 'Werk 17 · Lokaler Test' : 'Werk 17 · Local test',
    summary: de
      ? 'Im fiktiven Betrieb Werk 17 trifft Auftrag W17-1001 mehrfach ein. Der Einkauf bekommt einen einzigen Vorschlag. Der Versand bleibt gesperrt.'
      : 'Werk 17, a fictional manufacturer, receives W17-1001 more than once. Purchasing gets one proposal. Dispatch stays blocked.',
    overview: {
      image: overview(lang),
      evidenceKind: 'local-check',
      caption: de ? '15 Knoten in der n8n-Vorschau. Bild zum Erkunden verschieben.' : '15 nodes in the n8n preview. Scroll to explore.',
      resultPanel: {
        label: de ? 'Montagehalter M-17' : 'Mounting bracket M-17',
        outcome: de ? '7 Stück fehlen' : '7 units short',
        rows: de
          ? [['Bestellt', '12'], ['Auf Lager', '5'], ['Prüfung', 'Offen']]
          : [['Ordered', '12'], ['In stock', '5'], ['Review', 'Pending']],
      },
    },
    steps: walkthrough.steps,
    use: {
      situation: de
        ? 'Wie verhindert Werk 17 einen zweiten Einkaufsvorschlag?'
        : 'How does Werk 17 prevent a duplicate proposal?',
      finalStep: de
        ? ['Zur Prüfung vorlegen', 'n8n legt den Fall dem Einkauf vor und liest das lokale Journal zur Kontrolle zurück.']
        : ['Queue for review', 'n8n assigns the case to purchasing and checks the saved journal entry.'],
      integration: de
        ? 'Welche Nummer bleibt bei einer erneuten Übermittlung gleich? Ein anonymisierter Musterauftrag genügt für das erste Gespräch.'
        : 'Which reference stays the same on a repeat order? One anonymised example is enough for an initial discussion.',
    },
    sections: [
      {
        ...workflowChecks(lang, walkthrough),
        evidence: {
          ...image('report', de ? 'Lokale Ausführungen mit Vorgangsnummer und Ergebnis' : 'Local runs with order references and outcomes'),
          caption: de
            ? 'Lokaler Prüfbericht zu allen 24 Fällen aus n8n-Ausführungsdaten, Webhook-Antworten und dem Journal.'
            : 'Local test report in German for all 24 cases, based on n8n execution records, webhook responses and journal entries.',
        },
        codeExample: {
          label: de ? 'Zusammenfassung von #1 und #7 als JSON' : 'View a JSON summary of #1 and #7',
          code: JSON.stringify({ order, replay }, null, 2),
        },
      },
      {
        id: 'screenshots',
        heading: de ? 'Die sieben Teilworkflows' : 'The seven sub-workflows',
        intro: de
          ? 'In der n8n-Vorschau sind drei Code-Knoten zu sehen. Sie prüfen Eingabefelder, Lagerantwort und Freigabesperre.'
          : 'The n8n previews show three Code nodes. They validate input fields, the stock response and the block on release.',
        captures: subflows(lang),
        layout: 'text',
      },
    ],
  });
}

export const WERK17_PAGES = [page('de'), page('en')];
