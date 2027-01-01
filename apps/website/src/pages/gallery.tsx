import { Link } from "react-router";

import { DocPage } from "../layout/doc-page";
import { getPreview } from "../lib/examples";
import { aiComponents, blocks, type ComponentPage, gallery, generalComponents } from "../lib/pages";

export function GalleryPage() {
  return (
    <DocPage page={gallery}>
      <Tiles pages={generalComponents} />
      <h2 className="mt-14 mb-6 font-brifl text-2xl font-semibold tracking-tight">For AI products</h2>
      <Tiles pages={aiComponents} headingLevel="h3" />
      <h2 className="mt-14 mb-6 font-brifl text-2xl font-semibold tracking-tight">Blocks</h2>
      <Tiles pages={blocks} headingLevel="h3" />
    </DocPage>
  );
}

function Tiles({ pages, headingLevel: Heading = "h2" }: { pages: ComponentPage[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,17rem),1fr))] gap-x-6 gap-y-8">
      {pages.map((page) => {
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
            <Heading className="mt-3 font-medium">
              <Link
                to={`/${page.slug}`}
                className="outline-2 outline-transparent after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-brand"
              >
                {page.title}
              </Link>
            </Heading>
          </li>
        );
      })}
    </ul>
  );
}
