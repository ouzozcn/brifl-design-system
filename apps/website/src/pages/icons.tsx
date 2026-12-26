import { SearchIcon } from "@brifl/icons";
import { Spinner } from "@brifl/react";
import { lazy, Suspense, useDeferredValue, useState, useSyncExternalStore } from "react";

import { DocPage } from "../layout/doc-page";
import { getPage } from "../lib/pages";

const page = getPage("icons");

// All icons together are large, so only this page loads them.
const IconGrid = lazy(() => import("./icon-grid"));

const subscribe = () => () => {};
const spinner = <Spinner className="mx-auto mt-16 text-brand" />;

export function IconsPage() {
  const [query, setQuery] = useState("");
  // The built HTML has a spinner here, because the icons load in the browser.
  const inBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const deferredQuery = useDeferredValue(query);
  return (
    <DocPage page={page}>
      <label className="flex h-11 max-w-md items-center gap-3 rounded-lg border border-line bg-panel px-3.5 text-quiet outline-2 outline-transparent focus-within:outline-brand">
        <SearchIcon size={18} />
        <span className="sr-only">Search icons</span>
        <input
          type="search"
          placeholder="Search icons"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-full min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-quiet"
        />
      </label>
      {inBrowser ? (
        <Suspense fallback={spinner}>
          <IconGrid query={deferredQuery} />
        </Suspense>
      ) : (
        spinner
      )}
    </DocPage>
  );
}
