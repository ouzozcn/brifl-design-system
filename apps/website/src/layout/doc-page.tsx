import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { getId, type PlainPage, sections } from "../lib/pages";
import { isReleased } from "../lib/site";
import { RichText } from "./rich-text";
import { TableOfContents, type TocItem } from "./table-of-contents";

const order = sections.flatMap(({ pages }) => pages);

/** A documentation page: the title, the content, links to the pages around it and the list of its headings. */
export function DocPage({
  page,
  toc,
  wide = false,
  actions,
  children,
}: {
  page: PlainPage;
  /** The page's headings. Pages without them use the full width. */
  toc?: TocItem[];
  /** Leaves more room for examples than a page of text needs. */
  wide?: boolean;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const index = order.findIndex(({ slug }) => slug === page.slug);
  const previous = order[index - 1];
  const next = index < 0 ? undefined : order[index + 1];
  return (
    <>
      <article className={`mx-auto w-full min-w-0 py-8 lg:py-10 ${toc ? (wide ? "max-w-5xl" : "max-w-3xl") : ""}`}>
        <header className="mb-8 flex flex-col gap-3">
          <h1 className="font-brifl text-3xl font-semibold tracking-tight md:text-4xl">{page.title}</h1>
          <p className="max-w-2xl text-lg text-pretty text-quiet">
            <RichText text={page.description} />
          </p>
          {actions && <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2">{actions}</div>}
        </header>
        {children}
        {(previous || next) && (
          <nav aria-label="Previous and next page" className="mt-16 flex justify-between gap-4 border-t border-line pt-6">
            {previous && (
              <Link to={`/${previous.slug}`} rel="prev" className={pagerLink}>
                <ArrowLeftIcon size={16} /> {previous.title}
              </Link>
            )}
            {next && (
              <Link to={`/${next.slug}`} rel="next" className={`${pagerLink} ml-auto`}>
                {next.title} <ArrowRightIcon size={16} />
              </Link>
            )}
          </nav>
        )}
      </article>
      {toc && <TableOfContents items={toc} />}
    </>
  );
}

const pagerLink =
  "focusable flex items-center gap-2 rounded-md text-sm font-medium text-ink transition-colors hover:text-brand";

/** A heading that can be linked to. Its id comes from its text. */
export function Heading({ level = 2, children }: { level?: 2 | 3; children: string }) {
  const Tag = level === 2 ? "h2" : "h3";
  const id = getId(children);
  return (
    <Tag
      id={id}
      tabIndex={-1}
      className={
        level === 2
          ? "mt-14 mb-4 font-brifl text-2xl font-medium tracking-tight outline-none"
          : "mt-10 mb-3 font-brifl text-lg font-medium outline-none"
      }
    >
      <Link to={{ hash: id }} className="focusable group rounded-sm">
        {children}
        <span aria-hidden className="ml-2 text-quiet opacity-0 group-hover:opacity-100">
          #
        </span>
      </Link>
    </Tag>
  );
}

export function Text({ children }: { children: ReactNode }) {
  return <p className="mb-4 max-w-2xl leading-relaxed [figure+&]:mt-6 text-pretty text-quiet">{children}</p>;
}

/** Shows until the first version is on npm. */
export function ReleaseNote({ children }: { children: ReactNode }) {
  if (isReleased) return null;
  return (
    <p className="rounded-xl border border-line bg-panel px-4 py-3 text-sm leading-relaxed">
      <strong className="font-medium">brifl UI is not on npm yet.</strong> <span className="text-quiet">{children}</span>
    </p>
  );
}
