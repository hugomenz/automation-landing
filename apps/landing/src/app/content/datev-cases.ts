import { DATEV_CASE_IDS, datevCard, datevPaths, type DatevCaseId } from './datev-paths';
import type { PageEvidence, PageLanguage } from './page.types';
import { workflowDetailPage } from './workflow-detail';

type Row = readonly [title: string, body: string];
type FourCaptures = readonly [editor: string, input: string, result: string, exception: string];
type ImageFile = readonly [name: string, width: number, height: number];

interface DatevCopy {
  readonly summary: string;
  readonly situation: string;
  readonly steps: readonly Row[];
  readonly finalStep: Row;
  readonly result: string;
  readonly facts: readonly Row[];
  readonly evidence: FourCaptures;
  readonly scope: string;
  readonly question: string;
}

const COPY = {
  "purchase-match": {
    de: {
      summary: "Zwölf Kartons bestellt, fünf angekommen, acht berechnet. Im lokalen n8n-Test standen drei Kartons auf der Prüfliste für den Einkauf.",
      situation: "Die Rechnungsnummer allein sagt wenig darüber aus, welche Liefermenge berechnet werden kann. Die Prüfung führt Bestellung, Wareneingänge und Rechnung pro Position zusammen.",
      steps: [
        ["Position finden", "Lieferant, Firma und Bestellposition verbinden die fiktiven Belege."],
        ["Eingänge zusammenzählen", "Eine Nachlieferung ergänzt die angenommene Menge der passenden Bestellposition."],
        ["Menge und Preis vergleichen", "Der Ablauf zeigt die Differenz pro Position mit den Belegreferenzen an."],
      ],
      finalStep: ["Abweichung klären", "Der Einkauf prüft die Liefervereinbarung und die tatsächliche Annahme, bevor der Vorgang weitergeht."],
      result: "RE-610 wurde mit 18 gelieferten Stück als prüfbereit erkannt. Die anderen Fälle zeigen, wie Mengen- und Preisabweichungen getrennt sichtbar werden.",
      facts: [
        ["RE-620 · 5 von 12 geliefert", "Mit fünf berechneten Kartons war der Vorgang prüfbereit. Bei acht berechneten Kartons blieben drei zur Klärung."],
        ["RE-630 · 1,00 € netto Differenz", "2,45 € statt 2,40 € je Stück. Bei 20 Stück ergab das eine Abweichung von 1,00 € netto."],
      ],
      evidence: [
        "Editor mit getrennten Schritten für Belege, Zuordnung, Abweichungen und die Prüfliste.",
        "Die ausgelesene Position der Bestellung PO-410 enthält 18 Stück.",
        "Für RE-630 zeigt Preisdelta_Ct die Abweichung von fünf Cent je Stück.",
        "RE-620 zeigt fünf gelieferte und acht berechnete Kartons. Die Mengen stehen in Tausendsteln.",
      ],
      scope: "Der Ablauf verwendet fiktive Einkaufsbelege im lokalen n8n-Labor. Die Zuordnung und die Freigabe für die weitere Bearbeitung liegen beim zuständigen Team.",
      question: "Welche Bestellposition sorgt bei Ihnen regelmäßig für eine Rückfrage?",
    },
    en: {
      summary: "Twelve cartons ordered, five received, eight billed. In the local n8n test, three cartons appeared on the purchasing review list.",
      situation: "The invoice number alone says little about how much was received. The check puts the order, goods receipts and invoice on the same line.",
      steps: [
        ["Find the order line", "Link the fictional documents by supplier, company and order line."],
        ["Add up the receipts", "A later delivery adds to the accepted quantity on the matching order line."],
        ["Compare quantity and price", "The workflow shows the difference for each line with references to the documents."],
      ],
      finalStep: ["Resolve the difference", "Purchasing checks the delivery terms and what was accepted before the invoice moves forward."],
      result: "RE-610 was ready for review after all 18 units had been received. The other cases show how quantity and price differences are surfaced separately.",
      facts: [
        ["RE-620 · 5 of 12 delivered", "The case was ready for review with five cartons billed. With eight billed, three cartons needed clarification."],
        ["RE-630 · €1.00 before tax to check", "The invoice showed €2.45 per unit against €2.40 on the order. For 20 units the difference was €1.00 before tax."],
      ],
      evidence: [
        "Editor stages for reading documents, matching lines, finding differences and preparing a review list.",
        "The order line read from PO-410 shows 18 units.",
        "The price check for RE-630 shows a difference of five cents per unit.",
        "RE-620 shows five cartons received against eight billed. Quantities are in thousandths.",
      ],
      scope: "The local n8n lab uses fictional purchase documents. The business team checks the allocation and decides whether the invoice can move forward.",
      question: "Which order line tends to trigger a follow-up in your business?",
    },
  },
  "sales-review": {
    de: {
      summary: "Von 575,00 € bleiben nach 45,00 € Gutschrift und 200,00 € Zahlung noch 330,00 € offen. Der n8n-Test ordnet den Restbetrag der Rechnung zu und zeigt die Belegbezüge.",
      situation: "Vor einer Zahlungserinnerung muss das Büro erklären können, warum eine Rechnung offen ist. Fünf strukturierte Belegquellen und die Vorgaben zum Stichtag liefern dafür die Grundlage.",
      steps: [
        ["Quellen zusammenführen", "Auftrag, Lieferung und Rechnung kommen mit ihren Referenzen in dieselbe Prüfung."],
        ["Offenen Betrag berechnen", "Bestätigte Gutschriften und zugeordnete Zahlungen mindern den Rechnungsbetrag."],
        ["Offene Lieferungen kennzeichnen", "Noch nicht berechnete Lieferpositionen erscheinen mit ihrer Schätzung nach Bestellpreis."],
      ],
      finalStep: ["Prüfliste lesen", "Der Vertriebsinnendienst verfolgt die Belegbezüge und klärt die Ausnahmen vor einer Erinnerung."],
      result: "Die Prüfliste verknüpft offene Rechnungen und Lieferungen mit ihren Quellen. Beträge aus noch nicht berechneten Lieferungen werden als Schätzung ausgewiesen.",
      facts: [
        ["RE-1002 · 585,00 € offen", "Fünf Stück wurden berechnet. Der Lieferschein weist vier Stück aus."],
        ["AU-2601/01 · 360,00 € geschätzt", "Sieben Stück geliefert, vier berechnet. Die drei übrigen Stück erscheinen beim Lieferbetrag."],
        ["Zahlungsquelle fehlt", "Der Lauf wurde gesperrt. Das lokale Prüf-ZIP wurde für diesen Fall nicht erzeugt."],
      ],
      evidence: [
        "n8n-Editor mit Belegketten, Prüfliste und Kundensalden.",
        "Die Zahlung zu RE-1001 steht im fiktiven Eingang in Cent.",
        "Die sortierte Prüfliste enthält offene Rechnungen und noch nicht berechnete Lieferungen.",
        "Der Quellencheck sperrt den Lauf, wenn die Datei mit Zahlungseingängen fehlt.",
      ],
      scope: "Das Prüf-ZIP dient der internen Sichtung. Die Werte stammen aus fiktiven Dateien. Die Buchhaltung prüft unklare Zuordnungen vor Mahnung oder Buchung.",
      question: "Können Sie den offenen Betrag einer Teilzahlung bis zu ihren Belegen zurückverfolgen?",
    },
    en: {
      summary: "A €575.00 invoice has €330.00 left after a €45.00 credit and a €200.00 payment. The n8n test links the balance to the invoice and its supporting records.",
      situation: "Before sending a reminder, the office needs to explain why an invoice remains open. The workflow uses five structured document sources and the cut-off settings.",
      steps: [
        ["Link source records", "Use the references to bring the order, delivery and invoice into one check."],
        ["Calculate the open amount", "Apply confirmed credits and allocated payments to the invoice amount."],
        ["Show unbilled deliveries", "Show delivered items still to be billed with an estimate based on the order price."],
      ],
      finalStep: ["Review the list", "Sales operations follows the source references and clarifies exceptions before a reminder goes out."],
      result: "The review list links open invoices and deliveries to their sources. It marks amounts for unbilled deliveries as estimates.",
      facts: [
        ["RE-1002 · €585.00 open", "The invoice shows five units and the delivery note shows four."],
        ["AU-2601/01 · €360.00 estimated", "Seven units were delivered and four billed. The delivery amount covers the remaining three."],
        ["Payment source missing", "The workflow stopped and produced no local review package for this case."],
      ],
      evidence: [
        "n8n editor with document chains, a review list and customer balances.",
        "The sample payment against RE-1001 is shown in cents.",
        "The review list includes outstanding invoices and deliveries still to be billed.",
        "The source check stops the workflow when the payment file is missing.",
      ],
      scope: "The ZIP supports internal review using fictional files. The accounting team resolves unclear allocations before reminders or postings.",
      question: "Can your team trace a part-paid invoice balance back to its supporting records?",
    },
  },
  "month-close": {
    de: {
      summary: "Ein Zahlungseingang über 357,00 € passt zu zwei offenen Posten. Im n8n-Test blieb er auf der Prüfliste, während die Schlussbestände getrennt nach Währung geprüft wurden.",
      situation: "Zum Abschluss braucht die Buchhaltung einen Stand je Konto und eine Übersicht der Bewegungen, die sie noch zuordnen muss.",
      steps: [
        ["Kontoauszüge einlesen", "Der Ablauf liest die fiktiven EUR- und USD-Auszüge sowie offene Posten und Belegdaten."],
        ["Bezüge prüfen", "Passt eine Zahlung zu mehreren Posten, bleibt sie sichtbar zur Entscheidung."],
        ["Schlussbestände abgleichen", "Der Workflow prüft je Konto den Anfangsbestand und die Summe der Bewegungen gegen den Schlussbestand."],
      ],
      finalStep: ["Paket für die Sichtung öffnen", "Die Buchhaltung kann Bericht, Ausnahmen und Belegindex gemeinsam prüfen."],
      result: "Der lokale Lauf bestätigte 12.223,31 € und 5.376,59 USD als Schlussbestände der fiktiven Auszüge. Die Währungen blieben getrennt.",
      facts: [
        ["TX-E06 · 357,00 € offen in der Prüfung", "Die Referenz passte zu zwei offenen Posten. Der Zahlungseingang wurde keinem davon zugeteilt."],
        ["TX-E02 · 452,00 € vorgeschlagener Rest", "Von 952,00 € waren 500,00 € eingegangen. Der Rest blieb zur Prüfung."],
        ["Ein Cent Differenz", "Ein falscher Sollsaldo sperrte die lokale Ausgabe."],
      ],
      evidence: [
        "Editor für Kontoauszüge, Zuordnung, Saldenkontrolle und die Unterlagen für die Buchhaltung.",
        "n8n liest EUR- und USD-Bewegungen aus fiktiven Auszügen.",
        "Die Ausnahmen zeigen die mehrdeutige EUR-Referenz für TX-E06.",
        "Ein Cent Unterschied im Sollsaldo führt zum Status GESPERRT.",
      ],
      scope: "Die Dateien sind lokale Prüfunterlagen. Die Buchhaltung oder Kanzlei entscheidet über Zuordnung, Zeitraum und weitere Verarbeitung.",
      question: "Welche Zahlung aus dem letzten Abschluss lässt sich heute noch keinem Posten sicher zuordnen?",
    },
    en: {
      summary: "A €357.00 payment matches two open items. The n8n test kept it on the review list and checked closing balances by currency.",
      situation: "At month-end, the accounting team needs a balance for each account and a list of movements that still need allocation.",
      steps: [
        ["Read the statements", "The workflow reads the fictional EUR and USD statements, open items and invoice data."],
        ["Check references", "If one payment matches several open items, keep it visible for a decision."],
        ["Reconcile closing balances", "For each account, check whether opening balance plus movements equals the stated closing balance."],
      ],
      finalStep: ["Open the review package", "The accounting team can go through the report, exceptions and document index together."],
      result: "The local run confirmed closing balances of €12,223.31 and USD 5,376.59 against the fictional statements. The currencies stayed separate.",
      facts: [
        ["TX-E06 · €357.00 to clarify", "The reference matched two open items. The payment was left unallocated."],
        ["TX-E02 · €452.00 proposed balance", "€500.00 had been paid against €952.00. The remaining amount stayed open for review."],
        ["One cent difference", "An incorrect expected balance blocked the local output."],
      ],
      evidence: [
        "Editor stages for statements, allocation, balance checks and accounting documents.",
        "n8n reads EUR and USD movements from fictional statements.",
        "The exceptions list flags the ambiguous EUR reference for TX-E06.",
        "A one-cent difference in the expected balance gives a blocked status.",
      ],
      scope: "The files are local review documents. The business or its accountant decides how to allocate and process the movements and which period applies.",
      question: "Which payment from the last close still needs someone to confirm its allocation?",
    },
  },
  "purchase-release": {
    de: {
      summary: "Eine erfasste Testfreigabe für RE-610 ergab zwei Positionen in der lokalen Büroliste. Bei der abgelehnten RE-630 blieb die Entscheidung im Journal sichtbar.",
      situation: "Nach dem Abgleich braucht das Büro eine klare Entscheidung für genau den Prüfstand, den der Einkauf gesehen hat.",
      steps: [
        ["Prüfstand laden", "n8n liest Fall, Version und Prüfstand zur ausgewählten Rechnung."],
        ["Entscheidung prüfen", "Die fiktive Freigabe muss zur Version und zum hinterlegten Prüfwert passen."],
        ["Dateien bereitstellen", "Bei erfolgreicher Freigabe werden die Büroliste und das Prüfprotokoll gemeinsam lokal gespeichert."],
      ],
      finalStep: ["Ergebnis zurücklesen", "Das Team prüft den Journaleintrag und öffnet die beiden freigegebenen Positionen."],
      result: "Zum Lauf für RE-610 gehören zwei Positionen in der Büroliste und ein Prüfprotokoll. Die Testentscheidung für RE-630 lehnte die Preisabweichung ab.",
      facts: [
        ["RE-630 · abgelehnt", "Das Prüfprotokoll zeigt die Ablehnung. Für diese Entscheidung entstand keine CSV-Datei fürs Büro."],
        ["Lokaler Dateifehler und Wiederholung", "Ein fehlgeschlagener Schreibversuch änderte das Journal nicht. Nach dem Wiederholen lag genau eine Ausgabe vor."],
      ],
      evidence: [
        "n8n-Editor mit Prüfung der Entscheidung, Journal und Ausgabe für das Büro.",
        "Die Testentscheidung für RE-610 ist als FREIGEBEN erfasst.",
        "Die Ausgabe zeigt die zwei Positionen von RE-610 für die Büroliste.",
        "Das Prüfprotokoll zu RE-630 zeigt ABGELEHNT.",
      ],
      scope: "Die Entscheidung ist eine Testeingabe. Die lokale CSV ist eine Kontrollliste für das Büro. Die fachliche Entscheidung über Weitergabe und Zahlung bleibt beim Betrieb.",
      question: "Wo prüfen Sie heute, ob eine Freigabe noch zur vorliegenden Rechnungsversion passt?",
    },
    en: {
      summary: "A recorded test approval for RE-610 produced two lines in the local office list. The rejection of RE-630 remained visible in the log.",
      situation: "After matching, the office needs a decision for the exact review version that purchasing saw.",
      steps: [
        ["Load the review version", "n8n reads the case, version and review record for the selected invoice."],
        ["Check the decision", "The fictional approval must match the case version and its recorded review value."],
        ["Prepare the files", "A successful approval saves the office list and audit record together locally."],
      ],
      finalStep: ["Read back the result", "The team checks the journal and opens the two cleared lines."],
      result: "The RE-610 run has two lines in the office list and an audit record. The test decision for RE-630 rejected the price difference.",
      facts: [
        ["RE-630 · rejected", "The rejection stayed visible in the audit record. The workflow produced no office CSV for this decision."],
        ["Local file error and retry", "A failed write left the journal as it was. The retry produced one output."],
      ],
      evidence: [
        "n8n editor with decision checks, a journal and office output.",
        "The sample decision for RE-610 records an approval.",
        "The result shows the two RE-610 lines in the office list.",
        "The audit record for RE-630 shows a rejection.",
      ],
      scope: "The approval is a test input. The local CSV serves as a review list. The business decides which invoices go forward and whether to pay.",
      question: "Where do you check that the approval still applies to the invoice version in front of you?",
    },
  },
  "intake": {
    de: {
      summary: "Für die Musterrechnung R-001 erzeugte n8n einen prüfbaren Eingangsdatensatz. Eine Eingabe ohne Rechnungsnummer ging zur Klärung.",
      situation: "Vor der Übergabe braucht das Büro einen Beleg, den es wieder zur erfassten Rechnung findet. Der Test beginnt mit strukturierten Rechnungsdaten und einem fiktiven PDF.",
      steps: [
        ["Eingang einlesen", "n8n liest die Referenz, Belegart und Rechnungsdaten aus der lokalen Eingabe."],
        ["Beleg prüfen", "Der Ablauf prüft unter anderem die Pflichtangaben, Währung, Beträge und die PDF-Datei."],
        ["Eingangsstatus speichern", "Vollständige Angaben werden mit dem Belegverweis ausgegeben. Fehler erhalten einen Prüfstatus."],
      ],
      finalStep: ["Fehlende Angabe klären", "Das Büro vergleicht die Rückmeldung mit dem Original, bevor es die Rechnung in einen Stapel übernimmt."],
      result: "Die Annahmeprüfung lieferte für R-001 den Status NORMALIZED. Das ist der Ausgang für eine weitere interne Prüfung.",
      facts: [
        ["Nummer fehlt · REVIEW", "Für eine Eingabe ohne gültige Rechnungsnummer speicherte der Lauf einen Prüfhinweis."],
        ["Wiederholte Eingabe", "Im Wiederholungstest blieben die Ein- und Ausgabedaten bytegleich."],
      ],
      evidence: [
        "n8n-Editor mit Eingang, Prüfung der Rechnungsdaten und Speicherung der Rückmeldung.",
        "Die Eingabe der Musterrechnung enthält R-001 und eine fiktive Lieferantenreferenz.",
        "Die ausgegebenen Daten stehen zur weiteren Prüfung im Status NORMALIZED.",
        "Eine fehlende Rechnungsreferenz führt zu REVIEW.",
      ],
      scope: "Der gezeigte Ablauf startet mit vollständig strukturierten Beispieldaten. Sein Ergebnis ist eine lokale Eingangsantwort für das Büro.",
      question: "Welche fehlende Angabe unterbricht Ihren Rechnungseingang am häufigsten?",
    },
    en: {
      summary: "n8n produced an intake record for sample invoice R-001. An input without an invoice number went to review.",
      situation: "Before handover, the office needs a way to find the document that belongs to each invoice record. The test starts with structured invoice data and a fictional PDF.",
      steps: [
        ["Read the input", "n8n reads the reference, document type and invoice fields from the local input."],
        ["Check the document", "The workflow checks required details, currency, amounts and the PDF file."],
        ["Save the intake status", "Complete inputs go forward with a document reference. Errors receive a review status."],
      ],
      finalStep: ["Clarify missing information", "The office compares the response with the original before adding the invoice to a batch."],
      result: "The intake check returned NORMALIZED for R-001, ready for further internal review.",
      facts: [
        ["Missing invoice number · REVIEW", "The workflow recorded a review item for an input with a missing or invalid reference."],
        ["Repeated input", "The replay kept both the input and output byte-for-byte identical."],
      ],
      evidence: [
        "n8n editor stages for intake, invoice checks and saving the result.",
        "The sample input shows invoice R-001 and a fictional supplier reference.",
        "The output marks the record NORMALIZED for further review.",
        "A missing invoice reference gives a REVIEW status.",
      ],
      scope: "This workflow starts with structured sample data. Its output is a local intake response for the office.",
      question: "Which missing field most often interrupts your invoice intake?",
    },
  },
  "preflight": {
    de: {
      summary: "Ein Stapel mit geprüften Belegen wurde zur Freigabe vorgemerkt. Die Wiederholung derselben Eingabe führte zum vorhandenen Entwurf zurück.",
      situation: "Wenn Rechnungen aus mehreren Quellen eintreffen, muss das Büro vor der Freigabe nachvollziehen können, welche Referenzen bereits im Stapel liegen.",
      steps: [
        ["Belege und Zeitraum einlesen", "Der Stapel enthält Eingangsdatensätze aus dem ersten Prüfschritt."],
        ["Referenzen abgleichen", "n8n prüft, ob eine Referenz im Stapel doppelt steht oder bereits mit anderen Angaben reserviert wurde."],
        ["Stapel vormerken", "Ein passender Stapel erhält eine feste Kennung und einen gespeicherten Prüfstand."],
      ],
      finalStep: ["Konflikte klären", "Das Büro entscheidet, welche Fassung verwendet werden soll, bevor der Stapel weitergeht."],
      result: "Der Lauf legte einen Entwurf im Status PENDING_REVIEW an. Dieselbe Eingabe ergab DUPLICATE und verwies auf denselben Entwurf.",
      facts: [
        ["Referenz mit geänderten Daten", "Ein abweichender Inhalt zur selben Referenz führte zu REVIEW."],
        ["Fehler im Eingang", "Wenn ein Beleg aus dem Eingang noch zur Prüfung stand, blieb auch der Stapel offen."],
      ],
      evidence: [
        "n8n-Editor mit Vollständigkeitsprüfung, Referenzabgleich und Vormerkung.",
        "Die Eingangsbelege erscheinen im Prüfzweig für den Stapel.",
        "Der gültige Stapel ist zur Entscheidung in PENDING_REVIEW vorgemerkt.",
        "Ein vorhandener Beleg mit geänderten Daten führt zur Prüfung.",
      ],
      scope: "Die Reservierung und ihre Wiederholung wurden in einer isolierten lokalen n8n-Instanz geprüft. Das Büro entscheidet über geänderte Belege.",
      question: "Woran erkennt Ihr Team die aktuelle Rechnungsfassung in einem wiederholten Stapel?",
    },
    en: {
      summary: "A batch of checked invoices was held for approval. Repeating the same input returned the existing draft.",
      situation: "When invoices arrive from several sources, the office needs to see which references are already in the batch before approving it.",
      steps: [
        ["Load the invoices and period", "The batch contains intake records from the previous check."],
        ["Check the references", "n8n looks for a repeated reference in the batch or a reserved reference with different data."],
        ["Hold the batch for review", "A valid batch receives a stable ID and a stored review version."],
      ],
      finalStep: ["Resolve conflicts", "The office decides which version to use before the batch goes forward."],
      result: "The run created a draft in PENDING_REVIEW. Repeating the same input returned DUPLICATE and linked to the same draft.",
      facts: [
        ["Reference with changed data", "Different content against the same reference returned REVIEW."],
        ["Input needs checking", "If an invoice was still in review at intake, the batch stayed open too."],
      ],
      evidence: [
        "n8n editor with completeness checks, reference matching and batch reservation.",
        "The checked intake records appear at the input to the batch review.",
        "The valid batch is held in PENDING_REVIEW for a decision.",
        "A reserved invoice with changed data goes to review.",
      ],
      scope: "Batch reservation and replay were checked in an isolated local n8n instance. The office decides which invoice version to use.",
      question: "How does your team find the current invoice version when a batch is sent twice?",
    },
  },
  "review-export": {
    de: {
      summary: "Nach der Testfreigabe speicherte n8n ein lokales ZIP. Drei XML-Dateien bestanden die Prüfung gegen XSD v060 und zwei verknüpfte PDFs wurden erneut gelesen.",
      situation: "Eine Sprach- oder Formatprüfung allein sagt wenig über die konkrete Datei aus. Der letzte Schritt verbindet die Freigabe mit dem geprüften Stapel und kontrolliert die gespeicherte Ausgabe.",
      steps: [
        ["Freigabe zum Stapel prüfen", "Die Testentscheidung enthält die Kennung und den Prüfwert des gespeicherten Entwurfs."],
        ["Paket bilden und validieren", "n8n bündelt Belege und XML. Der lokale Validator prüft die XML-Dateien mit XSD v060."],
        ["Datei wieder öffnen", "Der Workflow liest das ZIP nach dem Speichern und prüft die verknüpften PDFs."],
      ],
      finalStep: ["Ergebnis im Büro prüfen", "Die Fachperson kontrolliert Belege und Ziel, bevor sie über eine weitere Übergabe entscheidet."],
      result: "Der freigegebene Musterstapel ergab ein lokales ZIP im Status EXPORTED_LAB. Bei identischer Wiederholung blieb der SHA-256-Wert des bereits gespeicherten ZIP gleich.",
      facts: [
        ["XSD fehlt · REVIEW", "Der Lauf blieb zur Prüfung offen. Nach Wiederherstellung des Schemas erzeugte dieselbe Testentscheidung das lokale ZIP."],
        ["Gespeichertes ZIP", "Struktur und Dateiverknüpfung wurden lokal kontrolliert. Die Prüfung belegt die Vorbereitung bis zur lokalen Datei."],
      ],
      evidence: [
        "n8n-Editor mit Freigabeprüfung, XML-Erzeugung, ZIP und lokaler Validierung.",
        "Das Paket liegt als Eingabe zum lokalen Validierungsschritt vor.",
        "Der Ergebnisausschnitt zeigt EXPORTED_LAB und OFFICIAL_V060_PASSED.",
        "Ohne verfügbares XSD bleibt das Paket zur Prüfung offen.",
      ],
      scope: "Der Test endet beim lokalen ZIP. Die Datei trägt datevImportable=false. Eine Übernahme ins Ziel erfordert einen gesonderten, autorisierten Test mit Rückprüfung des Belegs.",
      question: "Wer prüft bei Ihnen, ob genau der freigegebene Stapel zur Übergabe bereitsteht?",
    },
    en: {
      summary: "After the test approval, n8n saved a local ZIP. Three XML files passed XSD v060 validation and two linked PDFs were read back.",
      situation: "The final step links the approval to the reviewed batch and checks the actual file the workflow saved.",
      steps: [
        ["Check approval against the batch", "The test decision includes the ID and review value of the stored draft."],
        ["Build and validate the package", "n8n bundles the documents and XML. A local validator checks the XML files against XSD v060."],
        ["Open the saved file again", "The workflow reads the ZIP back after saving and checks the PDF attachments."],
      ],
      finalStep: ["Review the result in the office", "The reviewer checks the documents and intended destination before any further handover."],
      result: "The approved sample batch produced a local ZIP marked EXPORTED_LAB. Repeating the same decision returned the previously saved ZIP with the same SHA-256.",
      facts: [
        ["Missing XSD · REVIEW", "The run stayed open for review. After the schema was restored, the same test decision could export the package."],
        ["Saved ZIP", "The local check verified the structure and document links up to the local file."],
      ],
      evidence: [
        "n8n workflow editor with approval checks, XML creation, compression and local validation.",
        "The candidate ZIP is shown at the input to the local validation step.",
        "The result shows EXPORTED_LAB and OFFICIAL_V060_PASSED.",
        "Without an available XSD, the package stays in review.",
      ],
      scope: "The test ends at the local ZIP. The file records datevImportable=false. Receipt at the intended destination requires a separate authorised test and document readback.",
      question: "Who checks that the exact approved batch is ready for handover?",
    },
  },
} as const satisfies Record<DatevCaseId, Record<PageLanguage, DatevCopy>>;

const IMAGES = {
  "purchase-match": [
    ["buy-editor.webp", 1013, 682],
    ["buy-input.webp", 477, 659],
    ["buy-result.webp", 479, 438],
    ["buy-exception.webp", 483, 478],
  ],
  "sales-review": [
    ["sales-editor.webp", 1223, 304],
    ["sales-input.webp", 482, 664],
    ["sales-result.webp", 483, 462],
    ["sales-exception.webp", 482, 250],
  ],
  "month-close": [
    ["close-editor.webp", 1234, 319],
    ["close-input.webp", 483, 621],
    ["close-result.webp", 483, 711],
    ["close-exception.webp", 482, 258],
  ],
  "purchase-release": [
    ["approve-editor.webp", 1077, 687],
    ["approve-input.webp", 440, 171],
    ["approve-result.webp", 484, 277],
    ["approve-exception.webp", 460, 398],
  ],
  "intake": [
    ["intake-editor.webp", 1273, 323],
    ["intake-input.webp", 385, 234],
    ["intake-result.webp", 383, 234],
    ["intake-exception.webp", 383, 234],
  ],
  "preflight": [
    ["preflight-editor.webp", 1268, 290],
    ["preflight-input.webp", 385, 234],
    ["preflight-result.webp", 383, 234],
    ["preflight-exception.webp", 383, 234],
  ],
  "review-export": [
    ["review-editor.webp", 1251, 252],
    ["review-input.webp", 385, 234],
    ["review-result.webp", 383, 234],
    ["review-exception.webp", 383, 234],
  ],
} as const satisfies Record<DatevCaseId, readonly [ImageFile, ImageFile, ImageFile, ImageFile]>;

function capture(file: ImageFile, alt: string, caption: string): PageEvidence {
  const [name, width, height] = file;
  return { src: `/workflow-evidence/datev/${name}`, alt, caption, width, height, doubleZoom: width <= 550 };
}

export const DATEV_WORKFLOW_PAGES = DATEV_CASE_IDS.flatMap(id => (['de', 'en'] as const).map(lang => {
  const de = lang === 'de';
  const copy = COPY[id][lang];
  const [editor, input, result, exception] = IMAGES[id];
  const [editorAlt, inputAlt, resultAlt, exceptionAlt] = copy.evidence;
  const caption = de ? 'Ausschnitt aus dem lokalen n8n-Editor, Version 2.50.7'
    : 'Crop from the local n8n editor, version 2.50.7';
  const title = datevCard(id, lang).title!;
  return workflowDetailPage(lang, {
    id: `datev-${id}`,
    platform: 'DATEV',
    feature: de ? 'n8n-Labor' : 'n8n lab',
    status: de ? 'Fiktive Belege' : 'Fictional records',
    paths: datevPaths(id),
    title,
    seoTitle: title + (de ? ' | DATEV im n8n-Labor' : ' | DATEV in the n8n lab'),
    summary: copy.summary,
    overview: {
      evidenceKind: 'n8n-editor',
      image: capture(editor, editorAlt, caption),
      caption,
    },
    steps: copy.steps,
    use: { situation: copy.situation, finalStep: copy.finalStep, integration: copy.question },
    sections: [
      {
        id: 'result', layout: 'list',
        heading: de ? 'Ergebnis im n8n-Labor' : 'Result from the n8n lab',
        intro: copy.result,
        items: copy.facts.map(([title, body]) => ({ title, body })),
        captures: [
          capture(input, inputAlt, inputAlt),
          capture(result, resultAlt, resultAlt),
          capture(exception, exceptionAlt, exceptionAlt),
        ],
      },
      {
        id: 'scope', layout: 'text',
        heading: de ? 'Umfang der Prüfung' : 'Scope of the check',
        intro: copy.scope,
        paragraphs: [de ? 'Dieser n8n-Lauf hat keine Belege an DATEV übertragen.' : 'This n8n run sent no documents to DATEV.'],
        links: [{
          label: de ? 'Was der separate DATEV-Lesetest zeigt' : 'What the separate DATEV read test shows',
          href: de ? '/wissen/datev-sandbox-lesetest-einordnen/' : '/en/insights/understand-a-datev-sandbox-read-test/',
        }],
      },
    ],
  });
}));
