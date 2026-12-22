# Pump station reference

Open [index.html](index.html) and use **Sim inputs** to exercise link loss, sensor fault, high pressure, a command timeout, and alarm clearance. The screen uses local simulated messages. It has no device connection.

## Operator brief

- Indoor maintenance technician using a web touch panel at arm’s length.
- The three primary readings are discharge pressure in kPa, discharge flow in L/min and inlet tank level in percent.
- The main action is Stop P-01 in one step. A manual start requires a healthy link, a permissive state and separate confirmation.

```text
Compact                         Panel and wide
[ Station / mode / link ]       [ Station / mode / link                        ]
[ Pressure | Flow | Level ]     [ Equipment and readings | State and actions  ]
[ Actual / requested / Stop ]   [ Highest alarm / acknowledgement             ]
[ Highest alarm / Ack ]
```

The wider composition includes the equipment path. The compact composition gives that space to targets and status. The [layout guide](../../skills/embedded-hmi-anti-slop/references/layout.md) contains all three browser captures.

## Browser review

The first 480×320 render clipped the alarm row, and Start wrapped at the equipment identifier on both small and standard panels. At 1280×800 the alarm sat far below the controls. The layout now budgets space for the entire alarm row, keeps action labels intact and places the alarm directly below the work area. Interaction testing also found that the Start layout could move Confirm into a repeat click's path. The updated skill requires a distinct hit area and a repeat-input check.

Chromium checks passed at 480×320, 800×480 and 1280×800 for full alarm visibility, 48px targets, long labels and signed values, keyboard focus, stale and faulty data, alarm priority, acknowledgement and clearance, and pending, confirmed and timed-out commands. Double clicks and held Enter did not confirm Start. The compact grayscale capture retained the critical label and triangle. The browser reported no errors or remote requests during the checks.

The readings and alarm conditions are demo data. This screen has no hold-to-run control, physical E-stop or hardware interlock to validate.
