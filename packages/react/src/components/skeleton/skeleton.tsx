import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

export interface SkeletonProps extends Omit<ComponentProps<"span">, "children"> {
  /** `text` is one line high, `circle` stands in for an avatar, `block` for images and cards. */
  shape?: "text" | "circle" | "block";
}

/**
 * Holds the place of content that is loading. Set its size with `className`.
 * It is hidden from screen readers, so put `aria-busy` on the area that is loading.
 */
export function Skeleton({ shape = "text", className, ...props }: SkeletonProps): ReactElement {
  return (
    <span
      data-slot="skeleton"
      aria-hidden
      {...props}
      className={cn(
        "block animate-pulse bg-border motion-reduce:animate-none",
        shape === "text" && "h-4 w-full rounded-sm",
        shape === "circle" && "size-10 shrink-0 rounded-full",
        shape === "block" && "h-24 w-full rounded-md",
        className,
      )}
    />
  );
}
