import { cva } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

export type BadgeVariant = "default" | "primary" | "important" | "added" | "removed";

const badgeVariants = cva(
  "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 font-brifl text-xs font-medium leading-none whitespace-nowrap tabular-nums",
  {
    variants: {
      variant: {
        default: "bg-muted text-muted-foreground",
        primary: "bg-primary text-primary-foreground",
        important: "bg-destructive-strong text-white",
        added: "bg-success-subtle text-success-strong",
        removed: "bg-destructive-subtle text-destructive-strong",
      } satisfies Record<BadgeVariant, string>,
    },
  },
);

export interface BadgeProps extends Omit<ComponentProps<"span">, "children"> {
  /** `default` is gray and `primary` is blue. `important` is red, for what needs attention. `added` is green and `removed` is pale red, for changes. */
  variant?: BadgeVariant;
  /** `added` and `removed` put a plus or minus sign in front. */
  count: number;
  /** Larger counts show as this number and a plus sign, such as 999+. */
  max?: number;
}

/** A small count, such as unread messages or changed lines. */
export function Badge({
  variant = "default",
  count,
  max = 999,
  className,
  ...props
}: BadgeProps): ReactElement {
  const over = count > max;
  const sign = over ? "" : variant === "added" ? "+" : variant === "removed" ? "-" : "";
  return (
    <span
      data-slot="badge"
      data-variant={variant}
      {...props}
      className={cn(badgeVariants({ variant }), className)}
    >
      {over ? `${max}+` : `${sign}${count}`}
    </span>
  );
}
