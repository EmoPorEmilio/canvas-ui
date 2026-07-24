/** @jsxImportSource solid-js */

import {
  For,
  Show,
  createEffect,
  createMemo,
  createSignal,
  onCleanup,
  onMount,
  type Accessor,
  type JSX,
} from "solid-js";

import { Asciify } from "@canvasui/lib/Asciify/Asciify.solid";
import { Bend } from "@canvasui/lib/Bend/Bend.solid";
import { Blaze } from "@canvasui/lib/Blaze/Blaze.solid";
import { Bubble } from "@canvasui/lib/Bubble/Bubble.solid";
import { Cloth } from "@canvasui/lib/Cloth/Cloth.solid";
import { Clouds } from "@canvasui/lib/Clouds/Clouds.solid";
import { DitheredObject } from "@canvasui/lib/DitheredObject/DitheredObject.solid";
import { Droplets } from "@canvasui/lib/Droplets/Droplets.solid";
import { Glass } from "@canvasui/lib/Glass/Glass.solid";
import { GlassObject } from "@canvasui/lib/GlassObject/GlassObject.solid";
import { Glitch } from "@canvasui/lib/Glitch/Glitch.solid";
import { Grid } from "@canvasui/lib/Grid/Grid.solid";
import { HexFloat } from "@canvasui/lib/HexFloat/HexFloat.solid";
import { Laser } from "@canvasui/lib/Laser/Laser.solid";
import { Liquid } from "@canvasui/lib/Liquid/Liquid.solid";
import { Magnify } from "@canvasui/lib/Magnify/Magnify.solid";
import { ParticleObject } from "@canvasui/lib/ParticleObject/ParticleObject.solid";
import { ParticleReveal } from "@canvasui/lib/ParticleReveal/ParticleReveal.solid";
import { ParticleScroll } from "@canvasui/lib/ParticleScroll/ParticleScroll.solid";
import { Peel } from "@canvasui/lib/Peel/Peel.solid";
import { RetroDither } from "@canvasui/lib/RetroDither/RetroDither.solid";
import { Ripple } from "@canvasui/lib/Ripple/Ripple.solid";
import { Shatter } from "@canvasui/lib/Shatter/Shatter.solid";
import { VHS } from "@canvasui/lib/VHS/VHS.solid";
import { COMPONENTS } from "@canvasui/data/components";

type DemoFamily = "live DOM" | "object";

interface HarnessControls {
  alternate: Accessor<boolean>;
  gain: Accessor<number>;
  count: Accessor<number>;
  increment: () => void;
}

interface DemoDefinition {
  id: string;
  name: string;
  family: DemoFamily;
  reactiveOption: string;
  render: (controls: HarnessControls) => JSX.Element;
}

interface FixtureContentProps {
  count: number;
  alternate: boolean;
  onIncrement: () => void;
}

const MODEL_SRC = "/assets/models/bolt.glb";
const MARK_SRC = "/assets/bolt-mark.svg";
const BACKDROP_SRC = "/assets/fallback-hero-poster.jpg";

function FixtureContent(props: FixtureContentProps) {
  return (
    <article
      class="flex min-h-full flex-col justify-center bg-background p-8 text-foreground sm:p-12"
      data-testid="fixture-content"
    >
      <p class="text-[12px] font-medium text-muted-foreground/70">
        Solid runtime / live HTML
      </p>
      <h2 class="mt-3 max-w-xl text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
        Canvas effects over real interface components.
      </h2>
      <p class="mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
        This content uses the same Canvas UI docs tokens and remains selectable
        and interactive while the Solid wrapper owns its rendering lifecycle.
      </p>
      <div class="mt-6 grid max-w-xl grid-cols-2 overflow-hidden rounded-xl border border-border/60">
        <div class="p-4">
          <span class="block text-[12px] text-muted-foreground">
            DOM mutations
          </span>
          <strong class="mt-1 block font-mono text-sm font-medium">
            {String(props.count).padStart(2, "0")}
          </strong>
        </div>
        <div class="border-l border-border/60 p-4">
          <span class="block text-[12px] text-muted-foreground">Theme state</span>
          <strong class="mt-1 block font-mono text-sm font-medium">
            {props.alternate ? "Alternate" : "Default"}
          </strong>
        </div>
      </div>
      <button
        class="mt-4 inline-flex h-8 w-fit items-center justify-center rounded-lg bg-primary px-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80 active:translate-y-px"
        type="button"
        onClick={props.onIncrement}
      >
        Update child content
      </button>
    </article>
  );
}

function UnderLayer(props: { count: number }) {
  return (
    <div class="flex size-full flex-col items-center justify-center bg-muted text-foreground">
      <span class="text-[12px] font-medium text-muted-foreground">
        Revealed layer
      </span>
      <strong class="mt-2 font-mono text-4xl font-medium">{props.count}</strong>
    </div>
  );
}

const live = (
  controls: HarnessControls,
  render: (content: JSX.Element) => JSX.Element,
) =>
  render(
    <FixtureContent
      count={controls.count()}
      alternate={controls.alternate()}
      onIncrement={controls.increment}
    />,
  );

export const DEMOS: DemoDefinition[] = [
  {
    id: "asciify",
    name: "Asciify",
    family: "live DOM",
    reactiveOption: "strength",
    render: (c) =>
      live(c, (content) => (
        <Asciify class="effect-root" strength={0.25 + c.gain() * 0.75}>
          {content}
        </Asciify>
      )),
  },
  {
    id: "bend",
    name: "Bend",
    family: "live DOM",
    reactiveOption: "tilt",
    render: (c) =>
      live(c, (content) => (
        <Bend class="effect-root" tilt={c.gain()}>
          {content}
        </Bend>
      )),
  },
  {
    id: "blaze",
    name: "Blaze",
    family: "live DOM",
    reactiveOption: "speed",
    render: (c) =>
      live(c, (content) => (
        <Blaze class="effect-root" speed={0.25 + c.gain() * 1.5}>
          {content}
        </Blaze>
      )),
  },
  {
    id: "bubble",
    name: "Bubble",
    family: "live DOM",
    reactiveOption: "intensity",
    render: (c) =>
      live(c, (content) => (
        <Bubble class="effect-root" intensity={c.gain()}>
          {content}
        </Bubble>
      )),
  },
  {
    id: "cloth",
    name: "Cloth",
    family: "live DOM",
    reactiveOption: "speed",
    render: (c) =>
      live(c, (content) => (
        <Cloth class="effect-root" speed={0.2 + c.gain()}>
          {content}
        </Cloth>
      )),
  },
  {
    id: "clouds",
    name: "Clouds",
    family: "live DOM",
    reactiveOption: "opacity",
    render: (c) =>
      live(c, (content) => (
        <Clouds class="effect-root" opacity={0.2 + c.gain() * 0.8}>
          {content}
        </Clouds>
      )),
  },
  {
    id: "dithered-object",
    name: "Dithered Object",
    family: "object",
    reactiveOption: "gridSize",
    render: (c) => (
      <DitheredObject
        class="effect-root"
        src={MODEL_SRC}
        gridSize={3 + c.gain() * 9}
        autoRotate
      />
    ),
  },
  {
    id: "droplets",
    name: "Droplets",
    family: "live DOM",
    reactiveOption: "intensity",
    render: (c) =>
      live(c, (content) => (
        <Droplets class="effect-root" intensity={0.15 + c.gain()}>
          {content}
        </Droplets>
      )),
  },
  {
    id: "glass",
    name: "Glass",
    family: "live DOM",
    reactiveOption: "size",
    render: (c) =>
      live(c, (content) => (
        <Glass class="effect-root" size={70 + c.gain() * 90}>
          {content}
        </Glass>
      )),
  },
  {
    id: "glass-object",
    name: "Glass Object",
    family: "object",
    reactiveOption: "roughness",
    render: (c) => (
      <GlassObject
        class="effect-root"
        src={MARK_SRC}
        // Glass refracts what is behind it. With no background the component
        // renders a transparent object over nothing — genuinely blank, and
        // indistinguishable from a broken mount.
        background="#0a0a0a"
        backgroundImage={BACKDROP_SRC}
        roughness={c.gain() * 0.75}
        autoRotate
      />
    ),
  },
  {
    id: "glitch",
    name: "Glitch",
    family: "live DOM",
    reactiveOption: "intensity",
    render: (c) =>
      live(c, (content) => (
        <Glitch class="effect-root" intensity={0.2 + c.gain() * 1.8}>
          {content}
        </Glitch>
      )),
  },
  {
    id: "grid",
    name: "Grid",
    family: "live DOM",
    reactiveOption: "tilt",
    render: (c) =>
      live(c, (content) => (
        <Grid class="effect-root" tilt={c.gain()}>
          {content}
        </Grid>
      )),
  },
  {
    id: "hex-float",
    name: "Hex Float",
    family: "live DOM",
    reactiveOption: "shine",
    render: (c) =>
      live(c, (content) => (
        <HexFloat class="effect-root" shine={c.gain() * 2}>
          {content}
        </HexFloat>
      )),
  },
  {
    id: "laser",
    name: "Laser",
    family: "live DOM",
    reactiveOption: "glow",
    render: (c) =>
      live(c, (content) => (
        <Laser class="effect-root" glow={c.gain() * 3}>
          {content}
        </Laser>
      )),
  },
  {
    id: "liquid",
    name: "Liquid",
    family: "live DOM",
    reactiveOption: "intensity",
    render: (c) =>
      live(c, (content) => (
        <Liquid
          class="effect-root"
          intensity={0.5 + c.gain() * 3}
          rainbow={c.alternate()}
        >
          {content}
        </Liquid>
      )),
  },
  {
    id: "magnify",
    name: "Magnify",
    family: "live DOM",
    reactiveOption: "hud",
    render: (c) =>
      live(c, (content) => (
        <Magnify class="effect-root" hud={c.gain()}>
          {content}
        </Magnify>
      )),
  },
  {
    id: "particle-object",
    name: "Particle Object",
    family: "object",
    reactiveOption: "strength",
    render: (c) => (
      <ParticleObject
        class="effect-root"
        src={MARK_SRC}
        strength={0.25 + c.gain() * 1.75}
        autoRotate
      />
    ),
  },
  {
    id: "particle-reveal",
    name: "Particle Reveal",
    family: "live DOM",
    reactiveOption: "radius",
    render: (c) =>
      live(c, (content) => (
        <ParticleReveal class="effect-root" radius={180 + c.gain() * 420}>
          {content}
        </ParticleReveal>
      )),
  },
  {
    id: "particle-scroll",
    name: "Particle Scroll",
    family: "live DOM",
    reactiveOption: "fade",
    render: (c) =>
      live(c, (content) => (
        <ParticleScroll class="effect-root" fade={0.2 + c.gain() * 0.8}>
          {content}
        </ParticleScroll>
      )),
  },
  {
    id: "peel",
    name: "Peel",
    family: "live DOM",
    reactiveOption: "shine",
    render: (c) => (
      <Peel
        class="effect-root"
        shine={c.gain()}
        under={<UnderLayer count={c.count()} />}
      >
        <FixtureContent
          count={c.count()}
          alternate={c.alternate()}
          onIncrement={c.increment}
        />
      </Peel>
    ),
  },
  {
    id: "retro-dither",
    name: "Retro Dither",
    family: "live DOM",
    reactiveOption: "strength",
    render: (c) =>
      live(c, (content) => (
        <RetroDither class="effect-root" strength={c.gain()}>
          {content}
        </RetroDither>
      )),
  },
  {
    id: "ripple",
    name: "Ripple",
    family: "live DOM",
    reactiveOption: "amplitude",
    render: (c) =>
      live(c, (content) => (
        <Ripple
          class="effect-root"
          amplitude={c.gain() * 3}
          trigger="hover"
        >
          {content}
        </Ripple>
      )),
  },
  {
    id: "shatter",
    name: "Shatter",
    family: "live DOM",
    reactiveOption: "strength",
    render: (c) =>
      live(c, (content) => (
        <Shatter class="effect-root" strength={c.gain()}>
          {content}
        </Shatter>
      )),
  },
  {
    id: "vhs",
    name: "VHS",
    family: "live DOM",
    reactiveOption: "grain",
    render: (c) =>
      live(c, (content) => (
        <VHS class="effect-root" grain={c.gain()}>
          {content}
        </VHS>
      )),
  },
];

function detectNativeSupport() {
  const probe = document.createElement("canvas") as HTMLCanvasElement & {
    requestPaint?: () => void;
  };
  const context = probe.getContext("2d") as
    | (CanvasRenderingContext2D & {
        drawElementImage?: (element: Element, x: number, y: number) => void;
      })
    | null;

  return Boolean(
    context?.drawElementImage && typeof probe.requestPaint === "function",
  );
}

export function App() {
  const initialId = window.location.hash.slice(1);
  const [selectedId, setSelectedId] = createSignal(
    DEMOS.some((demo) => demo.id === initialId) ? initialId : "liquid",
  );
  const [mounted, setMounted] = createSignal(true);
  const [revision, setRevision] = createSignal(0);
  const [gain, setGain] = createSignal(0.65);
  const [alternate, setAlternate] = createSignal(false);
  const [compact, setCompact] = createSignal(false);
  const [count, setCount] = createSignal(0);
  const [nativeSupport, setNativeSupport] = createSignal(false);
  const [webgl2Support, setWebgl2Support] = createSignal(false);
  const [issues, setIssues] = createSignal<string[]>([]);
  const [dark, setDark] = createSignal(false);

  const selected = createMemo(
    () => DEMOS.find((demo) => demo.id === selectedId()) ?? DEMOS[0],
  );
  const selectedEntry = createMemo(
    () =>
      COMPONENTS.find((entry) => entry.href.endsWith(`/${selectedId()}`)) ??
      COMPONENTS[0],
  );
  const mountKey = createMemo(() =>
    mounted() ? `${selectedId()}:${revision()}` : undefined,
  );
  const controls: HarnessControls = {
    alternate,
    gain,
    count,
    increment: () => setCount((value) => value + 1),
  };

  const recordIssue = (message: string) => {
    setIssues((current) => [...current.slice(-3), message]);
  };

  const handleError = (event: ErrorEvent) => {
    recordIssue(event.message || "Unknown window error");
  };
  const handleRejection = (event: PromiseRejectionEvent) => {
    recordIssue(
      event.reason instanceof Error
        ? event.reason.message
        : String(event.reason ?? "Unhandled promise rejection"),
    );
  };

  onMount(() => {
    setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
    setNativeSupport(detectNativeSupport());
    const probe = document.createElement("canvas");
    setWebgl2Support(Boolean(probe.getContext("webgl2")));
    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleRejection);
  });

  onCleanup(() => {
    window.removeEventListener("error", handleError);
    window.removeEventListener("unhandledrejection", handleRejection);
  });

  createEffect(() => {
    window.history.replaceState(null, "", `#${selectedId()}`);
  });

  createEffect(() => {
    document.documentElement.classList.toggle("dark", dark());
  });

  const selectDemo = (id: string) => {
    setSelectedId(id);
    setMounted(true);
    setRevision((value) => value + 1);
    setIssues([]);
  };

  const remount = () => {
    setMounted(false);
    requestAnimationFrame(() => {
      setRevision((value) => value + 1);
      setMounted(true);
    });
  };

  const resizeStage = () => {
    setCompact((value) => !value);
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
    });
  };

  return (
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
          aria-label="Solid component examples"
          class="docs-sidebar-scroll flex-1 overflow-y-auto pr-4 pb-5 pl-3"
        >
          <div>
            <p class="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/70">
              Getting Started
            </p>
            <div class="rounded-lg bg-muted px-2 py-1.5 text-sm font-medium text-foreground">
              Solid examples
            </div>
          </div>
          <div class="mt-4">
            <p class="px-2 pb-1.5 text-[12px] font-medium text-muted-foreground/70">
              Components
            </p>
            <ul class="flex flex-col gap-0.5">
              <For each={DEMOS}>
                {(demo) => (
                  <li>
                    <button
                      type="button"
                      aria-current={
                        selectedId() === demo.id ? "page" : undefined
                      }
                      class={`block w-full rounded-lg px-2 py-1.5 text-left text-sm transition-colors duration-150 ${
                        selectedId() === demo.id
                          ? "bg-muted font-medium text-foreground"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                      }`}
                      onClick={() => selectDemo(demo.id)}
                    >
                      {demo.name}
                    </button>
                  </li>
                )}
              </For>
            </ul>
          </div>
        </nav>

        <div class="border-t border-border/50 p-2">
          <div class="flex items-center justify-center rounded-lg bg-foreground px-3 py-3 text-sm font-medium text-background">
            Solid · {DEMOS.length} components
          </div>
        </div>
      </aside>

      <header class="sticky top-0 z-40 flex items-center justify-between border-b border-border/40 bg-background/70 px-5 pt-5 pb-4 backdrop-blur-xl backdrop-saturate-150 lg:hidden">
        <img
          src="/logo.svg"
          alt="Canvas UI"
          width="104"
          height="21"
          class="invert dark:invert-0"
        />
        <button
          type="button"
          onClick={() => setDark((value) => !value)}
          class="grid size-8 place-items-center rounded-full border border-border/70 text-sm text-muted-foreground transition-colors hover:text-foreground"
          aria-label={dark() ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark() ? "☾" : "☀"}
        </button>
      </header>

      <div
        class="fixed top-4 right-4 z-40 hidden items-center gap-1 rounded-full border border-border/60 bg-background/70 p-1.5 backdrop-blur-xl backdrop-saturate-150 lg:flex"
        aria-label="Runtime status"
      >
        <span class="rounded-full px-2.5 py-1.5 text-[12px] text-muted-foreground">
          WebGL2 {webgl2Support() ? "ready" : "missing"}
        </span>
        <span class="rounded-full px-2.5 py-1.5 text-[12px] text-muted-foreground">
          {nativeSupport() ? "Native capture" : "Overlay fallback"}
        </span>
        <button
          type="button"
          onClick={() => setDark((value) => !value)}
          class="grid size-8 place-items-center rounded-full border border-transparent text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          aria-label={dark() ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark() ? "☾" : "☀"}
        </button>
      </div>

      <main class="flex-1 px-5 py-10 sm:px-8 lg:pt-16 lg:pr-8 lg:pl-72">
        <article class="page-enter mx-auto w-full max-w-3xl">
          <div class="mb-8 lg:hidden">
            <label
              for="component-select"
              class="mb-2 block text-[12px] font-medium text-muted-foreground/70"
            >
              Component
            </label>
            <select
              id="component-select"
              value={selectedId()}
              onChange={(event) => selectDemo(event.currentTarget.value)}
              class="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <For each={DEMOS}>
                {(demo) => <option value={demo.id}>{demo.name}</option>}
              </For>
            </select>
          </div>

          <div class="flex items-start justify-between gap-4">
            <div>
              <h1 class="text-3xl font-semibold tracking-[-0.02em]">
                {selected().name}
              </h1>
              <p class="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
                {selectedEntry().description}
              </p>
              <div class="mt-4 flex flex-wrap gap-1.5">
                <span class="rounded-full border border-border/60 px-2.5 py-0.5 text-[11.5px] text-muted-foreground">
                  Solid
                </span>
                <span class="rounded-full border border-border/60 px-2.5 py-0.5 text-[11.5px] text-muted-foreground">
                  {selected().family === "object"
                    ? "WebGL object"
                    : "html-in-canvas"}
                </span>
              </div>
            </div>
            <div class="hidden shrink-0 gap-1.5 sm:flex">
              <button
                type="button"
                onClick={() => setMounted((value) => !value)}
                class="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                {mounted() ? "Unmount" : "Mount"}
              </button>
              <button
                type="button"
                onClick={remount}
                class="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                Remount
              </button>
            </div>
          </div>

          <section class="mt-8" aria-label="Preview">
            <div
              classList={{
                "solid-preview relative h-105 touch-none overflow-hidden rounded-xl border border-border/60 bg-background":
                  true,
                compact: compact(),
              }}
            >
              <div class="effect-stage" data-testid="effect-stage">
                <Show
                  when={mountKey()}
                  keyed
                  fallback={
                    <div class="flex size-full flex-col items-center justify-center text-center">
                      <p class="text-sm font-medium">Component unmounted</p>
                      <p class="mt-1 text-[13px] text-muted-foreground">
                        The Solid instance and its renderer have been released.
                      </p>
                    </div>
                  }
                >
                  {(key) => (
                    <div class="effect-host" data-mount-key={key}>
                      {selected().render(controls)}
                    </div>
                  )}
                </Show>
              </div>
            </div>
          </section>

          <div class="mt-3 flex flex-wrap gap-1.5 sm:hidden">
            <button
              type="button"
              onClick={() => setMounted((value) => !value)}
              class="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              {mounted() ? "Unmount" : "Mount"}
            </button>
            <button
              type="button"
              onClick={remount}
              class="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              Remount
            </button>
          </div>

          <section class="mt-8" aria-label="Runtime checks">
            <div class="flex items-center justify-between">
              <h2
                id="runtime-checks"
                class="scroll-mt-24 text-lg font-semibold tracking-[-0.01em]"
              >
                Runtime checks
              </h2>
              <button
                type="button"
                onClick={resizeStage}
                class="text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {compact() ? "Use full preview" : "Test resize"}
              </button>
            </div>
            <p class="mt-2 text-[13px] text-muted-foreground">
              Exercise reactive props, child updates, resizing, and cleanup
              without leaving the docs-style example.
            </p>

            <div class="mt-3 overflow-hidden rounded-xl border border-border/60">
              <div class="flex items-center justify-between border-b border-border/60 bg-muted/40 px-4 py-2.5">
                <span class="text-[13px] font-medium">
                  {selected().reactiveOption}
                </span>
                <output class="font-mono text-[12px] text-muted-foreground">
                  {gain().toFixed(2)}
                </output>
              </div>
              <div class="grid gap-2 p-3 sm:grid-cols-2">
                <div class="relative h-8 overflow-hidden rounded-lg bg-muted/60 sm:col-span-2">
                  <div
                    class="pointer-events-none absolute inset-y-0 left-0 rounded-lg bg-foreground/10"
                    style={{ width: `${gain() * 100}%` }}
                  />
                  <span
                    class="pointer-events-none absolute top-1/2 h-4 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/60"
                    style={{ left: `${gain() * 100}%` }}
                  />
                  <input
                    id="gain"
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={gain()}
                    aria-label={`Reactive option ${selected().reactiveOption}`}
                    onInput={(event) =>
                      setGain(event.currentTarget.valueAsNumber)
                    }
                    class="absolute inset-0 size-full cursor-pointer opacity-0"
                  />
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={alternate()}
                  onClick={() => setAlternate((value) => !value)}
                  class="flex h-8 w-full items-center justify-between rounded-lg bg-muted/60 px-3 transition-colors hover:bg-muted/80"
                >
                  <span class="text-[12.5px] font-medium text-foreground/90">
                    Alternate state
                  </span>
                  <span
                    class={`relative h-4.5 w-8 rounded-full transition-colors ${
                      alternate() ? "bg-foreground" : "bg-border"
                    }`}
                  >
                    <span
                      class={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-background transition-transform ${
                        alternate() ? "translate-x-3.5" : ""
                      }`}
                    />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCount((value) => value + 1)}
                  class="flex h-8 w-full items-center justify-between rounded-lg bg-muted/60 px-3 transition-colors hover:bg-muted/80"
                >
                  <span class="text-[12.5px] font-medium text-foreground/90">
                    Update child DOM
                  </span>
                  <span class="font-mono text-[12px] text-muted-foreground">
                    {String(count()).padStart(2, "0")}
                  </span>
                </button>
              </div>
            </div>
          </section>

          <section class="mt-8" aria-label="Diagnostics" aria-live="polite">
            <h2
              id="diagnostics"
              class="scroll-mt-24 text-lg font-semibold tracking-[-0.01em]"
            >
              Diagnostics
            </h2>
            <div class="mt-3 divide-y divide-border/60 overflow-hidden rounded-xl border border-border/60">
              <div class="flex items-center justify-between gap-4 px-4 py-3 text-[13px]">
                <span class="text-muted-foreground">Mount key</span>
                <code class="font-mono text-[12px]">
                  {mountKey() ?? "released"}
                </code>
              </div>
              <div class="flex items-start justify-between gap-4 px-4 py-3 text-[13px]">
                <span class="text-muted-foreground">Runtime issues</span>
                <div class="grid justify-items-end gap-1 text-right">
                  <Show
                    when={issues().length}
                    fallback={<code class="font-mono text-[12px]">None</code>}
                  >
                    <For each={issues()}>
                      {(issue) => (
                        <code class="font-mono text-[12px] text-destructive">
                          {issue}
                        </code>
                      )}
                    </For>
                  </Show>
                </div>
              </div>
              <div class="flex items-center justify-between gap-4 px-4 py-3 text-[13px]">
                <span class="text-muted-foreground">Runtime</span>
                <code class="font-mono text-[12px]">Solid 1.9 · Vite</code>
              </div>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
