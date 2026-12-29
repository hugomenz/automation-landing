import { datevCard, type DatevCaseId } from './datev-paths';
import { contactAction, pageFooter, pageHeader, PAGE_PAIRS, pageSeo } from './page.helpers';
import type { ContentLink, PageDefinition, PageLanguage, PagePath, SectionItem } from './page.types';

interface ArticleCopy {
  readonly title: string;
  readonly lead: string;
  readonly intro: readonly string[];
  readonly steps: readonly string[];
  readonly action: string;
  readonly description: string;
  readonly topic: string;
  readonly methodHeading: string;
  readonly proofHeading: string;
  readonly proofRows: readonly { label: string; value: string }[];
  readonly proof: string;
  readonly criteria: string;
  readonly limit: string;
}

interface Reading {
  readonly slug: readonly [string, string];
  readonly caseIds: readonly DatevCaseId[];
  readonly screenshot: readonly [name: string, width: number, height: number, de: string, en: string];
  readonly de: ArticleCopy;
  readonly en: ArticleCopy;
}

const READINGS = [
  {
    slug: ["rechnung-an-die-kanzlei-vorbereiten", "prepare-invoices-for-your-accountant"],
    caseIds: ["intake", "preflight"],
    screenshot: ["intake-exception", 383, 234, "Ohne Rechnungsnummer gibt n8n den Status REVIEW aus.", "In n8n the missing invoice number triggers REVIEW."],
    de: {
      title: "Welche Rechnung kann heute an die Kanzlei?",
      lead: "Montagmorgen im Büro eines Elektrobetriebs. Die Kanzlei fragt nach der Rechnung für einen Schaltschrank. In der Ablage liegt das Original, in der Liste für die Übergabe steht ein anderer Betrag. Wer gerade das Büro vertritt, sieht auf den ersten Blick nur „weitergeleitet“. Jetzt müssen beide Seiten denselben Vorgang erst suchen.",
      intro: [
        "Eine Übergabeliste hilft, wenn sie pro Rechnung drei Fragen beantwortet. Wo liegt das Original? Welche Angaben sind geprüft? Wer übernimmt eine Rückfrage?",
      ],
      steps: [
        "Den Beleg mit der Liste verknüpfen. Erfassen Sie Lieferant, Rechnungsnummer und einen Link zum Original. Öffnen Sie den Link aus Sicht der Person, die die Übergabe übernimmt. Wenn zur Entscheidung ein Auftrag oder eine Leistungsbestätigung gebraucht wird, gehört auch deren Verweis in die Zeile.",
        "Die übernommenen Werte am Original prüfen. Vergleichen Sie Betrag, Währung und die Angaben, mit denen die Kanzlei den Vorgang zuordnet. Bei elektronischen Rechnungen kann das Büro ausgelesene Werte neben der Originaldatei anzeigen. Eine Abweichung gehört mit beiden Werten auf die Prüfliste.",
        "Die Rückfrage beschreiben. „Betrag im Entwurf prüfen“ ist hilfreicher als „offen“. Ergänzen Sie, wer sich darum kümmert und wann der Fall wieder vorgelegt wird. Die zuständige Person gibt die geprüfte Fassung für die Übergabe frei.",
        "Nur freigegebene Fassungen für den Versand auswählen. Ändert sich vor dem Versand die Datei oder eine geprüfte Angabe, kommt diese Fassung erneut zur Prüfung. So kann auch die Vertretung erklären, warum eine Rechnung im Paket steht.",
      ],
      action: "Für einen ersten gemeinsamen Durchgang genügen zwei anonymisierte Belege. Einer geht wie gewohnt weiter, beim anderen musste Ihr Büro zuletzt nachfragen.",
      description: "Prüfen Sie vor der Übergabe an die Kanzlei den Originalbeleg, die erfassten Angaben und die freigegebene Fassung.",
      topic: "Rechnungsübergabe",
      methodHeading: "Was die Prüfliste zeigen soll",
      proofHeading: "Zwei Rechnungen im n8n-Labor",
      proofRows: [
        { label: "R-001", value: "Eingangsdatensatz geprüft" },
        { label: "Fehlende Rechnungsnummer", value: "Zur Klärung vorgemerkt" },
      ],
      proof: "R-001 wurde aus strukturierten Angaben und einem fiktiven PDF eingelesen. Bei einer weiteren Eingabe fehlte die Rechnungsnummer. Der Lauf legte diesen Fall zur Klärung ab. Das Büro sieht damit, welche Rechnung es zuerst öffnen muss.",
      criteria: "Eine zweite Person findet die Rechnung über die Liste. Sie sieht den Originalbeleg, die freigegebene Fassung oder die noch offene Frage.",
      limit: "Im Labor wurden die Eingangsprüfung und der lokale Status überprüft. Das Büro gibt eine konkrete Fassung für die Weitergabe frei und die Kanzlei entscheidet über die buchhalterische Behandlung.",
    },
    en: {
      title: "Which invoices are ready to send to your accountant?",
      lead: "On Monday morning at a small electrical contractor, the accountant asks about the invoice for a control cabinet. The original is on file, but the handover list shows a different amount. The person covering the office can see that it was forwarded. Both sides now have to find the same invoice before they can work out what happened.",
      intro: [
        "Give each invoice a row that answers three questions. Where is the original? What has been checked? Who follows up if something is unclear?",
      ],
      steps: [
        "Link the invoice to the list. Record the supplier, invoice number and a link to the original. Check that the colleague taking over can open the link. Add a reference to the purchase order or proof of work if the reviewer needs it to make a decision.",
        "Compare the captured values with the original. Check the amount, currency and the details the accountant uses to identify the invoice. For an e-invoice, show the extracted values beside the original file. Where two values differ, include both in the review list.",
        "Write down the question to resolve. “Check amount on the draft” gives the next person more to work with than “open”. Record who will pick it up and when it should come back for review. The responsible person clears the checked version for handover.",
        "Choose the cleared versions for the package. If the file or a checked detail changes before sending, return that version to review. A colleague covering the desk can then tell why a particular invoice made it into the package.",
      ],
      action: "For a first walkthrough together, bring two anonymised invoices. Choose a routine one and one that made your office stop and ask a question.",
      description: "Check the original invoice, captured details and reviewed version before handing a supplier invoice to your accountant.",
      topic: "Invoice handover",
      methodHeading: "What the review list needs to show",
      proofHeading: "Two invoices in the n8n lab",
      proofRows: [
        { label: "R-001", value: "Intake record checked" },
        { label: "Missing invoice number", value: "Held for review" },
      ],
      proof: "The lab read R-001 from structured fields with a fictional PDF. Another input had no invoice number and went to review. The status gives the office a concrete item to open and check.",
      criteria: "A colleague can use the list to find the original invoice and tell which version was cleared or which question is still open.",
      limit: "The lab checked intake and the local status. The office clears a specific version for handover and the accountant decides how to treat it in the accounts.",
    },
  },
  {
    slug: ["einkaufsrechnung-mit-lieferung-abgleichen", "check-invoices-against-receipts"],
    caseIds: ["purchase-match", "purchase-release"],
    screenshot: ["buy-exception", 483, 478, "RE-620 in n8n. Die Mengen stehen in Tausendsteln. 5000 entspricht fünf gelieferten Kartons, 8000 entspricht acht berechneten Kartons.", "RE-620 in n8n. Quantities are in thousandths. 5000 means five cartons received and 8000 means eight billed."],
    de: {
      title: "Bestellt, geliefert, berechnet. Was stimmt pro Position?",
      lead: "Im Lager stehen acht Ventile. Der Einkauf hatte zehn bestellt, und der Lieferant hat schon zehn berechnet. Der Lieferschein liegt beim Wareneingang, die Rechnung im Büro. Wer die Rechnung freigeben soll, braucht die drei Angaben für dieselbe Bestellposition.",
      intro: [
        "Die Bestellung hält fest, was vereinbart wurde. Der Lieferschein gehört zur Lieferung. Was tatsächlich angenommen oder beanstandet wurde, bestätigt der Wareneingang. Die Rechnung zeigt, was der Lieferant abrechnet. Erst zusammen erlauben die Unterlagen eine gezielte Rückfrage.",
      ],
      steps: [
        "Bestellposition finden. Beginnen Sie mit Lieferant, Bestellnummer und Positionsnummer. Wenn derselbe Artikel mehrfach bestellt wurde, hilft die Position dabei, Menge und Preis richtig zuzuordnen.",
        "Den Wareneingang zum Prüfzeitpunkt lesen. Erfassen Sie, wie viel je Position angenommen wurde. Vermerken Sie ausstehende oder beanstandete Mengen. Eine Nachlieferung erhält ihren eigenen Belegverweis zur selben Bestellposition.",
        "Die Rechnung danebenlegen. Vergleichen Sie Menge, Einheit und Preis auf derselben Basis. Einen separat berechneten Zuschlag zeigen Sie als eigene Zeile. So bleibt sichtbar, ob die Rückfrage an den Einkauf oder an das Lager gehört.",
        "Nur den strittigen Punkt zur Entscheidung vorlegen. Zeigen Sie die Bestellposition, den Wareneingang und die betreffende Rechnungszeile. Der Einkauf klärt die Vereinbarung, das Lager bestätigt den Eingang, und die zuständige Person entscheidet über die Freigabe.",
      ],
      action: "Wählen Sie eine Bestellposition, zu der zuletzt mehrere Nachrichten nötig waren. Welche der drei Angaben hätte die Rückfrage beim ersten Mal geklärt?",
      description: "Gleichen Sie Bestellung, Wareneingang und Lieferantenrechnung pro Position ab und geben Sie dem Einkauf den konkreten Prüfpunkt.",
      topic: "Einkauf und Wareneingang",
      methodHeading: "Die drei Belege pro Position prüfen",
      proofHeading: "Fünf geliefert, acht berechnet",
      proofRows: [
        { label: "RE-620 · bestellt", value: "12 Kartons" },
        { label: "Angenommen / berechnet", value: "5 / 8 Kartons" },
        { label: "Zur Klärung", value: "3 Kartons" },
      ],
      proof: "Im fiktiven n8n-Fall RE-620 waren zwölf Kartons bestellt und fünf angekommen. Bei fünf berechneten Kartons blieb die Teillieferung sichtbar. In der Variante mit acht berechneten Kartons wies die Prüfliste drei Kartons zur Klärung aus.",
      criteria: "Einkauf und Lager können dieselbe Bestellposition, den Eingang und die Rechnungszeile öffnen. Wenn die Restlieferung kommt, lässt sich der neue Eingang an dieselbe Position hängen.",
      limit: "Die Testfreigabe aus einem zweiten Workflow erzeugte eine lokale Büroliste. Das Team prüft Lieferbedingungen und Abweichungen und entscheidet über Freigabe und Zahlung.",
    },
    en: {
      title: "Check what was ordered, received and billed on each line",
      lead: "There are eight valves in the stockroom. Purchasing ordered ten and the supplier has invoiced all ten. The delivery note is with the goods-in team and the invoice is in the office. The person approving the invoice needs to see all three records against the same order line.",
      intro: [
        "The purchase order shows what was agreed. The delivery note identifies the shipment. The goods-in record confirms what the team accepted or queried. The invoice shows what the supplier charged. Put those records together and the reviewer can ask a specific question.",
      ],
      steps: [
        "Find the order line. Start with the supplier, purchase order and line number. If the same item appears more than once, the line number helps you match the right quantity and price.",
        "Check what had been accepted at the time of review. Record the quantity received for each line and note any outstanding or disputed units. Link a later delivery to the same order line under its own delivery reference.",
        "Compare the invoice line. Check quantity, unit and price on the same basis. List a separate charge on its own row so the reviewer can see whether the question belongs with purchasing or goods-in.",
        "Send the point in dispute to the right person. Give them the order line, receipt and invoice line. Purchasing checks the terms, goods-in confirms the delivery, and the authorised reviewer decides whether to approve the invoice.",
      ],
      action: "Take an order line that triggered several messages the last time around. Which of the three records would have answered the question first time?",
      description: "Match the order, goods receipt and supplier invoice by line, and give purchasing one specific difference to resolve.",
      topic: "Purchasing and goods-in",
      methodHeading: "Check all three records for each line",
      proofHeading: "Five received, eight billed",
      proofRows: [
        { label: "RE-620 · ordered", value: "12 cartons" },
        { label: "Accepted / billed", value: "5 / 8 cartons" },
        { label: "To clarify", value: "3 cartons" },
      ],
      proof: "In fictional n8n case RE-620, purchasing ordered twelve cartons and goods-in accepted five. The partial delivery stayed visible when five were billed. With eight billed, the review list flagged three cartons for clarification.",
      criteria: "Purchasing and goods-in can open the same order line, receipt and invoice line. A later delivery can be linked to that same line.",
      limit: "A separate test approval produced a local list for the office. The team checks the terms and exceptions and decides on approval and payment.",
    },
  },
  {
    slug: ["offene-betraege-nach-teilzahlung-pruefen", "check-balances-after-part-payment"],
    caseIds: ["sales-review", "month-close"],
    screenshot: ["sales-input", 482, 664, "Die eingelesene Zahlung ZE-1001 gehört zu RE-1001. n8n zeigt den Betrag in Cent an.", "The payment read from ZE-1001 belongs to invoice RE-1001. n8n shows the amount in cents."],
    de: {
      title: "Wie viel ist von dieser Rechnung noch offen?",
      lead: "Freitag im Büro eines kleinen Großhändlers. Der Vertrieb möchte eine überfällige Rechnung ansprechen. In der Liste steht der volle Betrag, der Kunde hat schon einen Teil überwiesen, und im Ordner liegt eine Gutschrift zur Rechnung. Die kaufmännische Leitung möchte den offenen Betrag erklären können, bevor sie den Kunden anruft.",
      intro: [
        "Für diese Prüfung braucht das Team eine Zeile je Rechnung und die belegbaren Bewegungen dazu. Eine zweite Liste kann helfen, eine Zahlung zu finden. Wenn dieselbe Zahlung in beiden Listen steckt, bleibt sie ein Zahlungseingang.",
      ],
      steps: [
        "Mit einem Stichtag anfangen. Legen Sie fest, auf welchen Stand sich die Übersicht bezieht. Führen Sie je Rechnung Kundennummer, Rechnungsnummer, ursprünglichen Betrag und Währung. Bei mehreren Firmen gehört auch die eigene Gesellschaft zur Zuordnung.",
        "Zahlungen einzeln zuordnen. Prüfen Sie die Buchungsreferenz und den Verwendungszweck. Taucht eine Zahlung im Bankexport und bereits im Rechnungsprogramm auf, verknüpfen Sie beide mit demselben Vorgang. Bei einer Sammelzahlung halten Sie fest, welcher Teil zu welcher Rechnung gehört.",
        "Korrekturen mit ihrem eigenen Beleg erfassen. Vermerken Sie die Referenz der Gutschrift und die zugehörige Rechnung. Vor dem Verrechnen klärt die zuständige Person, ob der Beleg vorliegt und im Stand zum Stichtag bereits enthalten ist. Eine angekündigte Korrektur bleibt als Rückfrage sichtbar.",
        "Den Restbetrag mit seiner Herleitung anzeigen. Wer die Zeile öffnet, sieht den Ausgangsbetrag, die zugeordneten Teilzahlungen und die bestätigten Korrekturen. Unklare Zuordnungen gehen zur Prüfung, bevor aus der Liste eine Zahlungserinnerung abgeleitet wird.",
      ],
      action: "Prüfen Sie diese Woche eine Rechnung mit Teilzahlung. Wenn zwei Listen auf denselben offenen Betrag kommen, sollten sie ihn auch mit denselben Vorgängen erklären können.",
      description: "Prüfen Sie offene Rechnungsbeträge mit Belegreferenz, Zahlung und bestätigter Gutschrift. So kann das Büro den Restbetrag erklären.",
      topic: "Offene Forderungen",
      methodHeading: "Den Saldo aus den Belegen herleiten",
      proofHeading: "Wie der offene Betrag entsteht",
      proofRows: [
        { label: "RE-1001 · brutto", value: "575,00 €" },
        { label: "Gutschrift", value: "45,00 €" },
        { label: "Teilzahlung", value: "200,00 €" },
        { label: "Offener Rest", value: "330,00 €" },
      ],
      proof: "Bei der fiktiven Rechnung RE-1001 führte die Prüfliste Bruttobetrag, Gutschrift und Teilzahlung auf dieselbe Belegreferenz zurück. Noch nicht berechnete Lieferungen erscheinen getrennt als Schätzung.",
      criteria: "Eine zweite Person kann den offenen Rest aus Ausgangsbetrag, zugeordneter Teilzahlung und Gutschrift herleiten. Klären Sie Abweichungen, bevor das Team eine Zahlungserinnerung verschickt.",
      limit: "Die Ausgaben dienen der internen Prüfung und stammen aus fiktiven Belegen. Buchhaltung und Betrieb entscheiden über die Zuordnung und weitere Bearbeitung.",
    },
    en: {
      title: "How much of this invoice is still outstanding?",
      lead: "It is Friday at a small wholesaler. Sales wants to follow up on an overdue invoice. The list shows the full amount, the customer has already paid part of it, and there is a credit note in the folder. Before anyone calls the customer, the finance lead wants to be able to explain the balance.",
      intro: [
        "Start with one row per invoice and the transactions you can trace back to it. A second list can help you locate a payment. If the same payment appears in both lists, it still counts once.",
      ],
      steps: [
        "Choose a cut-off date. Make clear which date your list reflects. Record the customer reference, invoice number, original amount and currency. If the team works across several entities, include the entity that issued the invoice.",
        "Match payments one at a time. Check the transaction reference and payment description. If one receipt appears in the bank export and in the invoicing system, link both to the same transaction. For a payment covering several invoices, record how much was allocated to each.",
        "Give credits their own reference. Record the credit note and the invoice it relates to. Before applying it, the reviewer confirms that the note exists and checks whether the balance at the cut-off already includes it. Keep a promised credit visible as an open query.",
        "Show how the balance was calculated. Anyone opening the row should see the original amount, allocated payments and confirmed credits. Send unclear allocations for review before the team acts on a reminder list.",
      ],
      action: "Pick one part-paid invoice this week. If two lists show the same outstanding balance, check that they explain it with the same transactions.",
      description: "Trace the invoice, confirmed payment and credit note behind an outstanding amount before following up with a customer.",
      topic: "Outstanding receivables",
      methodHeading: "Reconstruct the balance from its records",
      proofHeading: "How the open amount was calculated",
      proofRows: [
        { label: "RE-1001 · gross", value: "€575.00" },
        { label: "Credit", value: "€45.00" },
        { label: "Part payment", value: "€200.00" },
        { label: "Open balance", value: "€330.00" },
      ],
      proof: "For fictional invoice RE-1001, the n8n review list tracks the gross amount, credit and part payment against the same invoice reference. Unbilled deliveries appeared separately as estimates.",
      criteria: "A second person can explain the remaining balance from the original amount, the allocated payment and the credit. Resolve differences before the team sends a reminder.",
      limit: "The outputs are for internal review and use fictional records. The accounting team and the business decide how to allocate and process them.",
    },
  },
  {
    slug: ["unterlagen-fuer-den-monatsabschluss", "prepare-the-month-end-handover"],
    caseIds: ["month-close", "review-export"],
    screenshot: ["close-result", 483, 711, "TX-E06 in der Ausnahmeliste von n8n. Die Referenz ist mehrdeutig.", "TX-E06 in the n8n exceptions list. The payment reference is ambiguous."],
    de: {
      title: "Was gehört ins Monatspaket für die Kanzlei?",
      lead: "Am ersten Werktag nach Monatsende schickt ein Betrieb seine Belege an die Kanzlei. Zwei Tage später kommt noch eine Rechnung, auf die der Einkauf gewartet hat. Jemand kopiert den ganzen Ordner erneut. Jetzt muss das Büro erklären, welche Dateien neu sind und zu welchem Stand die Kanzlei schon eine Rückmeldung gegeben hat.",
      intro: [
        "Für die Übergabe hilft eine Liste, die das versandte Paket, offene Punkte und spätere Nachträge über ihre Belegreferenz verbindet. Der Ablauf kann mit einer Tabelle und der vorhandenen Ablage beginnen.",
      ],
      steps: [
        "Umfang und Termin mit der Kanzlei absprechen. Halten Sie fest, welche Unterlagen sie zum Stichtag braucht. Das können Rechnungen, vereinbarte Bank- oder Kassenunterlagen und eine Liste offener Rückfragen sein. Klären Sie bei dieser Gelegenheit auch, wohin eine spätere Ergänzung gehen soll.",
        "Eine Inhaltsliste für das erste Paket erstellen. Geben Sie dem Paket eine Kennung. Legen Sie die enthaltenen Belegreferenzen daneben und halten Sie den Versandzeitpunkt fest. Auf der Arbeitsliste bleiben fehlende Belege mit Grund und verantwortlicher Person sichtbar.",
        "Verspätete Belege nachvollziehbar nachreichen. Führen Sie für die Ergänzung die ursprüngliche Paketkennung, die neuen Referenzen und den Grund der Änderung. Wenn sich eine bereits gelieferte Datei ändert, kennzeichnen Sie, welche Fassung ersetzt werden soll, und stimmen das Vorgehen mit der Kanzlei ab.",
        "Die Rückmeldung am Paket festhalten. Prüfen Sie, ob die Kanzlei genau dieses Paket oder diesen Nachtrag erhalten hat und welche Rückfragen sie dazu stellt. Das Büro kann an einem Ort sehen, was schon übermittelt wurde und was noch bearbeitet werden muss.",
      ],
      action: "Nehmen Sie die Rückfragen aus dem letzten Monatsabschluss mit ins nächste Gespräch mit der Kanzlei. An ihnen lässt sich vereinbaren, was künftig direkt auf der Übergabeliste stehen soll.",
      description: "Vereinbaren Sie mit der Kanzlei ein nachvollziehbares Monatspaket mit Belegliste, offenen Rückfragen und eindeutigen Nachträgen.",
      topic: "Monatsabschluss",
      methodHeading: "Paket, Rückfragen und Nachträge festhalten",
      proofHeading: "Welcher Betrag noch eine Rückfrage braucht",
      proofRows: [
        { label: "EUR-Schlussbestand", value: "12.223,31 €" },
        { label: "USD-Schlussbestand", value: "5.376,59 USD" },
        { label: "TX-E06 · Zuordnung offen", value: "357,00 €" },
      ],
      proof: "Im lokalen n8n-Test wurden die fiktiven Schlussbestände je Währung geprüft. Eine Zahlung passte zu zwei offenen Posten und blieb ohne Zuordnung auf der Ausnahmeliste. Der Bericht, die Ausnahmen und der Belegindex stehen im lokalen Prüfpaket.",
      criteria: "Wenn die Kanzlei nach einem Beleg fragt, findet das Büro die Referenz, das Paket oder den Nachtrag und die zugehörige Rückmeldung. Eine offene Zuordnung bleibt bis zur Entscheidung sichtbar.",
      limit: "Das Prüfpaket belegt die lokale Vorbereitung. Das Büro und die Kanzlei vereinbaren die Übergabe, die Behandlung der offenen Posten und den maßgeblichen Zeitraum.",
    },
    en: {
      title: "What should go in the month-end package for your accountant?",
      lead: "On the first working day after month-end, a small business sends its documents to the accounting firm. Two days later, an invoice that purchasing was waiting for arrives. Someone copies the entire folder again. The office now has to explain which files are new and which version the accountant has already responded to.",
      intro: [
        "A handover list can tie the original package, open items and later additions together through their document references. You can start with a spreadsheet and the folder you already use.",
      ],
      steps: [
        "Agree the scope and date with your accountant. Record what the firm needs at the cut-off. That might include invoices, agreed bank or cash records and a list of open questions. The accountant sets out which documents and periods they need for their work.",
        "List the contents of the first package. Give the package a reference, list the documents inside and record when it was sent. Leave missing items visible on the working list with a reason and an owner.",
        "Send late documents with a reference to the original package. List the new documents and why they are being added. If a file already sent needs updating, make clear which version is being replaced and agree the handling with the accountant.",
        "Record the acknowledgement against the package. Check that the accounting firm received the package or addendum you meant to send, and record any questions against it. The office can see in one place what went out and what still needs attention.",
      ],
      action: "Bring the questions from last month’s close to the next conversation with your accountant. Use them to agree what should be visible on the handover list from the start.",
      description: "Give your accountant a traceable month-end handover with a document list, open queries and clearly referenced additions.",
      topic: "Month-end handover",
      methodHeading: "Keep a record of the package, queries and additions",
      proofHeading: "Which amount still needs an answer",
      proofRows: [
        { label: "EUR closing balance", value: "€12,223.31" },
        { label: "USD closing balance", value: "USD 5,376.59" },
        { label: "TX-E06 · unallocated", value: "€357.00" },
      ],
      proof: "The local n8n test checked the fictional closing balances separately for each currency. A payment matched two open items and stayed unallocated on the exceptions list. The local package includes the report, exceptions and document index.",
      criteria: "When the accountant asks about a document, the office can find the reference, the package or addendum, and the relevant acknowledgement. Keep unresolved allocations visible until a decision is made.",
      limit: "The package demonstrates local preparation. The office and its accountant agree the handover, the treatment of open items and the accounting period.",
    },
  },
  {
    slug: ["datev-sandbox-lesetest-einordnen", "understand-a-datev-sandbox-read-test"],
    caseIds: ["review-export", "intake"],
    screenshot: ["review-result", 383, 234, "Das lokale n8n-Ergebnis zeigt EXPORTED_LAB und die bestandene XML-Prüfung. Das ZIP bleibt als nicht importierbar markiert.", "The local n8n result shows EXPORTED_LAB and a passed XML check. The ZIP is still marked as unsuitable for import."],
    de: {
      title: "Was zeigt ein Test mit der DATEV-Sandbox?",
      lead: "Eine Inhaberin will wissen, ob die Freitagspost künftig aus dem Rechnungsprogramm an die Kanzlei übergeben werden kann. Bei der Vorführung erscheint ein grüner Status. Für die Abnahme braucht sie eine konkretere Antwort. Kann jemand die vereinbarte Musterrechnung im richtigen Bestand öffnen und mit dem Original vergleichen?",
      intro: [],
      steps: [
        "Den vorgesehenen Bestand festlegen. Vereinbaren Sie, wohin eine Eingangsrechnung soll, welches Rechnungsbuch dafür vorgesehen ist und wer am Ziel nachsehen darf. Der Leseabruf prüft Zugriff und angezeigte Konfiguration in der verwendeten Umgebung.",
        "Einen Musterbeleg und Sollwerte festhalten. Schreiben Sie Rechnungsnummer, Betrag und den erwarteten Belegbezug auf. Für strukturierte Rechnungsdaten über den Rechnungsdatenservice beschreibt DATEV eine XML-Datei im Ledger-Format. Prüfen Sie die XML-Datei vorab mit dem vorgesehenen Schema. Das Büro gleicht die übernommenen Werte mit der Vorlage ab.",
        "Den Verarbeitungsnachweis beim Versand einplanen. Bei einer später autorisierten Übertragung gehören Auftragskennung, Status und Verarbeitungsprotokoll zur Prüfunterlage. Damit lässt sich die Rückmeldung dem richtigen Paket zuordnen.",
        "Die Rechnung in Belege online öffnen. Für die Importprüfung empfiehlt DATEV einen eigenen Testbestand im Produktivumfeld. Die berechtigte Person prüft im vereinbarten Bestand die Rechnung und ihre Daten. Die Kanzlei entscheidet über die weitere Bearbeitung.",
      ],
      action: "Legen Sie vor dem nächsten Test gemeinsam fest, wer eine fiktive Musterrechnung mit der Nummer M-73 am Ziel öffnen kann. Dann ist klar, was beim Abnahmetermin sichtbar sein muss.",
      description: "Eine erfolgreiche DATEV-Sandbox-Abfrage zeigt den Zugriff auf einen Musterbestand. So prüfen Sie Datei, Verarbeitung und Empfang in weiteren Schritten.",
      topic: "DATEV-Sandbox",
      methodHeading: "Datei und Zielbeleg einzeln prüfen",
      proofHeading: "Was wirklich getestet wurde",
      proofRows: [
        { label: "Offizielle Sandbox", value: "HTTP 200 bei einem Leseabruf" },
        { label: "Separates n8n-Labor", value: "Lokales ZIP mit geprüfter XML-Struktur" },
      ],
      proof: "Am 29. Dezember 2026 lieferte ein autorisierter Leseabruf in der offiziellen DATEV-Sandbox HTTP 200. Die vorgegebene Antwort zum Musterbestand zeigte das Wirtschaftsjahr sowie verfügbare Belege und Bücher für Eingangsrechnungen, Ausgangsrechnungen und Kasse.",
      criteria: "In einem getrennten Lauf mit fiktiven Belegen speicherte n8n ein ZIP lokal. Drei XML-Dateien im Paket bestanden die Prüfung gegen XSD v060. Für die Abnahme einer Übernahme müsste die zuständige Person die Musterrechnung im vereinbarten Zielbestand öffnen und Referenz, Betrag und Belegzuordnung prüfen.",
      limit: "Die Sandbox liefert vordefinierte Antworten unabhängig von den übermittelten Daten. Bei unserem Leseabruf wurde keine Rechnung in Belege online angelegt. Die lokale ZIP-Datei ist als datevImportable=false gekennzeichnet. Übernahme, Verarbeitung und Buchung in DATEV erfordern eigene autorisierte Prüfungen.",
    },
    en: {
      title: "What does a DATEV sandbox test actually show?",
      lead: "A business owner wants to know whether the office can hand invoices over to its accountant from the invoicing system on Fridays. During the demo, the status turns green. For acceptance, she needs a more specific answer. Can someone open the agreed sample invoice in the right destination and check it against the original?",
      intro: [],
      steps: [
        "Agree the intended destination. Decide where supplier invoices should appear, which ledger should receive them and who may inspect it. A read request checks access and the configuration shown in the environment under test.",
        "Set expected values for one sample. Record the invoice number, amount and expected link to the source document. DATEV specifies a Ledger XML file for structured invoices transferred through this service. Validate the generated file against the specified schema and compare the captured values with the source.",
        "Plan what to record during a future authorised transfer. Keep the job reference, processing status and processing report together so the office can find the response for the right package.",
        "Open the invoice in Belege online. DATEV recommends a dedicated test dataset in its production environment for the import check. An authorised person checks the invoice and its data there. The accountant decides how to handle it from that point.",
      ],
      action: "Before the next test, agree who can open a fictional sample invoice such as M-73 at the destination. Then the team knows what the acceptance review needs to show.",
      description: "A successful DATEV sandbox read checks access to a sample dataset. Prepare separate checks for the file, processing and receipt.",
      topic: "DATEV sandbox",
      methodHeading: "Check the file and invoice at the destination",
      proofHeading: "What the tests actually covered",
      proofRows: [
        { label: "Official sandbox", value: "HTTP 200 for one read request" },
        { label: "Separate n8n lab", value: "Local ZIP with its XML structure checked" },
      ],
      proof: "On 29 December 2026, an authorised read request to the official DATEV sandbox returned HTTP 200. The predefined response for the sample dataset showed the financial year and availability of documents and ledgers for invoices payable, invoices receivable and cash.",
      criteria: "In a separate run with fictional records, n8n saved a ZIP locally. Three XML files in the package passed checks against XSD v060. To accept a transfer, the designated reviewer would have to open the sample invoice in the agreed destination and check the reference, amount and linked document.",
      limit: "The sandbox returns predefined responses regardless of the data sent. Our read request created no invoice in Belege online. The local ZIP records datevImportable=false. Receipt, processing and posting in DATEV require their own authorised checks.",
    },
  },
] as const satisfies readonly Reading[];

const DXSO_REQUIREMENTS = 'https://developer.datev.de/de/product-detail/accounting-dxso-jobs/2.0/documentation/interface-requirements';
const XML_REQUIREMENTS = 'https://developer.datev.de/de/product-detail/accounting-dxso-jobs/2.0/documentation/interface-requirements-file';

export function datevReadings(lang: PageLanguage): readonly { item: SectionItem; page: PageDefinition }[] {
  const de = lang === 'de';
  const i = de ? 0 : 1;
  return READINGS.map(reading => {
    const copy = reading[lang];
    const [image, width, height, captionDe, captionEn] = reading.screenshot;
    const caption = de ? captionDe : captionEn;
    const [deSlug, enSlug] = reading.slug;
    const paths: readonly [PagePath, PagePath] = [`/wissen/${deSlug}/`, `/en/insights/${enSlug}/`];
    const path = paths[i];
    const id = `datev-${enSlug}`;
    const related = reading.caseIds.map(caseId => {
      const card = datevCard(caseId, lang);
      return { label: card.title!, href: card.link!.href };
    });
    const sourceLinks: readonly ContentLink[] = deSlug === 'datev-sandbox-lesetest-einordnen' ? [
      { label: de ? 'DATEV: Vorgaben zum Rechnungsdatenservice' : 'DATEV invoice data service requirements (German)', href: DXSO_REQUIREMENTS, external: true },
      { label: de ? 'DATEV: Vorgaben zur XML-Datei' : 'DATEV XML file requirements (German)', href: XML_REQUIREMENTS, external: true },
    ] : [];
    return {
      item: {
        id, label: copy.topic, title: copy.title, body: copy.description,
        link: { label: de ? 'Artikel lesen' : 'Read article', href: path },
      },
      page: {
        key: `article-${id}-${lang}`,
        path, lang, locale: de ? 'de_DE' : 'en_GB',
        editorial: { kind: 'article', evidenceDate: '2026-12-29' },
        seo: pageSeo(lang, path, `${copy.title} | Hugo Martin`, copy.description, paths),
        header: pageHeader(lang, paths[1 - i], 'process-automation'),
        breadcrumbs: [
          { label: de ? 'Startseite' : 'Home', path: PAGE_PAIRS.home[i] },
          { label: de ? 'Wissen' : 'Insights', path: PAGE_PAIRS.wissen[i] },
          { label: copy.title },
        ],
        hero: { h1: copy.title, lead: copy.lead },
        sections: [
          {
            id: 'review', heading: copy.methodHeading,
            paragraphs: copy.intro, points: copy.steps, layout: 'steps',
          },
          {
            id: 'result', heading: copy.proofHeading, intro: copy.proof,
            editorialProofTitle: de ? 'Beobachtungen im Test' : 'Test observations',
            editorialProof: copy.proofRows,
            editorialProofSource: {
              src: `/workflow-evidence/datev/${image}.webp`, width, height, doubleZoom: true,
              alt: caption, caption,
            },
            paragraphs: [copy.criteria, copy.action], callout: copy.limit, editorialCalloutKind: 'limit',
          },
          {
            id: 'related-cases', heading: de ? 'Zum Ablauf und zur Prüfung' : 'Workflow and evidence',
            links: [...related, ...sourceLinks],
          },
        ],
        finalCta: {
          heading: de ? 'Einen Ablauf besprechen' : 'Discuss a workflow',
          body: copy.action,
          action: contactAction(lang, 'process-automation', de ? 'Prüfschritt besprechen' : 'Discuss a check'),
        },
        footer: pageFooter(lang),
        schemaKinds: ['WebPage', 'BreadcrumbList'],
      },
    };
  });
}
