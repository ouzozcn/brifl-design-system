"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { cn } from "cn";
import type { ReactElement } from "react";

import { toggleButton } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export type ToggleVariant = "secondary" | "text";

export interface ToggleProps extends Omit<WithClassName<BaseToggle.Props<string>>, "value"> {
  /** Whether it is pressed, when your app keeps that. Use it with `onPressedChange`. */
  pressed?: boolean;
  /** Whether it is pressed at the start. */
  defaultPressed?: boolean;
  /** Called with `true` or `false` when people press it. */
  onPressedChange?: BaseToggle.Props<string>["onPressedChange"];
  /** `secondary` has an outline, `text` has none. */
  variant?: ToggleVariant;
  /** `md` is 40 px high, `sm` is 32 px. */
  size?: "md" | "sm";
}

/** A button that stays pressed until people press it again. With only an icon, it needs an `aria-label`. */
export function Toggle({ variant = "secondary", size = "md", className, ...props }: ToggleProps): ReactElement {
  return (
    <BaseToggle
      data-slot="toggle"
      data-variant={variant}
      data-size={size}
      {...props}
      className={cn(
        toggleButton,
        "rounded-lg border pointer-coarse:after:absolute pointer-coarse:after:-inset-x-1",
        variant === "secondary"
          ? "border-border-strong bg-secondary data-disabled:border-border data-pressed:not-data-disabled:border-accent-foreground"
          : "border-transparent",
        size === "md"
          ? "h-10 min-w-10 px-[9px] pointer-coarse:after:-inset-y-1"
          : "h-8 min-w-8 px-[7px] pointer-coarse:after:-inset-y-2 [&_svg]:size-4",
        className,
      )}
    />
  );
}
