# Motor drive skill test

Open [the controller simulation](index.html). Append `?scenario=lost` to observe feedback going stale or `?scenario=timeout` to exercise a failed command. The example uses no device connection.

The operator is a maintenance technician checking whether a commanded conveyor motor is responding. The drive-to-shaft diagram identifies where current, winding temperature and speed are measured. Each measurement has a bar scaled to its demo maximum. The command area separates requested and actual state. At 480×320 Feedback and Controls have separate tabs, with Stop available on both.

The sample has no historical maintenance question, so the current-state comparison uses limit bars without a trend.

All thresholds and command results are simulated. This example has no hold-to-run control or physical emergency stop.
