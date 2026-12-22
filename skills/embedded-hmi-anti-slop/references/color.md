# Color

Default to light gray and use dark only for a documented dim operating room. Use neutral colors for normal reading, running and idle states. Reserve red for critical conditions, amber for warnings and blue for confirmed energized equipment when that distinction matters to the operator. Pair critical red with the word CRITICAL and a triangle. Pair warning amber with WARN and a diamond. The label and shape must remain understandable in grayscale.

Define tokens centrally. Use the same semantic tokens on every screen and measure actual text/background pairs at 4.5:1 or higher, including muted labels and disabled or stale text. Use the border token for rules and separators, and check the contrast of focus and control outlines separately. Preserve neutral canvas and surfaces in alarm areas so the exceptions stay legible.

| Token | Light (default) | Dark (dim rooms) |
| --- | --- | --- |
| canvas | `#D6D9DC` | `#0F1115` |
| surface | `#ECEEF0` | `#161920` |
| chrome | `#C4C9CD` | `#20252D` |
| plot | `#CDD1D5` | `#1B2028` |
| border | `#8D949B` | `#2A2F3A` |
| label | `#3D444C` | `#94A3B8` |
| value | `#15181C` | `#F1F5F9` |
| outline | `#454C54` | `#9BA7B8` |
| critical | `#8F1B1B` | `#FF6B6B` |
| warning | `#684400` | `#F59E0B` |
| energized | `#075985` | `#38BDF8` |
| warning-fill / on-warning | `#F2A900` / `#15181C` | `#F59E0B` / `#0F1115` |
| critical-fill / on-critical | `#8F1B1B` / `#ECEEF0` | `#EF4444` / `#0F1115` |

Use filled highlights only around an alarm label or a reading in alarm. When a reading sits over an equipment fill, check contrast against both equipment fill states or give the reading its own tested background.

**Good.** Show a neutral Running label and reserve amber, a diamond and WARN for Low inlet pressure. The warning remains recognizable in grayscale and draws attention when color is available.

**Bad.** Paint every healthy pump green and every status card a different hue. A marginal condition must compete with normal activity, and hue alone cannot distinguish priority.

[Grayscale pump station capture](images/pump-critical-grayscale.png) shows the critical triangle and label with color removed.
