// Keyboard walk-through of the docs select: focus, open, arrow, typeahead,
// Escape, and the cross-component preference sync the tablists used to drive.
//
// Points at the docs site, not this lab — run `npm run dev` in the canvas-ui
// checkout first, then:  node tools/keys-select.mjs [base-url]
import { chromium } from "playwright";

const BASE = process.argv[2] ?? "http://127.0.0.1:4321";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

const issues = [];
page.on("pageerror", (e) => issues.push(`pageerror: ${e.message}`));
page.on("console", (m) => {
  if (m.type() === "error") issues.push(`console: ${m.text()}`);
});

await page.goto(`${BASE}/docs/components/liquid`, { waitUntil: "networkidle" });
await page.waitForTimeout(800);

const framework = page.locator('[data-slot="select-trigger"][aria-label="Framework"]').first();
const label = () => framework.innerText();

console.log("triggers on page:", await page.locator('[data-slot="select-trigger"]').count());
console.log("start:", JSON.stringify(await label()));

// Reachable by Tab alone.
let tabs = 0;
while (tabs < 40 && !(await framework.evaluate((el) => el === document.activeElement))) {
  await page.keyboard.press("Tab");
  tabs += 1;
}
console.log("tabs to reach the framework trigger:", tabs);

// Base UI keeps a popup mounted once it has been opened, so scope to the open one.
const popup = page.locator(String.raw`[data-slot="select-content"][data-open]`);

await page.keyboard.press("Enter");
await popup.waitFor({ state: "visible", timeout: 3000 });
console.log("Enter opens:", await popup.isVisible());
console.log("aria-expanded:", await framework.getAttribute("aria-expanded"));
console.log(
  "items:",
  JSON.stringify(await popup.locator('[data-slot="select-item"]').allInnerTexts()),
);
console.log(
  "highlighted on open:",
  JSON.stringify(await popup.locator("[data-highlighted]").innerText()),
);

await page.keyboard.press("ArrowDown");
console.log(
  "after ArrowDown:",
  JSON.stringify(await popup.locator("[data-highlighted]").innerText()),
);

// Typeahead.
await page.keyboard.type("sv", { delay: 60 });
console.log(
  'after typing "sv":',
  JSON.stringify(await popup.locator("[data-highlighted]").innerText()),
);

await page.keyboard.press("Escape");
await popup.waitFor({ state: "detached", timeout: 3000 });
// Focus comes back only once the 150ms close transition has finished.
await page.waitForTimeout(250);
console.log("Escape closes:", (await popup.count()) === 0);
console.log("focus returns to trigger:", await framework.evaluate((el) => el === document.activeElement));
console.log("value unchanged after Escape:", JSON.stringify(await label()));

// Commit a choice with the keyboard.
await page.keyboard.press("Enter");
await popup.waitFor({ state: "visible", timeout: 3000 });
await page.keyboard.type("so", { delay: 60 });
await page.keyboard.press("Enter");
await popup.waitFor({ state: "detached", timeout: 3000 });
await page.waitForTimeout(300);
console.log("after selecting via keyboard:", JSON.stringify(await label()));

// The preference is shared across every control on the page.
const others = await page.locator('[data-slot="select-trigger"][aria-label="Framework"]').allInnerTexts();
console.log("all framework triggers:", JSON.stringify(others));

// And it survives a reload, like the tablists did.
await page.reload({ waitUntil: "networkidle" });
await page.waitForTimeout(600);
console.log("after reload:", JSON.stringify(await label()));

console.log("issues:", issues.length ? issues : "none");
await browser.close();
