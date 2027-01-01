import { Link } from "react-router";

import { linkStyle } from "../layout/rich-text";
import { quietSiteButton, siteButton } from "../layout/site-button";
import { components } from "../lib/pages";
import { Showcase } from "./showcase";

const facts = [
  {
    title: "Works for everyone",
    text: "Components work from the keyboard, and every one goes through automated accessibility checks.",
    to: "/button",
    link: "See Button",
  },
  {
    title: "Tailwind is optional",
    text: "Use your own Tailwind CSS setup, or import one ready-made stylesheet.",
    to: "/installation",
    link: "Install brifl UI",
  },
  {
    title: "Yours to theme",
    text: "Colors are CSS variables. Change them for the whole app or for one part of it.",
    to: "/theming",
    link: "Change the theme",
  },
  {
    title: "Icons included",
    text: "Over 1,500 Phosphor icons in six weights, from thin to filled and two-tone.",
    to: "/icons",
    link: "Find an icon",
  },
  {
    title: "Ready for AI assistants",
    text: "Claude, Codex and Gemini can read every page as plain text, and learn the rules from one skill.",
    to: "/ai",
    link: "Set up your assistant",
  },
];

export function HomePage() {
  return (
    <div className="mx-auto w-full max-w-360 px-4 lg:px-8">
      <div className="flex flex-col items-start pt-16 pb-12 md:pt-24 md:pb-16">
        <h1 className="max-w-3xl font-brifl text-4xl leading-[1.1] font-semibold tracking-tight text-balance md:text-6xl">
          brifl UI, a design system built for React
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-quiet">
          {components.length} accessible components with a friendly look, on top of Base UI and Tailwind CSS.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/installation" className={siteButton}>
            Get started
          </Link>
          <Link to="/components" className={quietSiteButton}>
            Browse components
          </Link>
        </div>
      </div>
      <Showcase />
      <ul className="grid gap-x-8 gap-y-10 py-16 sm:grid-cols-2 md:py-24 lg:grid-cols-3 xl:grid-cols-5">
        {facts.map(({ title, text, to, link }) => (
          <li key={title}>
            <h2 className="font-medium">{title}</h2>
            <p className="mt-2 mb-3 text-sm leading-relaxed text-pretty text-quiet">{text}</p>
            <Link to={to} className={`${linkStyle} text-sm`}>
              {link}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
