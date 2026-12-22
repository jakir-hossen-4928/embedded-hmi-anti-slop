# Motor drive skill test

Open [the controller simulation](index.html). Append `?scenario=lost` to observe feedback going stale or `?scenario=timeout` to exercise a failed command. The example uses no device connection.

The operator is a maintenance technician checking whether a commanded conveyor motor is responding. Shaft speed, drive current and winding temperature lead the screen. The work area compares feedback with demo maximums. The command area separates requested and actual state and gives Stop its own position. At 480×320 the diagnostic work area stacks above the command row.

The wide capture leaves a large neutral area under the three signals. Filling it with cards or placeholder charts would add no diagnostic value. The generic “Demo limit” heading was unclear about the limit direction and was changed to “Demo maximum.” The sample has no historical maintenance question, so the current-state comparison has no trend.

All thresholds and command results are simulated. This example has no hold-to-run control or physical emergency stop.
