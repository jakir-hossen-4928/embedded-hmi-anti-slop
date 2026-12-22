---
name: embedded-hmi-anti-slop
description: Design and build industrial and embedded HMI screens with control-room layout, strict visual restraint and hardware-friendly rendering. Use whenever the user asks for a dashboard, operator panel, control or monitoring screen, telemetry view, kiosk or device UI for embedded systems, PLC, SCADA, IoT, robotics, drones or machinery, including touchscreens on Raspberry Pi, ESP32 or STM32, even if they never say "HMI". Also use to make such a screen responsive or optimized, or to review, audit or polish it. Not for marketing sites or ordinary business/SaaS dashboards.
---

# Embedded HMI: clear, calm, truthful

An operator glances at this screen while doing something else. The screen must show what is abnormal at once, never present old data as live, and run smoothly on weak hardware. Decoration works against all three.

## 0. Pick the job
- **build**: sections 1-8, then 9 and 10.
- **audit**: report findings only (severity, file:line, fix). Change nothing.
- **polish**: fix section 9 failures without changing layout or behavior.
- **distill**: remove anything that does not help the operator decide or act.

Read `references/responsive.md` when the UI must fit more than one screen size or input type. Start web UIs from `assets/base.css`. For native stacks (LVGL, Qt, Flutter), apply the same rules with native controls and ignore the CSS.

## 1. Before designing
Find out (from the request or code): screen resolution, hardware and UI stack, input (touch, gloves, keys, mouse), viewing distance and lighting, which values and alarms exist, and which actions can move or energize equipment. If unknown, assume 800x480 touch, web stack, indoor, and state the assumption. Never invent thresholds, units or alarm limits: use clearly marked placeholders.

## 2. Banned
- Gradients, mesh backgrounds, glassmorphism, backdrop-filter, glow and drop shadows
- Hero cards, greetings, floating pills, decorative illustrations
- Rainbow charts, colored badges for normal states
- Shimmer loaders, spring or bounce animation

## 3. Layout
- Fit the target resolution with no page scroll. Use width/height 100% on html and body with overflow hidden, not 100vw/100vh.
- 1px hairline borders, corner radius 2-4px.
- Top bar, max 48px: system name, mode (AUTO/MANUAL), heartbeat, active alarm count, timestamp with time zone.
- Navigation: fixed flat tab bar (left or bottom), targets at least 48x48px (64px for gloves), no nested menus.
- Main area: process/telemetry about 70-75% of the width, controls and setpoints 25-30%.
- Alarm strip: fixed at bottom, 10-15% of the height.
- Under 800x480: one zone per tab, but keep the top bar and highest-priority alarm visible on every tab.

## 4. Color (inspired by ISA-101 high-performance HMI practice)
Color means "look here". Pick one theme: dark for dim rooms, light for bright ones.

| Token | Dark | Light |
|---|---|---|
| canvas | #0F1115 | #E5E7EB |
| surface | #161920 | #F3F4F6 |
| border | #2A2F3A | #9CA3AF |
| label | #94A3B8 | #475569 |
| value | #F1F5F9 | #111827 |
| critical | #EF4444 | #B91C1C |
| warning | #F59E0B | #92400E |
| energized | #38BDF8 | #075985 |

- No pure black or white, and no bright green for normal running.
- Critical: color + CRITICAL text + triangle. Warning: color + WARN text + diamond. Color is never the only signal.
- Define tokens as variables. No raw hex in components.

## 5. Numbers and charts
- font-variant-numeric: tabular-nums; monospace or grotesque numerals; fixed width and fixed decimals so nothing shifts.
- Every value has a muted unit label.
- Show min/max limits or deadband on gauges and sparklines.
- Bundle fonts locally. The device may be offline.

## 6. Truthful data (required)
- Every live value has a freshness timeout based on its update rate.
- Stale or lost: replace the look of the value (dashes or struck state, STALE text, last-update time). Never leave the last number looking live, and never show 0 for missing data.
- Heartbeat must be driven by received messages, not by a CSS animation.
- Also design for: starting up, sensor fault, out of range.

## 7. Controls and alarms
- Show requested state and actual state separately. A button shows success only after the device confirms. Show pending and failed/timeout.
- Hazardous actions need a second deliberate step naming the action and target. Stopping must stay quick and one step.
- Disabled controls say why (for example, MANUAL mode required).
- Setpoints: show limits and reject out-of-range entries.
- Alarms: order by priority then time. Acknowledging silences but does not clear; an alarm clears only when the condition does. Only unacknowledged alarms may blink (about 1 Hz).
- A screen button never replaces a hardware E-stop or safety interlock. Say so if asked to build one.

## 8. Rendering on weak hardware
- Update only what changed. Throttle redraws to about 2-10 Hz even if data arrives faster.
- Use SVG for a few shapes, canvas for long or fast trends. Keep a fixed-size history buffer.
- Avoid heavy chart and UI libraries unless the project already uses them.
- Nothing loaded from a CDN at runtime.
- The UI must run for weeks: clear timers and listeners, cap logs.

## 9. Craft
- Start on the task itself. No intro screen and no page-load animation.
- One type family, fixed rem scale with a small ratio (about 1.2). Do not scale text with viewport width.
- Spacing from one 4px scale. Align labels, values and units on a shared grid.
- Standard, familiar controls. The same action looks the same on every screen. No custom scrollbars or invented widgets.
- Every control has default, focus, pressed, disabled, pending and error states. Hover is optional and never required.
- Visible keyboard focus. Motion only to show a state change, 150ms or less, off under prefers-reduced-motion.
- Short plain labels: verb + object ("Start pump 2"). Errors say what happened and what to do.
- Loading uses static placeholders. Empty states say why there is no data.
- Totals and summaries must match the rows shown after filtering.

## 10. Verify, then report
1. Run `python <this skill folder>/scripts/check_hmi.py <src folder>` and fix real findings. It is a text scan, so a pass does not prove the design is good.
2. Optional, if Node and network exist on the development machine: `npx impeccable detect <src>`. It targets general web UI, so this skill wins on conflicts.
3. If a browser tool exists, screenshot every target size and look at it. Otherwise say the layout was not viewed.
4. Test by hand or in code:
   - [ ] No page scroll or clipped text at each target size
   - [ ] Data source unplugged: every value visibly stale
   - [ ] Alarms readable in grayscale
   - [ ] Digits do not jitter; long labels and large or negative numbers fit
   - [ ] Commands show pending, confirmed and failed; double taps send once
   - [ ] Hold-to-run stops on release, pointercancel and window blur
5. Report what passed, what was not tested (real hardware, gloves, sunlight), and every placeholder.
