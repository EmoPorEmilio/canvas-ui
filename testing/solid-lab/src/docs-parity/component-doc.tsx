/** @jsxImportSource solid-js */

import { ChevronRight } from "lucide-solid";
import { For, Show, type JSX } from "solid-js";

import { COMPONENTS } from "@canvasui/data/components";
import { ApiReference } from "./api-reference";
import type { ParityMeta } from "./parity-data";

const idFromHref = (href: string) => href.split("/").pop() ?? "";

/**
 * Solid mirror of src/components/docs/component-doc.tsx, trimmed for the lab.
 * Reproduces the header (title/description/tags), the beforeInstall slot, the
 * API reference table and the pager. The Install / Dependencies / Code tab
 * sections are React docs chrome (framework-identical, and owned by the select
 * rework) — they are represented by a single muted note so the vertical rhythm
 * stays close without cloning shiki + the tab machinery into the lab.
 */
export function ComponentDoc(props: {
  meta: ParityMeta;
  /** Rendered before the Install note — the DemoImageSection or boxed demo. */
  beforeInstall: JSX.Element;
}) {
  return (
    <article class="mx-auto w-full max-w-3xl">
      <div class="flex items-start justify-between gap-4">
        <div>
          <h1 class="text-3xl font-semibold tracking-[-0.02em]">
            {props.meta.title}
          </h1>
          <p class="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
            {props.meta.description}
          </p>
          <Show when={props.meta.tags.length > 0}>
            <div class="mt-4 flex flex-wrap gap-1.5">
              <For each={props.meta.tags}>
                {(tag) => (
                  <span class="rounded-full border border-border/60 px-2.5 py-0.5 text-[11.5px] text-muted-foreground">
                    {tag}
                  </span>
                )}
              </For>
            </div>
          </Show>
        </div>
      </div>

      {props.beforeInstall}

      <section class="mt-8" aria-label="Installation">
        <h2 class="scroll-mt-24 text-lg font-semibold tracking-[-0.01em]">
          Install
        </h2>
        <p class="mt-3 rounded-xl border border-dashed border-border/60 px-4 py-3 text-[13px] text-muted-foreground">
          Install / Dependencies / Code tab sections are omitted in the Solid
          lab — compare them against the live docs page. Everything above (demo,
          copy, tags) and the API reference below mirrors the docs 1:1.
        </p>
      </section>

      <Show when={props.meta.api.length > 0}>
        <section class="mt-8" aria-label="API reference">
          <h2 class="scroll-mt-24 text-lg font-semibold tracking-[-0.01em]">
            API reference
          </h2>
          <div class="mt-3">
            <ApiReference props={props.meta.api} />
          </div>
        </section>
      </Show>

      <ComponentPager id={props.meta.id} />
    </article>
  );
}

function ComponentPager(props: { id: string }) {
  const index = () =>
    COMPONENTS.findIndex(
      (entry) => entry.href === `/docs/components/${props.id}`,
    );
  const prev = () => (index() > 0 ? COMPONENTS[index() - 1] : null);
  const next = () =>
    index() >= 0 && index() < COMPONENTS.length - 1
      ? COMPONENTS[index() + 1]
      : null;

  return (
    <Show when={index() !== -1}>
      <nav
        aria-label="Component pagination"
        class="not-typeset mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        <Show when={prev()}>
          {(entry) => (
            <a
              href={`#docs/${idFromHref(entry().href)}`}
              rel="prev"
              class="group min-w-0 rounded-xl border border-border/60 p-4 transition-colors duration-150 hover:bg-muted/40"
            >
              <span class="flex items-center justify-between gap-2 text-sm font-medium text-foreground">
                {entry().name}
                <ChevronRight
                  aria-hidden
                  class="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                />
              </span>
              <span class="mt-1 block truncate text-[13px] text-muted-foreground">
                {entry().description}
              </span>
            </a>
          )}
        </Show>
        <Show when={next()}>
          {(entry) => (
            <a
              href={`#docs/${idFromHref(entry().href)}`}
              rel="next"
              class="group min-w-0 rounded-xl border border-border/60 p-4 transition-colors duration-150 hover:bg-muted/40 sm:col-start-2"
            >
              <span class="flex items-center justify-between gap-2 text-sm font-medium text-foreground">
                {entry().name}
                <ChevronRight
                  aria-hidden
                  class="size-4 shrink-0 text-muted-foreground transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                />
              </span>
              <span class="mt-1 block truncate text-[13px] text-muted-foreground">
                {entry().description}
              </span>
            </a>
          )}
        </Show>
      </nav>
    </Show>
  );
}
