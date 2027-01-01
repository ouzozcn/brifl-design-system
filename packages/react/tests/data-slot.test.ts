import { globSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { expect, it } from "vitest";

const root = fileURLToPath(new URL("../src/", import.meta.url));

/** The source of each opening JSX tag. It skips over the code in braces, which can hold a `>` too. */
function getOpeningTags(source: string) {
  return [...source.matchAll(/(?<!`)<([A-Za-z][\w.]*)(?=\s)/g)].map(({ 1: name = "", index }) => {
    let depth = 0;
    let end = index;
    for (; end < source.length; end += 1) {
      const character = source[end];
      if (character === "{") depth += 1;
      else if (character === "}") depth -= 1;
      else if (character === ">" && depth === 0) break;
    }
    return { name, text: source.slice(index, end), line: source.slice(0, index).split("\n").length };
  });
}

/** Elements that browsers style, parts of Base UI, and anything with a border, padding or margin. */
function needsReset(name: string, text: string) {
  // Props that come in with a spread can bring the slot too.
  if (!/\sclassName=/.test(text)) return /^(button|ul|ol|p|h\d)$/.test(name) && !text.includes("{...");
  if (/^(button|input|textarea|a|ul|ol|p|h\d|table)$/.test(name)) return true;
  // A part that only passes `className` on gets its look from the component in `render`.
  if (name.includes(".")) return !text.includes("className={className}");
  return /^[a-z]/.test(name) && /["\s:](-?[mp][xytblr]?-|border)/.test(text);
}

// styles.css, for apps without Tailwind, only resets elements with a data-slot. Without one, a button has the gray
// box of the browser. With Tailwind, which resets everything, the mistake does not show.
it("gives every element that needs a reset a data-slot", () => {
  const missing = globSync("**/*.tsx", { cwd: root })
    .filter((file) => !file.endsWith(".stories.tsx"))
    .flatMap((file) =>
      getOpeningTags(readFileSync(root + file, "utf8"))
        .filter(({ name, text }) => needsReset(name, text) && !text.includes("data-slot"))
        .map(({ name, line }) => `${file}:${line} <${name}>`),
    );
  expect(missing).toEqual([]);
});
