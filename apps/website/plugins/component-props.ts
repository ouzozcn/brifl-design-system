import { glob, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { builtinResolvers, parse } from "react-docgen";
import type { Plugin } from "vite";

const id = "virtual:component-props";
const components = fileURLToPath(new URL("../../../packages/react/src/components/", import.meta.url));

/** Reads each component's comment and the props that brifl UI adds from the library's source. */
export function componentProps(): Plugin {
  return {
    name: "component-props",
    resolveId: (source) => (source === id ? `\0${id}` : null),
    async load(resolved) {
      if (resolved !== `\0${id}`) return null;
      const result: Record<string, object> = {};
      for await (const file of glob("*/*.tsx", { cwd: components })) {
        if (file.endsWith(".stories.tsx")) continue;
        const filename = components + file;
        this.addWatchFile(filename);
        const docs = parse(await readFile(filename, "utf8"), {
          filename,
          resolver: new builtinResolvers.FindExportedDefinitionsResolver({ limit: 0 }),
          babelOptions: { babelrc: false, configFile: false },
        });
        for (const { displayName, description = "", props = {} } of docs) {
          if (!displayName) continue;
          result[displayName] = {
            description,
            props: Object.entries(props)
              // Props without a type only change a default of the element underneath.
              .filter(([name, prop]) => name !== "className" && prop.tsType)
              .map(([name, prop]) => ({
                name,
                type: formatType(
                  prop.tsType && "raw" in prop.tsType && prop.tsType.raw ? prop.tsType.raw : prop.tsType!.name,
                ),
                required: prop.required ?? false,
                defaultValue: getPlainValue(prop.defaultValue?.value),
                description: prop.description ?? "",
              })),
          };
        }
      }
      return `export default ${JSON.stringify(result)}`;
    },
  };
}

function formatType(type: string) {
  return type.replaceAll(/\s*\n\s*/g, " ").replace(/^\| /, "");
}

function getPlainValue(value: unknown) {
  return typeof value === "string" && /^("|\d|true|false)/.test(value) ? value : undefined;
}
