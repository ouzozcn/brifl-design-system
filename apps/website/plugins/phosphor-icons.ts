import { readdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

import { icons } from "@phosphor-icons/core";
import type { Plugin } from "vite";

const prefix = "virtual:phosphor-icons/";
const assets = join(dirname(createRequire(import.meta.url).resolve("@phosphor-icons/core")), "../assets");

/**
 * The data of the icon search. `virtual:phosphor-icons/names` lists the icons with their search words, and
 * `virtual:phosphor-icons/<weight>` has the drawings of one weight in the same order, so a visitor only loads the
 * weights they look at.
 */
export function phosphorIcons(): Plugin {
  return {
    name: "phosphor-icons",
    resolveId: (source) => (source.startsWith(prefix) ? `\0${source}` : null),
    async load(id) {
      if (!id.startsWith(`\0${prefix}`)) return null;
      const part = id.slice(prefix.length + 1);
      if (part === "names") {
        const names = icons.map(({ name, pascal_name, tags }) => ({
          name: `${pascal_name}Icon`,
          words: [name.replaceAll("-", " "), ...tags.filter((tag) => !tag.startsWith("*"))].join(" ").toLowerCase(),
        }));
        return `export default ${JSON.stringify(names)}`;
      }
      if (!(await readdir(assets)).includes(part)) throw new Error(`Phosphor has no weight "${part}"`);
      const ending = part === "regular" ? "" : `-${part}`;
      const drawings = await Promise.all(
        icons.map(async ({ name }) => {
          const svg = await readFile(join(assets, part, `${name}${ending}.svg`), "utf8");
          return svg.replace(/^<svg[^>]*>|<\/svg>\s*$/g, "");
        }),
      );
      return `export default ${JSON.stringify(drawings)}`;
    },
  };
}
