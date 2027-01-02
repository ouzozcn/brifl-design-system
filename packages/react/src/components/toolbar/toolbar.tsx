"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import { cn } from "cn";
import type { ReactElement } from "react";

import { toggleButton } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type ToolbarProps = WithClassName<BaseToolbar.Root.Props>;

/** A bar of controls that work on the same thing. It is one stop for the Tab key. Name it with `aria-label`. */
export function Toolbar({ className, ...props }: ToolbarProps): ReactElement {
  return (
    <BaseToolbar.Root
      data-slot="toolbar"
      {...props}
      className={cn(
        "flex w-fit max-w-full flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-[3px] font-brifl text-sm text-card-foreground",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:flex-nowrap",
        className,
      )}
    />
  );
}

/** Every control in the bar has this height. */
const item = "h-8 min-w-8 rounded-md px-2 -outline-offset-2 pointer-coarse:h-10 pointer-coarse:min-w-10";

export type ToolbarButtonProps = WithClassName<BaseToolbar.Button.Props>;

/** A button. To open a menu from it, pass it to `render` of the DropdownMenuTrigger. */
export function ToolbarButton({ className, ...props }: ToolbarButtonProps): ReactElement {
  return (
    <BaseToolbar.Button
      data-slot="toolbar-button"
      {...props}
      className={cn(toggleButton, item, "data-popup-open:bg-muted", className)}
    />
  );
}

export interface ToolbarToggleProps
  extends WithClassName<Omit<BaseToggle.Props<string>, "render" | "nativeButton" | "style">> {
  /** Identifies it in the `value` of a ToggleGroup around it. */
  value?: string;
  /** Whether it is pressed, when your app keeps that. Use it with `onPressedChange`. */
  pressed?: boolean;
  /** Whether it is pressed at the start. */
  defaultPressed?: boolean;
  /** Called with `true` or `false` when people press it. */
  onPressedChange?: BaseToggle.Props<string>["onPressedChange"];
}

/** A button that stays pressed. Put several in a ToggleGroup to keep their values together. */
export function ToolbarToggle({
  className,
  value,
  pressed,
  defaultPressed,
  onPressedChange,
  ...props
}: ToolbarToggleProps): ReactElement {
  return (
    <BaseToolbar.Button
      data-slot="toolbar-toggle"
      {...props}
      render={
        <BaseToggle
          value={value}
          pressed={pressed}
          defaultPressed={defaultPressed}
          onPressedChange={onPressedChange}
        />
      }
      className={cn(toggleButton, item, className)}
    />
  );
}

export type ToolbarGroupProps = WithClassName<BaseToolbar.Group.Props>;

/** Keeps related controls together. Name it with `aria-label`. */
export function ToolbarGroup({ className, ...props }: ToolbarGroupProps): ReactElement {
  return (
    <BaseToolbar.Group
      data-slot="toolbar-group"
      {...props}
      className={cn("flex items-center gap-0.5 data-[orientation=vertical]:flex-col", className)}
    />
  );
}

export type ToolbarLinkProps = WithClassName<BaseToolbar.Link.Props>;

/** A link to another page. */
export function ToolbarLink({ className, ...props }: ToolbarLinkProps): ReactElement {
  return <BaseToolbar.Link data-slot="toolbar-link" {...props} className={cn(toggleButton, item, className)} />;
}

export type ToolbarInputProps = WithClassName<BaseToolbar.Input.Props>;

/** A small text field, such as a search. Name it with `aria-label`. */
export function ToolbarInput({ className, ...props }: ToolbarInputProps): ReactElement {
  return (
    <BaseToolbar.Input
      data-slot="toolbar-input"
      {...props}
      className={cn(
        "h-8 w-40 min-w-0 rounded-md border border-input bg-background px-[7px] text-base text-foreground outline-none placeholder:text-placeholder sm:text-sm pointer-coarse:h-10",
        "focus:border-ring focus:outline-1 focus:outline-ring",
        "data-disabled:cursor-not-allowed data-disabled:border-border data-disabled:bg-disabled data-disabled:text-muted-foreground",
        className,
      )}
    />
  );
}

export type ToolbarSeparatorProps = WithClassName<BaseToolbar.Separator.Props>;

/** A line between two groups. */
export function ToolbarSeparator({ className, ...props }: ToolbarSeparatorProps): ReactElement {
  return (
    <BaseToolbar.Separator
      data-slot="toolbar-separator"
      {...props}
      className={cn(
        "shrink-0 bg-border data-[orientation=horizontal]:my-0.5 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:mx-0.5 data-[orientation=vertical]:h-5 data-[orientation=vertical]:w-px",
        className,
      )}
    />
  );
}
