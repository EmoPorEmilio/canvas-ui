# Solid support — verification findings

Evidence gathered for the Solid wrapper PR to `DavidHDev/canvas-ui`. Written so
the next contribution can start from what was already established rather than
re-deriving it.

Everything below was produced by the harness in this directory plus a scratch
consumer app built from nothing but `npm create vite` and `shadcn add`.

## 1. A real bug in the Solid wrappers, found and fixed

**Symptom.** On the html-in-canvas path, every live-DOM Solid component painted
pure black in a fresh consumer app. Nothing errored — the canvas mounted, the
engine ran, the child DOM was present and interactive. It just rasterized
nothing.

**Cause.** The wrappers render the content div in two mutually exclusive JSX
branches — inside `<canvas layoutsubtree>` when native, as a sibling when not —
sharing one `ref`. The React wrapper does the same thing and is fine, because
React assigns refs during commit, before effects run. Solid's ordering is the
opposite: `createEffect` is created before the JSX, so when `native()` flips
after `onMount`, the effect re-runs **first**, while `contentEl` still points at
the div the other branch just detached. The engine then rasterized a detached
`0x0` orphan forever.

Instrumenting `CanvasRenderingContext2D.prototype.drawElementImage` in the
consumer showed it exactly:

```
before   { connected: false, rect: "0x0",       text: "" }
after    { connected: true,  rect: "1068x430",  text: "Installed via shadcn…" }
```

**Fix.** Make the content ref a signal so the effect tracks it and re-runs when
the replacement element actually lands:

```tsx
const [contentEl, setContentEl] = createSignal<HTMLDivElement>();
// …
createEffect(() => {
  const contentRoot = contentEl();
  if (!mounted() || !contentRoot) return;
  // …createLiquid({ source: sourceEl, content: contentRoot, output: outputEl })
});
// …
<div ref={setContentEl}>{content()}</div>
```

This is Solid's declarative answer to the same ordering problem the siblings
solve imperatively — Vue defers creation to a `requestAnimationFrame` inside
`onMounted`, React leans on commit ordering. Applied to all 21 live-DOM
wrappers; the three `*Object` wrappers have no content div and are unaffected.

`instance` stays a plain `let`, matching the React and Vue wrappers. It does not
need to be reactive: a newly created instance is handed current values through
`initialOptions`, and the options effect reads the closure variable at call
time.

**Why it was invisible before.** The docs site only exercises React. The lab
now asserts on the drawn element directly (`captures live DOM into the canvas`
step), because painting continues on schedule while rasterizing nothing — no
screenshot assertion reliably catches it.

## 2. The shadcn path works end to end for Solid

Scratch app: `npm create vite@latest solid-consumer -- --template solid-ts`,
Tailwind v4 via `@tailwindcss/vite`, `@/*` → `./src/*` in tsconfig. It never
touched this repo's tsconfig, build, or `node_modules`.

| Question | Answer |
| --- | --- |
| Does `shadcn init` work in a Solid project? | Yes — `shadcn init -b base -p nova`. It is Vite-generic, not React-specific. |
| Where does the file land? | `src/components/canvasui/Liquid.tsx` |
| Does that match the docs' import? | Yes — `@/components/canvasui/Liquid` resolves to it. |
| Do dependencies install? | Yes — `solid-js`; and `three` + `@types/three` for the object components. |
| Does it type-check standalone? | Yes — `tsc -b` clean, including the `declare module "solid-js"` JSX augmentation each file ships. |
| Does it build and render? | Yes — `vite build`, then verified against `vite preview`, not the dev server. |

The `target` field is `components/canvasui/Liquid.tsx` — no `src/` prefix — but
shadcn resolves it under the `components` alias rather than literally at project
root, so it lands correctly. This was the main risk flagged before testing and
it is **not** a problem. Identical for React and Vue, so nothing here is
Solid-specific.

`shadcn init` pulls React packages (`@base-ui/react`, `lucide-react`) into a
Solid project's `package.json`. Harmless — nothing imports them — but it is a
shadcn-CLI behaviour worth knowing before someone reports it as a Canvas UI bug.

Registry metadata, for reference:

```
liquid-solid           type=registry:component  deps=["solid-js"]           devDeps=[]
dithered-object-solid  type=registry:component  deps=["solid-js","three"]   devDeps=["@types/three"]
liquid-react           type=registry:component  deps=[]                     devDeps=[]
```

## 3. Judgment calls left for upstream

- **`solid-js` moved to `devDependencies`.** Nothing in the Next app imports it;
  it is needed only because root `tsconfig.json` includes `**/*.tsx`, which now
  matches `src/lib/**/*.solid.tsx`. `vue` and `svelte` are absent from
  `package.json` entirely — their wrappers are `.vue`/`.svelte`, which tsc never
  reads. Solid is the first flavour to cost the repo a dependency, and
  `devDependencies` is the accurate home for a type-only one. `tsc`, `lint` and
  `build` all still pass; CI and Vercel both install dev dependencies. Easy to
  revert if upstream disagrees — it is one line plus the lockfile flags. The
  per-item registry dependency that makes `shadcn add` install `solid-js` for
  consumers is separate and correct either way.

  The lockfile edit was made by hand rather than by re-running `npm install`,
  which on this npm version also wants to inline ~70 lines of
  `@tailwindcss/oxide-wasm32-wasi` bundled entries that have nothing to do with
  the change. The hand-written result was diffed against npm's own output and
  matches it exactly, including `csstype` becoming `devOptional` (it stays
  reachable from production through `@base-ui/react`'s optional peer on
  `@types/react`).

- **`premultipliedAlpha`.** CONTRIBUTING.md says every context uses `true`, but
  seven engines pass `false`. Pinned per-component in `tests/demos.ts` so the
  discrepancy stays visible without failing. Pre-existing and shared by all
  frameworks — it lives in `*Vanilla.ts`, and no wrapper creates a context.

## 4. The docs select (separate commit)

Not Solid work, but it rides on the same branch, so: the framework and
package-manager pickers were a tablist on desktop plus a raw `<select>` on
mobile. They are now one Base UI select at every breakpoint, styled to match
CopyMenu's popup.

Keyboard walk-through on `/docs/components/liquid`, all passing:

```
tabs to reach the framework trigger: 36     (no keyboard trap on the way)
Enter opens: true      aria-expanded: true
items: ["React","Solid","Vue","Svelte","Vanilla"]
highlighted on open: "React"                (the current value, not the first)
after ArrowDown: "Solid"
after typing "sv": "Svelte"                 (typeahead)
Escape closes: true    focus returns to trigger: true    value unchanged: "React"
after selecting via keyboard: "Solid"
all framework triggers: ["Solid","Solid"]   (usePreference still syncs them)
after reload: "Solid"                       (still persisted)
issues: none
```

Focus returns to the trigger only after the 150ms close transition finishes —
assert on it too early and it reads as lost. Screenshots at 390/768/1280 in
both themes are in the scratch dir; the popup flips above the trigger near the
viewport bottom, which is Base UI's collision handling and looks right.

## 5. Two pre-existing engine bugs that only Safari surfaced

Safari earned its place on the checklist immediately: it was the only engine to
fail, and both failures turned out to live in the shared `*Vanilla.ts` engines,
where React, Vue and Svelte inherit them identically. Neither is Solid's.

The lesson is not "Safari is fussy" but the opposite — Chromium and Firefox
commit the same violation and hide it. Safari's value here was as the only
engine willing to say so.

Both are allowlisted in `IGNORED_CONSOLE` with the reasoning inline, so the
suite keeps answering the question it exists to answer.

### `WebGL: INVALID_VALUE: scissor: size < 0`

`GlassVanilla.ts:437`, and the same shape in `BubbleVanilla.ts` and
`MagnifyVanilla.ts`:

```js
const sx = Math.max(0, Math.floor(cx - halfW * dpr - margin));   // >= 0, unbounded above
gl.scissor(sx, sy, Math.min(output.width - sx, ...), ...);        // negative once sx > width
```

The origin is clamped at the low end and never at the high end, so
`output.width - sx` goes negative as soon as the scissor origin passes the
canvas. `dpr` is computed as `output.width / Math.max(output.clientWidth, 1)`,
so a frame where `clientWidth` reads 0 makes `dpr` the full backing width and
throws `cx` far off the canvas — which is why a **resize** is what triggers it.

**It is not Safari-specific — Safari is only the one that says so.** Wrapping
`gl.scissor` catches the call regardless of whether a browser logs it, and every
engine makes it on the docs site's own **React** demos:

| Engine | Glass | Magnify | Reports it to console |
| --- | --- | --- | --- |
| WebKit | 5 | 4 | **yes** |
| Chromium | 5 | 5 | no |
| Firefox | 2 | 2 | no |

Chromium and Firefox emit the identical invalid call and stay silent. Anyone
reading only their console would conclude the code is clean.

The captured arguments confirm the cause rather than assuming it:

```
{"x":1815, "w":-375, "backing":"1440x980", "client":"700x500"}   mid-resize
{"x":957,  "w":-257, "backing":"700x500",  "client":"700x500"}   after it settles
```

The second matters most: backing and client agree, so the resize is finished,
and the origin is still 957 against a 700-wide canvas. The stale position
outlives the resize; this is not only a transient.

`tools/react-ab.mjs` is that A/B, and it takes the engine as an argument —
always run all three before calling anything browser-specific. Clouds and
Bubble made no bad calls under these conditions.

Fix is a clamp on the extent rather than the origin, on
`local/fix-scissor-clamp` (branched from `main`, deliberately sharing no
history with the Solid work):

```js
Math.max(0, Math.min(output.width - sx, Math.ceil(halfW * dpr * 2 + margin * 2)))
```

Verified at zero bad calls on all three engines afterwards.

**No visible artifact was demonstrated.** WebGL leaves the previous scissor box
in place when it rejects a call, so the frame draws against a stale clip rather
than skipping — which *could* show. Capturing the shrink on the same server
with the fix toggled through HMR (`tools/scissor-visual.mjs`, plus the isolated
pair in the same directory) produced output indistinguishable by eye. Treat this
as a correctness fix for a spec-invalid call, not a user-facing rendering bug.

### `ResizeObserver loop completed with undelivered notifications`

`CloudsVanilla.ts:680` observes `output` and `content`, and the callback calls
`syncCanvasSize()`, which resizes `output` — the element being observed. That
feedback edge is what the browser is reporting. No wrapper in any framework
creates a ResizeObserver, so this is engine-owned too.

The notification is spec-defined and informational; rendering still converges.
Worth an upstream look anyway, since a resize handler that re-triggers its own
observer is a latent layout-thrash source.

## 6. Environment limits, not defects

- **Shatter is slow on the native path.** It re-rasterizes children every frame;
  on the software rasterizer (no GPU in headless Linux or in this WSL2 host) one
  frame capture goes from ~100ms to ~2s, and the full test overruns the default
  budget. Marked `slowUnderNative` in `tests/demos.ts`, which triples the
  timeout for that one project. It passes in ~3.3 min. On the fallback path it
  finishes well inside budget.

- **This WSL2 host's wall clock runs backwards.** `Date.now()` jumps back ~2.4s
  roughly every 20s, drifting ~8% behind monotonic time. Any timing measured
  with `Date.now()` here is unreliable — it is why one flaky investigation kept
  reporting a different "hang point" on every run. Playwright itself is immune
  (it uses `process.hrtime`).

- **Safari/WebKit needs system libraries first.** WebKit on Linux is GTK-based,
  so Playwright's `install-deps webkit` pulls 187 packages — GTK4, graphene,
  the GStreamer codec set, CJK and emoji fonts, hunspell. Without them the
  project drops itself from the run with a note rather than failing every test
  identically:

  ```sh
  sudo npx playwright install-deps webkit
  ```

  Once installed: WebKit 26.5, `WebGL 2.0` / `WebKit WebGL`, and the full suite
  passes. It is worth the setup — see §5 for the two engine bugs no other
  browser reported.
