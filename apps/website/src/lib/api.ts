import componentDocs, { type ComponentProp } from "virtual:component-props";

import type { ComponentPage } from "./pages";

export interface PartApi {
  name: string;
  description: string;
  props: ComponentProp[];
}

/** Props that mean the same in every component. Others need a comment in the source. */
const commonProps: Record<string, string> = {
  value: "The current value, when your app keeps it. Use it with `onValueChange`.",
  defaultValue: "The value at the start, when the component keeps it itself.",
  onValueChange: "Called with the new value when people change it.",
  open: "Whether it is open, when your app keeps that. Use it with `onOpenChange`.",
  defaultOpen: "Whether it is open at the start.",
  onOpenChange: "Called when it opens or closes.",
  disabled: "Stops people from using it, and makes it look inactive.",
  required: "People have to fill it in before they can send the form.",
  name: "Identifies the value when a form is sent.",
  id: "Connects it to a label outside a Field, through `htmlFor`.",
  placeholder: "Shown while it is empty. It does not replace a label.",
  "aria-label": "Names it for screen readers, when it has no visible label.",
  "aria-labelledby": "The `id` of a visible text that names it.",
  side: "The side it opens on. It moves to another side when there is no room.",
  align: "Which edge it lines up with on that side.",
};

/** The page's exported components, with the props that brifl UI adds to each. */
export function getApi({ parts, defaults = {} }: ComponentPage): PartApi[] {
  return parts.map((part) => {
    const name = typeof part === "string" ? part : part.name;
    const docs = componentDocs[name];
    const description = typeof part === "string" ? docs?.description : part.description;
    if (!description) throw new Error(`${name} needs a description in src/lib/pages.ts`);
    return {
      name,
      description,
      props: (docs?.props ?? []).map((prop) => {
        const text = prop.description || commonProps[prop.name];
        if (!text) throw new Error(`The prop ${prop.name} of ${name} needs a comment in its source`);
        return { ...prop, description: text, defaultValue: prop.defaultValue ?? defaults[prop.name] };
      }),
    };
  });
}
