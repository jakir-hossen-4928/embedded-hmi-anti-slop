# Layout and art direction

Use size and position to establish scan order. Put the operator's decision in the first task area and place each action near what it affects.

Every part of a diagram must identify equipment, encode its state or show a meaningful connection. Remove remaining marks. For numeric limits, put the reading and threshold on the same scale and label both.

| Screen purpose | Leading work area |
| --- | --- |
| Process | A flow mimic linking equipment. Put tags and readings at their source. |
| Single device | The device's operating state, pose, or diagnostic signals. Add a drawing only if it helps locate a reading or interpret motion. |
| Fleet or list | A sortable equipment list showing identity and the most important exceptions. Put selected-unit details beside or below the list. |
| Settings | A task-grouped form showing current values, units and valid ranges. Put save and validation feedback with the form. |

Use a 4px spacing scale. Start with 4px between a value and unit, 8px between related fields or neighboring touch targets, and 16px between equipment groups. Align labels, numeric columns and units on shared lines. A flat 1px divider can separate equipment without making every value a card.

Use dense equipment rows when the operator compares several pumps or reviews alarms. Use open space around a small number of consequential actions, especially at arm's length or with gloves. Give width to the area that needs it. A process/control split near 72/28 works only when the controls and their state labels fit.

Budget height for persistent status, the tallest messages, and full-size controls before sizing work panes. Keep existing navigation in a stable location. Scope starter grid-area rules to their owning shell.

In the browser, test each view at every target size. Check that each persistent region stays within the viewport without overlap, including during the longest message. Verify keyboard focus and touch target sizes. Check 200% zoom for remote web views.

| Screen | Composition |
| --- | --- |
| Compact, such as 480×320 | Fit one task zone per view. Use tabs only when multiple peer zones need separate views. |
| Panel, such as 800×480 | Put related zones side by side when useful and both fit. |
| Wide, such as 1280×600 | Use room for context or a second relevant group while retaining the same type scale. |
| Portrait or remote | Stack by task priority. For remote monitoring, allow document scroll if needed, honor safe-area insets and add confirmation for remote control actions. |

Fit content at supported dimensions before locking a page shell. Avoid hiding overflow to pass viewport tests. Use `minmax(0, 1fr)` and `min-width: 0` on grid tracks and children where appropriate. Scroll within long lists on fixed panels. Use logical CSS properties for RTL. Preserve the direction of process flow and trends unless equipment conventions call for a change. Size targets for the actual input, including gloves, independently of width.

**Good.** A mimic diagram puts level on the tank and pressure and flow at their instrument taps. Aligned trends sit beneath the diagram, commands stay beside the affected equipment, and the alarm and navigation have dedicated bottom rows.

**Bad.** Six equally sized cards each get a title, icon and metric. The operator has to scan all six to associate a pressure reading with its pump and locate Stop.

## Visual references

The [pump reference](../assets/reference.html) shows a process mimic, trends and a faceplate. The [drone telemetry example](../assets/drone-telemetry.html) leads with flight state and a narrow telemetry table. Both use the same flat visual language.

At 480×320 each tab has one work zone. The link, alarm strip and Stop remain visible in [Process](images/pump-480x320.png), [Controls](images/pump-480x320-controls.png), [Trends](images/pump-480x320-trends.png) and [Alarms](images/pump-480x320-alarms.png).

| Standard panel | Wide panel |
| --- | --- |
| ![800×480 process mimic, trends and persistent controls](images/pump-800x480.png) | ![1280×600 edge-to-edge operator station](images/pump-1280x600.png) |
