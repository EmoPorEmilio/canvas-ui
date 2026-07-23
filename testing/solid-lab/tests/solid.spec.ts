import path from "node:path";

import { DEMOS } from "./demos";
import {
  canvasBackingSize,
  expect,
  expectPainted,
  expectPremultipliedAlpha,
  gotoDemo,
  listenerNet,
  liveContexts,
  settle,
  setGain,
  supportsHtmlInCanvas,
  supportsWebgl2,
  sweepPointer,
  test,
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

      await test.step("mounts and paints", async () => {
        await gotoDemo(page, demo.id);
        await sweepPointer(page);
        await expectPainted(page, `${demo.id} on first paint`);
        await expectPremultipliedAlpha(page);
      });

      await test.step("responds to reactive option changes", async () => {
        // The load-bearing Solid check for `setOptions`: a new value must reach
        // the vanilla instance without a remount.
        const before = await expectPainted(page, `${demo.id} before setOptions`);
        await setGain(page, 0.05);
        await settle(page, 20);
        const low = await expectPainted(page, `${demo.id} at gain 0.05`);
        await setGain(page, 1);
        await settle(page, 20);
        const high = await expectPainted(page, `${demo.id} at gain 1`);
        expect(
          low.hash !== high.hash || before.hash !== high.hash,
          `${demo.id}: the reactive option produced identical output at every value`,
        ).toBe(true);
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
        await page
          .locator('[data-testid="effect-stage"]')
          .screenshot({
            path: path.join("screenshots", project, `${demo.id}.png`),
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
        const listenersAfterFirst = await listenerNet(page);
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
          await listenerNet(page),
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
