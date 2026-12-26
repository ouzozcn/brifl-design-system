import { useEffect, useState } from "react";
import { Link } from "react-router";

import { getId } from "../lib/pages";

export interface TocItem {
  title: string;
  /** A heading under the one before it. */
  nested?: boolean;
}

export function TableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const update = () => {
      const headings = items.map(({ title }) => document.getElementById(getId(title))).filter((node) => node !== null);
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      const current = atEnd
        ? headings.at(-1)
        : headings.findLast((heading) => heading.getBoundingClientRect().top < 140);
      setActive(current?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-14 ml-8 h-[calc(100dvh-3.5rem)] w-48 shrink-0 overflow-y-auto overscroll-contain py-10 max-xl:hidden"
    >
      <h2 className="mb-2 text-xs font-medium text-quiet">On this page</h2>
      <ul>
        {items.map(({ title, nested }) => (
          <li key={title}>
            <Link
              to={{ hash: getId(title) }}
              aria-current={active === getId(title) || undefined}
              className={`focusable block rounded-sm py-1 text-sm text-quiet transition-colors hover:text-ink aria-current:text-brand ${nested ? "pl-3" : ""}`}
            >
              {title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
