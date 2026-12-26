import { Link } from "react-router";

import { DocPage, Heading, Text } from "../layout/doc-page";
import { getPreview } from "../lib/examples";
import { components, gallery, planned } from "../lib/pages";

export function GalleryPage() {
  return (
    <DocPage page={gallery}>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-x-6 gap-y-8">
        {components.map((page) => {
          const Demo = getPreview(page, "demo");
          return (
            <li key={page.slug} className="group relative">
              {/* A picture of the component. The link under it covers the whole tile. */}
              <div
                inert
                className="canvas flex h-52 items-center justify-center overflow-hidden rounded-xl border border-line transition-colors group-hover:border-quiet"
              >
                <div className="flex w-[125%] shrink-0 scale-75 justify-center">
                  <Demo />
                </div>
              </div>
              <h2 className="mt-3 font-medium">
                <Link
                  to={`/${page.slug}`}
                  className="outline-2 outline-transparent after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand"
                >
                  {page.title}
                </Link>
              </h2>
            </li>
          );
        })}
      </ul>
      <Heading>Planned</Heading>
      <Text>Designed, but not built yet.</Text>
      <ul className="flex max-w-3xl flex-wrap gap-2">
        {planned.map((name) => (
          <li key={name} className="rounded-md border border-line px-2.5 py-1 text-sm text-quiet">
            {name}
          </li>
        ))}
      </ul>
    </DocPage>
  );
}
