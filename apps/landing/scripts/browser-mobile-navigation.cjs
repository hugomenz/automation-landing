// Historical Edge evidence remains pinned to the original commit on the Angular page.
// Keep the original CLI entry point; the current matrix includes home, accounting,
// catalogue and original viewer keyboard navigation, plus safe contact checks.
if(!process.env.FONT_CACHE && process.env.QA_FONT_CACHE)process.env.FONT_CACHE=process.env.QA_FONT_CACHE;
require('./browser-audit-v2.cjs');
