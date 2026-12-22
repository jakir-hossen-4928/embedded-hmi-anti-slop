# Anti-slop review

| Pattern | Replace it with |
| --- | --- |
| Gradients and mesh backgrounds | Flat canvas and panel fills that keep readouts easy to compare. |
| Glow | A clear outline or a priority symbol with readable text. |
| Glass or backdrop blur | Opaque surfaces with a quiet divider. |
| Shadows | A 1px border or aligned spacing between groups. |
| Identical card grids | Group rows by equipment and give the most important area more space. |
| Big-number hero stats | A reading sized for its task, next to its unit, state and related controls. |
| Decorative icons | Plain text. Use a simple symbol only when it carries meaning, such as alarm priority. |
| Pills everywhere | Flat labeled states and consistent rectangular controls. |
| Colored side stripes | A semantic label and distinct priority shape inside the alarm row. |
| Emoji as icons | Plain text or a consistent labeled symbol set. |
| Greetings | Open on the task and anchor the page with the station or equipment name. |
| Filler text | Use status, cause or a recovery action. Remove copy with no operator purpose. |
| Fake charts | Plot timestamped samples, label simulated data or use an honest empty state. |
| Shimmer, bounce and spring motion | A static loading placeholder or a state transition of 150 ms or less. Disable nonessential motion when reduced motion is requested. |

**Good.** Open on “Pump station” with aligned readings, Actual and Requested states, and the latest active alarm. Omit a trend when history is unavailable.

**Bad.** Open on “Welcome back” over a frosted hero with a huge flow KPI and a decorative sparkline. The page delays diagnosis and implies history that does not exist.

## What the text scan sees

The Python scanner flags explicit source markers such as CSS effects, utility classes, selected pill and stripe styles, remote runtime assets and literal emoji or greeting copy in markup. It may flag defensible uses of the same syntax and cannot interpret dynamic classes, assembled strings, visual hierarchy, filler or the provenance of chart data. The browser review makes those judgments from the rendered screen and source.

The fixture pair in `tests/fixtures/` demonstrates flagged markup and permitted syntax, including an external documentation link. The scanner exits 0 for no findings and 1 for findings or invalid input.
