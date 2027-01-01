import { useEffect, useRef } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigationType } from "react-router";

import { allPages, home } from "../lib/pages";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { Search } from "./search";
import { ThemeButton } from "./theme-button";

const links = [
  { to: "/installation", title: "Docs" },
  { to: "/components", title: "Components" },
  { to: "/icons", title: "Icons" },
];

export function Layout() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const page = allPages.find(({ slug }) => slug === pathname.replaceAll("/", ""));
    document.title = getTitle(page?.title);
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;

    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    } else if (changedPage) {
      // The browser restores the scroll position itself on back and forward.
      if (navigationType !== "POP") window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
    }
    // `key` changes when the same heading link is selected again.
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [pathname, hash, key, navigationType]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
        className="sr-only z-30 rounded-md bg-ink px-4 py-2 text-sm text-page focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-20 border-b border-line bg-page">
        <div className="mx-auto flex h-14 max-w-360 items-center gap-6 px-4 lg:px-8">
          <Link to="/" aria-label="brifl UI, home" className="focusable rounded-sm">
            <Logo />
          </Link>
          <nav aria-label="Main" className="flex items-center gap-1 max-md:hidden">
            {links.map(({ to, title }) => (
              <NavLink
                key={to}
                to={to}
                className="focusable rounded-md px-3 py-1.5 text-sm text-quiet transition-colors hover:text-ink aria-[current=page]:text-ink"
              >
                {title}
              </NavLink>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <Search />
            <ThemeButton />
            <MobileMenu />
          </div>
        </div>
      </header>
      <main ref={main} id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <p className="mx-auto max-w-360 px-4 py-8 text-sm text-quiet lg:px-8">
          Designed by Oğuzhan Özcan. Built on Base UI and Tailwind CSS, with icons from Phosphor.
        </p>
      </footer>
    </div>
  );
}

export function getTitle(title?: string) {
  return title && title !== home.title ? `${title} · ${home.title}` : home.title;
}
