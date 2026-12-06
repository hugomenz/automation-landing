# Menz UI Foundations: pinned source subset

`button.ts` and `badge.ts` are unmodified source from
[Hugo Martin’s Menz UI Foundations 0.1.0, revision dd5ec362](https://github.com/hugomenz/menz-design-system/tree/dd5ec3620d999033373de75de7007d404bbb18bf/projects/foundations/src/lib).
[License](LICENSE): MIT, © 2026 Hugo Martin. The package declares Angular core/common ^21.2.17.

The accompanying `tokens.css` is an unmodified copy from the [same revision](https://github.com/hugomenz/menz-design-system/blob/dd5ec3620d999033373de75de7007d404bbb18bf/projects/foundations/tokens.css).

The upstream package is not published to npm. Check in its two tiny standalone primitives so a clean build needs neither a git dependency nor a live registry for this package. The local barrel exports the same named types. On updates, compare each file against the immutable upstream permalink and copy over the licence too.

Import the stock CSS once from `src/styles.css`. The shipped `data-theme="light"` theme supplies the defaults for both components (including font, colors, focus ring, spacing and reduced motion); the site does not re-skin them. Ordinary inline links stay native. Icon-only controls can set tap-target dimensions and alignment; embedded text actions may fill their container. No card/dialog primitive exists in this snapshot: keep local semantic HTML and use the Angular CDK for behavior where justified.

The production asset `/licenses/menz-ui.txt` carries the same notice. Refresh both copies on an update.
