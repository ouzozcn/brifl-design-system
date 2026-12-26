import { use } from "react";
import icons from "virtual:phosphor-icons/names";

import { useCopy } from "../lib/copy";

const drawings = {
  thin: () => import("virtual:phosphor-icons/thin"),
  light: () => import("virtual:phosphor-icons/light"),
  regular: () => import("virtual:phosphor-icons/regular"),
  bold: () => import("virtual:phosphor-icons/bold"),
  fill: () => import("virtual:phosphor-icons/fill"),
  duotone: () => import("virtual:phosphor-icons/duotone"),
};

export type Weight = keyof typeof drawings;

const loading = new Map<Weight, Promise<string[]>>();

function load(weight: Weight) {
  let promise = loading.get(weight);
  if (!promise) {
    promise = drawings[weight]().then((module) => module.default);
    loading.set(weight, promise);
  }
  return promise;
}

export default function IconGrid({ query, weight }: { query: string; weight: Weight }) {
  const bodies = use(load(weight));
  const [copied, copy] = useCopy();
  const words = query.toLowerCase().split(/\s+/);
  const found = icons
    .map((icon, index) => ({ ...icon, body: bodies[index]! }))
    .filter((icon) => words.every((word) => icon.words.includes(word) || icon.name.toLowerCase().includes(word)));
  return (
    <>
      <p role="status" className="mt-4 mb-4 text-sm text-quiet">
        {copied ? "Import copied" : `${found.length.toLocaleString("en")} icons`}
      </p>
      <ul className="grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2">
        {found.map(({ name, body }) => {
          const code = `import { ${name} } from "@phosphor-icons/react";`;
          return (
            // The browser skips drawing the rows that are out of view.
            <li key={name} className="[contain-intrinsic-size:auto_6.5rem] [content-visibility:auto]">
              <button
                type="button"
                onClick={() => copy(code)}
                className="focusable flex size-full cursor-pointer flex-col items-center gap-3 rounded-xl px-2 py-5 text-xs text-quiet -outline-offset-2 transition-colors hover:bg-panel hover:text-ink"
              >
                <svg
                  viewBox="0 0 256 256"
                  width={28}
                  height={28}
                  fill="currentColor"
                  aria-hidden
                  className="text-ink"
                  dangerouslySetInnerHTML={{ __html: body }}
                />
                <span className="[overflow-wrap:anywhere]">
                  {copied === code ? "Copied" : name.replace(/Icon$/, "")}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
