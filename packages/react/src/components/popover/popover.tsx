"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import { cn } from "cn";
import type { ReactElement } from "react";

import type { WithClassName } from "../../lib/types";

export type PopoverProps = BasePopover.Root.Props;

/** Opens a small panel next to a button, for controls that do not need a whole Dialog. */
export function Popover(props: PopoverProps): ReactElement {
  return <BasePopover.Root {...props} />;
}

export type PopoverTriggerProps = WithClassName<BasePopover.Trigger.Props>;

/** Opens the popover. Pass a Button through `render`. */
export function PopoverTrigger(props: PopoverTriggerProps): ReactElement {
  return <BasePopover.Trigger data-slot="popover-trigger" {...props} />;
}

export interface PopoverContentProps extends WithClassName<BasePopover.Popup.Props> {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}

/** The panel. Name it with PopoverTitle or `aria-label`. */
export function PopoverContent({
  side = "bottom",
  align = "start",
  className,
  ...props
}: PopoverContentProps): ReactElement {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner data-slot="popover-positioner" side={side} align={align} sideOffset={8} className="z-50">
        <BasePopover.Popup
          data-slot="popover-content"
          {...props}
          className={cn(
            "max-h-(--available-height) max-w-(--available-width) overflow-y-auto overscroll-contain rounded-xl border border-border bg-popover p-[15px] font-brifl text-sm leading-tight text-popover-foreground shadow-soft outline-none",
            "origin-(--transform-origin) transition-[opacity,scale] data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0",
            "data-instant:transition-none motion-reduce:transition-none",
            className,
          )}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

export type PopoverTitleProps = WithClassName<BasePopover.Title.Props>;

export function PopoverTitle({ className, ...props }: PopoverTitleProps): ReactElement {
  return (
    <BasePopover.Title
      data-slot="popover-title"
      {...props}
      className={cn("text-base leading-tight font-medium", className)}
    />
  );
}

export type PopoverDescriptionProps = WithClassName<BasePopover.Description.Props>;

export function PopoverDescription({ className, ...props }: PopoverDescriptionProps): ReactElement {
  return (
    <BasePopover.Description
      data-slot="popover-description"
      {...props}
      className={cn("mt-1 text-sm leading-normal text-muted-foreground", className)}
    />
  );
}

export type PopoverCloseProps = WithClassName<BasePopover.Close.Props>;

/** Closes the popover. Pass a Button through `render`. */
export function PopoverClose(props: PopoverCloseProps): ReactElement {
  return <BasePopover.Close data-slot="popover-close" {...props} />;
}
