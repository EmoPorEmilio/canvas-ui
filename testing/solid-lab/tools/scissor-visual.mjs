// Is the bad scissor call visible? Capture a burst of frames across the shrink
// that triggers it, from two servers at once — one unfixed, one fixed — and
// report how much the rendered output differs.
//
//   node tools/scissor-visual.mjs http://before:4321 http://after:4322 [engine]
import fs from "node:fs";
import { chromium, firefox, webkit } from "playwright";

const BEFORE = process.argv[2] ?? "http://127.0.0.1:4321";
const AFTER = process.argv[3] ?? "http://127.0.0.1:4322";
const NAME = process.argv[4] ?? "chromium";
const ENGINES = { chromium, firefox, webkit };
const LAUNCH = {
  chromium: { args: ["--enable-unsafe-swiftshader"] },
  firefox: { firefoxUserPrefs: { "webgl.force-enabled": true } },
  webkit: {},
};

const OUT = "scissor-shots";
fs.mkdirSync(OUT, { recursive: true });

async function burst(base, tag, id) {
  const browser = await ENGINES[NAME].launch(LAUNCH[NAME]);
  const page = await browser.newPage({ viewport: { width: 1440, height: 980 } });
  await page.goto(`${base}/docs/components/${id}`, { waitUntil: "domcontentloaded" });
  await page.locator("canvas:visible").first().waitFor({ state: "visible", timeout: 30000 });
  await page.waitForTimeout(2500);

  // Park the pointer near the right edge, then shrink. That is what leaves the
  // tracked position stale and wider than the new client box.
  await page.mouse.move(1440 * 0.7, 980 * 0.4, { steps: 10 });
  await page.waitForTimeout(700);
  await page.setViewportSize({ width: 700, height: 500 });

  const frames = [];
  for (let i = 0; i < 6; i++) {
    await page.waitForTimeout(90);
    const buf = await page.screenshot();
    fs.writeFileSync(`${OUT}/${id}-${NAME}-${tag}-${i}.png`, buf);
    frames.push(buf);
  }
  await browser.close();
  return frames;
}

for (const id of ["glass", "magnify"]) {
  const before = await burst(BEFORE, "before", id);
  const after = await burst(AFTER, "after", id);
  const diffs = before.map((b, i) => {
    const a = after[i];
    return b.equals(a) ? "identical" : `differs (${b.length} vs ${a.length} bytes)`;
  });
  console.log(`\n[${id}] ${NAME}`);
  diffs.forEach((d, i) => console.log(`  frame ${i} (+${(i + 1) * 90}ms): ${d}`));
}

console.log(`\nPNGs in ${OUT}/ — compare the pairs by eye; byte equality is a`);
console.log("weak signal because these demos animate independently of the fix.");
