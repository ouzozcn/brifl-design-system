"use client";

import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { cn } from "cn";
import type { ReactElement } from "react";

import type { WithClassName } from "../../lib/types";

export interface ScrollAreaProps extends WithClassName<BaseScrollArea.Root.Props> {
  /** The directions it scrolls in. */
  orientation?: "vertical" | "horizontal" | "both";
  /** Names the area for screen readers. The keyboard can move to it, so it needs a name. */
  "aria-label"?: string;
}

/** Scrolls its content, with thin scrollbars that look the same in every browser. Give it a height or a width. */
export function ScrollArea({
  orientation = "vertical",
  "aria-label": label,
  className,
  children,
  ...props
}: ScrollAreaProps): ReactElement {
  return (
    <BaseScrollArea.Root
      data-slot="scroll-area"
      {...props}
      className={cn("relative flex min-h-0 min-w-0 flex-col overflow-hidden font-brifl", className)}
    >
      <BaseScrollArea.Viewport
        data-slot="scroll-area-viewport"
        role={label ? "region" : undefined}
        aria-label={label}
        className="min-h-0 flex-1 overscroll-contain rounded-[inherit] -outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <BaseScrollArea.Content
          data-slot="scroll-area-content"
          // Base UI makes it as wide as its longest line, which would stop text from wrapping.
          style={orientation === "vertical" ? { minWidth: 0 } : undefined}
        >
          {children}
        </BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      {orientation !== "horizontal" && <Scrollbar orientation="vertical" />}
      {orientation !== "vertical" && <Scrollbar orientation="horizontal" />}
      {orientation === "both" && <BaseScrollArea.Corner data-slot="scroll-area-corner" />}
    </BaseScrollArea.Root>
  );
}

function Scrollbar({ orientation }: { orientation: "vertical" | "horizontal" }) {
  return (
    <BaseScrollArea.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        "z-1 flex touch-none p-0.5 opacity-60 transition-opacity select-none data-hovering:opacity-100 data-scrolling:opacity-100 motion-reduce:transition-none",
        orientation === "vertical" ? "w-2.5 py-1" : "h-2.5 flex-col px-1",
      )}
    >
      <BaseScrollArea.Thumb
        data-slot="scroll-area-thumb"
        className={cn(
          "rounded-full bg-disabled-foreground hover:bg-placeholder forced-colors:bg-[CanvasText]",
          orientation === "vertical" ? "w-full" : "h-full",
        )}
      />
    </BaseScrollArea.Scrollbar>
  );
}
