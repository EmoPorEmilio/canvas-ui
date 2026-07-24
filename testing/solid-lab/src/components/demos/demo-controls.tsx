/** @jsxImportSource solid-js */

import { RotateCcw, SlidersHorizontal, X } from "lucide-solid";
import {
  For,
  Show,
  createContext,
  createEffect,
  createSignal,
  onCleanup,
  useContext,
  type Accessor,
  type JSX,
} from "solid-js";
import { Portal } from "solid-js/web";

import { publishDemoSnippet, type DemoSnippet } from "./snippet-store";
import { Scrubber } from "../docs/scrubber";

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

export interface ScrubberDef<K extends string = string> {
  key: K;
  label: string;
  min: number;
  max: number;
  step: number;
  decimals: number;
}

export function valuesAreDefault<T extends Record<string, unknown>>(
  values: T,
  defaults: T,
): boolean {
  return Object.keys(defaults).every((key) => values[key] === defaults[key]);
}

/**
 * Returns a ref setter, matching the React hook's contract. The React version
 * keys two effects off a state-held element; here the element is a signal and
 * the effects track it directly.
 */
export function createDemoScrollbarGutter() {
  const [contentEl, setContentEl] = createSignal<HTMLElement>();

  createEffect(() => {
    const el = contentEl();
    if (!el) return;
    const root = document.documentElement;
    const update = () => {
      if (!el.isConnected) return;
      const gutter = Math.max(
        0,
        Math.round(root.clientWidth - el.getBoundingClientRect().width),
      );
      root.style.setProperty("--demo-sbw", `${gutter}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener("resize", update);
    onCleanup(() => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      root.style.removeProperty("--demo-sbw");
    });
  });

  // In html-in-canvas mode the demo scrolls an element hidden inside the
  // source canvas, so its native scrollbar is only visible as part of the
  // captured texture — warped or clipped away by most effects. Draw a real
  // overlay scrollbar outside the canvas instead, synced to that scroller.
  createEffect(() => {
    const el = contentEl();
    if (!el) return;
    const canvas = [
      ...document.querySelectorAll<HTMLCanvasElement>("canvas[layoutsubtree]"),
    ].find((node) => node.contains(el));
    const scroller = canvas?.firstElementChild;
    if (!(scroller instanceof HTMLElement)) return;

    const prevScrollbarWidth = scroller.style.scrollbarWidth;
    scroller.style.scrollbarWidth = "none";

    const thumb = document.createElement("div");
    thumb.setAttribute("aria-hidden", "true");
    thumb.className = "demo-overlay-thumb";
    document.body.appendChild(thumb);

    let hideTimer: ReturnType<typeof setTimeout> | null = null;

    const layout = () => {
      const max = scroller.scrollHeight - scroller.clientHeight;
      if (max <= 1) {
        thumb.style.opacity = "0";
        return false;
      }
      const trackTop = 8;
      const trackHeight = window.innerHeight - 16;
      const height = Math.max(
        36,
        (scroller.clientHeight / scroller.scrollHeight) * trackHeight,
      );
      const top =
        trackTop + (scroller.scrollTop / max) * (trackHeight - height);
      thumb.style.height = `${height}px`;
      thumb.style.transform = `translateY(${top}px)`;
      return true;
    };

    const show = () => {
      if (!layout()) return;
      thumb.style.opacity = "1";
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        thumb.style.opacity = "0";
      }, 1000);
    };

    show();
    scroller.addEventListener("scroll", show, { passive: true });
    window.addEventListener("resize", show);
    const observer = new ResizeObserver(() => layout());
    observer.observe(el);
    observer.observe(scroller);

    onCleanup(() => {
      scroller.removeEventListener("scroll", show);
      window.removeEventListener("resize", show);
      observer.disconnect();
      if (hideTimer) clearTimeout(hideTimer);
      thumb.remove();
      scroller.style.scrollbarWidth = prevScrollbarWidth;
    });
  });

  return setContentEl;
}

function ScrollFade(props: { children: JSX.Element }) {
  const [scrollEl, setScrollEl] = createSignal<HTMLDivElement>();

  createEffect(() => {
    const el = scrollEl();
    if (!el) return;
    const update = () => {
      el.style.setProperty("--fade-top", el.scrollTop > 4 ? "1" : "0");
      el.style.setProperty(
        "--fade-bottom",
        el.scrollHeight - el.clientHeight - el.scrollTop > 4 ? "1" : "0",
      );
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    onCleanup(() => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    });
  });

  return (
    <div
      ref={setScrollEl}
      class="demo-controls-scroll flex max-h-[min(60vh,480px)] flex-col gap-1.5 overflow-y-auto"
    >
      {props.children}
    </div>
  );
}

export const DemoControlsTargetContext = createContext<
  Accessor<HTMLElement | undefined>
>(() => undefined);

export interface DemoControlsProps {
  /** Panel heading, e.g. "Peel controls". */
  title: string;
  /** Disables the Reset button when nothing was changed. */
  isDefault: boolean;
  onReset: () => void;
  /**
   * Portal the widget to document.body. Use for boxed demos inside docs
   * pages, where an animated ancestor transform would otherwise become the
   * containing block for fixed positioning.
   */
  portal?: boolean;
  /**
   * Current component configuration, published to the playground sidebar
   * so its copy actions can emit the component exactly as configured.
   */
  snippet?: DemoSnippet;
  /** Control rows: scrubbers, switches, radios, color pickers. */
  children: JSX.Element;
}

export function DemoControls(props: DemoControlsProps) {
  const inlineTarget = useContext(DemoControlsTargetContext);
  const [open, setOpen] = createSignal(false);
  // AnimatePresence's job in one signal: stay mounted through the exit
  // transition, then unmount. `closing` drives the exit styles.
  const [present, setPresent] = createSignal(false);
  const [closing, setClosing] = createSignal(false);

  createEffect(() => {
    if (open()) {
      setClosing(false);
      setPresent(true);
      return;
    }
    if (!present()) return;
    setClosing(true);
    const id = setTimeout(() => {
      setPresent(false);
      setClosing(false);
    }, 150);
    onCleanup(() => clearTimeout(id));
  });

  createEffect(() => {
    if (props.snippet) publishDemoSnippet(props.snippet);
  });
  onCleanup(() => publishDemoSnippet(null));

  const resetButton = (extraClass: string) => (
    <button
      type="button"
      onClick={() => props.onReset()}
      disabled={props.isDefault}
      class={extraClass}
    >
      <RotateCcw aria-hidden class="size-3" />
      Reset
    </button>
  );

  const widget = () => (
    <div class="fixed right-[calc(1rem+var(--demo-sbw,0px))] bottom-4 z-40 flex flex-col items-end gap-2">
      <Show when={present()}>
        <div
          class="w-72 origin-bottom-right rounded-2xl border border-border/60 bg-background/85 p-3 shadow-xl shadow-black/5 backdrop-blur-xl backdrop-saturate-150 motion-reduce:transition-none"
          style={{
            opacity: closing() ? 0 : 1,
            transform: closing()
              ? "translateY(8px) scale(0.98)"
              : "translateY(0) scale(1)",
            transition: `opacity ${closing() ? 150 : 300}ms ${EASE}, transform ${closing() ? 150 : 300}ms ${EASE}`,
          }}
          // Start from the enter-from styles so the first frame animates in,
          // the same thing motion's `initial` does.
          ref={(el) => {
            el.animate(
              [
                { opacity: 0, transform: "translateY(8px) scale(0.98)" },
                { opacity: 1, transform: "translateY(0) scale(1)" },
              ],
              { duration: 300, easing: EASE },
            );
          }}
        >
          <div class="mb-2 flex items-center justify-between pl-1">
            <p class="text-[13px] font-semibold tracking-[-0.01em]">
              {props.title}
            </p>
            {resetButton(
              "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-40",
            )}
          </div>
          <ScrollFade>{props.children}</ScrollFade>
        </div>
      </Show>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open()}
        class="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border/60 bg-background/70 px-4 py-2.5 text-[13px] font-medium backdrop-blur-xl backdrop-saturate-150 transition-colors hover:bg-muted/70"
      >
        <Show
          when={open()}
          fallback={<SlidersHorizontal aria-hidden class="size-3.5" />}
        >
          <X aria-hidden class="size-3.5" />
        </Show>
        Controls
      </button>
    </div>
  );

  return (
    <Show
      when={inlineTarget()}
      fallback={
        <Show when={props.portal} fallback={widget()}>
          <Portal mount={document.body}>{widget()}</Portal>
        </Show>
      }
    >
      {(target) => (
        <Portal mount={target()}>
          <div class="flex flex-col">
            <div class="mb-1.5 flex items-center justify-between">
              <p class="text-[12px] font-medium text-muted-foreground/70">
                Controls
              </p>
              {resetButton(
                "inline-flex cursor-pointer items-center gap-1 text-[12px] font-medium text-muted-foreground transition-colors hover:text-foreground disabled:pointer-events-none disabled:opacity-40",
              )}
            </div>
            <div class="flex flex-col gap-1.5">{props.children}</div>
          </div>
        </Portal>
      )}
    </Show>
  );
}

export function ScrubberRows<K extends string>(props: {
  controls: ScrubberDef<K>[];
  values: Record<K, number>;
  onChange: (key: K, value: number) => void;
}) {
  return (
    <For each={props.controls}>
      {(control) => (
        <Scrubber
          label={control.label}
          min={control.min}
          max={control.max}
          step={control.step}
          decimals={control.decimals}
          value={props.values[control.key]}
          onValueChange={(next) => props.onChange(control.key, next)}
        />
      )}
    </For>
  );
}

export function SwitchRow(props: {
  label: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={props.checked}
      onClick={() => props.onCheckedChange(!props.checked)}
      class="flex h-8 w-full shrink-0 cursor-pointer items-center justify-between rounded-lg bg-muted/60 px-3 transition-[background-color,opacity] hover:bg-muted/80"
    >
      <span class="text-[12.5px] font-medium text-foreground/90">
        {props.label}
      </span>
      <span
        class={`relative h-4.5 w-8 rounded-full transition-colors ${
          props.checked ? "bg-foreground" : "bg-border"
        }`}
      >
        <span
          class={`absolute top-0.5 left-0.5 size-3.5 rounded-full bg-background transition-transform ${
            props.checked ? "translate-x-3.5" : ""
          }`}
        />
      </span>
    </button>
  );
}

export function RadioRow<V extends string>(props: {
  label: string;
  options: readonly { value: V; label: string }[];
  value: V;
  onValueChange: (value: V) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={props.label}
      class="flex h-8 w-full shrink-0 items-center gap-1 rounded-lg bg-muted/60 p-1"
    >
      <For each={props.options}>
        {(option) => (
          <button
            type="button"
            role="radio"
            aria-checked={props.value === option.value}
            onClick={() => props.onValueChange(option.value)}
            class={`h-6 flex-1 cursor-pointer rounded-md text-[12px] font-medium transition-colors ${
              props.value === option.value
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {option.label}
          </button>
        )}
      </For>
    </div>
  );
}

export function ColorRow(props: {
  label: string;
  value: string;
  onValueChange: (value: string) => void;
  /** Text shown instead of the hex value, e.g. "Auto". */
  displayValue?: string;
  /** When set, shows a Reset link that reverts the row. */
  onReset?: () => void;
}) {
  return (
    <div class="flex h-8 w-full shrink-0 items-center justify-between rounded-lg bg-muted/60 px-3 transition-[background-color,opacity] hover:bg-muted/80">
      <span class="text-[12.5px] font-medium text-foreground/90">
        {props.label}
      </span>
      <span class="flex items-center gap-2">
        <Show when={props.onReset}>
          <button
            type="button"
            onClick={() => props.onReset?.()}
            class="cursor-pointer text-[12.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Reset
          </button>
        </Show>
        <span
          class="text-[12.5px] font-medium text-muted-foreground"
          style={{ "font-variant-numeric": "tabular-nums" }}
        >
          {props.displayValue ?? props.value}
        </span>
        <label class="relative size-4.5 cursor-pointer overflow-hidden rounded-full border border-border/70">
          <input
            type="color"
            value={props.value}
            onInput={(e) => props.onValueChange(e.currentTarget.value)}
            aria-label={`${props.label} color`}
            class="absolute -inset-2 size-9 cursor-pointer border-0 p-0"
          />
        </label>
      </span>
    </div>
  );
}
