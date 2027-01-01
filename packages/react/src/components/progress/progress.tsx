"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import { CheckCircleIcon, CheckIcon, XCircleIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ReactElement, ReactNode } from "react";

import type { WithClassName } from "../../lib/types";

export type ProgressStatus = "progress" | "success" | "failure";

export interface ProgressProps extends WithClassName<Omit<BaseProgress.Root.Props, "children">> {
  /** How far it is, from `min` to `max`. Use `null` while that is unknown. */
  value: number | null;
  /** Turns the bar green or red and adds an icon. */
  status?: ProgressStatus;
  /** Replaces the percentage, for example with "3 of 5 files". */
  children?: ReactNode;
  /** What screen readers hear after the percentage once it succeeded or failed. */
  statusLabel?: string;
}

const statusLabels = { progress: undefined, success: "completed", failure: "failed" };

function getValueText(label: string | undefined) {
  if (!label) return undefined;
  return (formatted: string) => (formatted ? `${formatted}, ${label}` : label);
}

/** A bar that shows how far a process is. Name it with `aria-label`. */
export function Progress({
  status = "progress",
  statusLabel = statusLabels[status],
  className,
  children,
  ...props
}: ProgressProps): ReactElement {
  return (
    <BaseProgress.Root
      data-slot="progress"
      data-status={status}
      getAriaValueText={getValueText(statusLabel)}
      {...props}
      className={cn("flex w-full items-center gap-2 font-brifl text-sm leading-tight text-foreground", className)}
    >
      <BaseProgress.Track data-slot="progress-track" className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-border">
        <BaseProgress.Indicator
          data-slot="progress-indicator"
          className={cn(
            "h-full rounded-full transition-[width] duration-300 motion-reduce:transition-none forced-colors:bg-[Highlight]",
            "data-indeterminate:w-1/3 data-indeterminate:animate-brifl-slide",
            status === "progress" && "bg-accent-foreground",
            status === "success" && "bg-success-strong",
            status === "failure" && "bg-destructive-strong",
          )}
        />
      </BaseProgress.Track>
      {children ? (
        <span className="shrink-0 tabular-nums">{children}</span>
      ) : (
        status === "progress" && <BaseProgress.Value data-slot="progress-value" className="shrink-0 tabular-nums empty:hidden" />
      )}
      {status === "success" && <CheckCircleIcon aria-hidden size={20} className="shrink-0 text-success-strong" />}
      {status === "failure" && <XCircleIcon aria-hidden size={20} className="shrink-0 text-destructive-strong" />}
    </BaseProgress.Root>
  );
}

export type ProgressCircleProps = ProgressProps;

/** The same as a ring, 120 px wide. Change its size with a class such as `size-20`. */
export function ProgressCircle({
  value,
  min = 0,
  max = 100,
  status = "progress",
  statusLabel = statusLabels[status],
  className,
  children,
  ...props
}: ProgressCircleProps): ReactElement {
  const percent = value === null ? 25 : (Math.min(Math.max(value - min, 0), max - min) / (max - min)) * 100;
  return (
    <BaseProgress.Root
      data-slot="progress-circle"
      data-status={status}
      getAriaValueText={getValueText(statusLabel)}
      value={value}
      min={min}
      max={max}
      {...props}
      className={cn(
        "relative flex size-30 items-center justify-center font-brifl text-sm leading-tight text-foreground",
        className,
      )}
    >
      <svg
        aria-hidden
        viewBox="0 0 120 120"
        fill="none"
        strokeWidth={8}
        className={cn(
          "absolute inset-0 size-full -rotate-90",
          value === null && "animate-spin motion-reduce:animate-none",
        )}
      >
        <circle cx={60} cy={60} r={56} className="stroke-border" />
        {percent > 0 && (
          <circle
            cx={60}
            cy={60}
            r={56}
            pathLength={100}
            strokeDasharray={`${percent} 100`}
            strokeLinecap={percent < 100 ? "round" : "butt"}
            className={cn(
              "transition-[stroke-dasharray] duration-300 motion-reduce:transition-none",
              status === "progress" && "stroke-accent-foreground",
              status === "success" && "stroke-success-strong",
              status === "failure" && "stroke-destructive-strong",
            )}
          />
        )}
      </svg>
      {children ??
        {
          progress: <BaseProgress.Value data-slot="progress-value" className="tabular-nums" />,
          success: <CheckIcon aria-hidden className="size-1/4 text-success-strong" />,
          failure: <XIcon aria-hidden className="size-1/4 text-destructive-strong" />,
        }[status]}
    </BaseProgress.Root>
  );
}
