import { test as base, expect, type Page } from "@playwright/test";
import { PNG } from "pngjs";

interface GlCanvasRecord {
  /** Whether the canvas is still in the document. */
  connected: boolean;
  /** The `premultipliedAlpha` the component actually asked for. */
  premultipliedAlpha: boolean;
}

declare global {
  interface Window {
    __listenerNet: () => number;
    __liveContexts: () => number;
    __glCanvases: () => GlCanvasRecord[];
  }
}

export interface PageIssues {
  /** Console `error` entries and uncaught exceptions, in order. */
  messages: string[];
}

export const test = base.extend<{ issues: PageIssues }>({
  issues: async ({ page }, use) => {
    const issues: PageIssues = { messages: [] };

    await page.addInitScript(() => {
      // Net window/document listener count, for the post-unmount leak check.
      let net = 0;
      const add = EventTarget.prototype.addEventListener;
      const remove = EventTarget.prototype.removeEventListener;
      EventTarget.prototype.addEventListener = function (...args) {
        if (this === window || this === document) net += 1;
        return add.apply(this, args as Parameters<typeof add>);
      };
      EventTarget.prototype.removeEventListener = function (...args) {
        if (this === window || this === document) net -= 1;
        return remove.apply(this, args as Parameters<typeof remove>);
      };
      window.__listenerNet = () => net;

      // Every canvas that ever got a drawing context, with the WebGL attributes
      // it was created with. Backs both the leak check and the premultiplied
      // alpha check CONTRIBUTING.md calls out.
      const seen = new Map<HTMLCanvasElement, boolean | null>();
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (
        this: HTMLCanvasElement,
        ...args: [string, unknown?]
      ) {
        const context = (
          getContext as (
            this: HTMLCanvasElement,
            ...a: [string, unknown?]
          ) => RenderingContext | null
        ).apply(this, args);
        if (context) {
          const gl =
            context instanceof WebGLRenderingContext ||
            (typeof WebGL2RenderingContext !== "undefined" &&
              context instanceof WebGL2RenderingContext)
              ? (context as WebGLRenderingContext)
              : null;
          seen.set(
            this,
            gl ? Boolean(gl.getContextAttributes()?.premultipliedAlpha) : null,
          );
        }
        return context;
      } as typeof HTMLCanvasElement.prototype.getContext;
      window.__liveContexts = () =>
        [...seen.keys()].filter((canvas) => document.contains(canvas)).length;
      window.__glCanvases = () =>
        [...seen.entries()]
          .filter(([, premultiplied]) => premultiplied !== null)
          .map(([canvas, premultiplied]) => ({
            connected: document.contains(canvas),
            premultipliedAlpha: premultiplied as boolean,
          }));
    });

    page.on("console", (message) => {
      if (message.type() === "error") issues.messages.push(message.text());
    });
    page.on("pageerror", (error) => issues.messages.push(error.message));

    await use(issues);
  },
});

export { expect };

/** True when the browser exposes the html-in-canvas API the components probe for. */
export async function supportsHtmlInCanvas(page: Page) {
  return page.evaluate(() => {
    const probe = document.createElement("canvas") as HTMLCanvasElement & {
      requestPaint?: () => void;
    };
    const ctx = probe.getContext("2d") as
      | (CanvasRenderingContext2D & { drawElementImage?: unknown })
      | null;
    return Boolean(
      ctx &&
        typeof ctx.drawElementImage === "function" &&
        typeof probe.requestPaint === "function",
    );
  });
}

/** True when the browser can create the WebGL2 context every component needs. */
export async function supportsWebgl2(page: Page) {
  return page.evaluate(() =>
    Boolean(document.createElement("canvas").getContext("webgl2")),
  );
}

/** Opens a demo by id and waits for its first painted frames. */
export async function gotoDemo(page: Page, id: string) {
  await page.goto(`/#${id}`);
  const host = page.locator("[data-mount-key]");
  await host.waitFor();
  await expect(host).toHaveAttribute("data-mount-key", new RegExp(`^${id}:`));
  await settle(page);
}

/** Waits for a handful of animation frames so the render loop has produced output. */
export async function settle(page: Page, frames = 12) {
  await page.evaluate(
    (count) =>
      new Promise<void>((resolve) => {
        let left = count;
        const tick = () =>
          left-- <= 0 ? resolve() : requestAnimationFrame(tick);
        requestAnimationFrame(tick);
      }),
    frames,
  );
}

export interface StageImage {
  /** Number of distinct RGB colors in the sampled image. */
  colors: number;
  /** Fraction of pixels that differ from the most common color. */
  variance: number;
  /** Cheap perceptual fingerprint for before/after comparison. */
  hash: string;
}

/** Screenshots the preview stage and summarizes what was actually drawn. */
export async function readStage(page: Page): Promise<StageImage> {
  const buffer = await page
    .locator('[data-testid="effect-stage"]')
    .screenshot({ animations: "disabled" });
  return summarize(buffer);
}

export function summarize(buffer: Buffer): StageImage {
  const png = PNG.sync.read(buffer);
  const counts = new Map<number, number>();
  // Sample on a grid; full-resolution counting is needlessly slow here.
  const step = 4;
  let sampled = 0;
  const buckets = new Array(64).fill(0);
  for (let y = 0; y < png.height; y += step) {
    for (let x = 0; x < png.width; x += step) {
      const i = (png.width * y + x) << 2;
      const r = png.data[i];
      const g = png.data[i + 1];
      const b = png.data[i + 2];
      const key = (r << 16) | (g << 8) | b;
      counts.set(key, (counts.get(key) ?? 0) + 1);
      sampled += 1;
      buckets[((r >> 6) << 4) | ((g >> 6) << 2) | (b >> 6)] += 1;
    }
  }
  const dominant = Math.max(...counts.values());
  return {
    colors: counts.size,
    variance: sampled === 0 ? 0 : 1 - dominant / sampled,
    hash: buckets
      .map((n) => Math.round((n / Math.max(sampled, 1)) * 255))
      .join(","),
  };
}

/** Asserts the stage is not a flat fill — something was actually rendered. */
export async function expectPainted(page: Page, context: string) {
  const stage = await readStage(page);
  expect(
    stage.variance,
    `${context}: stage looks like a flat fill (${stage.colors} colors)`,
  ).toBeGreaterThan(0.05);
  return stage;
}

/**
 * CONTRIBUTING.md: "WebGL canvases composite with premultiplied alpha. Shaders
 * must output `rgb * alpha` and contexts use `premultipliedAlpha: true`."
 */
export async function expectPremultipliedAlpha(page: Page) {
  const canvases = await page.evaluate(() => window.__glCanvases());
  const offenders = canvases.filter((c) => c.connected && !c.premultipliedAlpha);
  expect(
    offenders.length,
    `${offenders.length} mounted WebGL context(s) requested premultipliedAlpha: false`,
  ).toBe(0);
  return canvases;
}

/** Drags the reactive-option slider to a normalized position. */
export async function setGain(page: Page, value: number) {
  await page.locator("#gain").evaluate((element, next) => {
    const input = element as HTMLInputElement;
    input.value = String(next);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }, value);
  await settle(page);
}

/** Moves the pointer across the stage, which most effects react to. */
export async function sweepPointer(page: Page) {
  const box = await page.locator('[data-testid="effect-stage"]').boundingBox();
  if (!box) return;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width * 0.2, y);
  for (let i = 1; i <= 6; i += 1) {
    await page.mouse.move(box.x + box.width * (0.2 + i * 0.1), y, { steps: 3 });
  }
  await settle(page);
}

export async function listenerNet(page: Page) {
  return page.evaluate(() => window.__listenerNet());
}

export async function liveContexts(page: Page) {
  return page.evaluate(() => window.__liveContexts());
}

/**
 * The backing-store size of the effect's output canvas, in device pixels.
 *
 * Components mount several canvases (offscreen sources, ping-pong buffers);
 * the visible output is the largest one on screen.
 */
export async function canvasBackingSize(page: Page) {
  return page.evaluate(() => {
    const canvases = [
      ...document.querySelectorAll<HTMLCanvasElement>(
        '[data-testid="effect-stage"] canvas',
      ),
    ];
    const canvas = canvases
      .map((element) => ({ element, rect: element.getBoundingClientRect() }))
      .sort((a, b) => b.rect.width * b.rect.height - a.rect.width * a.rect.height)[0]
      ?.element;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    return {
      width: canvas.width,
      height: canvas.height,
      clientWidth: Math.round(rect.width),
      clientHeight: Math.round(rect.height),
      dpr: window.devicePixelRatio,
    };
  });
}
