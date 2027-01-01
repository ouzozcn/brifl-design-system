"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { CaretDownIcon, CheckCircleIcon, CircleDashedIcon, MinusCircleIcon, XCircleIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { focusRing } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";
import { SpinnerGraphic } from "../spinner/spinner-graphic";

export type AgentStepStatus = "waiting" | "running" | "done" | "error" | "skipped";

const statusLabels: Record<AgentStepStatus, string> = {
  waiting: "Not started",
  running: "In progress",
  done: "Done",
  error: "Failed",
  skipped: "Skipped",
};

function StepIcon({ status }: { status: AgentStepStatus }): ReactElement {
  return (
    <span data-slot="agent-step-icon" aria-hidden className="flex size-5 shrink-0 items-center justify-center [&>svg]:size-5">
      {status === "running" && <SpinnerGraphic className="text-accent-foreground" />}
      {status === "done" && <CheckCircleIcon className="text-success-strong" />}
      {status === "error" && <XCircleIcon className="text-destructive-strong" />}
      {status === "waiting" && <CircleDashedIcon className="text-placeholder" />}
      {status === "skipped" && <MinusCircleIcon className="text-placeholder" />}
    </span>
  );
}

export interface AgentStepsProps extends Omit<WithClassName<Collapsible.Root.Props>, "title"> {
  /** What the agent is doing now. When it is done, what it did, such as "Read 4 files". */
  title: ReactNode;
  /** The state of the work as a whole. */
  status?: AgentStepStatus;
  /** How long it took, or how far it is. */
  detail?: ReactNode;
  /** What screen readers hear for the status, instead of the icon. */
  statusLabel?: string;
  /** An AgentStepList. */
  children: ReactNode;
}

/** The work behind a reply, in one line. People open it to see every step. */
export function AgentSteps({
  title,
  status = "done",
  detail,
  statusLabel = statusLabels[status],
  className,
  children,
  ...props
}: AgentStepsProps): ReactElement {
  return (
    <Collapsible.Root
      data-slot="agent-steps"
      data-status={status}
      {...props}
      className={cn("w-full rounded-xl border border-border bg-card font-brifl text-sm leading-tight text-foreground", className)}
    >
      <Collapsible.Trigger
        data-slot="agent-steps-trigger"
        className={cn(
          "group/steps flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-xl px-[11px] py-2 text-left hover:bg-muted",
          focusRing,
          "-outline-offset-2",
        )}
      >
        <StepIcon status={status} />
        <span className="sr-only">{statusLabel}: </span>
        <span className="min-w-0 flex-1 font-medium">{title}</span>
        {detail && <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{detail}</span>}
        <CaretDownIcon
          aria-hidden
          size={16}
          weight="bold"
          className="shrink-0 text-muted-foreground transition-transform group-data-panel-open/steps:rotate-180 motion-reduce:transition-none"
        />
      </Collapsible.Trigger>
      <Collapsible.Panel data-slot="agent-steps-panel" className="border-t border-border px-[11px] py-3">{children}</Collapsible.Panel>
    </Collapsible.Root>
  );
}

export type AgentStepListProps = ComponentProps<"ol">;

/** The steps in order. Use it without AgentSteps to show a plan that stays open. */
export function AgentStepList({ className, ...props }: AgentStepListProps): ReactElement {
  return (
    <ol
      data-slot="agent-step-list"
      {...props}
      className={cn("flex w-full list-none flex-col font-brifl text-sm text-foreground", className)}
    />
  );
}

export interface AgentStepProps extends Omit<ComponentProps<"li">, "title"> {
  /** What the step does, in the words of the person who reads it. */
  title: ReactNode;
  /** Sets the icon. Say why it failed in the children. */
  status?: AgentStepStatus;
  /** How long it took, or a count. */
  detail?: ReactNode;
  /** What screen readers hear for the status, instead of the icon. */
  statusLabel?: string;
}

/** One step. Its children show below the title, for what it found or why it failed. */
export function AgentStep({
  title,
  status = "done",
  detail,
  statusLabel = statusLabels[status],
  className,
  children,
  ...props
}: AgentStepProps): ReactElement {
  return (
    <li
      data-slot="agent-step"
      data-status={status}
      {...props}
      className={cn("group/step relative flex gap-2.5 pb-4 last:pb-0", className)}
    >
      <span aria-hidden className="absolute top-6 bottom-1 left-[9.5px] w-px bg-border-strong group-last/step:hidden" />
      <StepIcon status={status} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-baseline gap-2 leading-5">
          <span className="sr-only">{statusLabel}: </span>
          <span className={cn("min-w-0 flex-1", (status === "waiting" || status === "skipped") && "text-muted-foreground", status === "running" && "font-medium")}>
            {title}
          </span>
          {detail && <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{detail}</span>}
        </div>
        {children && (
          <div className={cn("leading-normal wrap-anywhere", status === "error" ? "text-destructive-strong" : "text-muted-foreground")}>
            {children}
          </div>
        )}
      </div>
    </li>
  );
}
