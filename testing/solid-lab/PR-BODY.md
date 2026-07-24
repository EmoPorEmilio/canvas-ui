# PR body draft

Fills in `.github/PULL_REQUEST_TEMPLATE.md`. Evidence behind every claim is in
[FINDINGS.md](./FINDINGS.md).

The branch is three commits, splittable:

| Commit | Contents |
| --- | --- |
| `add Solid component support` | 24 `*.solid.tsx` wrappers, the `solid` registry flavour, docs prose, a `src/lib/**/*.solid.tsx` eslint override |
| `Fix the Solid wrappers' content ref…` | the ordering bug below, the `tsx` fence for Solid in CopyMenu, `solid-js` → `devDependencies` |
| `Replace the docs tab rows with a select` | docs chrome only — **drop this one if you'd rather it came separately**, nothing in the Solid work depends on it |

---

## What does this PR do?

Adds Solid as a first-class framework flavour, alongside React, Vue and Svelte.

Every component gets a `*.solid.tsx` wrapper over the existing shared
`*Vanilla.ts` engine — no engine changes, no new rendering code. `registry.ts`
grows a `solid` flavour so `npx shadcn@latest add …/r/liquid-solid.json` works
the same way the other three do, and the docs pick up a Solid tab.

Two things beyond the wrappers themselves:

- **A Solid-specific ordering bug, found and fixed.** The content div lives in
  two mutually exclusive JSX branches — inside `<canvas layoutsubtree>` on the
  html-in-canvas path, as a sibling on the fallback — sharing one ref. React is
  fine with that because refs are assigned during commit, before effects run.
  Solid's order is the opposite: the effect is created before the JSX, so when
  `native()` flips after mount it re-runs *first*, while the ref still points at
  the div the other branch just detached. The engine then rasterizes a detached
  `0x0` element forever, and every live-DOM component paints black in a fresh
  consumer app. Fixed by tracking the ref in a signal so the effect re-runs when
  the replacement element lands.

- **`solid-js` moved to `devDependencies`.** Nothing in the app imports it; it
  is only present because the root `tsconfig.json` type-checks
  `src/lib/**/*.solid.tsx`. `vue` and `svelte` are absent from `package.json`
  entirely, since tsc never reads `.vue`/`.svelte`. Happy to put it back in
  `dependencies` if you'd rather — it's one line plus lockfile flags. The
  per-item registry dependency that installs `solid-js` for consumers is
  separate and unaffected.

## Type of change

- [x] New component *(new framework flavour of the existing ones)*
- [x] Docs / site

## Checklist

- [x] `npx tsc --noEmit` passes
- [x] `npm run lint` passes
- [x] `npm run build` passes
- [x] Tested in Chrome (with the html-in-canvas flag, if relevant)
- [x] Tested the WebGL overlay fallback (flag off / Safari / Firefox), if a component changed

All 24 components were driven through mount, first paint, a reactive option
change, a child-DOM mutation, a resize, a remount and an unmount leak check, in
Chrome with `--enable-blink-features=CanvasDrawElement`, in Chrome with it off,
and in Firefox. On the flag-on path the element actually handed to
`drawElementImage` is asserted to be attached and non-zero — which is what
surfaced the bug above, since painting continues on schedule while rasterizing
nothing.

Safari was not run: this host is missing the GTK/graphene libraries WebKit
needs. The project is wired up and skips itself with a note; it is the one
checklist line not personally verified.

## Verified the install path, not just the build

A scratch app (`npm create vite --template solid-ts`, Tailwind v4, nothing from
this repo) ran `shadcn init` and `shadcn add` against a locally served registry:
the CLI is Vite-generic and works in a Solid project, the file lands at
`src/components/canvasui/Liquid.tsx` where `@/components/canvasui/Liquid`
resolves, `solid-js` (and `three` + `@types/three` for the object components)
install, `tsc -b` is clean including the `declare module "solid-js"` JSX
augmentation each file ships, and the built app renders the effect with its
child DOM still interactive.

## Not addressed here

`CONTRIBUTING.md` says every context uses `premultipliedAlpha: true`; seven
engines pass `false`. It lives in the `*Vanilla.ts` files and is shared by all
four frameworks, so it is out of scope for this PR — flagging it rather than
changing it.
