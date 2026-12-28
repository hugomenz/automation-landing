# Can a single warehouse ship the order?

Extend the [site design](../../../DESIGN.md) for the German and English bundle stock case. A dispatch lead arriving from the orders filter should be able to explain why the same four cups and two pots can yield different shipping decisions.

## Reading order

A report-first view hides the distinction inside small English labels. A warehouse calculator would need stock inputs and a different data contract. Use the existing Angular workflow detail with a short, static sequence for K05, then compare K01, K02 and K05 in selectable text. Give the complete twelve-case report one caption and one enlargement control. The report compares CLI and SQLite results. It contains synthetic data and shows no shop account or customer.

## Visual and interaction rules

Reuse the site's IBM Plex hierarchy, thin rules, navy text, light surfaces, yellow accent, focus styles and compact catalogue rows. Keep labels short and allow the diagram to stack on narrow screens. The original image can be enlarged and dismissed with Escape. The surrounding text carries the findings if it fails to load. Use native section links, locale switching and existing contact validation and recovery. Preserve reduced motion. No new dependencies, controls, tokens or animations.

Keep the decision with dispatch. The contact prompt asks for fictional quantities and excludes credentials. The page makes no claims about a live store, reservations or shipping costs.
