# Components

- **Status and navigation.** Show equipment or system name, mode, link or heartbeat, active alarm count and timestamp with time zone. Fit their real content before choosing a header height. Use flat tabs when needed and show selection in text or shape as well as color.
- **Operator controls.** Prefer native buttons and inputs. Provide default, focus, pressed, disabled, pending and error states. Use verb + equipment labels such as “Start pump 2”. Keep an equipment identifier intact on one line. Give the command a wider column or stack actions if the label wraps at the target size. Explain disabled states nearby. Include what happened and what to do in errors.
- **Equipment faceplate.** Use one side pane for the selected equipment with actual state, requested state, last command outcome and the reason an action is blocked. Give Stop a stable position separate from Start.
- **Hazard confirmation.** Put confirmation on a distinct control outside the initiator's full hit area, including after the layout changes. Do not move keyboard focus to Confirm when opening it. Verify that a double tap, held key or repeated click on the initiator cannot confirm. Provide a cancel path and leave the stop path available.
- **Readouts.** Use a static loading placeholder and explain empty states with the cause. Surface the reason for invalid data beside the affected equipment. Keep totals and summaries synchronized with the filtered rows they describe.
- **Alarms.** Show priority, affected equipment, condition and time. Keep acknowledged active alarms visible and distinguish acknowledgement from clearance. If an established alarm policy permits blinking, restrict it to unacknowledged alarms at around 1 Hz and honor reduced-motion settings.
- **Trends.** Use real samples on a labeled time window. Label units and known limits or deadbands. Show outages as gaps. Keep histories bounded. SVG works for a few shapes and canvas for long trends. Use existing chart tools only if target hardware handles them.

**Good.** “Start pump 2” enters Pending while Actual remains Stopped. A confirmed reply updates Actual, while a timeout offers a clear check-and-retry path. The operator can distinguish intent from feedback.

**Bad.** A toggle immediately paints itself green when touched, and pressing Acknowledge removes the alarm. Teams can mistake an unconfirmed command or an active condition for success.
