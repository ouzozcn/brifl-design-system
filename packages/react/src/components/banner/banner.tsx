"use client";

import { CheckCircleIcon, InfoIcon, WarningCircleIcon, XCircleIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { focusRing } from "../../lib/styles";

export type BannerStatus = "success" | "error" | "warning" | "info";

const statuses = {
  success: { box: "border-success/40 bg-success-subtle", color: "text-success-strong", icon: <CheckCircleIcon weight="fill" aria-hidden /> },
  error: {
    box: "border-destructive/40 bg-destructive-subtle",
    color: "text-destructive-strong",
    icon: <XCircleIcon weight="fill" aria-hidden />,
  },
  warning: { box: "border-warning/40 bg-warning-subtle", color: "text-warning-strong", icon: <WarningCircleIcon weight="fill" aria-hidden /> },
  info: { box: "border-info/40 bg-info-subtle", color: "text-info-strong", icon: <InfoIcon weight="fill" aria-hidden /> },
} satisfies Record<BannerStatus, { box: string; color: string; icon: ReactNode }>;

const statusLabels: Record<BannerStatus, string> = { success: "Success", error: "Error", warning: "Warning", info: "Information" };

export interface BannerProps extends Omit<ComponentProps<"div">, "title"> {
  /** Sets the color, the icon and what screen readers hear first. `error` interrupts a screen reader, the others wait. */
  status?: BannerStatus;
  /** A heading above the message. It takes more space, so keep the message under 240 characters. */
  title?: ReactNode;
  /** Small buttons at the end. */
  actions?: ReactNode;
  /** Adds a close button. Remove the banner when it is called. */
  onClose?: () => void;
  /** What screen readers hear before the message, instead of the icon. */
  statusLabel?: string;
  /** Names the close button. */
  closeLabel?: string;
}

/** An important message on the page. Screen readers read it out when it appears. */
export function Banner({
  status = "info",
  title,
  actions,
  onClose,
  statusLabel = statusLabels[status],
  closeLabel = "Close",
  className,
  children,
  ...props
}: BannerProps): ReactElement {
  const { box, color, icon } = statuses[status];
  return (
    <div
      role={status === "error" ? "alert" : "status"}
      data-slot="banner"
      data-status={status}
      {...props}
      className={cn(
        "flex w-full gap-2.5 rounded-xl border py-[13px] pl-[15px] font-brifl text-sm leading-normal text-foreground",
        actions ? "flex-wrap pr-[11px]" : "pr-[15px]",
        box,
        className,
      )}
    >
      <span className={cn("relative shrink-0 [&_svg]:size-5", color)}>
        {icon}
        <span className="sr-only">{statusLabel}</span>
      </span>
      <div className="flex min-w-0 flex-1 basis-40 flex-col gap-0.5">
        {title && <p data-slot="banner-title" className="font-medium">{title}</p>}
        <div>{children}</div>
      </div>
      {actions && (
        <div
          data-slot="banner-actions"
          className={cn(
            "-my-1.5 ml-auto flex shrink-0 items-center gap-2 self-center",
            // On phones the close button keeps its corner, and the actions go below the message.
            onClose && "max-sm:order-last max-sm:my-0 max-sm:w-full max-sm:justify-end",
          )}
        >
          {actions}
        </div>
      )}
      {onClose && (
        <button
          data-slot="banner-close"
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className={cn(
            "relative size-5 shrink-0 cursor-pointer rounded-sm text-muted-foreground hover:bg-foreground/10",
            "after:absolute after:-inset-1 pointer-coarse:after:-inset-3",
            focusRing,
            "outline-offset-0",
          )}
        >
          <XIcon aria-hidden size={20} />
        </button>
      )}
    </div>
  );
}
