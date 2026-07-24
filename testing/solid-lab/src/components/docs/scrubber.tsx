/** @jsxImportSource solid-js */

import { For, Show, createSignal, onCleanup, onMount } from "solid-js";

import { cn } from "../../lib/utils";

export interface ScrubberProps {
  class?: string;
  /** Number of decimal places to display. */
  decimals?: number;
  defaultValue?: number;
  /** Label displayed on the left side of the track. */
  label?: string;
  max?: number;
  min?: number;
  onValueChange?: (value: number) => void;
  step?: number;
  /** Number of tick marks (0 to hide). */
  ticks?: number;
  value?: number;
}

const clamp = (val: number, min: number, max: number) =>
  Math.min(Math.max(val, min), max);

const roundToStep = (val: number, step: number, min: number) =>
  Math.round((val - min) / step) * step + min;

const HOVER_QUERY = "(hover: hover) and (pointer: fine)";

/**
 * The React version reads this through `useSyncExternalStore` to stay
 * SSR-safe. There is no server render here, so a signal seeded on mount is the
 * direct equivalent.
 */
function createHoverDevice() {
  const [isHoverDevice, setIsHoverDevice] = createSignal(false);
  onMount(() => {
    const mq = window.matchMedia(HOVER_QUERY);
    const update = () => setIsHoverDevice(mq.matches);
    update();
    mq.addEventListener("change", update);
    onCleanup(() => mq.removeEventListener("change", update));
  });
  return isHoverDevice;
}

export function Scrubber(props: ScrubberProps) {
  const label = () => props.label ?? "Value";
  const min = () => props.min ?? 0;
  const max = () => props.max ?? 1;
  const step = () => props.step ?? 0.01;
  const decimals = () => props.decimals ?? 2;
  const ticks = () => props.ticks ?? 0;

  let trackRef: HTMLDivElement | undefined;
  const [internalValue, setInternalValue] = createSignal(
    props.defaultValue ?? 0,
  );
  const [isDragging, setIsDragging] = createSignal(false);
  const [isHovering, setIsHovering] = createSignal(false);
  const isHoverDevice = createHoverDevice();

  const isControlled = () => props.value !== undefined;
  const value = () => (isControlled() ? props.value! : internalValue());
  const range = () => max() - min();
  const percentage = () =>
    range() > 0 ? ((value() - min()) / range()) * 100 : 0;
  const isActive = () => isDragging() || (isHoverDevice() && isHovering());

  const setValue = (newValue: number) => {
    const clamped = clamp(
      roundToStep(newValue, step(), min()),
      min(),
      max(),
    );
    if (!isControlled()) setInternalValue(clamped);
    props.onValueChange?.(clamped);
  };

  const getValueFromPointer = (clientX: number) => {
    if (!trackRef) return value();
    const rect = trackRef.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    return min() + ratio * range();
  };

  const handlePointerDown = (e: PointerEvent) => {
    e.preventDefault();
    try {
      trackRef?.setPointerCapture(e.pointerId);
    } catch {}
    setIsDragging(true);
    setValue(getValueFromPointer(e.clientX));
  };

  const handlePointerMove = (e: PointerEvent) => {
    if (!isDragging()) return;
    if (e.pointerType === "mouse" && e.buttons === 0) {
      setIsDragging(false);
      return;
    }
    setValue(getValueFromPointer(e.clientX));
  };

  const handlePointerUp = () => setIsDragging(false);

  const handleKeyDown = (e: KeyboardEvent) => {
    let next: number | undefined;
    switch (e.key) {
      case "ArrowRight":
      case "ArrowUp":
        next = value() + step();
        break;
      case "ArrowLeft":
      case "ArrowDown":
        next = value() - step();
        break;
      case "Home":
        next = min();
        break;
      case "End":
        next = max();
        break;
      default:
        return;
    }
    e.preventDefault();
    setValue(next);
  };

  return (
    <div class={cn("relative w-full select-none", props.class)}>
      <div
        aria-label={label()}
        aria-valuemax={max()}
        aria-valuemin={min()}
        aria-valuenow={Number(value().toFixed(decimals()))}
        class="relative h-8 cursor-pointer overflow-hidden rounded-lg bg-muted/60 outline-offset-2 hover:bg-muted/80 focus-visible:outline-2 focus-visible:outline-ring"
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onLostPointerCapture={handlePointerUp}
        ref={trackRef}
        role="slider"
        style={{ "touch-action": "none" }}
        tabindex={0}
      >
        <div
          class="pointer-events-none absolute inset-y-0 left-0 rounded-lg bg-foreground/10"
          style={{
            width: `${percentage()}%`,
            transition: isDragging()
              ? "none"
              : "width 150ms cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        />

        <Show when={ticks() > 0}>
          <div class="pointer-events-none absolute inset-0">
            <For each={Array.from({ length: ticks() }, (_, i) => i)}>
              {(i) => (
                <div
                  class="absolute top-1/2 h-1.5 w-px -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/20"
                  style={{ left: `${((i + 1) / (ticks() + 1)) * 100}%` }}
                />
              )}
            </For>
          </div>
        </Show>

        <div
          class="pointer-events-none absolute z-3 -ml-[5px]"
          style={{
            top: "50%",
            left: `${percentage()}%`,
            transform: "translateX(-50%) translateY(-50%)",
            transition: isDragging()
              ? "none"
              : "left 150ms cubic-bezier(0.23, 1, 0.32, 1)",
          }}
        >
          {/* Motion's spring (duration .25, bounce .1) reads as a fast ease-out
              at this size; a CSS transition matches it without pulling a React
              animation runtime into the lab. */}
          <div
            class="h-4 w-1 rounded-full bg-foreground/90 transition-[opacity,transform] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
            style={{
              opacity: isActive() ? 0.8 : 0.2,
              transform: isActive() ? "scale(1)" : "scale(0.7)",
            }}
          />
        </div>

        <div class="pointer-events-none absolute top-1/2 left-3 z-4 -translate-y-1/2 text-[12.5px] font-medium whitespace-nowrap text-foreground/90">
          {label()}
        </div>

        <div
          class="pointer-events-none absolute top-1/2 right-3 z-4 -translate-y-1/2 text-[12.5px] font-medium text-muted-foreground"
          style={{ "font-variant-numeric": "tabular-nums" }}
        >
          {value().toFixed(decimals())}
        </div>
      </div>
    </div>
  );
}
