# Design system: Hugo Martin

## Position and visual idea

A buyer chooses between process automation, applications and QA. Use the same three rows on Home, Services and About. Each names a task a buyer can recognise and a concrete result. Preserve the existing application URL and its separate #navigation-qa entry so a browser test can be requested independently of Angular development.

Invoice checks are an example of automation. Link from automation to the existing bilingual test notes at the GitHub Copilot paths. Preserve their deep links, local MCP examples, manual Mistral checks and Make result. Tools describe how a test was run. Keep the buyer’s decision and the limits of each result visible.

The visual language is a light technical workspace. Keep precise typography, thin rules, structured rows and compact process labels. White, restrained blue and a small warm yellow accent echo the Canary Islands without using a large flag or emblem.

Use the existing 1200 × 630 social templates for both languages. Show Hugo Martin above one line of three service names in IBM Plex Sans. Keep the mark, the domain in IBM Plex Mono and the same high-contrast colours as the site. Retain the original images and captions on cases with their own preview.

## First-screen focus and service examples

A business owner should be able to recognise a manual step, see evidence of a test and ask what a project would involve. Keep one primary enquiry action on the home page and the three service rows. The mobile services link and the desktop navigation lead to the same overview. The overview has one enquiry action in the hero. The five industry examples follow the three service rows. Preserve direct links to `/leistungen/#branchen` and `/en/services/#industries` and keyboard access to the first example. The closing enquiry band summarises scope, cost, acceptance criteria and timing and retains the former collaboration anchor. Keep the existing catalogue, knowledge section and contact routes.

Use IBM Plex Sans, the site's light surfaces, `--border` rules and `--accent-bright` focus ring. Keep the technology names static. Label Lexware Office as a read-only contact search in the sample group. Link to its access test from Services. Separate tests with sample data, manual checks and connections that still need assessment. Names identify tools, without implying partnerships. Retain the assets and credits in `apps/landing/public/workflow-logos/ATTRIBUTION.txt`. On phones, prioritise examples before the status strip. When enlarged text leaves too little room for a decorative cover, let the question use its full width. Keep the original screenshot available in the keyboard-operated disclosure and viewer.

The [Telegram icon](https://telegram.org/img/t_logo.svg) is from the [official press resources](https://telegram.org/press). See the [n8n](https://guidelines.n8n.design/logo), [Mistral](https://mistral.ai/brand), [Microsoft documentation](https://learn.microsoft.com/en-us/power-platform/guidance/icons) and [Slack](https://slack.com/terms-of-service/slack-brand) guidelines.

On Services, use the existing Angular list, content links and enquiry dialog. Each row gives the sector, a concrete task, the scope of the test and one link. Wide screens align the columns. Phones stack them in reading order. There is no new interaction library or motion. Preserve focus on return from the viewer and keep a recoverable enquiry draft on an error.

### Adding the next example

1. Confirm the published German and English destinations, their reciprocal language links, canonical URLs and indexability. Reuse an existing case or article if it already covers the same question.
2. Check original captures against the sample input and recorded result. Specify whether the run was local, manual, simulated or connected. Keep the human decision and missing integrations explicit. Never turn separate checks into an end-to-end claim.
3. Update the matching entry in `apps/landing/src/app/content/sector-examples.ts` in both languages. Reserve the homepage for three distinct tasks. Keep additional workflows in the catalogue. Do not pre-link draft routes.
4. Verify the locale pair, the link and the original evidence with `sector-examples.spec.ts`, the full test suite and the prerender check. Exercise both entry points, the gallery, Back and the contact retry with outbound requests intercepted.

## Order automation and retry evidence

A buyer comparing automation options can identify a manual order entry step, decide who approves it and see how to avoid duplicate orders on retry. Keep the existing German and English destinations. Put the cause and the role of the event key immediately under the test heading. Follow it with who ran the synthetic test, its setup, and the before, after and rollback rows. Keep the guidance for a first enquiry in the existing keyboard-accessible questions.

Use the short test name in the section picker so people can recognise the destination on narrow screens.

Reuse the current text sections, question controls, type, colours and touch targets. The page has a plain link to the n8n document that explains automatic retries. Add the page's profile and service relationships in the prerendered metadata. Check direct loads, evidence links, repeated keyboard expansion, reflow and the contact retry with synthetic inputs.

## Workflow cases and E-Rechnung

Someone assessing an automation can open Cases from the existing navigation, find a workflow resembling their own and see the input, result and human decision. The gallery uses a simple grid of screenshot previews with a short result and a clear detail link. The E-Rechnung case gets a direct German and English page with the UBL sample, the values read by n8n and the KoSIT check. The other cases use anchored sections or existing proof routes. This keeps small related tests together and lets people link to a specific result.

Open the gallery with the navigation label as the page title and a short note that the tests use sample data. The covers follow immediately. Keep the gallery heading in the reading outline. The automation test notes introduce the MCP projects in context. Keep the existing direct MCP URLs and their language pairs.

Reuse the current header, breadcrumbs, buttons, section picker, IBM Plex type, surface colours and focus outline. Use up to three columns and let the grid reflow to one column on narrow screens. Keep the previews and captions tied to actual test evidence. Present the values as HTML next to the screenshots. The cases show what execution and review look like for synthetic data. Use the existing process-automation contact option for a project enquiry.

Test direct locale URLs, gallery navigation, browser Back, keyboard operation and the recoverable contact error. Verify the XML, its recorded result and the rendering of each published capture.

Case links, section navigation and direct fragment URLs scroll to their destinations immediately. Angular's trailing-slash strategy keeps native section links on the current document. The browser handles the anchor and history with a consistent header clearance. Keep the URL fragment so a reader can share the section. Test normal and reduced motion on direct entry and when moving between sections. Returning from a catalogue case restores the row’s viewport anchor and focuses its link, including when fonts finish loading after hydration.

The order entry service and the Dolibarr case link to each other in the same language. Keep the service H1 and the existing IBM Plex layout. Show the draft outcome and the limit of sequential submissions next to the example. Reuse one contextual text link under the case result with the existing focus outline and no new motion.

### Property handover records

A manager looking for the latest service report needs to distinguish an unchecked unit folder from a missing record. Open the case from the property management filter. Show the building, unit and subfolder in the existing ordered workflow diagram, with the two review queues and the local test boundary in readable HTML. There was no etg24 connection. A screenshot or a thumbnail of another workflow would misrepresent this test.

Reuse the Angular workflow page, text-only catalogue row, IBM Plex type, spacing, focus outline and process automation contact dialog. Keep the four steps in reading order when the diagram stacks on narrow screens. Use existing motion settings and text for all outcomes. Both locales link to the results, the catalogue and a first conversation using an empty folder structure.

### Gallery covers from the A5 flyers

Each workflow opens from a single cover link and has an address for sharing its explanation. Keep the flyer’s navy field, cyan second line, gold action and original M mark. Put a distinct image related to each workflow at the right of the cover. The IBM Plex headline remains live text on a dark field. The linked route or section carries the test input, screenshots and result. Use plain German about detecting duplicate invoices and entries.

### Navigation to services and examples

The main navigation provides direct access to Services, Case studies, Insights and Contact. The enquiry action opens the shared dialog. The footer retains the contact page. The workflow examples link goes to the full gallery. Its detail pages highlight the same section. Angular evidence and checked training records are linked from About on their existing dedicated route. Keep the existing paths, language pairs, focus behaviour and direct links.

Verify direct access from the home and service pages, then check the covers in the gallery and the Angular link from About with keyboard and touch.

### Mistral workflow examples

A visitor starts in Praxisbeispiele or in the automation test notes and wants to find a task they recognise, open its result and see what they could run. The published gallery already exposes n8n cases, then the evidence sections. Keep that reading order and add one links row at the gallery introduction for the Mistral collection. Give the collection paired German and English URLs, with the eight covers above their individual shareable sections. Link to it from the automation test notes in both languages.

Use the existing gallery grid, IBM Plex type, spacing and focus behaviour. New photography follows the flyer’s navy field, cobalt props, hard sidelight and warm paper accents. Put the current official Mistral and n8n marks on the appropriate covers as platform identifiers, beside the existing MENZ signature. Keep the labels and actions in the HTML. The HubSpot cover represents a preview in the CRM test account.

Put the platform feature and local test status beside each example. Details show the input, bounded output and review step, with repeatable evidence in a native disclosure. Keep the data synthetic. The answer section explains the distinction between Vibe, the API, agents and managed Workflows with links to the platform documentation. Preserve direct anchors, native history, reduced motion and keyboard operation. Reuse the contact dialog for project enquiries and test its recovery with a local response.

The eight covers serve as the Mistral page’s index. Each detail has a link back to the covers. This keeps the floating index off the images at narrow and desktop widths.

## MCP projects

Visitors start in the automation test notes and look for a concrete task they recognise. The examples show what the server receives, what it returns and where a person stays in control. A technical reviewer can open the captured request and result, follow a direct link to the project and run it with sample data.

The service page links to the three projects next to the integration explanation. The two locale pages use the service breadcrumb and the existing section layout. After checking the mobile build, use three direct links below the introduction in place of the floating index on these pages. An open transcript needs the full screen width and height for reading. The shared page gives each project its own shareable anchor.

Use the existing IBM Plex Sans and Mono, page surfaces, focus outline and spacing. Give each task a short heading and one confirmed result from a synthetic run. Show the protocol excerpt in a native disclosure with a wrapping code block. It is secondary to reading the result and following the code. No new motion or UI dependency is needed. The pages display static, explicitly labelled test evidence. The code and the recorded failure paths explain how to recover from rejected inputs and duplicate requests.

Check both languages from the service, keyboard navigation through the three project links, direct anchor loads, Back, keyboard disclosure and repeat opening, dark preference, reduced motion and narrow reflow. Verify the source links and the code excerpt against the same tested examples.

## Colour tokens

Use the shared tokens in `apps/landing/src/styles.css`, not one-off component colours.

- Backgrounds: `--bg` `#f7f8f5`, `--surface` `#ffffff`, `--surface-2` `#eef3f5`.
- Text: `--text` `#1d2b36`, `--text-secondary` `#4c5e6a`, `--text-muted` `#596c78`.
- Rules: `--border` `#c6d3dc`, `--border-muted` `#d7e1e6`.
- Blue: `--accent` and `--accent-bright` `#245b82`.
- Primary actions: `--accent-action` `#163a56`, hover `#0d2c43`, with `--on-accent` white text.
- Yellow accent: `--accent-warm` `#dcc678`, flat tint `--accent-warm-soft` `#f6f0db`.
- Use `--accent-warm-text` `#77591b` when coloured text is necessary. Light yellow is decorative and must not carry essential text.
- Error and success colours are reserved for real form or system states.

Use flat backgrounds. Avoid gradients, glass effects, neon colours, decorative glow and transparent dark surfaces. Rules can be subtle; focus indicators and meaningful control boundaries need sufficient contrast.

## Typography

- IBM Plex Sans is the reading and interface face.
- IBM Plex Mono is for short process labels, navigation metadata and technical terms.
- Headings use weight 700 and restrained negative tracking.
- Body copy is 16px on desktop and at least 15.5px on narrow screens, with a line height around 1.6.
- Long prose is limited to approximately 65 to 75 characters per line.
- Avoid a second display face, giant full-sentence headlines, clipping and forced single-line headings.

## Layout and spacing

The content width is 1120px, including responsive inline padding. Base spacing values are 4, 8, 12, 16, 20, 24, 32, 40, 52, 64, 80 and 112px.

Use one H1 and a clear lead. A hero can contain a process diagram or the existing portrait. Keep no more than two hero actions. Service descriptions should use ruled rows with a short title, explanation and a relevant link. Sequential work uses numbered ledger rows.

Comparisons can use two adjacent columns separated by a rule. Do not turn every section into a repeated card grid. Alternate white and off-white surfaces to separate longer sections.

Default radius is 10px and control radius is 8px. Prefer borders and spacing over elevation. Reserve the soft shadow for navigation overlays or a genuinely elevated surface.

## Identity and navigation

- Visible name: Hugo Martin.
- Header subtitle: Prozessautomatisierung, or the English equivalent.
- Use the original M mark at `/hugo-martin-m.svg`: a white rounded M on navy with a cyan dot. Preserve this original mark. The former asset URLs remain aliases for compatibility.
- Header navigation covers Automation, Workflow examples, About and Contact. The automation page links to tested workflows and AI agents/MCP.
- The service overview at `/leistungen/` and `/en/services/` provides a concise introduction and a current destination for profile media.
- In the footer, lead with the service overview and automation. Web apps and QA share one detail page and one link. Keep Workflows and Wissen or Insights beside them. Accounting examples remain accessible from automation and Stuttgart.
- Show both footer navigation groups at every width. Wrap the existing IBM Plex Sans links on narrow screens, preserving their reading order, visible focus, shared text and accent colours, and reduced-motion behaviour.
- The primary header action starts a general project conversation.
- Language links use the current page's registered alternate. If a German-only page links to the English home, its accessible label must say so.
- No RFQ demo CTA or old product slogan in shared navigation.

## LinkedIn banners

The LinkedIn covers use a navy background, the clean M from the supplied `ChatGPT Image 15 jul 2026, 19_26_29.png` reference and subtle blue and yellow waves. Preserve the white M, its short right stem and separate cyan dot. This treatment is limited to the banner artwork; the website interface remains light.

Both PNG sources are 2172 × 724 pixels and are stored without resizing or pixel edits. Use a centred 4:1 crop for `linkedin-profile-banner.png` and a centred 6:1 crop for `linkedin-company-banner.png`. The `linkedin_banner.png` compatibility alias matches the company cover. Keep the left area clear for LinkedIn's portrait or company logo.

Both banners use `KI-Agenten & Prozessautomatisierung` as the service line and `MCP- & API-Integration · Individuelle Anwendungen` as the supporting line. Angular and GitHub Copilot belong in the detailed offer. Keep `Hugo Martin` and `hugomenz.de`. Do not add RFQ claims, UX/UI services, credentials or a second wordmark. The auxiliary `/brand-assets.html` download page previews the intended crops and stays outside the navigation and sitemap with `noindex`.

The current website social preview uses the native vector source `og-services.svg`, exported as `og-ai-services.png`. Keep the light website treatment, the original M and the same service hierarchy. `og-services.png` remains a compatibility copy. Raster LinkedIn banners are managed separately and must not be silently overwritten by social-preview exports.

## Components

- The generic service flow presents the sequence supplied by page content. It has no hardcoded implementation statuses or RFQ labels.
- Process ledgers use numbered rows and remain readable on mobile.
- Callouts use a small yellow rule and a flat pale tint.
- FAQ sections use native details and summary with visible keyboard focus.
- The profile section uses the existing photo and factual biography.
- Buttons are rectangular with clear labels and 44px minimum touch height.
- Section navigation is unavailable to keyboard and assistive technology while visually hidden.

## Accessibility and motion

Normal text must meet WCAG AA contrast against its intended background. A decorative yellow accent never substitutes for a text label. Focus indicators use a strong blue outline. All navigation is available by keyboard, and closing the mobile menu with Escape returns focus to its trigger.

Controls may use 140 to 220ms colour or state transitions. Content remains visible without scroll animation. Respect prefers-reduced-motion. No pulsing dots, marquees, parallax, bounce effects or image zoom on hover.

The home catalogue action gives 90 ms of press feedback through opacity for fine pointers. Catalogue rows use a 3 px arrow translation over 150 ms on hover. Both controls use the platform's native tap highlight on touch. The filter chevron turns over 160 ms while results and expanded groups update immediately.

The opaque mobile navigation panel enters from 4 px above its resting position over 190 ms. The header and the evidence viewer use their existing focus and dismissal behaviour. The motion easing is shared and reduced motion makes feedback immediate.

### Recover from a broken link

Visitors who follow a missing page can return to home, services or contact in either language. The static 404 uses the light site colours, system type and visible link focus. It presents both languages without JavaScript and fits a narrow screen.

## Content boundaries

Do not invent customer results, savings, testimonials, certifications or production claims. Preserve official employment titles while keeping the freelance offer precise. A component library or implementation of an existing design system does not imply an offer of visual design.

Avoid exposing internal implementation states, archived research, old RFQ terminology or debugging labels in the customer journey.

## Wissen and Insights, reading a result before acting

Visitors to either index or an article receive the full text, navigation and metadata in the initial HTML. The router loads the bilingual reading data on entry to this section. Keep the existing editorial component and focus order throughout hydration.

A reader deciding whether to send a request again, clear an invoice or accept an order starts with the relevant question. Keep Make as the illustrated opening example. Follow it with four compact text entries. Use a single linked heading for each and a short description, with neither a date nor an author line. Retain the existing links to case studies. On phones, stack each question above its description. A gallery of repeated captures would bury the question. A second set of navigation buttons would duplicate the links.

Keep the existing Angular editorial component, local IBM Plex fonts, surface and border tokens, colours, 72ch reading column, focus outlines and motion preferences. The native contents disclosure must work even without a hero image. Use selectable amounts, row headers and descriptive captions. A reader can check the numbers if an image cannot load. Link to the existing original only when it documents that specific example. Do not embed the WISO test date or an invoice UI in the KoSIT story.

Preserve the difference between local HTTP requests, a manual WISO expense, XML checks, a local REST draft and a separate in-memory comparison. The CTA selects the relevant question in the existing dialog. Test the reading path from both indexes, section links, language switching, invalid input, recovery, repeat opening and keyboard focus without sending the form. Do not add a live validation or a service connection.

For additional guides, keep the existing featured entry and use the current text rows in both indexes. Lead with the decision the reader is trying to make. Place short numbered checks before the recorded outcome. Put important values in a selectable table and use original captures with a caption that explains what the image verifies. Reuse the current viewer, focus, colours and typography. End each guide with one link to the matching case and one enquiry action. Test the index, direct entry, language switch, case link and repeated use of the viewer at mobile and desktop widths.

## Cambio de idioma y consulta sobre automatización con n8n

Quien llega a la ficha alemana desde un enlace de trabajo puede leer la misma prueba de reintentos en inglés. Los enlaces EN de cabecera y pie llevan a la sección inglesa. Junto al resultado en inglés, un enlace en alemán devuelve al mismo ensayo. El selector de la página general de automatización conserva su pareja de páginas. Las dos secciones siguen siendo accesibles por enlace directo en el HTML prerenderizado. El ensayo traducido forma parte de una página general y conserva las canónicas y los alternates existentes.

«Ablauf besprechen» en la ficha y «Discuss your workflow» junto al ensayo inglés abren el diálogo de automatización. Piden el paso manual y el resultado deseado. Los enlaces antiguos de reparación también seleccionan process-automation sin enviar una variante. Cada caso identifica una vez el entorno y los límites del ensayo. El primer campo recibe el foco y Escape devuelve al control de origen. Se conserva IBM Plex, la jerarquía, los tokens, el orden de tabulación, los estados de validación y recuperación y las transiciones del diálogo. Los enlaces y el botón se adaptan con el flujo existente.

La comprobación cubre ida y vuelta a la prueba en las dos lenguas, teclado, móvil, reflujo, movimiento reducido, reapertura del diálogo y recuperación ante un error de transporte interceptado en local.
### Workflow catalogue and case detail refresh · 2026-12-11

A visitor starts from the home page after hearing about n8n or Mistral. Use the three selected cases and the platform links in the home introduction. The Workflows tab opens one catalogue with direct jump links to n8n and Mistral and their complete sets of cards. The separate HubSpot test remains discoverable under its own name. Use the same flyer covers, IBM Plex type, spacing, surface tokens and visible focus.

Each cover opens one bilingual case page with its own canonical URL. Start with a short title, one line of context and the complete diagram or editor canvas. Preserve the existing e-invoice paths and keep older case fragments on the corresponding cards. Keep the historic language-switch targets on the service page for the retry example. On a case page, use the matching DE/EN case link. The catalogue and proof remain navigable through native links and browser history, including without JavaScript.

Show a full, enlarged n8n canvas where the original is available, then a short list of the verified results. Diagrams for the local Mistral implementations keep the actual stages and relevant branches in view. Give screen captures from Mistral Studio their own factual captions. A diagram carries its source and a screenshot carries its execution context. Treat node labels, proof status and key results as readable text. Let diagrams reflow on small screens. Link a canvas image to its original resolution for inspection. Keep motion static and use the existing contact and code-disclosure controls.

Verify the three home cards, the platform links, every case from a direct URL in its initial locale, the matching alternate page, old fragments and Back. Check the first figure at 375 and 1280 pixels, enlarged text, keyboard focus, the local contact error and retry, and image clarity against the original capture.

### Workflow walkthroughs and test evidence

A visitor opens a case to identify the input, follow the important nodes and check what the run returned. The published Gmail and support pages put the result in a short paragraph, with the local transcript behind a disclosure on the support page. Add a compact, numbered walkthrough immediately after the canvas. Name the relevant nodes, show what they pass on and explain the branch or manual decision that matters.

Use the existing ledger rows and IBM Plex type. Under the walkthrough, show the recorded input, observed output and exception or repeat check as readable rows. The test heading identifies its environment and run. Use the existing screenshots beside the related evidence, keep data synthetic and link each Mistral case to its exact test and repeat instructions. A short link from the canvas jumps to the evidence. Keep the existing paths, history, locale pairs, palette, proof files and native disclosure for raw outputs. The layout stacks at narrow widths and uses static HTML.

Check a first visit from a workflow card, a direct link to the result, the return to the workflow and a language switch. Confirm the new steps and evidence are visible without JavaScript. Review the reading order, keyboard focus, 200% text, desktop and mobile layouts, and the existing XRechnung error and contact recovery.

### Evidence for evaluating a workflow

Keep evidence labels visible in the case and in the image viewer. For Gmail, use the same configuration summary label in the title and alt text of each settings table. Run 5 shows only the matching branch. For WISO, keep the earlier inbox test in a separate row marked as having no screenshot. The ledger image supports only the two entries totalling €17.85.

An operations lead arrives from a card or from a shared case URL. They need enough context to decide if the workflow fits their records and handoff, and enough proof to verify the result. The current pages have three short lines and, in six Mistral examples, no test picture. The cases stay on their current URLs and in the current bilingual catalogue.

After the complete canvas, add a short use-case introduction and four or more substantive steps. Name the business object, the transformation, the branch condition, and the next person or system. Give each case a short integration note that states the input or system needed and the decision still owned by the team. The project discussion uses the existing contact flow with a prompt about that case.

Under the results, show at least five distinct inspectable captures per workflow. Use image links for full resolution, captions that identify the observed run, and a single column on narrow screens. n8n and HubSpot use screened captures from their test records alongside views of their configuration or documented checks. Mistral captures use English interface labels and retain the original sample text. The local reports use a plain layout with their source, concrete responses and the exception or replay check. The captions and surrounding HTML carry the results for readers who zoom or use assistive technology.

Use the existing IBM Plex, navy canvas, muted surfaces and visible focus. Keep animation static. Shorten labels that break across too many lines in narrow diagram columns. The catalogue finishes after the workflows and the project enquiry. Remove the external Automation Lab promotion and label the Mistral service link by its destination.

Check every case in both languages for the full workflow, input, decision, output, team handoff and at least five distinct inspectable captures. Verify deep links, reading order, return from a full image, keyboard, mobile, 200% text and legacy URLs.

### Microsoft Power Automate in the workflow catalogue

A Microsoft 365 user arrives from the homepage or a shared workflow link. Keep the Power Automate link on the homepage and all eight cases in the catalogue. Preserve the existing n8n, Mistral and HubSpot routes, group links and cards. Each new card has its own bilingual detail URL. The Power Automate group is directly linkable.

Keep the IBM Plex typography and flyer covers. The new photos show the work object for each flow, from an intake form to a dated report. Show the official Power Automate icon with the full product name, Microsoft Power Automate, as a technology label in the documentation cards. Preserve the existing Hugo Martin brand. The Microsoft corporate name appears as text at the user's direction.

Decision of 12 December 2026. A reader should be able to trace one sample from input to the destination and explain what happens on a repeat or an error. Reuse the static, navy Mistral diagram for each reconstruction. The original designer views hide actions inside groups. Follow the diagram with the four-step ledger, the local checks and an expandable JSON result. Use Mocked adapter for the local examples. Explain the scope before the results. Only the local rules are reproducible here.

Separate the six screenshot excerpts per case from the local output. Attribute them to the 11 December exercise in another environment. Keep the original text, remove tracking details and omit entire source files from the site. Pair input with decision, before with after and run with exception. Reuse the existing two-column figure links, one column on mobile, visible focus, native history and reduced-motion behavior. Captions and alternative text must carry the evidence when an image fails. Use the existing contact flow with a precise project prompt. Limit the two read-only Teams examples to short, fictional architecture notes in the catalogue. Keep their images, real names and settings private.

Verify the homepage and catalogue groups, German and English URLs, initial HTML, keyboard navigation, 200% text and 375 to 1920 px. Check the assets for private identifiers and confirm metadata, sitemap and language alternates.

### Reading the expanded flows, 14 December 2026

Someone checking why two Excel lists disagree needs to see both comparison branches. Replace the provisional Power Automate diagram with the complete designer screenshot and numbered close-ups of its actual actions. Show the full image without cropping, link to its original resolution and name each section by its decision. Keep the date of the designer separate from the six earlier practice views and the local replay. The first card is a manual trigger in Spanish. Leave the original screenshot text intact.

Use the existing workflow figure, full-size links and native details controls for keyboard and script-free access. Put the overview beside the section list on desktop. On narrow screens the title and full-size link stay next to the preview and the section list gets the whole width. The preview alone is too small to read. Open the key decision in each flow by default and put the link to enlarge it above the image. Keep IBM Plex Sans, mono numbers, the existing accent, rules and focus ring. No animation. Reserve image space, defer other close-ups until needed and keep the text links usable for retry if an image fails. Preserve the walkthrough, result, screenshot and catalogue anchors and all locale pairs. Verify that a visitor can inspect a branch, open its original and return to the same case.

## Buchhaltung and Accounting

Use the Workflows catalogue and the shared content page. Preserve IBM Plex, the light reading surface, dark blue covers, the M mark, cyan emphasis and the warm yellow action. Covers are illustrations for navigation. Evidence appears on the individual page, with its own full-size original, steps, results and contact action.

Put the service and contact action before the examples. The repair link takes someone with a broken n8n workflow directly to support. The technology strip links to specific examples. The catalogue sections are accessible below the featured examples. Give each shortcut a 44 px target. The accounting hero opens the €15 invoice discrepancy. Keep the journal reversal separate. Show three cases across platforms first. A native disclosure shows three more with keyboard access and no motion. Old section anchors still land on the related examples or scope. The manual Mistral Studio example links to its invoice screenshot. The Beancount and Fava case uses the original journal screenshot and identifies synthetic test data. Neither check implies access to an ERP or approval of a payment.

On the home page and accounting index, keep the case template’s M, platform, navy field, white and cyan heading and yellow action. Use one continuous area of the actual screenshot between title and action. Keep its proportions and the original full-size asset. State the invoice amounts, discrepancy and posting status before the image. The linked original opens in a native, keyboard-scrollable dialog. Escape returns focus. Never join separate areas of one image.

Lead with the n8n invoice check, local Fava ledger and manual Studio OCR. The next three examples use the real Power Automate designer, the manual sevdesk draft and the n8n XML workflow. Name simulated connectors in the designer example. Leave four related n8n tasks and the earlier technical checks linked under the index. Reuse the existing native disclosure behaviour for keyboard access and direct links.

Use the established workflow pages for individual cases. Keep the complete editor before the steps, with the result in selectable text. For tall Power Automate flows, show a named original stage and link the full designer file. The home enquiry, invoice pilot and repair still use the existing contact form. No additional framework or transitions.

Original Dolibarr icon: unchanged Foundation asset, with resource-license and trademark attribution in `/workflow-logos/ATTRIBUTION.txt`. Terms do not imply endorsement. For Slack, WhatsApp, sevdesk, WISO and Fava/Beancount retain names rather than unverified logo rights. Workflow catalogue uses archived native screenshots; six n8n node crops preserve the exact source pixels. Mistral Studio manual tests and local-only concepts are distinct. Power Automate designer captures do not establish connector execution.

### Web application testing and development enquiries

A visitor coming from QA Automation or the QA case can request a test without specifying a framework. The primary action asks for a workflow and the expected result. The existing Angular development action is a separate secondary choice. Reuse the bilingual contact dialog, native topic selector and in-memory drafts. A topic change or a return from a case must never submit the form.

Keep the compact action group, IBM Plex Sans, warm primary action on navy, light secondary action and visible focus ring. Stack actions at phone widths. Preserve reduced motion, error recovery and focus return on Escape. Store only the selected category on the current history entry. Back restores the filter, independent visits start unfiltered and direct anchors still reveal their target.

## Werk 17 · From stock check to purchase request

A buyer opens Orders and follows W17-1001 across incoming requests. Show the shortage of seven brackets, who reviews the proposal and how the second request links back to the first. Keep the German and English catalogue rows, filters, history and direct links to the steps, results and screenshots. Use the shared Angular case shell and image viewer. Load the extra evidence only on the Werk 17 routes.

Preserve the complete editor canvas at its captured CSS scale in a scrollable region. Start at the webhook. Offer a fitted view, the original file and native disclosures for three cropped sections. Use the same scale for the sub-workflows and the separate local report. Pair each saved output with its run number and the relevant value in selectable text. Distinguish the parent and child runs, a changed order and an exact replay. State the synthetic scope, simulated ERP, pending review and block on dispatch.

Use IBM Plex Sans, existing spacing, border and focus tokens. Place two related outputs side by side when there is room. Stack them on phones. Confine horizontal scrolling to the image. Native links keep original pictures reachable without JavaScript. Preserve meaningful text when images fail. Add no motion or new libraries. Check keyboard navigation, actual size, focus return, Escape, zoom, translated captions, Back and contact validation without sending.

## Work reports before filing

Dispatch staff open the n8n group or filter by Orders to compare A-02 and B-02. Lead with the wrong building and the validation output. Keep the ten-node editor view, review owner and corrected count available in the existing expandable viewer. In the results, distinguish flagged rows from cases, the separate stop on an ambiguous order and the readback after replay. Keep run dates in the private evidence.

Reuse the Angular catalogue, IBM Plex type scale, surface and focus tokens and the existing narrow-screen stacking. Preserve the language links, anchors and return navigation. Use the existing image dialog for keyboard zoom, Escape and focus restoration. Retain the shared viewer’s start alignment so the first node stays reachable at 100% zoom. Keep fictional inputs identifiable, with no new controls, dependencies or motion.

## Unloading slot at Messe Stuttgart

Dispatch needs to know how much time remains to change a booking. Start with the revised arrival and the booked interval. Keep the featured rows intact. Place this case after the work reports in Orders. Use the existing catalogue row without a thumbnail, the local-check diagram, four walkthrough steps and the process automation contact dialog. The caption identifies a diagram of saved results. Separate first-run counts from replay and describe the unconnected systems before the contact action.

Keep IBM Plex Sans and Mono, existing surface and text tokens, and the standard focus outline. Stack the four stages on narrow screens. The evidence is static HTML. Reuse the dialog's validation, retry and confirmation states without adding motion or dependencies.

## Tryton draft checks

The accounts clerk needs the month of the order approval. The buyer needs the quantity still uncovered and the other draft to check. Keep the conclusion and the draft ID in HTML above a literal crop of the Sao comment field. At 390 px the comment must fit the viewport and remain legible. Use the native unit u and keep draft 10 separate. Exclude names and addresses from every image. Show the input, saved comment and replay in the existing image viewer. The workflow trace comes from Python and Proteus. Filter both cases by Tryton and Proteus only.

Use the current catalogue rows, detail template, IBM Plex type, focus indicator, colours, spacing and motion preferences. Keep the two decisions in text at narrow widths. Preserve the viewer’s keyboard close and focus return, the empty-filter recovery and the existing links between languages.

## Fava, Dolibarr and Telegram evidence

A small business opens a German or English case, checks the finding against the native image and enlarges the evidence before making a decision. Lead with the finding, then the editor graph and first useful detail. Fava shows the ledger and pairs the outputs from the first check and the repeat. Dolibarr shows the draft field and the CSV comparison output. On the existing Telegram case, the chat opens under the graph. The journal has a separate date and result description.

Use the existing Angular workflow page, IBM Plex type, spacing and colour tokens, details and capture dialogue. Keep the image clear of the zoom control. At narrow widths, keep the short evidence panes in one column. The full graph is available at actual size through the viewer. Preserve the language link, the keyboard focus outline, Escape, focus return and reduced motion. The existing filter recovery and not-found navigation remain available. The new route groups load their page definitions on demand within the existing 1 MB budget.

## Site-wide motion (30 December)

The earlier PR added four interaction gestures; the expected scope is motion throughout the whole browsing experience, not a change to the underlying layout. Use short motion on home and subpage introductions, view-timeline entrances for section headings and real preview images, catalogue arrow entrances, and immediate feedback on filters, modal surfaces, buttons and capture controls. The footer headings also use the shared entrance. Motion on scroll uses progressive native CSS; browsers without view timelines keep fully readable content and the time-based interactions. No additional libraries, no JS scroll handlers, no hidden origin states, no automatic scrolling, and no new motion on the existing platform strip. Preserve real evidence pixels when settled; do not imply that a static screenshot is a live execution. Reduced-motion mode skips these rules entirely. All catalogue links and anchor boxes are stationary, including the saved return position; no animation on focus/active controls or direct target content. Verify both locales at phone and desktop widths along with navigation, keyboard, touch, modal zoom and repeated Back.
