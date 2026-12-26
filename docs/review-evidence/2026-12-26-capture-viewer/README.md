# Evidence viewer and editorial screenshots

The shared native dialog opens the screenshot in the same page. Its fit mode preserves aspect ratio, 100% displays the original asset pixels, and keyboard focus returns to the image button on dismissal. No raw image navigation link remains on editorial pages. The compact announcement/index remains unchanged except for its image button; the five article bodies now show sources inline in context.

| Article | Inline evidence (incl. Make hero) |
|---|---|
| Make order review | 4 existing genuine Make images: canvas, node detail, Data Store readback, duplicate output |
| n8n retry repair | 4 existing rendered extracts from the local n8n/SQLite execution record; not editor screenshots |
| WISO | 1 verified original ledger screenshot from the manual demo; not a separate payment status screenshot |
| XRechnung | 2 captures of unmodified genuine KoSIT HTML report output, clipped to conformance and result sections (no local file path or other report metadata) |
| Dolibarr | 2 existing UI images: draft order and order list |

KoSIT source files: `04-payable-mismatch-report.html` and `11-one-euro-prepaid-report.html`, produced by the archived local KoSIT Validator 1.6.3 runs covered in the article. Native report screenshots at 1x, 870×395 and 870×70, not recreated HTML. SHA-256: `003de19a26b8106f650e84a0f990dc1b58bab1f27f814df2135b72bc5bd5d9e8` and `ac1904b82e2ba9fa87b6ac170b8efe126ecd7eea5e12a6a913bd9e292c9f1a94`. Existing proof files remain byte-identical.

Run `npm test`, `npm run build`, `npm run verify:prerender` in `apps/landing`. Run `scripts/browser-capture-viewer.cjs` with Playwright and Chromium (set `CHROME_BIN`, `NODE_PATH` if needed). The script tests 5 articles × 2 widths × 2 locales, all image buttons, keyboard focus trap, 100% pixel dimensions, Escape/X/backdrop, unchanged URLs and no horizontal page overflow. It writes full-page screenshots and zoom screenshots. No network calls outside the local prerender server. No source systems were changed for this publication work.
