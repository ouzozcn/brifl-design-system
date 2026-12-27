import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";

import { App } from "./app";
import { getTitle } from "./layout/layout";
import { allExamples, getPreviewPath } from "./lib/examples";
import { getLlmsIndex, getMarkdown } from "./lib/markdown";
import { allPages, components, home } from "./lib/pages";

export const pages = [
  ...allPages.map(({ slug, title, description }) => ({
    file: slug ? `${slug}/index.html` : "index.html",
    path: `/${slug}`,
    title: getTitle(title),
    description: description.replaceAll("`", ""),
  })),
  ...allExamples.map(({ page, file, title }) => {
    const path = getPreviewPath(page, file);
    // The same example is on the component's page, which is the one to find in a search engine.
    return { file: `${path.slice(1)}/index.html`, path, title: getTitle(title), description: "", hidden: true };
  }),
  { file: "404.html", path: "/404", title: getTitle("Page not found"), description: "" },
];

export const files = {
  "llms.txt": getLlmsIndex(home.description),
  ...Object.fromEntries(components.map((page) => [`${page.slug}.md`, getMarkdown(page)])),
};

export function render(path: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
