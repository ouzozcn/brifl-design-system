import { NavLink } from "react-router";

import { gallery, sections } from "../lib/pages";

export function PageLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Pages" className="flex flex-col gap-7">
      {sections.map(({ title, pages }) => (
        <section key={title}>
          <h2 className="mb-1.5 px-3 text-xs font-medium text-quiet">{title}</h2>
          <ul>
            {(title === "Components" ? [{ ...gallery, title: "All components" }, ...pages] : pages).map((page) => (
              <li key={page.slug}>
                <NavLink
                  to={`/${page.slug}`}
                  onClick={onNavigate}
                  className="focusable block rounded-md px-3 py-1.5 text-sm text-ink/80 -outline-offset-2 transition-colors hover:bg-panel hover:text-ink aria-[current=page]:bg-panel aria-[current=page]:font-medium aria-[current=page]:text-brand max-lg:py-2.5 max-lg:text-base"
                >
                  {page.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  );
}
