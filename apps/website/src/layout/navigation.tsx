import { InputGroup, InputGroupAddon, InputGroupInput } from "@brifl/react";
import { SearchIcon } from "@brifl/icons";
import { useState } from "react";
import { NavLink } from "react-router";

import { components, foundations, type PlainPage } from "../lib/pages";

export function Navigation() {
  const [query, setQuery] = useState("");
  const matches = ({ title }: PlainPage) => title.toLowerCase().includes(query.trim().toLowerCase());
  const groups = [
    { title: "Foundations", pages: foundations.filter(matches) },
    { title: "Components", pages: components.filter(matches) },
  ].filter(({ pages }) => pages.length > 0);

  return (
    <nav aria-label="Pages" className="flex flex-col gap-6">
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput
          type="search"
          aria-label="Find a page"
          placeholder="Find a page"
          value={query}
          onValueChange={setQuery}
        />
      </InputGroup>
      {groups.map(({ title, pages }) => (
        <section key={title}>
          <h2 className="mb-2 text-sm text-muted-foreground">{title}</h2>
          <ul>
            {pages.map((page) => (
              <li key={page.slug}>
                <NavLink
                  to={`/${page.slug}`}
                  end
                  className="block rounded-sm py-2 outline-2 outline-transparent hover:text-primary focus-visible:outline-ring aria-[current=page]:text-info-strong"
                >
                  {page.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p role="status" className="text-sm text-muted-foreground empty:hidden">
        {groups.length === 0 && "No pages found."}
      </p>
    </nav>
  );
}
