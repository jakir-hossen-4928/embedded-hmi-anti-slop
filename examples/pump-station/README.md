# Pump station simulation

Open [the operator screen](index.html) for the default low-level condition or [the test bench](test-bench.html) to launch a fault or command scenario. All inputs and thresholds are simulated.

## Operator brief

- Indoor maintenance technician using a web touch panel at arm’s length.
- Primary readings are discharge pressure in kPa, discharge flow in L/min and inlet tank level in percent.
- The main action is one-step Stop P-01. Manual Start requires permissive inputs and separate confirmation.

```text
[ Station / mode / link / alarm count / UTC            ]
[ Tank → pump → pressure and flow taps | Pump state    ]
[ Pressure, flow and level trends       | Start / Stop ]
[ Active alarm / cause / acknowledgement              ]
[ Process / Trends / Alarms                            ]
```

## Reference comparison

The previous screen centered dark panels and separated the readings from the process. It had no trends, limit markers or persistent navigation. Simulation inputs appeared in the operator header. The rebuild uses the [reference](../../skills/embedded-hmi-anti-slop/assets/reference.html) for composition and adds live simulated state, timestamped samples, and working Process, Trends and Alarms views. All views retain the command pane and alarm strip.

The first rebuilt draft exposed a starter grid rule that displaced the alarm, low contrast over the tank fill, and an overlap between Stop and the alarm strip at 480×320. The corrected screen scopes the starter rule, lightens the tank fill and tightens the compact command layout without reducing touch targets.

The demo has no device connection or hold-to-run control. Physical emergency stop and interlock behavior require hardware validation.
