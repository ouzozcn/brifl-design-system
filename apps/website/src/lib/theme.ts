import { useSyncExternalStore } from "react";

// The script in index.html applies the saved theme before the page shows.
const root = () => document.documentElement;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Whether the website is dark. Components keep their light look, because brifl UI has no dark design. */
export function useDark(): [dark: boolean, setDark: (dark: boolean) => void] {
  const dark = useSyncExternalStore(
    subscribe,
    () => root().classList.contains("dark"),
    () => false,
  );
  return [
    dark,
    (next) => {
      root().classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {
        // Storage can be blocked. The theme then lasts until the page closes.
      }
      for (const listener of listeners) listener();
    },
  ];
}
