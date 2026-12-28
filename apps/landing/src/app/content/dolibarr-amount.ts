import type { PageEvidence, PageSection } from './page.types';

export function amountCheck(de: boolean): PageSection[] {
  const picture = (name: string, width: number, height: number, title: string, alt: string, caption: string): PageEvidence => ({
    src: `/workflow-evidence/dolibarr-025-${name}.png`,
    width, height, title, alt, caption,
    ...(width < 500 && { doubleZoom: true }),
  });
  return [
    {
      id: 'amount-025', layout: 'list',
      heading: de ? 'MENZ-PO-025 · Stimmt der Bruttobetrag?' : 'MENZ-PO-025 · Does the gross total match?',
      intro: de
        ? 'Im zweiten Test stehen 202,30 € im Entwurf. Wer 226,10 € erwartet, muss 23,80 € Differenz klären. Der Auftrag bleibt dabei unverändert.'
        : 'In a separate test, the draft shows 202.30 €. If you expect 226.10 €, the 23.80 € difference needs review. The order stays unchanged.',
      evidence: picture(de ? 'draft-de' : 'draft-en', 1122, de ? 658 : 646,
        de ? 'Ein Entwurf mit zwei Positionen' : 'One draft with two lines',
        de ? 'Dolibarr zeigt MENZ-PO-025 als Entwurf mit 170,00 € netto und 32,30 € Umsatzsteuer.'
          : 'Dolibarr shows draft MENZ-PO-025 with 170.00 € net and 32.30 € VAT.',
        de ? 'Ein lokales REST-Skript legte den Testauftrag mit einem POST an. Acht Kontrollen, darunter Mengen- und Artikelprüfungen, führten zu keinem weiteren Schreibzugriff.'
          : 'A local REST script created the sample order with one POST. Eight checks, including quantity and catalogue checks, made no further writes.'),
    },
    {
      id: 'read-025', layout: 'list',
      heading: de ? 'Was n8n direkt in Dolibarr prüft' : 'What n8n checks directly in Dolibarr',
      intro: de
        ? 'n8n liest den Entwurf per GET und prüft Status, Referenz, Bruttobetrag und Anzahl der Positionen. Der Ablauf schreibt nichts in Dolibarr.'
        : 'n8n reads the draft with a GET request and checks its status, reference, gross total and line count. The workflow makes no changes in Dolibarr.',
      evidence: picture('flow', 1225, 383,
        de ? 'Ein Auftrag, zwei vorgegebene Vergleichsbeträge' : 'One order, two preset amounts to compare',
        de ? 'Der n8n-Ausschnitt zeigt die Abfrage und je ein Ergebnis für „Entwurf gefunden“ und „Manuell prüfen“.'
          : 'The n8n graph shows the read step and one result on each branch for a match and for manual review.',
        de ? 'Ausschnitt aus dem dritten manuellen Lauf mit Testdaten.' : 'Cropped view of the third manual run with sample data.'),
    },
    {
      id: 'comparison-025', layout: 'list',
      heading: de ? 'Wann muss jemand nachsehen?' : 'When does someone need to review the order?',
      captures: [
        picture('match', 483, 167,
          de ? '202,30 € stimmen überein' : '202.30 € matches',
          de ? 'n8n gibt für Entwurf 1 denselben Soll- und Bruttobetrag aus.' : 'n8n shows the same expected and gross totals for draft 1.',
          de ? 'Der vorhandene Entwurf passt.' : 'The existing draft matches.'),
        picture('review', 483, 167,
          de ? '226,10 € weichen ab' : '226.10 € needs review',
          de ? 'n8n zeigt 226,10 € als Sollbetrag und 202,30 € im Entwurf 1.' : 'n8n shows 226.10 € expected and 202.30 € in draft 1.',
          de ? 'Auftrag und Betrag vor der Freigabe prüfen.' : 'Check the order and amount before approval.'),
      ],
    },
    {
      id: 'recovery-025', layout: 'list',
      heading: de ? 'Was passiert, wenn Dolibarr nicht antwortet?' : 'What if Dolibarr does not respond?',
      intro: de
        ? 'Im zweiten Lauf brach n8n die Abfrage nach 12 Sekunden ab. Nach einer manuellen Wiederholung der Prüfung bei wieder erreichbarem Dolibarr lieferte der dritte Lauf dieselben beiden Ergebnisse wie der erste.'
        : 'The second read timed out after 12 seconds. Once Dolibarr was reachable again, a manual retry in run 3 produced the same two results as run 1.',
      captures: [
        picture('failure-branch', 258, 179,
          de ? 'Lauf 2 · Lesefehler' : 'Run 2 · Read error',
          de ? 'Ein Eintrag erreicht den n8n-Knoten „Lesefehler prüfen“.' : 'One item reaches the n8n read error node.',
          de ? 'Der Fehler läuft in einen eigenen Zweig.' : 'The read error takes a separate branch.'),
        picture('timeout', 483, 152,
          de ? 'Zugriff prüfen' : 'Check access',
          de ? 'n8n meldet eine Zeitüberschreitung von 12.000 Millisekunden.' : 'n8n reports a timeout of 12,000 milliseconds.',
          de ? 'Der Entwurf bleibt offen. Die Freigabe wurde nicht getestet.' : 'The draft stays open. Approval was outside the test.'),
      ],
    },
  ];
}
