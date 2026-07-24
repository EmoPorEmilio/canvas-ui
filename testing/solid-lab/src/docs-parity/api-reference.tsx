/** @jsxImportSource solid-js */

import { For, Show } from "solid-js";

import type { ApiProp } from "./parity-data";

/** Solid mirror of src/components/docs/api-reference.tsx. */
export function ApiReference(props: { props: ApiProp[] }) {
  return (
    <div class="overflow-hidden rounded-xl border border-border/60">
      <div class="overflow-x-auto">
        <table class="w-full border-collapse text-left">
          <thead>
            <tr class="border-b border-border/60 bg-muted/40">
              <th class="px-4 py-2.5 text-[13px] font-medium text-muted-foreground">
                Property
              </th>
              <th class="px-4 py-2.5 text-[13px] font-medium text-muted-foreground">
                Type
              </th>
              <th class="px-4 py-2.5 text-[13px] font-medium text-muted-foreground">
                Default
              </th>
            </tr>
          </thead>
          <tbody>
            <For each={props.props}>
              {(prop, index) => (
                <tr
                  class={
                    index() < props.props.length - 1
                      ? "border-b border-border/40"
                      : undefined
                  }
                >
                  <td class="min-w-56 px-4 py-3.5 align-top">
                    <code class="font-mono text-[13px] font-medium text-foreground">
                      {prop.name}
                    </code>
                    <p class="mt-1 max-w-md text-[13px] leading-5 text-muted-foreground">
                      {prop.description}
                    </p>
                  </td>
                  <td class="px-4 py-3.5 align-top">
                    <code class="inline-block rounded-md bg-muted px-1.5 py-0.5 font-mono text-[12px] whitespace-nowrap text-foreground/80">
                      {prop.type}
                    </code>
                  </td>
                  <td class="px-4 py-3.5 align-top">
                    <Show
                      when={prop.defaultValue !== undefined}
                      fallback={
                        <span aria-hidden class="text-muted-foreground/50">
                          &mdash;
                        </span>
                      }
                    >
                      <code class="inline-block rounded-md bg-muted px-1.5 py-0.5 font-mono text-[12px] whitespace-nowrap text-foreground/80">
                        {prop.defaultValue}
                      </code>
                    </Show>
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </div>
    </div>
  );
}
