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
  "inline-flex h-6 w-fit max-w-full items-center gap-1.5 rounded-md px-2 font-brifl text-xs font-medium leading-tight whitespace-nowrap";

// A pale tint with dark text of the same hue, so a tag never outweighs a button.
const tagVariants = cva(tagBase, {
  variants: {
    color: {
      gray: "bg-muted text-muted-foreground",
      orange: "bg-brifl-orange-subtle text-brifl-orange-strong",
      purple: "bg-brifl-purple-subtle text-brifl-purple-strong",
      pink: "bg-brifl-pink-subtle text-brifl-pink-strong",
      yellow: "bg-brifl-yellow-subtle text-brifl-yellow-strong",
      brand: "bg-accent-strong text-accent-foreground",
      blue: "bg-brifl-sky-subtle text-brifl-sky-strong",
      green: "bg-brifl-green-subtle text-brifl-green-strong",
      red: "bg-brifl-red-subtle text-brifl-red-strong",
    } satisfies Record<TagColor, string>,
  },
});

export interface TagProps extends Omit<ComponentProps<"span">, "color"> {
  /** The colors have no fixed meaning. `brand` follows the theme. For a state, use StatusTag. */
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
            "truncate rounded-sm py-1 hover:underline",
            focusRing,
            color === "gray" && "text-accent-foreground",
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
          // The hit area is the full height of the tag. The button is 16 px.
          className={cn(
            "relative shrink-0 cursor-pointer rounded-sm p-0.5 before:absolute before:-inset-x-2 before:-inset-y-1 pointer-coarse:before:-inset-y-2.5 hover:bg-foreground/10",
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

const statusTagVariants = cva([tagBase, "[&_svg]:size-3.5 [&_svg]:shrink-0"], {
  variants: {
    status: {
      success: "bg-success-subtle text-success-strong",
      processing: "bg-info-subtle text-info-strong",
      error: "bg-destructive-subtle text-destructive-strong",
      warning: "bg-warning-subtle text-warning-strong",
      waiting: "bg-brifl-purple-subtle text-brifl-purple-strong",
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
  /** Sets the color and the icon. `processing` has an icon that turns. */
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
