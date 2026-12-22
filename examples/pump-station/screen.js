const el = (id) => document.getElementById(id);
const start = el("start");
const stop = el("stop");
const cancel = el("cancel-start");
const confirmStart = el("confirm-start");
const ack = el("ack");
const station = document.querySelector(".station");
const views = [...document.querySelectorAll(".navigation button")];
const scenarios = new Set(["lost", "fault", "pressure", "timeout", "clear"]);
const selectedScenario = new URLSearchParams(location.search).get("scenario");
const condition = scenarios.has(selectedScenario) ? selectedScenario : "normal";
const channels = {
  pressure: { unit: "kPa", limit: 400, max: 500, prefix: "HI" },
  flow: { unit: "L/min", limit: 110, max: 140, prefix: "HI" },
  level: { unit: "%", limit: 40, max: 100, prefix: "LO" },
};
const history = [];
const historyWindow = 60_000;
const started = Date.now();

const staleAfter = 2500;
let lastSample;
let actual = "Stopped";
let requested = "—";
let pending;
let confirmation = false;
const acknowledged = new Set();
const activeSince = new Map();
let commandStatus = "";
let readings;
let lastAlarmList = "";

function utc(time) {
  return new Date(time).toISOString().slice(11, 19) + " UTC";
}

function setText(id, value) {
  const node = el(id);
  if (node.textContent !== value) node.textContent = value;
}

function render() {
  const stale = Date.now() - lastSample > staleAfter;
  setText("link", stale ? "Link lost" : "Link live");
  setText("heartbeat", utc(lastSample));
  el("heartbeat").dateTime = new Date(lastSample).toISOString();

  const moving = actual === "Running";
  const lowLevel = readings.level < channels.level.limit;
  const highPressure = readings.pressure > channels.pressure.limit;
  for (const [id, channel] of Object.entries(channels)) {
    const value = readings[id];
    const fault = value === null;
    const staleNote = "STALE " + utc(lastSample).slice(0, 8) + "Z";
    setText(id, (stale || fault ? "—" : value.toFixed(1)) + " " + channel.unit);
    const current = el(id).textContent + (stale ? " · " + staleNote : fault ? " · Sensor fault" : "");
    setText("trend-" + id, current);
    setText("compact-" + id, current);
    setText(id + "-note", stale ? staleNote : fault ? "Sensor fault" :
      id === "level" ? (lowLevel ? "◆ Low level" : "") : channel.prefix + " " + channel.limit + " " + channel.unit);
    el(id).dataset.severity = stale ? "" : id === "level" && lowLevel ? "warning" : id === "pressure" && highPressure ? "critical" : "";
  }
  const fill = stale ? 0 : 150 * readings.level / 100;
  el("tank-fill").setAttribute("y", 183 - fill);
  el("tank-fill").setAttribute("height", fill);

  setText("actual", stale ? "Unknown" : actual);
  setText("route-state", "P-01 · " + (stale ? "Unknown" : actual));
  setText("compact-pump", el("route-state").textContent);
  setText("requested", requested);
  const blocked = stale ? "Start blocked · link lost" : lowLevel ? "Start blocked · tank below LO limit" :
    highPressure ? "Start blocked · pressure above HI limit" : readings.flow === null ? "Start blocked · flow sensor fault" :
    moving ? "Start unavailable · pump running" : "";
  start.disabled = Boolean(pending || blocked);
  start.hidden = confirmation;
  cancel.hidden = confirmStart.hidden = !confirmation;
  confirmStart.disabled = start.disabled;
  setText("last-command", commandStatus === "Device confirmed" ? "Confirmed" :
    commandStatus.startsWith("Timed out") ? "Timed out" : pending ? "Pending" : "—");
  setText("command-status", confirmation ? "Start pump P-01?" : commandStatus ||
    (blocked || "Ready for a manual start"));

  const alarms = [];
  if (highPressure) alarms.push({ id: "pressure", severity: "critical", label: "▲ CRITICAL", message: "High discharge pressure", equipment: "PT-01" });
  if (stale) alarms.push({ id: "link", severity: "critical", label: "▲ CRITICAL", message: "Station link lost", equipment: "P-01" });
  if (condition === "fault") alarms.push({ id: "flow", severity: "warning", label: "◆ WARN", message: "Flow sensor fault", equipment: "FT-01" });
  if (lowLevel) alarms.push({ id: "level", severity: "warning", label: "◆ WARN", message: "Low inlet level", equipment: "TK-01" });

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
  const alarmResponse = { level: "Check inlet supply", pressure: "Check discharge line", link: "Check data link", flow: "Check flow sensor" };
  setText("alarm-detail", alarm ? alarm.equipment + " · " + utc(activeSince.get(alarm.id)).slice(0, 5) + "Z · " + (acknowledged.has(alarm.id) ? "Acknowledged" : alarmResponse[alarm.id]) : "All simulated conditions cleared");
  ack.disabled = !alarm || acknowledged.has(alarm.id);
  ack.dataset.alarm = alarm?.id ?? "";
  const summaries = alarms.map((entry) =>
    entry.label + " · " + entry.equipment + " · " + entry.message + " · " +
    utc(activeSince.get(entry.id)) + (acknowledged.has(entry.id) ? " · Acknowledged" : ""));
  const alarmList = summaries.join("\n");
  if (alarmList !== lastAlarmList || !el("alarm-list").children.length) {
    el("alarm-list").replaceChildren(...(summaries.length ? summaries : ["No active alarms"]).map((summary) => {
      const item = document.createElement("li");
      item.textContent = summary;
      return item;
    }));
    lastAlarmList = alarmList;
  }
}

function simulatedReadings(time) {
  const offset = (time - started) / 1000;
  const running = offset < -18 || actual === "Running";
  const healthyTank = condition === "clear" || condition === "timeout";
  return {
    pressure: condition === "pressure" ? 428.4 : running ? 247 + 3 * Math.sin(offset / 4) : 38.6,
    flow: condition === "fault" ? null : running ? 87.5 + Math.sin(offset / 5) : 0,
    level: healthyTank ? 54.2 : 38.2 - Math.min(0, offset) / 3,
  };
}

function renderTrends(now) {
  const first = now - historyWindow;
  for (const [id, channel] of Object.entries(channels)) {
    let penDown = false;
    let path = "";
    for (const { time, values } of history) {
      const value = values[id];
      if (time < first || value === null) {
        penDown = false;
        continue;
      }
      const x = ((time - first) * 240 / historyWindow).toFixed(2);
      const y = (100 - value * 100 / channel.max).toFixed(2);
      path += (penDown ? "L" : "M") + x + " " + y;
      penDown = true;
    }
    document.querySelector('[data-channel="' + id + '"] .trace').setAttribute("d", path);
  }
}

function sample() {
  const now = Date.now();
  if (condition !== "lost" || now - started < 1500) {
    lastSample = now;
    readings = simulatedReadings(now);
    history.push({ time: now, values: readings });
  }
  while (history.length && history[0].time < now - historyWindow) history.shift();
  render();
  renderTrends(now);
}

function send(target) {
  if (pending?.target === target) return;
  if (pending) clearTimeout(pending.timer);
  requested = target;
  confirmation = false;
  commandStatus = "Pending device confirmation";
  const fail = condition === "timeout" || Date.now() - lastSample > staleAfter;
  const timer = setTimeout(() => {
    pending = undefined;
    if (fail || Date.now() - lastSample > staleAfter) {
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
const compact = matchMedia("(max-width: 600px)");
compact.addEventListener("change", () => {
  if (!compact.matches && station.dataset.view === "controls") views[0].click();
});
for (const button of views) {
  button.addEventListener("click", () => {
    const view = button.dataset.view;
    station.dataset.view = view;
    el("process").hidden = view !== "process";
    el("trends").hidden = view === "alarms" || view === "controls";
    el("alarms").hidden = view !== "alarms";
    for (const item of views) item.setAttribute("aria-pressed", String(item === button));
  });
}
document.addEventListener("keydown", (event) => {
  if (event.repeat && (event.key === "Enter" || event.key === " ") && event.target.closest(".buttons")) event.preventDefault();
  if (event.key === "Escape" && confirmation) cancelStart();
});

// Replay timestamped simulated samples to demonstrate the history on first open.
for (let age = 60; age > 0; age--) {
  const time = started - age * 1000;
  history.push({ time, values: simulatedReadings(time) });
}
sample();
const sampling = setInterval(sample, 1000);
window.addEventListener("pagehide", () => {
  clearInterval(sampling);
  if (pending) clearTimeout(pending.timer);
}, { once: true });
