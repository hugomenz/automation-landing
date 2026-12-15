# One record after double click · review branch

DE: `/faelle/qa-einmal-speichern/` · EN: `/en/cases/qa-single-submit/`.

The interaction is a fictional browser fixture. It does not send an enquiry or run Playwright for visitors. The Playwright test under `apps/landing/e2e/qa-demo.spec.ts` runs against local Angular and captures desktop/mobile views. This is separate from the public Storybook tests in `hugomenz/menz-design-system`. No measured code coverage, load testing, customer outcome or production QA claim is implied.

Run in `apps/landing`: `npm ci`, `npm test`, `npm run build`, `npm run verify:prerender`, `npm run test:qa`. The QA run uses an installed Chrome browser and localhost only. Review screenshots are saved under `review-evidence/qa-demo/`.
