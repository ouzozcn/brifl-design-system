"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "cn";
import type { ReactElement } from "react";

import { focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type TabsProps = WithClassName<BaseTabs.Root.Props>;

/** Organizes content within one page. To move between pages, use links. */
export function Tabs({ className, ...props }: TabsProps): ReactElement {
  return (
    <BaseTabs.Root
      data-slot="tabs"
      {...props}
      className={cn("flex min-w-0 flex-col gap-4 font-brifl sm:data-[orientation=vertical]:flex-row", className)}
    />
  );
}

export type TabsListProps = WithClassName<BaseTabs.List.Props>;

/** Holds the tabs. It scrolls sideways when they do not fit. Name it with `aria-label`. */
export function TabsList({ className, ...props }: TabsListProps): ReactElement {
  return (
    <BaseTabs.List
      data-slot="tabs-list"
      {...props}
      className={cn(
        "flex w-fit max-w-full shrink-0 gap-1 overflow-x-auto rounded-lg bg-muted p-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:overflow-visible max-sm:data-[orientation=vertical]:w-full",
        className,
      )}
    />
  );
}

export type TabProps = WithClassName<BaseTabs.Tab.Props>;

export function Tab({ className, ...props }: TabProps): ReactElement {
  return (
    <BaseTabs.Tab
      data-slot="tab"
      {...props}
      className={cn(
        "flex h-8 shrink-0 cursor-pointer pointer-coarse:h-10 items-center gap-2 rounded-md border border-transparent px-[11px] text-sm font-medium leading-tight whitespace-nowrap text-muted-foreground select-none",
        "transition-colors motion-reduce:transition-none",
        "not-data-disabled:not-data-active:hover:text-foreground",
        "data-active:border-input data-active:bg-background data-active:text-accent-foreground data-active:shadow-raised",
        "data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground",
        "[&_svg]:size-4 [&_svg]:shrink-0",
        focusRing,
        // The list scrolls, so a ring outside the tab would be cut off.
        "-outline-offset-2",
        "forced-colors:data-active:bg-[Highlight] forced-colors:data-active:text-[HighlightText] forced-colors:data-active:forced-color-adjust-none",
        className,
      )}
    />
  );
}

export type TabPanelProps = WithClassName<BaseTabs.Panel.Props>;

export function TabPanel({ className, ...props }: TabPanelProps): ReactElement {
  return (
    <BaseTabs.Panel
      data-slot="tab-panel"
      {...props}
      className={cn("min-w-0 flex-1 rounded-sm text-sm leading-normal text-foreground", focusRing, className)}
    />
  );
}
