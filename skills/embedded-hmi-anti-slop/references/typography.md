# Typography and readouts

Use one locally available family with regular and semibold weights and tabular digits. For web, start with a system family or a local font already bundled. Pick fixed sizes based on the display and viewing distance. A useful starting scale is 14/16/20/24px, implemented in rem for web. Use 14 for secondary labels, 16 for operations, 20 for equipment identity or critical readings and 24 only where a reading needs additional priority. Keep the chosen scale when the same display rotates. Rearrange content instead of scaling text with viewport width.

Set `font-variant-numeric: tabular-nums`. Right-align the numbers on a shared grid and reserve sufficient width for the largest signed value at the chosen precision. Give each reading an explicit unit and reserve the same column width as data changes. Size labels and containers for the longest expected strings, including localized text. Check with values such as −123.4 and 0.0, both before and after a stale transition.

Check diagram text at its rendered size. A scalable diagram shrinks its labels too. If the smallest target makes essential labels unreadable at the operator's viewing distance, reflow the diagram or attach the labels with native text at the chosen type scale.

**Good.** Right-align 83.2 and −12.4 with one decimal in a fixed-width column and put kPa in an adjacent column. Values can update without shifting adjacent controls.

**Bad.** Mix a display face and monospace, hide the pressure unit in a tooltip, and use viewport-scaled type. Rapid updates move the reading and the operator cannot confirm the unit by touch.
