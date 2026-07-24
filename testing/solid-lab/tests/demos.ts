/**
 * The demos the lab exposes, in sidebar order.
 *
 * Kept as a literal so Playwright can generate one test per component at
 * collection time. `solid.spec.ts` asserts this stays in sync with the app.
 */
export interface Demo {
  id: string;
  name: string;
  family: "live DOM" | "object";
  /**
   * The `premultipliedAlpha` the component's vanilla engine asks for.
   *
   * CONTRIBUTING.md says every context uses `true`, but seven engines pass
   * `false` upstream. Pinning the observed value keeps those visible while
   * still failing on a change. It is a property of the shared `*Vanilla.ts`
   * engine — no wrapper creates a context — so it is identical for React,
   * Vue, Svelte and Solid.
   */
  premultipliedAlpha: boolean;
  /**
   * Needs a longer budget on the html-in-canvas path.
   *
   * These effects re-rasterize their children every frame. On a real GPU that
   * is free; on the software rasterizer this host (and headless CI) falls back
   * to, one frame capture goes from ~100ms to ~2s, and a full mount / react /
   * resize / teardown pass overruns the default timeout. A property of the
   * environment, not of the wrapper — the same test finishes well inside
   * budget on the fallback path.
   */
  slowUnderNative?: true;
}

export const DEMOS: Demo[] = [
  { id: "asciify", name: "Asciify", family: "live DOM", premultipliedAlpha: false },
  { id: "bend", name: "Bend", family: "live DOM", premultipliedAlpha: false },
  { id: "blaze", name: "Blaze", family: "live DOM", premultipliedAlpha: true },
  { id: "bubble", name: "Bubble", family: "live DOM", premultipliedAlpha: true },
  { id: "cloth", name: "Cloth", family: "live DOM", premultipliedAlpha: true },
  { id: "clouds", name: "Clouds", family: "live DOM", premultipliedAlpha: true },
  { id: "dithered-object", name: "Dithered Object", family: "object", premultipliedAlpha: true },
  { id: "droplets", name: "Droplets", family: "live DOM", premultipliedAlpha: true },
  { id: "glass", name: "Glass", family: "live DOM", premultipliedAlpha: true },
  { id: "glass-object", name: "Glass Object", family: "object", premultipliedAlpha: true },
  { id: "glitch", name: "Glitch", family: "live DOM", premultipliedAlpha: true },
  { id: "grid", name: "Grid", family: "live DOM", premultipliedAlpha: true },
  { id: "hex-float", name: "Hex Float", family: "live DOM", premultipliedAlpha: true },
  { id: "laser", name: "Laser", family: "live DOM", premultipliedAlpha: true },
  { id: "liquid", name: "Liquid", family: "live DOM", premultipliedAlpha: true },
  { id: "magnify", name: "Magnify", family: "live DOM", premultipliedAlpha: true },
  { id: "particle-object", name: "Particle Object", family: "object", premultipliedAlpha: true },
  { id: "particle-reveal", name: "Particle Reveal", family: "live DOM", premultipliedAlpha: false },
  { id: "particle-scroll", name: "Particle Scroll", family: "live DOM", premultipliedAlpha: false },
  { id: "peel", name: "Peel", family: "live DOM", premultipliedAlpha: true },
  { id: "retro-dither", name: "Retro Dither", family: "live DOM", premultipliedAlpha: false },
  { id: "ripple", name: "Ripple", family: "live DOM", premultipliedAlpha: true },
  { id: "shatter", name: "Shatter", family: "live DOM", premultipliedAlpha: false, slowUnderNative: true },
  { id: "vhs", name: "VHS", family: "live DOM", premultipliedAlpha: false },
];

/** Demos that wrap live HTML children (everything except the WebGL object ones). */
export const LIVE_DOM_DEMOS = DEMOS.filter((d) => d.family === "live DOM");
