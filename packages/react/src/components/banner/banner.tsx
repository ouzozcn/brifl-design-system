"use client";

import { CheckCircleIcon, InfoIcon, WarningCircleIcon, XCircleIcon, XIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { focusRing } from "../../lib/styles";

export type BannerStatus = "success" | "error" | "warning" | "info";

const statuses = {
  success: { box: "border-success bg-success-subtle", color: "text-success", icon: <CheckCircleIcon aria-hidden /> },
  error: {
    box: "border-destructive bg-destructive-subtle",
    color: "text-destructive",
    icon: <XCircleIcon aria-hidden />,
  },
  warning: { box: "border-warning bg-warning-subtle", color: "text-warning", icon: <WarningCircleIcon aria-hidden /> },
  info: { box: "border-info bg-info-subtle", color: "text-info", icon: <InfoIcon aria-hidden /> },
} satisfies Record<BannerStatus, { box: string; color: string; icon: ReactNode }>;

export interface BannerProps extends Omit<ComponentProps<"div">, "title"> {
  status?: BannerStatus;
  /** A heading above the message. It takes more space, so keep the message under 240 characters. */
  title?: ReactNode;
  /** Small buttons at the end. */
  actions?: ReactNode;
  /** Adds a close button. Remove the banner when it is called. */
  onClose?: () => void;
  /** Names the close button. */
  closeLabel?: string;
}

/** An important message on the page. Screen readers read it out when it appears. */
export function Banner({
  status = "info",
  title,
  actions,
  onClose,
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
        "flex min-h-14 w-full gap-2 rounded-md border py-[15px] pl-[15px] font-brifl text-base leading-tight text-foreground",
        actions ? "flex-wrap pr-[7px]" : "pr-[15px]",
        box,
        className,
      )}
    >
      <span className={cn("shrink-0 [&_svg]:size-6", color)}>{icon}</span>
      <div className="flex min-w-0 flex-1 basis-40 flex-col gap-2 py-0.5">
        {title && <p className="-mt-0.5 text-xl leading-tight">{title}</p>}
        <div>{children}</div>
      </div>
      {actions && <div className="-my-2 ml-auto flex shrink-0 items-center gap-2 self-start">{actions}</div>}
      {onClose && (
        <button
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          className={cn(
            "h-6 shrink-0 cursor-pointer rounded-sm px-0.5 text-muted-foreground hover:bg-foreground/10",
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
