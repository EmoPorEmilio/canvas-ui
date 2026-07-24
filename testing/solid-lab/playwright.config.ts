import { defineConfig, devices, type Project } from "@playwright/test";

import { probeBrowsers } from "./browser-probe";

const BASE_URL = "http://127.0.0.1:4174";

/**
 * Headless Linux has no GPU, so every browser needs to be told to fall back to
 * a software rasterizer or `getContext("webgl2")` returns null and every
 * component silently renders nothing.
 */
const SOFTWARE_WEBGL_ARGS = ["--enable-unsafe-swiftshader"];
const FIREFOX_WEBGL_PREFS = {
  "webgl.force-enabled": true,
  "webgl.disabled": false,
  "gfx.webrender.all": true,
};

/**
 * Turns on the experimental html-in-canvas API (chrome://flags/#canvas-draw-element).
 * Bundled Chromium 149 exposes both `drawElementImage` and `requestPaint` with this
 * flag, which is what `supportsHtmlInCanvas()` probes for. System Chrome 144 only
 * ships `drawElement` and fails the probe, so the bundled build is used instead.
 */
const HTML_IN_CANVAS_ARGS = ["--enable-blink-features=CanvasDrawElement"];

const CHECKLIST = /checklist\.spec\.ts/;

const available = await probeBrowsers();

/**
 * Mirrors .github/PULL_REQUEST_TEMPLATE.md:
 *   - Tested in Chrome (with the html-in-canvas flag, if relevant)
 *   - Tested the WebGL overlay fallback (flag off / Safari / Firefox)
 */
const browserProjects: Project[] = [
  {
    name: "chromium-fallback",
    use: {
      ...devices["Desktop Chrome"],
      channel: undefined,
      launchOptions: { args: SOFTWARE_WEBGL_ARGS },
    },
  },
  {
    name: "chromium-native",
    use: {
      ...devices["Desktop Chrome"],
      channel: undefined,
      launchOptions: {
        args: [...SOFTWARE_WEBGL_ARGS, ...HTML_IN_CANVAS_ARGS],
      },
    },
  },
  // CONTRIBUTING.md: "Test in Safari as well as Chrome. Safari is the strictest
  // about alpha compositing and video decoding."
  { name: "webkit", use: { ...devices["Desktop Safari"] } },
  {
    name: "firefox",
    use: {
      ...devices["Desktop Firefox"],
      launchOptions: { firefoxUserPrefs: FIREFOX_WEBGL_PREFS },
    },
  },
].filter((project) => available[project.name] === undefined || !available[project.name]);

export default defineConfig({
  testDir: "./tests",
  outputDir: "./test-results",
  fullyParallel: false,
  workers: 2,
  // One test drives a component through ten steps, several of which wait on a
  // WebGL scene settling under a software rasterizer.
  timeout: 120_000,
  expect: { timeout: 10_000 },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    viewport: { width: 1280, height: 900 },
  },
  projects: [
    {
      // `npx tsc --noEmit` / `npm run lint` / `npm run build` on the target
      // repo. No browser; see tests/checklist.spec.ts.
      name: "checklist",
      testMatch: CHECKLIST,
    },
    ...browserProjects.map((project) => ({
      ...project,
      testIgnore: CHECKLIST,
      // The checklist runs a full Next build, which saturates every core. The
      // browsers here render through a software rasterizer, so competing for
      // CPU makes them miss frames and a component reads as blank. Waiting for
      // the checklist keeps the two off each other.
      dependencies: ["checklist"],
    })),
  ],
  webServer: {
    command: "npm run dev",
    url: BASE_URL,
    reuseExistingServer: true,
    timeout: 60_000,
  },
});
