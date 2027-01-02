import type { ReactNode } from "react";
import { Link } from "react-router";

import { repositoryUrl } from "../lib/site";
import { BaseUiMark, ClaudeMark, O10nLogo, ReactMark, TailwindMark } from "./credit-logos";
import { Logo } from "./logo";

/** Tells the other website that the visitor came from the footer of this one. */
function withUtm(address: string) {
  const url = new URL(address);
  url.searchParams.set("utm_source", "briflui.dev");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "footer");
  return url.href;
}

function Credit({ href, name, logo }: { href: string; name?: string; logo: ReactNode }) {
  return (
    <a
      href={withUtm(href)}
      className="focusable inline-flex items-center gap-1.5 rounded-xs font-medium whitespace-nowrap text-ink decoration-quiet/50 underline-offset-4 hover:underline"
    >
      {name}
      {logo}
    </a>
  );
}

export function Footer({ links }: { links: { to: string; title: string }[] }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-360 flex-wrap items-end justify-between gap-x-10 gap-y-6 px-4 py-10 text-sm text-quiet lg:px-8">
        <div className="flex flex-col items-start gap-5">
          <Link to="/" aria-label="brifl UI, home" className="group/logo focusable rounded-sm">
            <Logo />
          </Link>
          <p className="leading-7">
            Designed by <Credit href="https://o10n.design" logo={<O10nLogo />} />, developed by{" "}
            <Credit href="https://claude.com" name="Claude" logo={<ClaudeMark />} /> with{" "}
            <Credit href="https://base-ui.com" name="Base UI" logo={<BaseUiMark />} /> and{" "}
            <Credit href="https://tailwindcss.com" name="Tailwind CSS" logo={<TailwindMark />} /> for{" "}
            <Credit href="https://react.dev" name="React" logo={<ReactMark />} />.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 leading-7">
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
  );
}

const footerLink = "focusable rounded-xs transition-colors hover:text-ink";
