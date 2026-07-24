/** @jsxImportSource solid-js */

import {
  createContext,
  useContext,
  type Accessor,
  type JSX,
} from "solid-js";

/**
 * The docs demos read `resolvedTheme` from `next-themes`. There is no Next here,
 * and the lab already owns a `dark` signal, so this exposes the same value
 * through the shape Solid uses for shared state: a context holding an accessor.
 */
const light = (): "light" | "dark" => "light";
const ThemeContext = createContext<Accessor<"light" | "dark">>(light);

export function ThemeProvider(props: {
  resolvedTheme: Accessor<"light" | "dark">;
  children: JSX.Element;
}) {
  return (
    <ThemeContext.Provider value={props.resolvedTheme}>
      {props.children}
    </ThemeContext.Provider>
  );
}

/** Mirrors `useTheme().resolvedTheme`, but as an accessor rather than a value. */
export function useResolvedTheme(): Accessor<"light" | "dark"> {
  return useContext(ThemeContext);
}
