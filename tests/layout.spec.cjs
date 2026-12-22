const { test, expect } = require("@playwright/test");
const { readdirSync } = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

const root = path.resolve(__dirname, "..");
function htmlFiles(dir) {
  return readdirSync(path.join(root, dir), { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? htmlFiles(file) : file.endsWith(".html") ? [file] : [];
  });
}
const pages = [...htmlFiles("examples"), ...htmlFiles("skills/embedded-hmi-anti-slop/assets")];
const sizes = [[480, 320], [800, 480], [1280, 600]];

async function inspect(page, view) {
  const issues = await page.evaluate(() => {
    const issues = [];
    const visible = e => e.getClientRects().length && getComputedStyle(e).visibility === "visible";
    const box = e => e.getBoundingClientRect();
    const name = e => e.id ? "#" + e.id : e.tagName.toLowerCase() + " " + e.textContent.trim().replace(/\s+/g, " ").slice(0, 58);
    const intersects = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > 1 &&
      Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 1;
    const outside = (a, b) => a.left < b.left - 1 || a.top < b.top - 1 || a.right > b.right + 1 || a.bottom > b.bottom + 1;
    const viewport = { left: 0, top: 0, right: innerWidth, bottom: innerHeight };
    const items = [];
    for (const element of document.body.querySelectorAll("*")) {
      if (!visible(element) || element.closest("script,style")) continue;
      const bounds = box(element);
      const control = element.matches("button,input,select,textarea,[role=button]");
      const graphic = element.matches("svg,meter,img,canvas,.battery-scale");
      if (control || graphic) items.push({ element, bounds });
      if ((control || graphic) && outside(bounds, viewport)) issues.push("clipped element " + name(element));

      for (const node of element.childNodes) {
        if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
        const svg = element instanceof SVGTextContentElement;
        const matrix = svg ? element.getScreenCTM() : null;
        const scale = matrix ? Math.min(Math.hypot(matrix.a, matrix.b), Math.hypot(matrix.c, matrix.d)) : 1;
        const size = parseFloat(getComputedStyle(element).fontSize) * scale;
        if (size < 11.99) issues.push("text below 12px: " + name(element) + " (" + size.toFixed(2) + "px)");
        const range = document.createRange();
        range.selectNode(node);
        const fragments = svg ? [bounds] : [...range.getClientRects()];
        for (const fragment of fragments) {
          if (!fragment.width || !fragment.height) continue;
          if (outside(fragment, viewport)) issues.push("clipped at viewport: " + name(element));
          for (let parent = element; parent && parent !== document.body; parent = parent.parentElement) {
            if (parent instanceof SVGElement && !(parent instanceof SVGSVGElement)) continue;
            const style = getComputedStyle(parent);
            if (style.display === "contents") continue;
            const clips = [style.overflowX, style.overflowY].some(value => /hidden|clip|auto|scroll/.test(value));
            // A scrolling list can have offscreen rows. Its visible scrollport still has to fit.
            const list = parent.matches("ul,ol,.alarm-list") && style.overflowY === "auto";
            const panel = parent.matches("header,footer,nav,aside,.monitor,.commands,.control-content,.controls,.work,.process-area,.tr,.trends article");
            if ((clips || panel || parent === element && control) && !list && outside(fragment, box(parent))) {
              issues.push("clipped in " + name(parent) + ": " + name(element));
            }
          }
          if (!element.closest("button,[role=button]")) items.push({ element, bounds: fragment });
        }
      }
    }
    const regions = [...document.querySelectorAll("header,footer,nav,aside,.monitor,.commands,.control-content,.mimic,.trs,.alarm,.al,.trends,.alarm-list")]
      .filter(e => visible(e) && getComputedStyle(e).display !== "contents");
    for (const [i, region] of regions.entries()) {
      for (const other of regions.slice(i + 1)) {
        if (!region.contains(other) && !other.contains(region) && intersects(box(region), box(other))) {
          issues.push("overlap: " + name(region) + " / " + name(other));
        }
      }
    }
    for (const item of items) {
      for (const region of regions) {
        if (!region.contains(item.element) && !item.element.contains(region) && intersects(item.bounds, box(region))) {
          issues.push("overlap: " + name(item.element) + " crosses " + name(region));
        }
      }
    }
    for (let i = 0; i < items.length; i++) for (const b of items.slice(i + 1)) {
      const a = items[i];
      if (a.element.contains(b.element) || b.element.contains(a.element)) continue;
      if (intersects(a.bounds, b.bounds)) issues.push("overlap: " + name(a.element) + " / " + name(b.element));
    }
    for (const stop of document.querySelectorAll("#stop,button[data-action=stop]")) {
      if (!visible(stop) || stop.matches(":disabled") || stop.closest("[aria-disabled=true],[inert]") ||
        getComputedStyle(stop).pointerEvents === "none") issues.push("Stop is unavailable: " + name(stop));
      else {
        const b = box(stop);
        if (!stop.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2))) {
          issues.push("Stop is obscured: " + name(stop));
        }
      }
    }
    if (document.documentElement.scrollWidth > innerWidth + 1 || document.documentElement.scrollHeight > innerHeight + 1) {
      issues.push("document overflows viewport");
    }
    return [...new Set(issues)];
  });
  expect.soft(issues, view).toEqual([]);
}

for (const file of pages) for (const [width, height] of sizes) {
  const title = file.split(path.sep).join("/") + " " + width + "x" + height;
  test(title, async ({ page }) => {
    await page.setViewportSize({ width, height });
    const url = pathToFileURL(path.join(root, file)).href;
    await page.goto(url);
    await inspect(page, "initial view");
    const tabs = await page.locator("nav button:visible, [role=tab]:visible").all();
    for (const tab of tabs) {
      const label = await tab.innerText();
      await tab.click();
      await inspect(page, label);
    }
    if (file === path.join("examples", "motor-controller", "index.html")) {
      const controls = page.getByRole("button", { name: "Controls", exact: true });
      if (await controls.isVisible()) await controls.click();
      await page.locator("#start").click();
      await inspect(page, "start confirmation");
      await page.keyboard.press("Escape");
      await page.goto(url + "?scenario=lost");
      await expect(page.locator("#link")).toHaveText("Link lost");
      await page.locator("#stop").click();
      await page.locator("#alarm-detail").evaluate(element => {
        element.append(" · Check drive feedback before requesting another start. Verify the drive is connected and report the last received timestamp.");
      });
      await inspect(page, "stale feedback");
      for (const tab of await page.locator("nav button:visible, [role=tab]:visible").all()) {
        const label = await tab.innerText();
        await tab.click();
        await inspect(page, "stale " + label);
      }
    }
  });
}
