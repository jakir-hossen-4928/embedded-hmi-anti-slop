---
name: embedded-hmi-anti-slop
description: Design, build, review, or refine industrial and embedded operator screens for PLC, SCADA, IoT, robotics, machinery, kiosks and device telemetry. Use for touch panels and constrained devices, including web, LVGL, Qt and Flutter. Apply to operator tasks, alarms, controls and responsive HMI layout. Excludes marketing and ordinary business dashboards.
---

# Embedded HMI Anti-Slop

## Choose a mode

- **Build** implements and verifies an operator screen.
- **Audit** reports severity, file and line, operator impact, and a concrete fix. Leave the implementation alone.
- **Polish** fixes presentation and interaction details within the existing layout and behavior.
- **Distill** removes elements that do not help the operator decide or act. Preserve status, alarms, controls and labels that convey operational meaning.

## Establish the art direction before coding

State the operator and working conditions, the screen and input type, the three most important values with units, the main action and its preconditions. Sketch an ASCII layout that shows their placement, persistent status, the top alarm, and Stop where applicable. State what moves at the smallest supported size.

Find the display sizes, viewing distance, lighting, input, UI stack, data sources, alarm priorities and equipment authority in the request or existing system. If screen details are unavailable, state the provisional assumption of an indoor 800×480 web touch panel. Mark unknown units, limits and alarm thresholds as placeholders.

Before every build, read [the reference HTML](assets/reference.html) and open it at the target size when a browser is available. Apply its process-led hierarchy, equipment-bound readouts, limit-marked trends and persistent controls to the actual task. Use the target system's own equipment, tags, thresholds and actions. The reference contains static illustrative data. Use the existing application components when they fulfill the rules. For a new web screen, [base.css](assets/base.css) provides starter tokens and layout.

## Read what the task touches

- [Layout](references/layout.md) for hierarchy, groupings, screen classes, input targets and visual references.
- [Color](references/color.md) for themes, alarm encoding and contrast.
- [Typography](references/typography.md) for numeric readouts, units and labels.
- [Components](references/components.md) for operator controls, data states, alarms, navigation and trends.
- [Anti-slop](references/anti-slop.md) for replacing generic visual patterns and interpreting scanner findings.

## Hard rules

- Base freshness timeouts on each source's update interval. For stale or lost data show dashes or a struck value, `STALE` and the last update time. Missing values never display as zero. Derive heartbeat and link state from received messages. Handle startup, sensor fault and out-of-range states explicitly.
- Show requested and actual device states separately. Show pending and failure or timeout. Report success only after device confirmation and prevent duplicate sends while the request is pending.
- Require a second deliberate step for hazardous actions and name the action and target. Keep Stop visible on every applicable view and available in one step. Display setpoint limits and reject values outside them.
- Keep the highest-priority active alarm visible across views. Sort alarms by priority then time. Acknowledging silences the alarm. Only the cleared condition removes it from the active list.
- Hold-to-run must stop on release, pointer cancel, lost pointer capture and window blur. The device must also stop on loss of repeat messages. A screen control never replaces a physical E-stop or a safety interlock.
- Text must reach at least 4.5:1 contrast against its actual background in each supported theme and state. Pair semantic color with a readable label and a distinct shape where needed.
- Default to a light-gray shell and panes. Use dark only for a documented dim operating room. Fill the whole operator viewport edge to edge with 1px panel dividers. Keep navigation and the full alarm strip present on every view. Put simulation controls on a separate test surface.
- Give the largest work pane to a diagram of connected equipment, with tags and live values on their equipment or instruments. For a standalone device, draw its relevant parts or axes. Every analog channel needs a labeled limit with units and a matching limit line on a trend of timestamped samples. If the limit or history is unavailable, label it explicitly and leave the missing data blank.
- Fit the operator panel without page scrolling or clipped text. Keep controls keyboard accessible and use at least 48×48 CSS px for touch and 64×64 for gloves. Use a single locally available font family and align tabular numbers.
- Load runtime assets locally. Update changed fields only, limit visual redraws to a measured rate (typically 2–10 Hz), cap histories and logs, and dispose of timers and listeners. Reserve reduced-motion-safe transitions for state changes.

## Verify before reporting

1. Run `python <skill-folder>/scripts/check_hmi.py <ui-source>`. Fix real findings and review the composition against [Anti-slop](references/anti-slop.md) by eye.
2. In a browser, capture every target viewport at its actual dimensions and inspect the images. For a responsive web HMI with unspecified targets use 480×320, 800×480 and 1280×800. Compare scan order with the brief. Check the longest alarm and command states as well as long labels and large signed values. Check that the complete alarm row is within the viewport. Verify grayscale alarm identification, keyboard focus and touch target sizes. For remote web views also check 200% zoom.
3. Disconnect or pause the data source and check freshness. Exercise pending, confirmed, failed and repeated actions, alarm acknowledgement and clearing, and every hold-to-run exit when applicable. Verify that Stop remains visible when switching views. Check the browser console and network for errors and unexpected runtime requests.
4. Record viewport sizes, a concrete critique and the correction or remaining issue. If a browser, hardware or an input condition is unavailable, state what was unverified. Label simulations and report every placeholder. Never infer physical validation from a demo.

For the visual critique, compare the reference and implementation at the same sizes. At 480×320 test each tab separately. Verify one work zone, visible link state, top alarm and Stop, and a 12px minimum rendered text size including SVG. Check equal Start and Stop widths, separate hit areas, and current values with units in trend headers. Confirm that Stop and the longest command message fit above the full-width alarm strip.
