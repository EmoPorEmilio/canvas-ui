# Solid lab

A Vite + Solid app that mounts all 24 Canvas UI Solid wrappers and a Playwright
suite that exercises them, including the `.github/PULL_REQUEST_TEMPLATE.md`
checklist.

It imports the components straight out of a canvas-ui checkout rather than
copying them, so it always tests the real files.

What it has turned up so far — a wrapper bug, the shadcn install path, and the
limits of this host — is written up in [FINDINGS.md](./FINDINGS.md).

## Run it

```sh
npm install
npm run dev        # http://127.0.0.1:4174
npm test           # checklist + every browser project
npm run report     # open the last HTML report
```

`npm test` starts the dev server itself, so `npm run dev` is only for poking at
a component by hand.

## Which checkout gets tested

By default: the repository's **main** worktree — where the branch under review
is checked out and where `node_modules` lives, so uncommitted component edits
are exercised as-is. Override it explicitly:

```sh
CANVAS_UI_REPO=/path/to/canvas-ui npm test
```

## Projects

| Project | Covers |
| --- | --- |
| `checklist` | `npx tsc --noEmit`, `npm run lint`, `npm run build` on the target checkout — the whole of `.github/workflows/ci.yml` |
| `chromium-fallback` | Chrome with the flag off: the WebGL overlay path most browsers take today |
| `chromium-native` | Chrome with `--enable-blink-features=CanvasDrawElement`: live DOM captured into the canvas |
| `webkit` | Safari, which CONTRIBUTING.md calls out as strictest about alpha compositing |
| `firefox` | Second fallback engine |

The browser projects depend on `checklist`, so the repo build finishes before
any of them start — a Next build saturates every core, and browsers rendering
through a software rasterizer drop frames and read as blank when they have to
compete for CPU.

Run one with `npm test -- --project=chromium-native`, or all four browsers
without the slow repo build via `npm run test:browsers` (it passes `--no-deps`,
which is what skips the checklist).

`test:browsers` already names every project, so `npm run test:browsers --
--project=webkit` *appends* rather than replaces and you get the whole matrix.
For a single browser without the repo build, go through Playwright directly:

```sh
npx playwright test --no-deps --project=webkit
```

### Headless quirks worth knowing

- Headless Linux has no GPU. Chromium needs `--enable-unsafe-swiftshader` and
  Firefox needs `webgl.force-enabled` or `getContext("webgl2")` returns null
  and every component silently renders nothing. Both are set in
  `playwright.config.ts`.
- Bundled Chromium 149 is used for the native project, not system Chrome.
  Chrome 144 ships `drawElement` but not `requestPaint`, so it fails the
  `supportsHtmlInCanvas()` probe the components use.
- WebKit and Firefox need system libraries Playwright does not bundle — 187
  packages for WebKit, since it is GTK-based on Linux. A browser that cannot
  launch is dropped from the run with a note rather than failing every test
  identically:

  ```sh
  sudo npx playwright install-deps webkit
  ```

  Install them. WebKit was the only engine to fail anything, and both failures
  were real pre-existing engine bugs ([FINDINGS.md](./FINDINGS.md) §5).

## What each component is checked for

One test per component, as named steps:

1. **mounts and paints** — the stage is not a flat fill after a pointer sweep,
   and every mounted WebGL context asked for `premultipliedAlpha: true`.
2. **captures live DOM into the canvas** — on the native project, the element
   handed to `drawElementImage` is the one currently in the document and has a
   non-zero box. This is the step that caught the wrapper bug in
   [FINDINGS.md](./FINDINGS.md): a stale element keeps painting on schedule
   while rasterizing nothing, so no screenshot assertion catches it.
3. **responds to reactive option changes** — moving the slider reaches the
   vanilla instance through `setOptions` and visibly changes the output without
   a remount.
4. **keeps child DOM live** — mutating a child updates the rendered content,
   which is what proves the wrapper captured children correctly.
5. **reflects alternate state** — a second reactive prop, toggled.
6. **tracks the stage through a resize** — the backing store follows the CSS box
   times DPR.
7. **captures a gallery screenshot** — `screenshots/<project>/<id>.png`, for the
   visual pass CONTRIBUTING.md asks a human to do.
8. **survives a remount**.
9. **releases everything on unmount** — two mount/unmount cycles must land on
   the same window listener and live-context counts, so `destroy()` is verified
   without needing an absolute baseline.

Console errors and uncaught exceptions fail the test, minus a small allowlist
for the software-rasterizer warnings headless browsers emit.

## One-off tools

`tools/keys-select.mjs` walks the docs site's select with the keyboard —
Tab, Enter, arrows, typeahead, Escape, preference sync, reload. It points at
the docs dev server rather than this lab:

```sh
node tools/keys-select.mjs http://127.0.0.1:4321
```

`tools/react-ab.mjs` runs the docs site's **React** demos through the same
pointer sweep and resize sequence the suite uses, and instruments `gl.scissor`
so a bad call is caught whether or not the browser logs it. It is how a failure
here gets attributed: if React reproduces it, the bug is in the shared engine,
not the Solid wrapper. Takes the engine as an argument — run all three before
concluding anything is browser-specific, because Chromium and Firefox make the
same invalid call Safari reports and say nothing.

```sh
node tools/react-ab.mjs http://127.0.0.1:4321 webkit
```

`tools/scissor-visual.mjs` captures a burst of frames across the shrink that
triggers it, to judge whether a bad call is actually visible. Point it at two
servers, or at one server with the change toggled through HMR — comparing two
different branches confounds it with whatever else differs between them.

All three tools need a docs dev server, and must be run from this directory so
`playwright` resolves.
