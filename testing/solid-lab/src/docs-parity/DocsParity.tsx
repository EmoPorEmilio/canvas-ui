/** @jsxImportSource solid-js */

import { Moon, Sun } from "lucide-solid";
import {
  For,
  Show,
  createEffect,
  createMemo,
  createSignal,
  onCleanup,
  onMount,
  type Component,
  type JSX,
} from "solid-js";
import { Dynamic } from "solid-js/web";

import { COMPONENTS } from "@canvasui/data/components";
import { ThemeProvider } from "../theme";
import { DemoImageSection } from "../demos/demo-image-cycler";
import { ComponentDoc } from "./component-doc";
import { PARITY, type ParityMeta } from "./parity-data";

import { AsciifyDemo } from "../demos/asciify-demo";
import { BendDemo } from "../demos/bend-demo";
import { BlazeDemo } from "../demos/blaze-demo";
import { BubbleDemo } from "../demos/bubble-demo";
import { ClothDemo } from "../demos/cloth-demo";
import { CloudsDemo } from "../demos/clouds-demo";
import { DropletsDemo } from "../demos/droplets-demo";
import { GlassDemo } from "../demos/glass-demo";
import { GlitchDemo } from "../demos/glitch-demo";
import { GridDemo } from "../demos/grid-demo";
import { HexFloatDemo } from "../demos/hex-float-demo";
import { LaserDemo } from "../demos/laser-demo";
import { LiquidDemo } from "../demos/liquid-demo";
import { MagnifyDemo } from "../demos/magnify-demo";
import { ParticleScrollDemo } from "../demos/particle-scroll-demo";
import { RetroDitherDemo } from "../demos/retro-dither-demo";
import { RippleDemo } from "../demos/ripple-demo";
import { ShatterDemo } from "../demos/shatter-demo";
import { VHSDemo } from "../demos/vhs-demo";

import { DitheredObjectDemo } from "../demos/dithered-object-demo";
import { GlassObjectDemo } from "../demos/glass-object-demo";
import { ParticleObjectDemo } from "../demos/particle-object-demo";
import { ParticleRevealDemo } from "../demos/particle-reveal-demo";
import { PeelDemo } from "../demos/peel-demo";

/** WRAP demos wrap the docs article as their `children`. */
const WRAP_DEMOS: Record<string, Component<{ children: JSX.Element }>> = {
  asciify: AsciifyDemo,
  bend: BendDemo,
  blaze: BlazeDemo,
  bubble: BubbleDemo,
  cloth: ClothDemo,
  clouds: CloudsDemo,
  droplets: DropletsDemo,
  glass: GlassDemo,
  glitch: GlitchDemo,
  grid: GridDemo,
  "hex-float": HexFloatDemo,
  laser: LaserDemo,
  liquid: LiquidDemo,
  magnify: MagnifyDemo,
  "particle-scroll": ParticleScrollDemo,
  "retro-dither": RetroDitherDemo,
  ripple: RippleDemo,
  shatter: ShatterDemo,
  vhs: VHSDemo,
};

/** BOXED demos render inside the article, in a boxed "Demo" section. */
const BOXED_DEMOS: Record<string, Component> = {
  "dithered-object": DitheredObjectDemo,
  "glass-object": GlassObjectDemo,
  "particle-object": ParticleObjectDemo,
  "particle-reveal": ParticleRevealDemo,
  peel: PeelDemo,
};

const idFromHref = (href: string) => href.split("/").pop() ?? "";

/** The docs article (header + demo + API), matching ComponentDoc's beforeInstall slot per shape. */
function DocsArticle(props: { meta: ParityMeta }) {
  const boxedDemo = () => BOXED_DEMOS[props.meta.id];

  const beforeInstall = () => {
    // WRAP: a DemoImageSection (some demos, e.g. laser, have none).
    if (props.meta.shape === "WRAP") {
      return (
        <Show when={props.meta.hint && props.meta.alt}>
          <DemoImageSection hint={props.meta.hint!} alt={props.meta.alt!} />
        </Show>
      );
    }
    // BOXED with a wrapping "Demo" section (the object ports don't self-wrap).
    if (props.meta.boxedProse) {
      return (
        <section class="mt-8" aria-label="Demo">
          <h2 class="text-lg font-semibold tracking-[-0.01em]">Demo</h2>
          <p class="mt-2 text-[13px] text-muted-foreground">
            {props.meta.boxedProse}
          </p>
          <div class="mt-3">
            <Dynamic component={boxedDemo()} />
          </div>
        </section>
      );
    }
    // BOXED self-contained (peel, particle-reveal): the port renders its own section.
    return <Dynamic component={boxedDemo()} />;
  };

  return <ComponentDoc meta={props.meta} beforeInstall={beforeInstall()} />;
}

export function DocsParity(props: { id: string }) {
  const [dark, setDark] = createSignal(false);
  const resolvedTheme = createMemo(() => (dark() ? "dark" : "light"));

  onMount(() => {
    setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  createEffect(() => {
    document.documentElement.classList.toggle("dark", dark());
  });

  const meta = createMemo<ParityMeta | undefined>(() => PARITY[props.id]);

  return (
    <ThemeProvider resolvedTheme={resolvedTheme}>
      <div class="flex min-h-svh flex-col">
        <aside class="fixed top-4 bottom-4 left-4 z-40 hidden w-60 flex-col rounded-2xl border border-border/60 bg-background/70 backdrop-blur-xl backdrop-saturate-150 lg:flex">
          <div class="px-5 pt-5 pb-4">
            <img
              src="/logo.svg"
              alt="Canvas UI"
              width="112"
              height="23"
              class="invert dark:invert-0"
            />
          </div>
          <nav
            aria-label="Docs parity examples"
            class="docs-sidebar-scroll flex-1 overflow-y-auto pr-4 pb-5 pl-3"
          >
            <div>
              <p class="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/70">
                Getting Started
              </p>
              <a
                href="#liquid"
                class="block rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors duration-150 hover:bg-muted/60 hover:text-foreground"
              >
                ← Component harness
              </a>
            </div>
            <div class="mt-4">
              <p class="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/70">
                Components
              </p>
              <ul class="flex flex-col gap-0.5">
                <For each={COMPONENTS}>
                  {(entry) => {
                    const entryId = idFromHref(entry.href);
                    return (
                      <Show when={PARITY[entryId]}>
                        <li>
                          <a
                            href={`#docs/${entryId}`}
                            aria-current={
                              props.id === entryId ? "page" : undefined
                            }
                            class={`block w-full rounded-lg px-2 py-1.5 text-left text-sm transition-colors duration-150 ${
                              props.id === entryId
                                ? "bg-muted font-medium text-foreground"
                                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                            }`}
                          >
                            {entry.name}
                          </a>
                        </li>
                      </Show>
                    );
                  }}
                </For>
              </ul>
            </div>
          </nav>
        </aside>

        <div class="fixed top-4 right-[calc(1rem+var(--demo-sbw,0px))] z-40 hidden items-center gap-2 rounded-full border border-border/60 bg-background/70 p-1.5 backdrop-blur-xl backdrop-saturate-150 lg:flex">
          <button
            type="button"
            onClick={() => setDark((value) => !value)}
            aria-label="Toggle theme"
            class="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground"
          >
            <Show when={dark()} fallback={<Sun aria-hidden class="size-4" />}>
              <Moon aria-hidden class="size-4" />
            </Show>
          </button>
        </div>

        <Show
          when={meta()}
          fallback={
            <main class="flex-1 px-5 py-10 sm:px-8 lg:pt-16 lg:pr-8 lg:pl-72">
              <p class="text-muted-foreground">
                Unknown component “{props.id}”.
              </p>
            </main>
          }
        >
          {(m) => (
            <Show
              when={m().shape === "WRAP"}
              fallback={
                <main class="flex-1 px-5 py-10 sm:px-8 lg:pt-16 lg:pr-8 lg:pl-72">
                  <div class="page-enter">
                    <DocsArticle meta={m()} />
                  </div>
                </main>
              }
            >
              <Dynamic component={WRAP_DEMOS[m().id]}>
                <DocsArticle meta={m()} />
              </Dynamic>
            </Show>
          )}
        </Show>
      </div>
    </ThemeProvider>
  );
}
