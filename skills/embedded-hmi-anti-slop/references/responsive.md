# Responsive HMI

Responsive means rearranging for the screen and input, not shrinking.

| Class | Typical size | Layout |
|---|---|---|
| Compact | under 800x480 | One zone per tab. Bottom tabs. Status and top alarm always visible |
| Panel | 800x480 to 1279 wide | Primary and controls side by side. Alarm strip at bottom |
| Wide | 1280 and up | Left rail. More trend history or a second process area, not bigger text |
| Portrait | height > width | Stack primary, controls, alarms. Bottom tabs |

- Break where the content breaks. Use grid with minmax(0, 1fr), and min-width: 0 and min-height: 0 on children.
- Use container queries for reusable panels if the target browser supports them; check the embedded browser version first.
- Detect input with `@media (pointer: coarse)`, not screen width. Targets: 48px, 64px for gloves, 8px apart.
- Only an area with a long list (alarm log, settings) scrolls. The page never does.
- On phones used for remote monitoring, allow page scroll, respect safe-area insets, and treat control actions with extra confirmation.
- When space runs out, move secondary data to another tab. Never hide alarms, mode, link state or Stop.
- Use logical properties (margin-inline, padding-inline) if Arabic or other RTL text is possible. Keep trends and process flow direction unmirrored unless the client asks.
- Hold-to-run (jog): end on pointerup, pointercancel, lostpointercapture and blur. The device itself must also stop when repeat messages cease.
- Check each target size, plus 200% zoom for browser-based remote views.
