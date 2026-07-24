/** @jsxImportSource solid-js */

import { For, createSignal, onCleanup, onMount } from "solid-js";

const EASE = "cubic-bezier(0.23, 1, 0.32, 1)";

// Demo images by Eugene Golovesov on Unsplash
// https://unsplash.com/@eugene_golovesov

export const DEMO_IMAGES = [
  "https://images.unsplash.com/photo-1782977389500-dd7adad33ebe?q=80&w=2032&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1782094002386-7d9ae1f49f50?q=80&w=1817&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1781499455083-6ccc3beb20cd?q=80&w=1809&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1779684474703-5c0519bcf7e8?q=80&w=2703&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

/** Matches `useReducedMotion()` from motion/react. */
function prefersReducedMotion() {
  const [reduced, setReduced] = createSignal(false);
  onMount(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    onCleanup(() => mq.removeEventListener("change", update));
  });
  return reduced;
}

export function DemoImageSection(props: {
  /** One-line instruction shown under the heading. */
  hint: string;
  /** Alt text for the active photo. */
  alt: string;
  images?: string[];
}) {
  return (
    <section class="mt-8" aria-label="Demo image">
      <h2 class="text-lg font-semibold tracking-[-0.01em]">Demo image</h2>
      <p class="mt-2 text-[13px] text-muted-foreground">{props.hint}</p>
      <div class="mt-3 overflow-hidden rounded-xl border border-border/60">
        <DemoImageCycler
          images={props.images ?? DEMO_IMAGES}
          alt={props.alt}
        />
      </div>
    </section>
  );
}

export function DemoImageCycler(props: {
  images: string[];
  alt: string;
  interval?: number;
}) {
  const shouldReduceMotion = prefersReducedMotion();
  const [active, setActive] = createSignal(0);

  onMount(() => {
    const id = setInterval(
      () => setActive((prev) => (prev + 1) % props.images.length),
      props.interval ?? 10000,
    );
    onCleanup(() => clearInterval(id));
  });

  return (
    <div class="relative aspect-video w-full overflow-hidden">
      <For each={props.images}>
        {(src, index) => {
          const isActive = () => index() === active();
          return (
            <img
              src={src}
              crossorigin="anonymous"
              alt={isActive() ? props.alt : ""}
              aria-hidden={!isActive()}
              loading={index() === 0 ? "eager" : "lazy"}
              class="absolute inset-0 h-full w-full object-cover"
              style={{
                opacity: isActive() ? 1 : 0,
                transform:
                  shouldReduceMotion() || isActive()
                    ? "scale(1)"
                    : "scale(1.06)",
                filter:
                  shouldReduceMotion() || isActive()
                    ? "blur(0px)"
                    : "blur(14px)",
                transition: shouldReduceMotion()
                  ? `opacity 0.4s ${EASE}`
                  : `opacity 1.6s ${EASE}, transform 1.6s ${EASE}, filter 1.6s ${EASE}`,
              }}
            />
          );
        }}
      </For>
    </div>
  );
}
