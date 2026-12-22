# Components

- **Status and navigation.** Show identity and the operating context that exists, such as mode, telemetry freshness or alarm count. Include a time zone with timestamps. If tabs are needed, use flat tabs and mark selection in text or shape as well as color.
- **Operator controls.** Prefer native buttons and inputs. Provide default, focus, pressed, disabled, pending and error states. Use verb + equipment labels such as “Start pump 2”. Keep an equipment identifier intact on one line. Give the command a wider column or stack actions if the label wraps at the target size. Explain disabled states nearby. Include what happened and what to do in errors.
- **Equipment faceplate.** If there is a dedicated command pane, group actual state, requested state, last command outcome and the reason an action is blocked. If both Start and Stop are present, verify equal rendered widths and put Stop outside the Start and confirmation hit area.
- **Hazard confirmation.** Put confirmation on a distinct control outside the initiator's full hit area, including after the layout changes. Do not move keyboard focus to Confirm when opening it. Verify that a double tap, held key or repeated click on the initiator cannot confirm. Provide a cancel path and leave the stop path available.
- **Readouts.** Use a static loading placeholder and explain empty states with the cause. Surface the reason for invalid data beside the affected equipment. Keep totals and summaries synchronized with the filtered rows they describe.
- **Alarms.** Show priority, affected equipment, condition and time. Keep acknowledged active alarms visible and distinguish acknowledgement from clearance. If an established alarm policy permits blinking, restrict it to unacknowledged alarms at around 1 Hz and honor reduced-motion settings.
- **Trends.** If a trend is present, show the current reading and unit in its header. Simulate a stale or faulty source and verify the header uses the same missing-value state as the equipment reading. Use real samples on a labeled time window, mark known limits or deadbands, and show outages as gaps. SVG works for a few shapes and canvas for long trends.

**Good.** “Start pump 2” enters Pending while Actual remains Stopped. A confirmed reply updates Actual, while a timeout offers a clear check-and-retry path. The operator can distinguish intent from feedback.

**Bad.** A toggle immediately paints itself green when touched, and pressing Acknowledge removes the alarm. Teams can mistake an unconfirmed command or an active condition for success.
