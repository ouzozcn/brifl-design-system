"use client";

import { cn } from "cn";
import type { ComponentProps, MouseEvent, ReactElement } from "react";

import { fieldBox } from "../../lib/styles";
import { Button, type ButtonProps, IconButton, type IconButtonProps } from "../button";
import { SelectTrigger, type SelectTriggerProps } from "../select";
import { Input, type InputProps } from "./input";

export type InputGroupProps = ComponentProps<"div">;

/** Joins one or more inputs with icons, text or buttons in a single box. Parts show in the order you write them. */
export function InputGroup({ className, ...props }: InputGroupProps): ReactElement {
  return (
    <div
      role="group"
      data-slot="input-group"
      {...props}
      className={cn(
        fieldBox,
        "group/input-group flex h-10 items-stretch overflow-hidden",
        "not-focus-within:not-has-[input[data-disabled]]:hover:border-foreground/70",
        "has-[input:focus]:border-ring has-[input:focus]:outline-1 has-[input:focus]:outline-ring",
        "has-[input[data-invalid]]:border-destructive-strong has-[input[data-invalid]:focus]:outline-destructive-strong",
        "has-[input[data-disabled]]:border-border has-[input[data-disabled]]:bg-disabled",
        className,
      )}
    />
  );
}

export type InputGroupInputProps = InputProps;

export function InputGroupInput({ className, ...props }: InputGroupInputProps): ReactElement {
  return (
    <Input
      {...props}
      className={cn(
        // The group draws the box, so the input inside it has none.
        "h-full min-w-0 flex-1 rounded-none border-0 bg-transparent focus:outline-0 not-data-disabled:not-focus:hover:bg-transparent",
        "[[data-variant=plain]+&]:pl-1.5",
        className,
      )}
    />
  );
}

export interface InputGroupAddonProps extends ComponentProps<"div"> {
  /** `plain` sits inside the field, for icons and counters. `filled` is a gray tab with a divider. */
  variant?: "plain" | "filled";
}

export function InputGroupAddon({
  variant = "plain",
  className,
  ...props
}: InputGroupAddonProps): ReactElement {
  return (
    // Clicking an icon or label moves focus to the input. Keyboard users reach the input directly.
    // oxlint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div
      data-slot="input-group-addon"
      data-variant={variant}
      onClick={focusInput}
      {...props}
      className={cn(
        "flex shrink-0 items-center gap-2 whitespace-nowrap select-none [&_svg]:size-5 [&_svg]:shrink-0",
        variant === "plain" && "text-placeholder first:pl-[11px] last:pr-[11px]",
        variant === "filled" &&
          "border-border bg-muted px-[11px] text-muted-foreground not-first:border-l not-last:border-r",
        className,
      )}
    />
  );
}

function focusInput(event: MouseEvent<HTMLElement>) {
  if ((event.target as HTMLElement).closest("button, a, input, select")) return;
  event.currentTarget.parentElement?.querySelector("input")?.focus();
}

const groupButton =
  "h-full rounded-none pointer-coarse:after:inset-0 border-y-0 border-r-0 border-l border-border bg-muted text-sm text-foreground first:border-r first:border-l-0 focus-visible:-outline-offset-2";

export type InputGroupButtonProps = Omit<ButtonProps, "variant" | "size">;

/** A button that fills one end of the group. */
export function InputGroupButton({ className, ...props }: InputGroupButtonProps): ReactElement {
  return <Button type="button" {...props} variant="text" className={cn(groupButton, className)} />;
}

export type InputGroupIconButtonProps = Omit<IconButtonProps, "variant" | "size">;

export function InputGroupIconButton({ className, ...props }: InputGroupIconButtonProps): ReactElement {
  return (
    <IconButton type="button" {...props} variant="text" className={cn(groupButton, "w-10", className)} />
  );
}

export type InputGroupSelectTriggerProps = Omit<SelectTriggerProps, "variant">;

/** The trigger of a Select that fills one end of the group, for example to choose `.com` or `.net`. */
export function InputGroupSelectTrigger({ className, ...props }: InputGroupSelectTriggerProps): ReactElement {
  return (
    <SelectTrigger
      {...props}
      className={cn(
        "h-full w-auto shrink-0 gap-1 rounded-none border-0 border-border bg-muted first:border-r not-first:border-l",
        "data-popup-open:border-border data-popup-open:bg-muted focus-visible:border-border focus-visible:outline-2 focus-visible:-outline-offset-2",
        className,
      )}
    />
  );
}
