"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import { cloneElement, type ReactElement, type ReactNode, useId, useState } from "react";

/** Wrap the app in it so that moving between tooltips shows the next one without a delay. */
export const TooltipProvider: typeof BaseTooltip.Provider = BaseTooltip.Provider;

export type TooltipVariant = "light" | "dark";

const tooltipVariants = cva(
  [
    "max-w-[min(24rem,var(--available-width))] rounded-md px-2.5 py-1.5 font-brifl text-sm leading-tight text-balance shadow-soft",
    "origin-(--transform-origin) transition-[opacity,scale] data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
    "data-instant:transition-none motion-reduce:transition-none forced-colors:border",
  ],
  {
    variants: {
      variant: {
        light: "border border-border bg-popover text-popover-foreground",
        dark: "bg-foreground text-background",
      },
    },
  },
);

export interface TooltipProps {
  /** A short explanation. Tooltips do not open on touch screens, so never put needed information here. */
  content: ReactNode;
  /** The element that opens the tooltip on hover and keyboard focus, such as a Button. */
  children: ReactElement;
  side?: "top" | "bottom" | "left" | "right";
  /** `dark` stands out from the page, and `light` looks like a menu. In the dark theme, `dark` is the pale one. */
  variant?: TooltipVariant;
  /** Wait before opening, in milliseconds. */
  delay?: number;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export function Tooltip({
  content,
  children,
  side = "bottom",
  variant = "dark",
  delay,
  open,
  defaultOpen,
  onOpenChange,
  className,
}: TooltipProps): ReactElement {
  const id = useId();
  const [ownOpen, setOwnOpen] = useState(defaultOpen ?? false);
  const child = children as ReactElement<{ "aria-label"?: string; "aria-describedby"?: string }>;
  // A tooltip that repeats the name of an icon button would be read twice.
  const describes = (open ?? ownOpen) && child.props["aria-label"] !== content;
  const trigger = describes
    ? cloneElement(child, { "aria-describedby": [child.props["aria-describedby"], id].filter(Boolean).join(" ") })
    : child;
  return (
    <BaseTooltip.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={(next) => {
        setOwnOpen(next);
        onOpenChange?.(next);
      }}
    >
      <BaseTooltip.Trigger render={trigger} delay={delay} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner data-slot="tooltip-positioner" side={side} sideOffset={10} className="z-50">
          <BaseTooltip.Popup
            id={id}
            role="tooltip"
            data-slot="tooltip"
            data-variant={variant}
            className={cn(tooltipVariants({ variant }), className)}
          >
            <BaseTooltip.Arrow
              data-slot="tooltip-arrow"
              className={cn(
                "h-1.5 w-3 data-[side=bottom]:-top-1.5 data-[side=left]:-right-[9px] data-[side=left]:rotate-90 data-[side=right]:-left-[9px] data-[side=right]:-rotate-90 data-[side=top]:-bottom-1.5 data-[side=top]:rotate-180",
                variant === "light" ? "text-popover" : "text-foreground",
              )}
            >
              <svg viewBox="0 0 12 6" fill="currentColor" aria-hidden>
                <path d="M6 0 12 6H0Z" />
              </svg>
            </BaseTooltip.Arrow>
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
