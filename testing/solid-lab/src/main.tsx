/** @jsxImportSource solid-js */

import { Show, createMemo, createSignal, onCleanup } from "solid-js";
import { render } from "solid-js/web";

import { App } from "./App";
import { DocsParity } from "./docs-parity/DocsParity";
import "./styles.css";

/**
 * Two views share this bench:
 *  - `#docs/<id>` renders the docs-parity view (matches docs/components/* 1:1).
 *  - anything else renders the untouched component harness (`App`), which the
 *    Playwright suite drives via `#<id>`.
 * `App` only ever `replaceState`s the hash (never fires `hashchange`), so this
 * router stays out of its way.
 */
function Root() {
  const [hash, setHash] = createSignal(window.location.hash);
  const handler = () => setHash(window.location.hash);
  window.addEventListener("hashchange", handler);
  onCleanup(() => window.removeEventListener("hashchange", handler));

  const docsId = createMemo(() => {
    const raw = hash().replace(/^#/, "");
    return raw.startsWith("docs/") ? raw.slice("docs/".length) : null;
  });

  return (
    <Show when={docsId()} fallback={<App />}>
      {(id) => <DocsParity id={id()} />}
    </Show>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error("Solid test bench root element was not found.");
}

render(() => <Root />, root);
