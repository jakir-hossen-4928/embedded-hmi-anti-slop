# Layout and art direction

Use size and position to establish scan order. Put system status at the top, the three decision-making readings in the first task area, and the next action adjacent to the equipment it affects. Keep the alarm and Stop in stable locations across tabs. Confirm the operator can distinguish the primary equipment and find the main action from a screenshot.

Use a 4px spacing scale. Start with 4px between a value and unit, 8px between related fields or neighboring touch targets, and 16px between equipment groups. Align labels, numeric columns and units on shared lines. A flat 1px divider can separate equipment without making every value a card.

Use dense equipment rows when the operator compares several pumps or reviews alarms. Use open space around a small number of consequential actions, especially at arm's length or with gloves. Give width to the area that needs it. A process/control split near 72/28 works only when the controls and their state labels fit.

Budget height in the smallest viewport for the header, the tallest expected alarm and command messages, and full-size controls before placing secondary content. At wider sizes, keep the active alarm within the equipment and controls scan path. If flexible space creates a large gap between them, move the alarm closer or use the space for operational context already available from the process.

| Screen | Composition |
| --- | --- |
| Compact, such as 480×320 | One task zone at a time when parallel zones cannot fit. If tabs are needed, keep the top status, top alarm and applicable Stop available outside the tabs. |
| Panel, such as 800×480 | Put process and controls side by side if both fit. Give the highest-priority alarm a stable row sized to fit its text and targets. |
| Wide, such as 1280×800 | Use the extra space for relevant process context or a second equipment group. Keep type sizes stable at the same viewing distance. |
| Portrait or remote | Stack by task priority. For remote monitoring, allow document scroll if needed, honor safe-area insets and add confirmation for remote control actions. |

Fit content at supported dimensions before locking a page shell. Avoid hiding overflow to pass viewport tests. Use `minmax(0, 1fr)` and `min-width: 0` on grid tracks and children where appropriate. Scroll within long lists on fixed panels. Use logical CSS properties for RTL. Preserve the direction of process flow and trends unless equipment conventions call for a change. Size targets for the actual input, including gloves, independently of width.

**Good.** A pump row aligns discharge pressure, flow and tank level as one equipment group. An adjacent command area shows the affected pump and leaves the alarm in a consistent bottom row. The scan order follows diagnosis and action.

**Bad.** Six equally sized cards each get a title, icon and metric. The operator has to scan all six to associate a pressure reading with its pump and locate Stop.

## Visual references

Compare the compact and wide examples to see what changes in placement while status and alarm priority remain visible. Use them as composition references and check actual viewing distance, scan order and touch targets for the new job. These are captures of a simulated pump station.

| Compact panel | Standard panel | Wide panel |
| --- | --- | --- |
| ![480×320 with stacked readings and controls](images/pump-480x320.png) | ![800×480 with process and controls side by side](images/pump-800x480.png) | ![1280×800 with the alarm beside the operating area](images/pump-1280x800.png) |
