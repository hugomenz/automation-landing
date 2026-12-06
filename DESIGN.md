# Design system: Hugo Martin

## Position and visual idea

The site presents Hugo Martin's independent IT services. A document handoff introduces automation, with direct routes to MCP/API integration, custom web applications and AI-assisted development. The service pages explain practical work, scope and collaboration. The site must not present a packaged RFQ product or imply that visual UX/UI design is offered.

MCP is explained through its use: connecting AI applications with tools and context. Agent work covers defined tasks, relevant integrations, reusable skills and coordinated steps. Angular work covers web applications, internal tools, component libraries and the technical implementation of existing design systems. GitHub Copilot is a concrete development specialty within this wider offer. Claims must remain grounded in Hugo's actual experience.

The website opens with one traceable invoice handoff. The linked service directory also covers AI agents, automation, Angular and developer workflows. The original M mark and the separate social artwork carry the brand.

## Colour tokens

Page surfaces, rules and states inherit the stock Menz light tokens. Existing site variable names map to them on the themed body in `apps/landing/src/styles.css`. The paper attachment uses the ink and paper tokens. The missing reply uses the warning colour and the confirmed receipt uses the accent. Both states carry explicit text. Actions use the stock Menz background, hover and keyboard focus.

## Typography

- IBM Plex Sans is the reading and interface face.
- IBM Plex Mono is for short process labels, navigation metadata and technical terms.
- Headings use weight 700 and restrained negative tracking.
- Body copy is 16px on desktop and at least 15.5px on narrow screens, with a line height around 1.6.
- Long prose is limited to approximately 65 to 75 characters per line.
- Avoid a second display face, giant full-sentence headlines, clipping and forced single-line headings.

## Layout and spacing

The content width is 1160px, including responsive inline padding. Base spacing values are 4, 8, 12, 16, 20, 24, 32, 40, 52, 64, 80 and 112px.

Use one H1 and a clear lead. A hero can contain a process diagram or the existing portrait. Keep no more than two hero actions. Service descriptions should use ruled rows with a short title, explanation and a relevant link. Sequential work uses numbered ledger rows.

Comparisons can use two adjacent columns separated by a rule. Do not turn every section into a repeated card grid. Alternate white and off-white surfaces to separate longer sections.

Default radius is 10px and control radius is 8px. Prefer borders and spacing over elevation. Reserve the soft shadow for navigation overlays or a genuinely elevated surface.

## Identity and navigation

- Visible name: Hugo Martin.
- Header subtitle: KI-Agenten · Automatisierung · Web-Apps, or the English equivalent.
- Use the original M mark at `/hugo-martin-m.svg`: a white rounded M on navy with a cyan dot. Preserve this original mark. The former asset URLs remain aliases for compatibility.
- Header navigation covers the services directory, AI agents/MCP, automation, web apps, about and contact. Existing detailed service routes remain stable.
- The service overview at `/leistungen/` and `/en/services/` provides a concise introduction and a current destination for profile media.
- The primary header action starts a general project conversation.
- Language links use the current page's registered alternate. If a German-only page links to the English home, its accessible label must say so.
- No RFQ demo CTA or old product slogan in shared navigation.

## LinkedIn banners

The LinkedIn covers use a navy background, the clean M from the supplied `ChatGPT Image 15 jul 2026, 19_26_29.png` reference and subtle blue and yellow waves. Preserve the white M, its short right stem and separate cyan dot. This treatment is limited to the banner artwork; the website interface remains light.

Both PNG sources are 2172 × 724 pixels and are stored without resizing or pixel edits. Use a centred 4:1 crop for `linkedin-profile-banner.png` and a centred 6:1 crop for `linkedin-company-banner.png`. The `linkedin_banner.png` compatibility alias matches the company cover. Keep the left area clear for LinkedIn's portrait or company logo.

Both banners use `KI-Agenten & Prozessautomatisierung` as the service line and `MCP- & API-Integration · Individuelle Anwendungen` as the supporting line. Angular and GitHub Copilot belong in the detailed offer. Keep `Hugo Martin` and `hugomenz.de`. Do not add RFQ claims, UX/UI services, credentials or a second wordmark. The auxiliary `/brand-assets.html` download page previews the intended crops and stays outside the navigation and sitemap with `noindex`.

The current website social preview uses the native vector source `og-services.svg`, exported as `og-ai-services.png`. Keep the light website treatment, the original M and the same service hierarchy. `og-services.png` remains a compatibility copy. Raster LinkedIn banners are managed separately and must not be silently overwritten by social-preview exports.

## Components

- The invoice handoff figure reads the labelled sample and its events from the localised page content.
- Process ledgers use numbered rows and remain readable on mobile.
- General callouts use the warning token. Pricing notes use plain text below the options.
- FAQ sections use native details and summary with visible keyboard focus.
- The profile section uses the existing photo and factual biography.
- Buttons use Menz UI defaults, with clear labels and a 44px minimum touch height.
- Section navigation is unavailable to keyboard and assistive technology while visually hidden.

## Accessibility and motion

Normal text must meet WCAG AA contrast against its intended background. State labels are explicit. Menz buttons use the stock purple outline and native links use the page accent. All navigation is available by keyboard, and closing the mobile menu with Escape returns focus to its trigger.

Controls may use 140 to 220ms colour or state transitions. Content remains visible without scroll animation. Respect prefers-reduced-motion. No pulsing dots, marquees, parallax, bounce effects or image zoom on hover.

## Content boundaries

Do not invent customer results, savings, testimonials, certifications or production claims. Preserve official employment titles while keeping the freelance offer precise. A component library or implementation of an existing design system does not imply an offer of visual design.

Avoid exposing internal implementation states, archived research, old RFQ terminology or debugging labels in the customer journey.

## Receipt handoff and package inquiries

The home page shows a PDF, its stable identifier, the missing reply after a save, and receipt confirmation from the destination. The times, file and states are synthetic. The service directory lists the work a buyer recognises. The German invoice service leads with the three net prices and scopes. Implementation details and exclusions remain available beneath the comparison.

The comparison uses semantic list items with stock Menz actions. The receipt uses an ordered list, a document description and a stock Menz badge for its sample label. The pinned Foundations release provides a button and badge. The local layout supplies the document, event record, directory and comparison.

The selected package appears in the shared contact dialog. Its name is included in the existing message field, with the original 1,000-character payload limit. Generic inquiries start with a clean message. Use intercepted responses to review the flow. The [design review and first-paint evidence](.unslop-anything/visits/2026-12-06-receipt-handoff.md) records the alternatives, measurements and checks.
