import { MagnifyingGlassIcon } from "@phosphor-icons/react";
import { lazy, Suspense, useDeferredValue, useState, useSyncExternalStore } from "react";

import { CodeBlock } from "../layout/code-block";
import { DocPage, Text } from "../layout/doc-page";
import { LoadingFace } from "../layout/face";
import { InlineCode, linkStyle } from "../layout/rich-text";
import { getPage } from "../lib/pages";
// oxlint-disable-next-line import/default -- the snippet has no default export
import icons from "../snippets/icons.tsx?example-code";
import type { Weight } from "./icon-grid";

const page = getPage("icons");

const weights: Weight[] = ["thin", "light", "regular", "bold", "fill", "duotone"];

// All icons together are large, so only this page loads them.
const IconGrid = lazy(() => import("./icon-grid"));

const subscribe = () => () => {};
const loading = (
  <p role="status" className="mt-16">
    <LoadingFace className="mx-auto h-16" />
    <span className="sr-only">Loading</span>
  </p>
);

export function IconsPage() {
  const [query, setQuery] = useState("");
  const [weight, setWeight] = useState<Weight>("regular");
  // The built HTML has the loading face here, because the icons load in the browser.
  const inBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const deferredQuery = useDeferredValue(query);
  // The icons on screen stay until the next weight has loaded.
  const deferredWeight = useDeferredValue(weight);
  return (
    <DocPage page={page}>
      <Text>
        Icons are as large as the text around them, and brifl UI components set the size of the icons inside them. Use{" "}
        <InlineCode>weight</InlineCode> for another style. In React Server Components, import from{" "}
        <InlineCode>@phosphor-icons/react/ssr</InlineCode>. The{" "}
        <a href="https://github.com/phosphor-icons/react" className={linkStyle}>
          Phosphor documentation
        </a>{" "}
        has every option.
      </Text>
      <div className="mb-8 max-w-2xl">
        <CodeBlock title="hearts.tsx" {...icons} />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-11 w-full max-w-md items-center gap-3 rounded-lg border border-line bg-panel px-3.5 text-quiet outline-2 outline-transparent focus-within:outline-brand">
          <MagnifyingGlassIcon size={18} />
          <span className="sr-only">Search icons</span>
          <input
            type="search"
            placeholder="Search icons"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="h-full min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-quiet"
          />
        </label>
        <fieldset className="flex flex-wrap rounded-lg border border-line bg-panel p-1">
          <legend className="sr-only">Weight</legend>
          {weights.map((name) => (
            <label
              key={name}
              className="flex h-8.5 cursor-pointer items-center rounded-md px-3 text-sm text-quiet capitalize outline-2 outline-transparent transition-colors hover:text-ink has-checked:bg-page has-checked:text-ink has-checked:shadow-xs has-focus-visible:outline-brand"
            >
              <input
                type="radio"
                name="weight"
                value={name}
                checked={weight === name}
                onChange={() => setWeight(name)}
                className="sr-only"
              />
              {name}
            </label>
          ))}
        </fieldset>
      </div>
      {inBrowser ? (
        <Suspense fallback={loading}>
          <IconGrid query={deferredQuery} weight={deferredWeight} />
        </Suspense>
      ) : (
        loading
      )}
    </DocPage>
  );
}
