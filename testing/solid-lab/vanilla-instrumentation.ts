import type { Plugin } from "vite";

/**
 * Wraps every `create*` factory in the repo's `*Vanilla.ts` engines so the
 * suite can observe what the framework wrapper actually did to the instance.
 *
 * Screenshots cannot answer "did this prop reach `setOptions`". These effects
 * animate and follow the pointer, so two captures taken at the same option
 * value differ by as much as two captures taken at different ones — measured,
 * not assumed. The call log is deterministic instead.
 *
 * Dev-server only, and only in this lab: the components ship unmodified.
 */
export function instrumentVanillaEngines(): Plugin {
  return {
    name: "canvas-ui:instrument-vanilla",
    enforce: "pre",
    transform(code, id) {
      if (!id.includes("/src/lib/") || !/Vanilla\.tsx?$/.test(id)) return null;
      const match = code.match(/export function (create[A-Za-z0-9_]*)\(/);
      if (!match) return null;

      const factory = match[1];
      const inner = `__uninstrumented_${factory}`;
      const rewritten = code.replace(
        `export function ${factory}(`,
        `function ${inner}(`,
      );
      const label = JSON.stringify(factory);

      return `${rewritten}

// Injected by the Solid lab's vanilla-instrumentation plugin.
export function ${factory}(elements: never, options?: never) {
  const log = globalThis as unknown as {
    __vanillaLog?: unknown[];
    __vanillaSeq?: number;
  };
  log.__vanillaLog ??= [];
  log.__vanillaSeq ??= 0;

  const instance = ${inner}(elements, options) as unknown as {
    setOptions?: (next: unknown) => unknown;
    destroy?: () => unknown;
  } | null;

  if (!instance) {
    log.__vanillaLog.push({ type: "create-failed", name: ${label} });
    return instance as never;
  }

  const id = (log.__vanillaSeq += 1);
  log.__vanillaLog.push({
    type: "create",
    id,
    name: ${label},
    options: { ...(options ?? {}) },
  });

  const setOptions = instance.setOptions?.bind(instance);
  if (setOptions) {
    instance.setOptions = (next: unknown) => {
      log.__vanillaLog!.push({
        type: "setOptions",
        id,
        name: ${label},
        options: { ...(next as object) },
      });
      return setOptions(next);
    };
  }

  const destroy = instance.destroy?.bind(instance);
  if (destroy) {
    instance.destroy = () => {
      log.__vanillaLog!.push({ type: "destroy", id, name: ${label} });
      return destroy();
    };
  }

  return instance as never;
}
`;
    },
  };
}
