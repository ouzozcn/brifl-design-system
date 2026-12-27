import type { ComponentType } from "react";

import { components, type ComponentPage } from "./pages";

const previews = import.meta.glob<ComponentType>(["../examples/*/*.tsx", "!../examples/*/usage.tsx"], {
  eager: true,
  import: "default",
});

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
