# Design system: Hugo Martin

## Position and visual idea

The site presents Hugo Martin's independent IT services with AI agents and process automation first, followed by MCP/API integration, custom web applications and AI-assisted development workflows. The service pages explain practical work, scope and collaboration. The site must not present a packaged RFQ product or imply that visual UX/UI design is offered.

MCP is explained through its use: connecting AI applications with tools and context. Agent work covers defined tasks, relevant integrations, reusable skills and coordinated steps. Angular work covers web applications, internal tools, component libraries and the technical implementation of existing design systems. GitHub Copilot is a concrete development specialty within this wider offer. Claims must remain grounded in Hugo's actual experience.

The visual language is a light technical workspace. Keep precise typography, thin rules, structured rows and compact process labels. White, restrained blue and a small warm yellow accent echo the Canary Islands without using a large flag or emblem.

## Colour tokens

Use the shared tokens in `apps/landing/src/styles.css` for the page. Menz buttons and badges intentionally use their own stock light theme.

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
- Header subtitle: KI-Agenten · Automatisierung · Web-Apps, or the English equivalent.
- Use the original M mark at `/hugo-martin-m.svg`: a white rounded M on navy with a cyan dot. Preserve this original mark. The former asset URLs remain aliases for compatibility.
- Header navigation covers AI agents/MCP, automation, web apps, about and contact. Existing detailed service routes remain stable.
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

- The generic service flow presents the sequence supplied by page content. It has no hardcoded implementation statuses or RFQ labels.
- Process ledgers use numbered rows and remain readable on mobile.
- Callouts use a small yellow rule and a flat pale tint.
- FAQ sections use native details and summary with visible keyboard focus.
- The profile section uses the existing photo and factual biography.
- Buttons use Menz UI defaults, with clear labels and a 44px minimum touch height.
- Section navigation is unavailable to keyboard and assistive technology while visually hidden.

## Accessibility and motion

Normal text must meet WCAG AA contrast against its intended background. A decorative yellow accent never substitutes for a text label. Focus indicators use a strong blue outline. All navigation is available by keyboard, and closing the mobile menu with Escape returns focus to its trigger.

Controls may use 140 to 220ms colour or state transitions. Content remains visible without scroll animation. Respect prefers-reduced-motion. No pulsing dots, marquees, parallax, bounce effects or image zoom on hover.

## Content boundaries

Do not invent customer results, savings, testimonials, certifications or production claims. Preserve official employment titles while keeping the freelance offer precise. A component library or implementation of an existing design system does not imply an offer of visual design.

Avoid exposing internal implementation states, archived research, old RFQ terminology or debugging labels in the customer journey.

## Belegübergabe pilot

The German service leaf helps an agency owner decide whether a duplicate or missing document handoff justifies a small technical pilot. The object of the page is one document receipt, not an AI dashboard. Make the three packages easy to compare by task and scope: a standard setup, a cross-system workflow or a connected process. Keep pricing clear, with extensive support and licences separate.

Considered a text ledger, a feature matrix, and three pricing cards. The cards let the buyer compare scope at a glance and stack cleanly on narrow screens. The earlier [shadcn/ui Card](https://ui.shadcn.com/docs/components/base/card) anatomy was a reference, not a dependency. The Angular version keeps that local list structure, with stock Menz actions and a real scope badge. No React, Tailwind or registry scripts. Only Workflow is visually emphasized and labelled by its actual scope, not implied sales popularity. Keep the 503 example in a separate short test ledger and move caveats into native disclosures.

Reuse the existing keyboard-accessible contact dialog, keep the same form destination, and never ask for invoices, credentials or customer data. Test the contact flow with a local intercepted response only; no real delivery from a preview.

## Angular-native UI decisions

Start with a buyer's task: navigate to an appropriate service, compare what is included and ask about that scope. A scope comparison needs cards; a service catalogue needs linked entries; a process needs a sequence. Do not solve all three with a card grid. We rejected both a dashboard-like skin and uniform promotional tiles in favor of a concise service directory and a dedicated comparison. Prices, promises and project evidence come only from the registered content.

Use the actual Angular 21 **Menz UI Foundations** `MzButton` for actions and `MzBadge` for compact factual metadata. The two MIT source components are pinned, with license and origin in `shared/menz-ui/`; the stock `tokens.css` and its built-in light theme supply their colors, type, spacing, focus and reduced-motion behavior. No local button or badge theme. Do not render ordinary navigation and prose links as filled buttons. Pricing cards are local semantic lists using Menz actions and badge; Menz does not provide a Card. The contact dialog's focus containment is behavioral, not a second visual theme.

- Service entries and ordered handoffs share a ruled ledger. Keep title, existing index (only once) and explanation together. Reading sections place heading and copy in adjacent desktop columns and in source order on phones.
- The homepage diagram uses a native ordered sequence, not a display of invented progress. FAQ items stay native disclosures and the mobile section picker stays a native select. Preserve headings, landmarks, anchor destinations and native form controls.
- Align role, single price, scope and contact across neighboring pricing cards. Use one scope badge, no popularity or urgency claims. A single existing border treatment marks the two-tool scope, not a recommendation for every customer.
- Do not send customer details to a real endpoint during UI review. Check opening, recovering and repeating tasks, narrow widths, keyboard and reduced motion. A static render cannot establish successful delivery.
