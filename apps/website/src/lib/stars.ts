import { useSyncExternalStore } from "react";

import { repository } from "./site";

const storageKey = "github-stars";
/** GitHub answers 60 requests an hour for each visitor, so a count is used again for five minutes. */
const maxAge = 5 * 60 * 1000;

interface Saved {
  count: number;
  time: number;
}

/** `undefined` while it loads, `null` when GitHub gives no answer. */
let stars: number | null | undefined;
let loading = false;
const listeners = new Set<() => void>();

function read(): Saved | null {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null") as Saved | null;
    return typeof saved?.count === "number" && typeof saved.time === "number" ? saved : null;
  } catch {
    return null;
  }
}

async function load() {
  const saved = read();
  // An older count is better than none, while GitHub answers and when it does not.
  stars = saved?.count;
  if (saved && Date.now() - saved.time < maxAge) return;

  try {
    const response = await fetch(`https://api.github.com/repos/${repository}`);
    const { stargazers_count: count } = (await response.json()) as { stargazers_count?: number };
    if (typeof count !== "number") throw new Error(`GitHub answered ${response.status}`);
    stars = count;
    localStorage.setItem(storageKey, JSON.stringify({ count, time: Date.now() } satisfies Saved));
  } catch {
    // No connection, too many requests, or blocked storage.
    stars ??= null;
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!loading) {
    loading = true;
    void load();
  }
  return () => listeners.delete(listener);
}

/** The repository's stars on GitHub. `undefined` while they load, `null` when GitHub gives no answer. */
export const useStars = () =>
  useSyncExternalStore(
    subscribe,
    () => stars,
    () => undefined,
  );
