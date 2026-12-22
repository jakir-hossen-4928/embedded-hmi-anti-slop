#!/usr/bin/env node
const fs = require("fs"), path = require("path"), os = require("os");
const NAME = "embedded-hmi-anti-slop";
const src = path.join(__dirname, "..", "skills", NAME);
const DIRS = {
  claude: { global: ".claude/skills", project: ".claude/skills" },
  codex: { global: ".agents/skills", project: ".agents/skills" },
  opencode: { global: ".config/opencode/skills", project: ".opencode/skills" },
  cursor: { global: ".cursor/skills", project: ".cursor/skills" },
  gemini: { global: ".gemini/skills", project: ".gemini/skills" },
  copilot: { global: ".copilot/skills", project: ".github/skills" },
};
const usage = `Usage: ${NAME} <install|uninstall> [--agent ${Object.keys(DIRS).join("|")}|all] [--project] [--force]`;
const args = process.argv.slice(2);
const cmd = args.shift();
let agent = "all", project = false, force = false;
function fail(msg) { console.error(msg + "\n" + usage); process.exit(1); }
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--agent") agent = args[++i];
  else if (args[i] === "--project") project = true;
  else if (args[i] === "--force") force = true;
  else fail(`Unknown option: ${args[i]}`);
}
if (cmd !== "install" && cmd !== "uninstall") fail("Choose install or uninstall.");
if (agent !== "all" && !Object.prototype.hasOwnProperty.call(DIRS, agent)) fail(`Unknown agent: ${agent}`);
for (const a of agent === "all" ? Object.keys(DIRS) : [agent]) {
  const base = project ? process.cwd() : os.homedir();
  const dest = path.join(base, DIRS[a][project ? "project" : "global"], NAME);
  if (cmd === "uninstall") {
    fs.rmSync(dest, { recursive: true, force: true });
    console.log(`${a}: removed ${dest}`);
  } else if (fs.existsSync(dest) && !force) {
    console.log(`${a}: already installed at ${dest} (use --force to replace)`);
  } else {
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(src, dest, { recursive: true });
    console.log(`${a}: installed to ${dest}`);
  }
}
