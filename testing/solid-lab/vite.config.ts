import { existsSync } from "node:fs";
import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

import { labRoot, repo } from "./repo";
import { instrumentVanillaEngines } from "./vanilla-instrumentation";

export default defineConfig({
  plugins: [instrumentVanillaEngines(), tailwindcss(), solid()],
  publicDir: pickPublicDir(),
  resolve: {
    alias: {
      "@canvasui": path.join(repo, "src"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 4174,
    strictPort: true,
    fs: {
      // Component sources live outside this project root.
      allow: [labRoot, repo],
    },
  },
  optimizeDeps: {
    // three's `addons/*` specifiers resolve through package exports, which the
    // dependency scanner does not follow. Left to discovery, the first demo to
    // pull one gets it optimized mid-session and Vite answers with a full page
    // reload — which lands between `page.goto` and the first `page.evaluate`
    // and fails the test with "execution context was destroyed". Naming them
    // here pre-bundles them at server start instead.
    include: [
      "three/addons/controls/OrbitControls.js",
      "three/addons/loaders/DRACOLoader.js",
      "three/addons/loaders/GLTFLoader.js",
      "three/addons/loaders/SVGLoader.js",
      "three/addons/utils/BufferGeometryUtils.js",
    ],
  },
  build: {
    target: "esnext",
  },
});

/** Demo videos and fonts come from the repo's public dir when it has one. */
function pickPublicDir() {
  const candidate = path.join(repo, "public");
  return existsSync(candidate) ? candidate : false;
}
