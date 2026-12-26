"use client";

import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

export interface ChoiceFieldProps extends ComponentProps<"label"> {
  /** Use `render={<div />}` when it also holds a control of its own, such as InlineEdit. */
  render?: useRender.RenderProp;
}

/** Draws the box of a text field around a Checkbox or Radio and its text. The whole box is clickable. */
export function ChoiceField({ render, className, ...props }: ChoiceFieldProps): ReactElement {
  const element = useRender({
    defaultTagName: "label",
    render,
    props: {
      "data-slot": "choice-field",
      ...props,
      className: cn(
        "flex min-h-12 w-full items-center gap-2 rounded-md border border-input bg-background px-[11px] py-2 font-brifl text-base leading-tight text-foreground",
        "transition-colors motion-reduce:transition-none [label&]:cursor-pointer",
        "[label&]:not-has-data-disabled:hover:bg-accent",
        "has-data-checked:border-primary",
        "has-data-disabled:cursor-not-allowed! has-data-disabled:border-border has-data-disabled:bg-disabled has-data-disabled:text-muted-foreground",
        className,
      ),
    } as Record<string, unknown>,
  });
  // The website finds components by the JSX that they return.
  return <>{element}</>;
}
