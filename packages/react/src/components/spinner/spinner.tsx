import { cn } from "cn";
import type { ComponentProps, ReactElement } from "react";

import { SpinnerGraphic } from "./spinner-graphic";

export type SpinnerSize = "sm" | "md";

export interface SpinnerProps extends Omit<ComponentProps<"span">, "children"> {
  /** `sm` is 28 px, `md` is 40 px. */
  size?: SpinnerSize;
  /** What screen readers announce. */
  label?: string;
}

/** Shows that something is loading. It takes the text color, so `text-white` works on dark areas. */
export function Spinner({
  size = "md",
  label = "Loading",
  className,
  ...props
}: SpinnerProps): ReactElement {
  return (
    <span
      data-slot="spinner"
      role="status"
      aria-label={label}
      {...props}
      className={cn("inline-block shrink-0 text-accent-foreground", size === "sm" ? "size-7" : "size-10", className)}
    >
      <SpinnerGraphic className="size-full" />
    </span>
  );
}
