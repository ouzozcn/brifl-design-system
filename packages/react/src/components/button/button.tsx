"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { cva } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps, ReactElement, ReactNode } from "react";

import { focusRing } from "../../lib/styles";
import { SpinnerGraphic } from "../spinner/spinner-graphic";

export type ButtonVariant = "primary" | "secondary" | "text" | "warning" | "destructive";
export type ButtonSize = "md" | "sm";

const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border border-transparent",
    "font-brifl font-medium whitespace-nowrap select-none",
    "transition-colors motion-reduce:transition-none",
    focusRing,
    "data-disabled:cursor-not-allowed data-disabled:text-disabled-foreground",
    "aria-busy:cursor-progress",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-primary text-primary-foreground",
          "not-data-disabled:hover:bg-primary-hover",
          "not-data-disabled:active:border-primary-active-border not-data-disabled:active:bg-primary-hover",
          "data-disabled:bg-disabled",
        ],
        secondary: [
          "border-primary text-secondary-foreground",
          "not-data-disabled:hover:bg-accent not-data-disabled:active:bg-accent-active",
          "data-disabled:border-border",
        ],
        text: [
          "text-secondary-foreground",
          "not-data-disabled:hover:bg-accent not-data-disabled:active:bg-accent-active",
        ],
        warning: [
          "bg-warning text-foreground",
          "not-data-disabled:hover:brightness-95 not-data-disabled:active:border-warning-strong",
          "data-disabled:bg-disabled",
        ],
        destructive: [
          "bg-destructive-strong text-primary-foreground",
          "not-data-disabled:hover:brightness-90 not-data-disabled:active:border-destructive",
          "data-disabled:bg-disabled",
        ],
      },
      // Figma draws borders inside the button, so the padding is one pixel short of 16 and 8.
      size: {
        md: "h-11.25 px-[15px] text-xl leading-tight [&_svg]:size-6",
        sm: "h-9 px-[7px] text-base leading-tight [&_svg]:size-4",
      },
      iconOnly: { true: "px-0", false: "" },
    },
    compoundVariants: [
      { iconOnly: true, size: "md", className: "w-11.25" },
      { iconOnly: true, size: "sm", className: "w-9" },
    ],
  },
);

interface SharedProps extends Omit<ComponentProps<"button">, "children" | "className"> {
  /**
   * `primary` for the main action, `secondary` for others, `text` for the quietest.
   * `warning` and `destructive` confirm a risky step, usually in a Modal.
   */
  variant?: ButtonVariant;
  /** `md` is 45 px high, `sm` is 36 px. */
  size?: ButtonSize;
  /** Shows a spinner and blocks clicks, while keeping the width and keyboard focus. */
  loading?: boolean;
  className?: string;
  /**
   * Renders another element with the button's look and behavior, for example a router link.
   * Set `nativeButton={false}` when that element is not a `<button>`.
   */
  render?: ReactElement;
  nativeButton?: boolean;
}

export interface ButtonProps extends SharedProps {
  children: ReactNode;
  /** Icon before the label. */
  startIcon?: ReactNode;
  /** Icon after the label. */
  endIcon?: ReactNode;
}

export interface IconButtonProps extends SharedProps {
  /** The icon. */
  children: ReactNode;
  /** Says what the button does, since there is no visible label. */
  "aria-label": string;
}

function ButtonRoot({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  iconOnly,
  className,
  children,
  ...props
}: SharedProps & { children: ReactNode; iconOnly: boolean }) {
  return (
    <BaseButton
      data-slot="button"
      data-variant={variant}
      data-size={size}
      {...props}
      // A loading button blocks clicks but is not `disabled`, so it keeps its colors and focus.
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-disabled={loading || disabled || undefined}
      onClick={loading ? preventClick : props.onClick}
      className={cn(buttonVariants({ variant, size, iconOnly }), className)}
    >
      <span className={cn("inline-flex items-center gap-2", loading && "opacity-0")}>{children}</span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <SpinnerGraphic />
        </span>
      )}
    </BaseButton>
  );
}

function preventClick(event: { preventDefault: () => void; stopPropagation: () => void }) {
  event.preventDefault();
  event.stopPropagation();
}

export function Button({ startIcon, endIcon, children, ...props }: ButtonProps): ReactElement {
  return (
    <ButtonRoot {...props} iconOnly={false}>
      {startIcon}
      {children}
      {endIcon}
    </ButtonRoot>
  );
}

export function IconButton({ children, ...props }: IconButtonProps): ReactElement {
  return (
    <ButtonRoot {...props} iconOnly>
      {children}
    </ButtonRoot>
  );
}
