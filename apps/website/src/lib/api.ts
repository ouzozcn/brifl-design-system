import componentDocs, { type ComponentProp } from "virtual:component-props";

import type { ComponentPage } from "./pages";

export interface PartApi {
  name: string;
  description: string;
  props: ComponentProp[];
}

/** The page's exported components, with the props that brifl adds to each. */
export function getApi({ parts, defaults = {} }: ComponentPage): PartApi[] {
  return parts.map((part) => {
    const name = typeof part === "string" ? part : part.name;
    const docs = componentDocs[name];
    const description = typeof part === "string" ? docs?.description : part.description;
    if (!description) throw new Error(`${name} needs a description in src/lib/pages.ts`);
    return {
      name,
      description,
      props: (docs?.props ?? []).map((prop) => ({ ...prop, defaultValue: prop.defaultValue ?? defaults[prop.name] })),
    };
  });
}
