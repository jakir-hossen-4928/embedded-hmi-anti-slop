# Layout and art direction

Use size and position to establish scan order. Put system status at the top, the three decision-making readings in the first task area, and the next action adjacent to the equipment it affects. Keep the alarm and Stop in stable locations across tabs. Confirm the operator can distinguish the primary equipment and find the main action from a screenshot.

Use a 4px spacing scale. Start with 4px between a value and unit, 8px between related fields or neighboring touch targets, and 16px between equipment groups. Align labels, numeric columns and units on shared lines. A flat 1px divider can separate equipment without making every value a card.

Use dense equipment rows when the operator compares several pumps or reviews alarms. Use open space around a small number of consequential actions, especially at arm's length or with gloves. Give width to the area that needs it. A process/control split near 72/28 works only when the controls and their state labels fit.

Budget height in the smallest viewport for the header, the tallest alarm and command messages, and full-size controls before assigning the rest to the process and trends. Keep the alarm strip and navigation fixed in the shell. At wide sizes, expand useful work panes to the panel edges. Keep application width unconstrained so the shell meets both viewport sides.

Scope starter grid-area rules to their owning shell. In the browser, verify the header, work area, alarm and navigation each span the viewport, and check that the Stop target does not overlap the alarm strip in pending, blocked or timeout states.

| Screen | Composition |
| --- | --- |
| Compact, such as 480×320 | Reflow the screen into one task zone per view. For a station with process, controls, trends and alarms, provide those four tabs. On each tab verify the link state, highest-priority alarm and applicable Stop remain visible and unobstructed. |
| Panel, such as 800×480 | Put process and controls side by side if both fit. Give the highest-priority alarm a stable row sized to fit its text and targets. |
| Wide, such as 1280×800 | Use the extra space for relevant process context or a second equipment group. Keep type sizes stable at the same viewing distance. |
| Portrait or remote | Stack by task priority. For remote monitoring, allow document scroll if needed, honor safe-area insets and add confirmation for remote control actions. |

Fit content at supported dimensions before locking a page shell. Avoid hiding overflow to pass viewport tests. Use `minmax(0, 1fr)` and `min-width: 0` on grid tracks and children where appropriate. Scroll within long lists on fixed panels. Use logical CSS properties for RTL. Preserve the direction of process flow and trends unless equipment conventions call for a change. Size targets for the actual input, including gloves, independently of width.

**Good.** A mimic diagram puts level on the tank and pressure and flow at their instrument taps. Aligned trends sit beneath the diagram, commands stay beside the affected equipment, and the alarm and navigation have dedicated bottom rows.

**Bad.** Six equally sized cards each get a title, icon and metric. The operator has to scan all six to associate a pressure reading with its pump and locate Stop.

## Visual references

Use the [reference HTML](../assets/reference.html) for the visual standard. These live simulation captures show how the same equipment, command pane, alarm and navigation fit two viewport sizes.

At 480×320 each tab has one work zone. The link, alarm strip and Stop remain visible in [Process](images/pump-480x320.png), [Controls](images/pump-480x320-controls.png), [Trends](images/pump-480x320-trends.png) and [Alarms](images/pump-480x320-alarms.png).

| Standard panel | Wide panel |
| --- | --- |
| ![800×480 process mimic, trends and persistent controls](images/pump-800x480.png) | ![1280×600 edge-to-edge operator station](images/pump-1280x600.png) |
