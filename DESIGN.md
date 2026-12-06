# Design system: Hugo Martin

## Position and visual idea

The website presents Hugo Martin’s independent work in Stuttgart. Visitors can choose process automation, Angular development, AI agents with MCP, or GitHub Copilot directly from the German and English home pages. A separate service page explains invoice handoff and its prices.

## Colour tokens

Use the original M as the colour reference. The header uses its navy `#07111f` and near-white `#f7fbff`. Its cyan `#43d9f5` marks navigation states on navy. Content uses white surfaces, navy text and a darker blue for readable links and focus on white. Keep error text distinct. Scope the public palette to the prerendered themed body in `apps/landing/src/styles.css`. Components inherit those tokens on the first paint.

## Typography and layout

Use IBM Plex Sans for headings and body text. Reserve mono for short technical values. Page titles range from 1.65rem to 2.25rem and describe the page in a few words. Keep body text at 1rem or larger. The home pairs a short introduction with direct links to four services. On small screens the introduction comes first. The profile photo sits next to the heading at 3.5rem on phones and 4.5rem on larger screens.

## Identity and navigation

- Use the original M mark at `/hugo-martin-m.svg` and the visible name Hugo Martin. The earlier asset URLs remain available.
- The header links to services, AI agents, automation, web apps, the profile and contact. The primary action opens a general inquiry. Language links lead to the registered alternate or explicitly identify the English home on German-only pages.
- Preserve the services directories at `/leistungen/` and `/en/services/`, detailed URLs, keyboard navigation and deep links.

## LinkedIn banners

The LinkedIn covers use a navy background, the clean M from the supplied `ChatGPT Image 15 jul 2026, 19_26_29.png` reference and subtle blue and yellow waves. Preserve the white M, its short right stem and separate cyan dot. This treatment is limited to the banner artwork; the website interface remains light.

Both PNG sources are 2172 × 724 pixels and are stored without resizing or pixel edits. Use a centred 4:1 crop for `linkedin-profile-banner.png` and a centred 6:1 crop for `linkedin-company-banner.png`. The `linkedin_banner.png` compatibility alias matches the company cover. Keep the left area clear for LinkedIn's portrait or company logo.

Both banners use `KI-Agenten & Prozessautomatisierung` as the service line and `MCP- & API-Integration · Individuelle Anwendungen` as the supporting line. Angular and GitHub Copilot belong in the detailed offer. Keep `Hugo Martin` and `hugomenz.de`. Do not add RFQ claims, UX/UI services, credentials or a second wordmark. The auxiliary `/brand-assets.html` download page previews the intended crops and stays outside the navigation and sitemap with `noindex`.

The current website social preview uses the native vector source `og-services.svg`, exported as `og-ai-services.png`. Keep the light website treatment, the original M and the same service hierarchy. `og-services.png` remains a compatibility copy. Raster LinkedIn banners are managed separately and must not be silently overwritten by social-preview exports.

## Components and accessibility

- The service directory uses a linked title and one sentence per service. Use numbers only for an ordered sequence.
- The German invoice page shows three net prices and scopes. Its example uses ordinary prose, with a native disclosure for the technical details. Keep customer examples identifiable in their text.
- The existing Menz buttons retain native semantics and a minimum 44px touch height. Keyboard focus is visible on light and dark surfaces. Escape returns focus to the control that opened a menu or dialog.
- FAQ items use native details and summary. The section index opens on request next to the breadcrumbs or home service list. Respect reduced motion and font scaling.

## Content boundaries

Do not invent customer results, savings, testimonials, certifications or production claims. Preserve official employment titles while keeping the freelance offer precise. A component library or implementation of an existing design system does not imply an offer of visual design.

Avoid exposing internal implementation states, archived research, old RFQ terminology or debugging labels in the customer journey.

## Package inquiries

The selected package appears in the shared contact dialog and its existing message field. The payload limit is 1,000 characters. Generic inquiries start with a clean message. Use intercepted responses when testing the contact flow.
