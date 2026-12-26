import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";

import { App } from "./app";
import { getTitle } from "./layout/layout";
import { getLlmsIndex, getMarkdown } from "./lib/markdown";
import { allPages, components, home } from "./lib/pages";

export const pages = [
  ...allPages.map(({ slug, title, description }) => ({
    file: slug ? `${slug}/index.html` : "index.html",
    path: `/${slug}`,
    title: getTitle(title),
    description: description.replaceAll("`", ""),
  })),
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
