"use client";

import { CheckCircleIcon, ClockCountdownIcon, HandPalmIcon, XCircleIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import { type ComponentProps, type ReactElement, type ReactNode, useEffect, useId, useRef } from "react";

import { announce } from "../../lib/announce";
import { keepFocus } from "../../lib/keep-focus";
import { Button } from "../button";

export type ApprovalStatus = "pending" | "approved" | "rejected" | "expired";

const outcomes = {
  approved: { icon: <CheckCircleIcon weight="fill" className="text-success-strong" />, label: "Approved" },
  rejected: { icon: <XCircleIcon weight="fill" className="text-muted-foreground" />, label: "Rejected" },
  expired: { icon: <ClockCountdownIcon weight="fill" className="text-muted-foreground" />, label: "Expired" },
};

export interface ApprovalProps extends Omit<ComponentProps<"div">, "title"> {
  /** What the agent wants to do, as a question with the real names and numbers, such as "Send the brief to 3 clients?" */
  title: ReactNode;
  /** `pending` shows the buttons. The others show the answer in their place. */
  status?: ApprovalStatus;
  /** The step deletes something or cannot be undone. The card and its button turn red. */
  risky?: boolean;
  /** Called when people say yes. Start the step, and set `status`. */
  onApprove: () => void;
  /** Called when people say no. Set `status`. */
  onReject: () => void;
  /** Says what happens, such as "Send brief". */
  approveLabel?: ReactNode;
  /** The text of the button that says no. */
  rejectLabel?: ReactNode;
  /** The approved step is starting. Shows a spinner and blocks both buttons. */
  loading?: boolean;
  /** More choices next to the buttons, such as a checkbox to stop asking. */
  options?: ReactNode;
  /** The answer in words, such as "Approved by Clara at 14:02". */
  outcome?: ReactNode;
  /** What screen readers hear before the title when the card appears. */
  announceLabel?: string;
}

/**
 * Stops an agent until a person says yes or no. Put ApprovalDetails in it to show exactly what will happen.
 * It never takes the keyboard focus by itself, so nobody approves something while they are typing.
 */
export function Approval({
  title,
  status = "pending",
  risky = false,
  onApprove,
  onReject,
  approveLabel = "Approve",
  rejectLabel = "Reject",
  loading = false,
  options,
  outcome,
  announceLabel = "Needs your approval",
  className,
  children,
  ...props
}: ApprovalProps): ReactElement {
  const id = useId();
  const answered = useRef(false);
  const pending = status === "pending";

  useEffect(() => {
    if (pending) {
      const heading = document.getElementById(id);
      // Nobody can answer a card in an inert part of the page, such as a picture of it.
      if (!heading?.closest("[inert]")) announce(`${announceLabel}: ${heading?.textContent}`);
    }
    else if (answered.current) keepFocus(id);
    answered.current = false;
  }, [pending, announceLabel, id]);

  function answer(callback: () => void) {
    answered.current = true;
    callback();
  }

  return (
    <div
      role="group"
      tabIndex={-1}
      aria-labelledby={id}
      data-slot="approval"
      data-status={status}
      {...props}
      className={cn(
        "flex w-full flex-col gap-4 rounded-xl border bg-card p-[15px] font-brifl text-sm leading-normal text-foreground outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring",
        pending ? (risky ? "border-destructive-strong shadow-soft" : "border-primary shadow-soft") : "border-border",
        className,
      )}
    >
      <div className="flex items-start gap-2.5">
        <span data-slot="approval-icon"
          aria-hidden
          className={cn("mt-px shrink-0 [&_svg]:size-5", risky ? "text-destructive-strong" : "text-accent-foreground")}
        >
          {pending ? <HandPalmIcon weight="fill" /> : outcomes[status].icon}
        </span>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h4 id={id} data-slot="approval-title" className="text-base leading-snug font-medium">
            {title}
          </h4>
          {!pending && <p data-slot="approval-outcome" className="text-muted-foreground">{outcome ?? outcomes[status].label}</p>}
        </div>
      </div>
      {children}
      {pending && (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <div className="flex gap-2">
            <Button size="sm" variant={risky ? "destructive" : "primary"} loading={loading} onClick={() => answer(onApprove)}>
              {approveLabel}
            </Button>
            <Button size="sm" variant="secondary" disabled={loading} onClick={() => answer(onReject)}>
              {rejectLabel}
            </Button>
          </div>
          {options && <div>{options}</div>}
        </div>
      )}
    </div>
  );
}

export interface ApprovalDetailsProps extends Omit<ComponentProps<"dl">, "children"> {
  /** What will happen, as pairs of a name and a value. Show the real values that the agent will use. */
  items: [name: ReactNode, value: ReactNode][];
}

/** Shows what an agent is about to do, line by line. */
export function ApprovalDetails({ items, className, ...props }: ApprovalDetailsProps): ReactElement {
  return (
    <dl
      data-slot="approval-details"
      {...props}
      className={cn("grid grid-cols-[minmax(4rem,max-content)_1fr] gap-x-4 gap-y-2 rounded-lg bg-muted px-3 py-2.5", className)}
    >
      {items.map(([name, value], index) => (
        // The order is fixed, and a name can be any element.
        // oxlint-disable-next-line react/no-array-index-key
        <div key={index} className="col-span-2 grid grid-cols-subgrid">
          <dt data-slot="approval-detail-name" className="text-muted-foreground">{name}</dt>
          <dd data-slot="approval-detail-value" className="min-w-0 wrap-anywhere">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
