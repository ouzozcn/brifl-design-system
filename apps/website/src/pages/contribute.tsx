import { ArrowUpRightIcon } from "@phosphor-icons/react";
import { useState } from "react";

import { Face, type Mood } from "../layout/face";
import { repositoryUrl } from "../lib/site";

export const heading = "font-brifl text-3xl leading-tight font-semibold tracking-tight text-balance md:text-4xl";

const ways = [
  {
    title: "Report what is wrong",
    text: "A bug, a confusing page, or a component that your keyboard or screen reader can't use.",
    link: "Open an issue",
    href: `${repositoryUrl}/issues/new`,
  },
  {
    title: "Suggest what is missing",
    text: "A component, a variant or an example that you looked for and did not find.",
    link: "Start a discussion",
    href: `${repositoryUrl}/discussions`,
  },
  {
    title: "Build it with us",
    text: "Fix a typo or add a component. The guide takes you from a branch to a pull request.",
    link: "Read the guide",
    href: `${repositoryUrl}/blob/main/CONTRIBUTING.md`,
  },
];

const crowd: { color: string; mood: Mood }[] = [
  { color: "bg-brifl-secondary-9 text-brifl-ink", mood: 5 },
  { color: "bg-brifl-secondary-6 text-brifl-ink", mood: 4 },
  { color: "bg-brifl-secondary-2 text-white", mood: 5 },
  { color: "bg-brifl-secondary-4 text-brifl-ink", mood: 4 },
  { color: "bg-brifl-secondary-5 text-brifl-ink", mood: 5 },
];

/** Invites people to work on brifl UI. The empty place in the crowd gets a face while they look at a way to help. */
export function Contribute() {
  const [joins, setJoins] = useState(false);
  return (
    <section
      aria-labelledby="contribute"
      className="mt-20 overflow-x-clip rounded-3xl bg-brifl-secondary-10 px-5 py-10 text-brifl-ink sm:px-10 md:mt-28 md:py-14"
    >
      <div className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-2">
        <div>
          <h2 id="contribute" className={heading}>
            There is a place for you here
          </h2>
          <p className="mt-4 max-w-prose text-lg text-pretty">
            brifl UI is open source and still young, so one good idea or fix makes a real difference. You don't have to
            write code to help.
          </p>
        </div>
        <div aria-hidden data-scroll="crowd" className="flex justify-center -space-x-2 sm:-space-x-3 lg:justify-end">
          {/* Each face has a box of its own, because the box rolls in and the face jumps. */}
          {crowd.map(({ color, mood }, index) => (
            <div key={index}>
              <span
                style={{ transitionDelay: `${(crowd.length - index) * 40}ms` }}
                className={`${seat} ${color} ${joins ? "-translate-y-2" : ""}`}
              >
                <Face mood={joins ? 5 : mood} className={face} />
              </span>
            </div>
          ))}
          <div>
            <span className={`${seat} relative bg-brifl-secondary-10 ${joins ? "-translate-y-2" : ""}`}>
              <span className="absolute inset-0 flex items-center justify-center rounded-full border-2 border-dashed border-brifl-ink font-brifl text-sm font-medium sm:text-lg">
                You
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-center rounded-full bg-brifl-ink text-white transition-[scale] duration-500 ease-spring motion-reduce:transition-none ${joins ? "scale-100" : "scale-0"}`}
              >
                <Face className={face} />
              </span>
            </span>
          </div>
        </div>
      </div>
      <ul className="mt-12 grid gap-4 md:grid-cols-3">
        {ways.map(({ title, text, link, href }) => (
          <li key={title}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              onPointerEnter={() => setJoins(true)}
              onPointerLeave={() => setJoins(false)}
              onFocus={() => setJoins(true)}
              onBlur={() => setJoins(false)}
              className="group flex h-full flex-col rounded-2xl bg-white/45 p-5 outline-2 outline-offset-2 outline-transparent transition-colors hover:bg-white/80 focus-visible:outline-brifl-ink"
            >
              <span className="font-brifl text-lg leading-tight font-semibold">{title}</span>
              <span className="mt-2 mb-5 text-pretty">{text}</span>
              <span className="mt-auto flex items-center gap-1.5 font-medium underline decoration-brifl-ink/40 underline-offset-4 group-hover:decoration-brifl-ink">
                {link}
                <ArrowUpRightIcon
                  aria-hidden
                  weight="bold"
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

const seat =
  "flex size-15 shrink-0 items-center justify-center rounded-full ring-4 ring-brifl-secondary-10 transition-transform duration-500 ease-spring motion-reduce:transition-none sm:size-24";
const face = "h-3/5 w-auto";
