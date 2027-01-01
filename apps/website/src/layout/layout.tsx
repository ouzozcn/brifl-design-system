import { useEffect, useRef } from "react";
import { Link, Outlet, useLocation, useNavigationType } from "react-router";

import { allPages, components, gallery, home } from "../lib/pages";
import { repositoryUrl } from "../lib/site";
import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { Search } from "./search";
import { StarButton } from "./star-button";
import { ThemeButton } from "./theme-button";

const links = [
  { to: "/installation", title: "Docs" },
  { to: "/components", title: "Components" },
  { to: "/icons", title: "Icons" },
  { to: "/ai", title: "AI" },
];

/** The link in the header whose part of the website has this page. */
function getSection(slug: string) {
  if (!allPages.some((page) => page.slug === slug) || slug === home.slug) return undefined;
  if (slug === "icons" || slug === "ai") return `/${slug}`;
  return slug === gallery.slug || components.some((page) => page.slug === slug) ? "/components" : "/installation";
}

export function Layout() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const slug = pathname.replaceAll("/", "");
  const section = getSection(slug);
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    const page = allPages.find((item) => item.slug === pathname.replaceAll("/", ""));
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
      <header
        className={`sticky top-0 z-20 border-b bg-page/85 backdrop-blur-lg ${slug ? "border-line" : "border-transparent"}`}
      >
        <div className="mx-auto flex h-16 max-w-360 items-center gap-2 px-4 sm:gap-4 lg:gap-6 lg:px-8">
          <Link to="/" aria-label="brifl UI, home" className="focusable rounded-sm">
            <Logo />
          </Link>
          <nav aria-label="Main" className="flex items-center gap-0.5 max-md:hidden">
            {links.map(({ to, title }) => (
              <Link
                key={to}
                to={to}
                aria-current={to === `/${slug}` ? "page" : to === section ? "true" : undefined}
                className="focusable rounded-lg px-3 py-1.5 text-sm font-medium text-quiet transition-colors hover:text-ink aria-current:bg-panel aria-current:text-ink"
              >
                {title}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-0.5 sm:gap-1">
            <Search />
            <StarButton />
            <ThemeButton />
            <MobileMenu />
          </div>
        </div>
      </header>
      <main ref={main} id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-360 flex-wrap items-center justify-between gap-x-10 gap-y-5 px-4 py-10 text-sm text-quiet lg:px-8">
          <p>Designed by Oğuzhan Özcan. Built on Base UI and Tailwind CSS, with icons from Phosphor.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {links.map(({ to, title }) => (
              <li key={to}>
                <Link to={to} className={footerLink}>
                  {title}
                </Link>
              </li>
            ))}
            <li>
              <a href={repositoryUrl} className={footerLink}>
                GitHub
              </a>
            </li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

const footerLink = "focusable rounded-xs transition-colors hover:text-ink";

export function getTitle(title?: string) {
  return title && title !== home.title ? `${title} · ${home.title}` : home.title;
}
