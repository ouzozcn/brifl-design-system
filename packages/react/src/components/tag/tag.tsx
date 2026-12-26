"use client";

import {
  CheckCircleIcon,
  SpinnerIcon,
  TimerIcon,
  WarningCircleIcon,
  XCircleIcon,
  XIcon,
} from "@phosphor-icons/react";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps, MouseEvent, ReactElement, ReactNode } from "react";

import { focusRing } from "../../lib/styles";

export type TagColor =
  | "gray"
  | "orange"
  | "purple"
  | "pink"
  | "yellow"
  | "brand"
  | "blue"
  | "green"
  | "red";

const tagBase =
  "inline-flex h-6.5 w-fit max-w-full items-center gap-2 rounded-md px-2 font-brifl text-sm leading-tight whitespace-nowrap";

// Blue and red use the darker shades and pink and green use dark text, so the label stays readable.
const tagVariants = cva(tagBase, {
  variants: {
    color: {
      gray: "bg-muted text-muted-foreground",
      orange: "bg-brifl-orange text-foreground",
      purple: "bg-brifl-purple text-white",
      pink: "bg-brifl-pink text-foreground",
      yellow: "bg-brifl-yellow text-foreground",
      brand: "bg-primary text-primary-foreground",
      blue: "bg-info-strong text-white",
      green: "bg-brifl-green text-foreground",
      red: "bg-destructive-strong text-white",
    } satisfies Record<TagColor, string>,
  },
});

export interface TagProps extends Omit<ComponentProps<"span">, "color"> {
  color?: TagColor;
  /** Makes the label a link. */
  href?: string;
  /** Adds a remove button. */
  onRemove?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Names the remove button. Defaults to "Remove", followed by the label when it is plain text. */
  removeLabel?: string;
}

export function Tag({
  color = "gray",
  href,
  onRemove,
  removeLabel,
  className,
  children,
  ...props
}: TagProps): ReactElement {
  return (
    <span data-slot="tag" data-color={color} {...props} className={cn(tagVariants({ color }), className)}>
      {href === undefined ? (
        <span className="truncate">{children}</span>
      ) : (
        <a
          data-slot="tag-link"
          href={href}
          className={cn(
            "truncate rounded-sm hover:underline",
            focusRing,
            color === "gray" && "text-info-strong",
          )}
        >
          {children}
        </a>
      )}
      {onRemove && (
        <button
          type="button"
          data-slot="tag-remove"
          aria-label={removeLabel ?? (typeof children === "string" ? `Remove ${children}` : "Remove")}
          onClick={onRemove}
          // The hit area is the full height of the tag. The button is 16 px, as in Figma.
          className={cn(
            "relative shrink-0 cursor-pointer rounded-sm p-0.5 before:absolute before:-inset-x-2 before:-inset-y-1.25 hover:bg-foreground/10",
            focusRing,
            "outline-offset-0",
          )}
        >
          <XIcon aria-hidden size={12} weight="bold" />
        </button>
      )}
    </span>
  );
}

export type StatusTagStatus = "success" | "processing" | "error" | "warning" | "waiting";

const statusTagVariants = cva([tagBase, "border px-[7px] [&_svg]:size-4 [&_svg]:shrink-0"], {
  variants: {
    status: {
      success: "border-success bg-success-subtle text-success-strong",
      processing: "border-info bg-info-subtle text-info-strong",
      error: "border-destructive bg-destructive-subtle text-destructive-strong",
      warning: "border-brifl-yellow bg-brifl-yellow/10 text-warning-strong",
      waiting: "border-brifl-purple bg-brifl-purple/10 text-brifl-purple",
    } satisfies Record<StatusTagStatus, string>,
  },
});

const statusIcons = {
  success: <CheckCircleIcon aria-hidden weight="bold" />,
  processing: (
    <SpinnerIcon
      aria-hidden
      weight="bold"
      className="animate-[spin_2s_linear_infinite] motion-reduce:animate-none"
    />
  ),
  error: <XCircleIcon aria-hidden weight="bold" />,
  warning: <WarningCircleIcon aria-hidden weight="bold" />,
  waiting: <TimerIcon aria-hidden weight="bold" />,
} satisfies Record<StatusTagStatus, ReactNode>;

export interface StatusTagProps extends ComponentProps<"span"> {
  status: StatusTagStatus;
  /** Replaces the icon of the status. */
  icon?: ReactNode;
}

/** Tells the state of something, with a matching icon and color. */
export function StatusTag({ status, icon, className, children, ...props }: StatusTagProps): ReactElement {
  return (
    <span
      data-slot="status-tag"
      data-status={status}
      {...props}
      className={cn(statusTagVariants({ status }), className)}
    >
      {icon ?? statusIcons[status]}
      <span className="truncate">{children}</span>
    </span>
  );
}
