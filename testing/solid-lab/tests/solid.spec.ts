import path from "node:path";

import { DEMOS } from "./demos";
import {
  canvasBackingSize,
  expect,
  expectPainted,
  expectPremultipliedAlpha,
  gotoDemo,
  lastElementDraw,
  liveContexts,
  liveInstance,
  settle,
  settledLiveListeners,
  setGain,
  supportsHtmlInCanvas,
  supportsWebgl2,
  sweepPointer,
  test,
  vanillaLog,
} from "./fixtures";

/**
 * Console noise that says nothing about the components: headless Linux has no
 * GPU, so browsers narrate their fallback to a software rasterizer.
 */
const IGNORED_CONSOLE = [
  /swiftshader/i,
  /software (webgl|rendering)/i,
  /GPU stall/i,
  /Automatic fallback to software/i,
  /WebGL.*performance caveat/i,

  // The two below are pre-existing engine bugs, not wrapper bugs. They are
  // allowlisted so this suite keeps answering the question it exists to answer
  // — "do the Solid wrappers behave like the others?" — instead of failing on
  // defects every framework shares. See FINDINGS.md §5 for the evidence and the
  // proposed fixes; both should go upstream as their own change.

  // WebKit only, and only after a resize. `sx`/`sy` are clamped at the low end
  // but never at the high end, so `output.width - sx` goes negative once the
  // scissor origin passes the canvas. Reproduced on the docs site's React
  // demos (Glass x5, Magnify x4), so it is not Solid's.
  /INVALID_VALUE: scissor: size < 0/,

  // CloudsVanilla.ts observes the same element its resize callback resizes, so
  // the browser reports an undelivered-notification loop. Spec-defined and
  // informational — rendering still converges — but the feedback edge is real.
  /ResizeObserver loop completed with undelivered notifications/,
];

const NATIVE_PROJECT = "chromium-native";

test.describe("environment", () => {
  test("the browser can render what the components need", async ({
    page,
  }, testInfo) => {
    await page.goto("/");
    expect(
      await supportsWebgl2(page),
      "no WebGL2 context — every component would silently render nothing",
    ).toBe(true);

    const native = await supportsHtmlInCanvas(page);
    expect(
      native,
      `project "${testInfo.project.name}" html-in-canvas support`,
    ).toBe(testInfo.project.name === NATIVE_PROJECT);
  });

  test("the demo list matches the app", async ({ page }) => {
    await page.goto("/");
    const rendered = await page
      .getByRole("navigation", { name: "Solid component examples" })
      .getByRole("button")
      .allInnerTexts();
    expect(rendered.map((text) => text.trim())).toEqual(
      DEMOS.map((demo) => demo.name),
    );
  });
});

for (const demo of DEMOS) {
  test.describe(demo.name, () => {
    test(`${demo.id} renders, reacts, and tears down cleanly`, async ({
      page,
      issues,
    }, testInfo) => {
      const project = testInfo.project.name;
      if (demo.slowUnderNative && project === NATIVE_PROJECT) test.slow();

      await test.step("mounts and paints", async () => {
        await gotoDemo(page, demo.id);
        await sweepPointer(page);
        await expectPainted(page, `${demo.id} on first paint`);
        await expectPremultipliedAlpha(page, demo.premultipliedAlpha);
      });

      await test.step("captures live DOM into the canvas", async () => {
        // Guards the failure mode where the wrapper hands the engine an
        // element from the previous render: painting continues on schedule and
        // rasterizes nothing, which no screenshot assertion reliably catches.
        if (project !== NATIVE_PROJECT || demo.family === "object") return;
        const drawn = await lastElementDraw(page);
        expect(drawn, `${demo.id}: drawElementImage was never called`).not.toBeNull();
        expect(
          drawn!.connected,
          `${demo.id}: the engine is rasterizing a detached element ("${drawn!.text}")`,
        ).toBe(true);
        expect(
          Math.min(drawn!.width, drawn!.height),
          `${demo.id}: the captured element is ${drawn!.width}x${drawn!.height}`,
        ).toBeGreaterThan(0);
      });

      await test.step("responds to reactive option changes", async () => {
        // The load-bearing Solid check: a new prop value must reach the live
        // vanilla instance through `setOptions`, without tearing it down.
        //
        // Asserted on the engine's own call log rather than on pixels — these
        // effects animate and follow the pointer, so two captures at the same
        // option value differ by as much as two captures at different ones.
        const before = await vanillaLog(page);
        const live = liveInstance(before);
        expect(live, `${demo.id}: no live vanilla instance to update`).not.toBeNull();

        await setGain(page, 0.05);
        await setGain(page, 1);

        const added = (await vanillaLog(page)).slice(before.length);
        expect(
          added.filter((event) => event.type === "create"),
          `${demo.id}: changing a prop re-created the instance instead of updating it`,
        ).toEqual([]);

        const updates = added.filter((event) => event.type === "setOptions");
        expect(
          updates.length,
          `${demo.id}: moving the slider never reached setOptions`,
        ).toBeGreaterThanOrEqual(2);
        expect(
          updates.map((event) => event.id),
          `${demo.id}: setOptions landed on an instance that is not the live one`,
        ).toEqual(updates.map(() => live));
        expect(
          new Set(updates.map((event) => JSON.stringify(event.options))).size,
          `${demo.id}: every setOptions call carried the same values`,
        ).toBeGreaterThan(1);

        await expectPainted(page, `${demo.id} after option changes`);
      });

      await test.step("keeps child DOM live", async () => {
        const fixture = page.getByTestId("fixture-content");
        if ((await fixture.count()) === 0) {
          expect(demo.family, `${demo.id} has no live-DOM fixture`).toBe(
            "object",
          );
          return;
        }
        const counter = fixture.locator("strong").first();
        const before = await counter.innerText();
        await page
          .getByRole("button", { name: "Update child DOM" })
          .filter({ visible: true })
          .click();
        await expect(counter).not.toHaveText(before);
        await settle(page);
      });

      await test.step("reflects alternate state", async () => {
        const toggle = page.getByRole("switch", { name: "Alternate state" });
        await expect(toggle).toHaveAttribute("aria-checked", "false");
        await toggle.click();
        await expect(toggle).toHaveAttribute("aria-checked", "true");
        await settle(page, 20);
        await expectPainted(page, `${demo.id} in alternate state`);
      });

      await test.step("tracks the stage through a resize", async () => {
        const before = await canvasBackingSize(page);
        expect(before, `${demo.id}: no canvas in the stage`).not.toBeNull();
        await page
          .getByRole("button", { name: "Test resize" })
          .filter({ visible: true })
          .click();
        await settle(page, 20);
        const after = await canvasBackingSize(page);
        expect(after!.clientWidth).toBeLessThan(before!.clientWidth);
        // The backing store must follow the CSS box, scaled by DPR, or the
        // effect renders at the wrong resolution.
        expect(
          Math.abs(after!.width - after!.clientWidth * after!.dpr),
          `${demo.id}: backing store ${after!.width}px vs ${after!.clientWidth}css × ${after!.dpr}dpr`,
        ).toBeLessThanOrEqual(Math.ceil(after!.dpr) + 1);
        await page
          .getByRole("button", { name: "Use full preview" })
          .filter({ visible: true })
          .click();
        await settle(page, 20);
      });

      await test.step("captures a gallery screenshot", async () => {
        // Clipped page shot rather than `locator.screenshot`: several stages
        // float or auto-rotate, so Playwright's "wait for the element to be
        // stable" step never settles and the test dies on the timeout.
        const box = await page
          .locator('[data-testid="effect-stage"]')
          .boundingBox();
        expect(box, `${demo.id}: the stage has no box to capture`).not.toBeNull();
        await page.screenshot({
          path: path.join("screenshots", project, `${demo.id}.png`),
          clip: box!,
          animations: "disabled",
        });
      });

      await test.step("survives a remount", async () => {
        const host = page.locator("[data-mount-key]");
        const before = await host.getAttribute("data-mount-key");
        await page
          .getByRole("button", { name: "Remount" })
          .filter({ visible: true })
          .click();
        await expect(host).not.toHaveAttribute("data-mount-key", before!);
        await settle(page, 20);
        await expectPainted(page, `${demo.id} after remount`);
      });

      await test.step("releases everything on unmount", async () => {
        const unmount = () =>
          page
            .getByRole("button", { name: "Unmount" })
            .filter({ visible: true })
            .click();
        const mount = () =>
          page
            .getByRole("button", { name: "Mount", exact: true })
            .filter({ visible: true })
            .click();

        await unmount();
        await expect(page.locator("[data-mount-key]")).toHaveCount(0);
        await expect(page.getByText("Component unmounted")).toBeVisible();
        await settle(page);
        // Teardown is not all synchronous — the object components finish
        // disposing a loader a few frames after `destroy()` returns, so the
        // first reading has to be the settled one or the second cycle looks
        // like it removed listeners the first cycle never did.
        const listenersAfterFirst = await settledLiveListeners(page);
        const contextsAfterFirst = await liveContexts(page);

        // A second mount/unmount cycle must land on the same counts. Comparing
        // cycles rather than an absolute baseline keeps the app's own
        // listeners out of the measurement.
        await mount();
        await expect(page.locator("[data-mount-key]")).toHaveCount(1);
        await settle(page, 20);
        await unmount();
        await expect(page.locator("[data-mount-key]")).toHaveCount(0);
        await settle(page);

        expect(
          await settledLiveListeners(page),
          `${demo.id}: window/document listeners accumulate across mount cycles`,
        ).toBe(listenersAfterFirst);
        expect(
          await liveContexts(page),
          `${demo.id}: drawing contexts stay attached after unmount`,
        ).toBe(contextsAfterFirst);
      });

      const real = issues.messages.filter(
        (message) => !IGNORED_CONSOLE.some((pattern) => pattern.test(message)),
      );
      expect(real, `${demo.id} logged runtime errors`).toEqual([]);
    });
  });
}
