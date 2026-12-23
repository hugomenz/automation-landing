export function accountingCopy(de: boolean) {
  return {
    topics: [
      {
        image: 'invoice-inbox', width: 540, height: 720, anchor: 'pruefung',
        title: de ? ['Rechnungseingang', '& Klärfälle'] : ['Invoices', '& exceptions'],
        action: de ? 'Differenz prüfen' : 'Check the difference',
        links: [
          ['kosit', de ? 'XML prüfen' : 'Validate XML'],
          ['studio', de ? 'KI-Hinweise' : 'AI flags'],
        ],
      },
      {
        image: 'invoice-reconciliation', width: 540, height: 720, anchor: 'camt',
        title: de ? ['Abgleich', '& offene Posten'] : ['Reconciliation', '& open items'],
        action: de ? 'Auszug prüfen' : 'Check a statement',
        links: [
          ['n8n', de ? 'Belege abgleichen' : 'Match invoices'],
          ['datev', de ? 'Paket prüfen' : 'Check a package'],
        ],
      },
      {
        image: 'filing', width: 438, height: 560, anchor: 'fava',
        title: de ? ['Abschluss', '& Nachweise'] : ['Month-end', '& records'],
        action: de ? 'Salden vergleichen' : 'Compare balances',
        links: [
          ['logger', de ? 'Protokoll' : 'Event log'],
          ['umfang', de ? 'Projektablauf' : 'Project stages'],
        ],
      },
    ],
    steps: de ? [
      ['Beleg', 'Für F-04 stehen 610,00 € auf der Rechnung. Erwartet wurden 595,00 €.'],
      ['Prüfung', 'Die Regeln berechneten die Differenz in Cent, bevor die KI den Fall erhielt.'],
      ['Klärfall', 'Die KI formulierte eine Rückfrage zu den 15,00 €. Hier endete der Test.'],
      ['Freigabe', 'Das Team müsste die Abweichung am Auftrag klären und selbst entscheiden.'],
      ['Übergabe', 'Erst danach könnte das Team den Beleg weitergeben. Im Test wurde nichts gebucht.'],
    ] : [
      ['Invoice', 'Invoice F-04 showed 610.00 €. The expected amount was 595.00 €.'],
      ['Check', 'The rules calculated the difference in cents before the AI received the case.'],
      ['Exception', 'The AI drafted a question about the 15.00 € difference. The test ended here.'],
      ['Approval', 'The team would need to check the order and decide whether to approve the invoice.'],
      ['Handover', 'Only then could the team pass the invoice on. Nothing was posted during the test.'],
    ],
    scope: de
      ? 'Wir automatisieren Buchungsabläufe nach Ihren freigegebenen Buchungsregeln. Die technische Umsetzung kann bis zum Buchungssatz reichen. Die fachlich Verantwortlichen entscheiden über Kontierung, Regeln und Freigaben. Wir bieten keine Steuerberatung an.'
      : 'We automate accounting processes using your approved posting rules. The technical work can extend to the journal entry. Your accounting specialists decide on account assignments, rules and approvals. We do not provide tax advice.',
    services: de ? [
      ['Ablaufcheck', 'Wir gehen einen Klärfall mit Ihnen durch. Sie erhalten eine Prozessskizze mit Zuständigkeiten und den Stellen, an denen ein Mensch entscheiden muss.'],
      ['Prüfpilot', 'Wir prüfen einen vereinbarten Fehlerfall mit Testbelegen. Im Prüfprotokoll stehen Sollwert, Ergebnis und die Ausnahmen, die Ihr Team klären muss.'],
      ['Anbindung & Übergabe', 'Mit autorisiertem Zugang prüfen wir, ob das Zielsystem den Datensatz bestätigt und ob sich die Werte zurücklesen und abgleichen lassen. Bei fehlender Bestätigung klären wir vor einem erneuten Versuch den Status.'],
    ] : [
      ['Process review', 'Walk through an exception with us. You get a process map that identifies who owns each step and where a person needs to decide.'],
      ['Pilot', 'We test an agreed discrepancy using sample documents. The report records the expected and observed results and the exceptions your team needs to resolve.'],
      ['Connection & handover', 'With authorised access, we check whether the target system confirms receipt and whether we can read back and reconcile the values. If confirmation is missing, we check the status before retrying.'],
    ],
  };
}
