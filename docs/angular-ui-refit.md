# Angular UI refit: review guide

## Scope

This branch builds on the Belegübergabe draft (PR #14) and keeps Angular 21, existing page data, language pairs, routes, prices and contact contract. It does not publish or change the production audience. The three Belegübergabe package prices stay as agreed in that draft.

| Surface | Decision |
| --- | --- |
| 17 canonical DE/EN pages | Share one Angular renderer. Reuse component changes across home, services, details, about, Stuttgart, n8n, contacts and the German handoff page. |
| Buttons and badges | Reuse the MIT Menz UI Foundation primitives with the site's own tokens. |
| Contact dialog | Use Angular CDK for focus trapping; retain native form controls, Reactive Forms, submission contract and visible errors. |
| Navigation, breadcrumbs and FAQ | Keep standards-based HTML and actual links. Improve shared presentation and keyboard targeting without remaking a menu, links or disclosure as decorative widgets. |
| Pricing and process explanation | Keep structures that communicate scope, price and ownership. No fake customer proof, checkout or animation. |
| 14 legacy redirects and brand assets | Keep outputs and standalone brand utility intact. The Angular not-found view keeps noindex and uses the same actions. |

## QA and review

Run `npm test`, `npm run build` and `npm run verify:prerender` from `apps/landing`. Compare old/new generated HTML for canonical, hreflang, schema, titles and status labels. Smoke-test all content routes, and use the local preview without a live contact submission to check keyboard, form validation, focus restoration and narrow viewport. Browser checks do not imply a full WCAG certification. Document actual observations in the PR.
