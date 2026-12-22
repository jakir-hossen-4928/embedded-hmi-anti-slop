# Color

Choose a dark theme for dim rooms or a light theme for bright rooms. Use neutral colors for normal reading, running and idle states. Reserve red for critical conditions, amber for warnings and blue for confirmed energized equipment when that distinction matters to the operator. Pair critical red with the word CRITICAL and a triangle. Pair warning amber with WARN and a diamond. The label and shape must remain understandable in grayscale.

Define tokens centrally. Use the same semantic tokens on every screen and measure actual text/background pairs at 4.5:1 or higher, including muted labels and disabled or stale text. Use the border token for rules and separators, and check the contrast of focus and control outlines separately. Preserve neutral canvas and surfaces in alarm areas so the exceptions stay legible.

| Token | Dark | Light |
| --- | --- | --- |
| canvas | `#0F1115` | `#E5E7EB` |
| surface | `#161920` | `#F3F4F6` |
| border | `#2A2F3A` | `#9CA3AF` |
| label | `#94A3B8` | `#475569` |
| value | `#F1F5F9` | `#111827` |
| critical | `#FF6B6B` | `#B91C1C` |
| warning | `#F59E0B` | `#92400E` |
| energized | `#38BDF8` | `#075985` |

**Good.** Show a neutral Running label and reserve amber, a diamond and WARN for Low inlet pressure. The warning remains recognizable in grayscale and draws attention when color is available.

**Bad.** Paint every healthy pump green and every status card a different hue. A marginal condition must compete with normal activity, and hue alone cannot distinguish priority.

[Grayscale pump station capture](images/pump-critical-grayscale.png) shows the critical triangle and label at 480×320 with color removed.
