"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { cn } from "cn";
import type { ReactElement } from "react";

import { toggleButton } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type ToggleGroupProps<Value extends string = string> = WithClassName<BaseToggleGroup.Props<Value>> & {
  /** Lets people press more than one. */
  multiple?: boolean;
};

/** A row of buttons that stay pressed, one at a time unless you set `multiple`. Name it with `aria-label`. */
export function ToggleGroup<Value extends string = string>({
  className,
  ...props
}: ToggleGroupProps<Value>): ReactElement {
  return (
    <BaseToggleGroup
      data-slot="toggle-group"
      {...props}
      className={cn(
        "flex w-fit max-w-full gap-0.5 rounded-lg border border-border-strong bg-secondary p-[3px] data-[orientation=vertical]:flex-col",
        // The bar around it has the box already.
        "in-data-[slot=toolbar]:border-0 in-data-[slot=toolbar]:bg-transparent in-data-[slot=toolbar]:p-0",
        className,
      )}
    />
  );
}

export interface ToggleGroupItemProps<Value extends string = string> extends WithClassName<BaseToggle.Props<Value>> {
  /** Identifies it in the `value` of the group. */
  value: Value;
}

/** One button. With only an icon, it needs an `aria-label`. */
export function ToggleGroupItem<Value extends string = string>({
  className,
  ...props
}: ToggleGroupItemProps<Value>): ReactElement {
  return (
    <BaseToggle
      data-slot="toggle-group-item"
      {...props}
      className={cn(toggleButton, "h-8 min-w-8 rounded-md px-2 -outline-offset-2 pointer-coarse:h-10 pointer-coarse:min-w-10", className)}
    />
  );
}
