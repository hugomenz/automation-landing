import { workflowDetailPage } from './workflow-detail';
import { workflowChecks, type WorkflowWalkthrough } from './workflow-walkthrough';
import type { PageEvidence, PageImage, PageLanguage, SectionItem } from './page.types';
import proof from './werk-17-proof.json';

const paths = ['/faelle/n8n/werk-17/', '/en/cases/n8n/werk-17/'] as const;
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
    ['intake', 'Eingang und Schlüssel', 'Intake and reference',
      'Nach der Feldprüfung erkennt n8n an Referenz und Inhalt, ob derselbe Auftrag wieder eingegangen ist.',
      'After validating the fields, n8n checks the reference and contents for a repeat submission.'],
    ['stock', 'Lagerabgleich', 'Stock check',
      '„Bedarf berechnen“ vergleicht Menge und Bestand und prüft den Gesamtpreis.',
      'The calculation compares demand against stock and checks the total price.'],
    ['supply', 'Einkaufsvorschlag', 'Purchase proposal',
      '„Packmaß zuordnen“ rechnet die Fehlmenge in Packungen um. Der Vorschlag bleibt gesperrt.',
      'The purchasing workflow converts missing units into packs and blocks dispatch.'],
    ['document', 'Rechnungsentwurf', 'Draft invoice',
      'Bei ausreichendem Bestand und passendem Preis entsteht ein gesperrter Textentwurf.',
      'When stock covers the order and the price matches, the workflow prepares a blocked text draft.'],
    ['service', 'Service und Klärung', 'Service requests',
      'Der Service sucht den Auftrag im Register. Eine zugeordnete Schadensmeldung erhält hohe Priorität.',
      'Service looks up the order in the local register. A damage report linked to an order gets high priority.'],
    ['review', 'Menschliche Prüfung', 'Human review',
      '„Freigabe blockieren“ prüft die Versandsperre. Der Fall bleibt beim zuständigen Team offen.',
      'The workflow checks the block on dispatch and leaves the case pending for the responsible team.'],
    ['audit', 'Eintrag im Journal prüfen', 'Journal readback',
      '„Beleg vergleichen“ gleicht den gespeicherten Eintrag mit dem Ergebnis vor dem Schreiben ab.',
      'The last node compares the stored record with the result from before the write.'],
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
      ['Auftrag erkennen', `n8n prüft die Felder. Die zweite Meldung zu ${order.ref} überspringt den Einkauf und geht direkt ins Journal.`],
      ['Bestand prüfen', 'Das simulierte Lager meldet 5 Stück. Der Preis stimmt, aber 7 Halter fehlen. Damit entfällt der Rechnungsentwurf.'],
      ['Einkauf vorbereiten', 'M-17 wird einzeln verpackt. Der Einkaufsvorschlag enthält deshalb genau 7 Stück.'],
    ] : [
      ['Identify the order', `n8n checks the fields. The second submission of ${order.ref} skips purchasing and goes straight to the journal.`],
      ['Check stock', 'The simulated warehouse returns 5 units. The price matches, but the order is 7 brackets short. The workflow skips the invoice draft.'],
      ['Prepare a proposal', 'M-17 comes in single packs, so the purchase proposal requests exactly 7 brackets.'],
    ],
    run: de
      ? `${proof.cases} Testfälle mit fiktiven Daten in n8n ${proof.version}. ${proof.executions} Ausführungen, davon ${proof.children} in Teilworkflows. Feste Regeln steuern die Abläufe. Es kam kein KI-Modell zum Einsatz.`
      : `${proof.cases} test cases with synthetic data in n8n ${proof.version}. The ${proof.executions} executions include ${proof.children} sub-workflow runs. Fixed rules determine the route. No AI model ran.`,
    checks: de ? [
      ['Erster Eingang', `Lauf #${order.execution} speichert den Einkaufsvorschlag ${order.draft} für 7 Stück. Die Prüfung bleibt offen.`],
      ['Derselbe Auftrag erneut', `Lauf #${replay.execution} verweist auf #${order.execution}. Es entsteht kein zweiter Vorschlag.`],
      ['Andere Menge', 'Lauf #10 meldet einen Konflikt. Für dieselbe Auftragsnummer sind jetzt 9 statt 12 Stück angegeben. Der Vertrieb muss die Menge klären.'],
      ['Bestand reicht aus', 'Für 4 Stück reicht der Bestand. Lauf #14 erzeugt den gesperrten Rechnungsentwurf D-W17-1002.'],
      ['Schaden am Teil', 'Lauf #20 verknüpft die Meldung T17-0001 mit dem ersten Auftrag und legt sie dem Qualitätsteam mit hoher Priorität vor.'],
      ['Verspätete Lagerantwort', 'Im Lauf #69 antwortet das Testlager zu spät. Erst der erneute Versuch #74 liefert einen Einkaufsvorschlag. Lauf #80 erkennt die Wiederholung.'],
      ['Nach dem Neustart', 'Lauf #95 erkennt den ursprünglichen Auftrag W17-1001 und verweist wieder auf #1.'],
      ['Grenzen des Tests', 'Das ERP ist simuliert. Das Team kann einen Fall zur Kenntnis nehmen oder zur Klärung zurückgeben. Im Labor gibt es keine Funktion zum Bestellen, Buchen oder Versenden.'],
    ] : [
      ['First submission', `Run #${order.execution} records purchase proposal ${order.draft} for 7 brackets. Review stays open.`],
      ['Same order again', `Run #${replay.execution} points to #${order.execution}. It creates no second proposal.`],
      ['Different quantity', 'Run #10 flags a conflict. The same order reference now requests 9 units instead of 12. Sales needs to confirm the quantity.'],
      ['Enough stock', 'Stock covers an order for 4 units. Run #14 creates the blocked draft invoice D-W17-1002.'],
      ['Damaged part', 'Run #20 links report T17-0001 to the first order and flags it for high-priority review by the quality team.'],
      ['Delayed stock response', 'Run #69 times out while waiting for stock data. The retry in #74 creates a proposal. Run #80 recognises the repeat.'],
      ['After a restart', 'Run #95 still recognises order W17-1001 and points back to #1.'],
      ['Test limits', 'The ERP is simulated. Reviewers can acknowledge or return a case. The lab cannot place orders, post invoices or send messages.'],
    ],
  };
  return workflowDetailPage(lang, {
    id: 'werk-17',
    platform: 'n8n',
    paths,
    title: de ? 'Vom Auftrag zum Einkaufsvorschlag' : 'From order to purchase proposal',
    status: de ? 'Werk 17 · Lokaler Test' : 'Werk 17 · Local test',
    summary: de
      ? 'Der fiktive Ersatzteilbetrieb Werk 17 erhält denselben Auftrag mehrfach. n8n erstellt einen einzigen Einkaufsvorschlag. Der Versand bleibt gesperrt.'
      : 'Werk 17, a fictional parts manufacturer, receives the same order repeatedly. n8n prepares one purchase proposal for review and blocks dispatch.',
    overview: {
      image: overview(lang),
      evidenceKind: 'local-check',
      caption: de ? 'Hauptworkflow mit 15 Knoten in der lokalen n8n-Vorschau' : 'Main workflow with 15 nodes in the local n8n preview',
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
        ? 'Wie verhindert Werk 17, dass der Einkauf die fehlenden Halter zweimal anfordert?'
        : 'How does Werk 17 stop a repeated order from triggering a second purchase proposal?',
      finalStep: de
        ? ['Zur Prüfung vorlegen', 'n8n weist den Fall dem Einkauf zu, speichert das Ergebnis im lokalen Journal und liest es zur Kontrolle zurück.']
        : ['Queue for review', 'n8n assigns the case to purchasing, saves the result in a local journal and reads it back for comparison.'],
      integration: de
        ? 'Wo führen Sie Ihren Lagerbestand und wer entscheidet über Nachbestellungen?'
        : 'Where do you track stock and who approves a reorder?',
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
          label: de ? 'Protokollauszug für Lauf #1 und #7' : 'View records for runs #1 and #7',
          code: JSON.stringify({ order, replay }, null, 2),
        },
      },
      {
        id: 'screenshots',
        heading: de ? 'Die sieben Teilworkflows' : 'The seven sub-workflows',
        intro: de
          ? 'Originalaufnahmen der lokalen n8n-Vorschau. Je nach Eingang laufen unterschiedliche Zweige.'
          : 'Original screenshots from the local n8n preview. The input determines which branches run.',
        captures: subflows(lang),
        layout: 'text',
      },
    ],
  });
}

export const WERK17_PAGES = [page('de'), page('en')];
