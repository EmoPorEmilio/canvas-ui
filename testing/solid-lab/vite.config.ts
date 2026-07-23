import { existsSync } from "node:fs";
import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

import { labRoot, repo } from "./repo";

export default defineConfig({
  plugins: [tailwindcss(), solid()],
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
  build: {
    target: "esnext",
  },
});

/** Demo videos and fonts come from the repo's public dir when it has one. */
function pickPublicDir() {
  const candidate = path.join(repo, "public");
  return existsSync(candidate) ? candidate : false;
}
