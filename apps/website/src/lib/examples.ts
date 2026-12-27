import type { ComponentType } from "react";

import { components, type ComponentPage } from "./pages";

export interface Code {
  source: string;
  html: string;
}

const previews = import.meta.glob<ComponentType>(["../examples/*/*.tsx", "!../examples/*/usage.tsx"], {
  eager: true,
  import: "default",
});
const codes = import.meta.glob<Code>("../examples/*/*.tsx", {
  eager: true,
  import: "default",
  query: "?example-code",
});

export function getCode({ slug }: ComponentPage, file: string) {
  const code = codes[`../examples/${slug}/${file}.tsx`];
  if (!code) throw new Error(`No file src/examples/${slug}/${file}.tsx`);
  return code;
}

/** The page that shows only this example. */
export function getPreviewPath({ slug }: ComponentPage, file: string) {
  return `/preview/${slug}/${file}`;
}

/** Every live example, with the demo of each component first. */
export const allExamples = components.flatMap((page) => [
  { page, file: "demo", title: page.title },
  ...page.examples.map(({ file, title }) => ({ page, file, title: `${page.title}: ${title}` })),
]);

export function getPreview({ slug }: ComponentPage, file: string) {
  const preview = previews[`../examples/${slug}/${file}.tsx`];
  if (!preview) throw new Error(`No example in src/examples/${slug}/${file}.tsx`);
  return preview;
}
