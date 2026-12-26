import { SearchIcon } from "@brifl/icons";
import { InputGroup, InputGroupAddon, InputGroupInput, Spinner } from "@brifl/react";
import { lazy, Suspense, useDeferredValue, useState, useSyncExternalStore } from "react";

import { PageHeader } from "../layout/page-parts";
import { foundations } from "../lib/pages";

const page = foundations[3]!;

// All icons together are large, so only this page loads them.
const IconGrid = lazy(() => import("./icon-grid"));

const subscribe = () => () => {};
const spinner = <Spinner className="self-center" />;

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
    <>
      <PageHeader title={page.title} description={page.description} />
      <InputGroup className="max-w-md">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          aria-label="Search icons"
          placeholder="Search icons"
          value={query}
          onValueChange={setQuery}
        />
      </InputGroup>
      {inBrowser ? (
        <Suspense fallback={spinner}>
          <IconGrid query={deferredQuery} />
        </Suspense>
      ) : (
        spinner
      )}
    </>
  );
}
