const el = (id) => document.getElementById(id);
const start = el("start");
const stop = el("stop");
const cancel = el("cancel-start");
const confirmStart = el("confirm-start");
const ack = el("ack");
const scenario = el("scenario");

const staleAfter = 2500;
let lastSample;
let actual = "Running";
let requested = "—";
let pending;
let confirmation = false;
const acknowledged = new Set();
const activeSince = new Map();
let condition = "normal";
let commandStatus = "";
let sequence = 0;

function utc(time) {
  return new Date(time).toISOString().slice(11, 19) + " UTC";
}

function setText(id, value) {
  const node = el(id);
  if (node.textContent !== value) node.textContent = value;
}

function render() {
  const stale = Date.now() - lastSample > staleAfter;
  setText("link", stale ? "Link lost" : condition === "lost" ? "Awaiting data" : "Link live");
  setText("heartbeat", utc(lastSample));
  el("heartbeat").dateTime = new Date(lastSample).toISOString();

  const moving = actual === "Running";
  const pressure = moving ? (condition === "pressure" ? 428.4 : 247.2 + sequence % 5 / 10) : 38.6;
  const flow = moving ? 87.5 + sequence % 4 / 10 : 0;
  const level = condition === "clear" ? 54.2 : 38.2;
  for (const [id, value] of Object.entries({ pressure, flow, level })) {
    const fault = id === "flow" && condition === "fault";
    setText(id, stale || fault ? "—" : value.toFixed(1));
    setText(id + "-note", stale ? "STALE " + utc(lastSample).slice(0, 8) + "Z" : fault ? "Sensor fault" : id === "pressure" && condition === "pressure" ? "Above limit" : "");
  }

  setText("actual", stale ? "Unknown" : actual);
  setText("route-state", stale ? "Unknown" : actual);
  setText("requested", requested);
  start.disabled = Boolean(pending) || moving || condition === "lost" || condition === "pressure" || condition === "fault";
  start.hidden = confirmation;
  cancel.hidden = confirmStart.hidden = !confirmation;
  confirmStart.disabled = start.disabled;
  setText("command-status", confirmation ? "Start pump P-01?" : commandStatus ||
    (moving ? "Stop available" : start.disabled ? "Start needs a healthy link and sensors" : "Ready for a manual start"));

  const alarms = [];
  if (condition === "pressure") alarms.push({ id: "pressure", severity: "critical", label: "▲ CRITICAL", message: "High discharge pressure", equipment: "PT-01" });
  if (stale) alarms.push({ id: "link", severity: "critical", label: "▲ CRITICAL", message: "Station link lost", equipment: "P-01" });
  if (condition === "fault") alarms.push({ id: "flow", severity: "warning", label: "◆ WARN", message: "Flow sensor fault", equipment: "FT-01" });
  if (condition !== "clear") alarms.push({ id: "level", severity: "warning", label: "◆ WARN", message: "Low inlet level", equipment: "TK-01" });

  for (const alarm of alarms) {
    if (!activeSince.has(alarm.id)) activeSince.set(alarm.id, Date.now());
  }
  for (const id of activeSince.keys()) {
    if (!alarms.some((entry) => entry.id === id)) activeSince.delete(id);
  }
  alarms.sort((a, b) => (b.severity === "critical") - (a.severity === "critical") || activeSince.get(b.id) - activeSince.get(a.id));
  const alarm = alarms[0];
  for (const id of acknowledged) {
    if (!alarms.some((entry) => entry.id === id)) acknowledged.delete(id);
  }
  el("alarm-priority").dataset.severity = alarm?.severity ?? "none";
  setText("alarm-priority", alarm?.label ?? "Normal");
  setText("alarm-count", alarms.length === 1 ? "1 alarm" : alarms.length + " alarms");
  setText("alarm-message", alarm?.message ?? "No active alarms");
  setText("alarm-detail", alarm ? alarm.equipment + " · " + utc(activeSince.get(alarm.id)).slice(0, 5) + "Z · " + (acknowledged.has(alarm.id) ? "Acknowledged" : "Unacknowledged") : "All simulated conditions cleared");
  ack.disabled = !alarm || acknowledged.has(alarm.id);
  ack.dataset.alarm = alarm?.id ?? "";
}

function sample() {
  if (condition !== "lost") {
    lastSample = Date.now();
    sequence++;
  }
  render();
}

function send(target) {
  if (pending?.target === target) return;
  if (pending) clearTimeout(pending.timer);
  requested = target;
  confirmation = false;
  commandStatus = "Pending device confirmation";
  const fail = condition === "timeout" || condition === "lost";
  const timer = setTimeout(() => {
    pending = undefined;
    if (fail || condition === "lost") {
      commandStatus = "Timed out · check link";
    } else {
      actual = target;
      commandStatus = "Device confirmed";
    }
    render();
  }, fail ? 1800 : 800);
  pending = { target, timer };
  render();
}

start.addEventListener("click", () => {
  confirmation = true;
  render();
  cancel.focus();
});
function cancelStart() {
  confirmation = false;
  render();
  start.focus();
}

confirmStart.addEventListener("click", (event) => {
  if (event.detail > 1) return;
  send("Running");
  stop.focus();
});
cancel.addEventListener("click", (event) => {
  if (event.detail <= 1) cancelStart();
});
stop.addEventListener("click", () => send("Stopped"));
ack.addEventListener("click", () => {
  if (ack.dataset.alarm) acknowledged.add(ack.dataset.alarm);
  render();
});
scenario.addEventListener("change", () => {
  condition = scenario.value;
  confirmation = false;
  commandStatus = "";
  el("scenarios").hidePopover();
  sample();
});
document.addEventListener("keydown", (event) => {
  if (event.repeat && (event.key === "Enter" || event.key === " ") && event.target.closest(".buttons")) event.preventDefault();
  if (event.key === "Escape" && confirmation) cancelStart();
});

sample();
const sampling = setInterval(sample, 1000);
window.addEventListener("pagehide", () => {
  clearInterval(sampling);
  if (pending) clearTimeout(pending.timer);
}, { once: true });
