// Turns the icon names used in the brifl Figma file (icons.json) into one React component each.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const iconPark = require("@iconify-json/icon-park-outline/icons.json");
const root = new URL("..", import.meta.url);
const names = JSON.parse(await readFile(new URL("icons.json", root), "utf8"));

const pascal = (name) => name.replace(/(^|-)(\w)/g, (_, __, letter) => letter.toUpperCase());

const missing = names.filter((name) => !iconPark.icons[name]);
if (missing.length > 0) {
  throw new Error(`Not in IconPark: ${missing.join(", ")}`);
}

const src = new URL("src/", root);
await rm(src, { recursive: true, force: true });
await mkdir(new URL("icons/", src), { recursive: true });

await writeFile(
  new URL("create-icon.ts", src),
  `import { createElement, forwardRef } from "react";
import type { ForwardRefExoticComponent, RefAttributes, SVGProps } from "react";

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, "ref"> {
  /** Width and height. Defaults to the surrounding font size. */
  size?: number | string;
}

export type Icon = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;

export function createIcon(name: string, body: string): Icon {
  const Component = forwardRef<SVGSVGElement, IconProps>(({ size = "1em", ...props }, ref) => {
    const labelled = props["aria-label"] != null || props["aria-labelledby"] != null;
    return createElement("svg", {
      ref,
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 48 48",
      width: size,
      height: size,
      ...(labelled ? { role: "img" } : { "aria-hidden": true }),
      ...props,
      dangerouslySetInnerHTML: { __html: body },
    });
  });
  Component.displayName = name;
  return Component;
}
`,
);

const exports = [`export { type Icon, type IconProps } from "./create-icon";`];
for (const name of names) {
  const component = `${pascal(name)}Icon`;
  const body = JSON.stringify(iconPark.icons[name].body);
  await writeFile(
    new URL(`icons/${name}.ts`, src),
    `import { createIcon, type Icon } from "../create-icon";

export const ${component}: Icon = /* @__PURE__ */ createIcon("${component}", ${body});
`,
  );
  exports.push(`export { ${component} } from "./icons/${name}";`);
}
await writeFile(new URL("index.ts", src), `${exports.join("\n")}\n`);
console.log(`Generated ${names.length} icons`);
