# Hugo Martin

Source for [hugomenz.de](https://www.hugomenz.de/), the personal services website of Hugo Martin.

The site presents process automation, application development and automated software testing. Visitors can open the tested examples directly from the navigation. The About section links to Hugo's Angular work, Menz UI and workshop records.

Projects start with a specific problem and an agreed scope. The website presents an individual, part-time service offering and factual professional experience.

## Project structure

| Path | Purpose |
|---|---|
| `apps/landing/` | Angular 21 website, prerendered and deployed to GitHub Pages |
| `DESIGN.md` | Current visual identity and UI rules |
| `examples/mcp/` | Three local MCP servers with synthetic datasets and stdio integration tests |
| `brain/` | Historical research and business validation |
| `docs/` | Technical notes and historical reference material |

Current public positioning is defined by the typed content registry in `apps/landing/src/app/content/`. Historical research keeps its original context.

## Architecture

- Angular 21.2.17, standalone components, signals, OnPush and zoneless change detection.
- Angular Router with routes derived from the typed page registry.
- Static prerendering with `@angular/ssr` and `outputMode: "static"`.
- German and English home, service, about and contact pages.
- A concise service overview at `/leistungen/` and `/en/services/`, suitable for LinkedIn media links.
- German local pages for Stuttgart and n8n.
- Shared metadata, canonical URLs, reciprocal language links and structured data.
- Existing contact delivery, validation, feedback and rate limits.
- Legacy product URLs redirect to current service pages. The redirect map is in `src/app/legacy-redirects.json`.

The production output is `apps/landing/dist/landing/browser`.

## Development and validation

Use Node.js 22 and run commands from the app directory:

```bash
cd apps/landing
npm ci
npm test
npm run build
npm run verify:prerender
```

For local development:

```bash
npm start -- --host 127.0.0.1 --port 4301
```

GitHub Actions runs tests, the production build and prerender checks before deploying the main branch to GitHub Pages.

## WEB83 legal notices (HOLD for merge and deployment)

After `npm ci` in `apps/landing`, run `npm run build:legal-local`. Serve only `dist/legal-local/browser` on loopback, for example with `python -m http.server 4310 --bind 127.0.0.1 --directory dist/legal-local/browser`. Open [the local contact page](http://127.0.0.1:4310/kontakt/) and follow Datenschutz. The sample opens in a new tab, leaving the draft intact.

- German routes are `/impressum/` and `/datenschutz/`. English routes are `/en/legal/` and `/en/privacy/`.
- Only the local build substitutes synthetic fixtures and an empty contact destination. It prerenders the notices with `noindex,nofollow` and leaves the public sitemap alone. Never upload this directory or request a hosted preview.
- Both ordinary builds use `src/app/legal/legal.config.ts`. Its null value excludes all four routes, footer links and form links. No environment variable or URL enables them. The production verifier also rejects local notice routes, links to them in HTML or the sitemap, and legal fixture markers in HTML or JavaScript.
- To reproduce the browser check, set `NODE_PATH` to a directory containing `playwright-core@1.62.1` and `CHROME_BIN` to a Chromium executable as in Landing CI. Run `node scripts/browser-legal.cjs`. It serves the local build temporarily, allows only local GET requests and writes screenshots in a private temporary directory. It tries valid synthetic submissions in both forms with fetch intercepted and checks that the disabled destination stops each attempt before any request. Keep those files out of the repository.

### Evidence and release checklist

- [x] The current sitemap has 133 public pages without these notices. The deployment workflow targets GitHub Pages. Fonts are served locally.
- [x] The form requires a name, email and a 20 to 1,000 character message. Phone is optional. The payload includes source, context, optional variant and page URL with selected fragments and no query. Its configured destination is a Make EU endpoint. No submission or downstream record was inspected.
- [x] Drafts use memory. The rate limiter reads session storage and records a count and timestamps after success. No new storage or consent control is introduced.
- [ ] Verify the provider, publishable establishment address, business email and direct contact. Check any applicable representation, legal form, register, regulatory and business identifier requirements under [§ 5 DDG](https://www.gesetze-im-internet.de/ddg/__5.html). Keep private documents and personal identifiers outside this repository.
- [ ] Confirm controller and DPO where applicable, each purpose, lawful basis and interests, required fields and consequences, recipients, transfers and safeguards, rights, withdrawal, complaints and any automated decisions under [GDPR Article 13](https://eur-lex.europa.eu/eli/reg/2016/679/oj/deu/pdf#page=40).
- [ ] Verify actual hosting and logs, current processing destinations, roles, processor contracts, subprocessors, access, retention and deletion for each stage including backups. The endpoint region alone cannot establish residency.
- [ ] Review storage and device access under [§ 25 TDDDG](https://www.gesetze-im-internet.de/ttdsg/__25.html). Determine which activities need consent before enabling them.
- [ ] Obtain explicit owner authorization and legal review of both translations. A separate reviewed change must supply approved public copy, revise the hold checks, set indexing and sitemap policy and verify all four published targets before release. This sample offers no legal assessment.

## Pull request previews

Add the `deploy-preview` label to an open PR targeting `main`. Landing CI builds its head commit and the preview workflow posts a link in the PR. New commits cancel superseded builds and update that same URL and comment after a successful deployment. Remove the label or close the PR to delete the preview. Ordinary PRs still run unit tests. The build step runs for labeled PRs, pushes to `main`, and manual CI runs.

### One-time setup

1. Set up a Cloudflare Workers account with a [`workers.dev` subdomain](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/). Each preview uses a separate static-only Worker, for example `automation-landing-preview-pr-123.<subdomain>.workers.dev`.
2. In this repository, create the `preview-hosting` environment under **Settings → Environments**. Limit deployments to the `main` branch. Add `CLOUDFLARE_ACCOUNT_ID` as an environment variable and `CLOUDFLARE_API_TOKEN` as an environment secret. Scope the token to this Cloudflare account with [Workers deployment permissions](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/#1-authentication).
3. Create the repository label if it is missing.

   ```bash
   gh label create deploy-preview --repo hugomenz/automation-landing --color 1d76db --description "Build and publish a temporary PR preview"
   ```

The publisher starts once its workflow is on `main`. For the first check, label a test PR, open the link in the PR comment, push a commit and verify the same link and comment update. Remove the label and check that the preview is gone. GitHub's existing approval settings apply to builds from forks. The publisher uses the prerendered artifact as static files and runs with credentials scoped to the `preview-hosting` environment.

If GitHub skips a cleanup event, run **Landing PR previews** from `main` with the PR number. It checks the current state and removes a preview only after the PR closes or loses its `deploy-preview` label.

Preview URLs are public and carry a `noindex` response header. Live contact delivery is disabled on these URLs. Production continues to use the GitHub Pages workflow.

## Service overview and social previews

The canonical overview pages are `/leistungen/` and `/en/services/`. They summarize the current offer without presenting examples as completed client projects. Existing detailed service URLs remain stable, including `/leistungen/github-copilot/` and `/en/github-copilot/`, which now cover AI agents, MCP and developer workflows.

All current pages reference `/og-ai-services.png` for Open Graph and Twitter previews. Its vector source is `apps/landing/public/og-services.svg`. The previous `/og-services.png` path remains a matching compatibility copy. The new page and image URLs give replacement LinkedIn media a distinct source; an old uploaded LinkedIn image must still be replaced in LinkedIn.

Before using the overview as a public media link, deploy the current commit and verify that both overview pages and the new PNG return successfully. The standard build and prerender checks include the overview routes, canonical URLs, language alternates and image path.

## Identity

The public name is **Hugo Martin**. The design keeps IBM Plex typography and the site's technical layout, using off-white, restrained blue and small warm yellow accents inspired by the Canary Islands. See `DESIGN.md` for tokens and accessibility rules.
