"use client";

import { ContextMenu as BaseContextMenu } from "@base-ui/react/context-menu";
import { cn } from "cn";
import type { ReactElement } from "react";

import { popupBox } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type ContextMenuProps = BaseContextMenu.Root.Props;

/** A list of actions that opens at the pointer on a right click or a long press. */
export function ContextMenu(props: ContextMenuProps): ReactElement {
  return <BaseContextMenu.Root {...props} />;
}

export type ContextMenuTriggerProps = WithClassName<BaseContextMenu.Trigger.Props>;

/** The area that people right click or press. Pass your own element through `render`. */
export function ContextMenuTrigger(props: ContextMenuTriggerProps): ReactElement {
  return <BaseContextMenu.Trigger data-slot="context-menu-trigger" {...props} />;
}

export type ContextMenuContentProps = WithClassName<BaseContextMenu.Popup.Props>;

/** The panel. Its items are those of the Dropdown Menu, such as DropdownMenuItem. */
export function ContextMenuContent({ className, ...props }: ContextMenuContentProps): ReactElement {
  return (
    <BaseContextMenu.Portal>
      <BaseContextMenu.Positioner data-slot="context-menu-positioner" className="z-50 outline-none">
        <BaseContextMenu.Popup
          data-slot="context-menu-content"
          {...props}
          className={cn(popupBox, "flex max-w-(--available-width) min-w-40 flex-col", className)}
        />
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  );
}
