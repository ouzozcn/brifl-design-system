import { CloseIcon, HamburgerButtonIcon } from "@brifl/icons";
import { IconButton } from "@brifl/react";
import { useEffect, useRef, useState } from "react";
import { Link, Outlet, useLocation } from "react-router";

import { allPages } from "../lib/pages";
import { Logo } from "./logo";
import { Navigation } from "./navigation";

export function Layout() {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const page = allPages.find(({ slug }) => slug === pathname.replaceAll("/", ""));
    document.title = getTitle(page?.title);
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    setMenuOpen(false);
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          main.current?.focus();
        }}
        className="sr-only z-20 rounded-md bg-primary p-4 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-10 flex h-20 shrink-0 items-center justify-between border-b border-border bg-background px-4 md:h-25.5 md:px-9">
        <Link
          to="/"
          aria-label="brifl, overview"
          className="rounded-sm outline-2 outline-offset-4 outline-transparent focus-visible:outline-ring"
        >
          <Logo />
        </Link>
        <IconButton
          variant="text"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
        >
          {menuOpen ? <CloseIcon /> : <HamburgerButtonIcon />}
        </IconButton>
      </header>
      <div className="flex flex-1 max-md:flex-col">
        <div
          id="menu"
          className={`shrink-0 border-border p-4 max-md:border-b md:sticky md:top-25.5 md:block md:h-[calc(100dvh-6.375rem)] md:w-66 md:overflow-y-auto md:border-r md:px-9 md:py-8 ${menuOpen ? "" : "max-md:hidden"}`}
        >
          <Navigation />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <main
            ref={main}
            id="main"
            tabIndex={-1}
            className="flex w-full max-w-270 flex-1 flex-col gap-12 px-4 py-8 outline-none md:px-9"
          >
            <Outlet />
          </main>
          <footer className="bg-muted px-4 py-5 text-center text-sm text-muted-foreground">
            Made with <span className="text-destructive-strong">♥</span> by Oğuzhan Özcan.
          </footer>
        </div>
      </div>
    </div>
  );
}

export function getTitle(title?: string) {
  return title && title !== "Overview" ? `${title} · brifl design system` : "brifl design system";
}
