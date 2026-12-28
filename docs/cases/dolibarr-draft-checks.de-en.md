# Dolibarr und n8n · Vier Prüfungen mit Testdaten / Four checks with sample data

## DE

Vier Beispiele mit fiktiven Daten. n8n liest die Entwürfe in Dolibarr und vergleicht sie mit einer externen CSV. Die Entscheidung bleibt beim Team.

### Vier Teile zu 60 € oder sechs zu 40 €?

Im Auftragsentwurf stehen 240 € netto. Genau diese Summe hat der Kunde für vier Frästeile genannt. Im Entwurf stehen aber sechs Stück zu 40 €. Der Vertrieb klärt die Menge und den Stückpreis, bevor die Werkstatt den Auftrag bekommt.

n8n liest den Entwurf aus Dolibarr und vergleicht die einzelne Position mit einer CSV der vereinbarten Werte. Vier Stück zu 60 € stimmen überein. Bei sechs zu 40 € sieht der Vertrieb beide Werte nebeneinander. Die Prüfung rekonstruiert keinen früheren Auftragsstand.

### Welche Bestellnummer gehört zur Pumpenprüfung?

Das Büro prüft Rechnungsentwürfe über je 120 € netto. Für Einsatz S-32 fehlt PO-502. Bei S-33 steht PO-530 statt PO-503. Eine Kontrolle auf leere Felder würde den zweiten Fehler übersehen.

n8n ordnet die Einsatzliste dem Rechnungsentwurf und dem Kunden zu. Die Sachbearbeiterin bekommt je Einsatz die erwartete und die eingetragene Nummer. S-31 mit PO-501 stimmt überein. Die Korrektur bleibt beim Büro.

### Ist das Angebot am Vergabetag noch gültig?

Der Einkauf entscheidet am 31. Dezember. Der Angebotsentwurf für den Montagesatz M-602 gilt nur bis zum 20. Dezember. Damit fehlen elf Tage. Die Kalkulation kann die Bindefrist vor dem Versand prüfen.

n8n vergleicht die Gültigkeit aus Dolibarr mit dem Vergabeplan als CSV. Beim Entwurf M-601 reicht die Frist bis einschließlich 31. Dezember.

### Drei Tage Betriebspause im Wartungszeitraum

Der Entwurf für W-702 enthält die Wartung der Lüftung vom 1. bis 31. Dezember. Laut Pausenplan ist der Standort vom 29. Dezember bis 3. Januar geschlossen. Drei Tage überschneiden sich mit dem Leistungszeitraum.

n8n vergleicht die Datumsangaben der Leistungszeile mit dem Pausenplan. Der Service klärt, was vertraglich gilt. Eine Pause ab 1. Januar berührt den Dezember nicht. Der Ablauf berechnet keine Gutschrift.

## EN

These four examples use fictional data. n8n reads drafts in Dolibarr and compares them with an external CSV. Staff make the decision.

### Four parts at €60 or six at €40?

The draft order shows €240 before tax, exactly the total agreed for four machined parts. But the draft lists six parts at €40 each. Sales checks the quantity and unit price before the workshop takes the job.

n8n reads the draft in Dolibarr and compares its single line with agreed terms supplied in a CSV. Four parts at €60 match. For six at €40, sales sees the two sets of figures side by side. The CSV contains sample terms. The check does not retrieve a change history or customer approval from Dolibarr.

### Which purchase order covers the pump inspection?

The draft invoices each show €120 before tax. Job S-32 is missing PO-502. Job S-33 shows PO-530 instead of PO-503. A check for empty fields would miss the second error.

n8n matches the job list to the draft invoice and customer. The office sees the expected and recorded purchase order numbers for each job. S-31 matches PO-501. Staff decide what to correct.

### Will the quote still be valid on the award date?

Purchasing expects to decide on 31 December. The draft quote for assembly kit M-602 expires on 20 December, eleven days early. The estimator can review the expiry date before sending the quote.

n8n compares the expiry date in Dolibarr with a CSV of planned award dates. The other quote, M-601, covers 31 December itself.

### Three days of site closure in the service period

Draft W-702 covers ventilation maintenance from 1 to 31 December. The site closes from 29 December to 3 January. Three of those days fall in the billing period.

n8n compares the service line dates with the closure schedule. The service team checks the contract. A closure starting on 1 January leaves December unaffected. The check calculates no credit.

## Testumfang / Test scope

DE · Für jeden der vier manuellen Abläufe im lokalen Test wurden zwei Läufe verglichen. Die Ergebnisse stimmten überein. Identische CSV-Zeilen wurden innerhalb eines Laufs zusammengefasst. Bei einer falschen Kundenzuordnung oder einem fehlenden Beleg (HTTP 404) blieb die Entscheidung offen. Bei den acht Läufen lieferte Dolibarr 26-mal Entwurfsdaten per GET und achtmal HTTP 404. Alle 13 Entwürfe blieben unverändert. Keine Freigabe, Buchung oder Nachricht.

EN · Four manual workflows in a local lab with fictional data. Two runs of each workflow returned matching results. Each run removed exact duplicate CSV rows within its own batch. A customer mismatch or a missing document (HTTP 404) went to manual review. The eight runs made 34 GET requests. Dolibarr returned draft data 26 times and HTTP 404 eight times. All 13 drafts remained unchanged. No approval, posting or message was triggered.
