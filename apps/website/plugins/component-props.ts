import { glob, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { builtinResolvers, parse } from "react-docgen";
import type { Plugin } from "vite";

const id = "virtual:component-props";
const components = fileURLToPath(new URL("../../../packages/react/src/components/", import.meta.url));

/** Reads the props that brifl adds, with their comments, from the library's source. */
export function componentProps(): Plugin {
  return {
    name: "component-props",
    resolveId: (source) => (source === id ? `\0${id}` : null),
    async load(resolved) {
      if (resolved !== `\0${id}`) return null;
      const result: Record<string, object[]> = {};
      for await (const file of glob("*/*.tsx", { cwd: components })) {
        if (file.endsWith(".stories.tsx")) continue;
        const filename = components + file;
        this.addWatchFile(filename);
        const docs = parse(await readFile(filename, "utf8"), {
          filename,
          resolver: new builtinResolvers.FindExportedDefinitionsResolver({ limit: 0 }),
          babelOptions: { babelrc: false, configFile: false },
        });
        for (const { displayName, props } of docs) {
          if (!displayName || !props) continue;
          result[displayName] = Object.entries(props)
            .filter(([name]) => name !== "className")
            .map(([name, prop]) => ({
              name,
              type: prop.tsType && ("raw" in prop.tsType && prop.tsType.raw ? prop.tsType.raw : prop.tsType.name),
              required: prop.required ?? false,
              defaultValue: prop.defaultValue?.value,
              description: prop.description ?? "",
            }));
        }
      }
      return `export default ${JSON.stringify(result)}`;
    },
  };
}
