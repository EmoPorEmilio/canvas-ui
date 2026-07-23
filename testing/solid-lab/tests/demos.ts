/**
 * The demos the lab exposes, in sidebar order.
 *
 * Kept as a literal so Playwright can generate one test per component at
 * collection time. `lab.spec.ts` asserts this stays in sync with the app.
 */
export interface Demo {
  id: string;
  name: string;
  family: "live DOM" | "object";
}

export const DEMOS: Demo[] = [
  { id: "asciify", name: "Asciify", family: "live DOM" },
  { id: "bend", name: "Bend", family: "live DOM" },
  { id: "blaze", name: "Blaze", family: "live DOM" },
  { id: "bubble", name: "Bubble", family: "live DOM" },
  { id: "cloth", name: "Cloth", family: "live DOM" },
  { id: "clouds", name: "Clouds", family: "live DOM" },
  { id: "dithered-object", name: "Dithered Object", family: "object" },
  { id: "droplets", name: "Droplets", family: "live DOM" },
  { id: "glass", name: "Glass", family: "live DOM" },
  { id: "glass-object", name: "Glass Object", family: "object" },
  { id: "glitch", name: "Glitch", family: "live DOM" },
  { id: "grid", name: "Grid", family: "live DOM" },
  { id: "hex-float", name: "Hex Float", family: "live DOM" },
  { id: "laser", name: "Laser", family: "live DOM" },
  { id: "liquid", name: "Liquid", family: "live DOM" },
  { id: "magnify", name: "Magnify", family: "live DOM" },
  { id: "particle-object", name: "Particle Object", family: "object" },
  { id: "particle-reveal", name: "Particle Reveal", family: "live DOM" },
  { id: "particle-scroll", name: "Particle Scroll", family: "live DOM" },
  { id: "peel", name: "Peel", family: "live DOM" },
  { id: "retro-dither", name: "Retro Dither", family: "live DOM" },
  { id: "ripple", name: "Ripple", family: "live DOM" },
  { id: "shatter", name: "Shatter", family: "live DOM" },
  { id: "vhs", name: "VHS", family: "live DOM" },
];

/** Demos that wrap live HTML children (everything except the WebGL object ones). */
export const LIVE_DOM_DEMOS = DEMOS.filter((d) => d.family === "live DOM");
