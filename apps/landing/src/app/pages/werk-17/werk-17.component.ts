import { NgTemplateOutlet } from '@angular/common';
import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { getPageByKey } from '../../content/page.registry';
import type { PageImage } from '../../content/page.types';
import { CaptureTriggerDirective } from '../../shared/capture-viewer/capture-viewer.component';
import { ContentPageComponent } from '../content-page/content-page.component';
import pictures from './werk-17-panels.json';
import runs from './werk-17-runs.json';

@Component({
  selector: 'app-werk-17',
  standalone: true,
  imports: [ContentPageComponent, CaptureTriggerDirective, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './werk-17.component.html',
  styleUrl: './werk-17.component.css',
})
export class Werk17Component {
  readonly page = getPageByKey(inject(ActivatedRoute).snapshot.data['pageKey']);
  readonly runs = runs;
  readonly de = this.page.lang === 'de';
  readonly overview = this.page.workflowOverview!;
  readonly graph = 'image' in this.overview ? this.overview.image : undefined;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterNextRender(() => {
      const visible = this.host.nativeElement.querySelectorAll<HTMLElement>('.graph, details[open] .window:not(.panel)');
      visible.forEach(viewport => this.frame(viewport));
    });
  }

  reveal(details: HTMLDetailsElement): void {
    if (!details.open) return;
    const viewport = details.querySelector<HTMLElement>('.window');
    if (viewport) this.frame(viewport);
  }

  private frame(viewport: HTMLElement): void {
    // Start at the first node, even when other branches extend above it.
    // Two editor crops already start at that node near the top edge.
    const src = viewport.querySelector('img')?.getAttribute('src');
    const top = src === this.segments[0].src || src === this.segments[2].src;
    viewport.scrollTop = top ? 0 : viewport.scrollHeight * 0.63 - viewport.clientHeight / 2;
    viewport.scrollLeft = viewport.clientWidth < 420 && !top ? 55 : 0;
  }

  private shot(key: keyof typeof pictures, de: string, en: string): PageImage {
    const { file, width, height } = pictures[key];
    return { src: `/workflow-evidence/werk-17/${file}`, width, height, alt: this.de ? de : en };
  }

  readonly segments = [
    this.shot('mainStart', 'Vom Webhook zur Prüfung auf Wiederholung', 'From webhook to duplicate check'),
    this.shot('mainStock', 'Vom Lagerabgleich zum Einkauf', 'From stock check to purchasing'),
    this.shot('mainReview', 'Von der Prüfung bis zur Antwort', 'From review to response'),
  ];

  readonly records = [
    {
      title: this.de ? '#1 · 12 bestellt, 5 auf Lager' : '#1 · 12 ordered, 5 in stock',
      text: this.de
        ? 'Der Auftrag nennt 12 Halter M-17. In #3 meldet „Testlager abfragen“ für das simulierte Lager 5 Stück zu je 1.250 Cent.'
        : 'The order requests 12 M-17 brackets. In #3, “Testlager abfragen” returns 5 units from the simulated warehouse at 1,250 cents each.',
      shots: [
        this.shot('stockInput', '#3 · Eingabe der Lagerabfrage', '#3 · Stock request input'),
        this.shot('stockOutput', '#3 · Antwort des Testlagers', '#3 · Test warehouse response'),
      ],
    },
    {
      title: this.de ? '#1 · Ein Vorschlag über 7 Stück' : '#1 · One proposal for 7 brackets',
      text: this.de
        ? '12 minus 5 ergibt 7. Der Knoten „Einkauf sperren“ hält in #4 den Vorschlag P-W17-1001 zurück. Der Einkauf muss ihn prüfen.'
        : 'The warehouse is 7 brackets short. In #4, “Einkauf sperren” holds proposal P-W17-1001 for purchasing to review.',
      shots: [
        this.shot('orderInput', '#1 · Auftrag über 12 Stück', '#1 · Order for 12 units'),
        this.shot('supplyOutput', '#4 · Ausgabe mit Einkaufsvorschlag', '#4 · Purchase proposal output'),
      ],
    },
    {
      title: this.de ? '#1 · Offene Prüfung im Journal' : '#1 · Pending review in the journal',
      text: this.de
        ? 'In #5 erhält der Einkauf die Aufgabe R-1. „Journal rücklesen“ liefert in #6 dieselbe Aufgabe mit dem Vorschlag P-W17-1001. Der Status bleibt PENDING, der Versand BLOCKED.'
        : 'In #5, purchasing gets task R-1. In #6, “Journal rücklesen” retrieves the same task with proposal P-W17-1001. Review stays PENDING and dispatch BLOCKED.',
      shots: [
        this.shot('review', '#5 · Offene Prüfung R-1', '#5 · Pending review R-1'),
        this.shot('readback', '#6 · Gespeicherter Eintrag', '#6 · Saved journal entry'),
      ],
    },
    {
      title: this.de ? '#7 · Kein zweiter Vorschlag' : '#7 · No second proposal',
      text: this.de
        ? 'Nur die Reihenfolge der Felder ändert sich. In #8 erkennt „Schlüssel belegen“ den Auftrag wieder. REPLAY verweist auf #1. Das Lager wird nicht erneut abgefragt.'
        : 'Only the field order changes. In #8, “Schlüssel belegen” recognises the order. REPLAY points to #1 and skips the stock check.',
      shots: [this.shot('replay', '#8 · Rückverweis auf Lauf #1', '#8 · Reference to run #1')],
    },
    {
      title: this.de ? '#10 · Gleiche Nummer, andere Menge' : '#10 · Same reference, different quantity',
      text: this.de
        ? 'Die Menge sinkt von 12 auf 9 Stück, die Summe in Eurocent von 15.000 auf 11.250. In #11 meldet „Schlüssel belegen“ CONFLICT. Der Vertrieb klärt die Abweichung.'
        : 'The quantity drops from 12 to 9 units and the total in euro cents from 15,000 to 11,250. In #11, “Schlüssel belegen” returns CONFLICT for sales to investigate.',
      shots: [this.shot('conflict', '#11 · Abweichung bei W17-1001', '#11 · Mismatch on W17-1001')],
    },
    {
      title: this.de ? '#95 · Derselbe Auftrag nach dem Neustart' : '#95 · The same order after restart',
      text: this.de
        ? 'Nach dem Neustart trifft die ursprüngliche Eingabe erneut ein. Auch #96 verweist auf #1. Der Einkauf hat weiterhin nur einen Vorschlag zu W17-1001.'
        : 'After restart, the original input arrives again. Run #96 still points to #1. Purchasing still has one proposal for W17-1001.',
      shots: [this.shot('restart', '#96 · Wiederholung nach dem Neustart', '#96 · Replay after restart')],
    },
  ];

  readonly rejected = [
    this.shot('zeroUnitsInput', '#39 · Menge und Betrag null', '#39 · Zero quantity and amount'),
    this.shot('zeroUnits', '#39 · Ungültige Eingabe', '#39 · Invalid input'),
  ];

  readonly otherDrafts = [
    this.shot('document', '#17 · Rechnungsentwurf D-W17-1002', '#17 · Invoice draft D-W17-1002'),
    this.shot('service', '#22 · Schadensmeldung T17-0001', '#22 · Damage report T17-0001'),
  ];

  readonly recovery = [
    this.shot('timeout', '#71 · Lagerfehler in Lauf #69', '#71 · Stock timeout in run #69'),
    this.shot('retry', '#77 · Gesperrter Vorschlag in Lauf #74', '#77 · Blocked proposal in run #74'),
  ];
}
