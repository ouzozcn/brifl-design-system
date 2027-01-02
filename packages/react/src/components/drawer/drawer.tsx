"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

import { backdrop } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type DrawerSide = "left" | "right" | "top" | "bottom";

export interface DrawerProps extends Omit<BaseDrawer.Root.Props, "swipeDirection"> {
  /** The edge the drawer opens from. Swiping towards that edge closes it. */
  side?: DrawerSide;
}

const swipeDirections = { left: "left", right: "right", top: "up", bottom: "down" } as const;

/** A side panel over the page, for tasks that need more room than a Dialog. */
export function Drawer({ side = "right", ...props }: DrawerProps): ReactElement {
  return <BaseDrawer.Root {...props} swipeDirection={swipeDirections[side]} />;
}

export type DrawerTriggerProps = WithClassName<BaseDrawer.Trigger.Props>;

/** Opens the drawer. Pass a Button through `render`. */
export function DrawerTrigger(props: DrawerTriggerProps): ReactElement {
  return <BaseDrawer.Trigger {...props} />;
}

export type DrawerCloseProps = WithClassName<BaseDrawer.Close.Props>;

/** Closes the drawer. Pass a Button through `render`. */
export function DrawerClose(props: DrawerCloseProps): ReactElement {
  return <BaseDrawer.Close {...props} />;
}

export type DrawerContentProps = WithClassName<BaseDrawer.Popup.Props>;

/** Change the size with a class such as `w-120`, or `h-100` for a drawer at the top or bottom. */
export function DrawerContent({ children, className, ...props }: DrawerContentProps): ReactElement {
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop
        data-slot="drawer-backdrop"
        className={cn(
          backdrop,
          "opacity-[calc(1-var(--drawer-swipe-progress,0))] transition-opacity duration-300 data-ending-style:opacity-0 data-starting-style:opacity-0 data-swiping:duration-0 motion-reduce:transition-none",
        )}
      />
      <BaseDrawer.Viewport data-slot="drawer-viewport" className="fixed inset-0 z-50 overflow-hidden">
        <BaseDrawer.Popup
          data-slot="drawer-content"
          {...props}
          className={cn(
            "absolute flex flex-col bg-popover font-brifl text-sm leading-normal text-popover-foreground shadow-dialog outline-none forced-colors:border",
            "translate-x-(--drawer-swipe-movement-x,0px) translate-y-(--drawer-swipe-movement-y,0px)",
            "transition-transform duration-300 ease-out data-swiping:transition-none data-swiping:select-none motion-reduce:transition-none",
            // Side panels.
            "data-[swipe-direction=left]:inset-y-0 data-[swipe-direction=left]:left-0 data-[swipe-direction=right]:inset-y-0 data-[swipe-direction=right]:right-0",
            "w-120 max-w-[calc(100%-3rem)]",
            // Panels at the top and bottom span the page.
            "data-[swipe-direction=down]:inset-x-0 data-[swipe-direction=down]:bottom-0 data-[swipe-direction=up]:inset-x-0 data-[swipe-direction=up]:top-0",
            "data-[swipe-direction=down]:max-h-[calc(100%-3rem)] data-[swipe-direction=down]:w-auto data-[swipe-direction=down]:max-w-none data-[swipe-direction=up]:max-h-[calc(100%-3rem)] data-[swipe-direction=up]:w-auto data-[swipe-direction=up]:max-w-none",
            // Closed.
            "data-[swipe-direction=right]:data-ending-style:translate-x-full data-[swipe-direction=right]:data-starting-style:translate-x-full",
            "data-[swipe-direction=left]:data-ending-style:-translate-x-full data-[swipe-direction=left]:data-starting-style:-translate-x-full",
            "data-[swipe-direction=down]:data-ending-style:translate-y-full data-[swipe-direction=down]:data-starting-style:translate-y-full",
            "data-[swipe-direction=up]:data-ending-style:-translate-y-full data-[swipe-direction=up]:data-starting-style:-translate-y-full",
            className,
          )}
        >
          <BaseDrawer.Content data-slot="drawer-inner" className="flex min-h-0 flex-1 flex-col">
            {children}
          </BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

export function DrawerHeader({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="drawer-header"
      {...props}
      className={cn("flex shrink-0 items-center gap-2 border-b border-border px-5 py-4 sm:px-6", className)}
    />
  );
}

export type DrawerTitleProps = WithClassName<BaseDrawer.Title.Props>;

/** Names the drawer for screen readers, so every drawer needs one. */
export function DrawerTitle({ className, ...props }: DrawerTitleProps): ReactElement {
  return <BaseDrawer.Title data-slot="drawer-title" {...props} className={cn("text-lg leading-tight font-medium", className)} />;
}

/** The part that scrolls when the content is long. */
export function DrawerBody({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="drawer-body"
      {...props}
      className={cn("flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain p-5 last:pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-6 sm:last:pb-6", className)}
    />
  );
}

export type DrawerDescriptionProps = WithClassName<BaseDrawer.Description.Props>;

/** Text that screen readers read when the drawer opens. */
export function DrawerDescription({ className, ...props }: DrawerDescriptionProps): ReactElement {
  return <BaseDrawer.Description data-slot="drawer-description" {...props} className={className} />;
}

export function DrawerFooter({ className, ...props }: ComponentProps<"div">): ReactElement {
  return (
    <div
      data-slot="drawer-footer"
      {...props}
      className={cn("flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-border px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6", className)}
    />
  );
}
