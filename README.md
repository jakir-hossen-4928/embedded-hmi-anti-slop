# Embedded HMI Anti-Slop

<img src="assets/logo.png" alt="Industrial HMI panel with a telemetry trace and alarm indicator" width="112" height="112">

An agent skill for industrial and embedded HMI screens in PLC, SCADA, IoT and robotics projects. It guides agents toward readable alarms, visible stale-data states, device-confirmed controls and lightweight rendering for touch panels and other constrained displays.

Build mode starts with an operator brief and an ASCII layout. The skill includes visual references, good and bad examples for each design topic, and a browser review workflow for checking hierarchy, fit and operator actions at the target viewport sizes.

| Mode | What it does |
| --- | --- |
| `build` | Design, implement and verify an operator screen. |
| `audit` | Report findings with severity, file, line and a proposed fix. |
| `polish` | Fix presentation and interaction issues while preserving layout and behavior. |
| `distill` | Remove elements that do not help operators decide or act. |

## Install from GitHub

Run this with Node.js 16.7+ and npm. It installs for all six agents by default.

```sh
npx --yes --package=git+https://github.com/jakir-hossen-4928/embedded-hmi-anti-slop.git -- embedded-hmi-anti-slop install
```

To target one agent, append `--agent` and its value from the table. Add `--project` from your project root to install for that project. Start a new agent session after installation.

| Agent | `--agent` | Global folder | Project folder |
| --- | --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `claude` | `~/.claude/skills/` | `.claude/skills/` |
| [Codex](https://developers.openai.com/codex/skills) | `codex` | `~/.agents/skills/` | `.agents/skills/` |
| [OpenCode](https://opencode.ai/docs/skills/) | `opencode` | `~/.config/opencode/skills/` | `.opencode/skills/` |
| [Cursor](https://cursor.com/docs/context/skills) | `cursor` | `~/.cursor/skills/` | `.cursor/skills/` |
| [Gemini CLI](https://geminicli.com/docs/cli/skills/) | `gemini` | `~/.gemini/skills/` | `.gemini/skills/` |
| [GitHub Copilot CLI](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference) | `copilot` | `~/.copilot/skills/` | `.github/skills/` |

Some agents also discover shared folders such as `.agents/skills/`. Target a single agent if you want to avoid installing multiple copies.

### Claude Code plugin

Run these in your terminal. [Claude Code plugin documentation](https://code.claude.com/docs/en/plugins/install)

```sh
claude plugin marketplace add jakir-hossen-4928/embedded-hmi-anti-slop
claude plugin install embedded-hmi-anti-slop@embedded-hmi
```

### Vercel Skills CLI

Run this with Node.js 22.20+ and select the agents and scope in the prompts. [Skills CLI documentation](https://github.com/vercel-labs/skills)

```sh
npx skills add jakir-hossen-4928/embedded-hmi-anti-slop --skill embedded-hmi-anti-slop
```

### Manual copy

Copy the entire [`skills/embedded-hmi-anti-slop/`](https://github.com/jakir-hossen-4928/embedded-hmi-anti-slop/tree/main/skills/embedded-hmi-anti-slop) directory into the appropriate folder in the table, so the resulting path ends in `skills/embedded-hmi-anti-slop/SKILL.md`. For other agents that support the [Agent Skills specification](https://agentskills.io/specification), use their documented skills directory.

## Update or uninstall

For the GitHub installer, use the same `--agent` and `--project` options you used to install. Updating replaces the installed folder, including local edits.

```sh
npx --yes --prefer-online --package=git+https://github.com/jakir-hossen-4928/embedded-hmi-anti-slop.git -- embedded-hmi-anti-slop install --force
npx --yes --package=git+https://github.com/jakir-hossen-4928/embedded-hmi-anti-slop.git -- embedded-hmi-anti-slop uninstall
```

For the Claude Code plugin, refresh the marketplace before updating. Run the last command when you want to remove the plugin.

```sh
claude plugin marketplace update embedded-hmi
claude plugin update embedded-hmi-anti-slop@embedded-hmi
claude plugin uninstall embedded-hmi-anti-slop@embedded-hmi
```

For Vercel Skills CLI installs, rerun the add command to update and use the CLI's remove command variant below to uninstall. Select the scope and agents that match your installation.

```sh
npx skills remove embedded-hmi-anti-slop
```

For a manual install, replace the copied folder to update it or delete that folder to uninstall it.

## Use

> Use embedded-hmi-anti-slop in build mode for an 800×480 pump station touch panel. Show telemetry freshness, alarm priority and confirmed control state.

> Audit the HMI in `src/` with embedded-hmi-anti-slop. Report severity, file, line and a fix for each finding.

## Pump station example

Read the [visual reference](skills/embedded-hmi-anti-slop/assets/reference.html) before building. The [simulated pump station](examples/pump-station/index.html) applies its full-screen layout, equipment diagram and limit-marked trends at [800×480](skills/embedded-hmi-anti-slop/references/images/pump-800x480.png) and [1280×600](skills/embedded-hmi-anti-slop/references/images/pump-1280x600.png). Fault and timeout scenarios are available on the separate [test bench](examples/pump-station/test-bench.html).

The [drone telemetry reference](skills/embedded-hmi-anti-slop/assets/drone-telemetry.html) leads with flight state. The [motor drive simulation](examples/motor-controller/index.html) uses the same visual language for shaft and drive diagnostics.

To test example layouts with Node.js 20 or later, run `npm ci`, `npx playwright install chromium`, then `npm run test:layout`. Set `HMI_BROWSER_CHANNEL=msedge` to use an installed Microsoft Edge. The suite discovers HTML examples and skill assets and checks every visible tab at 480×320, 800×480 and 1280×600.

## Limits

The optional Python 3 scanner flags text patterns and needs human review. The skill has no real-hardware validation or ISA-101 or safety certification. A screen never replaces a hardware E-stop or safety interlock.

## Credits and license

Inspired by [Impeccable](https://github.com/pbakaus/impeccable) and [Taste Skill](https://github.com/Leonxlnx/taste-skill). Licensed under [Apache-2.0](https://github.com/jakir-hossen-4928/embedded-hmi-anti-slop/blob/main/LICENSE).
