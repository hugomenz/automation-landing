# Design system: Hugo Martin

## Position and visual idea

Hugo Martin provides independent software engineering in Stuttgart and remotely. The site starts with the work a business wants to make easier, then shows the corresponding service. The four entry points are process automation, AI agents and MCP, Angular web applications, and AI-assisted development.

The homepage pairs the first project enquiry with a real screenshot from the Industrial Automation Lab. The project section identifies both the lab and Menz UI as independent projects and links to the demos and source code. Describe synthetic data and approval boundaries where they apply.

The service pages have different routes into the material. Process automation shows a worked handover between tools. The AI agent page explains access and human decisions before introducing GitHub Copilot. Angular leads with a component demo and explains how existing design rules become usable code. Keep the offer about technical implementation and preserve existing service URLs.

## Colour and typography

Use the shared tokens in `apps/landing/src/styles.css`.

- Use off-white `#f7f8f5` for the main canvas, white for form controls and service listings, and pale blue `#eef3f5` for project evidence and profile sections.
- Headings and text use the ink colours. Links and focus use blue `#245b82`. Use navy `#163a56` for primary actions.
- The warm Canary Islands tint `#f6f0db` marks the project enquiry at the end of a page. Use neutral rules for structure and the stronger control border for inputs.
- Reserve error and success colours for actual form outcomes. Use flat surfaces and visible text labels.
- IBM Plex Sans and IBM Plex Mono are bundled as Latin WOFF2 files with their OFL licences. Sans is the reading face. Mono is for brief workflow stages and language labels.

## Layout and navigation

Use a 1,200 px container including responsive gutters. Keep the introduction and main action visible before any long process explanation. Use ruled rows for service comparisons, a native disclosure for FAQs and a short in-flow index on longer service pages.

Use the original M at `/hugo-martin-m.svg`, with its white letter and cyan dot on navy. The header links to the service overview, independent projects, about and contact. Language links use the registered page pair. On German-only pages label the fallback as the English home.

The contact routes contain the same form as the service dialogs. They let visitors choose a topic. Contextual links use a modal dialog and also have a crawlable contact-page destination. Preserve the legacy routes, form payload and existing language pairs.

## LinkedIn banners

The LinkedIn covers use a navy background, the clean M from the supplied `ChatGPT Image 15 jul 2026, 19_26_29.png` reference and subtle blue and yellow waves. Preserve the white M, its short right stem and separate cyan dot. This treatment is limited to the banner artwork; the website interface remains light.

Both PNG sources are 2172 × 724 pixels and are stored without resizing or pixel edits. Use a centred 4:1 crop for `linkedin-profile-banner.png` and a centred 6:1 crop for `linkedin-company-banner.png`. The `linkedin_banner.png` compatibility alias matches the company cover. Keep the left area clear for LinkedIn's portrait or company logo.

Both banners use `KI-Agenten & Prozessautomatisierung` as the service line and `MCP- & API-Integration · Individuelle Anwendungen` as the supporting line. Angular and GitHub Copilot belong in the detailed offer. Keep `Hugo Martin` and `hugomenz.de`. Do not add RFQ claims, UX/UI services, credentials or a second wordmark. The auxiliary `/brand-assets.html` download page previews the intended crops and stays outside the navigation and sitemap with `noindex`.

The current website social preview uses the native vector source `og-services.svg`, exported as `og-ai-services.png`. Keep the light website treatment, the original M and the same service hierarchy. `og-services.png` remains a compatibility copy. Raster LinkedIn banners are managed separately and must not be silently overwritten by social-preview exports.

## Components

- Use screenshots from the actual project demos. Export responsive WebP files with intrinsic dimensions. Load the featured screenshot with high priority and defer those lower on the page.
- Keep process examples short. Present distinct inputs, checks and outcomes in order.
- Keep navigation and primary controls at least 44 CSS px high where the layout permits. Underline text links and keep a visible focus indicator.
- Use a native dialog for contextual contact forms. Keep the draft when the dialog closes. Provide linked error summaries, field errors, a persistent delivery result and a LinkedIn alternative.

## Accessibility and motion

Test keyboard navigation, dialog dismissal and focus return, validation and the narrow layout. Use native controls and semantics before adding ARIA. Make sure the sticky header clears anchor targets and the form stays usable when validation adds content.

Use brief colour transitions and respect reduced motion. Keep meaningful content visible without animation.

## Content boundaries

Do not invent customer results, savings, testimonials, certifications or production claims. Preserve official employment titles while keeping the freelance offer precise. A component library or implementation of an existing design system does not imply an offer of visual design.

Avoid exposing internal implementation states, archived research, old RFQ terminology or debugging labels in the customer journey.
