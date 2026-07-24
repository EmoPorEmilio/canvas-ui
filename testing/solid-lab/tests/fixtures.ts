import { test as base, expect, type Page } from "@playwright/test";
import { PNG } from "pngjs";

interface GlCanvasRecord {
  /** Whether the canvas is still in the document. */
  connected: boolean;
  /** The `premultipliedAlpha` the component actually asked for. */
  premultipliedAlpha: boolean;
}

/** The last element the engine captured through `ctx.drawElementImage`. */
export interface ElementDraw {
  /** In the document? A detached element rasterizes to nothing, silently. */
  connected: boolean;
  width: number;
  height: number;
  text: string;
  /** How many times `drawElementImage` has been called on the page. */
  count: number;
}

/**
 * A call on a vanilla instance, recorded by the lab's Vite plugin. `id` is
 * unique per created instance, so an update landing on a destroyed instance is
 * visible rather than invisible.
 */
export interface VanillaEvent {
  type: "create" | "create-failed" | "setOptions" | "destroy";
  id?: number;
  name: string;
  options?: Record<string, unknown>;
}

declare global {
  interface Window {
    __liveListeners: () => number;
    __liveContexts: () => number;
    __glCanvases: () => GlCanvasRecord[];
    __lastElementDraw: () => ElementDraw | null;
    __vanillaLog?: VanillaEvent[];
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
      // Live window/document listener registrations, for the post-unmount leak
      // check.
      //
      // Counting add/remove *calls* is not the same thing. Teardown code
      // routinely calls `removeEventListener` for a handler it never
      // registered, or removes the same one twice; the DOM treats both as
      // no-ops. A call counter reads them as removals and drifts negative,
      // which is how "listeners accumulate" ended up firing on a count that
      // had gone *down*. Keying on what `addEventListener` itself dedupes on —
      // target, type, listener, capture — makes those no-ops no-ops here too.
      const live = new Map<EventTarget, Set<string>>();
      const ids = new WeakMap<object, number>();
      let nextId = 0;
      const keyOf = (type: string, listener: unknown, options: unknown) => {
        const capture =
          typeof options === "boolean"
            ? options
            : Boolean((options as AddEventListenerOptions | null)?.capture);
        if (typeof listener !== "object" && typeof listener !== "function")
          return `${type}|nil|${capture}`;
        if (listener === null) return `${type}|nil|${capture}`;
        let id = ids.get(listener as object);
        if (id === undefined) ids.set(listener as object, (id = (nextId += 1)));
        return `${type}|${id}|${capture}`;
      };

      const add = EventTarget.prototype.addEventListener;
      const remove = EventTarget.prototype.removeEventListener;
      EventTarget.prototype.addEventListener = function (...args) {
        const [type, listener, options] = args;
        if (this === window || this === document) {
          let keys = live.get(this);
          if (!keys) live.set(this, (keys = new Set()));
          const key = keyOf(type, listener, options);
          const settings = typeof options === "object" ? options : null;
          // `once` and `signal` listeners unregister themselves without ever
          // reaching `removeEventListener`, so track their exits directly.
          if (settings?.once) {
            add.call(this, type, () => keys.delete(key), { once: true });
          }
          if (settings?.signal) {
            add.call(settings.signal, "abort", () => keys.delete(key), {
              once: true,
            });
          }
          keys.add(key);
        }
        return add.apply(this, args as Parameters<typeof add>);
      };
      EventTarget.prototype.removeEventListener = function (...args) {
        const [type, listener, options] = args;
        if (this === window || this === document)
          live.get(this)?.delete(keyOf(type, listener, options));
        return remove.apply(this, args as Parameters<typeof remove>);
      };
      window.__liveListeners = () =>
        [...live.values()].reduce((total, keys) => total + keys.size, 0);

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

      // What the html-in-canvas path is actually rasterizing. A wrapper that
      // hands the engine a stale element still paints on schedule — it just
      // paints nothing, and `drawElementImage` does not complain.
      //
      // The hook itself has to stay cheap. Shatter draws once per shard per
      // frame, so measuring the element here forced a synchronous layout
      // hundreds of times a frame and left the page too slow for Playwright's
      // actionability checks to ever pass. Record only what is free at draw
      // time; measure when the test asks.
      let lastElement: Element | null = null;
      let lastConnected = false;
      let drawCount = 0;
      const contextProto = CanvasRenderingContext2D.prototype as unknown as {
        drawElementImage?: (element: Element, x: number, y: number) => void;
      };
      const drawElementImage = contextProto.drawElementImage;
      if (drawElementImage) {
        contextProto.drawElementImage = function (
          this: CanvasRenderingContext2D,
          element: Element,
          x: number,
          y: number,
        ) {
          drawCount += 1;
          lastElement = element;
          lastConnected = element.isConnected;
          return drawElementImage.call(this, element, x, y);
        };
      }
      window.__lastElementDraw = () => {
        if (!lastElement) return null;
        const box = lastElement.getBoundingClientRect();
        return {
          // Measured when it mattered: an element detached at draw time
          // rasterizes to nothing however it measures afterwards.
          connected: lastConnected,
          width: Math.round(box.width),
          height: Math.round(box.height),
          text: (lastElement.textContent ?? "").trim().slice(0, 60),
          count: drawCount,
        };
      };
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
  /** Grid-sampled RGB bytes, for `difference()`. */
  pixels: Uint8Array;
}

/**
 * Screenshots the preview stage and summarizes what was actually drawn.
 *
 * Sweeps the pointer first. Most of these effects are pointer-driven and decay
 * to fully transparent when the pointer is idle, which in the fallback path
 * looks exactly like "the component rendered nothing".
 */
export async function readStage(page: Page): Promise<StageImage> {
  await sweepPointer(page);
  // A clipped page shot rather than `locator.screenshot`: several effects
  // float, auto-rotate, or keep animating in their alternate state, so
  // Playwright's "wait for the element to be stable" step never settles and
  // the read dies on the test timeout instead of returning pixels.
  const stage = page.locator('[data-testid="effect-stage"]');
  await stage.scrollIntoViewIfNeeded();
  const box = await stage.boundingBox();
  if (!box) throw new Error("the effect stage has no box to capture");
  const buffer = await page.screenshot({ clip: box, animations: "disabled" });
  return summarize(buffer);
}

export function summarize(buffer: Buffer): StageImage {
  const png = PNG.sync.read(buffer);
  const counts = new Map<number, number>();
  // Sample on a grid; full-resolution counting is needlessly slow here.
  const step = 4;
  const pixels: number[] = [];
  for (let y = 0; y < png.height; y += step) {
    for (let x = 0; x < png.width; x += step) {
      const i = (png.width * y + x) << 2;
      const r = png.data[i];
      const g = png.data[i + 1];
      const b = png.data[i + 2];
      counts.set((r << 16) | (g << 8) | b, (counts.get((r << 16) | (g << 8) | b) ?? 0) + 1);
      pixels.push(r, g, b);
    }
  }
  const sampled = pixels.length / 3;
  const dominant = counts.size === 0 ? 0 : Math.max(...counts.values());
  return {
    colors: counts.size,
    variance: sampled === 0 ? 0 : 1 - dominant / sampled,
    pixels: Uint8Array.from(pixels),
  };
}

/** Mean absolute per-channel difference between two stage captures, in 0-255. */
export function difference(a: StageImage, b: StageImage) {
  if (a.pixels.length !== b.pixels.length) return Number.NaN;
  let sum = 0;
  for (let i = 0; i < a.pixels.length; i += 1)
    sum += Math.abs(a.pixels[i] - b.pixels[i]);
  return sum / a.pixels.length;
}

/**
 * Asserts the stage is not a flat fill — something was actually rendered.
 *
 * Deliberately loose. A blank stage measures ~9 colors at ~0.0004 variance; a
 * WebGL object floating in an otherwise empty preview measures ~94 colors at
 * ~0.04, and the busiest effects reach ~1200 at ~0.5. The floor only has to
 * separate "rendered nothing" from the quietest real output.
 */
export async function expectPainted(page: Page, context: string) {
  const stage = await readStage(page);
  const detail = `${stage.colors} colors, ${stage.variance.toFixed(4)} variance`;
  expect(stage.colors, `${context}: stage looks blank (${detail})`).toBeGreaterThan(16);
  expect(
    stage.variance,
    `${context}: stage looks like a flat fill (${detail})`,
  ).toBeGreaterThan(0.01);
  return stage;
}

/**
 * CONTRIBUTING.md: "WebGL canvases composite with premultiplied alpha. Shaders
 * must output `rgb * alpha` and contexts use `premultipliedAlpha: true`."
 *
 * Seven vanilla engines deviate from that upstream, so this pins the observed
 * value per component instead of demanding `true` everywhere: a regression in
 * either direction fails, and the deviations stay visible rather than being
 * silently tolerated. Nothing here is framework-specific — the wrappers do not
 * create contexts.
 */
export async function expectPremultipliedAlpha(page: Page, expected: boolean) {
  const canvases = await page.evaluate(() => window.__glCanvases());
  const mounted = canvases.filter((canvas) => canvas.connected);
  expect(mounted.length, "no mounted WebGL context to inspect").toBeGreaterThan(
    0,
  );
  expect(
    mounted.map((canvas) => canvas.premultipliedAlpha),
    "premultipliedAlpha the engine asked for",
  ).toEqual(mounted.map(() => expected));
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

/** Every recorded call on a vanilla instance, oldest first. */
export async function vanillaLog(page: Page) {
  return page.evaluate(() => window.__vanillaLog ?? []);
}

/** The id of the instance that is currently alive, or null. */
export function liveInstance(events: VanillaEvent[]) {
  const destroyed = new Set(
    events.filter((e) => e.type === "destroy").map((e) => e.id),
  );
  const alive = events.filter((e) => e.type === "create" && !destroyed.has(e.id));
  return alive.at(-1)?.id ?? null;
}

export async function lastElementDraw(page: Page) {
  return page.evaluate(() => window.__lastElementDraw());
}

/** Window/document listeners currently registered, page-wide. */
export async function liveListeners(page: Page) {
  return page.evaluate(() => window.__liveListeners());
}

/**
 * `liveListeners` once it stops moving.
 *
 * Some teardown lands after `destroy()` returns — the three.js object
 * components dispose a loader and its worker over the following frames. Read
 * too early and the count is still falling, and the comparison between two
 * mount cycles measures the timing of the read rather than the cleanup.
 */
export async function settledLiveListeners(page: Page, quietFrames = 20) {
  let previous = await liveListeners(page);
  for (let attempt = 0; attempt < 15; attempt += 1) {
    await settle(page, quietFrames);
    const current = await liveListeners(page);
    if (current === previous) return current;
    previous = current;
  }
  return previous;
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
