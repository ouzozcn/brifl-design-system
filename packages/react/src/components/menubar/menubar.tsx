"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Menubar as BaseMenubar } from "@base-ui/react/menubar";
import { cn } from "cn";
import type { ReactElement } from "react";

import { barBox, barButton, barItem } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type MenubarProps = WithClassName<BaseMenubar.Props>;

/** A row of menus, like the one at the top of a desktop app. Put a DropdownMenu in it for each. */
export function Menubar({ className, ...props }: MenubarProps): ReactElement {
  return <BaseMenubar data-slot="menubar" {...props} className={cn(barBox, className)} />;
}

export type MenubarTriggerProps = WithClassName<BaseMenu.Trigger.Props>;

/** Opens one menu of the bar. Use it in place of DropdownMenuTrigger. */
export function MenubarTrigger({ className, ...props }: MenubarTriggerProps): ReactElement {
  return (
    <BaseMenu.Trigger
      data-slot="menubar-trigger"
      {...props}
      className={cn(barButton, barItem, "px-2.5 data-popup-open:bg-muted", className)}
    />
  );
}
