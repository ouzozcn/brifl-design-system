"use client";

import { NumberField } from "@base-ui/react/number-field";
import { CaretDownIcon, CaretUpIcon } from "@phosphor-icons/react";
import { cn } from "cn";
import type { ReactElement } from "react";

import { fieldBox } from "../../lib/styles";
import type { WithClassName } from "../../lib/types";

export interface NumberInputProps extends Omit<WithClassName<NumberField.Root.Props>, "children" | "render"> {
  placeholder?: string;
  "aria-label"?: string;
  /** Names the button that adds one step. */
  increaseLabel?: string;
  /** Names the button that takes one step off. */
  decreaseLabel?: string;
}

/** A field for a number, with buttons for one step up or down. `format` adds units or a currency. */
export function NumberInput({
  placeholder,
  "aria-label": label,
  increaseLabel = "Increase",
  decreaseLabel = "Decrease",
  className,
  ...props
}: NumberInputProps): ReactElement {
  // On touch screens the two buttons sit side by side, so that each is wide and high enough for a finger.
  const step = cn(
    "group/step flex flex-1 cursor-pointer items-center justify-center text-placeholder select-none hover:bg-accent hover:text-foreground active:bg-accent-active",
    "data-disabled:cursor-not-allowed data-disabled:bg-transparent data-disabled:text-disabled-foreground",
  );
  return (
    <NumberField.Root data-slot="number-input" {...props} className={cn("w-32.5 pointer-coarse:min-w-44", className)}>
      <NumberField.Group
        data-slot="number-input-group"
        className={cn(
          fieldBox,
          "group/number flex h-10 overflow-hidden not-data-disabled:hover:border-foreground/70",
          "focus-within:border-ring focus-within:outline-1 focus-within:outline-ring",
          "data-invalid:border-destructive-strong data-invalid:focus-within:outline-destructive-strong",
          "data-disabled:border-border data-disabled:bg-disabled data-disabled:text-muted-foreground",
        )}
      >
        <NumberField.Input
          data-slot="number-input-control"
          aria-label={label}
          placeholder={placeholder}
          className="h-full min-w-0 flex-1 bg-transparent px-[11px] tabular-nums outline-none placeholder:text-placeholder disabled:cursor-not-allowed"
        />
        <div data-slot="number-input-steps" className="flex w-8 shrink-0 flex-col divide-y divide-border border-l border-border pointer-coarse:w-20 pointer-coarse:flex-row-reverse pointer-coarse:divide-y-0">
          <NumberField.Increment data-slot="number-input-increase" aria-label={increaseLabel} className={cn(step, "border-border pointer-coarse:border-l")}>
            <CaretUpIcon aria-hidden size={12} weight="bold" />
          </NumberField.Increment>
          <NumberField.Decrement data-slot="number-input-decrease" aria-label={decreaseLabel} className={step}>
            <CaretDownIcon aria-hidden size={12} weight="bold" />
          </NumberField.Decrement>
        </div>
      </NumberField.Group>
    </NumberField.Root>
  );
}
