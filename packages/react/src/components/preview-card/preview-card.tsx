"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { cn } from "cn";
import type { ReactElement } from "react";

import { focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type PreviewCardProps = BasePreviewCard.Root.Props;

/** Shows what is behind a link while people point at it or focus it. */
export function PreviewCard(props: PreviewCardProps): ReactElement {
  return <BasePreviewCard.Root {...props} />;
}

export type PreviewCardTriggerProps = WithClassName<BasePreviewCard.Trigger.Props>;

/** The link. Pass a router link through `render`. */
export function PreviewCardTrigger({ className, ...props }: PreviewCardTriggerProps): ReactElement {
  return (
    <BasePreviewCard.Trigger
      data-slot="preview-card-trigger"
      {...props}
      className={cn(
        "rounded-sm font-medium text-accent-foreground underline decoration-1 underline-offset-4 hover:decoration-2",
        focusRing,
        className,
      )}
    />
  );
}

export interface PreviewCardContentProps extends WithClassName<BasePreviewCard.Popup.Props> {
  side?: "top" | "bottom" | "left" | "right";
  align?: "start" | "center" | "end";
}

/** The card. It does not open on touch screens, so show nothing in it that the linked page does not have. */
export function PreviewCardContent({
  side = "bottom",
  align = "center",
  className,
  ...props
}: PreviewCardContentProps): ReactElement {
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner
        data-slot="preview-card-positioner"
        side={side}
        align={align}
        sideOffset={8}
        className="z-50"
      >
        <BasePreviewCard.Popup
          data-slot="preview-card-content"
          {...props}
          className={cn(
            "w-72 max-w-(--available-width) rounded-xl border border-border bg-popover p-[15px] font-brifl text-sm leading-normal text-popover-foreground shadow-soft outline-none",
            "origin-(--transform-origin) transition-[opacity,scale] data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0",
            "data-instant:transition-none motion-reduce:transition-none",
            className,
          )}
        />
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}
