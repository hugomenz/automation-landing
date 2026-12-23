import type { PageImage, PageLanguage } from './page.types';
import type replay from './power-automate-proof.fixture.json';

type FlowId = keyof typeof replay;
type Part = readonly [width: number, height: number, en: string, de: string];

const designers: Record<FlowId, {
  readonly size: readonly [number, number];
  readonly featuredPart: number;
  readonly parts: readonly Part[];
}> = {
  'form-intake': {
    featuredPart: 1,
    size: [1210, 4023],
    parts: [
      [660, 1337, 'Check and save a complete response', 'Vollständige Antwort prüfen und speichern'],
      [660, 860, 'Check a response with missing details', 'Unvollständige Antwort prüfen'],
      [660, 861, 'Look up the same response again', 'Dieselbe Antwort erneut abrufen'],
      [660, 688, 'Read back the entries in Lists', 'Einträge in Lists nachlesen'],
    ],
  },
  'attachment-intake': {
    featuredPart: 3,
    size: [2048, 5245],
    parts: [
      [606, 1143, 'Check the files, log and Outlook folder', 'Dateien, Protokoll und Outlook-Ordner prüfen'],
      [606, 718, 'Prepare two drafts without recipients', 'Zwei Entwürfe ohne Empfänger vorbereiten'],
      [1640, 2034, 'Check each attachment before saving', 'Jeden Anhang vor dem Speichern prüfen'],
      [662, 983, 'Compare saved files with the log', 'Gespeicherte Dateien mit dem Protokoll abgleichen'],
    ],
  },
  'document-routing': {
    featuredPart: 2,
    size: [1210, 3011],
    parts: [
      [894, 585, 'Read the existing document records', 'Vorhandene Dokumenteinträge lesen'],
      [894, 1259, 'Check the JSON and route invalid files', 'JSON prüfen und fehlerhafte Dateien zuordnen'],
      [894, 951, 'Count valid files and list review reasons', 'Gültige Dateien zählen und Prüfgründe erfassen'],
    ],
  },
  'reconciliation': {
    featuredPart: 1,
    size: [1160, 5976],
    parts: [
      [690, 745, 'Read the register and locate the workbook', 'Register lesen und Arbeitsmappe finden'],
      [690, 738, 'Collect IDs from tables with equal row counts', 'IDs aus gleich langen Tabellen erfassen'],
      [690, 1161, 'Record missing and duplicate deliveries', 'Fehlende und doppelte Lieferungen erfassen'],
      [690, 758, 'Read the tables with an unexpected delivery', 'Tabellen mit unerwarteter Lieferung einlesen'],
      [690, 1243, 'Save differences by reference', 'Abweichungen je Referenz speichern'],
      [690, 876, 'Check the entries in the register', 'Einträge im Register prüfen'],
    ],
  },
  'review-queue': {
    featuredPart: 1,
    size: [1303, 6673],
    parts: [
      [981, 842, 'Read the queue and decision history', 'Warteschlange und Verlauf lesen'],
      [981, 1110, 'Accept a request', 'Anfrage annehmen'],
      [981, 1111, 'Return a request for more information', 'Anfrage zur Ergänzung zurückgeben'],
      [981, 1110, 'Check an invalid status change', 'Unzulässigen Statuswechsel prüfen'],
      [981, 1111, 'Check a repeated decision', 'Wiederholte Entscheidung prüfen'],
      [981, 866, 'Compare final states with the history', 'Endstände mit dem Verlauf abgleichen'],
    ],
  },
  'duplicate-recovery': {
    featuredPart: 2,
    size: [1210, 2504],
    parts: [
      [632, 1017, 'Look up the key before the first write', 'Schlüssel vor dem ersten Speichern suchen'],
      [632, 1317, 'Check the destination before retrying', 'Ziel vor dem nächsten Versuch prüfen'],
    ],
  },
  'overdue-tasks': {
    featuredPart: 2,
    size: [1210, 2155],
    parts: [
      [666, 856, 'Read tasks and existing flags', 'Aufgaben und bestehende Markierungen lesen'],
      [666, 1164, 'Check due dates and update eligible tasks', 'Fristen prüfen und überfällige Aufgaben markieren'],
    ],
  },
  'operations-summary': {
    featuredPart: 2,
    size: [1210, 2081],
    parts: [
      [634, 838, 'Count open and closed tasks', 'Offene und erledigte Aufgaben zählen'],
      [634, 1112, 'List open IDs and save one dated report', 'Offene IDs auflisten und Tagesbericht einmal speichern'],
    ],
  },
};

export function expandedFlow(id: FlowId, lang: PageLanguage, title: string) {
  const { size: [width, height], parts } = designers[id];
  const base = `/workflow-evidence/power-automate/${id}` as const;
  const de = lang === 'de';
  const image: PageImage = {
    src: `${base}-flow.png`,
    alt: de ? `Gesamter Ablauf im Power Automate-Designer. ${title}` : `Full flow in the Power Automate designer. ${title}`,
    width,
    height,
  };
  return {
    image,
    featuredPart: designers[id].featuredPart,
    parts: parts.map(([width, height, en, german], index): PageImage => ({
      src: `${base}-part-${String(index + 1).padStart(2, '0')}.png`,
      alt: de ? german : en,
      width,
      height,
    })),
  };
}
