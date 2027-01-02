"use client";

import { Meter as BaseMeter } from "@base-ui/react/meter";
import { cn } from "cn";
import type { ReactElement, ReactNode } from "react";

import type { WithClassName } from "../../lib/types";

export type MeterStatus = "normal" | "success" | "warning" | "danger";

export interface MeterProps extends WithClassName<Omit<BaseMeter.Root.Props, "children">> {
  /** The amount, from `min` to `max`. */
  value: number;
  /** Text above the bar that says what it measures. Without one, set `aria-label`. */
  label?: ReactNode;
  /** The color of the bar. Say the same in `children`, because not everyone sees the color. */
  status?: MeterStatus;
  /** Replaces the percentage, for example with "8 of 10 GB". Set `aria-valuetext` to the same text. */
  children?: ReactNode;
}

/** Shows how much of something is used or reached, such as storage. */
export function Meter({ label, status = "normal", className, children, ...props }: MeterProps): ReactElement {
  return (
    <BaseMeter.Root
      data-slot="meter"
      data-status={status}
      {...props}
      className={cn(
        "flex w-full flex-wrap items-center gap-x-4 gap-y-2 font-brifl text-sm leading-tight text-foreground",
        className,
      )}
    >
      {label && (
        <BaseMeter.Label data-slot="meter-label" className="min-w-0 flex-1 font-medium">
          {label}
        </BaseMeter.Label>
      )}
      {children ? (
        <span data-slot="meter-value" className="ml-auto shrink-0 text-muted-foreground tabular-nums">
          {children}
        </span>
      ) : (
        <BaseMeter.Value data-slot="meter-value" className="ml-auto shrink-0 text-muted-foreground tabular-nums" />
      )}
      <BaseMeter.Track
        data-slot="meter-track"
        className={cn("h-2 min-w-0 overflow-hidden rounded-full bg-border", label ? "basis-full" : "-order-1 flex-1")}
      >
        <BaseMeter.Indicator
          data-slot="meter-indicator"
          className={cn(
            "h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none forced-colors:bg-[Highlight]",
            status === "normal" && "bg-accent-foreground",
            status === "success" && "bg-success-strong",
            status === "warning" && "bg-warning-strong",
            status === "danger" && "bg-destructive-strong",
          )}
        />
      </BaseMeter.Track>
    </BaseMeter.Root>
  );
}
