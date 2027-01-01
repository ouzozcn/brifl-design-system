import { readFile } from "node:fs/promises";

import { codeToHtml, createCssVariablesTheme } from "shiki";
import type { Plugin } from "vite";

const suffix = "?example-code";
const prefix = "\0example-code:";

// The colors are in src/styles.css, so code follows the light and dark themes.
const theme = createCssVariablesTheme({ variablePrefix: "--code-" });

/** `import code from "./button.tsx?example-code"` gives the source and its highlighted HTML. */
export function exampleCode(): Plugin {
  return {
    name: "example-code",
    enforce: "pre",
    async resolveId(source, importer) {
      if (!source.endsWith(suffix)) return null;
      const file = await this.resolve(source.slice(0, -suffix.length), importer);
      // The `.js` ending keeps Vite from treating the source of a stylesheet as styles.
      return file && `${prefix}${file.id}.js`;
    },
    async load(id) {
      if (!id.startsWith(prefix)) return null;
      const file = id.slice(prefix.length, -".js".length);
      this.addWatchFile(file);
      const source = (await readFile(file, "utf8")).trim();
      const html = await codeToHtml(source, { lang: getLanguage(file), theme });
      return `export default ${JSON.stringify({ source, html })}`;
    },
  };
}

function getLanguage(file: string) {
  if (file.endsWith(".css")) return "css";
  if (file.endsWith(".html")) return "html";
  return file.endsWith(".md") ? "md" : "tsx";
}
