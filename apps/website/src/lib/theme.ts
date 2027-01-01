import { useSyncExternalStore } from "react";

// The script in index.html applies the saved theme before the page shows.
const root = () => document.documentElement;
const listeners = new Set<() => void>();

function apply(dark: boolean) {
  root().classList.toggle("dark", dark);
  for (const listener of listeners) listener();
}

// Other tabs and the example frames on this page follow when the theme changes here.
if (typeof window !== "undefined") {
  window.addEventListener("storage", ({ key, newValue }) => {
    if (key === "theme") apply(newValue === "dark");
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Whether the website and the components on it are dark. */
export function useDark(): [dark: boolean, setDark: (dark: boolean) => void] {
  const dark = useSyncExternalStore(
    subscribe,
    () => root().classList.contains("dark"),
    () => false,
  );
  return [
    dark,
    (next) => {
      apply(next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {
        // Storage can be blocked. The theme then lasts until the page closes.
      }
    },
  ];
}
