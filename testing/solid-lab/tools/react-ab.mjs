// A/B: do the console errors the Solid lab caught also fire on the React demos
// in the docs site? If yes, they are engine bugs, not wrapper bugs.
//
//   node tools/react-ab.mjs [base-url] [webkit|chromium|firefox]
//
// The browser argument matters as much as the framework one: an error that only
// one engine reports may still be a bug every engine has, so run all three
// before concluding anything is Safari-specific.
import { chromium, firefox, webkit } from "playwright";

const BASE = process.argv[2] ?? "http://127.0.0.1:4321";
const NAME = process.argv[3] ?? "webkit";
const ENGINES = { chromium, firefox, webkit };
if (!ENGINES[NAME]) throw new Error(`unknown browser: ${NAME}`);

// Headless Linux has no GPU; without these the context is null and nothing
// renders, which would look like "no errors" rather than "did not run".
const LAUNCH = {
  chromium: { args: ["--enable-unsafe-swiftshader"] },
  firefox: { firefoxUserPrefs: { "webgl.force-enabled": true } },
  webkit: {},
};

console.log(`engine: ${NAME}`);
const browser = await ENGINES[NAME].launch(LAUNCH[NAME]);

for (const id of ["glass", "clouds", "bubble", "magnify"]) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });

  // Whether a browser *logs* a bad scissor call varies; whether the call happens
  // does not. Wrap it so the same evidence is available on every engine, and
  // capture the inputs so the cause is measured rather than assumed.
  await page.addInitScript(() => {
    window.__scissor = [];
    for (const proto of [
      window.WebGL2RenderingContext?.prototype,
      window.WebGLRenderingContext?.prototype,
    ]) {
      if (!proto) continue;
      const original = proto.scissor;
      proto.scissor = function (x, y, w, h) {
        if (w < 0 || h < 0) {
          const c = this.canvas;
          window.__scissor.push({
            x, y, w, h,
            backing: `${c?.width}x${c?.height}`,
            client: `${c?.clientWidth}x${c?.clientHeight}`,
          });
        }
        return original.call(this, x, y, w, h);
      };
    }
  });

  await page.goto(`${BASE}/docs/components/${id}`, { waitUntil: "domcontentloaded" });
  // The demo mounts well after networkidle on the dev server — wait for it.
  // The first canvas is the hidden `layoutsubtree` source; the output is visible.
  const canvas = page.locator("canvas:visible").first();
  await canvas.waitFor({ state: "visible", timeout: 30000 });
  await page.waitForTimeout(2000);

  // Sweep the pointer across and beyond the demo, which is what pushes the
  // scissor rect off the canvas.
  const box = await canvas.boundingBox();
  if (box) {
    const pts = [
      [box.x + box.width * 0.5, box.y + box.height * 0.5],
      [box.x + box.width * 0.95, box.y + box.height * 0.5],
      [box.x + box.width + 200, box.y + box.height * 0.5], // past the right edge
      [box.x + box.width * 0.5, box.y - 200], // above the top edge
      [box.x + 2, box.y + 2],
    ];
    for (const [x, y] of pts) {
      await page.mouse.move(x, y, { steps: 12 });
      await page.waitForTimeout(350);
    }
  }

  // The lab's spec resizes the stage, and the docs demo never does. A shrink is
  // the suspected trigger: the engines track the pointer in `posX` and never
  // re-clamp it when the element gets narrower, so a stale `posX` wider than the
  // new clientWidth pushes the scissor origin past the canvas.
  for (const [w, h] of [[820, 640], [1440, 980], [700, 500], [1280, 900]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.mouse.move(w * 0.7, h * 0.4, { steps: 8 });
    await page.waitForTimeout(600);
  }
  await page.waitForTimeout(800);

  const tally = {};
  for (const e of errors) {
    const key = e.replace(/\d+/g, "N").slice(0, 70);
    tally[key] = (tally[key] ?? 0) + 1;
  }
  const bad = await page.evaluate(() => window.__scissor ?? []);
  console.log(`\n[${id}] canvas: ${box ? `${Math.round(box.width)}x${Math.round(box.height)}` : "none"}`);
  console.log(`  negative gl.scissor calls: ${bad.length}`);
  if (bad.length) console.log("  first:", JSON.stringify(bad[0]), "\n  last: ", JSON.stringify(bad.at(-1)));
  console.log(Object.keys(tally).length ? tally : "  no console errors");
  await page.close();
}

await browser.close();
