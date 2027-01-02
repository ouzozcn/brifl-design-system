"use client";

import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { CaretDownIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ReactElement } from "react";

import { focusRing, foldingPanel } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type CollapsibleProps = WithClassName<BaseCollapsible.Root.Props>;

/** Hides one part of a page behind a button, such as advanced settings. */
export function Collapsible({ className, ...props }: CollapsibleProps): ReactElement {
  return (
    <BaseCollapsible.Root
      data-slot="collapsible"
      {...props}
      className={cn("w-full font-brifl text-sm text-foreground", className)}
    />
  );
}

export type CollapsibleTriggerProps = WithClassName<BaseCollapsible.Trigger.Props>;

/** Opens and closes the content. It is a line of text with an arrow, unless you pass a Button through `render`. */
export function CollapsibleTrigger({ render, className, children, ...props }: CollapsibleTriggerProps): ReactElement {
  if (render) {
    return (
      <BaseCollapsible.Trigger data-slot="collapsible-trigger" {...props} render={render} className={className}>
        {children}
      </BaseCollapsible.Trigger>
    );
  }
  return (
    <BaseCollapsible.Trigger
      data-slot="collapsible-trigger"
      {...props}
      className={cn(
        "group/collapsible inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-sm text-left leading-tight font-medium pointer-coarse:min-h-11",
        "not-data-disabled:hover:text-accent-foreground data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground",
        "transition-colors motion-reduce:transition-none",
        focusRing,
        className,
      )}
    >
      {children}
      <CaretDownIcon
        aria-hidden
        size={16}
        weight="bold"
        className="shrink-0 text-muted-foreground transition-transform group-data-panel-open/collapsible:rotate-180 motion-reduce:transition-none"
      />
    </BaseCollapsible.Trigger>
  );
}

export type CollapsibleContentProps = WithClassName<BaseCollapsible.Panel.Props>;

/** What the button opens. */
export function CollapsibleContent({ className, children, ...props }: CollapsibleContentProps): ReactElement {
  return (
    <BaseCollapsible.Panel
      data-slot="collapsible-content"
      {...props}
      className={cn(foldingPanel, "h-(--collapsible-panel-height)")}
    >
      <div data-slot="collapsible-content-inner" className={cn("pt-3", className)}>
        {children}
      </div>
    </BaseCollapsible.Panel>
  );
}
