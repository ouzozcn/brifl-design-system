import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";

import { App } from "./app";
import { getSiteFiles } from "./lib/docs";
import { allExamples, getPreviewPath } from "./lib/examples";
import { allPages } from "./lib/pages";
import {
  getCanonicalUrl,
  getPlainDescription,
  getSearchEngineFiles,
  getStructuredData,
  previewImage,
} from "./lib/search-engines";
import { getPageTitle, getTitle } from "./lib/titles";

export const pages = [
  ...allPages.map((page) => ({
    file: page.slug ? `${page.slug}/index.html` : "index.html",
    path: `/${page.slug}`,
    title: getPageTitle(page),
    description: getPlainDescription(page),
    canonical: getCanonicalUrl(page),
    structuredData: getStructuredData(page),
  })),
  ...allExamples.map(({ page, file, title }) => {
    const path = getPreviewPath(page, file);
    // The same example is on the component's page, which is the one to find in a search engine.
    return { file: `${path.slice(1)}/index.html`, path, title: getTitle(title), description: "", hidden: true };
  }),
  { file: "404.html", path: "/404", title: getTitle("Page not found"), description: "" },
];

export const files = { ...getSiteFiles(), ...getSearchEngineFiles() };

/** What apps show when people share a link to the website. */
export { previewImage };

export function render(path: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
