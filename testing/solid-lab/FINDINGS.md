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

## 5. Environment limits, not defects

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

- **Safari/WebKit could not run.** The host is missing `libgtk-4.so.1`,
  `libgraphene-1.0.so.0`, `libxslt.so.1` and ~33 more. The project drops itself
  with a note rather than failing every test identically. To close the last
  checklist item:

  ```sh
  sudo npx playwright install-deps webkit
  ```
