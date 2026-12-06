# Invoice handoff design review

The baseline is the prerendered Angular 21 build at `c71ae6670a5c`, the head of PR #15. A German small business needs to recognise a handoff problem, inspect an example and choose the level of help. The earlier home led with capabilities, the service directory began below its introductory pitch, and the mobile package comparison began at the bottom of the first screen.

## Three candidate openings

| Opening | Fastest task | Trade-off |
| --- | --- | --- |
| Service directory | Find a known technical service | A visitor must already know which service fits a missing invoice. |
| Diagnostic questions | Describe the fault | Several answers would stand between a first-time visitor and the scope and price. |
| One document moving between two tools | Inspect the fault, the saved record and the receipt | A distinct directory is needed for buyers interested in other services. Chosen for the home page. |

## Decisions changed during the work

- **Task and navigation.** The home example links to the package page. Services puts five task links beside the introduction, and the shared navigation exposes Services in both languages. Selecting a package carries it into the dialog; generic inquiries start clean.
- **Visual hierarchy and writing.** A synthetic PDF, a stable identifier and three labelled events replace the generic project timeline. Saved, failed reply and confirmed receipt have distinct meanings. Both languages label the sample. The declined alternative was a decorative integration diagram.
- **Comparison.** Start, Workflow and Prozess use the same name, price, scope and action order. The scope explains Workflow’s receipt check. Details about handover and licences live below the options. At 390 × 844 all three prices and actions are visible. The German leaf went from 327 to 270 words, excluding navigation.
- **Angular and Menz.** The pinned Foundations release exports a button and badge. Native links, lists, figure and description list cover the directory, comparison and document. The receipt and package values are typed data rendered by Angular’s existing standalone components. The project keeps the existing reactive form, CDK focus trap and static rendering. No new runtime package.
- **Review corrections.** The first desktop headline split the last letter of a word. We resized it, shortened the mobile breadcrumb and package copy, and checked for overflow down to 320 CSS pixels. A portrait opening and reading layouts remain available for the other routes.

The exact sources and licences are in [the project skills](../../.agents/skills/README.md). Before designing, Codex `app-server` returned both names under `skills/list` with `scope: repo`, `enabled: true` and no discovery errors. Both manifests were then opened from those returned paths. Antislop was loaded from the installed user skill. Both repository Angular manifests were read directly in `.github/skills`; the local Angular CLI MCP identified framework version 21 and supplied its best practices. The repo at #15 contains no AGENTS.md. The project’s supplied AGENTS instructions and design references were used.

## Why the button flashed

In the #15 HTML, `html[data-theme=light]`, the primary variant and the button class were already present. The Angular critical CSS extractor emitted the Menz dark defaults from `:root` and left out the light attribute selector on the extraction container itself. The rest of the sheet initially used `media="print"`. Its load handler changed the media to `all`, applying the light tokens. The stock background transition then interpolated the two colours. The same DOM button had already reached the final colour before Angular hydrated it.

Moving the single light-theme attribute from `html` to `body` made it match inside the extractor’s container. We built and captured that one-attribute change on #15 before combining it with the redesign. The original styles, hover and transition still ran. The final prerender check fails on any content route whose initial HTML lacks the theme or its inline light token rule.

Chromium 149, 1440 × 900, disabled cache, 180 ms latency, 160,000 B/s download, 64,000 B/s upload. Times in milliseconds from navigation start. The primary CTA was sampled from DOM mutations and animation frames. The last column is removal of Angular’s server hydration marker from the root. The screenshots in the filmstrip use the compositor clock, so their times can differ from DOM observations.

| Build | Navigation | First CTA sample | Full sheet active | First stock light background | Hydration marker removed |
| --- | --- | ---: | ---: | ---: | ---: |
| PR #15 | Cold load | 537 | 688 | 864 | 4030 |
| PR #15 | Reload, cache disabled | 527 | 672 | 837 | 4009 |
| PR #15 | Home to services | 519 | 711 | 906 | 3765 |
| Only theme scope changed | Cold load | 520 | 668 | 520 | 4063 |
| Only theme scope changed | Reload, cache disabled | 523 | 669 | 523 | 3998 |
| Only theme scope changed | Home to services | 515 | 676 | 515 | 3784 |
| Redesign | Cold load | 569 | 680 | 569 | 4065 |
| Redesign | Reload, cache disabled | 567 | 673 | 567 | 4032 |
| Redesign | Home to services | 508 | 663 | 508 | 3772 |

The baseline foreground/background went from `#14230b / #c1ff80` to `#ffffff / #315c1c`. Both corrected builds held `#ffffff / #315c1c` throughout. Hover translated the button up 2 px. Keyboard focus drew a 3 px `#6548a4` outline. Reduced motion suppressed the hover translation.

[Filmstrip of actual frames](../../docs/reviews/receipt-handoff/carga-botones.png) · [Computed colours, resource times, DOM mutations and interactions](../../docs/reviews/receipt-handoff/traces.json)

## First screen comparisons

Fresh German pages, top of document, light theme, pointer away, menu and dialog closed, scale factor 1, same Chromium and viewport on both sides.

| Route | 1440 × 900 | 390 × 844 |
| --- | --- | --- |
| Inicio | [Desktop](../../docs/reviews/receipt-handoff/inicio-1440.png) | [Mobile](../../docs/reviews/receipt-handoff/inicio-390.png) |
| Servicios | [Desktop](../../docs/reviews/receipt-handoff/servicios-1440.png) | [Mobile](../../docs/reviews/receipt-handoff/servicios-390.png) |
| Belegübergabe | [Desktop](../../docs/reviews/receipt-handoff/beleguebergabe-1440.png) | [Mobile](../../docs/reviews/receipt-handoff/beleguebergabe-390.png) |

## Verification

- The production build passed, with 43 Vitest cases, 17 prerendered content routes and 14 legacy redirects. The title, description, canonical, alternate links, social metadata and top-level JSON-LD types matched #15 on all content routes. Five visible H1s changed. The 14 redirect files, sitemap, robots and brand download page were byte-identical.
- Each of three package buttons, the generic handoff CTA and the general header CTA was reached by Tab and activated by Enter at both review widths. The loop, Escape, return focus, required fields and success message were exercised. An intercepted 503 was retried with the same Workflow and text. Start was checked at and above the 1,000-character payload boundary.
- Twelve POSTs were intercepted. Each had exactly seven original fields. The chosen package was carried in `message`. The two generic paths kept their own existing `contact_context` values. No form request was delivered.
- Eight German/English route samples were checked at nine widths from 320 to 1920. No horizontal overflow, unnamed controls, broken same-page anchors or uncaught page errors were found in that pass. Separate runs exercised disabled JavaScript, the dark OS preference on this light site, reduced motion and a 720 CSS px viewport at scale 2, equivalent to 200% zoom on a 1440 px display.
- Source scan findings were checked against the UI. The backdrop has keyboard alternatives, the global motion preference handles the snackbar, and the stock Menz hover is intentional. The review used Chromium and synthetic data. No user study, assistive-technology session or field performance measurements were taken.
